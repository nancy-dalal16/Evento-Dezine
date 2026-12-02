import { StatsRow } from "@/components/heroes";
import { KineticBand, IndustryTiles, MarketList } from "@/components/home-parts";
import HeroSlider from "@/components/HeroSlider";
import { stock } from "@/lib/stock";
import CapabilityMatrix from "@/components/CapabilityMatrix";
import RfpSection from "@/components/RfpSection";
import {
  LogoMarquee,
  PillarGrid,
  HorizontalGallery,
  CompareSlider,
  ProcessTimeline,
  CTASection,
} from "@/components/sections";
import Globe from "@/components/Globe";
import { Reveal, SplitHeading } from "@/components/motion";
import { Button, SectionHeader, TextLink } from "@/components/ui";
import { coreServices, pillars, industries, processSteps, markets } from "@/data/content";
import { projects } from "@/data/projects";

const heroSlides = [
  {
    eyebrow: "Exhibitions",
    lines: [{ text: "Beyond spaces." }, { text: "Brand experiences.", accent: true }],
    cta: "Explore exhibitions",
    href: "/exhibition-stall-fabrication",
    image: stock.expoHall,
    alt: "Busy exhibition hall under a glass roof",
  },
  {
    eyebrow: "Events & conferences",
    lines: [{ text: "Moments people" }, { text: "remember.", accent: true }],
    cta: "Explore events",
    href: "/events-experiences",
    image: stock.auditorium,
    alt: "Keynote speaker addressing a full auditorium",
  },
  {
    eyebrow: "Experiential",
    lines: [{ text: "Immersive" }, { text: "by design.", accent: true }],
    cta: "See our work",
    href: "/our-work",
    image: stock.ledImmersive,
    alt: "Immersive LED installation",
  },
  {
    eyebrow: "International",
    lines: [{ text: "Worldwide execution," }, { text: "local precision.", accent: true }],
    cta: "International projects",
    href: "/international-projects",
    image: stock.globeAtrium,
    alt: "Glass atrium with a suspended globe",
  },
];

export default function HomePage() {
  return (
    <div>
      <HeroSlider slides={heroSlides} />

      <section className="bg-ivory">
        <div className="container-x py-4 md:py-6">
          <StatsRow
            className="border-t-0"
            stats={[
              { value: 12, label: "Core service disciplines" },
              { value: 10, suffix: "+", label: "Industries served" },
              { value: 5, label: "Global markets — IN · UAE · EU · US · Asia" },
              { value: "1:1", label: "Dedicated project lead", accent: true },
            ]}
          />
        </div>
      </section>

      <LogoMarquee />

      {/* Why partner */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Why Evento Dezine"
            index="01"
            titleParts={[{ text: "Why global brands partner with" }, { text: "Evento Dezine", className: "serif-accent font-normal text-accent" }]}
            intro="We remove fragmented vendor chains. Design studio, fabrication, print, AV, logistics and site teams operate as one accountable unit — with a single point of contact."
          />
          <div className="mt-14">
            <PillarGrid items={pillars} />
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Capabilities index"
            index="02"
            title="Twelve disciplines. One accountable partner."
            intro="From the first sketch to the last screw at dismantle — every capability your exhibition, event or activation needs, delivered in-house."
          />
          <div className="mt-14">
            <CapabilityMatrix items={coreServices} />
          </div>
          <Reveal className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-md text-sm text-graphite">Not sure where your brief fits? Tell us the show and the outcome — we’ll shape the scope.</p>
            <Button href="/contact" variant="dark">
              Discuss your project
            </Button>
          </Reveal>
        </div>
      </section>

      <KineticBand />

      <HorizontalGallery
        items={projects}
        heading={
          <div>
            <p className="eyebrow mb-4">Selected work · 03</p>
            <SplitHeading as="h2" text="Built for the show floor." className="font-display text-[clamp(2.2rem,5vw,4.4rem)] font-bold" />
          </div>
        }
      />

      {/* Design vs reality */}
      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">04 · Render to reality</p>
            <SplitHeading
              as="h2"
              parts={[{ text: "What we design is" }, { text: "what you get.", className: "serif-accent font-normal text-accent" }]}
              className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-graphite">
                Drag the slider. Our 3D concepts are engineered for fabrication from day one — materials, structure and lighting resolved before production, so the stand on the floor matches the render you approved.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
                <div>
                  <p className="label text-muted">Client</p>
                  <p className="mt-1 font-semibold">Ganpat University</p>
                </div>
                <div>
                  <p className="label text-muted">Scope</p>
                  <p className="mt-1 font-semibold">3D · Fabrication · Print</p>
                </div>
              </div>
              <TextLink href="/3d-design-visualisation" className="mt-8 text-accent">
                3D design & visualisation
              </TextLink>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8" y={40}>
            <CompareSlider before="/images/work/ganpat-render-front.jpg" after="/images/work/ganpat-live-2.jpg" />
          </Reveal>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            align="center"
            eyebrow="Industries we elevate"
            title="Every sector has its own grammar."
            intro="Compliance codes, product scale and audience expectations differ. We tailor structure, materials and storytelling to each industry’s show floor."
          />
          <div className="mt-14">
            <IndustryTiles items={industries} />
          </div>
          <div className="mt-10 text-center">
            <TextLink href="/industries" className="text-accent">
              Explore industries
            </TextLink>
          </div>
        </div>
      </section>

      <RfpSection className="bg-ivory" />

      {/* Global reach */}
      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5">05 · Strategic footprint</p>
            <SplitHeading
              as="h2"
              parts={[{ text: "Worldwide execution," }, { text: "local precision.", className: "serif-accent font-normal text-accent" }]}
              className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65">
                Design and production leadership from India, with execution partners and coordination across the world’s major exhibition markets — wherever your show calendar takes you.
              </p>
            </Reveal>
            <div className="mt-10">
              <MarketList markets={markets} />
            </div>
            <div className="mt-10">
              <Button href="/international-projects" variant="accent">
                International projects
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Globe className="mx-auto aspect-square w-full max-w-[560px]" />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="How we work"
            index="06"
            title="Planning to final execution."
            intro="A proven five-stage delivery model with one project lead, clear sign-off gates and zero surprises on build day."
          />
          <div className="mt-16">
            <ProcessTimeline steps={processSteps} />
          </div>
        </div>
      </section>

      <CTASection
        image={stock.archedHall}
        titleParts={[{ text: "Your vision." }, { br: true }, { text: "Our execution.", className: "serif-accent font-normal text-accent" }]}
        text="One partner for exhibitions, events, fabrication and branding. Share your show and dates — receive a concept direction, timeline and budget framework."
      />
    </div>
  );
}
