import { test } from "node:test";
import assert from "node:assert/strict";
import { nextTheme, normalizeTheme } from "./logic.js";
test("cycle", () => { assert.equal(nextTheme("system"), "light"); assert.equal(nextTheme("light"), "dark"); assert.equal(nextTheme("dark"), "system"); });
test("unknown", () => { assert.equal(normalizeTheme("purple"), "system"); assert.equal(normalizeTheme(null), "system"); assert.equal(nextTheme("x"), "light"); });
