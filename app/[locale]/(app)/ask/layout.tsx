import { AskCard } from "@/components/ask/ask-card";
import { KillSwitchBanner } from "@/components/ask/kill-switch-banner";
import { getSsrClient } from "@/lib/supabase-server";

/**
 * Ask is one card that fills the frame's page area: the chat list, the open
 * conversation and the message box. Sign-in and the side menu come from the
 * signed-in layout above; the chat list is read here, so `router.refresh()`
 * after a new, renamed or deleted chat brings it up to date.
 */
export default async function AskLayout({ children }: { children: React.ReactNode }) {
  const enabled = process.env.ASK_ENABLED === "true";
  const db = await getSsrClient();
  const { data: conversations } = await db
    .from("ask_conversations")
    .select("id,title,updated_at,starred")
    .order("starred", { ascending: false })
    .order("updated_at", { ascending: false })
    .limit(50);

  return (
    <AskCard conversations={conversations ?? []} banner={enabled ? null : <KillSwitchBanner />}>
      {children}
    </AskCard>
  );
}
