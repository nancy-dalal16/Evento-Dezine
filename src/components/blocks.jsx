"use client";

import Image from "@/components/Img";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { Reveal, Stagger, StaggerItem, EASE } from "./motion";

/* ---------------------------------------------------------------- */
/* Big statement with inline image "pills"                             */
/* ---------------------------------------------------------------- */
export function InlineStatement({ segments, className = "" }) {
  return (
    <Reveal className={className} y={40}>
      <p className="font-display text-[clamp(1.9rem,4.4vw,4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
        {segments.map((s, i) =>
          s.image ? (
            <motion.span
              key={i}
              className="relative mx-2 inline-block h-[0.82em] w-[1.9em] translate-y-[0.1em] overflow-hidden rounded-full align-baseline"
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: "1.9em", opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.3 + i * 0.05 }}
            >
              <Image src={s.image} alt="" fill sizes="160px" className="object-cover" />
            </motion.span>
          ) : (
            <span key={i} className={s.className}>
              {s.text}
            </span>
          )
        )}
      </p>
    </Reveal>
  );
}

/* ---------------------------------------------------------------- */
/* Tabbed comparison (e.g. Custom vs Modular)                         */
/* ---------------------------------------------------------------- */
export function TabbedShowcase({ tabs, dark = false }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div>
      <div className={`inline-flex border p-1 ${dark ? "border-white/15" : "border-line bg-ivory"}`} role="tablist">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`relative px-5 py-3 text-[0.65rem] font-bold uppercase tracking-[0.18em] transition-colors md:px-7 ${active === i ? "text-white" : dark ? "text-white/60" : "text-graphite"}`}
          >
            {active === i && <motion.span layoutId="tab-pill" className="absolute inset-0 bg-accent" transition={{ duration: 0.5, ease: EASE }} />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="relative aspect-[16/11] overflow-hidden lg:col-span-7">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={tab.image}
              className="absolute inset-0"
              initial={{ clipPath: "inset(0 0 0 100%)" }}
              animate={{ clipPath: "inset(0 0 0 0%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <Image src={tab.image} alt={tab.label} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <span className="absolute left-4 top-4 z-10 bg-white/90 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ink">{tab.badge}</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.label}
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <h3 className={`font-display text-3xl font-bold md:text-4xl ${dark ? "text-white" : ""}`}>{tab.title}</h3>
            <p className={`mt-4 text-base leading-relaxed ${dark ? "text-white/65" : "text-graphite"}`}>{tab.text}</p>
            <ul className="mt-8 space-y-3">
              {tab.points.map((p) => (
                <li key={p} className={`flex items-start gap-3 text-sm ${dark ? "text-white/80" : ""}`}>
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center bg-accent text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            {tab.meta && (
              <div className={`mt-8 grid grid-cols-2 gap-4 border-t pt-6 ${dark ? "border-white/10" : "border-line"}`}>
                {tab.meta.map((m) => (
                  <div key={m.k}>
                    <p className={`label ${dark ? "text-white/45" : "text-muted"}`}>{m.k}</p>
                    <p className={`mt-1 font-display text-lg font-bold ${dark ? "text-white" : ""}`}>{m.v}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Project cards + lightbox                                           */
/* ---------------------------------------------------------------- */
export function ProjectGrid({ items, columns = 3 }) {
  const [open, setOpen] = useState(null);
  const grid = columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <>
      <motion.div layout className={`grid gap-6 ${grid}`}>
        <AnimatePresence mode="popLayout">
          {items.map((p, i) => (
            <motion.button
              layout
              key={p.slug}
              onClick={() => setOpen(p)}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.06 }}
              className={`group text-left ${i % 5 === 0 && columns === 3 ? "lg:col-span-2" : ""}`}
            >
              <div className={`relative overflow-hidden bg-stone ${i % 5 === 0 && columns === 3 ? "aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3] lg:aspect-[4/5]"}`}>
                <Image src={p.cover} alt={`${p.client} — ${p.title}`} fill sizes="(min-width:1024px) 70vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="bg-white/90 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-ink backdrop-blur">{p.location}</span>
                  <span className="bg-accent px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-white">{p.type}</span>
                </div>
                <span className="absolute bottom-4 right-4 grid size-11 translate-y-3 place-items-center bg-white text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="size-4" />
                </span>
                {p.gallery.length > 1 && (
                  <span className="absolute bottom-4 left-4 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/85">{p.gallery.length} images</span>
                )}
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-accent">{p.client}</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold leading-tight md:text-2xl">{p.title}</h3>
                </div>
                <p className="shrink-0 text-right text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">{p.industry}</p>
              </div>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-graphite">{p.summary}</p>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <Lightbox project={open} onClose={() => setOpen(null)} />
    </>
  );
}

export function Lightbox({ project, onClose }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    setIdx(0);
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % project.gallery.length);
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length);
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 text-white backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={`${project.client} — ${project.title}`}
        >
          <div className="container-x flex items-center justify-between py-5">
            <div>
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-accent">{project.client}</p>
              <p className="font-display text-xl font-bold md:text-2xl">{project.title}</p>
            </div>
            <button onClick={onClose} className="grid size-12 place-items-center border border-white/20 transition-colors hover:bg-white hover:text-ink" aria-label="Close">
              <X className="size-5" />
            </button>
          </div>
          <div className="container-x grid min-h-0 flex-1 gap-8 pb-8 lg:grid-cols-12">
            <div className="relative min-h-[40vh] overflow-hidden bg-black lg:col-span-9">
              <AnimatePresence mode="popLayout">
                <motion.div key={idx} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}>
                  <Image src={project.gallery[idx]} alt="" fill sizes="75vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              {project.gallery.length > 1 && (
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button onClick={() => setIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length)} className="grid size-11 place-items-center bg-white/10 backdrop-blur hover:bg-accent" aria-label="Previous image">
                    <ArrowLeft className="size-4" />
                  </button>
                  <button onClick={() => setIdx((i) => (i + 1) % project.gallery.length)} className="grid size-11 place-items-center bg-white/10 backdrop-blur hover:bg-accent" aria-label="Next image">
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-6 overflow-y-auto lg:col-span-3">
              <p className="text-sm leading-relaxed text-white/70">{project.summary}</p>
              <dl className="grid grid-cols-2 gap-4 border-y border-white/10 py-5 text-sm">
                <div>
                  <dt className="label text-white/40">Location</dt>
                  <dd className="mt-1">{project.location}</dd>
                </div>
                <div>
                  <dt className="label text-white/40">Industry</dt>
                  <dd className="mt-1">{project.industry}</dd>
                </div>
              </dl>
              <div>
                <p className="label mb-3 text-white/40">Scope</p>
                <div className="flex flex-wrap gap-2">
                  {project.scope.map((s) => (
                    <span key={s} className="border border-white/15 px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/75">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              {project.gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-2">
                  {project.gallery.map((g, i) => (
                    <button key={g} onClick={() => setIdx(i)} className={`relative aspect-square overflow-hidden ${i === idx ? "ring-2 ring-accent" : "opacity-60 hover:opacity-100"}`}>
                      <Image src={g} alt="" fill sizes="120px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------------------------------------------------------- */
/* Masonry-style mosaic of images                                     */
/* ---------------------------------------------------------------- */
export function Mosaic({ images }) {
  const spans = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4"];
  return (
    <Stagger className="grid auto-rows-[220px] grid-cols-1 gap-4 md:auto-rows-[260px] md:grid-cols-12" stagger={0.07}>
      {images.slice(0, 6).map((img, i) => (
        <StaggerItem key={img.src} className={`group relative overflow-hidden bg-stone ${spans[i]}`}>
          <Image src={img.src} alt={img.caption ?? ""} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {img.caption && (
            <p className="absolute bottom-4 left-4 right-4 translate-y-3 font-display text-lg font-bold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {img.caption}
            </p>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------------------------------------------------------------- */
/* Spec table (materials / substrates)                                */
/* ---------------------------------------------------------------- */
export function SpecTable({ head, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-ink">
            {head.map((h) => (
              <th key={h} className="label py-4 pr-6 text-graphite">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <motion.tr
              key={r[0]}
              className="group border-b border-line transition-colors hover:bg-accent-soft"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
            >
              {r.map((c, j) => (
                <td key={j} className={`py-5 pr-6 ${j === 0 ? "font-display text-base font-bold" : "text-graphite"}`}>
                  {j === 0 && <span className="mr-3 inline-block size-2 bg-accent align-middle" />}
                  {c}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
