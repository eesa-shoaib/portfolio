type FilterChipsProps = {
  items: string[];
  active: string | null;
  onChange: (value: string | null) => void;
};

export function FilterChips({ items, active, onChange }: FilterChipsProps) {
  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-1">
      <Chip label="All" active={active === null} onClick={() => onChange(null)} />
      {items.map((item) => (
        <Chip
          key={item}
          label={item}
          active={active === item}
          onClick={() => onChange(active === item ? null : item)}
        />
      ))}
    </div>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`bevel min-w-0 px-2 text-sm ${active ? "bevel-default" : ""}`}
    >
      {label}
    </button>
  );
}
