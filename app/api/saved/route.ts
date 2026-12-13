import { NextResponse } from "next/server";
import { z } from "zod";
import { getRequestClient } from "@/lib/supabase-server";
import { listSaved, saveItem, unsaveItem } from "@/lib/saved/store";
import { isSaveable } from "@/lib/saved/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({ key: z.string().min(3).max(240) });

function unauthenticated() {
  return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
}

function dbError(e: unknown) {
  console.error("[saved]", e);
  return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
}

async function readKey(req: Request): Promise<string | NextResponse> {
  try {
    const { key } = BodySchema.parse(await req.json());
    if (!isSaveable(key)) throw new Error("unknown item");
    return key;
  } catch (e) {
    return NextResponse.json({ error: "BAD_REQUEST", message: (e as Error).message }, { status: 400 });
  }
}

/** The caller's saved items, newest first. */
export async function GET(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return unauthenticated();
  try {
    const entries = await listSaved(db);
    return NextResponse.json({
      items: entries.map((e) => ({ key: e.key, created_at: e.createdAt })),
    });
  } catch (e) {
    return dbError(e);
  }
}

export async function POST(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return unauthenticated();
  const key = await readKey(req);
  if (typeof key !== "string") return key;
  try {
    await saveItem(db, user.id, key);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return dbError(e);
  }
}

export async function DELETE(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return unauthenticated();
  const key = await readKey(req);
  if (typeof key !== "string") return key;
  try {
    await unsaveItem(db, user.id, key);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return dbError(e);
  }
}
