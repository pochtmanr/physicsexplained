"use client";
import { useTransition } from "react";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { signOut } from "@/app/actions/auth";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

export function SignOutButton({
  variant = "danger",
  size,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  const t = useTranslations("common.nav");
  const [pending, start] = useTransition();
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={() => start(async () => { await signOut(); })}
      disabled={pending}
    >
      <LogOut size={14} strokeWidth={1.6} aria-hidden="true" className="rtl:-scale-x-100" />
      {pending ? t("signingOut") : t("signOut")}
    </Button>
  );
}
