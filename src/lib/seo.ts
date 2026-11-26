import { contactLinks, profile, projects } from "./content";

export const SITE_NAME = profile.name;

/** Change this when the production domain is set. */
export const SITE_URL = "https://eesa-shoaib.vercel.app";

const defaultDescription = profile.summary;

export type Meta = {
  path: string;
  title: string;
  description: string;
};

export function pageTitle(page?: string) {
  return page ? `${page} · ${SITE_NAME}` : `${SITE_NAME} — Portfolio`;
}

export function projectSlugs() {
  return projects.map((project) => ({ slug: project.slug, name: project.name }));
}

export function routeMeta(pathname: string): Meta {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path.startsWith("/projects/")) {
    const project = projects.find((item) => item.slug === path.slice("/projects/".length));
    if (project) {
      return {
        path,
        title: pageTitle(project.name),
        description: `${project.summary} ${project.kind}. Built with ${project.stack.join(", ")}.`,
      };
    }
  }

  switch (path) {
    case "/":
      return { path, title: pageTitle(), description: defaultDescription };
    case "/projects":
      return {
        path,
        title: pageTitle("Projects"),
        description: `Selected software projects by ${SITE_NAME}: ${projects.length} apps and systems across Go, Flutter, C++, and the web.`,
      };
    case "/experience":
      return {
        path,
        title: pageTitle("Experience"),
        description: `Work experience and education for ${SITE_NAME}.`,
      };
    case "/about":
      return {
        path,
        title: pageTitle("About"),
        description: `About ${SITE_NAME}: background, skills, and education.`,
      };
    case "/contact":
      return {
        path,
        title: pageTitle("Contact"),
        description: `Get in touch with ${SITE_NAME}.`,
      };
    default:
      return { path, title: pageTitle("Not found"), description: "Page not found." };
  }
}

export function prerenderPaths(): Meta[] {
  return [
    routeMeta("/"),
    routeMeta("/projects"),
    ...projectSlugs().map((project) => routeMeta(`/projects/${project.slug}`)),
    routeMeta("/experience"),
    routeMeta("/about"),
    routeMeta("/contact"),
  ];
}

export function personJsonLd() {
  const github = contactLinks.find((link) => link.id === "github");
  const linkedin = contactLinks.find((link) => link.id === "linkedin");
  const email = contactLinks.find((link) => link.id === "email");

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    ...(email ? { email: email.value } : {}),
    sameAs: [github?.href, linkedin?.href].filter(Boolean),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
  };
}
