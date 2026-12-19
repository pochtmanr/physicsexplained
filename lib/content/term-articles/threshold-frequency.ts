import type { TermArticle } from "./types";

export const thresholdFrequency: TermArticle = {
  seo: {
    title: {
      en: "Threshold Frequency: Definition, Formula ν₀ = φ/h",
      he: "תדירות סף: הגדרה ונוסחה ⁦ν₀ = φ/h⁩",
    },
    description: {
      en: "What the threshold frequency is, why light below it frees no electrons however bright, how to find it from the work function, and values for metals.",
      he: "מהי תדירות הסף, מדוע אור מתחתיה אינו משחרר אלקטרונים בהיר ככל שיהיה, איך מוצאים אותה מפונקציית העבודה, וערכים למתכות.",
    },
  },
  definition: [
    {
      en: "The threshold frequency $\\nu_0$ of a surface is the lowest frequency of light that can free electrons from it. Below $\\nu_0$ no electrons come out, however bright the light and however long it shines; above it, emission starts at once.",
      he: "תדירות הסף $\\nu_0$ של משטח היא התדירות הנמוכה ביותר של אור שיכולה לשחרר ממנו אלקטרונים. מתחת ל־$\\nu_0$ לא יוצאים אלקטרונים, בהיר ככל שיהיה האור וארוך ככל שיאיר; מעליה הפליטה מתחילה מיד.",
    },
    {
      en: "It is set by the [[term:work-function|work function]] $\\varphi$: $\\nu_0 = \\varphi/h$, where $h$ is the [[term:planck-constant|Planck constant]]. The matching threshold wavelength is $\\lambda_0 = hc/\\varphi$, the longest wavelength that still works. For sodium, with $\\varphi = 2.75$ eV, $\\nu_0 = 6.65 \\times 10^{14}$ Hz and $\\lambda_0 = 451$ nm.",
      he: "היא נקבעת לפי [[term:work-function|פונקציית העבודה]] $\\varphi$: ‏$\\nu_0 = \\varphi/h$, כאשר $h$ הוא [[term:planck-constant|קבוע פלאנק]]. אורך גל הסף המתאים הוא $\\lambda_0 = hc/\\varphi$, אורך הגל הארוך ביותר שעדיין עובד. לנתרן, עם $\\varphi = 2.75$ eV, ‏$\\nu_0 = 6.65 \\times 10^{14}$ Hz ו־$\\lambda_0 = 451$ nm.",
    },
    {
      scene: "PhotoelectricBenchScene",
      caption: {
        en: "Below the threshold, no intensity frees a single electron. Choose sodium and set ν to 5.5 × 10¹⁴ Hz, then raise the intensity to 100 %: nothing comes out. Switch to caesium, whose threshold is lower, and electrons appear at once. The dashed mark on the frequency strip shows the threshold of the chosen metal.",
        he: "מתחת לסף, שום עוצמה אינה משחררת אפילו אלקטרון אחד. בחרו בנתרן וכוונו את ⁦ν⁩ ל־⁦5.5 × 10¹⁴ Hz⁩, ואז העלו את העוצמה ל־100%: שום דבר לא יוצא. עברו לצזיום, שהסף שלו נמוך יותר, ואלקטרונים מופיעים מיד. הסימן המקווקו ברצועת התדירות מראה את הסף של המתכת שנבחרה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why a threshold exists", he: "מדוע יש סף" },
      blocks: [
        {
          en: "Light gives up its energy in [[term:photon|photons]], each worth $h\\nu$, and each photon is absorbed whole by one electron. To leave the surface the electron needs at least $\\varphi$. If one photon carries less, the electron cannot escape, and a second photon does not help: by the time it arrives, the first one's energy has already been shared out as heat.",
          he: "אור מוסר את האנרגיה שלו ב[[term:photon|פוטונים]], כל אחד בשווי $h\\nu$, וכל פוטון נבלע בשלמותו על ידי אלקטרון אחד. כדי לעזוב את המשטח האלקטרון צריך לפחות $\\varphi$. אם פוטון אחד נושא פחות, האלקטרון אינו יכול להימלט, ופוטון שני אינו עוזר: עד שהוא מגיע, האנרגיה של הראשון כבר התפזרה כחום.",
        },
        {
          en: "So the condition for emission is about each photon, not about the beam: $h\\nu \\ge \\varphi$. A million times more photons below threshold free a million times more nothing. Above it, the fastest electrons leave with the surplus, $K_{\\max} = h(\\nu - \\nu_0)$.",
          he: "לכן תנאי הפליטה הוא על כל פוטון, לא על האלומה: $h\\nu \\ge \\varphi$. פי מיליון פוטונים מתחת לסף משחררים פי מיליון כלום. מעליו, האלקטרונים המהירים ביותר יוצאים עם העודף, $K_{\\max} = h(\\nu - \\nu_0)$.",
        },
        {
          en: "To classical physics this was the most baffling feature of the [[term:photoelectric-effect|photoelectric effect]]. A wave delivers energy continuously, in proportion to its intensity. Make it bright enough, or wait long enough, and any frequency should do. None does.",
          he: "לפיזיקה הקלאסית זו הייתה התכונה המבלבלת ביותר של [[term:photoelectric-effect|האפקט הפוטואלקטרי]]. גל מוסר אנרגיה ברציפות, ביחס לעוצמתו. הפכו אותו לבהיר מספיק, או חכו מספיק זמן, וכל תדירות אמורה להספיק. אף אחת לא מספיקה.",
        },
      ],
    },
    {
      title: { en: "Finding it on a graph", he: "למצוא אותה בגרף" },
      blocks: [
        {
          en: "Nobody measures the threshold by creeping towards it, because the current near threshold is tiny. [[person:robert-millikan|Millikan]]'s way is to measure the [[term:stopping-voltage|stopping voltage]] well above threshold at several frequencies, draw the straight line through the points and see where it meets the frequency axis.",
          he: "איש אינו מודד את הסף בזחילה לעברו, כי הזרם ליד הסף זעיר. הדרך של [[person:robert-millikan|מיליקן]] היא למדוד את [[term:stopping-voltage|מתח העצירה]] הרבה מעל הסף בכמה תדירויות, להעביר קו ישר דרך הנקודות ולראות היכן הוא פוגש את ציר התדירות.",
        },
        {
          scene: "StoppingVoltageScene",
          caption: {
            en: "Each line meets the frequency axis at its metal's threshold. Below that point there is no line, because there is no current to stop. Select zinc: its threshold is 8.78 × 10¹⁴ Hz, or 342 nm, already in the ultraviolet. The lines are parallel, so the thresholds are as far apart as the work functions divided by h.",
            he: "כל קו פוגש את ציר התדירות בסף של המתכת שלו. מתחת לנקודה הזאת אין קו, כי אין זרם לעצור. בחרו באבץ: הסף שלו ⁦8.78 × 10¹⁴ Hz⁩, או ⁦342 nm⁩, כבר בעל־סגול. הקווים מקבילים, ולכן הספים מרוחקים זה מזה כהפרש בין פונקציות העבודה חלקי ⁦h⁩.",
          },
        },
        {
          en: "The same graph shows why the threshold and the work function are one quantity seen two ways: the line reaches zero at $\\nu_0$ and, extended back, reaches $-\\varphi/e$ at zero frequency. The slope between the two points is $h/e$. The [[/quantum/the-photoelectric-effect|photoelectric effect topic]] goes through the experiment.",
          he: "אותו גרף מראה מדוע הסף ופונקציית העבודה הם גודל אחד הנראה בשתי דרכים: הקו מגיע לאפס ב־$\\nu_0$ ובהמשכה לאחור מגיע ל־$-\\varphi/e$ בתדירות אפס. השיפוע בין שתי הנקודות הוא $h/e$. [[/quantum/the-photoelectric-effect|פרק האפקט הפוטואלקטרי]] עובר על הניסוי.",
        },
      ],
    },
    {
      title: { en: "Visible light, ultraviolet light", he: "אור נראה, אור על־סגול" },
      blocks: [
        {
          en: "Visible light spans about 4.0 to 7.9 × 10¹⁴ Hz, or 1.65 to 3.26 eV per photon. Metals whose work function is below about 3 eV, the alkali metals, respond to visible light; caesium responds to everything shorter than 579 nm. Zinc, copper and most other metals need ultraviolet. That is why [[person:heinrich-hertz|Hertz]] and Hallwachs, working with metal spark gaps and zinc plates, needed ultraviolet light to see the effect at all.",
          he: "אור נראה משתרע בערך על ⁦4.0⁩ עד ⁦7.9 × 10¹⁴ Hz⁩, או ⁦1.65⁩ עד ⁦3.26 eV⁩ לפוטון. מתכות שפונקציית העבודה שלהן מתחת לכ־⁦3 eV⁩, המתכות האלקליות, מגיבות לאור נראה; צזיום מגיב לכל מה שקצר מ־⁦579 nm⁩. אבץ, נחושת ורוב המתכות האחרות צריכות על־סגול. לכן [[person:heinrich-hertz|הרץ]] והלוואקס, שעבדו עם מרווחי ניצוץ ממתכת ולוחות אבץ, נזקקו לאור על־סגול כדי לראות את האפקט בכלל.",
        },
        {
          en: "The thresholds are why light detectors use alkali photocathodes, and why a clean copper plate in sunlight frees almost no electrons: the ozone layer absorbs nearly all sunlight shorter than about 300 nm, and copper needs shorter than 267 nm.",
          he: "הספים הם הסיבה שגלאי אור משתמשים בפוטוקתודות אלקליות, והסיבה שלוח נחושת נקי באור השמש כמעט אינו משחרר אלקטרונים: שכבת האוזון בולעת כמעט את כל אור השמש הקצר מכ־⁦300 nm⁩, ונחושת צריכה קצר מ־⁦267 nm⁩.",
        },
      ],
    },
    {
      title: { en: "When the threshold blurs", he: "כשהסף מיטשטש" },
      blocks: [
        {
          en: "**Temperature.** The sharp threshold belongs to an ideal metal at absolute zero, where no electron sits above the Fermi level. At room temperature a few do, and they can be freed by photons slightly below $\\nu_0$. The current near threshold therefore fades away instead of stopping dead. In 1931 Ralph Fowler showed how to fit this tail and recover the true threshold from it.",
          he: "**טמפרטורה.** הסף החד שייך למתכת אידאלית באפס המוחלט, שבה אף אלקטרון אינו נמצא מעל רמת פרמי. בטמפרטורת החדר כמה כן נמצאים, ואפשר לשחרר אותם בפוטונים מעט מתחת ל־$\\nu_0$. לכן הזרם ליד הסף דועך במקום להיעצר בבת אחת. ב־1931 הראה ראלף פאולר איך להתאים את הזנב הזה ולשחזר ממנו את הסף האמיתי.",
        },
        {
          en: "**Intense lasers.** With the huge photon densities of a focused laser pulse, one electron can absorb two or more photons almost at once. Their energies add, and electrons leave with light below the one-photon threshold. This *multiphoton photoemission* was first seen in sodium in 1964. It does not break Einstein's rule; it is the rare case in which two photons reach one electron together.",
          he: "**לייזרים עזים.** בצפיפויות הפוטונים העצומות של פולס לייזר ממוקד, אלקטרון אחד יכול לבלוע שני פוטונים או יותר כמעט בבת אחת. האנרגיות שלהם מצטרפות, ואלקטרונים יוצאים באור שמתחת לסף של פוטון אחד. *פליטה פוטואלקטרית רב־פוטונית* זו נצפתה לראשונה בנתרן ב־1964. היא אינה שוברת את הכלל של איינשטיין; זה המקרה הנדיר שבו שני פוטונים מגיעים יחד לאלקטרון אחד.",
        },
        {
          en: "Neither effect could be seen with the lamps available before the laser, which is why the threshold looked perfectly sharp to Lenard and Millikan.",
          he: "אף אחד מהאפקטים לא נראה במנורות שהיו זמינות לפני הלייזר, ולכן הסף נראה חד לחלוטין ללנארד ולמיליקן.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\nu_0 = \\frac{\\varphi}{h}",
      text: {
        en: "Threshold frequency from the work function φ. With φ in eV, ν₀ is about φ × 2.418 × 10¹⁴ Hz.",
        he: "תדירות הסף מתוך פונקציית העבודה ⁦φ⁩. עם ⁦φ⁩ ב־⁦eV⁩, ‏⁦ν₀⁩ היא בערך ⁦φ × 2.418 × 10¹⁴ Hz⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "\\lambda_0 = \\frac{c}{\\nu_0} = \\frac{hc}{\\varphi}",
      text: {
        en: "Threshold wavelength: the longest wavelength that frees electrons. λ₀ in nm is 1239.84 divided by φ in eV.",
        he: "אורך גל הסף: אורך הגל הארוך ביותר שמשחרר אלקטרונים. ⁦λ₀⁩ ב־⁦nm⁩ הוא 1239.84 חלקי ⁦φ⁩ ב־⁦eV⁩.",
      },
    },
    {
      tex: "K_{\\max} = h\\,(\\nu - \\nu_0) \\quad (\\nu > \\nu_0)",
      text: {
        en: "Above threshold, the fastest electrons carry the photon's surplus over the threshold energy.",
        he: "מעל הסף, האלקטרונים המהירים ביותר נושאים את העודף של הפוטון מעל אנרגיית הסף.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "n\\,h\\nu \\ge \\varphi",
      text: {
        en: "Multiphoton emission: with very intense light, n photons absorbed together can free an electron that one could not.",
        he: "פליטה רב־פוטונית: באור עז מאוד, ⁦n⁩ פוטונים שנבלעים יחד יכולים לשחרר אלקטרון שפוטון אחד לא יכול.",
      },
    },
  ],
  table: {
    title: { en: "Thresholds of five metals", he: "הספים של חמש מתכות" },
    intro: {
      en: "ν₀ = φ/h and λ₀ = hc/φ from CRC work functions for clean polycrystalline surfaces. The threshold of a real surface can differ by tenths of an eV, a few percent in frequency.",
      he: "⁦ν₀ = φ/h⁩ ו־⁦λ₀ = hc/φ⁩ מתוך פונקציות העבודה של CRC למשטחים רב־גבישיים נקיים. הסף של משטח אמיתי יכול לסטות בעשיריות של ⁦eV⁩, כמה אחוזים בתדירות.",
    },
    header: [
      { en: "Metal", he: "מתכת" },
      { en: "Work function", he: "פונקציית עבודה" },
      { en: "ν₀ (10¹⁴ Hz)", he: "⁦ν₀ (10¹⁴ Hz)⁩" },
      { en: "λ₀", he: "⁦λ₀⁩" },
      { en: "Where λ₀ falls", he: "היכן נופל ⁦λ₀⁩" },
    ],
    rows: [
      [{ en: "Caesium", he: "צזיום" }, "2.14 eV", "5.17", "579 nm", { en: "Visible", he: "נראה" }],
      [{ en: "Potassium", he: "אשלגן" }, "2.30 eV", "5.56", "539 nm", { en: "Visible", he: "נראה" }],
      [{ en: "Sodium", he: "נתרן" }, "2.75 eV", "6.65", "451 nm", { en: "Visible", he: "נראה" }],
      [{ en: "Zinc", he: "אבץ" }, "3.63 eV", "8.78", "342 nm", { en: "Near ultraviolet", he: "על־סגול קרוב" }],
      [{ en: "Copper", he: "נחושת" }, "4.65 eV", "11.24", "267 nm", { en: "Ultraviolet", he: "על־סגול" }],
    ],
  },
  timeline: [
    {
      year: "1887",
      title: { en: "Only ultraviolet works", he: "רק על־סגול עובד" },
      text: {
        en: "[[person:heinrich-hertz|Hertz]] finds that ultraviolet light helps sparks jump; glass, which blocks ultraviolet, stops the effect.",
        he: "[[person:heinrich-hertz|הרץ]] מוצא שאור על־סגול עוזר לניצוצות לקפוץ; זכוכית, שחוסמת על־סגול, עוצרת את האפקט.",
      },
    },
    {
      year: "1902",
      title: { en: "Colour, not brightness", he: "צבע, לא בהירות" },
      text: {
        en: "[[person:philipp-lenard|Lenard]] finds that the electrons' energy depends on the kind of light rather than its intensity.",
        he: "[[person:philipp-lenard|לנארד]] מוצא שהאנרגיה של האלקטרונים תלויה בסוג האור ולא בעוצמתו.",
      },
    },
    {
      year: "1905",
      title: { en: "A definite threshold", he: "סף מוגדר" },
      text: {
        en: "[[person:albert-einstein|Einstein]]'s light quanta predict a threshold ν₀ for every surface, below which no electrons leave.",
        he: "קוונטי האור של [[person:albert-einstein|איינשטיין]] חוזים סף ⁦ν₀⁩ לכל משטח, שמתחתיו אלקטרונים אינם יוצאים.",
      },
    },
    {
      year: "1916",
      title: { en: "Thresholds by extrapolation", he: "ספים בהחצנה" },
      text: {
        en: "[[person:robert-millikan|Millikan]] locates the thresholds of the alkali metals by extending his stopping-voltage lines to zero.",
        he: "[[person:robert-millikan|מיליקן]] מאתר את הספים של המתכות האלקליות בהמשכת קווי מתח העצירה שלו עד לאפס.",
      },
    },
    {
      year: "1931",
      title: { en: "The tail explained", he: "הזנב מוסבר" },
      text: {
        en: "Ralph Fowler shows how the temperature of the metal softens the threshold, and how to read the true threshold from the shape of the curve.",
        he: "ראלף פאולר מראה כיצד הטמפרטורה של המתכת מרככת את הסף, וכיצד לקרוא את הסף האמיתי מצורת העקומה.",
      },
    },
    {
      year: "1964",
      title: { en: "Below the threshold", he: "מתחת לסף" },
      text: {
        en: "Malvin Teich, J. M. Schroeer and George Wolga free electrons from sodium with infrared laser light, two photons per electron.",
        he: "מלווין טייך, ג׳ מ׳ שרואר וג׳ורג׳ וולגה משחררים אלקטרונים מנתרן באור לייזר תת־אדום, שני פוטונים לכל אלקטרון.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What happens if light is below the threshold frequency?", he: "מה קורה אם האור מתחת לתדירות הסף?" },
      answer: {
        en: "No electrons are emitted, however bright the light is or however long it shines. Each photon has too little energy to free an electron, and photons do not add up their energy (except in very intense laser pulses).",
        he: "לא נפלטים אלקטרונים, בהיר ככל שיהיה האור וארוך ככל שיאיר. לכל פוטון יש אנרגיה קטנה מדי לשחרור אלקטרון, ופוטונים אינם מחברים את האנרגיה שלהם (חוץ מאשר בפולסים של לייזר עז מאוד).",
      },
    },
    {
      question: { en: "How do you calculate the threshold frequency?", he: "איך מחשבים את תדירות הסף?" },
      answer: {
        en: "Divide the work function by Planck's constant: ν₀ = φ/h. With φ in joules and h = 6.626 × 10⁻³⁴ J·s you get hertz. For φ = 2.75 eV = 4.41 × 10⁻¹⁹ J, ν₀ = 6.65 × 10¹⁴ Hz.",
        he: "מחלקים את פונקציית העבודה בקבוע פלאנק: ⁦ν₀ = φ/h⁩. עם ⁦φ⁩ בג׳אול ו־⁦h = 6.626 × 10⁻³⁴ J·s⁩ מקבלים הרץ. עבור ⁦φ = 2.75 eV = 4.41 × 10⁻¹⁹ J⁩, ‏⁦ν₀ = 6.65 × 10¹⁴ Hz⁩.",
      },
    },
    {
      question: { en: "Is threshold frequency the same for all metals?", he: "האם תדירות הסף זהה לכל המתכות?" },
      answer: {
        en: "No. It is set by the work function, which differs from metal to metal and even between surfaces of the same metal. Caesium's threshold is in the visible, copper's in the ultraviolet.",
        he: "לא. היא נקבעת לפי פונקציית העבודה, שנבדלת ממתכת למתכת ואפילו בין משטחים של אותה מתכת. הסף של צזיום בתחום הנראה, של נחושת בעל־סגול.",
      },
    },
    {
      question: { en: "What is the difference between threshold frequency and threshold wavelength?", he: "מה ההבדל בין תדירות סף לאורך גל סף?" },
      answer: {
        en: "They describe the same limit. The threshold frequency is the lowest frequency that works; the threshold wavelength λ₀ = c/ν₀ is the longest wavelength that works.",
        he: "הם מתארים את אותו גבול. תדירות הסף היא התדירות הנמוכה ביותר שעובדת; אורך גל הסף ⁦λ₀ = c/ν₀⁩ הוא אורך הגל הארוך ביותר שעובד.",
      },
    },
  ],
  related: [
    "work-function",
    "photoelectric-effect",
    "stopping-voltage",
    "photon",
    "planck-constant",
    "frequency",
  ],
  links: [
    {
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.7.355",
      label: { en: "Millikan: a direct photoelectric determination of Planck's h (1916)", he: "מיליקן: קביעה פוטואלקטרית ישירה של ה־h של פלאנק (1916)" },
      publisher: "Physical Review",
    },
    {
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.38.45",
      label: { en: "Fowler: photoelectric sensitivity curves at various temperatures (1931)", he: "פאולר: עקומות רגישות פוטואלקטרית בטמפרטורות שונות (1931)" },
      publisher: "Physical Review",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.13.611",
      label: { en: "Teich, Schroeer and Wolga: two-photon photoemission from sodium (1964)", he: "טייך, שרואר ו־וולגה: פליטה פוטואלקטרית דו־פוטונית מנתרן (1964)" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/",
      label: { en: "Albert Einstein, Nobel Prize in Physics 1921", he: "אלברט איינשטיין, פרס נובל לפיזיקה 1921" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
      label: { en: "The photoelectric effect and the cutoff frequency", he: "האפקט הפוטואלקטרי ותדירות הקטעון" },
      publisher: "OpenStax",
    },
  ],
};
