"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

/**
 * Page transition: an ink "curtain" wipes away on client-side navigation.
 * Skipped on the very first load so server-rendered content is visible immediately.
 */
export default function Template({ children }) {
  const lenis = useLenis();
  const [isFirstLoad] = useState(() => typeof window === "undefined" || !window.__edNavigated);

  useEffect(() => {
    window.__edNavigated = true;
  }, []);

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [lenis]);

  return (
    <>
      {!isFirstLoad && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[80] origin-top bg-ink"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        />
      )}
      <motion.div initial={isFirstLoad ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.25 }}>
        {children}
      </motion.div>
    </>
  );
}
