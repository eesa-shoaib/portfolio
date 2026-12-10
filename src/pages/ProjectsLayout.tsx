import { useEffect, useRef } from "react";
import { Outlet, useMatch } from "react-router";

import { ProjectList } from "../components/projects/ProjectList";
import { projects } from "../lib/content";

export default function ProjectsLayout() {
  const match = useMatch("/projects/:slug");
  const slug = match?.params.slug;
  const activeSlug = slug ?? projects[0]?.slug;
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!slug) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [slug]);

  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
      <div className="min-w-0">
        <ProjectList activeSlug={activeSlug} />
      </div>
      <div ref={detailRef} className="min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
