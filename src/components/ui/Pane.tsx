import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type PaneProps<T extends ElementType = "div"> = {
  as?: T;
  title?: ReactNode;
  titleAs?: "h1" | "h2" | "h3";
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "title" | "children" | "className">;

/**
 * A plain bordered section. No radius, no clip-path.
 * The title lives in a real heading inside the bordered header row.
 */
export function Pane<T extends ElementType = "div">({
  as,
  title,
  titleAs: Heading = "h2",
  actions,
  children,
  className = "",
  ...props
}: PaneProps<T>) {
  const Component = as ?? "div";

  return (
    <Component className={`border border-base-300 bg-base-200 ${className}`} {...props}>
      {title ? (
        <div className="flex min-h-9 items-center justify-between gap-3 border-b border-base-300 px-4 py-2">
          <Heading className="font-mono text-sm font-bold uppercase tracking-wide">
            {title}
          </Heading>
          {actions}
        </div>
      ) : null}
      <div className="p-4">{children}</div>
    </Component>
  );
}
