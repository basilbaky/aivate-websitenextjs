// Client website screenshots -> public/images/sites (Our Work page).
// Sources: media-src/mockups (git-ignored). Run: node scripts/optimize-screenshots.mjs
//   <slug>.webp       800x500 first screen, for every site (cards, hero)
//   <slug>-tall.webp  800 wide full page, for the featured projects (scrolls on hover)
//   <slug>-menu.webp  960x540 sharp first screen, for the header's Our Work menu (MENU)
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

// [slug, source file, pixels to cut from the top, also build the tall version]
// La Pizza's capture includes a two-line WordPress admin bar with a login email: keep the 62px cut.
const full = (name) => `screencapture-${name}.png`;
const SHOTS = [
  ["bk-auto-spa", full("bkautospa-ca-2026-02-04-14_09_01"), 0],
  ["clean-monkey", full("cleanmonkeyautospa-ca-2026-02-04-14_09_37"), 0, true],
  ["kloth", full("klothfashionstore-2026-02-04-14_09_20"), 0],
  ["la-pizza-pasta", full("lapizzaandpasta-ca-2026-02-04-14_13_06"), 62, true],
  ["mattress-matters", full("mattressmattersoshawa-2026-02-04-14_09_51"), 0, true],
  ["weave-world", full("weaveworld-ca-2026-02-04-14_10_34"), 0, true],
  ["red-rabbit", "view-red-rabbit.png", 0],
  ["bethel-cleaning", "view-bethel-cleaning.png", 0],
  ["signature-floors", "view-signature-floors.png", 0],
  ["dreams-driving", "view-dreams-driving.png", 0],
  ["neeraavi", "view-neeraavi.png", 0],
  ["adma", "view-adma.png", 0],
  ["etherlight", "view-etherlight.png", 0],
];

const MENU = ["weave-world", "la-pizza-pasta", "clean-monkey"];

const out = "public/images/sites";
await mkdir(out, { recursive: true });
const log = (name, i) => console.log(name, `${i.width}x${i.height}`, `${Math.round(i.size / 1024)} KB`);

for (const [slug, file, top, tall] of SHOTS) {
  const src = `media-src/mockups/${file}`;
  const { width, height } = await sharp(src).metadata();
  const cropped = () => sharp(src).extract({ left: 0, top, width, height: height - top });
  const page = await cropped().resize({ width: 800 }).toBuffer();
  if (MENU.includes(slug)) {
    const first = await cropped().resize({ width: 960 }).png().toBuffer();
    const menu = sharp(first).extract({ left: 0, top: 0, width: 960, height: 540 }).sharpen({ sigma: 0.6 });
    log(`${slug}-menu`, await menu.webp({ quality: 92, smartSubsample: true }).toFile(`${out}/${slug}-menu.webp`));
  }
  const h = (await sharp(page).metadata()).height;
  const part = (rows) => sharp(page).extract({ left: 0, top: 0, width: 800, height: Math.min(h, rows) });
  log(slug, await part(500).webp({ quality: 80 }).toFile(`${out}/${slug}.webp`));
  if (tall) log(`${slug}-tall`, await part(1800).webp({ quality: 78 }).toFile(`${out}/${slug}-tall.webp`));
}
