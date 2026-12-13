import { redirect } from "next/navigation";

// The account page moved into the dashboard; old links keep working.
export default async function AccountRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(`/${locale}/dashboard/account`);
}
