import type { Role } from "./types";

export const work: Role[] = [
  {
    id: "bookme",
    title: "Backend Intern",
    org: "Bookme",
    place: "Lahore",
    start: "2026-07",
    end: "2026-08",
    bullets: [
      "Built and optimized backend REST APIs using NestJS, TypeORM, and MySQL for structured data modeling and efficient queries.",
      "Implemented authentication and fine-grained authorization using JWT, role-based access control, custom NestJS guards, and middleware.",
      "Integrated Redis caching to reduce database load, speed up session management, and improve endpoint response times.",
      "Configured Cloudflare R2 for object storage.",
    ],
  },
  {
    id: "highnoon",
    title: "Software Engineering Intern",
    org: "Highnoon Laboratories",
    place: "Lahore",
    start: "2025-07",
    end: "2025-08",
    bullets: [
      "Built and deployed Quirk in Go with Cloudflare Workers AI, ChromaDB, JWT authentication, and PostgreSQL token storage.",
      "Dockerized the Go service and added PDF, CSV, JSON, and Markdown export features.",
    ],
  },
];

export const education: Role[] = [
  {
    id: "fast-nuces",
    title: "BS Computer Science",
    org: "FAST NUCES",
    place: "Lahore",
    start: "2023-08",
    end: null,
    bullets: [],
  },
];

export function isPresent(role: Role) {
  return role.end === null;
}
