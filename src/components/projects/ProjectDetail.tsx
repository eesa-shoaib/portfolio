import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router";

import { getProjectNeighbours, type Project } from "../../lib/content";
import { Pane } from "../ui/Pane";
import { Tag } from "../ui/Tag";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { previous, next } = getProjectNeighbours(project.slug);

  return (
    <Pane>
      <Link
        to="/projects"
        className="sticky top-14 z-20 -mx-4 -mt-4 mb-4 flex min-h-[var(--row-height)] items-center gap-1.5 border-b border-base-300 bg-base-200 px-4 font-mono text-xs uppercase tracking-wide active:bg-base-300 md:hidden"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to projects
      </Link>

      <h1 className="font-mono text-2xl font-bold uppercase">{project.name}</h1>
      <p className="mt-1 font-mono text-xs uppercase tracking-wide text-base-content/80">
        {project.kind}
      </p>
      <p className="mt-3 max-w-[68ch] leading-relaxed">{project.summary}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.map((name) => (
          <Tag key={name}>{name}</Tag>
        ))}
      </div>

      <ul className="mt-5 space-y-2 text-sm">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2">
            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-primary" />
            <span className="max-w-[68ch]">{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 border border-base-300 px-3 py-1.5 font-mono text-xs uppercase tracking-wide hover:border-accent hover:text-accent"
        >
          Repository
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 border border-base-300 px-3 py-1.5 font-mono text-xs uppercase tracking-wide hover:border-accent hover:text-accent"
          >
            Live
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>

      <nav
        aria-label="Project navigation"
        className="mt-6 flex flex-col gap-2 border-t border-base-300 pt-3 font-mono text-xs uppercase tracking-wide sm:flex-row sm:items-center sm:justify-between"
      >
        {previous ? (
          <Link
            to={`/projects/${previous.slug}`}
            className="flex min-h-[var(--row-height)] w-full items-center gap-1.5 border border-base-300 px-3 text-base-content/80 hover:border-accent hover:text-accent active:bg-base-300 sm:min-h-0 sm:w-auto sm:border-0 sm:px-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {previous.name}
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="flex min-h-[var(--row-height)] w-full items-center justify-between gap-1.5 border border-base-300 px-3 text-base-content/80 hover:border-accent hover:text-accent active:bg-base-300 sm:min-h-0 sm:w-auto sm:justify-start sm:border-0 sm:px-0"
          >
            {next.name}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
      </nav>
    </Pane>
  );
}
