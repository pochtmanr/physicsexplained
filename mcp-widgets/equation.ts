import type { EquationView } from "@/lib/mcp/widgets/views";
import { el, html, link } from "./dom";

export function renderEquation(view: EquationView): HTMLElement {
  const L = view.labels;
  const card = el("article", "card");

  const kind = view.kind ? el("span", "badge", L[view.kind] ?? view.kind) : null;
  card.append(el("header", "head", el("h1", "title", view.name), kind));

  const copy = el("button", "ghost", L.copyTex);
  copy.type = "button";
  copy.addEventListener("click", () => {
    void navigator.clipboard?.writeText(view.tex).then(
      () => {
        copy.textContent = L.copied;
        setTimeout(() => (copy.textContent = L.copyTex), 1500);
      },
      () => {},
    );
  });
  card.append(el("div", "formula", html("math", view.formulaHtml), copy));

  if (view.whatItSolves) card.append(el("p", "lead", view.whatItSolves));

  if (view.symbols.length > 0) {
    const rows = view.symbols.map((s) =>
      el(
        "tr",
        "",
        el("td", "sym", html("math", s.html)),
        el("td", "", s.meaning),
        el("td", "unit", s.valueHtml ? html("math", s.valueHtml) : null, s.unit === "1" ? "" : ` ${s.unit}`),
      ),
    );
    card.append(el("h2", "label", L.symbols), el("table", "symbols", el("tbody", "", ...rows)));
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
    const box = el("details", "note", el("summary", "", note.title), el("p", "", note.text));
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
