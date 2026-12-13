"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

export function SearchTrigger() {
  const t = useTranslations("common.search");
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().includes("MAC"));
  }, []);

  const open = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Safari does not focus a button on click; the dialog returns focus to
    // whatever had it when it opened.
    e.currentTarget.focus();
    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "k",
        metaKey: true,
        bubbles: true,
      }),
    );
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={open}
      aria-label={t("triggerLabel")}
      title={t("triggerLabel")}
      className="!rounded-full max-[1439px]:w-8 max-[1439px]:px-0"
    >
      <Search aria-hidden="true" size={14} strokeWidth={1.5} />
      <kbd
        dir="ltr"
        className="hidden h-5 items-center px-1 leading-none min-[1440px]:inline-flex"
      >
        {isMac ? "⌘K" : "Ctrl+K"}
      </kbd>
    </Button>
  );
}
