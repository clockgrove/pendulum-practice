import { digitSum, square } from "./math.mjs";

export function digitSumSquared123100420(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123100420: n must be an integer");
  }
  return square(digitSum(n));
}
