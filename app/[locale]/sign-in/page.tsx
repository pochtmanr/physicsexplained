import type { Metadata } from "next";
import { redirect } from "next/navigation";
import clsx from "clsx";
import { Bookmark, Dumbbell, MessageCircleQuestion } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SignInForm } from "@/components/auth/sign-in-form";
import { HeroBackground } from "@/components/sections/hero-background";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { Link } from "@/i18n/navigation";
import { getCurrentUser } from "@/lib/auth/current-user";
import { safeNextPath } from "@/lib/auth/safe-next";
import { SITE } from "@/lib/seo/config";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function SignInPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string }>;
}) {
  const { locale } = await params;
  const raw = (await searchParams).next;
  // `next` comes from the query string: keep it on this site. With none, a
  // reader who signs in lands on their dashboard.
  const next = raw ? safeNextPath(raw, SITE.baseUrl) : `/${locale}/dashboard`;
  if (await getCurrentUser()) redirect(next);

  const t = await getTranslations({ locale, namespace: "dashboard.signIn" });
  const perks = [
    { id: "save", Icon: Bookmark },
    { id: "train", Icon: Dumbbell },
    { id: "ask", Icon: MessageCircleQuestion },
  ] as const;

  return (
    <main className="relative isolate flex min-h-[calc(100dvh-var(--nav-h))] items-center justify-center overflow-hidden px-2 py-10 md:px-4 md:py-16">
      <HeroBackground />
      <div
        className={clsx(
          surface.shell,
          "relative z-10 grid w-full max-w-[60rem] grid-cols-1 gap-2 p-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-3",
        )}
      >
        <div className={clsx(surface.card, "flex flex-col justify-center px-6 py-10 md:px-9 md:py-14")}>
          <div className={SECTION_TAG}>{t("tag")}</div>
          <h1 className="mt-4 text-3xl leading-[1.1] tracking-tight text-[var(--color-fg-0)] md:text-4xl">
            {t("titleLead")}{" "}
            <span className="font-display italic text-[var(--color-cyan)]">{t("titleAccent")}</span>
          </h1>
          <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-[var(--color-fg-1)] md:text-base">
            {t("intro")}
          </p>
          <div className="mt-8">
            <SignInForm next={next} />
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[var(--color-fg-3)]">
            {t.rich("legal", {
              terms: (chunks) => (
                <Link href="/terms" className="underline underline-offset-2">
                  {chunks}
                </Link>
              ),
              privacy: (chunks) => (
                <Link href="/privacy" className="underline underline-offset-2">
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </div>

        <div className={clsx(surface.tray, "flex flex-col gap-2 p-2 md:p-3")}>
          <div className={clsx(SECTION_TAG, "px-2 pt-2 pb-1")}>{t("perksTitle")}</div>
          <ul className="flex flex-1 flex-col gap-2">
            {perks.map(({ id, Icon }) => (
              <li key={id} className={clsx(surface.card, "flex flex-1 items-start gap-4 p-4 md:p-5")}>
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] text-[var(--color-cyan)]"
                >
                  <Icon size={17} strokeWidth={1.6} />
                </span>
                <span>
                  <span className="block text-base text-[var(--color-fg-0)]">{t(`perks.${id}.title`)}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[var(--color-fg-2)]">
                    {t(`perks.${id}.text`)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
