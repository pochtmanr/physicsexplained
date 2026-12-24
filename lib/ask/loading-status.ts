import { parseFences } from "./render";
import { parseProse } from "./prose";

/** What the loading line says. Each is a key of `dashboard.ask.status`. */
export type LoadingStatus =
  | "thinking"
  | "searching"
  | "reading"
  | "findingFigure"
  | "openingFigure"
  | "plotting"
  | "web"
  | "working"
  | "writing";

const BY_TOOL: Record<string, LoadingStatus> = {
  searchSiteContent: "searching",
  searchGlossary: "searching",
  listGlossaryByCategory: "searching",
  getContentEntry: "reading",
  searchScenes: "findingFigure",
  showScene: "openingFigure",
  plotFunction: "plotting",
  plotParametric: "plotting",
  webSearch: "web",
  fetchUrl: "web",
};

/**
 * The words for what a request is doing now: the tool that runs, "writing"
 * once every tool has ended, "thinking" before any has started. The iOS app
 * has the same table (PXAsk/AskLoadingStatus.swift).
 */
export function loadingStatus(steps: readonly { name: string; status: string }[]): LoadingStatus {
  const running = steps.findLast((s) => s.status === "running");
  if (running) return BY_TOOL[running.name] ?? "working";
  return steps.length > 0 ? "writing" : "thinking";
}

/** Whether a streaming answer has something to draw yet: a held-back formula or a cite is nothing. */
export function hasVisibleAnswer(text: string): boolean {
  return parseFences(text).some((p) => {
    if (p.kind === "cite") return false;
    return p.kind !== "text" || parseProse(p.text, true).length > 0;
  });
}
