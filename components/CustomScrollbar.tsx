"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function CustomScrollbar() {
  const { scrollYProgress } = useScroll();

  // Smooth out scroll progress for a buttery-smooth feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    restDelta: 0.001,
  });

  // Since thumb is 25% height of the track (h-1/4), translating from 0% to 300%
  // of its own height moves it precisely from the top to bottom edge without overflowing.
  const thumbY = useTransform(smoothProgress, [0, 1], ["0%", "300%"]);

  return (
    <aside
      aria-hidden="true"
      className="hidden md:block fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 pointer-events-none select-none"
    >
      {/* Outer Slender Translucent Capsule Rail */}
      <div className="relative w-1.5 h-36 md:h-48 rounded-full bg-black/10 backdrop-blur-sm overflow-hidden flex flex-col justify-start shadow-[inset_0_0_2px_rgba(0,0,0,0.1)]">
        {/* Inner Indicator Thumb */}
        <motion.div
          style={{ y: thumbY }}
          className="w-full h-1/4 rounded-full bg-[#111111] shadow-sm will-change-transform"
        />
      </div>
    </aside>
  );
}

