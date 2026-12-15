import { PROJECTS } from "@/data/projects";
import type { ProjectItem } from "@/types";

export const FEATURED_PROJECTS: ProjectItem[] = PROJECTS.filter((p) => p.featured);

export const REGULAR_WORK_PROJECTS: ProjectItem[] = PROJECTS.filter(
  (p) => !p.featured
);

/**
 * Looks up a single project case study by URL slug.
 */
export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

/**
 * Returns the next project in cyclic portfolio order for bottom case-study navigation.
 */
export function getNextProject(currentSlug: string): ProjectItem {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
