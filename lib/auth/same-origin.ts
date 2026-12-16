// Cross-site request check for cookie-authenticated, state-changing API routes.
//
// The session cookie is SameSite=Lax, which stops most cross-site POSTs but
// treats every other site under the same registrable domain as "same site".
// Browsers always send `Origin` on a cross-origin non-GET request, so a
// request that carries one must name this site.
//
// Requests without an Origin header (server-to-server calls, the iOS app,
// same-origin GETs) are not judged here; they carry no ambient cookie risk or
// authenticate with a bearer token.

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

function hostOf(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    return new URL(value).host.toLowerCase();
  } catch {
    return null;
  }
}

/** True when a state-changing request names an Origin that is not this site. */
export function isForeignOrigin(req: Request): boolean {
  if (SAFE_METHODS.has(req.method.toUpperCase())) return false;
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const originHost = hostOf(origin);
  if (!originHost) return true; // "null" or malformed: a sandboxed or opaque origin

  const allowed = new Set<string>();
  const site = hostOf(process.env.NEXT_PUBLIC_SITE_URL);
  if (site) allowed.add(site);
  // Behind nginx the public host arrives in X-Forwarded-Host / Host.
  for (const name of ["x-forwarded-host", "host"]) {
    const h = req.headers.get(name)?.split(",")[0]?.trim().toLowerCase();
    if (h) allowed.add(h);
  }
  return !allowed.has(originHost);
}
