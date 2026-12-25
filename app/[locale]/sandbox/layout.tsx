import { getMessages, setRequestLocale } from "next-intl/server";
import { MoreMessages } from "@/components/i18n/more-messages";

// The kit page shows the playground panel, which reads the playgrounds' text;
// the locale layout does not send it to every page.
export default async function SandboxLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { play } = await getMessages();
  return <MoreMessages messages={{ play }}>{children}</MoreMessages>;
}
