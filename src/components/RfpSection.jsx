"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, ChevronDown, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import { Reveal, SplitHeading, EASE } from "./motion";
import { Icon } from "./ui";

/* ------------------------------------------------------------------ */
/* "Project Specification Matrix" — quick RFP form from the Figma home */
/* Re-used on service pages with page-specific copy & default type.   */
/* ------------------------------------------------------------------ */

const REGIONS = ["India", "Middle East (GCC)", "Europe (EMEA)", "Asia Pacific", "Americas"];
const FOOTPRINTS = ["Up to 30 sqm", "30 – 80 sqm", "80 – 150 sqm", "150 – 300 sqm", "300+ sqm / double deck"];
const PROJECT_TYPES = [
  "Custom bespoke exhibition stand",
  "Modular / reusable stand system",
  "Event, conference or launch",
  "Brand activation / experiential",
  "Event branding & printing",
  "3D design & visualisation only",
];

const fieldCls =
  "h-[52px] w-full border border-line bg-white px-4 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-ink";

function Label({ n, children }) {
  return (
    <span className="mb-3 block text-[0.62rem] font-bold uppercase tracking-[0.18em] text-ink">
      {n && <span className="mr-1 text-accent">{n}.</span>}
      {children}
    </span>
  );
}

function Option({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`relative min-h-[44px] border px-3 py-2.5 text-center text-[0.62rem] font-bold uppercase leading-snug tracking-[0.1em] transition-colors duration-300 ${
        active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink/50"
      }`}
    >
      {children}
    </button>
  );
}

export function RfpMatrixForm({ defaultType = PROJECT_TYPES[0], footprint = true }) {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const [d, setD] = useState({ region: "India", size: "", type: defaultType, date: "", name: "", email: "", phone: "" });
  const set = (k, v) => setD((x) => ({ ...x, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (!d.name.trim()) return setErr("Please add your name & company.");
    if (!/\S+@\S+\.\S+/.test(d.email)) return setErr("Please add a valid email address.");
    setErr("");
    const body = [
      `Project type: ${d.type}`,
      `Target region: ${d.region}`,
      footprint ? `Stand footprint: ${d.size || "-"}` : null,
      `Target date: ${d.date || "-"}`,
      "",
      `Name & company: ${d.name}`,
      `Email: ${d.email}`,
      `Phone: ${d.phone || "-"}`,
    ]
      .filter((l) => l !== null)
      .join("\n");
    // TODO: connect to a form backend / CRM. Mail client fallback for now.
    window.location.href = `mailto:${site.rfpEmail}?subject=${encodeURIComponent(`RFP — ${d.type} — ${d.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="relative border border-line bg-ivory p-6 shadow-[0_40px_90px_-60px_rgba(0,0,0,0.35)] sm:p-8 md:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex min-h-[460px] flex-col items-start justify-center"
          >
            <span className="grid size-14 place-items-center bg-accent text-white">
              <Check className="size-6" strokeWidth={2.5} />
            </span>
            <h3 className="mt-8 font-display text-3xl font-bold">Thank you, {d.name.split(" ")[0]}.</h3>
            <p className="mt-4 max-w-md text-graphite">
              Your specification is ready in your mail app — press send and a senior project lead will reply with a feasibility note and budget framework within 48 business hours.
            </p>
            <button onClick={() => setSent(false)} className="mt-8 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-accent">
              Send another brief →
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] md:text-[1.7rem]">Project Specification Matrix</h3>
            <p className="mt-2 text-sm text-graphite">Configure a few parameters to tailor your proposal.</p>

            <div className="mt-8 space-y-7">
              <div>
                <Label n="1">Target region & venue</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  {REGIONS.map((r) => (
                    <Option key={r} active={d.region === r} onClick={() => set("region", r)}>
                      {r}
                    </Option>
                  ))}
                </div>
              </div>

              {footprint && (
                <div>
                  <Label n="2">Stand footprint dimension</Label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                    {FOOTPRINTS.map((s) => (
                      <Option key={s} active={d.size === s} onClick={() => set("size", d.size === s ? "" : s)}>
                        {s}
                      </Option>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <Label n={footprint ? "3" : "2"}>Project type</Label>
                  <span className="relative block">
                    <select className={`${fieldCls} appearance-none pr-10`} value={d.type} onChange={(e) => set("type", e.target.value)}>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-graphite" />
                  </span>
                </label>
                <label className="block">
                  <Label n={footprint ? "4" : "3"}>Target exhibition / event date</Label>
                  <input type="date" className={fieldCls} value={d.date} onChange={(e) => set("date", e.target.value)} />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <Label>Name & company *</Label>
                  <input className={fieldCls} value={d.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Head of Marketing, Acme Ltd." autoComplete="name" />
                </label>
                <label className="block">
                  <Label>Corporate email address *</Label>
                  <input type="email" className={fieldCls} value={d.email} onChange={(e) => set("email", e.target.value)} placeholder="you@company.com" autoComplete="email" />
                </label>
              </div>
            </div>

            {err && <p className="mt-5 text-sm font-medium text-accent">{err}</p>}

            <button
              type="submit"
              className="group mt-8 flex h-14 w-full items-center justify-center gap-3 bg-ink text-[0.68rem] font-bold uppercase tracking-[0.2em] text-white transition-colors duration-500 hover:bg-accent"
            >
              Request my turnkey proposal
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </button>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-muted">
              <span>NDA on request</span>
              <span className="size-1 rounded-full bg-muted/50" />
              <span>Reply within 48 hours</span>
              <span className="size-1 rounded-full bg-muted/50" />
              <span>Single point of contact</span>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function RfpSection({
  id = "rfp",
  eyebrow = "Instant specifier & estimation",
  titleParts = [{ text: "Initiate your" }, { text: "stand RFP", className: "serif-accent font-normal text-accent" }, { text: "& budget." }],
  intro = "Receive a feasibility review, turnkey cost model and a 3D layout direction — curated by our senior design team within 48 business hours.",
  defaultType,
  footprint = true,
  className = "bg-sand",
  points = [
    { icon: "BadgeCheck", title: "Comprehensive turnkey guarantee", text: "Design, fabrication, electricals, installation and post-show dismantle — one accountable team." },
    { icon: "Timer", title: "On-time hall handover", text: "Stand handed over ahead of exhibitor access for a stress-free product placement." },
  ],
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-24 md:py-32 ${className}`}>
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal className="eyebrow mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-current" /> {eyebrow}
          </Reveal>
          <SplitHeading as="h2" parts={titleParts} className="font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-bold" />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-graphite md:text-[1.05rem]">{intro}</p>
          </Reveal>

          <Reveal delay={0.25} className="mt-10 space-y-6 border-t border-line pt-8">
            {points.map(({ icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <Icon name={icon} className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.75} />
                <div>
                  <p className="font-display text-lg font-bold leading-tight">{title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-graphite">{text}</p>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.35} className="mt-10 border border-line bg-ivory p-6">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-graphite">Direct RFP desk</p>
            {site.phone ? (
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-3 flex items-center gap-3 font-display text-2xl font-bold hover:text-accent">
                <Phone className="size-5 text-accent" /> {site.phone}
              </a>
            ) : null}
            <a href={`mailto:${site.rfpEmail}`} className="mt-3 flex items-center gap-3 font-display text-xl font-bold transition-colors hover:text-accent md:text-2xl">
              <Mail className="size-5 shrink-0 text-accent" /> {site.rfpEmail}
            </a>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" y={40}>
          <RfpMatrixForm defaultType={defaultType} footprint={footprint} />
        </Reveal>
      </div>
    </section>
  );
}
