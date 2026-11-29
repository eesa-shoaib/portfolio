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
        <Link
          to="/projects"
          className="flex items-center gap-1.5 px-1 py-1.5 font-mono text-xs uppercase tracking-wide text-base-content/80 hover:text-accent md:hidden"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to projects
        </Link>
      </div>

      <nav
        aria-label="Project navigation"
        className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-base-300 pt-3 font-mono text-xs uppercase tracking-wide"
      >
        {previous ? (
          <Link
            to={`/projects/${previous.slug}`}
            className="flex items-center gap-1.5 text-base-content/80 hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="flex items-center gap-1.5 text-base-content/80 hover:text-accent"
          >
            {next.name}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </Pane>
  );
}
