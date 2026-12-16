import { NextResponse } from "next/server";
import { rejectInternalRequest } from "@/lib/business-os/internal-auth";
import { getServiceClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

// One account for the Business OS account drawer: billing row, 30-day Ask
// usage and cost, practice and saves, last activity and Revolut orders.
// Same bearer token as the accounts route. Data comes from migration 0023.
// Business OS fetches this live and does not store it.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const rejected = rejectInternalRequest(req);
  if (rejected) return rejected;

  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ error: "BAD_ID" }, { status: 400 });

  const { data, error } = await getServiceClient().rpc("bos_account_detail", { p_user_id: id });
  if (error) return NextResponse.json({ error: "UNAVAILABLE" }, { status: 500 });
  if (!data) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return NextResponse.json({ project: "physics", generated_at: new Date().toISOString(), account: data });
}
