export interface Project {
  id: string;
  name: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  tags: string[];
  year: string;
}

export const PROJECTS: Project[] = [
  {
    id: "mybus",
    name: "MyBus — Smart Transit Navigator",
    description:
      "Cross-platform real-time public transit tracking and route scheduling engine with live geofencing, crowd telemetry, and offline navigation maps.",
    githubUrl: "https://github.com/subashcp18/mybus",
    liveUrl: "https://mybus.app",
    tags: ["Flutter", "Firebase", "Google Maps API", "BLoC"],
    year: "2025",
  },
  {
    id: "iot-energy",
    name: "IoT Energy & Telemetry Monitor",
    description:
      "Embedded firmware and cloud telemetry dashboard for high-frequency electrical load analysis, harmonic detection, and automated safety cut-offs.",
    githubUrl: "https://github.com/subashcp18/iot-energy-monitor",
    tags: ["C++", "ESP32", "MQTT", "Node.js", "WebSocket"],
    year: "2025",
  },
  {
    id: "templyo",
    name: "Templyo Motion Design Engine",
    description:
      "High-converting component library and 3D WebGL shaders engineered for modern software engineer and agency portfolios.",
    githubUrl: "https://github.com/subashcp18/my-portfolio",
    liveUrl: "https://majd-portfolio.framer.website",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"],
    year: "2026",
  },
  {
    id: "calculator",
    name: "Neumorphic Computation Suite",
    description:
      "Mobile mathematical toolkit featuring responsive custom painters, tactile haptic feedback gestures, and dynamic theme switching.",
    githubUrl: "https://github.com/subashcp18/flutter-calculator",
    tags: ["Flutter", "Dart", "Custom Painter", "State Management"],
    year: "2024",
  },
  {
    id: "webstormers-portal",
    name: "Webstormers Client & Commerce Hub",
    description:
      "Native mobile client portal integrating biometric authentication, instant push sync, and multi-tier subscription billing.",
    githubUrl: "https://github.com/subashcp18",
    tags: ["Flutter", "REST API", "Payment SDK", "iOS & Android"],
    year: "2024",
  },
];

