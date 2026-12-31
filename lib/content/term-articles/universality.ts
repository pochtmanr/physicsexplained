import type { TermArticle } from "./types";

const CRITICAL = { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" } as const;
const ISING = { branchSlug: "thermodynamics", topicSlug: "the-ising-model" } as const;

export const universality: TermArticle = {
  seo: {
    title: { en: "What Is Universality in Physics? Classes and Examples", he: "מהי אוניברסליות בפיזיקה? מחלקות ודוגמאות" },
    description: {
      en: "Universality means that very different systems behave alike near a critical point. What a universality class is, what decides it, and measured examples.",
      he: "אוניברסליות פירושה שמערכות שונות מאוד מתנהגות אותו דבר ליד נקודה קריטית. מהי מחלקת אוניברסליות, מה קובע אותה ודוגמאות שנמדדו.",
    },
  },
  definition: [
    {
      en: "Universality is the fact that very different systems behave in the same way close to a [[term:critical-point|critical point]]. A gas about to become liquid, a mixture of two liquids about to separate and certain magnets about to lose their magnetism share the same numbers. What they are made of does not show.",
      he: "אוניברסליות היא העובדה שמערכות שונות מאוד מתנהגות באותה דרך קרוב ל[[term:critical-point|נקודה קריטית]]. לגז שעומד להפוך לנוזל, לתערובת של שני נוזלים שעומדת להיפרד ולמגנטים מסוימים שעומדים לאבד את המגנטיות שלהם יש אותם מספרים. ממה הם עשויים, לא רואים.",
    },
    {
      en: "The numbers in question are the [[term:critical-exponent|critical exponents]], the powers in the laws that hold near the point. Systems that share them form a *universality class*. The number of dimensions decides which class a system belongs to, together with the kind of order that appears in it.",
      he: "המספרים האלה הם [[term:critical-exponent|המעריכים הקריטיים]], החזקות בחוקים שתקפים ליד הנקודה. מערכות שיש להן אותם מעריכים יוצרות *מחלקת אוניברסליות*. מספר הממדים, יחד עם סוג הסדר שמופיע במערכת, קובע לאיזו מחלקה היא שייכת.",
    },
    {
      en: "The clearest cases are those that can be solved exactly. In the [[term:ising-model|Ising model]] of a magnet, atoms sit on a lattice and each points up or down. Neighbours prefer to agree. The figure shows the model on three flat lattices, in which an atom has three, four or six neighbours.",
      he: "המקרים הברורים ביותר הם אלה שאפשר לפתור במדויק. ב[[term:ising-model|מודל איזינג]] של מגנט, אטומים יושבים על סריג וכל אחד מצביע למעלה או למטה. שכנים מעדיפים להסכים. האיור מראה את המודל על שלושה סריגים שטוחים, שבהם לאטום יש שלושה, ארבעה או שישה שכנים.",
    },
    {
      scene: "ThreeLatticesScene",
      caption: {
        en: "Three lattices, three critical temperatures, one exponent. The curves are the exact magnetisations of the flat Ising model. Against temperature they are clearly different. Plot them against the distance from each critical temperature, and all three run with the slope 1/8.",
        he: "שלושה סריגים, שלוש טמפרטורות קריטיות, מעריך אחד. העקומות הן המגנטיזציות המדויקות של מודל איזינג השטוח. מול הטמפרטורה הן שונות בבירור. שרטטו אותן מול המרחק מהטמפרטורה הקריטית של כל אחת, וכל השלוש ילכו בשיפוע 1/8.",
      },
    },
    {
      en: "The lattice changes the critical temperature a great deal, from 1.52 to 3.64 in the units of the model. It does not change the exponent at all. This is typical. How a system approaches its critical point is universal. Where that point lies is not.",
      he: "הסריג משנה מאוד את הטמפרטורה הקריטית, מ־1.52 עד 3.64 ביחידות של המודל. את המעריך הוא לא משנה כלל. זה אופייני. הדרך שבה מערכת מתקרבת לנקודה הקריטית שלה היא אוניברסלית. המקום של הנקודה הזאת אינו אוניברסלי.",
    },
    {
      en: "The constants in front of the power laws are not universal either. In the figure they differ by a few percent.",
      he: "גם הקבועים שלפני חוקי החזקה אינם אוניברסליים. באיור הם נבדלים בכמה אחוזים.",
    },
  ],
  sections: [
    {
      title: { en: "Real substances", he: "חומרים אמיתיים" },
      blocks: [
        {
          en: "Fluids are the oldest example. In 1945 Edward Guggenheim plotted the measured densities of eight substances, each in units of its own critical density, against temperature in units of its own critical temperature. The points fell on one curve.",
          he: "זורמים הם הדוגמה הוותיקה ביותר. ב־1945 שרטט אדוארד גוגנהיים את הצפיפויות המדודות של שמונה חומרים, כל אחת ביחידות של הצפיפות הקריטית של אותו חומר, מול הטמפרטורה ביחידות של הטמפרטורה הקריטית שלו. הנקודות נפלו על עקומה אחת.",
        },
        {
          scene: "CriticalExponentScene",
          caption: {
            en: "Measured by their own critical points, different fluids look alike. The points are differences between liquid and vapour density from the NIST tables. Switch to reduced units and eight simple fluids, from neon to xenon, gather on one line. Water lies above it but runs nearly parallel.",
            he: "כשמודדים זורמים שונים לפי הנקודה הקריטית שלהם, הם נראים דומים. הנקודות הן הפרשים בין צפיפות הנוזל לצפיפות האדים, מטבלאות NIST. עברו ליחידות מצומצמות, ושמונה זורמים פשוטים, מנאון עד קסנון, מתכנסים על קו אחד. מים נמצאים מעליו, אבל הולכים כמעט במקביל לו.",
          },
        },
        {
          en: "For the simple fluids this goes further than universality asks. Their molecules are so alike that even the constants in front nearly agree, and they agree far from the critical point as well. That is the older *law of corresponding states* of [[person:johannes-van-der-waals|van der Waals]]. Water does not obey it. Its exponent is the same all the same.",
          he: "אצל הזורמים הפשוטים זה מגיע רחוק יותר ממה שהאוניברסליות דורשת. המולקולות שלהם כל כך דומות, שאפילו הקבועים שלפני החזקה כמעט מתאימים, וההתאמה נמשכת גם רחוק מהנקודה הקריטית. זהו *חוק המצבים המתאימים* הישן יותר של [[person:johannes-van-der-waals|ואן דר ואלס]]. מים לא מצייתים לו. המעריך שלהם זהה בכל זאת.",
        },
        {
          en: "Magnets are the stronger test, because nothing in them flows. A magnet whose atoms can point only along one axis has the exponent of a fluid: 0.325 was measured in one, against 0.324 and 0.327 in fluids. Up or down in the magnet corresponds to dense or thin in the fluid. Both are a choice between two.",
          he: "מגנטים הם המבחן החזק יותר, כי שום דבר בהם לא זורם. למגנט שהאטומים שלו יכולים להצביע רק לאורך ציר אחד יש המעריך של זורם: באחד כזה נמדד 0.325, לעומת 0.324 ו־0.327 בזורמים. למעלה או למטה במגנט מקביל לצפוף או דליל בזורם. שניהם בחירה בין שתי אפשרויות.",
        },
      ],
    },
    {
      title: { en: "What decides the class", he: "מה קובע את המחלקה" },
      blocks: [
        {
          en: "The first thing is the number of dimensions. In a crystal of rubidium cobalt fluoride the magnetic atoms lie in sheets that hardly feel each other, so it behaves as a flat magnet. Its measured exponent is 0.119 ± 0.008. The flat Ising model has $1/8 = 0.125$.",
          he: "הדבר הראשון הוא מספר הממדים. בגביש של רובידיום קובלט פלואוריד האטומים המגנטיים מסודרים בשכבות שכמעט לא מרגישות זו את זו, ולכן הוא מתנהג כמגנט שטוח. המעריך שנמדד בו הוא ⁦0.119 ± 0.008⁩. למודל איזינג השטוח יש $1/8 = 0.125$.",
        },
        {
          en: "The second is the kind of [[term:order-parameter|order parameter]]. If it has only two directions, the class is called the Ising class. If it can turn in a plane, like the hand of a clock, it is the XY class. The superfluid transition of helium belongs there. If it can point anywhere in space, as in iron, it is the Heisenberg class.",
          he: "השני הוא הסוג של [[term:order-parameter|פרמטר הסדר]]. אם יש לו רק שני כיוונים, המחלקה נקראת מחלקת איזינג. אם הוא יכול להסתובב במישור, כמו מחוג של שעון, זוהי מחלקת ⁦XY⁩. מעבר הנוזליות־על של הליום שייך אליה. אם הוא יכול להצביע לכל כיוון במרחב, כמו בברזל, זוהי מחלקת הייזנברג.",
        },
        {
          en: "There are limits. Forces that reach very far can change the class. In flat systems there are models whose exponents change smoothly with the strength of a coupling, so they fit no single class. And universality holds only close to the critical point. Farther away every substance is itself again.",
          he: "יש גבולות. כוחות שמגיעים רחוק מאוד יכולים לשנות את המחלקה. במערכות שטוחות יש מודלים שהמעריכים שלהם משתנים ברציפות עם העוצמה של צימוד, ולכן הם לא מתאימים לשום מחלקה אחת. והאוניברסליות תקפה רק קרוב לנקודה הקריטית. רחוק יותר כל חומר חוזר להיות הוא עצמו.",
        },
      ],
    },
    {
      title: { en: "Why it happens", he: "למה זה קורה" },
      blocks: [
        {
          en: "Near a critical point there are patches of order whose size, the [[term:correlation-length|correlation length]], grows without limit. When the patches are thousands of atoms wide, it no longer matters what a single atom looks like.",
          he: "ליד נקודה קריטית יש אזורים של סדר שהגודל שלהם, [[term:correlation-length|אורך הקורלציה]], גדל בלי גבול. כשרוחב האזורים הוא אלפי אטומים, כבר לא חשוב איך נראה אטום בודד.",
        },
        {
          en: "[[person:kenneth-wilson|Kenneth Wilson]] turned this into a calculation with the [[term:renormalisation-group|renormalisation group]]. Blur the picture of a system a little and shrink it, again and again. With each step the details fade: the shape of the lattice, the exact force between molecules. Systems that began far apart arrive at the same description, and from there on they have the same exponents. The page on [[/thermodynamics/critical-phenomena-and-universality|critical phenomena]] shows the steps.",
          he: "[[person:kenneth-wilson|קנת׳ וילסון]] הפך את זה לחישוב בעזרת [[term:renormalisation-group|חבורת הרנורמליזציה]]. טשטשו מעט את התמונה של מערכת והקטינו אותה, שוב ושוב. בכל צעד הפרטים דוהים: צורת הסריג, הכוח המדויק בין המולקולות. מערכות שהתחילו רחוק זו מזו מגיעות לאותו תיאור, ומשם והלאה יש להן אותם מעריכים. העמוד על [[/thermodynamics/critical-phenomena-and-universality|תופעות קריטיות]] מראה את הצעדים.",
        },
        {
          en: "This is good news for anyone who calculates. To find the exponents of xenon nobody needs to know anything about xenon. It is enough to study the simplest model of the same class. [[/thermodynamics/the-ising-model|The Ising model]] is that model.",
          he: "אלה חדשות טובות לכל מי שמחשב. כדי למצוא את המעריכים של קסנון איש לא צריך לדעת דבר על קסנון. מספיק לחקור את המודל הפשוט ביותר מאותה מחלקה. [[/thermodynamics/the-ising-model|מודל איזינג]] הוא המודל הזה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\rho_{\\text{liq}} - \\rho_{\\text{gas}} \\sim (T_c - T)^{\\beta}, \\qquad m \\sim (T_c - T)^{\\beta}",
      text: {
        en: "The density difference of a fluid and the magnetisation m of a magnet of the same class vanish with the same exponent β.",
        he: "הפרש הצפיפות של זורם והמגנטיזציה m של מגנט מאותה מחלקה נעלמים עם אותו מעריך β.",
      },
      topic: CRITICAL,
    },
    {
      tex: "\\beta = 0.326 \\;(d = 3), \\qquad \\beta = \\tfrac18 \\;(d = 2)",
      text: { en: "The exponent of the Ising class in three and in two dimensions d. The second is exact.", he: "המעריך של מחלקת איזינג בשלושה ובשני ממדים d. השני מדויק." },
      topic: ISING,
    },
    {
      tex: "\\frac{k_BT_c}{J} = \\frac{2}{\\ln(2+\\sqrt3)}, \\quad \\frac{2}{\\ln(1+\\sqrt2)}, \\quad \\frac{4}{\\ln 3}",
      text: {
        en: "What is not universal: the critical temperatures of the flat Ising model on the honeycomb, square and triangular lattice, 1.519, 2.269 and 3.641. J is the strength of the coupling between neighbours.",
        he: "מה שאינו אוניברסלי: הטמפרטורות הקריטיות של מודל איזינג השטוח על סריג חלת דבש, סריג ריבועי וסריג משולש, 1.519, 2.269 ו־3.641. J היא עוצמת הצימוד בין שכנים.",
      },
      topic: ISING,
    },
    {
      tex: "\\left(P_r + \\frac{3}{V_r^2}\\right)(3V_r - 1) = 8T_r",
      text: {
        en: "The law of corresponding states, a forerunner. Pressure, volume and temperature are measured in units of their critical values, and nothing in the equation belongs to one gas.",
        he: "חוק המצבים המתאימים, שקדם לאוניברסליות. הלחץ, הנפח והטמפרטורה נמדדים ביחידות של הערכים הקריטיים שלהם, ושום דבר במשוואה אינו שייך לגז מסוים.",
      },
      topic: CRITICAL,
    },
  ],
  table: {
    title: { en: "Measured exponents β, class by class", he: "מעריכים β שנמדדו, מחלקה אחר מחלקה" },
    intro: { en: "β says how the order vanishes at the critical point. The last column is the value calculated for the class.", he: "β אומר איך הסדר נעלם בנקודה הקריטית. העמודה האחרונה היא הערך שחושב למחלקה." },
    header: [
      { en: "System", he: "מערכת" },
      { en: "What vanishes", he: "מה נעלם" },
      { en: "Measured", he: "נמדד" },
      { en: "Class and its value", he: "המחלקה והערך שלה" },
    ],
    rows: [
      [
        { en: "Simple fluid (1984)", he: "זורם פשוט (1984)" },
        { en: "Liquid minus vapour density", he: "צפיפות הנוזל פחות צפיפות האדים" },
        "0.327 ± 0.002",
        { en: "Ising, 3 dimensions: 0.326", he: "איזינג, 3 ממדים: 0.326" },
      ],
      [
        { en: "Mixture of two liquids (1996)", he: "תערובת של שני נוזלים (1996)" },
        { en: "Difference in composition", he: "הפרש בהרכב" },
        "0.327 ± 0.003",
        { en: "Ising, 3 dimensions: 0.326", he: "איזינג, 3 ממדים: 0.326" },
      ],
      [
        { en: "Magnet with one axis (1994)", he: "מגנט עם ציר אחד (1994)" },
        { en: "Magnetic order", he: "סדר מגנטי" },
        "0.325 ± 0.002",
        { en: "Ising, 3 dimensions: 0.326", he: "איזינג, 3 ממדים: 0.326" },
      ],
      [
        { en: "Rubidium cobalt fluoride (1973)", he: "רובידיום קובלט פלואוריד (1973)" },
        { en: "Magnetic order in sheets", he: "סדר מגנטי בשכבות" },
        "0.119 ± 0.008",
        { en: "Ising, 2 dimensions: 1/8", he: "איזינג, 2 ממדים: 1/8" },
      ],
      [
        { en: "Iron (1981)", he: "ברזל (1981)" },
        { en: "Magnetisation", he: "מגנטיזציה" },
        "0.367 ± 0.005",
        { en: "Heisenberg, 3 dimensions: about 0.37", he: "הייזנברג, 3 ממדים: בערך 0.37" },
      ],
      [
        { en: "Nickel (1980)", he: "ניקל (1980)" },
        { en: "Magnetisation", he: "מגנטיזציה" },
        "0.354 ± 0.014",
        { en: "Heisenberg, 3 dimensions: about 0.37", he: "הייזנברג, 3 ממדים: בערך 0.37" },
      ],
    ],
  },
  timeline: [
    {
      year: "1880",
      title: { en: "All gases as one", he: "כל הגזים כאחד" },
      text: {
        en: "Van der Waals states the law of corresponding states: measured by its own critical point, every gas obeys the same equation.",
        he: "ואן דר ואלס מנסח את חוק המצבים המתאימים: כשמודדים כל גז לפי הנקודה הקריטית שלו, כולם מצייתים לאותה משוואה.",
      },
    },
    {
      year: "1937",
      title: { en: "One theory for many transitions", he: "תאוריה אחת למעברים רבים" },
      text: {
        en: "[[person:lev-landau|Lev Landau]] describes continuous transitions by the symmetry of their order parameter alone. His exponents are the same in every number of dimensions, which turns out to be wrong.",
        he: "[[person:lev-landau|לב לנדאו]] מתאר מעברים רציפים רק לפי הסימטריה של פרמטר הסדר שלהם. המעריכים שלו זהים בכל מספר של ממדים, וזה מתברר כשגוי.",
      },
    },
    {
      year: "1945",
      title: { en: "Eight fluids on one curve", he: "שמונה זורמים על עקומה אחת" },
      text: {
        en: "Guggenheim compares neon, argon, krypton, xenon, nitrogen, oxygen, carbon monoxide and methane.",
        he: "גוגנהיים משווה נאון, ארגון, קריפטון, קסנון, חנקן, חמצן, פחמן חד־חמצני ומתאן.",
      },
    },
    {
      year: "1967",
      title: { en: "A word from the Russian", he: "מילה מרוסית" },
      text: {
        en: "Leo Kadanoff and colleagues arrange a review of critical phenomena by classes. He later tells that he took the word universality from conversations with Alexander Polyakov and Alexander Migdal and brought it into English.",
        he: "ליאו קדנוף ועמיתיו מסדרים סקירה של תופעות קריטיות לפי מחלקות. אחר כך הוא מספר שלקח את המילה אוניברסליות משיחות עם אלכסנדר פוליאקוב ואלכסנדר מיגדל, והביא אותה לאנגלית.",
      },
    },
    {
      year: "1971",
      title: { en: "The explanation", he: "ההסבר" },
      text: {
        en: "Wilson's renormalisation group shows how details drop out. He receives the Nobel Prize for it in 1982.",
        he: "חבורת הרנורמליזציה של וילסון מראה איך הפרטים נושרים. ב־1982 הוא מקבל על כך את פרס נובל.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a universality class?", he: "מהי מחלקת אוניברסליות?" },
      answer: {
        en: "A family of systems with the same critical exponents. Fluids, mixtures of two liquids and magnets with one axis form one class. Iron and nickel are in another.",
        he: "משפחה של מערכות שיש להן אותם מעריכים קריטיים. זורמים, תערובות של שני נוזלים ומגנטים עם ציר אחד יוצרים מחלקה אחת. ברזל וניקל שייכים לאחרת.",
      },
    },
    {
      question: { en: "What is not universal?", he: "מה אינו אוניברסלי?" },
      answer: {
        en: "The critical temperature, pressure and density, and the constants in front of the power laws. They depend on the substance. The exponents and certain ratios of those constants do not.",
        he: "הטמפרטורה, הלחץ והצפיפות הקריטיים, והקבועים שלפני חוקי החזקה. הם תלויים בחומר. המעריכים, ויחסים מסוימים בין הקבועים האלה, אינם תלויים בו.",
      },
    },
    {
      question: { en: "Why do a magnet and a gas have the same exponent?", he: "למה למגנט ולגז יש אותו מעריך?" },
      answer: {
        en: "Both fill three dimensions, and in both the order is a choice between two: up or down, dense or thin. Close to the critical point the patches of order are so large that nothing else about the molecules matters.",
        he: "שניהם ממלאים שלושה ממדים, ובשניהם הסדר הוא בחירה בין שתי אפשרויות: למעלה או למטה, צפוף או דליל. קרוב לנקודה הקריטית אזורי הסדר כל כך גדולים, ששום דבר אחר במולקולות כבר לא חשוב.",
      },
    },
    {
      question: { en: "Does universality hold for all phase transitions?", he: "האם אוניברסליות תקפה בכל מעברי הפאזה?" },
      answer: {
        en: "No. It belongs to continuous transitions, where a correlation length grows without limit. At an ordinary [[term:phase-transition|phase transition]] such as melting ice there is no such length, and the details of the substance decide.",
        he: "לא. היא שייכת למעברים רציפים, שבהם אורך קורלציה גדל בלי גבול. ב[[term:phase-transition|מעבר פאזה]] רגיל, כמו התכה של קרח, אין אורך כזה, והפרטים של החומר הם שקובעים.",
      },
    },
  ],
  related: [
    "critical-exponent",
    "renormalisation-group",
    "ising-model",
    "critical-point",
    "order-parameter",
    "correlation-length",
    "mean-field-theory",
    "phase-transition",
    "ferromagnet",
  ],
  links: [
    {
      url: "https://arxiv.org/abs/cond-mat/0012164",
      label: { en: "A. Pelissetto and E. Vicari, Critical phenomena and renormalization-group theory: classes and measured exponents", he: "א׳ פליסטו וא׳ ויקארי, תופעות קריטיות ותאוריית חבורת הרנורמליזציה: מחלקות ומעריכים מדודים" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1002.2985",
      label: { en: "L. Kadanoff, Theories of Matter: Infinities and Renormalization, with the origin of the word", he: "ל׳ קדנוף, תאוריות של חומר: אינסופים ורנורמליזציה, עם מקור המילה" },
      publisher: "arXiv",
    },
    {
      url: "https://doi.org/10.1103/PhysRevLett.31.936",
      label: { en: "Experimental study of the two-dimensional Ising antiferromagnet Rb₂CoF₄ (1973), abstract", he: "מחקר ניסיוני של האנטי־פרומגנט ⁦Rb₂CoF₄⁩, איזינג דו־ממדי (1973), תקציר" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://arxiv.org/abs/2206.09915",
      label: { en: "F. Kassan-Ogly, exact magnetisations of the Ising model on flat lattices", he: "פ׳ קסאן־אוגלי, מגנטיזציות מדויקות של מודל איזינג על סריגים שטוחים" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0409289",
      label: { en: "Guggenheim's formulas of 1945 for the two densities", he: "הנוסחאות של גוגנהיים מ־1945 לשתי הצפיפויות" },
      publisher: "arXiv",
    },
  ],
};
