import type { TermArticle } from "./types";

export const ferromagnet: TermArticle = {
  seo: {
    title: { en: "What Is a Ferromagnet? Examples and Curie Temperatures", he: "מהו פרומגנט? דוגמאות וטמפרטורות קירי" },
    description: { en: "A ferromagnet is a material, such as iron or nickel, that can stay magnetised by itself. Why it does, a list of examples, and the heat that ends it.", he: "פרומגנט הוא חומר, כמו ברזל או ניקל, שיכול להישאר ממוגנט מעצמו. למה זה קורה, רשימת דוגמאות, והחום ששם לזה סוף." },
  },
  definition: [
    { en: "A ferromagnet is a material that can be a magnet by itself, with no other magnet or current near it. Iron, cobalt and nickel are the best known. Their atoms are small magnets, and neighbouring atoms line up with one another over long distances.", he: "פרומגנט הוא חומר שיכול להיות מגנט בזכות עצמו, בלי מגנט אחר או זרם בקרבתו. הברזל, הקובלט והניקל הם המוכרים ביותר. האטומים שלהם הם מגנטים קטנים, ואטומים שכנים מסתדרים באותו כיוון על פני מרחקים ארוכים." },
    { en: "Every ferromagnet has a temperature above which it stops being one. It is called the [[term:curie-temperature|Curie temperature]], and for iron it is 1043 K, or 770 °C. Heated beyond it, iron is only weakly attracted by a magnet and keeps no magnetism of its own.", he: "לכל פרומגנט יש טמפרטורה שמעליה הוא חדל להיות פרומגנט. היא נקראת [[term:curie-temperature|טמפרטורת קירי]], ובברזל היא ⁦1043 K⁩, שהם ⁦770 °C⁩. ברזל חם יותר נמשך למגנט רק בחולשה, ולא שומר על מגנטיות משלו." },
    {
      scene: "MagnetCurvesScene",
      caption: { en: "The magnetisation of four metals, from absolute zero to their end. The share of atoms that line up falls slowly at first and then faster and faster, until it reaches zero at the Curie temperature. Compare the metals at one temperature, or switch the axis to compare the shapes of their curves.", he: "המגנטיזציה של ארבע מתכות, מהאפס המוחלט ועד שהיא נעלמת. חלק האטומים שמסודרים באותו כיוון יורד לאט בהתחלה ואחר כך מהר יותר ויותר, עד שהוא מגיע לאפס בטמפרטורת קירי. השוו בין המתכות בטמפרטורה אחת, או החליפו את הציר כדי להשוות את צורות העקומות." },
    },
    { en: "The word describes the material, not its present state. An ordinary nail is a ferromagnet even when it attracts nothing. The effect itself has its own entry, [[term:ferromagnetism|ferromagnetism]].", he: "המילה מתארת את החומר, לא את מצבו ברגע זה. מסמר רגיל הוא פרומגנט גם כשהוא לא מושך דבר. לתופעה עצמה יש ערך משלה, [[term:ferromagnetism|פרומגנטיות]]." },
  ],
  sections: [
    {
      title: { en: "What makes the atoms line up", he: "מה מסדר את האטומים" },
      blocks: [
        { en: "The small magnet of an atom comes mostly from the [[term:spin|spin]] of its electrons. In most materials the spins of the electrons cancel in pairs. In iron, cobalt and nickel some are left over, and each atom has a [[term:magnetic-moment|magnetic moment]].", he: "המגנט הקטן של האטום בא בעיקר מה[[term:spin|ספין]] של האלקטרונים שלו. ברוב החומרים הספינים של האלקטרונים מתקזזים בזוגות. בברזל, בקובלט ובניקל נשארים כמה בלי בן זוג, ולכל אטום יש [[term:magnetic-moment|מומנט מגנטי]]." },
        { en: "One would expect these little magnets to hold one another in line, as compass needles do. They cannot: that force is about a thousand times too weak in iron. A little heat would destroy the order, and it would be gone within a degree or so of absolute zero.", he: "היה אפשר לצפות שהמגנטים הקטנים האלה יחזיקו זה את זה בשורה, כמו מחטי מצפן. הם לא מסוגלים לכך: בברזל הכוח הזה חלש מדי בערך פי אלף. מעט חום היה הורס את הסדר, והוא היה נעלם כבר מעלה אחת בערך מעל האפס המוחלט." },
        { en: "The true cause is electric. Electrons repel one another, and two electrons with the same spin are kept apart by the rules of quantum physics. If the outer electrons of neighbouring atoms have parallel spins, they stay farther from each other on average, and their repulsion costs less energy. This saving is called the *exchange interaction*. In some materials the balance goes the other way, and neighbours point in opposite directions.", he: "הסיבה האמיתית היא חשמלית. אלקטרונים דוחים זה את זה, וכללי הפיזיקה הקוונטית מרחיקים זה מזה שני אלקטרונים בעלי אותו ספין. אם לאלקטרונים החיצוניים של אטומים שכנים יש ספינים מקבילים, הם רחוקים יותר זה מזה בממוצע, והדחייה ביניהם עולה פחות אנרגיה. החיסכון הזה נקרא *אינטראקציית החילוף*. בחלק מהחומרים המאזן הפוך, והשכנים פונים לכיוונים מנוגדים." },
      ],
    },
    {
      title: { en: "Why a nail is not a magnet", he: "למה מסמר אינו מגנט" },
      blocks: [
        { en: "Inside a piece of iron the atoms agree only within regions called [[term:magnetic-domain|domains]]. The regions point in different directions, and their effects cancel outside. The arrangement saves energy, because one great magnet would have to fill the space around it with a field.", he: "בתוך גוש ברזל האטומים מסכימים ביניהם רק בתוך אזורים שנקראים [[term:magnetic-domain|תחומים]]. התחומים פונים לכיוונים שונים, והשפעותיהם מתקזזות בחוץ. הסידור הזה חוסך אנרגיה, כי מגנט אחד גדול היה צריך למלא בשדה את המרחב סביבו." },
        { en: "Bring a magnet close, and the domains that point along its field grow at the expense of the others. The nail becomes a magnet and is attracted. Take the magnet away, and in soft iron most of the order is lost again. In hardened steel the borders between domains are caught on flaws in the metal, and much of the magnetisation stays.", he: "קרבו מגנט, והתחומים שפונים בכיוון השדה שלו גדלים על חשבון האחרים. המסמר נעשה מגנט ונמשך. הרחיקו את המגנט, ובברזל רך רוב הסדר אובד שוב. בפלדה מוקשה הגבולות בין התחומים נתפסים בפגמים של המתכת, וחלק גדול מהמגנטיזציה נשאר." },
        {
          scene: "FieldSwingScene",
          caption: { en: "A model magnet in a field that swings one way and then the other. Below the critical temperature the magnetisation stays when the field returns to zero, and an opposing field is needed to undo it. The path makes a loop. Raise the temperature, and the loop closes until the magnetisation simply follows the field.", he: "מגנט מודל בשדה שמתנדנד לכיוון אחד ואחר כך לכיוון ההפוך. מתחת לטמפרטורה הקריטית המגנטיזציה נשארת כשהשדה חוזר לאפס, ודרוש שדה מנוגד כדי לבטל אותה. המסלול יוצר לולאה. העלו את הטמפרטורה, והלולאה נסגרת עד שהמגנטיזציה פשוט עוקבת אחרי השדה." },
        },
        { en: "The loop is called a [[term:hysteresis-loop|hysteresis loop]], and its width separates two uses. A permanent magnet needs a wide loop, so that nothing undoes it by accident. The core of a transformer needs a narrow one, because it is turned over a hundred times a second or more, and every turn wastes energy in proportion to the area of the loop. The page on [[/electromagnetism/ferromagnetism-and-hysteresis|ferromagnetism and hysteresis]] follows the domains through one full turn.", he: "הלולאה נקראת [[term:hysteresis-loop|לולאת היסטרזיס]], והרוחב שלה מפריד בין שני שימושים. מגנט קבוע צריך לולאה רחבה, כדי ששום דבר לא יבטל אותו בטעות. הליבה של שנאי צריכה לולאה צרה, כי הופכים אותה מאה פעמים בשנייה או יותר, וכל היפוך מבזבז אנרגיה ביחס לשטח הלולאה. העמוד על [[/electromagnetism/ferromagnetism-and-hysteresis|פרומגנטיות והיסטרזיס]] עוקב אחרי התחומים לאורך מחזור שלם אחד." },
      ],
    },
    {
      title: { en: "The end of the order", he: "סוף הסדר" },
      blocks: [
        { en: "Heat makes the atoms point astray. Each one that does weakens the hold on its neighbours, and so the loss speeds up. At the Curie temperature it is complete. Unlike melting, the change takes no latent heat: the magnetisation falls to zero without a jump, as the curves show. It is a continuous [[term:phase-transition|phase transition]].", he: "החום גורם לאטומים לסטות מהכיוון. כל אטום שסוטה מחליש את האחיזה בשכניו, ולכן האובדן מואץ. בטמפרטורת קירי הוא שלם. בניגוד להתכה, השינוי לא דורש חום כמוס: המגנטיזציה יורדת לאפס בלי קפיצה, כמו שהעקומות מראות. זהו [[term:phase-transition|מעבר פאזה]] רציף." },
        { en: "Above that temperature the metal is a [[term:paramagnetism|paramagnet]]. The atoms are still small magnets, and a strong field can line up some of them, but only as long as it is there. Cooled again, the metal is a ferromagnet again, though its former magnetisation is lost.", he: "מעל הטמפרטורה הזאת המתכת היא [[term:paramagnetism|פאראמגנט]]. האטומים הם עדיין מגנטים קטנים, ושדה חזק יכול לסדר חלק מהם, אבל רק כל עוד הוא שם. כשהמתכת מתקררת היא שוב פרומגנט, אבל המגנטיזציה הקודמת שלה אבדה." },
        { en: "The [[term:ising-model|Ising model]] is the simplest description of all this: a grid of arrows that prefer to agree. It gives the sharp temperature and the loop. The page on [[/thermodynamics/critical-phenomena-and-universality|critical phenomena]] shows what it gets exactly right and why iron follows a slightly different law.", he: "[[term:ising-model|מודל איזינג]] הוא התיאור הפשוט ביותר של כל זה: סריג של חצים שמעדיפים להסכים. הוא נותן את הטמפרטורה החדה ואת הלולאה. העמוד על [[/thermodynamics/critical-phenomena-and-universality|תופעות קריטיות]] מראה במה הוא מדויק לגמרי, ולמה הברזל מציית לחוק קצת אחר." },
      ],
    },
    {
      title: { en: "Relatives of the ferromagnet", he: "קרובי המשפחה של הפרומגנט" },
      blocks: [
        { en: "Magnetite, the mineral of the ancient lodestone, is not a ferromagnet in the strict sense. Its atoms point in two opposite directions, but the two groups are unequal, and a part is left over. Such a material is called a *ferrimagnet*. The ceramic magnets on refrigerator doors are of this kind. To the hand there is no difference, and older books call both ferromagnets.", he: "מגנטיט, המינרל של האבן השואבת מהעת העתיקה, אינו פרומגנט במובן המדויק. האטומים שלו פונים לשני כיוונים מנוגדים, אבל שתי הקבוצות אינן שוות, וחלק נשאר. חומר כזה נקרא *פרימגנט*. המגנטים הקרמיים שעל דלתות המקררים הם מהסוג הזה. ביד לא מרגישים שום הבדל, ובספרים ישנים שניהם נקראים פרומגנטים." },
        { en: "If the two groups are equal, everything cancels, and the material is an *antiferromagnet*. Louis Néel sorted out these kinds in 1948.", he: "אם שתי הקבוצות שוות, הכול מתקזז, והחומר הוא *אנטי־פרומגנט*. לואי נאל עשה סדר בסוגים האלה ב־1948." },
      ],
    },
  ],
  formulas: [
    {
      tex: "M(T) = 0 \\quad\\text{for } T \\ge T_c",
      text: { en: "Above the Curie temperature no magnetisation is left without a field.", he: "מעל טמפרטורת קירי לא נשארת שום מגנטיזציה בלי שדה." },
      topic: { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
    },
    {
      tex: "m^{a} + \\left(\\frac{T}{T_c}\\right)^{a} = 1",
      text: { en: "A simple curve that follows the measured magnetisation m, as a share of its largest value. The exponent a is 3.0 for iron and 2.7 for nickel and cobalt.", he: "עקומה פשוטה שעוקבת אחרי המגנטיזציה המדודה m, כחלק מהערך הגדול ביותר שלה. המעריך a הוא 3.0 בברזל ו־2.7 בניקל ובקובלט." },
    },
    {
      tex: "\\chi = \\frac{C}{T - T_c}",
      text: { en: "The Curie–Weiss law: how strongly the material answers a weak field well above its Curie temperature.", he: "חוק קירי–וייס: כמה חזק החומר מגיב לשדה חלש, הרבה מעל טמפרטורת קירי שלו." },
      topic: { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
    },
  ],
  table: {
    title: { en: "Curie temperatures", he: "טמפרטורות קירי" },
    intro: { en: "Rounded values. Sources differ by a few degrees, for cobalt by about 12. The last material is a ferrimagnet.", he: "ערכים מעוגלים. בין המקורות יש הבדלים של כמה מעלות, ובקובלט של כ־12. החומר האחרון הוא פרימגנט." },
    header: [{ en: "Material", he: "חומר" }, { en: "Curie temperature (K)", he: "טמפרטורת קירי (K)" }, { en: "In °C", he: "ב־⁦°C⁩" }],
    rows: [
      [{ en: "Cobalt", he: "קובלט" }, { en: "1388", he: "1388" }, { en: "1115", he: "1115" }],
      [{ en: "Iron", he: "ברזל" }, { en: "1043", he: "1043" }, { en: "770", he: "770" }],
      [{ en: "Manganese–bismuth, MnBi", he: "מנגן–ביסמוט, ⁦MnBi⁩" }, { en: "630", he: "630" }, { en: "357", he: "357" }],
      [{ en: "Nickel", he: "ניקל" }, { en: "627", he: "627" }, { en: "354", he: "354" }],
      [{ en: "Neodymium magnet, Nd₂Fe₁₄B", he: "מגנט ניאודימיום, ⁦Nd₂Fe₁₄B⁩" }, { en: "593", he: "593" }, { en: "320", he: "320" }],
      [{ en: "Chromium dioxide, CrO₂", he: "כרום דו־חמצני, ⁦CrO₂⁩" }, { en: "386", he: "386" }, { en: "113", he: "113" }],
      [{ en: "Gadolinium", he: "גדוליניום" }, { en: "292", he: "292" }, { en: "19", he: "19" }],
      [{ en: "Dysprosium", he: "דיספרוסיום" }, { en: "88", he: "88" }, { en: "−185", he: "⁦−185⁩" }],
      [{ en: "Europium oxide, EuO", he: "אירופיום חמצני, ⁦EuO⁩" }, { en: "69", he: "69" }, { en: "−204", he: "⁦−204⁩" }],
      [{ en: "Magnetite, Fe₃O₄", he: "מגנטיט, ⁦Fe₃O₄⁩" }, { en: "858", he: "858" }, { en: "585", he: "585" }],
    ],
  },
  timeline: [
    { year: { en: "6th century BC", he: "המאה ה־6 לפנה״ס" }, title: { en: "Lodestone", he: "האבן השואבת" }, text: { en: "Later Greek writers report that Thales of Miletus knew the pull of lodestone on iron.", he: "סופרים יוונים מאוחרים יותר מספרים שתאלס ממילטוס הכיר את המשיכה של האבן השואבת לברזל." } },
    { year: "1895", title: { en: "Curie's measurements", he: "המדידות של קירי" }, text: { en: "[[person:pierre-curie|Pierre Curie]] studies how magnetism changes with heat. The temperature at which a ferromagnet loses it is named after him.", he: "[[person:pierre-curie|פייר קירי]] חוקר איך המגנטיות משתנה עם החום. הטמפרטורה שבה פרומגנט מאבד אותה נקראת על שמו." } },
    { year: "1907", title: { en: "The molecular field", he: "השדה המולקולרי" }, text: { en: "[[person:pierre-weiss|Pierre Weiss]] assumes a strong inner field that lines the atoms up, and regions that point in different directions.", he: "[[person:pierre-weiss|פייר וייס]] מניח שדה פנימי חזק שמסדר את האטומים, ואזורים שפונים לכיוונים שונים." } },
    { year: "1920", title: { en: "Arrows on a grid", he: "חצים על סריג" }, text: { en: "[[person:wilhelm-lenz|Wilhelm Lenz]] proposes the model that [[person:ernst-ising|Ernst Ising]] will study.", he: "[[person:wilhelm-lenz|וילהלם לנץ]] מציע את המודל ש[[person:ernst-ising|ארנסט איזינג]] יחקור." } },
    { year: "1928", title: { en: "The true cause", he: "הסיבה האמיתית" }, text: { en: "Werner Heisenberg explains Weiss's inner field by the exchange of electrons between atoms, a quantum effect.", he: "ורנר הייזנברג מסביר את השדה הפנימי של וייס בחילוף של אלקטרונים בין אטומים, תופעה קוונטית." } },
    { year: "1931", title: { en: "Domains seen", he: "רואים את התחומים" }, text: { en: "Francis Bitter makes the borders of domains visible with fine magnetic powder.", he: "פרנסיס ביטר הופך את הגבולות של התחומים לגלויים לעין בעזרת אבקה מגנטית דקה." } },
    { year: "1948", title: { en: "Ferrimagnets", he: "פרימגנטים" }, text: { en: "Louis Néel shows that magnetite and its relatives are ordered in a different way from iron.", he: "לואי נאל מראה שהסדר במגנטיט ובקרוביו שונה מהסדר בברזל." } },
  ],
  questions: [
    { question: { en: "Which metals are ferromagnetic?", he: "אילו מתכות הן פרומגנטיות?" }, answer: { en: "At room temperature the common ones are iron, cobalt and nickel, with many of their alloys. Gadolinium joins them just below 20 °C, and several other rare earths do so in the cold. Aluminium, copper and gold are not ferromagnets.", he: "בטמפרטורת החדר, המוכרות הן ברזל, קובלט וניקל, ורבות מהסגסוגות שלהן. גדוליניום מצטרף אליהן מעט מתחת ל־⁦20 °C⁩, וכמה מתכות נדירות אחרות מצטרפות בקור. אלומיניום, נחושת וזהב אינם פרומגנטים." } },
    { question: { en: "Is stainless steel ferromagnetic?", he: "האם פלדת אל־חלד היא פרומגנטית?" }, answer: { en: "It depends on the kind. The atoms of many kitchen and marine steels are stacked in a way that prevents the order, although the metal is mostly iron. Other stainless steels, such as those of knives, are attracted by a magnet. Being iron is not enough: the crystal decides too.", he: "זה תלוי בסוג. בהרבה פלדות של מטבחים ושל כלי שיט האטומים ערוכים בצורה שמונעת את הסדר, אף שהמתכת היא ברובה ברזל. פלדות אל־חלד אחרות, כמו אלה של סכינים, נמשכות למגנט. לא מספיק להיות ברזל: גם הגביש קובע." } },
    { question: { en: "What is the difference between a ferromagnet and a permanent magnet?", he: "מה ההבדל בין פרומגנט למגנט קבוע?" }, answer: { en: "A permanent magnet is a piece that has been magnetised and keeps it. A ferromagnet is a material that can be magnetised. Every nail is made of one, but few nails are permanent magnets.", he: "מגנט קבוע הוא חפץ שמגנטו אותו והוא נשאר ממוגנט. פרומגנט הוא חומר שאפשר למגנט. כל מסמר עשוי מחומר כזה, אבל מעט מסמרים הם מגנטים קבועים." } },
    { question: { en: "What happens if you heat a magnet?", he: "מה קורה כשמחממים מגנט?" }, answer: { en: "It grows weaker, and at the Curie temperature it loses its magnetism completely. Many magnets are damaged well before that, because their domains turn over. After cooling the material can be magnetised again.", he: "הוא נחלש, ובטמפרטורת קירי הוא מאבד את המגנטיות שלו לגמרי. מגנטים רבים נפגעים הרבה לפני כן, כי התחומים שלהם מתהפכים. אחרי שהחומר מתקרר אפשר למגנט אותו שוב." } },
    { question: { en: "Can a liquid be a ferromagnet?", he: "האם נוזל יכול להיות פרומגנט?" }, answer: { en: "The common ones lose their order long before they melt. Iron melts at 1811 K but is a ferromagnet only up to 1043 K. The liquids sold as ferrofluids are tiny solid magnets floating in oil or water.", he: "החומרים המוכרים מאבדים את הסדר הרבה לפני שהם ניתכים. הברזל ניתך ב־⁦1811 K⁩, אבל הוא פרומגנט רק עד ⁦1043 K⁩. הנוזלים שנמכרים בשם נוזלים מגנטיים (ferrofluids) הם מגנטים מוצקים זעירים שמרחפים בשמן או במים." } },
  ],
  related: ["ferromagnetism", "curie-temperature", "magnetic-domain", "hysteresis-loop", "paramagnetism", "spin", "ising-model", "magnetization", "phase-transition"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Ferromagnetism", label: { en: "Ferromagnetism", he: "פרומגנטיות" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Curie_temperature", label: { en: "Curie temperature", he: "טמפרטורת קירי" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/abs/2604.03704", label: { en: "Shape of temperature dependence of spontaneous magnetization of various ferromagnets (2026)", he: "הצורה של התלות בטמפרטורה של המגנטיזציה הספונטנית בפרומגנטים שונים (2026)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1903.07031", label: { en: "N. Singh, A brief history of magnetism (2019)", he: "נ׳ סינג, תולדות המגנטיות בקיצור (2019)" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Magnetic_domain", label: { en: "Magnetic domain", he: "תחום מגנטי" }, publisher: "Wikipedia" },
    { url: "https://www.phase-trans.msm.cam.ac.uk/2003/Vicky.Yardley/Chapter03.pdf", label: { en: "V. Yardley, Magnetic domains (2003)", he: "ו׳ ירדלי, תחומים מגנטיים (2003)" }, publisher: "University of Cambridge" },
  ],
};
