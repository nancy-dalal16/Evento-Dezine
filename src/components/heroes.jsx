"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronRight } from "lucide-react";
import { SplitHeading, Reveal, Counter, EASE } from "./motion";
import { Button } from "./ui";
import { isStock, stockLoader } from "@/lib/stock";

export function Breadcrumb({ items, light = false }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.2em] ${light ? "text-white/60" : "text-muted"}`}>
      <Link href="/" className="hover:text-accent">
        Home
      </Link>
      {items.map((it) => (
        <span key={it} className="flex items-center gap-2">
          <ChevronRight className="size-3" />
          <span className={light ? "text-white" : "text-ink"}>{it}</span>
        </span>
      ))}
    </nav>
  );
}

/**
 * Full-bleed cinematic hero for service pages.
 * Image scales/darkens as you scroll; headline sits on a gradient.
 */
export function ImageHero({ image, eyebrow, titleParts, intro, crumbs = [], chips = [], ctas = [], align = "bottom", tall = true, uppercase = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className={`relative isolate overflow-hidden bg-ink text-white ${tall ? "min-h-[min(92vh,980px)]" : "min-h-[70vh]"}`}>
      <motion.div className="absolute inset-0 -z-10" style={{ scale, y }}>
        <motion.div className="absolute inset-0" initial={{ scale: 1.25, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease: EASE }}>
          <Image src={image} alt="" fill priority sizes="(orientation: portrait) 180vh, 100vw" quality={85} className="object-cover" {...(isStock(image) ? { loader: stockLoader } : {})} />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-black/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-0 -z-10 opacity-40 blueprint-grid-dark" />
      <div className="absolute -left-40 bottom-0 -z-10 size-[700px] rounded-full accent-glow opacity-70 blur-3xl" />

      <motion.div style={{ opacity: fade }} className={`container-x relative flex min-h-[inherit] flex-col ${align === "bottom" ? "justify-end" : "justify-center"} pb-14 pt-28 md:pb-20`}>
        <Reveal y={10} className="mb-8">
          <Breadcrumb items={crumbs} light />
        </Reveal>
        {eyebrow && (
          <Reveal delay={0.1} className="mb-6 flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-white/80">
            <span className="size-2 bg-accent" /> {eyebrow}
          </Reveal>
        )}
        <SplitHeading
          as="h1"
          immediate
          delay={0.25}
          parts={titleParts}
          className={`max-w-[15ch] font-display font-bold leading-[0.95] ${uppercase ? "text-[clamp(2.6rem,7vw,6.4rem)] uppercase tracking-[-0.04em]" : "text-[clamp(2.8rem,7.4vw,6.8rem)]"}`}
        />
        <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-12 md:items-end">
          {intro && (
            <Reveal delay={0.6} className="md:col-span-6">
              <p className="max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{intro}</p>
            </Reveal>
          )}
          <Reveal delay={0.75} className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end">
            {ctas.map((c, i) => (
              <Button key={c.label} href={c.href} variant={i === 0 ? "accent" : "ghostLight"}>
                {c.label}
              </Button>
            ))}
          </Reveal>
        </div>
        {chips.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-4">
            {chips.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.08, duration: 0.8, ease: EASE }}
                className="bg-black/35 p-5 backdrop-blur-md"
              >
                <p className="font-display text-2xl font-bold md:text-3xl">
                  {typeof c.value === "number" ? <Counter to={c.value} suffix={c.suffix ?? ""} /> : c.value}
                </p>
                <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/60">{c.label}</p>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}

/** Light editorial hero (home / about / contact style from Figma). */
export function EditorialHero({ eyebrow, meta, titleParts, intro, ctas = [], children, crumbs }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="container-x relative pt-14 md:pt-20">
        {crumbs && (
          <Reveal y={10} className="mb-8">
            <Breadcrumb items={crumbs} />
          </Reveal>
        )}
        <Reveal y={10} className="flex flex-wrap items-center gap-4 text-[0.65rem] font-bold uppercase tracking-[0.2em]">
          <span className="text-accent">{eyebrow}</span>
          {meta && (
            <>
              <span className="h-px w-12 bg-ink/30" />
              <span className="text-graphite">{meta}</span>
            </>
          )}
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <SplitHeading
            as="h1"
            immediate
            delay={0.15}
            parts={titleParts}
            className="font-display text-[clamp(3rem,8.2vw,7.6rem)] font-bold leading-[0.93] lg:col-span-8"
          />
          <div className="lg:col-span-4 lg:pb-4">
            <Reveal delay={0.5}>
              <p className="text-base leading-relaxed text-graphite md:text-lg">{intro}</p>
            </Reveal>
            {ctas.length > 0 && (
              <Reveal delay={0.65} className="mt-8 flex flex-wrap gap-3">
                {ctas.map((c, i) => (
                  <Button key={c.label} href={c.href} variant={i === 0 ? "dark" : "outline"}>
                    {c.label}
                  </Button>
                ))}
              </Reveal>
            )}
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}

export function StatsRow({ stats, dark = false, className = "" }) {
  return (
    <div className={`grid grid-cols-2 border-y md:grid-cols-4 ${dark ? "border-white/10" : "border-line"} ${className}`}>
      {stats.map((s, i) => (
        <Reveal
          key={s.label}
          delay={i * 0.08}
          className={`px-1 py-7 md:px-8 ${i > 0 ? `md:border-l ${dark ? "border-white/10" : "border-line"}` : ""} ${i % 2 === 1 ? `border-l ${dark ? "border-white/10" : "border-line"} pl-6 md:pl-8` : ""}`}
        >
          <p className={`font-display text-4xl font-bold tracking-[-0.04em] md:text-5xl ${s.accent ? "text-accent" : ""}`}>
            {typeof s.value === "number" ? <Counter to={s.value} suffix={s.suffix ?? ""} prefix={s.prefix ?? ""} /> : s.value}
          </p>
          <p className={`mt-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] ${dark ? "text-white/55" : "text-graphite"}`}>{s.label}</p>
        </Reveal>
      ))}
    </div>
  );
}
