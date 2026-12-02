"use client";

import { motion } from "motion/react";

const SW = [
  { name: "Cyan", hex: "#00A3E0", code: "C 100" },
  { name: "Magenta", hex: "#D6246E", code: "M 100" },
  { name: "Yellow", hex: "#FFD400", code: "Y 100" },
  { name: "Key", hex: "#111111", code: "K 100" },
];

export default function Swatches() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden md:grid-cols-4">
      {SW.map((s, i) => (
        <motion.div
          key={s.name}
          className="relative aspect-[3/4] md:aspect-[3/5]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="absolute inset-0 flex flex-col justify-between p-5"
            style={{ background: s.hex, color: s.name === "Yellow" ? "#111" : "#fff" }}
            variants={{ hidden: { clipPath: "inset(100% 0 0 0)" }, show: { clipPath: "inset(0% 0 0 0)" } }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
          >
            <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] opacity-80">{s.code}</span>
            <div>
              <p className="font-display text-3xl font-extrabold md:text-4xl">{s.name}</p>
              <p className="mt-1 font-mono text-xs opacity-80">{s.hex}</p>
            </div>
            <motion.span
              className="absolute right-4 top-4 size-8 rounded-full border-2"
              style={{ borderColor: "currentColor" }}
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
            />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
