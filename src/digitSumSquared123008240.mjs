import { digitSum, square } from "./math.mjs";

export function digitSumSquared123008240(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123008240: n must be an integer");
  }
  return square(digitSum(n));
}
