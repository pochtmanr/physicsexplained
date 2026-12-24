import { describe, expect, it } from "vitest";
import { hasVisibleAnswer, loadingStatus } from "@/lib/ask/loading-status";
import { TOOL_SCHEMAS } from "@/lib/ask/tool-schemas";
import en from "@/messages/en/dashboard.json";
import he from "@/messages/he/dashboard.json";

describe("loadingStatus", () => {
  it("thinks until a tool starts, and writes once every tool has ended", () => {
    expect(loadingStatus([])).toBe("thinking");
    expect(loadingStatus([{ name: "searchScenes", status: "running" }])).toBe("findingFigure");
    expect(loadingStatus([{ name: "searchScenes", status: "ok" }])).toBe("writing");
    expect(loadingStatus([{ name: "showScene", status: "error" }])).toBe("writing");
  });

  it("names the tool that started last", () => {
    expect(
      loadingStatus([
        { name: "searchScenes", status: "ok" },
        { name: "showScene", status: "running" },
        { name: "plotFunction", status: "running" },
      ]),
    ).toBe("plotting");
  });

  it("has words in both languages for every tool", () => {
    for (const { name } of TOOL_SCHEMAS) {
      const status = loadingStatus([{ name, status: "running" }]);
      expect(status, name).not.toBe("working");
      expect(en.ask.status[status]).toBeTruthy();
      expect(he.ask.status[status]).toBeTruthy();
    }
    expect(Object.keys(he.ask.status)).toEqual(Object.keys(en.ask.status));
  });
});

describe("hasVisibleAnswer", () => {
  it("waits for something a reader can see", () => {
    expect(hasVisibleAnswer("")).toBe(false);
    expect(hasVisibleAnswer("\n\n")).toBe(false);
    expect(hasVisibleAnswer("$$E = m")).toBe(false);
    expect(hasVisibleAnswer(':::cite{kind="topic" slug="a"}\n:::')).toBe(false);
    expect(hasVisibleAnswer("E")).toBe(true);
    expect(hasVisibleAnswer(':::scene{id="A"}\n:::')).toBe(true);
  });
});
