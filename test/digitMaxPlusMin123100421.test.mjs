import test from "node:test";
import assert from "node:assert/strict";
import { digitMaxPlusMin123100421 } from "../src/digitMaxPlusMin123100421.mjs";

test("digitMaxPlusMin123100421: issue #44 acceptance values", () => {
  assert.equal(digitMaxPlusMin123100421(0), 0);
  assert.equal(digitMaxPlusMin123100421(7), 14);
  assert.equal(digitMaxPlusMin123100421(193), 10);
  assert.equal(digitMaxPlusMin123100421(-52), 7);
});

test("digitMaxPlusMin123100421: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitMaxPlusMin123100421: n must be an integer" };
  assert.throws(() => digitMaxPlusMin123100421(1.5), expected);
  assert.throws(() => digitMaxPlusMin123100421(NaN), expected);
});
