import type { ReactNode } from "react";

type DataRowProps = {
  children: ReactNode;
  className?: string;
};

/** A single row in a list or table. Height follows the pointer type. */
export function DataRow({ children, className = "" }: DataRowProps) {
  return (
    <div
      className={`data-row flex min-h-[var(--row-height)] flex-wrap items-center gap-x-4 gap-y-1 border-b border-current/20 px-3 last:border-b-0 ${className}`}
    >
      {children}
    </div>
  );
}
