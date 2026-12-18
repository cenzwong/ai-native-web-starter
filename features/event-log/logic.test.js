import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { appendEntry, formatDetail, WATCHED_EVENTS } from "./logic.js";
test("newest first and capped", () => {
  let log = [];
  for (let i = 0; i < 20; i++) log = appendEntry(log, i, 5);
  assert.deepEqual(log, [19, 18, 17, 16, 15]);
});
test("format", () => {
  assert.equal(formatDetail({ a: 1 }), '{"a":1}');
  assert.equal(formatDetail(undefined), "");
  assert.equal(formatDetail({ t: "x".repeat(300) }).length, 100);
});
test("watched events match contract", () => {
  const contract = JSON.parse(readFileSync(new URL("./contract.json", import.meta.url)));
  assert.deepEqual([...WATCHED_EVENTS].sort(), [...contract.consumes].sort());
});
