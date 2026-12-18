import { test } from "node:test";
import assert from "node:assert/strict";
import { summaryText } from "./logic.js";
test("singular", () => assert.equal(summaryText({ count: 1, avgMpg: 60.1 }), "1 vehicle · average 60.1 MPG"));
test("plural", () => assert.equal(summaryText({ count: 3, avgMpg: 50 }), "3 vehicles · average 50 MPG"));
test("no average", () => assert.equal(summaryText({ count: 0, avgMpg: null }), "0 vehicles"));
