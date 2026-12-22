"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ScrollFlipCard from "@/components/FlipCard";
import { useIntroReady } from "@/lib/intro";

type PageRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getClientReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion(): boolean {
  return false;
}

function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export default function HomeIntro() {
  const introReady = useIntroReady();
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getClientReducedMotion,
    getServerReducedMotion
  );
  const { scrollY } = useScroll();

  const [hasMeasured, setHasMeasured] = useState(false);

  const originPageRef = useRef<PageRect | null>(null);
  const destPageRef = useRef<PageRect | null>(null);
  const startScrollRef = useRef(0);
  const endScrollRef = useRef(1);
  const isCompactRef = useRef(false);

  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const cardWidth = useMotionValue(112);
  const cardHeight = useMotionValue(144);
  const cardRotateY = useMotionValue(0);

  const updateCard = useCallback((currentScrollY?: number) => {
    const origin = originPageRef.current;
    const dest = destPageRef.current;
    if (!origin || !dest) return;

    const sx = window.scrollX;
    const sy = currentScrollY ?? window.scrollY;
    const viewportW = window.innerWidth;
    const compact = isCompactRef.current;

    const start = startScrollRef.current;
    const end = endScrollRef.current;
    const span = Math.max(1, end - start);
    const progress = Math.max(0, Math.min(1, (sy - start) / span));

    const originNowLeft = origin.left - sx;
    const originNowTop = origin.top - sy;
    const destNowLeft = dest.left - sx;
    const destNowTop = dest.top - sy;

    const rawW = lerp(origin.width, dest.width, progress);
    const rawH = lerp(origin.height, dest.height, progress);

    const maxWidth = compact ? Math.max(120, viewportW - 32) : rawW;
    const width = Math.min(rawW, maxWidth);
    const height = width < rawW && rawW > 0 ? (rawH * width) / rawW : rawH;

    let x = lerp(originNowLeft, destNowLeft, progress);
    if (compact) {
      x = Math.max(16, Math.min(Math.max(16, viewportW - width - 16), x));
    }

    const y = lerp(originNowTop, destNowTop, progress);

    const flipStart = compact ? 0.3 : 0.15;
    const flipEnd = compact ? 0.8 : 0.85;
    const flipProgress = Math.max(
      0,
      Math.min(1, (progress - flipStart) / (flipEnd - flipStart))
    );

    cardX.set(x);
    cardY.set(y);
    cardWidth.set(width);
    cardHeight.set(height);
    cardRotateY.set(flipProgress * 180);
  }, [cardHeight, cardRotateY, cardWidth, cardX, cardY]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (prefersReduced) return;
    updateCard(latest);
  });

  useEffect(() => {
    if (prefersReduced) return;

    let rafId: number | null = null;
    const imageCleanup: Array<() => void> = [];

    const measure = () => {
      const originEl = document.getElementById("hero-card-origin");
      const destEl = document.getElementById("about-card-destination");
      const aboutEl = document.getElementById("about");
      const heroEl = document.getElementById("hero");
      if (!originEl || !destEl || !aboutEl || !heroEl) return;

      const sx = window.scrollX;
      const sy = window.scrollY;
      const originRect = originEl.getBoundingClientRect();
      const destRect = destEl.getBoundingClientRect();
      const aboutRect = aboutEl.getBoundingClientRect();
      const heroRect = heroEl.getBoundingClientRect();

      originPageRef.current = {
        left: originRect.left + sx,
        top: originRect.top + sy,
        width: originRect.width,
        height: originRect.height,
      };

      destPageRef.current = {
        left: destRect.left + sx,
        top: destRect.top + sy,
        width: destRect.width,
        height: destRect.height,
      };

      const compact = window.innerWidth < 1024;
      isCompactRef.current = compact;

      const heroTopPage = Math.max(0, heroRect.top + sy);
      const aboutTopPage = aboutRect.top + sy;
      startScrollRef.current = heroTopPage;
      endScrollRef.current = compact
        ? Math.max(heroTopPage + 1, heroTopPage + Math.round(window.innerHeight * 0.8))
        : Math.max(heroTopPage + 1, aboutTopPage);

      updateCard(sy);
      setHasMeasured(true);
    };

    const scheduleMeasure = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(() => {
        rafId = null;
        measure();
      });
    };

    scheduleMeasure();

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleMeasure).catch(() => {});
    }

    const bindImageListeners = (containerId: string) => {
      const container = document.getElementById(containerId);
      if (!container) return;
      const imgs = container.querySelectorAll("img");
      imgs.forEach((img) => {
        if (img.complete) return;
        const onLoad = () => scheduleMeasure();
        img.addEventListener("load", onLoad, { once: true });
        imageCleanup.push(() => img.removeEventListener("load", onLoad));
      });
    };

    bindImageListeners("hero");
    bindImageListeners("about");

    const originEl = document.getElementById("hero-card-origin");
    const destEl = document.getElementById("about-card-destination");

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    if (originEl) resizeObserver.observe(originEl);
    if (destEl) resizeObserver.observe(destEl);
    resizeObserver.observe(document.body);

    const vv = window.visualViewport;
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("orientationchange", scheduleMeasure);
    window.addEventListener("pageshow", scheduleMeasure);
    window.addEventListener("popstate", scheduleMeasure);
    vv?.addEventListener("resize", scheduleMeasure);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("orientationchange", scheduleMeasure);
      window.removeEventListener("pageshow", scheduleMeasure);
      window.removeEventListener("popstate", scheduleMeasure);
      vv?.removeEventListener("resize", scheduleMeasure);
      imageCleanup.forEach((clean) => clean());
    };
  }, [introReady, prefersReduced, updateCard]);

  return (
    <>
      <Hero />
      <About />

      {!prefersReduced && introReady && hasMeasured && (
        <ScrollFlipCard
          x={cardX}
          y={cardY}
          width={cardWidth}
          height={cardHeight}
          rotateY={cardRotateY}
        />
      )}
    </>
  );
}
