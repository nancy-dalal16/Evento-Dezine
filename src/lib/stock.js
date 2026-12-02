// High-resolution stock photography for banners & backgrounds.
// All images: Unsplash (free Unsplash License — commercial use allowed, no attribution required).
// Served straight from the Unsplash CDN at the exact width each screen needs (see `stockLoader`).

const u = (id) => `https://images.unsplash.com/photo-${id}`;

export const stock = {
  // Home hero slider
  expoHall: u("1775314054195-85f31de0c944"), // busy exhibition hall, glass roof
  auditorium: u("1773828755374-0ee802d9f44b"), // keynote to a full auditorium
  ledImmersive: u("1604355714851-c1d5990e1696"), // immersive LED installation
  globeAtrium: u("1728919725572-64b812fb2b8d"), // glass atrium with globe

  // Page banners
  boothCrowd: u("1761195696518-6384573549ea"), // branded booth with visitors
  stageSpeaker: u("1762968274962-20c12e6e8ecd"), // speaker on stage, LED backdrop
  largeFormatPrinter: u("1693031630369-bd429a57f115"), // large-format printer
  archModelDark: u("1631454965644-00510875561f"), // architectural model, dark
  steelAtrium: u("1756227811805-51c01ee361c1"), // steel & glass convention atrium
  expoCrowd: u("1775902087078-ecee948a7c6a"), // packed expo floor with LED truss

  // Section / CTA backgrounds
  archedHall: u("1769755409781-9e8924c57362"), // audience under arched hall lights
  galaStage: u("1768396855390-0728fa9c21e1"), // gala stage with seated guests
  installingGraphics: u("1783004926518-c38342ea3820"), // installing large-format graphics
  elegantEventSpace: u("1768508951405-10e83c4a2872"), // dinner event, round tables
  designGallery: u("1767507006455-538274e7be76"), // modern exhibition space
  expoLobby: u("1560439514-4e9645039924"), // expo crowd from above
  emptyHall: u("1774021792660-52381ac54949"), // empty exhibition hall
  boothConversation: u("1761195689615-9469b65dac01"), // visitors at a booth
  archModelLight: u("1624066969616-69b0b0301d4d"), // architectural model with trees
  timberGallery: u("1766802981817-776406db6807"), // timber exhibition interior
  // Section & card imagery (replaces the low-res Figma placeholders)
  carLaunch: u("1763950743998-d3613d991615"), // car reveal at a motor show
  carShow: u("1775948465753-38c8ff55104f"), // busy motor-show floor
  vipLounge: u("1535078035266-a0fa7d3b8f65"), // bright hospitality lounge
  colorSwatches: u("1600832331197-ad575931911b"), // colour swatch fan
  conferenceRoom: u("1540575467063-178a50c2df87"), // conference audience
  congressScreen: u("1769798643655-e0f10f62c3fd"), // audience before a large screen
  dimensionalLetters: u("1748904752573-d63612e17257"), // 3D letters on a facade
  sculpturalPavilion: u("1762344684115-f745020b9c54"), // sculptural pavilion architecture
  ledWall: u("1547378526-863ec732bc0c"), // person before an LED wall
  floorGraphic: u("1709624955121-e72dd52fd91e"), // directional graphic
  whitePavilion: u("1657805052690-7ddc57695d90"), // curved white pavilion
  islandDisplay: u("1789098175597-e633516c3df8"), // bright island displays
  pendantLighting: u("1606170033648-5d55a3edf314"), // lighting design
  jewelleryVitrine: u("1774110101478-bb066db7ccf0"), // jewellery vitrine
  medicalTech: u("1606206873764-fd15e242df52"), // medical technology
  outdoorPavilion: u("1616418534243-ab757ff8ce3a"), // outdoor pavilion structure
  backlitLightbox: u("1787995588707-c6aaa642d8a7"), // backlit lightbox
  timberInterior: u("1774200981075-a728eaaa3824"), // warm timber interior
  darkLounge: u("1645364974934-ba286f76468a"), // moody lounge seating
  vrHeadset: u("1554474051-0256b98c36f8"), // VR walkthrough
  watchDisplay: u("1759683730016-1c3c6e526cfb"), // watch display
  wayfindingSign: u("1618623266812-f5075ba99663"), // wayfinding signage
};

export const isStock = (src) => typeof src === "string" && src.startsWith("https://images.unsplash.com/");

/** next/image loader — requests the exact width from Unsplash's image CDN. */
export function stockLoader({ src, width, quality }) {
  return `${src}?auto=format&fit=crop&w=${width}&q=${quality || 80}`;
}

/** Absolute URL for metadata (Open Graph) images. */
export const stockOg = (src) => `${src}?auto=format&fit=crop&w=1200&h=630&q=80`;
