"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "@/components/Img";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { mainNav, services, site } from "@/data/site";

const EASE = [0.16, 1, 0.3, 1];

export function Wordmark({ light = false, compact = false }) {
  return (
    <Link href="/" aria-label="Evento Dezine — home" className="group flex flex-col leading-none">
      <span className={`font-display text-[1.35rem] font-bold tracking-[-0.02em] ${light ? "text-white" : "text-ink"}`}>
        EVENTO<span className="text-accent transition-colors">.</span>DEZINE
      </span>
      {!compact && (
        <span className={`mt-1.5 text-[0.55rem] font-bold uppercase tracking-[0.26em] ${light ? "text-white/55" : "text-accent"}`}>
          Exhibitions · Events · Experiences
        </span>
      )}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 240 && y > prev && !mega && !mobile);
  });

  // close menus on route change
  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const isServices = services.some((s) => s.href === pathname);

  return (
    <>
      {/* micro bar */}
      <div className="relative z-50 hidden bg-stone text-[0.6rem] font-bold uppercase tracking-[0.2em] text-graphite md:block">
        <div className="container-x flex h-8 items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="relative grid size-2 place-items-center">
              <span className="absolute size-2 rounded-full bg-accent animate-pulse-ring" />
              <span className="size-1.5 rounded-full bg-accent" />
            </span>
            Global exhibition & event production — accepting projects for 2026–27
          </span>
          <span className="flex items-center gap-5">
            {site.markets.map((m, i) => (
              <span key={m} className="flex items-center gap-5">
                {i > 0 && <span className="text-muted/50">·</span>}
                <span className={i === 0 ? "text-accent" : ""}>{m}</span>
              </span>
            ))}
          </span>
        </div>
      </div>

      <motion.header
        className="sticky top-0 z-50"
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
        onMouseLeave={() => setMega(false)}
      >
        <div
          className={`relative border-b transition-[background,border-color,box-shadow] duration-500 ${
            scrolled || mega ? "border-line bg-ivory/90 shadow-[0_10px_40px_-25px_rgba(0,0,0,0.25)] backdrop-blur-xl" : "border-line/70 bg-ivory"
          }`}
        >
          <div className="container-x flex h-[76px] items-center justify-between gap-6">
            <Wordmark />

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {mainNav.map((item) => {
                const active = item.mega ? isServices : pathname === item.href;
                return item.mega ? (
                  <button
                    key={item.label}
                    onMouseEnter={() => setMega(true)}
                    onClick={() => setMega((v) => !v)}
                    aria-expanded={mega}
                    className={`relative flex items-center gap-1 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors hover:text-accent ${
                      active ? "text-ink" : "text-graphite"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`size-3.5 transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />
                    {active && <motion.span layoutId="nav-underline" className="absolute inset-x-4 -bottom-0.5 h-px bg-accent" />}
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onMouseEnter={() => setMega(false)}
                    className={`relative px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors hover:text-accent ${
                      active ? "text-ink" : "text-graphite"
                    }`}
                  >
                    {item.label}
                    {active && <motion.span layoutId="nav-underline" className="absolute inset-x-4 -bottom-0.5 h-px bg-accent" />}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <Link
                href="/contact"
                className="border border-ink/15 px-5 py-3 text-[0.65rem] font-bold uppercase tracking-[0.18em] transition-colors hover:border-ink"
              >
                Consultation
              </Link>
              <Link
                href="/contact"
                className="group flex items-center gap-2 bg-ink px-5 py-3 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white transition-colors duration-500 hover:bg-accent"
              >
                Get a Quote
                <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </div>

            <button
              className="grid size-11 place-items-center border border-ink/15 lg:hidden"
              onClick={() => setMobile(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>

          {/* Mega menu */}
          <AnimatePresence>
            {mega && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="absolute inset-x-0 top-full hidden border-b border-line bg-ivory/95 backdrop-blur-xl lg:block"
              >
                <div className="container-x grid grid-cols-12 gap-6 py-8">
                  <div className="col-span-3 flex flex-col justify-between border-r border-line pr-8">
                    <div>
                      <p className="eyebrow mb-4">What we do</p>
                      <p className="font-display text-2xl font-bold leading-tight">
                        One partner from <span className="serif-accent text-accent">concept</span> to final dismantle.
                      </p>
                    </div>
                    <Link href="/contact" className="mt-6 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                      Start a project →
                    </Link>
                  </div>
                  <div className="col-span-9 grid grid-cols-5 gap-4">
                    {services.map((s, i) => (
                      <motion.div
                        key={s.href}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: EASE, delay: 0.04 * i }}
                      >
                        <Link href={s.href} className="group block">
                          <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                            <Image src={s.image} alt="" fill sizes="480px" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent" />
                            <span className="absolute left-3 top-3 size-2 rounded-full bg-accent" />
                            <p className="absolute inset-x-3 bottom-3 font-display text-[0.95rem] font-bold leading-tight text-white">{s.label}</p>
                          </div>
                          <p className="mt-2 text-xs leading-snug text-graphite">{s.blurb}</p>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-white lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="container-x flex h-[76px] items-center justify-between">
              <Wordmark light compact />
              <button className="grid size-11 place-items-center border border-white/20" onClick={() => setMobile(false)} aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <div className="container-x flex flex-1 flex-col justify-between overflow-y-auto pb-10 pt-6">
              <ul className="space-y-1">
                {[{ label: "Home", href: "/" }, ...services.map((s) => ({ label: s.label, href: s.href })), ...mainNav.slice(1)].map((l, i) => (
                  <motion.li
                    key={l.href + l.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.04, duration: 0.6, ease: EASE }}
                  >
                    <Link href={l.href} className="flex items-baseline gap-4 border-b border-white/10 py-3 font-display text-2xl font-bold">
                      <span className="text-[0.6rem] font-sans text-white/40">{String(i + 1).padStart(2, "0")}</span>
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Link href="/contact" className="mt-8 flex items-center justify-between bg-accent px-6 py-5 text-xs font-bold uppercase tracking-[0.2em]">
                Get a Quote <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
