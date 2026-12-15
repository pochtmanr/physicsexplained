import { describe, expect, it, vi } from "vitest";
import { linkTo, shareLink } from "@/lib/share";

describe("linkTo", () => {
  it("keeps the path with its locale and adds the anchor", () => {
    expect(linkTo({ origin: "https://physics.it.com", pathname: "/he/classical-mechanics/pendulum" }, "fig-3")).toBe(
      "https://physics.it.com/he/classical-mechanics/pendulum#fig-3",
    );
  });

  it("leaves the fragment off without an anchor", () => {
    expect(linkTo({ origin: "https://physics.it.com", pathname: "/dictionary/force" })).toBe(
      "https://physics.it.com/dictionary/force",
    );
  });
});

describe("shareLink", () => {
  const url = "https://physics.it.com/x#fig-1";

  it("uses the share sheet where there is one", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    const writeText = vi.fn();
    expect(await shareLink({ url, title: "Fig" }, { share, clipboard: { writeText } })).toBe("shared");
    expect(share).toHaveBeenCalledWith({ url, title: "Fig" });
    expect(writeText).not.toHaveBeenCalled();
  });

  it("treats a closed share sheet as cancelled, with no copy", async () => {
    const abort = Object.assign(new Error("closed"), { name: "AbortError" });
    const writeText = vi.fn();
    const result = await shareLink({ url }, { share: vi.fn().mockRejectedValue(abort), clipboard: { writeText } });
    expect(result).toBe("cancelled");
    expect(writeText).not.toHaveBeenCalled();
  });

  it("copies the link when there is no share sheet", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    expect(await shareLink({ url }, { clipboard: { writeText } })).toBe("copied");
    expect(writeText).toHaveBeenCalledWith(url);
  });

  it("falls back to the clipboard when sharing is refused", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const refused = Object.assign(new Error("no"), { name: "NotAllowedError" });
    expect(await shareLink({ url }, { share: vi.fn().mockRejectedValue(refused), clipboard: { writeText } })).toBe(
      "copied",
    );
  });

  it("reports failure when nothing works", async () => {
    expect(await shareLink({ url }, {})).toBe("failed");
    expect(
      await shareLink({ url }, { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } }),
    ).toBe("failed");
  });
});
