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

/** ("2026-07", "2026-08") -> "Jul–Aug 2026". Same year drops the repeated year. */
export function formatTenure(start: string, end: string | null) {
  const [startYear, startMonth] = start.split("-");
  const startName = MONTHS[Number(startMonth) - 1];
  if (!startName) return formatRange(start, end);
  if (!end) return `${startName} ${startYear}–Present`;

  const [endYear, endMonth] = end.split("-");
  const endName = MONTHS[Number(endMonth) - 1];
  if (!endName) return formatRange(start, end);
  if (startYear === endYear) return `${startName}–${endName} ${startYear}`;
  return `${startName} ${startYear}–${endName} ${endYear}`;
}
