import { describe, expect, it } from "vitest";
import * as F from "./format";
import { betaText, gammaInFull, gammaText, lossText, metresText, microText, powerText, speedText, squareText, timeText } from "./format";

const plain = (text: string) => text.replace(/[\u2009\u202f\u00a0]/g, " ");

describe("format", () => {
  it("writes β and γ over the whole range", () => {
    expect([0, 9.94e-5, 0.6, 0.9952, 1 - 9.52e-9].map(betaText)).toEqual(["0", "9.94 × 10⁻⁵", "0.60", "0.9952", "1 − 9.52 × 10⁻⁹"]);
    expect([0, 1e-4, 0.6, 0.99].map(gammaText)).toEqual(["1", "1 + 5.00 × 10⁻⁹", "1.250", "7.089"]);
    expect(plain(gammaInFull(1e-4))).toBe("1.000 000 005 00");
    expect(gammaInFull(0.6)).toBe("1.250");
  });

  it("writes speeds, times and lengths", () => {
    expect(speedText(8.367e-7)).toBe("251 m/s");
    expect(plain(speedText(0.6))).toBe("179 875 km/s");
    expect(timeText(-1.2e-6)).toBe("−1.20 µs");
    expect(timeText(1e-22)).toBe("0 s");
    // A day at 0.6c: 86 400 (1 − 0.8) = 17 280 s.
    expect([17280, 433, 4.32, 2.82e-5].map(lossText)).toEqual(["4.80 h", "7.22 min", "4.32 s", "28.2 µs"]);
    expect(microText(-1e-9)).toBe("0.00 µs");
    expect(metresText(-300)).toBe("−300 m");
    expect(plain(squareText(-230400))).toBe("−230 400 m²");
    expect(powerText(3.1e6, 2)).toBe("3.1 × 10⁶");
  });
});

describe("numbers at the edges", () => {
  it("writes very small values as powers of ten and keeps grouped digits on one line", () => {
    expect(F.timeText(3.451917832435699e-13)).toBe("3.45 × 10⁻¹³ s");
    expect(F.timeText(-3.451917832435699e-13)).toBe("−3.45 × 10⁻¹³ s");
    expect(F.ticksText(6.9e-7)).toBe("6.9 × 10⁻⁷");
    expect(F.ticksText(0)).toBe("0.00");
    expect(F.betaText(0.001)).toBe("1.00 × 10⁻³");
    expect(F.betaText(0.01)).toBe("0.01");
    expect(F.speedText(0.6)).toBe("179\u00a0875 km/s");
  });
});
