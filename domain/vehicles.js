// Shared, pure vehicle logic. Used by several features. No DOM.
export const hasMpg = (v) => typeof v.mpg === "number" && Number.isFinite(v.mpg);

export function filterVehicles(vehicles, { query = "", fuelType = "all" } = {}) {
  const needle = query.toLowerCase();
  return vehicles.filter((v) =>
    (fuelType === "all" || v.fuelType === fuelType) &&
    (needle === "" || String(v.model).toLowerCase().includes(needle)));
}

export function sortByEfficiency(vehicles) {
  return [...vehicles].sort((a, b) => {
    if (!hasMpg(a) && !hasMpg(b)) return 0;
    if (!hasMpg(a)) return 1;
    if (!hasMpg(b)) return -1;
    return b.mpg - a.mpg;
  });
}

export function summarize(vehicles) {
  const withMpg = vehicles.filter(hasMpg);
  const avgMpg = withMpg.length
    ? Math.round((withMpg.reduce((sum, v) => sum + v.mpg, 0) / withMpg.length) * 10) / 10
    : null;
  return { count: vehicles.length, avgMpg };
}
