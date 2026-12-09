// Builds the lightweight image set used by the redesigned pages.
//
//   node scripts/optimize-images.mjs
//
// Reads the heavy originals in public/assets/images (1-3 MB PNGs) and writes
// WebP masters, capped at the largest size the layout ever shows, into
// public/images/. next/image then serves AVIF/WebP at the visitor's screen width
// from these masters. Re-run after adding an entry to JOBS; it is idempotent.
//
// It also renders the 1200x630 Open Graph / Twitter share image, app/opengraph-image.jpg.

import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "public/assets/images");
const OUT = path.join(ROOT, "public/images");

// Photos: [source under public/assets/images, output under public/images, max width]
const JOBS = [
  ["hero/social-connected.jpg", "photos/office-laptop.webp", 1280],
  ["about/hm1-img01.jpg", "photos/team-meeting.webp", 698],
];

// The portfolio mock-ups in project/*.png are 1536x1024 collages. Showing a whole
// collage looks cluttered, so we cut single clean tiles out of them:
//   logos/* the logo-on-white tile, turned into a navy silhouette (client logo strip)
//   work/*  the brand-on-material tile (case-study cards)
// Each crop is [left, top, width, height] in source pixels.
const COLLAGES = {
  "mattress-matters": {
    src: "project/1.png",
    logo: [0, 0, 768, 352],
    work: [776, 0, 760, 352],
  },
  peppermoon: {
    src: "project/2.jpg",
    logo: [0, 0, 768, 330],
    work: [776, 0, 760, 330],
  },
  "la-pizza-pasta": {
    src: "project/3.png",
    logo: [0, 0, 768, 340],
    work: [776, 0, 760, 340],
  },
  "sj-edusolutions": {
    src: "project/4.png",
    logo: [0, 0, 768, 340],
    work: [776, 0, 760, 340],
  },
  kloth: {
    src: "project/5.png",
    logo: [0, 0, 766, 342],
    work: [772, 0, 764, 342],
  },
  "clean-monkey": {
    src: "project/6.png",
    logo: [0, 0, 768, 388],
    work: [776, 0, 760, 388],
  },
};

function cropJobs() {
  const jobs = [];
  for (const [name, c] of Object.entries(COLLAGES)) {
    jobs.push([c.src, `work/${name}.webp`, 760, c.work]);
  }
  return jobs;
}

async function optimize([src, out, width, crop]) {
  const dest = path.join(OUT, out);
  await mkdir(path.dirname(dest), { recursive: true });
  let img = sharp(path.join(SRC, src));
  if (crop) {
    const [left, top, w, h] = crop;
    img = img.extract({ left, top, width: w, height: h });
  }
  const info = await img
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: crop ? 84 : 78, effort: 6 })
    .toFile(dest);
  console.log(`${out.padEnd(40)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}

// Client logos as single-colour silhouettes (navy ink on transparent), like the
// monochrome logo row on the reference site: crop the logo tile, trim the white
// margin, then turn darkness into alpha so every logo reads at the same weight.
const INK = [10, 16, 51];
async function logoSilhouette(name, { src, logo }) {
  const dest = path.join(OUT, "logos", `${name}.png`);
  await mkdir(path.dirname(dest), { recursive: true });
  const [left, top, width, height] = logo;
  const trimmed = await sharp(path.join(SRC, src)).extract({ left, top, width, height }).trim({ threshold: 18 }).toBuffer();
  const { data, info } = await sharp(trimmed)
    .resize({ height: 320, width: 840, fit: "inside" })
    .greyscale()
    .normalise()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const v = data[i * info.channels];
    rgba[i * 4] = INK[0];
    rgba[i * 4 + 1] = INK[1];
    rgba[i * 4 + 2] = INK[2];
    // Paper texture and vignettes (light greys) become fully transparent.
    rgba[i * 4 + 3] = Math.min(255, Math.max(0, (190 - v) * 2.2));
  }
  const silhouette = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer();
  const out = await sharp(silhouette)
    .trim()
    .resize({ height: 140, width: 400, fit: "inside" })
    .png({ compressionLevel: 9, palette: true })
    .toFile(dest);
  console.log(`logos/${name}.png`.padEnd(41) + `${out.width}x${out.height}  ${(out.size / 1024).toFixed(0)} KB`);
}

async function shareImage() {
  const W = 1200;
  const H = 630;
  const bg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="g1" cx="85%" cy="10%" r="70%">
          <stop offset="0" stop-color="#12A8F5" stop-opacity=".55"/>
          <stop offset="1" stop-color="#12A8F5" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="g2" cx="5%" cy="100%" r="60%">
          <stop offset="0" stop-color="#0B5BD8" stop-opacity=".5"/>
          <stop offset="1" stop-color="#0B5BD8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="#020A24"/>
      <rect width="100%" height="100%" fill="url(#g1)"/>
      <rect width="100%" height="100%" fill="url(#g2)"/>
      <text x="80" y="390" font-family="Helvetica, Arial, sans-serif" font-size="58" font-weight="700" fill="#FFFFFF">AI, web, SEO &amp; paid ads —</text>
      <text x="80" y="460" font-family="Helvetica, Arial, sans-serif" font-size="58" font-weight="700" fill="#5CC8FF">built to grow your business.</text>
      <text x="80" y="550" font-family="Helvetica, Arial, sans-serif" font-size="24" letter-spacing="3" fill="#A9B8DA">CANADA · INDIA · MIDDLE EAST</text>
    </svg>`);
  const logo = await sharp(path.join(SRC, "logo/logo-white-400.webp")).resize({ width: 380 }).toBuffer();
  for (const name of ["opengraph-image.jpg"]) {
    await sharp(bg)
      .composite([{ input: logo, left: 80, top: 90 }])
      .jpeg({ quality: 82, progressive: true, mozjpeg: true })
      .toFile(path.join(ROOT, "app", name));
  }
  console.log("app/opengraph-image.jpg  1200x630");
}

// Reversed logo for dark backgrounds (footer, share image). The colour logo's navy
// mark disappears on navy, so keep the exact shape (the PNG's alpha) and fill it
// with white. Written next to the other logo sizes that BrandLogo serves.
async function reversedLogo() {
  const src = path.join(SRC, "logo/logo.png");
  const alpha = await sharp(src).extractChannel("alpha").toBuffer();
  const { width, height } = await sharp(src).metadata();
  const white = await sharp({ create: { width, height, channels: 3, background: "#ffffff" } })
    .joinChannel(alpha)
    .png()
    .toBuffer();
  for (const w of [200, 400]) {
    const out = path.join(SRC, `logo/logo-white-${w}.webp`);
    const info = await sharp(white).resize({ width: w }).webp({ quality: 90, alphaQuality: 100 }).toFile(out);
    console.log(`assets/images/logo/logo-white-${w}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
  }
}

for (const job of [...JOBS, ...cropJobs()]) await optimize(job);
for (const [name, c] of Object.entries(COLLAGES)) await logoSilhouette(name, c);
await reversedLogo();
await shareImage();
