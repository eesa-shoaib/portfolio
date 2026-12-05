import { NavLink } from "react-router";

import { navLinks } from "./nav";

/** Menu titles. The inverted open title is the only marker. */
export function NavLinks() {
  return (
    <nav aria-label="Main" className="hidden items-stretch md:flex">
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/"}
          className="menu-title flex items-center px-3"
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
