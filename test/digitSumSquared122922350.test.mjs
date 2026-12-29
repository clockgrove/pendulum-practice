import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared122922350 } from "../src/digitSumSquared122922350.mjs";

test("digitSumSquared122922350: issue #11 acceptance values", () => {
  assert.equal(digitSumSquared122922350(0), 0);
  assert.equal(digitSumSquared122922350(7), 49);
  assert.equal(digitSumSquared122922350(123), 36);
  assert.equal(digitSumSquared122922350(-45), 81);
});

test("digitSumSquared122922350: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared122922350: n must be an integer" };
  assert.throws(() => digitSumSquared122922350(1.5), expected);
  assert.throws(() => digitSumSquared122922350(NaN), expected);
});
