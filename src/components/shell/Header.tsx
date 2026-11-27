import { Download } from "lucide-react";
import { Link } from "react-router";

import { profile } from "../../lib/content";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur">
      <div className="relative mx-auto flex min-h-14 max-w-[80rem] items-center gap-4 px-4">
        <Link
          to="/"
          className="shrink-0 font-mono text-sm font-bold uppercase tracking-wide hover:text-accent"
        >
          {profile.name}
        </Link>

        <NavLinks />
        <MobileMenu />

        <a
          href={profile.cv}
          download
          className="ml-auto flex items-center gap-1.5 border border-base-300 px-2 py-1 font-mono text-xs font-bold uppercase tracking-wide hover:border-accent hover:text-accent"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          CV
        </a>
      </div>
    </header>
  );
}
