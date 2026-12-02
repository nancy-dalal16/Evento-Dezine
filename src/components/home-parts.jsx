"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { ParallaxImage, Reveal, Stagger, StaggerItem, EASE } from "./motion";
import { Icon, Marquee } from "./ui";
import { stock } from "@/lib/stock";

/** Rotating circular text badge */
export function SpinBadge({ text = "Design · Build · Execute · Worldwide · ", className = "" }) {
  return (
    <div className={`${/\babsolute\b/.test(className) ? "" : "relative"} grid size-36 place-items-center rounded-full bg-ink text-white ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow [animation-duration:22s]">
        <defs>
          <path id="circle-text" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }} fill="currentColor">
          <textPath href="#circle-text">{text}</textPath>
        </text>
      </svg>
      <ArrowUpRight className="size-8 text-accent" />
    </div>
  );
}

/** Kinetic typographic interlude with image ribbons */
export function KineticBand() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["5%", "-35%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-35%", "5%"]);
  const imgs1 = ["/images/work/ganpat-live-2.jpg", stock.carShow, "/images/work/kaeser-render-angle.jpg", stock.darkLounge, "/images/work/fornnax-tyrexpo-singapore.jpg", stock.whitePavilion];
  const imgs2 = [stock.backlitLightbox, "/images/work/lk-live-2.jpg", stock.conferenceRoom, "/images/work/champion-render-iso.jpg", stock.boothConversation, "/images/work/pitrukrupa-expo-2.jpg"];

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-50" />
      <motion.p style={{ x: x1 }} className="relative whitespace-nowrap font-display text-[clamp(3.5rem,11vw,10rem)] font-extrabold leading-none tracking-[-0.05em]">
        We Design<span className="text-accent">.</span> We Build<span className="text-accent">.</span> We Execute<span className="text-accent">.</span>
      </motion.p>

      <motion.div style={{ x: x2 }} className="relative mt-10 flex w-max gap-4">
        {imgs1.map((src) => (
          <div key={src} className="relative h-48 w-72 shrink-0 overflow-hidden md:h-64 md:w-[26rem]">
            <Image src={src} alt="" fill sizes="420px" className="object-cover" />
          </div>
        ))}
      </motion.div>
      <motion.div style={{ x: x1 }} className="relative mt-4 flex w-max gap-4">
        {imgs2.map((src) => (
          <div key={src} className="relative h-48 w-72 shrink-0 overflow-hidden md:h-64 md:w-[26rem]">
            <Image src={src} alt="" fill sizes="420px" className="object-cover" />
          </div>
        ))}
      </motion.div>

      <motion.p
        style={{ x: x2 }}
        className="relative mt-10 whitespace-nowrap font-display text-[clamp(3.5rem,11vw,10rem)] font-extrabold leading-none tracking-[-0.05em] text-outline text-white/40"
      >
        Exhibitions — Events — Fabrication — Branding —
      </motion.p>
    </section>
  );
}

/** Industry tiles with image reveal on hover */
export function IndustryTiles({ items }) {
  return (
    <Stagger className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-5" stagger={0.05}>
      {items.map((it) => (
        <StaggerItem key={it.name} className="group relative aspect-[4/5] overflow-hidden bg-ink">
          <Image src={it.image} alt="" fill sizes="(min-width:1024px) 45vw, 110vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 transition-colors duration-700" /><div className="absolute inset-0 bg-accent/0 mix-blend-multiply transition-colors duration-700 group-hover:bg-accent/35" />
          <div className="relative flex h-full flex-col justify-between p-5 md:p-6">
            <span className="grid size-11 place-items-center border border-white/25 bg-white/10 text-white backdrop-blur transition-colors duration-500 group-hover:border-accent group-hover:bg-accent">
              <Icon name={it.icon} className="size-5" />
            </span>
            <div>
              <p className="font-display text-base font-bold leading-tight text-white md:text-lg">{it.name}</p>
              <p className="mt-2 max-h-0 overflow-hidden text-xs leading-relaxed text-white/80 transition-all duration-700 group-hover:max-h-24">{it.note}</p>
            </div>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function MarketList({ markets }) {
  return (
    <ul className="divide-y divide-white/10 border-y border-white/10">
      {markets.map((m, i) => (
        <Reveal as="li" key={m.name} delay={i * 0.06} className="group flex items-center justify-between gap-6 py-5">
          <div className="flex items-center gap-5">
            <span className="font-display text-sm font-bold text-white/35">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-2xl font-bold transition-colors group-hover:text-accent md:text-3xl">{m.name}</span>
          </div>
          <span className="text-right text-xs font-bold uppercase tracking-[0.14em] text-white/50">{m.detail}</span>
        </Reveal>
      ))}
    </ul>
  );
}

export { Marquee };
