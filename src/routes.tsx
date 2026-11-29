import type { RouteObject } from "react-router";

import { RootLayout } from "./components/RootLayout";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";
import ExperiencePage from "./pages/Experience";
import HomePage from "./pages/Home";
import NotFoundPage from "./pages/NotFound";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ProjectsPage from "./pages/Projects";
import ProjectsLayout from "./pages/ProjectsLayout";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "projects",
        element: <ProjectsLayout />,
        children: [
          { index: true, element: <ProjectsPage /> },
          { path: ":slug", element: <ProjectDetailPage /> },
        ],
      },
      { path: "experience", element: <ExperiencePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
