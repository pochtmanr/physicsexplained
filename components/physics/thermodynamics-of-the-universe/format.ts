import { powerOfTen } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";

/** "3.1 × 10¹⁰⁴"; plain figures from 0.01 up to 10 000. */
export function scientific(value: number, digits = 1): string {
  if (value === 0) return "0";
  const size = Math.abs(value);
  const minus = value < 0 ? "−" : "";
  if (size >= 0.01 && size < 1e4) return `${minus}${Number(size.toPrecision(digits + 1)).toLocaleString("en-US")}`;
  const [mantissa, exponent] = size.toExponential(digits).split("e");
  return `${minus}${mantissa} × ${powerOfTen(Number(exponent))}`;
}

export { powerOfTen };
