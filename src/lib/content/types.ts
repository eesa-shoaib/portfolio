export type TechGroup = "language" | "framework" | "database" | "tool";

export type TechItem = {
  name: string;
  group: TechGroup;
  /** Emphasized on the About page. */
  primary?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  /** One line, shown in the list. */
  summary: string;
  /** e.g. "Mobile app". */
  kind: string;
  /** Names from the tech catalog. */
  stack: string[];
  highlights: string[];
  repo: string;
  live?: string;
  /** Shown on Home. */
  featured?: boolean;
};

export type Role = {
  id: string;
  title: string;
  org: string;
  place: string;
  /** Year-month, e.g. "2025-07". */
  start: string;
  /** null means present. */
  end: string | null;
  bullets: string[];
};

export type ContactLink = {
  id: string;
  label: string;
  value: string;
  /** Absent for plain-text entries such as location. */
  href?: string;
};
