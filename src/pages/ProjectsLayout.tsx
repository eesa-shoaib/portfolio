import { Outlet, useMatch } from "react-router";

import { ProjectList } from "../components/projects/ProjectList";

export default function ProjectsLayout() {
  const match = useMatch("/projects/:slug");
  const activeSlug = match?.params.slug;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[18rem_minmax(0,1fr)] md:items-start">
      <div className={activeSlug ? "hidden md:block" : ""}>
        <ProjectList activeSlug={activeSlug} />
      </div>
      <div className={activeSlug ? "" : "hidden md:block"}>
        <Outlet />
      </div>
    </div>
  );
}
