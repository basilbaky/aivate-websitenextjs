// The Aivate logo: the mark + "Aivate" as an image (lockup[-white]-*.webp, built by lockups() in
// scripts/optimize-images.mjs, tagline cut off) with the tagline as HTML text under it, because
// at logo size the tagline blurs as pixels. `light` is the all-white version for dark backgrounds.
// Fixed width/height stop layout shift.

const TAGLINE = ["Creative", "Digital", "AI", "Cloud"];

export default function BrandLogo({
  light = false,
  lazy = false,
  width = 200,
  alt = "Aivate Technologies",
}: {
  light?: boolean;
  lazy?: boolean;
  width?: number;
  alt?: string;
}) {
  const base = `/assets/images/logo/lockup${light ? "-white" : ""}`;
  return (
    <span className={`av-lockup${light ? " is-light" : ""}`} style={{ width }}>
      <img
        src={`${base}-240.webp`}
        srcSet={`${base}-240.webp 240w, ${base}-480.webp 480w`}
        sizes={`${width}px`}
        width={width}
        height={Math.round((width * 428) / 1653)}
        alt={alt}
        loading={lazy ? "lazy" : undefined}
        decoding="async"
      />
      <span className="av-lockup-tag" aria-hidden="true">
        {TAGLINE.map((word) => (
          <span key={word}>{word}</span>
        ))}
      </span>
    </span>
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
