import type { Locale } from "@/i18n/config";

// The few words the widget itself shows. Written by hand in both languages.
const LABELS = {
  en: {
    symbols: "Symbols",
    forms: "Rearranged",
    validity: "Holds when",
    whenToUse: "When to use",
    whenNotTo: "When not to",
    commonMistakes: "Common mistakes",
    topics: "Derived in",
    copyTex: "Copy TeX",
    copied: "Copied",
    open: "Open on Physics.explained",
    definition: "Definition",
    law: "Law",
    derived: "Derived result",
    approximation: "Approximation",
    noData: "Nothing to show.",
    figure: "Live figure",
    playground: "Playground",
    openFigure: "Open the live figure",
    openPlayground: "Open the playground",
    article: "Read the article",
    frameBlocked: "This chat cannot show the figure here. It runs on Physics.explained.",
    fullscreen: "Full screen",
    exitFullscreen: "Exit full screen",
  },
  he: {
    symbols: "סימנים",
    forms: "בצורות אחרות",
    validity: "נכון כאשר",
    whenToUse: "מתי להשתמש",
    whenNotTo: "מתי לא להשתמש",
    commonMistakes: "טעויות נפוצות",
    topics: "הפיתוח המלא",
    copyTex: "העתקת TeX",
    copied: "הועתק",
    open: "לפתיחה ב-Physics.explained",
    definition: "הגדרה",
    law: "חוק",
    derived: "תוצאה נגזרת",
    approximation: "קירוב",
    noData: "אין מה להציג.",
    figure: "איור חי",
    playground: "מעבדה",
    openFigure: "לפתיחת האיור החי",
    openPlayground: "לפתיחת המעבדה",
    article: "לקריאת המאמר",
    frameBlocked: "הצ'אט הזה אינו יכול להציג את האיור כאן. הוא פועל באתר Physics.explained.",
    fullscreen: "מסך מלא",
    exitFullscreen: "יציאה ממסך מלא",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export function widgetLabels(locale: Locale): Record<string, string> {
  return LABELS[locale] ?? LABELS.en;
}

export const widgetDir = (locale: Locale): "ltr" | "rtl" => (locale === "he" ? "rtl" : "ltr");
