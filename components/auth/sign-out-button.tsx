"use client";
import { useTransition } from "react";
import { useTranslations } from "next-intl";
import { signOut } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  const t = useTranslations("common.nav");
  const [pending, start] = useTransition();
  return (
    <Button
      variant="danger"
      onClick={() => start(async () => { await signOut(); })}
      disabled={pending}
    >
      {pending ? t("signingOut") : t("signOut")}
    </Button>
  );
}
