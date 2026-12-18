export const LITRES_PER_UK_GALLON = 4.54609;
const RULES = {
  miles: { min: 1, max: 1_000_000, label: "Miles per year" },
  mpg: { min: 0, max: 1000, label: "MPG", exclusiveMin: true },
  price: { min: 0, max: 10, label: "Price per litre", exclusiveMin: true },
};

export function validate(raw) {
  const values = {}, errors = {};
  for (const [key, rule] of Object.entries(RULES)) {
    const text = String(raw[key] ?? "").trim();
    const n = Number(text);
    if (text === "" || !Number.isFinite(n)) errors[key] = `${rule.label} must be a number.`;
    else if (rule.exclusiveMin ? n <= rule.min : n < rule.min) errors[key] = `${rule.label} must be greater than ${rule.exclusiveMin ? rule.min : rule.min - 1}.`;
    else if (n > rule.max) errors[key] = `${rule.label} must be at most ${rule.max.toLocaleString("en-GB")}.`;
    else values[key] = n;
  }
  return { ok: Object.keys(errors).length === 0, values, errors };
}

export function annualCost({ miles, mpg, price }) {
  const litres = (miles * LITRES_PER_UK_GALLON) / mpg;
  return { litres: Math.round(litres * 10) / 10, cost: Math.round(litres * price * 100) / 100 };
}
