"use client";

import { useRef, type ReactNode } from "react";

/**
 * Progressive enhancement for radio-driven pickers (ProcessSteps, the /portfolio hero): on fine pointers, hovering a
 * label selects its radio, so the selection follows the pointer. Selection sticks when the pointer
 * leaves, so visitors can move on to the button below. Without JS, click works.
 *
 * An element with `data-pick="<radio id>"` (the hero's website links) selects that radio when the
 * mouse moves over it, so clicking it still follows the link.
 */
export function HoverSelect({ className, children }: { className?: string; children: ReactNode }) {
  const pickedAt = useRef(0);
  return (
    <div
      className={className}
      // pointermove, not pointerover: windows sliding under a still mouse must not trigger another
      // switch. The pause lets one roll finish before the next can start.
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || e.timeStamp - pickedAt.current < 800) return;
        const id = (e.target as Element).closest<HTMLElement>("[data-pick]")?.dataset.pick;
        const input = id ? (document.getElementById(id) as HTMLInputElement | null) : null;
        if (input && !input.checked) {
          input.checked = true;
          pickedAt.current = e.timeStamp;
        }
      }}
      onPointerOver={(e) => {
        if (e.pointerType !== "mouse") return;
        // `control` is the label's radio, whether it sits inside the label or is linked by `for`.
        const input = (e.target as Element).closest("label")?.control as HTMLInputElement | null | undefined;
        if (input && !input.checked) input.checked = true;
      }}
    >
      {children}
    </div>
  );
}
