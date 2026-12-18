import { hasMpg, sortByEfficiency } from "../../domain/vehicles.js";

export function chartBars(vehicles) {
  const rows = sortByEfficiency(vehicles).filter(hasMpg);
  const max = Math.max(0, ...rows.map((v) => v.mpg));
  return rows.map((v) => ({ id: v.id, label: v.model, value: v.mpg, ratio: max > 0 ? v.mpg / max : 0 }));
}

export function chartLabel(bars) {
  if (!bars.length) return "No data";
  return `MPG chart, ${bars.length} vehicles. Highest: ${bars[0].label} at ${bars[0].value} MPG.`;
}
