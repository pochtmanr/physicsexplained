import { z } from "zod";
import { locales } from "@/i18n/config";
import { WIDGET_URI } from "../widgets/generated";
import { VIEW_META_KEY, type WidgetView } from "../widgets/views";

/** Every tool only reads this site's published content. */
export const READ_ONLY = { readOnlyHint: true, destructiveHint: false, openWorldHint: false } as const;

export const localeArg = z
  .enum(locales)
  .optional()
  .describe("Language of the text: en (default) or he. English is used where no translation exists.");

export const text = (value: string) => ({ content: [{ type: "text" as const, text: value }] });
export const problem = (value: string) => ({ ...text(value), isError: true });

/** What a widget tool declares: the view to open, under the standard key and ChatGPT's older one. */
export function widgetToolMeta(invoking: string, invoked: string) {
  return {
    ui: { resourceUri: WIDGET_URI },
    "openai/outputTemplate": WIDGET_URI,
    "openai/toolInvocation/invoking": invoking,
    "openai/toolInvocation/invoked": invoked,
  };
}

/**
 * A widget tool's answer. The model reads `markdown` and `structured`; the
 * widget draws `view`, which travels in `_meta` where the model does not look.
 */
export function widgetResult<S extends Record<string, unknown>>(markdown: string, structured: S, view: WidgetView) {
  return { ...text(markdown), structuredContent: structured, _meta: { [VIEW_META_KEY]: view } };
}
