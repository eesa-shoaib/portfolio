import { Link, useLocation } from "react-router";

const pages = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <div className="space-y-6">
      <h1 className="font-mono text-2xl font-bold uppercase">404</h1>

      <p className="font-mono text-sm">
        No such file or directory:{" "}
        {/* The prerendered 404 shows a placeholder; the live path replaces it. */}
        <span className="text-danger" suppressHydrationWarning>
          {pathname}
        </span>
      </p>

      <ul className="flex flex-wrap gap-2">
        {pages.map((page) => (
          <li key={page.to}>
            <Link
              to={page.to}
              className="border border-base-300 px-3 py-1.5 font-mono text-xs uppercase tracking-wide hover:border-accent hover:text-accent"
            >
              {page.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
