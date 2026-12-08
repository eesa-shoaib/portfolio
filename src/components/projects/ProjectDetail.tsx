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
    <Pane title={project.name} titleAs="h1">
      <p className="text-xs uppercase tracking-wide opacity-65">{project.kind}</p>
      <p className="mt-2 max-w-[68ch] leading-relaxed">{project.summary}</p>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {project.stack.map((name) => (
          <Tag key={name}>{name}</Tag>
        ))}
      </div>

      <ul className="ascii-list mt-4 space-y-2 text-sm">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="max-w-[68ch] leading-relaxed">
            {highlight}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a href={project.repo} target="_blank" rel="noreferrer" className="bevel">
          Repository
        </a>
        {project.live ? (
          <a href={project.live} target="_blank" rel="noreferrer" className="bevel">
            Live
          </a>
        ) : null}
      </div>

      <nav
        aria-label="Project navigation"
        className="mt-4 flex items-center justify-between border-t border-current/20 pt-3"
      >
        {previous ? (
          <Link
            to={`/projects/${previous.slug}`}
            className="bevel"
            aria-label={`Previous project: ${previous.name}`}
          >
            <span className="ascii" aria-hidden="true">
              {"<<"}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="bevel"
            aria-label={`Next project: ${next.name}`}
          >
            <span className="ascii" aria-hidden="true">
              {">>"}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </Pane>
  );
}
