// Composition root: the ONLY file that knows which features exist.
import { h } from "./core/dom.js";
import { mount as themeToggle } from "./features/theme-toggle/index.js";
import { mount as eventLog } from "./features/event-log/index.js";
import { mount as vehicleFilter } from "./features/vehicle-filter/index.js";
import { mount as vehicleList } from "./features/vehicle-list/index.js";
import { mount as mpgChart } from "./features/mpg-chart/index.js";
import { mount as vehicleDetail } from "./features/vehicle-detail/index.js";
import { mount as fuelCost } from "./features/fuel-cost-calculator/index.js";
import { mount as tabs } from "./features/tabs/index.js";
import { mount as contractInspector } from "./features/contract-inspector/index.js";

const PRINCIPLES = [
  { id: "checks", label: "Checks, not abstractions", paragraphs: [
    "Frameworks prevent mistakes with runtime abstractions. Here, rules live in checks/run.mjs: structure, contracts, import boundaries, forbidden APIs, dependencies and tests.",
    "AI can write code any way it likes, as long as the checks pass."] },
  { id: "locality", label: "Locality of behaviour", paragraphs: [
    "Each feature is one folder. Data flow is always state → render() → DOM. No hidden lifecycle, no magic.",
    "An agent can understand a feature without reading the rest of the system."] },
  { id: "spec", label: "Spec is the asset", paragraphs: [
    "SPEC.md, contract.json and logic.test.js define behaviour. index.js and logic.js are disposable.",
    "Delete a feature's code, ask an agent to regenerate it, run the checks."] },
  { id: "context", label: "Context-sized modules", paragraphs: [
    "Every feature fits in one AI context window. Features talk only via declared events.",
    "The amount an agent must read to change something stays constant as the system grows."] },
];

const SECTIONS = (vehicles, contracts) => [
  { id: "composition", title: "1. Composition without coupling",
    text: "Three features, zero imports between them. The filter emits an event; the chart and the table react to it.",
    features: [
      ["vehicle-filter", vehicleFilter, {}],
      ["mpg-chart", mpgChart, { vehicles }],
      ["vehicle-list", vehicleList, { vehicles }]] },
  { id: "dialog", title: "2. Native platform over libraries",
    text: "A modal built on <dialog>. Focus handling and Esc-to-close come from the browser, not a UI kit.",
    features: [["vehicle-detail", vehicleDetail, { vehicles }]] },
  { id: "form", title: "3. Forms with tested validation",
    text: "All rules are pure functions with unit tests. Pick a vehicle in the table to pre-fill its MPG — another cross-feature event.",
    features: [["fuel-cost-calculator", fuelCost, {}]] },
  { id: "tabs", title: "4. Accessible components from scratch",
    text: "WAI-ARIA tabs with keyboard support (← → Home End). The four principles of this playground:",
    features: [["tabs", tabs, { tabs: PRINCIPLES }]] },
  { id: "bus", title: "5. The event bus, live",
    text: "Every interaction on this page flows through core/events.js. Scroll up, play, come back.",
    features: [["event-log", eventLog, {}]] },
  { id: "architecture", title: "6. Architecture as data",
    text: "This section is generated from the contract.json files. If a contract changes, the diagram changes.",
    features: [["contract-inspector", contractInspector, { contracts }]] },
];

async function loadJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

async function start() {
  const main = document.querySelector("#showcases");
  themeToggle(document.querySelector("#theme"));
  try {
    const vehicles = await loadJson("./data/vehicles.json");
    const names = ["theme-toggle", "event-log", "vehicle-filter", "vehicle-list", "mpg-chart",
                   "vehicle-detail", "fuel-cost-calculator", "tabs", "contract-inspector"];
    const contracts = await Promise.all(names.map((n) => loadJson(`./features/${n}/contract.json`)));
    const byName = Object.fromEntries(contracts.map((c) => [c.name, c]));
    document.querySelector("#feature-count").textContent = String(names.length);

    const sections = SECTIONS(vehicles, contracts);
    document.querySelector("#toc").replaceChildren(...sections.map((s) => h("a", { href: `#${s.id}` }, s.title.replace(/^\d+\.\s*/, ""))));

    // Build all sections first, mount the event log first so it sees every event.
    const pending = [];
    for (const section of sections) {
      const demo = h("div", { class: "demo" });
      for (const [name, mount, options] of section.features) {
        const target = h("div", {});
        demo.append(h("div", { class: "feature-block" },
          h("span", { class: "feature-tag" }, `features/${name}`), target,
          h("details", { class: "contract" }, h("summary", {}, "contract.json"), h("pre", {}, JSON.stringify(byName[name], null, 2)))));
        pending.push({ name, mount, target, options });
      }
      main.append(h("section", { class: "showcase", id: section.id }, h("h2", {}, section.title), h("p", { class: "muted" }, section.text), demo));
    }
    pending.sort((a, b) => (a.name === "event-log" ? -1 : b.name === "event-log" ? 1 : 0));
    pending.forEach(({ mount, target, options }) => mount(target, options));
  } catch (error) {
    main.append(h("p", { class: "error", role: "alert" }, `Could not start playground: ${error.message}`));
  }
}

start();
