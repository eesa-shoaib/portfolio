import { Link, useParams } from "react-router";

import { ProjectDetail } from "../components/projects/ProjectDetail";
import { Pane } from "../components/ui/Pane";
import { getProject, projects } from "../lib/content";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : projects[0];

  if (!project) {
    return (
      <Pane title="Not found" titleAs="h1">
        <p className="text-sm">That project does not exist.</p>
        <Link to="/projects" className="bevel mt-3">
          Back to projects
        </Link>
      </Pane>
    );
  }

  return <ProjectDetail project={project} />;
}
