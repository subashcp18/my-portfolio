export type CapabilityIcon = "smartphone" | "globe" | "sparkles" | "database";

export interface Capability {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly icon: CapabilityIcon;
  readonly frontImage?: string;
  readonly items: readonly string[];
}

export const CAPABILITIES: readonly Capability[] = [
  {
    id: "branding-marketing",
    index: "04",
    title: "Branding & Marketing",
    icon: "globe",
    frontImage: "/images/card_cover2.webp",
    items: [
      "Brand Identity & Logo Design",
      "UI/UX & Visual Design",
      "Social Media Management",
      "SEO & Search Marketing",
      "Digital Advertising & Campaigns",
    ],
  },
  {
    id: "iot-solutions",
    index: "03",
    title: "IoT & Smart Solutions",
    icon: "smartphone",
    frontImage: "/images/card_cover2.webp",
    items: [
      "Smart Home Automation",
      "Industrial IoT Systems",
      "Real-time Device Monitoring",
      "Sensor & Hardware Integration",
      "Connected Device Applications",
    ],
  },
  {
    id: "web-development",
    index: "02",
    title: "Websites & Web Apps",
    icon: "globe",
    frontImage: "/images/card_cover2.webp",
    items: [
      "Corporate & Business Websites",
      "E-commerce & Marketplaces",
      "SaaS & Web Platforms",
      "Admin Panels & Dashboards",
      "Custom Web Applications",
    ],
  },
  {
    id: "mobile-apps",
    index: "01",
    title: "Mobile Apps",
    icon: "smartphone",
    frontImage: "/images/card_cover2.webp",
    items: [
      "E-commerce & Shopping Apps",
      "Chat & Messaging Applications",
      "Video & Audio Calling Apps",
      "Social & Community Platforms",
      "Booking & On-demand Apps",
    ],
  },
];
