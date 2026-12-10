import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import TurnkeySolutions from "@/components/TurnkeySolutions";
import TurnkeyAddOns from "@/components/TurnkeyAddOns";
import InstallationProcess from "@/components/InstallationProcess";
import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Turnkey Event Infrastructure", description: "Flooring, Maxima stalls, air conditioning, power, draping, furniture and washrooms planned and installed with your marquee by one coordinated team.", path: "/turnkey", image: "/images/projects/page13_2.jpg" });

export default function TurnkeyPage() {
  return <SiteShell><PageHero crumb="Turnkey" eyebrow="Complete temporary event infrastructure" title="From marquee shell to event-ready venue." copy="Bring flooring, stalls, climate control, power, draping and guest add-ons together through one coordinated team." image="/images/projects/page13_2.jpg" alt="Large temporary event marquee installation"/><TurnkeySolutions/><InstallationProcess/><TurnkeyAddOns/><Contact/></SiteShell>;
}
