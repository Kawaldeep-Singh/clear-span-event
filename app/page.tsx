import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import AboutIntro from "@/components/AboutIntro";
import MarqueeRange from "@/components/MarqueeRange";
import TurnkeyAddOns from "@/components/TurnkeyAddOns";
import TurnkeySolutions from "@/components/TurnkeySolutions";
import ProjectsGallery from "@/components/ProjectsGallery";
import InstallationProcess from "@/components/InstallationProcess";
import CertificationSection from "@/components/CertificationSection";
import Contact from "@/components/Contact";
import SiteShell from "@/components/SiteShell";
import { getHeroSettings } from "@/lib/settings-server";
import { getPublicProjects } from "@/lib/projects-server";
import { HOME_PROJECTS } from "@/lib/projects";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "German Marquees & Turnkey Event Infrastructure | Clear Span", absoluteTitle: true, description: "Imported German marquees, pagodas and turnkey event infrastructure on hire. 15+ years, 5 Lakh+ sq ft delivered across 9 states. ISO 9001:2015 certified.", path: "/" });

export default async function Home() {
  const [hero, { projects }] = await Promise.all([getHeroSettings(), getPublicProjects()]);
  return <><Preloader/><ScrollProgress/><div className="home-page-motion"><SiteShell><Hero hero={hero}/><Marquee/><AboutIntro/><MarqueeRange full/><ProjectsGallery projects={projects.slice(0, HOME_PROJECTS)} limit={HOME_PROJECTS}/><TurnkeySolutions/><TurnkeyAddOns/><InstallationProcess/><CertificationSection/><Contact/></SiteShell></div></>;
}
