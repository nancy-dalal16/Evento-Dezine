import { Mail, MessageCircle, Phone, Clock3, ShieldCheck, Layers } from "lucide-react";
import { EditorialHero } from "@/components/heroes";
import { Accordion, ImageRibbon } from "@/components/sections";
import RfpForm from "@/components/RfpForm";
import { Reveal } from "@/components/motion";
import { site } from "@/data/site";
import { stock } from "@/lib/stock";

export const metadata = {
  title: "Contact & Get a Quote",
  description: "Request a proposal for your exhibition stand, event, brand activation or international show. Evento Dezine responds with a concept direction, timeline and budget framework.",
};

const nextSteps = [
  { icon: Clock3, title: "Brief review", text: "A project lead reviews your brief and calls to clarify goals, rules and timings." },
  { icon: Layers, title: "Concept & estimate", text: "You receive a concept direction, scope and transparent budget framework." },
  { icon: ShieldCheck, title: "Design & delivery", text: "On approval we move into 3D design, production and on-site execution." },
];

const faqs = [
  { q: "What information do you need for a quote?", a: "The show or event name, city, dates, approximate footprint and what you want visitors to do. Floor plans, brand guidelines and past stand photos help — but aren’t required to start." },
  { q: "Do you work with international exhibitors?", a: "Yes. We support brands exhibiting in India and abroad — UAE, Europe, USA and Asia — with local fabrication partners and on-site supervision." },
  { q: "Can you work to a fixed budget?", a: "Absolutely. Share your budget range and we’ll recommend the right mix of custom and modular elements to get the most impact from it." },
  { q: "Will you sign an NDA?", a: "Yes — tick the NDA option in the form and we’ll share one before exchanging design files or pricing." },
];

export default function ContactPage() {
  return (
    <div>
      <EditorialHero
        crumbs={["Contact"]}
        eyebrow="Contact & global RFP"
        meta="Exhibitions · Events · Branding · International"
        titleParts={[{ text: "Let’s start your" }, { text: "next show.", className: "serif-accent font-normal text-accent" }]}
        intro="Tell us about your exhibition, event or activation. A dedicated project lead will come back with a concept direction, timeline and budget framework."
      />

      <section className="pb-24 pt-14 md:pb-32">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal y={30}>
              <RfpForm />
            </Reveal>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <Reveal delay={0.1} className="relative overflow-hidden bg-ink p-8 text-white">
              <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full accent-glow blur-2xl" />
              <p className="label relative text-white/50">Direct line</p>
              <p className="relative mt-3 font-display text-2xl font-bold">Talk to a project lead</p>
              <div className="relative mt-6 space-y-4 text-sm">
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-white/80 hover:text-white">
                  <Mail className="size-4 text-accent" /> {site.email}
                </a>
                <a href={`mailto:${site.rfpEmail}`} className="flex items-center gap-3 text-white/80 hover:text-white">
                  <Mail className="size-4 text-accent" /> {site.rfpEmail} <span className="text-white/40">(RFPs)</span>
                </a>
                {site.phone && (
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/80 hover:text-white">
                    <Phone className="size-4 text-accent" /> {site.phone}
                  </a>
                )}
                {site.whatsapp && (
                  <a href={`https://wa.me/${site.whatsapp}`} className="flex items-center gap-3 text-white/80 hover:text-white">
                    <MessageCircle className="size-4 text-accent" /> WhatsApp us
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.2} className="border border-line bg-sand p-8">
              <p className="label text-graphite">What happens next</p>
              <ol className="mt-6 space-y-6">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center bg-accent text-white">
                      <s.icon className="size-4" />
                    </span>
                    <div>
                      <p className="font-display font-bold">
                        <span className="mr-2 text-muted">0{i + 1}</span>
                        {s.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-graphite">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.3} className="border border-line p-8">
              <p className="label text-graphite">We execute in</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {site.markets.map((m) => (
                  <span key={m} className="border border-line bg-ivory px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em]">
                    {m}
                  </span>
                ))}
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <div className="overflow-hidden pb-24">
        <ImageRibbon images={["/images/work/ganpat-live-1.jpg", stock.stageSpeaker, "/images/work/fornnax-tyrexpo-singapore.jpg", stock.sculpturalPavilion, "/images/work/kaeser-render-angle.jpg", stock.installingGraphics]} duration={70} />
      </div>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">FAQ</p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold">Before you send a brief.</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
