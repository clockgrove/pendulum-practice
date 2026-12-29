import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared122919330 } from "../src/digitSumSquared122919330.mjs";

test("digitSumSquared122919330: issue #3 acceptance values", () => {
  assert.equal(digitSumSquared122919330(0), 0);
  assert.equal(digitSumSquared122919330(7), 49);
  assert.equal(digitSumSquared122919330(123), 36);
  assert.equal(digitSumSquared122919330(-45), 81);
});

test("digitSumSquared122919330: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared122919330: n must be an integer" };
  assert.throws(() => digitSumSquared122919330(1.5), expected);
  assert.throws(() => digitSumSquared122919330(NaN), expected);
});
