"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const MANIFESTO_TEXT =
  "From ideas to real-world solutions. Thoughtfully built digital experiences, intuitive applications, and connected technologies, driven by curiosity, clean code, and a passion for making things work.";

const FILL_THRESHOLD = 0.75;
const OVERLAP = 3.5;

export default function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    let rafId: number | null = null;

    const fitText = () => {
      const box = contentRef.current;
      const paragraph = textRef.current;
      if (!box || !paragraph) return;

      paragraph.style.fontSize = "";

      if (window.innerWidth >= 768) return;

      const maxHeight = box.clientHeight - 32;
      if (maxHeight <= 0) return;

      let currentSize = parseFloat(window.getComputedStyle(paragraph).fontSize);
      const minSize = 24;

      while (paragraph.scrollHeight > maxHeight && currentSize > minSize) {
        currentSize = Math.max(minSize, currentSize - 1);
        paragraph.style.fontSize = `${currentSize}px`;
      }
    };

    const scheduleFit = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        fitText();
      });
    };

    scheduleFit();

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleFit).catch(() => {});
    }

    const vv = window.visualViewport;
    window.addEventListener("resize", scheduleFit);
    window.addEventListener("orientationchange", scheduleFit);
    vv?.addEventListener("resize", scheduleFit);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", scheduleFit);
      window.removeEventListener("orientationchange", scheduleFit);
      vv?.removeEventListener("resize", scheduleFit);
    };
  }, []);

  const words = MANIFESTO_TEXT.split(" ");

  return (
    <section
      ref={containerRef}
      className="relative h-[150vh] bg-[#f4f3f0]"
    >
      <div className="manifesto-stage sticky top-0 w-full overflow-hidden bg-[#f4f3f0]">
        <div
          ref={contentRef}
          className="manifesto-stage-content absolute inset-x-0 top-0 flex w-full items-center justify-center px-6 md:px-16"
        >
          <div className="mx-auto w-full max-w-4xl">
            <p
              ref={textRef}
              className="select-none text-left text-[clamp(1.75rem,7.5vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.01em] [text-wrap:pretty] md:text-center md:text-3xl md:leading-[1.4] md:tracking-tight lg:text-4xl"
            >
              {words.map((word, index) => {
                const start = (index / words.length) * FILL_THRESHOLD;
                const end = start + (OVERLAP / words.length) * FILL_THRESHOLD;

                return (
                  <span key={index}>
                    <WordItem
                      progress={scrollYProgress}
                      range={[start, Math.min(end, FILL_THRESHOLD)]}
                      word={word}
                    />
                    {index < words.length - 1 ? " " : ""}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WordItem({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const smoothProgress = useTransform(progress, range, [0, 1]);
  const opacity = useTransform(smoothProgress, [0, 1], [0.3, 1]);
  const color = useTransform(smoothProgress, [0, 1], ["#c4c4c8", "#121212"]);

  return (
    <motion.span
      style={{
        opacity,
        color,
      }}
      className="inline"
    >
      {word}
    </motion.span>
  );
}
