import { describe, it, expect } from "vitest";
import { buildTitle, toTitleCase, MAX_TITLE_LENGTH } from "@/lib/seo/title";

describe("buildTitle", () => {
  it("uses meta.seoTitle when set, no transformation", () => {
    const t = buildTitle({
      title: "Whatever",
      meta: { seoTitle: "Hand-tuned title" },
    }, { title: "Branch" });
    expect(t).toBe("Hand-tuned title");
  });

  it("formats title — branch — brand when under 60 chars", () => {
    const t = buildTitle(
      { title: "Kepler", meta: {} },
      { title: "Classical Mechanics" },
    );
    expect(t).toBe("Kepler — Classical Mechanics — Physics.explained");
    expect(t.length).toBeLessThanOrEqual(MAX_TITLE_LENGTH);
  });

  it("drops branch when full pattern exceeds 60 chars", () => {
    const t = buildTitle(
      { title: "Tides and the Three-Body Problem", meta: {} },
      { title: "Classical Mechanics" },
    );
    expect(t).not.toContain("Classical Mechanics");
    expect(t).toContain("Tides and the Three-Body Problem");
    expect(t).toContain("Physics.explained");
  });

  it("uses bare title when even title — physics exceeds 60 chars", () => {
    const t = buildTitle(
      { title: "An Extraordinarily Long Topic Title That Exceeds Sixty Chars On Its Own", meta: {} },
      { title: "Branch" },
    );
    expect(t).toBe("An Extraordinarily Long Topic Title That Exceeds Sixty Chars On Its Own");
  });

  it("renders branch as null gracefully (glossary, physicists, etc.)", () => {
    const t = buildTitle({ title: "Angular Momentum", meta: {} }, null);
    expect(t).toBe("Angular Momentum — Physics.explained");
  });

  it("normalizes ALL CAPS source titles to title-case-ish", () => {
    const t = buildTitle({ title: "THE SIMPLE PENDULUM", meta: {} }, { title: "CLASSICAL MECHANICS" });
    // Source uses CAPS; output should be human-friendly
    expect(t).toContain("The Simple Pendulum");
  });
});

describe("toTitleCase", () => {
  it.each([
    ["NEWTON'S THREE LAWS", "Newton's Three Laws"],
    ["NOETHER'S THEOREM", "Noether's Theorem"],
    ["ELECTRIC CHARGE AND COULOMB'S LAW", "Electric Charge and Coulomb's Law"],
    ["GAUSS'S LAW", "Gauss's Law"],
    ["AMPÈRE'S LAW", "Ampère's Law"],
    ["SCHRÖDINGER'S CAT", "Schrödinger's Cat"],
    ["LENZ'S LAW AND MOTIONAL EMF", "Lenz's Law and Motional EMF"],
    ["DC CIRCUITS AND KIRCHHOFF'S LAWS", "DC Circuits and Kirchhoff's Laws"],
    ["THE FLRW METRIC", "The FLRW Metric"],
    ["E AND B UNDER A LORENTZ BOOST", "E and B Under a Lorentz Boost"],
    ["DIELECTRICS AND THE D FIELD", "Dielectrics and the D Field"],
    ["THE BIOT–SAVART LAW", "The Biot–Savart Law"],
    ["BOSE-EINSTEIN CONDENSATION", "Bose-Einstein Condensation"],
    ["THE TWO POLARIZATIONS — PLUS AND CROSS", "The Two Polarizations — Plus and Cross"],
    ["THE CLASSICAL TESTS — A WHOLE THEORY ON TRIAL", "The Classical Tests — A Whole Theory on Trial"],
    ["MOTION IN A STRAIGHT LINE", "Motion in a Straight Line"],
  ])("%s → %s", (source, expected) => {
    expect(toTitleCase(source)).toBe(expected);
  });

  it("leaves a title that is already cased alone", () => {
    expect(toTitleCase("Tides and the Three-Body Problem")).toBe("Tides and the Three-Body Problem");
  });
});
