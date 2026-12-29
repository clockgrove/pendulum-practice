import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared122919390 } from "../src/digitSumSquared122919390.mjs";

test("digitSumSquared122919390: issue #5 acceptance values", () => {
  assert.equal(digitSumSquared122919390(0), 0);
  assert.equal(digitSumSquared122919390(7), 49);
  assert.equal(digitSumSquared122919390(123), 36);
  assert.equal(digitSumSquared122919390(-45), 81);
});

test("digitSumSquared122919390: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared122919390: n must be an integer" };
  assert.throws(() => digitSumSquared122919390(1.5), expected);
  assert.throws(() => digitSumSquared122919390(NaN), expected);
});
