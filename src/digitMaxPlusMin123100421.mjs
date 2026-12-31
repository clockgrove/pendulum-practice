import { digitMax, digitMin } from "./math.mjs";

export function digitMaxPlusMin123100421(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMaxPlusMin123100421: n must be an integer");
  }
  return digitMax(n) + digitMin(n);
}
