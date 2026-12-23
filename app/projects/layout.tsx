import type { ReactNode } from "react";
import { geistMono } from "@/app/projects/fonts";
import Loader from "@/components/Loader";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${geistMono.variable} bg-[#0f0f0f] text-[#f4f3f0]`}>
      <Loader />
      {children}
    </div>
  );
}
