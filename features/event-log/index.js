import { h } from "../../core/dom.js";
import { on } from "../../core/events.js";
import { appendEntry, formatDetail, WATCHED_EVENTS } from "./logic.js";

export function mount(root) {
  let state = { entries: [] };
  const list = h("ol", { "aria-live": "polite", style: "list-style:none;padding:0;margin:var(--space-3) 0 0;font-family:var(--mono);font-size:0.85rem" });

  function render() {
    if (!state.entries.length) return list.replaceChildren(h("li", { class: "muted" }, "Interact with anything on this page…"));
    list.replaceChildren(...state.entries.map((e) => h("li", { style: "padding:var(--space-1) 0;border-bottom:1px solid var(--color-border)" },
      h("span", { class: "muted" }, e.time + "  "), h("strong", { style: "color:var(--color-accent)" }, e.name), "  ", formatDetail(e.detail))));
  }

  const offs = WATCHED_EVENTS.map((name) => on(name, (detail) => {
    state = { ...state, entries: appendEntry(state.entries, { name, detail, time: new Date().toLocaleTimeString("en-GB") }) };
    render();
  }));

  root.replaceChildren(
    h("button", { type: "button", onclick: () => { state = { ...state, entries: [] }; render(); } }, "Clear"), list);
  render();
  return { destroy() { offs.forEach((off) => off()); root.replaceChildren(); } };
}
