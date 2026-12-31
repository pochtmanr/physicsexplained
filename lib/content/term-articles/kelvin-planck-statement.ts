import type { TermArticle } from "./types";

const SECOND_LAW = { branchSlug: "thermodynamics", topicSlug: "the-second-law" } as const;
const CARNOT = { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" } as const;
const ISOTHERMAL = { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" } as const;

export const kelvinPlanckStatement: TermArticle = {
  seo: {
    title: { en: "Kelvin–Planck Statement: Why No Engine Is 100% Efficient", he: "ניסוח קלווין–פלאנק: למה אין מנוע עם נצילות של 100%" },
    description: { en: "The Kelvin–Planck statement: no engine working in a cycle can turn heat from one source wholly into work. What it means, why, and what is still allowed.", he: "ניסוח קלווין–פלאנק: שום מנוע שעובד במחזור לא הופך לעבודה את כל החום ממקור אחד. מה זה אומר, למה זה כך, ומה בכל זאת מותר." },
  },
  definition: [
    { en: "The Kelvin–Planck statement says that no engine working in a cycle can take heat from a single source and turn all of it into work with no other effect. Some of the heat must always be passed on to something colder. It is one of the two classic forms of the [[term:second-law-of-thermodynamics|second law of thermodynamics]].", he: "ניסוח קלווין–פלאנק אומר ששום מנוע שעובד במחזור לא יכול לקחת חום ממקור אחד ולהפוך את כולו לעבודה בלי שום השפעה אחרת. חלק מהחום חייב תמיד לעבור למשהו קר יותר. זו אחת משתי הצורות הקלאסיות של [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]]." },
    { en: "The words \"in a cycle\" carry the weight. A gas that expands against a piston at a steady temperature does turn all the heat it receives into work, once. Then the cylinder is full. To go on, the engine has to bring the gas back, and that is where some of the work, and some heat, must be given up.", he: "כל המשקל מונח על המילה ״במחזור״. גז שמתפשט ודוחף בוכנה בטמפרטורה קבועה אכן הופך לעבודה את כל החום שהוא מקבל, פעם אחת. אחר כך הגליל מלא. כדי להמשיך המנוע צריך להחזיר את הגז, ושם חייבים לוותר על חלק מהעבודה ועל מעט חום." },
    {
      scene: "ReturnStrokeScene",
      caption: { en: "The way out gives work, and the way back takes some of it. A mole of gas at 600 K expands from 10 to 25 litres and turns 4571 J of heat into work. Bring it back at the same temperature and nothing is left. Bring it back at 300 K and half is left, while the other half of the heat goes to the cold side.", he: "הדרך החוצה נותנת עבודה, והדרך חזרה לוקחת חלק ממנה. מול אחד של גז ב־⁦600 K⁩ מתפשט מ־10 ל־25 ליטר והופך ⁦4571 J⁩ של חום לעבודה. החזירו אותו באותה טמפרטורה ולא יישאר דבר. החזירו אותו ב־⁦300 K⁩ ויישאר חצי, והחצי השני של החום יעבור לצד הקר." },
    },
    { en: "So every [[term:heat-engine|heat engine]] needs two temperatures. A ship cannot run on the warmth of the sea alone, although the sea holds far more energy than the ship could use.", he: "לכן כל [[term:heat-engine|מנוע חום]] צריך שתי טמפרטורות. ספינה לא יכולה לשוט על חום הים לבדו, אף שבים יש הרבה יותר אנרגיה ממה שהספינה תוכל לנצל." },
  ],
  sections: [
    {
      title: { en: "Why one source of heat is not enough", he: "למה מקור חום אחד לא מספיק" },
      blocks: [
        { en: "On the way out the gas pushes the piston with the pressure it has at the high temperature. If it comes back at that same temperature, the pressure to be overcome is just as great at every volume, and the compression swallows all the work the expansion gave. To come out ahead, the gas has to be pushed back while its pressure is lower, which means while it is cooler. And a gas that is compressed at a low temperature gives off heat there, to something at least as cold.", he: "בדרך החוצה הגז דוחף את הבוכנה בלחץ שיש לו בטמפרטורה הגבוהה. אם הוא חוזר באותה טמפרטורה, הלחץ שצריך להתגבר עליו שווה בכל נפח, והדחיסה בולעת את כל העבודה שההתפשטות נתנה. כדי להרוויח צריך לדחוף את הגז בחזרה כשהלחץ שלו נמוך יותר, כלומר כשהוא קר יותר. וגז שנדחס בטמפרטורה נמוכה פולט שם חום, אל משהו שקר לפחות כמוהו." },
        { en: "The figure shows a gas, but the statement covers every engine, whatever is inside: steam, rubber bands, magnets or electrons in a wire. The reason is [[term:entropy|entropy]]. Taking heat from the hot side lowers its entropy, and work carries none. If all the heat became work, the total entropy would fall, so at least part of the heat has to go into something colder and raise the entropy there.", he: "האיור מראה גז, אבל הניסוח חל על כל מנוע, בלי קשר למה שבתוכו: קיטור, גומיות, מגנטים או אלקטרונים בתיל. הסיבה היא [[term:entropy|האנטרופיה]]. לקיחת חום מהצד החם מורידה את האנטרופיה שלו, והעבודה אינה נושאת אנטרופיה. אילו כל החום היה נעשה עבודה, האנטרופיה הכוללת הייתה יורדת. לכן לפחות חלק מהחום חייב להיכנס למשהו קר יותר ולהעלות שם את האנטרופיה." },
      ],
    },
    {
      title: { en: "How much heat must be given up", he: "על כמה חום צריך לוותר" },
      blocks: [
        { en: "The statement says only that the share is not zero. [[term:carnots-theorem|Carnot's theorem]] gives its size: at least $T_c/T_h$, with both temperatures in kelvin. Between 600 K and 300 K that is half. The rest, the [[term:carnot-efficiency|Carnot efficiency]], is the ceiling for work.", he: "הניסוח אומר רק שהחלק הזה אינו אפס. את הגודל שלו נותן [[term:carnots-theorem|משפט קרנו]]: לפחות $T_c/T_h$, כששתי הטמפרטורות בקלווין. בין ⁦600 K⁩ ל־⁦300 K⁩ זה חצי. מה שנשאר, [[term:carnot-efficiency|נצילות קרנו]], הוא התקרה לעבודה." },
        {
          scene: "HeatEngineLimitScene",
          caption: { en: "Ask an engine for all of its heat as work, and see it refused. The graph shows the total entropy change against the share of heat that becomes work. For steam at 565 °C and cooling water at 25 °C everything beyond 64.4% is ruled out, and 100% is the engine Kelvin and Planck forbid.", he: "בקשו ממנוע את כל החום שלו כעבודה, וראו איך הוא נדחה. הגרף מראה את שינוי האנטרופיה הכולל מול החלק מהחום שנעשה עבודה. לקיטור ב־⁦565 °C⁩ ומי קירור ב־⁦25 °C⁩ כל מה שמעל 64.4% נשלל, ו־100% הוא המנוע שקלווין ופלאנק אוסרים." },
        },
        { en: "The heat given up is therefore not all waste in the sense of bad design. In a [[/thermodynamics/engine-cycles|power station]] part of what goes into the river is the price of the law, and only the rest is due to friction and leaks. The [[/thermodynamics/heat-engines-and-carnot|topic on heat engines]] derives the limit.", he: "לכן לא כל החום שמוותרים עליו הוא בזבוז של תכנון גרוע. ב[[/thermodynamics/engine-cycles|תחנת כוח]], חלק ממה שנכנס לנהר הוא המחיר של החוק, ורק השאר בא מחיכוך ומדליפות. [[/thermodynamics/heat-engines-and-carnot|העמוד על מנועי חום]] מפתח את הגבול." },
      ],
    },
    {
      title: { en: "What the statement does not forbid", he: "מה הניסוח לא אוסר" },
      blocks: [
        { en: "**Work into heat.** That conversion can be complete. Brakes, electric heaters and rubbed hands do it all the time. Only the opposite conversion has a limit.", he: "**עבודה לחום.** ההמרה הזאת יכולה להיות מלאה. בלמים, תנורים חשמליים וידיים שמשפשפים זו בזו עושים זאת כל הזמן. רק להמרה ההפוכה יש גבול." },
        { en: "**One expansion.** Heat may turn wholly into work in a process that is not repeated. Something else has then changed: the gas fills a larger volume.", he: "**התפשטות אחת.** חום יכול להפוך כולו לעבודה בתהליך שלא חוזרים עליו. אבל אז משהו אחר השתנה: הגז ממלא נפח גדול יותר." },
        { en: "**Other ways to make power.** A battery, a fuel cell or a water wheel does not live on heat taken from a hot body, so the limit for heat engines does not apply to it. The second law does, in other forms.", he: "**דרכים אחרות להפיק הספק.** סוללה, תא דלק או גלגל מים לא חיים מחום שנלקח מגוף חם, ולכן הגבול של מנועי חום לא חל עליהם. החוק השני כן חל, בצורות אחרות." },
        { en: "**An engine on lukewarm water.** It works if colder water is within reach. Plants that use the warm surface and the cold deep of tropical seas exist, though only about 7% of the heat could become work even in the ideal case.", he: "**מנוע על מים פושרים.** הוא עובד אם יש בהישג יד מים קרים יותר. יש תחנות שמשתמשות במי השטח החמים ובמי העומק הקרים של ימים טרופיים, אבל גם במקרה האידאלי רק כ־7% מהחום יכולים להפוך לעבודה." },
      ],
    },
    {
      title: { en: "Two names, one statement", he: "שני שמות, ניסוח אחד" },
      blocks: [
        { en: "[[person:lord-kelvin|William Thomson]], later Lord Kelvin, put it this way in 1851: \"It is impossible, by means of inanimate material agency, to derive mechanical effect from any portion of matter by cooling it below the temperature of the coldest of the surrounding objects.\" A footnote names the machine that would exist otherwise, one that works \"by cooling the sea or earth\".", he: "[[person:lord-kelvin|ויליאם תומסון]], לימים לורד קלווין, ניסח זאת כך ב־1851: ״אי אפשר, באמצעות גורם חומרי דומם, להפיק פעולה מכנית מחלק כלשהו של חומר בכך שמקררים אותו מתחת לטמפרטורה של הקר שבעצמים שמסביב״. הערת שוליים מתארת את המכונה שהייתה קיימת אחרת, מכונה שעובדת ״בקירור הים או האדמה״." },
        { en: "[[person:max-planck|Max Planck]] gave the form textbooks follow, in his lectures on thermodynamics of 1897. In the English translation: \"It is impossible to construct an engine which will work in a complete cycle, and produce no effect except the raising of a weight and the cooling of a heat-reservoir.\" Such an engine would not make energy from nothing. It would still be a gold mine, Planck wrote, because the heat of the earth, the air and the sea would be at everybody's disposal. He called it [[term:perpetual-motion|perpetual motion]] of the second kind.", he: "[[person:max-planck|מקס פלאנק]] נתן את הצורה שספרי הלימוד הולכים אחריה, בהרצאותיו על תרמודינמיקה מ־1897: ״אי אפשר לבנות מכונה שפועלת במחזור שלם, ואינה גורמת לשום דבר מלבד הרמת משקולת וקירור של מאגר חום״. מכונה כזאת לא הייתה יוצרת אנרגיה יש מאין. היא עדיין הייתה מכרה זהב, כתב פלאנק, כי החום של האדמה, האוויר והים היה עומד לרשות כולם. הוא קרא לזה [[term:perpetual-motion|תנועה נצחית]] מהסוג השני." },
        { en: "The [[term:clausius-statement|Clausius statement]], about heat that will not climb from cold to hot, says the same thing in other words. A machine that broke one could be used to break the other.", he: "[[term:clausius-statement|ניסוח קלאוזיוס]], על חום שלא מטפס מקר לחם, אומר אותו דבר במילים אחרות. במכונה ששוברת אחד מהם היה אפשר להשתמש כדי לשבור את האחר." },
      ],
    },
  ],
  formulas: [
    {
      tex: "W = Q_h - Q_c < Q_h",
      text: { en: "The work of an engine in one cycle is the heat it takes in less the heat it gives off, and the heat given off is never zero.", he: "העבודה של מנוע במחזור אחד היא החום שהוא קולט פחות החום שהוא פולט, והחום שנפלט אף פעם אינו אפס." },
      topic: SECOND_LAW,
    },
    {
      tex: "\\frac{Q_c}{Q_h} \\ge \\frac{T_c}{T_h}",
      text: { en: "The smallest share of the heat that has to be given up. Temperatures are in kelvin. The equals sign is for an ideal, reversible engine.", he: "החלק הקטן ביותר מהחום שחייבים לוותר עליו. הטמפרטורות בקלווין. סימן השוויון הוא למנוע אידאלי והפיך." },
      topic: CARNOT,
    },
    {
      tex: "W = Q = nRT\\,\\ln\\frac{V_2}{V_1}",
      text: { en: "A single slow expansion of an ideal gas at constant temperature turns all its heat into work. It is not a cycle, so it breaks no rule.", he: "התפשטות אחת ואיטית של גז אידאלי בטמפרטורה קבועה הופכת לעבודה את כל החום שלו. זה לא מחזור, ולכן שום כלל לא נשבר." },
      topic: ISOTHERMAL,
    },
  ],
  table: {
    title: { en: "The least share of heat an engine must give up", he: "החלק הקטן ביותר מהחום שמנוע חייב לוותר עליו" },
    intro: { en: "Calculated from the two temperatures. The cold side is 300 K except for the sea, where it is 5 °C. No engine can do better, and real ones give up much more.", he: "מחושב משתי הטמפרטורות. הצד הקר הוא ⁦300 K⁩, חוץ מאשר בים, ושם הוא ⁦5 °C⁩. שום מנוע לא יכול לעשות טוב מזה, ומנועים אמיתיים מוותרים על הרבה יותר." },
    header: [
      { en: "Source of heat", he: "מקור החום" },
      { en: "Temperature", he: "טמפרטורה" },
      { en: "Must be given up", he: "חייבים לוותר על" },
      { en: "At most work", he: "לכל היותר עבודה" },
    ],
    rows: [
      [{ en: "Warm tropical sea", he: "ים טרופי חם" }, "25 °C (298 K)", "93.3%", "6.7%"],
      [{ en: "Boiling water", he: "מים רותחים" }, "100 °C (373 K)", "80.4%", "19.6%"],
      [{ en: "The example in the figure", he: "הדוגמה שבאיור" }, "600 K", "50%", "50%"],
      [{ en: "Steam in a coal station", he: "קיטור בתחנה פחמית" }, "810 K", "37%", "63%"],
      [{ en: "Gas in a modern gas turbine", he: "גז בטורבינת גז מודרנית" }, { en: "about 1700 K", he: "בערך ⁦1700 K⁩" }, "18%", "82%"],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "Carnot needs two bodies", he: "קרנו צריך שני גופים" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] argues that heat gives motive power only where there is a difference of temperature. He still believes that no heat is used up.", he: "[[person:sadi-carnot|סאדי קרנו]] טוען שחום נותן כוח מניע רק במקום שיש בו הפרש טמפרטורות. הוא עדיין מאמין ששום חום אינו נצרך." },
    },
    {
      year: "1851",
      title: { en: "Kelvin's axiom", he: "האקסיומה של קלווין" },
      text: { en: "[[person:lord-kelvin|Thomson]] bases his theory of engines on the rule that matter cannot be made to give work by cooling it below its coldest surroundings. His paper is read in Edinburgh on 17 March.", he: "[[person:lord-kelvin|תומסון]] מבסס את תורת המנועים שלו על הכלל שאי אפשר לקבל עבודה מחומר בכך שמקררים אותו מתחת לדבר הקר ביותר שסביבו. המאמר שלו נקרא באדינבורו ב־17 במרץ." },
    },
    {
      year: "1897",
      title: { en: "Planck's engine", he: "המנוע של פלאנק" },
      text: { en: "[[person:max-planck|Planck's]] textbook starts the second law from an engine that cannot be built: one that only raises a weight and cools a [[term:heat-reservoir|reservoir]].", he: "ספר הלימוד של [[person:max-planck|פלאנק]] פותח את החוק השני במנוע שאי אפשר לבנות: מנוע שרק מרים משקולת ומקרר [[term:heat-reservoir|מאגר חום]]." },
    },
    {
      year: "1930",
      title: { en: "An engine on sea water", he: "מנוע על מי ים" },
      text: { en: "Georges Claude runs a small plant in Cuba on warm surface water. It has two temperatures to work between, because a long pipe brings cold water from the deep.", he: "ז׳ורז׳ קלוד מפעיל בקובה תחנה קטנה על מי שטח חמים. יש לה שתי טמפרטורות לעבוד ביניהן, כי צינור ארוך מביא מים קרים מהעומק." },
    },
  ],
  questions: [
    {
      question: { en: "What is the Kelvin–Planck statement in simple terms?", he: "מהו ניסוח קלווין–פלאנק במילים פשוטות?" },
      answer: { en: "An engine cannot turn all its heat into work. It has to throw some heat away to something colder, over and over, in order to keep running.", he: "מנוע לא יכול להפוך לעבודה את כל החום שלו. הוא חייב להשליך חלק מהחום אל משהו קר יותר, שוב ושוב, כדי להמשיך לפעול." },
    },
    {
      question: { en: "Why can't a heat engine be 100% efficient?", he: "למה מנוע חום לא יכול להגיע לנצילות של 100%?" },
      answer: { en: "Because the substance inside has to be brought back to its starting state in every cycle, and that takes work and gives off heat. All the heat could become work only if the cold side were at [[term:absolute-zero|absolute zero]].", he: "כי בכל מחזור צריך להחזיר את החומר שבתוכו למצב ההתחלה, וזה דורש עבודה ופולט חום. כל החום היה יכול להפוך לעבודה רק אילו הצד הקר היה ב[[term:absolute-zero|אפס המוחלט]]." },
    },
    {
      question: { en: "Can heat ever be completely converted into work?", he: "האם חום יכול אי פעם להפוך כולו לעבודה?" },
      answer: { en: "Yes, once. A gas that expands slowly at a constant temperature does as much work as it receives heat. It cannot be done again and again with nothing else changing.", he: "כן, פעם אחת. גז שמתפשט לאט בטמפרטורה קבועה עושה עבודה בכמות השווה לחום שהוא מקבל. אי אפשר לעשות זאת שוב ושוב בלי ששום דבר אחר ישתנה." },
    },
    {
      question: { en: "Are the Kelvin–Planck and Clausius statements equivalent?", he: "האם ניסוח קלווין–פלאנק וניסוח קלאוזיוס שקולים?" },
      answer: { en: "Yes. The [[term:clausius-statement|Clausius statement]] forbids heat that climbs from cold to hot for free. If you had a machine that broke either rule, you could join it to an ordinary engine or fridge and break the other.", he: "כן. [[term:clausius-statement|ניסוח קלאוזיוס]] אוסר חום שמטפס מקר לחם בחינם. אילו הייתה לכם מכונה ששוברת אחד מהכללים, הייתם יכולים לחבר אותה למנוע רגיל או למקרר רגיל ולשבור את הכלל האחר." },
    },
    {
      question: { en: "Would an engine that runs on the heat of the sea break the first law?", he: "האם מנוע שפועל על חום הים היה שובר את החוק הראשון?" },
      answer: { en: "No, its energy account would balance. It would break the second law if the sea were its only source of heat, because it would have nowhere to send the rest.", he: "לא, חשבון האנרגיה שלו היה מאוזן. הוא היה שובר את החוק השני אילו הים היה מקור החום היחיד שלו, כי לא היה לו לאן לשלוח את השאר." },
    },
  ],
  related: ["clausius-statement", "second-law-of-thermodynamics", "heat-engine", "perpetual-motion", "carnot-efficiency", "carnots-theorem", "heat-reservoir", "isothermal-process"],
  links: [
    { url: "https://zapatopi.net/kelvin/papers/on_the_dynamical_theory_of_heat.html", label: { en: "Thomson, On the Dynamical Theory of Heat (1851): the axiom and its footnote", he: "תומסון, על התאוריה הדינמית של החום (1851), באנגלית: האקסיומה והערת השוליים שלה" }, publisher: "Kelvin Library, zapatopi.net" },
    { url: "https://archive.org/stream/treatiseonthermo00planrich/treatiseonthermo00planrich_djvu.txt", label: { en: "Planck, Treatise on Thermodynamics, English translation, section 116", he: "פלאנק, ספר על תרמודינמיקה, תרגום לאנגלית, סעיף 116" }, publisher: "Internet Archive" },
    { url: "https://openstax.org/books/university-physics-volume-2/pages/4-4-statements-of-the-second-law-of-thermodynamics", label: { en: "The Kelvin statement and the perfect engine", he: "ניסוח קלווין והמנוע המושלם" }, publisher: "OpenStax" },
    { url: "https://en.wikipedia.org/wiki/Ocean_thermal_energy_conversion", label: { en: "Power from warm and cold sea water", he: "הספק ממי ים חמים וקרים" }, publisher: "Wikipedia" },
  ],
};
