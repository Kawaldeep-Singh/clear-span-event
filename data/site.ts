export type ProductCategory = "Sofas" | "Dining & Café" | "Bar Stools" | "Tables" | "Office" | "Accessories";
export const site = {
  name: "Clear Span Events Pvt. Ltd.",
  tagline: "Imported German Marquees. Turnkey Event Infrastructure.",
  contact: {
    phone: "+91 74284 33320",
    email: "info@clearspanevents.com",
    address: "Property No. 55, 2nd Floor, Lane-2, Westend Marg, Near Saket Metro, Saidulajaib, New Delhi 110030",
    hours: "",
    whatsapp: "https://wa.me/917428433320",
    mapLabel: "Saidulajaib, New Delhi 110030"
  },
  nav: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Marquees", href: "/marquees" }, { label: "Projects", href: "/projects" }, { label: "Turnkey", href: "/turnkey" }, { label: "Furniture", href: "/furniture" }, { label: "Washrooms", href: "/washrooms" }, { label: "Contact", href: "/contact" }],
  sections: {
    services: { eyebrow: "The signature services", title: "The stage is set for", accent: "anything." },
    collection: { eyebrow: "Made to move the room", title: "Find your", accent: "favourite pieces.", description: "A considered collection of lounge, dining and work-ready furniture for every kind of guest list." },
    featured: { eyebrow: "Featured spaces", title: "Every seat has a", accent: "purpose.", description: "From executive boardrooms to welcoming foyers, we help business spaces feel considered and ready." },
    reasons: { eyebrow: "Why Clear Span", title: "Care behind the scenes.", accent: "Magic in the room.", description: "A considered collection, a dependable crew and one calm team looking after the details from delivery to pickup." },
    process: { eyebrow: "Easy from the first hello", title: "Four steps.", accent: "One lovely event." },
    events: { eyebrow: "Every gathering has a rhythm", title: "For the moments", accent: "you bring together.", description: "From a family celebration to a full-scale exhibition, we have the pieces and practical know-how to help it feel effortless.", link: "Tell us what you’re planning" },
    contact: { eyebrow: "Start the conversation", title: "Tell us about your", accent: "event.", description: "A date, a venue and a rough idea are all we need to start planning." }
  },
  stats: [{ value: "15+", label: "Years" }, { value: "5 Lakh+", label: "Sq Ft Delivered" }, { value: "9", label: "States" }, { value: "ISO 9001:2015", label: "Certified" }],
  hero: {
    label: "Temporary event infrastructure",
    titleSans: "Imported German Marquees",
    titleSerif: "& Turnkey Event Infrastructure",
    description: "From clear-span structures and pagodas to flooring, walls, climate control and complete event builds—we create spaces ready for the moment.",
    badge: "15+ years of event infrastructure"
  },
  eventPhotos: { enabled: false, directory: "/images/events" },
  marquee: ["German Marquees", "Pagodas", "Hard Walls", "Glass Walls", "Turnkey Builds", "Wooden Flooring", "Maxima Stalls", "Climate Control & Power", "15+ Years Experience", "ISO 9001:2015 Certified", "Across 9 States"],
  services: [
    { number: "01", title: "Furniture, with a little more feeling.", shortTitle: "Premium Furniture", description: "Distinctive sofas, dining sets and considered details that make the room feel ready.", image: "/images/sofa-set-cream-1.jpg", alt: "Cream lounge furniture set with sculptural table", type: "product" },
    { number: "02", title: "Luxury Washrooms That Travel With Your Event.", shortTitle: "Luxury Washrooms", description: "A refined, fully equipped washroom experience brought directly to your venue.", image: "/images/washroom-interior-1.jpg", alt: "Marble finish portable washroom interior with basins and mirrors", type: "photo" }
  ],
  filters: ["All", "Sofas", "Dining & Café", "Bar Stools", "Tables", "Office", "Accessories"] as const,
  products: [
    { name: "Cream Lounge Set", category: "Sofas" as ProductCategory, image: "/images/sofa-set-cream-1.jpg", alt: "Cream sofa and two armchairs with round table", tag: "A soft landing for every gathering" },
    { name: "Warm Tan Lounge Set", category: "Sofas" as ProductCategory, image: "/images/sofa-set-tan-2.jpg", alt: "Tan and cream sofa set with nesting side tables", tag: "Warm tones, lasting comfort" },
    { name: "Modern Lounge Set", category: "Sofas" as ProductCategory, image: "/images/sofa-set-modern-3.jpg", alt: "Modern cream sofa set with marble top table", tag: "A clean, confident silhouette" },
    { name: "Rattan Lounge Set", category: "Sofas" as ProductCategory, image: "/images/sofa-set-rattan-4.jpg", alt: "Rattan frame lounge chairs and sofa set", tag: "Natural texture, relaxed polish" },
    { name: "Café Table & Chairs", category: "Dining & Café" as ProductCategory, image: "/images/cafe-table-chairs-1.jpg", alt: "Round café table with four upholstered chairs", tag: "A lovely place to pause" },
    { name: "Copper Café Set", category: "Dining & Café" as ProductCategory, image: "/images/cafe-table-chairs-2.jpg", alt: "Cafe furniture set with warm wood finish", tag: "Gather over good conversation" },
    { name: "Wood Dining Set", category: "Dining & Café" as ProductCategory, image: "/images/dining-set-wood.jpg", alt: "Wood dining table set with matching chairs", tag: "Made for a seat at the table" },
    { name: "Bar Stool Set", category: "Bar Stools" as ProductCategory, image: "/images/bar-stool-set.jpg", alt: "Set of wooden bar stools with a high table", tag: "Pull up a little closer" },
    { name: "Oval Marble Table", category: "Tables" as ProductCategory, image: "/images/table-marble-oval.jpg", alt: "Oval white marble top table with sculptural base", tag: "A striking centrepiece" },
    { name: "Round Marble Table", category: "Tables" as ProductCategory, image: "/images/table-marble-round.jpg", alt: "Round marble top table with copper base", tag: "An easy meeting point" },
    { name: "Nesting Coffee Tables", category: "Tables" as ProductCategory, image: "/images/coffee-table-nesting.jpg", alt: "Set of three nesting coffee tables", tag: "Layers of useful detail" },
    { name: "Copper Coffee Tables", category: "Tables" as ProductCategory, image: "/images/coffee-table-copper.jpg", alt: "Sculptural coffee table set in warm copper finish", tag: "A touch of warm metallic" },
    { name: "Marble Rectangle Table", category: "Tables" as ProductCategory, image: "/images/table-marble-rect.jpg", alt: "Rectangular marble top table with dark base", tag: "Clean lines, generous space" },
    { name: "Grey Accent Chairs", category: "Dining & Café" as ProductCategory, image: "/images/chairs-grey-set.jpg", alt: "Four grey upholstered accent chairs", tag: "A comfortable extra seat" },
    { name: "Black Event Chairs", category: "Dining & Café" as ProductCategory, image: "/images/chairs-black-set.jpg", alt: "Set of black event chairs", tag: "A crisp, versatile finish" },
    { name: "Executive Table Set", category: "Office" as ProductCategory, image: "/images/office-table-executive.jpg", alt: "Executive desk with chairs for a corporate event", tag: "A polished place to lead" },
    { name: "Conference Workstation", category: "Office" as ProductCategory, image: "/images/office-table-workstation.jpg", alt: "Long office table and workstation chairs", tag: "Ready for the big ideas" },
    { name: "Cane Sideboard", category: "Accessories" as ProductCategory, image: "/images/sideboard-cane.jpg", alt: "Wooden sideboard with woven cane panels", tag: "A little space for everything" },
    { name: "Queue Managers", category: "Accessories" as ProductCategory, image: "/images/queue-manager-red.jpg", alt: "Gold stanchions with red velvet queue ropes", tag: "Keep the welcome flowing" }
  ],
  washrooms: {
    title: "Luxury Washrooms That Travel With Your Event",
    intro: "Designed for comfort and finished with care, our mobile washrooms bring the ease of an indoor facility to your venue.",
    features: ["Marble-finish interiors", "Wash basins with mirrors", "Separate male and female units", "Indoor and outdoor ready", "Cleaned throughout the event", "Dedicated delivery vehicle"],
    images: [
      { src: "/images/washroom-interior-1.jpg", alt: "Marble wall, basin and mirror inside the washroom trailer" },
      { src: "/images/washroom-basin-mirror.jpg", alt: "Washroom basin and illuminated mirror detail" },
      { src: "/images/washroom-door-detail.jpg", alt: "Door and entry detail inside the mobile washroom" },
      { src: "/images/washroom-interior-3.jpg", alt: "Interior view of clean mobile washroom stalls" },
      { src: "/images/washroom-urinals.jpg", alt: "Separate urinal facilities inside the washroom trailer" },
      { src: "/images/washroom-western-toilet-1.jpg", alt: "Private western toilet cabin inside mobile washroom" },
      { src: "/images/washroom-western-toilet-2.jpg", alt: "Clean western toilet unit with marble finish" }
    ],
    truckFront: "/images/washroom-truck-front.jpg",
    truckSide: "/images/washroom-truck-side.jpg"
  },
  featuredSpace: {
    eyebrow: "Executive & conference setups",
    title: "Work-ready. Welcome-ready.",
    description: "From executive tables and conference seating to queue management, thoughtful details help business events run smoothly.",
    image: "/images/conference-room.jpg",
    alt: "Conference room with executive table and black meeting chairs"
  },
  reasons: [
    { title: "Premium Quality", copy: "Furniture chosen for its comfort, finish and event-ready presentation.", icon: "gem" },
    { title: "Always On Time", copy: "A dedicated crew coordinates delivery and setup around your run of show.", icon: "clock" },
    { title: "Hygiene First", copy: "Our washroom team keeps facilities clean and looked after throughout the event.", icon: "hygiene" },
    { title: "Custom Packages", copy: "A practical mix of rentals matched to your venue, guest count and budget.", icon: "heart" }
  ],
  quote: "Great events feel effortless because every detail has been thought through.",
  whatsappLabel: "WhatsApp us",
  steps: [
    { n: "01", title: "Tell us your event", copy: "Share your date, venue and the feeling you want to create." },
    { n: "02", title: "Pick your setup", copy: "We’ll help shape the structure, interiors and add-ons that fit." },
    { n: "03", title: "We deliver & set up", copy: "Our team brings everything in and gets it event-ready." },
    { n: "04", title: "We collect after", copy: "Enjoy the moment. We’ll handle the pickup." }
  ],
  events: [{ name: "Weddings", photo: "wedding.jpg" }, { name: "Corporate Events", photo: "corporate.jpg" }, { name: "Exhibitions", photo: "expo.jpg" }, { name: "Concerts", photo: "concert.jpg" }, { name: "Private Parties", photo: "party.jpg" }],
  cta: { title: "Your venue. Ready for the moment.", copy: "Share your dates, city and structure requirements. We’ll help coordinate the build." },
  contactForm: { types: ["Wedding", "Corporate event", "Exhibition", "Brand activation", "Sports event", "Other"] },
  footer: { about: "Imported German marquees and complete temporary event infrastructure, backed by 15 years of on-ground delivery.", links: [{ label: "Marquees", href: "/marquees" }, { label: "Projects", href: "/projects" }, { label: "Turnkey", href: "/turnkey" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }] },
  social: [{ label: "Instagram", href: "/contact" }, { label: "Facebook", href: "/contact" }, { label: "LinkedIn", href: "/contact" }]
};

export function optionalEventPhoto(file: string) {
  return site.eventPhotos.enabled ? `${site.eventPhotos.directory}/${file}` : null;
}
