import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared123009530 } from "../src/digitSumSquared123009530.mjs";

test("digitSumSquared123009530: issue #27 acceptance values", () => {
  assert.equal(digitSumSquared123009530(0), 0);
  assert.equal(digitSumSquared123009530(7), 49);
  assert.equal(digitSumSquared123009530(123), 36);
  assert.equal(digitSumSquared123009530(-45), 81);
});

test("digitSumSquared123009530: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared123009530: n must be an integer" };
  assert.throws(() => digitSumSquared123009530(1.5), expected);
  assert.throws(() => digitSumSquared123009530(NaN), expected);
});
