
"use client";

import { useEffect, useRef } from "react";
import Ballpit from "./Ballpit";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown } from "lucide-react";

const WORDS = ["Let's", "work", "together!"] as const;

export default function Contact({
  dimOpacity,
}: {
  dimOpacity: MotionValue<number>;
}) {
  const spacerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);

  const letterRefs = useRef<(HTMLSpanElement | null)[][]>(
    WORDS.map((word) => Array.from({ length: word.length }, () => null))
  );

  const prevPicksRef = useRef<number[]>(WORDS.map(() => -1));

  const prefersReduced = Boolean(useReducedMotion());
  const isInView = useInView(stageRef, { amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start start", "end start"],
  });

  const word0Scale = useTransform(scrollYProgress, [0, 1 / 3], [0, 1], {
    clamp: true,
  });

  const word1Scale = useTransform(scrollYProgress, [1 / 3, 2 / 3], [0, 1], {
    clamp: true,
  });

  const word2Scale = useTransform(scrollYProgress, [2 / 3, 1], [0, 1], {
    clamp: true,
  });

  const wordScales = [word0Scale, word1Scale, word2Scale];

  const hintOpacity = useTransform(scrollYProgress, [0.7, 0.95], [1, 0], {
    clamp: true,
  });

  // Continuous vertical character counter animation
  useEffect(() => {
    if (prefersReduced || !isInView) return;

    const flipRandomLetters = () => {
      WORDS.forEach((word, wordIndex) => {
        const eligibleIndices = word
          .split("")
          .map((char, index) => (char === "'" ? -1 : index))
          .filter(
            (index) =>
              index >= 0 &&
              index !== prevPicksRef.current[wordIndex]
          );

        if (!eligibleIndices.length) return;

        const chosenIndex =
          eligibleIndices[
          Math.floor(Math.random() * eligibleIndices.length)
          ];

        prevPicksRef.current[wordIndex] = chosenIndex;

        const element = letterRefs.current[wordIndex]?.[chosenIndex];

        if (!element) return;

        // Cancel any previous animation on this character
        element.getAnimations().forEach((animation) => animation.cancel());

        element.animate(
          [
            {
              transform: "translateY(0%)",
              opacity: 1,
            },
            {
              transform: "translateY(-100%)",
              opacity: 0,
            },
          ],
          {
            duration: 650,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            fill: "forwards",
          }
        );

        // Animate a duplicate character entering from below
        const incoming = element.nextElementSibling as HTMLElement | null;

        if (incoming) {
          incoming.animate(
            [
              {
                transform: "translateY(100%)",
                opacity: 0,
              },
              {
                transform: "translateY(0%)",
                opacity: 1,
              },
            ],
            {
              duration: 650,
              easing: "cubic-bezier(0.65, 0, 0.35, 1)",
              fill: "forwards",
            }
          );
        }
      });
    };

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const timeoutId = setTimeout(() => {
      flipRandomLetters();
      intervalId = setInterval(flipRandomLetters, 3200);
    }, 1200);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId !== null) clearInterval(intervalId);
    };
  }, [isInView, prefersReduced]);

  return (
    <div id="contact" className="contact-track relative w-full">
      <div
        ref={spacerRef}
        aria-hidden="true"
        className="contact-spacer pointer-events-none absolute inset-x-0 top-0"
      />

      <section
        ref={stageRef}
        className="contact-stage z-0 overflow-hidden bg-[#0f0f0f]"
      >

        {/* Ballpit background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Ballpit
            count={1000}
            colors={["#94a3b8"]}
            material="satin"
            gravity={0.42}
            drift={0}
            followCursor
            grab
            clickEffect="burst"
            minSize={0.3}
            maxSize={0.3}
            friction={0.9975}
            wallBounce={0.95}
            bounce={0.85}
            depth={0.5}
            cursorSize={0.4}
            lightColor="#ffffff"
            lightIntensity={1}
            exposure={1}
            shadows={0.6}
            intro dpr={undefined} style={undefined}          />
        </div>

        <div className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center px-6 pb-24 pt-16 sm:pb-28">
          <h2
            aria-label="Let's work together"
            className="max-w-[14ch] text-center font-display text-[clamp(2.75rem,9vw,9rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#f4f3f0] sm:max-w-[11ch]"
          >
            {WORDS.map((word, wordIndex) => (
              <span key={word}>
                <motion.span
                  aria-hidden="true"
                  initial={
                    prefersReduced
                      ? { y: 0, opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  animate={
                    isInView || prefersReduced
                      ? { y: 0, opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 1.1,
                    delay: wordIndex * 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative inline-block whitespace-nowrap"
                >
                  {word.split("").map((char, charIndex) => (
                    <span
                      key={`${wordIndex}-${charIndex}`}
                      className="relative inline-block overflow-hidden align-bottom"
                      style={{ verticalAlign: "bottom" }}
                    >
                      <span
                        ref={(el) => {
                          if (letterRefs.current[wordIndex]) {
                            letterRefs.current[wordIndex][charIndex] = el;
                          }
                        }}
                        className="inline-block"
                      >
                        {char}
                      </span>

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 inline-block"
                        style={{
                          transform: "translateY(100%)",
                          opacity: 0,
                        }}
                      >
                        {char}
                      </span>
                    </span>
                  ))}

                  <motion.span
                    aria-hidden="true"
                    style={{ scaleX: wordScales[wordIndex] }}
                    className="contact-word-underline pointer-events-none absolute left-0 right-0 origin-left bg-current"
                  />
                </motion.span>

                {wordIndex < WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: hintOpacity }}
          className="contact-hint pointer-events-none absolute left-1/2 z-10 flex h-[44px] -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#f4f3f0] px-6 font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-[#0f0f0f] sm:h-[52px] sm:text-[13px]"
        >
          <ArrowDown className="contact-hint-arrow h-3.5 w-3.5 shrink-0" strokeWidth={2} />
          <span>Continue to scroll</span>
          <ArrowDown className="contact-hint-arrow h-3.5 w-3.5 shrink-0" strokeWidth={2} />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="contact-dim pointer-events-none absolute inset-0 z-20 bg-black"
        />
      </section>
    </div>
  );
}
