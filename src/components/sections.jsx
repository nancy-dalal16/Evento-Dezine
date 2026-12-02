"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { MoveHorizontal, Plus } from "lucide-react";
import { Reveal, Stagger, StaggerItem, ParallaxImage, SplitHeading, EASE } from "./motion";
import { Button, Icon, Marquee, SectionHeader } from "./ui";
import { clients } from "@/data/projects";
import { stock } from "@/lib/stock";

/* ---------------------------------------------------------------- */
/* Client logo marquee                                               */
/* ---------------------------------------------------------------- */
export function LogoMarquee({ title = "Trusted by manufacturers, institutions and global brands" }) {
  return (
    <section className="border-y border-line bg-ivory py-10">
      <div className="container-x mb-8 flex items-center gap-4">
        <span className="eyebrow">{title}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <Marquee duration={45} className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {clients.map((c) => (
          <div key={c.name} className="mx-8 flex h-16 w-40 items-center justify-center md:mx-12">
            <Image
              src={c.logo}
              alt={c.name}
              width={160}
              height={64}
              className="max-h-12 w-auto object-contain opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0"
            />
          </div>
        ))}
      </Marquee>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Scrolling image ribbon                                            */
/* ---------------------------------------------------------------- */
export function ImageRibbon({ images, reverse = false, duration = 60, height = "h-56 md:h-72" }) {
  return (
    <Marquee duration={duration} reverse={reverse}>
      {images.map((src, i) => (
        <div key={src + i} className={`relative mx-2 ${height} aspect-[4/3] overflow-hidden bg-stone`}>
          <Image src={src} alt="" fill sizes="400px" className="object-cover transition-transform duration-1000 hover:scale-110" />
        </div>
      ))}
    </Marquee>
  );
}

/* ---------------------------------------------------------------- */
/* Image feature cards (bento-ish)                                    */
/* ---------------------------------------------------------------- */
export function FeatureCards({ items, columns = 3, dark = false }) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <Stagger className={`grid gap-5 ${grid}`}>
      {items.map((it, i) => (
        <StaggerItem key={it.title} className={it.wide ? "lg:col-span-2" : ""}>
          <article className={`group relative flex h-full flex-col overflow-hidden border ${dark ? "border-white/10 bg-white/[0.03]" : "border-line bg-ivory"}`}>
            {it.image && (
              <div className={`relative overflow-hidden ${it.wide ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                <Image src={it.image} alt={it.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.08]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                {it.tag && (
                  <span className="absolute left-4 top-4 bg-white/90 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-ink backdrop-blur">{it.tag}</span>
                )}
                <span className="absolute right-4 top-4 font-display text-sm font-bold text-white/90">{it.no ?? String(i + 1).padStart(2, "0")}</span>
              </div>
            )}
            <div className="flex flex-1 flex-col p-6 md:p-7">
              <h3 className={`font-display text-xl font-bold leading-tight md:text-[1.45rem] ${dark ? "text-white" : ""}`}>{it.title}</h3>
              {it.text && <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/60" : "text-graphite"}`}>{it.text}</p>}
              {it.points && (
                <ul className={`mt-5 space-y-2.5 border-t pt-5 text-sm ${dark ? "border-white/10 text-white/70" : "border-line text-graphite"}`}>
                  {it.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.55em] size-1.5 shrink-0 bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <span className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
          </article>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------------------------------------------------------------- */
/* Pillars / values grid with icons                                   */
/* ---------------------------------------------------------------- */
export function PillarGrid({ items, dark = false, columns = 3 }) {
  return (
    <Stagger className={`grid border-l border-t sm:grid-cols-2 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} ${dark ? "border-white/10" : "border-line"}`}>
      {items.map((p, i) => (
        <StaggerItem key={p.title} className={`group relative overflow-hidden border-b border-r p-8 md:p-10 ${dark ? "border-white/10" : "border-line"}`}>
          <div className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className={`grid size-12 place-items-center border transition-colors duration-500 group-hover:border-white/40 group-hover:text-white ${dark ? "border-white/15 text-accent" : "border-line text-accent"}`}>
                <Icon name={p.icon} className="size-5" />
              </span>
              <span className={`font-display text-sm font-bold transition-colors group-hover:text-white/70 ${dark ? "text-white/30" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className={`mt-10 font-display text-xl font-bold leading-tight transition-colors duration-500 group-hover:text-white md:text-2xl ${dark ? "text-white" : ""}`}>{p.title}</h3>
            <p className={`mt-3 text-sm leading-relaxed transition-colors duration-500 group-hover:text-white/85 ${dark ? "text-white/60" : "text-graphite"}`}>{p.text}</p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------------------------------------------------------------- */
/* Process timeline — line draws as you scroll                        */
/* ---------------------------------------------------------------- */
export function ProcessTimeline({ steps, dark = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  return (
    <div ref={ref} className="relative">
      <div className={`absolute left-0 right-0 top-[22px] hidden h-px md:block ${dark ? "bg-white/10" : "bg-line"}`} />
      <motion.div className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-accent md:block" style={{ scaleX }} />
      <div className="grid gap-10 md:grid-cols-5 md:gap-6">
        {steps.map((s, i) => (
          <Reveal key={s.no} delay={i * 0.1} className="relative">
            <div className={`relative z-10 grid size-11 place-items-center border font-display text-sm font-bold ${dark ? "border-white/20 bg-ink text-white" : "border-line bg-ivory"}`}>
              <span className="absolute inset-1 bg-accent/10" />
              {s.no}
            </div>
            <h3 className={`mt-6 font-display text-lg font-bold leading-tight md:text-xl ${dark ? "text-white" : ""}`}>{s.title}</h3>
            <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/60" : "text-graphite"}`}>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Design vs Built comparison slider                                  */
/* ---------------------------------------------------------------- */
export function CompareSlider({ before, after, beforeLabel = "3D Design", afterLabel = "Built on the floor", className = "aspect-[16/9]" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(52);
  const [drag, setDrag] = useState(false);

  const update = (clientX) => {
    const r = ref.current.getBoundingClientRect();
    setPos(Math.min(98, Math.max(2, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className={`relative select-none overflow-hidden bg-ink ${className} ${drag ? "cursor-grabbing" : "cursor-ew-resize"}`}
      onPointerDown={(e) => {
        setDrag(true);
        update(e.clientX);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => drag && update(e.clientX)}
      onPointerUp={() => setDrag(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
        if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
      }}
      role="slider"
      tabIndex={0}
      aria-label="Compare design render with built stand"
      aria-valuenow={Math.round(pos)}
    >
      <Image src={after} alt={afterLabel} fill sizes="100vw" className="pointer-events-none object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeLabel} fill sizes="100vw" className="pointer-events-none object-cover" />
      </div>
      <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">{beforeLabel}</span>
      <span className="absolute right-4 top-4 bg-accent px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white">{afterLabel}</span>
      <div className="absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/15 text-white backdrop-blur-md">
          <MoveHorizontal className="size-5" />
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Pinned horizontal gallery                                          */
/* ---------------------------------------------------------------- */
export function HorizontalGallery({ items, heading }) {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => trackRef.current && setDist(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section ref={ref} className="relative bg-ink text-white" style={{ height: `${items.length * 70 + 60}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-50" />
        <div className="container-x relative flex items-end justify-between gap-8 pt-24 md:pt-28">
          {heading}
          <div className="hidden w-56 md:block">
            <div className="h-px w-full bg-white/15">
              <motion.div className="h-px origin-left bg-accent" style={{ scaleX: progress }} />
            </div>
            <p className="mt-3 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white/50">Scroll to explore</p>
          </div>
        </div>
        <motion.div ref={trackRef} style={{ x }} className="relative mt-10 flex w-max flex-1 items-center gap-6 pl-[clamp(1.25rem,4vw,3rem)] pb-12">
          {items.map((p, i) => (
            <Link
              key={p.slug}
              href="/our-work"
              className="group relative h-[58vh] w-[78vw] shrink-0 overflow-hidden md:w-[46vw]"
            >
              <Image src={p.cover} alt={`${p.client} — ${p.title}`} fill sizes="50vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute left-5 top-5 flex gap-2">
                <span className="bg-white/90 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-ink">{p.location}</span>
                <span className="bg-accent px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-white">{p.type}</span>
              </div>
              <span className="absolute right-5 top-5 font-display text-5xl font-extrabold text-white/20">{String(i + 1).padStart(2, "0")}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-accent">{p.client}</p>
                <h3 className="mt-2 font-display text-2xl font-bold md:text-4xl">{p.title}</h3>
                <p className="mt-3 max-w-lg translate-y-4 text-sm leading-relaxed text-white/70 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">{p.summary}</p>
              </div>
            </Link>
          ))}
          <div className="flex h-[58vh] w-[60vw] shrink-0 flex-col justify-center gap-6 pr-12 md:w-[30vw]">
            <p className="font-display text-3xl font-bold leading-tight md:text-4xl">
              See the full <span className="serif-accent font-normal text-accent">archive</span>
            </p>
            <Button href="/our-work" variant="accent" className="w-fit">
              All projects
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Closing CTA band                                                   */
/* ---------------------------------------------------------------- */
export function CTASection({ image = stock.auditorium, eyebrow = "Your vision. Our execution.", titleParts, text, primary = { label: "Get a Quote", href: "/contact" }, secondary = { label: "View our work", href: "/our-work" } }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <ParallaxImage src={image} alt="" className="absolute inset-0 -z-10" speed={0.12} sizes="(orientation: portrait) 200vh, 100vw" />
      <div className="absolute inset-0 -z-10 bg-black/65" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="absolute -bottom-40 -right-20 -z-10 size-[600px] rounded-full accent-glow blur-3xl" />
      <div className="container-x py-28 md:py-40">
        <Reveal className="mb-6 flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-white/80">
          <span className="size-2 bg-accent" /> {eyebrow}
        </Reveal>
        <SplitHeading
          as="h2"
          parts={titleParts ?? [{ text: "Let’s build your next" }, { text: "unforgettable", className: "serif-accent font-normal text-accent" }, { text: "brand experience." }]}
          className="max-w-[16ch] font-display text-[clamp(2.6rem,6.4vw,5.8rem)] font-bold leading-[0.98]"
        />
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.2}>
            <p className="max-w-lg text-base leading-relaxed text-white/70 md:text-lg">
              {text ?? "Share your show, venue and dates. A dedicated project lead returns a concept direction, timeline and budget framework — fast."}
            </p>
          </Reveal>
          <Reveal delay={0.3} className="flex flex-wrap gap-3">
            <Button href={primary.href} variant="accent">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="ghostLight">
                {secondary.label}
              </Button>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Accordion                                                          */
/* ---------------------------------------------------------------- */
export function Accordion({ items, dark = false }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`border-t ${dark ? "border-white/10" : "border-line"}`}>
      {items.map((it, i) => (
        <div key={it.q} className={`border-b ${dark ? "border-white/10" : "border-line"}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
            <span className={`font-display text-lg font-bold md:text-xl ${dark ? "text-white" : ""}`}>{it.q}</span>
            <span className={`grid size-9 shrink-0 place-items-center border transition-all duration-500 ${open === i ? "rotate-45 border-accent bg-accent text-white" : dark ? "border-white/20 text-white" : "border-line"}`}>
              <Plus className="size-4" />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
                <p className={`max-w-3xl pb-7 text-sm leading-relaxed md:text-base ${dark ? "text-white/65" : "text-graphite"}`}>{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Sticky showcase — list on one side, image swaps on the other       */
/* ---------------------------------------------------------------- */
export function StickyShowcase({ items }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-6 lg:order-2">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-stone md:aspect-[5/4] lg:aspect-[4/5]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.15 }}
              animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: EASE }}
            >
              <Image src={items[active].image} alt={items[active].name} fill sizes="(min-width:1024px) 110vw, 160vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white md:p-8">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/70">Sector {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
            <p className="mt-2 font-display text-2xl font-bold md:text-3xl">{items[active].name}</p>
          </div>
          <span className="absolute right-5 top-5 z-10 grid size-12 place-items-center bg-accent text-white">
            <Icon name={items[active].icon} className="size-5" />
          </span>
        </div>
      </div>
      <ul className="lg:col-span-6 lg:order-1">
        {items.map((it, i) => (
          <motion.li
            key={it.name}
            onViewportEnter={() => setActive(i)}
            viewport={{ amount: 0.6, margin: "-35% 0px -35% 0px" }}
            onMouseEnter={() => setActive(i)}
            className={`flex cursor-default gap-6 border-b border-line py-8 transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-40"}`}
          >
            <span className={`grid size-12 shrink-0 place-items-center border transition-colors duration-500 ${active === i ? "border-accent bg-accent text-white" : "border-line text-graphite"}`}>
              <Icon name={it.icon} className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold leading-tight md:text-3xl">{it.name}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-graphite md:text-base">{it.note}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export { SectionHeader };
