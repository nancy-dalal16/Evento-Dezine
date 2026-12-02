"use client";

import { useRef, useState } from "react";
import { motion, useAnimationFrame, useInView, useReducedMotion } from "motion/react";

const R = 230;
const C = 260;

// Hand-placed pins on the visible face of the globe (India-centred view)
const PINS = [
  { name: "India", x: 268, y: 262, hub: true },
  { name: "UAE", x: 198, y: 232 },
  { name: "Europe", x: 150, y: 128 },
  { name: "USA", x: 58, y: 182 },
  { name: "Singapore", x: 352, y: 330 },
  { name: "Japan", x: 418, y: 178 },
];

function arcPath(a, b) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const lift = Math.min(110, len * 0.45);
  // control point pushed "up" away from centre
  const nx = -dy / len;
  const ny = dx / len;
  const sign = ny > 0 ? -1 : 1;
  return `M ${a.x} ${a.y} Q ${mx + nx * lift * sign} ${my + ny * lift * sign} ${b.x} ${b.y}`;
}

export default function Globe({ className = "", dark = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useAnimationFrame((t) => {
    if (!inView || reduce) return;
    setPhase((t / 9000) % (Math.PI * 2));
  });

  const stroke = dark ? "rgba(255,255,255,0.14)" : "rgba(15,15,16,0.12)";
  const strong = dark ? "rgba(255,255,255,0.28)" : "rgba(15,15,16,0.25)";
  const hub = PINS[0];
  const meridians = Array.from({ length: 12 }, (_, i) => phase + (i * Math.PI) / 12);
  const parallels = [-60, -40, -20, 0, 20, 40, 60];

  return (
    <div ref={ref} className={`relative ${className}`}>
      <svg viewBox="0 0 520 520" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="globe-fill" cx="38%" cy="32%" r="75%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="60%" stopColor="var(--accent)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arc-grad" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="1" />
          </linearGradient>
        </defs>

        <circle cx={C} cy={C} r={R + 40} fill="none" stroke={stroke} strokeDasharray="2 6" className="origin-center animate-spin-slow" style={{ transformBox: "fill-box" }} />
        <circle cx={C} cy={C} r={R} fill="url(#globe-fill)" stroke={strong} strokeWidth="1" />

        {parallels.map((lat) => {
          const rad = (lat * Math.PI) / 180;
          const y = C - R * Math.sin(rad);
          const rx = R * Math.cos(rad);
          return <ellipse key={lat} cx={C} cy={y} rx={rx} ry={rx * 0.12} fill="none" stroke={stroke} />;
        })}
        {meridians.map((m, i) => {
          const rx = Math.abs(R * Math.cos(m));
          const front = Math.sin(m) > 0;
          return <ellipse key={i} cx={C} cy={C} rx={rx} ry={R} fill="none" stroke={front ? strong : stroke} strokeWidth={front ? 1 : 0.6} />;
        })}

        {PINS.slice(1).map((p, i) => (
          <motion.path
            key={p.name}
            d={arcPath(hub, p)}
            fill="none"
            stroke="url(#arc-grad)"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1.8, delay: 0.3 + i * 0.25, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}

        {PINS.map((p, i) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r={p.hub ? 16 : 10} fill="var(--accent)" opacity="0.18">
              <animate attributeName="r" values={p.hub ? "8;22;8" : "5;14;5"} dur="2.6s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.45;0;0.45" dur="2.6s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={p.x} cy={p.y} r={p.hub ? 5.5 : 3.6} fill={p.hub ? "var(--accent)" : dark ? "#fff" : "#0f0f10"} stroke="var(--accent)" strokeWidth="1.5" />
            <text
              x={p.x + (p.x > C ? 10 : -10)}
              y={p.y - 9}
              textAnchor={p.x > C ? "start" : "end"}
              className="font-sans"
              style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }}
              fill={dark ? "rgba(255,255,255,0.85)" : "rgba(15,15,16,0.8)"}
            >
              {p.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
