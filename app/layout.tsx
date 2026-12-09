import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Clear Span Events | German Marquees & Turnkey Infrastructure",
  description: "Imported German marquees and turnkey temporary event infrastructure. 15+ years, 5 Lakh+ sq ft delivered across 9 states. ISO 9001:2015 certified.",
  icons: { icon: "/Favicon.png", shortcut: "/Favicon.png", apple: "/Favicon.png" },
  openGraph: { title: "Clear Span Events | German Marquees & Turnkey Infrastructure", description: "Imported German marquees. Complete event infrastructure. Delivered across 9 states.", type: "website", images: ["/logo-transparent.png"] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="top" className={`${inter.variable} ${playfair.variable} font-body antialiased`}><SmoothScrollProvider>{children}</SmoothScrollProvider></body></html>;
}
