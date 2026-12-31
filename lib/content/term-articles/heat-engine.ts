import type { TermArticle } from "./types";

export const heatEngine: TermArticle = {
  seo: {
    title: { en: "What Is a Heat Engine? Definition, Examples, Efficiency", he: "מהו מנוע חום? הגדרה, דוגמאות ונצילות" },
    description: { en: "A heat engine works in a cycle: it takes heat from something hot, turns part of it into work and gives the rest to something cold. How and why.", he: "מנוע חום פועל במחזור: הוא קולט חום ממשהו חם, הופך חלק ממנו לעבודה ומוסר את השאר למשהו קר. איך זה עובד, ולמה אי אפשר אחרת." },
  },
  definition: [
    { en: "A heat engine is a machine that works in a cycle, takes heat from something hot, turns part of it into work and gives the rest to something colder. Steam turbines, [[/thermodynamics/engine-cycles|petrol and diesel engines]] and jet engines are heat engines. Most of the world's electricity comes from them.", he: "מנוע חום הוא מכונה שפועלת במחזור, קולטת חום ממשהו חם, הופכת חלק ממנו לעבודה ומוסרת את השאר למשהו קר יותר. טורבינות קיטור, [[/thermodynamics/engine-cycles|מנועי בנזין ודיזל]] ומנועי סילון הם מנועי חום. רוב החשמל בעולם בא מהם." },
    { en: "Two parts of that sentence are easy to pass over. *In a cycle* means that the engine ends each round as it began, so that it can go on for years. And *gives the rest to something colder* is not a fault of construction. No engine can do without it.", he: "קל לעבור בלי לשים לב על שני חלקים במשפט הזה. *במחזור* פירושו שהמנוע מסיים כל סיבוב כמו שהתחיל אותו, ולכן הוא יכול לפעול שנים. ו*מוסרת את השאר למשהו קר יותר* אינו פגם בבנייה. שום מנוע לא יכול בלי זה." },
    {
      scene: "LoadLiftingEngineScene",
      caption: { en: "A heat engine in four steps: warm air lifts loads to a shelf. A flame heats air under a piston, and the load goes up. Cold water then cools the air, the empty piston sinks, and the next load can be put on. The area of the rectangle on the graph is the work of one lap.", he: "מנוע חום בארבעה שלבים: אוויר חם מרים משקולות אל מדף. להבה מחממת אוויר שמתחת לבוכנה, והמשקולת עולה. אחר כך מים קרים מקררים את האוויר, הבוכנה הריקה יורדת, ואפשר להניח עליה את המשקולת הבאה. שטח המלבן שבגרף הוא העבודה של סיבוב אחד." },
    },
    { en: "In each cycle the engine takes heat $Q_h$ from the hot side, does the net work $W$ and gives heat $Q_c$ to the cold side. The body inside it that takes in the heat and pushes, such as steam or burnt gas, is the [[term:working-substance|working substance]].", he: "בכל מחזור המנוע קולט חום $Q_h$ מהצד החם, עושה עבודה נטו $W$ ומוסר חום $Q_c$ לצד הקר. הגוף שבתוכו, זה שקולט את החום ודוחף, למשל קיטור או גזי שרפה, הוא [[term:working-substance|חומר העבודה]]." },
  ],
  sections: [
    {
      title: { en: "How does a heat engine work?", he: "איך עובד מנוע חום?" },
      blocks: [
        { en: "Warm a gas and it expands, and an expanding gas can push. That gives you one push. The difficulty is the way back. In the figure the air has raised the load by 10 cm and is at 890 K. If you forced the piston down again while the air is that hot, you would have to spend at least as much work as you gained.", he: "חממו גז והוא מתפשט, וגז שמתפשט יכול לדחוף. זה נותן לכם דחיפה אחת. הקושי הוא בדרך חזרה. באיור האוויר הרים את המשקולת ב־⁦10 cm⁩, והטמפרטורה שלו ⁦890 K⁩. אילו דחפתם את הבוכנה בחזרה למטה כשהאוויר חם כל כך, הייתם משקיעים לפחות אותה עבודה שהרווחתם." },
        { en: "So the air is cooled first. Cold air presses less, and the piston goes down with less work than it gave on the way up. The difference is what the engine delivers. In the figure the flame supplies 649 J, the load receives 49 J, and 600 J leave with the cold water.", he: "לכן מקררים קודם את האוויר. אוויר קר לוחץ פחות, והבוכנה יורדת בפחות עבודה ממה שנתנה בדרך למעלה. ההפרש הוא מה שהמנוע מספק. באיור הלהבה נותנת ⁦649 J⁩, המשקולת מקבלת ⁦49 J⁩, ו־⁦600 J⁩ יוצאים עם המים הקרים." },
        { en: "Better engines waste less. They let the gas expand further, so that it cools by doing work and not by touching cold water. Our page on [[/thermodynamics/heat-engines-and-carnot|heat engines and Carnot]] shows what the best possible cycle looks like.", he: "מנועים טובים יותר מבזבזים פחות. הם נותנים לגז להתפשט עוד, כך שהוא מתקרר כי הוא עושה עבודה, ולא כי הוא נוגע במים קרים. העמוד שלנו על [[/thermodynamics/heat-engines-and-carnot|מנועי חום וקרנו]] מראה איך נראה המחזור הטוב ביותר האפשרי." },
      ],
    },
    {
      title: { en: "Why does it need a cold side?", he: "למה הוא צריך צד קר?" },
      blocks: [
        { en: "The [[term:first-law-of-thermodynamics|first law]] would allow an engine that turns all its heat into work. The [[term:second-law-of-thermodynamics|second law]] does not. Heat that leaves a hot body takes [[term:entropy|entropy]] with it, and work carries none. The engine cannot keep the entropy, because it returns to the same state after each cycle. It has to pass it on, and it does so by giving heat to the cold side.", he: "[[term:first-law-of-thermodynamics|החוק הראשון]] היה מתיר מנוע שהופך את כל החום שלו לעבודה. [[term:second-law-of-thermodynamics|החוק השני]] אינו מתיר זאת. חום שיוצא מגוף חם לוקח איתו [[term:entropy|אנטרופיה]], ועבודה אינה נושאת אנטרופיה כלל. המנוע לא יכול לשמור את האנטרופיה אצלו, כי אחרי כל מחזור הוא חוזר לאותו מצב. הוא חייב להעביר אותה הלאה, ואת זה הוא עושה כשהוא מוסר חום לצד הקר." },
        {
          scene: "HeatEngineLimitScene",
          caption: { en: "How much work can an engine draw from 1000 J of heat? The arrows show the heat and the work, the graph the total entropy. Ask for too much work and the total would fall, which no engine can bring about.", he: "כמה עבודה יכול מנוע להפיק מ־⁦1000 J⁩ של חום? החצים מראים את החום ואת העבודה, והגרף את האנטרופיה הכוללת. בקשו יותר מדי עבודה והסך הכול היה צריך לרדת, ואת זה שום מנוע לא יכול לחולל." },
        },
        { en: "This is why a ship cannot run on the heat of the sea alone, although the sea holds a vast amount of energy. It is also why power stations stand on rivers and coasts or have cooling towers. A station that sends out 1000 MW of electricity with an [[term:efficiency|efficiency]] of 40 % burns fuel at 2500 MW and must get rid of 1500 MW.", he: "לכן אונייה לא יכולה לשוט רק על החום של הים, אף שיש בים כמות עצומה של אנרגיה. ולכן גם תחנות כוח עומדות ליד נהרות וחופים, או שיש להן מגדלי קירור. תחנה שמוציאה ⁦1000 MW⁩ של חשמל ב[[term:efficiency|נצילות]] של ⁦40 %⁩ שורפת דלק בקצב של ⁦2500 MW⁩ וחייבת להיפטר מ־⁦1500 MW⁩." },
      ],
    },
    {
      title: { en: "What counts as a heat engine?", he: "מה נחשב מנוע חום?" },
      blocks: [
        { en: "The fire may be outside the engine, as in a steam plant, or inside it, as in a car. The engine may have pistons or a turbine. It may even have no moving parts: in a thermoelectric generator heat drives electrons through a solid, and the work comes out as electric current. Space probes use such generators with a radioactive source of heat.", he: "האש יכולה להיות מחוץ למנוע, כמו בתחנת קיטור, או בתוכו, כמו במכונית. יכולות להיות בו בוכנות או טורבינה. אפשר גם בלי שום חלק נע: בגנרטור תרמואלקטרי חום מניע אלקטרונים דרך מוצק, והעבודה יוצאת כזרם חשמלי. בחלליות משתמשים בגנרטורים כאלה עם מקור חום רדיואקטיבי." },
        { en: "In a car engine the same gas does not go round. It is thrown out with the exhaust and replaced by fresh air. The bookkeeping is the same, since the engine starts each round in the same state, and the heat $Q_c$ leaves with the hot gas and the cooling water.", he: "במנוע של מכונית לא אותו גז מסתובב שוב ושוב. הוא נזרק החוצה עם הפליטה, ואוויר טרי בא במקומו. החשבון נשאר אותו חשבון, כי המנוע מתחיל כל סיבוב באותו מצב, והחום $Q_c$ יוצא עם הגז החם ועם מי הקירור." },
        { en: "An electric motor, a water wheel and a muscle are engines but not heat engines. They do not take in heat, and the limits of heat engines do not apply to them. The atmosphere, on the other hand, may be called one. It is heated by the warm ground, cooled high up, and drives the winds.", he: "מנוע חשמלי, גלגל מים ושריר הם מנועים, אבל לא מנועי חום. הם אינם קולטים חום, והגבולות של מנועי חום אינם חלים עליהם. לאטמוספרה, לעומת זאת, אפשר לקרוא מנוע חום. הקרקע החמה מחממת אותה, בגובה היא מתקררת, והיא מניעה את הרוחות." },
      ],
    },
    {
      title: { en: "Running it backwards", he: "להפעיל אותו לאחור" },
      blocks: [
        { en: "Spend work on a heat engine and it can carry heat from the cold side to the hot side. If you want the cold side colder, you call it a [[term:refrigerator|refrigerator]]; if you want the hot side warmer, a [[term:heat-pump|heat pump]]. It is one machine with two uses.", he: "השקיעו עבודה במנוע חום, והוא יכול להעביר חום מהצד הקר לצד החם. אם רוצים שהצד הקר יתקרר, קוראים לו [[term:refrigerator|מקרר]]; אם רוצים שהצד החם יתחמם, [[term:heat-pump|משאבת חום]]. זו מכונה אחת עם שני שימושים." },
        { en: "You can take a gas round the cycles of several engines yourself, in both directions, in the [[/play/gas-lab|Gas Lab]].", he: "ב[[/play/gas-lab|מעבדת הגז]] אתם יכולים להוביל גז בעצמכם סביב המחזורים של כמה מנועים, בשני הכיוונים." },
      ],
    },
  ],
  formulas: [
    {
      tex: "W = Q_h - Q_c",
      text: { en: "Work of one cycle. The engine ends as it began, so all the energy that came in has gone out again, as work or as heat.", he: "העבודה של מחזור אחד. המנוע מסיים כמו שהתחיל, ולכן כל האנרגיה שנכנסה יצאה שוב, כעבודה או כחום." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\eta = \\frac{W}{Q_h}",
      text: { en: "Efficiency: the share of the heat taken in that becomes work. In the figure it is 49 J out of 649 J, or 7.6 %.", he: "הנצילות: החלק מהחום הנקלט שנעשה עבודה. באיור אלה ⁦49 J⁩ מתוך ⁦649 J⁩, כלומר ⁦7.6 %⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\eta \\le 1 - \\frac{T_c}{T_h}",
      text: { en: "The most that any engine can reach between a hot side at T_h and a cold side at T_c, both in kelvin. Between 600 K and 300 K it is one half.", he: "המרב שמנוע כלשהו יכול להגיע אליו בין צד חם ב־⁦T_h⁩ לצד קר ב־⁦T_c⁩, שניהם בקלווין. בין ⁦600 K⁩ ל־⁦300 K⁩ זה חצי." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "W = \\oint P\\,dV",
      text: { en: "Work of an engine with a piston: the area of the loop that its cycle draws on a graph of pressure against volume.", he: "העבודה של מנוע עם בוכנה: השטח של הלולאה שהמחזור שלו מצייר בגרף של לחץ מול נפח." },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
  ],
  table: {
    title: { en: "Heat engines and their efficiencies", he: "מנועי חום והנצילות שלהם" },
    intro: { en: "Typical or best values, rounded. For engines that burn fuel, the share of the fuel's energy that becomes work or electricity.", he: "ערכים אופייניים או הטובים ביותר, מעוגלים. במנועים ששורפים דלק, החלק מהאנרגיה של הדלק שנעשה עבודה או חשמל." },
    header: [{ en: "Engine", he: "המנוע" }, { en: "What takes in the heat", he: "מה קולט את החום" }, { en: "Where the rest goes", he: "לאן הולך השאר" }, { en: "Efficiency", he: "נצילות" }],
    rows: [
      [
        { en: "Newcomen's steam engine, about 1712", he: "מנוע הקיטור של ניוקומן, בערך 1712" },
        { en: "steam", he: "קיטור" },
        { en: "injected cold water", he: "מים קרים שמוזרקים פנימה" },
        { en: "about 0.5 %", he: "כ־⁦0.5 %⁩" },
      ],
      [
        { en: "Ocean plant, 25 °C and 5 °C", he: "תחנה בים, ⁦25 °C⁩ ו־⁦5 °C⁩" },
        { en: "vapour or steam", he: "אדים או קיטור" },
        { en: "deep sea water", he: "מים ממעמקי הים" },
        { en: "about 3 %, before its pumps", he: "כ־⁦3 %⁩, לפני המשאבות" },
      ],
      [
        { en: "Thermoelectric generator", he: "גנרטור תרמואלקטרי" },
        { en: "electrons in a solid", he: "אלקטרונים במוצק" },
        { en: "cooling fins", he: "צלעות קירור" },
        { en: "5 to 8 %", he: "5 עד ⁦8 %⁩" },
      ],
      [
        { en: "Petrol engine in a car", he: "מנוע בנזין במכונית" },
        { en: "burnt gas and air", he: "גזי שרפה ואוויר" },
        { en: "exhaust and radiator", he: "הפליטה והרדיאטור" },
        { en: "about 25 %", he: "כ־⁦25 %⁩" },
      ],
      [
        { en: "Coal power station", he: "תחנת כוח פחמית" },
        { en: "steam", he: "קיטור" },
        { en: "river, sea or cooling tower", he: "נהר, ים או מגדל קירור" },
        { en: "about 40 %", he: "כ־⁦40 %⁩" },
      ],
      [
        { en: "Large slow marine diesel engine", he: "מנוע דיזל ימי גדול ואיטי" },
        { en: "burnt gas and air", he: "גזי שרפה ואוויר" },
        { en: "exhaust and cooling water", he: "הפליטה ומי הקירור" },
        { en: "over 50 %", he: "יותר מ־⁦50 %⁩" },
      ],
      [
        { en: "Gas turbine and steam turbine together", he: "טורבינת גז וטורבינת קיטור יחד" },
        { en: "burnt gas, then steam", he: "גזי שרפה, ואחריהם קיטור" },
        { en: "river, sea or cooling tower", he: "נהר, ים או מגדל קירור" },
        { en: "about 62 %", he: "כ־⁦62 %⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "1st century", he: "המאה ה־1" },
      title: { en: "A ball turned by steam", he: "כדור שקיטור מסובב" },
      text: { en: "Hero of Alexandria describes a hollow ball that spins as steam leaves it through two bent pipes. It seems to have been a curiosity, not a machine that did work.", he: "הרון מאלכסנדריה מתאר כדור חלול שמסתובב כשקיטור יוצא ממנו דרך שני צינורות כפופים. כנראה זה היה דבר מוזר ומשעשע, ולא מכונה שעשתה עבודה." },
    },
    {
      year: "1712",
      title: { en: "Newcomen's engine", he: "המנוע של ניוקומן" },
      text: { en: "Thomas Newcomen builds an engine that pumps water out of a coal mine near Dudley. Steam fills a cylinder, cold water condenses it, and the air outside pushes the piston down.", he: "תומס ניוקומן בונה מנוע ששואב מים ממכרה פחם ליד דאדלי. קיטור ממלא גליל, מים קרים מעבים אותו, והאוויר שבחוץ דוחף את הבוכנה למטה." },
    },
    {
      year: "1765",
      title: { en: "A separate place for the cold", he: "מקום נפרד לקור" },
      text: { en: "[[person:james-watt|James Watt]] lets the steam condense in a vessel of its own, so that the cylinder can stay hot. His engines need far less coal. The first are sold in 1776.", he: "[[person:james-watt|ג׳יימס ואט]] נותן לקיטור להתעבות בכלי משלו, כך שהגליל יכול להישאר חם. המנועים שלו צריכים הרבה פחות פחם. הראשונים נמכרים ב־1776." },
    },
    {
      year: "1816",
      title: { en: "An engine filled with air", he: "מנוע מלא באוויר" },
      text: { en: "Robert Stirling patents an engine that heats and cools a closed amount of air from outside.", he: "רוברט סטירלינג רושם פטנט על מנוע שמחמם ומקרר מבחוץ כמות סגורה של אוויר." },
    },
    {
      year: "1824",
      title: { en: "The general theory", he: "התאוריה הכללית" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] asks what all heat engines have in common, “whatever the working substance and whatever the method by which it is operated”. His answer: a difference of temperature.", he: "[[person:sadi-carnot|סאדי קרנו]] שואל מה משותף לכל מנועי החום, ״יהיה אשר יהיה חומר העבודה, ובכל דרך שבה מפעילים אותו״. התשובה שלו: הפרש טמפרטורות." },
    },
    {
      year: "2016",
      title: { en: "More than 62 %", he: "יותר מ־⁦62 %⁩" },
      text: { en: "A plant at Bouchain in France, with a gas turbine and a steam turbine, is certified at 62.22 %.", he: "תחנה בבושן שבצרפת, עם טורבינת גז וטורבינת קיטור, מקבלת אישור על נצילות של ⁦62.22 %⁩." },
    },
  ],
  questions: [
    {
      question: { en: "What are examples of heat engines?", he: "מהן דוגמאות למנועי חום?" },
      answer: { en: "Petrol and diesel engines, steam turbines in coal and nuclear power stations, gas turbines, jet engines and rockets. A refrigerator is a heat engine that runs backwards.", he: "מנועי בנזין ודיזל, טורבינות קיטור בתחנות כוח פחמיות וגרעיניות, טורבינות גז, מנועי סילון ורקטות. מקרר הוא מנוע חום שפועל לאחור." },
    },
    {
      question: { en: "Is the human body a heat engine?", he: "האם גוף האדם הוא מנוע חום?" },
      answer: { en: "No. Muscles turn the chemical energy of food into work without first turning it into heat. Between a body at 310 K and air at 295 K a heat engine could reach only 4.8 %, and muscles manage about 25 %.", he: "לא. השרירים הופכים את האנרגיה הכימית של המזון לעבודה בלי להפוך אותה קודם לחום. בין גוף ב־⁦310 K⁩ לאוויר ב־⁦295 K⁩ מנוע חום היה יכול להגיע רק ל־⁦4.8 %⁩, והשרירים מצליחים בערך ⁦25 %⁩." },
    },
    {
      question: { en: "Is an electric motor a heat engine?", he: "האם מנוע חשמלי הוא מנוע חום?" },
      answer: { en: "No. It takes in electrical energy, not heat, and can turn more than 90 % of it into work. But the electricity itself often comes from a heat engine in a power station.", he: "לא. הוא קולט אנרגיה חשמלית, לא חום, ויכול להפוך יותר מ־⁦90 %⁩ ממנה לעבודה. אבל החשמל עצמו בא לעתים קרובות ממנוע חום בתחנת כוח." },
    },
    {
      question: { en: "Why can't a heat engine be 100 % efficient?", he: "למה הנצילות של מנוע חום לא יכולה להיות ⁦100 %⁩?" },
      answer: { en: "Because it must give some heat to a cold side to get rid of the entropy that came in with the heat. Only a cold side at [[term:absolute-zero|absolute zero]] could take that entropy without taking heat, and there is none.", he: "כי הוא חייב למסור חלק מהחום לצד קר, כדי להיפטר מהאנטרופיה שנכנסה עם החום. רק צד קר ב[[term:absolute-zero|אפס המוחלט]] היה יכול לקחת את האנטרופיה הזאת בלי לקחת חום, וצד כזה אינו קיים." },
    },
    {
      question: { en: "What is the difference between a heat engine and a heat pump?", he: "מה ההבדל בין מנוע חום למשאבת חום?" },
      answer: { en: "The direction. A heat engine lets heat run from hot to cold and delivers work. A heat pump takes in work and carries heat from cold to hot.", he: "הכיוון. מנוע חום נותן לחום לעבור מחם לקר ומספק עבודה. משאבת חום קולטת עבודה ומעבירה חום מקר לחם." },
    },
  ],
  related: [
    "working-substance",
    "efficiency",
    "carnot-cycle",
    "carnot-efficiency",
    "heat-reservoir",
    "carnots-theorem",
    "kelvin-planck-statement",
    "refrigerator",
    "heat-pump",
    "otto-cycle",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines",
      label: { en: "Heat engines", he: "מנועי חום" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/78610/pg78610.txt",
      label: { en: "Carnot, Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heat_engine",
      label: { en: "Heat engine: kinds and efficiencies", he: "מנוע חום: סוגים ונצילויות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Engine_efficiency",
      label: { en: "Efficiencies of steam, petrol and diesel engines", he: "הנצילות של מנועי קיטור, בנזין ודיזל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Newcomen_atmospheric_engine",
      label: { en: "Newcomen's engine of 1712", he: "המנוע של ניוקומן מ־1712" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Watt_steam_engine",
      label: { en: "Watt's engine and its separate condenser", he: "המנוע של ואט והמעבה הנפרד שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Aeolipile",
      label: { en: "Hero's steam ball", he: "כדור הקיטור של הרון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Stirling_engine",
      label: { en: "The Stirling engine", he: "מנוע סטירלינג" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermoelectric_generator",
      label: { en: "Thermoelectric generators", he: "גנרטורים תרמואלקטריים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Combined-cycle_power_plant",
      label: { en: "Combined-cycle plants and the record at Bouchain", he: "תחנות במחזור משולב והשיא של בושן" },
      publisher: "Wikipedia",
    },
  ],
};
