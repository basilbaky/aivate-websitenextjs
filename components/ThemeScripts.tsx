"use client";

import { useEffect } from "react";

// The original jQuery theme, in the exact order the static pages loaded it.
const CORE_SCRIPTS = [
  "/assets/js/vendor/jquery-3.7.1.min.js",
  "/assets/js/bootstrap.min.js",
  "/assets/js/gsap.min.js",
  "/assets/js/ScrollSmoother.js",
  "/assets/js/gsap-scroll-to-plugin.min.js",
  "/assets/js/ScrollTrigger.min.js",
  "/assets/js/swiper-bundle.min.js",
  "/assets/js/marquee.min.js",
  "/assets/js/jquery.fancybox.js",
  "/assets/js/select2.min.js",
  "/assets/js/jquery-ui.min.js",
  "/assets/js/jquery.validate.min.js",
  "/assets/js/jquery.appear.js",
  "/assets/js/jquery.odometer.min.js",
  "/assets/js/wow.min.js",
  "/assets/js/imagesloaded.pkgd.min.js",
  "/assets/js/isotope.pkgd.min.js",
  "/assets/js/lenis.min.js",
  "/assets/js/splite-type.min.js",
  "/assets/js/vanilla-tilt.min.js",
];

function loadScript(src: string): Promise<void> {
  return new Promise((resolve) => {
    const el = document.createElement("script");
    el.src = src;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = () => {
      console.error(`[theme] failed to load ${src}`);
      resolve(); // keep going, like a static page would
    };
    document.body.appendChild(el);
  });
}

type Props = {
  /** Scripts that must run before main.js (e.g. three.js on the home page). */
  before?: string[];
  /** Page-specific scripts that run after the theme is initialised. */
  after?: string[];
};

/**
 * Loads the legacy jQuery theme after React has hydrated, so jQuery's DOM
 * changes (cloned menus, sliders, counters) never conflict with hydration.
 *
 * main.js was written for a static page: it listens for DOMContentLoaded and
 * window "load". Those may already have fired by the time we get here, so we
 * replay whichever ones the browser has already sent.
 *
 * Pages link to each other with plain <a> tags, so every navigation is a full
 * document load and this runs exactly once per page, as on the old site.
 */
export default function ThemeScripts({ before = [], after = [] }: Props) {
  useEffect(() => {
    const w = window as Window & { __themeLoaded?: boolean };
    if (w.__themeLoaded) return; // React Strict Mode runs effects twice in dev
    w.__themeLoaded = true;

    (async () => {
      for (const src of [...CORE_SCRIPTS, ...before, "/assets/js/main.js"]) await loadScript(src);

      if (document.readyState !== "loading") document.dispatchEvent(new Event("DOMContentLoaded"));
      if (document.readyState === "complete") window.dispatchEvent(new Event("load"));

      for (const src of after) await loadScript(src);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once per document
  }, []);

  return null;
}
