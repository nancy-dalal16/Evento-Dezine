import { EditorialHero, StatsRow } from "@/components/heroes";
import { PillarGrid, FeatureCards, ProcessTimeline, CTASection, LogoMarquee } from "@/components/sections";
import { InlineStatement } from "@/components/blocks";
import { ParallaxImage, Reveal, SplitHeading } from "@/components/motion";
import { SectionHeader } from "@/components/ui";
import { pillars, processSteps } from "@/data/content";
import RfpSection from "@/components/RfpSection";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "About Us",
  description:
    "Evento Dezine is a Global Exhibition, Experiential Marketing & Event Production Agency — a complete event and exhibition solutions partner from planning to final execution.",
};

const studio = [
  { title: "Design Studio", text: "Spatial designers, 3D artists and graphic designers shaping concepts, renders and walkthroughs.", image: "/images/work/kaeser-render-top.jpg", tag: "Design" },
  { title: "Fabrication & Production", text: "Joinery, metal, acrylic and finishing — custom and modular structures produced to drawing.", image: stock.timberGallery, tag: "Build" },
  { title: "Branding & Print", text: "Large-format print, signage, standees and venue branding with colour-managed output.", image: stock.backlitLightbox, tag: "Print" },
  { title: "Events & Production", text: "Stage, set, LED, AV, lighting and sound for conferences, launches and activations.", image: stock.conferenceRoom, tag: "Events" },
  { title: "Logistics & Site Teams", text: "Transport, vendor coordination, installation, supervision and dismantling.", image: "/images/work/fornnax-wfes-abudhabi-2.jpg", tag: "Execution" },
  { title: "Project Management", text: "A dedicated lead managing timelines, budgets, approvals and quality — one point of contact.", image: stock.vipLounge, tag: "Lead" },
];

export default function AboutPage() {
  return (
    <div>
      <EditorialHero
        crumbs={["About"]}
        eyebrow="About Evento Dezine"
        meta="Event management · Exhibition fabrication · Experiential branding"
        titleParts={[{ text: "We Design." }, { br: true }, { text: "We Build." }, { br: true }, { text: "We Execute.", className: "serif-accent font-normal text-accent" }]}
        intro="A Global Exhibition, Experiential Marketing & Event Production Agency — and a complete event and exhibition solutions partner, from planning to final execution."
        ctas={[
          { label: "Work with us", href: "/contact" },
          { label: "See our work", href: "/our-work" },
        ]}
      >
        <div className="container-x mt-16 pb-6">
          <ParallaxImage src={stock.timberGallery} alt="Timber-lined exhibition interior" priority className="aspect-[16/9] md:aspect-[21/9]" speed={0.12} />
        </div>
      </EditorialHero>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <p className="eyebrow mb-8">Who we are</p>
          <InlineStatement
            segments={[
              { text: "We help international brands, manufacturers and organisers" },
              { image: "/images/work/fornnax-tyrexpo-singapore.jpg" },
              { text: "show up bigger — with exhibitions, events and" },
              { image: stock.stageSpeaker },
              { text: "brand experiences" },
              { text: " people remember.", className: "text-accent" },
            ]}
          />
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <Reveal>
              <p className="text-base leading-relaxed text-graphite md:text-lg">
                Evento Dezine brings design, production, fabrication, branding, logistics and execution under one roof. Instead of juggling a chain of vendors, you work with one accountable team — and a single project lead who owns the outcome.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-graphite md:text-lg">
                From custom exhibition pavilions and modular booths to conferences, product launches and mall activations, we deliver across India, the UAE, Europe, the USA and Asia — with international quality standards and a commitment to sustainable, reusable builds.
              </p>
            </Reveal>
          </div>
          <div className="mt-16">
            <StatsRow
              stats={[
                { value: 12, label: "Service disciplines" },
                { value: 10, suffix: "+", label: "Industries served" },
                { value: 5, label: "Global markets" },
                { value: "100%", label: "In-house accountability", accent: true },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="One-stop solution" index="01" title="Everything under one roof." intro="Six in-house capabilities working as one — so ideas move from sketch to show floor without losing anything in translation." />
          <div className="mt-14">
            <FeatureCards items={studio} columns={3} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="container-x relative">
          <SectionHeader dark eyebrow="What we stand for" index="02" title="Our global positioning." intro="The promises that shape every stand we build and every event we run." />
          <div className="mt-14">
            <PillarGrid items={pillars} dark />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-5">03 · Sustainable fabrication</p>
            <SplitHeading as="h2" parts={[{ text: "Spectacular," }, { text: "and responsible.", className: "serif-accent font-normal text-accent" }]} className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-graphite">We favour reusable structures, recyclable materials and responsible production — modular frames that travel, graphics that swap and stands that live more than one show.</p>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <ParallaxImage src={stock.outdoorPavilion} alt="Pavilion with landscaping" className="aspect-[3/4]" speed={0.12} sizes="(min-width:1024px) 95vw, 160vw" />
            <ParallaxImage src={stock.timberInterior} alt="Timber stand" className="mt-16 aspect-[3/4]" speed={0.18} sizes="(min-width:1024px) 95vw, 160vw" />
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="How we work" index="04" title="From planning to final execution." />
          <div className="mt-16">
            <ProcessTimeline steps={processSteps} />
          </div>
        </div>
      </section>

      <LogoMarquee />

      <RfpSection className="bg-ivory" />

      <CTASection image={stock.galaStage} />
    </div>
  );
}
