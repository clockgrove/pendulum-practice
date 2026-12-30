import { digitMax, digitMin } from "./math.mjs";

export function digitMaxPlusMin123004261(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMaxPlusMin123004261: n must be an integer");
  }
  return digitMax(n) + digitMin(n);
}
