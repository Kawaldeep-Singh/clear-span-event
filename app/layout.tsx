import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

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
  title: "Clear Span Events | German Marquees & Turnkey Infrastructure",
  description: "Imported German marquees and turnkey temporary event infrastructure. 15+ years, 5 Lakh+ sq ft delivered across 9 states. ISO 9001:2015 certified.",
  icons: { icon: "/Favicon.png", shortcut: "/Favicon.png", apple: "/Favicon.png" },
  openGraph: { title: "Clear Span Events | German Marquees & Turnkey Infrastructure", description: "Imported German marquees. Complete event infrastructure. Delivered across 9 states.", type: "website", images: ["/logo-transparent.png"] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="top" className={`${inter.variable} ${playfair.variable} font-body antialiased`}><SmoothScrollProvider>{children}</SmoothScrollProvider></body></html>;
}
