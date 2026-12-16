import { NextResponse } from "next/server";
import { z } from "zod";
import { getRequestClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PatchSchema = z.object({
  title: z.string().trim().min(1).max(120).optional(),
  starred: z.boolean().optional(),
}).refine((v) => v.title !== undefined || v.starred !== undefined, {
  message: "no fields to update",
});

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Log the database message; never send it to the client. */
function dbError(op: string, message: string) {
  console.error(`[ask/conversations] ${op} failed:`, message);
  return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { db, user } = await getRequestClient(req);
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });

  let body: z.infer<typeof PatchSchema>;
  try { body = PatchSchema.parse(await req.json()); }
  catch { return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 }); }

  const patch: Record<string, unknown> = {};
  if (body.title !== undefined) patch.title = body.title;
  if (body.starred !== undefined) patch.starred = body.starred;

  if (!UUID_RE.test(id)) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const { error } = await db.from("ask_conversations").update(patch).eq("id", id);
  if (error) return dbError("update", error.message);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { db, user } = await getRequestClient(req);
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  if (!UUID_RE.test(id)) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const { error } = await db.from("ask_conversations").delete().eq("id", id);
  if (error) return dbError("delete", error.message);
  return NextResponse.json({ ok: true });
}
