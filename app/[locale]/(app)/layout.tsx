import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { loadBillingSnapshot } from "@/app/actions/account";
import { AppShell } from "@/components/app-shell/app-shell";
import { SceneMessages } from "@/components/i18n/scene-messages";
import { MENU_COOKIE, parseMenuChoice } from "@/components/app-shell/menu-cookie";
import { getCurrentUser } from "@/lib/auth/current-user";
import { PROBLEMS } from "@/lib/content/problems";
import { listSaved } from "@/lib/saved/store";
import { getSsrClient } from "@/lib/supabase-server";
import { getSolvedProblemIds } from "@/lib/train/progress";

// Everything in here is personal: keep crawlers out (robots.txt says so too).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** A count for the side menu; a failed read shows 0 and never breaks the page. */
async function count(read: () => Promise<readonly unknown[]>): Promise<number> {
  try {
    return (await read()).length;
  } catch (e) {
    console.error("[app-shell]", e);
    return 0;
  }
}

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
  const db = await getSsrClient();
  const [snapshot, savedCount, solvedCount] = await Promise.all([
    loadBillingSnapshot(),
    count(() => listSaved(db)),
    count(() => getSolvedProblemIds(db, user.id)),
  ]);

  return (
    <AppShell
      user={{ name: user.name, email: user.email, avatarUrl: user.avatarUrl }}
      planLabel={snapshot?.plan.label ?? "Free"}
      percentUsed={snapshot?.percentUsed ?? 0}
      savedCount={savedCount}
      solvedCount={solvedCount}
      problemTotal={PROBLEMS.length}
      initialCollapsed={parseMenuChoice(cookieStore.get(MENU_COOKIE)?.value)}
    >
      {/* Ask answers and saved items render figures. */}
      <SceneMessages>{children}</SceneMessages>
    </AppShell>
  );
}
