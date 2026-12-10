import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { DEFAULT_OG_IMAGE, LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";

// Self-hosted (OFL-licensed) variable fonts: the build never has to fetch from Google Fonts.
const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal", display: "swap", variable: "--font-inter", fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"] });
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" }
  ],
  display: "swap",
  variable: "--font-playfair",
  fallback: ["Georgia", "Times New Roman", "serif"]
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Clear Span Events | German Marquees & Turnkey Infrastructure", template: `%s | ${SITE_NAME}` },
  description: "Imported German marquees and turnkey temporary event infrastructure. 15+ years, 5 Lakh+ sq ft delivered across 9 states. ISO 9001:2015 certified.",
  applicationName: SITE_NAME,
  authors: [{ name: LEGAL_NAME }],
  creator: LEGAL_NAME,
  publisher: LEGAL_NAME,
  category: "Event infrastructure",
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Clear Span Events German marquee" }] },
  twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE] },
  // Search Console / Bing ownership checks: set these env vars to the codes they give you.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined
  }
};

export const viewport: Viewport = { themeColor: "#06264D", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN" suppressHydrationWarning><body id="top" className={`${inter.variable} ${playfair.variable} font-body antialiased`}><SmoothScrollProvider>{children}</SmoothScrollProvider></body></html>;
}
