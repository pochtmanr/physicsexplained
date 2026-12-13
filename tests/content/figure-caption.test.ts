import { describe, expect, it } from "vitest";
import { splitCaption } from "@/lib/content/figure-caption";

describe("splitCaption", () => {
  it("keeps the number and first sentence apart from the explanation", () => {
    expect(
      splitCaption("FIG.16c — Stern's rotating-disc experiment. Molecules leave the oven. Watch them."),
    ).toEqual({
      tag: "FIG.16c",
      title: "Stern's rotating-disc experiment",
      text: "Molecules leave the oven. Watch them.",
    });
  });

  it("leaves a short caption whole", () => {
    expect(splitCaption("FIG.01 — the pendulum")).toEqual({
      tag: "FIG.01",
      title: "The pendulum",
      text: "",
    });
    expect(splitCaption("איור 01ג — נוצה ופטיש").tag).toBe("איור 01ג");
    expect(splitCaption("")).toEqual({ tag: "", title: "", text: "" });
  });

  it("does not take a decimal point or a symbol for something else", () => {
    expect(splitCaption("FIG.27 — frozen below T_c of 2.269. Drag.").title).toBe(
      "Frozen below T_c of 2.269",
    );
    expect(splitCaption("FIG.01 — v(t) over time").title).toBe("v(t) over time");
  });

  it("cuts a long first sentence at its first pause and carries on below", () => {
    const body =
      "the Boltzmann factor exp(−E/kT) on a logarithmic axis, so each temperature is a straight line. Slide it.";
    const { title, text } = splitCaption(`FIG.16b — ${body}`);
    expect(title).toBe("The Boltzmann factor exp(−E/kT) on a logarithmic axis");
    expect(text).toBe("So each temperature is a straight line. Slide it.");
  });

  it("repairs an escape that was stored as text", () => {
    expect(splitCaption("FIG.01 \\u2014 a blob").title).toBe("A blob");
  });
});
