import { locales } from "@/i18n/config";
import { makeBranchMetadata } from "@/lib/seo/topic-metadata";
import BranchPage from "../../[branch]/page";

// This folder holds the classical-mechanics topic routes, so the static
// segment shadows `[branch]` for the branch page itself. Render the shared
// branch page so every branch looks the same.
export const generateMetadata = makeBranchMetadata("classical-mechanics");

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function ClassicalMechanicsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <BranchPage
      params={Promise.resolve({ locale, branch: "classical-mechanics" })}
    />
  );
}
