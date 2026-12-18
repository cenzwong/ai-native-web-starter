import { h, s } from "../../core/dom.js";
import { on } from "../../core/events.js";
import { filterVehicles } from "../../domain/vehicles.js";
import { chartBars, chartLabel } from "./logic.js";

const WIDTH = 640, ROW = 34, LABEL_W = 150, VALUE_W = 60;

export function mount(root, { vehicles = [] } = {}) {
  let state = { filter: { query: "", fuelType: "all" } };

  function render() {
    const bars = chartBars(filterVehicles(vehicles, state.filter));
    if (!bars.length) return root.replaceChildren(h("p", { class: "muted" }, "Nothing to chart."));
    const barMax = WIDTH - LABEL_W - VALUE_W;
    const svg = s("svg", { viewBox: `0 0 ${WIDTH} ${bars.length * ROW}`, role: "img", "aria-label": chartLabel(bars),
                           style: "width:100%;height:auto;display:block" },
      bars.map((b, i) => {
        const y = i * ROW, w = Math.max(2, b.ratio * barMax);
        return s("g", {},
          s("text", { x: 0, y: y + 22, fill: "currentColor", "font-size": 14 }, b.label),
          s("rect", { x: LABEL_W, y: y + 6, width: w, height: ROW - 12, rx: 4, fill: "var(--color-accent)" },
            s("title", {}, `${b.label}: ${b.value} MPG`)),
          s("text", { x: LABEL_W + w + 8, y: y + 22, fill: "currentColor", "font-size": 13 }, String(b.value)));
      }));
    root.replaceChildren(svg);
  }

  const off = on("vehicle-filter:changed", (filter) => { state = { ...state, filter }; render(); });
  render();
  return { destroy() { off(); root.replaceChildren(); } };
}
