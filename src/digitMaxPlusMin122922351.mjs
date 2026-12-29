import { digitMax, digitMin } from "./math.mjs";

export function digitMaxPlusMin122922351(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMaxPlusMin122922351: n must be an integer");
  }
  return digitMax(n) + digitMin(n);
}
