"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { getIntroReady, subscribeIntro } from "@/lib/intro";

let activeLenis: Lenis | null = null;

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    activeLenis = lenis;

    const sync = () => (getIntroReady() ? lenis.start() : lenis.stop());
    sync();
    const unsubscribe = subscribeIntro(sync);

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      unsubscribe();
      cancelAnimationFrame(frame);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
