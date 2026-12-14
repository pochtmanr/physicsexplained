/**
 * How a reader's profile looks: their picture and the background of their
 * dashboard card. Both are ids kept in Supabase `user_metadata`, so the navbar
 * reads them from the session without a request. Readers can write their own
 * metadata, so every id is checked against the lists here.
 */
export type Metadata = Record<string, unknown>;

/** The keys in `user_metadata`. Sign-in providers do not write these. */
export const AVATAR_KEY = "profile_avatar";
export const COVER_KEY = "profile_cover";

/** The picture from the sign-in provider, or the reader's initial. */
export const OWN_AVATAR = "own";

/** Files in public/images/profile/avatars. */
export const SCIENTISTS = [
  "albert-einstein",
  "isaac-newton",
  "emmy-noether",
  "galileo-galilei",
  "nikola-tesla",
] as const;

export type AvatarId = typeof OWN_AVATAR | (typeof SCIENTISTS)[number];
export const AVATARS: readonly AvatarId[] = [OWN_AVATAR, ...SCIENTISTS];

/** `focus` is the part of a picture kept in view when the card trims it. */
export const COVERS = [
  { id: "light-trails", kind: "picture", focus: "50% 45%" },
  { id: "window-light", kind: "picture", focus: "60% 60%" },
  { id: "halftone", kind: "picture", focus: "50% 48%" },
  { id: "temple", kind: "picture", focus: "60% 35%" },
  { id: "highlands", kind: "picture", focus: "50% 55%" },
  { id: "equations", kind: "live" },
  { id: "network", kind: "live" },
  { id: "plain", kind: "plain" },
] as const;

export type Cover = (typeof COVERS)[number];
export type CoverId = Cover["id"];
export const DEFAULT_COVER: CoverId = "light-trails";

const text = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v : null);

/** The picture the sign-in provider gave, if any. */
export function providerAvatarUrl(meta: Metadata): string | null {
  return text(meta.avatar_url) ?? text(meta.picture);
}

export function avatarIdOf(meta: Metadata): AvatarId {
  return AVATARS.find((id) => id === meta[AVATAR_KEY]) ?? OWN_AVATAR;
}

export function coverIdOf(meta: Metadata): CoverId {
  return COVERS.find((c) => c.id === meta[COVER_KEY])?.id ?? DEFAULT_COVER;
}

/** Null means: show the reader's initial. */
export function avatarUrlFor(id: AvatarId, ownUrl: string | null): string | null {
  return id === OWN_AVATAR ? ownUrl : `/images/profile/avatars/${id}.webp`;
}

/** The picture to show for a user, whatever they chose. */
export function resolveAvatarUrl(meta: Metadata): string | null {
  return avatarUrlFor(avatarIdOf(meta), providerAvatarUrl(meta));
}
