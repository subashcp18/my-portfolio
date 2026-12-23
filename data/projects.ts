export interface ProjectEntry {
  readonly slug: string;
  readonly title: string;
  readonly year: string;
  readonly language: string;
  readonly type: string;
  readonly aspect: number;
  readonly image?: string;
}

const GITHUB_USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "subashcp18";

export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export const PROJECTS: readonly ProjectEntry[] = [
  {
    slug: "moveit-driver",
    title: "Moveit Driver",
    year: "2026",
    language: "Flutter",
    type: "Delivery partner app",
    aspect: 0.75,
    image: "/images/projects/moveit-driver.png",
  },
  {
    slug: "moveit-customer",
    title: "Moveit Customer",
    year: "2026",
    language: "Flutter",
    type: "Logistics app",
    aspect: 1.5,
    image: "/images/projects/moveit-user.png",
  },
  {
    slug: "rhythm",
    title: "Rhythm",
    year: "2026",
    language: "Flutter",
    type: "Music streaming app",
    aspect: 1,
    image: "/images/projects/rhythm-app.png",
  },
  {
    slug: "rhythm-admin",
    title: "Rhythm Admin Panel",
    year: "2026",
    language: "React",
    type: "Admin dashboard",
    aspect: 1.5,
  },
  {
    slug: "whatsapp-ui",
    title: "WhatsApp UI Clone",
    year: "2026",
    language: "Flutter",
    type: "Chat UI",
    aspect: 2.1,
  },
  {
    slug: "google-meet-clone",
    title: "Google Meet Clone",
    year: "2026",
    language: "Flutter",
    type: "Video conferencing app",
    aspect: 0.75,
    image: "/images/projects/meet.png",
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    year: "2026",
    language: "Next.js",
    type: "Portfolio site",
    aspect: 1,
  },
];
