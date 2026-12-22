"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
  type RefObject,
} from "react";
import { ArrowUp, Check } from "lucide-react";
import { getLenisInstance } from "@/components/SmoothScroll";
import NextPage from "@/components/NextPage";

const CONTACT_EMAIL = "subashtechmaverick@gmail.com";

const NAVIGATE_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#services" },
  { label: "Projects", href: "#activity" },
  { label: "What I do", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
] as const;

function subscribeNoop() {
  return () => {};
}

function getClientClipboard(): boolean {
  return typeof navigator !== "undefined" && Boolean(navigator.clipboard);
}

function getServerClipboard(): boolean {
  return false;
}

export default function Footer({
  footerRef,
  githubUrl,
  next,
}: {
  footerRef: RefObject<HTMLElement | null>;
  githubUrl: string;
  next?: { label: string; href: string };
}) {
  const canCopy = useSyncExternalStore(
    subscribeNoop,
    getClientClipboard,
    getServerClipboard
  );
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const elsewhereLinks = [
    { label: "GitHub", href: githubUrl },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/subash-u-0b3949296",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/5ubash_23?avpt=MTB0d3dkc29yc2tydg==",
    },
  ];

  const handleAnchorClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    event.preventDefault();

    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(target);
      return;
    }

    target.scrollIntoView({ behavior: "smooth" });
  };

  const handleBackToTop = () => {
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.6,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
      return;
    }

    window.scrollTo({ top: 0 });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="site-footer relative z-10 flex w-full flex-col justify-between bg-[#ffffff] text-[#0f0f0f]"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between gap-12 px-6 pb-12 pt-28 md:px-12 lg:px-16 lg:pb-16 lg:pt-32">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 flex flex-col gap-10 lg:order-1 lg:col-span-7 lg:grid lg:grid-cols-3 lg:gap-8">
            <div>
              <p className="font-sans text-[15px] font-medium text-[#0f0f0f]">
                Subash
              </p>
              <p className="mt-1 font-sans text-[15px] leading-relaxed text-[rgba(15,15,15,0.75)]">
                Software Developer &amp; IoT Builder
              </p>
              <p className="mt-1 font-sans text-[15px] leading-relaxed text-[rgba(15,15,15,0.75)]">
                Chennai, Tamil Nadu, India
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-x-6 gap-y-10 min-[340px]:grid-cols-2 lg:col-span-2 lg:grid-cols-2 lg:gap-8">
              <nav aria-label="Navigate" className="text-left">
                <p className="font-sans text-xs uppercase leading-none tracking-[0.16em] text-[rgba(15,15,15,0.6)]">
                  Navigate
                </p>
                <ul className="mt-4 flex flex-col gap-1 lg:gap-2.5">
                  {NAVIGATE_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(event) => handleAnchorClick(event, link.href)}
                        className="block py-[10px] font-sans text-[15px] leading-6 text-[rgba(15,15,15,0.8)] transition-colors hover:text-[#0f0f0f] hover:underline lg:inline-block lg:py-0"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Elsewhere" className="text-left">
                <p className="font-sans text-xs uppercase leading-none tracking-[0.16em] text-[rgba(15,15,15,0.6)]">
                  Elsewhere
                </p>
                <ul className="mt-4 flex flex-col gap-1 lg:gap-2.5">
                  {elsewhereLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block py-[10px] font-sans text-[15px] leading-6 text-[rgba(15,15,15,0.8)] transition-colors hover:text-[#0f0f0f] hover:underline lg:inline-block lg:py-0"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="contact-box order-1 rounded-[24px] border border-[rgba(255,255,255,0.10)] bg-[#141414] p-7 text-[#f4f3f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] md:p-9 lg:order-2 lg:col-span-5">
            <p className="font-sans text-xs uppercase tracking-[0.16em] text-[rgba(244,243,240,0.6)]">
              (Contact)
            </p>
            <h3 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2.25rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#f4f3f0]">
              Have a project or role in mind?
            </h3>
            <p className="mt-3 font-sans text-[15px] leading-relaxed text-[rgba(244,243,240,0.7)]">
              Send me an email and I will reply as soon as I can.
            </p>
            <p className="mt-5 [overflow-wrap:anywhere] font-sans text-[18px] font-medium text-[#f4f3f0]">
              {CONTACT_EMAIL}
            </p>

            <div className="mt-6 flex min-h-[48px] flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#f4f3f0] px-6 font-sans text-[14px] font-medium text-[#0f0f0f] transition-colors hover:bg-[#ffffff]"
              >
                Send email
              </a>
              {canCopy && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[rgba(255,255,255,0.2)] px-6 font-sans text-[14px] font-medium text-[#f4f3f0] transition-colors hover:border-[rgba(255,255,255,0.4)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <span>Copy email</span>
                  )}
                </button>
              )}
              <span aria-live="polite" className="sr-only">
                {copied ? "Email copied to clipboard" : ""}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 border-t border-[rgba(15,15,15,0.10)] pt-8 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center min-[480px]:justify-between min-[480px]:gap-x-8 min-[480px]:gap-y-4">
          <p className="font-sans text-[14px] text-[rgba(15,15,15,0.7)]">
            ©2026 Subash
          </p>

          <p className="font-sans text-[14px] text-[rgba(15,15,15,0.7)]">
            Chennai, India
          </p>

          <p className="font-sans text-[14px] text-[rgba(15,15,15,0.7)]">
            Built by Subash
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex min-h-[44px] items-center gap-3 font-sans text-[14px] font-medium text-[#0f0f0f] lg:min-h-0"
          >
            <span className="group-hover:underline">Back to top</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f0f0f] text-[#ffffff] transition-transform duration-300 group-hover:-translate-y-0.5">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      {next && <NextPage label={next.label} href={next.href} />}
    </footer>
  );
}
