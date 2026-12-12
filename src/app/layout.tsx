import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/config/site";
import "./globals.css";
import "./brand.css";

// V2 type system (DESIGN-PLAN §4): Bricolage Grotesque display, Schibsted Grotesk text, Fragment Mono for code/data only
const bricolage = localFont({
  src: "../fonts/bricolage.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: "Arial",
});
const schibsted = localFont({
  src: "../fonts/schibsted.woff2",
  variable: "--font-schibsted",
  weight: "400 900",
  display: "swap",
  adjustFontFallback: "Arial",
});
const marker = localFont({
  src: "../fonts/permanent-marker.woff2",
  variable: "--font-marker",
  weight: "400",
  display: "swap",
  preload: false,
});
const fragment = localFont({
  src: "../fonts/fragment-mono.woff2",
  variable: "--font-fragment",
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Free online tools. No accounts. No paywalls.`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: { type: "website", siteName: SITE.name, images: [{ url: "/og.png", width: 1200, height: 630, alt: "UNFCK: the internet, unfcked." }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "32x32" }], apple: "/apple-touch-icon.png" },
  manifest: "/manifest.webmanifest",
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${schibsted.variable} ${fragment.variable} ${marker.variable}`} suppressHydrationWarning>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
