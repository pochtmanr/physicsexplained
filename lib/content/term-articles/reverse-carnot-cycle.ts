import type { TermArticle } from "./types";

export const reverseCarnotCycle: TermArticle = {
  seo: {
    title: { en: "Reverse Carnot Cycle: The Ideal Refrigerator in 4 Steps", he: "מחזור קרנו הפוך: המקרר האידאלי בארבעה שלבים" },
    description: { en: "The reverse Carnot cycle is Carnot's ideal engine run backwards. Work goes in, and heat is carried from cold to warm. See its four steps on a PV diagram.", he: "מחזור קרנו הפוך הוא המנוע האידאלי של קרנו שפועל לאחור. עבודה נכנסת, וחום עובר מקר לחם. ראו את ארבעת השלבים בדיאגרמת PV." },
  },
  definition: [
    {
      en: "The reverse Carnot cycle is the ideal cycle of a refrigerator or heat pump. It is the [[term:carnot-cycle|Carnot cycle]] of an engine, run the other way round. The engine lets heat pass from warm to cold and gives work. The reversed cycle takes in work and carries heat from cold to warm.",
      he: "מחזור קרנו הפוך הוא המחזור האידאלי של מקרר או של משאבת חום. זהו [[term:carnot-cycle|מחזור קרנו]] של מנוע, בכיוון ההפוך. המנוע נותן לחום לעבור מחם לקר ומפיק עבודה. המחזור ההפוך מקבל עבודה ונושא חום מקר לחם.",
    },
    {
      en: "This is possible because every step of Carnot's cycle is [[term:reversible-process|reversible]]. Nothing rubs, and heat crosses only between bodies at the same temperature. Turn round the motion of the piston, and each flow of heat and work keeps its size and changes its direction.",
      he: "זה אפשרי כי כל שלב במחזור של קרנו הוא [[term:reversible-process|הפיך]]. שום דבר לא משתפשף, וחום עובר רק בין גופים באותה טמפרטורה. הפכו את כיוון התנועה של הבוכנה, וכל זרימה של חום או עבודה שומרת על הגודל שלה ומחליפה כיוון.",
    },
    {
      scene: "CarnotBothWaysScene",
      caption: { en: "One loop, run as a refrigerator or as an engine. The cylinder under the graph touches a cold body, a warm body or an insulating cover. The arrow shows heat entering or leaving the gas. Choose the engine and see every number change its sign.", he: "לולאה אחת, שפועלת כמקרר או כמנוע. הגליל שמתחת לגרף נוגע בגוף קר, בגוף חם או בכיסוי מבודד. החץ מראה חום שנכנס לגז או יוצא ממנו. בחרו במנוע וראו איך כל מספר מחליף סימן." },
    },
    {
      en: "Between 255 K and 298 K, a freezer and its kitchen, the gas in the figure takes 1000 J from the cold side for 169 J of work and gives 1169 J to the warm side. Run as an engine, it takes 1169 J from the warm side, gives 169 J of work and leaves 1000 J on the cold side.",
      he: "בין ⁦255 K⁩ ל־⁦298 K⁩, מקפיא והמטבח שלו, הגז שבאיור לוקח ⁦1000 J⁩ מהצד הקר תמורת ⁦169 J⁩ של עבודה, ומוסר ⁦1169 J⁩ לצד החם. כשהוא פועל כמנוע, הוא לוקח ⁦1169 J⁩ מהצד החם, מפיק ⁦169 J⁩ של עבודה ומשאיר ⁦1000 J⁩ בצד הקר.",
    },
  ],
  sections: [
    {
      title: { en: "How heat gets from cold to warm", he: "איך חום מגיע מקר לחם" },
      blocks: [
        {
          en: "At no moment does heat flow from a colder body to a warmer one. The gas changes its own temperature in between. While it is insulated it expands, does work and cools until it is as cold as the cold body. Only then does it touch that body, and by expanding further it takes in heat. Insulated again, it is squeezed until it is as warm as the warm body. Now it touches that one, and by being squeezed further it gives heat off.",
          he: "באף רגע לא זורם חום מגוף קר לגוף חם ממנו. בין לבין הגז משנה את הטמפרטורה של עצמו. כשהוא מבודד הוא מתפשט, עושה עבודה ומתקרר עד שהוא קר כמו הגוף הקר. רק אז הוא נוגע בגוף הזה, וכשהוא ממשיך להתפשט הוא קולט חום. שוב הוא מבודד, ונדחס עד שהוא חם כמו הגוף החם. עכשיו הוא נוגע בגוף החם, וכשדוחסים אותו עוד הוא פולט חום.",
        },
        {
          en: "The steps are two [[term:adiabatic-process|adiabatic]] ones, which change the temperature, and two [[term:isothermal-process|isothermal]] ones, which move the heat. On a graph of temperature against [[term:entropy|entropy]] they form a rectangle.",
          he: "שני שלבים הם [[term:adiabatic-process|אדיאבטיים]], והם משנים את הטמפרטורה. שני שלבים הם [[term:isothermal-process|איזותרמיים]], והם מעבירים את החום. בגרף של טמפרטורה מול [[term:entropy|אנטרופיה]] הם יוצרים מלבן.",
        },
        {
          scene: "ReverseCarnotScene",
          caption: { en: "On a graph of temperature and entropy the cycle is a rectangle. The hatched area below it is heat taken from the cold side. The area inside is the work. Bring the two temperatures together and the work shrinks to a thin strip.", he: "בגרף של טמפרטורה ואנטרופיה המחזור הוא מלבן. השטח המסומן בקווים שמתחתיו הוא חום שנלקח מהצד הקר. השטח שבפנים הוא העבודה. קרבו את שתי הטמפרטורות זו לזו, והעבודה מצטמצמת לרצועה דקה." },
        },
        {
          en: "The heat taken in is the cold temperature times the change of entropy, the heat given off is the warm temperature times the same change. So the two heats stand in the ratio of the temperatures, and the work is what lies between.",
          he: "החום שנקלט הוא הטמפרטורה הקרה כפול השינוי באנטרופיה, והחום שנפלט הוא הטמפרטורה החמה כפול אותו שינוי. לכן היחס בין שתי כמויות החום הוא היחס בין הטמפרטורות, והעבודה היא מה שביניהן.",
        },
      ],
    },
    {
      title: { en: "The best refrigerator, which nobody builds", he: "המקרר הטוב ביותר, שאיש לא בונה" },
      blocks: [
        {
          en: "No machine between the same two temperatures can have a higher [[term:coefficient-of-performance|coefficient of performance]]. If one had, a Carnot engine could supply its work, and the pair would carry heat from cold to warm with no work from outside. The [[term:clausius-statement|second law]] excludes that. [[/thermodynamics/refrigerators-and-heat-pumps|Refrigerators and heat pumps]] derives the limit.",
          he: "לשום מכונה בין אותן שתי טמפרטורות לא יכול להיות [[term:coefficient-of-performance|מקדם ביצועים]] גבוה יותר. אילו היה לה, מנוע קרנו היה יכול לספק את העבודה שלה, והזוג היה נושא חום מקר לחם בלי עבודה מבחוץ. [[term:clausius-statement|החוק השני]] שולל זאת. העמוד [[/thermodynamics/refrigerators-and-heat-pumps|מקררים ומשאבות חום]] מוצא את הגבול.",
        },
        {
          en: "Real refrigerators do not use this cycle. Heat would need forever to cross without a difference in temperature, and a gas carries little heat for its volume. They let a fluid boil and condense instead, in the [[term:vapour-compression-cycle|vapour-compression cycle]]. The two long steps then still run at almost constant temperature. The fluid does no work as it passes the valve, though, and there the ideal is lost. Carnot's cycle remains the measure by which they are judged.",
          he: "מקררים אמיתיים לא משתמשים במחזור הזה. חום היה צריך נצח כדי לעבור בלי הפרש טמפרטורות, וגז נושא מעט חום ביחס לנפח שלו. במקום זה הם נותנים לזורם לרתוח ולהתעבות, ב[[term:vapour-compression-cycle|מחזור דחיסת אדים]]. שני השלבים הארוכים עדיין נעשים כמעט בטמפרטורה קבועה. אבל הזורם לא עושה עבודה כשהוא עובר במצערת, ושם האידאל אובד. מחזור קרנו נשאר אמת המידה שלפיה שופטים אותם.",
        },
        {
          en: "In the [[/play/gas-lab|Gas Lab]] you can take a gas round the loop backwards by hand.",
          he: "ב[[/play/gas-lab|מעבדת הגז]] אפשר להוביל גז ביד סביב הלולאה, לאחור.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{Q_h}{Q_c} = \\frac{T_h}{T_c}",
      text: { en: "The two heats stand in the ratio of the temperatures in kelvin, for the engine and for the refrigerator.", he: "היחס בין שתי כמויות החום הוא היחס בין הטמפרטורות בקלווין, גם במנוע וגם במקרר." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "W = Q_c\\,\\frac{T_h - T_c}{T_c}",
      text: { en: "The work that must be put in to take the heat Q_c from the cold side.", he: "העבודה שצריך להשקיע כדי לקחת את החום ⁦Q_c⁩ מהצד הקר." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\mathrm{COP}_{\\text{fridge}} = \\frac{T_c}{T_h - T_c}",
      text: { en: "The rating of the reversed cycle, the highest possible between these temperatures. As a heat pump it is larger by 1.", he: "המקדם של המחזור ההפוך, הגבוה ביותר האפשרי בין הטמפרטורות האלה. כמשאבת חום הוא גדול יותר ב־1." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
  ],
  table: {
    title: { en: "One loop, two directions", he: "לולאה אחת, שני כיוונים" },
    intro: { en: "The gas of the figure between 255 K and 298 K, 0.68 mol of a one-atom gas. Heat into the gas and work done by the gas count as positive.", he: "הגז שבאיור בין ⁦255 K⁩ ל־⁦298 K⁩, ⁦0.68 mol⁩ של גז חד־אטומי. חום שנכנס לגז ועבודה שהגז עושה נחשבים חיוביים." },
    header: [{ en: "Step of the refrigerator", he: "השלב במקרר" }, { en: "Heat", he: "חום" }, { en: "Work", he: "עבודה" }, { en: "The engine on the same line", he: "המנוע על אותו קו" }],
    rows: [
      [{ en: "Insulated, expands and cools to 255 K", he: "מבודד, מתפשט ומתקרר ל־⁦255 K⁩" }, "0", "+365 J", { en: "is squeezed, warms to 298 K", he: "נדחס, מתחמם ל־⁦298 K⁩" }],
      [{ en: "At 255 K, expands", he: "ב־⁦255 K⁩, מתפשט" }, "+1000 J", "+1000 J", { en: "is squeezed, gives off 1000 J", he: "נדחס, פולט ⁦1000 J⁩" }],
      [{ en: "Insulated, is squeezed, warms to 298 K", he: "מבודד, נדחס, מתחמם ל־⁦298 K⁩" }, "0", "−365 J", { en: "expands and cools to 255 K", he: "מתפשט ומתקרר ל־⁦255 K⁩" }],
      [{ en: "At 298 K, is squeezed", he: "ב־⁦298 K⁩, נדחס" }, "−1169 J", "−1169 J", { en: "expands, takes in 1169 J", he: "מתפשט, קולט ⁦1169 J⁩" }],
      [{ en: "Whole lap", he: "סיבוב שלם" }, "−169 J", "−169 J", { en: "gives 169 J of work", he: "מפיק ⁦169 J⁩ של עבודה" }],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "Carnot turns the cycle round", he: "קרנו הופך את המחזור" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] describes his ideal engine and the inverse operations, which use up motive power and return the heat from the cold body to the warm one. He needs them to prove that no engine can do better.", he: "[[person:sadi-carnot|סאדי קרנו]] מתאר את המנוע האידאלי שלו ואת הפעולות ההפוכות, שצורכות כוח מניע ומחזירות את החום מהגוף הקר לגוף החם. הוא צריך אותן כדי להוכיח ששום מנוע לא יכול להצליח יותר." },
    },
    {
      year: "1849",
      title: { en: "Step by step", he: "שלב אחר שלב" },
      text: { en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], sets out the inverse cycle of a steam engine step by step. Like Carnot he still assumes that the heat passes through unchanged.", he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], מציג את המחזור ההפוך של מנוע קיטור שלב אחר שלב. כמו קרנו, הוא עדיין מניח שהחום עובר במנוע בלי להשתנות." },
    },
    {
      year: "1852",
      title: { en: "A use for it", he: "שימוש לרעיון" },
      text: { en: "Thomson describes a reversed engine that works with air and could warm or cool a building.", he: "תומסון מתאר מנוע הפוך שפועל באוויר ויכול לחמם בניין או לקרר אותו." },
    },
    {
      year: "1862",
      title: { en: "Air goes round", he: "האוויר מסתובב" },
      text: { en: "Alexander Kirk builds a refrigerating machine in which an enclosed mass of air goes through a cycle again and again. It is a Stirling engine working in reverse.", he: "אלכסנדר קירק בונה מכונת קירור שבה מסה סגורה של אוויר עוברת מחזור שוב ושוב. זהו מנוע סטירלינג שפועל לאחור." },
    },
    {
      year: "1908",
      title: { en: "The ideal in a textbook", he: "האידאל בספר לימוד" },
      text: { en: "James Alfred Ewing uses Carnot's cycle reversed as the ideal cooling machine, against which he measures the real ones.", he: "ג׳יימס אלפרד יואינג משתמש במחזור קרנו ההפוך כמכונת הקירור האידאלית, ומודד לפיה את המכונות האמיתיות." },
    },
  ],
  questions: [
    {
      question: { en: "What are the four steps of the reverse Carnot cycle?", he: "מהם ארבעת השלבים של מחזור קרנו הפוך?" },
      answer: { en: "Expansion without heat, which cools the gas. Expansion at the cold temperature, which takes in heat. Compression without heat, which warms the gas. Compression at the warm temperature, which gives heat off.", he: "התפשטות בלי חום, שמקררת את הגז. התפשטות בטמפרטורה הקרה, שקולטת חום. דחיסה בלי חום, שמחממת את הגז. דחיסה בטמפרטורה החמה, שפולטת חום." },
    },
    {
      question: { en: "What is the difference between the Carnot cycle and the reverse Carnot cycle?", he: "מה ההבדל בין מחזור קרנו למחזור קרנו הפוך?" },
      answer: { en: "The loop is the same and the direction is opposite. The engine runs clockwise on a pressure–volume graph and gives work. The reversed cycle runs anticlockwise and needs work.", he: "הלולאה זהה והכיוון הפוך. המנוע נע בכיוון השעון בגרף של לחץ מול נפח ומפיק עבודה. המחזור ההפוך נע נגד כיוון השעון וצורך עבודה." },
    },
    {
      question: { en: "Why is the reverse Carnot cycle not used in refrigerators?", he: "למה לא משתמשים במחזור קרנו הפוך במקררים?" },
      answer: { en: "It would be endlessly slow, and a gas carries little heat for its volume. Boiling and condensing a fluid moves much more heat with a smaller machine.", he: "הוא היה איטי עד אין סוף, וגז נושא מעט חום ביחס לנפח שלו. הרתחה ועיבוי של זורם מעבירים הרבה יותר חום במכונה קטנה יותר." },
    },
    {
      question: { en: "What is the COP of a reverse Carnot cycle?", he: "מהו ה־COP של מחזור קרנו הפוך?" },
      answer: { en: "The cold temperature divided by the difference of the two, in kelvin. Between 255 K and 298 K it is 5.9 for cooling and 6.9 for heating.", he: "הטמפרטורה הקרה חלקי ההפרש בין השתיים, בקלווין. בין ⁦255 K⁩ ל־⁦298 K⁩ הוא 5.9 בקירור ו־6.9 בחימום." },
    },
    {
      question: { en: "Does the kind of gas matter?", he: "האם סוג הגז משנה?" },
      answer: { en: "No. A different gas changes the shape of the loop on a pressure–volume graph. The ratio of heat to work stays the same.", he: "לא. גז אחר משנה את צורת הלולאה בגרף של לחץ מול נפח. היחס בין החום לעבודה נשאר זהה." },
    },
  ],
  related: ["carnot-cycle", "coefficient-of-performance", "refrigerator", "heat-pump", "vapour-compression-cycle", "carnots-theorem", "reversible-process"],
  links: [
    {
      url: "https://archive.org/details/reflectionsonmot00carnrich",
      label: { en: "Reflections on the Motive Power of Heat (Carnot, 1824), with Thomson's account of the theory (1849)", he: "מחשבות על הכוח המניע של החום (קרנו, 1824), עם ההצגה של תומסון לתאוריה (1849), באנגלית" },
      publisher: "Internet Archive",
    },
    {
      url: "https://archive.org/details/mechanicalproduc00ewinuoft",
      label: { en: "The Mechanical Production of Cold (Ewing, first edition 1908)", he: "הייצור המכני של קור (יואינג, מהדורה ראשונה 1908), באנגלית" },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/Carnot_cycle",
      label: { en: "The Carnot cycle and its reversal", he: "מחזור קרנו וההיפוך שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.zogg-engineering.ch/publi/historyhp.pdf",
      label: { en: "History of heat pumps: Swiss contributions and international milestones (Zogg, 2008)", he: "ההיסטוריה של משאבות החום: תרומות שווייצריות ואבני דרך בעולם (צוג, 2008), באנגלית" },
      publisher: "Swiss Federal Office of Energy",
    },
  ],
};
