"use client";

import { Sun, Moon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { applyTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const t = useTranslations("common.theme");
  const theme = useTheme();

  const IconComponent = theme === "dark" ? Sun : Moon;
  const ariaLabel = theme === "dark" ? t("switchToLight") : t("switchToDark");

  return (
    <Button
      variant="icon"
      size="icon"
      onClick={() => applyTheme(theme === "dark" ? "light" : "dark")}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="!rounded-full"
    >
      <IconComponent aria-hidden="true" size={14} strokeWidth={1.5} />
    </Button>
  );
}
