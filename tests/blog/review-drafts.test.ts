import { expect, it } from "vitest";
import { parsePostInput } from "@/lib/blog/validate";
import { runPublishChecks } from "@/lib/blog/publish-checks";
import clock from "@/docs/blog-review/clock.json";
import openings from "@/docs/blog-review/openings.json";

it("keeps the review openings in editor format and the clock story on hold for a cover", () => {
  for (const blocks of Object.values(openings)) expect(parsePostInput({ ...clock, blocks }).ok).toBe(true);
  const draft = parsePostInput(clock);
  if (!draft.ok) throw new Error(draft.issues.join(", "));
  expect(runPublishChecks(draft.post).filter(item => !item.ok).map(item => item.id)).toEqual(["cover"]);
});
