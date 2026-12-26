import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import clsx from "clsx";
import { Bookmark, Target, Sparkles } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { SignInForm } from "@/components/auth/sign-in-form";
import { HeroBackground } from "@/components/sections/hero-background";
import { SECTION_TAG } from "@/components/sections/section-shell";
import { Logo } from "@/components/layout/logo";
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
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { locale } = await params;
  const { next: raw, error } = await searchParams;
  // `next` comes from the query string: keep it on this site. With none, a
  // reader who signs in lands on their dashboard.
  const next = raw ? safeNextPath(raw, SITE.baseUrl) : `/${locale}/dashboard`;
  if (await getCurrentUser()) redirect(next);

  const t = await getTranslations({ locale, namespace: "dashboard.signIn" });
  const perks = [
    { id: "save", Icon: Bookmark },
    { id: "train", Icon: Target },
    { id: "ask", Icon: Sparkles },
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
        <div className={clsx(surface.card, "flex flex-col p-2")}>
          {/* The picture carries the wordmark and the buttons. It is dark in both
              themes, so everything on it takes the dark theme's colours. */}
          <div
            data-theme="dark"
            className="relative isolate flex min-h-[28rem] flex-1 flex-col justify-between overflow-hidden rounded-[var(--radius-tray)] bg-[#05080d] md:min-h-[32rem]"
          >
            <Image
              src="/images/play/orbital-mechanics.avif"
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 460px, 100vw"
              className="-z-10 object-cover"
            />
            {/* The navbar's mark and wordmark; the heading itself is for screen readers. */}
            <h1 className="flex items-center gap-1.5 bg-gradient-to-b from-black/60 to-transparent px-5 pt-5 pb-10 font-display text-xl leading-none tracking-tight md:text-2xl">
              <Logo className="h-5 w-auto shrink-0 md:h-6" />
              <span aria-hidden="true" dir="ltr">
                <span className="text-[var(--color-fg-0)]">Physics.</span>
                <span className="text-[var(--color-cyan)]">exp</span>
              </span>
              <span className="sr-only">{t("heading")}</span>
            </h1>
            <div className="bg-gradient-to-t from-black/80 via-black/50 to-transparent px-4 pt-16 pb-4 md:px-5 md:pb-5">
              <SignInForm next={next} failed={error !== undefined} />
            </div>
          </div>
          <p className="px-3 pt-3 pb-2 text-center text-xs leading-relaxed text-[var(--color-fg-3)]">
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
              <li key={id} className={clsx(surface.card, "flex flex-1 flex-col justify-center gap-2 p-4")}>
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] text-[var(--color-cyan)]"
                  >
                    <Icon size={15} />
                  </span>
                  <span className="text-base text-[var(--color-fg-0)]">{t(`perks.${id}.title`)}</span>
                </span>
                <span className="text-sm leading-relaxed text-[var(--color-fg-2)]">{t(`perks.${id}.text`)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
