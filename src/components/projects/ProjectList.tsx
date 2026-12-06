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
      titleAs="h1"
      variant="list"
      actions={
        <span className="tabular-nums">
          {visible.length}/{projects.length}
        </span>
      }
      flush
    >
      <div className="details-bar">
        <label className="block">
          <span className="sr-only">Filter projects</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            className="field px-2 py-1 text-sm"
          />
        </label>
        <FilterChips items={chips} active={tech} onChange={setTech} />
      </div>

      <ul ref={listRef}>
        {visible.map((project) => {
          const isActive = project.slug === activeSlug;
          return (
            <li key={project.slug}>
              <Link
                to={`/projects/${project.slug}`}
                data-project-row
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[var(--row-height)] items-center px-3 text-sm last:border-b-0 ${
                  isActive ? "bg-base-100 text-base-content" : "hover-row"
                }`}
              >
                <span className="truncate">{project.name}</span>
              </Link>
            </li>
          );
        })}
        {visible.length === 0 ? (
          <li className="px-3 py-2 text-sm opacity-65">
            No projects match &quot;{query}&quot;.
          </li>
        ) : null}
      </ul>
    </Pane>
  );
}
