// The Aivate logo, served as WebP at 1x/2x of its ~200px display width (7 KB / 17 KB)
// instead of the 1702px, 391 KB logo.png. Fixed width/height stop layout shift.
// `light` is the reversed, all-white logo for dark backgrounds. The colour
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

/**
 * The logo mark alone (the "A" with the dot and swoosh, no wordmark or tagline), cropped
 * from logo.png by logoMark() in scripts/optimize-images.mjs. Used big in the footer.
 */
export function BrandMark({ width = 112, alt = "" }: { width?: number; alt?: string }) {
  return (
    <img
      src="/assets/images/logo/mark-120.webp"
      srcSet="/assets/images/logo/mark-120.webp 120w, /assets/images/logo/mark-240.webp 240w"
      sizes={`${width}px`}
      width={width}
      height={Math.round((width * 436) / 528)}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

/** The "Aivate" wordmark alone (no mark, no tagline), cropped by logoMark() in optimize-images.mjs. */
export function BrandWordmark({ width = 160, light = false, alt = "" }: { width?: number; light?: boolean; alt?: string }) {
  // `light` = all-white wordmark for dark or coloured surfaces (the footer).
  const base = `/assets/images/logo/wordmark${light ? "-white" : ""}`;
  return (
    <img
      src={`${base}-200.webp`}
      srcSet={`${base}-200.webp 200w, ${base}-400.webp 400w`}
      sizes={`${width}px`}
      width={width}
      height={Math.round((width * 284) / 1124)}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

/**
 * The full logo for dark surfaces (the footer's navy band): white mark + "Aivate" as an image
 * (lockup-white-*.webp, built by lockupWhite() in optimize-images.mjs, tagline cut off), with the
 * "Creative | Digital | AI | Cloud" tagline set as text, because at footer size the tagline pixels blur.
 */
export function BrandLockupLight({ width = 210 }: { width?: number }) {
  return (
    <span className="av-lockup" style={{ width }}>
      <img
        src="/assets/images/logo/lockup-white-240.webp"
        srcSet="/assets/images/logo/lockup-white-240.webp 240w, /assets/images/logo/lockup-white-480.webp 480w"
        sizes={`${width}px`}
        width={width}
        height={Math.round((width * 428) / 1653)}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className="av-lockup-tag" aria-hidden="true">
        <span>Creative</span>
        <i>|</i>
        <span>Digital</span>
        <i>|</i>
        <span>AI</span>
        <i>|</i>
        <span>Cloud</span>
      </span>
    </span>
  );
}
