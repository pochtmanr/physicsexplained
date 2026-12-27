import { getMessages, setRequestLocale } from "next-intl/server";
import { MoreMessages } from "@/components/i18n/more-messages";

export default async function RunLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  // The playgrounds' text, for the running simulation only.
  const { play } = await getMessages();

  // Sits below the sticky site nav (--nav-h). The simulation fills this box
  // through absolute inset-0.
  return (
    <div
      className="relative w-full bg-[var(--color-bg-0)]"
      style={{ height: "calc(100dvh - var(--nav-h))" }}
    >
      <MoreMessages messages={{ play }}>{children}</MoreMessages>
    </div>
  );
}
