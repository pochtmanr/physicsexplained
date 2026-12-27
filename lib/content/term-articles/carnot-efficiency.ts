import type { TermArticle } from "./types";

export const carnotEfficiency: TermArticle = {
  seo: {
    title: { en: "Carnot Efficiency: Formula, Meaning and Worked Values", he: "נצילות קרנו: הנוסחה, המשמעות וערכים מחושבים" },
    description: { en: "Carnot efficiency, 1 − Tc/Th, is the largest share of heat that any engine can turn into work. How to use it, with values for real power plants.", he: "נצילות קרנו, ⁦1 − Tc/Th⁩, היא החלק הגדול ביותר מהחום שמנוע כלשהו יכול להפוך לעבודה. איך משתמשים בה, עם ערכים לתחנות כוח אמיתיות." },
  },
  definition: [
    { en: "Carnot efficiency is the largest share of heat that can be turned into work by an engine between a hot body and a cold one. It depends only on the two temperatures, measured in kelvin: $\\eta_{\\text{Carnot}} = 1 - T_c/T_h$. Between 600 K and 300 K it is 50 %.", he: "נצילות קרנו היא החלק הגדול ביותר מהחום שמנוע בין גוף חם לגוף קר יכול להפוך לעבודה. היא תלויה רק בשתי הטמפרטורות, שנמדדות בקלווין: $\\eta_{\\text{Carnot}} = 1 - T_c/T_h$. בין ⁦600 K⁩ ל־⁦300 K⁩ היא ⁦50 %⁩." },
    { en: "Read it as a price. Of every 1000 J that an engine takes in at 600 K, at least 500 J must be given to the cold side at 300 K. The ratio $T_c/T_h$ is the part that has to be handed on, and only the rest is free to become work.", he: "קראו אותה כמחיר. מכל ⁦1000 J⁩ שמנוע קולט ב־⁦600 K⁩, הוא חייב למסור לפחות ⁦500 J⁩ לצד הקר ב־⁦300 K⁩. היחס $T_c/T_h$ הוא החלק שצריך להעביר הלאה, ורק השאר פנוי להפוך לעבודה." },
    {
      scene: "CarnotLimitCurveScene",
      caption: { en: "The Carnot limit climbs fast at first, then flattens. Efficiency against the temperature of the hot side. At equal temperatures it is zero. Every doubling of the hot temperature halves what is missing from 100 %, so each further step is harder to win.", he: "גבול קרנו עולה מהר בהתחלה, ואחר כך משתטח. הנצילות כנגד הטמפרטורה של הצד החם. בטמפרטורות שוות היא אפס. כל הכפלה של הטמפרטורה החמה מקטינה בחצי את מה שחסר עד ⁦100 %⁩, ולכן כל צעד נוסף קשה יותר להשיג." },
    },
    { en: "The formula says what cannot be beaten. It does not say what an engine will reach. Those in the table below get between about 30 and 75 % of it.", he: "הנוסחה אומרת מה אי אפשר לעבור. היא לא אומרת לאן מנוע יגיע. המנועים שבטבלה שלמטה מגיעים לכ־30 עד ⁦75 %⁩ ממנה." },
  ],
  sections: [
    {
      title: { en: "How to use the formula", he: "איך משתמשים בנוסחה" },
      blocks: [
        { en: "Convert both temperatures to [[term:kelvin-scale|kelvin]] first, by adding 273.15 to degrees Celsius. For boiling water and a room at 20 °C this gives 373 K and 293 K, and $1 - 293/373 = 0.21$. An engine between the two can turn at most 21 % of the heat into work. With the Celsius numbers you would get 80 %, which means nothing, since the zero of that scale is only the freezing point of water.", he: "קודם המירו את שתי הטמפרטורות ל[[term:kelvin-scale|קלווין]]: הוסיפו 273.15 למעלות צלזיוס. במים רותחים ובחדר ב־⁦20 °C⁩ זה נותן ⁦373 K⁩ ו־⁦293 K⁩, ומכאן $1 - 293/373 = 0.21$. מנוע ביניהם יכול להפוך לעבודה לכל היותר ⁦21 %⁩ מהחום. עם המספרים במעלות צלזיוס הייתם מקבלים ⁦80 %⁩, ולזה אין שום משמעות, כי האפס של הסולם הזה הוא רק נקודת הקיפאון של מים." },
        { en: "$T_h$ is the temperature at which the engine takes in its heat, $T_c$ the one at which it gives the rest away. If the heat arrives over a range of temperatures, as in most real engines, the hottest value gives a limit that is safe but too generous.", he: "$T_h$ היא הטמפרטורה שבה המנוע קולט את החום שלו, ו־$T_c$ היא זו שבה הוא מוסר את השאר. אם החום מגיע בתחום של טמפרטורות, כמו ברוב המנועים האמיתיים, הערך החם ביותר נותן גבול בטוח אבל נדיב מדי." },
      ],
    },
    {
      title: { en: "Hotter fire or colder water?", he: "אש חמה יותר או מים קרים יותר?" },
      blocks: [
        { en: "Both help, and a colder cold side helps more. From 600 K and 300 K, ten degrees more on the hot side add 0.8 percentage points, and ten degrees less on the cold side add 1.7. But the cold side is a gift of nature. It is the river, the sea or the air, and an engine that first had to cool it would spend at least as much work as it gained.", he: "שתיהן עוזרות, וצד קר קר יותר עוזר יותר. מנקודת המוצא של ⁦600 K⁩ ו־⁦300 K⁩, עשר מעלות נוספות בצד החם מוסיפות 0.8 נקודות אחוז, ועשר מעלות פחות בצד הקר מוסיפות 1.7. אבל הצד הקר הוא מתנה של הטבע. הוא הנהר, הים או האוויר, ומנוע שהיה צריך קודם לקרר אותו היה משקיע לפחות אותה עבודה שהוא מרוויח." },
        { en: "So engineers raise $T_h$. The gain shrinks as they go: from 600 K to 1200 K the limit rises from 50 to 75 %, from 1200 K to 2400 K only from 75 to 87.5 %. Reaching 100 % would take a cold side at [[term:absolute-zero|absolute zero]] or an infinitely hot fire.", he: "לכן מהנדסים מעלים את $T_h$. הרווח הולך וקטן בדרך: מ־⁦600 K⁩ ל־⁦1200 K⁩ הגבול עולה מ־50 ל־⁦75 %⁩, ומ־⁦1200 K⁩ ל־⁦2400 K⁩ רק מ־75 ל־⁦87.5 %⁩. כדי להגיע ל־⁦100 %⁩ היה צריך צד קר ב[[term:absolute-zero|אפס המוחלט]] או אש חמה לאין שיעור." },
      ],
    },
    {
      title: { en: "Where it comes from", he: "מאיפה היא באה" },
      blocks: [
        { en: "The value is that of a [[term:carnot-cycle|Carnot cycle]], in which heat enters only at $T_h$ and leaves only at $T_c$, and nothing is wasted. For such a cycle the two heats are in the ratio of the two temperatures, $Q_c/Q_h = T_c/T_h$, and the formula follows from $\\eta = 1 - Q_c/Q_h$.", he: "זה הערך של [[term:carnot-cycle|מחזור קרנו]], שבו חום נכנס רק ב־$T_h$ ויוצא רק ב־$T_c$, ושום דבר לא מתבזבז. במחזור כזה היחס בין שתי כמויות החום הוא היחס בין שתי הטמפרטורות, $Q_c/Q_h = T_c/T_h$, והנוסחה נובעת מ־$\\eta = 1 - Q_c/Q_h$." },
        {
          scene: "CarnotCycleScene",
          caption: { en: "The efficiency of a Carnot cycle depends on its temperatures alone. Change the volume ratio and the gas takes in more heat or less. The share that becomes work stays where it was. Only the two temperature sliders move it.", he: "הנצילות של מחזור קרנו תלויה בטמפרטורות שלו בלבד. שנו את יחס הנפחים, והגז קולט יותר חום או פחות. החלק שנעשה עבודה נשאר במקומו. רק שני המחוונים של הטמפרטורה מזיזים אותו." },
        },
        { en: "That no other cycle can do better is a separate statement, [[term:carnots-theorem|Carnot's theorem]]. The derivation for an ideal gas and the proof are on our page on [[/thermodynamics/heat-engines-and-carnot|heat engines and Carnot]].", he: "ששום מחזור אחר לא יכול להצליח יותר, זו טענה נפרדת, [[term:carnots-theorem|משפט קרנו]]. הגזירה לגז אידאלי וההוכחה נמצאות בעמוד שלנו על [[/thermodynamics/heat-engines-and-carnot|מנועי חום וקרנו]]." },
      ],
    },
    {
      title: { en: "Why real engines stay below it", he: "למה מנועים אמיתיים נשארים מתחתיה" },
      blocks: [
        { en: "An engine that reached the limit would be useless. To take in heat without waste, its working substance must be as hot as the source, and then heat flows infinitely slowly. An engine with a task needs a difference of temperature on both sides, and that costs efficiency.", he: "במנוע שמגיע לגבול לא הייתה שום תועלת. כדי לקלוט חום בלי בזבוז, חומר העבודה שלו צריך להיות חם כמו המקור, ואז החום זורם לאט לאין שיעור. מנוע שיש לו תפקיד צריך הפרש טמפרטורות בשני הצדדים, וזה עולה בנצילות." },
        { en: "How much? A simple model, in which this is the only loss, gives $1 - \\sqrt{T_c/T_h}$ when the engine is run for the greatest power. For a coal station between 838 K and 298 K that is 40 %, where the Carnot limit is 64 % and the plant had 36 %. The agreement is better than such a simple model deserves, and it is not a law: modern combined-cycle plants lie above the estimate. The Carnot limit has never been passed.", he: "כמה? מודל פשוט, שבו זה ההפסד היחיד, נותן $1 - \\sqrt{T_c/T_h}$ כשהמנוע פועל בהספק הגדול ביותר. בתחנה פחמית בין ⁦838 K⁩ ל־⁦298 K⁩ אלה ⁦40 %⁩, כשגבול קרנו הוא ⁦64 %⁩ והתחנה הגיעה ל־⁦36 %⁩. ההתאמה טובה יותר ממה שמגיע למודל פשוט כל כך, והיא אינה חוק: תחנות מודרניות במחזור משולב נמצאות מעל האומדן. את גבול קרנו איש לא עבר אף פעם." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\eta_{\\text{Carnot}} = 1 - \\frac{T_c}{T_h}",
      text: { en: "The Carnot efficiency. Both temperatures in kelvin.", he: "נצילות קרנו. שתי הטמפרטורות בקלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "W_{\\max} = Q_h\\left(1 - \\frac{T_c}{T_h}\\right)",
      text: { en: "The most work that the heat Q_h can give. 1000 J at 810 K, with a cold side at 300 K, are worth at most 630 J.", he: "העבודה הגדולה ביותר שהחום ⁦Q_h⁩ יכול לתת. ⁦1000 J⁩ ב־⁦810 K⁩, עם צד קר ב־⁦300 K⁩, שווים לכל היותר ⁦630 J⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "Q_{c,\\min} = Q_h\\,\\frac{T_c}{T_h}",
      text: { en: "The least heat that must be given away.", he: "החום הקטן ביותר שחייבים למסור." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "T_h = \\frac{T_c}{1 - \\eta_{\\text{Carnot}}}",
      text: { en: "The hot side needed for a wanted limit. For 75 % with a cold side at 300 K it is 1200 K.", he: "הצד החם שדרוש לגבול הרצוי. ל־⁦75 %⁩ עם צד קר ב־⁦300 K⁩ הוא ⁦1200 K⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\eta \\approx 1 - \\sqrt{\\frac{T_c}{T_h}}",
      text: { en: "Estimate for an engine run for the most power. It holds for one simple model.", he: "אומדן למנוע שפועל בהספק הגדול ביותר. הוא נכון למודל פשוט אחד." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
  ],
  table: {
    title: { en: "Carnot efficiency of real engines", he: "נצילות קרנו של מנועים אמיתיים" },
    intro: { en: "The limit for the hottest and coldest temperatures, the estimate for full power, and the efficiency reached. Rounded.", he: "הגבול לטמפרטורות החמה ביותר והקרה ביותר, האומדן להספק מלא, והנצילות שהושגה. ערכים מעוגלים." },
    header: [{ en: "Engine", he: "המנוע" }, { en: "Hot and cold side", he: "הצד החם והקר" }, { en: "Carnot limit", he: "גבול קרנו" }, { en: "At full power, estimate", he: "אומדן להספק מלא" }, { en: "Reached", he: "הושג" }],
    rows: [
      [
        { en: "Ocean plant", he: "תחנה בים" },
        { en: "298 K, 278 K", he: "⁦298 K⁩, ⁦278 K⁩" },
        { en: "6.7 %", he: "⁦6.7 %⁩" },
        { en: "3.4 %", he: "⁦3.4 %⁩" },
        { en: "about 3 %, before its pumps", he: "כ־⁦3 %⁩, לפני המשאבות" },
      ],
      [
        { en: "Geothermal plant, Larderello, Italy", he: "תחנה גאותרמית, לרדרלו, איטליה" },
        { en: "523 K, 353 K", he: "⁦523 K⁩, ⁦353 K⁩" },
        { en: "32 %", he: "⁦32 %⁩" },
        { en: "18 %", he: "⁦18 %⁩" },
        { en: "16 %", he: "⁦16 %⁩" },
      ],
      [
        { en: "Nuclear plant, CANDU, Canada", he: "תחנה גרעינית, ⁦CANDU⁩, קנדה" },
        { en: "573 K, 298 K", he: "⁦573 K⁩, ⁦298 K⁩" },
        { en: "48 %", he: "⁦48 %⁩" },
        { en: "28 %", he: "⁦28 %⁩" },
        { en: "30 %", he: "⁦30 %⁩" },
      ],
      [
        { en: "Coal plant, West Thurrock, England", he: "תחנה פחמית, וסט ת׳ורוק, אנגליה" },
        { en: "838 K, 298 K", he: "⁦838 K⁩, ⁦298 K⁩" },
        { en: "64 %", he: "⁦64 %⁩" },
        { en: "40 %", he: "⁦40 %⁩" },
        { en: "36 %", he: "⁦36 %⁩" },
      ],
      [
        { en: "Modern coal plant", he: "תחנה פחמית מודרנית" },
        { en: "810 K, 300 K", he: "⁦810 K⁩, ⁦300 K⁩" },
        { en: "63 %", he: "⁦63 %⁩" },
        { en: "39 %", he: "⁦39 %⁩" },
        { en: "about 40 %", he: "כ־⁦40 %⁩" },
      ],
      [
        { en: "Combined-cycle gas plant", he: "תחנת גז במחזור משולב" },
        { en: "1700 K, 300 K", he: "⁦1700 K⁩, ⁦300 K⁩" },
        { en: "82 %", he: "⁦82 %⁩" },
        { en: "58 %", he: "⁦58 %⁩" },
        { en: "about 62 %", he: "כ־⁦62 %⁩" },
      ],
      [
        { en: "Petrol engine", he: "מנוע בנזין" },
        { en: "2300 K, 300 K", he: "⁦2300 K⁩, ⁦300 K⁩" },
        { en: "87 %", he: "⁦87 %⁩" },
        { en: "64 %", he: "⁦64 %⁩" },
        { en: "about 25 %", he: "כ־⁦25 %⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "Only the temperatures count", he: "רק הטמפרטורות נחשבות" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] shows that the best possible engine depends on nothing but its two temperatures. He has no formula, but he finds that one degree of difference gives a little more work at low temperatures than at high ones. The formula says the same.", he: "[[person:sadi-carnot|סאדי קרנו]] מראה שהמנוע הטוב ביותר האפשרי תלוי בשתי הטמפרטורות שלו ובשום דבר אחר. אין לו נוסחה, אבל הוא מוצא שהפרש של מעלה אחת נותן קצת יותר עבודה בטמפרטורות נמוכות מאשר בגבוהות. הנוסחה אומרת אותו דבר." },
    },
    {
      year: "1848",
      title: { en: "A thermometer made of an engine", he: "מד־חום שעשוי ממנוע" },
      text: { en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], sees that a limit which depends on no substance can define temperature itself.", he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], רואה שגבול שאינו תלוי בשום חומר יכול להגדיר את הטמפרטורה עצמה." },
    },
    {
      year: "1851",
      title: { en: "The limit in numbers", he: "הגבול במספרים" },
      text: { en: "Now convinced that heat is turned into work, Thomson writes the largest work of an engine between any two temperatures as a formula. It still contains a function that has to be found from measurements on steam.", he: "תומסון, שכבר השתכנע שחום נהפך לעבודה, כותב נוסחה לעבודה הגדולה ביותר של מנוע בין שתי טמפרטורות כלשהן. יש בה עדיין פונקציה שצריך למצוא ממדידות בקיטור." },
    },
    {
      year: "1854",
      title: { en: "One minus a ratio", he: "אחת פחות יחס" },
      text: { en: "Thomson chooses his scale of temperature so that the unknown function drops out. What is left is $1 - T_c/T_h$.", he: "תומסון בוחר את סולם הטמפרטורה שלו כך שהפונקציה הלא ידועה נעלמת. מה שנשאר הוא $1 - T_c/T_h$." },
    },
    {
      year: "1929",
      title: { en: "The price of power", he: "המחיר של הספק" },
      text: { en: "Henri Reitlinger, in a book printed in Liège, finds $1 - \\sqrt{T_c/T_h}$ for an engine at full power. Paul Chambadal and I. I. Novikov publish it again in 1957.", he: "הנרי רייטלינגר, בספר שנדפס בלייז׳, מוצא $1 - \\sqrt{T_c/T_h}$ למנוע בהספק מלא. פול שמבדל ואי־אי נוביקוב מפרסמים את זה שוב ב־1957." },
    },
    {
      year: "1975",
      title: { en: "The square root again", he: "שוב השורש הריבועי" },
      text: { en: "F. L. Curzon and B. Ahlborn in Vancouver derive the same estimate and compare it with three power stations. Their paper makes it famous.", he: "פ״ל קורזון וב׳ אלבורן בוונקובר גוזרים אותו אומדן ומשווים אותו לשלוש תחנות כוח. המאמר שלהם מפרסם אותו ברבים." },
    },
  ],
  questions: [
    {
      question: { en: "What is the Carnot efficiency between 600 K and 300 K?", he: "מהי נצילות קרנו בין ⁦600 K⁩ ל־⁦300 K⁩?" },
      answer: { en: "One minus 300/600, which is 0.5 or 50 %. With 1000 J of heat the engine can do at most 500 J of work.", he: "אחת פחות ⁦300/600⁩, כלומר 0.5 או ⁦50 %⁩. מ־⁦1000 J⁩ של חום המנוע יכול לעשות לכל היותר ⁦500 J⁩ של עבודה." },
    },
    {
      question: { en: "Can any engine exceed the Carnot efficiency?", he: "האם מנוע כלשהו יכול לעבור את נצילות קרנו?" },
      answer: { en: "No heat engine can, whatever its design or filling. Machines that do not start from heat, such as electric motors, fuel cells or muscles, may have higher efficiencies, because the formula is not about them.", he: "שום מנוע חום לא יכול, ולא משנה איך הוא בנוי ובמה הוא מלא. למכונות שאינן מתחילות מחום, כמו מנועים חשמליים, תאי דלק או שרירים, יכולה להיות נצילות גבוהה יותר, כי הנוסחה אינה מדברת עליהן." },
    },
    {
      question: { en: "Why must temperatures be in kelvin?", he: "למה הטמפרטורות חייבות להיות בקלווין?" },
      answer: { en: "The formula uses a ratio of temperatures, and a ratio makes sense only on a scale that starts at absolute zero. Degrees Celsius start at an arbitrary point.", he: "הנוסחה משתמשת ביחס בין טמפרטורות, וליחס יש משמעות רק בסולם שמתחיל באפס המוחלט. מעלות צלזיוס מתחילות בנקודה שרירותית." },
    },
    {
      question: { en: "What would a Carnot efficiency of 100 % need?", he: "מה היה דרוש לנצילות קרנו של ⁦100 %⁩?" },
      answer: { en: "A cold side at absolute zero, which cannot be reached, or an infinitely hot source.", he: "צד קר באפס המוחלט, שאי אפשר להגיע אליו, או מקור חם לאין שיעור." },
    },
    {
      question: { en: "Is the Carnot efficiency the same as the thermal efficiency?", he: "האם נצילות קרנו היא אותו דבר כמו הנצילות התרמית?" },
      answer: { en: "No. [[term:efficiency|Thermal efficiency]] is what an engine really achieves, work divided by heat. Carnot efficiency is the highest value it could have between its two temperatures.", he: "לא. [[term:efficiency|נצילות תרמית]] היא מה שמנוע באמת משיג, עבודה חלקי חום. נצילות קרנו היא הערך הגבוה ביותר שהיה יכול להיות לה בין שתי הטמפרטורות שלו." },
    },
  ],
  related: [
    "carnots-theorem",
    "carnot-cycle",
    "efficiency",
    "heat-engine",
    "kelvin-scale",
    "heat-reservoir",
    "reversible-process",
    "absolute-zero",
    "coefficient-of-performance",
  ],
  links: [
    {
      url: "https://www.gutenberg.org/cache/epub/78610/pg78610.txt",
      label: { en: "Carnot, Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0005327",
      label: { en: "Uffink on Carnot, Clausius and Kelvin, with Thomson's formula of 1851", he: "אופינק על קרנו, קלאוזיוס וקלווין, עם הנוסחה של תומסון מ־1851" },
      publisher: "arXiv",
    },
    {
      url: "https://zapatopi.net/kelvin/papers/on_the_dynamical_theory_of_heat.html",
      label: { en: "Thomson, On the Dynamical Theory of Heat, 1851 and 1854", he: "תומסון, על התאוריה הדינמית של החום, 1851 ו־1854" },
      publisher: "Zapatopi",
    },
    {
      url: "https://en.wikipedia.org/wiki/Endoreversible_thermodynamics",
      label: { en: "Efficiency at maximum power, with three power stations", he: "הנצילות בהספק המרבי, עם שלוש תחנות כוח" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/1406.5853",
      label: { en: "Who found the square root first", he: "מי מצא ראשון את השורש הריבועי" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Combined-cycle_power_plant",
      label: { en: "Coal and combined-cycle plants", he: "תחנות פחם ותחנות במחזור משולב" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ocean_thermal_energy_conversion",
      label: { en: "Ocean plants", he: "תחנות בים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Engine_efficiency",
      label: { en: "Petrol engines", he: "מנועי בנזין" },
      publisher: "Wikipedia",
    },
  ],
};
