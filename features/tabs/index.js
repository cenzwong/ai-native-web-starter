import { h } from "../../core/dom.js";
import { emit } from "../../core/events.js";
import { nextIndex } from "./logic.js";

let instance = 0;

export function mount(root, { tabs = [] } = {}) {
  if (!tabs.length) { root.replaceChildren(); return { destroy() {} }; }
  const prefix = `tabs-${++instance}`;
  let state = { active: 0 };

  const buttons = tabs.map((t, i) => h("button", {
    type: "button", role: "tab", id: `${prefix}-tab-${t.id}`, "aria-controls": `${prefix}-panel-${t.id}`,
    style: "border-radius:var(--radius) var(--radius) 0 0;border-bottom:none",
    onclick: () => select(i),
    onkeydown: (e) => { const n = nextIndex(state.active, e.key, tabs.length); if (n !== state.active) { e.preventDefault(); select(n, true); } },
  }, t.label));
  const panels = tabs.map((t) => h("div", { role: "tabpanel", id: `${prefix}-panel-${t.id}`, "aria-labelledby": `${prefix}-tab-${t.id}`, tabindex: 0,
    style: "border:1px solid var(--color-border);border-radius:0 var(--radius) var(--radius) var(--radius);padding:var(--space-3)" },
    t.paragraphs.map((p) => h("p", {}, p))));

  function render() {
    buttons.forEach((b, i) => {
      const on = i === state.active;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      b.style.background = on ? "var(--color-accent-soft)" : "var(--color-surface)";
      b.style.color = on ? "var(--color-accent)" : "inherit";
    });
    panels.forEach((p, i) => { p.hidden = i !== state.active; });
  }

  function select(i, focus = false) {
    if (i === state.active) return;
    state = { ...state, active: i };
    render();
    if (focus) buttons[i].focus();
    emit("tabs:changed", { id: tabs[i].id });
  }

  root.replaceChildren(h("div", { role: "tablist", "aria-label": "Principles", style: "display:flex;gap:var(--space-1);flex-wrap:wrap" }, buttons), ...panels);
  render();
  return { destroy() { root.replaceChildren(); } };
}
