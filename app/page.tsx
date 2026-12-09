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
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return <><Preloader/><ScrollProgress/><div className="home-page-motion"><SiteShell><Hero/><Marquee/><AboutIntro/><MarqueeRange/><ProjectsGallery limit={6}/><TurnkeySolutions/><TurnkeyAddOns/><InstallationProcess/><CertificationSection/><Contact/></SiteShell></div></>;
}
