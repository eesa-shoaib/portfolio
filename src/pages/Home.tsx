import { Link } from "react-router";

import { Pane } from "../components/ui/Pane";
import { Tag } from "../components/ui/Tag";
import { ascii } from "../lib/ascii";
import { featuredProjects, profile } from "../lib/content";
import { personJsonLd } from "../lib/seo";

export default function HomePage() {
  return (
    <div className="space-y-4 md:space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <Pane title={profile.name} titleAs="h1">
        <p className="text-sm uppercase tracking-wide opacity-65">
          {profile.role} · {profile.location}
        </p>
        <p className="mt-3 max-w-[68ch] text-base leading-relaxed">{profile.summary}</p>
      </Pane>

      <Pane title="Featured projects" titleAs="h2" flush>
        <ul>
          {featuredProjects.map((project) => (
            <li key={project.slug} className="border-b border-current/20">
              <Link to={`/projects/${project.slug}`} className="hover-row block px-3 py-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span>{project.name}</span>
                  <span className="text-xs uppercase tracking-wide opacity-55">{project.kind}</span>
                </div>
                <p className="mt-1 text-sm">{project.summary}</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {project.stack.map((name) => (
                    <Tag key={name}>{name}</Tag>
                  ))}
                </div>
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/projects"
              className="hover-row flex min-h-[var(--row-height)] items-center justify-between px-3 text-xs uppercase tracking-wide"
            >
              All projects
              <span aria-hidden="true" className="ascii opacity-55">
                {ascii.next}
              </span>
            </Link>
          </li>
        </ul>
      </Pane>
    </div>
  );
}
