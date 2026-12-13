import { Transcript } from "@/components/ask/transcript";
import { loadBillingSnapshot } from "@/app/actions/account";
import { ChatScreen } from "@/components/ask/chat-screen";

export default async function ConversationPage({
  params,
}: { params: Promise<{ locale: string; conversationId: string }> }) {
  const { locale, conversationId } = await params;
  const plan = (await loadBillingSnapshot())?.plan.id;
  return (
    <ChatScreen conversationId={conversationId} variant="conversation" plan={plan}>
      <Transcript conversationId={conversationId} locale={locale} />
    </ChatScreen>
  );
}
