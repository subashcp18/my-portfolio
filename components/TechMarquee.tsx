"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type RefObject,
} from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  TECH_STACK_ROWS,
  type TechStackItem,
  type TechStackRow,
} from "@/data/techStack";

const ITEM_CLASS =
  "marquee-item flex shrink-0 items-center gap-4 pr-14 sm:pr-[72px] lg:pr-24";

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

function wrapPercentage(value: number): number {
  const mod = ((value % 50) + 50) % 50;
  return mod - 50;
}

function TechItemContent({ item }: { item: TechStackItem }) {
  return (
    <>
      {item.iconPath && (
        <svg
          viewBox="0 0 24 24"
          width={32}
          height={32}
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
          className="h-[26px] w-[26px] shrink-0 text-[#f4f3f0] sm:h-8 sm:w-8"
        >
          <path d={item.iconPath} />
        </svg>
      )}
      <span className="whitespace-nowrap font-sans text-[clamp(1.125rem,1.7vw,1.5rem)] font-medium leading-none tracking-[-0.01em] text-[#f4f3f0]">
        {item.name}
      </span>
    </>
  );
}

function SectionHeader({ animate }: { animate: boolean }) {
  const content = (
    <div className="flex flex-col items-start gap-5 md:flex-row md:items-start md:justify-between">
      <h2 className="font-sans text-[clamp(1.75rem,4.1vw,4.5rem)] font-normal uppercase leading-[1.05] tracking-[-0.01em] text-[#f4f3f0]">
        TECHNOLOGIES I WORK WITH
      </h2>
      <p className="max-w-[280px] shrink-0 font-sans text-[12px] font-normal uppercase leading-[1.3] tracking-[0.04em] text-[rgba(244,243,240,0.75)] md:text-right">
        TOOLS AND STACK BEHIND
        <br />
        MOBILE, WEB, MOTION AND
        <br />
        PRODUCTION SYSTEMS.
      </p>
    </div>
  );

  if (!animate) {
    return (
      <div className="mx-auto w-full px-6 md:px-[5vw]">
        {content}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full px-6 md:px-[5vw]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {content}
      </motion.div>
    </div>
  );
}

function RowSets({
  row,
  setRef,
}: {
  row: TechStackRow;
  setRef?: RefObject<HTMLDivElement | null>;
}) {
  const repeatCount = Math.max(1, Math.ceil(20 / row.items.length));
  const duplicateItems = Array.from(
    { length: repeatCount },
    () => row.items
  ).flat();

  return (
    <>
      <div ref={setRef} className="marquee-set flex shrink-0 items-center">
        <ul className="marquee-primary-list flex shrink-0 list-none items-center">
          {row.items.map((item) => (
            <li key={item.name} className={ITEM_CLASS}>
              <TechItemContent item={item} />
            </li>
          ))}
        </ul>

        {Array.from({ length: repeatCount - 1 }).map((_, copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden="true"
            className="marquee-copy flex shrink-0 items-center"
          >
            {row.items.map((item) => (
              <div key={item.name} className={ITEM_CLASS}>
                <TechItemContent item={item} />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="marquee-set marquee-duplicate-set flex shrink-0 items-center"
      >
        {duplicateItems.map((item, itemIndex) => (
          <div key={`${item.name}-${itemIndex}`} className={ITEM_CLASS}>
            <TechItemContent item={item} />
          </div>
        ))}
      </div>
    </>
  );
}

function AnimatedMarqueeRow({
  row,
  isInView,
  smoothDirection,
}: {
  row: TechStackRow;
  isInView: boolean;
  smoothDirection: MotionValue<number>;
}) {
  const setRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(2800);
  const isMobileRef = useRef(false);
  const baseX = useMotionValue(0);
  const hoverTarget = useMotionValue(1);
  const hoverScale = useSpring(hoverTarget, { stiffness: 260, damping: 28 });

  useEffect(() => {
    const updateMetrics = () => {
      if (setRef.current) {
        const measured = setRef.current.getBoundingClientRect().width;
        if (measured > 0) {
          setWidthRef.current = measured;
        }
      }
      isMobileRef.current = window.innerWidth < 768;
    };

    updateMetrics();
    const observer = new ResizeObserver(updateMetrics);
    if (setRef.current) {
      observer.observe(setRef.current);
    }
    window.addEventListener("resize", updateMetrics);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, []);

  useAnimationFrame((_, rawDelta) => {
    if (!isInView) return;
    const delta = Math.min(rawDelta, 64);
    const pxPerSecond = row.speed * (isMobileRef.current ? 0.8 : 1);
    const percentPerSecond = (50 * pxPerSecond) / setWidthRef.current;
    const step =
      row.direction *
      smoothDirection.get() *
      percentPerSecond *
      hoverScale.get() *
      (delta / 1000);
    baseX.set(baseX.get() + step);
  });

  const transform = useTransform(
    baseX,
    (value) => `translate3d(${wrapPercentage(value)}%, 0, 0)`
  );

  return (
    <div
      className="flex h-12 items-center overflow-hidden sm:h-14"
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" &&
          window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
          hoverTarget.set(0);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          hoverTarget.set(1);
        }
      }}
    >
      <motion.div
        style={{ transform }}
        className="marquee-track flex w-max items-center"
      >
        <RowSets row={row} setRef={setRef} />
      </motion.div>
    </div>
  );
}

function AnimatedTechMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0 });
  const { scrollY } = useScroll();
  const lastScrollYRef = useRef<number | null>(null);
  const accumulatedScrollRef = useRef(0);
  const pendingSignRef = useRef<1 | -1>(1);
  const activeDirectionRef = useRef<1 | -1>(1);

  const targetDirection = useMotionValue(1);
  const smoothDirection = useSpring(targetDirection, {
    stiffness: 30,
    damping: 16,
    mass: 1,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (lastScrollYRef.current === null) {
      lastScrollYRef.current = latest;
      return;
    }

    const diff = latest - lastScrollYRef.current;
    lastScrollYRef.current = latest;
    if (diff === 0) return;

    const stepSign: 1 | -1 = diff > 0 ? 1 : -1;
    if (stepSign === activeDirectionRef.current) {
      accumulatedScrollRef.current = 0;
      pendingSignRef.current = stepSign;
      return;
    }

    if (pendingSignRef.current !== stepSign) {
      pendingSignRef.current = stepSign;
      accumulatedScrollRef.current = 0;
    }

    accumulatedScrollRef.current += Math.abs(diff);
    if (accumulatedScrollRef.current >= 80) {
      activeDirectionRef.current = stepSign;
      targetDirection.set(stepSign);
      accumulatedScrollRef.current = 0;
    }
  });

  return (
    <section
      ref={sectionRef}
      className="tech-section relative flex w-full flex-col overflow-x-clip bg-[#0f0f0f] pt-24 text-[#f4f3f0]"
    >
      <SectionHeader animate={true} />

      <div className="tech-rows-wrapper flex w-full flex-1 flex-col justify-center">
        {TECH_STACK_ROWS.map((row) => (
          <AnimatedMarqueeRow
            key={row.id}
            row={row}
            isInView={isInView}
            smoothDirection={smoothDirection}
          />
        ))}
      </div>
    </section>
  );
}

function StaticReducedTechMarquee() {
  return (
    <section className="tech-section relative flex w-full flex-col overflow-x-clip bg-[#0f0f0f] pt-24 text-[#f4f3f0]">
      <SectionHeader animate={false} />

      <div className="tech-rows-wrapper flex w-full flex-1 flex-col justify-center">
        {TECH_STACK_ROWS.map((row) => (
          <div key={row.id} className="overflow-hidden">
            <div className="marquee-track flex w-full">
              <RowSets row={row} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function TechMarquee() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getClientReducedMotion,
    getServerReducedMotion
  );

  if (prefersReducedMotion) {
    return <StaticReducedTechMarquee />;
  }

  return <AnimatedTechMarquee />;
}
