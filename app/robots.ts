import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Preview/staging deployments must never be indexed: only the production deployment is crawlable.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    // Public image routes under /api stay crawlable; only the admin area and admin API are blocked.
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin", "/api/leads"] },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL
  };
}
