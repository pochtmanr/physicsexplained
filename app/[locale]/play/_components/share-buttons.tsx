"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Link2, Sparkles, Check } from "@/components/ui/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { shareUrl } from "./share-url";

const ASK_LINK_CLASS = buttonVariants({
  variant: "ghost",
  size: "sm",
  className:
    "nav-link hidden text-[var(--color-cyan)] hover:bg-[color-mix(in_srgb,var(--color-cyan)_14%,transparent)] hover:text-[var(--color-cyan)] md:inline-flex",
});

function buildAskHref(locale: string, sceneId: string, params: string, prompt: string): string {
  const search = new URLSearchParams();
  search.set("scene", sceneId);
  search.set("params", params);
  search.set("prompt", prompt);
  return `/${locale}/ask?${search.toString()}`;
}

/** Opens Ask with the current playground scene + prompt. Needs Suspense (search params). */
export function AskAiLink({ sceneId, aiPromptKey }: { sceneId: string; aiPromptKey: string }) {
  const t = useTranslations("play.share");
  const tRoot = useTranslations();
  const locale = useLocale();
  const searchParams = useSearchParams();
  const qs = searchParams?.toString() ?? "";
  const sParam = searchParams?.get("s") ?? "";
  const href = buildAskHref(locale, sceneId, sParam || qs, tRoot(aiPromptKey));

  return (
    <a href={href} aria-label={t("explain")} className={ASK_LINK_CLASS}>
      <Sparkles size={14} aria-hidden="true" />
      <span>{t("explain")}</span>
    </a>
  );
}

/**
 * Copies the current URL, which carries the whole playground state. Inside a
 * frame-only page it copies the address of the real page (see shareUrl).
 */
export function CopyLinkButton() {
  const t = useTranslations("play.share");
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl(window.location.href));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API unavailable; silently no-op
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={copyLink}
      aria-label={copied ? t("copied") : t("copyLink")}
      title={t("copyLink")}
    >
      {copied ? (
        <Check size={14} aria-hidden="true" className="text-[var(--color-mint)]" />
      ) : (
        <Link2 size={14} aria-hidden="true" />
      )}
    </Button>
  );
}
