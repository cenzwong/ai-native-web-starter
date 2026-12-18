import { test } from "node:test";
import assert from "node:assert/strict";
import { validate, annualCost } from "./logic.js";
test("valid input", () => {
  const r = validate({ miles: "10000", mpg: "50", price: "1.45" });
  assert.equal(r.ok, true); assert.deepEqual(r.values, { miles: 10000, mpg: 50, price: 1.45 });
});
test("empty and non-numeric", () => {
  const r = validate({ miles: "", mpg: "abc", price: "1" });
  assert.equal(r.ok, false); assert.ok(r.errors.miles); assert.ok(r.errors.mpg); assert.equal(r.errors.price, undefined);
});
test("zero mpg rejected", () => assert.ok(validate({ miles: "1", mpg: "0", price: "1" }).errors.mpg));
test("upper bound", () => assert.ok(validate({ miles: "2000000", mpg: "50", price: "1" }).errors.miles));
test("cost formula", () => assert.deepEqual(annualCost({ miles: 10000, mpg: 50, price: 1.5 }), { litres: 909.2, cost: 1363.83 }));
