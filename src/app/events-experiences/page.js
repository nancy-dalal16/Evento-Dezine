import Image from "@/components/Img";
import { ImageHero } from "@/components/heroes";
import { ProcessTimeline, CTASection, PillarGrid } from "@/components/sections";
import { Mosaic } from "@/components/blocks";
import CapabilityMatrix from "@/components/CapabilityMatrix";
import { ParallaxImage, Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeader } from "@/components/ui";
import RfpSection from "@/components/RfpSection";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "Events & Experiences",
  description:
    "Corporate events, conferences, product launches, brand activations and stage, set & venue production — complete event planning and end-to-end execution by Evento Dezine.",
};

const verticals = [
  { title: "Corporate Events & Conferences", text: "Conferences, seminars, annual meetings and business summits produced with broadcast-grade polish.", image: stock.conferenceRoom, tag: "Corporate" },
  { title: "Product Launches & Demonstrations", text: "Reveal moments engineered with light, sound and choreography — built for cameras and crowds.", image: stock.carLaunch, tag: "Launch" },
  { title: "Brand Activations & Interactive Experiences", text: "Mall activations, pop-ups and interactive installations that invite people in and keep them talking.", image: stock.ledWall, tag: "Activation" },
  { title: "Award Ceremonies & VIP Hospitality", text: "Premium hospitality lounges, gala staging and dealer meets designed around your guests.", image: stock.darkLounge, tag: "Hospitality" },
];

const formats = [
  { no: "01", icon: "Mic", tag: "Summits", title: "Conferences & Seminars", points: ["Stage, AV & speaker management", "Delegate flow and registration"], image: stock.stageSpeaker, href: "/contact" },
  { no: "02", icon: "Award", tag: "Gala & awards", title: "Annual Meetings & Award Ceremonies", points: ["Gala stage & scenic design", "Show-calling & run-of-show"], image: stock.auditorium, href: "/contact" },
  { no: "03", icon: "Users", tag: "Trade meets", title: "Dealer & Distributor Meets", points: ["Product showcases & breakouts", "Hospitality & travel coordination"], image: stock.vipLounge, href: "/contact" },
  { no: "04", icon: "Handshake", tag: "Networking", title: "Business Summits & Networking", points: ["Lounges, meeting pods & wayfinding", "Branded venue takeover"], image: stock.congressScreen, href: "/contact" },
  { no: "05", icon: "Rocket", tag: "Launches", title: "Product Launches & Promotions", points: ["Reveal choreography & content", "Press & influencer moments"], image: stock.carLaunch, href: "/contact" },
  { no: "06", icon: "ShoppingBag", tag: "Retail activation", title: "Mall Activations & Promo Setups", points: ["Kiosks, pop-ups & sampling", "Interactive brand experiences"], image: stock.jewelleryVitrine, href: "/contact" },
];

const production = [
  { title: "Stage Fabrication & Backdrops", text: "Custom stages, ramps, scenic backdrops and set pieces built to your run-of-show.", icon: "Layers" },
  { title: "LED Walls & AV Integration", text: "LED canvases, projection, playback and live switching integrated into the set.", icon: "Cpu" },
  { title: "Lighting & Sound Coordination", text: "Stage lighting, ambience and audio coordinated for venue, audience and broadcast.", icon: "CircuitBoard" },
  { title: "Venue Décor & Installations", text: "Entrance arches, photo-ops, wayfinding and immersive installations across the venue.", icon: "Building2" },
];

const eventSteps = [
  { no: "01", title: "Objectives & Concept", text: "Audience, message and moments — shaped into a creative concept and experience map." },
  { no: "02", title: "Planning & Budget", text: "Venue, vendors, timelines and budget locked with a single project lead." },
  { no: "03", title: "Design & Production", text: "Stage, set, branding, content and AV designed, produced and rehearsed." },
  { no: "04", title: "Live Execution", text: "Show-calling, crew management and on-ground coordination on the day." },
  { no: "05", title: "Wrap & Report", text: "Clean dismantle, vendor closure and a post-event wrap with learnings." },
];

export default function EventsPage() {
  return (
    <div>
      <ImageHero
        image={stock.stageSpeaker}
        crumbs={["Services", "Events & Experiences"]}
        eyebrow="Event planning & execution · Experiential marketing"
        uppercase
        titleParts={[{ text: "Experiences" }, { text: "people", className: "serif-accent normal-case font-normal text-accent" }, { text: "remember." }]}
        intro="Complete event planning and end-to-end execution — corporate events, product launches, brand activations and the stage, set and AV that bring them to life."
        ctas={[
          { label: "Plan your event", href: "/contact" },
          { label: "Explore formats", href: "#formats" },
        ]}
        chips={[
          { value: "Conferences", label: "Summits & seminars" },
          { value: "Launches", label: "Reveals & demos" },
          { value: "Activations", label: "Mall & interactive" },
          { value: "Stage & AV", label: "LED · light · sound" },
        ]}
      />

      {/* Verticals — dark editorial grid */}
      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute -top-40 left-1/2 size-[900px] -translate-x-1/2 rounded-full accent-glow opacity-60 blur-3xl" />
        <div className="container-x relative">
          <SectionHeader dark eyebrow="Experience verticals" index="01" title="Specialised in moments that matter." intro="Four disciplines, one production team — so the energy of your brand carries from invitation to standing ovation." />
          <Stagger className="mt-14 grid gap-5 md:grid-cols-2">
            {verticals.map((v, i) => (
              <StaggerItem key={v.title}>
                <article className="group relative aspect-[4/3] overflow-hidden md:aspect-[16/11]">
                  <Image src={v.image} alt={v.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute inset-0 bg-accent/0 mix-blend-color transition-colors duration-700 group-hover:bg-accent/30" />
                  <span className="absolute left-5 top-5 border border-white/25 bg-black/30 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] backdrop-blur">{v.tag}</span>
                  <span className="absolute right-5 top-4 font-display text-5xl font-extrabold text-white/15">{String(i + 1).padStart(2, "0")}</span>
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <h3 className="max-w-md font-display text-2xl font-bold leading-tight md:text-3xl">{v.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">{v.text}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Formats */}
      <section id="formats" className="scroll-mt-24 py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Event formats" index="02" title="Corporate events, done properly." intro="From 50-guest dealer meets to multi-day summits — the format changes, the standard doesn’t." />
          <div className="mt-6">
            <CapabilityMatrix items={formats} />
          </div>
        </div>
      </section>

      {/* Stage, set & venue */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-6">
            <ParallaxImage src={stock.stageSpeaker} alt="Keynote stage with LED wall" className="aspect-[4/3]" speed={0.08} sizes="(min-width:1024px) 50vw, 100vw" />
            <div className="absolute -bottom-8 -right-4 hidden w-56 bg-accent p-6 text-white md:block">
              <p className="label text-white/70">In-house</p>
              <p className="mt-2 font-display text-2xl font-bold leading-tight">Stage · Set · LED · AV</p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5">03 · Stage, set & venue production</p>
            <SplitHeading as="h2" parts={[{ text: "The stage is" }, { text: "the story.", className: "serif-accent font-normal text-accent" }]} className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-graphite">We fabricate stages and sets, integrate LED walls and AV, and coordinate lighting and sound — so every cue lands exactly when it should.</p>
            </Reveal>
          </div>
        </div>
        <div className="container-x mt-20">
          <PillarGrid items={production} columns={4} />
        </div>
      </section>

      {/* Mosaic */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Experiential marketing" index="04" title="Activations that pull people in." intro="Brand activation campaigns, interactive experiences and product demonstrations — designed for dwell time, content and conversion." />
          <div className="mt-14">
            <Mosaic
              images={[
                { src: stock.carLaunch, caption: "Product reveal staging" },
                { src: stock.jewelleryVitrine, caption: "Premium showcase lounge" },
                { src: stock.ledWall, caption: "Interactive tech activation" },
                { src: stock.darkLounge, caption: "VIP hospitality" },
                { src: stock.conferenceRoom, caption: "Summit main stage" },
                { src: stock.vipLounge, caption: "Executive meeting suites" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="container-x relative">
          <SectionHeader dark eyebrow="End-to-end protocol" index="05" title="Planning to standing ovation." intro="Complete event planning and management with one coordinator, one plan and one accountable team." />
          <div className="mt-16">
            <ProcessTimeline steps={eventSteps} dark />
          </div>
        </div>
      </section>

      <RfpSection
        eyebrow="Event brief & estimation"
        titleParts={[{ text: "Plan your next" }, { text: "event", className: "serif-accent font-normal text-accent" }, { text: "with one team." }]}
        intro="Share the format, city and date. A dedicated producer returns a concept direction, run-of-show outline and budget framework within 48 business hours."
        defaultType="Event, conference or launch"
        footprint={false}
        points={[
          { icon: "BadgeCheck", title: "End-to-end production", text: "Stage, set, AV, branding, hospitality and crew — produced and managed by one accountable team." },
          { icon: "Timer", title: "Rehearsed to the minute", text: "Technical rehearsals and show-calling so the live moment runs exactly to plan." },
        ]}
      />

      <CTASection image={stock.elegantEventSpace} eyebrow="Events & experiences" titleParts={[{ text: "Your audience is waiting." }, { text: "Let’s give them a moment.", className: "serif-accent font-normal text-accent" }]} />
    </div>
  );
}
