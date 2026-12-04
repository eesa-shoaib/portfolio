import type { ElementType, ReactNode } from "react";

type TitlebarProps = {
  title?: ReactNode;
  titleId?: string;
  titleAs?: "h1" | "h2" | "h3" | "span";
  actions?: ReactNode;
  onClose?: () => void;
  closeSubmit?: boolean;
  closeLabel?: string;
};

/**
 * System 7 title bar: horizontal stripes, centred name, close box only when
 * the window can actually close.
 */
export function Titlebar({
  title,
  titleId,
  titleAs,
  actions,
  onClose,
  closeSubmit = false,
  closeLabel = "Close",
}: TitlebarProps) {
  const Heading = (titleAs ?? "span") as ElementType;

  return (
    <div className="titlebar">
      {onClose || closeSubmit ? (
        <button
          type={closeSubmit ? "submit" : "button"}
          className="close-box"
          onClick={closeSubmit ? undefined : onClose}
          aria-label={closeLabel}
        />
      ) : null}
      {title ? (
        <Heading id={titleId} className="titlebar-name">
          {title}
        </Heading>
      ) : null}
      {actions ? <div className="titlebar-actions">{actions}</div> : null}
    </div>
  );
}
