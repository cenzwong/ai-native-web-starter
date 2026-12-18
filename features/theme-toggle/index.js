import { h } from "../../core/dom.js";
import { emit } from "../../core/events.js";
import { nextTheme, normalizeTheme } from "./logic.js";

const KEY = "playground-theme";
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); } catch { /* session only */ } };

export function mount(root) {
  let state = { theme: normalizeTheme(read()) };
  const button = h("button", { type: "button", onclick: () => {
    state = { ...state, theme: nextTheme(state.theme) };
    write(state.theme); render(); emit("theme-toggle:changed", { theme: state.theme });
  } });

  function render() {
    if (state.theme === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = state.theme;
    button.textContent = `Theme: ${state.theme}`;
    button.setAttribute("aria-label", `Colour theme: ${state.theme}. Click to change.`);
  }

  root.replaceChildren(button);
  render();
  return { destroy() { root.replaceChildren(); } };
}
