import type { TermArticle } from "./types";

export const carnotsTheorem: TermArticle = {
  seo: {
    title: { en: "Carnot's Theorem: Statement, Proof Idea, Consequences", he: "משפט קרנו: ניסוח, רעיון ההוכחה ומסקנות" },
    description: { en: "Carnot's theorem: no engine between two temperatures beats a reversible one, and all reversible ones are equal. Why it is true and what it rules out.", he: "משפט קרנו: שום מנוע בין שתי טמפרטורות לא עולה על מנוע הפיך, וכל ההפיכים שווים. למה הוא נכון, ומה הוא שולל." },
  },
  definition: [
    { en: "Carnot's theorem says that no [[term:heat-engine|heat engine]] working between two given temperatures can be more efficient than a [[term:reversible-process|reversible]] one, and that all reversible engines between those temperatures are equally efficient. It makes no difference what they are filled with or how they are built.", he: "משפט קרנו אומר ששום [[term:heat-engine|מנוע חום]] שעובד בין שתי טמפרטורות נתונות לא יכול להיות בעל נצילות גבוהה מזו של מנוע [[term:reversible-process|הפיך]], ושלכל המנועים ההפיכים בין הטמפרטורות האלה יש אותה נצילות. לא משנה במה הם מלאים או איך הם בנויים." },
    { en: "A reversible engine is one that could run backwards through the same states, with every flow of heat and work turned round. It has no friction, and heat never crosses a gap of temperature inside it. Every real engine has some of both, and does worse.", he: "מנוע הפיך הוא מנוע שהיה יכול לפעול לאחור דרך אותם מצבים, כשכל זרימה של חום ועבודה מתהפכת. אין בו חיכוך, וחום אף פעם לא חוצה בתוכו הפרש טמפרטורות. בכל מנוע אמיתי יש קצת משני הדברים, והוא מצליח פחות." },
    {
      scene: "CarnotTheoremScene",
      caption: { en: "A better engine than Carnot's would make heat climb by itself. An engine with a claimed efficiency drives a reversible one backwards. Raise the claim above 50 % and the pair carries heat from the cold side to the hot side, with nothing else changed. That is what nature does not allow.", he: "מנוע טוב יותר משל קרנו היה גורם לחום לטפס מעצמו. מנוע שמייחסים לו נצילות מסוימת מניע מנוע הפיך לאחור. העלו את הנצילות המוצהרת מעל ⁦50 %⁩, והזוג מעביר חום מהצד הקר לצד החם בלי ששום דבר אחר ישתנה. את זה הטבע אינו מרשה." },
    },
    { en: "The theorem names no number. The number is the [[term:carnot-efficiency|Carnot efficiency]], $1 - T_c/T_h$. It is found by working out one reversible engine, any one, and the theorem then makes it the limit for all.", he: "המשפט אינו נוקב במספר. המספר הוא [[term:carnot-efficiency|נצילות קרנו]], $1 - T_c/T_h$. מוצאים אותו בחישוב של מנוע הפיך אחד, לא חשוב איזה, והמשפט עושה אותו אז לגבול של כולם." },
  ],
  sections: [
    {
      title: { en: "Why it is true", he: "למה הוא נכון" },
      blocks: [
        { en: "The argument is a proof by contradiction, and it needs no knowledge of the engine. Suppose someone has an engine better than a reversible one. Let it drive the reversible engine backwards, as a refrigerator. The reversible one then returns more heat to the hot side than the better engine took from it. The work has been used up, both machines are back where they started, and heat has moved from cold to hot.", he: "הטיעון הוא הוכחה בדרך השלילה, והוא אינו דורש לדעת דבר על המנוע. נניח שלמישהו יש מנוע טוב יותר ממנוע הפיך. ניתן לו להניע את המנוע ההפיך לאחור, כמקרר. המנוע ההפיך מחזיר אז לצד החם יותר חום משהמנוע הטוב יותר לקח ממנו. כל העבודה נוצלה, שתי המכונות חזרו לנקודת ההתחלה, וחום עבר מקר לחם." },
        { en: "Heat never does that by itself. This is the [[term:clausius-statement|Clausius statement]] of the [[term:second-law-of-thermodynamics|second law]]. So the better engine does not exist. If both engines are reversible, each can play either part, neither can be the better one, and they must be equal. The steps with their joules are on our page on [[/thermodynamics/heat-engines-and-carnot|heat engines and Carnot]].", he: "חום אף פעם לא עושה זאת מעצמו. זהו [[term:clausius-statement|ניסוח קלאוזיוס]] של [[term:second-law-of-thermodynamics|החוק השני]]. לכן המנוע הטוב יותר אינו קיים. אם שני המנועים הפיכים, כל אחד מהם יכול למלא כל אחד מהתפקידים, אף אחד מהם לא יכול להיות הטוב יותר, והם חייבים להיות שווים. השלבים, עם הג׳אולים שלהם, נמצאים בעמוד שלנו על [[/thermodynamics/heat-engines-and-carnot|מנועי חום וקרנו]]." },
        { en: "With [[term:entropy|entropy]] the same result takes one line. The hot side loses at least as much as $Q_h/T_h$, the cold side gains $Q_c/T_c$, and the total must not fall. Hence $Q_c/Q_h \\ge T_c/T_h$: a certain part of the heat has to be handed on, and only a reversible engine gets by with the least.", he: "בעזרת [[term:entropy|אנטרופיה]] אותה תוצאה נכנסת לשורה אחת. הצד החם מאבד לפחות $Q_h/T_h$, הצד הקר מרוויח $Q_c/T_c$, והסך הכול אינו יכול לרדת. מכאן $Q_c/Q_h \\ge T_c/T_h$: חלק מסוים מהחום חייב לעבור הלאה, ורק מנוע הפיך מסתפק בחלק הקטן ביותר." },
      ],
    },
    {
      title: { en: "The filling makes no difference", he: "המילוי אינו משנה דבר" },
      blocks: [
        { en: "This was the part that surprised people. Around 1820 inventors were trying air, alcohol vapour and other fillings in the hope of a better engine. The theorem says that the hope is empty as long as the two temperatures stay the same.", he: "זה היה החלק שהפתיע אנשים. בסביבות 1820 ניסו ממציאים אוויר, אדי אלכוהול ומילויים אחרים בתקווה למנוע טוב יותר. המשפט אומר שהתקווה הזאת ריקה כל עוד שתי הטמפרטורות נשארות אותן טמפרטורות." },
        {
          scene: "ThreeFillingsScene",
          caption: { en: "Helium, air and water in the same cylinder: different loops, equal shares. All three go round a reversible cycle between the same temperatures. The work of one lap differs by a factor of sixteen, and work divided by heat does not differ at all.", he: "הליום, אוויר ומים באותו גליל: לולאות שונות, חלקים שווים. שלושתם עוברים מחזור הפיך בין אותן טמפרטורות. העבודה של סיבוב אחד שונה פי שישה־עשר, והעבודה חלקי החום אינה שונה כלל." },
        },
        { en: "Because the result does not depend on the filling, it can be used on things that are not engines. Put a substance through a small reversible cycle, demand that the efficiency be the one the theorem gives, and you learn something about the substance. In this way it was predicted in 1849 that ice melts at a slightly lower temperature under pressure. The effect was then found in the laboratory. The theorem also gave Lord Kelvin a scale of temperature that needs no mercury and no gas, the [[term:kelvin-scale|absolute scale]].", he: "מפני שהתוצאה אינה תלויה במילוי, אפשר להשתמש בה גם בדברים שאינם מנועים. העבירו חומר במחזור הפיך קטן, דרשו שהנצילות תהיה זו שהמשפט נותן, ותלמדו משהו על החומר. כך חזו ב־1849 שקרח ניתך תחת לחץ בטמפרטורה מעט נמוכה יותר. אחר כך נמצאה התופעה במעבדה. המשפט גם נתן ללורד קלווין סולם טמפרטורה שאינו זקוק לכספית וגם לא לגז, [[term:kelvin-scale|הסולם המוחלט]]." },
      ],
    },
    {
      title: { en: "What it rules out", he: "מה הוא שולל" },
      blocks: [
        { en: "It ends a whole class of inventions without a look at the drawings. If somebody offers a heat engine, two temperatures and an efficiency are enough to judge the offer. The table below does this for a few claims.", he: "הוא מסיים סוג שלם של המצאות בלי מבט אחד בשרטוטים. אם מישהו מציע מנוע חום, שתי טמפרטורות ונצילות מספיקות כדי לשפוט את ההצעה. הטבלה שלמטה עושה זאת לכמה הצהרות." },
        { en: "It also rules out an engine with only one temperature. When $T_c = T_h$, the best possible efficiency is zero. A ship that drives itself by cooling the sea, or a motor that lives on the warmth of the room, would not create energy from nothing. It would still be a kind of [[term:perpetual-motion|perpetual motion]] machine, and it fails here.", he: "הוא שולל גם מנוע עם טמפרטורה אחת בלבד. כש־$T_c = T_h$, הנצילות הטובה ביותר האפשרית היא אפס. אונייה שמניעה את עצמה בקירור הים, או מנוע שחי על החמימות של החדר, לא היו יוצרים אנרגיה יש מאין. ובכל זאת הם היו מכונה של [[term:perpetual-motion|תנועה נצחית]] מסוג אחר, וכאן היא נכשלת." },
      ],
    },
    {
      title: { en: "What it does not say", he: "מה הוא אינו אומר" },
      blocks: [
        { en: "It does not say that a reversible engine can be built. It is an ideal, and a real engine can come closer to it only by running more slowly.", he: "הוא אינו אומר שאפשר לבנות מנוע הפיך. זה אידאל, ומנוע אמיתי יכול להתקרב אליו רק אם יפעל לאט יותר." },
        { en: "It does not cover machines that take in no heat, such as electric motors, water wheels, fuel cells and muscles. And it speaks of two temperatures. If an engine takes in heat over a range of temperatures, it does worse than a reversible engine working only between the hottest and the coldest, so the limit is still safe, but it cannot be reached even in principle.", he: "הוא אינו חל על מכונות שאינן קולטות חום, כמו מנועים חשמליים, גלגלי מים, תאי דלק ושרירים. והוא מדבר על שתי טמפרטורות. אם מנוע קולט חום בתחום של טמפרטורות, הוא מצליח פחות ממנוע הפיך שעובד רק בין החמה ביותר לקרה ביותר. הגבול נשאר אפוא בטוח, אבל אי אפשר להגיע אליו אפילו באופן עקרוני." },
        { en: "Water mills obey a theorem of the same form: all perfect mills between two levels of water give the same work from the same water, whatever the wheel. Carnot thought of heat as a fluid that falls in the same way. There the likeness ends. The water at the bottom is as much as at the top, but of the heat a part has become work.", he: "טחנות מים מצייתות למשפט בעל אותה צורה: כל הטחנות המושלמות בין שני מפלסי מים נותנות אותה עבודה מאותם מים, יהיה הגלגל אשר יהיה. קרנו חשב על חום כעל נוזל שנופל באותו אופן. כאן הדמיון נגמר. כמות המים למטה היא אותה כמות כמו למעלה, אבל מהחום חלק נעשה עבודה." },
      ],
    },
    {
      title: { en: "Right theorem, wrong reason", he: "משפט נכון, נימוק שגוי" },
      blocks: [
        { en: "Carnot published the theorem in 1824, when heat was widely taken for a substance, caloric, that is never used up. In his proof the better engine and the reversed one left all the caloric where it was and yielded work for nothing. That was perpetual motion, and “inadmissible”.", he: "קרנו פרסם את המשפט ב־1824, כשרבים ראו בחום חומר, קלוריק, שלעולם אינו נצרך. בהוכחה שלו המנוע הטוב יותר והמנוע ההפוך השאירו את כל הקלוריק במקומו והפיקו עבודה חינם. זו הייתה תנועה נצחית, ו״בלתי קבילה״." },
        { en: "When it became clear that engines use up heat, the proof failed. The theorem was saved by a new one, which rests on the direction in which heat flows. In looking for it, Clausius and Thomson wrote down what is now the second law. So the theorem is older than the law it is derived from today.", he: "כשהתברר שמנועים צורכים חום, ההוכחה קרסה. את המשפט הצילה הוכחה חדשה, שנשענת על הכיוון שבו חום זורם. כשחיפשו אותה, כתבו קלאוזיוס ותומסון את מה שהוא היום החוק השני. כך המשפט עתיק מהחוק שגוזרים אותו ממנו היום." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\eta \\le \\eta_{\\text{rev}}",
      text: { en: "The first part of the theorem: no engine beats a reversible one between the same two temperatures.", he: "החלק הראשון של המשפט: שום מנוע לא עולה על מנוע הפיך בין אותן שתי טמפרטורות." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\eta_{\\text{rev}} = 1 - \\frac{T_c}{T_h}",
      text: { en: "The second part gives all reversible engines one common value, and this is it. Temperatures in kelvin.", he: "החלק השני נותן לכל המנועים ההפיכים ערך משותף אחד, וזה הוא. הטמפרטורות בקלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "Q_{\\text{uphill}} = Q_h\\left(\\frac{\\eta}{\\eta_{\\text{rev}}} - 1\\right)",
      text: { en: "Heat that would climb from cold to hot if an engine of efficiency η took in Q_h and drove a reversible one backwards. It must not be positive.", he: "החום שהיה מטפס מקר לחם אילו מנוע בנצילות η קלט ⁦Q_h⁩ והניע מנוע הפיך לאחור. הוא אינו יכול להיות חיובי." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "-\\frac{Q_h}{T_h} + \\frac{Q_c}{T_c} \\ge 0",
      text: { en: "The theorem in terms of entropy: hot and cold side together must not lose any. The equals sign belongs to reversible engines.", he: "המשפט במונחים של אנטרופיה: הצד החם והצד הקר יחד אינם יכולים לאבד אנטרופיה. סימן השוויון שייך למנועים הפיכים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
  ],
  table: {
    title: { en: "Can this engine exist?", he: "האם המנוע הזה יכול להתקיים?" },
    intro: { en: "Claims judged by the theorem. The limit is 1 − T_c/T_h, rounded.", he: "הצהרות שהמשפט שופט. הגבול הוא ⁦1 − T_c/T_h⁩, מעוגל." },
    header: [{ en: "Claim", he: "ההצהרה" }, { en: "Limit", he: "הגבול" }, { en: "Verdict", he: "פסק הדין" }],
    rows: [
      [
        { en: "60 % between 600 K and 300 K", he: "⁦60 %⁩ בין ⁦600 K⁩ ל־⁦300 K⁩" },
        { en: "50 %", he: "⁦50 %⁩" },
        { en: "No. For every 1000 J, 200 J would climb from cold to hot", he: "לא. על כל ⁦1000 J⁩ היו מטפסים ⁦200 J⁩ מקר לחם" },
      ],
      [
        { en: "50 % between 600 K and 300 K", he: "⁦50 %⁩ בין ⁦600 K⁩ ל־⁦300 K⁩" },
        { en: "50 %", he: "⁦50 %⁩" },
        { en: "Only without any friction or waste, and infinitely slowly", he: "רק בלי שום חיכוך או בזבוז, ולאט לאין שיעור" },
      ],
      [
        { en: "65 % between 810 K and 300 K (coal plant)", he: "⁦65 %⁩ בין ⁦810 K⁩ ל־⁦300 K⁩ (תחנה פחמית)" },
        { en: "63 %", he: "⁦63 %⁩" },
        { en: "No", he: "לא" },
      ],
      [
        { en: "40 % between 2300 K and 300 K (petrol engine)", he: "⁦40 %⁩ בין ⁦2300 K⁩ ל־⁦300 K⁩ (מנוע בנזין)" },
        { en: "87 %", he: "⁦87 %⁩" },
        { en: "Yes, the theorem does not object", he: "כן, למשפט אין התנגדות" },
      ],
      [
        { en: "25 % between boiling water and a room at 20 °C", he: "⁦25 %⁩ בין מים רותחים לחדר ב־⁦20 °C⁩" },
        { en: "21 %", he: "⁦21 %⁩" },
        { en: "No", he: "לא" },
      ],
      [
        { en: "10 % between sea water at 25 °C and at 5 °C", he: "⁦10 %⁩ בין מי ים ב־⁦25 °C⁩ למי ים ב־⁦5 °C⁩" },
        { en: "6.7 %", he: "⁦6.7 %⁩" },
        { en: "No", he: "לא" },
      ],
      [
        { en: "1 % from the air of a room, with nothing colder", he: "⁦1 %⁩ מהאוויר של חדר, כשאין שום דבר קר יותר" },
        { en: "0 %", he: "⁦0 %⁩" },
        { en: "No", he: "לא" },
      ],
      [
        { en: "60 % from a fuel cell at 80 °C", he: "⁦60 %⁩ מתא דלק ב־⁦80 °C⁩" },
        { en: "does not apply", he: "לא חל" },
        { en: "Possible: a fuel cell does not start from heat", he: "אפשרי: תא דלק אינו מתחיל מחום" },
      ],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "The theorem, with the wrong proof", he: "המשפט, עם ההוכחה השגויה" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] writes: “The motive power of heat is independent of the agents employed to realize it; its quantity is fixed solely by the temperatures of the bodies between which is effected, finally, the transfer of the caloric.”", he: "[[person:sadi-carnot|סאדי קרנו]] כותב: ״הכוח המניע של החום אינו תלוי בגורמים שמשתמשים בהם כדי להפיק אותו; כמותו נקבעת אך ורק בטמפרטורות של הגופים שביניהם עובר הקלוריק בסופו של דבר.״" },
    },
    {
      year: "1849",
      title: { en: "It passes a test", he: "הוא עומד במבחן" },
      text: { en: "William Thomson presents Carnot's theory in Edinburgh. His brother James derives from it that pressure must lower the melting point of ice, or freezing water could do work for nothing. William confirms it by experiment.", he: "ויליאם תומסון מציג באדינבורו את התאוריה של קרנו. אחיו ג׳יימס מסיק ממנה שלחץ חייב להוריד את נקודת ההתכה של קרח, שאם לא כן מים קופאים היו יכולים לעשות עבודה חינם. ויליאם מאשר זאת בניסוי." },
    },
    {
      year: "1850",
      title: { en: "A new foundation", he: "יסוד חדש" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] gives up the idea that heat is conserved and keeps the theorem. His argument: heat tends to pass from hotter to colder bodies, not the other way.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מוותר על הרעיון שחום נשמר, ושומר על המשפט. הטיעון שלו: חום נוטה לעבור מגופים חמים לקרים מהם, ולא להפך." },
    },
    {
      year: "1851",
      title: { en: "The same from another side", he: "אותו דבר מצד אחר" },
      text: { en: "Thomson proves it from the rule that no work can be had by cooling a body below the coldest thing around it. He calls the theorem the proposition of “Carnot and Clausius” and shows that his rule and that of Clausius imply each other.", he: "תומסון מוכיח אותו מתוך הכלל שאי אפשר להפיק עבודה מקירור של גוף אל מתחת לדבר הקר ביותר שסביבו. הוא קורא למשפט הטענה של ״קרנו וקלאוזיוס״, ומראה שהכלל שלו והכלל של קלאוזיוס גוררים זה את זה." },
    },
    {
      year: "1854",
      title: { en: "Temperature defined by it", he: "הטמפרטורה מוגדרת בעזרתו" },
      text: { en: "Thomson, later [[person:lord-kelvin|Lord Kelvin]], defines two temperatures to be in the ratio of the heats that a perfect engine takes in and gives out at them.", he: "תומסון, לימים [[person:lord-kelvin|לורד קלווין]], מגדיר ששתי טמפרטורות יהיו ביחס של כמויות החום שמנוע מושלם קולט ופולט בהן." },
    },
  ],
  questions: [
    {
      question: { en: "What is Carnot's theorem in simple words?", he: "מהו משפט קרנו במילים פשוטות?" },
      answer: { en: "Two temperatures decide how good an engine can be. No engine between them can be better than one that wastes nothing, and all engines that waste nothing are equally good.", he: "שתי טמפרטורות קובעות כמה טוב יכול מנוע להיות. שום מנוע ביניהן לא יכול להיות טוב יותר ממנוע שלא מבזבז כלום, וכל המנועים שלא מבזבזים כלום טובים באותה מידה." },
    },
    {
      question: { en: "What is the difference between Carnot's theorem and the Carnot cycle?", he: "מה ההבדל בין משפט קרנו למחזור קרנו?" },
      answer: { en: "The [[term:carnot-cycle|Carnot cycle]] is one particular reversible engine in four steps. The theorem is a statement about all engines: none beats that one between the same temperatures.", he: "[[term:carnot-cycle|מחזור קרנו]] הוא מנוע הפיך מסוים אחד, בארבעה שלבים. המשפט הוא טענה על כל המנועים: אף אחד לא עולה עליו בין אותן טמפרטורות." },
    },
    {
      question: { en: "Is Carnot's theorem the second law of thermodynamics?", he: "האם משפט קרנו הוא החוק השני של התרמודינמיקה?" },
      answer: { en: "It follows from the second law, and the law can be derived from it in turn. Historically the theorem came first, by about 25 years.", he: "הוא נובע מהחוק השני, ואפשר גם לגזור ממנו את החוק. מבחינה היסטורית המשפט קדם, בכ־25 שנה." },
    },
    {
      question: { en: "Has anyone ever broken it?", he: "האם מישהו הפר אותו אי פעם?" },
      answer: { en: "No. The best power plants reach about three quarters of the limit. Claims of more have turned out to be about machines that are not heat engines, or to be mistaken.", he: "לא. תחנות הכוח הטובות ביותר מגיעות לכשלושה רבעים מהגבול. הצהרות על יותר מזה התגלו כשגויות, או כהצהרות על מכונות שאינן מנועי חום." },
    },
    {
      question: { en: "Who proved Carnot's theorem?", he: "מי הוכיח את משפט קרנו?" },
      answer: { en: "Sadi Carnot stated it in 1824 with a proof that assumed heat to be conserved. Rudolf Clausius in 1850 and William Thomson in 1851 gave the proofs that are used today.", he: "סאדי קרנו ניסח אותו ב־1824 עם הוכחה שהניחה שחום נשמר. רודולף קלאוזיוס ב־1850 וויליאם תומסון ב־1851 נתנו את ההוכחות שמשתמשים בהן היום." },
    },
  ],
  related: [
    "carnot-efficiency",
    "carnot-cycle",
    "reversible-process",
    "clausius-statement",
    "kelvin-planck-statement",
    "second-law-of-thermodynamics",
    "heat-engine",
    "kelvin-scale",
    "working-substance",
    "clausius-inequality",
  ],
  links: [
    {
      url: "https://www.gutenberg.org/cache/epub/78610/pg78610.txt",
      label: { en: "Carnot, Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0005327",
      label: { en: "Uffink on the theorem and its proofs by Carnot, Clausius and Kelvin", he: "אופינק על המשפט ועל ההוכחות שלו אצל קרנו, קלאוזיוס וקלווין" },
      publisher: "arXiv",
    },
    {
      url: "https://zapatopi.net/kelvin/papers/on_the_dynamical_theory_of_heat.html",
      label: { en: "Thomson, On the Dynamical Theory of Heat, 1851 and 1854", he: "תומסון, על התאוריה הדינמית של החום, 1851 ו־1854" },
      publisher: "Zapatopi",
    },
    {
      url: "https://en.wikipedia.org/wiki/Carnot's_theorem_(thermodynamics)",
      label: { en: "Carnot's theorem", he: "משפט קרנו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lord_Kelvin",
      label: { en: "Thomson, Carnot's theory and the melting of ice", he: "תומסון, התאוריה של קרנו וההתכה של קרח" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Fuel_cell",
      label: { en: "Fuel cells and their efficiency", he: "תאי דלק והנצילות שלהם" },
      publisher: "Wikipedia",
    },
  ],
};
