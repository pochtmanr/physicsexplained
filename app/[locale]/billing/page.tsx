import { redirect } from "next/navigation";

// Billing lives in the dashboard; `/billing` is kept as a short way in.
export default async function BillingRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(`/${locale}/dashboard/billing`);
}
