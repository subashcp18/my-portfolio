"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTime,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { CAPABILITIES, type Capability } from "@/data/capabilities";

function subscribeDesktop(callback: () => void) {
  const mediaQuery = window.matchMedia("(min-width: 1024px)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getClientDesktop(): boolean {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getServerDesktop(): boolean {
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

function subscribeViewportWidth(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getClientViewportWidth(): number {
  return window.innerWidth;
}

function getServerViewportWidth(): number {
  return 1280;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeBackgroundSigmoid(t: number): number {
  const k = 18;
  const mid = 0.57;
  const sigmoid = (x: number) => 1 / (1 + Math.exp(-k * (x - mid)));
  const s0 = sigmoid(0);
  const s1 = sigmoid(1);
  return Math.max(0, Math.min(1, (sigmoid(t) - s0) / (s1 - s0)));
}

function getSpreadMetrics(
  total: number,
  index: number,
  visualIndex: number
) {
  if (total === 4) {
    const fanRotations = [-16, -7, 7, 16];
    const initialRotations = [-5, -2, 2, 5];
    const movementFinishes = [0.64, 0.59, 0.54, 0.49];
    const flipFinishes = [0.99, 0.94, 0.88, 0.82];
    return {
      fanRotation: fanRotations[visualIndex],
      initialRotation: initialRotations[visualIndex],
      movementFinish: movementFinishes[index],
      flipFinish: flipFinishes[index],
    };
  }

  const ratio =
    total > 1 ? (visualIndex - (total - 1) / 2) / ((total - 1) / 2) : 0;
  const step = total > 1 ? index / (total - 1) : 0;
  return {
    fanRotation: Math.round(ratio * 16),
    initialRotation: Math.round(ratio * 5),
    movementFinish: 0.64 - step * 0.15,
    flipFinish: 0.99 - step * 0.17,
  };
}

function CapabilityFrontFace({
  capability,
  className = "",
}: {
  capability: Capability;
  className?: string;
}) {
  return (
    <div
      style={{
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
      className={`relative h-full w-full overflow-hidden rounded-[16px] border border-[rgba(255,255,255,0.10)] bg-[#0a0a0a] ${className}`}
    >
      {capability.frontImage ? (
        <Image
          src={capability.frontImage}
          alt=""
          fill
          loading="lazy"
          sizes="(min-width:1024px) 22vw, (min-width:768px) 44vw, 90vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-[14px] flex items-center justify-center rounded-[14px] border border-[rgba(255,255,255,0.14)]">
          <span className="font-display select-none text-[clamp(4rem,8vw,7rem)] font-black leading-none text-[rgba(255,255,255,0.08)]">
            {capability.index}
          </span>
        </div>
      )}
    </div>
  );
}

function CapabilityBackFace({
  capability,
  isPinned,
  className = "",
}: {
  capability: Capability;
  isPinned: boolean;
  className?: string;
}) {
  const isDense = capability.items.length > 6;
  const rowPaddingClass = isPinned
    ? isDense
      ? "py-2"
      : "py-2 xl:py-[10px]"
    : isDense
      ? "py-2"
      : "py-[10px]";

  return (
    <div
      style={{
        transform: "rotateY(180deg)",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
      className={`flex h-full w-full flex-col rounded-[24px] border border-[rgba(255,255,255,0.10)] bg-[#1b1b1b] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] md:p-8 ${className}`}
    >
      <span className="font-sans text-[12px] uppercase tracking-[0.16em] text-[#9a9993]">
        {capability.index}
      </span>

      <span className="mt-3 font-display block text-[clamp(1.5rem,2.2vw,2.25rem)] font-extrabold leading-none text-[#f4f3f0]">
        {capability.title}
      </span>

      <div role="list" className="mt-5 flex flex-1 flex-col justify-start">
        {capability.items.map((item) => (
          <div
            key={item}
            role="listitem"
            className={`border-b border-[rgba(255,255,255,0.10)] font-sans text-[15px] leading-[1.35] text-[#f4f3f0] last:border-b-0 ${rowPaddingClass}`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function PinnedCapabilityCard({
  capability,
  index,
  total,
  progress,
  cardWidth,
  gap,
}: {
  capability: Capability;
  index: number;
  total: number;
  progress: MotionValue<number>;
  cardWidth: number;
  gap: number;
}) {
  const visualIndex = total - 1 - index;
  const finalX = (visualIndex - (total - 1) / 2) * (cardWidth + gap);
  const { fanRotation, initialRotation, movementFinish, flipFinish } =
    getSpreadMetrics(total, index, visualIndex);

  const x = useTransform(
    progress,
    [0, 0.06, 0.14, movementFinish * 0.72, movementFinish],
    [0, 0, 0, finalX * 0.85, finalX]
  );

  const rotate = useTransform(
    progress,
    [
      0,
      0.07,
      0.14,
      movementFinish * 0.62,
      movementFinish * 0.88,
      movementFinish,
    ],
    [
      0,
      initialRotation,
      fanRotation,
      fanRotation * 0.75,
      fanRotation * 0.2,
      0,
    ]
  );

  const rotateY = useTransform(progress, [0.01, flipFinish], [0, 180], {
    clamp: true,
  });

  const time = useTime();

  const floatY = useTransform(time, (latest) => {
    const scroll = progress.get();
    if (scroll <= 0.14) return 0;

    const activation = Math.max(0, Math.min(1, (scroll - 0.14) / 0.38));
    const amplitude = activation * 14;
    return Math.sin(latest / 650 + visualIndex * 0.8) * amplitude;
  });

  return (
    <motion.div
      style={{
        x,
        rotate,
        zIndex: 20 + visualIndex,
        position: "absolute",
        left: "50%",
        top: "50%",
        translateX: "-50%",
        translateY: "-50%",
        perspective: 1400,
      }}
      className="will-change-transform"
    >
      <div
        className="relative aspect-[3/4] min-h-[440px] xl:min-h-[430px]"
        style={{ width: cardWidth }}
      >
        <motion.div style={{ y: floatY }} className="relative h-full w-full">
          <motion.div
            style={{
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative h-full w-full"
          >
            <CapabilityFrontFace
              capability={capability}
              className="absolute inset-0 shadow-2xl"
            />
            <CapabilityBackFace
              capability={capability}
              isPinned={true}
              className="absolute inset-0 shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function PinnedCapabilitiesDeck() {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportWidth = useSyncExternalStore(
    subscribeViewportWidth,
    getClientViewportWidth,
    getServerViewportWidth
  );

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end 82%"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.5,
  });

  const total = CAPABILITIES.length;
  const horizontalInset = viewportWidth < 1280 ? 96 : 128;
  const containerWidth = Math.min(viewportWidth - horizontalInset, 1440);
  const gap = viewportWidth < 1280 ? 20 : 32;
  const cardWidth = Math.min(
    310,
    (containerWidth - gap * Math.max(total - 1, 1)) / Math.max(total, 1)
  );
  const cardHeightPx = Math.max(
    Math.round((cardWidth * 4) / 3),
    viewportWidth < 1280 ? 435 : 420
  );

  return (
    <div
      ref={trackRef}
      style={
        {
          "--card-h": `${cardHeightPx}px`,
          "--stage-h": "max(560px, calc(var(--card-h) + 96px))",
          height: "calc(250svh + var(--stage-h))",
        } as CSSProperties
      }
      className="relative mt-12 md:mt-16"
    >
      <div
        style={{ top: "calc((100svh - var(--stage-h)) / 2)" }}
        className="sticky flex h-[var(--stage-h)] w-full items-center justify-center overflow-x-clip"
      >
        <div className="relative h-full w-full">
          {CAPABILITIES.map((capability, index) => (
            <PinnedCapabilityCard
              key={capability.id}
              capability={capability}
              index={index}
              total={total}
              progress={progress}
              cardWidth={cardWidth}
              gap={gap}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StackedCapabilityCard({
  capability,
  index,
  animateEntrance,
  setCardRef,
}: {
  capability: Capability;
  index: number;
  animateEntrance: boolean;
  setCardRef: (el: HTMLDivElement | null) => void;
}) {
  const card = (
    <div
      ref={setCardRef}
      data-flipped="false"
      data-col={index % 2}
      className="capability-stacked-card w-full"
    >
      <div className="capability-stacked-inner grid aspect-[3/4] min-h-[420px] w-full">
        <CapabilityFrontFace
          capability={capability}
          className="col-start-1 row-start-1 min-h-[420px] shadow-xl"
        />
        <CapabilityBackFace
          capability={capability}
          isPinned={false}
          className="col-start-1 row-start-1 min-h-[420px] shadow-xl"
        />
      </div>
    </div>
  );

  if (!animateEntrance) {
    return card;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.08,
      }}
    >
      {card}
    </motion.div>
  );
}

function StackedCapabilitiesGrid({
  animateEntrance,
}: {
  animateEntrance: boolean;
}) {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cards = cardRefs.current.filter(
      (node): node is HTMLDivElement => node !== null
    );
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const card = entry.target as HTMLElement;
          const flipped =
            entry.isIntersecting || entry.boundingClientRect.top < 0;
          card.dataset.flipped = flipped ? "true" : "false";
        });
      },
      {
        rootMargin: "0px 0px -35% 0px",
        threshold: 0.5,
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto mt-12 grid w-full max-w-[1400px] grid-cols-1 gap-5 px-5 md:mt-16 md:grid-cols-2 md:gap-6 md:px-10">
      {CAPABILITIES.map((capability, index) => (
        <StackedCapabilityCard
          key={capability.id}
          capability={capability}
          index={index}
          animateEntrance={animateEntrance}
          setCardRef={(el) => {
            cardRefs.current[index] = el;
          }}
        />
      ))}
    </div>
  );
}

function AnimatedCapabilities({ isDesktop }: { isDesktop: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const bgScroll = useScroll({
    target: sectionRef,
    offset: ["start start", "50vh start"],
  });

  const bgOpacity = useTransform(bgScroll.scrollYProgress, easeBackgroundSigmoid);

  const headingColor = useTransform(
    bgScroll.scrollYProgress,
    [0.54, 0.62],
    ["#0f0f0f", "#f4f3f0"]
  );

  const labelColor = useTransform(
    bgScroll.scrollYProgress,
    [0.54, 0.62],
    ["rgba(15, 15, 15, 0.6)", "rgba(244, 243, 240, 0.6)"]
  );

  const paragraphColor = useTransform(
    bgScroll.scrollYProgress,
    [0.54, 0.62],
    ["rgba(15, 15, 15, 0.7)", "rgba(244, 243, 240, 0.7)"]
  );

  const headerScroll = useScroll({
    target: headerRef,
    offset: ["start 85%", "start 35%"],
  });

  const smoothHeaderProgress = useSpring(headerScroll.scrollYProgress, {
    stiffness: 80,
    damping: 28,
    mass: 0.5,
    restDelta: 0.001,
  });

  const titleX = useTransform(smoothHeaderProgress, [0, 1], ["8vw", "0vw"], {
    ease: easeOutCubic,
  });

  const titleOpacity = useTransform(smoothHeaderProgress, [0, 0.4], [0, 1], {
    clamp: true,
  });

  const detailOpacity = useTransform(smoothHeaderProgress, [0.6, 1], [0, 1], {
    clamp: true,
  });

  const detailY = useTransform(smoothHeaderProgress, [0.6, 1], [16, 0], {
    clamp: true,
  });

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative w-full bg-[#f4f3f0] px-3 pt-20 pb-0 md:px-5 md:pt-28 md:pb-0 lg:px-6"
    >
      <motion.div
        aria-hidden="true"
        style={{ opacity: bgOpacity, willChange: "opacity" }}
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-[2px] z-0 bg-[#0f0f0f]"
      />

      <div className="relative z-10">
        <div
          ref={headerRef}
          className="mx-auto w-full max-w-[1400px] overflow-x-clip px-5 pb-4 md:px-10"
        >
          <motion.p
            style={{ opacity: detailOpacity, y: detailY, color: labelColor }}
            className="font-sans text-xs font-medium uppercase tracking-[0.35em]"
          >
            (What I do)
          </motion.p>
          <motion.h2
            style={{
              x: titleX,
              opacity: titleOpacity,
              color: headingColor,
              willChange: "transform",
            }}
            className="mt-4 font-sans text-[clamp(4rem,15vw,14rem)] font-semibold leading-none tracking-tight"
          >
            What I Do
          </motion.h2>
          <motion.p
            style={{ opacity: detailOpacity, y: detailY, color: paragraphColor }}
            className="mt-8 max-w-[460px] font-sans text-[17px] leading-relaxed"
          >
            Four disciplines, one builder. Flip a card to see what is inside.
          </motion.p>
        </div>

        {isDesktop ? (
          <PinnedCapabilitiesDeck />
        ) : (
          <StackedCapabilitiesGrid animateEntrance={true} />
        )}
      </div>
    </section>
  );
}

function StaticReducedCapabilities() {
  return (
    <section
      id="capabilities"
      className="relative w-full bg-[#0f0f0f] px-3 pt-20 pb-0 text-[#f4f3f0] md:px-5 md:pt-28 md:pb-0 lg:px-6"
    >
      <div className="relative z-10">
        <div className="mx-auto w-full max-w-[1400px] px-5 pb-4 md:px-10">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.35em] text-[rgba(244,243,240,0.6)]">
            (What I do)
          </p>
          <h2 className="mt-4 font-sans text-[clamp(4rem,15vw,14rem)] font-semibold leading-none tracking-tight text-[#f4f3f0]">
            What I Do
          </h2>
          <p className="mt-8 max-w-[460px] font-sans text-[17px] leading-relaxed text-[rgba(244,243,240,0.7)]">
            Four disciplines, one builder. Flip a card to see what is inside.
          </p>
        </div>

        <StackedCapabilitiesGrid animateEntrance={false} />
      </div>
    </section>
  );
}

export default function Capabilities() {
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getClientDesktop,
    getServerDesktop
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getClientReducedMotion,
    getServerReducedMotion
  );

  if (prefersReducedMotion) {
    return <StaticReducedCapabilities />;
  }

  return <AnimatedCapabilities isDesktop={isDesktop} />;
}
