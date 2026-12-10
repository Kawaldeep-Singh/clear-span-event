import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import RentalCatalogue from "@/components/RentalCatalogue";
import { EnquiryProvider } from "@/components/Enquiry";
import Contact from "@/components/Contact";
import { eventEssentials, essentialCategories, luxuryCategories, luxuryFurniture, showRentalPrices } from "@/data/rentals";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Event Furniture on Rent", description: "Luxury sofas, dining chairs, marble tables, office sets, podiums and queue managers on rent for events in Delhi NCR and across India.", path: "/furniture", image: "/images/weddings-udaipur/page31_2.jpg" });

export default function FurniturePage() {
  return <SiteShell><PageHero crumb="Furniture" eyebrow="Furniture rental" title="Furnish the venue, not just the space." copy="Luxury lounges, dining sets, office furniture and event essentials from our own inventory—delivered, set up and collected by our crew." image="/images/weddings-udaipur/page31_2.jpg" alt="Lounge furniture arranged inside a glass-walled marquee"/>
    <EnquiryProvider>
      <RentalCatalogue id="luxury" eyebrow="Luxury collection" title="Pieces that set" accent="the tone." description="Sofas, marble tables, cane accents and office sets—with live stock counts. Tap “Enquire” to shortlist pieces for your quote." categories={luxuryCategories} items={luxuryFurniture} note={showRentalPrices ? "Rates are indicative and per item as listed in our catalogue. Final pricing, delivery and set-up are confirmed in your quote." : undefined}/>
      <RentalCatalogue id="essentials" tone="warm" eyebrow="Event essentials" title="The practical side," accent="covered." description="Bar stools, standing tables, white lounges, stage chairs, queue managers, tower ACs and hygiene units for exhibitions and large gatherings." categories={essentialCategories} items={eventEssentials}/>
      <Contact/>
    </EnquiryProvider>
  </SiteShell>;
}
