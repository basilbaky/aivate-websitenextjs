import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";

// Self-hosted by next/font: preloaded, no render-blocking request to Google Fonts,
// and size-matched fallbacks so the swap causes no layout shift.
// Plus Jakarta Sans (headings) echoes the geometric Aivate wordmark; DM Sans reads
// cleanly at body sizes.
const headingFont = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

// The theme CSS reads these two variables everywhere; an inline style on <html>
// overrides its :root defaults (Manrope / Noto Sans).
const FONT_VARS = {
  "--title-font": "var(--font-heading), sans-serif",
  "--body-font": "var(--font-body), sans-serif",
} as CSSProperties;

export const metadata: Metadata = {
  title: {
    default: "Aivate Technologies",
    template: "%s | Aivate Technologies",
  },
  description: "Aivate Technologies: web development, digital marketing, cloud, ERP and AI products.",
  robots: { index: true, follow: true },
  // favicon.ico, icon.png, apple-icon.png and opengraph-image.jpg in app/ are picked
  // up by Next's metadata file conventions; set NEXT_PUBLIC_SITE_URL so share images
  // resolve to absolute URLs in production.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  openGraph: { type: "website", siteName: "Aivate Technologies" },
  twitter: { card: "summary_large_image" },
  other: { "msapplication-TileColor": "#ffffff" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

// Theme stylesheets, in the original cascade order. They are served as-is from
// /public so their relative url() references (fonts, images) keep working.
const THEME_CSS = [
  "/assets/css/bootstrap.min.css",
  "/assets/fontawesome/css/fontawesome.min.css",
  "/assets/css/flaticon.min.css",
  "/assets/css/fancybox.min.css",
  "/assets/css/swiper-bundle.min.css",
  "/assets/css/animate.min.css",
  "/assets/css/select2.min.css",
  "/assets/css/jquery-ui.min.css",
  "/assets/css/odometer.css",
  "/assets/css/style.css",
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`no-js ${headingFont.variable} ${bodyFont.variable}`}
      style={FONT_VARS}
      suppressHydrationWarning
    >
      <body id="body" suppressHydrationWarning>
        {THEME_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} precedence="theme" />
        ))}
        {children}
      </body>
    </html>
  );
}
