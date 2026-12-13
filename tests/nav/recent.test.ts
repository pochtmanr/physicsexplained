import { describe, expect, it } from "vitest";
import { parseRecent, pushRecent, RECENT_MAX, type RecentTopic } from "@/lib/nav/recent";

const visit = (topic: string, at: number): RecentTopic => ({ branch: "b", topic, at });

describe("pushRecent", () => {
  it("puts the newest visit first", () => {
    expect(pushRecent([visit("a", 1)], visit("b", 2)).map((r) => r.topic)).toEqual(["b", "a"]);
  });

  it("moves a repeated topic to the front instead of listing it twice", () => {
    const list = pushRecent([visit("a", 1), visit("b", 2)], visit("b", 3));
    expect(list).toEqual([visit("b", 3), visit("a", 1)]);
  });

  it("treats the same topic slug in another branch as a different topic", () => {
    const list = pushRecent([visit("a", 1)], { branch: "other", topic: "a", at: 2 });
    expect(list).toHaveLength(2);
  });

  it("keeps at most RECENT_MAX visits", () => {
    let list: RecentTopic[] = [];
    for (let i = 0; i < RECENT_MAX + 4; i++) list = pushRecent(list, visit(`t${i}`, i));
    expect(list).toHaveLength(RECENT_MAX);
    expect(list[0].topic).toBe(`t${RECENT_MAX + 3}`);
  });
});

describe("parseRecent", () => {
  it("reads back what was stored", () => {
    const list = [visit("a", 1), visit("b", 2)];
    expect(parseRecent(JSON.stringify(list))).toEqual(list);
  });

  it("returns nothing for missing, broken or foreign data", () => {
    expect(parseRecent(null)).toEqual([]);
    expect(parseRecent("{not json")).toEqual([]);
    expect(parseRecent('{"branch":"b"}')).toEqual([]);
  });

  it("skips entries that are not visit records", () => {
    const raw = JSON.stringify([visit("a", 1), { branch: "b" }, null, "x"]);
    expect(parseRecent(raw)).toEqual([visit("a", 1)]);
  });
});
