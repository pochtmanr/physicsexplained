import type { TermArticle } from "./types";

const ENTROPY = { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" } as const;

export const clausiusInequality: TermArticle = {
  seo: {
    title: { en: "What Is the Clausius Inequality? Meaning and Examples", he: "אי־שוויון קלאוזיוס: מה הוא אומר, עם דוגמאות" },
    description: { en: "Divide each bit of heat by the temperature it comes from and add up over a cycle: the sum is never above zero. What that means, with worked numbers.", he: "חלקו כל מנת חום בטמפרטורה שממנה באה וסכמו לאורך מחזור: הסכום אף פעם אינו מעל אפס. מה זה אומר, עם מספרים מחושבים." },
  },
  definition: [
    { en: "The Clausius inequality is a test that every engine, fridge or other machine running in a cycle has to pass. Take each portion of heat the machine receives, divide it by the temperature of the body it comes from, and count heat given off as negative. Added up over a whole cycle, the result is never above zero.", he: "אי־שוויון קלאוזיוס הוא מבחן שכל מנוע, מקרר או מכונה אחרת שפועלת במחזור חייבים לעבור. קחו כל מנת חום שהמכונה מקבלת, חלקו אותה בטמפרטורה של הגוף שממנו באה, וספרו חום שנפלט כשלילי. כשמסכמים לאורך מחזור שלם, התוצאה אף פעם אינה מעל אפס." },
    { en: "An example: an engine takes 1000 J from a boiler at 600 K and gives 500 J to cooling water at 300 K. The first entry is $1000/600 = 1.67$ J/K, the second $-500/300 = -1.67$ J/K. The sum is zero, and this is the best engine possible. If it gave off only 400 J the sum would be $+0.33$ J/K, and no such engine can exist. If it gives off more, the sum is below zero, as in every real machine.", he: "דוגמה: מנוע לוקח ⁦1000 J⁩ מדוד ב־⁦600 K⁩ ומוסר ⁦500 J⁩ למי קירור ב־⁦300 K⁩. הרישום הראשון הוא $1000/600 = 1.67$ ⁦J/K⁩, והשני $-500/300 = -1.67$ ⁦J/K⁩. הסכום הוא אפס, וזה המנוע הטוב ביותר האפשרי. אילו פלט רק ⁦400 J⁩, הסכום היה $+0.33$ ⁦J/K⁩, ומנוע כזה לא יכול להתקיים. אם הוא פולט יותר, הסכום מתחת לאפס, כמו בכל מכונה אמיתית." },
    {
      scene: "ClausiusSumScene",
      caption: { en: "Heat over temperature, added up once round the cycle. The solid line uses the temperatures of the reservoirs, 600 K and 300 K, and ends at −0.45 J/K. The dashed line uses those of the gas and comes back to zero. The difference comes from the 50 K that drive the heat across at each end. Close the gap and both end at zero.", he: "חום חלקי טמפרטורה, בסכום לאורך מחזור אחד. הקו הרציף משתמש בטמפרטורות של המאגרים, ⁦600 K⁩ ו־⁦300 K⁩, ומסתיים ב־⁦−0.45 J/K⁩. הקו המקווקו משתמש בטמפרטורות של הגז וחוזר לאפס. ההפרש בא מ־⁦50 K⁩ שמעבירים את החום בכל קצה. סגרו את הפער ושניהם יסתיימו באפס." },
    },
    { en: "In symbols the sum is an integral round the cycle, $\\oint \\delta Q/T \\le 0$. Here $\\delta Q$ is a small amount of heat that enters the machine, and $T$ is the temperature of the [[term:heat-reservoir|reservoir]] it comes from. The equals sign holds for a [[term:reversible-process|reversible]] cycle.", he: "בסימנים, הסכום הוא אינטגרל לאורך המחזור, $\\oint \\delta Q/T \\le 0$. כאן $\\delta Q$ הוא כמות קטנה של חום שנכנסת למכונה, ו־$T$ היא הטמפרטורה של [[term:heat-reservoir|המאגר]] שממנו היא באה. סימן השוויון מתקיים במחזור [[term:reversible-process|הפיך]]." },
  ],
  sections: [
    {
      title: { en: "Which temperature goes in", he: "איזו טמפרטורה מציבים" },
      blocks: [
        { en: "Many mistakes with the inequality come from this one point. $T$ is the temperature of the body at the boundary that supplies or receives the heat. It is not the temperature inside the engine. In the figure the gas is 50 K cooler than the boiler while it is heated and 50 K warmer than the water while it is cooled, because heat needs a difference of temperature to flow.", he: "הרבה טעויות עם האי־שוויון באות מהנקודה הזאת. $T$ היא הטמפרטורה של הגוף שבגבול, זה שנותן את החום או קולט אותו. היא אינה הטמפרטורה שבתוך המנוע. באיור הגז קר מהדוד ב־⁦50 K⁩ בזמן שהוא מתחמם, וחם מהמים ב־⁦50 K⁩ בזמן שהוא מתקרר, כי חום צריך הפרש טמפרטורות כדי לזרום." },
        { en: "With the temperatures of the gas the sum in the figure is zero for good and bad engines alike, because the gas always returns to its first state. All the difference between a good engine and a bad one is in the gaps, and only the temperatures of the reservoirs notice them. In a reversible cycle there are no gaps, and it does not matter which temperature you take.", he: "עם הטמפרטורות של הגז הסכום באיור הוא אפס גם במנוע טוב וגם במנוע גרוע, כי הגז תמיד חוזר למצבו הראשון. כל ההבדל בין מנוע טוב לגרוע נמצא בפערים, ורק הטמפרטורות של המאגרים מבחינות בהם. במחזור הפיך אין פערים, ואין חשיבות לשאלה איזו טמפרטורה לוקחים." },
        { en: "Clausius himself, when he printed the inequality in 1862, called $T$ the temperature of the body that changes. Modern books take the reservoir, which also covers machines whose inside has no single temperature.", he: "קלאוזיוס עצמו, כשהדפיס את האי־שוויון ב־1862, קרא ל־$T$ הטמפרטורה של הגוף שמשתנה. בספרים מודרניים לוקחים את המאגר, וכך האי־שוויון חל גם על מכונות שאין בתוכן טמפרטורה אחת." },
      ],
    },
    {
      title: { en: "Why it is true", he: "למה הוא נכון" },
      blocks: [
        { en: "The inequality is the [[term:second-law-of-thermodynamics|second law]] written as a sum. A reservoir that gives off heat $\\delta Q$ at temperature $T$ loses $\\delta Q/T$ of [[term:entropy|entropy]]. So the Clausius sum is all the entropy the reservoirs have lost, and minus that sum is what they have gained. The machine is back in its starting state and has gained none. If the sum were above zero, the total entropy would have fallen.", he: "האי־שוויון הוא [[term:second-law-of-thermodynamics|החוק השני]] כתוב כסכום. מאגר שמוסר חום $\\delta Q$ בטמפרטורה $T$ מאבד $\\delta Q/T$ של [[term:entropy|אנטרופיה]]. לכן הסכום של קלאוזיוס הוא כל האנטרופיה שהמאגרים איבדו, ומינוס הסכום הזה הוא מה שהם הרוויחו. המכונה חזרה למצב ההתחלה שלה ולא הרוויחה כלום. אילו הסכום היה מעל אפס, האנטרופיה הכוללת הייתה יורדת." },
        { en: "Historically it went the other way round. Clausius did not have entropy yet. He started from the rule that heat does not climb from cold to hot by itself, the [[term:clausius-statement|Clausius statement]], and derived the inequality from it. The [[/thermodynamics/entropy-and-the-clausius-inequality|topic on entropy]] gives a proof of this kind for any cycle at all.", he: "מבחינה היסטורית זה הלך הפוך. לקלאוזיוס עוד לא הייתה אנטרופיה. הוא יצא מהכלל שחום לא מטפס מעצמו מקר לחם, [[term:clausius-statement|ניסוח קלאוזיוס]], וגזר ממנו את האי־שוויון. [[/thermodynamics/entropy-and-the-clausius-inequality|העמוד על אנטרופיה]] נותן הוכחה מהסוג הזה לכל מחזור שהוא." },
      ],
    },
    {
      title: { en: "How entropy comes out of it", he: "איך האנטרופיה יוצאת ממנו" },
      blocks: [
        { en: "The case of equality was the great discovery. If the sum is zero for every reversible cycle, then going from one state to another adds up to the same number on every reversible path. A number that depends only on the two states must be the change of a [[term:state-function|state function]]. Clausius named it entropy in 1865.", he: "מקרה השוויון היה התגלית הגדולה. אם הסכום הוא אפס בכל מחזור הפיך, אז המעבר ממצב אחד לאחר נותן אותו מספר בכל מסלול הפיך. מספר שתלוי רק בשני המצבים חייב להיות השינוי של [[term:state-function|פונקציית מצב]]. קלאוזיוס קרא לה אנטרופיה ב־1865." },
        { en: "For a process that is not a cycle the inequality becomes a comparison: the entropy a body gains is at least the sum of $\\delta Q/T$ over the heat it receives. A kilogram of water warmed from 20 °C to 100 °C gains 1010 J/K, however it is done. Warmed by a single bath at 100 °C, it receives from the bath only 897 J/K. The missing 113 J/K were made on the way.", he: "בתהליך שאינו מחזור האי־שוויון נעשה השוואה: האנטרופיה שגוף מקבל היא לפחות הסכום של $\\delta Q/T$ על החום שהוא קולט. קילוגרם של מים שמתחמם מ־⁦20 °C⁩ ל־⁦100 °C⁩ מקבל ⁦1010 J/K⁩, לא משנה איך עושים זאת. אם מחמם אותו אמבט יחיד של ⁦100 °C⁩, הוא מקבל מהאמבט רק ⁦897 J/K⁩. ⁦113 J/K⁩ החסרים נוצרו בדרך." },
        {
          scene: "HeatingInStepsScene",
          caption: { en: "Warm water with one bath, or with a row of them. The water always gains 1010 J/K. The baths lose less, and the gap between the two is the curve. With twenty baths the gap shrinks to about 6 J/K, close to the equals sign in the inequality of Clausius.", he: "חממו מים באמבט אחד, או בשורה של אמבטים. המים מקבלים תמיד ⁦1010 J/K⁩. האמבטים מאבדים פחות, והפער בין השניים הוא העקומה. עם עשרים אמבטים הפער מצטמצם לכ־⁦6 J/K⁩, קרוב לסימן השוויון באי־שוויון קלאוזיוס." },
        },
      ],
    },
    {
      title: { en: "What a sum below zero costs", he: "מה עולה סכום מתחת לאפס" },
      blocks: [
        { en: "The amount by which the sum falls short of zero is the entropy made in one cycle. Multiply it by the temperature of the cold reservoir, and you have the work that was lost compared with an ideal engine. In the first figure that is $0.45 \\times 300 = 136$ J: the engine does 364 J where 500 J were possible.", he: "המרחק של הסכום מתחת לאפס הוא האנטרופיה שנוצרה במחזור אחד. כפלו אותה בטמפרטורה של המאגר הקר, ותקבלו את העבודה שאבדה לעומת מנוע אידאלי. באיור הראשון זה $0.45 \\times 300 = 136$ ⁦J⁩: המנוע עושה ⁦364 J⁩ במקום ⁦500 J⁩ שהיו אפשריים." },
        {
          scene: "ReversibleVsIrreversibleDsScene",
          caption: { en: "The same 1000 J, once straight across and once through an engine. Heat that simply flows from 600 K to 300 K makes 1.67 J/K of entropy and does no work. An ideal engine makes none and does 500 J. Lower its quality and see work turn into new entropy, joule by joule.", he: "אותם ⁦1000 J⁩, פעם ישר לצד השני ופעם דרך מנוע. חום שפשוט זורם מ־⁦600 K⁩ ל־⁦300 K⁩ יוצר ⁦1.67 J/K⁩ של אנטרופיה ולא עושה עבודה. מנוע אידאלי לא יוצר אנטרופיה ועושה ⁦500 J⁩. הורידו את האיכות שלו וראו איך עבודה הופכת לאנטרופיה חדשה, ג׳אול אחרי ג׳אול." },
        },
        { en: "Engineers use the sum as a check. If a design or a data sheet gives a result above zero, there is a mistake in it, or somebody is selling a [[term:perpetual-motion|perpetual motion]] machine.", he: "מהנדסים משתמשים בסכום לבדיקה. אם תכנון או דף נתונים נותנים תוצאה מעל אפס, יש בהם טעות, או שמישהו מוכר מכונת [[term:perpetual-motion|תנועה נצחית]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\oint \\frac{\\delta Q}{T} \\le 0",
      text: { en: "The inequality for any cycle. δQ is heat that enters the system, negative when it leaves, and T the temperature of the reservoir at the boundary, in kelvin.", he: "האי־שוויון לכל מחזור. ⁦δQ⁩ הוא חום שנכנס למערכת, שלילי כשהוא יוצא, ו־T היא הטמפרטורה של המאגר שבגבול, בקלווין." },
      topic: ENTROPY,
    },
    {
      tex: "\\frac{Q_h}{T_h} - \\frac{Q_c}{T_c} \\le 0",
      text: { en: "The same for an engine with two reservoirs. Solved for the work it gives the Carnot limit.", he: "אותו דבר למנוע עם שני מאגרים. אם מחלצים ממנו את העבודה, מקבלים את גבול קרנו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\Delta S \\ge \\int \\frac{\\delta Q}{T}",
      text: { en: "For a process that is not a cycle: a body gains at least as much entropy as the heat brings with it. For an isolated body no heat enters, so its entropy cannot fall.", he: "לתהליך שאינו מחזור: גוף מקבל לפחות את האנטרופיה שהחום מביא איתו. לגוף מבודד לא נכנס חום, ולכן האנטרופיה שלו לא יכולה לרדת." },
      topic: ENTROPY,
    },
    {
      tex: "\\oint \\frac{\\delta Q_{\\text{rev}}}{T} = 0",
      text: { en: "For a reversible cycle the sum is exactly zero. This is what makes entropy a state function.", he: "במחזור הפיך הסכום הוא אפס בדיוק. זה מה שעושה את האנטרופיה לפונקציית מצב." },
      topic: ENTROPY,
    },
  ],
  table: {
    title: { en: "Six machines put to the test", he: "שש מכונות במבחן" },
    intro: { en: "For 1000 J taken in by each. The first two and the last two are worked examples, the coal station and the sea plant use typical real efficiencies of 40% and 3%.", he: "לכל אחת נכנסים ⁦1000 J⁩. שתי הראשונות ושתי האחרונות הן דוגמאות מחושבות. לתחנה הפחמית ולתחנת הים נלקחו נצילויות אמיתיות אופייניות של 40% ו־3%." },
    header: [
      { en: "Machine", he: "המכונה" },
      { en: "Heat taken in", he: "חום שנקלט" },
      { en: "Heat given off", he: "חום שנפלט" },
      { en: "Sum", he: "הסכום" },
      { en: "Verdict", he: "פסק הדין" },
    ],
    rows: [
      [{ en: "Ideal engine", he: "מנוע אידאלי" }, { en: "1000 J at 600 K", he: "⁦1000 J⁩ ב־⁦600 K⁩" }, { en: "500 J at 300 K", he: "⁦500 J⁩ ב־⁦300 K⁩" }, "0", { en: "Reversible", he: "הפיך" }],
      [{ en: "Engine with 50 K gaps", he: "מנוע עם פערים של ⁦50 K⁩" }, { en: "1000 J at 600 K", he: "⁦1000 J⁩ ב־⁦600 K⁩" }, { en: "636 J at 300 K", he: "⁦636 J⁩ ב־⁦300 K⁩" }, "−0.45 J/K", { en: "Possible", he: "אפשרי" }],
      [{ en: "Coal power station", he: "תחנת כוח פחמית" }, { en: "1000 J at 810 K", he: "⁦1000 J⁩ ב־⁦810 K⁩" }, { en: "600 J at 300 K", he: "⁦600 J⁩ ב־⁦300 K⁩" }, "−0.77 J/K", { en: "Possible", he: "אפשרי" }],
      [{ en: "Plant on warm sea water", he: "תחנה על מי ים חמים" }, { en: "1000 J at 299 K", he: "⁦1000 J⁩ ב־⁦299 K⁩" }, { en: "970 J at 277 K", he: "⁦970 J⁩ ב־⁦277 K⁩" }, "−0.16 J/K", { en: "Possible", he: "אפשרי" }],
      [{ en: "Freezer using 500 J of work", he: "מקפיא שצורך ⁦500 J⁩ של עבודה" }, { en: "1000 J at 255 K", he: "⁦1000 J⁩ ב־⁦255 K⁩" }, { en: "1500 J at 298 K", he: "⁦1500 J⁩ ב־⁦298 K⁩" }, "−1.11 J/K", { en: "Possible", he: "אפשרי" }],
      [{ en: "Engine said to be 60% efficient", he: "מנוע עם נצילות מוצהרת של 60%" }, { en: "1000 J at 600 K", he: "⁦1000 J⁩ ב־⁦600 K⁩" }, { en: "400 J at 300 K", he: "⁦400 J⁩ ב־⁦300 K⁩" }, "+0.33 J/K", { en: "Impossible", he: "בלתי אפשרי" }],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "Only the temperatures count", he: "רק הטמפרטורות קובעות" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] argues that the best possible engine is limited by its two temperatures alone.", he: "[[person:sadi-carnot|סאדי קרנו]] טוען שהמנוע הטוב ביותר האפשרי מוגבל רק בידי שתי הטמפרטורות שלו." },
    },
    {
      year: "1854",
      title: { en: "The sum that is zero", he: "הסכום שהוא אפס" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] and, independently, [[person:lord-kelvin|William Thomson]] find that heat over temperature adds up to zero in every reversible cycle. Clausius adds that for other cycles his sum can only be positive. He counted the signs the opposite way from today.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] ו[[person:lord-kelvin|ויליאם תומסון]] מוצאים, כל אחד בנפרד, שחום חלקי טמפרטורה מסתכם לאפס בכל מחזור הפיך. קלאוזיוס מוסיף שבמחזורים אחרים הסכום שלו יכול להיות רק חיובי. הוא ספר את הסימנים הפוך מהמקובל היום." },
    },
    {
      year: "1862",
      title: { en: "The inequality in print", he: "האי־שוויון בדפוס" },
      text: { en: "In a paper presented in Zürich on 27 January Clausius writes the relation as an integral over any possible cycle.", he: "במאמר שהוצג בציריך ב־27 בינואר קלאוזיוס כותב את הקשר כאינטגרל על כל מחזור אפשרי." },
    },
    {
      year: "1865",
      title: { en: "Entropy", he: "אנטרופיה" },
      text: { en: "In another Zürich paper, on 24 April, he gives the quantity behind the sum its name and the letter $S$.", he: "במאמר אחר בציריך, ב־24 באפריל, הוא נותן לגודל שמאחורי הסכום את שמו ואת האות $S$." },
    },
  ],
  questions: [
    {
      question: { en: "What does the Clausius inequality say in simple words?", he: "מה אומר אי־שוויון קלאוזיוס במילים פשוטות?" },
      answer: { en: "In every cycle, a machine hands its surroundings at least as much entropy as it takes from them. A reversible machine hands over exactly as much.", he: "בכל מחזור, מכונה מוסרת לסביבה שלה לפחות את האנטרופיה שהיא לוקחת ממנה. מכונה הפיכה מוסרת בדיוק אותה כמות." },
    },
    {
      question: { en: "When is the Clausius integral equal to zero?", he: "מתי האינטגרל של קלאוזיוס שווה לאפס?" },
      answer: { en: "When the cycle is reversible: no friction, no sudden expansion, and no temperature difference where heat crosses. Real cycles come close at best.", he: "כשהמחזור הפיך: בלי חיכוך, בלי התפשטות פתאומית, ובלי הפרש טמפרטורות במקום שבו החום עובר. מחזורים אמיתיים יכולים לכל היותר להתקרב לזה." },
    },
    {
      question: { en: "Is T the temperature of the system or of the surroundings?", he: "האם T היא הטמפרטורה של המערכת או של הסביבה?" },
      answer: { en: "Of the surroundings, at the place where the heat crosses. Only in a reversible exchange is the system at the same temperature.", he: "של הסביבה, במקום שבו החום עובר. רק בחילוף הפיך המערכת נמצאת באותה טמפרטורה." },
    },
    {
      question: { en: "Can the Clausius integral be positive?", he: "האם האינטגרל של קלאוזיוס יכול להיות חיובי?" },
      answer: { en: "Not with today's signs, where heat entering the system counts as positive. A positive result means that the cycle cannot exist. In the papers of Clausius the signs are reversed, so there the sum is never negative.", he: "לא בסימנים של היום, שבהם חום שנכנס למערכת נחשב חיובי. תוצאה חיובית אומרת שהמחזור לא יכול להתקיים. במאמרים של קלאוזיוס הסימנים הפוכים, ולכן שם הסכום אף פעם אינו שלילי." },
    },
    {
      question: { en: "What is the difference between the Clausius inequality and the Clausius statement?", he: "מה ההבדל בין אי־שוויון קלאוזיוס לניסוח קלאוזיוס?" },
      answer: { en: "The [[term:clausius-statement|statement]] is a sentence: heat does not go from cold to hot by itself. The inequality is what follows when you put it into numbers for any cycle.", he: "[[term:clausius-statement|הניסוח]] הוא משפט: חום לא עובר מעצמו מקר לחם. האי־שוויון הוא מה שמקבלים כשמתרגמים אותו למספרים, לכל מחזור." },
    },
  ],
  related: ["entropy", "second-law-of-thermodynamics", "clausius-statement", "reversible-process", "irreversible-process", "heat-reservoir", "carnots-theorem", "state-function"],
  links: [
    { url: "https://archive.org/stream/mechanicaltheor04claugoog/mechanicaltheor04claugoog_djvu.txt", label: { en: "Clausius, The Mechanical Theory of Heat (1867): the memoirs of 1854 and 1862 in English", he: "קלאוזיוס, התאוריה המכנית של החום (1867): המאמרים מ־1854 ומ־1862 באנגלית" }, publisher: "Internet Archive" },
    { url: "https://pdfs.semanticscholar.org/b5dc/e0533d10826404735a8e313a1287edcb9984.pdf", label: { en: "Darrigol, The Gibbs Paradox (2018), section 2, on Clausius and Thomson in 1854", he: "דריגול, פרדוקס גיבס (2018), סעיף 2, על קלאוזיוס ותומסון ב־1854" }, publisher: "Entropy" },
    { url: "https://en.wikipedia.org/wiki/Clausius_theorem", label: { en: "The Clausius theorem and the temperature of the reservoir", he: "משפט קלאוזיוס והטמפרטורה של המאגר" }, publisher: "Wikipedia" },
    { url: "https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy", label: { en: "Entropy in reversible and irreversible processes", he: "אנטרופיה בתהליכים הפיכים ובלתי הפיכים" }, publisher: "OpenStax" },
  ],
};
