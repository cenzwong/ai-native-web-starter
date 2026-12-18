import { h } from "../../core/dom.js";
import { emit, on } from "../../core/events.js";
import { filterVehicles, sortByEfficiency, summarize } from "../../domain/vehicles.js";
import { summaryText } from "./logic.js";

export function mount(root, { vehicles = [] } = {}) {
  let state = { filter: { query: "", fuelType: "all" } };

  function render() {
    const rows = sortByEfficiency(filterVehicles(vehicles, state.filter));
    const summary = h("p", { class: "muted", "aria-live": "polite" }, summaryText(summarize(rows)));
    const body = rows.length
      ? h("table", {},
          h("thead", {}, h("tr", {}, h("th", {}, "Model"), h("th", {}, "Fuel"), h("th", {}, "MPG"), h("th", {}, h("span", { class: "muted" }, "Action")))),
          h("tbody", {}, rows.map((v) =>
            h("tr", {},
              h("td", {}, v.model), h("td", {}, v.fuelType), h("td", {}, v.mpg ?? "—"),
              h("td", {}, h("button", { type: "button", "aria-label": `Details for ${v.model}`,
                onclick: () => emit("vehicle-list:selected", { id: v.id, model: v.model, mpg: v.mpg ?? null }) }, "Details"))))))
      : h("p", {}, "No vehicles match your filter.");
    root.replaceChildren(summary, body);
  }

  const off = on("vehicle-filter:changed", (filter) => { state = { ...state, filter }; render(); });
  render();
  return { destroy() { off(); root.replaceChildren(); } };
}
