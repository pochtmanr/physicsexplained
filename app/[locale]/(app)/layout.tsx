import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { loadBillingSnapshot } from "@/app/actions/account";
import { AppShell } from "@/components/app-shell/app-shell";
import { MENU_COOKIE, parseMenuChoice } from "@/components/app-shell/menu-cookie";
import { getCurrentUser } from "@/lib/auth/current-user";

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
