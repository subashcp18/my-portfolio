export interface Capability {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly frontImage?: string;
  readonly items: readonly string[];
}

export const CAPABILITIES: readonly Capability[] = [
  {
    id: "mobile-apps",
    index: "01",
    title: "Mobile Apps",
    frontImage: "/images/card_cover2.webp",
    items: [
      "Flutter and Dart",
      "State management (Riverpod, Provider)",
      "Maps and live tracking",
      "Background location",
      "Localization (English, Tamil)",
      "REST and Dio networking",
    ],
  },
  {
    id: "web-frontend",
    index: "02",
    title: "Web Frontend",
    frontImage: "/images/card_cover2.webp",
    items: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS",
      "React",
      "Performance and Lighthouse",
      "Accessibility",
    ],
  },
  {
    id: "motion-and-3d",
    index: "03",
    title: "Motion and 3D",
    frontImage: "/images/card_cover2.webp",
    items: [
      "Framer Motion and GSAP",
      "Lenis smooth scroll",
      "Three.js and react-three-fiber",
      "Reduced-motion fallbacks",
      "Performance budgets",
    ],
  },
  {
    id: "backend-and-data",
    index: "04",
    title: "Backend and Data",
    frontImage: "/images/card_cover2.webp",
    items: [
      "Supabase",
      "REST APIs",
      "Authentication",
      "GitHub GraphQL integrations",
      "Admin dashboards (React, Refine)",
    ],
  },
];
