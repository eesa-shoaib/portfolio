import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router";

import { crumbsFor } from "../../lib/nav";
import { usePageMeta } from "../../lib/usePageMeta";
import { ShortcutsDialog } from "../shortcuts/ShortcutsDialog";
import { useHotkeys } from "../shortcuts/useHotkeys";
import { Breadcrumb } from "./Breadcrumb";
import { Header } from "./Header";
import { KeyBar } from "./KeyBar";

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
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:border focus:border-primary focus:bg-base-100 focus:px-3 focus:py-2 focus:font-mono focus:text-sm"
      >
        Skip to content
      </a>

      <Header />
      <Breadcrumb items={crumbsFor(pathname)} />

      <main id="main" className="mx-auto w-full max-w-[80rem] flex-1 px-4 py-6">
        {children}
      </main>

      <KeyBar onShowHelp={() => dialogRef.current?.showModal()} />
      <ShortcutsDialog ref={dialogRef} />
    </div>
  );
}
