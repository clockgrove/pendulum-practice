import test from "node:test";
import assert from "node:assert/strict";
import { digitMaxPlusMin122922351 } from "../src/digitMaxPlusMin122922351.mjs";

test("digitMaxPlusMin122922351: issue #12 acceptance values", () => {
  assert.equal(digitMaxPlusMin122922351(0), 0);
  assert.equal(digitMaxPlusMin122922351(7), 14);
  assert.equal(digitMaxPlusMin122922351(193), 10);
  assert.equal(digitMaxPlusMin122922351(-52), 7);
});

test("digitMaxPlusMin122922351: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitMaxPlusMin122922351: n must be an integer" };
  assert.throws(() => digitMaxPlusMin122922351(1.5), expected);
  assert.throws(() => digitMaxPlusMin122922351(NaN), expected);
});
