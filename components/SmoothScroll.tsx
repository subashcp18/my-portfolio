"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { getIntroReady, subscribeIntro } from "@/lib/intro";
import { setLenis } from "@/lib/lenis";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Always start at the top; the intro is designed to play from the beginning.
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
    setLenis(lenis);

    // Locked while the loader is up, unlocked when the intro is ready.
    const sync = () => (getIntroReady() ? lenis.start() : lenis.stop());
    sync();
    const unsubscribe = subscribeIntro(sync);

    // Keep the latest frame id so cleanup really stops the loop.
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      unsubscribe();
      cancelAnimationFrame(frame);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
