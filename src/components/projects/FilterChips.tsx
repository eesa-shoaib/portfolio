type FilterChipsProps = {
  items: string[];
  active: string | null;
  onChange: (value: string | null) => void;
};

function chipClass(isActive: boolean) {
  return `border px-2 py-0.5 font-mono text-xs uppercase tracking-wide transition-colors active:bg-base-300 ${
    isActive
      ? "border-accent text-accent"
      : "border-base-300 text-base-content/80 hover:border-base-content/40 hover:text-base-content"
  }`;
}

export function FilterChips({ items, active, onChange }: FilterChipsProps) {
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      <button type="button" aria-pressed={active === null} onClick={() => onChange(null)} className={chipClass(active === null)}>
        All
      </button>
      {items.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={active === item}
          onClick={() => onChange(active === item ? null : item)}
          className={chipClass(active === item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
