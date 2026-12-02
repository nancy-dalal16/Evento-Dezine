"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Send, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { EASE } from "./motion";

const STEPS = ["Project", "Show & space", "Scope & budget", "Your details"];

const projectTypes = ["Exhibition stand", "Event / conference", "Product launch", "Brand activation", "Branding & print", "3D design only", "International show support"];
const regions = ["India", "UAE / GCC", "Europe", "USA", "Asia Pacific", "Other"];
const sizes = ["Up to 18 sqm", "18 – 36 sqm", "36 – 72 sqm", "72 – 150 sqm", "150+ sqm", "Not a stand"];
const builds = ["Custom-built", "Modular / reusable", "Not sure yet"];
const budgets = ["Under ₹5L", "₹5L – ₹15L", "₹15L – ₹50L", "₹50L+", "Prefer to discuss"];

function Chip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`relative flex items-center gap-2 border px-4 py-3 text-left text-sm transition-all duration-300 ${
        active ? "border-ink bg-ink text-white" : "border-line bg-ivory hover:border-ink/40"
      }`}
    >
      <span className={`grid size-4 shrink-0 place-items-center border transition-colors ${active ? "border-accent bg-accent" : "border-ink/25"}`}>
        {active && <Check className="size-3 text-white" strokeWidth={3} />}
      </span>
      {children}
    </button>
  );
}

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="label mb-2 block text-graphite">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

const inputCls =
  "w-full border border-line bg-ivory px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus:bg-white";

export default function RfpForm() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [sent, setSent] = useState(false);
  const [data, setData] = useState({
    types: [],
    show: "",
    city: "",
    region: "",
    date: "",
    size: "",
    build: "",
    budget: "",
    message: "",
    name: "",
    company: "",
    email: "",
    phone: "",
    nda: false,
  });

  const set = (k, v) => setData((d) => ({ ...d, [k]: v }));
  const toggle = (k, v) => setData((d) => ({ ...d, [k]: d[k].includes(v) ? d[k].filter((x) => x !== v) : [...d[k], v] }));

  const valid = useMemo(() => {
    if (step === 0) return data.types.length > 0;
    if (step === 1) return data.region !== "";
    if (step === 2) return true;
    return data.name.trim() && /\S+@\S+\.\S+/.test(data.email);
  }, [step, data]);

  const go = (n) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    const body = [
      `Project type: ${data.types.join(", ")}`,
      `Show / event: ${data.show || "-"}`,
      `City: ${data.city || "-"} · Region: ${data.region}`,
      `Date: ${data.date || "-"}`,
      `Space: ${data.size || "-"} · Build: ${data.build || "-"}`,
      `Budget: ${data.budget || "-"}`,
      `NDA requested: ${data.nda ? "Yes" : "No"}`,
      "",
      data.message || "",
      "",
      `${data.name} — ${data.company}`,
      `${data.email} ${data.phone}`,
    ].join("\n");
    // TODO: connect to a form backend / CRM. Mail client fallback for now.
    window.location.href = `mailto:${site.rfpEmail}?subject=${encodeURIComponent(`RFP — ${data.types[0] ?? "Project"} — ${data.company || data.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[520px] flex-col items-start justify-center border border-line bg-ivory p-10 md:p-14">
        <span className="grid size-14 place-items-center bg-accent text-white">
          <Sparkles className="size-6" />
        </span>
        <h3 className="mt-8 font-display text-3xl font-bold md:text-4xl">Thank you, {data.name.split(" ")[0]}.</h3>
        <p className="mt-4 max-w-md text-graphite">
          Your brief is ready in your mail app — hit send and a project lead will come back with next steps, a concept direction and a budget framework.
        </p>
        <button onClick={() => { setSent(false); setStep(0); }} className="mt-8 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-accent">
          Start another brief →
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="border border-line bg-white/60 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.35)]">
      {/* progress */}
      <div className="border-b border-line p-6 md:p-8">
        <div className="flex items-center justify-between">
          <p className="font-display text-xl font-bold">Project intake</p>
          <p className="label text-muted">
            Step {step + 1} / {STEPS.length}
          </p>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-2">
          {STEPS.map((s, i) => (
            <button key={s} type="button" onClick={() => i < step && go(i)} className="text-left" disabled={i > step}>
              <div className="h-1 overflow-hidden bg-line">
                <motion.div className="h-full bg-accent" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.6, ease: EASE }} />
              </div>
              <span className={`mt-2 hidden text-[0.6rem] font-bold uppercase tracking-[0.16em] sm:block ${i <= step ? "text-ink" : "text-muted"}`}>{s}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative min-h-[420px] overflow-hidden p-6 md:p-8">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="space-y-8"
          >
            {step === 0 && (
              <>
                <div>
                  <h3 className="font-display text-2xl font-bold">What are we creating together?</h3>
                  <p className="mt-2 text-sm text-graphite">Choose all that apply.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {projectTypes.map((t) => (
                    <Chip key={t} active={data.types.includes(t)} onClick={() => toggle("types", t)}>
                      {t}
                    </Chip>
                  ))}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h3 className="font-display text-2xl font-bold">Where and when?</h3>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Exhibition / event name">
                    <input className={inputCls} value={data.show} onChange={(e) => set("show", e.target.value)} placeholder="e.g. GITEX, Tyrexpo, Auto Expo" />
                  </Field>
                  <Field label="City / venue">
                    <input className={inputCls} value={data.city} onChange={(e) => set("city", e.target.value)} placeholder="e.g. Dubai World Trade Centre" />
                  </Field>
                  <Field label="Show date (approx.)">
                    <input type="date" className={inputCls} value={data.date} onChange={(e) => set("date", e.target.value)} />
                  </Field>
                  <Field label="Build type">
                    <select className={inputCls} value={data.build} onChange={(e) => set("build", e.target.value)}>
                      <option value="">Select…</option>
                      {builds.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div>
                  <span className="label mb-3 block text-graphite">Target region *</span>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {regions.map((r) => (
                      <Chip key={r} active={data.region === r} onClick={() => set("region", r)}>
                        {r}
                      </Chip>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="label mb-3 block text-graphite">Stand footprint</span>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {sizes.map((s) => (
                      <Chip key={s} active={data.size === s} onClick={() => set("size", s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="font-display text-2xl font-bold">Scope & budget</h3>
                <div>
                  <span className="label mb-3 block text-graphite">Indicative budget</span>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {budgets.map((b) => (
                      <Chip key={b} active={data.budget === b} onClick={() => set("budget", b)}>
                        {b}
                      </Chip>
                    ))}
                  </div>
                </div>
                <Field label="Tell us about the brief" hint="Objectives, products to display, must-haves, meeting rooms, AV, hospitality…">
                  <textarea rows={6} className={`${inputCls} resize-none`} value={data.message} onChange={(e) => set("message", e.target.value)} placeholder="We’re launching a new product line and need…" />
                </Field>
              </>
            )}

            {step === 3 && (
              <>
                <h3 className="font-display text-2xl font-bold">Who should we talk to?</h3>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Full name *">
                    <input required className={inputCls} value={data.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" />
                  </Field>
                  <Field label="Company">
                    <input className={inputCls} value={data.company} onChange={(e) => set("company", e.target.value)} placeholder="Company name" />
                  </Field>
                  <Field label="Work email *">
                    <input required type="email" className={inputCls} value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="you@company.com" />
                  </Field>
                  <Field label="Phone / WhatsApp">
                    <input className={inputCls} value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 …" />
                  </Field>
                </div>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-graphite">
                  <input type="checkbox" className="mt-1 size-4 accent-[var(--accent)]" checked={data.nda} onChange={(e) => set("nda", e.target.checked)} />
                  Please sign an NDA before we share design files and pricing.
                </label>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line p-6 md:p-8">
        <button
          type="button"
          onClick={() => go(Math.max(0, step - 1))}
          className={`flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-opacity ${step === 0 ? "pointer-events-none opacity-0" : "text-graphite hover:text-ink"}`}
        >
          <ArrowLeft className="size-4" /> Back
        </button>
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            disabled={!valid}
            onClick={() => go(step + 1)}
            className="group flex items-center gap-3 bg-ink px-6 py-4 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white transition-colors duration-500 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
          >
            Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!valid}
            className="group flex items-center gap-3 bg-accent px-6 py-4 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white transition-colors duration-500 hover:bg-ink disabled:cursor-not-allowed disabled:opacity-30"
          >
            Send my brief <Send className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </form>
  );
}
