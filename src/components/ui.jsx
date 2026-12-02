import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Globe2,
  Layers,
  Boxes,
  ShieldCheck,
  Recycle,
  UserRoundCheck,
  Factory,
  Car,
  HeartPulse,
  Pill,
  Cpu,
  CircuitBoard,
  UtensilsCrossed,
  Gem,
  Building2,
  Wind,
  Hammer,
  CalendarCheck,
  PencilRuler,
  Package,
  Printer,
  Sparkles,
  Plane,
  Box,
  Presentation,
  Mic,
  Store,
  Truck,
  Users,
  Rocket,
  Award,
  Handshake,
  ShoppingBag,
  Clapperboard,
  BadgeCheck,
  Timer,
} from "lucide-react";
import { Reveal, SplitHeading } from "./motion";

const icons = {
  Globe2,
  Layers,
  Boxes,
  ShieldCheck,
  Recycle,
  UserRoundCheck,
  Factory,
  Car,
  HeartPulse,
  Pill,
  Cpu,
  CircuitBoard,
  UtensilsCrossed,
  Gem,
  Building2,
  Wind,
  Hammer,
  CalendarCheck,
  PencilRuler,
  Package,
  Printer,
  Sparkles,
  Plane,
  Box,
  Presentation,
  Mic,
  Store,
  Truck,
  Users,
  Rocket,
  Award,
  Handshake,
  ShoppingBag,
  Clapperboard,
  BadgeCheck,
  Timer,
};

export function Icon({ name, className = "size-5", strokeWidth = 1.5 }) {
  const C = icons[name] ?? Globe2;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden />;
}

const variants = {
  dark: "bg-ink text-white hover:bg-accent",
  accent: "bg-accent text-white hover:bg-ink",
  light: "bg-white text-ink hover:bg-accent hover:text-white",
  outline: "border border-ink/15 bg-sand/60 text-ink hover:border-ink hover:bg-ink hover:text-white",
  ghostLight: "border border-white/25 text-white hover:bg-white hover:text-ink",
};

export function Button({ href = "#", children, variant = "dark", className = "", icon = true, ...rest }) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden px-6 py-4 text-[0.7rem] font-bold uppercase tracking-[0.18em] transition-colors duration-500 ${variants[variant]} ${className}`}
      {...rest}
    >
      <span className="relative">{children}</span>
      {icon && (
        <span className="relative grid size-4 place-items-center overflow-hidden">
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-5 group-hover:translate-x-5" strokeWidth={2} />
          <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={2} />
        </span>
      )}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] ${className}`}>
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
      </span>
      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={2} />
    </Link>
  );
}

export function SectionHeader({ eyebrow, title, titleParts, intro, align = "split", dark = false, className = "", index }) {
  const titleClass = `font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold ${dark ? "text-white" : "text-ink"}`;
  if (align === "center") {
    return (
      <div className={`mx-auto max-w-3xl text-center ${className}`}>
        {eyebrow && (
          <Reveal className="eyebrow mb-5 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-current" /> {eyebrow} <span className="h-px w-8 bg-current" />
          </Reveal>
        )}
        <SplitHeading as="h2" parts={titleParts} text={title} className={titleClass} />
        {intro && (
          <Reveal delay={0.2} className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed md:text-lg ${dark ? "text-white/65" : "text-graphite"}`}>
            <p>{intro}</p>
          </Reveal>
        )}
      </div>
    );
  }
  return (
    <div className={`grid gap-8 border-b pb-10 md:grid-cols-12 md:items-end ${dark ? "border-white/10" : "border-line"} ${className}`}>
      <div className="md:col-span-7">
        {eyebrow && (
          <Reveal className="eyebrow mb-5 flex items-center gap-3">
            {index && <span className={dark ? "text-white/40" : "text-muted"}>{index}</span>}
            <span className="h-px w-8 bg-current" /> {eyebrow}
          </Reveal>
        )}
        <SplitHeading as="h2" parts={titleParts} text={title} className={titleClass} />
      </div>
      {intro && (
        <Reveal delay={0.15} className={`md:col-span-5 md:pb-2 ${dark ? "text-white/65" : "text-graphite"}`}>
          <p className="text-base leading-relaxed md:text-[1.05rem]">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

export function Marquee({ children, duration = 40, className = "", reverse = false }) {
  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div
        className="animate-marquee flex w-max shrink-0 group-hover:[animation-play-state:paused]"
        style={{ "--marquee-duration": `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

export function Tag({ children, className = "", dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] ${
        dark ? "border-white/15 text-white/75" : "border-line bg-ivory text-graphite"
      } ${className}`}
    >
      {children}
    </span>
  );
}
