import { test } from "node:test";
import assert from "node:assert/strict";
import { nextIndex } from "./logic.js";
test("wraps right", () => assert.equal(nextIndex(2, "ArrowRight", 3), 0));
test("wraps left", () => assert.equal(nextIndex(0, "ArrowLeft", 3), 2));
test("home/end", () => { assert.equal(nextIndex(1, "Home", 3), 0); assert.equal(nextIndex(1, "End", 3), 2); });
test("other keys ignored", () => assert.equal(nextIndex(1, "a", 3), 1));
test("empty", () => assert.equal(nextIndex(0, "ArrowRight", 0), -1));
