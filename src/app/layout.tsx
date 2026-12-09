import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/config/site";
import "./globals.css";
import "./brand.css";

const clash = localFont({
  src: "../fonts/clash-display.woff2",
  variable: "--font-clash",
  weight: "200 700",
  display: "swap",
  adjustFontFallback: "Arial",
});
const satoshi = localFont({
  src: "../fonts/satoshi.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
  adjustFontFallback: "Arial",
});
const plex = localFont({
  src: "../fonts/plex-mono-500.woff2",
  variable: "--font-plex",
  weight: "500",
  display: "swap",
});

const marker = localFont({
  src: "../fonts/permanent-marker.woff2",
  variable: "--font-marker",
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
  themeColor: "#0c0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${clash.variable} ${satoshi.variable} ${plex.variable} ${marker.variable}`} suppressHydrationWarning>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
