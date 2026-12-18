import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeFilter, MAX_QUERY_LENGTH } from "./logic.js";

test("trims the query", () => {
  assert.deepEqual(normalizeFilter({ query: "  Yaris ", fuelType: "hybrid" }),
    { query: "Yaris", fuelType: "hybrid" });
});

test("limits query length", () => {
  const { query } = normalizeFilter({ query: "a".repeat(500) });
  assert.equal(query.length, MAX_QUERY_LENGTH);
});

test("non-string query becomes empty", () => {
  assert.equal(normalizeFilter({ query: 42 }).query, "");
});

test("unknown fuel type falls back to all", () => {
  assert.equal(normalizeFilter({ fuelType: "diesel" }).fuelType, "all");
});

test("missing input gives defaults", () => {
  assert.deepEqual(normalizeFilter(), { query: "", fuelType: "all" });
});
