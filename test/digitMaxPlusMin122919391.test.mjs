import test from "node:test";
import assert from "node:assert/strict";
import { digitMaxPlusMin122919391 } from "../src/digitMaxPlusMin122919391.mjs";

test("digitMaxPlusMin122919391: issue #6 acceptance values", () => {
  assert.equal(digitMaxPlusMin122919391(0), 0);
  assert.equal(digitMaxPlusMin122919391(7), 14);
  assert.equal(digitMaxPlusMin122919391(193), 10);
  assert.equal(digitMaxPlusMin122919391(-52), 7);
});

test("digitMaxPlusMin122919391: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitMaxPlusMin122919391: n must be an integer" };
  assert.throws(() => digitMaxPlusMin122919391(1.5), expected);
  assert.throws(() => digitMaxPlusMin122919391(NaN), expected);
});
