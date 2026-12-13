import { redirect } from "next/navigation";
import clsx from "clsx";
import { getSsrClient } from "@/lib/supabase-server";
import { SignInForm } from "@/components/auth/sign-in-form";
import { HeroBackground } from "@/components/sections/hero-background";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { safeNextPath } from "@/lib/auth/safe-next";
import { SITE } from "@/lib/seo/config";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  // `next` comes from the query string: keep it on this site.
  const next = safeNextPath((await searchParams).next, SITE.baseUrl);
  const db = await getSsrClient();
  const { data: { user } } = await db.auth.getUser();
  if (user) redirect(next);

  return (
    <main className="relative isolate flex min-h-[calc(100vh-8rem)] items-center justify-center overflow-hidden px-2 py-16 md:px-4">
      <HeroBackground />
      <div className={clsx(surface.shell, "relative z-10 w-full max-w-[28rem] p-2 md:p-3")}>
        <div className={clsx(surface.card, "px-6 py-10 text-center md:px-8 md:py-12")}>
          <div className={SECTION_TAG}>Sign in · Physics.explained</div>
          <h1 className="mt-4 text-3xl tracking-tight leading-[1.1] text-[var(--color-fg-0)] md:text-4xl">
            Welcome{" "}
            <span className="font-display italic text-[var(--color-cyan)]">back</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[34ch] text-sm leading-relaxed text-[var(--color-fg-1)] md:text-base">
            Continue with Google to access Physics.Ask, save your progress,
            and pick up where you left off.
          </p>
          <div className="mt-8">
            <SignInForm next={next} />
          </div>
        </div>
      </div>
    </main>
  );
}
