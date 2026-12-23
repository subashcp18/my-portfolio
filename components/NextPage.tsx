"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

const RING_RADIUS = 33;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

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

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tagName = target.tagName;
  return (
    tagName === "INPUT" ||
    tagName === "TEXTAREA" ||
    tagName === "SELECT" ||
    target.isContentEditable
  );
}

export default function NextPage({
  label,
  href,
  kicker = "Next page",
  autoAdvance = true,
}: {
  label: string;
  href: string;
  kicker?: string;
  autoAdvance?: boolean;
}) {
  const router = useRouter();
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getClientReducedMotion,
    getServerReducedMotion
  );

  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, {
    stiffness: 120,
    damping: 24,
  });
  const strokeDashoffset = useTransform(
    smoothProgress,
    [0, 1],
    [RING_CIRCUMFERENCE, 0]
  );

  const navigatedRef = useRef(false);
  const lastInputTimeRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const touchLastYRef = useRef<number | null>(null);

  useEffect(() => {
    if (!autoAdvance || prefersReduced || !href) return;

    const stopDrainLoop = () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      lastFrameTimeRef.current = null;
    };

    const tick = (now: number) => {
      if (navigatedRef.current || progress.get() <= 0) {
        stopDrainLoop();
        return;
      }

      const prev = lastFrameTimeRef.current ?? now;
      lastFrameTimeRef.current = now;
      const dt = Math.min((now - prev) / 1000, 0.1);

      if (now - lastInputTimeRef.current >= 500) {
        const next = Math.max(0, progress.get() - 0.8 * dt);
        progress.set(next);
        if (next <= 0) {
          stopDrainLoop();
          return;
        }
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    const ensureDrainLoop = () => {
      if (rafIdRef.current !== null || progress.get() <= 0) return;
      lastFrameTimeRef.current = performance.now();
      rafIdRef.current = requestAnimationFrame(tick);
    };

    const isAtBottom = () =>
      Math.ceil(window.scrollY + window.innerHeight) >=
      document.documentElement.scrollHeight - 2;

    const applyDelta = (delta: number) => {
      if (navigatedRef.current || !isAtBottom()) return;

      lastInputTimeRef.current = performance.now();
      const next = Math.max(0, Math.min(1, progress.get() + delta));
      progress.set(next);

      if (next >= 1) {
        navigatedRef.current = true;
        stopDrainLoop();
        router.push(href);
        return;
      }

      if (next > 0) {
        ensureDrainLoop();
      } else {
        stopDrainLoop();
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 0) {
        applyDelta(event.deltaY / 1000);
      } else if (event.deltaY < 0) {
        applyDelta(-(Math.abs(event.deltaY) / 200));
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        touchLastYRef.current = event.touches[0].clientY;
      }
    };

    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length === 0) return;
      const currentY = event.touches[0].clientY;
      if (touchLastYRef.current === null) {
        touchLastYRef.current = currentY;
        return;
      }
      const dy = touchLastYRef.current - currentY;
      touchLastYRef.current = currentY;

      if (dy > 0) {
        applyDelta(dy / 260);
      } else if (dy < 0) {
        applyDelta(-(Math.abs(dy) / 100));
      }
    };

    const onTouchEnd = () => {
      touchLastYRef.current = null;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return;
      if (
        event.key === "PageDown" ||
        event.key === "ArrowDown" ||
        event.key === " " ||
        event.code === "Space"
      ) {
        applyDelta(0.12);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      stopDrainLoop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [autoAdvance, href, prefersReduced, progress, router]);

  if (!href) return null;

  return (
    <div className="next-page-strip w-full border-t border-[rgba(255,255,255,0.10)] bg-[#0c0c0c] text-[#f4f3f0]">
      <Link
        href={href}
        className="group mx-auto flex min-h-[clamp(200px,32svh,340px)] w-full max-w-[1400px] items-center justify-between gap-8 px-6 pb-[calc(3rem+env(safe-area-inset-bottom,0px))] pt-12 md:px-12 lg:px-16"
      >
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.16em] text-[rgba(244,243,240,0.6)]">
            {kicker}
          </p>
          <p className="mt-3 font-display text-[clamp(2.5rem,8vw,8rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#f4f3f0]">
            {label}
          </p>
        </div>

        {autoAdvance ? (
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-[72px] sm:w-[72px]">
            <svg
              viewBox="0 0 72 72"
              aria-hidden="true"
              className="h-full w-full -rotate-90"
            >
              <circle
                cx="36"
                cy="36"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
              />
              {!prefersReduced && (
                <motion.circle
                  cx="36"
                  cy="36"
                  r={RING_RADIUS}
                  fill="none"
                  stroke="#f4f3f0"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  style={{ strokeDashoffset }}
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </svg>
            <ArrowRight
              aria-hidden="true"
              className="absolute h-[22px] w-[22px] text-[#f4f3f0] transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[rgba(255,255,255,0.2)] text-[#f4f3f0] transition-colors duration-300 group-hover:border-[#f4f3f0] group-hover:bg-[#f4f3f0] group-hover:text-[#0f0f0f] group-focus-visible:border-[#f4f3f0] group-focus-visible:bg-[#f4f3f0] group-focus-visible:text-[#0f0f0f] sm:h-[72px] sm:w-[72px]">
            <ArrowRight
              aria-hidden="true"
              className="h-[22px] w-[22px] transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        )}
      </Link>
    </div>
  );
}
