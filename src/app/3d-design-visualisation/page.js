import { ImageHero } from "@/components/heroes";
import { FeatureCards, CompareSlider, ProcessTimeline, CTASection } from "@/components/sections";
import { Mosaic } from "@/components/blocks";
import Hotspots from "@/components/Hotspots";
import { ParallaxImage, Reveal, SplitHeading } from "@/components/motion";
import { SectionHeader } from "@/components/ui";
import RfpSection from "@/components/RfpSection";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "3D Design & Visualisation",
  description:
    "3D exhibition stall designs, photoreal renders and walkthroughs, concept development, space planning and custom stage & set design by Evento Dezine.",
};

const services = [
  { title: "3D Exhibition Stall Designs", text: "Photoreal stand concepts with materials, lighting and graphics resolved — ready for client sign-off.", image: "/images/work/kaeser-render-angle.jpg", tag: "Stall design" },
  { title: "3D Walkthroughs & Renders", text: "Stills, fly-throughs and immersive walkthroughs that let stakeholders experience the space before it exists.", image: stock.vrHeadset, tag: "Walkthroughs" },
  { title: "Concept Development & Space Planning", text: "Zoning, visitor flow, sight-lines and storage planned around your products and team.", image: "/images/work/ganpat-render-plan.jpg", tag: "Planning" },
  { title: "Custom Stage & Set Designs", text: "Stage, scenic and set concepts for conferences, launches and award nights.", image: stock.auditorium, tag: "Stage & set" },
];

const pipeline = [
  { no: "01", title: "Brief & Floor Plan", text: "Plot size, open sides, organiser rules, products and goals captured." },
  { no: "02", title: "Concept Sketches", text: "Quick spatial options exploring form, flow and brand expression." },
  { no: "03", title: "3D Modelling", text: "Accurate model with real dimensions, materials and fixtures." },
  { no: "04", title: "Renders & Walkthrough", text: "Photoreal stills and walkthroughs for confident approval." },
  { no: "05", title: "Production Drawings", text: "Fabrication-ready drawings handed straight to our workshop." },
];

export default function Design3DPage() {
  return (
    <div>
      <ImageHero
        image={stock.archModelDark}
        crumbs={["Services", "3D Design & Visualisation"]}
        eyebrow="3D design & creative visualisation"
        titleParts={[{ text: "See it" }, { text: "before", className: "serif-accent font-normal text-accent" }, { text: "it’s built." }]}
        intro="3D stall designs, photoreal renders, walkthroughs and space planning — engineered for fabrication, so what you approve is exactly what we build."
        ctas={[
          { label: "Start a 3D concept", href: "/contact" },
          { label: "View renders", href: "#renders" },
        ]}
        chips={[
          { value: "3D", label: "Stall concepts" },
          { value: "Renders", label: "Photoreal stills" },
          { value: "Walkthroughs", label: "Immersive previews" },
          { value: "Plans", label: "Production drawings" },
        ]}
      />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Visualisation services" index="01" title="Design decisions, made visible." intro="Every concept is built on real dimensions and real materials — no surprises between render and reality." />
          <div className="mt-14">
            <FeatureCards items={services} columns={2} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-60" />
        <div className="pointer-events-none absolute -left-40 top-20 size-[700px] rounded-full accent-glow opacity-70 blur-3xl" />
        <div className="container-x relative">
          <SectionHeader dark eyebrow="Space planning" index="02" title="Every square metre, working." intro="Hover the numbered zones. We plan reception, product, meeting and storage areas around how visitors actually move." />
          <Reveal className="mt-14" y={40}>
            <Hotspots
              image="/images/work/ganpat-render-angle.jpg"
              alt="3D render of an education pavilion"
              className="aspect-[4/3] md:aspect-[16/9]"
              spots={[
                { x: 46, y: 22, title: "Hero brand tower", text: "Elevated identity visible from across the hall — the first thing visitors see." },
                { x: 52, y: 58, title: "Information totem", text: "Programme listings and QR-led downloads to capture leads without a queue." },
                { x: 23, y: 66, title: "Reception counter", text: "Awards-led counter front, brochure storage and a welcome point for the team." },
                { x: 72, y: 46, title: "Story backwall", text: "Photo-story wall with achievements and a seated counselling area in front." },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">03 · Render vs reality</p>
            <SplitHeading as="h2" parts={[{ text: "Designed to be" }, { text: "built.", className: "serif-accent font-normal text-accent" }]} className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-graphite">Because our designers sit next to our fabricators, renders are resolved for structure, materials and lighting from day one. Drag to compare the approved 3D with the finished pavilion.</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8" y={40}>
            <CompareSlider before="/images/work/ganpat-render-front.jpg" after="/images/work/ganpat-live-1.jpg" />
          </Reveal>
        </div>
      </section>

      <section id="renders" className="scroll-mt-24 bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Render gallery" index="04" title="Concepts from our studio." intro="A selection of stand concepts created for manufacturers, institutions and brands." />
          <div className="mt-14">
            <Mosaic
              images={[
                { src: "/images/work/kaeser-render-angle.jpg", caption: "Kaeser Compressors · Corner stand" },
                { src: "/images/work/champion-render-iso.jpg", caption: "Champion · Portal-frame stand" },
                { src: "/images/work/lk-render-interior.jpg", caption: "L.K. Industries · Lit interior" },
                { src: "/images/work/kaeser-render-top.jpg", caption: "Kaeser · Lounge & product zone" },
                { src: "/images/work/champion-render-top.jpg", caption: "Champion · Plan perspective" },
                { src: "/images/work/ganpat-render-plan.jpg", caption: "Ganpat University · Top view" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <ParallaxImage src={stock.pendantLighting} alt="Lighting simulation heat map" className="aspect-[16/11]" speed={0.1} sizes="(min-width:1024px) 58vw, 100vw" />
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow mb-5">05 · Light & experience</p>
            <SplitHeading as="h2" text="Lighting and flow, simulated." className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-graphite">We test lighting levels, product highlights and visitor movement in 3D, so products glow, graphics read and aisles never jam.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="container-x relative">
          <SectionHeader dark eyebrow="Design pipeline" index="06" title="From floor plan to fabrication." intro="A structured path that keeps creativity high and revisions low." />
          <div className="mt-16">
            <ProcessTimeline steps={pipeline} dark />
          </div>
        </div>
      </section>

      <RfpSection
        eyebrow="3D brief submission"
        titleParts={[{ text: "Start with a" }, { text: "3D concept.", className: "serif-accent font-normal text-accent" }]}
        intro="Share your stall size, show and brand guidelines. Our design studio responds with a concept direction, render plan and fabrication-ready timeline."
        defaultType="3D design & visualisation only"
      />

      <CTASection image={stock.archModelLight} eyebrow="Start with a 3D concept" titleParts={[{ text: "Send your floor plan." }, { text: "We’ll send a vision.", className: "serif-accent font-normal text-accent" }]} />
    </div>
  );
}
