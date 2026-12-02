import Image from "@/components/Img";
import { EditorialHero, StatsRow } from "@/components/heroes";
import { CTASection, CompareSlider } from "@/components/sections";
import WorkExplorer from "@/components/WorkExplorer";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeader } from "@/components/ui";
import { projects, projectTypes, archive, clients } from "@/data/projects";
import RfpSection from "@/components/RfpSection";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "Our Work",
  description: "Completed exhibition stands, 3D concepts and international projects by Evento Dezine — case studies across India, UAE and Asia.",
};

export default function WorkPage() {
  return (
    <div>
      <EditorialHero
        crumbs={["Our Work"]}
        eyebrow="Global works & case archive"
        meta="Built · Designed · Delivered"
        titleParts={[{ text: "Work that" }, { text: "stands", className: "serif-accent font-normal text-accent" }, { text: "out on the floor." }]}
        intro="Exhibition stands, pavilions and brand environments we have designed, fabricated and installed — for manufacturers, institutions and global exhibitors."
        ctas={[{ label: "Start your project", href: "/contact" }]}
      >
        <div className="container-x mt-14">
          <StatsRow
            stats={[
              { value: projects.length, label: "Featured case studies" },
              { value: projects.filter((p) => p.type === "Built").length, label: "Built & installed" },
              { value: projects.filter((p) => p.region === "International").length, label: "International shows", accent: true },
              { value: clients.length, suffix: "+", label: "Client brands" },
            ]}
          />
        </div>
      </EditorialHero>

      <section className="pb-24 pt-16 md:pb-32">
        <div className="container-x">
          <WorkExplorer projects={projects} filters={projectTypes} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-40" />
        <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Render to reality</p>
            <SplitHeading as="h2" parts={[{ text: "Promised in 3D." }, { text: "Proven on site.", className: "serif-accent font-normal text-accent" }]} className="font-display text-[clamp(2.1rem,4.2vw,3.6rem)] font-bold" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-white/65">L.K. Industries — from the approved render to the finished, fully lit stall.</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8" y={40}>
            <CompareSlider before="/images/work/lk-render-interior.jpg" after="/images/work/lk-live-2.jpg" className="aspect-[4/3]" />
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="Project archive" title="More from the archive." className="border-none pb-0" />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-graphite">A few more engagements from our exhibition archive. Detailed case studies available on request.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <div className="border-t border-ink">
              {archive.map((a, i) => (
                <Reveal key={a.event} delay={i * 0.05} className="group grid grid-cols-12 items-center gap-4 border-b border-line py-5 transition-colors hover:bg-accent-soft">
                  <span className="col-span-1 font-display text-sm font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="col-span-5 font-display text-lg font-bold md:text-xl">{a.client}</span>
                  <span className="col-span-3 text-sm text-graphite">{a.event}</span>
                  <span className="col-span-3 text-right text-[0.62rem] font-bold uppercase tracking-[0.16em] text-graphite">{a.place}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <SectionHeader align="center" eyebrow="Client colophon" title="Brands we’ve built for." />
          <Stagger className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 lg:grid-cols-5" stagger={0.05}>
            {clients.map((c) => (
              <StaggerItem key={c.name} className="group grid aspect-[3/2] place-items-center bg-ivory p-8">
                <Image src={c.logo} alt={c.name} width={180} height={80} className="max-h-14 w-auto object-contain opacity-70 grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <RfpSection className="bg-ivory" eyebrow="Your project, next" />

      <CTASection image={stock.boothConversation} eyebrow="Your project, next" titleParts={[{ text: "Let’s add your brand" }, { text: "to this page.", className: "serif-accent font-normal text-accent" }]} secondary={{ label: "Our services", href: "/exhibition-stall-fabrication" }} />
    </div>
  );
}
