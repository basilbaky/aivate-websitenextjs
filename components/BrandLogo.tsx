// The Aivate logo, served as WebP at 1x/2x of its ~200px display width (7 KB / 17 KB)
// instead of the 1702px, 391 KB logo.png. Fixed width/height stop layout shift.
// `light` is the reversed, all-white logo for dark backgrounds (footer). The colour
// logo's navy mark is unreadable on navy. Built by scripts/optimize-images.mjs.

const WIDTH = 200;
const HEIGHT = 62; // 1702 x 524 source, scaled to 200px wide

export default function BrandLogo({
  light = false,
  lazy = false,
  alt = "Aivate Technologies",
}: {
  light?: boolean;
  lazy?: boolean;
  alt?: string;
}) {
  const base = `/assets/images/logo/logo${light ? "-white" : ""}`;
  return (
    <img
      src={`${base}-200.webp`}
      srcSet={`${base}-200.webp 1x, ${base}-400.webp 2x`}
      width={WIDTH}
      height={HEIGHT}
      alt={alt}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      style={{ height: "auto" }}
    />
  );
}
