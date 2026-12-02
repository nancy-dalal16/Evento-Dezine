import { ImageHero } from "@/components/heroes";
import { FeatureCards, CTASection, ImageRibbon } from "@/components/sections";
import { InlineStatement, Mosaic, SpecTable } from "@/components/blocks";
import Swatches from "@/components/Swatches";
import { ParallaxImage, Reveal, SplitHeading } from "@/components/motion";
import { SectionHeader } from "@/components/ui";
import RfpSection from "@/components/RfpSection";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "Branding & Printing",
  description:
    "Event branding and printing — standees, backdrops, banners, flex, signage, foam boards, display graphics, retail display solutions and complete venue branding by Evento Dezine.",
};

const services = [
  { title: "Standee Design & Production", text: "Roll-ups, totems and free-standing standees designed, printed and delivered show-ready.", image: stock.wayfindingSign, tag: "Standees" },
  { title: "Backdrops, Banners & Flex Branding", text: "Stage backdrops, media walls, fabric lightboxes and large-format flex — crisp at any scale.", image: stock.backlitLightbox, tag: "Large format" },
  { title: "Signage, Foam Boards & Display Graphics", text: "Dimensional letters, foam-board and sunboard graphics, directional signage and display panels.", image: stock.dimensionalLetters, tag: "Signage" },
  { title: "Complete Venue & Event Branding", text: "Entrance arches, floor graphics, wayfinding and full venue takeovers that make the space yours.", image: stock.floorGraphic, tag: "Venue", wide: true },
  { title: "Retail & Brand Display Solutions", text: "Retail display units, promotional kiosks, product counters and shop-in-shop installations.", image: stock.watchDisplay, tag: "Retail" },
];

const substrates = [
  ["Fabric / SEG", "Back-lit & front-lit walls, lightboxes", "Seamless, lightweight, reusable frames", "Dye-sublimation"],
  ["Flex & Star Flex", "Banners, hoardings, backdrops", "Outdoor-rated, economical at scale", "Solvent / eco-solvent"],
  ["Vinyl & Window Film", "Wall wraps, glass, floor graphics", "Removable or permanent, anti-slip floors", "UV / latex"],
  ["Foam Board & Sunboard", "Display panels, standees, signage", "Rigid, light, quick to install", "Direct UV print"],
  ["Acrylic & 3D Letters", "Logos, lettering, wayfinding", "Edge-lit, metal-finish or painted", "CNC + finishing"],
  ["Roll-up & Totems", "Portable standees & directional", "Reusable hardware, swappable prints", "HD print"],
];

export default function BrandingPage() {
  return (
    <div>
      <ImageHero
        image={stock.largeFormatPrinter}
        crumbs={["Services", "Branding & Printing"]}
        eyebrow="Event branding & printing"
        uppercase
        titleParts={[{ text: "Branding that" }, { text: "owns", className: "serif-accent normal-case font-normal text-accent" }, { text: "the venue." }]}
        intro="Standees to stage backdrops, signage to full venue takeovers — designed, printed and installed with colour that stays true from screen to show floor."
        ctas={[
          { label: "Request print quote", href: "/contact" },
          { label: "Browse capabilities", href: "#capabilities" },
        ]}
        chips={[
          { value: "Standees", label: "Roll-ups & totems" },
          { value: "Backdrops", label: "Banners & flex" },
          { value: "Signage", label: "3D & display graphics" },
          { value: "Venue", label: "Complete takeovers" },
        ]}
      />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <p className="eyebrow mb-8">Print with intent</p>
          <InlineStatement
            segments={[
              { text: "From a single standee" },
              { image: stock.wayfindingSign },
              { text: "to a full venue takeover" },
              { image: stock.installingGraphics },
              { text: "— every surface is" },
              { text: " a brand touchpoint.", className: "text-accent" },
            ]}
          />
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <Swatches />
          <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-graphite">
            <span>Colour-managed workflow · brand colours matched across substrates</span>
            <span className="text-accent">Proof → Print → Install</span>
          </Reveal>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-24 bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Capabilities" index="01" title="Everything printed, everything branded." intro="One studio for design, pre-press, production and installation — consistent quality across every format." />
          <div className="mt-14">
            <FeatureCards items={services} columns={3} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute -right-60 top-0 size-[800px] rounded-full accent-glow opacity-70 blur-3xl" />
        <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-5">02 · Colour lab & pre-press</p>
            <SplitHeading as="h2" parts={[{ text: "Your brand colour," }, { text: "exactly.", className: "serif-accent font-normal text-accent" }]} className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-white/65">Pre-press checks, calibrated proofs and substrate-specific profiles keep logos and brand colours consistent from fabric walls to foam boards to vinyl.</p>
              <ul className="mt-8 space-y-4 border-t border-white/10 pt-8 text-sm text-white/80">
                {["File prep & pre-press checks", "Calibrated colour proofs before production", "Brand colour matching across substrates", "Quality control before dispatch"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="size-2 bg-accent" /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ParallaxImage src={stock.colorSwatches} alt="Colour calibration in the print studio" className="aspect-[16/10]" speed={0.1} sizes="(min-width:1024px) 58vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="From our floor" index="03" title="Printed, built, installed." intro="Graphic systems we have designed and produced for exhibitors at home and abroad." />
          <div className="mt-14">
            <Mosaic
              images={[
                { src: "/images/work/fornnax-tyrexpo-singapore.jpg", caption: "Fornnax · Tyrexpo Asia, Singapore" },
                { src: "/images/work/ganpat-live-1.jpg", caption: "Ganpat University · Pavilion graphics" },
                { src: "/images/work/lk-live-1.jpg", caption: "L.K. Industries · Lit graphic panels" },
                { src: "/images/work/fornnax-wfes-abudhabi-1.jpg", caption: "Fornnax · WFES, Abu Dhabi" },
                { src: stock.dimensionalLetters, caption: "Dimensional lettering" },
                { src: stock.floorGraphic, caption: "Floor graphics & wayfinding" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Material matrix" index="04" title="The right substrate for every surface." intro="We recommend materials by application, lifespan, venue rules and reuse — not just price." />
          <div className="mt-12">
            <SpecTable head={["Substrate", "Typical use", "Why it works", "Process"]} rows={substrates} />
          </div>
        </div>
      </section>

      <div className="overflow-hidden py-16">
        <ImageRibbon images={[stock.backlitLightbox, stock.wayfindingSign, "/images/work/lk-render-interior.jpg", stock.installingGraphics, "/images/work/ganpat-render-angle.jpg", stock.floorGraphic]} duration={65} reverse />
      </div>

      <RfpSection
        className="bg-ivory"
        eyebrow="Branding & print estimate"
        titleParts={[{ text: "Get a quote for" }, { text: "branding & print.", className: "serif-accent font-normal text-accent" }]}
        intro="Tell us the venue, surfaces and quantities. We return a material recommendation, production timeline and installation plan within 48 business hours."
        defaultType="Event branding & printing"
        footprint={false}
      />

      <CTASection image={stock.installingGraphics} eyebrow="High-volume print & branding" titleParts={[{ text: "Make every surface" }, { text: "work for your brand.", className: "serif-accent font-normal text-accent" }]} />
    </div>
  );
}
