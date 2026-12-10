import { useRef, useState } from "react";
import { NavLink } from "react-router";

import { profile } from "../../lib/content";
import { Titlebar } from "../ui/Titlebar";
import { navLinks } from "./nav";

/**
 * Menu window on small screens. The native dialog supplies the focus trap,
 * Esc handling and backdrop.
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
        className="menu-title flex min-h-10 items-center px-3"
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
        className="window menu-sheet p-0 text-base-100 backdrop:bg-black/50 md:hidden"
      >
        <Titlebar title="Menu" titleId="mobile-menu-title" titleAs="span" onClose={closeMenu} />

        <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col">
          <ul className="flex-1 overflow-y-auto">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMenu}
                  className="menu-row flex min-h-11 items-center px-3 text-lg"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="label meta border-t border-current px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            {profile.location}
          </div>
        </nav>
      </dialog>
    </div>
  );
}
