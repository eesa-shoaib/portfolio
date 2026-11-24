type TagProps = {
  children: string;
  className?: string;
};

/** Outline tag. Text stays base-content; the border carries the accent. */
export function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center border border-secondary/60 px-2 py-0.5 font-mono text-xs uppercase tracking-wide text-base-content ${className}`}
    >
      {children}
    </span>
  );
}
