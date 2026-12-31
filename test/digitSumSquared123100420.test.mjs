import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared123100420 } from "../src/digitSumSquared123100420.mjs";

test("digitSumSquared123100420: issue #43 acceptance values", () => {
  assert.equal(digitSumSquared123100420(0), 0);
  assert.equal(digitSumSquared123100420(7), 49);
  assert.equal(digitSumSquared123100420(123), 36);
  assert.equal(digitSumSquared123100420(-45), 81);
});

test("digitSumSquared123100420: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared123100420: n must be an integer" };
  assert.throws(() => digitSumSquared123100420(1.5), expected);
  assert.throws(() => digitSumSquared123100420(NaN), expected);
});
