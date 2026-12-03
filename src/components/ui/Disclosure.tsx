import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

type DisclosureProps = {
  summary: ReactNode;
  children: ReactNode;
};

/** Native details/summary: keyboard and screen-reader support for free. */
export function Disclosure({ summary, children }: DisclosureProps) {
  return (
    <details className="group border-b border-base-300 last:border-b-0">
      <summary className="flex min-h-[var(--row-height)] cursor-pointer list-none items-center gap-4 px-4 py-2 hover:bg-base-300/40 active:bg-base-300 [&::-webkit-details-marker]:hidden">
        {summary}
        <ChevronDown
          aria-hidden="true"
          className="ml-auto h-4 w-4 shrink-0 text-base-content/80 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="px-4 pb-4">{children}</div>
    </details>
  );
}
