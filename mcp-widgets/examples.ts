import type { ExamplesView } from "@/lib/mcp/widgets/views";
import { copyButton, el, link } from "./dom";

export function renderExamples(view: ExamplesView, signal?: AbortSignal): HTMLElement {
  const L = view.labels;
  const card = el("article", "card");
  card.append(el("header", "head", el("h1", "title", view.title)), el("p", "lead", view.lead));
  const list = el("ol", "examples");
  for (const example of view.examples) {
    const line = (label: string, text: string) => el("p", "", el("strong", "", `${label}: `), text);
    list.append(
      el(
        "li",
        "example",
        el("h2", "example-title", link(example.title, example.url)),
        el("blockquote", "prompt", example.prompt),
        copyButton(example.prompt, L, L.copyPrompt, signal),
        line(L.youGet, example.expect),
        line(L.thenAsk, example.followUp),
      ),
    );
  }
  card.append(list, el("footer", "foot", link(L.open, view.url, "link open")));
  return card;
}
