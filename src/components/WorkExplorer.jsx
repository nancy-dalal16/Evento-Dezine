"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ProjectGrid } from "./blocks";
import { EASE } from "./motion";

export default function WorkExplorer({ projects, filters }) {
  const [filter, setFilter] = useState("All");
  const items = useMemo(() => {
    if (filter === "All") return projects;
    if (filter === "International") return projects.filter((p) => p.region === "International");
    return projects.filter((p) => p.type === filter);
  }, [filter, projects]);

  return (
    <div>
      <div className="mb-12 flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow mb-3">Case studies</p>
          <p className="font-display text-2xl font-bold md:text-3xl">
            {items.length} {items.length === 1 ? "project" : "projects"}
            <span className="text-muted"> · {filter === "All" ? "all work" : filter.toLowerCase()}</span>
          </p>
        </div>
        <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,3rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] md:mx-0 md:px-0" role="tablist" aria-label="Filter projects">
          {filters.map((f) => {
            const count = f === "All" ? projects.length : f === "International" ? projects.filter((p) => p.region === "International").length : projects.filter((p) => p.type === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`relative shrink-0 border px-4 py-2.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300 ${
                  active ? "border-ink text-white" : "border-line text-graphite hover:border-ink/40 hover:text-ink"
                }`}
              >
                {active && <motion.span layoutId="work-filter" className="absolute inset-0 bg-ink" transition={{ duration: 0.5, ease: EASE }} />}
                <span className="relative">
                  {f} <span className={active ? "text-accent" : "text-muted"}>{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <ProjectGrid items={items} />
    </div>
  );
}
