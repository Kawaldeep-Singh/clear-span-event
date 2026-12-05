import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import MarqueeRange from "@/components/MarqueeRange";
import HardGlassWalls from "@/components/HardGlassWalls";
import TurnkeySolutions from "@/components/TurnkeySolutions";
import ProjectsGallery from "@/components/ProjectsGallery";
import CertificationSection from "@/components/CertificationSection";
import TeamSection from "@/components/TeamSection";
import InstallationProcess from "@/components/InstallationProcess";
import TurnkeyAddOns from "@/components/TurnkeyAddOns";
import Contact from "@/components/Contact";
import SiteShell from "@/components/SiteShell";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return <><Preloader/><ScrollProgress/><div className="home-page-motion"><SiteShell><Hero/><Marquee/><MarqueeRange/><HardGlassWalls/><TurnkeySolutions/><ProjectsGallery limit={7}/><CertificationSection/><TeamSection/><InstallationProcess/><TurnkeyAddOns/><Contact/></SiteShell></div></>;
}
