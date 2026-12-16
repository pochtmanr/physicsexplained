import { NextResponse } from "next/server";
import { z } from "zod";
import { getRequestClient, getServiceClient } from "@/lib/supabase-server";
import { getProviderForModel } from "@/lib/ask/provider";
import { makeToolset } from "@/lib/ask/toolset";
import { braveSearch, fetchAllowlistedUrl } from "@/lib/ask/web-search";
import { runPipeline } from "@/lib/ask/pipeline";
import { assembleHistory } from "@/lib/ask/context";
import { buildCandidateRefs } from "@/lib/ask/candidate-refs";
import { userOwnsConversation } from "@/lib/ask/conversation-access";
import { checkRateLimit, makeRateLimitDepsForUser } from "@/lib/ask/rate-limit";
import { enforceIpRateLimit, getClientIp } from "@/lib/rate-limit";
import { sseEncode } from "@/lib/ask/sse";
import { DEFAULT_MODEL_ID, findModel } from "@/lib/ask/types";
import type { NeutralMessage } from "@/lib/ask/provider";
import { checkQuota, type BillingRow } from "@/lib/billing/quota";
import { chargeUnits } from "@/lib/ask/pricing";
import { computeCostMicros, webSearchCostMicros } from "@/lib/ask/cost";
import { acquireStreamSlot } from "@/lib/ask/stream-lock";
import { restoreFreeUsage } from "@/lib/billing/deleted-usage";
import { usageForInterruptedStream } from "@/lib/ask/partial-usage";
import type { UsageRow } from "@/lib/ask/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  conversationId: z.string().uuid().nullable().optional(),
  message: z.string().min(1).max(4000),
  locale: z.string().max(16).default("en"),
  // Accepted for older clients and ignored: the model is not a user choice.
  modelId: z.string().max(80).optional(),
});

export async function POST(req: Request) {
  if (process.env.ASK_ENABLED !== "true") {
    return NextResponse.json({ error: "ASK_DISABLED" }, { status: 503 });
  }

  // Single request id threaded through every timing log so you can grep one
  // request's journey end-to-end when diagnosing a hang.
  const reqId = Math.random().toString(36).slice(2, 8);
  const t0 = Date.now();
  const mark = (label: string) => {
    const ms = Date.now() - t0;
    // Always log — set ASK_SILENT=1 to suppress once the system is stable.
    if (process.env.ASK_SILENT !== "1") {
      console.log(`[ask ${reqId}] +${ms.toString().padStart(5)}ms  ${label}`);
    }
  };

  mark("req-in");

  const { user } = await getRequestClient(req);
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  mark("auth-ok");

  // Per-IP throttle on the most expensive endpoint (LLM + web search). Sits on
  // top of the per-user billing quota / daily token bucket to cap a farm of
  // accounts behind one IP. Generous vs. a real user's question cadence.
  const ipLimit = await enforceIpRateLimit({
    routeKey: "ask:stream",
    max: 30,
    windowMs: 60 * 60 * 1000,
    ip: getClientIp(req.headers),
  });
  if (!ipLimit.ok) {
    return NextResponse.json(
      { error: "RATE_LIMITED", reason: "Too many requests from your network. Try again later." },
      { status: 429, headers: { "retry-after": String(ipLimit.retryAfterSeconds) } },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try { body = BodySchema.parse(await req.json()); }
  catch { return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 }); }

  const model = findModel(DEFAULT_MODEL_ID);
  const db = getServiceClient();

  // `db` is the service-role client (no RLS), so a client-supplied id must be
  // checked against the caller before anything is read or written with it.
  // 404 rather than 403: do not reveal that the id exists.
  if (body.conversationId && !(await userOwnsConversation(db, body.conversationId, user.id))) {
    return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  }

  // Billing quota gate and the legacy daily rate-limit gate are independent.
  // Run them in parallel — both must pass, so we gain the max(latency) instead
  // of the sum.
  const [billingQuery, rlRes] = await Promise.all([
    db.from("user_billing")
      .select("plan,status,tokens_allowance,tokens_used,free_questions_used,cycle_end,provider")
      .eq("user_id", user.id)
      .maybeSingle(),
    checkRateLimit(makeRateLimitDepsForUser(db, user.id)),
  ]);
  mark("gates-ok");
  const { data: billingRow, error: billingErr } = billingQuery;
  if (billingErr || !billingRow) {
    console.error("[ask/stream] billing row read failed:", billingErr?.message ?? "missing billing row");
    return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
  }
  // Free-plan monthly reset, done lazily: if the cycle lapsed, roll it before
  // the quota gate so free_questions_used starts a fresh month. The .lte guard
  // makes concurrent requests idempotent (only the first one matches). The
  // billing-renew cron also sweeps lapsed free rows daily; this covers the gap.
  const row = billingRow as BillingRow;
  // A canceled paid plan ends at cycle_end. Move it to the free plan here, as
  // the billing-renew sweep does, so access does not outlive the paid period
  // when the sweep has not run. Web-billed rows only: Apple rows are moved by
  // the RevenueCat webhook.
  // A plan granted from Business OS (provider 'manual') ends the same way.
  const granted = billingRow.provider === "manual";
  if (row.plan !== "free" && (row.status === "canceled" || granted) && new Date(row.cycle_end).getTime() <= Date.now()) {
    const cycleStart = new Date();
    const cycleEnd = new Date(cycleStart);
    cycleEnd.setMonth(cycleEnd.getMonth() + 1);
    const { data: moved } = await db.from("user_billing")
      .update({
        plan: "free", status: "active", tokens_allowance: 0, tokens_used: 0,
        free_questions_used: 0, revolut_token: null, next_charge_at: null,
        cycle_start: cycleStart.toISOString(), cycle_end: cycleEnd.toISOString(),
        ...(granted ? { provider: "revolut" } : {}),
      })
      .eq("user_id", user.id)
      .eq("status", granted ? "active" : "canceled")
      .eq("provider", granted ? "manual" : "revolut")
      .lte("cycle_end", cycleStart.toISOString())
      .select("user_id");
    if (moved && moved.length > 0) {
      row.plan = "free";
      row.status = "active";
      row.tokens_allowance = 0;
      row.tokens_used = 0;
      row.free_questions_used = 0;
      row.cycle_end = cycleEnd.toISOString();
    }
  }
  if (row.plan === "free" && new Date(row.cycle_end).getTime() <= Date.now()) {
    const cycleStart = new Date();
    const cycleEnd = new Date(cycleStart);
    cycleEnd.setMonth(cycleEnd.getMonth() + 1);
    await db.from("user_billing")
      .update({
        free_questions_used: 0,
        cycle_start: cycleStart.toISOString(),
        cycle_end: cycleEnd.toISOString(),
      })
      .eq("user_id", user.id)
      .eq("plan", "free")
      .lte("cycle_end", cycleStart.toISOString());
    row.free_questions_used = 0;
    row.cycle_end = cycleEnd.toISOString();
  }
  // A free account that has asked nothing yet may be a recreated one: carry
  // over what the same email had used before deleting its previous account.
  if (row.plan === "free" && row.free_questions_used === 0) {
    const carried = await restoreFreeUsage(db, user.id, user.email);
    if (carried) {
      row.free_questions_used = carried.free_questions_used;
      row.cycle_end = carried.cycle_end;
    }
  }
  const quota = checkQuota(row);
  if (!quota.ok) {
    return NextResponse.json({ error: "QUOTA_EXHAUSTED", reason: quota.reason }, { status: 402 });
  }
  // The legacy daily message/token bucket (ASK_RATE_LIMIT_FREE_*) is abuse
  // protection for free-tier users only. Paid plans buy a per-cycle allowance
  // via user_billing.tokens_allowance; checkQuota above already enforces that.
  // Subjecting a paid user to a 60k/day input-token bucket contradicts what
  // they paid for. Free users still get the daily cap.
  if ((billingRow as BillingRow).plan === "free" && !rlRes.ok) {
    return NextResponse.json({ error: "RATE_LIMITED", reason: rlRes.reason }, { status: 429 });
  }

  // Quota was read above and is charged when the answer ends, so only one
  // stream per user may be in flight; otherwise a burst of parallel requests
  // would all pass the same check.
  const releaseSlot = await acquireStreamSlot(user.id);
  if (!releaseSlot) {
    return NextResponse.json(
      { error: "RATE_LIMITED", reason: "An answer is already in progress. Wait for it to finish, then try again." },
      { status: 429 },
    );
  }

  let conversationId = body.conversationId ?? undefined;
  let dedupedExisting = false;
  if (!conversationId) {
    // Dedup: if the same user submitted the exact same first message within the
    // last 10s (e.g. dev strict-mode double-mount, router.refresh re-fire), reuse
    // the existing conversation instead of creating a parallel one.
    const tenSecondsAgo = new Date(Date.now() - 10_000).toISOString();
    const { data: recent } = await db
      .from("ask_conversations")
      .select("id, ask_messages!inner(role, content, created_at)")
      .eq("user_id", user.id)
      .gte("created_at", tenSecondsAgo)
      .order("created_at", { ascending: false })
      .limit(5);
    const match = (recent ?? []).find((row) => {
      const msgs = (row.ask_messages ?? []) as Array<{ role: string; content: { text?: string } | null; created_at: string }>;
      const first = [...msgs].sort((a, b) => a.created_at.localeCompare(b.created_at))[0];
      return first?.role === "user" && first?.content?.text === body.message;
    });
    if (match?.id) {
      conversationId = match.id as string;
      dedupedExisting = true;
    } else {
      const initialTitle = makeInitialTitle(body.message);
      const { data, error } = await db
        .from("ask_conversations")
        .insert({ user_id: user.id, locale: body.locale, title: initialTitle })
        .select("id").single();
      if (error) {
        releaseSlot();
        console.error("[ask/stream] conversation insert failed:", error.message);
        return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
      }
      conversationId = data.id as string;
    }
  }
  mark("conv-resolved");

  // History + summary + TOC are all independent — fire them concurrently.
  // User-message insert is fire-and-forget (nothing downstream reads it in
  // this request); we still await it before returning to make sure Supabase
  // RLS errors don't slip through silently, but it runs alongside the reads.
  const tHist = Date.now();
  const [historyResult, summaryResult, candidateRefs] = await Promise.all([
    db.from("ask_messages")
      .select("role,content,created_at")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true }),
    db.from("ask_conversations")
      .select("summary")
      .eq("id", conversationId)
      .maybeSingle(),
    // Pre-retrieval for citation + scene grounding. One round-trip (parallel
    // FTS queries + a scene topic-join) instead of forcing the model to
    // tool-hop for slugs/ids, and it provides curated candidates so the model
    // never invents a slug. Safe to fire concurrently — the body.message is
    // already validated above.
    buildCandidateRefs(db, body.locale, body.message).catch(() => ({
      block: "",
      refs: { topics: [], physicists: [], glossary: [], scenes: [] },
    })),
  ]);
  mark(
    `ctx-loaded (${Date.now() - tHist}ms) hist=${historyResult.data?.length ?? 0} ` +
    `refs=t${candidateRefs.refs.topics.length}/` +
    `p${candidateRefs.refs.physicists.length}/g${candidateRefs.refs.glossary.length}/` +
    `s${candidateRefs.refs.scenes.length}`,
  );

  const assembled = assembleHistory(
    (historyResult.data ?? [])
      .filter((r) => r.role === "user" || r.role === "assistant")
      .map((r) => ({
        role: r.role as "user" | "assistant",
        text: (r.content as { text?: string } | null)?.text ?? "",
      })),
    summaryResult.data?.summary ?? null,
  );
  const { kept } = assembled;
  const systemTail = [assembled.systemTail, candidateRefs.block]
    .filter(Boolean)
    .join("\n\n");

  if (!dedupedExisting) {
    await db.from("ask_messages").insert({
      conversation_id: conversationId,
      role: "user",
      content: { text: body.message },
    });
  }

  // Brave bills per query on our own key. No route offers webSearch to the
  // model today; the count is here so the cost is charged if one ever does.
  let webSearches = 0;
  const toolsetImpl = makeToolset({
    db, locale: body.locale,
    webSearch: (q, limit) => {
      if (process.env.BRAVE_SEARCH_API_KEY) webSearches += 1;
      return braveSearch(q, limit);
    },
    fetchUrl: (url) => fetchAllowlistedUrl(url),
  });
  const toolset: Record<string, (args: unknown) => Promise<unknown>> = Object.fromEntries(
    Object.entries(toolsetImpl).map(([k, v]) => [k, v as (args: unknown) => Promise<unknown>])
  );

  const { provider } = getProviderForModel(model.id);

  const pipelineHistory: NeutralMessage[] = kept.map((k) => ({
    role: k.role,
    content: [{ type: "text" as const, text: k.text }],
  }));

  const encoder = new TextEncoder();
  const upstreamAbort = new AbortController();
  const onClientAbort = () => upstreamAbort.abort();
  req.signal.addEventListener("abort", onClientAbort);

  const timings: Record<string, number> = {};

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      mark("sse-open");
      controller.enqueue(encoder.encode(sseEncode("meta", { conversationId })));

      // Keepalive — SSE comment, ignored by clients, keeps idle LBs from dropping us.
      const heartbeat = setInterval(() => {
        try { controller.enqueue(encoder.encode(": ping\n\n")); } catch { /* controller closed */ }
      }, 15000);

      // Inactivity watchdog: if no useful pipeline event (text/tool-*/usage)
      // arrives for 20s, assume the upstream provider stalled and abort. This
      // is what rescues the stream from silent hangs when a provider goes quiet
      // mid-prefill or a tool call deadlocks. Every real event below resets
      // `lastEventAt`. 20s is enough even for GPT-5 at reasoning_effort=minimal
      // on a long system prompt; longer than that and something's genuinely
      // stuck and the user should see an error.
      const INACTIVITY_MS = 20_000;
      let lastEventAt = Date.now();
      let watchdogFired = false;
      const watchdog = setInterval(() => {
        if (Date.now() - lastEventAt > INACTIVITY_MS && !upstreamAbort.signal.aborted) {
          watchdogFired = true;
          try {
            controller.enqueue(encoder.encode(sseEncode("error", {
              message: `Upstream stalled — no events for ${Math.round(INACTIVITY_MS / 1000)}s. Please retry.`,
              code: "UPSTREAM_STALL",
            })));
          } catch { /* already closed */ }
          upstreamAbort.abort();
        }
      }, 5000);

      let assistantText = "";
      let flagged = false;
      let finalUsage: UsageRow | null = null;
      // Running total reported by the provider; used to charge for a stream
      // that ends before the pipeline's final usage event.
      let reportedUsage: UsageRow | null = null;
      // How much answer text had streamed when that total was last updated.
      let reportedTextChars = 0;

      // Mirror of the client's ProgressTree state. We rebuild it from the same
      // pipeline events the client receives and stash the finished snapshot in
      // ask_messages.meta.tools so the saved transcript can re-render the
      // "chain of thoughts/tools" view after reload. Keys preserve insertion
      // order (Map semantics) so steps stay in the order they happened.
      const progressSteps = new Map<string, {
        id: string; name: string;
        status: "running" | "ok" | "error";
        args?: Record<string, unknown>;
        preview?: string;
        startedAt: number;
        endedAt?: number;
      }>();

      try {
        for await (const chunk of runPipeline(
          {
            provider,
            classifierModel: model.classifier,
            answererModel: model.id,
            toolset,
            history: pipelineHistory,
            systemTail,
            signal: upstreamAbort.signal,
            onUsage: (u) => { reportedUsage = u; reportedTextChars = assistantText.length; },
          },
          body.message,
        )) {
          if (upstreamAbort.signal.aborted) break;
          lastEventAt = Date.now();
          if (chunk.type === "text") {
            if (timings.first_text_delta === undefined) {
              timings.first_text_delta = Date.now() - t0;
              mark("first-text");
            }
            assistantText += chunk.delta;
            controller.enqueue(encoder.encode(sseEncode("text", { delta: chunk.delta })));
          } else if (chunk.type === "tool-call-start") {
            if (timings.first_tool_use === undefined) {
              timings.first_tool_use = Date.now() - t0;
              mark(`first-tool (${chunk.name})`);
            }
            progressSteps.set(chunk.toolCallId, {
              id: chunk.toolCallId,
              name: chunk.name,
              status: "running",
              startedAt: Date.now(),
            });
            controller.enqueue(encoder.encode(sseEncode("tool-start", { name: chunk.name, id: chunk.toolCallId })));
          } else if (chunk.type === "tool-call-args") {
            const step = progressSteps.get(chunk.toolCallId);
            if (step) step.args = (chunk.args as Record<string, unknown> | undefined) ?? step.args;
            controller.enqueue(encoder.encode(sseEncode("tool-args", { id: chunk.toolCallId, args: chunk.args })));
          } else if (chunk.type === "tool-call-end") {
            const step = progressSteps.get(chunk.toolCallId);
            if (step) {
              step.status = chunk.ok ? "ok" : "error";
              step.preview = chunk.resultPreview;
              step.endedAt = Date.now();
            }
            controller.enqueue(encoder.encode(sseEncode("tool-end", {
              id: chunk.toolCallId,
              ok: chunk.ok,
              preview: chunk.resultPreview,
            })));
          } else if (chunk.type === "flag") {
            flagged = true;
            // Surface model-side failures (e.g. GPT-5 reasoning token budget
            // exhausted, Claude stop_reason=max_tokens) to the client so the
            // UI can show a helpful note instead of a silent empty bubble.
            controller.enqueue(encoder.encode(sseEncode("flag", { reason: chunk.reason })));
          } else if (chunk.type === "usage") {
            finalUsage = chunk.usage;
          }
          // "done" is emitted below, after DB writes commit, so the client's
          // router.refresh() reads post-increment billing state instead of
          // racing the finally block.
        }
      } catch (e) {
        if (!upstreamAbort.signal.aborted && !watchdogFired) {
          // The provider's own error text stays in the server log.
          console.error("[ask/stream] pipeline failed:", e);
          controller.enqueue(encoder.encode(sseEncode("error", { message: "The answer could not be completed. Please try again." })));
        }
      } finally {
        clearInterval(heartbeat);
        clearInterval(watchdog);
        req.signal.removeEventListener("abort", onClientAbort);
        try {
          const isFree = (billingRow as BillingRow).plan === "free";
          // A stream cut short (client disconnect, stall watchdog) never gets
          // the final usage event, but the provider has still been paid for
          // what it generated: charge for that instead of nothing.
          const interrupted = !finalUsage;
          const usage: UsageRow | null = finalUsage ?? usageForInterruptedStream({
            model: model.id,
            reported: reportedUsage,
            reportedTextChars,
            assistantText,
            promptChars: body.message.length + kept.reduce((n, k) => n + k.text.length, 0),
          });
          if (usage) {
            // The allowance is metered by cost, so everything paid for on this
            // answer has to be in costMicros before it is stored or charged.
            usage.costMicros += webSearchCostMicros(webSearches);
            if (!interrupted) {
              const toolsSnapshot = progressSteps.size
                ? Array.from(progressSteps.values()).map((s) => ({
                    id: s.id,
                    name: s.name,
                    status: s.status,
                    args: s.args,
                    preview: s.preview,
                    startedAt: s.startedAt,
                    endedAt: s.endedAt,
                  }))
                : undefined;
              const meta: Record<string, unknown> = {};
              if (flagged) meta.flagged = true;
              if (toolsSnapshot) meta.tools = toolsSnapshot;
              await db.from("ask_messages").insert({
                conversation_id: conversationId,
                role: "assistant",
                content: { text: assistantText },
                model: usage.model,
                input_tokens: usage.inputTokens,
                output_tokens: usage.outputTokens,
                cached_tokens: usage.cachedTokens,
                cost_usd_micros: usage.costMicros,
                meta: Object.keys(meta).length ? meta : null,
              });
            }
            // The allowance is metered by cost: an answer on a model with no
            // price row would be free. Make that loud.
            if (usage.model !== "none" && usage.costMicros <= 0) {
              console.error(`[ask/stream] zero cost for model ${usage.model}: missing price row?`);
            }
            const { error: usageErr } = await db.rpc("ask_increment_usage", {
              p_user_id: user.id,
              p_day: new Date().toISOString().slice(0, 10),
              p_messages: 1,
              p_tokens_in: usage.inputTokens + usage.cachedTokens + (usage.cacheWriteTokens ?? 0),
              p_tokens_out: usage.outputTokens,
              p_web_searches: webSearches,
              p_fetches: 0,
              p_cost_micros: usage.costMicros,
            });
            if (usageErr) console.error("[ask/stream] ask_increment_usage failed:", usageErr.message);
            // Paid plans are charged by real cost, in cost units (see
            // lib/ask/pricing.ts); the RPC parameter keeps its old name.
            const units = chargeUnits(usage.costMicros);
            // A provider stall is not the user's doing: it must not use up one
            // of a free user's questions. Free plans are charged per question,
            // paid plans by cost, and billing_increment rejects a non-positive
            // amount.
            const skipPlanCharge = isFree ? interrupted && watchdogFired : units <= 0;
            if (!skipPlanCharge) {
              const { error: chargeErr } = await db.rpc("billing_increment", {
                p_user_id: user.id,
                p_weighted_tokens: units,
                p_is_free: isFree,
              });
              // An answer that was given but not charged must leave a trace.
              if (chargeErr) console.error(`[ask/stream] billing_increment failed (${units} units):`, chargeErr.message);
            }
            if (!interrupted) {
              await db.from("ask_conversations").update({ updated_at: new Date().toISOString() }).eq("id", conversationId);

              // Fire-and-forget title after first exchange
              const { count } = await db
                .from("ask_messages").select("id", { count: "exact", head: true })
                .eq("conversation_id", conversationId);
              if (count === 2) {
                void summarizeTitle(conversationId!, body.message, assistantText, model.classifier, model.provider, {
                  userId: user.id,
                  isFree,
                }).catch(() => {});
              }
            }
          }
        } catch (e) {
          // The stream should still close cleanly, but a failure here can mean
          // an uncharged answer.
          console.error("[ask/stream] usage accounting failed:", e);
        } finally {
          releaseSlot();
        }
        // Send "done" only after all DB writes (billing_increment in particular)
        // have committed. This guarantees the client's router.refresh() reloads
        // the updated quota counters.
        try { controller.enqueue(encoder.encode(sseEncode("done", { conversationId }))); } catch { /* already closed */ }
        timings.stop = Date.now() - t0;
        mark(
          `done model=${model.id} ttft=${timings.first_text_delta ?? "—"} ` +
          `ttt=${timings.first_tool_use ?? "—"} total=${timings.stop} ` +
          `in=${finalUsage?.inputTokens ?? 0} out=${finalUsage?.outputTokens ?? 0} ` +
          `cached=${finalUsage?.cachedTokens ?? 0}`,
        );
        try { controller.close(); } catch { /* client already gone */ }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

function makeInitialTitle(message: string): string {
  const clean = message.trim().replace(/\s+/g, " ");
  if (clean.length <= 60) return clean;
  const truncated = clean.slice(0, 57);
  const lastSpace = truncated.lastIndexOf(" ");
  const cut = lastSpace > 30 ? truncated.slice(0, lastSpace) : truncated;
  return `${cut}…`;
}

async function summarizeTitle(
  conversationId: string,
  q: string,
  a: string,
  classifierModel: string,
  providerId: "anthropic" | "openai",
  payer: { userId: string; isFree: boolean },
) {
  const db = getServiceClient();
  let title = "";
  // What the title call itself cost. It runs after the answer was charged, so
  // it is charged on its own below.
  let costMicros = 0;
  let tokensIn = 0;
  let tokensOut = 0;
  try {
    if (providerId === "anthropic") {
      const { default: Anthropic } = await import("@anthropic-ai/sdk");
      const c = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });
      const res = await c.messages.create({
        model: classifierModel, max_tokens: 16, temperature: 0,
        system: "Summarize the exchange in ≤6 words. No punctuation except hyphens. No quotes.",
        messages: [{ role: "user", content: `Q: ${q}\nA: ${a.slice(0, 400)}` }],
      });
      title = res.content.map((c) => (c.type === "text" ? c.text : "")).join("").trim();
      // No cache_control on this call, so input_tokens is the whole prompt.
      tokensIn = res.usage?.input_tokens ?? 0;
      tokensOut = res.usage?.output_tokens ?? 0;
      costMicros = computeCostMicros(classifierModel, { inputTokens: tokensIn, outputTokens: tokensOut, cachedTokens: 0 });
    } else {
      const { default: OpenAI } = await import("openai");
      const c = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });
      const res = await c.chat.completions.create({
        model: classifierModel, max_completion_tokens: 16, temperature: 0,
        messages: [
          { role: "system", content: "Summarize the exchange in ≤6 words. No punctuation except hyphens. No quotes." },
          { role: "user", content: `Q: ${q}\nA: ${a.slice(0, 400)}` },
        ],
      });
      title = res.choices?.[0]?.message?.content?.trim() ?? "";
      tokensIn = res.usage?.prompt_tokens ?? 0;
      tokensOut = res.usage?.completion_tokens ?? 0;
      const cached = Math.min(tokensIn, res.usage?.prompt_tokens_details?.cached_tokens ?? 0);
      costMicros = computeCostMicros(classifierModel, {
        inputTokens: tokensIn - cached, outputTokens: tokensOut, cachedTokens: cached,
      });
    }
  } catch { return; }
  if (costMicros > 0) {
    try {
      const { error: usageErr } = await db.rpc("ask_increment_usage", {
        p_user_id: payer.userId,
        p_day: new Date().toISOString().slice(0, 10),
        p_messages: 0,
        p_tokens_in: tokensIn,
        p_tokens_out: tokensOut,
        p_web_searches: 0,
        p_fetches: 0,
        p_cost_micros: costMicros,
      });
      if (usageErr) console.error("[ask/stream] title usage not recorded:", usageErr.message);
      // Free plans are charged per question, and this is not a question.
      if (!payer.isFree) {
        const { error: chargeErr } = await db.rpc("billing_increment", {
          p_user_id: payer.userId,
          p_weighted_tokens: chargeUnits(costMicros),
          p_is_free: false,
        });
        if (chargeErr) console.error("[ask/stream] title cost not charged:", chargeErr.message);
      }
    } catch (e) {
      console.error("[ask/stream] title cost not recorded:", e);
    }
  }
  title = title.slice(0, 60);
  if (title) await db.from("ask_conversations").update({ title }).eq("id", conversationId);
}
