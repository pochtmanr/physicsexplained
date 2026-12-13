import { redirect } from "next/navigation";
import { loadBillingSnapshot } from "@/app/actions/account";
import { ChatScreen } from "@/components/ask/chat-screen";
import { firstNameOf, getCurrentUser } from "@/lib/auth/current-user";

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ scene?: string; params?: string; prompt?: string; drawer?: string }>;
}

export default async function AskLanding({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  // The account used to be a drawer here (`?drawer=billing`); receipts and
  // bookmarks sent before it moved still point at it.
  if (sp.drawer === "billing") redirect(`/${locale}/dashboard/billing`);
  if (sp.drawer === "profile") redirect(`/${locale}/dashboard/account`);

  const user = await getCurrentUser();
  const firstName = user ? firstNameOf(user) : null;
  const plan = (await loadBillingSnapshot())?.plan.id;

  // `?prompt=` alone (a problem page's "Open in Physics.Ask") fills the
  // message box; with `?scene=` it arrives alongside a scene.
  const deeplink = sp.scene || sp.prompt
    ? { sceneId: sp.scene ?? "", params: sp.params ?? "", prompt: sp.prompt ?? "" }
    : null;

  return (
    <ChatScreen
      conversationId={null}
      variant="landing"
      userName={firstName}
      deeplink={deeplink}
      plan={plan}
    />
  );
}
