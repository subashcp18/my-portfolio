"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import RevealLine from "@/components/RevealLine";
import { useIntroReady } from "@/lib/intro";

const POP_SPRING = { type: "spring", stiffness: 260, damping: 18 } as const;

export default function Hero() {
  const ready = useIntroReady();
  const prefersReduced = useReducedMotion();
  const shown = Boolean(prefersReduced || ready);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full select-none overflow-hidden bg-[#f4f3f0]"
    >
      <div className="relative z-10 flex min-h-[100svh] w-full flex-col justify-between px-6 pb-8 pt-24 md:px-12 lg:px-16">
        <div className="h-4 w-full sm:h-8" />

        <div className="relative my-auto flex w-full flex-col items-center justify-center py-6 sm:py-8">
          <h1 className="font-display relative flex flex-col items-center text-center text-[clamp(2.65rem,11vw,174px)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[#111111] sm:text-[clamp(3.25rem,12vw,174px)]">
            <span className="relative inline-flex items-center justify-center">
              <motion.span
                initial={{ scale: 0, rotate: -45, opacity: 0 }}
                animate={
                  shown
                    ? { scale: 1, rotate: -12, opacity: 1 }
                    : { scale: 0, rotate: -45, opacity: 0 }
                }
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { ...POP_SPRING, delay: 0.9 }
                }
                className="pointer-events-none absolute -left-10 -top-4 h-10 w-10 drop-shadow-xl sm:-left-16 sm:-top-6 sm:h-16 sm:w-16 md:-left-24 md:-top-10 md:h-24 md:w-24 lg:-left-28 lg:h-28 lg:w-28"
              >
                <motion.span
                  animate={
                    prefersReduced
                      ? { y: 0, rotate: -12 }
                      : { y: [-3, 3, -3], rotate: [-12, -8, -12] }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { repeat: Infinity, duration: 4, ease: "easeInOut" }
                  }
                  className="relative block h-full w-full"
                >
                  <Image
                    src="/images/chrome-star.png"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 64px, 112px"
                    className="object-contain"
                    priority
                  />
                </motion.span>
              </motion.span>

              <RevealLine>SOFTWARE</RevealLine>
            </span>

            <span className="relative inline-flex items-center justify-center">
              <RevealLine delay={0.12}>DEVELOPER</RevealLine>

              <motion.span
                initial={{ scale: 0, rotate: 45, opacity: 0 }}
                animate={
                  shown
                    ? { scale: 1, rotate: 14, opacity: 1 }
                    : { scale: 0, rotate: 45, opacity: 0 }
                }
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { ...POP_SPRING, delay: 1.2 }
                }
                className="pointer-events-none absolute -bottom-3 -right-8 h-9 w-9 drop-shadow-xl sm:-bottom-6 sm:-right-14 sm:h-14 sm:w-14 md:-bottom-8 md:-right-20 md:h-20 md:w-20 lg:-right-24 lg:h-24 lg:w-24"
              >
                <motion.span
                  animate={
                    prefersReduced
                      ? { y: 0, rotate: 14 }
                      : { y: [3, -3, 3], rotate: [14, 18, 14] }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { repeat: Infinity, duration: 3.6, ease: "easeInOut" }
                  }
                  className="relative block h-full w-full"
                >
                  <Image
                    src="/images/chrome-lightning.png"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 56px, 96px"
                    className="object-contain"
                    priority
                  />
                </motion.span>
              </motion.span>
            </span>
          </h1>
        </div>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto_1fr] items-end gap-2 pt-4 sm:gap-4">
          <div className="flex justify-start">
            <RevealLine delay={0.6}>
              <span className="text-[22px] font-semibold leading-none tracking-[-0.02em] text-[#111111] sm:text-[40px] md:text-[48px] lg:text-[58px]">
                ©2026
              </span>
            </RevealLine>
          </div>

          <div className="flex justify-center">
            <div
              id="hero-card-origin"
              className="pointer-events-none relative h-36 w-28 rounded-xl opacity-0 motion-reduce:opacity-100 sm:h-44 sm:w-36 md:h-52 md:w-44 lg:h-56 lg:w-48"
            >
              <div className="hidden h-full w-full overflow-hidden rounded-xl bg-[#161616] shadow-2xl motion-reduce:block">
                <Image
                  src="/avatar-dark.webp"
                  alt="Hero portrait"
                  fill
                  sizes="(max-width: 768px) 144px, 192px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end text-right">
            <RevealLine delay={0.7}>
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-800 sm:text-sm">
                /DEVELOPING SINCE 2023
              </span>
            </RevealLine>
          </div>
        </div>
      </div>
    </section>
  );
}
