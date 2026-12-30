import { digitSum, square } from "./math.mjs";

export function digitSumSquared123000330(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123000330: n must be an integer");
  }
  return square(digitSum(n));
}
