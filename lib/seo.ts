import type { Metadata } from "next";

/** Public address of the live site. Set NEXT_PUBLIC_SITE_URL in production (no trailing slash). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://clearspanevents.com").replace(/\/+$/, "");
export const SITE_NAME = "Clear Span Events";
export const LEGAL_NAME = "Clear Span Events Pvt. Ltd.";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

type PageSeo = {
  /** Page title; the layout adds " | Clear Span Events" unless `absoluteTitle` is set. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  /** Share image (site path). Defaults to the branded OG image. */
  image?: string;
  imageAlt?: string;
};

/** Full metadata for a public page: unique title & description, canonical URL, Open Graph and Twitter card. */
export function pageMetadata({ title, absoluteTitle, description, path, image = DEFAULT_OG_IMAGE, imageAlt }: PageSeo): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const images = [{ url: image, alt: imageAlt || shareTitle, ...(image === DEFAULT_OG_IMAGE ? { width: 1200, height: 630 } : {}) }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url: path, title: shareTitle, description, images },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: images.map(i => i.url) }
  };
}
