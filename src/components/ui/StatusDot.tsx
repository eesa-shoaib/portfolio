type StatusDotProps = {
  label: string;
  tone?: "success" | "error";
  pulse?: boolean;
};

/** A colour dot is never the only signal: the label is always rendered. */
export function StatusDot({ label, tone = "success", pulse = false }: StatusDotProps) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide">
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 ${tone === "success" ? "bg-success" : "bg-error"} ${
          pulse ? "status-pulse" : ""
        }`}
      />
      <span>{label}</span>
    </span>
  );
}
