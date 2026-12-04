import type { ReactNode } from "react";

type DisclosureProps = {
  summary: ReactNode;
  children: ReactNode;
};

/** Native details/summary: keyboard and screen-reader support for free. */
export function Disclosure({ summary, children }: DisclosureProps) {
  return (
    <details className="group border-b border-current/20 last:border-b-0">
      <summary className="hover-row flex min-h-[var(--row-height)] cursor-pointer list-none items-center gap-4 px-3 group-open:bg-black/5 [&::-webkit-details-marker]:hidden">
        {summary}
        <span aria-hidden="true" className="ml-auto shrink-0 opacity-55 group-open:hidden">
          +
        </span>
        <span aria-hidden="true" className="ml-auto hidden shrink-0 opacity-55 group-open:inline">
          -
        </span>
      </summary>
      <div className="px-3 pb-3">{children}</div>
    </details>
  );
}
