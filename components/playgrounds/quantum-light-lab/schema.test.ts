import { describe, expect, it } from "vitest";
import { strongestLineIndex } from "./lines";
import { DEFAULT_T, quantumLightLabSchema } from "./schema";

describe("quantumLightLabSchema", () => {
  it("fills in defaults: the Sun on the black-body bench, Hα selected", () => {
    const s = quantumLightLabSchema.parse({});
    expect(s.mode).toBe("blackbody");
    expect(s.temperature).toBe(DEFAULT_T);
    expect(s.metal).toBe("na");
    expect(s.lamp).toBe("h");
    expect(s.line).toBe(strongestLineIndex("h"));
  });

  it("rejects values outside the bench's ranges", () => {
    expect(quantumLightLabSchema.safeParse({ temperature: 100 }).success).toBe(false);
    expect(quantumLightLabSchema.safeParse({ temperature: 50_000 }).success).toBe(false);
    expect(quantumLightLabSchema.safeParse({ wavelength: 50 }).success).toBe(false);
    expect(quantumLightLabSchema.safeParse({ voltage: -20 }).success).toBe(false);
    expect(quantumLightLabSchema.safeParse({ metal: "gold" }).success).toBe(false);
    expect(quantumLightLabSchema.safeParse({ lamp: "xe" }).success).toBe(false);
    expect(quantumLightLabSchema.safeParse({ line: 1.5 }).success).toBe(false);
  });
});
