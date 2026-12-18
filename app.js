// Composition root: the only file that knows which features exist.
import { mount as mountFilter } from "./features/vehicle-filter/index.js";
import { mount as mountList } from "./features/vehicle-list/index.js";

async function start() {
  const status = document.querySelector("#status");
  try {
    const response = await fetch("./data/vehicles.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const vehicles = await response.json();

    mountList(document.querySelector("#list"), { vehicles });
    mountFilter(document.querySelector("#filter"));
    status.remove();
  } catch (error) {
    status.textContent = `Could not load vehicles: ${error.message}`;
  }
}

start();
