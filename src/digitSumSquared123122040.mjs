import { digitSum, square } from "./math.mjs";

export function digitSumSquared123122040(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123122040: n must be an integer");
  }
  return square(digitSum(n));
}
