import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "quirk",
    name: "Quirk",
    summary: "AI-powered knowledge search over your own documents.",
    kind: "Web app",
    stack: ["Go", "PostgreSQL", "Docker", "Next.js"],
    highlights: [
      "Built a knowledge search system for querying uploaded PDF, CSV, JSON, and Markdown files.",
      "Implemented a Go RAG pipeline with chunking, Cloudflare Workers AI embeddings, and ChromaDB semantic search.",
      "Developed a REST API with JWT auth, PostgreSQL migrations, Docker deployment, and a Next.js frontend.",
    ],
    repo: "https://github.com/eesa-shoaib/quirk",
    featured: true,
  },
  {
    slug: "khelgaah",
    name: "Khelgaah",
    summary: "Sports venue booking for players, owners, and organizers.",
    kind: "Mobile app",
    stack: ["Flutter", "Go", "PostgreSQL"],
    highlights: [
      "Built a booking platform for players, venue owners, and tournament organizers.",
      "Developed the Flutter and Go booking workflow with real-time timeslot management and confirmation flows.",
      "Implemented transactional PostgreSQL operations and booking checks to prevent double-bookings.",
    ],
    repo: "https://github.com/eesa-shoaib/khelgaah",
    featured: true,
  },
  {
    slug: "nudge",
    name: "Nudge",
    summary: "Personal finance app for recurring bills and missed payments.",
    kind: "Mobile app",
    stack: ["Flutter", "Supabase", "PostgreSQL"],
    highlights: [
      "Built a Flutter dashboard with Riverpod, Supabase PostgreSQL, and WebSockets for live bill and payment updates.",
      "Added automated missed-payment email alerts using Supabase Edge Functions and database webhooks.",
    ],
    repo: "https://github.com/eesa-shoaib/nudge",
    featured: true,
  },
  {
    slug: "penance",
    name: "Penance",
    summary: "2D action platformer with enemy AI and story-driven gameplay.",
    kind: "Desktop game",
    stack: ["C++", "CMake", "Raylib"],
    highlights: [
      "Built a 2D action platformer with enemy AI and story-driven gameplay.",
      "Implemented modular game logic in C++ and Raylib with a finite state machine for enemy behavior.",
      "Created a dialogue system from external text files and set up CMake for multi-platform builds.",
    ],
    repo: "https://github.com/eesa-shoaib/penance",
  },
  {
    slug: "football-management-system",
    name: "Football Management System",
    summary: "League management for teams, players, matches, and admins.",
    kind: "Web app",
    stack: ["Next.js", "Node.js", "Express", "SQL Server"],
    highlights: [
      "Built a league management platform for organizing teams, players, matches, and admin tasks.",
      "Developed the Next.js frontend and Node.js/Express APIs for team, player, and match workflows.",
      "Designed a SQL Server database with JWT authentication and role-based access control.",
    ],
    repo: "https://github.com/eesa-shoaib/football-management-system",
  },
  {
    slug: "chippamotors",
    name: "ChippaMotors",
    summary: "Desktop dealership system for inventory, sales, and customers.",
    kind: "Desktop app",
    stack: ["C#", ".NET WinForms", "ADO.NET", "SQL Server"],
    highlights: [
      "Built a desktop dealership system for managing vehicle inventory, sales activity, and customer records.",
      "Developed the C# .NET WinForms application using ADO.NET and SQL Server.",
    ],
    repo: "https://github.com/eesa-shoaib/ChhipaMerged",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbours(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}

/** Techs used by two or more projects, most used first. */
export function projectFilterTechs() {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const name of project.stack) {
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
}
