// app/api/physicists/[slug]/route.ts — a physicist's page beyond the stored
// biography (portrait, exhibits, works, terms, related topics), for the iOS
// app. Public: the physicist page shows the same to anyone. The body is built
// by buildPhysicistPayload (lib/physicists/client-payload.ts).
//
//   GET /api/physicists/<slug>?locale=en
//   200 PhysicistPayload | 404 { error: "NOT_FOUND" } | 429 { error: "RATE_LIMITED" } | 500 { error: "DB_ERR" }
import { NextResponse } from "next/server";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { getPhysicist } from "@/lib/content/physicists";
import { getContentEntriesBySlug, getContentEntry } from "@/lib/content/fetch";
import { buildPhysicistPayload, payloadTermSlugs } from "@/lib/physicists/client-payload";
import { enforceIpRateLimit, getClientIp } from "@/lib/rate-limit";
import enCommon from "@/messages/en/common.json";
import heCommon from "@/messages/he/common.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COMMON: Record<Locale, typeof enCommon> = { en: enCommon, he: heCommon as typeof enCommon };

export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;

  const ipLimit = await enforceIpRateLimit({
    routeKey: "physicists:get",
    max: 600,
    windowMs: 60 * 60 * 1000,
    ip: getClientIp(req.headers),
  });
  if (!ipLimit.ok) {
    return NextResponse.json(
      { error: "RATE_LIMITED" },
      { status: 429, headers: { "retry-after": String(ipLimit.retryAfterSeconds) } },
    );
  }

  if (!getPhysicist(slug)) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const asked = new URL(req.url).searchParams.get("locale") ?? defaultLocale;
  const locale = ((locales as readonly string[]).includes(asked) ? asked : defaultLocale) as Locale;

  try {
    const entry = await getContentEntry("physicist", slug, locale);
    if (!entry) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
    // Only the English rows carry the encyclopedia links.
    const sameAs =
      (entry.meta.sameAs as string[] | undefined) ??
      ((await getContentEntry("physicist", slug, "en"))?.meta.sameAs as string[] | undefined) ??
      [];
    const terms = await getContentEntriesBySlug("glossary", payloadTermSlugs(slug), locale);
    const t = COMMON[locale].pages.physicists;

    const payload = buildPhysicistPayload({
      slug,
      locale,
      meta: entry.meta as Record<string, unknown>,
      sameAs,
      termTitles: new Map(terms.map((term) => [term.slug, term.title])),
      name: entry.title,
      publishers: { wikipedia: t.wikipedia, wikidata: t.wikidata },
    });
    return NextResponse.json(payload, { headers: { "cache-control": "public, max-age=300" } });
  } catch (e) {
    console.error("[physicists:get] read failed", e);
    return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
  }
}
