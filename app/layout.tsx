import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: {
    default: "Aivate Technologies",
    template: "%s | Aivate Technologies",
  },
  description: "Aivate Technologies: web development, digital marketing, cloud, ERP and AI products.",
  robots: { index: true, follow: true },
  icons: { icon: { url: "/assets/images/favicons/favicon.png", sizes: "32x32", type: "image/png" } },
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
  "https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Noto+Sans:ital,wght@0,100..900;1,100..900&display=swap",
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
    <html lang="en" className="no-js" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body id="body" suppressHydrationWarning>
        {THEME_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} precedence="theme" />
        ))}
        {children}
      </body>
    </html>
  );
}
