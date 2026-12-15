import type { Block, Inline } from "@/lib/content/blocks";
import { setFormulasApart } from "@/lib/content/display-equations";
import type { TermQuestionText } from "./term-blocks";

export type SlideKind =
  | "title"
  | "section"
  | "content"
  | "equation"
  | "figure"
  | "question"
  | "answer"
  | "end";

export interface Slide {
  kind: SlideKind;
  /** The slide's heading. */
  title: string;
  /** A small line above the heading: the section a content slide belongs to. */
  eyebrow?: string;
  /** Under the heading on a title slide. */
  subtitle?: string;
  blocks: Block[];
}

export interface SlideSource {
  title: string;
  subtitle: string | null;
  blocks: Block[];
  questions?: readonly TermQuestionText[];
}

export interface SlideOptions {
  /** Most characters of running text on one slide. */
  budget?: number;
  /** Heading of the last slide. */
  endTitle?: string;
}

/** Roughly what fits a projected slide at a readable size. */
export const SLIDE_TEXT_BUDGET = 760;
/** A paragraph this short may sit on an equation's slide as its lead-in. */
const LEAD_IN_MAX = 360;
const EQUATIONS_PER_SLIDE = 3;
const LIST_ITEMS_INLINE = 5;

export function inlineText(inlines: readonly Inline[]): string {
  return inlines
    .map((inline) => {
      if (typeof inline === "string") return inline;
      switch (inline.kind) {
        case "em":
        case "strong":
          return inlineText(inline.inlines);
        case "code":
          return inline.text;
        case "formula":
          return inline.tex;
        case "link":
          return inline.text;
        case "term":
        case "physicist":
          return inline.text ?? inline.slug.replace(/-/g, " ");
      }
    })
    .join("");
}

function textLength(block: Block): number {
  if (block.type === "paragraph") return inlineText(block.inlines).length;
  if (block.type === "list") return block.items.reduce((n, item) => n + inlineText(item).length, 0);
  return 0;
}

/**
 * Cut an article into slides: one idea each. Running text is packed up to a
 * budget; every equation, figure, callout and table gets a slide of its own,
 * an equation taking the short paragraph before it along as its lead-in.
 */
export function buildSlides(source: SlideSource, options: SlideOptions = {}): Slide[] {
  const budget = options.budget ?? SLIDE_TEXT_BUDGET;
  const slides: Slide[] = [
    { kind: "title", title: source.title, subtitle: source.subtitle ?? undefined, blocks: [] },
  ];

  const walk = (blocks: readonly Block[], sectionTitle: string | undefined) => {
    let title = sectionTitle ?? source.title;
    let buffer: Block[] = [];
    let used = 0;
    /** The slide the last equation went to, while nothing has followed it. */
    let openEquations = null as Slide | null;

    const eyebrow = () => (sectionTitle && title !== sectionTitle ? sectionTitle : undefined);
    const flush = () => {
      if (buffer.length > 0) {
        slides.push({ kind: "content", title, eyebrow: eyebrow(), blocks: buffer });
      }
      buffer = [];
      used = 0;
    };
    const alone = (kind: SlideKind, block: Block) => {
      flush();
      slides.push({ kind, title, eyebrow: eyebrow(), blocks: [block] });
    };

    for (const block of blocks) {
      const equations: Slide | null = openEquations;
      openEquations = null;

      switch (block.type) {
        case "section":
          flush();
          slides.push({
            kind: "section",
            title: block.title,
            eyebrow: String(block.index).padStart(2, "0"),
            blocks: [],
          });
          walk(block.children, block.title);
          break;

        case "heading":
          flush();
          title = block.text;
          break;

        case "paragraph":
        case "list": {
          if (block.type === "list" && block.items.length > LIST_ITEMS_INLINE) {
            alone("content", block);
            break;
          }
          const length = textLength(block);
          if (buffer.length > 0 && used + length > budget) flush();
          buffer.push(block);
          used += length;
          break;
        }

        case "equation": {
          const count = equations?.blocks.filter((b) => b.type === "equation").length ?? 0;
          if (equations && count < EQUATIONS_PER_SLIDE) {
            equations.blocks.push(block);
            openEquations = equations;
            break;
          }
          const last = buffer.at(-1);
          const lead =
            last?.type === "paragraph" && textLength(last) <= LEAD_IN_MAX ? buffer.pop() : undefined;
          flush();
          const slide: Slide = {
            kind: "equation",
            title,
            eyebrow: eyebrow(),
            blocks: lead ? [lead, block] : [block],
          };
          slides.push(slide);
          openEquations = slide;
          break;
        }

        case "figure":
          alone("figure", block);
          break;

        case "callout":
        case "table":
          alone("content", block);
          break;
      }
    }
    flush();
  };

  walk(setFormulasApart(source.blocks), undefined);

  for (const q of source.questions ?? []) {
    slides.push({ kind: "question", title: q.question, blocks: [] });
    slides.push({
      kind: "answer",
      title: q.question,
      blocks: [{ type: "paragraph", inlines: q.answer }],
    });
  }

  slides.push({ kind: "end", title: options.endTitle ?? source.title, blocks: [] });
  return slides;
}
