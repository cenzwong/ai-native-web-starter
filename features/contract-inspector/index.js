import { h } from "../../core/dom.js";
import { buildEventGraph } from "./logic.js";

export function mount(root, { contracts = [] } = {}) {
  const { edges, orphans, unused } = buildEventGraph(contracts);
  const table = h("table", {},
    h("thead", {}, h("tr", {}, h("th", {}, "Feature"), h("th", {}, "Emits"), h("th", {}, "Consumes"))),
    h("tbody", {}, contracts.map((c) => h("tr", {},
      h("td", {}, h("code", {}, c.name)),
      h("td", {}, Object.keys(c.emits ?? {}).join(", ") || "—"),
      h("td", {}, (c.consumes ?? []).join(", ") || "—")))));
  const edgeList = h("ul", {}, edges.map((e) =>
    h("li", {}, h("code", {}, e.from), " → ", h("code", {}, e.to), h("span", { class: "muted" }, ` via ${e.event}`))));
  root.replaceChildren(
    h("h3", {}, "Features"), table,
    h("h3", {}, `Event flow (${edges.length} edges)`), edgeList,
    h("p", { class: "muted" },
      `Orphan events: ${orphans.length ? orphans.map((o) => o.event).join(", ") : "none"}. `,
      `Emitted but unused: ${unused.length ? unused.join(", ") : "none"}.`));
  return { destroy() { root.replaceChildren(); } };
}
