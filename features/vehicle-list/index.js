import { h } from "../../core/dom.js";
import { on } from "../../core/events.js";
import { filterVehicles, sortByEfficiency, summarize } from "./logic.js";

export function mount(root, { vehicles = [] } = {}) {
  let state = { filter: { query: "", fuelType: "all" } };

  function render() {
    const rows = sortByEfficiency(filterVehicles(vehicles, state.filter));
    const { count, avgMpg } = summarize(rows);

    const summary = h("p", { class: "muted", "aria-live": "polite" },
      `${count} vehicles` + (avgMpg === null ? "" : ` · average ${avgMpg} MPG`));

    const body = rows.length
      ? h("table", {},
          h("thead", {}, h("tr", {}, h("th", {}, "Model"), h("th", {}, "Fuel"), h("th", {}, "MPG"))),
          h("tbody", {}, rows.map((v) =>
            h("tr", {}, h("td", {}, v.model), h("td", {}, v.fuelType), h("td", {}, v.mpg ?? "—")))))
      : h("p", {}, "No vehicles match your filter.");

    root.replaceChildren(summary, body);
  }

  const unsubscribe = on("vehicle-filter:changed", (filter) => {
    state = { ...state, filter };
    render();
  });

  render();
  return {
    destroy() {
      unsubscribe();
      root.replaceChildren();
    },
  };
}
