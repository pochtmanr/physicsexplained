"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Link2, Sparkles, Check } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

interface Props {
  /** Kept for call-site compatibility; tweet share was removed. */
  shareTitle?: string;
  sceneId: string;
  aiPromptKey: string;
}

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

export function ShareButtons({ sceneId, aiPromptKey }: Props) {
  const t = useTranslations("play.share");
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  async function copyLink() {
    if (!mounted) return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API unavailable; silently no-op
    }
  }

  return (
    <div className="flex shrink-0 items-center gap-1">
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
      <AskAiLink sceneId={sceneId} aiPromptKey={aiPromptKey} />
    </div>
  );
}
