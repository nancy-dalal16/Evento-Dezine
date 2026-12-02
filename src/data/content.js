import { stock } from "@/lib/stock";
// Core content model — derived from the Evento Dezine brief.

export const coreServices = [
  {
    no: "01",
    icon: "Hammer",
    tag: "Bespoke / Modular",
    title: "Exhibition Fabrication",
    points: ["Custom exhibition stand design & fabrication", "Modular and customised booths", "On-site installation & dismantling"],
    image: stock.sculpturalPavilion,
    href: "/exhibition-stall-fabrication",
  },
  {
    no: "02",
    icon: "CalendarCheck",
    tag: "End-to-end events",
    title: "Event Planning & Execution",
    points: ["Complete event planning & management", "Corporate events, launches & promotions", "End-to-end execution & coordination"],
    image: stock.auditorium,
    href: "/events-experiences",
  },
  {
    no: "03",
    icon: "PencilRuler",
    tag: "Design + build",
    title: "Stall Design & Fabrication",
    points: ["Exhibition stall designing", "Stall fabrication & construction", "3D concepts, production & installation"],
    image: "/images/work/ganpat-live-1.jpg",
    href: "/exhibition-stall-fabrication",
  },
  {
    no: "04",
    icon: "Package",
    tag: "Infrastructure",
    title: "Expo & Event Materials",
    points: ["Exhibition infrastructure & display materials", "Counters, display units & promotional structures", "Event furniture & branding elements"],
    image: stock.islandDisplay,
    href: "/exhibition-stall-fabrication",
  },
  {
    no: "05",
    icon: "Printer",
    tag: "Print & signage",
    title: "Event Branding & Printing",
    points: ["Standee design & production", "Backdrops, banners & flex branding", "Signage, foam boards & display graphics", "Complete venue branding"],
    image: stock.backlitLightbox,
    href: "/branding-printing",
  },
  {
    no: "06",
    icon: "Sparkles",
    tag: "Experiential",
    title: "Experiential Marketing & Activations",
    points: ["Brand activation campaigns", "Product launches & demonstrations", "Interactive brand experiences", "Mall activations & promo setups"],
    image: stock.carLaunch,
    href: "/events-experiences",
  },
  {
    no: "07",
    icon: "Plane",
    tag: "Global markets",
    title: "International Exhibition Support",
    points: ["Execution across international markets", "Coordination with exhibition organisers", "Local fabrication & production partners", "Installation, dismantling & logistics"],
    image: "/images/work/fornnax-wfes-abudhabi-2.jpg",
    href: "/international-projects",
  },
  {
    no: "08",
    icon: "Box",
    tag: "Renders & VR",
    title: "3D Design & Creative Visualisation",
    points: ["3D exhibition stall designs", "3D walkthroughs & renders", "Concept development & space planning", "Custom stage & set designs"],
    image: "/images/work/kaeser-render-wide.jpg",
    href: "/3d-design-visualisation",
  },
  {
    no: "09",
    icon: "Presentation",
    tag: "Corporate",
    title: "Corporate Events & Conferences",
    points: ["Conferences & seminars", "Annual meetings & award ceremonies", "Dealer & distributor meets", "Business summits & networking events"],
    image: stock.conferenceRoom,
    href: "/events-experiences",
  },
  {
    no: "10",
    icon: "Clapperboard",
    tag: "Stage & AV",
    title: "Stage, Set & Venue Production",
    points: ["Stage fabrication & backdrops", "LED walls & AV integration", "Lighting & sound coordination", "Venue décor & installations"],
    image: stock.stageSpeaker,
    href: "/events-experiences",
  },
  {
    no: "11",
    icon: "Store",
    tag: "Retail",
    title: "Retail & Brand Display Solutions",
    points: ["Retail display units", "Promotional kiosks", "Product display counters", "Shop-in-shop branding & installations"],
    image: stock.watchDisplay,
    href: "/branding-printing",
  },
  {
    no: "12",
    icon: "Truck",
    tag: "Logistics & PM",
    title: "Exhibition Logistics & Project Management",
    points: ["Material transportation & handling", "Vendor & supplier coordination", "On-site supervision", "Timelines & quality control"],
    image: "/images/work/fornnax-installation.jpg",
    href: "/international-projects",
  },
];

export const pillars = [
  {
    title: "Worldwide Project Execution",
    text: "Projects delivered across India, UAE, Europe, USA, Asia and other international markets wherever operationally supported.",
    icon: "Globe2",
  },
  {
    title: "One-Stop Solution",
    text: "One agency managing design, production, fabrication, branding, logistics and execution — no fragmented vendor chains.",
    icon: "Layers",
  },
  {
    title: "Custom & Modular",
    text: "Premium custom-built pavilions and reusable modular systems, specified to your brief, budget and show calendar.",
    icon: "Boxes",
  },
  {
    title: "International Quality Standards",
    text: "Professional project management, material quality, safety and on-time handover as standard.",
    icon: "ShieldCheck",
  },
  {
    title: "Sustainable Fabrication",
    text: "Reusable structures, recyclable materials and responsible production that reduce waste show after show.",
    icon: "Recycle",
  },
  {
    title: "Dedicated Project Management",
    text: "A single point of contact for every project — from first sketch to final dismantle.",
    icon: "UserRoundCheck",
  },
];

export const processSteps = [
  { no: "01", title: "Brief & Discovery", text: "Objectives, audience, show rules, footprint and budget mapped in one working session." },
  { no: "02", title: "Concept & 3D Design", text: "Spatial concepts, photoreal renders and walkthroughs for fast, confident sign-off." },
  { no: "03", title: "Engineering & Production", text: "Shop drawings, material selection, fabrication, print and AV — produced under one roof." },
  { no: "04", title: "Logistics & Installation", text: "Transport, venue coordination, on-site build and supervision against a fixed timeline." },
  { no: "05", title: "Live Support & Dismantle", text: "On-ground support during the show, followed by clean dismantling and storage of reusables." },
];

export const industries = [
  {
    name: "Manufacturing & Engineering",
    note: "Heavy-load platforms, live machinery demos and technical meeting zones.",
    image: "/images/work/pitrukrupa-expo-1.jpg",
    icon: "Factory",
  },
  {
    name: "Automotive & Auto Components",
    note: "Turntables, vehicle-rated flooring and launch-grade lighting.",
    image: stock.carLaunch,
    icon: "Car",
  },
  {
    name: "Medical & Healthcare",
    note: "Clinical-clean finishes, consult suites and compliant demo areas.",
    image: stock.medicalTech,
    icon: "HeartPulse",
  },
  {
    name: "Pharmaceuticals",
    note: "Congress stands with private meeting rooms and regulated content zones.",
    image: stock.congressScreen,
    icon: "Pill",
  },
  {
    name: "IT & Technology",
    note: "Interactive demo pods, LED walls and seamless AV integration.",
    image: stock.ledWall,
    icon: "Cpu",
  },
  {
    name: "Electronics",
    note: "Product-forward counters, back-lit displays and secure showcases.",
    image: stock.expoCrowd,
    icon: "CircuitBoard",
  },
  {
    name: "Food & Beverages",
    note: "Live sampling counters, demo kitchens and hospitality lounges.",
    image: stock.darkLounge,
    icon: "UtensilsCrossed",
  },
  {
    name: "Jewellery & Lifestyle",
    note: "Boutique lighting, secure vitrines and premium material palettes.",
    image: stock.watchDisplay,
    icon: "Gem",
  },
  {
    name: "Real Estate & Infrastructure",
    note: "Scale-model showcases, sales lounges and immersive project walkthroughs.",
    image: stock.outdoorPavilion,
    icon: "Building2",
  },
  {
    name: "Renewable Energy",
    note: "Sustainable materials and modular systems for green-tech exhibitors.",
    image: "/images/work/fornnax-wfes-abudhabi-1.jpg",
    icon: "Wind",
  },
];

export const headlines = [
  { title: "We Design. We Build. We Execute.", sub: "Complete Exhibition, Event & Brand Experience Solutions." },
  { title: "Beyond Spaces. Creating Brand Experiences.", sub: "From Exhibition Fabrication to Global Event Execution." },
  { title: "Your Vision. Our Execution.", sub: "One Partner for Exhibitions, Events, Fabrication & Branding." },
];

export const markets = [
  { name: "India", detail: "Design studio & fabrication base", x: 69.5, y: 49 },
  { name: "UAE", detail: "Dubai · Abu Dhabi · Sharjah", x: 63.5, y: 46 },
  { name: "Europe", detail: "Germany · France · Italy · Spain", x: 50.5, y: 30 },
  { name: "USA", detail: "Las Vegas · Chicago · Orlando", x: 22, y: 36 },
  { name: "Asia", detail: "Singapore · Bangkok · Tokyo", x: 79, y: 56 },
];
