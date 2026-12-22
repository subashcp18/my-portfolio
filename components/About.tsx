"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-[100svh] w-full items-end bg-[#f4f3f0] px-6 pb-12 pt-24 sm:pt-32 md:px-12 lg:px-16 lg:pb-16 lg:pt-48"
    >
      <div className="mx-auto w-full">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-0">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-full flex-col justify-between gap-6 lg:col-span-3 lg:col-start-2"
          >
            <h2 className="text-5xl font-bold tracking-tight text-[#111111] md:text-6xl lg:text-7xl">
              Hey!
            </h2>

            <p className="max-w-sm text-base font-bold leading-relaxed text-neutral-900 md:text-lg">
              I&apos;m Subash, a software developer based in India, passionate about building meaningful digital experiences and turning ideas into reality.
            </p>
          </motion.div>

          <div className="flex items-center justify-center lg:col-span-4">
            <div
              id="about-card-destination"
              className="relative aspect-[4/5] w-full max-w-[min(420px,calc(100vw-48px))] rounded-xl"
            >
              <div className="hidden h-full w-full overflow-hidden rounded-xl bg-[#161616] shadow-2xl motion-reduce:block">
                <Image
                  src="/avatar-red.webp"
                  alt="Portrait with red lighting"
                  fill
                  sizes="(max-width: 768px) 340px, 420px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="flex flex-col justify-end space-y-6 lg:col-span-3"
          >
            <div className="space-y-4 text-[18px] font-normal leading-[25.2px] tracking-[-0.702px] text-neutral-800">
              <p>
                I&apos;m a software developer and freelancer who enjoys building intuitive applications and solving real-world problems. My work revolves around creating clean interfaces, smooth user experiences, and well-structured solutions.
              </p>

              <p>
                My journey spans mobile and web development, freelance projects, and exploring the world of IoT. I enjoy experimenting with hardware, connecting devices, and bringing ideas to life through technology. I&apos;m always curious to learn, explore new possibilities, and build things that make a difference.
              </p>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-neutral-900 px-5 py-2.5 text-sm font-semibold shadow-sm transition-all duration-200 hover:bg-neutral-900 hover:text-white active:scale-95 lg:min-h-0"
              >
                <span>Get Started</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
