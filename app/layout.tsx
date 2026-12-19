import type { Metadata } from "next";
import { Archivo, Geist } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import CustomScrollbar from "@/components/CustomScrollbar";
import MotionProvider from "@/components/MotionProvider";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Subash — Software Developer",
  description:
    "Software Developer and IOT Developer based in Chennai, India. Building modern, scalable, and conversion-driven web experiences.",
  keywords: [
    "Subash",
    "Software Developer",
    "Flutter Developer",
    "IOT Developer",
    "Portfolio",
  ],
  authors: [{ name: "Subash" }],
  openGraph: {
    title: "Subash — Software Developer",
    description:
      "Software Developer and IOT Developer based in Chennai, India. Building modern, scalable, and conversion-driven web experiences.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable, archivo.variable)}>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#f4f3f0] text-[#0f0f0f] selection:bg-[#0f0f0f] selection:text-[#f4f3f0]"
      >
        <MotionProvider>
          <SmoothScroll>
            <Navbar />
            <CustomScrollbar />
            {children}
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
