"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import { footerLinks, site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-60" />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full accent-glow opacity-60 blur-2xl" />

      <div className="container-x relative pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-6">Start the conversation</p>
            <p className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.05]">
              Have a show, launch or summit on the calendar?{" "}
              <span className="serif-accent font-normal text-accent">Let’s build it.</span>
            </p>
            <div className="mt-8 flex flex-col gap-3 text-sm">
              <a href={`mailto:${site.email}`} className="group flex w-fit items-center gap-3 text-white/80 transition-colors hover:text-white">
                <Mail className="size-4 text-accent" /> {site.email}
              </a>
              {site.phone && (
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex w-fit items-center gap-3 text-white/80 hover:text-white">
                  <Phone className="size-4 text-accent" /> {site.phone}
                </a>
              )}
            </div>
            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-3 bg-accent px-6 py-4 text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors duration-500 hover:bg-white hover:text-ink"
            >
              Request a proposal <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-7 md:grid-cols-3">
            <div>
              <p className="label mb-5 text-white/40">Services</p>
              <ul className="space-y-3 text-sm">
                {footerLinks.services.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/75 transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mb-5 text-white/40">Company</p>
              <ul className="space-y-3 text-sm">
                {footerLinks.company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/75 transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="label mb-5 text-white/40">Markets we execute in</p>
              <ul className="space-y-3 text-sm">
                {site.markets.map((m) => (
                  <li key={m} className="flex items-center gap-3 text-white/75">
                    <span className="size-1.5 rounded-full bg-accent" /> {m}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-white/45">
                ISO-grade project management, safety-first fabrication and responsible, reusable builds.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-x relative mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white/45 md:flex-row md:items-center">
        <p>
          © {year} Evento Dezine · {site.parent}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="/contact" className="hover:text-white">
            Privacy
          </Link>
          <Link href="/contact" className="hover:text-white">
            Terms
          </Link>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 text-white/70 hover:text-white"
          >
            Back to top <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
