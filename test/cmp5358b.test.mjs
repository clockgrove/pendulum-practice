import test from "node:test";
import assert from "node:assert/strict";
import { half } from "../src/cmp5358b.mjs";

test("half: returns n / 2", () => {
  assert.equal(half(4), 2);
  assert.equal(half(-3), -1.5);
});
