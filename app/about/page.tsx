import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import AboutIntro from "@/components/AboutIntro";
import CertificationSection from "@/components/CertificationSection";
import TeamSection from "@/components/TeamSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About Us – German Marquee Specialists", description: "15+ years of temporary event infrastructure: 5 Lakh+ sq ft of marquees delivered across 9 states by an ISO 9001:2015 certified team in New Delhi.", path: "/about", image: "/images/company/page02_1.jpg" });

export default function AboutPage() {
  return <SiteShell><PageHero crumb="About" eyebrow="About Clear Span Events" title="15 years of making temporary spaces work." copy="Meet the company behind the structures—what we stand for, how we work and the people who do it." image="/images/company/page02_1.jpg" alt="Aerial view of Clear Span temporary event structures"/><AboutIntro showVision/><CertificationSection/><TeamSection/></SiteShell>;
}
