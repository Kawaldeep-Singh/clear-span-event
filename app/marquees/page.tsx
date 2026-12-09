import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import MarqueeRange from "@/components/MarqueeRange";
import HardGlassWalls from "@/components/HardGlassWalls";
import InstallationProcess from "@/components/InstallationProcess";
import Contact from "@/components/Contact";

export default function MarqueesPage() {
  return <SiteShell><PageHero crumb="Marquees" eyebrow="Imported German marquees" title="Flexible clear-span marquees & pagodas." copy="Plan a temporary venue around your site, event format and guest count—with hard-wall and glass-wall options available." image="/images/structures/page09_1.jpg" alt="Clear Span German marquee structure at an event venue"/><MarqueeRange/><HardGlassWalls/><InstallationProcess/><Contact/></SiteShell>;
}
