import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared123007470 } from "../src/digitSumSquared123007470.mjs";

test("digitSumSquared123007470: issue #23 acceptance values", () => {
  assert.equal(digitSumSquared123007470(0), 0);
  assert.equal(digitSumSquared123007470(7), 49);
  assert.equal(digitSumSquared123007470(123), 36);
  assert.equal(digitSumSquared123007470(-45), 81);
});

test("digitSumSquared123007470: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared123007470: n must be an integer" };
  assert.throws(() => digitSumSquared123007470(1.5), expected);
  assert.throws(() => digitSumSquared123007470(NaN), expected);
});
