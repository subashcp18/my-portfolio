import { PROJECTS, type ProjectEntry } from "@/data/projects";
import { projectDetails, type ProjectDetails } from "@/data/projectDetails";

export interface ProjectWithDetails {
  project: ProjectEntry;
  details: ProjectDetails;
  order: number;
}

export function getProject(slug: string): ProjectWithDetails | undefined {
  const index = PROJECTS.findIndex((item) => item.slug === slug);
  if (index === -1) return undefined;

  const project = PROJECTS[index];
  const details = projectDetails[slug];
  if (!details) return undefined;

  return {
    project,
    details,
    order: index + 1,
  };
}

export function getNextProject(slug: string): ProjectEntry | undefined {
  const index = PROJECTS.findIndex((item) => item.slug === slug);
  if (index === -1 || PROJECTS.length === 0) return undefined;
  return PROJECTS[(index + 1) % PROJECTS.length];
}

export function getAllSlugs(): string[] {
  return PROJECTS.map((project) => project.slug);
}
