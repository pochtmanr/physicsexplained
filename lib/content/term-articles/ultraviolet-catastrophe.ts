import type { TermArticle } from "./types";

const BBR = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;

export const ultravioletCatastrophe: TermArticle = {
  seo: {
    title: {
      en: "Ultraviolet Catastrophe: Why Classical Physics Failed",
      he: "הקטסטרופה העל־סגולה: מדוע הפיזיקה הקלאסית נכשלה",
    },
    description: {
      en: "Classical physics predicted that any warm body radiates infinite energy at short wavelengths. Why it follows, how Planck's quanta fix it, and who named it.",
      he: "הפיזיקה הקלאסית חזתה שכל גוף חמים קורן אנרגיה אינסופית באורכי גל קצרים. מדוע זה נובע, איך הקוונטים של פלאנק מתקנים זאת, ומי נתן לה את שמה.",
    },
  },
  definition: [
    {
      en: "The ultraviolet catastrophe is the prediction of classical physics that a body in thermal equilibrium radiates an unlimited amount of energy at short wavelengths. Added up over all wavelengths, the energy in any oven, at any temperature above absolute zero, comes out infinite. Nothing of the kind happens, and the failure showed that classical physics could not describe light and heat together.",
      he: "הקטסטרופה העל־סגולה היא התחזית של הפיזיקה הקלאסית שגוף בשיווי משקל תרמי קורן כמות בלתי מוגבלת של אנרגיה באורכי גל קצרים. בסיכום על כל אורכי הגל, האנרגיה בכל תנור, בכל טמפרטורה מעל האפס המוחלט, יוצאת אינסופית. שום דבר כזה אינו קורה, והכישלון הראה שהפיזיקה הקלאסית אינה יכולה לתאר אור וחום יחד.",
    },
    {
      en: "The prediction is the [[term:rayleigh-jeans-law|Rayleigh–Jeans law]]. It treats the light inside a closed, heated box as a set of [[term:standing-wave|standing waves]], and it rests on two pieces of classical physics. The first is counting: the number of ways light can vibrate in the box grows as the square of the [[term:frequency|frequency]], because short waves can be arranged in far more patterns than long ones. The second is the [[term:equipartition-theorem|equipartition theorem]]: in equilibrium every one of those patterns, or modes, holds on average the same energy $k_{\\mathrm B}T$. Multiply a number of modes that grows without limit by an energy per mode that stays the same, and the result grows without limit.",
      he: "התחזית היא [[term:rayleigh-jeans-law|חוק ריילי–ג׳ינס]]. הוא מתייחס לאור בתוך קופסה סגורה ומחוממת כאוסף של [[term:standing-wave|גלים עומדים]], והוא נשען על שני חלקים של פיזיקה קלאסית. הראשון הוא ספירה: מספר הדרכים שבהן אור יכול לרטוט בקופסה גדל כריבוע ה[[term:frequency|תדירות]], כי אפשר לסדר גלים קצרים בהרבה יותר תבניות מאשר ארוכים. השני הוא [[term:equipartition-theorem|משפט החלוקה השווה]]: בשיווי משקל כל אחת מהתבניות האלה, או האופנים, מחזיקה בממוצע את אותה אנרגיה $k_{\\mathrm B}T$. הכפילו מספר אופנים שגדל בלי גבול באנרגיה לאופן שנשארת קבועה, והתוצאה גדלה בלי גבול.",
    },
    {
      scene: "PlanckSpectrumScene",
      caption: {
        en: "The classical prediction leaves the graph at short wavelengths. The Rayleigh–Jeans curve agrees with Planck's law far into the infrared and then climbs without limit as the wavelength shrinks. At the Sun's temperature it is about 29 times too high at 500 nm and only 1.1 times too high at 10 µm.",
        he: "התחזית הקלאסית יוצאת מהגרף באורכי גל קצרים. עקומת ריילי–ג׳ינס מסכימה עם חוק פלאנק הרחק לתוך התת־אדום ואז מטפסת בלי גבול ככל שאורך הגל מתקצר. בטמפרטורת השמש היא גבוהה מדי פי 29 בערך ב־⁦500 nm⁩ ורק פי 1.1 ב־⁦10 µm⁩.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why the classical answer is unavoidable", he: "מדוע התשובה הקלאסית בלתי נמנעת" },
      blocks: [
        {
          en: "The catastrophe is not a slip in a calculation. Each step is standard physics of 1900. Maxwell's equations fix which standing waves fit in a box: per unit volume, the number of modes with frequency between $\\nu$ and $\\nu + d\\nu$ is $8\\pi\\nu^2/c^3\\,d\\nu$, counting both polarisations, whatever the shape of the box. Statistical mechanics, which had explained the heat capacities of gases so well, gives each mode $k_{\\mathrm B}T$. The product is an energy density of $8\\pi\\nu^2 k_{\\mathrm B}T/c^3$, rising as $\\nu^2$ forever.",
          he: "הקטסטרופה אינה טעות בחישוב. כל צעד הוא פיזיקה תקנית של 1900. משוואות מקסוול קובעות אילו גלים עומדים נכנסים לקופסה: ליחידת נפח, מספר האופנים עם תדירות בין $\\nu$ ל־$\\nu + d\\nu$ הוא $8\\pi\\nu^2/c^3\\,d\\nu$, כולל שני הקיטובים, מה שלא תהיה צורת הקופסה. המכניקה הסטטיסטית, שהסבירה כל כך טוב את קיבולי החום של גזים, נותנת לכל אופן $k_{\\mathrm B}T$. המכפלה היא צפיפות אנרגיה של $8\\pi\\nu^2 k_{\\mathrm B}T/c^3$, שעולה כמו $\\nu^2$ לנצח.",
        },
        {
          en: "The consequences are absurd. Any warm body would pour its energy into ever shorter waves, ultraviolet, then X-rays, then beyond, and a cavity could never reach equilibrium with its walls. A fire would be a source of lethal radiation. Measured spectra do rise as $\\nu^2$ at low frequency, as the classical formula says, but then they peak and fall steeply to zero. The classical result is right only where $h\\nu$ is much smaller than $k_{\\mathrm B}T$, which at room temperature means wavelengths longer than about 50 µm.",
          he: "התוצאות אבסורדיות. כל גוף חמים היה שופך את האנרגיה שלו לגלים קצרים יותר ויותר, על־סגול, אחר כך קרני רנטגן, ואחר כך הלאה, וחלל לעולם לא היה מגיע לשיווי משקל עם הדפנות שלו. מדורה הייתה מקור לקרינה קטלנית. ספקטרומים נמדדים אכן עולים כמו $\\nu^2$ בתדירות נמוכה, כפי שהנוסחה הקלאסית אומרת, אבל אז הם מגיעים לשיא ויורדים בתלילות לאפס. התוצאה הקלאסית נכונה רק היכן ש־$h\\nu$ קטן בהרבה מ־$k_{\\mathrm B}T$, מה שבטמפרטורת החדר פירושו אורכי גל ארוכים מכ־⁦50 µm⁩.",
        },
      ],
    },
    {
      title: { en: "How Planck's quanta remove it", he: "איך הקוונטים של פלאנק מסלקים אותה" },
      blocks: [
        {
          en: "[[person:max-planck|Max Planck]]'s formula of 1900 avoids the catastrophe by assuming that the energy of an oscillator of frequency $\\nu$ comes only in whole multiples of $h\\nu$, where $h$ is the [[term:planck-constant|Planck constant]]. With thermal energies weighted by the Boltzmann factor, the average energy of a mode is then not $k_{\\mathrm B}T$ but $h\\nu/(e^{h\\nu/k_{\\mathrm B}T} - 1)$.",
          he: "הנוסחה של [[person:max-planck|מקס פלאנק]] מ־1900 נמנעת מהקטסטרופה בהנחה שהאנרגיה של מתנד בתדירות $\\nu$ באה רק בכפולות שלמות של $h\\nu$, כאשר $h$ הוא [[term:planck-constant|קבוע פלאנק]]. כשהאנרגיות התרמיות משוקללות בגורם בולצמן, האנרגיה הממוצעת של אופן אינה אז $k_{\\mathrm B}T$ אלא $h\\nu/(e^{h\\nu/k_{\\mathrm B}T} - 1)$.",
        },
        {
          en: "For low frequencies the steps $h\\nu$ are fine compared with $k_{\\mathrm B}T$ and the average is $k_{\\mathrm B}T$, as before. For high frequencies even one step is much larger than the thermal energy available. The mode almost never gets enough energy to climb the first rung, sits at zero almost all the time, and its average energy falls exponentially. Such modes are said to be *frozen out*. The number of modes still grows as $\\nu^2$, but the energy each holds falls faster, and the total is finite: $aT^4$ per cubic metre, with $a = 7.566 \\times 10^{-16}$ J m⁻³ K⁻⁴.",
          he: "בתדירויות נמוכות הצעדים $h\\nu$ עדינים לעומת $k_{\\mathrm B}T$ והממוצע הוא $k_{\\mathrm B}T$, כמו קודם. בתדירויות גבוהות אפילו צעד אחד גדול בהרבה מהאנרגיה התרמית הזמינה. האופן כמעט אף פעם אינו מקבל מספיק אנרגיה לטפס על השלב הראשון, יושב באפס כמעט כל הזמן, והאנרגיה הממוצעת שלו יורדת מעריכית. על אופנים כאלה אומרים שהם *קופאים*. מספר האופנים עדיין גדל כמו $\\nu^2$, אבל האנרגיה שכל אחד מחזיק יורדת מהר יותר, והסך הכולל סופי: $aT^4$ למטר מעוקב, עם $a = 7.566 \\times 10^{-16}$ J m⁻³ K⁻⁴.",
        },
        {
          scene: "ModeEnergyScene",
          caption: {
            en: "Energy per mode, and energy summed over modes, against frequency. Classically every mode holds kT and the total grows as the cube of the cutoff frequency. With Planck's energy steps the high modes are frozen out, and the total settles at aT⁴. The rungs show the allowed energies at the cutoff.",
            he: "אנרגיה לאופן, ואנרגיה מסוכמת על האופנים, כפונקציה של התדירות. באופן קלאסי כל אופן מחזיק ⁦kT⁩ והסך הכולל גדל כחזקה השלישית של תדירות הקטעון. עם צעדי האנרגיה של פלאנק האופנים הגבוהים קופאים, והסך הכולל מתייצב על ⁦aT⁴⁩. השלבים מראים את האנרגיות המותרות בקטעון.",
          },
        },
        {
          en: "The same freezing out explains other puzzles of classical physics. Equipartition also predicts that every solid has the same heat capacity per atom, at every temperature. Measured heat capacities fall towards zero in the cold, and diamond's is well below the classical value even at room temperature. In 1907 [[person:albert-einstein|Albert Einstein]] showed that quantised vibrations of the atoms explain this, and [[person:peter-debye|Peter Debye]] refined the theory in 1912. For the same reason, the vibrations of the molecules in air do not take up heat at room temperature.",
          he: "אותה הקפאה מסבירה חידות אחרות של הפיזיקה הקלאסית. החלוקה השווה חוזה גם שלכל מוצק אותו קיבול חום לאטום, בכל טמפרטורה. קיבולי חום נמדדים יורדים לעבר אפס בקור, ושל היהלום נמוך בהרבה מהערך הקלאסי אפילו בטמפרטורת החדר. ב־1907 הראה [[person:albert-einstein|אלברט איינשטיין]] שתנודות מקוונטטות של האטומים מסבירות זאת, ו[[person:peter-debye|פטר דבאי]] שכלל את התאוריה ב־1912. מאותה סיבה, התנודות של המולקולות באוויר אינן קולטות חום בטמפרטורת החדר.",
        },
      ],
    },
    {
      title: { en: "The story told backwards", he: "הסיפור מסופר לאחור" },
      blocks: [
        {
          en: "Textbooks often say that the ultraviolet catastrophe forced Planck to invent the quantum. That is not how it happened. Planck found his formula in October 1900 by fitting measurements made in Berlin, and derived it in December 1900 with an argument about entropy. He did not use equipartition and was not responding to the Rayleigh–Jeans formula. [[person:john-william-strutt-rayleigh|Lord Rayleigh]] had published the $\\nu^2 T$ law only in June 1900, and he had multiplied it by an exponential factor to suppress the high frequencies. [[person:james-jeans|James Jeans]] corrected its numerical factor in 1905.",
          he: "ספרי לימוד אומרים לעתים קרובות שהקטסטרופה העל־סגולה אילצה את פלאנק להמציא את הקוונט. לא כך זה קרה. פלאנק מצא את הנוסחה שלו באוקטובר 1900 בהתאמה למדידות שנעשו בברלין, וגזר אותה בדצמבר 1900 בטיעון על אנטרופיה. הוא לא השתמש בחלוקה שווה ולא הגיב לנוסחת ריילי–ג׳ינס. [[person:john-william-strutt-rayleigh|לורד ריילי]] פרסם את חוק $\\nu^2 T$ רק ביוני 1900, והוא הכפיל אותו בגורם מעריכי כדי לדכא את התדירויות הגבוהות. [[person:james-jeans|ג׳יימס ג׳ינס]] תיקן את הגורם המספרי שלו ב־1905.",
        },
        {
          en: "The divergence was made sharp only after Planck's law existed: by Rayleigh and Jeans, and by Einstein, who in 1905 showed that classical physics leads unavoidably to the Rayleigh–Jeans law. The name came later still. Paul Ehrenfest coined the phrase, as the Rayleigh–Jeans catastrophe in the ultraviolet, in a paper of 1911. The catastrophe is the clearest way to see why classical physics fails; it is a reconstruction, not the route that history took. The full account is on the topic page [[/quantum/black-body-radiation|black-body radiation]].",
          he: "ההתבדרות חודדה רק אחרי שחוק פלאנק כבר היה קיים: על ידי ריילי וג׳ינס, ועל ידי איינשטיין, שב־1905 הראה שהפיזיקה הקלאסית מובילה בהכרח לחוק ריילי–ג׳ינס. השם הגיע עוד מאוחר יותר. פאול ארנפסט טבע את הביטוי, כקטסטרופת ריילי–ג׳ינס בעל־סגול, במאמר מ־1911. הקטסטרופה היא הדרך הברורה ביותר לראות מדוע הפיזיקה הקלאסית נכשלת; זהו שחזור, לא הדרך שההיסטוריה הלכה בה. התיאור המלא נמצא בפרק [[/quantum/black-body-radiation|קרינת גוף שחור]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "u(\\nu,T)\\,d\\nu = \\frac{8\\pi\\nu^2}{c^3}\\,k_{\\mathrm B}T\\,d\\nu",
      text: {
        en: "The Rayleigh–Jeans law: the number of modes per unit volume in dν, times kT for each. It grows without limit as the frequency ν rises.",
        he: "חוק ריילי–ג׳ינס: מספר האופנים ליחידת נפח ב־⁦dν⁩, כפול ⁦kT⁩ לכל אחד. הוא גדל בלי גבול ככל שהתדירות ⁦ν⁩ עולה.",
      },
      topic: BBR,
    },
    {
      tex: "\\int_0^{\\nu_{\\text{cut}}} \\frac{8\\pi\\nu^2}{c^3}\\,k_{\\mathrm B}T\\,d\\nu = \\frac{8\\pi k_{\\mathrm B}T\\,\\nu_{\\text{cut}}^3}{3c^3} \\;\\xrightarrow{\\;\\nu_{\\text{cut}}\\to\\infty\\;}\\; \\infty",
      text: {
        en: "The classical energy per cubic metre in all modes below a cutoff frequency. Doubling the cutoff multiplies it by eight; with no cutoff it is infinite.",
        he: "האנרגיה הקלאסית למטר מעוקב בכל האופנים מתחת לתדירות קטעון. הכפלת הקטעון מכפילה אותה פי שמונה; בלי קטעון היא אינסופית.",
      },
      topic: BBR,
    },
    {
      tex: "\\langle E\\rangle = \\frac{h\\nu}{e^{h\\nu/k_{\\mathrm B}T} - 1}",
      text: {
        en: "Planck's average energy of a mode whose energy comes in steps of hν. It equals kT when hν ≪ kT and falls exponentially when hν ≫ kT.",
        he: "האנרגיה הממוצעת של פלאנק לאופן שהאנרגיה שלו באה בצעדים של ⁦hν⁩. היא שווה ל־⁦kT⁩ כש־⁦hν ≪ kT⁩ ויורדת מעריכית כש־⁦hν ≫ kT⁩.",
      },
      topic: BBR,
    },
    {
      tex: "u = \\int_0^\\infty \\frac{8\\pi h\\nu^3}{c^3}\\,\\frac{d\\nu}{e^{h\\nu/k_{\\mathrm B}T}-1} = aT^4,\\qquad a = \\frac{4\\sigma}{c}",
      text: {
        en: "With Planck's average energy the total is finite. a = 7.566 × 10⁻¹⁶ J m⁻³ K⁻⁴; at room temperature a cubic metre of cavity holds about 6 µJ of radiation.",
        he: "עם האנרגיה הממוצעת של פלאנק הסך הכולל סופי. ⁦a = 7.566 × 10⁻¹⁶ J m⁻³ K⁻⁴⁩; בטמפרטורת החדר מטר מעוקב של חלל מחזיק כ־⁦6 µJ⁩ של קרינה.",
      },
      topic: BBR,
    },
  ],
  table: {
    title: { en: "How far classical physics goes wrong", he: "עד כמה הפיזיקה הקלאסית טועה" },
    intro: {
      en: "The average energy of one mode in units of kT, and the ratio of the Rayleigh–Jeans prediction to Planck's law, at several values of hν/kT. The last column gives the wavelength where each value applies for a black body at 5772 K, the surface of the Sun. Computed from the formulas.",
      he: "האנרגיה הממוצעת של אופן אחד ביחידות של ⁦kT⁩, והיחס בין התחזית של ריילי–ג׳ינס לחוק פלאנק, בכמה ערכים של ⁦hν/kT⁩. העמודה האחרונה נותנת את אורך הגל שבו כל ערך חל לגוף שחור ב־⁦5772 K⁩, פני השמש. מחושב מהנוסחאות.",
    },
    header: [
      { en: "hν / kT", he: "⁦hν / kT⁩" },
      { en: "Mean energy per mode, in kT", he: "אנרגיה ממוצעת לאופן, ב־⁦kT⁩" },
      { en: "Rayleigh–Jeans ÷ Planck", he: "ריילי–ג׳ינס ÷ פלאנק" },
      { en: "Wavelength at 5772 K", he: "אורך גל ב־⁦5772 K⁩" },
    ],
    rows: [
      ["0.1", "0.951", "1.05", "24.9 µm"],
      ["0.5", "0.771", "1.30", "4.99 µm"],
      ["1", "0.582", "1.72", "2.49 µm"],
      ["2", "0.313", "3.19", "1.25 µm"],
      ["5", "0.0339", "29.5", "499 nm"],
      ["10", "0.000454", "2200", "249 nm"],
      ["20", "4.1 × 10⁻⁸", "2.4 × 10⁷", "125 nm"],
    ],
  },
  timeline: [
    {
      year: "1900",
      title: { en: "Rayleigh's ν²T law", he: "חוק ⁦ν²T⁩ של ריילי" },
      text: {
        en: "In June [[person:john-william-strutt-rayleigh|Lord Rayleigh]] applies equipartition to the modes of a cavity, and damps the result at high frequency with an exponential factor he cannot justify.",
        he: "ביוני [[person:john-william-strutt-rayleigh|לורד ריילי]] מחיל חלוקה שווה על האופנים של חלל, ומרסן את התוצאה בתדירות גבוהה בגורם מעריכי שאינו יכול להצדיק.",
      },
    },
    {
      year: "1900",
      title: { en: "Planck's formula", he: "הנוסחה של פלאנק" },
      text: {
        en: "In October and December [[person:max-planck|Max Planck]] finds and derives the black-body spectrum. His energy elements hν keep the high frequencies finite, though that was not his aim.",
        he: "באוקטובר ובדצמבר [[person:max-planck|מקס פלאנק]] מוצא וגוזר את ספקטרום הגוף השחור. יסודות האנרגיה שלו ⁦hν⁩ שומרים את התדירויות הגבוהות סופיות, אף שזו לא הייתה מטרתו.",
      },
    },
    {
      year: "1905",
      title: { en: "The classical law completed", he: "החוק הקלאסי מושלם" },
      text: {
        en: "[[person:james-jeans|James Jeans]] corrects Rayleigh's factor of eight. [[person:albert-einstein|Albert Einstein]] derives the same law and stresses that classical physics gives it unavoidably.",
        he: "[[person:james-jeans|ג׳יימס ג׳ינס]] מתקן את גורם השמונה של ריילי. [[person:albert-einstein|אלברט איינשטיין]] גוזר את אותו חוק ומדגיש שהפיזיקה הקלאסית נותנת אותו בהכרח.",
      },
    },
    {
      year: "1907",
      title: { en: "Frozen vibrations in solids", he: "תנודות קפואות במוצקים" },
      text: {
        en: "Einstein applies energy quanta to the vibrations of atoms and explains why the heat capacity of solids falls at low temperature.",
        he: "איינשטיין מחיל קוונטי אנרגיה על התנודות של אטומים ומסביר מדוע קיבול החום של מוצקים יורד בטמפרטורה נמוכה.",
      },
    },
    {
      year: "1911",
      title: { en: "A name for the failure", he: "שם לכישלון" },
      text: {
        en: "Paul Ehrenfest, in a paper in *Annalen der Physik*, calls it the Rayleigh–Jeans catastrophe in the ultraviolet.",
        he: "פאול ארנפסט, במאמר ב־*Annalen der Physik*, קורא לה קטסטרופת ריילי–ג׳ינס בעל־סגול.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the ultraviolet catastrophe in simple terms?", he: "מהי הקטסטרופה העל־סגולה במילים פשוטות?" },
      answer: {
        en: "Classical physics said that a hot object should give off more and more energy at shorter and shorter wavelengths, without limit. Real objects do not: their radiation peaks and then falls off.",
        he: "הפיזיקה הקלאסית אמרה שעצם חם אמור לפלוט יותר ויותר אנרגיה באורכי גל קצרים יותר ויותר, בלי גבול. עצמים אמיתיים אינם עושים זאת: הקרינה שלהם מגיעה לשיא ואז יורדת.",
      },
    },
    {
      question: { en: "Why is it called ultraviolet?", he: "מדוע היא נקראת על־סגולה?" },
      answer: {
        en: "Because the classical prediction goes wrong at short wavelengths, beyond violet light. For bodies near everyday temperatures the error actually begins in the infrared; ultraviolet is where it becomes dramatic.",
        he: "כי התחזית הקלאסית משתבשת באורכי גל קצרים, מעבר לאור הסגול. לגופים בטמפרטורות יומיומיות הטעות מתחילה בעצם בתת־אדום; העל־סגול הוא המקום שבו היא נעשית דרמטית.",
      },
    },
    {
      question: { en: "How did Planck solve the ultraviolet catastrophe?", he: "איך פלאנק פתר את הקטסטרופה העל־סגולה?" },
      answer: {
        en: "By letting energy come only in steps of hν. A high-frequency mode would need a large step to be excited at all, so at ordinary temperatures it holds almost nothing, and the total energy is finite.",
        he: "בכך שאפשר לאנרגיה לבוא רק בצעדים של ⁦hν⁩. אופן בתדירות גבוהה היה צריך צעד גדול כדי להתעורר בכלל, ולכן בטמפרטורות רגילות הוא מחזיק כמעט כלום, והאנרגיה הכוללת סופית.",
      },
    },
    {
      question: { en: "Did the ultraviolet catastrophe lead Planck to quantum theory?", he: "האם הקטסטרופה העל־סגולה הובילה את פלאנק לתורת הקוונטים?" },
      answer: {
        en: "No. Planck found his law in 1900 by fitting measurements, and was not trying to avoid an infinity. The catastrophe was made clear around 1905 and named by Ehrenfest in 1911.",
        he: "לא. פלאנק מצא את החוק שלו ב־1900 בהתאמה למדידות, ולא ניסה להימנע מאינסוף. הקטסטרופה הובהרה בסביבות 1905 וקיבלה את שמה מארנפסט ב־1911.",
      },
    },
  ],
  related: [
    "rayleigh-jeans-law",
    "planck-radiation-law",
    "equipartition-theorem",
    "black-body",
    "planck-constant",
    "standing-wave",
    "boltzmann-constant",
    "photon",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation",
      label: { en: "Blackbody radiation and Planck's hypothesis", he: "קרינת גוף שחור וההשערה של פלאנק" },
      publisher: "OpenStax",
    },
    {
      url: "https://doi.org/10.1002/andp.19113411106",
      label: { en: "Ehrenfest (1911), the paper that named the catastrophe (in German)", he: "ארנפסט (1911), המאמר שנתן לקטסטרופה את שמה (בגרמנית)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://arxiv.org/abs/2402.03405",
      label: { en: "Bomark and Renstrøm, The ultraviolet myth: why the textbook story is backwards", he: "בומרק ורנסטרום, המיתוס העל־סגול: מדוע סיפור ספרי הלימוד הפוך" },
      publisher: "arXiv",
    },
    {
      url: "https://einsteinpapers.press.princeton.edu/vol3-doc/22",
      label: { en: "Editorial note in Einstein's collected papers on the Rayleigh–Jeans catastrophe", he: "הערת העורכים בכתבי איינשטיין על קטסטרופת ריילי–ג׳ינס" },
      publisher: "Princeton University Press",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ultraviolet_catastrophe",
      label: { en: "Ultraviolet catastrophe, with the history of the name", he: "הקטסטרופה העל־סגולה, עם ההיסטוריה של השם" },
      publisher: "Wikipedia",
    },
  ],
};
