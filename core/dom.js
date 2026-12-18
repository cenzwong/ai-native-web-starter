/**
 * Safe DOM builders. Strings always become text nodes, so content is escaped.
 * These replace innerHTML in the whole project.
 *   h("button", { type: "button", onclick: fn }, "Save")
 *   s("rect", { x: 0, y: 0, width: 10, height: 10 })
 */
const SVG_NS = "http://www.w3.org/2000/svg";

function apply(el, props, children) {
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith("on") && typeof value === "function") {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (value === true) {
      el.setAttribute(key, "");
    } else if (value !== false && value != null) {
      el.setAttribute(key, String(value));
    }
  }
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : String(child));
  }
  return el;
}

export const h = (tag, props = {}, ...children) => apply(document.createElement(tag), props, children);
export const s = (tag, props = {}, ...children) => apply(document.createElementNS(SVG_NS, tag), props, children);
