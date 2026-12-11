// Turns chosen pixels Aivate blue, keeping their brightness. Used on the product photos' orange overlays.
import sharp from "sharp";

const BLUE = 214; // hue of the logo's royal blue

function toHsl(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function toRgb(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}

/** Recolours pixels that pass `match(hue, saturation, lightness)` inside the [left, top, right, bottom] boxes. */
export async function tint(file, boxes, match) {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  const done = new Uint8Array(info.width * info.height);
  for (const [x0, y0, x1, y1] of boxes) {
    for (let y = y0; y < Math.min(y1, info.height); y++) {
      for (let x = x0; x < Math.min(x1, info.width); x++) {
        const n = y * info.width + x;
        if (done[n]) continue;
        const i = n * info.channels;
        const [h, s, l] = toHsl(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
        if (!match(h, s, l)) continue;
        done[n] = 1;
        toRgb(BLUE, s, l).forEach((v, c) => (data[i + c] = Math.round(v * 255)));
      }
    }
  }
  return sharp(data, { raw: info }).png().toBuffer();
}
