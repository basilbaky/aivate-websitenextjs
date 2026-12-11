// Blog cover photos: media-src/blog/<slug>.jpg -> public/images/blog/<slug>-photo.webp (16:9).
// Use real photographs (not AI-generated: client) and record each in blog-image-credits.md.
// Run: node scripts/optimize-blog-images.mjs
import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";

await mkdir("public/images/blog", { recursive: true });
for (const file of await readdir("media-src/blog")) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const source = sharp(`media-src/blog/${file}`);
  const { width } = await source.metadata();
  const w = Math.min(width, 1536);
  const out = `public/images/blog/${file.replace(/\.\w+$/, "-photo.webp")}`;
  const info = await source.resize(w, Math.round((w * 9) / 16), { fit: "cover" }).webp({ quality: 78 }).toFile(out);
  console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}
