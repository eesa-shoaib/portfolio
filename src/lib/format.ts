const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2026-07" -> "Jul 2026" */
export function formatMonth(value: string) {
  const [year, month] = value.split("-");
  const index = Number(month) - 1;
  const name = MONTHS[index];
  return name ? `${name} ${year}` : value;
}

/** ("2025-07", "2025-08") -> "Jul 2025 – Aug 2025"; null end -> "Present". */
export function formatRange(start: string, end: string | null) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
}
