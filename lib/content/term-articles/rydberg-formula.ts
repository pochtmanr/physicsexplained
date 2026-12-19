import type { TermArticle } from "./types";

export const rydbergFormula: TermArticle = {
  seo: {
    title: {
      en: "Rydberg Formula: Every Hydrogen Line from Two Numbers",
      he: "נוסחת רידברג: כל קו מימן משני מספרים",
    },
    description: {
      en: "What the Rydberg formula is, how to use it, the hydrogen series it gives from Lyman to Humphreys, where the Rydberg constant comes from, and its history.",
      he: "מהי נוסחת רידברג, איך משתמשים בה, סדרות המימן שהיא נותנת מליימן עד המפריס, מאין בא קבוע רידברג, וההיסטוריה שלה.",
    },
  },
  definition: [
    {
      en: "The Rydberg formula gives the wavelength of every line in the spectrum of hydrogen from two whole numbers: $1/\\lambda = R_{\\mathrm H}\\,(1/n_1^2 - 1/n_2^2)$, with $n_2$ larger than $n_1$. The constant $R_{\\mathrm H}$, about $1.0968 \\times 10^7\\ \\mathrm{m^{-1}}$, is the Rydberg constant for hydrogen.",
      he: "נוסחת רידברג נותנת את אורך הגל של כל קו בספקטרום של המימן משני מספרים שלמים: $1/\\lambda = R_{\\mathrm H}\\,(1/n_1^2 - 1/n_2^2)$, כש־$n_2$ גדול מ־$n_1$. הקבוע $R_{\\mathrm H}$, כ־$1.0968 \\times 10^7\\ \\mathrm{m^{-1}}$, הוא קבוע רידברג של המימן.",
    },
    {
      en: "Fix $n_1$ and let $n_2$ run through $n_1 + 1, n_1 + 2, \\dots$, and you get a *series* of lines that crowd together towards a limit at $1/\\lambda = R_{\\mathrm H}/n_1^2$. $n_1 = 1$ gives the Lyman series in the ultraviolet, $n_1 = 2$ the [[term:balmer-series|Balmer series]] in the visible and near ultraviolet, and $n_1 = 3, 4, 5, 6$ the Paschen, Brackett, Pfund and Humphreys series in the infrared.",
      he: "קבעו את $n_1$ ותנו ל־$n_2$ לעבור על $n_1 + 1, n_1 + 2, \\dots$, ותקבלו *סדרה* של קווים שמצטופפים לעבר גבול ב־$1/\\lambda = R_{\\mathrm H}/n_1^2$. $n_1 = 1$ נותן את סדרת ליימן בעל־סגול, $n_1 = 2$ את [[term:balmer-series|סדרת באלמר]] בנראה ובעל־סגול הקרוב, ו־$n_1 = 3, 4, 5, 6$ את סדרות פאשן, ברקט, פפונד והמפריס בתת־אדום.",
    },
    {
      scene: "HydrogenSeriesScene",
      caption: {
        en: "The Lyman, Balmer and Paschen series on hydrogen's energy levels. Each arrow is one pair n₂ → n₁ of the formula; the strip shows where the line falls on a log wavelength scale. Compare vacuum and air wavelengths.",
        he: "סדרות ליימן, באלמר ופאשן על רמות האנרגיה של המימן. כל חץ הוא זוג אחד ⁦n₂ → n₁⁩ של הנוסחה; הרצועה מראה היכן הקו נופל בסולם אורך גל לוגריתמי. השוו אורכי גל בריק ובאוויר.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Using the formula", he: "שימוש בנוסחה" },
      blocks: [
        {
          en: "Take the strongest visible line of hydrogen, Hα, with $n_1 = 2$ and $n_2 = 3$. The bracket is $1/4 - 1/9 = 5/36$, so with $R_{\\mathrm H} = 1.09678 \\times 10^7\\ \\mathrm{m^{-1}}$ we get $1/\\lambda = 1.5233 \\times 10^6\\ \\mathrm{m^{-1}}$ and $\\lambda = 656.47$ nm. That is the wavelength in vacuum. Tables of visible lines give wavelengths in air, where light is about 0.03% slower, and there Hα is 656.28 nm.",
          he: "קחו את הקו הנראה החזק ביותר של המימן, ⁦Hα⁩, עם $n_1 = 2$ ו־$n_2 = 3$. הסוגריים הם $1/4 - 1/9 = 5/36$, ולכן עם $R_{\\mathrm H} = 1.09678 \\times 10^7\\ \\mathrm{m^{-1}}$ נקבל $1/\\lambda = 1.5233 \\times 10^6\\ \\mathrm{m^{-1}}$ ו־⁦λ = 656.47 nm⁩. זה אורך הגל בריק. טבלאות של קווים נראים נותנות אורכי גל באוויר, שבו האור איטי בכ־0.03%, ושם ⁦Hα⁩ הוא ⁦656.28 nm⁩.",
        },
        {
          en: "The formula works with $1/\\lambda$, the number of waves per metre, called the [[term:wavenumber|wavenumber]], because that is proportional to the photon's energy. Each line is a difference of two *terms* $R_{\\mathrm H}/n^2$. Walther Ritz saw in 1908 that this is general: the wavenumbers of an atom's lines are differences of a set of terms, so the sum or difference of two lines' wavenumbers is often another line. This combination principle was the strongest hint that lines come from pairs of something.",
          he: "הנוסחה עובדת עם $1/\\lambda$, מספר הגלים למטר, הנקרא [[term:wavenumber|מספר גל]], כי הוא פרופורציוני לאנרגיית הפוטון. כל קו הוא הפרש של שני *איברים* $R_{\\mathrm H}/n^2$. ולטר ריץ ראה ב־1908 שזה כללי: מספרי הגל של הקווים של אטום הם הפרשים של קבוצת איברים, ולכן הסכום או ההפרש של מספרי הגל של שני קווים הוא לעתים קרובות קו נוסף. עקרון הצירוף הזה היה הרמז החזק ביותר לכך שקווים באים מזוגות של משהו.",
        },
      ],
    },
    {
      title: { en: "Why it works", he: "מדוע זה עובד" },
      blocks: [
        {
          en: "[[person:niels-bohr|Niels Bohr]] explained the terms in 1913. Each is an [[term:energy-level|energy level]] of the atom divided by $hc$, $E_n = -hcR/n^2$, and each line is one jump between two levels, sending out a photon of energy $E_{n_2} - E_{n_1}$. The two whole numbers of the formula are the [[term:quantum-number|quantum numbers]] of the two levels.",
          he: "[[person:niels-bohr|נילס בור]] הסביר את האיברים ב־1913. כל אחד הוא [[term:energy-level|רמת אנרגיה]] של האטום חלקי $hc$, $E_n = -hcR/n^2$, וכל קו הוא קפיצה אחת בין שתי רמות, ששולחת פוטון באנרגיה $E_{n_2} - E_{n_1}$. שני המספרים השלמים של הנוסחה הם ה[[term:quantum-number|מספרים הקוונטיים]] של שתי הרמות.",
        },
        {
          scene: "BohrTransitionsScene",
          caption: {
            en: "One line of the formula as one jump of the electron. Set the lower level to choose the series and the upper level to choose the line; the photon's wavelength is the Rydberg formula's answer.",
            he: "קו אחד של הנוסחה כקפיצה אחת של האלקטרון. קבעו את הרמה התחתונה כדי לבחור את הסדרה ואת העליונה כדי לבחור את הקו; אורך הגל של הפוטון הוא התשובה של נוסחת רידברג.",
          },
        },
        {
          en: "Bohr's [[term:bohr-model|model]] also gave the constant. For an infinitely heavy nucleus, $R_\\infty = m_e e^4/(8\\varepsilon_0^2 h^3 c) = 10\\,973\\,731.568\\ \\mathrm{m^{-1}}$, one of the most precisely known constants in physics. A real nucleus moves a little as well, which replaces the electron's mass by the reduced mass and lowers the constant: $R_{\\mathrm H} = R_\\infty/(1 + m_e/m_p) = 10\\,967\\,758\\ \\mathrm{m^{-1}}$ for hydrogen. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] derives both.",
          he: "ה[[term:bohr-model|מודל]] של בור נתן גם את הקבוע. לגרעין כבד לאין סוף, $R_\\infty = m_e e^4/(8\\varepsilon_0^2 h^3 c) = 10\\,973\\,731.568\\ \\mathrm{m^{-1}}$, אחד הקבועים הידועים בדיוק הרב ביותר בפיזיקה. גרעין אמיתי זז גם הוא מעט, מה שמחליף את מסת האלקטרון במסה המצומצמת ומוריד את הקבוע: $R_{\\mathrm H} = R_\\infty/(1 + m_e/m_p) = 10\\,967\\,758\\ \\mathrm{m^{-1}}$ למימן. [[/quantum/the-bohr-atom|הפרק על אטום בור]] גוזר את שניהם.",
        },
      ],
    },
    {
      title: { en: "Beyond hydrogen", he: "מעבר למימן" },
      blocks: [
        {
          en: "Any ion with a single electron and a nucleus of charge $Ze$ follows the same formula with $Z^2 R$ in place of $R$. Ionised helium, He⁺, has every wavenumber four times larger. Its jumps down to $n = 4$ look like Balmer's series with half-whole numbers, and their identification by Bohr in 1913 was one of the first triumphs of his theory.",
          he: "כל יון עם אלקטרון יחיד וגרעין במטען $Ze$ עוקב אחרי אותה נוסחה עם $Z^2 R$ במקום $R$. להליום מיונן, ⁦He⁺⁩, כל מספר גל גדול פי ארבעה. הקפיצות שלו למטה ל־$n = 4$ נראות כמו סדרת באלמר עם מספרים חצי־שלמים, והזיהוי שלהן בידי בור ב־1913 היה אחד הניצחונות הראשונים של התורה שלו.",
        },
        {
          en: "[[person:johannes-rydberg|Johannes Rydberg]]'s own aim was wider: a law for the series of all the elements. For the alkali metals, whose single outer electron sees the nucleus partly screened by the inner ones, he found that the terms are $R/(n - \\delta)^2$, with a correction $\\delta$, now called the quantum defect, for each kind of series. The formula with $n$ alone is exact only for one electron and one nucleus, and even then only until fine structure, spin and the Lamb shift are measured.",
          he: "המטרה של [[person:johannes-rydberg|יוהנס רידברג]] עצמו הייתה רחבה יותר: חוק לסדרות של כל היסודות. במתכות האלקליות, שבהן האלקטרון החיצוני היחיד רואה את הגרעין מסוכך חלקית על ידי הפנימיים, הוא מצא שהאיברים הם $R/(n - \\delta)^2$, עם תיקון $\\delta$, הנקרא היום הפגם הקוונטי, לכל סוג של סדרה. הנוסחה עם $n$ לבדו מדויקת רק לאלקטרון אחד וגרעין אחד, וגם אז רק עד שמודדים מבנה דק, ספין והסטת לאמב.",
        },
        {
          en: "That precision made hydrogen the test bench of every later theory, from Dirac's equation to quantum electrodynamics. Laser measurements of hydrogen's 1s–2s line, good to a few parts in $10^{15}$, are among the inputs that fix today's value of $R_\\infty$.",
          he: "הדיוק הזה הפך את המימן לספסל הבדיקה של כל תורה מאוחרת יותר, ממשוואת דיראק ועד האלקטרודינמיקה הקוונטית. מדידות לייזר של קו ⁦1s–2s⁩ של המימן, בדיוק של כמה חלקים ל־$10^{15}$, הן בין הקלטים שקובעים את הערך של היום של $R_\\infty$.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{1}{\\lambda} = R_{\\mathrm H}\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\qquad n_2 > n_1",
      text: {
        en: "The Rydberg formula for hydrogen. λ is the vacuum wavelength; n₁ picks the series, n₂ the line within it.",
        he: "נוסחת רידברג למימן. ⁦λ⁩ הוא אורך הגל בריק; ⁦n₁⁩ בוחר את הסדרה, ⁦n₂⁩ את הקו בתוכה.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "R_\\infty = \\frac{m_e e^4}{8\\varepsilon_0^2 h^3 c} = 10\\,973\\,731.568\\ \\mathrm{m^{-1}}",
      text: {
        en: "The Rydberg constant from Bohr's theory, for an infinitely heavy nucleus (CODATA 2018 value).",
        he: "קבוע רידברג מהתורה של בור, לגרעין כבד לאין סוף (ערך CODATA 2018).",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "R_{\\mathrm H} = \\frac{R_\\infty}{1 + m_e/m_p} \\approx 10\\,967\\,758\\ \\mathrm{m^{-1}}",
      text: {
        en: "The constant for real hydrogen, corrected for the proton's motion. Without the correction Hα would be off by 0.36 nm.",
        he: "הקבוע למימן אמיתי, מתוקן לתנועת הפרוטון. בלי התיקון ⁦Hα⁩ היה סוטה ב־⁦0.36 nm⁩.",
      },
    },
    {
      tex: "\\frac{1}{\\lambda} = Z^2 R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
      text: {
        en: "The same formula for an ion with one electron and nuclear charge Ze: He⁺ (Z = 2), Li²⁺ (Z = 3).",
        he: "אותה נוסחה ליון עם אלקטרון אחד ומטען גרעיני ⁦Ze⁩: ⁦He⁺ (Z = 2)⁩, ⁦Li²⁺ (Z = 3)⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "The series of hydrogen", he: "הסדרות של המימן" },
    intro: {
      en: "First line and series limit of each series, from the formula with R_H. Lyman wavelengths are in vacuum, the rest in standard air, as the NIST tables give them. The year is when the first lines of the series were reported.",
      he: "הקו הראשון וגבול הסדרה של כל סדרה, מהנוסחה עם ⁦R_H⁩. אורכי הגל של ליימן בריק, השאר באוויר תקני, כפי שטבלאות NIST נותנות אותם. השנה היא מתי דווחו הקווים הראשונים של הסדרה.",
    },
    header: [
      { en: "Series", he: "סדרה" },
      { en: "Lower level n₁", he: "רמה תחתונה ⁦n₁⁩" },
      { en: "First line (nm)", he: "קו ראשון ⁦(nm)⁩" },
      { en: "Limit (nm)", he: "גבול ⁦(nm)⁩" },
      { en: "Region", he: "תחום" },
      { en: "Found", he: "נמצאה" },
    ],
    rows: [
      [{ en: "Lyman", he: "ליימן" }, "1", "121.57", "91.18", { en: "ultraviolet", he: "על־סגול" }, "1906"],
      [{ en: "Balmer", he: "באלמר" }, "2", "656.28", "364.60", { en: "visible and near ultraviolet", he: "נראה ועל־סגול קרוב" }, { en: "1885 (formula)", he: "1885 (נוסחה)" }],
      [{ en: "Paschen", he: "פאשן" }, "3", "1875.1", "820.4", { en: "infrared", he: "תת־אדום" }, "1908"],
      [{ en: "Brackett", he: "ברקט" }, "4", "4051", "1458", { en: "infrared", he: "תת־אדום" }, "1922"],
      [{ en: "Pfund", he: "פפונד" }, "5", "7458", "2279", { en: "infrared", he: "תת־אדום" }, "1924"],
      [{ en: "Humphreys", he: "המפריס" }, "6", "12 369", "3281", { en: "infrared", he: "תת־אדום" }, "1953"],
    ],
  },
  timeline: [
    {
      year: "1885",
      title: { en: "Balmer's rule", he: "הכלל של באלמר" },
      text: {
        en: "[[person:johann-balmer|Johann Balmer]] fits the four visible hydrogen lines with λ = B m²/(m² − 4), the case n₁ = 2 of the later formula.",
        he: "[[person:johann-balmer|יוהאן באלמר]] מתאים את ארבעת קווי המימן הנראים ב־⁦λ = B m²/(m² − 4)⁩, המקרה ⁦n₁ = 2⁩ של הנוסחה המאוחרת.",
      },
    },
    {
      year: "1888–1890",
      title: { en: "Rydberg's general formula", he: "הנוסחה הכללית של רידברג" },
      text: {
        en: "[[person:johannes-rydberg|Rydberg]], in Lund, writes the series of many elements as differences of terms in the wavenumber. He finds the form in 1888 and publishes it in 1890.",
        he: "[[person:johannes-rydberg|רידברג]], בלונד, כותב את הסדרות של יסודות רבים כהפרשים של איברים במספר הגל. הוא מוצא את הצורה ב־1888 ומפרסם אותה ב־1890.",
      },
    },
    {
      year: "1906–1908",
      title: { en: "Lyman and Paschen", he: "ליימן ופאשן" },
      text: {
        en: "Theodore Lyman finds hydrogen lines in the far ultraviolet, Friedrich Paschen the first in the infrared. Walther Ritz states the combination principle.",
        he: "תאודור ליימן מוצא קווי מימן בעל־סגול הרחוק, פרידריך פאשן את הראשונים בתת־אדום. ולטר ריץ מנסח את עקרון הצירוף.",
      },
    },
    {
      year: "1913",
      title: { en: "Bohr derives the constant", he: "בור גוזר את הקבוע" },
      text: {
        en: "[[person:niels-bohr|Bohr]] obtains the formula from his model and the constant from e, mₑ, h and c, and assigns the Pickering–Fowler lines to He⁺.",
        he: "[[person:niels-bohr|בור]] מקבל את הנוסחה מהמודל שלו ואת הקבוע מ־⁦e⁩, ⁦mₑ⁩, ⁦h⁩ ו־⁦c⁩, ומייחס את קווי פיקרינג–פאולר ל־⁦He⁺⁩.",
      },
    },
    {
      year: "1922–1924",
      title: { en: "Further into the infrared", he: "עמוק יותר בתת־אדום" },
      text: {
        en: "Frederick Brackett and August Pfund find the series ending on n = 4 and n = 5.",
        he: "פרדריק ברקט ואוגוסט פפונד מוצאים את הסדרות שמסתיימות ב־⁦n = 4⁩ וב־⁦n = 5⁩.",
      },
    },
    {
      year: "1953",
      title: { en: "Humphreys", he: "המפריס" },
      text: {
        en: "Curtis Humphreys reports the series ending on n = 6, near 12 µm.",
        he: "קרטיס המפריס מדווח על הסדרה שמסתיימת ב־⁦n = 6⁩, ליד ⁦12 µm⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How do you use the Rydberg formula?", he: "איך משתמשים בנוסחת רידברג?" },
      answer: {
        en: "Choose the lower level n₁ and the upper level n₂, work out 1/n₁² − 1/n₂², multiply by R_H = 1.0968 × 10⁷ m⁻¹ and take the reciprocal. For n₁ = 2, n₂ = 4 this gives 486.3 nm in vacuum, the line Hβ.",
        he: "בחרו את הרמה התחתונה ⁦n₁⁩ ואת העליונה ⁦n₂⁩, חשבו את ⁦1/n₁² − 1/n₂²⁩, הכפילו ב־⁦R_H = 1.0968 × 10⁷ m⁻¹⁩ וקחו את ההופכי. עבור ⁦n₁ = 2, n₂ = 4⁩ זה נותן ⁦486.3 nm⁩ בריק, הקו ⁦Hβ⁩.",
      },
    },
    {
      question: { en: "What is the Rydberg constant?", he: "מהו קבוע רידברג?" },
      answer: {
        en: "The constant in the formula, R∞ = 10 973 731.568 m⁻¹ for an infinitely heavy nucleus. Multiplied by hc it is the Rydberg energy, 13.6057 eV, the ionisation energy of an idealised hydrogen atom.",
        he: "הקבוע בנוסחה, ⁦R∞ = 10 973 731.568 m⁻¹⁩ לגרעין כבד לאין סוף. כשמכפילים אותו ב־⁦hc⁩ הוא אנרגיית רידברג, ⁦13.6057 eV⁩, אנרגיית היינון של אטום מימן אידיאלי.",
      },
    },
    {
      question: { en: "Does the Rydberg formula work for other elements?", he: "האם נוסחת רידברג עובדת ליסודות אחרים?" },
      answer: {
        en: "Exactly only for atoms or ions with one electron, multiplied by Z². For alkali metals it works well with each n replaced by n − δ, where δ is a quantum defect. For other atoms it does not hold.",
        he: "בדיוק רק לאטומים או ליונים עם אלקטרון אחד, מוכפלת ב־⁦Z²⁩. במתכות אלקליות היא עובדת היטב כשכל ⁦n⁩ מוחלף ב־⁦n − δ⁩, כש־⁦δ⁩ הוא פגם קוונטי. לאטומים אחרים היא אינה תקפה.",
      },
    },
    {
      question: { en: "What is the difference between the Balmer and Rydberg formulas?", he: "מה ההבדל בין הנוסחאות של באלמר ושל רידברג?" },
      answer: {
        en: "Balmer's 1885 formula covers only the visible series of hydrogen, the lines that end on n = 2. Rydberg's lets the lower number be any whole number and so covers every series.",
        he: "הנוסחה של באלמר מ־1885 מכסה רק את הסדרה הנראית של המימן, הקווים שמסתיימים ב־⁦n = 2⁩. הנוסחה של רידברג מאפשרת למספר התחתון להיות כל מספר שלם ולכן מכסה כל סדרה.",
      },
    },
  ],
  related: [
    "balmer-series",
    "spectral-line",
    "energy-level",
    "bohr-model",
    "quantum-number",
    "wavenumber",
    "ionization-energy",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786449008619945",
      label: { en: "J. R. Rydberg, On the structure of the line-spectra of the chemical elements (1890)", he: "י׳ ר׳ רידברג, על מבנה ספקטרומי הקווים של היסודות הכימיים (1890)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1002/andp.18852610506",
      label: { en: "J. J. Balmer, Notiz über die Spectrallinien des Wasserstoffs (1885)", he: "י׳ י׳ באלמר, הערה על הקווים הספקטרליים של המימן (1885)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?ryd",
      label: { en: "Rydberg constant, CODATA 2018", he: "קבוע רידברג, CODATA 2018" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm",
      label: { en: "Strong lines of hydrogen, Basic Atomic Spectroscopic Data", he: "קווים חזקים של מימן, נתונים ספקטרוסקופיים בסיסיים" },
      publisher: "NIST",
    },
  ],
};
