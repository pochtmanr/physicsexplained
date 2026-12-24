"use client";
import { useEffect, useRef, useState } from "react";
import { RotateCcw, X } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { MessageBubble } from "./message-bubble";
import { hasVisibleAnswer } from "@/lib/ask/loading-status";
import { AnswerLoading } from "./answer-loading";
import { ProgressTree, type ProgressStep } from "./progress-tree";

interface StreamError {
  message: string;
  code?: string;
  status?: number;
}

interface Props {
  conversationId: string | null;
  message: string;
  locale: string;
  modelId: string;
  onSettled: (convId: string) => void;
  onQuotaExhausted?: (reason: "free_quota_exhausted" | "tokens_exhausted" | "past_due") => void;
  /** Conversation id resolved server-side (meta event) — lets the parent reuse it on retry. */
  onConversationResolved?: (convId: string) => void;
  /** Remount this component (new key) to re-send the same message. */
  onRetry?: () => void;
}

export function StreamingMessage({
  conversationId, message, locale, modelId,
  onSettled, onQuotaExhausted, onConversationResolved, onRetry,
}: Props) {
  const [text, setText] = useState("");
  const [tools, setTools] = useState<ProgressStep[]>([]);
  const [err, setErr] = useState<StreamError | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  // How much text there was when the last tool started: none since then means
  // the answer is waiting again.
  const textLengthRef = useRef(0);
  const [textLengthAtTool, setTextLengthAtTool] = useState(-1);
  const resolvedIdRef = useRef<string>(conversationId ?? "");
  // The SSE loop is a closure — it needs the live error state to decide
  // whether "done" may settle (unmount) this component.
  const errRef = useRef<StreamError | null>(null);
  const settledRef = useRef(false);
  const onSettledRef = useRef(onSettled);
  const onQuotaExhaustedRef = useRef(onQuotaExhausted);
  const onConversationResolvedRef = useRef(onConversationResolved);
  onSettledRef.current = onSettled;
  onQuotaExhaustedRef.current = onQuotaExhausted;
  onConversationResolvedRef.current = onConversationResolved;

  const fail = (e: StreamError) => {
    errRef.current = e;
    setErr(e);
  };

  // Do NOT guard with a "firedRef" — React strict mode in dev mounts → cleans
  // up → remounts, and a firedRef guard would let the cleanup abort the first
  // fetch while permanently blocking the second mount from retrying. Result:
  // silent spinner forever (no response, no error — because AbortError is
  // swallowed below). The route has its own 10s dedup (see app/api/ask/stream
  // /route.ts "Dedup") so strict-mode double-mount is server-safe: the second
  // request sees the first conversation and reuses it.
  useEffect(() => {
    const ac = new AbortController();
    abortRef.current = ac;
    (async () => {
      try {
        const res = await fetch("/api/ask/stream", {
          method: "POST", signal: ac.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversationId, message, locale, modelId }),
        });
        if (res.status === 402) {
          const body = await res.json().catch(() => ({ reason: "tokens_exhausted" as const }));
          onQuotaExhaustedRef.current?.(body.reason as "free_quota_exhausted" | "tokens_exhausted" | "past_due");
          onSettledRef.current(conversationId ?? "");
          return;
        }
        if (!res.ok || !res.body) {
          const raw = await res.text().catch(() => "");
          let detail = raw.slice(0, 300);
          let code: string | undefined;
          try {
            const parsed = JSON.parse(raw) as { error?: string; message?: string };
            code = parsed.error;
            detail = parsed.message ?? parsed.error ?? detail;
          } catch { /* not JSON — keep raw excerpt */ }
          fail({ message: detail || "The request failed with no error body.", code, status: res.status });
          return;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buf = "";
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          let idx: number;
          while ((idx = buf.indexOf("\n\n")) !== -1) {
            const block = buf.slice(0, idx);
            buf = buf.slice(idx + 2);
            const ev = /^event: (\w[\w-]*)\ndata: (.*)$/m.exec(block);
            if (!ev) continue;
            const [, name, raw] = ev;
            let data: unknown = {};
            try { data = JSON.parse(raw); } catch { data = {}; }
            const d = data as Record<string, unknown>;
            if (name === "meta") {
              const id = (d.conversationId as string) || resolvedIdRef.current;
              resolvedIdRef.current = id;
              if (id) onConversationResolvedRef.current?.(id);
            } else if (name === "text") {
              const delta = String(d.delta ?? "");
              textLengthRef.current += delta.length;
              setText((t) => t + delta);
            }
            else if (name === "tool-start") {
              const id = String(d.id ?? ""); const n = String(d.name ?? "");
              const args = (d.args as Record<string, unknown> | undefined) ?? undefined;
              const now = Date.now();
              setTextLengthAtTool(textLengthRef.current);
              setTools((ts) => ts.some((t) => t.id === id) ? ts : [...ts, { id, name: n, status: "running", args, startedAt: now }]);
            } else if (name === "tool-args") {
              const id = String(d.id ?? "");
              const args = (d.args as Record<string, unknown> | undefined) ?? undefined;
              setTools((ts) => ts.map((t) => t.id === id ? { ...t, args: args ?? t.args } : t));
            } else if (name === "tool-end") {
              const id = String(d.id ?? ""); const ok = Boolean(d.ok);
              const preview = typeof d.preview === "string" ? d.preview : undefined;
              const now = Date.now();
              setTools((ts) => ts.map((t) => t.id === id ? { ...t, status: ok ? "ok" : "error", preview, endedAt: now } : t));
            } else if (name === "done") {
              // The route always emits "done" — even right after "error" — so
              // it must NOT settle (unmount → navigation/refresh) when a hard
              // error is showing, or the error flashes for a second and
              // vanishes. The user leaves via Retry or Dismiss instead.
              if (!errRef.current) {
                settledRef.current = true;
                onSettledRef.current(resolvedIdRef.current);
              }
            } else if (name === "flag") {
              // Soft model-side notes (output budget, refusal heuristics).
              // These runs still complete and persist, so they only annotate
              // the text — they don't block settling like hard errors do.
              const reason = String(d.reason ?? "");
              const msg = reason.includes("max")
                ? "The model hit its output budget before finishing. Try a shorter question, or switch model (e.g. Claude Sonnet or GPT-5 mini)."
                : reason === "empty-completion"
                  ? ""
                  : `Model flagged: ${reason}`;
              if (msg) setText((t) => t ? `${t}\n\n${msg}` : msg);
            } else if (name === "error") {
              fail({
                message: String(d.message ?? "Unknown streaming error."),
                code: typeof d.code === "string" ? d.code : undefined,
              });
            }
          }
        }
        // Stream closed without a done event (e.g. connection dropped
        // mid-answer). Surface it — otherwise the spinner sits forever.
        if (!errRef.current && !settledRef.current) {
          fail({ message: "The connection closed before the answer finished.", code: "STREAM_CLOSED" });
        }
      } catch (e) {
        if ((e as Error).name !== "AbortError") {
          fail({ message: (e as Error).message, code: "NETWORK" });
        }
      }
    })();
    return () => ac.abort();
  }, [conversationId, message, locale, modelId]);

  const visible = hasVisibleAnswer(text);
  // Mid-answer, a tool can hold up the next sentence.
  const waiting = visible && tools.length > 0 && text.length === textLengthAtTool;

  return (
    <div className="me-auto w-full">
      {visible && tools.length > 0 && <ProgressTree steps={tools} />}
      {visible && (
        <div className="animate-[fadeIn_320ms_ease-out] motion-reduce:animate-none">
          <MessageBubble role="assistant" text={text} locale={locale} live={!err} />
        </div>
      )}
      {err && (
        <ErrorCard
          error={err}
          hasPartialText={text.length > 0}
          onRetry={onRetry}
          onDismiss={() => onSettledRef.current(resolvedIdRef.current)}
        />
      )}
      {!err && (!visible || waiting) && <AnswerLoading steps={tools} compact={visible} />}
    </div>
  );
}

function ErrorCard({
  error, hasPartialText, onRetry, onDismiss,
}: {
  error: StreamError;
  hasPartialText: boolean;
  onRetry?: () => void;
  onDismiss: () => void;
}) {
  const label = [error.status && `HTTP ${error.status}`, error.code].filter(Boolean).join(" · ");
  return (
    <div
      role="alert"
      className="my-4 max-w-2xl rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-red)_35%,var(--color-fg-4))] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-red)_9%,var(--color-surface-3))_0%,var(--color-surface-3)_60%)] px-5 py-4"
    >
      <div className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-red)_45%,transparent)] bg-[color-mix(in_srgb,var(--color-red)_10%,transparent)] px-2.5 py-1 ui-label text-[11px] leading-none text-[var(--color-red)]">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        Something went wrong{label ? ` — ${label}` : ""}
      </div>
      <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--color-fg-0)]">
        {error.message}
      </p>
      {hasPartialText && (
        <p className="mt-1 text-xs text-[var(--color-fg-3)]">
          The partial answer above was not saved to this conversation.
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry} className="gap-1.5">
            <RotateCcw size={12} aria-hidden="true" /> Retry
          </Button>
        )}
        <Button variant="ghost" size="sm" onClick={onDismiss} className="gap-1.5">
          <X size={12} aria-hidden="true" /> Dismiss
        </Button>
      </div>
    </div>
  );
}
