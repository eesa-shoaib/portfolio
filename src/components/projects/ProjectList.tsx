import { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";

import { projectFilterTechs, projects } from "../../lib/content";
import { useHotkeys } from "../shortcuts/useHotkeys";
import { Pane } from "../ui/Pane";
import { FilterChips } from "./FilterChips";

type ProjectListProps = {
  activeSlug?: string;
};

export function ProjectList({ activeSlug }: ProjectListProps) {
  const [query, setQuery] = useState("");
  const [tech, setTech] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();

  const chips = useMemo(() => projectFilterTechs(), []);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTech = !tech || project.stack.includes(tech);
      const matchesText =
        !needle ||
        [project.name, project.summary, ...project.stack].some((value) =>
          value.toLowerCase().includes(needle),
        );
      return matchesTech && matchesText;
    });
  }, [query, tech]);

  function moveFocus(direction: 1 | -1) {
    const rows = [
      ...(listRef.current?.querySelectorAll<HTMLAnchorElement>("[data-project-row]") ?? []),
    ];
    if (rows.length === 0) return;

    const current = rows.indexOf(document.activeElement as HTMLAnchorElement);
    const next =
      current === -1
        ? direction === 1
          ? 0
          : rows.length - 1
        : (current + direction + rows.length) % rows.length;

    rows[next]?.focus();
  }

  function stepProject(direction: 1 | -1) {
    const current = window.location.pathname.match(/^\/projects\/([^/]+)/)?.[1];
    const index = projects.findIndex((project) => project.slug === current);
    const start = index === -1 ? (direction === 1 ? -1 : 0) : index;
    const next = projects[(start + direction + projects.length) % projects.length];
    if (next) navigate(`/projects/${next.slug}`);
  }

  function clearFilter() {
    setQuery("");
    setTech(null);
    listRef.current?.querySelector<HTMLAnchorElement>("[data-project-row]")?.focus();
  }

  useHotkeys({
    filter: () => inputRef.current?.focus(),
    down: () => moveFocus(1),
    up: () => moveFocus(-1),
    prev: () => stepProject(-1),
    next: () => stepProject(1),
    escape: clearFilter,
  });

  return (
    <Pane
      title="Projects"
      titleAs="h2"
      variant="list"
      flush
    >
      <div className="details-bar">
        <div className="flex items-center gap-3">
          <label className="min-w-0 flex-1">
            <span className="sr-only">Filter projects</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              className="field px-2 py-1"
            />
          </label>
          <p className="shrink-0 text-[1.05rem] leading-none tabular-nums">
            {visible.length}/{projects.length}
          </p>
        </div>
        <FilterChips items={chips} active={tech} onChange={setTech} />
      </div>

      <ul ref={listRef} className="px-2 py-1">
        {visible.map((project) => {
          const isActive = project.slug === activeSlug;
          return (
            <li key={project.slug} className="border-b border-base-100 last:border-b-0">
              <Link
                to={`/projects/${project.slug}`}
                data-project-row
                aria-current={isActive ? "page" : undefined}
                className={`block px-3 py-2 ${
                  isActive ? "bg-base-100 text-base-content" : "hover-row"
                }`}
              >
                <span className="block font-[family-name:var(--font-chicago)] text-xl leading-none">
                  {project.name}
                </span>
                <span className="mt-1 block leading-snug">{project.summary}</span>
              </Link>
            </li>
          );
        })}
        {visible.length === 0 ? (
          <li className="meta px-3 py-2 text-sm">
            No projects match &quot;{query}&quot;.
          </li>
        ) : null}
      </ul>
    </Pane>
  );
}
