import { stock } from "@/lib/stock";
// Global site configuration — update contact details here.
export const site = {
  name: "Evento Dezine",
  tagline: "Global Exhibition, Experiential Marketing & Event Production Agency",
  shortTagline: "Exhibitions · Events · Fabrication · Branding",
  description:
    "Evento Dezine is a complete event and exhibition solutions partner — exhibition stand design and fabrication, event planning and execution, experiential brand activations, 3D visualisation, event branding and printing, delivered for global brands across India, UAE, Europe, USA and Asia.",
  // TODO: confirm the public enquiry email & phone before going live.
  email: "hello@eventodezine.com",
  rfpEmail: "rfp@eventodezine.com",
  phone: "", // e.g. "+91 00000 00000" — hidden when empty
  whatsapp: "", // e.g. "910000000000" — hidden when empty
  markets: ["India", "UAE", "Europe", "USA", "Asia"],
  parent: "A division of Image Ink",
};

export const services = [
  {
    href: "/exhibition-stall-fabrication",
    label: "Exhibition & Stall Fabrication",
    short: "Exhibitions",
    blurb: "Custom & modular stands, built and installed.",
    image: stock.sculpturalPavilion,
  },
  {
    href: "/events-experiences",
    label: "Events & Experiences",
    short: "Events",
    blurb: "Conferences, launches & brand activations.",
    image: stock.stageSpeaker,
  },
  {
    href: "/branding-printing",
    label: "Branding & Printing",
    short: "Branding",
    blurb: "Venue branding, signage & large-format print.",
    image: stock.installingGraphics,
  },
  {
    href: "/3d-design-visualisation",
    label: "3D Design & Visualisation",
    short: "3D Design",
    blurb: "Renders, walkthroughs & space planning.",
    image: "/images/work/kaeser-render-angle.jpg",
  },
  {
    href: "/international-projects",
    label: "International Projects",
    short: "International",
    blurb: "Execution across global exhibition markets.",
    image: "/images/work/fornnax-tyrexpo-singapore.jpg",
  },
];

export const mainNav = [
  { label: "Services", href: "/exhibition-stall-fabrication", mega: true },
  { label: "Our Work", href: "/our-work" },
  { label: "Industries", href: "/industries" },
  { label: "International", href: "/international-projects" },
  { label: "About", href: "/about" },
];


export const footerLinks = {
  services: services.map((s) => ({ label: s.label, href: s.href })),
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Work", href: "/our-work" },
    { label: "Industries We Serve", href: "/industries" },
    { label: "Get a Quote", href: "/contact" },
  ],
};
