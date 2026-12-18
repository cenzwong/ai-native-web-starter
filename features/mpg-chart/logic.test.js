import { test } from "node:test";
import assert from "node:assert/strict";
import { chartBars, chartLabel } from "./logic.js";
const v = [
  { id: "a", model: "A", mpg: 50 }, { id: "b", model: "B", mpg: 100 }, { id: "c", model: "C", mpg: null },
];
test("drops missing mpg, sorts desc, ratio vs max", () =>
  assert.deepEqual(chartBars(v), [
    { id: "b", label: "B", value: 100, ratio: 1 }, { id: "a", label: "A", value: 50, ratio: 0.5 }]));
test("empty input", () => assert.deepEqual(chartBars([]), []));
test("label", () => assert.equal(chartLabel(chartBars(v)), "MPG chart, 2 vehicles. Highest: B at 100 MPG."));
test("empty label", () => assert.equal(chartLabel([]), "No data"));
