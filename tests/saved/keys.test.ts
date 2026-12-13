import { describe, expect, it } from "vitest";
import {
  figureAnchor,
  figureIdFromTag,
  figureKey,
  hrefForKey,
  keyFromPathname,
  parseKey,
} from "@/lib/saved/keys";

describe("parseKey", () => {
  it("reads each kind", () => {
    expect(parseKey("topic:classical-mechanics/kepler")).toEqual({
      kind: "topic",
      id: "classical-mechanics/kepler",
    });
    expect(parseKey("dictionary:pendulum-clock")).toEqual({ kind: "dictionary", id: "pendulum-clock" });
    expect(parseKey("figure:classical-mechanics/kepler#02")).toEqual({
      kind: "figure",
      id: "classical-mechanics/kepler#02",
    });
  });

  it("rejects unknown kinds and malformed ids", () => {
    expect(parseKey("playlist:abc")).toBeNull();
    expect(parseKey("topic:kepler")).toBeNull();
    expect(parseKey("dictionary:Has Space")).toBeNull();
    expect(parseKey("figure:classical-mechanics/kepler")).toBeNull();
    expect(parseKey("dictionary:../etc")).toBeNull();
    expect(parseKey("")).toBeNull();
  });
});

describe("keyFromPathname", () => {
  it("maps page paths to keys", () => {
    expect(keyFromPathname("/classical-mechanics/kepler")).toBe("topic:classical-mechanics/kepler");
    expect(keyFromPathname("/dictionary/pendulum-clock")).toBe("dictionary:pendulum-clock");
    expect(keyFromPathname("/physicists/isaac-newton")).toBe("physicist:isaac-newton");
    expect(keyFromPathname("/equations/velocity-time-relation")).toBe("equation:velocity-time-relation");
    expect(
      keyFromPathname("/classical-mechanics/friction-and-drag/problems/friction-and-drag-easy-x"),
    ).toBe("problem:friction-and-drag-easy-x");
  });

  it("ignores a locale prefix and a trailing slash", () => {
    expect(keyFromPathname("/he/classical-mechanics/kepler/")).toBe("topic:classical-mechanics/kepler");
  });

  it("returns null for pages that cannot be saved", () => {
    expect(keyFromPathname("/")).toBeNull();
    expect(keyFromPathname("/dictionary")).toBeNull();
    expect(keyFromPathname("/play/orbital-mechanics")).toBeNull();
    expect(keyFromPathname("/dashboard/saved")).toBeNull();
    expect(keyFromPathname("/classical-mechanics")).toBeNull();
  });
});

describe("figures", () => {
  it("takes the number out of a caption tag in either language", () => {
    expect(figureIdFromTag("FIG.02")).toBe("02");
    expect(figureIdFromTag("FIG.16c")).toBe("16c");
    expect(figureIdFromTag("איור 03")).toBe("03");
    expect(figureIdFromTag("")).toBeNull();
  });

  it("builds a key only on a topic page with a numbered caption", () => {
    expect(figureKey("/he/classical-mechanics/kepler", "FIG.02")).toBe(
      "figure:classical-mechanics/kepler#02",
    );
    expect(figureKey("/dictionary/pendulum-clock", "FIG.02")).toBeNull();
    expect(figureKey("/classical-mechanics/kepler", "")).toBeNull();
  });

  it("names the anchor", () => {
    expect(figureAnchor("16c")).toBe("fig-16c");
  });
});

describe("hrefForKey", () => {
  it("gives the page path without a locale", () => {
    expect(hrefForKey("topic:classical-mechanics/kepler")).toBe("/classical-mechanics/kepler");
    expect(hrefForKey("dictionary:pendulum-clock")).toBe("/dictionary/pendulum-clock");
    expect(hrefForKey("physicist:isaac-newton")).toBe("/physicists/isaac-newton");
    expect(hrefForKey("equation:velocity-time-relation")).toBe("/equations/velocity-time-relation");
    expect(hrefForKey("figure:classical-mechanics/kepler#02")).toBe("/classical-mechanics/kepler#fig-02");
  });

  it("leaves problems to the caller, which knows the topic", () => {
    expect(hrefForKey("problem:some-id")).toBeNull();
    expect(hrefForKey("nonsense")).toBeNull();
  });
});
