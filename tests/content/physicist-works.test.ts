import { describe, expect, it } from "vitest";
import { normalizeMajorWork, normalizeMajorWorks } from "@/lib/content/physicist-works";

describe("normalizeMajorWork", () => {
  it("passes object works through", () => {
    const work = { year: "1610", title: "Sidereus Nuncius", description: "Telescope." };
    expect(normalizeMajorWork(work)).toEqual(work);
  });

  it.each([
    [
      "The Realm of the Nebulae (1936) — his book-length account",
      { year: "1936", title: "The Realm of the Nebulae", description: "his book-length account" },
    ],
    [
      "1777 Variables in the Magellanic Clouds (1908)",
      { year: "1908", title: "1777 Variables in the Magellanic Clouds", description: "" },
    ],
    [
      "On Super-Novae (with W. Baade, 1934)",
      { year: "1934", title: "On Super-Novae (with W. Baade)", description: "" },
    ],
    [
      "Nobel Prize in Physics (1993, shared with Russell Hulse)",
      { year: "1993", title: "Nobel Prize in Physics (shared with Russell Hulse)", description: "" },
    ],
    [
      "Vorlesungen über Gastheorie (1896–1898)",
      { year: "1896–1898", title: "Vorlesungen über Gastheorie", description: "" },
    ],
    [
      "Über das Gravitationsfeld (On the field), 1916 — the exterior solution",
      { year: "1916", title: "Über das Gravitationsfeld (On the field)", description: "the exterior solution" },
    ],
    [
      "Stratospheric sink, Nature 249, 810 (1974), with F. S. Rowland",
      { year: "1974", title: "Stratospheric sink, Nature 249, 810, with F. S. Rowland", description: "" },
    ],
    // Wording around the year would break if the year were cut out of it.
    [
      "Zeitschrift für physikalische Chemie (founded 1887)",
      { year: "1887", title: "Zeitschrift für physikalische Chemie (founded 1887)", description: "" },
    ],
    [
      "The North Polar Sequence — the Harvard standard",
      { year: "", title: "The North Polar Sequence", description: "the Harvard standard" },
    ],
    [
      "The Thermodynamics of Computation — a Review (1982)",
      { year: "1982", title: "The Thermodynamics of Computation", description: "a Review" },
    ],
  ])("reads %s", (input, expected) => {
    expect(normalizeMajorWork(input)).toEqual(expected);
  });

  it("drops entries with no usable title", () => {
    expect(normalizeMajorWorks([null, "", { year: "1900" }, 4, "Les Atomes (1913)"])).toEqual([
      { year: "1913", title: "Les Atomes", description: "" },
    ]);
    expect(normalizeMajorWorks(undefined)).toEqual([]);
  });
});
