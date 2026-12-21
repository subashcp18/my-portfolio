"use client";

import { useEffect, useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function ContactFooter({
  githubUrl,
  next,
}: {
  githubUrl: string;
  next?: { label: string; href: string };
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "start start"],
  });

  const dimOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.6], {
    clamp: true,
  });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const footer = footerRef.current;
    if (!wrapper || !footer) return;

    let lastHeight = -1;

    const syncHeight = () => {
      const nextHeight = Math.round(footer.getBoundingClientRect().height);
      if (nextHeight > 0 && nextHeight !== lastHeight) {
        lastHeight = nextHeight;
        wrapper.style.setProperty("--footer-h", `${nextHeight}px`);
      }
    };

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="contact-footer-wrapper relative w-full">
      <Contact dimOpacity={dimOpacity} />
      <Footer footerRef={footerRef} githubUrl={githubUrl} next={next} />
    </div>
  );
}
