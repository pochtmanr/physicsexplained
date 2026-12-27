import { describe, expect, it } from "vitest";
import { shareUrl } from "@/app/[locale]/play/_components/share-url";

describe("shareUrl", () => {
  it("leaves the address of a real page alone", () => {
    for (const href of [
      "https://physics.it.com/play/orbital-mechanics?s=abc&t=2",
      "https://physics.it.com/he/play/black-hole?s=abc#top",
      "https://physics.it.com/classical-mechanics/kepler",
      // A page that only has "embed" further down its path is not a frame.
      "https://physics.it.com/play/embed",
    ]) {
      expect(shareUrl(href)).toBe(href);
    }
  });

  it("turns a frame-only playground into its page, keeping the state", () => {
    expect(shareUrl("https://physics.it.com/embed/play/orbital-mechanics?s=abc&t=2")).toBe(
      "https://physics.it.com/play/orbital-mechanics/run?s=abc&t=2",
    );
    expect(shareUrl("http://localhost:3000/embed/play/motion-lab")).toBe(
      "http://localhost:3000/play/motion-lab/run",
    );
  });

  it("keeps the locale", () => {
    expect(shareUrl("https://physics.it.com/he/embed/play/black-hole?s=abc")).toBe(
      "https://physics.it.com/he/play/black-hole/run?s=abc",
    );
  });

  it("drops the frame's own theme parameter and nothing else", () => {
    expect(shareUrl("https://physics.it.com/embed/play/black-hole?theme=light&s=abc&mass=4")).toBe(
      "https://physics.it.com/play/black-hole/run?s=abc&mass=4",
    );
    // On the real page `theme` is not ours to remove.
    expect(shareUrl("https://physics.it.com/play/black-hole?theme=light")).toBe(
      "https://physics.it.com/play/black-hole?theme=light",
    );
  });

  it("returns what it was given when that is not an address", () => {
    expect(shareUrl("not a url")).toBe("not a url");
  });
});
