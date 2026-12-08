import type { TechItem } from "./types";

/**
 * One catalog feeds both the About skills and the project filter chips.
 * Project stacks must reference these names exactly.
 */
export const tech: TechItem[] = [
  { name: "Go", group: "language", primary: true },
  { name: "Dart", group: "language", primary: true },
  { name: "TypeScript", group: "language", primary: true },
  { name: "C++", group: "language", primary: true },
  { name: "C#", group: "language" },
  { name: "Python", group: "language" },
  { name: "JavaScript", group: "language" },

  { name: "Flutter", group: "framework", primary: true },
  { name: "Next.js", group: "framework", primary: true },
  { name: "Node.js", group: "framework", primary: true },
  { name: "NestJS", group: "framework", primary: true },
  { name: "React", group: "framework" },
  { name: "Express", group: "framework" },
  { name: ".NET WinForms", group: "framework" },
  { name: "Raylib", group: "framework" },
  { name: "ADO.NET", group: "framework" },
  { name: "Riverpod", group: "framework" },
  { name: "TypeORM", group: "framework" },

  { name: "PostgreSQL", group: "database", primary: true },
  { name: "Supabase", group: "database", primary: true },
  { name: "MySQL", group: "database", primary: true },
  { name: "SQL Server", group: "database" },
  { name: "ChromaDB", group: "database" },
  { name: "Redis", group: "database" },

  { name: "Docker", group: "tool", primary: true },
  { name: "Git", group: "tool", primary: true },
  { name: "REST APIs", group: "tool", primary: true },
  { name: "R2", group: "tool" },
  { name: "JWT", group: "tool" },
  { name: "WebSockets", group: "tool" },
  { name: "CMake", group: "tool" },
];

export const techGroups = [
  { key: "language", label: "Languages" },
  { key: "framework", label: "Frameworks" },
  { key: "database", label: "Databases" },
  { key: "tool", label: "Tools" },
] as const;

export function techByGroup(group: TechItem["group"]) {
  return tech.filter((item) => item.group === group);
}
