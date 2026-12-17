import JsonLd from "./JsonLd";
import { absoluteUrl, LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";
import type { SiteSettings } from "@/lib/settings";

const services = [
  { name: "German marquee hire", path: "/marquees" },
  { name: "Pagoda and gazebo hire", path: "/marquees" },
  { name: "Turnkey event infrastructure", path: "/turnkey" },
  { name: "Event furniture rental", path: "/furniture" },
  { name: "Luxury portable washroom rental", path: "/washrooms" }
];

/** Organization / local business details for search engines, using the contact details set in the admin panel. */
export default function BusinessSchema({ settings }: { settings: SiteSettings }) {
  const postalCode = settings.address.match(/\b\d{6}\b/)?.[0];
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo-transparent.png"),
    image: absoluteUrl("/og-image.jpg"),
    description: "Imported German marquees and turnkey temporary event infrastructure, delivered across 9 states. ISO 9001:2015 certified.",
    telephone: settings.phones[0]?.phone,
    email: settings.email,
    address: { "@type": "PostalAddress", streetAddress: settings.address, addressLocality: "New Delhi", addressRegion: "Delhi", ...(postalCode ? { postalCode } : {}), addressCountry: "IN" },
    ...(settings.corporateAddress ? { location: { "@type": "Place", name: "Corporate office", address: settings.corporateAddress } } : {}),
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: settings.phones.map(person => ({ "@type": "ContactPoint", telephone: person.phone, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi"], ...(person.name ? { name: person.name } : {}), ...(person.email ? { email: person.email } : {}) })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Event infrastructure services",
      itemListElement: services.map(service => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.name, url: absoluteUrl(service.path) } }))
    }
  };
  const website = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: absoluteUrl("/"), name: SITE_NAME, publisher: { "@id": `${SITE_URL}/#business` }, inLanguage: "en-IN" };
  return <JsonLd data={[business, website]} />;
}
