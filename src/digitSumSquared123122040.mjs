import { digitSum, square } from "./math.mjs";

// digitSum divides in floating point, which is exact only for safe integers,
// so larger values are passed to it 15 decimal digits at a time.
const CHUNK = 10n ** 15n;

export function digitSumSquared123122040(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared123122040: n must be an integer");
  }
  let total = 0;
  for (let rest = BigInt(Math.abs(n)); rest > 0n; rest /= CHUNK) {
    total += digitSum(Number(rest % CHUNK));
  }
  return square(total);
}
