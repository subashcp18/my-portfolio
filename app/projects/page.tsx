import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";
import { GITHUB_PROFILE_URL, PROJECTS } from "@/data/projects";
import { computeProjectsLayout } from "@/lib/projectsLayout";
import RevealLine from "@/components/RevealLine";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected apps, interfaces, and experiments built with Flutter, React, and Next.js.",
};

export default function ProjectsPage() {
  const layout = computeProjectsLayout(PROJECTS);

  return (
    <main className="projects-page relative min-h-[100svh] w-full overflow-x-clip bg-[#0f0f0f] text-[#f4f3f0]">
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none fixed inset-0 z-0 opacity-75 invert"
      />

      <section className="relative z-10 flex min-h-[calc(100svh-clamp(96px,14vh,160px))] w-full flex-col justify-end px-[5vw] pb-10 pt-[140px] md:pb-12">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-[clamp(12px,1.5vw,24px)] lg:gap-y-0">
          <div className="flex flex-col gap-6 lg:col-start-1 lg:col-end-7 lg:gap-5">
            <p className="projects-mono text-[12px] uppercase tracking-[0.06em] text-[rgba(244,243,240,0.5)]">
              PROJECTS
            </p>

            <h1 className="font-sans text-[clamp(2.25rem,5.2vw,6rem)] font-normal uppercase leading-[0.92] tracking-[-0.01em] text-[#f4f3f0]">
              <RevealLine delay={0}>SELECTED</RevealLine>
              <RevealLine delay={0.08}>PROJECTS AND</RevealLine>
              <RevealLine delay={0.16}>EXPERIMENTS</RevealLine>
            </h1>
          </div>

          <p className="max-w-[38ch] font-sans text-[16px] leading-[1.35] text-[#f4f3f0] md:text-[18px] lg:col-start-7 lg:col-end-11">
            Apps, interfaces and experiments I have designed and built, from
            Flutter products to motion-heavy web.
          </p>

          <div
            aria-hidden="true"
            className="hidden items-center gap-1.5 text-[13px] uppercase tracking-[0.04em] text-[#f4f3f0] md:flex lg:col-start-11 lg:col-end-13 lg:justify-self-end"
          >
            <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
            <span>SCROLL DOWN</span>
          </div>
        </div>
      </section>

      <section className="relative z-10 w-full">
        <ol className="projects-grid list-none">
          {PROJECTS.map((project, index) => {
            const item = layout[index];
            return (
              <li
                key={project.slug}
                data-row={item.row - 1}
                data-index={index}
                style={
                  {
                    "--col-start": item.colStart,
                    "--col-span": item.colSpan,
                    "--row": item.row,
                    "--offset-top": item.offsetTop,
                    "--card-aspect": item.aspect,
                  } as CSSProperties
                }
                className="projects-grid-item"
              >
                <ProjectCard project={project} layout={item} index={index} />
              </li>
            );
          })}
        </ol>

        <div className="flex justify-center px-[5vw] pb-[120px] pt-24">
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="projects-end-link inline-flex min-h-[44px] items-center font-sans text-[15px] text-[#f4f3f0] hover:underline lg:min-h-0"
          >
            All repositories on GitHub ↗
          </a>
        </div>
      </section>
    </main>
  );
}
