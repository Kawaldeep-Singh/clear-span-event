import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Contact Us – Get a Marquee Quote", description: "Call, WhatsApp or send your event details to Clear Span Events, Saket, New Delhi, for a quote on marquees, turnkey builds and event rentals.", path: "/contact", image: "/images/installation/page36_1.jpg" });

export default function ContactPage() {
  return <SiteShell><PageHero crumb="Contact" eyebrow="Contact Clear Span Events" title="Let’s plan your event infrastructure." copy="Share your city, dates, marquee size and add-ons. Our team will help you shape a complete temporary venue." image="/images/installation/page36_1.jpg" alt="Clear Span installation team assembling an event structure"/><Contact/></SiteShell>;
}
