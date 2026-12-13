"use client";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Link2, X as XIcon, Sparkles, Check } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

interface Props {
  shareTitle: string;
  sceneId: string;
  aiPromptKey: string;
}

export function ShareButtons({ shareTitle, sceneId, aiPromptKey }: Props) {
  const t = useTranslations("play.share");
  const tRoot = useTranslations();
  const locale = useLocale();
  const pathname = usePathname() ?? "";
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Build URLs from the router-tracked pathname + search params. These match
  // on server and client (next/navigation gives the same values), so no
  // hydration mismatch. We still gate origin-dependent strings on `mounted`.
  const qs = searchParams?.toString() ?? "";
  const sParam = searchParams?.get("s") ?? "";

  const fullPath = qs ? `${pathname}?${qs}` : pathname;
  const absoluteUrl = mounted ? `${window.location.origin}${fullPath}` : fullPath;

  const tweetUrl = (() => {
    const text = encodeURIComponent(`${shareTitle} · Physics`);
    const url = encodeURIComponent(absoluteUrl);
    return `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
  })();

  const askUrl = (() => {
    const aiPrompt = tRoot(aiPromptKey);
    const params = new URLSearchParams();
    params.set("scene", sceneId);
    params.set("params", sParam || qs);
    params.set("prompt", aiPrompt);
    return `/${locale}/ask?${params.toString()}`;
  })();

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
      <a
        href={tweetUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("tweet")}
        title={t("tweet")}
        className={buttonVariants({ variant: "ghost", size: "icon", className: "nav-link" })}
      >
        <XIcon size={14} aria-hidden="true" />
      </a>
      <a
        href={askUrl}
        aria-label={t("explain")}
        className={buttonVariants({
          variant: "ghost",
          size: "sm",
          className: "nav-link max-sm:w-8 max-sm:px-0",
        })}
      >
        <Sparkles size={14} aria-hidden="true" className="text-[var(--color-cyan)]" />
        <span className="max-sm:sr-only">{t("explain")}</span>
      </a>
    </div>
  );
}
