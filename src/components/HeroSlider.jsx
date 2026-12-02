"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { isStock, stockLoader } from "@/lib/stock";
import { EASE } from "./motion";

const DURATION = 6000;

/**
 * Minimal full-bleed hero slider: one short headline + one link per slide,
 * slow cross-fade with a gentle zoom, a slim counter/progress and arrows.
 */
export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const count = slides.length;

  const go = useCallback((n) => setIndex(((n % count) + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => progress.set(0), [index, progress]);
  const nextRef = useRef(next);
  nextRef.current = next;
  useAnimationFrame((_, delta) => {
    if (paused || reduce) return;
    const p = progress.get() + delta / DURATION;
    if (p >= 1) {
      progress.set(0);
      nextRef.current();
    } else progress.set(p);
  });

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const s = slides[index];
  const n = (i) => String(i + 1).padStart(2, "0");
  const imgProps = (src) => (isStock(src) ? { loader: stockLoader } : {});

  return (
    <section
      className="relative isolate h-[calc(100svh-76px)] min-h-[560px] overflow-hidden bg-ink text-white md:h-[calc(100svh-108px)] md:max-h-[920px]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      aria-roledescription="carousel"
      aria-label="Evento Dezine highlights"
    >
      {/* Images */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: reduce ? 1 : 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: reduce ? 0 : (DURATION + 1200) / 1000, ease: "linear" }}
          >
            <Image
              src={s.image}
              alt={s.alt ?? ""}
              fill
              priority={index === 0}
              sizes="(orientation: portrait) 180vh, 100vw"
              quality={85}
              className="object-cover"
              style={{ objectPosition: s.position ?? "center" }}
              {...imgProps(s.image)}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* preload next slide */}
      <div className="pointer-events-none absolute inset-0 -z-20 opacity-0" aria-hidden>
        <Image src={slides[(index + 1) % count].image} alt="" fill sizes="(orientation: portrait) 180vh, 100vw" quality={85} className="object-cover" {...imgProps(slides[(index + 1) % count].image)} />
      </div>

      {/* soft scrims for legibility */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.15)_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.15)_55%,transparent_100%)]" />

      {/* swipe (touch) */}
      <motion.div
        className="absolute inset-0 -z-[5] md:hidden"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) next();
          else if (info.offset.x > 60) prev();
        }}
      />

      <div className="container-x pointer-events-none relative flex h-full flex-col justify-end pb-10 md:pb-14">
        {/* Copy */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="pointer-events-auto"
            initial="hidden"
            animate="show"
            exit="exit"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <motion.p
              className="mb-5 text-[0.66rem] font-bold uppercase tracking-[0.24em] text-white/80"
              variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 }, exit: { opacity: 0 } }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <span className="mr-3 inline-block h-px w-8 translate-y-[-3px] bg-white/70" />
              {s.eyebrow}
            </motion.p>
            <h1 className="max-w-[14ch] font-display text-[clamp(2.6rem,6.2vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.045em]">
              {s.lines.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.05em]">
                  <motion.span
                    className={`block ${line.accent ? "serif-accent font-normal text-white/75" : ""}`}
                    variants={{ hidden: { y: "105%" }, show: { y: "0%" }, exit: { y: "-105%" } }}
                    transition={{ duration: 0.85, ease: EASE, delay: 0.06 + i * 0.08 }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div
              variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 }, exit: { opacity: 0 } }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
              className="mt-9"
            >
              <Link href={s.href} className="group inline-flex items-center gap-4 text-[0.7rem] font-bold uppercase tracking-[0.2em]">
                <span className="grid size-12 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:scale-110">
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </span>
                <span className="relative">
                  {s.cta}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="pointer-events-auto mt-12 flex items-center justify-between border-t border-white/20 pt-6 md:mt-16">
          <div className="flex items-center gap-4 font-display text-sm font-bold tabular-nums">
            <span>{n(index)}</span>
            <span className="relative block h-px w-24 overflow-hidden bg-white/25 md:w-40">
              <motion.span className="absolute inset-0 origin-left bg-white" style={{ scaleX: reduce ? 1 : progress }} />
            </span>
            <span className="text-white/50">{n(count - 1)}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={prev} aria-label="Previous slide" className="grid size-11 place-items-center rounded-full border border-white/30 transition-colors duration-300 hover:bg-white hover:text-ink">
              <ArrowLeft className="size-4" />
            </button>
            <button onClick={next} aria-label="Next slide" className="grid size-11 place-items-center rounded-full border border-white/30 transition-colors duration-300 hover:bg-white hover:text-ink">
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
