import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared123000330 } from "../src/digitSumSquared123000330.mjs";

test("digitSumSquared123000330: issue #15 acceptance values", () => {
  assert.equal(digitSumSquared123000330(0), 0);
  assert.equal(digitSumSquared123000330(7), 49);
  assert.equal(digitSumSquared123000330(123), 36);
  assert.equal(digitSumSquared123000330(-45), 81);
});

test("digitSumSquared123000330: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared123000330: n must be an integer" };
  assert.throws(() => digitSumSquared123000330(1.5), expected);
  assert.throws(() => digitSumSquared123000330(NaN), expected);
});
