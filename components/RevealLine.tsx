"use client";

import { motion } from "framer-motion";
import { useIntroReady } from "@/lib/intro";

type Props = {
  children: React.ReactNode;
  /** Seconds to wait after the intro is ready (use to stagger lines). */
  delay?: number;
  className?: string;
};

/**
 * Slides its content up from behind a mask. Waits for the loader.
 * The small vertical padding + negative margin stops the mask from
 * clipping tight-leading uppercase text, with no net layout change.
 */
export default function RevealLine({ children, delay = 0, className = "" }: Props) {
  const ready = useIntroReady();

  return (
    <span className={`block overflow-hidden py-[0.08em] -my-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: ready ? "0%" : "110%" }}
        transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
