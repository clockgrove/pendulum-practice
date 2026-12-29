import { digitMax, digitMin } from "./math.mjs";

export function digitMaxPlusMin122919391(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMaxPlusMin122919391: n must be an integer");
  }
  return digitMax(n) + digitMin(n);
}
