import type { TermArticle } from "./types";

const SECOND_LAW = { branchSlug: "thermodynamics", topicSlug: "the-second-law" } as const;
const ENTROPY = { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" } as const;
const CARNOT = { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" } as const;

export const clausiusStatement: TermArticle = {
  seo: {
    title: { en: "Clausius Statement of the Second Law: Meaning and Examples", he: "ניסוח קלאוזיוס לחוק השני: הסבר ודוגמאות" },
    description: { en: "The Clausius statement: heat never moves from cold to hot unless something else changes too. Why a fridge does not break it, and the least work it needs.", he: "ניסוח קלאוזיוס: חום לא עובר מקר לחם אם שום דבר אחר לא משתנה. למה מקרר לא מפר את הכלל, וכמה עבודה הוא צריך לכל הפחות." },
  },
  definition: [
    { en: "The Clausius statement is one of the two classic ways to put the [[term:second-law-of-thermodynamics|second law of thermodynamics]]: heat cannot pass from a colder body to a warmer one if nothing else changes. No machine can have the uphill transfer of heat as its *only* result.", he: "ניסוח קלאוזיוס הוא אחת משתי הדרכים הקלאסיות לנסח את [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]]: חום לא יכול לעבור מגוף קר לגוף חם ממנו אם שום דבר אחר לא משתנה. אין מכונה שהעברת חום במעלה הטמפרטורה היא התוצאה *היחידה* שלה." },
    { en: "The weight lies on \"nothing else\". A freezer moves heat from −18 °C to a kitchen at 25 °C all day, but a motor runs while it does so, and the work ends up in the kitchen as extra heat. Pull the plug and the climb stops. What [[person:rudolf-clausius|Rudolf Clausius]] ruled out is the freezer that needs no plug.", he: "כל המשקל מונח על המילים ״שום דבר אחר״. מקפיא מעביר חום כל היום מ־⁦−18 °C⁩ למטבח של ⁦25 °C⁩, אבל בזמן הזה פועל בו מנוע, והעבודה מגיעה בסוף למטבח כתוספת חום. נתקו את התקע והטיפוס נפסק. מה ש[[person:rudolf-clausius|רודולף קלאוזיוס]] שלל הוא המקפיא שאינו צריך תקע." },
    {
      scene: "UphillHeatScene",
      caption: { en: "Lift 1000 J from cold to warm, and see what it costs. With no work the total entropy would fall, and the machine is crossed out. Add work until the line reaches zero: between −18 °C and 25 °C that takes 169 J. Any real freezer needs more.", he: "העלו ⁦1000 J⁩ מקר לחם, וראו מה זה עולה. בלי עבודה האנטרופיה הכוללת הייתה יורדת, והמכונה מסומנת באיקס. הוסיפו עבודה עד שהקו מגיע לאפס: בין ⁦−18 °C⁩ ל־⁦25 °C⁩ דרושים לכך ⁦169 J⁩. כל מקפיא אמיתי צריך יותר." },
    },
    { en: "The statement gives a direction and no number. The number comes from [[term:entropy|entropy]]: the smaller the climb in temperature, the less work it takes, and for no climb at all the least work is zero.", he: "הניסוח נותן כיוון ולא מספר. המספר בא מן [[term:entropy|האנטרופיה]]: ככל שהטיפוס בטמפרטורה קטן יותר נדרשת פחות עבודה, וכשאין טיפוס כלל העבודה המינימלית היא אפס." },
  ],
  sections: [
    {
      title: { en: "What exactly is forbidden", he: "מה בדיוק אסור" },
      blocks: [
        { en: "Picture a box between a cold and a warm body. It takes heat $Q$ from the cold one and hands the same $Q$ to the warm one. Afterwards the box is exactly as it was, no battery has run down and no weight has sunk. The energy account of this box is perfect. The Clausius statement says that no such box can be built.", he: "דמיינו תיבה בין גוף קר לגוף חם. היא לוקחת חום $Q$ מהקר ומוסרת את אותו $Q$ לחם. בסוף התיבה היא בדיוק כפי שהייתה, שום סוללה לא התרוקנה ושום משקולת לא ירדה. חשבון האנרגיה של התיבה הזאת מושלם. ניסוח קלאוזיוס אומר שאי אפשר לבנות תיבה כזאת." },
        { en: "Each part of the sentence closes a loophole. A gas can carry heat uphill once: let it expand in the cold until it has taken heat in, then squeeze it until it is hot and gives heat off. But the squeezing takes work, or else the gas ends up in a different state. Either of these counts as another change.", he: "כל חלק במשפט סותם פרצה. גז יכול לשאת חום במעלה הטמפרטורה פעם אחת: תנו לו להתפשט בקור עד שיקלוט חום, ואז דחסו אותו עד שיתחמם ויפלוט חום. אבל הדחיסה דורשת עבודה, ואם לא, הגז מסיים במצב אחר. כל אחד מהשניים נחשב שינוי אחר." },
        { en: "The statement is also about the *net* flow. A cold wall sends heat radiation to a hot stove all the time. The stove sends more, so the balance runs from hot to cold. A lens does not help either. Sunlight can be brought to a focus and heat a target to thousands of degrees, but not above the temperature of the Sun's own surface, about 5800 K. William Rankine had thought that concentrated rays might get round the rule, and Clausius wrote a whole paper to show that they do not.", he: "הניסוח עוסק בזרימה *נטו*. קיר קר שולח כל הזמן קרינת חום אל תנור חם. התנור שולח יותר, ולכן המאזן זורם מחם לקר. גם עדשה לא עוזרת. אפשר לרכז אור שמש ולחמם מטרה לאלפי מעלות, אבל לא מעל הטמפרטורה של פני השמש עצמם, בערך ⁦5800 K⁩. ויליאם רנקין חשב שקרניים מרוכזות אולי יעקפו את הכלל, וקלאוזיוס כתב מאמר שלם כדי להראות שלא." },
      ],
    },
    {
      title: { en: "How much work the climb needs", he: "כמה עבודה דורש הטיפוס" },
      blocks: [
        { en: "The cold body loses $Q/T_c$ of entropy, and the warm body gains $Q/T_h$, which is less, because the same heat counts for less where it is warmer. For 1000 J between 255 K and 298 K the shortfall is about 0.57 J/K. Work carries no entropy of its own, but once it arrives as heat in the warm body it raises the gain. The climb becomes possible when the gain has caught up with the loss.", he: "הגוף הקר מאבד $Q/T_c$ של אנטרופיה והגוף החם מקבל $Q/T_h$, שהוא פחות, כי אותו חום נחשב פחות במקום חם יותר. עבור ⁦1000 J⁩ בין ⁦255 K⁩ ל־⁦298 K⁩ חסרים בערך ⁦0.57 J/K⁩. העבודה עצמה אינה נושאת אנטרופיה, אבל כשהיא מגיעה לגוף החם כחום היא מגדילה את הרווח. הטיפוס נעשה אפשרי כשהרווח משיג את ההפסד." },
        { en: "That gives a least work of $Q(T_h - T_c)/T_c$. For a freezer it is 169 J per 1000 J, so one joule of electricity could move almost 6 J of heat. That ratio is the [[term:coefficient-of-performance|coefficient of performance]]. A [[term:refrigerator|refrigerator]] and a [[/thermodynamics/refrigerators-and-heat-pumps|heat pump]] are the same machine, judged by the heat removed or by the heat delivered.", he: "מכאן יוצאת עבודה מינימלית של $Q(T_h - T_c)/T_c$. במקפיא אלה ⁦169 J⁩ לכל ⁦1000 J⁩, כך שג׳אול אחד של חשמל היה יכול להעביר כמעט ⁦6 J⁩ של חום. היחס הזה הוא [[term:coefficient-of-performance|מקדם הביצועים]]. [[term:refrigerator|מקרר]] ו[[/thermodynamics/refrigerators-and-heat-pumps|משאבת חום]] הם אותה מכונה, ששופטים אותה לפי החום שהיא מוציאה או לפי החום שהיא מספקת." },
        { en: "Near [[term:absolute-zero|absolute zero]] the climb gets steep. To take 1 J out of liquid helium at 4.2 K and release it at 300 K costs at least 70 J, and the big plants that do it need several times as much.", he: "ליד [[term:absolute-zero|האפס המוחלט]] הטיפוס נעשה תלול. כדי להוציא ⁦1 J⁩ מהליום נוזלי ב־⁦4.2 K⁩ ולשחרר אותו ב־⁦300 K⁩ דרושים לפחות ⁦70 J⁩, והמתקנים הגדולים שעושים זאת צריכים פי כמה." },
      ],
    },
    {
      title: { en: "The same law as the Kelvin–Planck statement", he: "אותו חוק כמו ניסוח קלווין–פלאנק" },
      blocks: [
        { en: "The [[term:kelvin-planck-statement|Kelvin–Planck statement]] forbids something that looks quite different: an engine that turns heat from a single source wholly into work. Yet the two are one law. Give someone a box that lifts heat for nothing, and it can carry the waste heat of any ordinary engine back to the hot side. The pair then runs on one source. Give someone the impossible engine, and its work can drive an ordinary fridge. The pair then lifts heat for nothing.", he: "[[term:kelvin-planck-statement|ניסוח קלווין–פלאנק]] אוסר משהו שנראה שונה מאוד: מנוע שהופך לעבודה את כל החום שהוא לוקח ממקור אחד. ובכל זאת השניים הם חוק אחד. תנו למישהו תיבה שמעלה חום בחינם, והיא תוכל להחזיר לצד החם את החום שפולט מנוע רגיל. הצמד יפעל אז על מקור אחד. תנו למישהו את המנוע הבלתי אפשרי, והעבודה שלו תוכל להניע מקרר רגיל. הצמד יעלה אז חום בחינם." },
        {
          scene: "ClausiusVsKelvinScene",
          caption: { en: "Two impossible machines, and how each would make the other. Take the device that lifts heat without work and join it to an ordinary engine between 400 K and 300 K. Its cold side is left untouched, and all the heat that is used up has become work, which breaks the Kelvin–Planck statement.", he: "שתי מכונות בלתי אפשריות, ואיך כל אחת הייתה יוצרת את האחרת. קחו את המתקן שמעלה חום בלי עבודה וחברו אותו למנוע רגיל בין ⁦400 K⁩ ל־⁦300 K⁩. הצד הקר נשאר כפי שהיה, וכל החום שנוצל נעשה עבודה, וזה שובר את ניסוח קלווין–פלאנק." },
        },
        { en: "The proof uses nothing but energy bookkeeping, and the [[/thermodynamics/the-second-law|topic on the second law]] goes through both halves. Which statement a book starts from is a matter of taste. The Clausius form is closer to daily life, since everyone has seen a hot drink cool. The other is closer to engineering.", he: "ההוכחה משתמשת רק בחשבון אנרגיה, ו[[/thermodynamics/the-second-law|העמוד על החוק השני]] עובר על שני חצאיה. מאיזה ניסוח ספר מתחיל זה עניין של טעם. הניסוח של קלאוזיוס קרוב יותר לחיי היום־יום, כי כולם ראו משקה חם מתקרר. האחר קרוב יותר להנדסה." },
        { en: "Neither can be proved from the [[term:first-law-of-thermodynamics|first law]], and neither says why heat behaves this way. The reason lies in the number of ways energy can be shared among molecules. For a few molecules and a short moment the flow can run backwards by chance. For anything large enough to see, it never has.", he: "אף אחד מהם לא ניתן להוכחה מתוך [[term:first-law-of-thermodynamics|החוק הראשון]], ואף אחד מהם לא אומר למה חום מתנהג כך. הסיבה נמצאת במספר הדרכים לחלק אנרגיה בין מולקולות. אצל מולקולות מעטות ולרגע קצר הזרימה יכולה לרוץ במקרה לאחור. אצל כל דבר גדול מספיק כדי לראות אותו, זה לא קרה מעולם." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S = \\frac{Q + W}{T_h} - \\frac{Q}{T_c} \\ge 0",
      text: { en: "Heat Q leaves the cold body at T_c, and Q plus the work W arrives in the warm body at T_h, in kelvin. With W = 0 this can only hold if the second body is not warmer than the first, which is the Clausius statement.", he: "חום Q עוזב את הגוף הקר בטמפרטורה ⁦T_c⁩, ו־Q ועוד העבודה W מגיעים לגוף החם בטמפרטורה ⁦T_h⁩, בקלווין. כש־⁦W = 0⁩ זה יכול להתקיים רק אם הגוף השני אינו חם מהראשון, וזהו ניסוח קלאוזיוס." },
      topic: ENTROPY,
    },
    {
      tex: "W_{\\min} = Q\\,\\frac{T_h - T_c}{T_c}",
      text: { en: "The least work that lifts heat Q from T_c to T_h. A machine that reached it would be reversible.", he: "העבודה המינימלית שמעלה חום Q מ־⁦T_c⁩ ל־⁦T_h⁩. מכונה שהייתה מגיעה אליה הייתה הפיכה." },
      topic: CARNOT,
    },
    {
      tex: "Q_{\\text{hot}} = Q + W",
      text: { en: "The warm side always receives more than was taken from the cold side. That is why the back of a fridge warms the kitchen.", he: "הצד החם מקבל תמיד יותר ממה שנלקח מהצד הקר. לכן הגב של המקרר מחמם את המטבח." },
      topic: SECOND_LAW,
    },
  ],
  table: {
    title: { en: "The least work to lift 1000 J of heat", he: "העבודה המינימלית להעלאת ⁦1000 J⁩ של חום" },
    intro: { en: "Calculated for ideal machines between two fixed temperatures. Real ones need several times as much.", he: "מחושב למכונות אידאליות בין שתי טמפרטורות קבועות. מכונות אמיתיות צריכות פי כמה." },
    header: [
      { en: "Job", he: "המשימה" },
      { en: "From", he: "מ־" },
      { en: "To", he: "ל־" },
      { en: "Least work", he: "העבודה המינימלית" },
      { en: "Heat moved per joule", he: "חום שעובר לכל ג׳אול" },
    ],
    rows: [
      [{ en: "Air conditioner on a hot day", he: "מזגן ביום חם" }, "24 °C", "35 °C", "37 J", "27 J"],
      [{ en: "Fridge", he: "מקרר" }, "4 °C", "25 °C", "76 J", "13 J"],
      [{ en: "Heat pump for floor heating in frost", he: "משאבת חום לחימום רצפתי בכפור" }, "0 °C", "35 °C", "128 J", "7.8 J"],
      [{ en: "Freezer", he: "מקפיא" }, "−18 °C", "25 °C", "169 J", "5.9 J"],
      [{ en: "Keeping nitrogen liquid", he: "שמירת חנקן במצב נוזלי" }, "77.4 K", "300 K", "2.9 kJ", "0.35 J"],
      [{ en: "Keeping helium liquid", he: "שמירת הליום במצב נוזלי" }, "4.2 K", "300 K", "70 kJ", "0.014 J"],
    ],
  },
  timeline: [
    {
      year: "1850",
      title: { en: "The idea, without the sentence", he: "הרעיון, עוד בלי המשפט" },
      text: { en: "In a paper read in Berlin on 18 February, [[person:rudolf-clausius|Clausius]] rebuilds [[person:sadi-carnot|Carnot's]] theory of engines. If it failed, he argues, any quantity of heat could be moved from a cold body to a warm one with no other change, and that contradicts how heat behaves everywhere.", he: "במאמר שנקרא בברלין ב־18 בפברואר [[person:rudolf-clausius|קלאוזיוס]] בונה מחדש את תורת המנועים של [[person:sadi-carnot|קרנו]]. אילו הייתה שגויה, הוא טוען, היה אפשר להעביר כל כמות של חום מגוף קר לגוף חם בלי שום שינוי אחר, וזה סותר את התנהגות החום בכל מקום." },
    },
    {
      year: "1851",
      title: { en: "Thomson quotes a rival axiom", he: "תומסון מצטט אקסיומה מתחרה" },
      text: { en: "[[person:lord-kelvin|William Thomson]] sums up the axiom of Clausius in his own words: a self-acting machine cannot convey heat from one body to another at a higher temperature. He adds that his own axiom and this one follow from each other.", he: "[[person:lord-kelvin|ויליאם תומסון]] מסכם במילים שלו את האקסיומה של קלאוזיוס: מכונה שפועלת מעצמה לא יכולה להעביר חום מגוף אחד לגוף אחר שהטמפרטורה שלו גבוהה יותר. הוא מוסיף שהאקסיומה שלו וזו נובעות זו מזו." },
    },
    {
      year: "1854",
      title: { en: "The famous wording", he: "הניסוח המפורסם" },
      text: { en: "Clausius states it as a principle: \"Heat can never pass from a colder to a warmer body without some other change, connected therewith, occurring at the same time.\"", he: "קלאוזיוס מנסח את הדבר כעיקרון: ״חום לעולם לא יכול לעבור מגוף קר לגוף חם ממנו בלי ששינוי אחר, הקשור לכך, מתרחש באותו זמן״." },
    },
    {
      year: "1864",
      title: { en: "A shorter form", he: "נוסח קצר יותר" },
      text: { en: "In a note to the collected papers he offers: heat cannot by itself pass from a colder to a warmer body. He warns at once that the words \"by itself\" need explaining.", he: "בהערה לקובץ מאמריו הוא מציע: חום לא יכול לעבור מעצמו מגוף קר לגוף חם ממנו. הוא מזהיר מיד שהמילה ״מעצמו״ דורשת הסבר." },
    },
    {
      year: "1865",
      title: { en: "From a sentence to a quantity", he: "ממשפט לגודל" },
      text: { en: "Clausius names [[term:entropy|entropy]] and states the law as its tendency to grow.", he: "קלאוזיוס נותן שם ל[[term:entropy|אנטרופיה]], ומנסח את החוק כנטייה שלה לגדול." },
    },
  ],
  questions: [
    {
      question: { en: "What is the Clausius statement in simple words?", he: "מהו ניסוח קלאוזיוס במילים פשוטות?" },
      answer: { en: "Heat does not go from cold to hot for free. Something else has to change as well, usually a motor that uses up work.", he: "חום לא עובר מקר לחם בחינם. משהו אחר חייב להשתנות גם הוא, ובדרך כלל זה מנוע שצורך עבודה." },
    },
    {
      question: { en: "Does a refrigerator violate the Clausius statement?", he: "האם מקרר מפר את ניסוח קלאוזיוס?" },
      answer: { en: "No. It moves heat from cold to warm, but it runs on electricity, and that work comes out as extra heat in the kitchen. The statement forbids only a fridge that does this with no such change.", he: "לא. הוא מעביר חום מקר לחם, אבל הוא פועל על חשמל, והעבודה הזאת יוצאת כתוספת חום במטבח. הניסוח אוסר רק מקרר שעושה זאת בלי שום שינוי כזה." },
    },
    {
      question: { en: "What is the difference between the Clausius and Kelvin–Planck statements?", he: "מה ההבדל בין ניסוח קלאוזיוס לניסוח קלווין–פלאנק?" },
      answer: { en: "The Clausius statement is about moving heat from cold to hot, the [[term:kelvin-planck-statement|Kelvin–Planck statement]] about turning heat into work. They mean the same: a machine that broke one could be used to break the other.", he: "ניסוח קלאוזיוס עוסק בהעברת חום מקר לחם, ו[[term:kelvin-planck-statement|ניסוח קלווין–פלאנק]] בהפיכת חום לעבודה. המשמעות שלהם זהה: במכונה ששוברת אחד מהם היה אפשר להשתמש כדי לשבור את האחר." },
    },
    {
      question: { en: "Can heat ever flow from cold to hot?", he: "האם חום יכול אי פעם לזרום מקר לחם?" },
      answer: { en: "Yes, when work pays for it, as in a fridge or a heat pump. It cannot do so on balance by itself, whether by contact, by moving air or by radiation.", he: "כן, כשעבודה משלמת על כך, כמו במקרר או במשאבת חום. הוא לא יכול לעשות זאת מעצמו כשמסכמים את הזרימות, לא במגע, לא בתנועת אוויר ולא בקרינה." },
    },
    {
      question: { en: "Can a lens heat something hotter than the Sun?", he: "האם עדשה יכולה לחמם משהו יותר מהשמש?" },
      answer: { en: "No. However large the lens, the target cannot get hotter than the Sun's surface, about 5800 K. If it did, heat would be passing by itself from the cooler Sun to the hotter target.", he: "לא. גם עם עדשה ענקית המטרה לא יכולה להיות חמה יותר מפני השמש, בערך ⁦5800 K⁩. אחרת חום היה עובר מעצמו מהשמש הקרה יותר אל המטרה החמה יותר." },
    },
  ],
  related: ["kelvin-planck-statement", "second-law-of-thermodynamics", "refrigerator", "coefficient-of-performance", "clausius-inequality", "entropy", "irreversible-process", "heat-reservoir"],
  links: [
    { url: "https://archive.org/stream/mechanicaltheor04claugoog/mechanicaltheor04claugoog_djvu.txt", label: { en: "Clausius, The Mechanical Theory of Heat (1867): the papers of 1850 and 1854, the notes of 1864 and the memoir on concentrated rays", he: "קלאוזיוס, התאוריה המכנית של החום (1867), באנגלית: המאמרים מ־1850 ומ־1854, ההערות מ־1864 והמאמר על קרניים מרוכזות" }, publisher: "Internet Archive" },
    { url: "https://zapatopi.net/kelvin/papers/on_the_dynamical_theory_of_heat.html", label: { en: "Thomson, On the Dynamical Theory of Heat (1851)", he: "תומסון, על התאוריה הדינמית של החום (1851), באנגלית" }, publisher: "Kelvin Library, zapatopi.net" },
    { url: "https://openstax.org/books/university-physics-volume-2/pages/4-4-statements-of-the-second-law-of-thermodynamics", label: { en: "Statements of the second law and their equivalence", he: "ניסוחי החוק השני ולמה הם שקולים" }, publisher: "OpenStax" },
    { url: "https://arxiv.org/pdf/1501.07392", label: { en: "Basics of low-temperature refrigeration: the least power at 77.4 K and 4.2 K", he: "יסודות הקירור לטמפרטורות נמוכות: ההספק המינימלי ב־⁦77.4 K⁩ וב־⁦4.2 K⁩" }, publisher: "CERN, arXiv" },
  ],
};
