// What a result means when the numbers put in are outside what the equation
// describes. The arithmetic is right; the situation is not. Written by hand.

import type { Locale } from "@/i18n/config";

type Values = Readonly<Record<string, number | undefined>>;
interface Check {
  equations: readonly string[];
  fails: (v: Values) => boolean;
  note: Record<Locale, string>;
}

const above = (a: number | undefined, b: number | undefined) => a !== undefined && b !== undefined && a > b;
const notWhole = (n: number | undefined) => n !== undefined && (!Number.isInteger(n) || n < 1);

const CHECKS: readonly Check[] = [
  {
    equations: ["carnot-efficiency"],
    fails: (v) => above(v.T_c, v.T_h),
    note: {
      en: "The cold reservoir is hotter than the hot one, so this is not the efficiency of an engine. Check which temperature is which.",
      he: "המאגר הקר חם יותר מהמאגר החם, ולכן זו אינה נצילות של מנוע. בדקו איזו טמפרטורה היא איזו.",
    },
  },
  {
    equations: ["doppler-moving-source", "doppler-source-and-observer"],
    fails: (v) => above(v.v_s, v.c),
    note: {
      en: "The source moves faster than the wave, so this formula does not apply: the waves pile up into a shock front.",
      he: "המקור נע מהר יותר מהגל, ולכן הנוסחה אינה תקפה: הגלים מצטברים לחזית הלם.",
    },
  },
  {
    equations: ["einstein-photoelectric-equation"],
    fails: (v) => v.K_max !== undefined && v.K_max < 0,
    note: {
      en: "A negative energy means the light is below the threshold frequency: no electrons are released.",
      he: "אנרגיה שלילית פירושה שהאור מתחת לתדירות הסף: לא נפלטים אלקטרונים.",
    },
  },
  {
    equations: ["bohr-energy-levels", "bohr-orbit-radius"],
    fails: (v) => notWhole(v.n),
    note: {
      en: "The quantum number n has to be a whole number from 1 up, so no such level exists.",
      he: "המספר הקוונטי n חייב להיות מספר שלם מ־1 ומעלה, ולכן אין רמה כזאת.",
    },
  },
];

/** A warning about the result, or null when the values make sense together. */
export function resultNote(slug: string, values: Values, locale: Locale): string | null {
  return CHECKS.find((c) => c.equations.includes(slug) && c.fails(values))?.note[locale] ?? null;
}
