"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { setIntroReady } from "@/lib/intro";

const COUNT_DURATION = 2.2; // seconds for 0 -> 100
const EXIT_EASE = [0.76, 0, 0.24, 1] as const;
const COUNT_EASE = [0.65, 0, 0.35, 1] as const;
// Start the hero reveal while the curtain is still rising, so they overlap.
const HANDOFF_DELAY_MS = 450;

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setIntroReady(false);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setProgress(100);
      setVisible(false);
      setIntroReady(true);
      return;
    }

    let cancelled = false;
    let timer: number | undefined;

    const controls = animate(0, 100, {
      duration: COUNT_DURATION,
      ease: COUNT_EASE,
      onUpdate: (value) => setProgress(Math.round(value)),
      onComplete: async () => {
        // Don't reveal until fonts are ready, otherwise the headline reflows.
        try {
          await document.fonts.ready;
        } catch {
          /* ignore */
        }
        if (cancelled) return;
        setVisible(false);
        timer = window.setTimeout(() => setIntroReady(true), HANDOFF_DELAY_MS);
      },
    });

    return () => {
      cancelled = true;
      controls.stop();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          aria-hidden="true"
          className="fixed inset-0 z-[100000] flex items-end justify-between bg-[#111111] p-6 text-[#f4f3f0] md:p-12"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: EXIT_EASE } }}
        >
          <span className="font-mono text-xs uppercase tracking-widest opacity-60">
            Subash — Portfolio ©2026
          </span>
          <span className="text-[clamp(5rem,22vw,22rem)] font-extrabold leading-[0.8] tracking-[-0.04em] tabular-nums">
            {progress}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
