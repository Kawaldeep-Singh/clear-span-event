import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import WashroomShowcase from "@/components/WashroomShowcase";
import WashroomGallery from "@/components/WashroomGallery";
import RentalCatalogue from "@/components/RentalCatalogue";
import { EnquiryProvider } from "@/components/Enquiry";
import Contact from "@/components/Contact";
import { eventEssentials } from "@/data/rentals";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Luxury Portable Washrooms on Rent", description: "Air-conditioned luxury washroom trailers with separate male and female sections, plus chemical toilets and hand-wash stations for events.", path: "/washrooms", image: "/images/washroom-interior-4.jpg" });

const hygiene = eventEssentials.filter(item => item.category === "Comfort & hygiene");

export default function WashroomsPage() {
  return <SiteShell><PageHero crumb="Washrooms" eyebrow="Portable washroom rental" title="Washrooms your guests won’t mind using." copy="Luxury washroom trailers with marble-look interiors, separate male and female sections, and cleaning throughout the event." image="/images/washroom-interior-4.jpg" alt="Luxury washroom trailer interior with basins and backlit mirrors"/>
    <EnquiryProvider>
      <WashroomShowcase/>
      <WashroomGallery/>
      <RentalCatalogue id="hygiene" tone="warm" eyebrow="Also available" title="Comfort & hygiene" accent="extras." description="Chemical toilets, hand-wash stations and tower ACs for large grounds, back-of-house and crew areas." categories={["All"]} items={hygiene}/>
      <Contact/>
    </EnquiryProvider>
  </SiteShell>;
}
