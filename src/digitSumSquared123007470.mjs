import { digitSum, square } from "./math.mjs";

export function digitSumSquared123007470(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123007470: n must be an integer");
  }
  return square(digitSum(n));
}
