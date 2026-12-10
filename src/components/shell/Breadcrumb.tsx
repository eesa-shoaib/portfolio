import { Link } from "react-router";

import type { Crumb } from "../../lib/nav";

type BreadcrumbProps = {
  items: Crumb[];
};

/** Path under the menu bar, framed as a window so it is not loose on the desktop. */
export function Breadcrumb({ items }: BreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="window">
      <ol className="window-body flush flex flex-wrap items-center gap-1 px-3 py-1.5 text-xs uppercase tracking-wide">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1">
            {index > 0 ? (
              <span aria-hidden="true" className="opacity-55">
                /
              </span>
            ) : null}
            {item.to ? (
              <Link to={item.to} className="opacity-65 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
