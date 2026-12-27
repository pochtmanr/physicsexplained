import { NextResponse } from "next/server";
import { z } from "zod";
import { getPlaygroundInfo } from "@/lib/content/playgrounds";
import { deleteRating, readOwn, readSummaries, writeRating } from "@/lib/playgrounds/ratings";
import { NO_RATINGS } from "@/lib/playgrounds/ratings-shared";
import { enforceIpRateLimit, getClientIp } from "@/lib/rate-limit";
import { getRequestClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Slug = z.string().max(80).refine((s) => getPlaygroundInfo(s) !== undefined);
const PutBody = z.object({ slug: Slug, stars: z.number().int().min(1).max(5) });
const DeleteBody = z.object({ slug: Slug });

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

function dbError(e: unknown) {
  console.error("[ratings]", e);
  return fail("DB_ERR", 500);
}

async function parse<T>(req: Request, schema: z.ZodType<T>): Promise<T | null> {
  try {
    const result = schema.safeParse(await req.json());
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

async function tooMany(req: Request): Promise<boolean> {
  const { ok } = await enforceIpRateLimit({
    routeKey: "playground-rating",
    max: 60,
    windowMs: 10 * 60 * 1000,
    ip: getClientIp(req.headers),
  });
  return !ok;
}

/**
 * Every playground's average and count, for anyone, with the caller's own
 * stars when they are signed in. An average is null below MIN_RATINGS.
 */
export async function GET(req: Request) {
  const { db, user } = await getRequestClient(req);
  try {
    const [ratings, mine] = await Promise.all([readSummaries(db), user ? readOwn(db, user.id) : {}]);
    return NextResponse.json({ ratings, mine });
  } catch (e) {
    return dbError(e);
  }
}

/** Gives or changes the caller's rating; answers with the new average. */
export async function PUT(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return fail("UNAUTHENTICATED", 401);
  const body = await parse(req, PutBody);
  if (!body) return fail("BAD_REQUEST", 400);
  if (await tooMany(req)) return fail("RATE_LIMITED", 429);
  try {
    await writeRating(db, user.id, body.slug, body.stars);
    return NextResponse.json({ rating: (await readSummaries(db))[body.slug] ?? NO_RATINGS });
  } catch (e) {
    return dbError(e);
  }
}

/** Takes the caller's rating back. */
export async function DELETE(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return fail("UNAUTHENTICATED", 401);
  const body = await parse(req, DeleteBody);
  if (!body) return fail("BAD_REQUEST", 400);
  if (await tooMany(req)) return fail("RATE_LIMITED", 429);
  try {
    await deleteRating(db, user.id, body.slug);
    return NextResponse.json({ rating: (await readSummaries(db))[body.slug] ?? NO_RATINGS });
  } catch (e) {
    return dbError(e);
  }
}
