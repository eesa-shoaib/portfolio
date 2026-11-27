import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";

import { navLinkClass, navLinks } from "./nav";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex items-center gap-2 border border-base-300 px-2 py-1 font-mono text-xs font-bold uppercase tracking-wide"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        {open ? "Close" : "Menu"}
      </button>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-base-300 bg-base-200 px-4 py-2"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `${navLinkClass(isActive)} block border-b-0`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
