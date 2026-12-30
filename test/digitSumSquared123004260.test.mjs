import test from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared123004260 } from "../src/digitSumSquared123004260.mjs";

test("digitSumSquared123004260: issue #19 acceptance values", () => {
  assert.equal(digitSumSquared123004260(0), 0);
  assert.equal(digitSumSquared123004260(7), 49);
  assert.equal(digitSumSquared123004260(123), 36);
  assert.equal(digitSumSquared123004260(-45), 81);
});

test("digitSumSquared123004260: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitSumSquared123004260: n must be an integer" };
  assert.throws(() => digitSumSquared123004260(1.5), expected);
  assert.throws(() => digitSumSquared123004260(NaN), expected);
});
