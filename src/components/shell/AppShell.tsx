import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router";

import { crumbsFor } from "../../lib/nav";
import { usePageMeta } from "../../lib/usePageMeta";
import { ShortcutsDialog } from "../shortcuts/ShortcutsDialog";
import { useHotkeys } from "../shortcuts/useHotkeys";
import { Breadcrumb } from "./Breadcrumb";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Starfield } from "./Starfield";

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstRender = useRef(true);

  usePageMeta();
  useHotkeys({ help: () => dialogRef.current?.showModal() });

  // On client navigation, move focus to the new page heading so keyboard and
  // screen-reader users do not stay on a link from the previous page.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const main = document.getElementById("main");
    const target = main?.querySelector<HTMLElement>("h1") ?? main;
    if (!target) return;

    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="relative z-0 flex min-h-dvh flex-col">
      <Starfield />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:border focus:border-base-content focus:bg-base-100 focus:px-3 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>

        <Header />

        <main
          id="main"
          className="shell flex flex-1 flex-col space-y-4 pt-1.5 pb-16 md:space-y-5 md:pt-1.5 md:pb-20"
        >
          <Breadcrumb items={crumbsFor(pathname)} />
          {children}
        </main>

        <Footer onShowHelp={() => dialogRef.current?.showModal()} />
        <ShortcutsDialog ref={dialogRef} />
      </div>
    </div>
  );
}
