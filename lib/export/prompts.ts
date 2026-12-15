import type { Locale } from "@/i18n/config";

/**
 * What a teacher's assistant is asked to do with an article. `{source}` is
 * where the article is: "the article below" when its text is pasted under
 * the prompt, or its Markdown address when the assistant fetches it.
 */
const LESSON: Record<Locale, string> = {
  en: [
    "I am a physics teacher preparing a lesson. Use {source} from Physics.explained as the only source for facts, numbers and equations.",
    "",
    "Make a slide-by-slide presentation for a 45-minute class:",
    "1. A title slide and a slide with three learning goals.",
    "2. Eight to twelve content slides, one idea each: a heading, at most four short bullet points, and the equation in LaTeX where there is one. Keep the article's notation.",
    "3. Where the article has an interactive figure, say on which slide to open it and give its link.",
    "4. Two questions to put to the class, with the answers in the speaker notes.",
    "5. A summary slide.",
    "",
    "Assume students aged 15 to 17 unless I say otherwise. Do not add facts that are not in the article.",
  ].join("\n"),
  he: [
    "אני מורה לפיזיקה ומכין שיעור. השתמש ב{source} מהאתר Physics.explained כמקור היחיד לעובדות, למספרים ולמשוואות.",
    "",
    "בנה מצגת, שקף אחר שקף, לשיעור של 45 דקות:",
    "1. שקף פתיחה ושקף עם שלוש מטרות למידה.",
    "2. שמונה עד שנים־עשר שקפי תוכן, רעיון אחד בכל שקף: כותרת, עד ארבע נקודות קצרות, והמשוואה ב‑LaTeX אם יש. שמור על הסימונים של המאמר.",
    "3. במקום שבו יש במאמר איור אינטראקטיבי, כתוב באיזה שקף לפתוח אותו ותן את הקישור אליו.",
    "4. שתי שאלות לכיתה, עם התשובות בהערות למרצה.",
    "5. שקף סיכום.",
    "",
    "הנח שהתלמידים בני 15 עד 17, אלא אם אומר אחרת. אל תוסיף עובדות שאינן במאמר.",
  ].join("\n"),
};

const BELOW: Record<Locale, string> = { en: "the article below", he: "מאמר שלהלן" };
const AT: Record<Locale, (url: string) => string> = {
  en: (url) => `the article at ${url}`,
  he: (url) => `מאמר שבכתובת ${url}`,
};

/** The prompt with the article's Markdown pasted under it. */
export function lessonPromptWithText(locale: Locale, markdown: string): string {
  return `${LESSON[locale].replace("{source}", BELOW[locale])}\n\n---\n\n${markdown}`;
}

/** The prompt for an assistant that can open the article's Markdown itself. */
export function lessonPromptWithLink(locale: Locale, markdownUrl: string): string {
  return LESSON[locale].replace("{source}", AT[locale](markdownUrl));
}
