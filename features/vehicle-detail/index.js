import { h } from "../../core/dom.js";
import { emit, on } from "../../core/events.js";
import { efficiencyBand, findVehicle } from "./logic.js";

export function mount(root, { vehicles = [] } = {}) {
  const content = h("div", {});
  const dialog = h("dialog", { "aria-labelledby": "vehicle-detail-title",
      style: "border:1px solid var(--color-border);border-radius:var(--radius);background:var(--color-bg);color:var(--color-text);padding:var(--space-4);min-width:min(420px,90vw)" },
    content,
    h("form", { method: "dialog", style: "margin-top:var(--space-3);text-align:right" }, h("button", { type: "submit" }, "Close")));

  const off = on("vehicle-list:selected", ({ id }) => {
    const v = findVehicle(vehicles, id);
    if (!v) return;
    content.replaceChildren(
      h("h3", { id: "vehicle-detail-title", style: "margin-top:0" }, v.model),
      h("dl", { style: "display:grid;grid-template-columns:auto 1fr;gap:var(--space-1) var(--space-3)" },
        h("dt", { class: "muted" }, "Fuel type"), h("dd", { style: "margin:0" }, v.fuelType),
        h("dt", { class: "muted" }, "MPG"), h("dd", { style: "margin:0" }, v.mpg ?? "—"),
        h("dt", { class: "muted" }, "Band"), h("dd", { style: "margin:0;font-weight:700;color:var(--color-accent)" }, efficiencyBand(v))),
      h("p", { class: "muted", style: "font-size:0.85rem" }, "Bands are illustrative, not an official rating."));
    if (!dialog.open) dialog.showModal();
    emit("vehicle-detail:opened", { id });
  });

  root.replaceChildren(h("p", { class: "muted" }, "Click “Details” on any row in the table above. Native <dialog>: focus trap and Esc to close come free."), dialog);
  return { destroy() { off(); dialog.close(); root.replaceChildren(); } };
}
