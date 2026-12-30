import test from "node:test";
import assert from "node:assert/strict";
import { digitMaxPlusMin123004261 } from "../src/digitMaxPlusMin123004261.mjs";

test("digitMaxPlusMin123004261: issue #20 acceptance values", () => {
  assert.equal(digitMaxPlusMin123004261(0), 0);
  assert.equal(digitMaxPlusMin123004261(7), 14);
  assert.equal(digitMaxPlusMin123004261(193), 10);
  assert.equal(digitMaxPlusMin123004261(-52), 7);
});

test("digitMaxPlusMin123004261: non-integer throws RangeError", () => {
  const expected = { name: "RangeError", message: "digitMaxPlusMin123004261: n must be an integer" };
  assert.throws(() => digitMaxPlusMin123004261(1.5), expected);
  assert.throws(() => digitMaxPlusMin123004261(NaN), expected);
});
