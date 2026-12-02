import { ImageHero } from "@/components/heroes";
import { StickyShowcase, CTASection, ImageRibbon } from "@/components/sections";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeader } from "@/components/ui";
import { industries } from "@/data/content";
import RfpSection from "@/components/RfpSection";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "Industries We Serve",
  description:
    "Exhibition and event solutions for manufacturing, automotive, medical, pharma, IT, electronics, food & beverage, jewellery & lifestyle, real estate and renewable energy brands.",
};

const audiences = [
  { name: "International brands", note: "Consistent global presence across markets and shows." },
  { name: "Manufacturers & exporters", note: "Product-led stands that turn demos into orders." },
  { name: "Corporate companies", note: "Summits, launches, dealer meets and annual events." },
  { name: "Exhibition organisers", note: "Pavilions, shell schemes and venue branding at scale." },
];

const approach = [
  { no: "01", title: "Sector Discovery", text: "We learn your products, compliance needs and buyers before we draw a single line." },
  { no: "02", title: "Tailored Spatial Strategy", text: "Layouts, materials and storytelling tuned to how your industry sells on the floor." },
  { no: "03", title: "Built to Sector Standards", text: "Load, safety, hygiene and display requirements engineered into the build." },
];

export default function IndustriesPage() {
  return (
    <div>
      <ImageHero
        image={stock.expoCrowd}
        crumbs={["Industries We Serve"]}
        eyebrow="Industries we serve"
        titleParts={[{ text: "Tailored spaces for" }, { text: "high-stakes", className: "serif-accent font-normal text-accent" }, { text: "industries." }]}
        intro="Every sector has its own structural grammar, compliance codes and audience expectations. We design exhibitions and experiences that speak each one fluently."
        ctas={[
          { label: "Talk to a sector lead", href: "/contact" },
          { label: "Browse industries", href: "#sectors" },
        ]}
        chips={[
          { value: 10, label: "Core industries" },
          { value: "B2B", label: "Corporate focus" },
          { value: "Global", label: "5 markets" },
          { value: "1:1", label: "Dedicated lead" },
        ]}
      />

      <section id="sectors" className="scroll-mt-24 py-24 md:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Enterprise industry verticals" index="01" title="Ten sectors. Ten different show floors." intro="Scroll through the sectors we serve most — and how we adapt structure, materials and experience to each." />
          <div className="mt-14">
            <StickyShowcase items={industries} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="pointer-events-none absolute -right-40 -top-40 size-[700px] rounded-full accent-glow opacity-70 blur-3xl" />
        <div className="container-x relative">
          <SectionHeader dark eyebrow="Who we work with" index="02" title="Built for B2B." intro="We partner with organisations that exhibit to sell, launch to lead and gather to grow." />
          <Stagger className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
            {audiences.map((a, i) => (
              <StaggerItem key={a.name} className="group relative overflow-hidden bg-ink p-8 md:p-12">
                <div className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
                <div className="relative flex items-start justify-between gap-6">
                  <div>
                    <p className="font-display text-3xl font-bold md:text-4xl">{a.name}</p>
                    <p className="mt-3 max-w-sm text-sm text-white/65 transition-colors group-hover:text-white/90">{a.note}</p>
                  </div>
                  <span className="font-display text-sm font-bold text-white/35 group-hover:text-white/80">{String(i + 1).padStart(2, "0")}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-5">03 · Sector pairing</p>
            <SplitHeading as="h2" parts={[{ text: "Specialists, not" }, { text: "generalists.", className: "serif-accent font-normal text-accent" }]} className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-graphite">Each project is paired with a lead who understands your sector’s products, regulations and buyers — so the stand sells, not just shines.</p>
            </Reveal>
          </div>
          <div className="grid gap-5 md:grid-cols-3 lg:col-span-7">
            {approach.map((s, i) => (
              <Reveal key={s.no} delay={i * 0.1} className="border border-line bg-sand p-7">
                <p className="font-display text-5xl font-extrabold text-accent/30">{s.no}</p>
                <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="space-y-3 overflow-hidden pb-24 md:pb-32">
        <ImageRibbon images={industries.slice(0, 5).map((i) => i.image)} duration={60} />
        <ImageRibbon images={industries.slice(5).map((i) => i.image)} duration={60} reverse />
      </div>

      <RfpSection eyebrow="Sector-specific RFP" />

      <CTASection image={stock.expoLobby} eyebrow="Sector-specific RFP" titleParts={[{ text: "Your industry." }, { text: "Your rules. Our build.", className: "serif-accent font-normal text-accent" }]} />
    </div>
  );
}
