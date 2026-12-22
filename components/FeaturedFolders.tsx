"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  description: string;
  stars: number;
  language: {
    name: string;
    color: string;
  } | null;
  href: string;
  previewImages: string[] | null;
}

function FolderCard({ project }: { project: FeaturedProject }) {
  const hasImages = Boolean(
    project.previewImages && project.previewImages.length > 0
  );
  const frontImage = hasImages ? project.previewImages![0] : null;
  const backImage = hasImages
    ? project.previewImages![1] ?? project.previewImages![0]
    : null;

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="folder group block"
    >
      <div className="folder-box relative aspect-[4/3.4]">
        <div className="absolute inset-x-0 bottom-0 top-[18px] z-0 rounded-b-[16px] rounded-tl-none rounded-tr-[16px] bg-[#141414]" />
        <div className="folder-tab absolute left-0 top-0 z-0 h-[19px] w-[38%] rounded-tl-[12px] rounded-tr-[12px] bg-[#141414]" />

        <div aria-hidden="true" className="pointer-events-none">
          <div className="folder-sheet-back absolute bottom-[12%] left-[7%] right-[7%] top-[20%] z-10 overflow-hidden rounded-[12px] border border-[rgba(15,15,15,0.08)] bg-[#d9d8d2]">
            {backImage ? (
              <Image
                src={backImage}
                alt=""
                fill
                loading="lazy"
                sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 90vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-start p-4">
                <span className="font-display select-none break-words text-[clamp(2rem,5vw,3.5rem)] font-black leading-[0.95] text-[#0f0f0f]/[0.12]">
                  {project.title}
                </span>
              </div>
            )}
          </div>

          <div className="folder-sheet-front absolute bottom-[6%] left-[7%] right-[7%] top-[24%] z-10 overflow-hidden rounded-[12px] border border-[rgba(15,15,15,0.08)] bg-[#ecebe6]">
            {frontImage ? (
              <Image
                src={frontImage}
                alt=""
                fill
                loading="lazy"
                sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 90vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col gap-2 p-4">
                {(project.language || project.stars > 0) && (
                  <div className="flex items-center justify-between gap-2 text-[12px] text-[#6b6a66]">
                    {project.language ? (
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: project.language.color }}
                        />
                        <span className="truncate">{project.language.name}</span>
                      </span>
                    ) : (
                      <span />
                    )}
                    {project.stars > 0 && (
                      <span className="shrink-0 font-mono">★ {project.stars}</span>
                    )}
                  </div>
                )}
                <p className="line-clamp-3 text-[14px] leading-snug text-[#0f0f0f]">
                  {project.description}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="folder-flap flex items-end justify-between gap-3 rounded-b-[16px] rounded-t-[12px] p-4">
          <h3 className="line-clamp-2 font-sans text-[clamp(1rem,1.4vw,1.25rem)] font-semibold leading-tight text-[#f4f3f0]">
            {project.title}
          </h3>
          <span
            aria-hidden="true"
            className="folder-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
          >
            <ArrowUpRight className="folder-badge-icon h-4 w-4 text-[#f4f3f0]" />
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="min-w-0 truncate text-[14px] text-[#6b6a66] lg:text-[13px]">
          {project.category}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-[13px] text-[#0f0f0f]">
          <span>View project</span>
          <span aria-hidden="true" className="folder-footer-arrow inline-block">
            ↗
          </span>
        </span>
      </div>
    </a>
  );
}

export default function FeaturedFolders({
  projects,
}: {
  projects: FeaturedProject[];
}) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <ul className="mt-12 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 md:mt-16 md:gap-7 lg:grid-cols-4">
      {projects.map((project, index) => (
        <motion.li
          key={project.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
            delay: index * 0.08,
          }}
        >
          <FolderCard project={project} />
        </motion.li>
      ))}
    </ul>
  );
}
