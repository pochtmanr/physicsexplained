"use client";
import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { signInWithProvider, type OAuthProvider } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { AppleMark } from "@/components/ui/apple-mark";
import { ErrorTile } from "@/components/account/account-ui";

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" />
    </svg>
  );
}

const ROW = "h-12 w-full md:h-12 md:py-0";

/** `failed`: the provider sent the reader back without a session. */
export function SignInForm({ next, failed = false }: { next: string; failed?: boolean }) {
  const t = useTranslations("dashboard.signIn");
  const [error, setError] = useState(failed);
  const [active, setActive] = useState<OAuthProvider | null>(null);
  const [pending, start] = useTransition();

  const go = (provider: OAuthProvider) => {
    setActive(provider);
    setError(false);
    start(async () => {
      const res = await signInWithProvider(provider, next);
      if (res?.error) setError(true);
    });
  };
  const label = (provider: OAuthProvider) =>
    pending && active === provider ? t("connecting") : t(provider);

  return (
    <div className="flex flex-col gap-2">
      {/* Apple's own look: black on a light page, white on a dark one. */}
      <Button variant="ink" size="cta" onClick={() => go("apple")} disabled={pending} className={ROW}>
        <AppleMark className="h-[1.05rem] w-auto -translate-y-px" />
        {label("apple")}
      </Button>
      <Button variant="ghost" size="cta" onClick={() => go("google")} disabled={pending} className={`${ROW} backdrop-blur-md`}>
        <GoogleMark className="h-4 w-4" />
        {label("google")}
      </Button>

      {error && <ErrorTile className="mt-2 backdrop-blur-md">{t("failed")}</ErrorTile>}
    </div>
  );
}
