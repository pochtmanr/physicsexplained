import { describe, expect, it } from "vitest";
import { K_B, einsteinStokesD, kBFromD } from "@/lib/physics/thermodynamics/brownian";
import {
  ENSEMBLE,
  TRACK,
  TRACK_D,
  TRACK_REACH,
  diffusionFromTracks,
  diffusionTime,
  grainTrack,
  markedLength,
  meanSquareByTime,
  rmsAlongAxis,
  rmsInPlane,
  scaleTracks,
  trackAt,
  unitTracks,
} from "@/lib/physics/thermodynamics/brownian-figures";

describe("numbers of the page", () => {
  it("gives the charter's grain: 4.3e-13 m²/s and 5.1 µm per axis in 30 s", () => {
    expect(TRACK_D * 1e13).toBeCloseTo(4.29, 2);
    expect(rmsAlongAxis(TRACK_D, 30) * 1e6).toBeCloseTo(5.08, 2);
    expect(rmsInPlane(TRACK_D, 1500) * 1e6).toBeCloseTo(50.76, 1);
  });
  it("gives Einstein's 0.8 µm in a second and 6 µm in a minute (1 µm across, 17 °C, 1.35 mPa·s)", () => {
    const D = einsteinStokesD(290.15, 1.35e-3, 0.5e-6);
    expect(rmsAlongAxis(D, 1) * 1e6).toBeCloseTo(0.8, 1);
    expect(rmsAlongAxis(D, 60) * 1e6).toBeCloseTo(6.1, 1);
  });
  it("needs two weeks to carry a scent five metres", () => {
    expect(diffusionTime(5, 1e-5) / 86400).toBeCloseTo(14.5, 1);
  });
});

describe("one grain", () => {
  const track = grainTrack(1);
  it("is the same every time and starts at the origin", () => {
    expect(grainTrack(1)).toEqual(track);
    expect(track.xs).toHaveLength(TRACK.duration + 1);
    expect(trackAt(track, 0)).toEqual({ x: 0, y: 0 });
    expect(trackAt(track, 1500).x).toBeCloseTo(track.xs[1500], 15);
  });
  it("gets longer the more often it is marked, by about the root of the ratio", () => {
    const ratio = markedLength(track, 1, 1500) / markedLength(track, 30, 1500);
    expect(ratio).toBeGreaterThan(4.3);
    expect(ratio).toBeLessThan(6.7);
    expect(markedLength(track, 30, 29)).toBe(0);
  });
  it("has all eight grains inside the drawing", () => {
    expect(TRACK_REACH * 1e6).toBeGreaterThan(50);
    expect(TRACK_REACH * 1e6).toBeLessThan(150);
  });
});

describe("many grains", () => {
  const D = einsteinStokesD(293, 1e-3, 0.5e-6);
  it("gives a mean square that rises as 4Dt", () => {
    const msd = meanSquareByTime(scaleTracks(unitTracks(500, 0), D));
    expect(msd[0]).toBe(0);
    for (const t of [30, 60, 120]) expect(Math.abs(msd[t] / (4 * D * t) - 1)).toBeLessThan(0.15);
  });
  it("gives back D and k_B within its own error, about two runs in three", () => {
    let inside = 0;
    for (let run = 0; run < 100; run++) {
      const r = diffusionFromTracks(scaleTracks(unitTracks(50, run), D), ENSEMBLE.every, 120);
      expect(r.count).toBe(200);
      expect(r.error).toBeCloseTo(0.0707, 4);
      const k = kBFromD(r.D, 293, 1e-3, 0.5e-6);
      if (Math.abs(k / K_B - 1) < r.error) inside++;
    }
    // One standard deviation: 68 of 100.
    expect(inside).toBeGreaterThan(55);
    expect(inside).toBeLessThan(81);
  });
  it("has no reading before the first displacement is complete", () => {
    expect(diffusionFromTracks(unitTracks(10, 0), 30, 29).count).toBe(0);
    expect(diffusionFromTracks(unitTracks(10, 0), 30, 29).D).toBeNaN();
  });
});

describe.runIf(process.env.PRINT)("numbers for the texts", () => {
  it("prints", () => {
    const D = einsteinStokesD(293, 1e-3, 0.5e-6);
    const um = (x: number) => (x * 1e6).toFixed(1);
    console.log("reach", um(TRACK_REACH));
    for (let g = 1; g <= 8; g++) {
      const t = grainTrack(g);
      const far = (s: number) => um(Math.hypot(t.xs[s], t.ys[s]));
      console.log(g, "d(375,750,1500)", far(375), far(750), far(1500), "len", TRACK.marks.map((m) => um(markedLength(t, m, 1500))).join(" "));
    }
    for (let run = 0; run < 6; run++)
      for (const n of ENSEMBLE.counts) {
        const r = diffusionFromTracks(scaleTracks(unitTracks(n, run), D), 30, 120);
        console.log("run", run, "n", n, "k", (kBFromD(r.D, 293, 1e-3, 0.5e-6) * 1e23).toFixed(3), "±", (r.error * 100).toFixed(1));
      }
  });
});
