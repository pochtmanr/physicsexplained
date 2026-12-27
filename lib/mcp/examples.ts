// What to ask, and what comes back: the examples `show_examples` returns and
// the /connect page shows. Written by hand in both languages. Every number
// and address here is checked against the real tools in
// tests/mcp/examples.test.ts, so an example cannot promise what is not so.

import { defaultLocale, type Locale } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";

export const AUDIENCES = ["professionals", "educators", "learners"] as const;
export type Audience = (typeof AUDIENCES)[number];

interface Words {
  title: string;
  prompt: string;
  expect: string;
  followUp: string;
}

export interface Example {
  id: string;
  audience: Audience;
  /** The tool that answers it, with the arguments an assistant would send. */
  tool: string;
  args: Record<string, unknown>;
  /** Text the tool's answer has to contain; the test calls it. */
  check: string;
  /** Site path of the page behind the answer. */
  path: string;
  text: Record<Locale, Words>;
}

export const EXAMPLES: readonly Example[] = [
  {
    id: "skin-depth",
    audience: "professionals",
    tool: "solve_equation",
    args: { equation: "skin-depth", values: { mu: 1.25663706e-6, sigma: 5.96e7, omega: 6283185.307 } },
    check: "6.51924e-5 m",
    path: "/equations/skin-depth",
    text: {
      en: {
        title: "Skin depth in copper",
        prompt: "What is the skin depth in copper at 1 MHz? Use a conductivity of 5.96 × 10⁷ S/m and show the equation, the values used and when it holds.",
        expect: "About 65.2 µm, with the equation, each value with its unit, and the note that it is an approximation for good conductors.",
        followUp: "Plot the skin depth from 1 kHz to 100 MHz on logarithmic axes.",
      },
      he: {
        title: "עומק החדירה בנחושת",
        prompt: "מהו עומק החדירה בנחושת בתדר 1 MHz? השתמשו במוליכות 5.96 × 10⁷ S/m והראו את המשוואה, את הערכים שהוצבו ומתי היא נכונה.",
        expect: "בערך 65.2 µm, עם המשוואה, כל ערך עם היחידה שלו, וההערה שזהו קירוב למוליכים טובים.",
        followUp: "שרטטו את עומק החדירה מ־1 kHz עד 100 MHz על צירים לוגריתמיים.",
      },
    },
  },
  {
    id: "projectile",
    audience: "professionals",
    tool: "solve_equation",
    args: { equation: "projectile-range", values: { v0: 20, theta: 0.7853981634 } },
    check: "40.7886 m",
    path: "/equations/projectile-range",
    text: {
      en: {
        title: "Range of a projectile, then its sensitivity",
        prompt: "Show the equation for the range of a projectile and work out the range at 20 m/s and 45 degrees.",
        expect: "R = 40.7886 m, using g = 9.80665 m/s², with the assumptions: no air resistance and a landing at launch height.",
        followUp: "Plot the range against launch angle from 0 to 90 degrees. How much is lost at 40 degrees?",
      },
      he: {
        title: "הטווח של קליע, והרגישות שלו",
        prompt: "הראו את המשוואה לטווח של קליע וחשבו את הטווח במהירות 20 m/s ובזווית 45 מעלות.",
        expect: "R = 40.7886 m, עם g = 9.80665 m/s², וההנחות: בלי התנגדות אוויר ונחיתה בגובה השיגור.",
        followUp: "שרטטו את הטווח כפונקציה של זווית השיגור, מ־0 עד 90 מעלות. כמה מאבדים ב־40 מעלות?",
      },
    },
  },
  {
    id: "compare-pendulum",
    audience: "professionals",
    tool: "plot_function",
    args: {
      curves: [
        { expr: "2*pi*sqrt(L/g)", label: "small-angle formula" },
        { expr: "2*pi*sqrt(L/g)*(1 + a^2/16 + 11*a^4/3072)", label: "with two correction terms" },
      ],
      variable: "a",
      from: 0,
      to: 1.5,
      params: { L: 1, g: 9.80665 },
      x_label: "amplitude (rad)",
      y_label: "period (s)",
    },
    check: "small-angle formula",
    path: "/classical-mechanics/beyond-small-angles",
    text: {
      en: {
        title: "Two models on one graph",
        prompt: "For a 1 m pendulum, plot the small-angle period and the period with the first two amplitude corrections against amplitude, from 0 to 1.5 rad.",
        expect: "One graph with both curves. They agree at small amplitude and are about 16% apart at 1.5 rad.",
        followUp: "At what amplitude does the simple formula become wrong by 1%?",
      },
      he: {
        title: "שני מודלים על גרף אחד",
        prompt: "למטוטלת באורך 1 m, שרטטו את זמן המחזור בקירוב הזוויות הקטנות ואת זמן המחזור עם שני תיקוני המשרעת הראשונים, כפונקציה של המשרעת, מ־0 עד 1.5 rad.",
        expect: "גרף אחד עם שתי העקומות. הן מתלכדות במשרעת קטנה, ורחוקות זו מזו בכ־16% ב־1.5 rad.",
        followUp: "באיזו משרעת הנוסחה הפשוטה טועה ב־1%?",
      },
    },
  },
  {
    id: "double-slit",
    audience: "educators",
    tool: "show_figure",
    args: { figure: "figures/DoubleSlitBuildupScene" },
    check: "Double-slit fringes",
    path: "/electromagnetism/diffraction-and-the-double-slit",
    text: {
      en: {
        title: "A live double-slit experiment",
        prompt: "Show me a live double-slit experiment I can use in class.",
        expect: "A simulation running in the chat, where the chat allows it, and a link that opens it anywhere.",
        followUp: "Show the equation that sets the fringe spacing and explain it using this figure.",
      },
      he: {
        title: "ניסוי שני סדקים חי",
        prompt: "הראו לי ניסוי שני סדקים חי שאפשר להציג בכיתה.",
        expect: "הדמיה שפועלת בתוך הצ'אט, היכן שהצ'אט מאפשר, וקישור שפותח אותה בכל מקום.",
        followUp: "הציגו את המשוואה שקובעת את המרחק בין הפסים והסבירו אותה בעזרת האיור.",
      },
    },
  },
  {
    id: "lesson",
    audience: "educators",
    tool: "get_lesson_outline",
    args: { path: "relativity/time-dilation" },
    check: "Lesson outline",
    path: "/relativity/time-dilation",
    text: {
      en: {
        title: "A lesson with a demonstration and exercises",
        prompt: "Plan a 45-minute lesson on time dilation for ages 16 to 18, with one live demonstration and five exercises with answers.",
        expect: "A slide-by-slide plan taken from the article, the figures to open on the way, and a link that presents the same slides full screen.",
        followUp: "Turn the exercises into a one-page worksheet with an answer key.",
      },
      he: {
        title: "שיעור עם הדגמה ותרגילים",
        prompt: "תכננו שיעור של 45 דקות על התארכות הזמן לגילאי 16 עד 18, עם הדגמה חיה אחת וחמישה תרגילים עם תשובות.",
        expect: "תוכנית שקף אחר שקף מתוך המאמר, האיורים שכדאי לפתוח בדרך, וקישור שמציג את אותם שקפים במסך מלא.",
        followUp: "הפכו את התרגילים לדף עבודה של עמוד אחד עם פתרונות.",
      },
    },
  },
  {
    id: "timeline",
    audience: "educators",
    tool: "show_timeline",
    args: { of: "Emmy Noether" },
    check: "1918",
    path: "/physicists/emmy-noether",
    text: {
      en: {
        title: "A life in dates",
        prompt: "Show me a timeline of Emmy Noether's life and explain why 1918 matters to physics.",
        expect: "Her birth in 1882, the 1918 theorem that ties symmetries to conservation laws, and her death in 1935, with a link to her biography.",
        followUp: "Which conservation law follows from the laws of physics being the same every day?",
      },
      he: {
        title: "חיים בתאריכים",
        prompt: "הראו לי ציר זמן של חיי אמי נתר והסבירו למה 1918 חשובה לפיזיקה.",
        expect: "לידתה ב־1882, המשפט מ־1918 שקושר סימטריות לחוקי שימור, ומותה ב־1935, עם קישור לביוגרפיה.",
        followUp: "איזה חוק שימור נובע מכך שחוקי הפיזיקה זהים בכל יום?",
      },
    },
  },
  {
    id: "black-hole",
    audience: "learners",
    tool: "show_figure",
    args: { figure: "play/black-hole" },
    check: "/embed/play/black-hole",
    path: "/play/black-hole",
    text: {
      en: {
        title: "A black hole to explore",
        prompt: "Open the black hole playground and tell me what to try first.",
        expect: "The simulation in the chat, where the chat allows it, and a link that opens it in the browser.",
        followUp: "How large is the event horizon of a black hole with the mass of the Sun?",
      },
      he: {
        title: "חור שחור לחקירה",
        prompt: "פתחו את מעבדת החור השחור וספרו לי מה כדאי לנסות קודם.",
        expect: "ההדמיה בתוך הצ'אט, היכן שהצ'אט מאפשר, וקישור שפותח אותה בדפדפן.",
        followUp: "מה גודלו של אופק האירועים של חור שחור במסת השמש?",
      },
    },
  },
  {
    id: "entropy",
    audience: "learners",
    tool: "get_term",
    args: { slug: "entropy" },
    check: "ntropy",
    path: "/dictionary/entropy",
    text: {
      en: {
        title: "A hard idea in plain words",
        prompt: "Explain entropy in plain words. Is it really disorder? Give the source.",
        expect: "An explanation built on the dictionary article, with its formulas and a link to the page.",
        followUp: "Show me a simulation of two gases mixing.",
      },
      he: {
        title: "רעיון קשה במילים פשוטות",
        prompt: "הסבירו מהי אנטרופיה במילים פשוטות. האם היא באמת אי־סדר? ציינו את המקור.",
        expect: "הסבר שנשען על הערך במילון, עם הנוסחאות שלו וקישור לעמוד.",
        followUp: "הראו לי הדמיה של שני גזים שמתערבבים.",
      },
    },
  },
  {
    id: "constant",
    audience: "learners",
    tool: "get_constant",
    args: { name: "electron mass" },
    check: "9.109 383 7139",
    path: "/connect",
    text: {
      en: {
        title: "A constant with its uncertainty",
        prompt: "What is the mass of the electron, and how precisely is it known?",
        expect: "9.109 383 7139 × 10⁻³¹ kg with its uncertainty, from the CODATA 2022 table.",
        followUp: "What is that in MeV?",
      },
      he: {
        title: "קבוע עם אי־הוודאות שלו",
        prompt: "מהי מסת האלקטרון, ובאיזה דיוק היא ידועה?",
        expect: "9.109 383 7139 × 10⁻³¹ kg עם אי־הוודאות, מתוך טבלת CODATA 2022.",
        followUp: "כמה זה ב־MeV?",
      },
    },
  },
];

export interface ExampleCard extends Words {
  id: string;
  audience: Audience;
  tool: string;
  url: string;
}

export function exampleCards(locale: Locale = defaultLocale, audience?: Audience): ExampleCard[] {
  return EXAMPLES.filter((e) => !audience || e.audience === audience).map((e) => ({
    id: e.id,
    audience: e.audience,
    tool: e.tool,
    url: SITE.localizedUrl(e.path, locale),
    ...e.text[locale],
  }));
}

export const EXAMPLE_WORDS = {
  en: { title: "What to ask Physics.explained", lead: "Questions that show what the connector does. Copy one into the chat.", ask: "Ask", get: "You get", then: "Then ask", source: "Page" },
  he: { title: "מה לשאול את Physics.explained", lead: "שאלות שמראות מה המחבר יודע לעשות. העתיקו אחת אל הצ'אט.", ask: "שאלו", get: "מה מקבלים", then: "ואז שאלו", source: "עמוד" },
} as const satisfies Record<Locale, Record<string, string>>;

export function examplesMarkdown(cards: readonly ExampleCard[], locale: Locale = defaultLocale): string {
  const w = EXAMPLE_WORDS[locale];
  return [
    `# ${w.title}`,
    w.lead,
    ...cards.map((c) => `## ${c.title}\n\n- ${w.ask}: ${c.prompt}\n- ${w.get}: ${c.expect}\n- ${w.then}: ${c.followUp}\n- ${w.source}: ${c.url}`),
  ].join("\n\n") + "\n";
}
