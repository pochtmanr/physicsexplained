import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { loadBillingSnapshot } from "@/app/actions/account";
import { AppShell } from "@/components/app-shell/app-shell";
import { MENU_COOKIE, parseMenuChoice } from "@/components/app-shell/menu-cookie";
import { defaultLocale, locales } from "@/i18n/config";
import { getCurrentUser } from "@/lib/auth/current-user";
import { welcomePath } from "@/lib/profile/survey";
import { needsWelcome } from "@/lib/profile/survey-store";

// Everything in here is personal: keep crawlers out (robots.txt says so too).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * The signed-in area: the dashboard and Ask share this frame (side menu,
 * phone tab bar). Middleware turns away visitors with no session cookie; this
 * checks that the session is real.
 */
export default async function AppLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=/${locale}/dashboard`);

  // Readers who signed up before the welcome flow existed see it once, here.
  if (await needsWelcome()) {
    const welcome = welcomePath(`/${locale}/dashboard`, locales, defaultLocale);
    if (welcome) redirect(welcome);
  }

  const cookieStore = await cookies();
  const snapshot = await loadBillingSnapshot();

  return (
    <AppShell
      user={{ name: user.name, email: user.email, avatarUrl: user.avatarUrl }}
      planLabel={snapshot?.plan.label ?? "Free"}
      percentUsed={snapshot?.percentUsed ?? 0}
      initialCollapsed={parseMenuChoice(cookieStore.get(MENU_COOKIE)?.value)}
    >
      {children}
    </AppShell>
  );
}
