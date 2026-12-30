import test from "node:test";
import assert from "node:assert/strict";
import { dbl } from "../src/cmp5358a.mjs";

test("dbl: returns 2 * n", () => {
  assert.equal(dbl(4), 8);
  assert.equal(dbl(-1.5), -3);
});
