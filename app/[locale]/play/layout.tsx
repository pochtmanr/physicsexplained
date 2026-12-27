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
  // Only the labels of the index and the description pages. The simulations'
  // own text (about 100 KB) comes with the layout of [slug]/run.
  const { play } = await getMessages();
  return <MoreMessages messages={{ play: { ui: (play as Record<string, unknown>).ui } }}>{children}</MoreMessages>;
}
