import { contactLinks, profile, projects } from "./content";

export const SITE_NAME = profile.name;

/** Change this when the production domain is set. */
export const SITE_URL = "https://eesa-shoaib.vercel.app";

const defaultDescription = profile.lead;

export type Meta = {
  path: string;
  title: string;
  description: string;
  /** Public URL when it should differ from the route, such as /projects aliasing the first project. */
  canonical?: string;
};

export function pageTitle(page?: string) {
  return page
    ? `${page} · ${SITE_NAME}`
    : `${SITE_NAME} — Computer Science student, backend and mobile developer`;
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
    case "/projects": {
      const first = projects[0];
      if (!first) {
        return {
          path,
          title: pageTitle("Projects"),
          description: `Selected software projects by ${SITE_NAME}.`,
        };
      }
      return {
        path,
        canonical: `/projects/${first.slug}`,
        title: pageTitle(first.name),
        description: `${first.summary} ${first.kind}. Built with ${first.stack.join(", ")}.`,
      };
    }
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
        description: profile.lookingFor,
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
