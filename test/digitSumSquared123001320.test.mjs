import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared123001320 } from "../src/digitSumSquared123001320.mjs";

test("digitSumSquared123001320: issue #17 acceptance values", () => {
  assert.equal(digitSumSquared123001320(0), 0);
  assert.equal(digitSumSquared123001320(7), 49);
  assert.equal(digitSumSquared123001320(123), 36);
  assert.equal(digitSumSquared123001320(-45), 81);
});

test("digitSumSquared123001320: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared123001320: n must be an integer" };
  assert.throws(() => digitSumSquared123001320(1.5), expected);
  assert.throws(() => digitSumSquared123001320(NaN), expected);
});
