type TagProps = {
  children: string;
  className?: string;
};

/** A small ink-outlined label. Colour follows the window. */
export function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-baseline border border-current/40 px-1 text-xs tracking-wide ${className}`}
    >
      {children}
    </span>
  );
}
