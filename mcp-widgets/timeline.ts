import type { TimelineView } from "@/lib/mcp/widgets/views";
import { el, link } from "./dom";

export function renderTimeline(view: TimelineView): HTMLElement {
  const card = el("article", "card");
  card.append(el("header", "head", el("h1", "title", view.title)));
  if (view.subtitle) card.append(el("p", "lead", view.subtitle));

  // A bar showing where each event falls between the first and the last,
  // when enough of them carry a year to make that meaningful.
  const years = view.events.map((e) => e.year).filter((y): y is number => y !== null);
  const first = Math.min(...years);
  const last = Math.max(...years);
  const span = last - first;

  const list = el("ol", "events");
  view.events.forEach((event, index) => {
    const item = el(
      "li",
      "event",
      el("span", "when", event.when),
      el("div", "what", el("strong", "", event.title), event.text ? el("p", "", event.text) : null),
    );
    item.dataset.index = String(index);
    list.append(item);
  });

  if (years.length >= 3 && span > 0) {
    const track = el("div", "track");
    view.events.forEach((event, index) => {
      if (event.year === null) return;
      const dot = el("button", "dot");
      dot.type = "button";
      dot.title = `${event.when} — ${event.title}`;
      dot.setAttribute("aria-label", dot.title);
      dot.style.insetInlineStart = `${((event.year - first) / span) * 100}%`;
      dot.addEventListener("click", () => {
        const target = list.children[index] as HTMLElement | undefined;
        if (!target) return;
        list.querySelector(".event.on")?.classList.remove("on");
        target.classList.add("on");
        target.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
      track.append(dot);
    });
    const ends = el(
      "div",
      "ends",
      el("span", "", view.events.find((e) => e.year === first)?.when ?? String(first)),
      el("span", "", view.events.find((e) => e.year === last)?.when ?? String(last)),
    );
    card.append(el("div", "ruler", track, ends));
  }

  card.append(list, el("footer", "foot", link(view.labels.open, view.url, "link open")));
  return card;
}
