import { describe, it, expect, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { scriptSafeJson } from "@/components/seo/jsonld";

describe("scriptSafeJson", () => {
  it("cannot close the script element it is written into", () => {
    const out = scriptSafeJson({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("<");
    expect(out.toLowerCase()).not.toContain("</script");
  });

  it("parses back to the same value", () => {
    const data = { name: "a < b </script>", line: "x\u2028y\u2029z", n: 1, list: ["ok"] };
    expect(JSON.parse(scriptSafeJson(data))).toEqual(data);
  });
});
