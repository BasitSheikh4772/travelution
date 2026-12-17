"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { LogoMark } from "./logo";

/**
 * Short branded intro on first load.
 * The overlay hides itself with a pure-CSS animation (see .preloader in globals.css), so it can never
 * get stuck on a slow phone where JavaScript / hydration is late or fails. The effect only removes it afterwards.
 */
export function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setGone(true), 3200);
    return () => clearTimeout(t);
  }, []);

  if (gone) return null;

  return (
    <div aria-hidden className="preloader fixed inset-0 z-[100] grid place-items-center bg-brand-deep">
      <div className="relative flex flex-col items-center">
        <span className="absolute size-56 animate-pulse-ring rounded-full border border-gold/40" />
        <span className="absolute size-56 animate-pulse-ring rounded-full border border-gold/30 [animation-delay:0.8s]" />
        <motion.div
          initial={{ scale: 0.6, opacity: 0, filter: "blur(14px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="w-44"
        >
          <LogoMark variant="light" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 10, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.5em" }}
          transition={{ delay: 0.5, duration: 1.1 }}
          className="mt-8 text-sm font-semibold uppercase text-gold"
        >
          Travelution
        </motion.p>
        <motion.div className="mt-5 h-px w-40 origin-left bg-gold-grad" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 1.4 }} />
      </div>
    </div>
  );
}
