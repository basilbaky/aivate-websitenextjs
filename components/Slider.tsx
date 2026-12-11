"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

/**
 * A sideways scroller with clickable dots, one per screenful. The track is a native
 * scroll-snap list (swipe and trackpad work, also without JS); this only draws the dots.
 */
export default function Slider({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(0);

  /** Width of one screenful, including the gap that follows it. */
  const step = (el: HTMLElement) => el.clientWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const gap = step(el) - el.clientWidth;
    const count = Math.ceil((el.scrollWidth + gap) / step(el) - 0.05);
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setPages(count);
    setPage(atEnd ? count - 1 : Math.round(el.scrollLeft / step(el)));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  return (
    <div className="av-slider">
      <ul className="av-products" ref={track} onScroll={update} aria-label={label}>
        {children}
      </ul>
      <div className="av-dots">
        {pages > 1 &&
          Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show page ${i + 1} of ${pages}`}
              aria-current={i === page}
              onClick={() => track.current?.scrollTo({ left: i * step(track.current), behavior: "smooth" })}
            />
          ))}
      </div>
    </div>
  );
}
