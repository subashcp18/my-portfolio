"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import type { AnimationPlaybackControls } from "framer-motion";
import { getIntroReady, setIntroReady } from "@/lib/intro";

const CHROME_STAR_SRC = "/images/chrome-star.png";
const CHROME_LIGHTNING_SRC = "/images/chrome-lightning.png";
const HARD_TIMEOUT_MS = 4000;
const UNITS_DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const TENS_DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const HUNDREDS_DIGITS = ["0", "1"];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

const decodeImage = (src: string) => {
  const img = new window.Image();
  img.src = src;
  return img.decode();
};

const sleep = (ms: number, registerTimer: (id: number) => void) =>
  new Promise<void>((resolve) => {
    const id = window.setTimeout(resolve, ms);
    registerTimer(id);
  });

export default function Loader() {
  const [visible, setVisible] = useState(() => !getIntroReady());
  const progress = useMotionValue(0);

  const barScaleX = useTransform(progress, [0, 100], [0, 1]);
  const unitsY = useTransform(progress, (value) => {
    const p = Math.min(100, Math.max(0, value));
    const u = p < 100 ? p % 10 : 10;
    return `${-(u * 100) / 11}%`;
  });
  const tensY = useTransform(progress, (value) => {
    const p = Math.min(100, Math.max(0, value));
    const offset = Math.floor(p / 10) + smoothstep(clamp01((p % 10) - 9));
    return `${-(offset * 100) / 11}%`;
  });
  const hundredsY = useTransform(progress, (value) => {
    const p = Math.min(100, Math.max(0, value));
    const offset = smoothstep(clamp01(p - 99));
    return `${-(offset * 100) / 2}%`;
  });

  const curtainRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hundredsExitRef = useRef<HTMLDivElement>(null);
  const tensExitRef = useRef<HTMLDivElement>(null);
  const unitsExitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible || getIntroReady()) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setIntroReady(true);
      const raf = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(raf);
    }

    let cancelled = false;
    const timers: number[] = [];
    const activeControls: AnimationPlaybackControls[] = [];

    progress.jump(0);

    let isReady = false;
    const fontsReady =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    const assetReadiness = Promise.allSettled([
      fontsReady,
      decodeImage(CHROME_STAR_SRC),
      decodeImage(CHROME_LIGHTNING_SRC),
    ]);

    const timeoutPromise = sleep(HARD_TIMEOUT_MS, (id) => timers.push(id));

    const readinessPromise = Promise.race([
      assetReadiness,
      timeoutPromise,
    ]).then(() => {
      isReady = true;
    });

    const clearWillChange = () => {
      [
        curtainRef.current,
        barRef.current,
        hundredsExitRef.current,
        tensExitRef.current,
        unitsExitRef.current,
      ].forEach((el) => {
        if (el) el.style.willChange = "auto";
      });
    };


    const run = async () => {
      try {
        const phaseA = animate(progress, 90, {
          duration: 4.5,
          ease: [0.65, 0, 0.35, 1],
        });
        activeControls.push(phaseA);
        await phaseA;
        if (cancelled) return;

        if (!isReady) {
          const phaseB = animate(progress, 98, {
            duration: 5,
            ease: "linear",
          });
          activeControls.push(phaseB);
          await Promise.race([phaseB, readinessPromise]);
          phaseB.stop();
        }
        if (cancelled) return;

        await readinessPromise;
        if (cancelled) return;

        const finalize = animate(progress, 100, {
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        });
        activeControls.push(finalize);
        await finalize;
        if (cancelled) return;

        await sleep(400, (id) => timers.push(id));
        if (cancelled) return;

        curtainRef.current?.setAttribute("aria-hidden", "true");

        const digitExitRefs = [
          hundredsExitRef.current,
          tensExitRef.current,
          unitsExitRef.current,
        ];

        digitExitRefs.forEach((el, index) => {
          if (!el) return;
          const digitExit = animate(
            el,
            { y: "-110%" },
            {
              duration: 0.8,
              delay: index * 0.1,
              ease: [0.76, 0, 0.24, 1],
            }
          );
          activeControls.push(digitExit);
        });

        [topBarRef.current, trackRef.current].forEach((el) => {
          if (!el) return;
          const fadeOut = animate(
            el,
            { opacity: 0 },
            { duration: 0.6, ease: "easeOut" }
          );
          activeControls.push(fadeOut);
        });

        await sleep(550, (id) => timers.push(id));
        if (cancelled) return;

        const handoffId = window.setTimeout(() => {
          if (!cancelled) {
            setIntroReady(true);
          }
        }, 500);
        timers.push(handoffId);

        if (curtainRef.current) {
          const curtainLift = animate(
            curtainRef.current,
            { y: "-100%" },
            {
              duration: 1.4,
              ease: [0.76, 0, 0.24, 1],
            }
          );
          activeControls.push(curtainLift);
          await curtainLift;
        }
      } catch {
        if (!cancelled) {
          setIntroReady(true);
        }
      } finally {
        clearWillChange();
        if (!cancelled) {
          setIntroReady(true);
          window.dispatchEvent(new Event("intro:complete"));
          setVisible(false);
        }
      }
    };


    void run();

    return () => {
      cancelled = true;
      activeControls.forEach((control) => control.stop());
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [progress, visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={curtainRef}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex h-[100svh] w-full flex-col justify-between bg-[#0f0f0f] p-6 text-[#f4f3f0] will-change-transform motion-reduce:hidden md:p-10"
    >
      <div
        ref={topBarRef}
        className="flex items-center justify-between text-[12px] uppercase tracking-[0.16em] text-[rgba(244,243,240,0.6)]"
      >
        <span>SUBASH</span>
        <span>PORTFOLIO ©2026</span>
      </div>

      <div className="flex items-end">
        <div
          aria-hidden="true"
          className="font-display flex items-end select-none text-[clamp(7rem,26vw,22rem)] font-black leading-none text-[#f4f3f0]"
        >
          <div className="h-[1em] w-[0.62em] overflow-hidden text-center">
            <div ref={hundredsExitRef} className="h-[1em] w-full will-change-transform">
              <motion.div style={{ y: hundredsY }} className="flex flex-col">
                {HUNDREDS_DIGITS.map((digit, index) => (
                  <span key={index} className="block h-[1em] w-full leading-[1em]">
                    {digit}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>

          <div className="h-[1em] w-[0.62em] overflow-hidden text-center">
            <div ref={tensExitRef} className="h-[1em] w-full will-change-transform">
              <motion.div style={{ y: tensY }} className="flex flex-col">
                {TENS_DIGITS.map((digit, index) => (
                  <span key={index} className="block h-[1em] w-full leading-[1em]">
                    {digit}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>

          <div className="h-[1em] w-[0.62em] overflow-hidden text-center">
            <div ref={unitsExitRef} className="h-[1em] w-full will-change-transform">
              <motion.div style={{ y: unitsY }} className="flex flex-col">
                {UNITS_DIGITS.map((digit, index) => (
                  <span key={index} className="block h-[1em] w-full leading-[1em]">
                    {digit}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="absolute bottom-0 left-0 right-0 h-[2px] w-full bg-[rgba(244,243,240,0.15)]"
      >
        <motion.div
          ref={barRef}
          style={{ scaleX: barScaleX }}
          className="h-full w-full origin-left bg-[#f4f3f0] will-change-transform"
        />
      </div>
    </div>
  );
}
