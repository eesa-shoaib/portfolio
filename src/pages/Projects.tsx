import { Pane } from "../components/ui/Pane";
import { Tag } from "../components/ui/Tag";
import { projects } from "../lib/content";

export default function ProjectsPage() {
  const stacks = [...new Set(projects.flatMap((project) => project.stack))].sort();

  return (
    <Pane title="Overview" titleAs="h2">
      <p className="max-w-[68ch] leading-relaxed">
        {projects.length} projects. Filter the list with the chips or press{" "}
        <kbd className="keycap">/</kbd>, then open a project to read what it does and how it was
        built.
      </p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-wide opacity-65">
        <span>{projects.filter((project) => project.featured).length} featured</span>
        <span aria-hidden="true">|</span>
        <span>{stacks.length} technologies</span>
      </div>

      <div className="mt-4">
        <p className="text-xs uppercase tracking-wide opacity-65">Stacks used</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stacks.map((name) => (
            <Tag key={name}>{name}</Tag>
          ))}
        </div>
      </div>
    </Pane>
  );
}
