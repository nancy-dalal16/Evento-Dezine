"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/Img";
import { isStock, stockLoader } from "@/lib/stock";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
  animate,
} from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

/** Fade + rise + de-blur on enter. */
export function Reveal({ children, delay = 0, y = 28, className = "", as = "div", once = true, amount = 0.2 }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Container that staggers its <StaggerItem> children. */
export function Stagger({ children, className = "", stagger = 0.08, delay = 0, amount = 0.15, as = "div" }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className = "", y = 30, as = "div" }) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
      }}
    >
      {children}
    </Comp>
  );
}

/**
 * Masked word-by-word headline reveal.
 * `parts` lets you style fragments: [{ text, className }]
 */
export function SplitHeading({ parts, text, as = "h1", className = "", delay = 0, stagger = 0.06, immediate = false }) {
  const Tag = as;
  const segments = parts ?? [{ text }];
  let index = 0;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const show = immediate || inView;
  return (
    <Tag ref={ref} className={className}>
      {segments.map((seg, si) => {
        if (seg.br) return <br key={`br-${si}`} className={seg.className} />;
        const words = seg.text.split(" ").filter(Boolean);
        return (
          <span key={si} className={seg.className}>
            {words.map((w, wi) => {
              const i = index++;
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: "110%", rotate: 4 }}
                    animate={show ? { y: "0%", rotate: 0 } : {}}
                    transition={{ duration: 1.05, ease: EASE, delay: delay + i * stagger }}
                  >
                    {w}
                  </motion.span>
                  {" "}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

/** Image that drifts inside its frame while scrolling. */
export function ParallaxImage({ src, alt, className = "", imgClassName = "", speed = 0.18, priority = false, sizes = "100vw", quality = 85 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);
  // The image layer is over-scanned (140% tall) and object-cover cropped, so it renders
  // ~1.6x wider than its box — request a proportionally larger source to stay sharp.
  const hiSizes = sizes.replace(/(\d+(?:\.\d+)?)vw/g, (_, n) => `${Math.round(parseFloat(n) * 1.6)}vw`);
  return (
    <div ref={ref} className={`${/\babsolute\b/.test(className) ? "" : "relative"} overflow-hidden ${className}`}>
      <motion.div className="absolute inset-[-20%_0]" style={reduce ? undefined : { y }}>
        <Image src={src} alt={alt} fill priority={priority} sizes={hiSizes} quality={quality} className={`object-cover ${imgClassName}`} {...(isStock(src) ? { loader: stockLoader } : {})} />
      </motion.div>
    </div>
  );
}

/** Curtain/clip reveal for imagery. */
export function ImageReveal({ src, alt, className = "", imgClassName = "", delay = 0, sizes = "100vw", priority = false, from = "bottom" }) {
  const clip = {
    bottom: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
    left: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
    right: ["inset(0% 0% 0% 100%)", "inset(0% 0% 0% 0%)"],
  }[from];
  return (
    <motion.div className={`relative overflow-hidden ${className}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: { clipPath: clip[0] }, show: { clipPath: clip[1] } }}
        transition={{ duration: 1.3, ease: EASE, delay }}
      >
        <motion.div className="absolute inset-0" variants={{ hidden: { scale: 1.25 }, show: { scale: 1 } }} transition={{ duration: 1.8, ease: EASE, delay }}>
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Animated number counter. */
export function Counter({ to, prefix = "", suffix = "", duration = 2, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/** Horizontal line that draws itself. */
export function DrawLine({ className = "", delay = 0 }) {
  return (
    <motion.span
      className={`block h-px origin-left bg-current ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE, delay }}
    />
  );
}

export { motion, EASE };
