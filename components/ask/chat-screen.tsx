"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { DEFAULT_MODEL_ID } from "@/lib/ask/types";
import { Composer } from "./composer";
import { EmptyState } from "./empty-state";
import { MessageBubble } from "./message-bubble";
import { StreamingMessage } from "./streaming-message";
import { UpgradeModal } from "@/components/account/upgrade-modal";
import type { PlanId } from "@/lib/billing/plans";

interface Props {
  conversationId: string | null;
  variant: "landing" | "conversation";
  userName?: string | null;
  children?: React.ReactNode; // Transcript for conversation variant
  deeplink?: { sceneId: string; params: string; prompt: string } | null;
  /** The reader's plan, so the upgrade prompt marks the right one as current. */
  plan?: PlanId;
}

export function ChatScreen({ conversationId, variant, userName, children, deeplink, plan = "free" }: Props) {
  const { locale } = useParams() as { locale: string };
  const router = useRouter();

  const [text, setText] = useState("");
  const [pending, setPending] = useState<{ user: string } | null>(null);
  // Bumped by the error card's Retry — remounts StreamingMessage (new key) to
  // re-send the same message.
  const [attempt, setAttempt] = useState(0);
  // Conversation id created server-side mid-stream (landing variant). Reusing
  // it on retry keeps the retried question in the same conversation instead of
  // spawning a duplicate once the server's 10s dedup window has passed.
  const [resolvedConvId, setResolvedConvId] = useState<string | null>(null);
  const [quotaModal, setQuotaModal] = useState<null | "free_quota_exhausted" | "tokens_exhausted" | "past_due">(null);

  useEffect(() => {
    if (!deeplink) return;
    setText(deeplink.prompt);
    if (typeof window !== "undefined" && window.location.search) {
      const url = new URL(window.location.href);
      url.searchParams.delete("scene");
      url.searchParams.delete("params");
      url.searchParams.delete("prompt");
      window.history.replaceState({}, "", url.toString());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deeplink?.sceneId]);

  // A suggestion fills the message box, in place of what is there, and leaves
  // the sending to the reader.
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [picked, setPicked] = useState(0);
  const pick = (prompt: string) => {
    setText(prompt);
    setPicked((n) => n + 1);
  };
  useEffect(() => {
    const input = inputRef.current;
    if (!picked || !input) return;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }, [picked]);

  const submit = () => {
    const v = text.trim();
    if (!v || pending) return;
    setAttempt(0);
    setPending({ user: v });
    setText("");
  };

  const onSettled = useCallback(
    (id: string) => {
      if (variant === "landing" && id && id !== conversationId) {
        // New conversation just materialised server-side. Navigate to its page
        // AND invalidate server component caches so AskLayout re-fetches the
        // conversation list and the rail shows the new row without a manual
        // reload.
        router.push(`/${locale}/ask/${id}`);
        router.refresh();
      } else {
        setPending(null);
        router.refresh();
      }
    },
    [variant, conversationId, locale, router],
  );

  const onQuotaExhausted = useCallback(
    (reason: "free_quota_exhausted" | "tokens_exhausted" | "past_due") => setQuotaModal(reason),
    [],
  );

  // Open a chat at its latest message, and follow a new one as it is sent
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [pending]);

  const showEmpty = variant === "landing" && !pending && !children;

  return (
    <div className="@container relative flex min-h-0 flex-1 flex-col overflow-hidden">
      {/* Oscilloscope backdrop — the same graticule + phosphor glow language as
          the landing hero, faded radially so message text stays quiet, and
          clipped to the conversation side of the card. Siblings below are
          positioned (relative) so they paint above it. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-grid) 1px, transparent 1px), linear-gradient(90deg, var(--color-grid) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 78%)",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 78%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 42% at 50% 32%, color-mix(in srgb, var(--color-cyan) 8%, transparent), transparent 70%)",
          }}
        />
      </div>

      {showEmpty ? (
        <div className="relative flex min-h-0 flex-1 overflow-y-auto">
          <div className="m-auto w-full px-2 py-6 md:px-4">
            <EmptyState onPick={pick} userName={userName ?? null} />
          </div>
        </div>
      ) : (
        <div ref={scrollRef} className="relative min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-4xl px-4 pb-5 pt-[max(1.25rem,var(--ask-top,0px))] md:px-6">
            {children}
            {pending && (
              <>
                <MessageBubble role="user" text={pending.user} locale={locale} />
                <StreamingMessage
                  key={`${pending.user}#${attempt}`}
                  conversationId={conversationId ?? resolvedConvId}
                  message={pending.user}
                  locale={locale}
                  modelId={DEFAULT_MODEL_ID}
                  onSettled={onSettled}
                  onQuotaExhausted={onQuotaExhausted}
                  onConversationResolved={setResolvedConvId}
                  onRetry={() => setAttempt((a) => a + 1)}
                />
              </>
            )}
          </div>
        </div>
      )}

      {/* The message box is the foot of the card, in normal flow: the card
          itself shrinks above the on-screen keyboard (ask-card.module.css). */}
      <div className="relative shrink-0">
        <div className="mx-auto w-full max-w-4xl px-2 pb-2 pt-1 md:px-3 md:pb-3">
          <Composer
            value={text}
            onChange={setText}
            onSubmit={submit}
            inputRef={inputRef}
            disabled={!!pending}
          />
        </div>
      </div>
      <UpgradeModal
        open={quotaModal !== null}
        onClose={() => setQuotaModal(null)}
        reason={quotaModal ?? "tokens_exhausted"}
        currentPlan={plan}
      />
    </div>
  );
}
