import { h } from "../../core/dom.js";
import { emit, on } from "../../core/events.js";
import { validate, annualCost } from "./logic.js";

const FIELDS = [
  { key: "miles", label: "Miles per year", value: "8000", step: "100" },
  { key: "mpg", label: "MPG (UK)", value: "55", step: "0.1" },
  { key: "price", label: "Price per litre (£)", value: "1.45", step: "0.01" },
];

export function mount(root) {
  let state = Object.fromEntries(FIELDS.map((f) => [f.key, f.value]));
  const inputs = {}, errorEls = {};
  const output = h("output", { "aria-live": "polite", style: "display:block;margin-top:var(--space-3);font-size:1.2rem" });

  function render() {
    const { ok, values, errors } = validate(state);
    for (const f of FIELDS) {
      errorEls[f.key].textContent = errors[f.key] ?? "";
      inputs[f.key].setAttribute("aria-invalid", String(Boolean(errors[f.key])));
    }
    if (!ok) return output.replaceChildren(h("span", { class: "muted" }, "Fix the highlighted fields to see a result."));
    const { litres, cost } = annualCost(values);
    output.replaceChildren("≈ ", h("strong", {}, `£${cost.toLocaleString("en-GB", { minimumFractionDigits: 2 })}`),
      h("span", { class: "muted" }, ` per year · ${litres.toLocaleString("en-GB")} litres`));
    return { litres, cost };
  }

  const form = h("form", { class: "stack", onsubmit: (e) => e.preventDefault(), novalidate: true },
    FIELDS.map((f) => {
      inputs[f.key] = h("input", { id: `fcc-${f.key}`, type: "number", inputmode: "decimal", step: f.step, value: f.value,
        "aria-describedby": `fcc-${f.key}-err`,
        oninput: (e) => { state = { ...state, [f.key]: e.target.value }; render(); },
        onchange: () => { const r = render(); if (r) emit("fuel-cost-calculator:calculated", r); } });
      errorEls[f.key] = h("span", { id: `fcc-${f.key}-err`, class: "error" });
      return h("div", { class: "field" }, h("label", { for: `fcc-${f.key}` }, f.label), inputs[f.key], errorEls[f.key]);
    }));

  const off = on("vehicle-list:selected", ({ mpg }) => {
    if (typeof mpg !== "number") return;
    state = { ...state, mpg: String(mpg) };
    inputs.mpg.value = state.mpg;
    const r = render(); if (r) emit("fuel-cost-calculator:calculated", r);
  });

  root.replaceChildren(form, output);
  render();
  return { destroy() { off(); root.replaceChildren(); } };
}
