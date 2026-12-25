import { getMessages, setRequestLocale } from "next-intl/server";
import { MoreMessages } from "@/components/i18n/more-messages";
import { locales } from "@/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function PlayLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  // The playgrounds' text, for these pages only: the locale layout leaves it out.
  const { play } = await getMessages();

  // Sits below the sticky site nav (--nav-h). Each playground
  // page is a relative container the canvas can fill via absolute inset-0.
  return (
    <div
      className="relative w-full bg-[var(--color-bg-0)]"
      style={{ height: "calc(100dvh - var(--nav-h))" }}
    >
      <MoreMessages messages={{ play }}>{children}</MoreMessages>
    </div>
  );
}
