export type RentalItem = {
  id: string;
  name: string;
  category: string;
  image: string;
  alt: string;
  /** Units in stock, as listed in the catalogue */
  stock?: string;
  /** Rental rate, as listed in the catalogue */
  price?: string;
  unit?: string;
  /** Product cut-outs sit on a light card; real photos fill the frame */
  fit?: "contain" | "cover";
};

/** Set to false to hide rates on the website and show "Price on request" instead. */
export const showRentalPrices = true;

const L = "/images";
const R = "/images/rentals";

export const luxuryCategories = ["All", "Sofas", "Chairs & stools", "Tables", "Coffee & side tables", "Office & conference", "Queue management"] as const;

export const luxuryFurniture: RentalItem[] = [
  { id: "lux-01", name: "Linen lounge sofa", category: "Sofas", image: `${L}/sofa-set-cream-1.jpg`, alt: "Three linen two-seater sofas around a marble pedestal table", stock: "40 two-seaters", price: "₹3,500", unit: "per piece" },
  { id: "lux-02", name: "Tan & ivory lounge set", category: "Sofas", image: `${L}/sofa-set-tan-2.jpg`, alt: "Tan and ivory sofa set with nesting side tables", stock: "20 single · 10 two-seater", price: "₹7,000", unit: "per 1+1+3 set" },
  { id: "lux-03", name: "Sculpted two-seater", category: "Sofas", image: `${L}/sofa-set-modern-3.jpg`, alt: "Sculpted beige two-seater sofas with a marble coffee table", stock: "20 two-seaters", price: "₹3,500", unit: "per piece" },
  { id: "lux-04", name: "Cane-frame lounge", category: "Sofas", image: `${L}/sofa-set-rattan-4.jpg`, alt: "Cane-frame lounge chairs and sofa with round cane table", stock: "12 single · 20 two · 4 three-seater", price: "₹2,000 – ₹5,500", unit: "per piece" },
  { id: "lux-05", name: "Curved café chair", category: "Chairs & stools", image: `${L}/cafe-table-chairs-1.jpg`, alt: "Four curved beige café chairs around a marble table", stock: "70 pieces", price: "₹1,000", unit: "per piece" },
  { id: "lux-06", name: "Copper-leg armchair", category: "Chairs & stools", image: `${L}/cafe-table-chairs-2.jpg`, alt: "Taupe armchairs with copper legs around a marble table", stock: "70 pieces", price: "₹1,000", unit: "per piece" },
  { id: "lux-07", name: "Wingback dining chair", category: "Chairs & stools", image: `${L}/chairs-grey-set.jpg`, alt: "Grey and beige wingback dining chairs", stock: "100 pieces", price: "₹800", unit: "per piece" },
  { id: "lux-08", name: "Bentwood armchair", category: "Chairs & stools", image: `${L}/dining-set-wood.jpg`, alt: "Bentwood armchairs around a round wooden table", stock: "65 pieces", price: "₹1,200", unit: "per piece" },
  { id: "lux-10", name: "Stackable café chair", category: "Chairs & stools", image: `${L}/chairs-black-set.jpg`, alt: "Set of black stackable café chairs", stock: "250 pieces", price: "₹500", unit: "per piece" },
  { id: "lux-12", name: "Bentwood bar chair", category: "Chairs & stools", image: `${L}/bar-stool-set.jpg`, alt: "Bentwood bar chairs around a tall round table", stock: "20 pieces", price: "₹1,500", unit: "per piece" },
  { id: "lux-19", name: "Wooden bar stool", category: "Chairs & stools", image: `${R}/luxury/wooden-bar-stool.jpg`, alt: "Tall wooden bar stool with metal foot ring", stock: "20 pieces", price: "₹1,500", unit: "per piece" },
  { id: "lux-14", name: "Terrazzo pedestal table", category: "Tables", image: `${R}/luxury/terrazzo-pedestal-table.jpg`, alt: "Round terrazzo-top table on a bronze pedestal", stock: "20 pieces", price: "₹1,500", unit: "per piece" },
  { id: "lux-15", name: "Oval marble dining table", category: "Tables", image: `${L}/table-marble-oval.jpg`, alt: "Oval marble table on a copper wave base", stock: "10 pieces", price: "₹2,500", unit: "per piece" },
  { id: "lux-16", name: "Round marble café table", category: "Tables", image: `${L}/table-marble-round.jpg`, alt: "Round marble table on a copper pedestal", stock: "10 pieces", price: "₹1,500", unit: "per piece" },
  { id: "lux-20", name: "Walnut round table", category: "Tables", image: `${R}/luxury/walnut-round-table.jpg`, alt: "Round walnut table with splayed legs", stock: "15 pieces", price: "₹1,500", unit: "per piece" },
  { id: "lux-21", name: "Marble bistro table", category: "Tables", image: `${R}/luxury/marble-bistro-table.jpg`, alt: "Small marble bistro table with copper stem", stock: "20 pieces", price: "₹1,500", unit: "per piece" },
  { id: "lux-22", name: "Marble rectangle table", category: "Tables", image: `${L}/table-marble-rect.jpg`, alt: "Rectangular marble table on a black V base", stock: "10 pieces", price: "₹2,000", unit: "per piece" },
  { id: "lux-13", name: "Nero marble nesting tables", category: "Coffee & side tables", image: `${R}/luxury/nero-nesting-tables.jpg`, alt: "Pair of black marble nesting tables", stock: "1 set", price: "₹3,000", unit: "per set" },
  { id: "lux-17", name: "Copper cone coffee set", category: "Coffee & side tables", image: `${L}/coffee-table-copper.jpg`, alt: "Three marble-top coffee tables on copper cone bases", stock: "20 sets", price: "₹3,000", unit: "per set" },
  { id: "lux-18", name: "Hairpin nesting tables", category: "Coffee & side tables", image: `${L}/coffee-table-nesting.jpg`, alt: "Three walnut nesting tables on hairpin legs", stock: "5 sets", price: "₹1,000", unit: "per set" },
  { id: "lux-23", name: "Cane side table", category: "Coffee & side tables", image: `${R}/luxury/cane-side-table.jpg`, alt: "Tall wooden side table with cane top", stock: "24 pieces", price: "₹1,500", unit: "per piece" },
  { id: "lux-24", name: "Cane coffee table", category: "Coffee & side tables", image: `${R}/luxury/cane-coffee-table.jpg`, alt: "Round wooden coffee table with cane top", stock: "8 pieces", price: "₹2,000", unit: "per piece" },
  { id: "lux-25", name: "C-frame side table", category: "Coffee & side tables", image: `${R}/luxury/c-frame-side-table.jpg`, alt: "Wooden C-frame side table with black metal stand", stock: "20 pieces", price: "₹800", unit: "per piece" },
  { id: "lux-26", name: "Cane sideboard", category: "Coffee & side tables", image: `${L}/sideboard-cane.jpg`, alt: "Wooden sideboard with three cane doors", stock: "1 piece", price: "₹5,000", unit: "per piece" },
  { id: "lux-27", name: "Executive desk set", category: "Office & conference", image: `${L}/office-table-executive.jpg`, alt: "Executive desk with three mesh office chairs", stock: "5 pieces", price: "₹10,000", unit: "per piece" },
  { id: "lux-28", name: "Workstation table", category: "Office & conference", image: `${L}/office-table-workstation.jpg`, alt: "Long wooden workstation table with three office chairs", stock: "50 pieces", price: "₹7,500", unit: "per piece" },
  { id: "lux-31", name: "Conference table", category: "Office & conference", image: `${L}/conference-room.jpg`, alt: "Long conference table with black office chairs in a lit room", stock: "2 pieces", price: "₹20,000", unit: "per piece", fit: "cover" },
  { id: "lux-32", name: "Computer table", category: "Office & conference", image: `${R}/luxury/computer-table.jpg`, alt: "Wooden computer table with keyboard tray and CPU shelf", stock: "25 pieces", price: "₹4,000", unit: "per piece" },
  { id: "lux-33", name: "Wooden podium", category: "Office & conference", image: `${R}/luxury/wooden-podium.jpg`, alt: "Wooden lectern podium with dark front panel", stock: "6 pieces", price: "₹4,000", unit: "per piece" },
  { id: "lux-29", name: "Velvet rope stanchions", category: "Queue management", image: `${L}/queue-manager-red.jpg`, alt: "Copper stanchions linked by red velvet ropes", stock: "100 pieces", price: "₹750", unit: "per piece" },
  { id: "lux-30", name: "Golden bollards", category: "Queue management", image: `${R}/luxury/golden-bollards.jpg`, alt: "Row of golden bollards with red velvet ropes", stock: "50 pieces", price: "₹500", unit: "per piece", fit: "cover" }
];

export const essentialCategories = ["All", "Seating", "Tables", "Lounge", "Crowd control", "Comfort & hygiene"] as const;

const E = `${R}/essentials`;
export const eventEssentials: RentalItem[] = [
  { id: "ess-cup-bar-stool", name: "Cup bar stool", category: "Seating", image: `${E}/cup-bar-stool.jpg`, alt: "White cup-shaped bar stool with chrome base" },
  { id: "ess-abc-bar-stool", name: "Ring bar stool", category: "Seating", image: `${E}/abc-bar-stool.jpg`, alt: "White ring-back bar stool with chrome base" },
  { id: "ess-tufted-bar-stool", name: "Tufted bar stool", category: "Seating", image: `${E}/tufted-bar-stool.jpg`, alt: "White tufted high-back bar stool" },
  { id: "ess-saddle-bar-stool", name: "Saddle bar stool", category: "Seating", image: `${E}/saddle-bar-stool.jpg`, alt: "White saddle-seat bar stool", fit: "contain" },
  { id: "ess-round-bar-stool", name: "Round bar stool", category: "Seating", image: `${E}/round-bar-stool.jpg`, alt: "Black round bar stool with chrome base" },
  { id: "ess-cup-chairs", name: "Cup chair", category: "Seating", image: `${E}/cup-chairs.jpg`, alt: "White cup chairs around a glass table" },
  { id: "ess-visitor-chairs", name: "Visitor’s chair", category: "Seating", image: `${E}/visitor-chairs.jpg`, alt: "White visitor chairs around a glass table" },
  { id: "ess-shell-chairs", name: "Shell chairs & glass table", category: "Seating", image: `${E}/shell-chairs-glass-table.jpg`, alt: "White shell chairs around a round glass table" },
  { id: "ess-stage-chairs", name: "Wooden stage chair", category: "Seating", image: `${E}/wooden-stage-chairs.jpg`, alt: "Row of black wooden stage chairs with white cushions" },
  { id: "ess-revolving-chairs", name: "Revolving chair", category: "Seating", image: `${E}/revolving-chairs.jpg`, alt: "Black revolving chairs around a glass conference table" },
  { id: "ess-boss-chair", name: "Boss chair, white", category: "Seating", image: `${E}/boss-chair-white.jpg`, alt: "White leather high-back boss chair" },
  { id: "ess-ribbed-chair", name: "Ribbed office chair, black", category: "Seating", image: `${E}/ribbed-office-chair.jpg`, alt: "Two black ribbed office chairs" },
  { id: "ess-glass-standing", name: "Standing table, glass", category: "Tables", image: `${E}/glass-standing-table.jpg`, alt: "Round glass cocktail standing table" },
  { id: "ess-wood-standing", name: "Standing table, wooden", category: "Tables", image: `${E}/wooden-standing-table.jpg`, alt: "Round white wooden cocktail standing table" },
  { id: "ess-square-table", name: "Square table, wooden", category: "Tables", image: `${E}/square-wooden-table.jpg`, alt: "Square white wooden café table" },
  { id: "ess-round-wood", name: "Round table, wooden", category: "Tables", image: `${E}/round-wooden-table.jpg`, alt: "Round white wooden café table" },
  { id: "ess-round-glass", name: "Round table, glass", category: "Tables", image: `${E}/round-glass-table.jpg`, alt: "Round glass table with crossed chrome legs" },
  { id: "ess-centre-table", name: "Glass-top centre table", category: "Tables", image: `${E}/glass-centre-table.jpg`, alt: "Rectangular glass-top centre table with steel frame", fit: "contain" },
  { id: "ess-corner-table", name: "Glass-top corner table", category: "Tables", image: `${E}/glass-corner-table.jpg`, alt: "Square glass-top corner table with steel frame" },
  { id: "ess-white-single", name: "White sofa, single seater", category: "Lounge", image: `${E}/white-single-sofa.jpg`, alt: "White single-seater sofa" },
  { id: "ess-white-set", name: "White sofa set", category: "Lounge", image: `${E}/white-sofa-set.jpg`, alt: "White two-seater sofas with white coffee tables" },
  { id: "ess-white-lounge", name: "White sofa lounge", category: "Lounge", image: `${E}/white-sofa-lounge.jpg`, alt: "White sofas with glass tables on a blue carpet at an event" },
  { id: "ess-q-manager", name: "Retractable Q-manager", category: "Crowd control", image: `${E}/retractable-q-manager.jpg`, alt: "Steel queue-manager posts with retractable belts" },
  { id: "ess-tower-ac", name: "Tower AC", category: "Comfort & hygiene", image: `${E}/tower-ac.jpg`, alt: "Two tower air conditioners inside a marquee" },
  { id: "ess-chemical-toilet", name: "Chemical toilet", category: "Comfort & hygiene", image: `${E}/chemical-toilet.jpg`, alt: "Two portable chemical toilet cabins" },
  { id: "ess-hand-wash", name: "Hand-wash station", category: "Comfort & hygiene", image: `${E}/hand-wash-station.jpg`, alt: "Wood-finish hand-wash basin cabinet on a lawn" }
];

export const washroomFeatures = [
  { title: "Clean & hygienic", copy: "Well-maintained units, prepared before every event." },
  { title: "Cleaned throughout", copy: "Regular cleaning and sanitisation during event hours." },
  { title: "Separate facilities", copy: "Dedicated male and female sections." },
  { title: "Indoor or outdoor", copy: "Positioned to suit lawns, venues and open grounds." },
  { title: "Hotel-grade finish", copy: "Marble-look walls, backlit mirrors, wood flooring and air-conditioning." },
  { title: "Delivered by us", copy: "Arrives on a dedicated vehicle and stays for the full event." }
];

export const washroomGallery = [
  { src: "/images/washroom-interior-1.jpg", alt: "Washroom trailer with urinals, wood flooring and twin basins" },
  { src: "/images/washroom-basin-mirror.jpg", alt: "Basin with backlit mirror inside the washroom" },
  { src: "/images/washroom-urinals.jpg", alt: "Urinals with wooden privacy partitions" },
  { src: "/images/washroom-western-toilet-1.jpg", alt: "Private western toilet cabin with marble-look walls" },
  { src: "/images/washroom-interior-4.jpg", alt: "Twin basins, backlit mirrors and a private toilet cabin" },
  { src: "/images/washroom-door-detail.jpg", alt: "Hand dryer, air-conditioner and wooden partition inside the washroom" }
];
