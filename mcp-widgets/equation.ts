import type { EquationView } from "@/lib/mcp/widgets/views";
import { copyButton, el, html, link, rich } from "./dom";

export function renderEquation(view: EquationView, signal?: AbortSignal): HTMLElement {
  const L = view.labels;
  const card = el("article", "card");

  const kind = view.kind ? el("span", "badge", L[view.kind] ?? view.kind) : null;
  card.append(el("header", "head", el("h1", "title", view.name), kind));

  const formula = el("div", "formula-scroll", html("math", view.formulaHtml));
  formula.dir = "ltr";
  formula.tabIndex = 0;
  formula.setAttribute("role", "region");
  formula.setAttribute("aria-label", view.name);
  const box = el("div", "formula", copyButton(view.tex, L, L.copyTex, signal), formula);
  const lead = view.whatItSolves.length > 0 ? rich("p", "lead", view.whatItSolves) : null;
  // A sentence that leads to the formula ("…collapses to one line:") goes before it.
  if (lead && /[:,]\s*$/.test(lead.textContent ?? "")) card.append(lead, box);
  else card.append(box, ...(lead ? [lead] : []));

  if (view.symbols.length > 0) {
    const rows = view.symbols.map((s) =>
      el(
        "tr",
        "",
        el("td", "sym", html("math", s.html)),
        el("td", "", rich("span", "", s.meaning)),
        el("td", "unit", s.valueHtml ? html("math", s.valueHtml) : null, s.unit === "1" ? "" : ` ${s.unit}`),
      ),
    );
    card.append(el("h2", "label", L.symbols), el("div", "table-scroll", el("table", "symbols", el("tbody", "", ...rows))));
  }

  if (view.forms.length > 0) {
    card.append(
      el("h2", "label", L.forms),
      el("div", "forms", ...view.forms.map((f) => html("math form", f.html))),
    );
  }

  const notes = [
    ...(view.validity ? [{ title: L.validity, text: view.validity }] : []),
    ...view.notes,
  ];
  for (const note of notes) {
    const box = el("details", "note", el("summary", "", note.title), rich("p", "", note.text));
    card.append(box);
  }

  const foot = el("footer", "foot");
  if (view.topics.length > 0) {
    foot.append(el("span", "muted", `${L.topics}: `));
    view.topics.forEach((t, i) => foot.append(i > 0 ? ", " : "", link(t.title, t.url)));
  }
  foot.append(link(L.open, view.url, "link open"));
  card.append(foot);
  return card;
}
