import { digitSum, square } from "./math.mjs";

export function digitSumSquared122922350(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared122922350: n must be an integer");
  }
  return square(digitSum(n));
}
