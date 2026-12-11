// Line icons (24px grid, stroked in currentColor), used by the product cards and the header menus.

export const PRODUCT_ICONS: Record<string, string> = {
  CURA: "M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5ZM9 10h7M9 14h4",
  VOCO: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3",
  VOLT: "M4 18a9 9 0 1 1 16 0M12 14l4-5M10.500 14.500a1.500 1.500 0 1 0 3 0 1.500 1.500 0 1 0-3 0",
  NOHO: "M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h7",
  SNIP: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.500 4.500 0 0 0 1 9ZM9.500 13.500h5",
  CHMP: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6ZM8.500 12l2.500 2.500 4.500-5",
  RIVA: "M3 7h12v10H3ZM15 11l6-3v8l-6-3",
};

/** Keyed by service slug. */
export const SERVICE_ICONS: Record<string, string> = {
  "ai-automation": "M12 3l2 5.500 5.500 2-5.500 2-2 5.500-2-5.500-5.500-2 5.500-2ZM19 16v5M16.500 18.500h5",
  "web-development": "M3 5h18v14H3ZM3 9h18M10 12.500 8 14.500l2 2M14 12.500l2 2-2 2",
  seo: "M4 10.500a6.500 6.500 0 1 0 13 0 6.500 6.500 0 1 0-13 0ZM15.500 15.500 20 20",
  "paid-ads-social-media": "M4 10v4h3l9 5V5l-9 5ZM7 14l1.500 6h2.500M19.500 9.500v5",
  cloud: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.500 4.500 0 0 0 1 9Z",
  erp: "M12 3l9 5-9 5-9-5ZM3 12.500l9 5 9-5M3 17l9 5 9-5",
};

/** The extra rows in the header's Services menu. */
export const MENU_ICONS = {
  aiSearch: "M4 5h16v11H10l-5 4v-4H4ZM12 7.500l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1Z",
  googleAds: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0ZM8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM12 12l8-8",
  social: "M8 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0ZM22 5.500a3 3 0 1 0-6 0 3 3 0 1 0 6 0ZM22 18.500a3 3 0 1 0-6 0 3 3 0 1 0 6 0ZM7.700 10.700l8.600-4M7.700 13.300l8.600 4",
  reels: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0ZM10 8.500l6 3.500-6 3.500Z",
  store: "M5 8h14l-1 13H6ZM9 10V7a3 3 0 0 1 6 0v3",
  workflow: "M3 4h6v6H3ZM15 14h6v6h-6ZM9 7h5a4 4 0 0 1 4 4v3",
  data: "M4 20V10M10 20V4M16 20v-7M22 20H2",
};
