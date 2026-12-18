import { test } from "node:test";
import assert from "node:assert/strict";
import { filterVehicles, sortByEfficiency, summarize } from "./logic.js";

const vehicles = [
  { id: "1", model: "Yaris Hybrid", fuelType: "hybrid", mpg: 68.9 },
  { id: "2", model: "Corolla", fuelType: "petrol", mpg: 45.6 },
  { id: "3", model: "bZ4X", fuelType: "electric", mpg: null },
  { id: "4", model: "Corolla Hybrid", fuelType: "hybrid", mpg: 60.1 },
];

test("filters by case-insensitive partial model match", () => {
  assert.deepEqual(filterVehicles(vehicles, { query: "corOLLA" }).map((v) => v.id), ["2", "4"]);
});

test("filters by fuel type", () => {
  assert.deepEqual(filterVehicles(vehicles, { fuelType: "hybrid" }).map((v) => v.id), ["1", "4"]);
});

test("combines query and fuel type", () => {
  assert.deepEqual(filterVehicles(vehicles, { query: "corolla", fuelType: "hybrid" }).map((v) => v.id), ["4"]);
});

test("sorts by mpg descending, missing mpg last", () => {
  assert.deepEqual(sortByEfficiency(vehicles).map((v) => v.id), ["1", "4", "2", "3"]);
});

test("does not mutate input", () => {
  const before = vehicles.map((v) => v.id);
  sortByEfficiency(vehicles);
  assert.deepEqual(vehicles.map((v) => v.id), before);
});

test("summary ignores missing mpg", () => {
  assert.deepEqual(summarize(vehicles), { count: 4, avgMpg: 58.2 });
});

test("summary of empty list", () => {
  assert.deepEqual(summarize([]), { count: 0, avgMpg: null });
});
