"use client";

import { motion, type MotionValue } from "framer-motion";
import Image from "next/image";

type Props = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  width: MotionValue<number>;
  height: MotionValue<number>;
  rotateY: MotionValue<number>;
};

export default function ScrollFlipCard({
  x,
  y,
  width,
  height,
  rotateY,
}: Props) {
  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        x,
        y,
        width,
        height,
        zIndex: 50,
        perspective: 1000,
        pointerEvents: "none",
      }}
      className="will-change-transform"
    >
      <motion.div
        style={{
          width: "100%",
          height: "100%",
          rotateY,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className="relative will-change-transform"
      >
        <div
          className="absolute inset-0 overflow-hidden rounded-xl bg-[#161616] shadow-2xl"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <Image
            src="/avatar-dark.webp"
            alt="Hero portrait"
            fill
            sizes="(max-width: 768px) 144px, 340px"
            className="object-cover"
            priority
          />
        </div>

        <div
          className="absolute inset-0 overflow-hidden rounded-xl bg-[#161616] shadow-2xl"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <Image
            src="/avatar-red.webp"
            alt="Portrait with red lighting"
            fill
            sizes="(max-width: 768px) 144px, 340px"
            className="object-cover"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      </motion.div>
    </motion.div>
  );
}
