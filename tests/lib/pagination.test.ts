import { describe, expect, it } from "vitest";
import { pageSlots } from "@/lib/pagination";

describe("pageSlots", () => {
  it("shows every page when they all fit", () => {
    expect(pageSlots(1, 1)).toEqual([1]);
    expect(pageSlots(3, 9)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("shows a run at the start", () => {
    expect(pageSlots(1, 19)).toEqual([1, 2, 3, 4, 5, 6, 7, "gap", 19]);
    expect(pageSlots(5, 19)).toEqual([1, 2, 3, 4, 5, 6, 7, "gap", 19]);
  });

  it("centres the current page in the middle", () => {
    expect(pageSlots(6, 19)).toEqual([1, "gap", 4, 5, 6, 7, 8, "gap", 19]);
    expect(pageSlots(9, 19)).toEqual([1, "gap", 7, 8, 9, 10, 11, "gap", 19]);
  });

  it("shows a run at the end", () => {
    expect(pageSlots(15, 19)).toEqual([1, "gap", 13, 14, 15, 16, 17, 18, 19]);
    expect(pageSlots(19, 19)).toEqual([1, "gap", 13, 14, 15, 16, 17, 18, 19]);
  });

  it("uses a shorter row with fewer siblings", () => {
    expect(pageSlots(1, 19, 1)).toEqual([1, 2, 3, 4, 5, "gap", 19]);
    expect(pageSlots(9, 19, 1)).toEqual([1, "gap", 8, 9, 10, "gap", 19]);
  });

  it("keeps the row the same length on every page and always includes the current one", () => {
    for (const siblings of [1, 2]) {
      for (let page = 1; page <= 19; page++) {
        const slots = pageSlots(page, 19, siblings);
        expect(slots).toHaveLength(2 * siblings + 5);
        expect(slots).toContain(page);
      }
    }
  });
});
