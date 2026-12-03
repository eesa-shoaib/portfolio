import { X } from "lucide-react";
import { useRef, useState } from "react";
import { NavLink } from "react-router";

import { profile } from "../../lib/content";
import { StatusDot } from "../ui/StatusDot";
import { navLinks } from "./nav";

/**
 * A full-screen command list on small screens. The native dialog supplies the
 * focus trap, Esc handling and backdrop, so touch gets the same behaviour a
 * keyboard user expects.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
    setOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={openMenu}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex min-h-11 items-center border border-base-300 px-3 font-mono text-xs font-bold uppercase tracking-wide active:bg-base-300"
      >
        Menu
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-labelledby="mobile-menu-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="m-0 flex h-dvh max-h-none w-full max-w-none flex-col border-0 bg-base-200 p-0 text-base-content backdrop:bg-black/60 md:hidden"
      >
        <div className="flex min-h-14 items-center justify-between border-b border-base-300 px-4">
          <span
            id="mobile-menu-title"
            className="font-mono text-sm font-bold uppercase tracking-wide"
          >
            {profile.name}
          </span>
          <button
            type="button"
            onClick={closeMenu}
            className="flex min-h-11 items-center gap-1.5 px-2 font-mono text-xs uppercase tracking-wide active:bg-base-300"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Close
          </button>
        </div>

        <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col">
          <ul className="flex-1 overflow-y-auto">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `flex min-h-[var(--row-height)] items-center gap-2 border-b border-base-300 px-4 font-mono text-sm uppercase tracking-wide active:bg-base-300 ${
                      isActive ? "text-accent" : ""
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span aria-hidden="true" className="text-base-content/40">
                        {isActive ? ">" : "\u00a0"}
                      </span>
                      {link.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base-300 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] font-mono text-xs uppercase tracking-wide text-base-content/80">
            {profile.availability ? <StatusDot label={profile.availability} pulse /> : null}
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-2 w-2 bg-success" />
              {profile.location}
            </span>
          </div>
        </nav>
      </dialog>
    </div>
  );
}
