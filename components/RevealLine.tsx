"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useIntroReady } from "@/lib/intro";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

export default function RevealLine({
  children,
  delay = 0,
  className = "",
}: Props) {
  const ready = useIntroReady();
  const prefersReduced = useReducedMotion();
  const shown = Boolean(prefersReduced || ready);

  return (
    <span className={`block overflow-hidden py-[0.08em] -my-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: shown ? "0%" : "110%" }}
        transition={{
          duration: prefersReduced ? 0 : 1.1,
          delay: prefersReduced ? 0 : delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
