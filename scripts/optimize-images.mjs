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
//   work/*  the brand-on-material tile (Our Work cards)
//   story/* three 4:5 product scenes per client (home success-story cards: frame 1 at rest, the
//           three crossfade as a reel on hover). Kept at native size (~260-290px, never enlarged)
//           so the cards stay sharp; the cards are sized to match.
// Each crop is [left, top, width, height] in source pixels.
const COLLAGES = {
  "mattress-matters": {
    src: "project/1.png",
    logo: [0, 0, 768, 352],
    work: [776, 0, 760, 352],
    story: [[160, 358, 259, 324], [1133, 358, 259, 324], [891, 691, 266, 333]],
  },
  peppermoon: {
    src: "project/2.jpg",
    logo: [0, 0, 768, 330],
    work: [776, 0, 760, 330],
    story: [[577, 333, 280, 350], [116, 333, 280, 350], [635, 691, 266, 333]],
  },
  "la-pizza-pasta": {
    src: "project/3.png",
    logo: [30, 10, 700, 320],
    work: [776, 0, 760, 340],
    story: [[782, 350, 280, 350], [1208, 350, 280, 350], [911, 700, 259, 324]],
  },
  "sj-edusolutions": {
    src: "project/4.png",
    logo: [30, 10, 700, 320],
    work: [776, 0, 760, 340],
    story: [[1203, 338, 290, 362], [811, 338, 290, 362], [451, 700, 259, 324]],
  },
  kloth: {
    src: "project/5.png",
    logo: [0, 0, 766, 342],
    work: [772, 0, 764, 342],
    story: [[556, 350, 280, 350], [116, 350, 280, 350], [1150, 700, 259, 324]],
  },
  "clean-monkey": {
    src: "project/6.png",
    logo: [0, 0, 768, 388],
    work: [776, 0, 760, 388],
    story: [[457, 691, 266, 333], [874, 393, 232, 290], [959, 691, 266, 333]],
  },
  // Same 1536x1024 layout, from the live portfolio (aivatetech.com/portfolio).
  "green-valley": {
    src: "project/mockup/ChatGPT Image Feb 4, 2026, 01_06_47 PM.png",
    logo: [0, 0, 768, 304],
    work: [776, 0, 760, 304],
    story: [[44, 316, 294, 367], [809, 316, 294, 367], [1169, 683, 273, 341]],
  },
  "miracle-cnc": {
    src: "project/mockup/ChatGPT Image Feb 4, 2026, 01_12_40 PM.png",
    logo: [40, 30, 700, 274],
    work: [776, 0, 760, 304],
    story: [[1201, 316, 294, 367], [809, 316, 294, 367], [794, 683, 273, 341]],
  },
  "pnj-automobiles": {
    src: "project/mockup/ChatGPT Image Feb 4, 2026, 01_14_13 PM.png",
    logo: [0, 0, 768, 304],
    work: [776, 0, 760, 304],
    story: [[44, 316, 294, 367], [809, 316, 294, 367], [1201, 316, 294, 367]],
  },
  prangottil: {
    src: "project/mockup/ChatGPT Image Feb 4, 2026, 01_15_30 PM.png",
    logo: [40, 20, 700, 284],
    work: [776, 0, 760, 304],
    story: [[809, 316, 294, 367], [44, 316, 294, 367], [1201, 316, 294, 367]],
  },
  nimitique: {
    src: "project/mockup/ChatGPT Image Feb 4, 2026, 01_20_07 PM.png",
    logo: [40, 10, 700, 326],
    work: [776, 0, 760, 336],
    story: [[1242, 350, 280, 350], [51, 350, 280, 350], [430, 691, 266, 333]],
  },
  "wealth-pulse": {
    src: "project/mockup/ChatGPT Image Feb 4, 2026, 01_34_21 PM.png",
    logo: [0, 0, 768, 284],
    work: [776, 0, 760, 284],
    story: [[425, 299, 294, 367], [809, 299, 294, 367], [753, 666, 287, 358]],
  },
  "weave-world": {
    src: "project/mockup/ChatGPT Image Feb 4, 2026, 01_45_41 PM.png",
    logo: [0, 0, 768, 304],
    work: [776, 0, 760, 304],
    story: [[1116, 316, 294, 367], [1161, 683, 273, 341], [785, 683, 273, 341]],
  },
  "mattress-hut": {
    src: "project/mockup/ChatGPT Image Feb 4, 2026, 01_55_19 PM.png",
    logo: [0, 0, 768, 326],
    work: [776, 0, 760, 326],
    story: [[546, 341, 273, 341], [119, 341, 273, 341], [1092, 341, 273, 341]],
  },
};

function cropJobs() {
  const jobs = [];
  for (const [name, c] of Object.entries(COLLAGES)) {
    jobs.push([c.src, `work/${name}.webp`, 760, c.work]);
    (c.story ?? []).forEach((crop, i) => jobs.push([c.src, `story/${name}-${i + 1}.webp`, 600, crop, true]));
  }
  return jobs;
}

async function optimize([src, out, width, crop, upscale = false]) {
  const dest = path.join(OUT, out);
  await mkdir(path.dirname(dest), { recursive: true });
  let img = sharp(path.join(SRC, src));
  if (crop) {
    const [left, top, w, h] = crop;
    img = img.extract({ left, top, width: w, height: h });
  }
  // Story frames: native size, exact 4:5, no enlarging, higher quality (they are tiny).
  img = upscale
    ? img.resize({ width: Math.round((crop[3] * 4) / 5), height: crop[3], fit: "cover" })
    : img.resize({ width, withoutEnlargement: true });
  const info = await img
    .webp({ quality: upscale ? 92 : crop ? 84 : 78, effort: 6 })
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

// The logo mark and the wordmark, each alone (the "A" with the dot and swoosh, no wordmark or tagline) for the footer.
// [left, top, width, height] in logo.png pixels: the mark ends at x=543, a clear gap before "Aivate".
const MARK_CROP = [20, 19, 528, 436];
// The "Aivate" wordmark alone (no mark, no tagline) for the footer's bottom-left signature.
const WORDMARK_CROP = [555, 115, 1124, 284];
async function logoMark() {
  for (const [name, [left, top, width, height], sizes] of [
    ["mark", MARK_CROP, [120, 240]],
    ["wordmark", WORDMARK_CROP, [200, 400]],
  ]) {
    for (const w of sizes) {
    const out = path.join(SRC, `logo/${name}-${w}.webp`);
    const info = await sharp(path.join(SRC, "logo/logo.png"))
      .extract({ left, top, width, height })
      .resize({ width: w })
      .webp({ quality: 90, alphaQuality: 100 })
      .toFile(out);
    console.log(`assets/images/logo/${name}-${w}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
    }
  }
}

// Logo lockup (header + footer): mark + "Aivate" without the tagline (rows 0-455 of logo.png; the tagline is rows
// 460-500 and is too small to read as pixels, so BrandLogo sets it as HTML text). Colour and all-white, trimmed to the ink.
async function lockups() {
  const src = path.join(SRC, "logo/logo.png");
  const top = await sharp(src).extract({ left: 0, top: 0, width: 1702, height: 456 }).png().toBuffer();
  const colour = await sharp(top).trim().png().toBuffer();
  const { width, height } = await sharp(colour).metadata();
  const alpha = await sharp(colour).extractChannel("alpha").toBuffer();
  const white = await sharp({ create: { width, height, channels: 3, background: "#ffffff" } })
    .joinChannel(alpha)
    .png()
    .toBuffer();
  for (const [name, input] of [["lockup", colour], ["lockup-white", white]]) {
    for (const w of [240, 480]) {
      const out = path.join(SRC, `logo/${name}-${w}.webp`);
      const info = await sharp(input).resize({ width: w }).webp({ quality: 92, alphaQuality: 100 }).toFile(out);
      console.log(`assets/images/logo/${name}-${w}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
    }
  }
}

for (const job of [...JOBS, ...cropJobs()]) await optimize(job);
for (const [name, c] of Object.entries(COLLAGES)) await logoSilhouette(name, c);
await reversedLogo();
await logoMark();
await lockups();
await shareImage();
