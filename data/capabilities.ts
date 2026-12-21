export interface Capability {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly frontImage?: string;
  readonly items: readonly string[];
}


export const CAPABILITIES: readonly Capability[] = [
  {
    id: "branding-marketing",
    index: "01",
    title: "Branding & Marketing",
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
    index: "02",
    title: "IoT & Smart Solutions",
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
    index: "03",
    title: "Websites & Web Apps",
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
    index: "04",
    title: "Mobile Applications",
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

