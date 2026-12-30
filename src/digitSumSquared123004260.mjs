import { digitSum, square } from "./math.mjs";

export function digitSumSquared123004260(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123004260: n must be an integer");
  }
  return square(digitSum(n));
}
