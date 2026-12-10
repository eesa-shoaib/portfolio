import type { ElementType, ReactNode } from "react";

function Brick({ children }: { children?: ReactNode }) {
  return (
    <div className="titlebar-brick">
      {children}
      <span className="titlebar-iso-side" aria-hidden="true" />
      <span className="titlebar-iso-bottom" aria-hidden="true" />
    </div>
  );
}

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

  const close = onClose || closeSubmit ? (
    <button
      type={closeSubmit ? "submit" : "button"}
      className="close-box"
      onClick={closeSubmit ? undefined : onClose}
      aria-label={closeLabel}
    />
  ) : null;

  return (
    <div className="titlebar">
      <Brick>{close}</Brick>
      {title ? (
        <Heading id={titleId} className="titlebar-name">
          {title}
        </Heading>
      ) : (
        <span className="titlebar-name" />
      )}
      <Brick>{actions ? <div className="titlebar-actions">{actions}</div> : null}</Brick>
    </div>
  );
}
