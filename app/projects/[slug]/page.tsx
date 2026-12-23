import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  APP_STORE_ICON_PATH,
  GITHUB_ICON_PATH,
  GOOGLE_PLAY_ICON_PATH,
} from "@/data/brandIcons";
import { getAllSlugs, getNextProject, getProject } from "@/lib/projects";
import {
  ProjectBlockReveal,
  ProjectTitleReveal,
} from "@/components/ProjectDetailMotion";
import NextPage from "@/components/NextPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getProject(slug);
  if (!data) return {};

  return {
    title: `${data.project.title} — Projects`,
    description: data.details.summary.slice(0, 160),
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getProject(slug);
  const nextProject = getNextProject(slug);

  if (!data || !nextProject) {
    notFound();
  }

  const { project, details, order } = data;
  const codeLabel = `PRJ ${String(order).padStart(3, "0")} / ${project.year}`;
  const { links } = details;
  const hasLinks = Boolean(
    links.live || links.playStore || links.appStore || links.github
  );

  const storeButtons = [
    links.playStore
      ? {
          href: links.playStore,
          label: "Google Play",
          accessibleLabel: `Get ${project.title} on Google Play (opens in a new tab)`,
          iconPath: GOOGLE_PLAY_ICON_PATH,
        }
      : null,
    links.appStore
      ? {
          href: links.appStore,
          label: "App Store",
          accessibleLabel: `Download ${project.title} on the App Store (opens in a new tab)`,
          iconPath: APP_STORE_ICON_PATH,
        }
      : null,
    links.github
      ? {
          href: links.github,
          label: "GitHub",
          accessibleLabel: `View ${project.title} on GitHub (opens in a new tab)`,
          iconPath: GITHUB_ICON_PATH,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <main className="projects-page relative min-h-[100svh] w-full overflow-x-clip bg-[#0f0f0f] text-[#f4f3f0]">
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none fixed inset-0 z-0 opacity-75 invert"
      />

      <div className="project-detail-shell relative z-10 w-full">
        <div className="project-detail-left">
          <Link
            href="/projects"
            className="project-detail-back project-detail-focus inline-flex min-h-[48px] items-center gap-3 self-start font-sans text-[14px] font-medium uppercase tracking-[0.06em] text-[#f4f3f0] lg:min-h-0"
          >
            <ArrowLeft
              aria-hidden="true"
              className="project-detail-back-arrow h-[18px] w-[18px] shrink-0"
            />
            <span>BACK</span>
          </Link>

          <div className="project-detail-header">
            <p className="projects-mono text-[16px] uppercase tracking-[0.04em] text-[#f4f3f0]">
              {codeLabel}
            </p>
            <ProjectTitleReveal className="project-detail-title mt-8 font-sans font-normal tracking-[-0.02em] text-[#f4f3f0]">
              {project.title}
            </ProjectTitleReveal>
          </div>

          <div className="project-detail-meta">
            <div>
              <p className="projects-mono text-[12px] uppercase tracking-[0.06em] text-[#777777]">
                ROLE
              </p>
              <p className="mt-3 font-sans text-[17px] font-normal uppercase tracking-[0.02em] text-[#f4f3f0]">
                {details.role}
              </p>
            </div>

            {hasLinks && (
              <div>
                <p className="projects-mono mb-4 text-[12px] uppercase tracking-[0.06em] text-[#777777]">
                  LINKS
                </p>
                <div className="flex flex-wrap gap-3">
                  {links.live && (
                    <a
                      href={links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-detail-focus inline-flex h-12 items-center gap-3 rounded-full bg-[#f4f3f0] px-7 font-sans text-[15px] font-medium uppercase tracking-[0.04em] text-[#0f0f0f] transition-colors duration-200 hover:bg-[#ffffff]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-[#0f0f0f]"
                      />
                      <span>View live</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}

                  {storeButtons.map((button) => (
                    <a
                      key={button.label}
                      href={button.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-detail-focus inline-flex h-12 items-center gap-[10px] rounded-full border border-[rgba(255,255,255,0.3)] pl-4 pr-5 font-sans text-[14px] font-medium text-[#f4f3f0] transition-colors duration-200 hover:border-[#f4f3f0] hover:bg-[#f4f3f0] hover:text-[#0f0f0f]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0"
                      >
                        <path d={button.iconPath} />
                      </svg>
                      <span aria-hidden="true">{button.label}</span>
                      <span className="sr-only">{button.accessibleLabel}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="project-detail-right">
          <ProjectBlockReveal>
            <div
              className="relative w-full overflow-hidden rounded-[16px] bg-[#141414]"
              style={{
                aspectRatio: details.cover ? details.cover.aspect : 16 / 10,
              }}
            >
              {details.cover?.src ? (
                <Image
                  src={details.cover.src}
                  alt={`${project.title} cover`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="relative h-full w-full bg-[linear-gradient(160deg,#1a1a1a_0%,#0d0d0d_100%)]"
                >
                  <span className="absolute bottom-[10%] left-[8%] max-w-[85%] font-sans text-[clamp(2rem,5vw,4rem)] font-normal leading-none tracking-[-0.02em] text-[rgba(255,255,255,0.08)]">
                    {project.title}
                  </span>
                </div>
              )}
            </div>
          </ProjectBlockReveal>

          <ProjectBlockReveal className="project-detail-facts flex flex-col gap-10">
            <div>
              <p className="projects-mono text-[12px] uppercase tracking-[0.06em] text-[#777777]">
                TECHNOLOGY
              </p>
              <p className="projects-mono mt-3 text-[16px] uppercase tracking-[0.04em] text-[#f4f3f0]">
                {details.stack.join(" · ")}
              </p>
            </div>

            <div>
              <p className="projects-mono text-[12px] uppercase tracking-[0.06em] text-[#777777]">
                TYPE
              </p>
              <p className="projects-mono mt-3 text-[16px] uppercase tracking-[0.04em] text-[#f4f3f0]">
                {project.language.toUpperCase()} · {project.type.toUpperCase()}
              </p>
            </div>
          </ProjectBlockReveal>

          <ProjectBlockReveal className="project-detail-intro">
            <h2 className="projects-mono mb-6 text-[clamp(0.875rem,1.2vw,1.125rem)] font-medium uppercase tracking-[0.06em] text-[#777777]">
              INTRODUCTION
            </h2>
            <p className="font-sans text-[clamp(1rem,1.25vw,1.25rem)] font-normal leading-[1.45] text-[rgba(244,243,240,0.9)]">
              {details.summary}
            </p>
          </ProjectBlockReveal>

          {details.blocks.length > 0 && (
            <div className="project-detail-blocks">
              {details.blocks.map((block, index) => {
                const prevBlock = index > 0 ? details.blocks[index - 1] : null;

                if (block.type === "heading") {
                  return (
                    <ProjectBlockReveal
                      key={`${block.type}-${index}`}
                      className="project-detail-heading-block"
                    >
                      <h2 className="projects-mono text-[clamp(0.875rem,1.2vw,1.125rem)] font-medium uppercase tracking-[0.06em] text-[#777777]">
                        {block.text}
                      </h2>
                    </ProjectBlockReveal>
                  );
                }

                if (block.type === "text") {
                  return (
                    <ProjectBlockReveal
                      key={`${block.type}-${index}`}
                      className={prevBlock?.type === "text" ? "mt-6" : ""}
                    >
                      <p className="font-sans text-[clamp(1rem,1.25vw,1.25rem)] font-normal leading-[1.45] text-[rgba(244,243,240,0.9)]">
                        {block.text}
                      </p>
                    </ProjectBlockReveal>
                  );
                }

                return (
                  <ProjectBlockReveal
                    key={`${block.type}-${index}`}
                    className="my-8 md:my-12"
                  >
                    <div
                      className="relative w-full overflow-hidden rounded-[16px] bg-[#141414]"
                      style={{ aspectRatio: block.aspect }}
                    >
                      <Image
                        src={block.src}
                        alt={block.alt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </ProjectBlockReveal>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <NextPage
        kicker="Next project"
        label={nextProject.title}
        href={`/projects/${nextProject.slug}`}
        autoAdvance={false}
      />
    </main>
  );
}
