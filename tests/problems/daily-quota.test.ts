import { describe, it, expect } from "vitest";
import { utcDay, usedToday } from "@/lib/problems/daily-quota";

describe("daily problem quota", () => {
  it("names the day in UTC, not local time", () => {
    expect(utcDay(new Date("2026-12-16T23:59:59.999Z"))).toBe("2026-12-16");
    expect(utcDay(new Date("2026-12-17T00:00:00.000Z"))).toBe("2026-12-17");
    // 01:30 on the 17th in Jerusalem is still the 16th in UTC.
    expect(utcDay(new Date("2026-12-17T01:30:00+02:00"))).toBe("2026-12-16");
  });

  it("counts what was used on the stored day when that day is today", () => {
    const now = new Date("2026-12-16T10:00:00Z");
    expect(usedToday(3, "2026-12-16", now)).toBe(3);
  });

  it("reads zero when the stored day is before today", () => {
    const now = new Date("2026-12-17T00:00:01Z");
    expect(usedToday(1, "2026-12-16", now)).toBe(0);
    expect(usedToday(9999, "2025-01-01", now)).toBe(0);
  });

  // Rows written before migration 0026 have a count and no day: those counts
  // were lifetime totals, so they must not block anyone.
  it("reads zero when no day was ever stored", () => {
    const now = new Date("2026-12-16T10:00:00Z");
    expect(usedToday(1, null, now)).toBe(0);
    expect(usedToday(1, undefined, now)).toBe(0);
  });

  it("reads zero for a missing count", () => {
    const now = new Date("2026-12-16T10:00:00Z");
    expect(usedToday(null, "2026-12-16", now)).toBe(0);
    expect(usedToday(undefined, "2026-12-16", now)).toBe(0);
  });
});
