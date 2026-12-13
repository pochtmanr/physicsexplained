import { describe, expect, it } from "vitest";
import {
  ANCIENT,
  birthYear,
  buildCenturyLabel,
  centurySlug,
  getCentury,
} from "@/lib/content/centuries";
import { PHYSICISTS } from "@/lib/content/physicists";

describe("getCentury", () => {
  it("reads plain years and full dates", () => {
    expect(getCentury("1564")).toBe(16);
    expect(getCentury("1882-12-28")).toBe(19);
    expect(getCentury("1900")).toBe(19);
    expect(getCentury("1901")).toBe(20);
    expect(getCentury("c. 100")).toBe(1);
  });

  it("puts anyone born BCE in the ancient block", () => {
    expect(getCentury("c. 287 BCE")).toBe(ANCIENT);
    expect(getCentury("384 BC")).toBe(ANCIENT);
    expect(birthYear("c. 287 BCE")).toBe(-287);
  });

  it("puts an unreadable year in the ancient block", () => {
    expect(getCentury("—")).toBe(ANCIENT);
    expect(birthYear("—")).toBeNull();
  });

  it("gives every physicist in the registry a century", () => {
    for (const p of PHYSICISTS) {
      const century = getCentury(p.born);
      expect(century, p.slug).toBeGreaterThanOrEqual(ANCIENT);
      expect(century, p.slug).toBeLessThanOrEqual(21);
    }
  });
});

describe("century labels and anchors", () => {
  const t = (key: string, values?: Record<string, string | number>) =>
    key === "centuryFormat" ? `${values?.n}${values?.suffix} CENTURY` : key.replace("suffix", "").toLowerCase();

  it("builds the anchor the physicists page uses", () => {
    expect(centurySlug(ANCIENT)).toBe("ancient");
    expect(centurySlug(17)).toBe("c17");
  });

  it("picks the right ordinal suffix", () => {
    expect(buildCenturyLabel(ANCIENT, t)).toBe("centuryancient");
    expect(buildCenturyLabel(1, t)).toBe("1st CENTURY");
    expect(buildCenturyLabel(2, t)).toBe("2nd CENTURY");
    expect(buildCenturyLabel(3, t)).toBe("3rd CENTURY");
    expect(buildCenturyLabel(11, t)).toBe("11th CENTURY");
    expect(buildCenturyLabel(12, t)).toBe("12th CENTURY");
    expect(buildCenturyLabel(13, t)).toBe("13th CENTURY");
    expect(buildCenturyLabel(20, t)).toBe("20th CENTURY");
    expect(buildCenturyLabel(21, t)).toBe("21st CENTURY");
  });
});
