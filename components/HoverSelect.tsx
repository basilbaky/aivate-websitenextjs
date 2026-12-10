"use client";

import type { ReactNode } from "react";

/**
 * Progressive enhancement for radio-driven steps (ProcessSteps): on fine pointers, hovering a
 * label selects its radio, so the selection follows the pointer. Selection sticks when the pointer
 * leaves, so visitors can move on to the button below. Without JS, click works.
 */
export function HoverSelect({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={className}
      onPointerOver={(e) => {
        if (e.pointerType !== "mouse") return;
        const input = (e.target as Element).closest("label")?.querySelector<HTMLInputElement>("input[type=radio]");
        if (input && !input.checked) input.checked = true;
      }}
    >
      {children}
    </div>
  );
}
