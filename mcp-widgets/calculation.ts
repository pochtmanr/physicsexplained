import type { CalculationView } from "@/lib/mcp/widgets/views";
import { copyButton, el, html, link, rich } from "./dom";

const scroller = (label: string, markup: string): HTMLElement => {
  const box = el("div", "formula-scroll", html("math", markup));
  box.dir = "ltr";
  box.tabIndex = 0;
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", label);
  return box;
};

/** The result first, then how it was reached: the equation, the numbers put in, when it holds. */
export function renderCalculation(view: CalculationView, signal?: AbortSignal): HTMLElement {
  const L = view.labels;
  const card = el("article", "card calculation");
  card.append(el("header", "head", el("h1", "title", view.name), el("span", "badge", L.calculation)));

  const result = scroller(L.result, view.resultHtml);
  card.append(el("div", "result", copyButton(view.resultText, L, L.copyResult, signal), result));

  if (view.note) card.append(el("p", "notice", el("strong", "", `${L.note}: `), view.note));
  card.append(scroller(view.name, view.formulaHtml));
  if (view.usedHtml) card.append(el("h2", "label", L.rearranged), scroller(L.rearranged, view.usedHtml));
  card.append(el("h2", "label", L.substituted), scroller(L.substituted, view.substitutionHtml));

  if (view.inputs.length > 0) {
    const rows = view.inputs.map((input) => {
      const value = el("bdi", "", input.value);
      value.dir = "ltr";
      return el(
        "tr",
        "",
        el("td", "sym", html("math", input.html)),
        el("td", "", rich("span", "", input.meaning)),
        el("td", "unit", value, input.standard ? el("span", "standard", L.standardValue) : null),
      );
    });
    card.append(el("h2", "label", L.given), el("div", "table-scroll", el("table", "symbols", el("tbody", "", ...rows))));
  }

  if (view.alternatives.length > 0) {
    const items = view.alternatives.map((a) => {
      const value = el("bdi", "", a.value);
      value.dir = "ltr";
      const label = el("bdi", "muted", a.label);
      return el("li", "", value, " · ", label);
    });
    card.append(el("h2", "label", L.alternatives), el("ul", "plain", ...items));
  }
  if (view.validity) {
    const note = rich("p", "assumption", view.validity);
    note.prepend(el("strong", "", `${L.validity}: `));
    card.append(note);
  }
  card.append(el("p", "plot-description", view.precision), el("footer", "foot", link(L.open, view.url, "link open")));
  return card;
}
