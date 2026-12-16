import { NextResponse } from "next/server";
import { getRequestClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { db, user } = await getRequestClient(req);
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  const { data, error } = await db
    .from("ask_conversations")
    .select("id,title,updated_at")
    .order("updated_at", { ascending: false })
    .limit(20);
  if (error) {
    console.error("[ask/conversations] list failed:", error.message);
    return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
  }
  return NextResponse.json({ conversations: data });
}
