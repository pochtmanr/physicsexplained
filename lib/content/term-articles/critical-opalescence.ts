import type { TermArticle } from "./types";

const CRITICAL = { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" } as const;
const FLUCTUATIONS = { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" } as const;

export const criticalOpalescence: TermArticle = {
  seo: {
    title: { en: "Critical Opalescence: Why a Clear Fluid Turns Milky", he: "אופלסצנציה קריטית: למה זורם צלול נעשה חלבי" },
    description: {
      en: "Critical opalescence is the cloudiness of a clear fluid close to its critical point. What scatters the light, how close it takes, and who explained it.",
      he: "אופלסצנציה קריטית היא העכירות של זורם צלול קרוב לנקודה הקריטית שלו. מה מפזר את האור, כמה קרוב צריך להגיע ומי הסביר אותה.",
    },
  },
  definition: [
    {
      en: "Critical opalescence is the milky look that a clear fluid takes on close to its [[term:critical-point|critical point]], the temperature and pressure at which liquid and vapour become the same. Nothing has been added to the fluid, and it is not dirty. Warm it or cool it by a degree or two, and it is clear again.",
      he: "אופלסצנציה קריטית היא המראה החלבי שזורם צלול מקבל קרוב ל[[term:critical-point|נקודה הקריטית]] שלו, הטמפרטורה והלחץ שבהם נוזל ואדים נעשים זהים. שום דבר לא הוסיפו לזורם, והוא אינו מלוכלך. חממו או קררו אותו במעלה או שתיים, והוא צלול שוב.",
    },
    {
      en: "The light is scattered by the fluid itself. In any fluid the molecules move at random, so the density is a little higher here and a little lower there. Such differences are called [[term:fluctuation|fluctuations]]. Light bends slightly aside wherever the density changes. In ordinary water or air the effect is tiny. Near the critical point the differences become so strong, and the patches so large, that a beam does not get through a centimetre of fluid.",
      he: "מי שמפזר את האור הוא הזורם עצמו. בכל זורם המולקולות נעות באקראי, ולכן הצפיפות קצת גבוהה יותר כאן וקצת נמוכה יותר שם. הבדלים כאלה נקראים [[term:fluctuation|תנודות]]. האור סוטה מעט הצידה בכל מקום שבו הצפיפות משתנה. במים רגילים או באוויר ההשפעה זעירה. ליד הנקודה הקריטית ההבדלים נעשים כה חזקים, והאזורים כה גדולים, שקרן אור לא עוברת סנטימטר אחד של זורם.",
    },
    {
      scene: "CriticalOpalescenceScene",
      caption: {
        en: "Stripes behind carbon dioxide fade as the critical point comes near. One picture is a cell one centimetre deep. The other is a slice of the fluid two micrometres wide, with its patches of higher and lower density at their real size beside a wave of light. Bring the temperature closer and watch both.",
        he: "הפסים שמאחורי פחמן דו־חמצני דוהים כשהנקודה הקריטית מתקרבת. תמונה אחת היא תא שעומקו סנטימטר אחד. האחרת היא פרוסה מהזורם ברוחב שני מיקרומטרים, עם אזורי הצפיפות הגבוהה והנמוכה שלו בגודלם האמיתי, ליד גל של אור. קרבו את הטמפרטורה וצפו בשתיהן.",
      },
    },
    {
      en: "The numbers show how close one has to come. At 1 K above the critical temperature a centimetre of carbon dioxide scatters 2% of green light, and the eye sees nothing special. At a tenth of a kelvin it is 25%, and at a hundredth 85%.",
      he: "המספרים מראים כמה קרוב צריך להגיע. ⁦1 K⁩ מעל הטמפרטורה הקריטית, סנטימטר אחד של פחמן דו־חמצני מפזר 2% מהאור הירוק, והעין לא רואה שום דבר מיוחד. בעשירית הקלווין זה 25%, ובמאית הקלווין 85%.",
    },
    {
      en: "The patches have a typical size, the [[term:correlation-length|correlation length]]. At a tenth of a kelvin it is 23 nm, a twentieth of a wave of light. So the patches need not be as long as a wave to make the fluid cloudy, although this is often said. There are very many of them, and their contrast is strong.",
      he: "לאזורים יש גודל אופייני, [[term:correlation-length|אורך הקורלציה]]. בעשירית הקלווין הוא ⁦23 nm⁩, חלק אחד מעשרים מגל של אור. האזורים אינם צריכים אפוא להיות ארוכים כמו גל כדי שהזורם יהיה עכור, אף שלעיתים קרובות אומרים זאת. יש מהם הרבה מאוד, והניגוד ביניהם חזק.",
    },
  ],
  sections: [
    {
      title: { en: "Why the density varies so much", he: "למה הצפיפות משתנה כל כך" },
      blocks: [
        {
          en: "How far the density strays from its average depends on how hard it is to compress the fluid. Molecules that crowd together by chance have to push against their neighbours. In water that is hard work, and large differences do not occur. At the critical point the fluid gives way to almost any push, so its compressibility $\\kappa$ grows without limit.",
          he: "כמה רחוק הצפיפות סוטה מהממוצע שלה תלוי בכמה קשה לדחוס את הזורם. מולקולות שמצטופפות יחד במקרה צריכות לדחוף את השכנות שלהן. במים זו עבודה קשה, והבדלים גדולים לא קורים. בנקודה הקריטית הזורם נכנע כמעט לכל דחיפה, ולכן הדחיסות שלו $\\kappa$ גדלה בלי גבול.",
        },
        {
          en: "In a volume $V$ the mean square of the relative deviation in density is $k_BT\\kappa/V$. In 1910 [[person:albert-einstein|Einstein]] worked out from this how much light is scattered. This is a case of a wider rule, the [[term:fluctuation-dissipation-theorem|fluctuation–dissipation theorem]]: what yields easily also fluctuates strongly.",
          he: "בנפח $V$ ממוצע הריבוע של הסטייה היחסית בצפיפות הוא $k_BT\\kappa/V$. ב־1910 חישב מזה [[person:albert-einstein|איינשטיין]] כמה אור מתפזר. זה מקרה של כלל רחב יותר, [[term:fluctuation-dissipation-theorem|משפט התנודות והדיסיפציה]]: מה שנכנע בקלות גם מתנודד בחוזקה.",
        },
        {
          en: "Large patches are slow as well as big. They dissolve by diffusion, and the time grows as the cube of their size. In carbon dioxide it is some 25 billionths of a second at 1 K from the critical temperature, and more than a hundredth of a second at 1 mK.",
          he: "אזורים גדולים הם גם איטיים. הם מתפוגגים בדיפוזיה, והזמן גדל כמו החזקה השלישית של גודלם. בפחמן דו־חמצני הוא כ־25 מיליארדיות השנייה במרחק ⁦1 K⁩ מהטמפרטורה הקריטית, ויותר ממאית השנייה במרחק ⁦1 mK⁩.",
        },
      ],
    },
    {
      title: { en: "The light that gets through", he: "האור שעובר" },
      blocks: [
        {
          en: "Small patches scatter short waves far more than long ones, by the inverse fourth power of the wavelength. The same rule makes the sky blue. In 1910 Einstein's paper treated both, the fluid at its critical point and the air.",
          he: "אזורים קטנים מפזרים גלים קצרים הרבה יותר מגלים ארוכים, ביחס הפוך לחזקה הרביעית של אורך הגל. אותו כלל עושה את השמיים כחולים. המאמר של איינשטיין מ־1910 עסק בשניהם, בזורם בנקודה הקריטית שלו ובאוויר.",
        },
        {
          en: "A fluid that is about to turn milky therefore changes the colour of a lamp seen through it. Blue light is lost first, and what arrives is reddish, like the Sun when it is low.",
          he: "זורם שעומד להיעשות חלבי משנה לכן את הצבע של מנורה שרואים דרכו. האור הכחול אובד ראשון, ומה שמגיע הוא אדמדם, כמו השמש כשהיא נמוכה.",
        },
        {
          scene: "LightThroughFluidScene",
          caption: {
            en: "Blue light is lost first, red light last. The curves show how much light of three wavelengths crosses carbon dioxide as it nears its critical temperature. The strip mixes the three into the colour of the light that comes out. Change the depth of the cell.",
            he: "האור הכחול אובד ראשון, האור האדום אחרון. העקומות מראות כמה אור בשלושה אורכי גל חוצה פחמן דו־חמצני כשהוא מתקרב לטמפרטורה הקריטית שלו. הרצועה מערבבת את השלושה לצבע של האור שיוצא. שנו את עומק התא.",
          },
        },
        {
          en: "Closer still, the patches are no longer small compared with a wave, and all colours are scattered more alike. Light is then thrown from patch to patch many times before it leaves the cell. It comes out in every direction as a white glow, the milky look that gave the effect its name.",
          he: "קרוב עוד יותר, האזורים כבר אינם קטנים לעומת גל, וכל הצבעים מתפזרים במידה דומה יותר. האור נזרק אז מאזור לאזור פעמים רבות לפני שהוא עוזב את התא. הוא יוצא לכל הכיוונים כזוהר לבן, המראה החלבי שנתן לתופעה את שמה.",
        },
      ],
    },
    {
      title: { en: "Where it can be seen", he: "איפה אפשר לראות אותה" },
      blocks: [
        {
          en: "The critical points of common gases lie at high pressure, 7.38 MPa for carbon dioxide, so the effect is shown in thick glass cells. Mixtures are easier. Methanol and cyclohexane mix when they are warm and separate when they are cold. Close to the temperature where this changes, the mixture turns cloudy at ordinary pressure. There it is the composition that varies from place to place, not the density.",
          he: "הנקודות הקריטיות של גזים נפוצים נמצאות בלחץ גבוה, ⁦7.38 MPa⁩ בפחמן דו־חמצני, ולכן מדגימים את התופעה בתאים מזכוכית עבה. עם תערובות קל יותר. מתנול וציקלוהקסאן מתערבבים כשהם חמים ונפרדים כשהם קרים. קרוב לטמפרטורה שבה זה משתנה, התערובת נעשית עכורה בלחץ רגיל. שם ההרכב הוא שמשתנה ממקום למקום, לא הצפיפות.",
        },
        {
          en: "It should not be confused with two other kinds of cloud. Fog is made of drops, which are true liquid with a surface. Milk is white because of fat droplets that stay in it. The patches of critical opalescence have no surface, and they form and dissolve all the time.",
          he: "אין לבלבל אותה עם שני סוגים אחרים של עכירות. ערפל עשוי מטיפות, שהן נוזל ממש עם פני שטח. חלב הוא לבן בגלל טיפיות שומן שנשארות בו. לאזורים של האופלסצנציה הקריטית אין פני שטח, והם נוצרים ומתפוגגים כל הזמן.",
        },
        {
          en: "Weight sets a limit to such experiments. A fluid that gives way so easily is compressed by its own weight, so in a cell on the ground only one thin layer is truly at the critical density. The page on [[/thermodynamics/critical-phenomena-and-universality|critical phenomena]] takes the story on from here.",
          he: "המשקל מציב גבול לניסויים כאלה. זורם שנכנע בקלות כזאת נדחס תחת המשקל של עצמו, ולכן בתא שעומד על הקרקע רק שכבה דקה אחת נמצאת באמת בצפיפות הקריטית. העמוד על [[/thermodynamics/critical-phenomena-and-universality|תופעות קריטיות]] ממשיך את הסיפור מכאן.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{\\langle(\\Delta\\rho)^2\\rangle}{\\rho^2} = \\frac{k_BT\\,\\kappa}{V}",
      text: {
        en: "Mean square of the relative deviation in density in a volume V. κ is the compressibility at constant temperature. It holds for volumes larger than the patches.",
        he: "ממוצע הריבוע של הסטייה היחסית בצפיפות, בנפח V. κ היא הדחיסות בטמפרטורה קבועה. הנוסחה נכונה לנפחים גדולים מהאזורים.",
      },
      topic: FLUCTUATIONS,
    },
    {
      tex: "\\kappa \\sim |t|^{-\\gamma}, \\qquad \\gamma \\approx 1.24, \\qquad t = \\frac{T - T_c}{T_c}",
      text: { en: "How the compressibility grows as the critical temperature comes near.", he: "איך גדלה הדחיסות כשהטמפרטורה הקריטית מתקרבת." },
      topic: CRITICAL,
    },
    {
      tex: "\\xi = \\xi_0\\,|t|^{-\\nu}, \\qquad \\nu \\approx 0.63",
      text: {
        en: "Size of the patches, the correlation length. For carbon dioxide above its critical temperature the constant is 0.15 nm, about the size of an atom.",
        he: "גודל האזורים, אורך הקורלציה. בפחמן דו־חמצני מעל הטמפרטורה הקריטית שלו הקבוע הוא ⁦0.15 nm⁩, בערך גודלו של אטום.",
      },
      topic: CRITICAL,
    },
    {
      tex: "I = I_0\\,e^{-\\tau L}, \\qquad \\tau \\sim \\frac{\\kappa}{\\lambda^4}",
      text: {
        en: "Light left in a beam after a depth L. The loss per metre τ grows with the compressibility and falls with the fourth power of the wavelength λ, as long as the patches are much smaller than λ.",
        he: "האור שנשאר בקרן אחרי עומק L. האובדן למטר, τ, גדל עם הדחיסות וקטן עם החזקה הרביעית של אורך הגל λ, כל עוד האזורים קטנים בהרבה מ־λ.",
      },
    },
  ],
  table: {
    title: { en: "Carbon dioxide on the way to its critical temperature", he: "פחמן דו־חמצני בדרך לטמפרטורה הקריטית שלו" },
    intro: {
      en: "Calculated from its measured constants, at the critical density and above 304.13 K, for green light of 550 nm.",
      he: "מחושב מהקבועים שנמדדו בו, בצפיפות הקריטית ומעל ⁦304.13 K⁩, לאור ירוק של ⁦550 nm⁩.",
    },
    header: [
      { en: "Distance from the critical temperature", he: "מרחק מהטמפרטורה הקריטית" },
      { en: "Size of the patches", he: "גודל האזורים" },
      { en: "Light scattered in 1 cm", he: "האור שמתפזר ב־⁦1 cm⁩" },
      { en: "How long a patch lasts", he: "כמה זמן אזור מתקיים" },
    ],
    rows: [
      ["10 K", "1.3 nm", "0.1%", "0.3 ns"],
      ["1 K", "5.5 nm", "1.9%", "25 ns"],
      ["0.1 K", "23 nm", "25%", "1.9 µs"],
      ["0.01 K", "100 nm", "85%", "0.15 ms"],
      ["0.001 K", "430 nm", "99%", "12 ms"],
    ],
  },
  timeline: [
    {
      year: "1822",
      title: { en: "A very thick cloud", he: "ענן סמיך מאוד" },
      text: {
        en: "Charles Cagniard de la Tour heats liquids in sealed glass until they vanish. When the tube cools again, a *nuage très épais*, a very thick cloud, appears.",
        he: "שארל קניאר דה לה טור מחמם נוזלים בזכוכית אטומה עד שהם נעלמים. כשהצינור מתקרר שוב, מופיע בו *⁦nuage très épais⁩*, ענן סמיך מאוד.",
      },
    },
    {
      year: "1869",
      title: { en: "Flickering striae", he: "פסים מרצדים" },
      text: {
        en: "[[person:thomas-andrews|Thomas Andrews]] describes carbon dioxide just past its critical point. When the pressure is lowered suddenly, \"moving or flickering striæ\" run through its entire mass.",
        he: "[[person:thomas-andrews|תומס אנדרוז]] מתאר פחמן דו־חמצני קצת מעבר לנקודה הקריטית שלו. כשמורידים את הלחץ בפתאומיות, ״פסים נעים או מרצדים״ עוברים בכל המסה שלו.",
      },
    },
    {
      year: "1908",
      title: { en: "The cause", he: "הסיבה" },
      text: {
        en: "[[person:marian-smoluchowski|Marian Smoluchowski]] names the cause: fluctuations of the density, which become large at the critical point.",
        he: "[[person:marian-smoluchowski|מריאן סמולוכובסקי]] מצביע על הסיבה: תנודות של הצפיפות, שנעשות גדולות בנקודה הקריטית.",
      },
    },
    {
      year: "1910",
      title: { en: "The amount", he: "הכמות" },
      text: { en: "Einstein calculates how much light such fluctuations scatter, and finds the same law for the blue of the sky.", he: "איינשטיין מחשב כמה אור מפזרות תנודות כאלה, ומוצא אותו חוק לכחול של השמיים." },
    },
    {
      year: "1914",
      title: { en: "The size of the patches", he: "גודל האזורים" },
      text: {
        en: "Leonard Ornstein and Frits Zernike ask how the density in one place depends on the density nearby. Their theory contains the length that is now called the correlation length.",
        he: "לאונרד אורנשטיין ופריץ זרניקה שואלים איך הצפיפות במקום אחד תלויה בצפיפות בקרבתו. בתאוריה שלהם מופיע האורך שנקרא היום אורך הקורלציה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Why does a fluid turn milky at the critical point?", he: "למה זורם נעשה חלבי בנקודה הקריטית?" },
      answer: {
        en: "Its density varies strongly from place to place, and light is scattered wherever the density changes. Near the critical point the fluid offers almost no resistance to compression, so these chance variations become large.",
        he: "הצפיפות שלו משתנה מאוד ממקום למקום, ואור מתפזר בכל מקום שבו הצפיפות משתנה. ליד הנקודה הקריטית הזורם כמעט לא מתנגד לדחיסה, ולכן השינויים המקריים האלה נעשים גדולים.",
      },
    },
    {
      question: { en: "Do the patches have to be as large as a wave of light?", he: "האם האזורים חייבים להיות גדולים כמו גל של אור?" },
      answer: {
        en: "No. In carbon dioxide a tenth of a kelvin above the critical temperature the patches measure 23 nm, a twentieth of a wavelength, and a centimetre already scatters a quarter of the light. They reach the length of a wave only within about a thousandth of a kelvin.",
        he: "לא. בפחמן דו־חמצני, עשירית הקלווין מעל הטמפרטורה הקריטית, גודל האזורים הוא ⁦23 nm⁩, חלק אחד מעשרים מאורך הגל, וסנטימטר אחד כבר מפזר רבע מהאור. לאורך של גל הם מגיעים רק במרחק של כאלפית הקלווין.",
      },
    },
    {
      question: { en: "Is critical opalescence the same as the blue of the sky?", he: "האם אופלסצנציה קריטית היא אותו דבר כמו הכחול של השמיים?" },
      answer: {
        en: "The cause is the same: chance variations in density that scatter light. In air they are weak, and it takes kilometres of it to see the effect. Near a critical point a centimetre is enough.",
        he: "הסיבה זהה: שינויים מקריים בצפיפות שמפזרים אור. באוויר הם חלשים, ודרושים קילומטרים ממנו כדי לראות את ההשפעה. ליד נקודה קריטית די בסנטימטר.",
      },
    },
    {
      question: { en: "Does the fluid stay milky for good?", he: "האם הזורם נשאר חלבי לתמיד?" },
      answer: {
        en: "Only as long as it is held close to the critical point. A little warmer it is a clear single fluid. A little colder it separates into clear liquid and clear vapour.",
        he: "רק כל עוד מחזיקים אותו קרוב לנקודה הקריטית. קצת חם יותר, והוא זורם צלול אחד. קצת קר יותר, והוא נפרד לנוזל צלול ולאדים צלולים.",
      },
    },
  ],
  related: [
    "critical-point",
    "fluctuation",
    "correlation-length",
    "fluctuation-dissipation-theorem",
    "critical-exponent",
    "universality",
    "phase-transition",
    "refractive-index",
  ],
  links: [
    {
      url: "https://arxiv.org/abs/0905.1886",
      label: { en: "B. Berche, M. Henkel and R. Kenna, Critical phenomena: 150 years since Cagniard de la Tour", he: "ב׳ ברש, מ׳ הנקל ור׳ קנה, תופעות קריטיות: 150 שנה מאז קניאר דה לה טור" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/2404.05005",
      label: { en: "Near-critical dark opalescence in out-of-equilibrium SF₆, with the words of Cagniard de la Tour and Andrews", he: "אופלסצנציה כהה ליד הנקודה הקריטית ב־⁦SF₆⁩ מחוץ לשיווי משקל, עם דבריהם של קניאר דה לה טור ושל אנדרוז" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Critical_opalescence",
      label: { en: "Critical opalescence: history and the mixture of methanol and cyclohexane", he: "אופלסצנציה קריטית: היסטוריה והתערובת של מתנול וציקלוהקסאן" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/1002.2985",
      label: { en: "L. Kadanoff, Theories of Matter: Infinities and Renormalization, with the work of Ornstein and Zernike", he: "ל׳ קדנוף, תאוריות של חומר: אינסופים ורנורמליזציה, עם עבודתם של אורנשטיין וזרניקה" },
      publisher: "arXiv",
    },
  ],
};
