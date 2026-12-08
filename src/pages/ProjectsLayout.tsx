import { useEffect, useRef } from "react";
import { Outlet, useMatch } from "react-router";

import { ProjectList } from "../components/projects/ProjectList";

export default function ProjectsLayout() {
  const match = useMatch("/projects/:slug");
  const activeSlug = match?.params.slug;
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeSlug) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [activeSlug]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
      <div>
        <ProjectList activeSlug={activeSlug} />
      </div>
      <div ref={detailRef} className={activeSlug ? "" : "hidden lg:block"}>
        <Outlet />
      </div>
    </div>
  );
}
