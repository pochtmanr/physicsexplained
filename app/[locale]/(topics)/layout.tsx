import { setRequestLocale } from "next-intl/server";
import { SceneMessages } from "@/components/i18n/scene-messages";

export default async function TopicsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Topic pages render figures, which need the `scenes` messages.
  return <SceneMessages>{children}</SceneMessages>;
}
