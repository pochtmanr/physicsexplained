import type { TermArticle } from "./types";

export const efficiency: TermArticle = {
  seo: {
    title: { en: "Efficiency in Physics: Definition, Formula and Examples", he: "נצילות בפיזיקה: הגדרה, נוסחה ודוגמאות" },
    description: { en: "Efficiency is the useful energy a machine gives divided by the energy it takes in. Values for motors, lamps, muscles and engines, and why heat has a limit.", he: "נצילות היא האנרגיה השימושית שמכונה נותנת חלקי האנרגיה שהיא קולטת. ערכים למנועים, נורות ושרירים, ולמה לחום יש גבול." },
  },
  definition: [
    { en: "Efficiency is the share of the energy put into a machine that comes out in the form you want. A motor that takes 1000 J from the socket and does 940 J of work has an efficiency of 94 %. The other 60 J warm the motor.", he: "נצילות היא החלק מהאנרגיה שהושקעה במכונה שיוצא בצורה שרציתם. מנוע חשמלי שלוקח ⁦1000 J⁩ מהשקע ועושה ⁦940 J⁩ של עבודה פועל בנצילות של ⁦94 %⁩. ⁦60 J⁩ הנותרים מחממים את המנוע." },
    { en: "The energy that is not useful does not disappear. [[term:conservation-of-energy|Energy is conserved]], and nearly all of it ends as heat near the temperature of the surroundings, where it is of little further use. For a [[term:heat-engine|heat engine]] the word is *thermal efficiency*: the work it does divided by the heat it takes in, $\\eta = W/Q_h$.", he: "האנרגיה שאינה שימושית לא נעלמת. [[term:conservation-of-energy|האנרגיה נשמרת]], וכמעט כולה מסיימת כחום בטמפרטורה קרובה לזו של הסביבה, ושם אין בה עוד תועלת רבה. ב[[term:heat-engine|מנוע חום]] המונח הוא *נצילות תרמית*: העבודה שהוא עושה חלקי החום שהוא קולט, $\\eta = W/Q_h$." },
    {
      scene: "EfficiencyChainScene",
      caption: { en: "From fuel to use, the efficiencies multiply. 1000 J pass through a power station, the grid and a device. Each keeps a share and lets the rest go, so a very good motor at the end of the chain still gives only 357 J when the electricity comes from coal.", he: "מהדלק ועד השימוש, הנצילויות מוכפלות זו בזו. ⁦1000 J⁩ עוברים דרך תחנת כוח, רשת החשמל ומכשיר. כל אחד שומר חלק ומשחרר את השאר, ולכן גם מנוע טוב מאוד בסוף השרשרת נותן רק ⁦357 J⁩ כשהחשמל בא מפחם." },
    },
    { en: "Efficiency is a pure number between 0 and 1, usually given in per cent and written with the Greek letter $\\eta$, eta. Work, heat and electricity are all counted in joules, so the units cancel.", he: "נצילות היא מספר טהור בין 0 ל־1. בדרך כלל נותנים אותה באחוזים ומסמנים אותה באות היוונית $\\eta$, אטה. עבודה, חום וחשמל נמדדים כולם בג׳אולים, ולכן היחידות מצטמצמות." },
  ],
  sections: [
    {
      title: { en: "What counts as useful?", he: "מה נחשב שימושי?" },
      blocks: [
        { en: "The definition contains a choice. An old light bulb with a glowing filament turns less than 5 % of its electricity into visible light, so as a lamp it is very poor. As a heater it is almost perfect. The bulb is the same; what you wanted from it has changed.", he: "יש בהגדרה בחירה. נורת להט ישנה הופכת פחות מ־⁦5 %⁩ מהחשמל שלה לאור נראה, ולכן כמנורה היא גרועה מאוד. כתנור חימום היא כמעט מושלמת. הנורה היא אותה נורה; מה שהשתנה הוא מה שרציתם ממנה." },
        { en: "The other end needs a choice too. The input may be the fuel, or the electricity, or the sunlight that falls on a panel. An electric heater turns all of its electricity into heat. Counted from the coal in the power station it delivers only 38 %, less than half of what a good gas boiler at home gets out of its fuel. Two efficiencies can be compared only if both begin and end at the same place.", he: "גם בקצה האחר צריך לבחור. מה שנכנס יכול להיות הדלק, או החשמל, או אור השמש שנופל על לוח סולארי. תנור חשמלי הופך את כל החשמל שלו לחום. אם סופרים מהפחם שבתחנת הכוח, הוא מוסר רק ⁦38 %⁩, פחות מחצי ממה שדוד גז טוב בבית מפיק מהדלק שלו. אפשר להשוות שתי נצילויות רק אם שתיהן מתחילות באותו מקום ונגמרות באותו מקום." },
      ],
    },
    {
      title: { en: "Machines in a row", he: "מכונות בזו אחר זו" },
      blocks: [
        { en: "When one machine feeds another, their efficiencies multiply. A coal station at 40 %, a grid at 95 % and a motor at 94 % give $0.40 \\times 0.95 \\times 0.94 = 0.357$. The whole is always worse than its worst part, and it is the worst part that is most worth improving. A perfect motor would lift the chain to 38 %. A station at 62 % lifts it to 55 %.", he: "כשמכונה אחת מזינה אחרת, הנצילויות שלהן מוכפלות. תחנה פחמית ב־⁦40 %⁩, רשת ב־⁦95 %⁩ ומנוע ב־⁦94 %⁩ נותנים $0.40 \\times 0.95 \\times 0.94 = 0.357$. השלם תמיד גרוע מהחלק הגרוע ביותר שלו, ואת החלק הזה הכי כדאי לשפר. מנוע מושלם היה מעלה את השרשרת ל־⁦38 %⁩. תחנה ב־⁦62 %⁩ מעלה אותה ל־⁦55 %⁩." },
      ],
    },
    {
      title: { en: "Why heat engines have a limit of their own", he: "למה למנועי חום יש גבול משלהם" },
      blocks: [
        { en: "The first machine in most of these chains is the weak one, and it is a heat engine. That is no accident. A motor, a dam or a battery turns one orderly form of energy into another. Friction and resistance take their part, but with care the loss can be made as small as you like. Large transformers lose about one per cent.", he: "המכונה הראשונה ברוב השרשרות האלה היא החלשה, והיא מנוע חום. זה לא מקרה. מנוע חשמלי, סכר או סוללה הופכים צורה מסודרת אחת של אנרגיה לאחרת. חיכוך והתנגדות לוקחים את חלקם, אבל במאמץ אפשר להקטין את ההפסד כמה שרוצים. שנאים גדולים מפסידים בערך אחוז אחד." },
        { en: "A heat engine starts from heat, and heat brings [[term:entropy|entropy]] with it. The engine cannot store the entropy and cannot send it out with the work, so it must give some of the heat to something colder. Even a perfect engine turns no more than $1 - T_c/T_h$ of its heat into work, a share called the [[term:carnot-efficiency|Carnot efficiency]]. Between 600 K and 300 K it is one half.", he: "מנוע חום מתחיל מחום, וחום מביא איתו [[term:entropy|אנטרופיה]]. המנוע לא יכול לאגור את האנטרופיה ולא יכול להוציא אותה עם העבודה, ולכן הוא חייב למסור חלק מהחום למשהו קר יותר. גם מנוע מושלם הופך לעבודה לא יותר מ־$1 - T_c/T_h$ מהחום שלו, חלק שנקרא [[term:carnot-efficiency|נצילות קרנו]]. בין ⁦600 K⁩ ל־⁦300 K⁩ זה חצי." },
        {
          scene: "EngineEfficiencyBarsScene",
          caption: { en: "Four heat engines and a muscle against the Carnot limit. The dashed outline is the limit set by the hottest and coldest temperatures, the solid bar what is reached. Muscle goes far beyond its outline, because it never turns its fuel into heat.", he: "ארבעה מנועי חום ושריר מול גבול קרנו. המסגרת בקו מקווקו היא הגבול שקובעות הטמפרטורה החמה ביותר והקרה ביותר, והעמודה המלאה היא מה שהושג. השריר חורג הרבה מעבר למסגרת שלו, כי הוא אף פעם לא הופך את הדלק שלו לחום." },
        },
        { en: "So 40 % for a coal station is not as poor as it sounds. Between 810 K and 300 K nothing could do better than 63 %, and the station reaches almost two thirds of that. Muscles, fuel cells and solar cells are not heat engines working between two such temperatures, and each has limits of another kind. An ideal hydrogen fuel cell at 25 °C would turn 83 % of the energy of its fuel into electricity. A wind turbine can take at most 59 % of the energy of the wind, because the air has to keep moving to get out of the way.", he: "לכן ⁦40 %⁩ בתחנה פחמית אינם גרועים כמו שזה נשמע. בין ⁦810 K⁩ ל־⁦300 K⁩ שום דבר לא היה יכול לעבור את ⁦63 %⁩, והתחנה מגיעה לכמעט שני שלישים מזה. שרירים, תאי דלק ותאים סולאריים אינם מנועי חום שעובדים בין שתי טמפרטורות כאלה, ולכל אחד מהם יש גבולות מסוג אחר. תא דלק אידאלי של מימן ב־⁦25 °C⁩ היה הופך לחשמל ⁦83 %⁩ מהאנרגיה של הדלק שלו. טורבינת רוח יכולה לקחת לכל היותר ⁦59 %⁩ מהאנרגיה של הרוח, כי האוויר חייב להמשיך לנוע כדי לפנות את הדרך." },
      ],
    },
    {
      title: { en: "Can efficiency be more than 100 %?", he: "האם נצילות יכולה להיות יותר מ־⁦100 %⁩?" },
      blocks: [
        { en: "No machine gives out more energy than it takes in. Numbers above 100 % come from leaving something out of the count. A [[term:heat-pump|heat pump]] may deliver 3 J of heat for each joule of electricity. The other 2 J come from the outside air, which nobody pays for. The ratio is therefore not called efficiency but [[term:coefficient-of-performance|coefficient of performance]].", he: "שום מכונה לא מוציאה יותר אנרגיה משהיא קולטת. מספרים מעל ⁦100 %⁩ באים מכך שמשהו נשמט מהחשבון. [[term:heat-pump|משאבת חום]] יכולה למסור ⁦3 J⁩ של חום על כל ג׳אול של חשמל. ⁦2 J⁩ האחרים באים מהאוויר שבחוץ, שאיש אינו משלם עליו. לכן היחס הזה אינו נקרא נצילות אלא [[term:coefficient-of-performance|מקדם הביצועים]]." },
        { en: "Boilers have a trap of their own. The energy of a fuel is often quoted without the heat that its water vapour gives off when it condenses. A condensing boiler collects that heat as well, and against the smaller figure its efficiency can come out above 100 %. When you compare engines or boilers, look for the words *lower* or *higher heating value*.", he: "לדודי חימום יש מלכודת משלהם. את האנרגיה של דלק נותנים לעתים קרובות בלי החום שאדי המים שלו פולטים כשהם מתעבים. דוד עיבוי אוסף גם את החום הזה, וביחס למספר הקטן יותר הנצילות שלו יכולה לצאת מעל ⁦100 %⁩. כשאתם משווים מנועים או דודים, חפשו את המילים ערך היסק *תחתון* או *עליון*." },
      ],
    },
    {
      title: { en: "The most efficient is not always the best", he: "הנצילות הגבוהה ביותר אינה תמיד הבחירה הטובה ביותר" },
      blocks: [
        { en: "High efficiency often costs speed. A battery delivers its greatest power when half of the energy is lost inside the battery itself, at an efficiency of 50 %. Heat engines behave in a similar way: run without waste they would run infinitely slowly. Where fuel is free, as with sunlight or warm sea water, a low efficiency can be acceptable, and the size and price of the machine matter more.", he: "נצילות גבוהה עולה לעתים קרובות במהירות. סוללה מספקת את ההספק הגדול ביותר שלה כשחצי מהאנרגיה הולך לאיבוד בתוך הסוללה עצמה, בנצילות של ⁦50 %⁩. מנועי חום מתנהגים באופן דומה: בלי בזבוז הם היו פועלים לאט לאין שיעור. במקום שבו הדלק חינם, כמו אור שמש או מי ים חמימים, אפשר להסתפק בנצילות נמוכה, והגודל והמחיר של המכונה חשובים יותר." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\eta = \\frac{E_{\\text{useful}}}{E_{\\text{in}}}",
      text: { en: "The general definition. With power, energy per second, the ratio is the same.", he: "ההגדרה הכללית. עם הספק, אנרגיה לשנייה, היחס הוא אותו יחס." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\eta = \\frac{W}{Q_h} = 1 - \\frac{Q_c}{Q_h}",
      text: { en: "Thermal efficiency of a heat engine that takes in the heat Q_h and gives away Q_c. With 1000 J in and 500 J out it is 50 %.", he: "הנצילות התרמית של מנוע חום שקולט את החום ⁦Q_h⁩ ומוסר ⁦Q_c⁩. כש־⁦1000 J⁩ נכנסים ו־⁦500 J⁩ יוצאים היא ⁦50 %⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\eta_{\\text{chain}} = \\eta_1\\,\\eta_2\\,\\eta_3",
      text: { en: "Machines in a row. Each works on what the one before has left.", he: "מכונות בזו אחר זו. כל אחת עובדת על מה שהקודמת השאירה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\eta \\le 1 - \\frac{T_c}{T_h}",
      text: { en: "The limit for heat engines, and for heat engines only. Temperatures in kelvin.", he: "הגבול למנועי חום, ולמנועי חום בלבד. הטמפרטורות בקלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
  ],
  table: {
    title: { en: "How efficient is it?", he: "כמה גבוהה הנצילות?" },
    intro: { en: "Typical or best values, rounded. The second column says what is counted.", he: "ערכים אופייניים או הטובים ביותר, מעוגלים. העמודה השנייה אומרת מה סופרים." },
    header: [{ en: "Machine", he: "המכונה" }, { en: "From what to what", he: "ממה למה" }, { en: "Efficiency", he: "נצילות" }],
    rows: [
      [
        { en: "Transformer", he: "שנאי" },
        { en: "electricity to electricity", he: "מחשמל לחשמל" },
        { en: "98 to 99 %", he: "98 עד ⁦99 %⁩" },
      ],
      [
        { en: "Large electric motor", he: "מנוע חשמלי גדול" },
        { en: "electricity to work", he: "מחשמל לעבודה" },
        { en: "above 90 %", he: "מעל ⁦90 %⁩" },
      ],
      [
        { en: "Hydroelectric plant", he: "תחנה הידרואלקטרית" },
        { en: "falling water to electricity", he: "ממים נופלים לחשמל" },
        { en: "about 90 %", he: "כ־⁦90 %⁩" },
      ],
      [
        { en: "Condensing gas boiler", he: "דוד עיבוי בגז" },
        { en: "fuel to heat in the house", he: "מדלק לחום בבית" },
        { en: "about 90 %", he: "כ־⁦90 %⁩" },
      ],
      [
        { en: "Combined-cycle gas plant", he: "תחנת גז במחזור משולב" },
        { en: "fuel to electricity", he: "מדלק לחשמל" },
        { en: "about 62 %", he: "כ־⁦62 %⁩" },
      ],
      [
        { en: "Large slow marine diesel engine", he: "מנוע דיזל ימי גדול ואיטי" },
        { en: "fuel to work", he: "מדלק לעבודה" },
        { en: "over 50 %", he: "יותר מ־⁦50 %⁩" },
      ],
      [
        { en: "Fuel cell", he: "תא דלק" },
        { en: "fuel to electricity", he: "מדלק לחשמל" },
        { en: "40 to 60 %", he: "40 עד ⁦60 %⁩" },
      ],
      [
        { en: "Coal plant", he: "תחנה פחמית" },
        { en: "fuel to electricity", he: "מדלק לחשמל" },
        { en: "about 40 %", he: "כ־⁦40 %⁩" },
      ],
      [
        { en: "Petrol engine in a car", he: "מנוע בנזין במכונית" },
        { en: "fuel to work", he: "מדלק לעבודה" },
        { en: "about 25 %", he: "כ־⁦25 %⁩" },
      ],
      [
        { en: "Human muscle, rowing or cycling", he: "שריר אדם, בחתירה או ברכיבה על אופניים" },
        { en: "food energy to work", he: "מאנרגיה של מזון לעבודה" },
        { en: "18 to 26 %", he: "18 עד ⁦26 %⁩" },
      ],
      [
        { en: "Solar cell", he: "תא סולארי" },
        { en: "sunlight to electricity", he: "מאור שמש לחשמל" },
        { en: "mostly 15 to 20 %", he: "לרוב 15 עד ⁦20 %⁩" },
      ],
      [
        { en: "Light bulb with a filament", he: "נורת להט" },
        { en: "electricity to visible light", he: "מחשמל לאור נראה" },
        { en: "below 5 %", he: "מתחת ל־⁦5 %⁩" },
      ],
      [
        { en: "Photosynthesis", he: "פוטוסינתזה" },
        { en: "sunlight to energy stored in a plant", he: "מאור שמש לאנרגיה שנאגרת בצמח" },
        { en: "0.1 to 2 %", he: "0.1 עד ⁦2 %⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1759",
      title: { en: "Water wheels measured", he: "מודדים גלגלי מים" },
      text: { en: "John Smeaton reports experiments with model water wheels. He divides the work a wheel does by the weight of the water times its fall. A wheel that carries the water down in buckets gives about twice as much as one pushed by the stream below.", he: "ג׳ון סמיטון מדווח על ניסויים בדגמים של גלגלי מים. הוא מחלק את העבודה שגלגל עושה במשקל המים כפול הגובה שהם נופלים ממנו. גלגל שמוריד את המים בתוך דליים נותן בערך פי שניים מגלגל שהזרם דוחף מלמטה." },
    },
    {
      year: "1776",
      title: { en: "Work for each bushel of coal", he: "עבודה לכל בושל של פחם" },
      text: { en: "The first of [[person:james-watt|James Watt's]] improved engines go to work. To show his customers how much coal they save, he states the work done by burning one bushel. The figure is called the duty of an engine.", he: "המנועים המשופרים הראשונים של [[person:james-watt|ג׳יימס ואט]] נכנסים לעבודה. כדי להראות ללקוחות כמה פחם הם חוסכים, הוא נוקב בעבודה שנעשית בשרפת בושל אחד. המספר נקרא באנגלית ה־⁦duty⁩ של המנוע." },
    },
    {
      year: "1824",
      title: { en: "Is there a limit?", he: "האם יש גבול?" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] asks whether steam engines can be improved for ever. He finds a limit that depends only on temperatures, and concludes that the engines of his day are far below it.", he: "[[person:sadi-carnot|סאדי קרנו]] שואל אם אפשר לשפר מנועי קיטור בלי סוף. הוא מוצא גבול שתלוי רק בטמפרטורות, ומסיק שהמנועים של זמנו רחוקים מאוד מתחתיו." },
    },
    {
      year: "1850–1851",
      title: { en: "Heat is used up", he: "חום נצרך" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] and William Thomson combine Carnot's limit with the discovery that heat is turned into work. Now efficiency can be written as work divided by heat, both in the same unit.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] וויליאם תומסון מחברים את הגבול של קרנו עם התגלית שחום נהפך לעבודה. עכשיו אפשר לכתוב נצילות כעבודה חלקי חום, שניהם באותה יחידה." },
    },
    {
      year: "1961",
      title: { en: "The limit of a solar cell", he: "הגבול של תא סולארי" },
      text: { en: "William Shockley and Hans-Joachim Queisser calculate how much sunlight a simple solar cell can turn into electricity. Later work with the measured spectrum of the sun puts the limit at about 33 %.", he: "ויליאם שוקלי והנס־יואכים קווייסר מחשבים כמה אור שמש תא סולארי פשוט יכול להפוך לחשמל. חישובים מאוחרים יותר, עם הספקטרום המדוד של השמש, שמים את הגבול בכ־⁦33 %⁩." },
    },
    {
      year: "2016",
      title: { en: "62.22 %", he: "⁦62.22 %⁩" },
      text: { en: "The power plant at Bouchain in France is certified as the most efficient of its kind. Other plants have since gone further.", he: "תחנת הכוח בבושן שבצרפת מקבלת אישור שהיא בעלת הנצילות הגבוהה ביותר מסוגה. מאז הגיעו תחנות אחרות רחוק יותר." },
    },
  ],
  questions: [
    {
      question: { en: "What is the formula for efficiency?", he: "מהי הנוסחה לנצילות?" },
      answer: { en: "Useful energy out divided by total energy in. Multiply by 100 for per cent. A pump that uses 500 J to lift water by 350 J is 70 % efficient.", he: "האנרגיה השימושית שיוצאת חלקי כל האנרגיה שנכנסת. כפלו ב־100 כדי לקבל אחוזים. משאבה שמנצלת ⁦500 J⁩ כדי להרים מים, ומוסרת להם ⁦350 J⁩, פועלת בנצילות של ⁦70 %⁩." },
    },
    {
      question: { en: "Can efficiency be 100 %?", he: "האם נצילות יכולה להיות ⁦100 %⁩?" },
      answer: { en: "Only where heat is what you want, as in an electric heater. A machine that does work always loses a little to friction or resistance, and a heat engine must give up a part of its heat even without any.", he: "רק כשחום הוא מה שרוצים, כמו בתנור חשמלי. מכונה שעושה עבודה תמיד מפסידה מעט לחיכוך או להתנגדות, ומנוע חום חייב לוותר על חלק מהחום שלו גם בלעדיהם." },
    },
    {
      question: { en: "Which machine is the most efficient?", he: "לאיזו מכונה יש הנצילות הגבוהה ביותר?" },
      answer: { en: "Among large machines, transformers: about 99 %. They have no moving parts, and nothing in them has to pass through heat.", he: "מבין המכונות הגדולות, לשנאים: בערך ⁦99 %⁩. אין להם חלקים נעים, ושום דבר בהם לא צריך לעבור דרך חום." },
    },
    {
      question: { en: "Why is a car engine only about 25 % efficient?", he: "למה הנצילות של מנוע מכונית היא רק כ־⁦25 %⁩?" },
      answer: { en: "Its gas is very hot only for a moment, the exhaust leaves hot, the cooling water carries heat away and the parts rub. The rest of the energy in the fuel leaves as heat. An electric car has a much better motor, but the losses in the power station have to be counted too.", he: "הגז שלו חם מאוד רק לרגע, הפליטה יוצאת חמה, מי הקירור נושאים חום החוצה והחלקים משתפשפים. שאר האנרגיה של הדלק יוצאת כחום. למכונית חשמלית יש מנוע טוב בהרבה, אבל צריך לספור גם את ההפסדים בתחנת הכוח." },
    },
    {
      question: { en: "What is the difference between efficiency and power?", he: "מה ההבדל בין נצילות להספק?" },
      answer: { en: "Power is how much work is done each second. Efficiency is how little is wasted on the way. A strong engine can be wasteful and a weak one thrifty.", he: "הספק הוא כמה עבודה נעשית בכל שנייה. נצילות היא כמה מעט מתבזבז בדרך. מנוע חזק יכול להיות בזבזני, ומנוע חלש חסכוני." },
    },
  ],
  related: [
    "heat-engine",
    "carnot-efficiency",
    "conservation-of-energy",
    "coefficient-of-performance",
    "heat-pump",
    "power",
    "work",
    "carnots-theorem",
    "entropy",
    "transformer",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines",
      label: { en: "Heat engines and their efficiency", he: "מנועי חום והנצילות שלהם" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Energy_conversion_efficiency",
      label: { en: "Efficiency of energy conversion, with a table", he: "נצילות של המרת אנרגיה, עם טבלה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrical_efficiency",
      label: { en: "Electrical efficiency", he: "נצילות חשמלית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Transformer",
      label: { en: "Transformers", he: "שנאים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.usbr.gov/power/edu/pamphlet.pdf",
      label: { en: "Hydroelectric power", he: "אנרגיה הידרואלקטרית" },
      publisher: "US Bureau of Reclamation",
    },
    {
      url: "https://www.eia.gov/tools/faqs/faq.php?id=105&t=3",
      label: { en: "How much electricity is lost in the grid", he: "כמה חשמל הולך לאיבוד ברשת" },
      publisher: "US Energy Information Administration",
    },
    {
      url: "https://en.wikipedia.org/wiki/Condensing_boiler",
      label: { en: "Condensing boilers", he: "דודי עיבוי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Skeletal_muscle",
      label: { en: "The efficiency of human muscle", he: "הנצילות של שריר האדם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Incandescent_light_bulb",
      label: { en: "The light bulb with a filament", he: "נורת הלהט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Engine_efficiency",
      label: { en: "Efficiencies of engines", he: "הנצילות של מנועים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.scirp.org/html/37199.html",
      label: { en: "Smeaton and the dispute about water wheels", he: "סמיטון והוויכוח על גלגלי המים" },
      publisher: "Advances in Historical Studies",
    },
    {
      url: "https://en.wikipedia.org/wiki/Steam_engine",
      label: { en: "The duty of steam engines", he: "ה־⁦duty⁩ של מנועי קיטור" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Shockley–Queisser_limit",
      label: { en: "The limit of a solar cell", he: "הגבול של תא סולארי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/78610/pg78610.txt",
      label: { en: "Carnot, Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
  ],
};
