import type { TermArticle } from "./types";

const CRITICAL = { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" } as const;

export const criticalExponent: TermArticle = {
  seo: {
    title: { en: "Critical Exponent: Meaning, Table of Values, Relations", he: "מעריך קריטי: משמעות, טבלת ערכים וקשרים" },
    description: {
      en: "A critical exponent is the power with which a quantity vanishes or grows near a critical point. What β, γ, ν and the others mean, with their values.",
      he: "מעריך קריטי הוא החזקה שלפיה גודל נעלם או גדל ליד נקודה קריטית. מה פירושם של β, γ, ν והאחרים, ומה הערכים שלהם.",
    },
  },
  definition: [
    {
      en: "A critical exponent is the power that says how fast a quantity vanishes or grows as a system comes near its [[term:critical-point|critical point]]. Take a liquid and its vapour. As they are warmed towards the critical temperature $T_c$, their densities approach each other. Halve the distance to $T_c$, and the difference in density always shrinks by the same factor, about 0.8. A rule of this kind is a *power law*, and the exponent is the one number in it that matters.",
      he: "מעריך קריטי הוא החזקה שאומרת כמה מהר גודל נעלם או גדל כשמערכת מתקרבת ל[[term:critical-point|נקודה הקריטית]] שלה. קחו נוזל ואת האדים שלו. כשמחממים אותם לעבר הטמפרטורה הקריטית $T_c$, הצפיפויות שלהם מתקרבות זו לזו. חצו את המרחק אל $T_c$, והפרש הצפיפות יקטן תמיד באותו גורם, בערך 0.8. כלל מסוג זה הוא *חוק חזקה*, והמעריך הוא המספר היחיד בו שחשוב.",
    },
    {
      en: "For the difference in density the exponent is called $\\beta$. With $x$ for the distance below $T_c$, measured as a fraction of $T_c$, the difference is proportional to $x^{\\beta}$. If $\\beta$ were 1, it would go down in a straight line. If $\\beta$ is less than 1, it holds out long and then drops steeply at the end. The figure lets you find the exponent of xenon yourself.",
      he: "בהפרש הצפיפות המעריך נקרא $\\beta$. אם $x$ הוא המרחק מתחת ל־$T_c$, כחלק מ־$T_c$, ההפרש פרופורציונלי ל־$x^{\\beta}$. אילו $\\beta$ היה 1, ההפרש היה יורד בקו ישר. כש־$\\beta$ קטן מ־1, הוא מחזיק מעמד זמן רב ואז צונח בתלילות בסוף. באיור תוכלו למצוא בעצמכם את המעריך של קסנון.",
    },
    {
      scene: "ExponentDialScene",
      caption: {
        en: "Turn the exponent until the curve runs through xenon. The points are the density of liquid xenon minus that of its vapour. The curve is a power law with your exponent. On logarithmic axes it becomes a straight line, and the exponent is its slope.",
        he: "סובבו את המעריך עד שהעקומה עוברת דרך הנקודות של קסנון. הנקודות הן הצפיפות של קסנון נוזלי פחות זו של האדים שלו. העקומה היא חוק חזקה עם המעריך שלכם. בצירים לוגריתמיים היא נעשית קו ישר, והמעריך הוא השיפוע שלו.",
      },
    },
    {
      en: "Over the wide range in the figure the best value is about 0.35. Measured much closer to the critical point, simple fluids give 0.324 to 0.327. The first theories had said 0.5.",
      he: "בתחום הרחב שבאיור הערך הטוב ביותר הוא בערך 0.35. במדידות קרובות הרבה יותר לנקודה הקריטית, זורמים פשוטים נותנים 0.324 עד 0.327. התאוריות הראשונות אמרו 0.5.",
    },
    {
      en: "This $\\beta$ is only a name for a number. It has nothing to do with $1/k_BT$, which has the same letter in [[term:boltzmann-distribution|statistical mechanics]].",
      he: "ה־$\\beta$ הזה הוא רק שם של מספר. אין לו שום קשר ל־$1/k_BT$, שמסומן באותה אות ב[[term:boltzmann-distribution|מכניקה סטטיסטית]].",
    },
  ],
  sections: [
    {
      title: { en: "One letter for each quantity", he: "אות אחת לכל גודל" },
      blocks: [
        {
          en: "Several quantities follow power laws at the same point, and each has its Greek letter. The density difference is an example of an [[term:order-parameter|order parameter]], a quantity that is zero on one side of the transition. It vanishes, so $\\beta$ stands with a plus sign. In a magnet the magnetisation takes its place.",
          he: "כמה גדלים מצייתים לחוקי חזקה באותה נקודה, ולכל אחד יש אות יוונית משלו. הפרש הצפיפות הוא דוגמה ל[[term:order-parameter|פרמטר הסדר]], גודל ששווה לאפס מצד אחד של המעבר. הוא נעלם, ולכן $\\beta$ מופיע בסימן פלוס. במגנט המגנטיזציה באה במקומו.",
        },
        {
          en: "Other quantities grow without limit. The compressibility, which says how easily the fluid gives way to pressure, grows as $|t|^{-\\gamma}$, where $t = (T - T_c)/T_c$. The [[term:correlation-length|correlation length]], the size of the patches in which the density varies together, grows as $|t|^{-\\nu}$. Come ten times closer to the critical point of a fluid, and the density difference falls to 0.47 of what it was. The patches become 4.3 times as long, and the compressibility 17 times as large.",
          he: "גדלים אחרים גדלים בלי גבול. הדחיסות, שאומרת באיזו קלות הזורם נכנע ללחץ, גדלה כמו $|t|^{-\\gamma}$, כאשר $t = (T - T_c)/T_c$. [[term:correlation-length|אורך הקורלציה]], הגודל של האזורים שבהם הצפיפות משתנה יחד, גדל כמו $|t|^{-\\nu}$. התקרבו פי עשרה לנקודה הקריטית של זורם, והפרש הצפיפות יורד ל־0.47 ממה שהיה. האזורים נעשים ארוכים פי 4.3, והדחיסות גדולה פי 17.",
        },
        {
          en: "The heat capacity has $\\alpha$, which is small, only 0.11 in fluids. $\\delta$ says how the density answers to pressure at exactly the critical temperature. $\\eta$ says how the link between two places fades with their distance there.",
          he: "לקיבול החום יש $\\alpha$, שהוא קטן, רק 0.11 בזורמים. $\\delta$ אומר איך הצפיפות מגיבה ללחץ בדיוק בטמפרטורה הקריטית. $\\eta$ אומר איך הקשר בין שני מקומות דועך שם עם המרחק ביניהם.",
        },
      ],
    },
    {
      title: { en: "Different substances, one number", he: "חומרים שונים, מספר אחד" },
      blocks: [
        {
          en: "The critical temperature has to be measured anew for each substance. Neon has 44 K and water 647 K. The exponents hardly need it.",
          he: "את הטמפרטורה הקריטית צריך למדוד מחדש לכל חומר. לנאון יש ⁦44 K⁩ ולמים ⁦647 K⁩. במעריכים כמעט אין בכך צורך.",
        },
        {
          scene: "CriticalExponentScene",
          caption: {
            en: "Ten fluids, ten critical points, nearly one slope. Each point is a density difference from the NIST tables, on logarithmic axes. Measure every fluid by its own critical temperature and density, and compare the points with the slopes 0.326 and 1/2.",
            he: "עשרה זורמים, עשר נקודות קריטיות, כמעט שיפוע אחד. כל נקודה היא הפרש צפיפות מטבלאות NIST, בצירים לוגריתמיים. מדדו כל זורם ביחידות של הטמפרטורה והצפיפות הקריטיות שלו, והשוו את הנקודות לשיפועים 0.326 ו־1/2.",
          },
        },
        {
          en: "What differs from fluid to fluid is the constant in front, the height of the line. The slope stays between 0.32 and 0.36 in this range and closes in on one value nearer the critical point. That such different things agree is called [[term:universality|universality]].",
          he: "מה ששונה מזורם לזורם הוא הקבוע שלפני החזקה, הגובה של הקו. השיפוע נשאר בין 0.32 ל־0.36 בתחום הזה, ומתכנס לערך אחד קרוב יותר לנקודה הקריטית. ההתאמה הזאת בין דברים כל כך שונים נקראת [[term:universality|אוניברסליות]].",
        },
        {
          en: "The exponents do depend on two things. One is the number of dimensions: in a flat system $\\beta$ is $1/8$, not 0.326. The other is the kind of order. Iron, whose magnetisation can point in any direction, has a measured $\\beta$ of 0.367.",
          he: "המעריכים כן תלויים בשני דברים. האחד הוא מספר הממדים: במערכת שטוחה $\\beta$ הוא $1/8$ ולא 0.326. השני הוא סוג הסדר. בברזל, שהמגנטיזציה שלו יכולה להצביע לכל כיוון, נמדד $\\beta$ של 0.367.",
        },
      ],
    },
    {
      title: { en: "They are tied together", he: "הם קשורים זה בזה" },
      blocks: [
        {
          en: "The six exponents are not six independent facts. Relations connect them, such as $\\alpha + 2\\beta + \\gamma = 2$. With the values calculated for three dimensions this gives $0.110 + 0.652 + 1.237 = 1.999$. Two numbers are enough, and the relations give the rest.",
          he: "ששת המעריכים אינם שש עובדות בלתי תלויות. יש קשרים שמחברים ביניהם, כמו $\\alpha + 2\\beta + \\gamma = 2$. עם הערכים שחושבו לשלושה ממדים זה נותן $0.110 + 0.652 + 1.237 = 1.999$. די בשני מספרים, והקשרים נותנים את השאר.",
        },
        {
          en: "Why there are power laws at all was explained by the [[term:renormalisation-group|renormalisation group]] of [[person:kenneth-wilson|Kenneth Wilson]]. At the critical point a system looks the same at every magnification. If you shrink the picture by a factor $b$, the distance from the critical point seems to grow by another factor $\\lambda$. The exponent of the correlation length is the ratio of their logarithms, $\\nu = \\ln b/\\ln\\lambda$. The page on [[/thermodynamics/critical-phenomena-and-universality|critical phenomena]] goes through the argument.",
          he: "למה יש בכלל חוקי חזקה הסבירה [[term:renormalisation-group|חבורת הרנורמליזציה]] של [[person:kenneth-wilson|קנת׳ וילסון]]. בנקודה הקריטית מערכת נראית אותו דבר בכל הגדלה. אם מקטינים את התמונה פי $b$, המרחק מהנקודה הקריטית נראה כאילו גדל בגורם אחר, $\\lambda$. המעריך של אורך הקורלציה הוא היחס בין הלוגריתמים שלהם, $\\nu = \\ln b/\\ln\\lambda$. העמוד על [[/thermodynamics/critical-phenomena-and-universality|תופעות קריטיות]] עובר על הטיעון.",
        },
        {
          en: "The older theories take every molecule to feel the average of all the others. Such a [[term:mean-field-theory|mean-field theory]] gives simple fractions: $\\beta = \\tfrac12$, $\\gamma = 1$, $\\nu = \\tfrac12$. They would be right in more than four dimensions. In three they are clearly wrong.",
          he: "התאוריות הישנות יותר מניחות שכל מולקולה מרגישה את הממוצע של כל האחרות. [[term:mean-field-theory|תורת שדה ממוצע]] כזאת נותנת שברים פשוטים: $\\beta = \\tfrac12$, $\\gamma = 1$, $\\nu = \\tfrac12$. הם היו נכונים ביותר מארבעה ממדים. בשלושה הם שגויים בבירור.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\rho_{\\text{liq}} - \\rho_{\\text{gas}} \\sim (-t)^{\\beta}, \\qquad t = \\frac{T - T_c}{T_c}",
      text: { en: "How liquid and vapour become one, below the critical temperature. The sign ∼ means proportional, close to t = 0.", he: "איך נוזל ואדים נעשים אחד, מתחת לטמפרטורה הקריטית. הסימן ∼ פירושו פרופורציונלי, קרוב ל־⁦t = 0⁩." },
      topic: CRITICAL,
    },
    {
      tex: "\\kappa \\sim |t|^{-\\gamma}, \\qquad \\xi \\sim |t|^{-\\nu}, \\qquad C \\sim |t|^{-\\alpha}",
      text: { en: "Compressibility κ, correlation length ξ and heat capacity C on the way to the critical point.", he: "הדחיסות κ, אורך הקורלציה ξ וקיבול החום C בדרך אל הנקודה הקריטית." },
      topic: CRITICAL,
    },
    {
      tex: "\\beta = \\frac{\\ln(\\Delta\\rho_1/\\Delta\\rho_2)}{\\ln(t_1/t_2)}",
      text: {
        en: "An exponent from two measurements: the density differences at two distances t₁ and t₂ from the critical temperature.",
        he: "מעריך משתי מדידות: הפרשי הצפיפות בשני מרחקים ⁦t₁⁩ ו־⁦t₂⁩ מהטמפרטורה הקריטית.",
      },
      topic: CRITICAL,
    },
    {
      tex: "\\alpha + 2\\beta + \\gamma = 2, \\qquad \\gamma = \\beta(\\delta - 1), \\qquad \\gamma = \\nu(2 - \\eta), \\qquad 2 - \\alpha = d\\,\\nu",
      text: {
        en: "The scaling relations. d is the number of dimensions of space. The last one fails for mean-field values unless d = 4.",
        he: "יחסי קנה המידה. d הוא מספר הממדים של המרחב. האחרון אינו מתקיים בערכים של שדה ממוצע, אלא אם ⁦d = 4⁩.",
      },
      topic: CRITICAL,
    },
  ],
  table: {
    title: { en: "The critical exponents and their values", he: "המעריכים הקריטיים והערכים שלהם" },
    intro: {
      en: "Mean field is the older theory. The other two columns belong to the Ising model, the simplest magnet, and the last one also to fluids.",
      he: "שדה ממוצע הוא התאוריה הישנה יותר. שתי העמודות האחרות שייכות למודל איזינג, המגנט הפשוט ביותר, והאחרונה גם לזורמים.",
    },
    header: [
      { en: "Exponent", he: "מעריך" },
      { en: "Mean field", he: "שדה ממוצע" },
      { en: "Two dimensions (exact)", he: "שני ממדים (מדויק)" },
      { en: "Three dimensions, fluids", he: "שלושה ממדים, זורמים" },
    ],
    rows: [
      [{ en: "α, heat capacity", he: "α, קיבול חום" }, "0", { en: "0 (grows as a logarithm)", he: "0 (גדל כמו לוגריתם)" }, "0.110"],
      [{ en: "β, order parameter", he: "β, פרמטר הסדר" }, "1/2", "1/8", "0.326"],
      [{ en: "γ, compressibility or susceptibility", he: "γ, דחיסות או סוספטיביליות" }, "1", "7/4", "1.237"],
      [{ en: "δ, response at the critical temperature", he: "δ, תגובה בטמפרטורה הקריטית" }, "3", "15", "4.79"],
      [{ en: "ν, correlation length", he: "ν, אורך הקורלציה" }, "1/2", "1", "0.630"],
      [{ en: "η, fading with distance at the critical temperature", he: "η, דעיכה עם המרחק בטמפרטורה הקריטית" }, "0", "1/4", "0.036"],
    ],
  },
  timeline: [
    {
      year: "1873",
      title: { en: "One half, without saying so", he: "חצי, בלי לומר זאת" },
      text: {
        en: "[[person:johannes-van-der-waals|Johannes van der Waals]] publishes his equation for real gases. Close to its critical point it implies β = 1/2 for every fluid.",
        he: "[[person:johannes-van-der-waals|יוהנס ואן דר ואלס]] מפרסם את המשוואה שלו לגזים אמיתיים. קרוב לנקודה הקריטית שלה נובע ממנה ⁦β = 1/2⁩ לכל זורם.",
      },
    },
    {
      year: "1900",
      title: { en: "A measurement nobody heeds", he: "מדידה שאיש לא שם לב אליה" },
      text: {
        en: "Jules-Émile Verschaffelt finds β near 0.34 and δ near 4.26 from measured densities and pressures, instead of 1/2 and 3. The result is hardly noticed.",
        he: "ז׳ול־אמיל ורסכאפלט מוצא מצפיפויות ומלחצים שנמדדו β קרוב ל־0.34 ו־δ קרוב ל־4.26, במקום 1/2 ו־3. התוצאה כמעט לא מעוררת תשומת לב.",
      },
    },
    {
      year: "1945",
      title: { en: "Eight fluids and a cube root", he: "שמונה זורמים ושורש שלישי" },
      text: {
        en: "Edward Guggenheim compares eight simple substances and finds that their density differences all follow a cube root, an exponent of 1/3.",
        he: "אדוארד גוגנהיים משווה שמונה חומרים פשוטים, ומוצא שהפרשי הצפיפות של כולם הולכים לפי שורש שלישי, מעריך של 1/3.",
      },
    },
    {
      year: "1948–1952",
      title: { en: "An exact exponent", he: "מעריך מדויק" },
      text: {
        en: "[[person:lars-onsager|Lars Onsager]] announces the magnetisation of the flat [[term:ising-model|Ising model]]. Chen Ning Yang publishes the proof in 1952. It vanishes with the power 1/8.",
        he: "[[person:lars-onsager|לארס אונסאגר]] מכריז על המגנטיזציה של [[term:ising-model|מודל איזינג]] השטוח. צ׳ן נינג יאנג מפרסם את ההוכחה ב־1952. היא נעלמת בחזקה 1/8.",
      },
    },
    {
      year: "1971",
      title: { en: "Where the numbers come from", he: "מאין באים המספרים" },
      text: { en: "Kenneth Wilson's renormalisation group shows how exponents can be calculated from first principles.", he: "חבורת הרנורמליזציה של קנת׳ וילסון מראה איך אפשר לחשב מעריכים מעקרונות ראשונים." },
    },
    {
      year: { en: "1984 and 1994", he: "1984 ו־1994" },
      title: { en: "Close to the point", he: "קרוב לנקודה" },
      text: { en: "Experiments on simple fluids give β = 0.327 ± 0.002 and 0.324 ± 0.002. The calculated value is 0.326.", he: "ניסויים בזורמים פשוטים נותנים ⁦β = 0.327 ± 0.002⁩ ו־⁦0.324 ± 0.002⁩. הערך שחושב הוא 0.326." },
    },
  ],
  questions: [
    {
      question: { en: "What does a critical exponent tell you?", he: "מה אומר לנו מעריך קריטי?" },
      answer: {
        en: "By what factor a quantity changes when you come closer to the critical point by a given factor. With β = 0.326, ten times closer means 0.47 times the difference in density. It does not tell you where the critical point is or how large the difference is.",
        he: "באיזה גורם משתנה גודל כשמתקרבים לנקודה הקריטית בגורם נתון. עם ⁦β = 0.326⁩, מרחק קטן פי עשרה פירושו הפרש צפיפות של 0.47 ממה שהיה. הוא לא אומר איפה הנקודה הקריטית וגם לא כמה גדול ההפרש.",
      },
    },
    {
      question: { en: "How is a critical exponent measured?", he: "איך מודדים מעריך קריטי?" },
      answer: {
        en: "Measure the quantity at several distances from the critical temperature and plot it on logarithmic axes. The slope of the straight line is the exponent. The hard part is to keep the temperature steady very close to $T_c$ and to know $T_c$ itself precisely.",
        he: "מודדים את הגודל בכמה מרחקים מהטמפרטורה הקריטית ומשרטטים אותו בצירים לוגריתמיים. השיפוע של הקו הישר הוא המעריך. החלק הקשה הוא לשמור על טמפרטורה יציבה קרוב מאוד ל־$T_c$, ולדעת במדויק את $T_c$ עצמה.",
      },
    },
    {
      question: { en: "Are critical exponents always fractions?", he: "האם מעריכים קריטיים הם תמיד שברים?" },
      answer: {
        en: "In mean-field theory and in the flat Ising model they are: 1/2, 1/8, 7/4. In three dimensions nobody has found an exact formula. The value 0.326 comes from calculation by computer and agrees with experiment.",
        he: "בתורת שדה ממוצע ובמודל איזינג השטוח, כן: 1/2, 1/8, 7/4. בשלושה ממדים איש לא מצא נוסחה מדויקת. הערך 0.326 בא מחישוב במחשב ומתאים לניסוי.",
      },
    },
    {
      question: { en: "Why is beta not one half?", he: "למה β אינו חצי?" },
      answer: {
        en: "One half follows if every molecule feels the average of the rest. Near the critical point the density varies strongly from place to place, in patches of every size, and the average is no longer a good guide.",
        he: "חצי מתקבל אם כל מולקולה מרגישה את הממוצע של השאר. ליד הנקודה הקריטית הצפיפות משתנה מאוד ממקום למקום, באזורים מכל גודל, והממוצע כבר אינו מדריך טוב.",
      },
    },
  ],
  related: [
    "critical-point",
    "universality",
    "order-parameter",
    "correlation-length",
    "mean-field-theory",
    "renormalisation-group",
    "ising-model",
    "critical-opalescence",
    "coexistence-curve",
  ],
  links: [
    {
      url: "https://arxiv.org/abs/cond-mat/0012164",
      label: { en: "A. Pelissetto and E. Vicari, Critical phenomena and renormalization-group theory: calculated and measured exponents", he: "א׳ פליסטו וא׳ ויקארי, תופעות קריטיות ותאוריית חבורת הרנורמליזציה: מעריכים מחושבים ומדודים" },
      publisher: "arXiv",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Densities of liquid and vapour for the ten fluids", he: "צפיפויות הנוזל והאדים של עשרת הזורמים" },
      publisher: "NIST Chemistry WebBook",
    },
    {
      url: "https://application.wiley-vch.de/books/sample/3527406581_ch01.pdf",
      label: { en: "Statics of critical phenomena: a textbook chapter with the story of Verschaffelt", he: "הסטטיקה של תופעות קריטיות: פרק מספר לימוד, עם הסיפור של ורסכאפלט" },
      publisher: "Wiley-VCH",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0409289",
      label: { en: "Guggenheim's formulas of 1945 for the two densities", he: "הנוסחאות של גוגנהיים מ־1945 לשתי הצפיפויות" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/0905.1886",
      label: { en: "B. Berche, M. Henkel and R. Kenna, Critical phenomena: 150 years since Cagniard de la Tour", he: "ב׳ ברש, מ׳ הנקל ור׳ קנה, תופעות קריטיות: 150 שנה מאז קניאר דה לה טור" },
      publisher: "arXiv",
    },
  ],
};
