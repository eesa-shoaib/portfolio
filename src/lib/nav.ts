import { projectSlugs } from "./seo";

export type Crumb = { label: string; to?: string };

const labels: Record<string, string> = {
  projects: "Projects",
  experience: "Experience",
  about: "About",
  contact: "Contact",
};

/** Breadcrumbs mirror the URL, so they never disagree with where you are. */
export function crumbsFor(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return [];

  if (segments[0] === "projects") {
    if (segments.length === 1) return [{ label: "Projects" }];
    return [{ label: "Projects", to: "/projects" }, { label: projectName(segments[1]) }];
  }

  const label = labels[segments[0]] ?? segments[0];
  return [{ label }];
}

function projectName(slug: string) {
  return projectSlugs().find((project) => project.slug === slug)?.name ?? slug;
}
