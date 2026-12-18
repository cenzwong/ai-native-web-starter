import { h } from "../../core/dom.js";
import { emit } from "../../core/events.js";
import { FUEL_TYPES, normalizeFilter } from "./logic.js";

export function mount(root) {
  let state = normalizeFilter();

  function update(partial) {
    state = normalizeFilter({ ...state, ...partial });
    emit("vehicle-filter:changed", state);
  }

  const form = h("form", { class: "stack", role: "search", onsubmit: (e) => e.preventDefault() },
    h("label", {}, "Model",
      h("input", { type: "search", name: "query", placeholder: "e.g. Corolla",
        oninput: (e) => update({ query: e.target.value }) })),
    h("label", {}, "Fuel type",
      h("select", { name: "fuelType", onchange: (e) => update({ fuelType: e.target.value }) },
        FUEL_TYPES.map((type) => h("option", { value: type }, type)))),
  );

  root.replaceChildren(form);
  return { destroy: () => root.replaceChildren() };
}
