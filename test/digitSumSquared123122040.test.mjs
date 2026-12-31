import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared123122040 } from "../src/digitSumSquared123122040.mjs";

test("digitSumSquared123122040: issue #47 acceptance values", () => {
  assert.equal(digitSumSquared123122040(0), 0);
  assert.equal(digitSumSquared123122040(7), 49);
  assert.equal(digitSumSquared123122040(123), 36);
  assert.equal(digitSumSquared123122040(-45), 81);
});

test("digitSumSquared123122040: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared123122040: n must be an integer" };
  assert.throws(() => digitSumSquared123122040(1.5), expected);
  assert.throws(() => digitSumSquared123122040(NaN), expected);
});

test("digitSumSquared123122040: integers above MAX_SAFE_INTEGER are summed exactly", () => {
  // 2 ** 56 is 72057594037927936, whose digits sum to 85.
  assert.equal(digitSumSquared123122040(2 ** 56), 7225);
  assert.equal(digitSumSquared123122040(-(2 ** 56)), 7225);
  // 2 ** 100 is 1267650600228229401496703205376, whose digits sum to 115.
  assert.equal(digitSumSquared123122040(2 ** 100), 13225);
});
