import { digitSum, square } from "./math.mjs";

export function digitSumSquared123009530(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123009530: n must be an integer");
  }
  return square(digitSum(n));
}
