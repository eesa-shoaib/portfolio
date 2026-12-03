import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router";

import { Tag } from "../components/ui/Tag";
import { contactLinks, featuredProjects, profile } from "../lib/content";
import { personJsonLd } from "../lib/seo";

const homeLinks: { id: string; label: string; href: string }[] = [
  ...contactLinks.flatMap((link) =>
    link.href ? [{ id: link.id, label: link.label, href: link.href }] : [],
  ),
  { id: "cv", label: "CV", href: profile.cv },
];

export default function HomePage() {
  return (
    <div className="space-y-8">
      <script
        type="application/ld+json"
        // Static, build-time data.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />

      <section>
        <h1 className="font-mono text-2xl font-bold uppercase">{profile.name}</h1>
        <p className="mt-1 font-mono text-sm uppercase tracking-wide text-base-content/80">
          {profile.role} · {profile.location}
        </p>
        <p className="mt-4 max-w-[68ch] leading-relaxed">{profile.summary}</p>
      </section>

      <section aria-labelledby="featured-title">
        <h2
          id="featured-title"
          className="font-mono text-sm font-bold uppercase tracking-wide"
        >
          Featured projects
        </h2>
        <ul className="mt-3 border border-base-300 bg-base-200">
          {featuredProjects.map((project) => (
            <li key={project.slug} className="border-b border-base-300">
              <Link
                to={`/projects/${project.slug}`}
                className="block px-4 py-3 hover:bg-base-300/40 active:bg-base-300"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono font-bold">{project.name}</span>
                  <span className="font-mono text-xs uppercase tracking-wide text-base-content/80">
                    {project.kind}
                  </span>
                </div>
                <p className="mt-1 text-sm">{project.summary}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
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
              className="flex min-h-[var(--row-height)] items-center justify-between px-4 py-2 font-mono text-xs uppercase tracking-wide hover:bg-base-300/40 hover:text-accent active:bg-base-300"
            >
              All projects
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </section>

      <section aria-labelledby="links-title">
        <h2 id="links-title" className="font-mono text-sm font-bold uppercase tracking-wide">
          Links
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {homeLinks.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  {...(link.id === "cv" ? { download: true } : {})}
                  className="flex min-h-9 items-center gap-1.5 border border-base-300 px-3 py-1.5 font-mono text-xs uppercase tracking-wide hover:border-accent hover:text-accent active:bg-base-300"
                >
                  {link.label}
                  {link.id === "cv" ? <Download className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
