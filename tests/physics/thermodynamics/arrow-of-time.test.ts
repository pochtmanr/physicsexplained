import { describe, expect, it } from "vitest";
import {
  FILM,
  crowdFilm,
  fewDiscsFilm,
  filmTimes,
  inTopHalf,
  log10AllInHalf,
  log10Odds,
  log10RecurrenceTime,
  type Film,
} from "@/lib/physics/thermodynamics/arrow-of-time";
import { reverseDiscs, runDiscs } from "@/lib/physics/thermodynamics/hard-discs";
import { createRng } from "@/lib/physics/thermodynamics/random";

/** Largest distance between the film run backwards and the discs turned round and moved on by the same laws. */
function retraceError(film: Film): number {
  const back = runDiscs(reverseDiscs(film.end, 0, createRng(1)), filmTimes());
  const last = film.frames.length - 1;
  let worst = 0;
  back.frames.forEach((frame, i) =>
    frame.forEach((p, j) => (worst = Math.max(worst, Math.abs(p - film.frames[last - i][j])))),
  );
  return worst;
}

describe("the two films", () => {
  it("shows a few discs that collide and end as they began, two in the top half", () => {
    const film = fewDiscsFilm();
    expect(film.count).toBe(4);
    expect(film.collisions).toBeGreaterThanOrEqual(4);
    expect(film.top[0]).toBe(2);
    expect(film.top.at(-1)).toBe(2);
    expect(new Set(film.top).size).toBeGreaterThan(1);
    expect(film.gain).toBe(0);
  });

  it("releases a crowd of any size from the top half and lets it spread", () => {
    const ends = FILM.sizes.map((n) => {
      const film = crowdFilm(n);
      expect(film.top[0]).toBe(n);
      expect(film.frames).toHaveLength(FILM.duration * FILM.rate + 1);
      expect(inTopHalf(film.frames[0])).toBe(n);
      return film.top.at(-1);
    });
    expect(ends).toEqual([1, 1, 5, 11, 21, 51]);
  });

  it("really retraces: the film run backwards is what the discs do when turned round", () => {
    expect(retraceError(fewDiscsFilm())).toBeLessThan(1e-6);
    for (const n of FILM.sizes) expect(retraceError(crowdFilm(n)), `${n} discs`).toBeLessThan(1e-3);
  });
});

describe("odds and waiting times", () => {
  it("counts the arrangements: 2 to 1, 252 to 1 and 10^29 to 1", () => {
    const odds = (n: number) => 10 ** log10Odds(crowdFilm(n).gain);
    expect(odds(2)).toBeCloseTo(2, 9);
    expect(odds(10)).toBeCloseTo(252, 6);
    // C(100, 51) = 9.8913 × 10²⁸
    expect(odds(100) / 1e28).toBeCloseTo(9.8913, 3);
  });

  it("gives the numbers of the article", () => {
    // 1 mol doubling its volume: 4.17 × 10²³ k, odds 10^(1.81 × 10²³).
    expect(-log10AllInHalf(6.02214076e23) / 1e23).toBeCloseTo(1.813, 3);
    // 20 and 100 molecules, a new arrangement every 0.21 ms.
    expect(10 ** log10RecurrenceTime(2.1e-4, 20 * Math.LN2)).toBeCloseTo(220.2, 1);
    expect(10 ** log10RecurrenceTime(2.1e-4, 100 * Math.LN2) / 3.156e7 / 1e18).toBeCloseTo(8.4, 1);
  });
});
