import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { Titlebar } from "./Titlebar";

export type PaneVariant = "document" | "list" | "split";

type PaneProps<T extends ElementType = "div"> = {
  as?: T;
  title?: ReactNode;
  titleAs?: "h1" | "h2" | "h3";
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  flush?: boolean;
  variant?: PaneVariant;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "title" | "children" | "className">;

/**
 * A System 7 window. Title bar, double ink frame, paper face. Colour comes
 * from the theme tokens so the chrome stays earth-toned on the dark desktop.
 */
export function Pane<T extends ElementType = "div">({
  as,
  title,
  titleAs,
  actions,
  children,
  className = "",
  flush = false,
  variant = "document",
  ...props
}: PaneProps<T>) {
  const Component = as ?? "div";
  const tone = variant === "document" ? "" : ` window-${variant}`;

  return (
    <Component className={`window${tone} ${className}`} {...props}>
      {title || actions ? (
        <Titlebar title={title} titleAs={titleAs ?? (title ? "h2" : undefined)} actions={actions} />
      ) : null}
      <div className={`window-body${flush ? " flush" : ""}`}>{children}</div>
    </Component>
  );
}
