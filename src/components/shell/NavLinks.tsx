import { NavLink } from "react-router";

import { navLinkClass, navLinks } from "./nav";

export function NavLinks() {
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/"}
          className={({ isActive }) => navLinkClass(isActive)}
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
