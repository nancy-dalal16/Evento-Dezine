"use client";

import Image from "@/components/Img";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Hotspots({ image, alt, spots, className = "aspect-[16/9]" }) {
  const [active, setActive] = useState(0);
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <Image src={image} alt={alt} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 blueprint-grid-dark opacity-30" />
      {spots.map((s, i) => (
        <button
          key={s.title}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => setActive(i)}
          aria-label={s.title}
        >
          <span className="relative grid size-9 place-items-center">
            <span className="absolute inset-0 rounded-full bg-accent/40 animate-pulse-ring" />
            <span className={`relative grid size-7 place-items-center rounded-full border-2 border-white text-[0.6rem] font-bold text-white transition-colors ${active === i ? "bg-accent" : "bg-ink/70"}`}>{i + 1}</span>
          </span>
        </button>
      ))}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-4 left-4 max-w-xs bg-white/95 p-5 text-ink shadow-xl backdrop-blur md:bottom-6 md:left-6"
        >
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-accent">Zone {String(active + 1).padStart(2, "0")}</p>
          <p className="mt-1 font-display text-lg font-bold">{spots[active].title}</p>
          <p className="mt-1 text-sm leading-relaxed text-graphite">{spots[active].text}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
