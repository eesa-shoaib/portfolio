import { Link, useParams } from "react-router";

import { ProjectDetail } from "../components/projects/ProjectDetail";
import { Pane } from "../components/ui/Pane";
import { getProject } from "../lib/content";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <Pane title="Not found">
        <p className="text-sm">That project does not exist.</p>
        <Link to="/projects" className="mt-3 inline-block font-mono text-xs uppercase tracking-wide hover:text-accent">
          Back to projects
        </Link>
      </Pane>
    );
  }

  return <ProjectDetail project={project} />;
}
