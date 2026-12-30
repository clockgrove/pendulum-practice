import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared123008240 } from "../src/digitSumSquared123008240.mjs";

test("digitSumSquared123008240: issue #25 acceptance values", () => {
  assert.equal(digitSumSquared123008240(0), 0);
  assert.equal(digitSumSquared123008240(7), 49);
  assert.equal(digitSumSquared123008240(123), 36);
  assert.equal(digitSumSquared123008240(-45), 81);
});

test("digitSumSquared123008240: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared123008240: n must be an integer" };
  assert.throws(() => digitSumSquared123008240(1.5), expected);
  assert.throws(() => digitSumSquared123008240(NaN), expected);
});
