import { Link } from "react-router";

import { DownloadCv } from "../components/shell/DownloadCv";
import { Pane } from "../components/ui/Pane";
import { SocialIcon } from "../components/ui/SocialIcon";
import { ascii } from "../lib/ascii";
import { contactLinks, education, featuredProjects, profile } from "../lib/content";
import { formatTenure } from "../lib/format";
import { personJsonLd } from "../lib/seo";

export default function HomePage() {
  const school = education[0];
  const email = contactLinks.find((link) => link.id === "email");

  return (
    <div className="w-full space-y-4 md:space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <Pane title={profile.name} titleAs="h1">
        <p className="label meta">
          {profile.role} · {profile.location}
        </p>
        <p className="mt-3 max-w-[68ch] leading-relaxed">{profile.lead}</p>
        {school ? (
          <p className="mt-3 max-w-[68ch] text-xl leading-snug">
            <span className="font-[family-name:var(--font-chicago)]">Education</span>
            {" · "}
            {school.title} · {school.org}, {school.place} · {formatTenure(school.start, school.end)}
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link to="/projects" className="bevel bevel-default">
            View projects
          </Link>
          <DownloadCv label="Download CV (PDF)" className="bevel" />
          {email?.href ? (
            <a href={email.href} className="bevel gap-1.5">
              <SocialIcon name="email" />
              Email
            </a>
          ) : null}
        </div>
      </Pane>

      <Pane title="Featured projects" titleAs="h2" flush>
        <ul>
          {featuredProjects.map((project) => (
            <li key={project.slug} className="border-b border-current/20">
              <Link to={`/projects/${project.slug}`} className="hover-row block px-3 py-3">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <span className="font-[family-name:var(--font-chicago)] text-2xl leading-none">
                    {project.name}
                  </span>
                  <span className="ml-auto flex flex-wrap items-center justify-end gap-3 text-right text-[1.2rem] leading-snug">
                    <span>{project.stack.join(" · ")}</span>
                    <span aria-hidden="true" className="ascii">
                      {ascii.next}
                    </span>
                  </span>
                </div>
                <p className="mt-2 max-w-[68ch] leading-relaxed">{project.summary}</p>
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/projects"
              className="hover-row flex min-h-[var(--row-height)] items-center justify-between px-3"
            >
              All projects
              <span aria-hidden="true" className="ascii">
                {ascii.next}
              </span>
            </Link>
          </li>
        </ul>
      </Pane>
    </div>
  );
}
