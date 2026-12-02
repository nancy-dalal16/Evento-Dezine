import Image from "@/components/Img";
import { ImageHero } from "@/components/heroes";
import { FeatureCards, CTASection, PillarGrid } from "@/components/sections";
import { MarketList } from "@/components/home-parts";
import Globe from "@/components/Globe";
import { ParallaxImage, Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeader, Tag } from "@/components/ui";
import { markets } from "@/data/content";
import { projects } from "@/data/projects";
import RfpSection from "@/components/RfpSection";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "International Projects",
  description:
    "International exhibition support — execution across India, UAE, Europe, USA and Asia, organiser coordination, local fabrication partnerships, logistics and on-site project management.",
};

const support = [
  { title: "Execution Across International Markets", text: "Stands and events delivered across the UAE, Europe, USA and Asia wherever operationally supported.", image: stock.whitePavilion, tag: "Global" },
  { title: "Coordination with Exhibition Organisers", text: "Stand approvals, technical submissions, service orders and deadlines handled on your behalf.", image: stock.congressScreen, tag: "Organisers" },
  { title: "Local Fabrication & Production Partners", text: "Vetted local workshops build to our drawings and standards — reducing freight, cost and risk.", image: stock.boothConversation, tag: "Partners" },
  { title: "Installation, Dismantling & Logistics", text: "Our project lead on-site supervises build, handover, dismantle and return logistics.", image: "/images/work/fornnax-installation.jpg", tag: "On-site" },
];

const logistics = [
  { title: "Material Transportation & Handling", text: "Packing, freight, customs paperwork and venue delivery slots coordinated end-to-end.", icon: "Boxes" },
  { title: "Vendor & Supplier Coordination", text: "Local suppliers, AV, furniture and services aligned to one master schedule.", icon: "Layers" },
  { title: "On-site Supervision", text: "A dedicated supervisor on the floor from first panel to final handover.", icon: "UserRoundCheck" },
  { title: "Installation & Dismantling", text: "Build and break-down crews working to organiser rules and safety norms.", icon: "Factory" },
  { title: "Timelines & Quality Control", text: "Milestone tracking and QC checkpoints so delivery is on time, every time.", icon: "ShieldCheck" },
  { title: "Single Point of Contact", text: "One accountable lead across time zones, vendors and venues.", icon: "Globe2" },
];

export default function InternationalPage() {
  const intl = projects.filter((p) => p.region === "International");
  return (
    <div>
      <ImageHero
        image={stock.steelAtrium}
        crumbs={["Services", "International Projects"]}
        eyebrow="International exhibition support"
        titleParts={[{ text: "One partner." }, { text: "Every", className: "serif-accent font-normal text-accent" }, { text: "exhibition market." }]}
        intro="Showcase your brand on the world stage. We plan in India and execute across the UAE, Europe, USA and Asia — with local fabrication partners and our own project lead on-site."
        ctas={[
          { label: "Plan an overseas show", href: "/contact" },
          { label: "See global work", href: "#featured" },
        ]}
        chips={[
          { value: "India", label: "Design & production base" },
          { value: "UAE", label: "Dubai · Abu Dhabi" },
          { value: "Europe · USA", label: "Partner-led builds" },
          { value: "Asia", label: "Singapore & beyond" },
        ]}
      />

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Globe className="mx-auto aspect-square w-full max-w-[560px]" />
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow mb-5">01 · Global footprint</p>
            <SplitHeading as="h2" parts={[{ text: "Wherever your show goes," }, { text: "we go.", className: "serif-accent font-normal text-accent" }]} className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65">B2B brands, manufacturers and exporters trust us to carry the same quality to every market — with one team, one standard and one point of contact.</p>
            </Reveal>
            <div className="mt-10">
              <MarketList markets={markets} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="What we handle" index="02" title="Borderless exhibition delivery." intro="Everything that makes overseas exhibiting stressful — handled by people who do it every season." />
          <div className="mt-14">
            <FeatureCards items={support} columns={2} />
          </div>
        </div>
      </section>

      <section id="featured" className="scroll-mt-24 bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Featured international work" index="03" title="On the global show floor." />
          <div className="mt-14 space-y-20">
            {intl.map((p, i) => (
              <div key={p.slug} className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <ParallaxImage src={p.cover} alt={`${p.client} — ${p.title}`} className="aspect-[16/10]" speed={0.08} sizes="(min-width:1024px) 58vw, 100vw" />
                  {p.gallery.length > 1 && (
                    <Stagger className="mt-4 grid grid-cols-3 gap-4">
                      {p.gallery.slice(1, 4).map((g) => (
                        <StaggerItem key={g} className="relative aspect-[4/3] overflow-hidden">
                          <Image src={g} alt="" fill sizes="20vw" className="object-cover transition-transform duration-700 hover:scale-110" />
                        </StaggerItem>
                      ))}
                    </Stagger>
                  )}
                </div>
                <div className="lg:col-span-5">
                  <Reveal>
                    <p className="font-display text-7xl font-extrabold text-accent/20">{String(i + 1).padStart(2, "0")}</p>
                    <p className="eyebrow mt-2">{p.client}</p>
                    <h3 className="mt-3 font-display text-3xl font-bold md:text-4xl">{p.title}</h3>
                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-graphite">{p.location}</p>
                    <p className="mt-6 text-base leading-relaxed text-graphite">{p.summary}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.scope.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Logistics & project management" index="04" title="Moving parts, perfectly managed." intro="Exhibition logistics and project management that keep materials, vendors and crews moving to one plan." />
          <div className="mt-14">
            <PillarGrid items={logistics} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-white">
        <div className="grid lg:grid-cols-2">
          <ParallaxImage src="/images/work/fornnax-tyrexpo-singapore.jpg" alt="Modular booth at Tyrexpo Asia, Singapore" className="min-h-[420px] lg:min-h-[640px]" speed={0.1} sizes="(min-width:1024px) 70vw, 125vw" />
          <div className="relative flex flex-col justify-center p-10 md:p-16">
            <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
            <p className="eyebrow relative mb-5">05 · Multi-city programmes</p>
            <SplitHeading as="h2" parts={[{ text: "One stand." }, { text: "Many cities.", className: "serif-accent font-normal text-accent" }]} className="relative font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold" />
            <Reveal delay={0.2} className="relative">
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">Reusable modular systems designed to travel — reconfigured for each footprint, re-skinned for each market and stored between shows.</p>
              <ul className="mt-8 space-y-3 text-sm text-white/80">
                {["Reconfigurable for different plot sizes", "Swappable graphics per country & language", "Lower freight, faster builds, less waste"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="size-2 bg-accent" /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <RfpSection
        eyebrow="Route & feasibility consultation"
        titleParts={[{ text: "Exhibiting abroad?" }, { text: "Start your RFP.", className: "serif-accent font-normal text-accent" }]}
        intro="Pick the region, footprint and dates. We come back with feasibility, local build options, logistics and a delivery timeline."
      />

      <CTASection image={stock.emptyHall} eyebrow="Route & feasibility consultation" titleParts={[{ text: "Exhibiting abroad?" }, { text: "Let’s plan the route.", className: "serif-accent font-normal text-accent" }]} text="Tell us the show, city and dates. We’ll come back with feasibility, local build options, logistics and a timeline." />
    </div>
  );
}
