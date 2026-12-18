import { test } from "node:test";
import assert from "node:assert/strict";
import { buildEventGraph } from "./logic.js";
const contracts = [
  { name: "a", emits: { "a:x": {}, "a:y": {} }, consumes: [] },
  { name: "b", emits: {}, consumes: ["a:x", "z:missing"] },
];
test("edges", () => assert.deepEqual(buildEventGraph(contracts).edges, [{ from: "a", to: "b", event: "a:x" }]));
test("orphans", () => assert.deepEqual(buildEventGraph(contracts).orphans, [{ consumer: "b", event: "z:missing" }]));
test("unused", () => assert.deepEqual(buildEventGraph(contracts).unused, ["a:y"]));
test("empty", () => assert.deepEqual(buildEventGraph([]), { edges: [], orphans: [], unused: [] }));
