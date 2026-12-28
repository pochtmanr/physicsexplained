import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { failedChecks } from "@/lib/blog/publish-checks";
import { parsePostInput } from "@/lib/blog/validate";

// A post exactly as the editor in Business OS sends it. Business OS keeps the
// same file (contracts/physics-blog/v1/editor-post.json) and tests that its
// editor produces it; change the two together.
const fixture: unknown = JSON.parse(readFileSync(join(__dirname, "fixtures/editor-post.json"), "utf8"));

describe("the post the Business OS editor sends", () => {
  it("is accepted as it is", () => {
    const parsed = parsePostInput(fixture);
    expect(parsed.ok ? [] : parsed.issues).toEqual([]);
    if (parsed.ok) expect(parsed.post).toEqual(fixture);
  });

  it("passes every publish check", () => {
    const parsed = parsePostInput(fixture);
    expect(parsed.ok && failedChecks(parsed.post)).toEqual([]);
  });
});
