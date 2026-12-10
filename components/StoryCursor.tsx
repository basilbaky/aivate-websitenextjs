"use client";

import { useEffect, useRef } from "react";

/**
 * The reference's "Expand +" cursor: a blurred glass bubble that follows the pointer over the
 * success-story cards (fine pointers only). It moves by transform, only while the pointer is
 * over a card, and it is decorative (aria-hidden): each card's name is the real link.
 */
export function StoryCursor({ label = "Expand" }: { label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bubble = ref.current;
    const region = bubble?.previousElementSibling as HTMLElement | null; // the .av-stories row
    if (!bubble || !region || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const onCard = (e.target as Element).closest(".av-story");
      bubble.dataset.on = onCard ? "true" : "false";
      bubble.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    const leave = () => (bubble.dataset.on = "false");
    region.addEventListener("pointermove", move, { passive: true });
    region.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", leave, { passive: true });
    return () => {
      region.removeEventListener("pointermove", move);
      region.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", leave);
    };
  }, []);
  return (
    <div ref={ref} className="av-story-cursor" aria-hidden="true" data-on="false">
      <span>
        {label} <span className="av-story-plus">+</span>
      </span>
    </div>
  );
}
