import type { TermArticle } from "./types";

export const carnotCycle: TermArticle = {
  seo: {
    title: { en: "Carnot Cycle: The Four Steps, with PV and TS Diagrams", he: "מחזור קרנו: ארבעת השלבים, עם דיאגרמות PV ו־TS" },
    description: {
      en: "The Carnot cycle is the ideal engine cycle: two steps at constant temperature, two without heat. Walk round it on a graph and see why no engine uses it.",
      he: "מחזור קרנו הוא מחזור המנוע האידאלי: שני שלבים בטמפרטורה קבועה ושניים בלי חום. עברו סביבו בגרף וראו למה שום מנוע לא משתמש בו.",
    },
  },
  definition: [
    {
      en: "The Carnot cycle is an ideal way to turn [[term:heat|heat]] into work. A gas behind a piston goes through four steps and ends where it began: it expands while a hot body keeps it warm, goes on expanding with no heat at all, is squeezed while a cold body keeps it cool, and is squeezed again with no heat until it is hot once more.",
      he: "מחזור קרנו הוא דרך אידאלית להפוך [[term:heat|חום]] לעבודה. גז מאחורי בוכנה עובר ארבעה שלבים ומסיים במקום שבו התחיל: הוא מתפשט כשגוף חם שומר על חומו, ממשיך להתפשט בלי שום חום, נדחס כשגוף קר שומר עליו קר, ונדחס שוב בלי חום עד שהוא חוזר להיות חם.",
    },
    {
      en: "Every step is [[term:reversible-process|reversible]]. Heat crosses only between bodies at the same temperature, nothing rubs, and the piston never outruns the gas. That is what makes the cycle special: no engine working between the same two temperatures can turn a larger share of its heat into work.",
      he: "כל שלב הוא [[term:reversible-process|הפיך]]. חום עובר רק בין גופים באותה טמפרטורה, שום דבר לא משתפשף, והבוכנה אף פעם לא מקדימה את הגז. זה מה שמייחד את המחזור: שום מנוע שעובד בין אותן שתי טמפרטורות לא יכול להפוך לעבודה חלק גדול יותר מהחום שלו.",
    },
    {
      scene: "CarnotCycleScene",
      caption: {
        en: "One lap of the Carnot cycle on a graph of pressure against volume. Heat comes in on the hot curve and leaves on the cold one. The two dashed legs exchange no heat, and the area inside the loop is the net work.",
        he: "סיבוב אחד של מחזור קרנו בגרף של לחץ מול נפח. חום נכנס בעקומה החמה ויוצא בעקומה הקרה. בשני הקטעים המקווקווים אין חילופי חום, והשטח שבתוך הלולאה הוא העבודה נטו.",
      },
    },
    {
      en: "With reservoirs at 600 K and 300 K, the gas takes in 1000 J, gives back 500 J and delivers 500 J of work. The share turned into work, one half, is the [[term:carnot-efficiency|Carnot efficiency]]. It depends on the two temperatures and on nothing else.",
      he: "כשהמאגרים ב־⁦600 K⁩ וב־⁦300 K⁩, הגז קולט ⁦1000 J⁩, מחזיר ⁦500 J⁩ ומספק ⁦500 J⁩ של עבודה. החלק שנעשה עבודה, חצי, הוא [[term:carnot-efficiency|נצילות קרנו]]. היא תלויה בשתי הטמפרטורות ובשום דבר אחר.",
    },
  ],
  sections: [
    {
      title: { en: "The four steps, one by one", he: "ארבעת השלבים, אחד אחד" },
      blocks: [
        {
          en: "**1 to 2, hot expansion.** The gas touches the hot [[term:heat-reservoir|reservoir]] and expands slowly at its temperature. An ideal gas at constant temperature keeps its [[term:internal-energy|internal energy]], so all the heat it takes in goes out again as work. This is an [[term:isothermal-process|isothermal]] step.",
          he: "**מ־1 ל־2, התפשטות חמה.** הגז נוגע ב[[term:heat-reservoir|מאגר]] החם ומתפשט לאט בטמפרטורה שלו. גז אידאלי בטמפרטורה קבועה שומר על [[term:internal-energy|האנרגיה הפנימית]] שלו, ולכן כל החום שהוא קולט יוצא שוב כעבודה. זה שלב [[term:isothermal-process|איזותרמי]].",
        },
        {
          en: "**2 to 3, expansion without heat.** The gas is insulated and goes on pushing the piston. Now it pays for the work itself and cools from the hot temperature to the cold one. This step is [[term:adiabatic-process|adiabatic]], and because it is reversible as well it is also [[term:isentropic-process|isentropic]].",
          he: "**מ־2 ל־3, התפשטות בלי חום.** הגז מבודד וממשיך לדחוף את הבוכנה. עכשיו הוא משלם על העבודה בעצמו, ומתקרר מהטמפרטורה החמה לקרה. השלב הזה [[term:adiabatic-process|אדיאבטי]], ומפני שהוא גם הפיך, הוא גם [[term:isentropic-process|איזנטרופי]].",
        },
        {
          en: "**3 to 4, cold compression.** The gas touches the cold reservoir. We push it together, and the heat this makes drains into the cold body. Pushing back a cool gas takes less work than the hot gas gave, and that difference is the gain of the whole cycle.",
          he: "**מ־3 ל־4, דחיסה קרה.** הגז נוגע במאגר הקר. אנחנו דוחסים אותו, והחום שנוצר מזה זורם אל הגוף הקר. לדחוף בחזרה גז קר דורש פחות עבודה ממה שהגז החם נתן, וההפרש הזה הוא הרווח של כל המחזור.",
        },
        {
          en: "**4 to 1, compression without heat.** The gas is insulated again and squeezed until it is as hot as the hot reservoir. The work of this step is exactly what step 2 gave, so the two cancel. The gas is back at the start, ready for the next lap.",
          he: "**מ־4 ל־1, דחיסה בלי חום.** הגז שוב מבודד, ונדחס עד שהוא חם כמו המאגר החם. העבודה של השלב הזה היא בדיוק מה ששלב 2 נתן, ולכן השתיים מתקזזות. הגז חזר להתחלה, מוכן לסיבוב הבא.",
        },
      ],
    },
    {
      title: { en: "A rectangle on the other map", he: "מלבן במפה האחרת" },
      blocks: [
        {
          en: "Draw the same lap with [[term:temperature|temperature]] upwards and [[term:entropy|entropy]] across, and the curved loop turns into a rectangle. The two steps at constant temperature are level lines. The two steps without heat are vertical, because a reversible step without heat leaves the entropy alone.",
          he: "שרטטו את אותו סיבוב עם [[term:temperature|טמפרטורה]] בציר האנכי ו[[term:entropy|אנטרופיה]] בציר האופקי, והלולאה העקומה הופכת למלבן. שני השלבים בטמפרטורה קבועה הם קווים אופקיים. שני השלבים בלי חום הם אנכיים, כי שלב הפיך בלי חום אינו משנה את האנטרופיה.",
        },
        {
          scene: "TsDiagramReduxScene",
          caption: {
            en: "The Carnot cycle as a rectangle of temperature and entropy. The area inside is the work, and the hatched area below it is the heat given off. Other cycles with the same limits leave the corners of the rectangle empty.",
            he: "מחזור קרנו כמלבן של טמפרטורה ואנטרופיה. השטח שבפנים הוא העבודה, והשטח שמתחתיו, המסומן בקווים, הוא החום שנפלט. מחזורים אחרים עם אותם גבולות משאירים את פינות המלבן ריקות.",
          },
        },
        {
          en: "The picture shows at a glance why the cycle is the best one. The area below the upper edge is heat taken in, the area below the lower edge is heat thrown away. A cycle that takes in some of its heat below the highest temperature, or gives some off above the lowest, cuts corners off the rectangle and loses work. The [[term:otto-cycle|Otto]] and [[term:diesel-cycle|Diesel]] cycles do both.",
          he: "התמונה מראה במבט אחד למה המחזור הוא הטוב ביותר. השטח שמתחת לשפה העליונה הוא החום שנקלט, והשטח שמתחת לשפה התחתונה הוא החום שנזרק. מחזור שקולט חלק מהחום שלו מתחת לטמפרטורה הגבוהה ביותר, או פולט חלק ממנו מעל הנמוכה ביותר, חותך פינות מהמלבן ומפסיד עבודה. [[term:otto-cycle|מחזור אוטו]] ו[[term:diesel-cycle|מחזור דיזל]] עושים את שני הדברים.",
        },
      ],
    },
    {
      title: { en: "Why no engine runs on it", he: "למה שום מנוע לא פועל לפיו" },
      blocks: [
        {
          en: "Heat flows only when there is a difference of temperature. The Carnot cycle asks for none, so its heat would need for ever to cross. An engine that reaches the full efficiency gives no power, and one that gives power must accept a difference and lose some efficiency.",
          he: "חום זורם רק כשיש הפרש טמפרטורות. מחזור קרנו אינו מרשה שום הפרש, ולכן החום שלו היה צריך נצח כדי לעבור. מנוע שמגיע לנצילות המלאה לא נותן הספק, ומנוע שנותן הספק חייב להשלים עם הפרש ולאבד קצת נצילות.",
        },
        {
          en: "There is a second problem. In the figure the gas does 1082 J of work in step 2 and takes back 1082 J in step 4, all for a net gain of 500 J. A little [[term:friction|friction]] on those large flows of work would eat most of the gain. Real engines use loops that give more work for each litre swept.",
          he: "יש גם בעיה שנייה. באיור הגז עושה ⁦1082 J⁩ של עבודה בשלב 2 ולוקח בחזרה ⁦1082 J⁩ בשלב 4, והכול בשביל רווח נטו של ⁦500 J⁩. מעט [[term:friction|חיכוך]] על זרימות העבודה הגדולות האלה היה בולע את רוב הרווח. מנועים אמיתיים משתמשים בלולאות שנותנות יותר עבודה לכל ליטר של נפח המהלך.",
        },
        {
          en: "So the cycle is a measuring rod. [[term:carnots-theorem|Carnot's theorem]] says that every reversible engine between two temperatures has the same efficiency, whatever is inside it, and that every other engine has less. The proof is on our page about [[/thermodynamics/heat-engines-and-carnot|heat engines and Sadi Carnot]]. You can run the cycle with several gases in the [[/play/gas-lab|Gas Lab]].",
          he: "לכן המחזור הוא אמת מידה. [[term:carnots-theorem|משפט קרנו]] אומר שלכל מנוע הפיך בין שתי טמפרטורות יש אותה נצילות, ולא משנה מה יש בתוכו, ושלכל מנוע אחר יש פחות. ההוכחה נמצאת בעמוד שלנו על [[/thermodynamics/heat-engines-and-carnot|מנועי חום וסאדי קרנו]]. אפשר להריץ את המחזור עם כמה גזים ב[[/play/gas-lab|מעבדת הגז]].",
        },
        {
          en: "Run backwards, the four steps carry heat from the cold body to the hot one and use up work. That is an ideal [[term:refrigerator|refrigerator]] or [[term:heat-pump|heat pump]], and no real one does better.",
          he: "כשמריצים אותם לאחור, ארבעת השלבים מעבירים חום מהגוף הקר לגוף החם וצורכים עבודה. זה [[term:refrigerator|מקרר]] אידאלי או [[term:heat-pump|משאבת חום]] אידאלית, ושום מכונה אמיתית לא מצליחה יותר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\eta = \\frac{W}{Q_h} = 1 - \\frac{T_c}{T_h}",
      text: {
        en: "The share of the heat that becomes work. Both temperatures are in kelvin: 600 K and 300 K give 50 %.",
        he: "החלק מהחום שנעשה עבודה. שתי הטמפרטורות בקלווין: ⁦600 K⁩ ו־⁦300 K⁩ נותנים ⁦50 %⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\frac{Q_c}{Q_h} = \\frac{T_c}{T_h}",
      text: {
        en: "The heats of the two steps at constant temperature stand in the same ratio as the temperatures. Lord Kelvin built the scale of temperature on this ratio.",
        he: "היחס בין כמויות החום של שני השלבים בטמפרטורה קבועה הוא היחס בין הטמפרטורות. על היחס הזה בנה לורד קלווין את סולם הטמפרטורה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "W = nR\\,(T_h - T_c)\\,\\ln\\frac{V_2}{V_1}",
      text: {
        en: "Net work of one lap for n moles of ideal gas. V₁ and V₂ are the volumes at the two ends of the hot step. A larger volume ratio gives more work, but not a larger share.",
        he: "העבודה נטו של סיבוב אחד ל־n מולים של גז אידאלי. ⁦V₁⁩ ו־⁦V₂⁩ הם הנפחים בשני הקצוות של השלב החם. יחס נפחים גדול יותר נותן יותר עבודה, אבל לא חלק גדול יותר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "W = (T_h - T_c)\\,\\Delta S",
      text: {
        en: "The area of the rectangle: difference of temperature times the change of entropy on the hot step.",
        he: "השטח של המלבן: הפרש הטמפרטורות כפול השינוי באנטרופיה בשלב החם.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
  ],
  table: {
    title: { en: "Carnot cycles between real temperatures", he: "מחזורי קרנו בין טמפרטורות אמיתיות" },
    intro: {
      en: "Work from 1000 J of heat if a Carnot cycle could run between these temperatures. A real engine always gets less.",
      he: "העבודה מ־⁦1000 J⁩ של חום, אילו מחזור קרנו היה יכול לפעול בין הטמפרטורות האלה. מנוע אמיתי מקבל תמיד פחות.",
    },
    header: [
      { en: "Between", he: "בין מה למה" },
      { en: "Hot and cold side", he: "הצד החם והקר" },
      { en: "Share turned into work", he: "החלק שנעשה עבודה" },
      { en: "Work from 1000 J", he: "העבודה מ־⁦1000 J⁩" },
    ],
    rows: [
      [
        { en: "Warm and deep ocean water", he: "מי ים חמימים ומים מהמעמקים" },
        "25 °C, 5 °C",
        "6.7 %",
        "67 J",
      ],
      [
        { en: "Boiling water and a cool room", he: "מים רותחים וחדר קריר" },
        "100 °C, 20 °C",
        "21.4 %",
        "214 J",
      ],
      [
        { en: "The example in the figure", he: "הדוגמה שבאיור" },
        "600 K, 300 K",
        "50.0 %",
        "500 J",
      ],
      [
        { en: "Steam of a coal plant and the open air", he: "הקיטור של תחנה פחמית והאוויר הפתוח" },
        "810 K, 300 K",
        "63.0 %",
        "630 J",
      ],
      [
        { en: "Gas of a large gas turbine and the open air", he: "הגז של טורבינת גז גדולה והאוויר הפתוח" },
        "1700 K, 300 K",
        "82.4 %",
        "824 J",
      ],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "A cycle for every engine", he: "מחזור לכל המנועים" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] describes the operations in his book on the motive power of fire, with air in a cylinder and two bodies, A and B. He still thinks that heat is a substance and passes through the engine undiminished.",
        he: "[[person:sadi-carnot|סאדי קרנו]] מתאר את הפעולות בספרו על הכוח המניע של האש, עם אוויר בגליל ושני גופים, A ו־B. הוא עדיין חושב שחום הוא חומר, ושהוא עובר דרך המנוע בלי לפחות.",
      },
    },
    {
      year: "1834",
      title: { en: "The loop is drawn", he: "הלולאה משורטטת" },
      text: {
        en: "[[person:benoit-clapeyron|Benoît Clapeyron]] gives Carnot's reasoning a mathematical form and draws the cycle as a graph. Before this paper Carnot's work was almost unknown.",
        he: "[[person:benoit-clapeyron|בנואה קלפרון]] נותן לטיעון של קרנו צורה מתמטית ומשרטט את המחזור כגרף. לפני המאמר הזה העבודה של קרנו כמעט לא הייתה ידועה.",
      },
    },
    {
      year: "1850",
      title: { en: "Heat turns into work", he: "חום נהפך לעבודה" },
      text: {
        en: "[[person:rudolf-clausius|Rudolf Clausius]] keeps the cycle and drops the substance of heat: part of the heat becomes work, and only the rest reaches the cold body.",
        he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] שומר על המחזור ומוותר על חומר החום: חלק מהחום נעשה עבודה, ורק השאר מגיע לגוף הקר.",
      },
    },
    {
      year: "1873",
      title: { en: "The rectangle", he: "המלבן" },
      text: {
        en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] draws engines on axes of entropy and temperature. The perfect engine, he notes, becomes “a figure of extreme simplicity”, a rectangle.",
        he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] משרטט מנועים על צירים של אנטרופיה וטמפרטורה. המנוע המושלם, הוא מציין, נעשה ״צורה פשוטה ביותר״, מלבן.",
      },
    },
    {
      year: "1893",
      title: { en: "An attempt to build it", he: "ניסיון לבנות אותו" },
      text: {
        en: "[[person:rudolf-diesel|Rudolf Diesel]] publishes a plan for an engine that burns its fuel at constant temperature, close to the Carnot cycle. He soon sees that it would give hardly any work, and changes to constant pressure.",
        he: "[[person:rudolf-diesel|רודולף דיזל]] מפרסם תוכנית למנוע ששורף את הדלק שלו בטמפרטורה קבועה, קרוב למחזור קרנו. עד מהרה הוא רואה שמנוע כזה כמעט לא ייתן עבודה, ועובר ללחץ קבוע.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What are the four stages of the Carnot cycle?", he: "מהם ארבעת השלבים של מחזור קרנו?" },
      answer: {
        en: "Expansion at the hot temperature, with heat coming in. Expansion without heat, which cools the gas. Compression at the cold temperature, with heat going out. Compression without heat, which warms the gas back to the start.",
        he: "התפשטות בטמפרטורה החמה, כשחום נכנס. התפשטות בלי חום, שמקררת את הגז. דחיסה בטמפרטורה הקרה, כשחום יוצא. דחיסה בלי חום, שמחממת את הגז בחזרה להתחלה.",
      },
    },
    {
      question: { en: "Why is the Carnot cycle the most efficient?", he: "למה מחזור קרנו הוא בעל הנצילות הגבוהה ביותר?" },
      answer: {
        en: "Because every step is reversible, and because all the heat comes in at the highest temperature and leaves at the lowest. If some engine did better, it could drive a Carnot engine backwards and move heat from cold to hot with no work at all, which the [[term:second-law-of-thermodynamics|second law]] forbids.",
        he: "כי כל שלב בו הפיך, וכי כל החום נכנס בטמפרטורה הגבוהה ביותר ויוצא בנמוכה ביותר. אילו מנוע כלשהו היה מצליח יותר, הוא היה יכול להניע מנוע קרנו לאחור ולהעביר חום מקר לחם בלי שום עבודה, ואת זה [[term:second-law-of-thermodynamics|החוק השני]] אוסר.",
      },
    },
    {
      question: { en: "Is the Carnot cycle possible in real life?", he: "האם מחזור קרנו אפשרי במציאות?" },
      answer: {
        en: "Not exactly. It would have to run infinitely slowly, with no friction and perfect insulation. Engines can come nearer to its efficiency, but an engine that gives useful power always stays below.",
        he: "לא בדיוק. הוא היה צריך לפעול לאט לאין שיעור, בלי חיכוך ועם בידוד מושלם. מנועים יכולים להתקרב לנצילות שלו, אבל מנוע שנותן הספק שימושי נשאר תמיד מתחתיה.",
      },
    },
    {
      question: { en: "Does the Carnot cycle work only with an ideal gas?", he: "האם מחזור קרנו עובד רק עם גז אידאלי?" },
      answer: {
        en: "No. The four steps can be done with steam, a real gas or any other [[term:working-substance|working substance]], and the efficiency is the same. Only the shape of the loop on the graph of pressure and volume changes. On the graph of temperature and entropy it is always a rectangle.",
        he: "לא. את ארבעת השלבים אפשר לבצע עם קיטור, עם גז אמיתי או עם כל [[term:working-substance|חומר עבודה]] אחר, והנצילות זהה. רק צורת הלולאה בגרף של לחץ ונפח משתנה. בגרף של טמפרטורה ואנטרופיה היא תמיד מלבן.",
      },
    },
  ],
  related: [
    "carnot-efficiency",
    "carnots-theorem",
    "heat-engine",
    "isentropic-process",
    "isothermal-process",
    "reversible-process",
    "otto-cycle",
    "pv-diagram",
  ],
  links: [
    {
      url: "https://www.gutenberg.org/ebooks/78610",
      label: { en: "Carnot's Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Clapeyron/",
      label: { en: "Clapeyron and his paper of 1834", he: "קלפרון והמאמר שלו מ־1834" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikisource.org/wiki/Scientific_Papers_of_Josiah_Willard_Gibbs,_Volume_1/Chapter_I",
      label: { en: "Gibbs, Graphical Methods in the Thermodynamics of Fluids, 1873", he: "גיבס, שיטות גרפיות בתרמודינמיקה של זורמים, 1873" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Diesel_engine",
      label: { en: "Diesel's first plan and why he changed it", he: "התוכנית הראשונה של דיזל, ולמה שינה אותה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Carnot_cycle",
      label: { en: "Carnot cycle", he: "מחזור קרנו" },
      publisher: "Wikipedia",
    },
  ],
};
