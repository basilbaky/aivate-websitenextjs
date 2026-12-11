import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Inter_Tight } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { SHARE_IMAGE, organizationSchema, websiteSchema } from "@/lib/seo";
import "./aivate.css";

// Self-hosted by next/font: preloaded, no render-blocking request to Google Fonts,
// and size-matched fallbacks so the swap causes no layout shift.
// Inter Tight (headings, used light and uppercase for display type) and Inter (body)
// match the clean neo-grotesk typography of the superside.com reference.
const headingFont = Inter_Tight({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
// Accent serif (client names on cards, the italic word in the blog title). Not preloaded.
const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

// The legacy theme CSS reads these two variables; an inline style on <html>
// overrides its :root defaults (Manrope / Noto Sans).
const FONT_VARS = {
  "--title-font": "var(--font-heading), sans-serif",
  "--body-font": "var(--font-body), sans-serif",
} as CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Aivate Technologies | AI-Driven Growth Agency",
    template: "%s | Aivate",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_CA",
    url: "/",
    title: "Aivate Technologies | AI-Driven Growth Agency",
    description: SITE.description,
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE.url] },
  formatDetection: { telephone: false },
  other: { "msapplication-TileColor": "#020a24" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f6fa",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`no-js ${headingFont.variable} ${bodyFont.variable} ${serifFont.variable}`}
      style={FONT_VARS}
      suppressHydrationWarning
    >
      <body id="body" suppressHydrationWarning>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {children}
      </body>
    </html>
  );
}
