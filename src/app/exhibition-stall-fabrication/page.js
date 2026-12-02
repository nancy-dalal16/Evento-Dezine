import { ImageHero, StatsRow } from "@/components/heroes";
import { FeatureCards, ProcessTimeline, CompareSlider, CTASection, Accordion, ImageRibbon } from "@/components/sections";
import { InlineStatement, TabbedShowcase, ProjectGrid } from "@/components/blocks";
import { ParallaxImage, Reveal, SplitHeading } from "@/components/motion";
import { SectionHeader, TextLink } from "@/components/ui";
import { processSteps } from "@/data/content";
import { projects } from "@/data/projects";
import RfpSection from "@/components/RfpSection";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "Exhibition & Stall Fabrication",
  description:
    "Custom exhibition stand design and fabrication, modular and customised booths, 3D concepts, expo materials and on-site installation & dismantling — delivered worldwide by Evento Dezine.",
};

const offerings = [
  {
    title: "Custom Exhibition Stand Design & Fabrication",
    text: "Bespoke pavilions engineered around your brand story — from single-storey islands to double-deck structures with meeting suites.",
    points: ["Concept to construction in-house", "Double-deck & mezzanine builds", "Premium joinery, metal & glass finishes"],
    image: stock.sculpturalPavilion,
    tag: "Core business",
    wide: true,
  },
  {
    title: "Modular & Customised Booths",
    text: "Reusable aluminium and panel systems that reconfigure across shows and footprints.",
    points: ["Island, corner, peninsula & inline", "Faster builds, lower lifecycle cost"],
    image: stock.islandDisplay,
    tag: "Reusable",
  },
  {
    title: "Stall Designing & 3D Concepts",
    text: "Photoreal 3D concepts with space planning, visitor flow and graphic layouts resolved before production.",
    points: ["3D concepts & renders", "Production-ready drawings"],
    image: "/images/work/kaeser-render-wide.jpg",
    tag: "Design",
  },
  {
    title: "Expo & Event Materials",
    text: "Counters, display units, promotional structures, event furniture and branding elements — produced to match.",
    points: ["Reception & product counters", "Display units & plinths", "Furniture & branding elements"],
    image: stock.timberInterior,
    tag: "Infrastructure",
  },
  {
    title: "On-site Installation & Dismantling",
    text: "Dedicated site crews and supervisors who build to schedule, hand over clean and dismantle responsibly.",
    points: ["Venue coordination & approvals", "Supervised build & handover", "Dismantle, storage & reuse"],
    image: "/images/work/fornnax-installation.jpg",
    tag: "Execution",
  },
];

const tabs = [
  {
    label: "Custom-built",
    badge: "Bespoke architecture",
    title: "Built once. Remembered long after.",
    text: "Fully bespoke stands designed around your brand, products and audience — sculpted forms, premium materials, integrated lighting and AV.",
    points: ["Signature architecture that stands out in crowded halls", "Double-deck, hospitality and private meeting suites", "Integrated LED, lighting and product theatre", "Full engineering, structural checks & safety compliance"],
    image: stock.boothConversation,
    meta: [
      { k: "Best for", v: "Flagship shows" },
      { k: "Footprint", v: "36 – 500+ sqm" },
    ],
  },
  {
    label: "Modular",
    badge: "Reusable system",
    title: "Smart systems for a busy show calendar.",
    text: "Engineered modular kits that reconfigure for different footprints and countries — consistent brand presence with less waste and faster builds.",
    points: ["Reconfigurable for island, corner and inline plots", "Lower cost per show across multiple events", "Faster installation and dismantling", "Reusable structures and recyclable graphics"],
    image: stock.islandDisplay,
    meta: [
      { k: "Best for", v: "Multi-show programmes" },
      { k: "Reuse", v: "Across seasons" },
    ],
  },
];

const faqs = [
  { q: "How early should we start planning our stand?", a: "Ideally 10–14 weeks before the show for custom builds, and 6–8 weeks for modular stands. We can work faster when needed — share your show date and we’ll confirm what’s achievable." },
  { q: "Do you handle venue approvals and organiser coordination?", a: "Yes. We prepare stand drawings, structural details and safety documentation, and coordinate directly with organisers and venue teams for approvals, power, rigging and access." },
  { q: "Can you deliver stands outside India?", a: "Yes. We execute across the UAE, Europe, USA and Asia through local fabrication and production partnerships, with our own project lead supervising on-site." },
  { q: "Can our stand be reused for future shows?", a: "Absolutely. We design for reuse — modular frames, swappable graphics and careful storage — to reduce cost and waste across your exhibition calendar." },
];

export default function ExhibitionPage() {
  const built = projects.filter((p) => p.type === "Built").slice(0, 3);
  return (
    <div>
      <ImageHero
        image={stock.boothCrowd}
        crumbs={["Services", "Exhibition & Stall Fabrication"]}
        eyebrow="Exhibition & Stall Fabrication · Core business"
        titleParts={[{ text: "Stands engineered to" }, { text: "command", className: "serif-accent font-normal text-accent" }, { text: "the hall." }]}
        intro="Custom and modular exhibition stands — designed in 3D, fabricated in-house and installed by our own crews, wherever your show is."
        ctas={[
          { label: "Request stand estimate", href: "/contact" },
          { label: "See built stands", href: "/our-work" },
        ]}
        chips={[
          { value: "Custom", label: "Bespoke pavilions" },
          { value: "Modular", label: "Reusable systems" },
          { value: "3D → Build", label: "Render-accurate delivery" },
          { value: "Install", label: "Build & dismantle crews" },
        ]}
      />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <p className="eyebrow mb-8">Why it matters</p>
          <InlineStatement
            segments={[
              { text: "We design, fabricate and install" },
              { image: "/images/work/ganpat-live-1.jpg" },
              { text: "exhibition stands that turn footfall into" },
              { image: stock.timberGallery },
              { text: "real conversations — " },
              { text: "and leads into business.", className: "text-accent" },
            ]}
          />
          <div className="mt-16">
            <StatsRow
              stats={[
                { value: "In-house", label: "Design · joinery · print" },
                { value: "Custom", label: "& modular options" },
                { value: "Global", label: "India · UAE · EU · US · Asia" },
                { value: "1", label: "Point of contact", accent: true },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="What we build"
            index="01"
            title="From first sketch to final screw."
            intro="Everything your stand needs — design, structure, materials, graphics, furniture and crews — delivered by one accountable team."
          />
          <div className="mt-14">
            <FeatureCards items={offerings} columns={3} />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Choose your approach" index="02" title="Custom or modular — or both." intro="Premium custom-built stands for flagship moments, reusable modular systems for a packed calendar. We help you choose by show, budget and lifecycle." />
          <div className="mt-12">
            <TabbedShowcase tabs={tabs} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">03 · Render to reality</p>
            <SplitHeading as="h2" parts={[{ text: "Approved in 3D." }, { text: "Delivered on the floor.", className: "serif-accent font-normal text-accent" }]} className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-white/65">L.K. Industries — header crown, product walls and lit graphic panels, taken from concept render to a sale-ready stall.</p>
              <TextLink href="/3d-design-visualisation" className="mt-8 text-accent">
                Our 3D process
              </TextLink>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8" y={40}>
            <CompareSlider before="/images/work/lk-render-front.jpg" after="/images/work/lk-live-1.jpg" className="aspect-[4/3]" />
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <ParallaxImage src={stock.timberGallery} alt="Timber pavilion interior" className="aspect-[16/10]" speed={0.08} sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5">04 · Materials & sustainability</p>
            <SplitHeading as="h2" text="Built responsibly, built to be reused." className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-graphite">
                Reusable structures, recyclable materials and responsible production are designed in from the first drawing — not added at the end.
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
              {[
                ["Aluminium frames", "Reusable modular structures"],
                ["Certified timbers", "Responsibly sourced boards"],
                ["Recyclable graphics", "Fabric & low-waste substrates"],
                ["LED lighting", "Lower power, longer life"],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.06} className="bg-ivory p-6">
                  <p className="font-display text-lg font-bold">{t}</p>
                  <p className="mt-1 text-sm text-graphite">{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-3 overflow-hidden pb-24 md:pb-32">
        <ImageRibbon images={["/images/work/ganpat-live-2.jpg", stock.islandDisplay, "/images/work/pitrukrupa-expo-1.jpg", stock.timberInterior, "/images/work/lk-live-2.jpg", stock.whitePavilion]} duration={70} />
      </div>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Delivery model" index="05" title="A five-stage build process." intro="Clear sign-off gates, a dedicated project lead and a fixed build schedule — so show day is calm." />
          <div className="mt-16">
            <ProcessTimeline steps={processSteps} />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Built stands" index="06" title="Recent stands on the floor." intro="A selection of stands we have designed, fabricated and installed." />
          <div className="mt-14">
            <ProjectGrid items={built} />
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">FAQ</p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold">Questions, answered.</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      <RfpSection defaultType="Custom bespoke exhibition stand" />

      <CTASection image={stock.designGallery} eyebrow="Initiate your stand RFP" titleParts={[{ text: "Let’s build a stand" }, { text: "worth stopping for.", className: "serif-accent font-normal text-accent" }]} />
    </div>
  );
}
