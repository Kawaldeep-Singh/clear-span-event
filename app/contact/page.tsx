import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";

export default function ContactPage() {
  return <SiteShell><PageHero crumb="Contact" eyebrow="Talk to Clear Span Events" title="Let’s plan your event infrastructure." copy="Share your city, dates, marquee size and add-ons. Our team will help you shape a complete temporary venue." image="/images/installation/page36_1.jpg" alt="Clear Span installation team assembling an event structure"/><Contact/></SiteShell>;
}
