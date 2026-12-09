/**
 * Second line of a heading with a rotating word, e.g. the home H1:
 * "Your AI-powered / [marketing] agency".
 *
 * How it works (pure CSS, server component, no JavaScript):
 * - The words are stacked in a vertical strip inside a one-line window
 *   (.av-rotate). The window is as wide as the widest word, and each word is
 *   right-aligned so it always sits next to `after` ("agency") with no gap.
 * - Animation 1 rolls the strip up one row at a time (translateY).
 * - Animation 2 slides the whole line sideways (translateX) so the visible
 *   "word + agency" stays centred, using each word's width in em.
 * - Both are transform-only (GPU-composited): no reflow and no layout shift.
 *   They live on nested elements that always mount together and share one
 *   duration and easing, so they cannot drift apart. The first word is
 *   repeated at the end of the strip so the loop wraps seamlessly.
 *
 * SEO/AEO/GEO: only the first word is real text; the others are CSS
 * pseudo-content (`data-word`, aria-hidden), so crawlers, AI assistants and
 * screen readers read one clean sentence ("Your AI-powered marketing agency").
 * The first word is visible at t=0 (no LCP delay). With prefers-reduced-motion
 * the line rests, centred, on the first word.
 *
 * `em` = the word's rendered width in em at the heading font (measure in the
 * browser: span width / font-size; it is the same at every viewport). If the
 * font or letter-spacing changes, re-measure.
 */
type Word = { text: string; em: number };

const STEP = 2.6; // seconds per word
const HOLD = 0.8; // share of each turn the word stands still
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

const pct = (n: number) => `${+n.toFixed(3)}%`;

export function RotatingWord({ words, after }: { words: Word[]; after: string }) {
  const n = words.length;
  const widest = Math.max(...words.map((w) => w.em));
  const shift = (w: Word) => `translateX(${+(-(widest - w.em) / 2).toFixed(3)}em)`;
  const turn = 100 / n;
  const rows = n + 1; // + the repeated first word

  let roll = "";
  let slide = "";
  words.forEach((w, k) => {
    const at = `${pct(k * turn)}, ${pct(k * turn + turn * HOLD)}`;
    roll += `${at}{transform:translateY(${pct((-k * 100) / rows)})}`;
    slide += `${at}{transform:${shift(w)}}`;
  });
  roll += `100%{transform:translateY(${pct((-n * 100) / rows)})}`;
  slide += `100%{transform:${shift(words[0])}}`;
  const css = `@keyframes av-rotate-roll{${roll}}@keyframes av-rotate-slide{${slide}}`;
  const anim = (name: string) => `${name} ${n * STEP}s ${EASE} infinite`;

  const [first, ...rest] = words;
  return (
    <span className="av-rotate-line">
      <style href="av-rotate" precedence="default">
        {css}
      </style>
      <span className="av-rotate-shift" style={{ transform: shift(first), animation: anim("av-rotate-slide") }}>
        <span className="av-rotate">
          <span className="av-rotate-track" style={{ animation: anim("av-rotate-roll") }}>
            <span>{first.text}</span>
            {[...rest, first].map((w, i) => (
              <span key={i} data-word={w.text} aria-hidden="true" />
            ))}
          </span>
        </span>{" "}
        {after}
      </span>
    </span>
  );
}
