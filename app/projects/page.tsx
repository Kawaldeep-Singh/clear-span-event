import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import ProjectsGallery from "@/components/ProjectsGallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Marquee & Event Projects", description: "Marquees and temporary event venues built by Clear Span Events for product launches, golf championships, corporate ceremonies and weddings.", path: "/projects", image: "/images/projects/page25_1.jpg" });

export default function ProjectsPage() {
  return <SiteShell><PageHero crumb="Projects" eyebrow="Marquee & event projects" title="Real builds. Memorable events." copy="Explore marquees and temporary event environments delivered for product launches, brand activations, corporate events and weddings." image="/images/projects/page25_1.jpg" alt="Glass-fronted Garnier activation marquee with a green lawn entrance"/><ProjectsGallery/></SiteShell>;
}
