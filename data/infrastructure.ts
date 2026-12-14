export const marqueeSizes = ["15 × 100 mtr", "20 × 100 mtr", "25 × 100 mtr", "30 × 100 mtr", "40 × 100 mtr"];
export const pagodaSizes = ["3 × 3 mtr", "5 × 5 mtr", "6 × 6 mtr"];

export const turnkeySolutions = [
  { title: "Wooden flooring", copy: "A clean, level and event-ready foundation." },
  { title: "Maxima stalls", copy: "Modular exhibition spaces built around your floor plan." },
  { title: "Air conditioning", copy: "Climate control planned for the structure and the season." },
  { title: "Electricals", copy: "Power distribution and lighting coordinated with the site." },
  { title: "Cloth ceiling & draping", copy: "A considered finish across ceilings, walls and entrances." },
  { title: "Furniture", copy: "Guest, dining and lounge furniture as a turnkey add-on." },
  { title: "Mobile toilets", copy: "Portable washrooms delivered as part of the event setup." }
];

export const projectGroups = ["All", "Government & culture", "Corporate & conferences", "Launches & activations", "Sports & golf", "Weddings & social", "Hospitality & dining"] as const;
export type ProjectGroup = Exclude<(typeof projectGroups)[number], "All">;

export type ProjectPhoto = { src: string; alt: string };
export type Project = { title: string; category: string; group: ProjectGroup; location?: string; image: string; alt: string; summary?: string; photos?: ProjectPhoto[] };

const biennale = "/images/projects/india-biennale-26";

export const projectGallery: Project[] = [
  {
    title: "The India Biennale’26",
    category: "Inaugural venue · Ministry of Culture",
    group: "Government & culture",
    location: "Purana Qila, New Delhi",
    image: `${biennale}/hall-seating.jpg`,
    alt: "Clear-span marquee at Purana Qila with draped cloth ceiling, red carpet aisle and rows of seating for The India Biennale’26",
    summary: "Clear-span marquee venue at Purana Qila for The India Biennale’26 (Art | Architecture | Design) by the Ministry of Culture, Government of India, inaugurated by Prime Minister Narendra Modi on 7 December 2026 with Delhi Chief Minister Rekha Gupta and Union Culture & Tourism Minister Gajendra Singh Shekhawat in attendance.",
    photos: [
      { src: `${biennale}/hall-seating.jpg`, alt: "Draped-ceiling marquee hall with red carpet aisle and rows of red chairs" },
      { src: `${biennale}/stage.jpg`, alt: "Main stage with floral front and lighting truss inside the Biennale marquee" },
      { src: `${biennale}/lighting-rig.jpg`, alt: "Stage lighting rig over the seating, looking down the length of the marquee" },
      { src: `${biennale}/hall-aisle.jpg`, alt: "Long red carpet aisle leading to the stage between rows of seating" },
      { src: `${biennale}/stage-florals.jpg`, alt: "Stage backdrop with The India Biennale’26 branding behind lilies and flowers" },
      { src: `${biennale}/entrance-facade.jpg`, alt: "Night view of the branded entrance façade with red carpet at Purana Qila" },
      { src: `${biennale}/facade-night.jpg`, alt: "Red and white Biennale façade with glass-walled marquee behind it at night" },
      { src: `${biennale}/facade-street.jpg`, alt: "Angled Biennale façade lit at night along the approach road with marigold garlands" }
    ]
  },
  { title: "Hero Women’s Indian Open 2024", category: "Media centre marquee", group: "Sports & golf", image: "/images/structures/page10_1-4k.jpg", alt: "Hero Women’s Indian Open 2024 media centre marquee with glass façade" },
  { title: "Vivo X200 Series", category: "Product launch pavilion", group: "Launches & activations", image: "/images/projects/page16_1.jpg", alt: "Vivo X200 Series launch pavilion with black branded gable" },
  { title: "Microsoft groundbreaking ceremony", category: "Corporate ceremony", group: "Corporate & conferences", location: "Noida", image: "/images/projects/page17_1.jpg", alt: "Microsoft groundbreaking ceremony marquee in Noida" },
  { title: "BMW Golf Cup", category: "Hospitality lounge", group: "Sports & golf", location: "Gurugram, Delhi NCR", image: "/images/projects/page24_2.jpg", alt: "Glass-walled BMW Golf Cup hospitality marquee on a golf course" },
  { title: "Porsche Macan showcase", category: "Vehicle launch", group: "Launches & activations", image: "/images/projects/page18_1.jpg", alt: "Porsche Macan and Taycan displayed inside a marquee" },
  { title: "Garnier Green Science Lab", category: "Brand activation", group: "Launches & activations", location: "Delhi NCR", image: "/images/projects/page26_2.jpg", alt: "Garnier branded glass-walled activation pavilion" },
  { title: "Zelestra solar milestone", category: "Corporate event", group: "Corporate & conferences", image: "/images/projects/page13_2.jpg", alt: "Zelestra branded marquee at a solar power site" },
  { title: "IGWC 2025 conference", category: "Conference & dining", group: "Corporate & conferences", image: "/images/projects/page15_1.jpg", alt: "Conference dining marquee with blue and white table settings" },
  { title: "Hero MotoCorp pagoda village", category: "Corporate hospitality", group: "Sports & golf", image: "/images/projects/page21_1.jpg", alt: "Row of branded Hero MotoCorp pagodas around a lawn" },
  { title: "Adani golf hospitality", category: "Golf event", group: "Sports & golf", location: "Pan India", image: "/images/projects/page28_2.jpg", alt: "Hard-wall hospitality marquee beside a golf course" },
  { title: "Glass-roof wedding marquee", category: "Wedding venue", group: "Weddings & social", image: "/images/projects/page14_1.jpg", alt: "Transparent-roof wedding marquee with draped interiors" },
  { title: "Fairmont Udaipur", category: "Wedding infrastructure", group: "Weddings & social", location: "Udaipur", image: "/images/weddings-udaipur/page31_1.jpg", alt: "Glass-walled marquee on a lawn at Fairmont Udaipur" },
  { title: "Wedding celebrations", category: "Wedding interiors", group: "Weddings & social", image: "/images/weddings/page32_1.jpg", alt: "Wedding dining area with draped ceiling and chandeliers" },
  { title: "Social events", category: "Celebration venue", group: "Weddings & social", image: "/images/social-events/page33_1.jpg", alt: "Red draped celebration marquee with crystal chandeliers" },
  { title: "Trident dining marquee", category: "Hotel dining setup", group: "Hospitality & dining", location: "Delhi NCR", image: "/images/dining/page30_2.jpg", alt: "Clear-roof dining marquee with stage at a Trident hotel" },
  { title: "BMW 7 Series lounge", category: "Vehicle display & lounge", group: "Launches & activations", image: "/images/projects/page23_1.jpg", alt: "BMW cars on display beside a glass-walled lounge marquee" }
];

export const productRange = [
  { title: "German marquees", copy: "Clear-span aluminium structures—no internal poles, up to 40 m wide.", image: "/images/structures/page09_2.jpg", alt: "Black branded German marquee with glass front" },
  { title: "Pagodas", copy: "Peaked pavilions for entrances, stalls and hospitality.", image: "/images/projects/page21_1.jpg", alt: "Row of white pagodas with glass doors" },
  { title: "Façades", copy: "Branded fronts with glazed entrances and canopies.", image: "/images/structures/page09_1.jpg", alt: "Marquee with a glass façade overlooking a flower garden" },
  { title: "Cloth ceilings", copy: "Draped ceilings and lighting for a finished interior.", image: "/images/projects/page22_3.jpg", alt: "Draped cloth ceiling with chandeliers over dining tables" },
  { title: "Hard wall system", copy: "Solid panel walls for a permanent-building finish.", image: "/images/structures/page12_1.jpg", alt: "Hard-wall marquee in front of a hotel" },
  { title: "Glass walls & doors", copy: "Daylight-filled venues with full-height glass doors.", image: "/images/structures/page09_3.jpg", alt: "Glass-walled marquee on an open lawn" }
];

export const pagodaInventory = [
  { size: "6 × 6 m", units: 20 },
  { size: "5 × 5 m", units: 100 },
  { size: "3 × 3 m", units: 40 }
];

export const clients = ["Ministry of Culture, Govt. of India", "Hero MotoCorp", "BMW", "Microsoft", "Porsche", "vivo", "Garnier", "Adani", "Zelestra", "Fairmont", "Trident"];

export const pillars = [
  { n: "01", title: "Experience", copy: "15 years on the ground, 5 lakh+ sq ft delivered across 9 states." },
  { n: "02", title: "Innovation", copy: "Imported marquees, pagodas and glass façades for modern venues." },
  { n: "03", title: "Perfection", copy: "Designers, architects, project managers and technical experts on every build." }
];

export const teamPhotos = [
  { image: "/images/team/page34_1.jpg", alt: "Clear Span Events team members at a company gathering" },
  { image: "/images/team/page34_2.jpg", alt: "Clear Span Events crew together at a team event" },
  { image: "/images/team/page34_3.jpg", alt: "Clear Span Events team members presenting at an event" },
  { image: "/images/team/page34_4.jpg", alt: "Clear Span Events staff at a project site" }
];

export const installationSteps = [
  { title: "Site preparation", copy: "Survey, levelling and layout marking to the approved plan.", image: "/images/installation/page35_1.jpg", alt: "Temporary structure site layout during installation" },
  { title: "Frame assembly", copy: "Aluminium frames raised and anchored by our in-house crew.", image: "/images/installation/page35_2.jpg", alt: "Event structure frame being assembled by the installation crew" },
  { title: "Roof & walling", copy: "Roof fabric, hard walls or glass panels fitted to spec.", image: "/images/installation/page35_3.jpg", alt: "Crew installing roof members on the marquee frame" },
  { title: "Interiors & services", copy: "Flooring, power, AC and draping installed in sequence.", image: "/images/installation/page36_1.jpg", alt: "Large marquee structure installation at an event site" },
  { title: "Handover & support", copy: "Final checks, walkthrough and on-site support during the event.", image: "/images/installation/page36_2.jpg", alt: "Clear Span Events installation team on site" }
];

export const addOns = [
  { title: "Furniture", copy: "Dining, lounge and event seating, planned with the marquee layout.", image: "/images/sofa-set-cream-1.jpg", alt: "Furniture available as a turnkey event add-on" },
  { title: "Portable washrooms", copy: "Mobile washroom facilities coordinated with your event infrastructure.", image: "/images/washroom-interior-1.jpg", alt: "Mobile washroom interior available as a turnkey add-on" }
];

export const eventTypes = ["Wedding", "Corporate event", "Exhibition", "Brand activation", "Sports event", "Concert", "Other"];
export const quoteAddOns = ["Wooden flooring", "Maxima stalls", "Air conditioning", "Electricals", "Cloth ceiling & draping", "Furniture", "Mobile toilets"];

export const contacts = [
  { name: "Narender Rathore", phone: "+91 93100 91706", tel: "+919310091706" },
  { name: "Abhishek Sharma", phone: "+91 92050 54889", tel: "+919205054889" }
];

export const companyAddress = "Property No. 55, 2nd Floor, Lane-2, Westend Marg, Near Saket Metro, Saidulajaib, New Delhi 110030";
