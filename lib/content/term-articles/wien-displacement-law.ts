import type { TermArticle } from "./types";

const BBR = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;

export const wienDisplacementLaw: TermArticle = {
  seo: {
    title: {
      en: "Wien's Displacement Law: Peak Wavelength and Temperature",
      he: "חוק ההעתקה של וין: אורך גל השיא והטמפרטורה",
    },
    description: {
      en: "Wien's law λ_max = b/T: the hotter a body, the shorter the wavelength it radiates most. The constant, examples from skin to stars, and the frequency peak.",
      he: "חוק וין ⁦λ_max = b/T⁩: ככל שגוף חם יותר, אורך הגל שהוא קורן בו הכי הרבה קצר יותר. הקבוע, דוגמאות מהעור ועד הכוכבים, והשיא בתדירות.",
    },
  },
  definition: [
    {
      en: "Wien's displacement law says that the wavelength at which a [[term:black-body|black body]] radiates most strongly is inversely proportional to its absolute [[term:temperature|temperature]]: $\\lambda_{\\max} = b/T$, with $b = 2.897771955 \\times 10^{-3}$ m·K. Double the temperature and the peak moves to half the wavelength.",
      he: "חוק ההעתקה של וין אומר שאורך הגל שבו [[term:black-body|גוף שחור]] קורן בחוזקה הרבה ביותר יחסי הפוך ל[[term:temperature|טמפרטורה]] המוחלטת שלו: $\\lambda_{\\max} = b/T$, עם $b = 2.897771955 \\times 10^{-3}$ m·K. הכפילו את הטמפרטורה והשיא זז לחצי אורך הגל.",
    },
    {
      en: "A body at room temperature, about 300 K, peaks near 9.7 µm, deep in the infrared. A lamp filament at 2800 K peaks near 1.0 µm, still just outside the visible band. The surface of the Sun, at 5772 K, peaks at 502 nm, in the middle of what the eye can see. The cosmic microwave background, at 2.725 K, peaks at 1.06 mm. *Displacement* refers to the way the whole spectrum shifts along the wavelength axis as the temperature changes.",
      he: "גוף בטמפרטורת החדר, כ־⁦300 K⁩, מגיע לשיא ליד ⁦9.7 µm⁩, עמוק בתת־אדום. חוט להט של נורה ב־⁦2800 K⁩ מגיע לשיא ליד ⁦1.0 µm⁩, עדיין ממש מחוץ לפס הנראה. פני השמש, ב־⁦5772 K⁩, מגיעים לשיא ב־⁦502 nm⁩, באמצע מה שהעין יכולה לראות. קרינת הרקע הקוסמית, ב־⁦2.725 K⁩, מגיעה לשיא ב־⁦1.06 mm⁩. *העתקה* מתייחסת לאופן שבו כל הספקטרום זז לאורך ציר אורך הגל כשהטמפרטורה משתנה.",
    },
    {
      scene: "PlanckSpectrumScene",
      caption: {
        en: "The peak of the black-body spectrum moves as the temperature changes. The dot and the dashed line mark λ_max = b/T. Slide from the Sun's 5780 K down to 3000 K and the peak moves from 501 nm to about 966 nm; at 300 K it is at 9.66 µm, ten times farther out.",
        he: "השיא של ספקטרום הגוף השחור זז כשהטמפרטורה משתנה. הנקודה והקו המקווקו מסמנים ⁦λ_max = b/T⁩. החליקו מ־⁦5780 K⁩ של השמש למטה ל־⁦3000 K⁩ והשיא זז מ־⁦501 nm⁩ לכ־⁦966 nm⁩; ב־⁦300 K⁩ הוא ב־⁦9.66 µm⁩, רחוק פי עשרה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Reading temperature from light", he: "לקרוא טמפרטורה מאור" },
      blocks: [
        {
          en: "Turned around, the law is a thermometer that works at a distance: $T = b/\\lambda_{\\max}$. Find where the spectrum of a glowing object is brightest and you have its temperature. Astronomers use it for stars, whose spectra are close to black-body curves; industrial pyrometers use the same physics to read the temperature of molten steel and glass without touching them.",
          he: "בהיפוך, החוק הוא מדחום שעובד מרחוק: $T = b/\\lambda_{\\max}$. מצאו היכן הספקטרום של עצם זוהר בהיר ביותר ויש לכם את הטמפרטורה שלו. אסטרונומים משתמשים בכך לכוכבים, שהספקטרומים שלהם קרובים לעקומות גוף שחור; פירומטרים תעשייתיים משתמשים באותה פיזיקה כדי לקרוא את הטמפרטורה של פלדה וזכוכית מותכות בלי לגעת בהן.",
        },
        {
          en: "It also explains why thermal cameras work in the band from about 8 to 14 µm. People, animals, buildings and roads, at 270 to 310 K, radiate most strongly near 10 µm, and the air is fairly transparent there. A star of 3500 K such as Betelgeuse peaks in the near infrared and looks reddish; one of 10 000 K such as Sirius peaks in the ultraviolet and looks bluish white.",
          he: "הוא גם מסביר מדוע מצלמות תרמיות עובדות בפס שבין כ־⁦8⁩ ל־⁦14 µm⁩. אנשים, בעלי חיים, בניינים וכבישים, ב־⁦270⁩ עד ⁦310 K⁩, קורנים בחוזקה הרבה ביותר ליד ⁦10 µm⁩, והאוויר די שקוף שם. כוכב של ⁦3500 K⁩ כמו בטלגז מגיע לשיא בתת־אדום הקרוב ונראה אדמדם; כוכב של ⁦10 000 K⁩ כמו סיריוס מגיע לשיא בעל־סגול ונראה לבן־כחלחל.",
        },
        {
          scene: "GlowColorScene",
          caption: {
            en: "Temperature and the colour of a glow. The ball shows the colour of a black body at fixed brightness, the inset the visible slice of its spectrum with the peak marked. Below about 970 K the peak lies beyond 3 µm and an arrow gives its value.",
            he: "הטמפרטורה והצבע של זוהר. הכדור מראה את הצבע של גוף שחור בבהירות קבועה, התרשים הקטן את הפרוסה הנראית של הספקטרום שלו עם השיא מסומן. מתחת לכ־⁦970 K⁩ השיא נמצא מעבר ל־⁦3 µm⁩ וחץ נותן את ערכו.",
          },
        },
        {
          en: "The colour that the eye sees is not simply the colour of the peak wavelength. What matters is how the spectrum slopes across the narrow visible band. The Sun peaks at 502 nm, but its spectrum is nearly flat from 400 nm to 700 nm, so its light looks white, not green.",
          he: "הצבע שהעין רואה אינו פשוט הצבע של אורך גל השיא. מה שחשוב הוא איך הספקטרום משתפע לאורך הפס הנראה הצר. השמש מגיעה לשיא ב־⁦502 nm⁩, אבל הספקטרום שלה כמעט שטוח מ־⁦400 nm⁩ עד ⁦700 nm⁩, ולכן האור שלה נראה לבן, לא ירוק.",
        },
      ],
    },
    {
      title: { en: "Where the law comes from", he: "מאין בא החוק" },
      blocks: [
        {
          en: "[[person:wilhelm-wien|Wilhelm Wien]] found the law in 1893, seven years before anyone knew the full shape of the spectrum. He imagined radiation in a cavity with mirror walls, slowly compressed by a moving piston. Each reflection from the moving mirror shifts the wavelength by the Doppler effect, while thermodynamics says how the temperature rises during the compression. Together they show that compressing the cavity stretches the whole spectrum by a common factor: every feature, the peak included, moves in proportion to $1/T$. The constant $b$ had to be measured; [[person:otto-lummer|Otto Lummer]] and Ernst Pringsheim found about $2.94 \\times 10^{-3}$ m·K in 1899.",
          he: "[[person:wilhelm-wien|וילהלם וין]] מצא את החוק ב־1893, שבע שנים לפני שמישהו ידע את הצורה המלאה של הספקטרום. הוא דמיין קרינה בחלל עם דפנות מראה, הנדחס לאט על ידי בוכנה נעה. כל החזרה מהמראה הנעה מזיזה את אורך הגל באפקט דופלר, בעוד התרמודינמיקה אומרת כמה הטמפרטורה עולה במהלך הדחיסה. יחד הם מראים שדחיסת החלל מותחת את כל הספקטרום בגורם משותף: כל תכונה, כולל השיא, זזה ביחס ל־$1/T$. את הקבוע $b$ היה צריך למדוד; [[person:otto-lummer|אוטו לומר]] וארנסט פרינגסהיים מצאו כ־$2.94 \\times 10^{-3}$ m·K ב־1899.",
        },
        {
          en: "Today the law follows by finding the maximum of [[term:planck-radiation-law|Planck's radiation law]]. With $x = hc/\\lambda k_{\\mathrm B}T$, setting the slope to zero gives $x = 5(1 - e^{-x})$, whose solution is $x = 4.965114\\ldots$ So $b = hc/(4.965\\,k_{\\mathrm B})$, fixed exactly by the [[term:planck-constant|Planck constant]], the speed of light and the [[term:boltzmann-constant|Boltzmann constant]]. In 1900 Planck ran this the other way, using the measured $b$ to find the ratio $h/k$. The derivation is on the topic page [[/quantum/black-body-radiation|black-body radiation]].",
          he: "היום החוק נובע ממציאת המקסימום של [[term:planck-radiation-law|חוק הקרינה של פלאנק]]. עם $x = hc/\\lambda k_{\\mathrm B}T$, השוואת השיפוע לאפס נותנת $x = 5(1 - e^{-x})$, שהפתרון שלה הוא $x = 4.965114\\ldots$ לכן $b = hc/(4.965\\,k_{\\mathrm B})$, נקבע בדיוק על ידי [[term:planck-constant|קבוע פלאנק]], מהירות האור ו[[term:boltzmann-constant|קבוע בולצמן]]. ב־1900 פלאנק הלך בכיוון ההפוך, והשתמש ב־$b$ הנמדד כדי למצוא את היחס $h/k$. הגזירה נמצאת בפרק [[/quantum/black-body-radiation|קרינת גוף שחור]].",
        },
        {
          heading: { en: "Two different peaks", he: "שני שיאים שונים" },
        },
        {
          en: "The peak depends on how the spectrum is plotted. Per unit frequency the maximum lies at $\\nu_{\\max} = 5.879 \\times 10^{10}$ Hz/K $\\times\\, T$, where $h\\nu/k_{\\mathrm B}T = 2.821$. For the Sun that is $3.39 \\times 10^{14}$ Hz, which corresponds to a wavelength of 883 nm, not 502 nm. For the microwave background the two peaks are at 1.06 mm and 160 GHz (1.87 mm). Neither peak is more physical than the other: an interval of one hertz and an interval of one nanometre cover different stretches of the spectrum. What does not depend on the choice is the scaling: every feature moves in proportion to $1/T$.",
          he: "השיא תלוי באופן שבו משרטטים את הספקטרום. ליחידת תדירות המקסימום נמצא ב־$\\nu_{\\max} = 5.879 \\times 10^{10}$ Hz/K $\\times\\, T$, שם $h\\nu/k_{\\mathrm B}T = 2.821$. לשמש זה $3.39 \\times 10^{14}$ Hz, המתאים לאורך גל של ⁦883 nm⁩, לא ⁦502 nm⁩. לקרינת הרקע שני השיאים ב־⁦1.06 mm⁩ וב־⁦160 GHz⁩ ⁦(1.87 mm)⁩. אף שיא אינו פיזיקלי יותר מהאחר: מרווח של הרץ אחד ומרווח של ננומטר אחד מכסים קטעים שונים של הספקטרום. מה שאינו תלוי בבחירה הוא קנה המידה: כל תכונה זזה ביחס ל־$1/T$.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda_{\\max} = \\frac{b}{T},\\qquad b = 2.897771955\\times10^{-3}\\ \\mathrm{m\\,K}",
      text: {
        en: "Wien's displacement law for the spectrum per unit wavelength. T is the absolute temperature in kelvins. Handy form: λ_max in micrometres is 2898 divided by T.",
        he: "חוק ההעתקה של וין לספקטרום ליחידת אורך גל. ⁦T⁩ היא הטמפרטורה המוחלטת בקלווין. צורה שימושית: ⁦λ_max⁩ במיקרומטרים הוא 2898 חלקי ⁦T⁩.",
      },
      topic: BBR,
    },
    {
      tex: "b = \\frac{hc}{x_\\lambda k_{\\mathrm B}},\\qquad x_\\lambda = 5\\left(1 - e^{-x_\\lambda}\\right) \\;\\Rightarrow\\; x_\\lambda = 4.965114\\ldots",
      text: {
        en: "Where the constant comes from: the maximum of Planck's law per unit wavelength, written in terms of x = hc/(λk_BT).",
        he: "מאין בא הקבוע: המקסימום של חוק פלאנק ליחידת אורך גל, כתוב במונחי ⁦x = hc/(λk_BT)⁩.",
      },
      topic: BBR,
    },
    {
      tex: "\\nu_{\\max} = \\frac{x_\\nu k_{\\mathrm B}}{h}\\,T = 5.879\\times10^{10}\\ \\mathrm{Hz\\,K^{-1}}\\times T,\\qquad x_\\nu = 2.821439\\ldots",
      text: {
        en: "The peak of the spectrum per unit frequency. It does not correspond to λ_max: c/ν_max is 1.76 times longer.",
        he: "השיא של הספקטרום ליחידת תדירות. הוא אינו מתאים ל־⁦λ_max⁩: ⁦c/ν_max⁩ ארוך פי 1.76.",
      },
      topic: BBR,
    },
    {
      tex: "T = \\frac{b}{\\lambda_{\\max}}",
      text: {
        en: "The law used as a thermometer. A star whose spectrum peaks at 290 nm has a surface near 10 000 K.",
        he: "החוק כמדחום. כוכב שהספקטרום שלו מגיע לשיא ב־⁦290 nm⁩ הוא בעל פני שטח ליד ⁦10 000 K⁩.",
      },
      topic: BBR,
    },
  ],
  table: {
    title: { en: "Peak wavelengths from the microwave sky to hot stars", he: "אורכי גל שיא משמי המיקרוגל ועד כוכבים חמים" },
    intro: {
      en: "Computed for ideal black bodies from λ_max = b/T and ν_max = 5.879 × 10¹⁰ Hz/K × T. Real objects are only approximately black, so the peaks are approximate too.",
      he: "מחושבים לגופים שחורים אידאליים מ־⁦λ_max = b/T⁩ ומ־⁦ν_max = 5.879 × 10¹⁰ Hz/K × T⁩. עצמים אמיתיים שחורים רק בקירוב, ולכן גם השיאים מקורבים.",
    },
    header: [
      { en: "Body", he: "גוף" },
      { en: "Temperature", he: "טמפרטורה" },
      { en: "Peak per wavelength", he: "שיא לאורך גל" },
      { en: "Peak per frequency", he: "שיא לתדירות" },
      { en: "Band of the peak", he: "פס השיא" },
    ],
    rows: [
      [{ en: "Cosmic microwave background", he: "קרינת הרקע הקוסמית" }, "2.725 K", "1.06 mm", "160 GHz", { en: "Microwave", he: "מיקרוגל" }],
      [{ en: "Liquid nitrogen", he: "חנקן נוזלי" }, "77 K", "37.6 µm", "4.5 THz", { en: "Far infrared", he: "תת־אדום רחוק" }],
      [{ en: "Earth's surface", he: "פני כדור הארץ" }, "288 K", "10.1 µm", "17 THz", { en: "Thermal infrared", he: "תת־אדום תרמי" }],
      [{ en: "Human body", he: "גוף האדם" }, "310 K", "9.3 µm", "18 THz", { en: "Thermal infrared", he: "תת־אדום תרמי" }],
      [{ en: "Lamp filament", he: "חוט להט של נורה" }, "2800 K", "1.03 µm", "165 THz", { en: "Near infrared", he: "תת־אדום קרוב" }],
      [{ en: "Betelgeuse", he: "בטלגז" }, "3600 K", "805 nm", "212 THz", { en: "Near infrared", he: "תת־אדום קרוב" }],
      [{ en: "Surface of the Sun", he: "פני השמש" }, "5772 K", "502 nm", "339 THz", { en: "Visible", he: "נראה" }],
      [{ en: "Sirius A", he: "סיריוס A" }, "9940 K", "292 nm", "584 THz", { en: "Ultraviolet", he: "על־סגול" }],
      [{ en: "Rigel", he: "ריגל" }, "12 100 K", "239 nm", "711 THz", { en: "Ultraviolet", he: "על־סגול" }],
    ],
  },
  timeline: [
    {
      year: "1893",
      title: { en: "The displacement law", he: "חוק ההעתקה" },
      text: {
        en: "[[person:wilhelm-wien|Wilhelm Wien]] shows from thermodynamics and the Doppler effect that heating a black body shifts its whole spectrum in proportion to 1/T.",
        he: "[[person:wilhelm-wien|וילהלם וין]] מראה מתרמודינמיקה ומאפקט דופלר שחימום גוף שחור מזיז את כל הספקטרום שלו ביחס ל־⁦1/T⁩.",
      },
    },
    {
      year: "1896",
      title: { en: "Wien's distribution law", he: "חוק ההתפלגות של וין" },
      text: {
        en: "Wien proposes a formula for the whole spectrum. It fits short wavelengths well and fails in the far infrared.",
        he: "וין מציע נוסחה לספקטרום כולו. היא מתאימה היטב לאורכי גל קצרים ונכשלת בתת־אדום הרחוק.",
      },
    },
    {
      year: "1899",
      title: { en: "The constant measured", he: "הקבוע נמדד" },
      text: {
        en: "[[person:otto-lummer|Otto Lummer]] and Ernst Pringsheim, measuring cavity radiation in Berlin, confirm the law and find b near 2.94 × 10⁻³ m·K.",
        he: "[[person:otto-lummer|אוטו לומר]] וארנסט פרינגסהיים, שמודדים קרינת חלל בברלין, מאשרים את החוק ומוצאים ⁦b⁩ ליד ⁦2.94 × 10⁻³ m·K⁩.",
      },
    },
    {
      year: "1900",
      title: { en: "b gives h/k", he: "⁦b⁩ נותן את ⁦h/k⁩" },
      text: {
        en: "[[person:max-planck|Max Planck]] uses the measured b and the Stefan–Boltzmann constant to obtain the first values of h and of Boltzmann's constant.",
        he: "[[person:max-planck|מקס פלאנק]] משתמש ב־⁦b⁩ הנמדד ובקבוע סטפן–בולצמן כדי לקבל את הערכים הראשונים של ⁦h⁩ ושל קבוע בולצמן.",
      },
    },
    {
      year: "1911",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: {
        en: "Wien receives the Nobel Prize in Physics for his discoveries regarding the laws governing the radiation of heat.",
        he: "וין מקבל את פרס נובל לפיזיקה על תגליותיו בנוגע לחוקים השולטים בקרינת החום.",
      },
    },
    {
      year: "2019",
      title: { en: "An exact constant", he: "קבוע מדויק" },
      text: {
        en: "With h, c and the Boltzmann constant fixed exactly in the revised SI, b = 2.897771955… × 10⁻³ m·K is no longer measured but calculated.",
        he: "כש־⁦h⁩, ⁦c⁩ וקבוע בולצמן נקבעים בדיוק ב־SI המתוקן, ⁦b = 2.897771955… × 10⁻³ m·K⁩ כבר אינו נמדד אלא מחושב.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does Wien's displacement law state?", he: "מה אומר חוק ההעתקה של וין?" },
      answer: {
        en: "That the peak wavelength of a black body's spectrum equals a constant divided by its absolute temperature, λ_max = 2.898 × 10⁻³ m·K / T. Hotter bodies peak at shorter wavelengths.",
        he: "שאורך גל השיא של ספקטרום גוף שחור שווה לקבוע חלקי הטמפרטורה המוחלטת שלו, ⁦λ_max = 2.898 × 10⁻³ m·K / T⁩. גופים חמים יותר מגיעים לשיא באורכי גל קצרים יותר.",
      },
    },
    {
      question: { en: "What is the value of Wien's constant?", he: "מהו הערך של קבוע וין?" },
      answer: {
        en: "b = 2.897771955 × 10⁻³ m·K, or about 2898 µm·K. It follows exactly from h, c and the Boltzmann constant, all fixed in the SI since 2019.",
        he: "⁦b = 2.897771955 × 10⁻³ m·K⁩, או כ־⁦2898 µm·K⁩. הוא נובע בדיוק מ־⁦h⁩, ⁦c⁩ וקבוע בולצמן, שכולם קבועים ב־SI מאז 2019.",
      },
    },
    {
      question: { en: "If the Sun peaks at green light, why is it not green?", he: "אם השמש מגיעה לשיא באור ירוק, מדוע היא אינה ירוקה?" },
      answer: {
        en: "Because the eye responds to the whole visible part of the spectrum, and the Sun's spectrum is nearly flat across it. Equal amounts of all visible wavelengths look white. The peak's position barely affects the colour.",
        he: "כי העין מגיבה לכל החלק הנראה של הספקטרום, והספקטרום של השמש כמעט שטוח לאורכו. כמויות שוות של כל אורכי הגל הנראים נראות לבנות. מיקום השיא כמעט אינו משפיע על הצבע.",
      },
    },
    {
      question: { en: "How do astronomers use Wien's law?", he: "איך אסטרונומים משתמשים בחוק וין?" },
      answer: {
        en: "To estimate the surface temperatures of stars from where their spectra are brightest, or from their colour. Cool stars peak in the infrared, hot stars in the ultraviolet.",
        he: "כדי להעריך את טמפרטורות פני השטח של כוכבים מהמקום שבו הספקטרומים שלהם בהירים ביותר, או מהצבע שלהם. כוכבים קרים מגיעים לשיא בתת־אדום, כוכבים חמים בעל־סגול.",
      },
    },
    {
      question: { en: "Does Wien's law use Celsius or kelvin?", he: "האם חוק וין משתמש בצלזיוס או בקלווין?" },
      answer: {
        en: "Kelvin, always. The law is about absolute temperature. A body at 27 °C is at 300 K, and its peak is 2898 µm·K ÷ 300 K = 9.7 µm.",
        he: "בקלווין, תמיד. החוק עוסק בטמפרטורה מוחלטת. גוף ב־⁦27 °C⁩ נמצא ב־⁦300 K⁩, והשיא שלו הוא ⁦2898 µm·K ÷ 300 K = 9.7 µm⁩.",
      },
    },
  ],
  related: [
    "planck-radiation-law",
    "black-body",
    "em-spectrum",
    "temperature",
    "rayleigh-jeans-law",
    "ultraviolet-catastrophe",
    "planck-constant",
    "cosmic-microwave-background",
    "wavelength",
  ],
  links: [
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?bwien",
      label: { en: "Wien wavelength displacement law constant, CODATA value", he: "קבוע ההעתקה של וין לאורך גל, ערך CODATA" },
      publisher: "NIST",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1911/wien/facts/",
      label: { en: "Wilhelm Wien, Nobel Prize in Physics 1911", he: "וילהלם וין, פרס נובל לפיזיקה 1911" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation",
      label: { en: "Blackbody radiation, with Wien's law worked out", he: "קרינת גוף שחור, עם חוק וין מפותח" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/mather_lecture.pdf",
      label: { en: "John Mather's Nobel lecture: the black-body spectrum of the microwave background", he: "הרצאת הנובל של ג׳ון מאת׳ר: ספקטרום הגוף השחור של קרינת הרקע" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://en.wikipedia.org/wiki/Wien%27s_displacement_law",
      label: { en: "Wien's displacement law: derivation and the frequency form", he: "חוק ההעתקה של וין: גזירה וצורת התדירות" },
      publisher: "Wikipedia",
    },
  ],
};
