import { digitSum, square } from "./math.mjs";

export function digitSumSquared123001320(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123001320: n must be an integer");
  }
  return square(digitSum(n));
}
