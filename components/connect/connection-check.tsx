"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

type State =
  | { step: "idle" | "checking" | "failed" }
  | { step: "ok"; tools: number; ms: number };

let nextId = 1;

/** One call to the connector's public endpoint, as an assistant makes it. */
async function rpc(method: string, params: object, signal: AbortSignal): Promise<Record<string, unknown>> {
  const res = await fetch("/api/mcp", {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
    signal,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = (await res.json()) as { result?: Record<string, unknown> };
  if (!body.result) throw new Error("No result");
  return body.result;
}

/** Connects the way an assistant does: a handshake, then the list of tools. */
export async function checkConnector(signal: AbortSignal): Promise<number> {
  await rpc(
    "initialize",
    { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "connect-page", version: "1" } },
    signal,
  );
  const { tools } = await rpc("tools/list", {}, signal);
  if (!Array.isArray(tools) || tools.length === 0) throw new Error("No tools");
  return tools.length;
}

/**
 * Asks the real endpoint whether it is up. It can only speak for the server:
 * a page cannot see what is installed in the reader's assistant, and says so.
 */
export function ConnectionCheck() {
  const t = useTranslations("common.pages.connect.check");
  const [state, setState] = useState<State>({ step: "idle" });

  const run = async () => {
    setState({ step: "checking" });
    const started = performance.now();
    try {
      const tools = await checkConnector(AbortSignal.timeout(15_000));
      setState({ step: "ok", tools, ms: Math.round(performance.now() - started) });
    } catch {
      setState({ step: "failed" });
    }
  };

  const message =
    state.step === "ok"
      ? t("ok", { tools: state.tools, ms: state.ms })
      : state.step === "failed"
        ? t("failed")
        : state.step === "checking"
          ? t("checking")
          : t("idle");

  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="secondary" onClick={run} disabled={state.step === "checking"}>
        {t("button")}
      </Button>
      <p role="status" className="text-sm leading-relaxed text-[var(--color-fg-1)]">
        {message}
      </p>
      <p className="text-xs leading-relaxed text-[var(--color-fg-2)]">{t("limits")}</p>
    </div>
  );
}
