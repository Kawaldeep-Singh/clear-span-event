import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import ProjectsGallery from "@/components/ProjectsGallery";
import CertificationSection from "@/components/CertificationSection";
import Contact from "@/components/Contact";

export default function ProjectsPage() {
  return <SiteShell><PageHero eyebrow="Project portfolio" title="Real builds. Memorable events." copy="Explore marquees and temporary event environments delivered for product launches, brand activations, corporate events and weddings." image="/images/projects/page17_1.jpg" alt="Microsoft Noida event marquee installation"/><ProjectsGallery/><CertificationSection/><Contact/></SiteShell>;
}
