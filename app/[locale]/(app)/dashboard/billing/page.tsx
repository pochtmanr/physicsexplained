import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { loadBillingSnapshot } from "@/app/actions/account";
import { BillingTab } from "@/components/account/billing-tab";
import { DashPage } from "@/components/dashboard/dash-page";
import surface from "@/components/sections/surface.module.css";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getServiceClient } from "@/lib/supabase-server";

export default async function BillingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=/${locale}/dashboard/billing`);
  const t = await getTranslations({ locale, namespace: "dashboard.billing" });

  // Orders are written by the payment webhook and have no read policy for
  // users, so they are read with the service client, filtered to this user.
  const [snapshot, { data: orders }] = await Promise.all([
    loadBillingSnapshot(),
    getServiceClient()
      .from("billing_orders")
      .select("id,plan,amount_cents,currency,state,created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  return (
    <DashPage tag={t("tag")} title={t("title")} intro={t("intro")}>
      <section className={`${surface.shell} p-2 md:p-3`}>
        <div className="mx-auto w-full max-w-3xl p-1 md:p-2">
          <BillingTab snapshot={snapshot} orders={orders ?? []} />
        </div>
      </section>
    </DashPage>
  );
}
