"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  easeInOut,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectEntry } from "@/data/projects";
import type { ProjectLayoutItem } from "@/lib/projectsLayout";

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

function subscribeIsDesktop(callback: () => void) {
  const mediaQuery = window.matchMedia("(min-width: 1024px)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getClientIsDesktop(): boolean {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getServerIsDesktop(): boolean {
  return false;
}

export default function ProjectCard({
  project,
  layout,
  index,
}: {
  project: ProjectEntry;
  layout: ProjectLayoutItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getClientReducedMotion,
    getServerReducedMotion
  );
  const isDesktop = useSyncExternalStore(
    subscribeIsDesktop,
    getClientIsDesktop,
    getServerIsDesktop
  );

  const { scrollYProgress: entranceProgress } = useScroll({
    target: cardRef,
    offset: isDesktop
      ? ["start end", "start 0.35"]
      : ["start end", "start 0.45"],
  });

  const smoothEntrance = useSpring(entranceProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const { scrollYProgress: parallaxProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const smoothParallax = useSpring(parallaxProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const desktopSide = layout.side;
  const listSide = index % 2 === 0 ? 1 : -1;
  const activeSide = isDesktop ? desktopSide : listSide;
  const maxDeg = isDesktop ? 4 : 2;
  const offsetVw = isDesktop ? 4 : 5;
  const yStart = isDesktop ? 48 : 24;

  const rotate = useTransform(
    smoothEntrance,
    [0, 1],
    [activeSide * maxDeg, 0],
    { ease: easeInOut }
  );

  const x = useTransform(
    smoothEntrance,
    [0, 1],
    [`${-activeSide * offsetVw}vw`, "0vw"],
    { ease: easeInOut }
  );

  const y = useTransform(smoothEntrance, [0, 1], [yStart, 0], {
    ease: easeInOut,
  });
  const parallaxY = useTransform(smoothParallax, [0, 1], ["-7%", "7%"]);

  useEffect(() => {
    const el = linkRef.current;
    if (!el) return;
    if (!window.matchMedia("(hover: none)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const target = entry.target as HTMLElement;
          target.dataset.active = entry.isIntersecting ? "true" : "false";
        });
      },
      {
        rootMargin: "-30% 0px -30% 0px",
        threshold: 0.2,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const codeLabel = `PRJ ${String(index + 1).padStart(3, "0")}`;
  const desktopWidthVw = Math.round((layout.colSpan / 12) * 100);
  const imageSizes = `(min-width:1024px) ${desktopWidthVw}vw, 100vw`;

  return (
    <motion.div
      ref={cardRef}
      style={prefersReduced ? undefined : { rotate, x, y }}
      className={prefersReduced ? "w-full" : "projects-tilt-wrap w-full"}
    >
      <Link
        ref={linkRef}
        href={`/projects/${project.slug}`}
        data-active="false"
        className="project-card relative block w-full overflow-hidden rounded-[14px] bg-[#141414] [isolation:isolate]"
      >
        <motion.div
          style={prefersReduced ? undefined : { y: parallaxY }}
          className={
            prefersReduced
              ? "pointer-events-none absolute inset-0"
              : "projects-parallax-wrap pointer-events-none absolute inset-0"
          }
        >
          <div className="project-card-overscan relative h-full w-full scale-[1.18]">
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                fill
                loading="lazy"
                quality={80}
                sizes={imageSizes}
                className="project-card-media object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="project-card-media relative h-full w-full bg-[linear-gradient(160deg,#1a1a1a_0%,#0d0d0d_100%)]"
              >
                <span className="absolute bottom-[10%] left-[8%] max-w-[85%] font-sans text-[clamp(2rem,5vw,4rem)] font-normal leading-none tracking-[-0.02em] text-[rgba(255,255,255,0.08)]">
                  {project.title}
                </span>
              </div>
            )}
          </div>
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.55),transparent_40%)]"
        />

        <div className="projects-mono pointer-events-none absolute left-4 top-4 text-[12px] uppercase leading-[1.15] tracking-[0.04em] text-[#f4f3f0] [text-shadow:0_1px_12px_rgba(0,0,0,0.45)] sm:left-6 sm:top-6">
          <span className="block">{codeLabel}</span>
          <span className="block">{project.year}</span>
        </div>

        <span
          aria-hidden="true"
          className="project-card-badge pointer-events-none absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f3f0] text-[#0f0f0f] sm:right-6 sm:top-6 lg:h-10 lg:w-10"
        >
          <ArrowUpRight className="project-card-arrow h-[18px] w-[18px]" />
        </span>

        <div className="pointer-events-none absolute bottom-4 left-4 right-4 [text-shadow:0_1px_12px_rgba(0,0,0,0.45)] sm:bottom-6 sm:left-6 sm:right-6">
          <h2 className="font-sans text-[1.375rem] font-normal leading-[1.1] text-[#f4f3f0] lg:text-[clamp(1.375rem,1.9vw,2rem)]">
            {project.title}
          </h2>
          <p className="projects-mono mt-2 text-[12px] uppercase leading-tight tracking-[0.06em] text-[rgba(244,243,240,0.8)]">
            {project.language.toUpperCase()} · {project.type.toUpperCase()}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
