/**
 * Builds the home "reels" strip videos: public/videos/reels/<slug>.{webm,mp4,webp}.
 *
 *   FFMPEG=/path/to/ffmpeg node scripts/optimize-videos.mjs
 *
 * Each clip is cut to its best ~12s, scaled to 540x960 (2x the ~250px card, so it stays sharp
 * on retina screens), stripped of audio (the cards play muted) and encoded twice: VP9 WebM
 * (smallest, listed first) and H.264 MP4 (fallback, faststart so it plays while downloading).
 * The poster is a WebP still from the same clip, shown before the video loads.
 *
 * Sources are the raw client files in media-src/videos (git-ignored, never served: anything in
 * public/ would be deployed and downloadable). Pass another folder as VIDEO_SRC if needed.
 *
 * STILLS: portfolio images for clients that have a video but no brand collage (WORK in
 * lib/catalog.ts): three 4:5 story frames, the wide Our Work card and the navy logo silhouette
 * (from a white-on-black end card), written where scripts/optimize-images.mjs puts the others.
 * FULL: the whole clip with sound for the click-to-play popup (<slug>-full.{webm,mp4}), up to 720x1280,
 * VP9 + Opus and H.264 + AAC. Loaded only when a visitor opens a reel, so it costs nothing at page load.
 *
 * ONLY=stills | loops | full runs one step.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const FFMPEG = process.env.FFMPEG || "ffmpeg";
const SRC = process.env.VIDEO_SRC || "media-src/videos";
const OUT = "public/videos/reels";

/** slug must match REELS in lib/catalog.ts. start/length in seconds; poster = seconds into the cut. */
const CLIPS = [
  { slug: "atlantic-shades", file: "IMG_8406.MP4", start: 3, length: 12, poster: 2 },
  { slug: "peppermoon", file: "IMG_8434.MP4", start: 0, length: 12, poster: 6 },
  { slug: "capital-enterprises", file: "INRI.mp4", start: 4, length: 12, poster: 4 },
  { slug: "sj-edusolutions", file: "SJEDUCATION.V03.mp4", start: 0, length: 12, poster: 3 },
  { slug: "nimitique", file: "nimtique.model video.mp4", start: 0, length: 12, poster: 1 },
  { slug: "bridal-makeup", file: "WhatsApp Video 2026-09-24 at 6.48.02 PM.mp4", start: 0, length: 12, poster: 9 },
];

const SCALE = "scale=540:960:force_original_aspect_ratio=increase:flags=lanczos,crop=540:960,fps=30";
const run = (args) => execFileSync(FFMPEG, ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" });
const kb = (f) => `${Math.round(statSync(f).size / 1024)} KB`;

/**
 * Times are seconds into the source. story/work: [time, top] where top is the crop's offset in the
 * 1080x1920 frame (story = 1080x1350, 4:5; work = 1080x469, the 760x330 card ratio).
 * logo: [time, left, top, width, height] around the logo; logoInk "light" = white on dark (default),
 * "dark" = dark logo on a light, plain backdrop (e.g. overcast sky).
 */
const STILLS = [
  {
    slug: "atlantic-shades",
    file: "IMG_8406.MP4",
    story: [[12, 330], [4, 250], [8, 120]],
    work: [12, 560],
    logo: [24.5, 220, 800, 640, 320],
  },
  {
    slug: "capital-enterprises",
    file: "INRI.mp4",
    story: [[9, 330], [6, 300], [18, 300]],
    work: [9, 640],
    logo: [27, 20, 30, 400, 130],
    logoInk: "dark",
  },
];

const INK = [10, 16, 51];
const frame = (input, t) =>
  execFileSync(FFMPEG, ["-hide_banner", "-loglevel", "error", "-ss", String(t), "-i", input, "-frames:v", "1",
    "-vf", "scale=1080:1920", "-c:v", "png", "-f", "image2pipe", "-"], { maxBuffer: 64 << 20 });

async function stills(s) {
  const input = path.join(SRC, s.file);
  for (const [i, [t, top]] of s.story.entries()) {
    const out = `public/images/story/${s.slug}-${i + 1}.webp`;
    await sharp(frame(input, t)).extract({ left: 0, top, width: 1080, height: 1350 })
      .resize(280, 350, { kernel: "lanczos3" }).webp({ quality: 90, effort: 6 }).toFile(out);
    console.log(`${out}: ${kb(out)}`);
  }
  const work = `public/images/work/${s.slug}.webp`;
  await sharp(frame(input, s.work[0])).extract({ left: 0, top: s.work[1], width: 1080, height: 469 })
    .resize(760, 330).webp({ quality: 84, effort: 6 }).toFile(work);
  console.log(`${work}: ${kb(work)}`);

  // Logo -> navy ink on transparent (same look as optimize-images.mjs logos).
  const [t, left, top, width, height] = s.logo;
  const dark = s.logoInk === "dark";
  const crop = await sharp(frame(input, t)).extract({ left, top, width, height }).greyscale().normalise().toBuffer();
  const { data, info } = await sharp(crop).trim({ threshold: 30 })
    .resize({ height: 320, width: 840, fit: "inside" }).raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const v = data[i * info.channels];
    rgba.set(INK, i * 4);
    rgba[i * 4 + 3] = Math.min(255, Math.max(0, dark ? (170 - v) * 2.2 : (v - 40) * 1.6));
  }
  const logo = `public/images/logos/${s.slug}.png`;
  const png = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
  await sharp(png).trim().resize({ height: 140, width: 400, fit: "inside" }).png({ compressionLevel: 9, palette: true }).toFile(logo);
  console.log(`${logo}: ${kb(logo)}`);
}

const ONLY = process.env.ONLY;
if (!ONLY || ONLY === "stills") for (const s of STILLS) await stills(s);

const FULL_SCALE = "scale='min(720,iw)':-2:flags=lanczos";
if (!ONLY || ONLY === "full") {
  mkdirSync(OUT, { recursive: true });
  for (const c of CLIPS) {
    const input = path.join(SRC, c.file);
    const base = path.join(OUT, `${c.slug}-full`);
    run(["-i", input, "-vf", FULL_SCALE, "-c:v", "libvpx-vp9", "-crf", "32", "-b:v", "1600k", "-row-mt", "1", "-deadline", "good",
      "-cpu-used", "2", "-pix_fmt", "yuv420p", "-c:a", "libopus", "-b:a", "96k", `${base}.webm`]);
    run(["-i", input, "-vf", FULL_SCALE, "-c:v", "libx264", "-preset", "slow", "-crf", "22", "-maxrate", "2400k", "-bufsize", "4800k",
      "-profile:v", "high", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", `${base}.mp4`]);
    console.log(`${c.slug} full: webm ${kb(`${base}.webm`)}, mp4 ${kb(`${base}.mp4`)}`);
  }
}
if (ONLY && ONLY !== "loops") process.exit(0);

mkdirSync(OUT, { recursive: true });
for (const c of CLIPS) {
  const input = path.join(SRC, c.file);
  const cut = ["-ss", String(c.start), "-t", String(c.length), "-i", input, "-an", "-vf", SCALE];
  const base = path.join(OUT, c.slug);

  run([...cut, "-c:v", "libvpx-vp9", "-crf", "33", "-b:v", "950k", "-row-mt", "1", "-deadline", "good", "-cpu-used", "2",
    "-pix_fmt", "yuv420p", `${base}.webm`]);
  run([...cut, "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-maxrate", "1300k", "-bufsize", "2600k", "-profile:v", "high", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart", `${base}.mp4`]);
  run(["-ss", String(c.start + c.poster), "-i", input, "-frames:v", "1", "-vf", SCALE.replace(",fps=30", ""),
    "-c:v", "libwebp", "-quality", "82", `${base}.webp`]);

  console.log(`${c.slug}: webm ${kb(`${base}.webm`)}, mp4 ${kb(`${base}.mp4`)}, poster ${kb(`${base}.webp`)}`);
}
