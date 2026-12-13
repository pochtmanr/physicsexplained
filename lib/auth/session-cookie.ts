// @supabase/ssr keeps the session in cookies named `sb-<project>-auth-token`
// (possibly chunked). No such cookie means signed out, with nothing to load.
// Client components on statically generated pages use this to decide whether
// to fetch anything personal at all.
export function hasSessionCookie(): boolean {
  if (typeof document === "undefined") return false;
  return /(?:^|;\s*)sb-[^=;]+-auth-token/.test(document.cookie);
}
