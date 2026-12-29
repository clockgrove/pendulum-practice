import { digitSum } from "./math.mjs";

export function digitSumSquared122919390(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared122919390: n must be an integer");
  }
  const total = digitSum(n);
  return total * total;
}
