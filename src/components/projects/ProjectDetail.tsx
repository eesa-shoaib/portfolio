import { Link } from "react-router";

import { getProjectNeighbours, type Project } from "../../lib/content";
import { Pane } from "../ui/Pane";
import { SocialIcon } from "../ui/SocialIcon";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { previous, next } = getProjectNeighbours(project.slug);

  return (
    <Pane title={project.name} titleAs="h1">
      <div className="flex items-center justify-between gap-4">
        <p className="min-w-0 text-[1.2rem] leading-snug">{project.stack.join(" · ")}</p>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} on GitHub`}
          className="bevel bevel-icon shrink-0"
        >
          <SocialIcon name="github" />
        </a>
      </div>
      <p className="mt-3 max-w-[68ch] leading-relaxed">{project.summary}</p>

      <ul className="bullet-list mt-4 space-y-2">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="max-w-[68ch] leading-relaxed">
            {highlight}
          </li>
        ))}
      </ul>

      {project.live ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <a href={project.live} target="_blank" rel="noreferrer" className="bevel">
            Live
          </a>
        </div>
      ) : null}

      <nav
        aria-label="Project navigation"
        className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-current/20 pt-3"
      >
        {previous ? (
          <Link
            to={`/projects/${previous.slug}`}
            className="bevel max-w-full whitespace-normal"
            aria-label={`Previous project: ${previous.name}`}
          >
            <span aria-hidden="true" className="mr-1">
              {"<"}
            </span>
            {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="bevel max-w-full whitespace-normal"
            aria-label={`Next project: ${next.name}`}
          >
            {next.name}
            <span aria-hidden="true" className="ml-1">
              {">"}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </Pane>
  );
}
