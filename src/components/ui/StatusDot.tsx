import { ascii } from "../../lib/ascii";

type StatusDotProps = {
  label: string;
  tone?: "success" | "error";
};

/** A colour glyph is never the only signal: the label is always rendered. */
export function StatusDot({ label, tone = "success" }: StatusDotProps) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wide">
      <span
        aria-hidden="true"
        className={tone === "success" ? "text-success" : "text-error"}
      >
        {ascii.here}
      </span>
      <span>{label}</span>
    </span>
  );
}
