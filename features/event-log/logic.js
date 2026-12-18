export const WATCHED_EVENTS = [
  "vehicle-filter:changed", "vehicle-list:selected", "vehicle-detail:opened",
  "fuel-cost-calculator:calculated", "tabs:changed", "theme-toggle:changed",
];
export const MAX_ENTRIES = 12;

export const appendEntry = (entries, entry, max = MAX_ENTRIES) => [entry, ...entries].slice(0, max);

export function formatDetail(detail, limit = 100) {
  if (detail === undefined) return "";
  const text = JSON.stringify(detail) ?? "";
  return text.length > limit ? text.slice(0, limit - 1) + "…" : text;
}
