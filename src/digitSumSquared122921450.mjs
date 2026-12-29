import { digitSum } from "./math.mjs";

export function digitSumSquared122921450(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared122921450: n must be an integer");
  }
  const total = digitSum(n);
  return total * total;
}
