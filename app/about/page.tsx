import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import AboutIntro from "@/components/AboutIntro";
import CertificationSection from "@/components/CertificationSection";
import TeamSection from "@/components/TeamSection";
import InstallationProcess from "@/components/InstallationProcess";
import Contact from "@/components/Contact";

export default function AboutPage() {
  return <SiteShell><PageHero crumb="About" eyebrow="Clear Span Events" title="15 years of making temporary spaces work." copy="We deliver imported German marquees and turnkey event infrastructure across 9 states—backed by 5 Lakh+ square feet delivered and ISO 9001:2015 certification." image="/images/company/page02_1.jpg" alt="Aerial view of Clear Span temporary event structures"/><AboutIntro showVision/><CertificationSection/><TeamSection/><InstallationProcess/><Contact/></SiteShell>;
}
