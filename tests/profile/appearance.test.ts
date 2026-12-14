import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  AVATARS,
  avatarUrlFor,
  COVERS,
  coverIdOf,
  DEFAULT_COVER,
  resolveAvatarUrl,
} from "@/lib/profile/appearance";
import en from "@/messages/en/dashboard.json";
import he from "@/messages/he/dashboard.json";

const GOOGLE = "https://lh3.googleusercontent.com/a/x";

describe("resolveAvatarUrl", () => {
  it("uses the chosen scientist over the provider's picture", () => {
    expect(resolveAvatarUrl({ avatar_url: GOOGLE, profile_avatar: "emmy-noether" })).toBe(
      "/images/profile/avatars/emmy-noether.webp",
    );
  });

  it("falls back to the provider's picture, under either of its names", () => {
    expect(resolveAvatarUrl({ avatar_url: GOOGLE })).toBe(GOOGLE);
    expect(resolveAvatarUrl({ picture: GOOGLE, profile_avatar: "own" })).toBe(GOOGLE);
  });

  it("ignores anything that is not on the list", () => {
    expect(resolveAvatarUrl({ avatar_url: GOOGLE, profile_avatar: "../../x" })).toBe(GOOGLE);
    expect(resolveAvatarUrl({ profile_avatar: 7 })).toBeNull();
  });
});

describe("coverIdOf", () => {
  it("keeps a known cover and replaces an unknown one", () => {
    expect(coverIdOf({ profile_cover: "temple" })).toBe("temple");
    // One that was offered once and has since been removed.
    expect(coverIdOf({ profile_cover: "light-trails" })).toBe(DEFAULT_COVER);
    expect(coverIdOf({ profile_cover: "javascript:" })).toBe(DEFAULT_COVER);
    expect(coverIdOf({})).toBe(DEFAULT_COVER);
  });
});

describe("choices", () => {
  it("has a file and a name in each language for every choice", () => {
    const file = (url: string) => existsSync(path.join(process.cwd(), "public", url));
    for (const id of AVATARS) {
      const url = avatarUrlFor(id, null);
      if (!url) continue;
      expect(file(url), url).toBe(true);
      for (const m of [en, he]) expect(m.home.editor.avatars).toHaveProperty(id);
    }
    for (const cover of COVERS) {
      if (cover.kind === "picture") expect(file(`/images/profile/covers/${cover.file}`), cover.id).toBe(true);
      for (const m of [en, he]) expect(m.home.editor.covers).toHaveProperty(cover.id);
    }
  });
});
