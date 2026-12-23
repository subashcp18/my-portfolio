"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useIntroReady } from "@/lib/intro";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { getLenisInstance } from "@/components/SmoothScroll";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#services" },
  { label: "Projects", href: "#activity" },
  { label: "What I Do", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const introReady = useIntroReady();
  const [eventFinished, setEventFinished] = useState(false);
  const introFinished = introReady || eventFinished;
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleIntroComplete = () => {
      setEventFinished(true);
    };

    window.addEventListener("intro:complete", handleIntroComplete);

    return () => {
      window.removeEventListener("intro:complete", handleIntroComplete);
    };
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsOpen(false));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        navRef.current &&
        event.target instanceof Node &&
        !navRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);

    const target = document.querySelector<HTMLElement>(href);
    if (!target) {
      router.push(`/${href}`);
      return;
    }

    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(target);
      return;
    }

    target.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className="fixed top-7 left-0 right-0 z-[99999] flex justify-center px-4 pointer-events-none">
      <motion.nav
        ref={navRef}
        initial={introFinished ? false : { y: -15, opacity: 0 }}
        animate={{
          y: introFinished ? 0 : -15,
          opacity: introFinished ? 1 : 0,
          height: isOpen ? "auto" : 58,
        }}
        transition={{
          height: {
            type: "spring",
            stiffness: 140,
            damping: 25,
            mass: 0.8,
          },
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          pointerEvents: introFinished ? "auto" : "none",
        }}
        className="pointer-events-auto w-full max-w-[320px] overflow-hidden rounded-[20px] bg-[#111111] text-[#f8f7f4] shadow-2xl"
      >
        <div className="flex h-[58px] shrink-0 items-center justify-between px-4">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#hero");
            }}
            className="inline-flex min-h-[44px] items-center text-[21px] font-semibold tracking-tight lg:min-h-0"
          >
            Subash
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="navbar-toggle grid h-[44px] w-[46px] place-items-center rounded-[8px] bg-[#f8f7f4] text-[#111111] lg:h-[35px] lg:w-[45px]"
          >
            <span
              aria-hidden="true"
              data-open={isOpen ? "true" : "false"}
              className="navbar-icon-close col-start-1 row-start-1 flex items-center justify-center"
            >
              <X size={21} strokeWidth={2.3} />
            </span>

            <span
              aria-hidden="true"
              data-open={isOpen ? "true" : "false"}
              className="navbar-dots navbar-icon-dots col-start-1 row-start-1"
            >
              <span className="navbar-dot" />
              <span className="navbar-dot" />
              <span className="navbar-dot" />
            </span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col items-start gap-2 px-4 pb-4 pt-1"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.button
                  key={link.label}
                  type="button"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.025,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => handleLinkClick(link.href)}
                  className="navbar-menu-link group flex min-h-[44px] items-center rounded-[10px] bg-[#f8f7f4] px-4 py-[9px] text-left text-[15px] font-medium leading-tight text-[#111111] lg:min-h-0"
                >
                  <span className="navbar-menu-label block">
                    {link.label}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
