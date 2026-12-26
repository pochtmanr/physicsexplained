import { type NextRequest, NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { isUnknownEmbed } from "./lib/embed/known";

const intl = createIntlMiddleware(routing);

// Paths that require auth. Real session validation runs in the route handler /
// Server Component via getSsrClient(); middleware only does a lightweight
// presence-check on any Supabase auth cookie so we can redirect unauth'd users.
const PROTECTED = /^\/(?:[a-z]{2}\/)?(?:ask|account|dashboard)(?:\/|$)|^\/api\/(?:ask|account)(?:\/|$)/;

function hasSupabaseCookie(req: NextRequest): boolean {
  // @supabase/ssr stores tokens in cookies named like `sb-<project-ref>-auth-token`.
  return req.cookies.getAll().some((c) => /^sb-.+-auth-token(\.|$)/.test(c.name));
}

// Native clients (iOS) authenticate with `Authorization: Bearer <supabase JWT>`
// instead of cookies. Like the cookie check this is only a presence hint —
// the routes still validate the token via getRequestClient() and 401 on a bad
// one, so a forged header buys nothing.
function hasAuthHint(req: NextRequest): boolean {
  return (
    hasSupabaseCookie(req) ||
    (req.headers.get("authorization")?.startsWith("Bearer ") ?? false)
  );
}

export default async function middleware(req: NextRequest) {
  const p = req.nextUrl.pathname;

  // Pass through auth callback + API routes untouched — next-intl must not
  // rewrite these. API-route auth is enforced by the protected block below.
  if (p.startsWith("/auth/") || p.startsWith("/api/")) {
    if (PROTECTED.test(p) && !hasAuthHint(req)) {
      return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
    }
    return NextResponse.next();
  }

  // A frame-only page for a figure or playground that does not exist: a real 404, with no page behind it.
  if (isUnknownEmbed(p)) {
    return new NextResponse("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  }

  const res = intl(req);

  // English has no prefix, so next-intl sends `/en/...` to the bare path. It
  // does so with a temporary redirect, which leaves both addresses in search
  // indexes as separate pages; the move is permanent, so say so.
  if (
    (p === `/${routing.defaultLocale}` || p.startsWith(`/${routing.defaultLocale}/`)) &&
    res.status === 307 &&
    res.headers.has("location")
  ) {
    return new NextResponse(null, { status: 308, headers: res.headers });
  }

  if (PROTECTED.test(p) && !hasSupabaseCookie(req)) {
    const locale = /^\/([a-z]{2})\//.exec(p)?.[1] ?? "en";
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}/sign-in`;
    url.searchParams.set("next", p);
    return NextResponse.redirect(url);
  }
  return res;
}

export const config = {
  matcher: [
    // Generated OG images are addressed with their real `/{locale}/…` segment;
    // letting next-intl see them would 307 the `/en/…` ones, which link-preview
    // scrapers do not reliably follow.
    "/((?!_next|favicon\\.ico|icon-.*\\.png|apple-icon\\.png|images|fonts|.*opengraph-image.*|.*\\..*).*)",
    "/api/ask/:path*",
    "/api/account/:path*",
  ],
};
