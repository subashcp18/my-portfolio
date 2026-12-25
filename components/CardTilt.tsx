"use client";

import {
  useRef,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from "framer-motion";

const TILT_SPRING = {
  stiffness: 150,
  damping: 18,
  mass: 0.6,
};

function subscribeCanHover(callback: () => void) {
  const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getClientCanHover(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getServerCanHover(): boolean {
  return false;
}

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

function subscribeNoop() {
  return () => {};
}

function getClientIsSafari(): boolean {
  return /^((?!chrome|android|crios|fxios|edgios).)*safari/i.test(
    navigator.userAgent
  );
}

function getServerIsSafari(): boolean {
  return false;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export default function CardTilt({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const canHover = useSyncExternalStore(
    subscribeCanHover,
    getClientCanHover,
    getServerCanHover
  );
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getClientReducedMotion,
    getServerReducedMotion
  );
  const isSafari = useSyncExternalStore(
    subscribeNoop,
    getClientIsSafari,
    getServerIsSafari
  );

  const rxTarget = useMotionValue(0);
  const ryTarget = useMotionValue(0);
  const scaleTarget = useMotionValue(1);
  const gxTarget = useMotionValue(50);
  const gyTarget = useMotionValue(50);

  const rxSpring = useSpring(rxTarget, TILT_SPRING);
  const rySpring = useSpring(ryTarget, TILT_SPRING);
  const scaleSpring = useSpring(scaleTarget, TILT_SPRING);
  const gxSpring = useSpring(gxTarget, TILT_SPRING);
  const gySpring = useSpring(gyTarget, TILT_SPRING);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, TILT_SPRING);
  const touchRx = useTransform(smoothScroll, [0, 1], [6, -6]);
  const touchGx = useTransform(smoothScroll, [0, 1], [20, 80]);
  const touchGy = useTransform(smoothScroll, [0, 1], [20, 80]);

  const hoverShadowX = useTransform(rySpring, [-8, 8], [16, -16]);
  const hoverShadowY = useTransform(rxSpring, [-8, 8], [-16, 16]);
  const touchShadowY = useTransform(touchRx, [-8, 8], [-16, 16]);

  const hoverGxCss = useMotionTemplate`${gxSpring}%`;
  const hoverGyCss = useMotionTemplate`${gySpring}%`;
  const touchGxCss = useMotionTemplate`${touchGx}%`;
  const touchGyCss = useMotionTemplate`${touchGy}%`;

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !canHover) return;
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    if (outerRef.current) {
      outerRef.current.dataset.hovered = "true";
    }
    if (tiltRef.current) {
      tiltRef.current.style.willChange = "transform";
    }
    scaleTarget.set(1.02);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !canHover) return;
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const el = outerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
    const y = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);

    ryTarget.set(x * 16);
    rxTarget.set(-y * 16);
    gxTarget.set((x + 0.5) * 100);
    gyTarget.set((y + 0.5) * 100);
  };

  const handlePointerLeave = () => {
    if (outerRef.current) {
      outerRef.current.dataset.hovered = "false";
    }
    if (tiltRef.current) {
      tiltRef.current.style.willChange = "auto";
    }
    rxTarget.set(0);
    ryTarget.set(0);
    scaleTarget.set(1);
    gxTarget.set(50);
    gyTarget.set(50);
  };

  const shadowStyle: MotionStyle | undefined = prefersReduced
    ? undefined
    : canHover
      ? { x: hoverShadowX, y: hoverShadowY }
      : { y: touchShadowY };

  const tiltStyle: MotionStyle = prefersReduced
    ? ({
        "--gx": "50%",
        "--gy": "50%",
      } as MotionStyle)
    : canHover
      ? ({
          rotateX: rxSpring,
          rotateY: rySpring,
          scale: scaleSpring,
          transformStyle: "preserve-3d",
          "--gx": hoverGxCss,
          "--gy": hoverGyCss,
        } as MotionStyle)
      : ({
          rotateX: touchRx,
          transformStyle: "preserve-3d",
          "--gx": touchGxCss,
          "--gy": touchGyCss,
        } as MotionStyle);

  return (
    <div
      ref={outerRef}
      data-hovered="false"
      data-safari={isSafari ? "true" : "false"}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1000 }}
      className={`capability-tilt-outer relative h-full w-full ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={shadowStyle}
        className="capability-card-shadow pointer-events-none absolute inset-[6%_4%_-4%] -z-10 rounded-[24px] bg-[rgba(0,0,0,0.45)] opacity-60 blur-[40px]"
      />
      <motion.div
        ref={tiltRef}
        style={tiltStyle}
        className="capability-tilt-inner relative h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
