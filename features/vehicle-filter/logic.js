export const FUEL_TYPES = ["all", "petrol", "hybrid", "electric"];
export const MAX_QUERY_LENGTH = 100;

export function normalizeFilter(input = {}) {
  const query =
    typeof input.query === "string" ? input.query.trim().slice(0, MAX_QUERY_LENGTH) : "";
  const fuelType = FUEL_TYPES.includes(input.fuelType) ? input.fuelType : "all";
  return { query, fuelType };
}
