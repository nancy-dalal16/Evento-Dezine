"use client";

import Image from "@/components/Img";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Icon } from "./ui";
import { EASE } from "./motion";

/**
 * Capabilities matrix — hairline grid of discipline cards (from the Figma
 * "Services Matrix"), with a quiet photographic reveal on hover.
 */
export default function CapabilityMatrix({ items, columns = 3 }) {
  const cols = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-px overflow-hidden border border-line bg-line ${cols}`}>
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE, delay: (i % columns) * 0.08 }}
          className="bg-ivory"
        >
          <Link
            href={it.href ?? "/contact"}
            className="group relative isolate flex h-full min-h-[300px] flex-col overflow-hidden p-7 outline-none md:p-8"
          >
            {/* hover image */}
            {it.image && (
              <span className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 ease-[var(--ease-out-expo)] group-hover:opacity-100 group-focus-visible:opacity-100">
                <Image
                  src={it.image}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="scale-110 object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-100"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/45" />
              </span>
            )}

            <span className="flex items-start justify-between">
              <span className="font-display text-sm font-bold text-accent transition-colors duration-500 group-hover:text-white">{it.no ?? String(i + 1).padStart(2, "0")}</span>
              <span className="grid size-10 place-items-center border border-line text-ink transition-colors duration-500 group-hover:border-white/30 group-hover:text-white">
                <Icon name={it.icon} className="size-[18px]" />
              </span>
            </span>

            <h3 className="mt-8 font-display text-[1.35rem] font-bold leading-[1.15] text-ink transition-colors duration-500 group-hover:text-white md:text-[1.5rem]">
              {it.title}
            </h3>
            <p className="mb-8 mt-3 text-sm leading-relaxed text-graphite transition-colors duration-500 group-hover:text-white/80">
              {it.text ?? it.points?.join(" · ")}
            </p>

            <span className="mt-auto flex items-center justify-between border-t border-line pt-5 transition-colors duration-500 group-hover:border-white/20">
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ink transition-colors duration-500 group-hover:text-white">
                {it.tag ?? "Explore"}
              </span>
              <span className="grid size-8 place-items-center text-ink transition-all duration-500 group-hover:bg-accent group-hover:text-white">
                <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" />
              </span>
            </span>

            <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
