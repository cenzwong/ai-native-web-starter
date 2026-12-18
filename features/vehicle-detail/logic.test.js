import { test } from "node:test";
import assert from "node:assert/strict";
import { efficiencyBand, findVehicle } from "./logic.js";
test("bands at boundaries", () => {
  assert.equal(efficiencyBand({ mpg: 100 }), "A+"); assert.equal(efficiencyBand({ mpg: 60 }), "A");
  assert.equal(efficiencyBand({ mpg: 59.9 }), "B"); assert.equal(efficiencyBand({ mpg: 40 }), "C");
  assert.equal(efficiencyBand({ mpg: 12 }), "D");
});
test("missing mpg", () => { assert.equal(efficiencyBand({ mpg: null }), "N/A"); assert.equal(efficiencyBand(null), "N/A"); });
test("find", () => { assert.equal(findVehicle([{ id: "1" }], "1").id, "1"); assert.equal(findVehicle([], "x"), null); });
