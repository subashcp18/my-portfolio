"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useIntroReady } from "@/lib/intro";

export function ProjectTitleReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ready = useIntroReady();
  const prefersReduced = useReducedMotion();
  const shown = Boolean(prefersReduced || ready);

  return (
    <motion.h1
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 24 }}
      transition={{
        duration: prefersReduced ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.h1>
  );
}

export function ProjectBlockReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: prefersReduced ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
