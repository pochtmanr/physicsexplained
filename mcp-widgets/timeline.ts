import type { TimelineView } from "@/lib/mcp/widgets/views";
import { el, link } from "./dom";

/** Dots closer than this, in per cent of the ruler, are stacked so each can be seen and pressed. */
const CLOSE = 4;

/**
 * The row each dot sits in: the lowest one free at its place. Events of one
 * year, or of years close together, would otherwise cover each other.
 */
export function dotRows(places: readonly number[]): number[] {
  const last: number[] = [];
  const rows = new Array<number>(places.length).fill(0);
  const order = places.map((_, i) => i).sort((a, b) => places[a] - places[b] || a - b);
  for (const i of order) {
    let row = last.findIndex((place) => places[i] - place >= CLOSE);
    if (row === -1) row = last.length;
    last[row] = places[i];
    rows[i] = row;
  }
  return rows;
}

export function renderTimeline(view: TimelineView): HTMLElement {
  const card = el("article", "card");
  card.append(el("header", "head", el("h1", "title", view.title)));
  if (view.subtitle) card.append(el("p", "lead", view.subtitle));

  const list = el("ol", "events");
  view.events.forEach((event) => {
    const when = el("span", "when", event.when);
    list.append(
      el("li", "event", when, el("div", "what", el("strong", "", event.title), event.text ? el("p", "", event.text) : null)),
    );
  });

  // A bar showing where each event falls between the first and the last,
  // when enough of them carry a year to make that meaningful.
  const dated = view.events.flatMap((event, index) => (event.year === null ? [] : [{ event, index, year: event.year }]));
  const first = Math.min(...dated.map((d) => d.year));
  const span = Math.max(...dated.map((d) => d.year)) - first;
  if (dated.length >= 3 && span > 0) {
    const places = dated.map((d) => ((d.year - first) / span) * 100);
    const rows = dotRows(places);
    const track = el("div", "track");
    track.setAttribute("role", "toolbar");
    track.setAttribute("aria-label", view.labels.timeline);
    track.style.setProperty("--rows", String(Math.max(...rows) + 1));
    const dots = dated.map(({ event, index }, i) => {
      const dot = el("button", "dot");
      dot.type = "button";
      dot.title = `${event.when} — ${event.title}`;
      dot.setAttribute("aria-label", dot.title);
      dot.setAttribute("aria-pressed", "false");
      dot.style.insetInlineStart = `${places[i]}%`;
      dot.style.setProperty("--row", String(rows[i]));
      // One stop for the Tab key; the arrows move between the dots.
      dot.tabIndex = i === 0 ? 0 : -1;
      dot.addEventListener("click", () => select(i, index));
      return dot;
    });
    const select = (i: number, index: number) => {
      dots.forEach((dot, k) => {
        dot.tabIndex = k === i ? 0 : -1;
        dot.setAttribute("aria-pressed", String(k === i));
      });
      list.querySelector(".event.on")?.classList.remove("on");
      const target = list.children[index] as HTMLElement;
      target.classList.add("on");
      // Only the list moves: scrolling the element into view would move the whole chat.
      list.scrollTop = target.offsetTop - list.offsetTop - 8;
    };
    track.addEventListener("keydown", (event) => {
      const at = dots.indexOf(event.target as HTMLButtonElement);
      if (at === -1) return;
      const forward = view.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      const back = view.dir === "rtl" ? "ArrowRight" : "ArrowLeft";
      const to = { [forward]: at + 1, [back]: at - 1, Home: 0, End: dots.length - 1 }[event.key];
      if (to === undefined || !dots[to]) return;
      event.preventDefault();
      dots[to].focus();
      select(to, dated[to].index);
    });
    track.append(...dots);
    const latest = dated.find((d) => d.year === first + span)!;
    card.append(
      el("div", "ruler", track, el("div", "ends", el("span", "", dated.find((d) => d.year === first)!.event.when), el("span", "", latest.event.when))),
    );
    list.tabIndex = 0;
    list.setAttribute("aria-label", view.title);
  }

  card.append(list, el("footer", "foot", link(view.labels.open, view.url, "link open")));
  return card;
}
