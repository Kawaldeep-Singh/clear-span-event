import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import MarqueeRange from "@/components/MarqueeRange";
import HardGlassWalls from "@/components/HardGlassWalls";
import InstallationProcess from "@/components/InstallationProcess";
import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "German Marquees & Pagodas on Hire", description: "Hire imported German clear-span marquees, pagodas and hard-wall or glass-wall structures for weddings, exhibitions and corporate events across India.", path: "/marquees", image: "/images/structures/hero-media-centre-4k.jpg" });

export default function MarqueesPage() {
  return <SiteShell><PageHero crumb="Marquees" eyebrow="Imported German marquees" title="Flexible clear-span marquees & pagodas." copy="Plan a temporary venue around your site, event format and guest count—with hard-wall and glass-wall options available." image="/images/structures/hero-media-centre-4k.jpg" alt="Clear-span German marquee with glass walls built as a media centre for a golf championship"/><MarqueeRange/><HardGlassWalls/><InstallationProcess/><Contact/></SiteShell>;
}
