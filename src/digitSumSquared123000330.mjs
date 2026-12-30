import { digitSum } from "./math.mjs";

export function digitSumSquared123000330(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123000330: n must be an integer");
  }
  const total = digitSum(n);
  return total * total;
}
