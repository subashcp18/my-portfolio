export type ProjectBlock =
  | { type: "heading"; text: string }
  | { type: "text"; text: string }
  | { type: "image"; src: string; alt: string; aspect: number };

export type ProjectDetails = {
  summary: string;
  role: string;
  stack: string[];
  links: {
    live?: string;
    github?: string;
    playStore?: string;
    appStore?: string;
  };
  cover?: {
    src: string;
    aspect: number;
  };
  blocks: ProjectBlock[];
};

export const projectDetails: Readonly<Record<string, ProjectDetails>> = {
  "moveit-driver": {
    summary:
      "Moveit Driver is the app delivery partners use to run their trips. I build and maintain it in Flutter, with live maps, real-time tracking, a guided trip flow and background location, available in English and Tamil.",
    role: "Flutter developer",
    stack: [
      "Flutter",
      "Dart",
      "Maps",
      "Real-time tracking",
      "Background location",
      "Localization",
    ],
    links: {},
    blocks: [
      { type: "heading", text: "Highlights" },
      {
        type: "text",
        text: "Live map and route display for active trips, with real-time location updates, including while the app runs in the background.",
      },
      {
        type: "text",
        text: "A guided trip flow that takes the driver step by step through each delivery.",
      },
      {
        type: "text",
        text: "Full localization in English and Tamil.",
      },
    ],
  },
  "moveit-customer": {
    summary:
      "Moveit Customer is the customer-facing app of the Moveit logistics platform. I build and maintain its Flutter interface, including the address list screens, with English and Tamil localization.",
    role: "Flutter developer",
    stack: ["Flutter", "Dart", "Localization"],
    links: {},
    blocks: [
      { type: "heading", text: "Highlights" },
      {
        type: "text",
        text: "Address list interface and English and Tamil localization.",
      },
    ],
  },
  listen: {
    summary:
      "Listen is a Spotify-like music streaming app I am building in Flutter. It uses Supabase for the backend and Riverpod with code generation for state management.",
    role: "Design and development",
    stack: ["Flutter", "Dart", "Riverpod", "Supabase"],
    links: {},
    blocks: [
      { type: "heading", text: "Highlights" },
      {
        type: "text",
        text: "The backend runs on Supabase and is shared with a web admin panel used to manage the catalog.",
      },
    ],
  },
  "listen-admin": {
    summary:
      "The web admin panel for the Listen music app. It is built with React, Refine and Ant Design and connects to the same Supabase project, so songs, artists, albums and genres can be managed in one place.",
    role: "Design and development",
    stack: ["React", "Refine", "Ant Design", "Supabase"],
    links: {},
    blocks: [
      { type: "heading", text: "Highlights" },
      {
        type: "text",
        text: "Create, edit and list songs, artists, albums and genres.",
      },
    ],
  },
  "google-meet-clone": {
    summary:
      "A Flutter clone of the Google Meet interface. It is built UI-first, with a shared theme, fonts and a Dio networking foundation, and API and live integration planned as the next phase.",
    role: "Design and development",
    stack: ["Flutter", "Dart", "Dio"],
    links: {},
    blocks: [],
  },
  "whatsapp-ui": {
    summary:
      "A Flutter clone of the WhatsApp interface with a chat screen that supports text and voice messages, and a status screen with sample videos.",
    role: "Design and development",
    stack: ["Flutter", "Dart"],
    links: {},
    blocks: [],
  },
  portfolio: {
    summary:
      "This portfolio, built with Next.js, TypeScript and Tailwind CSS, with smooth scrolling, scroll-driven motion and interactive elements.",
    role: "Design and development",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Lenis"],
    links: {},
    blocks: [],
  },
};
