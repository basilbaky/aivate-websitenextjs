"use client";

import { useEffect, useRef, useState } from "react";

type Open = { slug: string; client: string; industry: string; title: string } | null;

/**
 * Behaviour for the reels strip just before it (ReelStrip):
 * 1. Cards play their short loop silently while on screen and pause when they leave it. Videos ship
 *    with data-src only and load when first seen, so the page costs no video bytes at load.
 *    Reduced-motion and data-saver visitors keep the still posters.
 * 2. Sound only on click (or tap, or Enter): a centred modal <dialog> plays the full clip with sound
 *    (<slug>-full.webm/mp4, fetched only now), under the client's name and industry. The strip pauses
 *    meanwhile. Esc, the close button or a click on the backdrop closes it.
 */
export function ReelPlayer() {
  const anchor = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState<Open>(null);

  useEffect(() => {
    const region = anchor.current?.previousElementSibling as HTMLElement | null;
    if (!region) return;

    const onClick = (e: MouseEvent) => {
      const card = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-reel]") : null;
      if (!card) return;
      const { reel, client = "", industry = "", title = "" } = card.dataset;
      setOpen({ slug: reel!, client, industry, title });
    };
    region.addEventListener("click", onClick);
    return () => region.removeEventListener("click", onClick);
  }, []);

  // Silent loops: play what is on screen, unless the popup is open.
  useEffect(() => {
    const region = anchor.current?.previousElementSibling as HTMLElement | null;
    if (!region || open) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const videos = [...region.querySelectorAll("video")];
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const v = target as HTMLVideoElement;
        if (!isIntersecting) {
          v.pause();
          continue;
        }
        if (!v.dataset.loaded) {
          v.dataset.loaded = "true";
          v.querySelectorAll("source").forEach((s) => (s.src = s.dataset.src ?? ""));
          v.load();
        }
        v.muted = true;
        v.play().catch(() => {});
      }
    });
    const onPlaying = (e: Event) => ((e.target as HTMLVideoElement).dataset.playing = "true");
    region.addEventListener("playing", onPlaying, true); // media events don't bubble: capture
    videos.forEach((v) => observer.observe(v));
    return () => {
      observer.disconnect();
      videos.forEach((v) => v.pause());
      region.removeEventListener("playing", onPlaying, true);
    };
  }, [open]);

  // Open: show the dialog, then load and play with sound (still inside the click's user activation).
  useEffect(() => {
    const d = dialog.current;
    const v = player.current;
    if (!open || !d || !v) return;
    if (!d.open) d.showModal();
    v.load();
    v.play().catch(() => {});
  }, [open]);

  const close = () => dialog.current?.close();

  return (
    <>
      <span ref={anchor} hidden />
      <dialog
        ref={dialog}
        className="av-reel-dialog"
        aria-labelledby="av-reel-dialog-name"
        onClose={() => {
          player.current?.pause();
          setOpen(null);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on the backdrop
        }}
      >
        <div className="av-reel-player">
          <div className="av-reel-head">
            <div>
              <span className="av-reel-head-industry">{open?.industry}</span>
              {/* Only while open: an always-present, empty heading is flagged by SEO and accessibility tools. */}
              {open && (
                <h2 id="av-reel-dialog-name" className="av-reel-head-name">
                  {open.client}
                </h2>
              )}
            </div>
            <button type="button" className="av-reel-close" onClick={close} aria-label="Close video">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3 3 13" />
              </svg>
            </button>
          </div>
          <video
            ref={player}
            controls
            playsInline
            preload="none"
            poster={open ? `/videos/reels/${open.slug}.webp` : undefined}
            aria-label={open ? `${open.client}: ${open.title}` : undefined}
          >
            {open && (
              <>
                <source src={`/videos/reels/${open.slug}-full.webm`} type="video/webm" />
                <source src={`/videos/reels/${open.slug}-full.mp4`} type="video/mp4" />
              </>
            )}
          </video>
        </div>
      </dialog>
    </>
  );
}
