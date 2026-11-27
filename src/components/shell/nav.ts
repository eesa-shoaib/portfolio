export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function navLinkClass(isActive: boolean) {
  return `border-b-2 px-3 py-2 font-mono text-sm uppercase tracking-wide transition-colors ${
    isActive
      ? "border-primary text-accent"
      : "border-transparent text-base-content/80 hover:text-accent"
  }`;
}
