// RIVA page images -> public/images/products, with the orange overlays recoloured to Aivate's blue.
// (CURA's artwork is drawn by scripts/make-product-art.mjs.)
// Sources: media-src/products (git-ignored), as downloaded from the product owner's pages.
// Run: node scripts/optimize-product-images.mjs
import { mkdir } from "node:fs/promises";
import sharp from "sharp";
import { tint } from "./tint.mjs";

// The Aivate mark and the product name, on the hero's camera screen (source pixels).
const mark = (await sharp("public/assets/images/logo/mark-240.webp").png().toBuffer()).toString("base64");
const BADGE = Buffer.from(
  `<svg width="206" height="68" xmlns="http://www.w3.org/2000/svg"><rect width="206" height="68" rx="16" fill="#fff"/><image href="data:image/png;base64,${mark}" x="14" y="12" width="53" height="44"/><text x="80" y="45" font-family="Helvetica, Arial, sans-serif" font-size="31" font-weight="700" fill="#061a5c">RIVA</text></svg>`,
);

const orange = (h, s) => (h < 48 || h > 350) && s > 0.45;
/** The four edges of a detection box, as thin strips, so nothing inside it (vests, forklift) changes. */
const edges = (x0, y0, x1, y1, w = 11) => [
  [x0 - w, y0 - w, x1 + w, y0 + w],
  [x0 - w, y1 - w, x1 + w, y1 + w],
  [x0 - w, y0 - w, x0 + w, y1 + w],
  [x1 - w, y0 - w, x1 + w, y1 + w],
];
// Where the overlays sit, in source pixels.
const OVERLAYS = {
  "riva_1.png": [[452, 246, 612, 305], [1050, 396, 1206, 456], ...edges(452, 310, 724, 728), ...edges(1052, 459, 1326, 684), [1360, 798, 1446, 876]],
  "01-See.png": [...edges(383, 321, 481, 630), ...edges(553, 372, 615, 564), ...edges(655, 216, 789, 722), ...edges(871, 171, 1509, 693), [1337, 322, 1363, 622]],
  "03-Act.png": [[1668, 288, 1866, 480]],
};

// [output name, source file, max width, trim the black margin around the picture]
const JOBS = [
  ["riva-hero", "riva_1.png", 1280],
  ["riva-see", "01-See.png", 960],
  ["riva-understand", "02-Understand.png", 960],
  ["riva-act", "03-Act.png", 960],
  ["riva-ppe", "01-PPE-Compliance.png", 800, true],
  ["riva-anpr", "02-Vehicle-ANPR.png", 800, true],
  ["riva-intrusion", "03-Intrusion-Detection.png", 800, true],
  ["riva-crowd", "04-Crowd-Analytics.png", 800, true],
  ["riva-fire", "05-Fire-and-Smoke.png", 800, true],
  ["riva-fall", "06-Slip-and-Fall.png", 800, true],
  ...[1, 2, 3, 4, 5].map((n) => [`riva-alert-${n}`, `security_thumbnail_${n}.png`, 405]),
];

const out = "public/images/products/aivate";
await mkdir(out, { recursive: true });

for (const [name, file, width, trim] of JOBS) {
  const src = `media-src/products/${file}`;
  let img = sharp(OVERLAYS[file] ? await tint(src, OVERLAYS[file], orange) : src);
  if (name === "riva-hero") img = sharp(await img.composite([{ input: BADGE, left: 300, top: 130 }]).png().toBuffer());
  if (trim) img = sharp(await img.flatten({ background: "#000" }).trim({ background: "#000", threshold: 24 }).toBuffer());
  const i = await img.resize({ width, withoutEnlargement: true }).webp({ quality: 85 }).toFile(`${out}/${name}.webp`);
  console.log(name, `${i.width}x${i.height}`, `${Math.round(i.size / 1024)} KB`);
}
