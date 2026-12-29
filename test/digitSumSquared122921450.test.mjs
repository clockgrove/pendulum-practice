import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared122921450 } from "../src/digitSumSquared122921450.mjs";

test("digitSumSquared122921450: issue #9 acceptance values", () => {
  assert.equal(digitSumSquared122921450(0), 0);
  assert.equal(digitSumSquared122921450(7), 49);
  assert.equal(digitSumSquared122921450(123), 36);
  assert.equal(digitSumSquared122921450(-45), 81);
});

test("digitSumSquared122921450: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared122921450: n must be an integer" };
  assert.throws(() => digitSumSquared122921450(1.5), expected);
  assert.throws(() => digitSumSquared122921450(NaN), expected);
});
