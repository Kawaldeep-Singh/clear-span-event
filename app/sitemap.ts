import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

// Every public page, with how important it is relative to the others.
const pages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/marquees", priority: .9, changeFrequency: "monthly" },
  { path: "/turnkey", priority: .9, changeFrequency: "monthly" },
  { path: "/projects", priority: .8, changeFrequency: "weekly" },
  { path: "/furniture", priority: .8, changeFrequency: "monthly" },
  { path: "/washrooms", priority: .8, changeFrequency: "monthly" },
  { path: "/about", priority: .6, changeFrequency: "yearly" },
  { path: "/contact", priority: .7, changeFrequency: "yearly" }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map(page => ({ url: absoluteUrl(page.path), lastModified, changeFrequency: page.changeFrequency, priority: page.priority }));
}
