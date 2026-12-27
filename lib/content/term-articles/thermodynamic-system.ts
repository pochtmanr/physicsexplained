import type { TermArticle } from "./types";

export const thermodynamicSystem: TermArticle = {
  seo: {
    title: { en: "Thermodynamic System: Open, Closed and Isolated Systems", he: "מערכת תרמודינמית: מערכות פתוחות, סגורות ומבודדות" },
    description: {
      en: "A thermodynamic system is the part of the world you choose to study; the rest is its surroundings. Open, closed and isolated systems, with examples.",
      he: "מערכת תרמודינמית היא החלק בעולם שבחרתם לחקור; השאר הוא הסביבה שלה. השוואה בין מערכת פתוחה, סגורה ומבודדת, עם דוגמאות.",
    },
  },
  definition: [
    {
      en: "A thermodynamic system is the part of the world you have chosen to study: the gas in a cylinder, the tea in a cup, a whole power station. Everything else is its surroundings, and the surface between them is the boundary. The boundary can be a real wall or a line you only imagine.",
      he: "מערכת תרמודינמית היא החלק בעולם שבחרתם לחקור: הגז שבגליל, התה שבכוס, תחנת כוח שלמה. כל השאר הוא הסביבה שלה, והמשטח שביניהן הוא הגבול. הגבול יכול להיות דופן ממשית או קו שרק מדמיינים.",
    },
    {
      en: "Systems are sorted by what can cross that boundary. An **open** system exchanges both matter and energy with its surroundings. A **closed** system exchanges energy but no matter. An **isolated** system exchanges nothing at all.",
      he: "ממיינים מערכות לפי מה שיכול לחצות את הגבול הזה. מערכת **פתוחה** מחליפה עם הסביבה גם חומר וגם אנרגיה. מערכת **סגורה** מחליפה אנרגיה אבל לא חומר. מערכת **מבודדת** לא מחליפה שום דבר.",
    },
    {
      en: "Hot water shows all three. Pour the same amount into an open cup, into a cup with a tight lid and into a vacuum flask, and watch the thermometers.",
      he: "מים חמים מראים את כל השלוש. מזגו אותה כמות לכוס פתוחה, לכוס עם מכסה אטום ולתרמוס, ועקבו אחרי מדי־החום.",
    },
    {
      scene: "ThreeVesselsScene",
      caption: {
        en: "The same hot water as an open, a closed and a nearly isolated system. Solid arrows are heat, dashed arrows are vapour, and the dashed line round the water is the boundary. The graph follows the three temperatures for three hours in a room at 20 °C. Calculated for 250 g of water that starts at 90 °C.",
        he: "אותם מים חמים כמערכת פתוחה, סגורה וכמעט מבודדת. חצים רציפים הם חום, חצים מקווקווים הם אדים, והקו המקווקו סביב המים הוא הגבול. הגרף עוקב אחרי שלוש הטמפרטורות במשך שלוש שעות בחדר ב־⁦20 °C⁩. מחושב ל־⁦250 g⁩ של מים שמתחילים ב־⁦90 °C⁩.",
      },
    },
    {
      en: "After half an hour the open cup is at 45 °C and has lost 7.8 g of water; the closed one is at 57 °C and still weighs the same; the flask is at 85 °C. The vapour matters more than its weight suggests, because every gram carries off about 2.4 kJ. At the start it takes away half of the open cup's energy.",
      he: "אחרי חצי שעה הכוס הפתוחה ב־⁦45 °C⁩ ואיבדה ⁦7.8 g⁩ של מים; הסגורה ב־⁦57 °C⁩ ומשקלה לא השתנה; התרמוס ב־⁦85 °C⁩. האדים חשובים יותר ממה שמשקלם מרמז, כי כל גרם נושא איתו בערך ⁦2.4 kJ⁩. בהתחלה הם לוקחים חצי מהאנרגיה שהכוס הפתוחה מאבדת.",
    },
  ],
  sections: [
    {
      title: { en: "The three kinds", he: "שלושת הסוגים" },
      blocks: [
        {
          en: "**Open.** A pan without a lid, a car engine that takes in air and fuel, a river, a cell, you. To balance the energy you must also count what the matter brings and takes. For a steady stream this is done with [[term:enthalpy|enthalpy]].",
          he: "**פתוחה.** סיר בלי מכסה, מנוע של מכונית שקולט אוויר ודלק, נהר, תא, אתם. כדי לאזן את האנרגיה צריך לספור גם את מה שהחומר מביא ולוקח. בזרם קבוע עושים זאת בעזרת [[term:enthalpy|אנתלפיה]].",
        },
        {
          en: "**Closed.** Gas behind a tight piston, the coolant in the pipes of a refrigerator, a sealed jar. The matter stays the same, and energy crosses only as [[term:heat|heat]] or [[term:work-thermodynamic|work]]. This is the case for which the [[term:first-law-of-thermodynamics|first law]] is usually written, $\\Delta U = Q - W$. The Earth is nearly one: sunlight comes in and heat goes out, while hardly any matter does either.",
          he: "**סגורה.** גז מאחורי בוכנה אטומה, חומר הקירור בצינורות של מקרר, צנצנת אטומה. החומר נשאר אותו חומר, ואנרגיה עוברת רק כ[[term:heat|חום]] או כ[[term:work-thermodynamic|עבודה]]. זה המקרה שעבורו כותבים בדרך כלל את [[term:first-law-of-thermodynamics|החוק הראשון]], $\\Delta U = Q - W$. כדור הארץ הוא כמעט מערכת כזאת: אור השמש נכנס וחום יוצא, וחומר כמעט שלא עובר לשום כיוון.",
        },
        {
          en: "**Isolated.** No matter, no heat, no work. The [[term:internal-energy|internal energy]] is constant, and what remains is for differences inside to even out until the system is in [[term:thermal-equilibrium|equilibrium]]. A good vacuum flask comes close for an hour. Nothing within our reach is isolated perfectly.",
          he: "**מבודדת.** בלי חומר, בלי חום, בלי עבודה. [[term:internal-energy|האנרגיה הפנימית]] קבועה, וכל מה שנותר הוא שההבדלים שבפנים יתאזנו עד שהמערכת תגיע ל[[term:thermal-equilibrium|שיווי משקל]]. תרמוס טוב מתקרב לזה במשך שעה. שום דבר בהישג ידנו אינו מבודד באופן מושלם.",
        },
      ],
    },
    {
      title: { en: "The boundary is your choice", he: "הגבול הוא בחירה שלכם" },
      blocks: [
        {
          en: "The same event can look different when the line is drawn in another place. A battery heats water through a small heater in an insulated cup. How much heat does \"the system\" receive? It depends on what you call the system.",
          he: "אותו אירוע יכול להיראות אחרת כשמציירים את הקו במקום אחר. סוללה מחממת מים בעזרת גוף חימום קטן בכוס מבודדת. כמה חום מקבלת ״המערכת״? זה תלוי למה קוראים מערכת.",
        },
        {
          scene: "ChooseBoundaryScene",
          caption: {
            en: "One battery, one cup of water, three boundaries. Draw the line round the water, round the water with its heater, or round everything. The water warms in the same way each time, but the energy it gets counts as heat, as work, or as nothing that crossed at all.",
            he: "סוללה אחת, כוס מים אחת, שלושה גבולות. ציירו את הקו סביב המים, סביב המים עם גוף החימום או סביב הכול. המים מתחממים בכל פעם באותו אופן, אבל האנרגיה שהם מקבלים נחשבת לחום, לעבודה או לשום דבר שחצה את הגבול.",
          },
        },
        {
          en: "In five minutes the battery delivers 12 kJ. For the water alone it is heat, because it flows from the hot heater. For the water and heater together it is work, brought in by the current. For all of it together nothing crossed, and $\\Delta U$ is zero: the battery lost what the water gained.",
          he: "בחמש דקות הסוללה מספקת ⁦12 kJ⁩. מבחינת המים לבדם זה חום, כי הוא זורם מגוף החימום החם. מבחינת המים וגוף החימום יחד זו עבודה, שהזרם מביא פנימה. מבחינת הכול יחד שום דבר לא חצה את הגבול, ו־$\\Delta U$ הוא אפס: הסוללה איבדה את מה שהמים קיבלו.",
        },
        {
          en: "None of the three is wrong. But the choice has to be made before the first equation, and kept. Many mistakes with signs come from a boundary that moved half-way through.",
          he: "אף אחת מהשלוש אינה טעות. אבל את הבחירה צריך לעשות לפני המשוואה הראשונה, ולהישאר איתה. טעויות סימן רבות נובעות מגבול שזז באמצע הדרך.",
        },
      ],
    },
    {
      title: { en: "Walls and what they let through", he: "דפנות ומה שהן מעבירות" },
      blocks: [
        {
          en: "A boundary is described by what it allows. A wall that lets heat through is called *diathermal*; one that stops it is *adiabatic*. A wall that can move, such as a piston, lets the system do work; a rigid one does not. A wall that lets some kinds of molecule through and holds others back is *semipermeable*, like the skin of a cell.",
          he: "גבול מתארים לפי מה שהוא מאפשר. דופן שחום עובר דרכה נקראת *דיאתרמית*; דופן שעוצרת אותו היא *אדיאבטית*. דופן שיכולה לזוז, כמו בוכנה, מאפשרת למערכת לעשות עבודה; דופן קשיחה לא. דופן שמעבירה סוגים מסוימים של מולקולות ועוצרת אחרים היא *חדירה למחצה*, כמו הקרום של תא.",
        },
        {
          en: "A system with rigid, adiabatic and tight walls is isolated. Remove one of these properties and you get another standard case: a gas at constant volume, a gas squeezed without heat, a gas held at the temperature of a large [[term:heat-reservoir|reservoir]].",
          he: "מערכת עם דפנות קשיחות, אדיאבטיות ואטומות היא מבודדת. ותרו על אחת התכונות האלה ותקבלו מקרה מוכר אחר: גז בנפח קבוע, גז שנדחס בלי חום, גז שנשמר בטמפרטורה של [[term:heat-reservoir|מאגר]] גדול.",
        },
        {
          en: "A steady flow is often handled with a boundary fixed in space, through which matter streams: a turbine, a nozzle, a radiator. Engineers call the region inside a *control volume*. It is an open system with a convenient shape.",
          he: "בזרימה קבועה משתמשים לעתים קרובות בגבול שקבוע במרחב, וחומר זורם דרכו: טורבינה, נחיר, רדיאטור. מהנדסים קוראים לאזור שבפנים *נפח בקרה*. זו מערכת פתוחה בעלת צורה נוחה.",
        },
      ],
    },
    {
      title: { en: "The state of a system", he: "המצב של מערכת" },
      blocks: [
        {
          en: "Once a system is chosen, its [[term:state-function|state]] is described by a few numbers: temperature, pressure, volume, and the amount of each substance. For a fixed amount of a pure gas in equilibrium two of them are enough, since the [[term:equation-of-state|equation of state]] gives the rest. How the first law follows from there is told on the page about [[/thermodynamics/internal-energy-and-the-first-law|internal energy and the first law]].",
          he: "אחרי שבחרנו מערכת, מתארים את [[term:state-function|המצב]] שלה בכמה מספרים: טמפרטורה, לחץ, נפח, והכמות של כל חומר. בכמות קבועה של גז טהור בשיווי משקל מספיקים שניים מהם, כי [[term:equation-of-state|משוואת המצב]] נותנת את השאר. איך החוק הראשון נובע מכאן, מסופר בעמוד על [[/thermodynamics/internal-energy-and-the-first-law|אנרגיה פנימית והחוק הראשון]].",
        },
        {
          en: "Two warnings about words. In mechanics, \"closed system\" often means one on which no outside force acts, which is nearer to isolated. And in everyday speech \"closed\" is used for both. If a text says that the energy of a closed system is constant, it means isolated.",
          he: "שתי אזהרות על מילים. במכניקה ״מערכת סגורה״ היא לא פעם מערכת ששום כוח חיצוני לא פועל עליה, וזה קרוב יותר למבודדת. ובלשון היום־יום משתמשים ב״סגורה״ לשני המקרים. אם כתוב שהאנרגיה של מערכת סגורה קבועה, הכוונה היא למבודדת.",
        },
        {
          en: "The [[/thermodynamics/the-second-law|second law]] in its simplest form speaks of isolated systems: their entropy never falls. An open system can become more ordered, as a growing plant does, because it passes entropy on to its surroundings.",
          he: "[[/thermodynamics/the-second-law|החוק השני]], בצורתו הפשוטה ביותר, מדבר על מערכות מבודדות: האנטרופיה שלהן לא יורדת לעולם. מערכת פתוחה יכולה להיעשות מסודרת יותר, כמו צמח שגדל, כי היא מעבירה אנטרופיה לסביבה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta U = Q - W",
      text: {
        en: "Closed system: the internal energy changes by the heat that enters less the work the system does.",
        he: "מערכת סגורה: האנרגיה הפנימית משתנה לפי החום שנכנס פחות העבודה שהמערכת עושה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "\\Delta U = 0",
      text: {
        en: "Isolated system: neither heat nor work crosses the boundary, so the internal energy stays the same.",
        he: "מערכת מבודדת: לא חום ולא עבודה חוצים את הגבול, ולכן האנרגיה הפנימית לא משתנה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "\\frac{dU}{dt} = \\dot Q - \\dot W + \\dot m_{\\text{in}}\\,h_{\\text{in}} - \\dot m_{\\text{out}}\\,h_{\\text{out}}",
      text: {
        en: "Open system: matter that flows in and out brings and takes its enthalpy h per kilogram. The dots mean “per second”; energy of motion and height are left out.",
        he: "מערכת פתוחה: חומר שזורם פנימה והחוצה מביא ולוקח את האנתלפיה שלו, h לכל קילוגרם. הנקודות פירושן ״בכל שנייה״; אנרגיית התנועה והגובה הושמטו.",
      },
    },
    {
      tex: "\\Delta S \\ge 0 \\quad \\text{(isolated)}",
      text: {
        en: "The second law for an isolated system: its entropy S grows or stays the same.",
        he: "החוק השני למערכת מבודדת: האנטרופיה שלה S גדלה או לא משתנה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    },
  ],
  table: {
    title: { en: "Open, closed or isolated: examples", he: "פתוחה, סגורה או מבודדת: דוגמאות" },
    intro: {
      en: "Which things cross the boundary of some familiar systems. “Nearly” means that a small amount crosses, and that it can often be neglected.",
      he: "אילו דברים חוצים את הגבול של כמה מערכות מוכרות. ״כמעט״ פירושו שכמות קטנה עוברת, ושלעתים קרובות אפשר להזניח אותה.",
    },
    header: [
      { en: "System", he: "המערכת" },
      { en: "Matter crosses?", he: "חומר עובר?" },
      { en: "Energy crosses?", he: "אנרגיה עוברת?" },
      { en: "Kind", he: "סוג" },
    ],
    rows: [
      [{ en: "Boiling pan without a lid", he: "סיר רותח בלי מכסה" }, { en: "yes", he: "כן" }, { en: "yes", he: "כן" }, { en: "open", he: "פתוחה" }],
      [{ en: "Living body", he: "גוף חי" }, { en: "yes", he: "כן" }, { en: "yes", he: "כן" }, { en: "open", he: "פתוחה" }],
      [{ en: "Car engine, with intake and exhaust", he: "מנוע של מכונית, עם יניקה ופליטה" }, { en: "yes", he: "כן" }, { en: "yes", he: "כן" }, { en: "open", he: "פתוחה" }],
      [{ en: "Jet engine", he: "מנוע סילון" }, { en: "yes", he: "כן" }, { en: "yes", he: "כן" }, { en: "open", he: "פתוחה" }],
      [{ en: "Gas behind a tight piston", he: "גז מאחורי בוכנה אטומה" }, { en: "no", he: "לא" }, { en: "yes", he: "כן" }, { en: "closed", he: "סגורה" }],
      [{ en: "Coolant in a refrigerator", he: "חומר הקירור במקרר" }, { en: "no", he: "לא" }, { en: "yes", he: "כן" }, { en: "closed", he: "סגורה" }],
      [{ en: "The Earth", he: "כדור הארץ" }, { en: "nearly none", he: "כמעט לא" }, { en: "yes", he: "כן" }, { en: "nearly closed", he: "כמעט סגורה" }],
      [{ en: "Hot soup in a vacuum flask", he: "מרק חם בתרמוס" }, { en: "no", he: "לא" }, { en: "nearly none", he: "כמעט לא" }, { en: "nearly isolated", he: "כמעט מבודדת" }],
      [{ en: "Bomb calorimeter with its insulated water bath", he: "קלורימטר פצצה עם אמבט המים המבודד שלו" }, { en: "no", he: "לא" }, { en: "nearly none", he: "כמעט לא" }, { en: "nearly isolated", he: "כמעט מבודדת" }],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "A body of air", he: "גוף של אוויר" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] thinks through his ideal engine with a fixed amount of air or steam, and sets it against a hot and a cold body.",
        he: "[[person:sadi-carnot|סאדי קרנו]] מנתח את המנוע האידאלי שלו עם כמות קבועה של אוויר או קיטור, ומציב אותה מול גוף חם וגוף קר.",
      },
    },
    {
      year: "1875–1878",
      title: { en: "Gibbs's isolated system", he: "המערכת המבודדת של גיבס" },
      text: {
        en: "[[person:josiah-willard-gibbs|Willard Gibbs]] states the condition of equilibrium “of any isolated system” and treats a mixture as parts that exchange heat, volume and matter.",
        he: "[[person:josiah-willard-gibbs|וילארד גיבס]] מנסח את התנאי לשיווי משקל ״של כל מערכת מבודדת״, ומתייחס לתערובת כאל חלקים שמחליפים ביניהם חום, נפח וחומר.",
      },
    },
    {
      year: "1892",
      title: { en: "A vessel that nearly isolates", he: "כלי שכמעט מבודד" },
      text: {
        en: "[[person:james-dewar|James Dewar]] builds the vacuum flask: two walls with the air pumped out between them. Two German glassblowers turn it into a household article in 1904.",
        he: "[[person:james-dewar|ג׳יימס דיואר]] בונה את התרמוס: שתי דפנות שהאוויר נשאב מביניהן. שני נפחי זכוכית גרמנים הופכים אותו לכלי ביתי ב־1904.",
      },
    },
    {
      year: "1909",
      title: { en: "Walls as axioms", he: "דפנות כאקסיומות" },
      text: {
        en: "Constantin Carathéodory builds thermodynamics on changes of a system behind walls that let no heat through, and only then defines heat as the energy that crosses without work.",
        he: "קונסטנטין קרתאודורי בונה את התרמודינמיקה על שינויים של מערכת מאחורי דפנות שלא מעבירות חום, ורק אחר כך מגדיר את החום כאנרגיה שעוברת בלי עבודה.",
      },
    },
    {
      year: "1977",
      title: { en: "Open systems far from equilibrium", he: "מערכות פתוחות הרחק משיווי משקל" },
      text: {
        en: "[[person:ilya-prigogine|Ilya Prigogine]] receives the Nobel Prize in Chemistry for non-equilibrium thermodynamics, in which steady flows of matter and energy keep up ordered structures.",
        he: "[[person:ilya-prigogine|איליה פריגוז׳ין]] מקבל את פרס נובל לכימיה על תרמודינמיקה שאינה בשיווי משקל, שבה זרמים קבועים של חומר ואנרגיה מקיימים מבנים מסודרים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a thermodynamic system in simple words?", he: "מהי מערכת תרמודינמית במילים פשוטות?" },
      answer: {
        en: "The thing you are looking at. You draw a line around it, real or imagined, and keep account of the energy and matter that cross the line.",
        he: "הדבר שאתם מסתכלים עליו. אתם מציירים סביבו קו, ממשי או דמיוני, ומנהלים חשבון של האנרגיה והחומר שחוצים את הקו.",
      },
    },
    {
      question: {
        en: "What is the difference between a closed and an isolated system?",
        he: "מה ההבדל בין מערכת סגורה למערכת מבודדת?",
      },
      answer: {
        en: "Matter stays inside both. Energy can cross the boundary of a closed system, as heat or work; nothing crosses that of an isolated one. A closed jar of hot water cools, an isolated one would not.",
        he: "בשתיהן החומר נשאר בפנים. אנרגיה יכולה לחצות את הגבול של מערכת סגורה, כחום או כעבודה; את הגבול של מערכת מבודדת לא חוצה דבר. צנצנת סגורה של מים חמים מתקררת, צנצנת מבודדת לא הייתה מתקררת.",
      },
    },
    {
      question: { en: "Is the human body an open or a closed system?", he: "האם גוף האדם הוא מערכת פתוחה או סגורה?" },
      answer: {
        en: "Open. Food, water and air go in, and carbon dioxide, water vapour and waste come out, together with heat and work.",
        he: "פתוחה. מזון, מים ואוויר נכנסים, ופחמן דו־חמצני, אדי מים ופסולת יוצאים, יחד עם חום ועבודה.",
      },
    },
    {
      question: { en: "Is the Earth an open or a closed system?", he: "האם כדור הארץ הוא מערכת פתוחה או סגורה?" },
      answer: {
        en: "Very nearly closed. It takes in sunlight and gives off heat all the time, but the matter it gains from meteorites and loses from the top of the air is tiny next to its mass.",
        he: "כמעט לגמרי סגורה. הוא קולט אור שמש ופולט חום כל הזמן, אבל החומר שהוא מקבל ממטאוריטים ומאבד מראש האטמוספרה זעיר לעומת המסה שלו.",
      },
    },
    {
      question: { en: "Is the universe an isolated system?", he: "האם היקום הוא מערכת מבודדת?" },
      answer: {
        en: "It is often treated as one, because by definition nothing lies outside it. For an expanding universe a total energy is hard even to define, so the statement should be used with care.",
        he: "לעתים קרובות מתייחסים אליו כך, כי לפי ההגדרה אין דבר מחוצה לו. ביקום מתפשט קשה אפילו להגדיר אנרגיה כוללת, ולכן צריך להשתמש בטענה הזאת בזהירות.",
      },
    },
    {
      question: { en: "What are the surroundings?", he: "מהי הסביבה?" },
      answer: {
        en: "Everything outside the boundary. In practice, the part close enough to exchange energy or matter with the system.",
        he: "כל מה שמחוץ לגבול. בפועל, החלק שקרוב מספיק כדי להחליף אנרגיה או חומר עם המערכת.",
      },
    },
  ],
  related: [
    "first-law-of-thermodynamics",
    "internal-energy",
    "heat",
    "work-thermodynamic",
    "state-function",
    "heat-reservoir",
    "thermal-equilibrium",
    "enthalpy",
    "adiabatic-process",
    "equation-of-state",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Thermodynamic_system",
      label: {
        en: "Thermodynamic system: walls, open, closed and isolated systems",
        he: "מערכת תרמודינמית: דפנות, מערכות פתוחות, סגורות ומבודדות",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Isolated_system",
      label: { en: "Isolated system: the definition and its limits in practice", he: "מערכת מבודדת: ההגדרה והגבולות שלה בפועל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Closed_system",
      label: {
        en: "Closed system: the different meanings in mechanics and thermodynamics",
        he: "מערכת סגורה: המשמעויות השונות במכניקה ובתרמודינמיקה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Vacuum_flask",
      label: { en: "Vacuum flask: Dewar in 1892 and the household flask of 1904", he: "תרמוס: דיואר ב־1892 והתרמוס הביתי של 1904" },
      publisher: "Wikipedia",
    },
    {
      url: "https://archive.org/details/scientificpaper00gibbgoog",
      label: {
        en: "J. Willard Gibbs, Scientific Papers: On the Equilibrium of Heterogeneous Substances, the heat function for constant pressure",
        he: "ג׳ וילארד גיבס, כתבים מדעיים: על שיווי המשקל של חומרים הטרוגניים, פונקציית החום ללחץ קבוע",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/First_law_of_thermodynamics",
      label: {
        en: "First law of thermodynamics: Carathéodory's approach and open systems",
        he: "החוק הראשון של התרמודינמיקה: הגישה של קרתאודורי ומערכות פתוחות",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ilya_Prigogine",
      label: { en: "Ilya Prigogine: work and the Nobel Prize of 1977", he: "איליה פריגוז׳ין: עבודתו ופרס נובל של 1977" },
      publisher: "Wikipedia",
    },
  ],
};
