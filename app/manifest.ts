import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Clear Span Events",
    short_name: "Clear Span",
    description: "Imported German marquees and turnkey event infrastructure.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#06264D",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
    ]
  };
}
