import { setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { SceneMessages } from "@/components/i18n/scene-messages";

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

  // Sits below the sticky site nav (--nav-h). Each playground
  // page is a relative container the canvas can fill via absolute inset-0.
  return (
    <div
      className="relative w-full bg-[var(--color-bg-0)]"
      style={{ height: "calc(100dvh - var(--nav-h))" }}
    >
      <SceneMessages>{children}</SceneMessages>
    </div>
  );
}
