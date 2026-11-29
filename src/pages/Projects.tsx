import { Pane } from "../components/ui/Pane";
import { Tag } from "../components/ui/Tag";
import { projects } from "../lib/content";

export default function ProjectsPage() {
  const stacks = [...new Set(projects.flatMap((project) => project.stack))].sort();

  return (
    <Pane title="Overview">
      <h1 className="sr-only">Projects</h1>
      <p className="max-w-[68ch] text-sm leading-relaxed">
        {projects.length} projects. Filter the list with the chips or press{" "}
        <kbd className="kbd">/</kbd>, then open a project to read what it does and how it was
        built.
      </p>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs uppercase tracking-wide text-base-content/80">
        <span>{projects.filter((project) => project.featured).length} featured</span>
        <span>{stacks.length} technologies</span>
      </div>

      <div className="mt-5">
        <p className="font-mono text-xs uppercase tracking-wide text-base-content/80">
          Stacks used
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stacks.map((name) => (
            <Tag key={name}>{name}</Tag>
          ))}
        </div>
      </div>
    </Pane>
  );
}
