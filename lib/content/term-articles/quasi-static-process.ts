import type { TermArticle } from "./types";

export const quasiStaticProcess: TermArticle = {
  seo: {
    title: { en: "Quasi-Static Process: Meaning, Examples, How Slow Is Slow", he: "תהליך קוואזי־סטטי: הסבר, דוגמאות וכמה איטי זה איטי" },
    description: {
      en: "A quasi-static process is slow enough for a system to stay in balance all the way, so it has one pressure at every moment. See what slow means in numbers.",
      he: "תהליך קוואזי־סטטי איטי מספיק כדי שהמערכת תישאר בשיווי משקל כל הדרך, עם לחץ אחד בכל רגע. ראו במספרים מה פירוש איטי.",
    },
  },
  definition: [
    {
      en: "A quasi-static process is a change so slow that the system stays in balance the whole way. At every moment it has one pressure and one temperature, as if it were standing still. *Quasi* is Latin for *as if*.",
      he: "תהליך קוואזי־סטטי הוא שינוי איטי כל כך שהמערכת נשארת בשיווי משקל כל הדרך. בכל רגע יש לה לחץ אחד וטמפרטורה אחת, כאילו עמדה במקום. *Quasi* פירושו בלטינית *כאילו*.",
    },
    {
      en: "Slow is a comparison, not a speed. A gas needs a certain time to even itself out after it has been disturbed, and the change must take much longer than that. For the pressure in a cylinder the messenger is sound: a push at the piston crosses the gas as a pressure step, bounces off the far wall and comes back. If the step can go to and fro many times during the stroke, the two ends stay in touch.",
      he: "איטי הוא השוואה, לא מהירות. אחרי הפרעה, גז צריך זמן מסוים כדי להתאזן, והשינוי חייב להימשך הרבה יותר מזה. עבור הלחץ בגליל, השליח הוא הקול: דחיפה של הבוכנה חוצה את הגז כמדרגת לחץ, מוחזרת מהדופן הרחוקה ושבה. אם המדרגה מספיקה ללכת ולחזור פעמים רבות במשך המהלך, שני הקצוות נשארים מתואמים.",
    },
    {
      scene: "PistonWavesScene",
      caption: {
        en: "A piston squeezes air, and the news travels as steps of pressure. The two staircases are the pressures at the two ends of the cylinder. The slower the piston, the closer both lie to the dashed curve, the quasi-static path.",
        he: "בוכנה דוחסת אוויר, והבשורה עוברת במדרגות של לחץ. שני גרמי המדרגות הם הלחצים בשני קצות הגליל. ככל שהבוכנה איטית יותר, שניהם קרובים יותר לעקומה המקווקוות, המסלול הקוואזי־סטטי.",
      },
    },
    {
      en: "At 100 m/s a step sets out only three times. When the piston stops, it feels 308 kPa while the far wall feels 217 kPa, and the stroke has cost 8.7 % more work than a very slow one. At 10 m/s, a usual speed for the piston of an engine, the extra is 0.05 %. A stroke that lasts five thousandths of a second is quasi-static, as far as pressure goes.",
      he: "במהירות של ⁦100 m/s⁩ מדרגה יוצאת לדרך רק שלוש פעמים. כשהבוכנה נעצרת, הלחץ עליה הוא ⁦308 kPa⁩ והלחץ על הדופן הרחוקה ⁦217 kPa⁩, והמהלך עלה 8.7% יותר עבודה ממהלך איטי מאוד. במהירות של ⁦10 m/s⁩, מהירות רגילה לבוכנה של מנוע, התוספת היא 0.05%. מהלך שנמשך חמש אלפיות השנייה הוא קוואזי־סטטי, לפחות מבחינת הלחץ.",
    },
  ],
  sections: [
    {
      title: { en: "Why it matters", he: "למה זה חשוב" },
      blocks: [
        {
          en: "Only a quasi-static process can be drawn as a line on a [[term:pv-diagram|PV diagram]]. Every point of the line is a state with one pressure, and a gas that is churning has no such pressure to plot. For the same reason only a quasi-static change allows you to find the [[term:work-thermodynamic|work]] from the pressure of the gas, as $\\int P\\,dV$.",
          he: "רק תהליך קוואזי־סטטי אפשר לצייר כקו ב[[term:pv-diagram|דיאגרמת PV]]. כל נקודה בקו היא מצב עם לחץ אחד, ולגז סוער אין לחץ כזה שאפשר לסמן. מאותה סיבה רק בשינוי קוואזי־סטטי אפשר לחשב את [[term:work-thermodynamic|העבודה]] מהלחץ של הגז, לפי $\\int P\\,dV$.",
        },
        {
          en: "This is the hidden condition behind most formulas of elementary thermodynamics. The laws of the [[term:isothermal-process|isothermal]] and the [[term:adiabatic-process|adiabatic]] curve both assume it. For a sudden change you may still compare the beginning with the end, but the way between has no name on the diagram.",
          he: "זה התנאי הסמוי שמאחורי רוב הנוסחאות של התרמודינמיקה הבסיסית. החוקים של העקומה [[term:isothermal-process|האיזותרמית]] ושל העקומה [[term:adiabatic-process|האדיאבטית]] מניחים אותו שניהם. בשינוי פתאומי עדיין אפשר להשוות את ההתחלה לסוף, אבל לדרך שביניהן אין מקום בדיאגרמה.",
        },
      ],
    },
    {
      title: { en: "Two clocks: pressure and heat", he: "שני שעונים: לחץ וחום" },
      blocks: [
        {
          en: "Different things even out at different rates. Pressure is quick, because it travels with sound. Temperature is slow, because heat has to seep through the gas and the walls. A change can therefore be slow for one and fast for the other. Try it with a bicycle pump that has its outlet shut.",
          he: "דברים שונים מתאזנים בקצב שונה. הלחץ מהיר, כי הוא עובר במהירות הקול. הטמפרטורה איטית, כי חום צריך לחלחל דרך הגז והדפנות. לכן שינוי יכול להיות איטי עבור האחד ומהיר עבור השנייה. נסו זאת עם משאבת אופניים שהפתח שלה סגור.",
        },
        {
          scene: "BicyclePumpScene",
          caption: {
            en: "One stroke of a pump, slow for sound but not always for heat. Even the fast stroke gives the air time to even out its pressure. Whether the heat has time to leave decides which curve the temperature follows.",
            he: "מהלך אחד של משאבה, איטי עבור הקול אבל לא תמיד עבור החום. גם המהלך המהיר נותן לאוויר זמן להשוות את הלחץ שלו. השאלה אם לחום יש זמן לצאת קובעת אחרי איזו עקומה תעקוב הטמפרטורה.",
          },
        },
        {
          en: "A stroke of a tenth of a second ends at 189 °C, and one of half a minute at 30 °C. In both the pressure of the air is the same throughout the barrel. The first is a quasi-static process with almost no heat exchanged, and the second a quasi-static process at almost constant temperature. So *quasi-static* does not mean *isothermal*, and *fast* does not have to mean *out of balance*.",
          he: "מהלך של עשירית שנייה מסתיים ב־⁦189 °C⁩, ומהלך של חצי דקה ב־⁦30 °C⁩. בשניהם לחץ האוויר זהה בכל הגליל. הראשון הוא תהליך קוואזי־סטטי כמעט בלי חילופי חום, והשני הוא תהליך קוואזי־סטטי בטמפרטורה כמעט קבועה. לכן *קוואזי־סטטי* אינו *איזותרמי*, ו*מהיר* אינו בהכרח *מחוץ לשיווי משקל*.",
        },
      ],
    },
    {
      title: { en: "Quasi-static is not the same as reversible", he: "קוואזי־סטטי אינו הפיך" },
      blocks: [
        {
          en: "Every [[term:reversible-process|reversible process]] is quasi-static, but slowness alone does not make a change reversible. Pull a heavy box across the floor as slowly as you like, and [[term:friction|friction]] still turns your work into heat. Let a hot cup cool through a thick layer of wool: at each moment the tea has one temperature, near enough, and yet the heat will never come back by itself.",
          he: "כל [[term:reversible-process|תהליך הפיך]] הוא קוואזי־סטטי, אבל איטיות לבדה לא הופכת שינוי להפיך. גררו תיבה כבדה על הרצפה לאט ככל שתרצו, ו[[term:friction|החיכוך]] עדיין יהפוך את העבודה שלכם לחום. תנו לכוס חמה להתקרר דרך שכבה עבה של צמר: בכל רגע לתה יש טמפרטורה אחת, בקירוב טוב, ובכל זאת החום לעולם לא יחזור מעצמו.",
        },
        {
          en: "What is missing in both examples is balance with the *surroundings*, or freedom from friction. Quasi-static asks only that the system itself should be in balance. The words are not used in the same way everywhere, though. Some authors build the absence of friction into *quasi-static*, and older books often say *reversible* where they mean *slow*.",
          he: "מה שחסר בשתי הדוגמאות הוא שיווי משקל עם *הסביבה*, או היעדר חיכוך. קוואזי־סטטי דורש רק שהמערכת עצמה תהיה בשיווי משקל. עם זאת, לא בכל מקום משתמשים במילים באותו אופן. יש מחברים שכוללים את היעדר החיכוך בתוך *קוואזי־סטטי*, וספרים ישנים אומרים לא פעם *הפיך* כשהם מתכוונים ל*איטי*.",
        },
      ],
    },
    {
      title: { en: "An ideal with a practical meaning", he: "אידאל עם משמעות מעשית" },
      blocks: [
        {
          en: "Taken literally, the idea defeats itself. A system in perfect balance has no reason to change, so an exactly quasi-static process would never get anywhere. It is a limit, which real processes approach and none reaches.",
          he: "אם מבינים את הרעיון מילולית, הוא מביס את עצמו. למערכת בשיווי משקל מושלם אין סיבה להשתנות, ולכן תהליך קוואזי־סטטי מדויק לעולם לא היה מגיע לשום מקום. זהו גבול, שתהליכים אמיתיים מתקרבים אליו ואף אחד מהם לא מגיע אליו.",
        },
        {
          en: "The mathematician Constantin Carathéodory, who brought in the word in 1909, gave it a practical sense. As the changes become slower, the work done tends to a fixed value. He called a change quasi-static when it is so slow that the difference from that value is too small to observe. The figure above does this test: look at the extra work, and decide what you can measure. The page on [[/thermodynamics/work-and-pv-diagrams|work and PV diagrams]] shows what haste costs when the gas also trades heat with its surroundings.",
          he: "המתמטיקאי קונסטנטין קרתאודורי, שהכניס את המילה לשימוש ב־1909, נתן לה מובן מעשי. ככל שהשינויים איטיים יותר, העבודה שנעשית שואפת לערך קבוע. הוא קרא לשינוי קוואזי־סטטי כשהוא איטי כל כך שההבדל מהערך הזה קטן מכדי שאפשר יהיה להבחין בו. האיור שלמעלה עושה את הבדיקה הזאת: הסתכלו על תוספת העבודה, והחליטו מה אתם מסוגלים למדוד. העמוד על [[/thermodynamics/work-and-pv-diagrams|עבודה ודיאגרמות PV]] מראה מה מחיר החיפזון כשהגז גם מחליף חום עם הסביבה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "t_{\\text{change}} \\gg t_{\\text{settle}}",
      text: {
        en: "The condition in words of time: the change takes much longer than the system needs to come to balance.",
        he: "התנאי בלשון של זמן: השינוי נמשך הרבה יותר מהזמן שהמערכת צריכה כדי להגיע לשיווי משקל.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "\\frac{\\Delta P}{P} \\approx \\gamma\\,\\frac{u}{a}",
      text: {
        en: "Pressure step made by a piston of speed u in a gas with speed of sound a, for u much smaller than a. For air and 10 m/s it is 4 %.",
        he: "מדרגת הלחץ שיוצרת בוכנה במהירות u בגז שמהירות הקול בו היא a, כש־u קטנה בהרבה מ־a. באוויר וב־⁦10 m/s⁩ זה 4%.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "t \\sim \\frac{L^{2}}{\\alpha}",
      text: {
        en: "Rough time for heat to spread through a distance L in a material at rest. α is its thermal diffusivity: 19 mm²/s for air. Twice the size takes four times as long.",
        he: "הזמן, בקירוב גס, שחום צריך כדי להתפשט למרחק L בחומר שנמצא במנוחה. α היא הדיפוזיביות התרמית: ⁦19 mm²/s⁩ באוויר. פי שניים בגודל פירושו פי ארבעה בזמן.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "how-heat-travels" },
    },
    {
      tex: "W = \\int_{V_1}^{V_2} P\\,dV",
      text: {
        en: "Work from the pressure of the gas itself. Allowed only when the gas has one pressure at every moment.",
        he: "העבודה מתוך הלחץ של הגז עצמו. מותר רק כשיש לגז לחץ אחד בכל רגע.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
  ],
  table: {
    title: { en: "How long does it take to settle?", he: "כמה זמן לוקח להתאזן?" },
    intro: {
      en: "Rough times for a disturbance to even out. The rows on sound use 347 m/s, those on heat the rule above for material at rest. Stirring or convection makes them much shorter.",
      he: "זמנים גסים עד שהפרעה מתאזנת. השורות על קול מחושבות לפי ⁦347 m/s⁩, ואלה על חום לפי הכלל שלמעלה לחומר במנוחה. ערבוב או הסעה מקצרים אותם מאוד.",
    },
    header: [
      { en: "What has to even out", he: "מה צריך להתאזן" },
      { en: "Time", he: "זמן" },
    ],
    rows: [
      [
        { en: "Pressure in a 10 cm cylinder of air", he: "הלחץ בגליל אוויר של ⁦10 cm⁩" },
        { en: "0.3 ms", he: "⁦0.3 ms⁩" },
      ],
      [
        { en: "For comparison: one stroke of an engine at 3000 turns a minute", he: "להשוואה: מהלך אחד של מנוע ב־3000 סיבובים בדקה" },
        { en: "10 ms", he: "⁦10 ms⁩" },
      ],
      [
        { en: "Pressure in a room 5 m long", he: "הלחץ בחדר באורך ⁦5 m⁩" },
        { en: "about 14 ms", he: "בערך ⁦14 ms⁩" },
      ],
      [
        { en: "Temperature across 10 cm of copper", he: "הטמפרטורה לרוחב ⁦10 cm⁩ של נחושת" },
        { en: "about 1.5 minutes", he: "בערך 1.5 דקות" },
      ],
      [
        { en: "Temperature across 10 cm of still air", he: "הטמפרטורה לרוחב ⁦10 cm⁩ של אוויר עומד" },
        { en: "about 9 minutes", he: "בערך 9 דקות" },
      ],
      [
        { en: "Temperature across 10 cm of still water", he: "הטמפרטורה לרוחב ⁦10 cm⁩ של מים עומדים" },
        { en: "about 19 hours", he: "בערך 19 שעות" },
      ],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "As slight as we please", he: "קטן כרצוננו" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] needs a difference of temperature to make heat pass, but notes that it may be supposed as slight as we please without spoiling the argument.",
        he: "[[person:sadi-carnot|סאדי קרנו]] צריך הפרש טמפרטורות כדי שחום יעבור, אבל מעיר שאפשר להניח שההפרש קטן כרצוננו בלי לפגוע בטיעון.",
      },
    },
    {
      year: "1864",
      title: { en: "A limiting case", he: "מקרה גבולי" },
      text: {
        en: "[[person:rudolf-clausius|Rudolf Clausius]] says the same of forces: the stronger must always exceed the weaker, but the excess can be made as small as one likes. He calls such changes reversible.",
        he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] אומר את אותו הדבר על כוחות: החזק חייב תמיד לעלות על החלש, אבל את העודף אפשר להקטין כרצוננו. לשינויים כאלה הוא קורא הפיכים.",
      },
    },
    {
      year: "1909",
      title: { en: "The name", he: "השם" },
      text: {
        en: "Constantin Carathéodory, putting thermodynamics on an axiomatic footing, defines a change so slow that its work cannot be told from the limit, and calls it *quasistatisch*.",
        he: "קונסטנטין קרתאודורי, שמעמיד את התרמודינמיקה על בסיס אקסיומטי, מגדיר שינוי איטי כל כך שאי אפשר להבדיל בין העבודה שלו לבין הגבול, וקורא לו *quasistatisch*.",
      },
    },
    {
      year: "1921",
      title: { en: "A better word that few use", he: "מילה טובה יותר שמעטים משתמשים בה" },
      text: {
        en: "Max Born remarks that such processes should be called quasi-static, but that one usually says reversible, because in general they can be reversed.",
        he: "מקס בורן מעיר שלתהליכים כאלה צריך לקרוא קוואזי־סטטיים, אבל שבדרך כלל אומרים הפיכים, כי באופן כללי אפשר להפוך אותם.",
      },
    },
    {
      year: "2016",
      title: { en: "The impossible process", he: "התהליך הבלתי אפשרי" },
      text: {
        en: "The philosopher John Norton argues that a process made only of states in balance contradicts itself, and that the term is best read as a property of a series of ever slower real processes.",
        he: "הפילוסוף ג׳ון נורטון טוען שתהליך שמורכב רק ממצבים של שיווי משקל סותר את עצמו, ושעדיף להבין את המונח כתכונה של סדרה של תהליכים אמיתיים, איטיים יותר ויותר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does quasi-static mean?", he: "מה פירוש קוואזי־סטטי?" },
      answer: {
        en: "As if at rest. The change is slow enough for the system to be in balance, or very nearly so, at every stage, so that it always has a definite pressure and temperature.",
        he: "כאילו במנוחה. השינוי איטי מספיק כדי שהמערכת תהיה בשיווי משקל, או קרוב מאוד אליו, בכל שלב, ולכן יש לה תמיד לחץ וטמפרטורה מוגדרים.",
      },
    },
    {
      question: { en: "What is an example of a quasi-static process?", he: "מהי דוגמה לתהליך קוואזי־סטטי?" },
      answer: {
        en: "Letting sand trickle grain by grain onto the piston of a gas cylinder. A piston in a car engine is a good approximation too, as far as the pressure is concerned: sound crosses the cylinder many times in each stroke.",
        he: "להזליף חול, גרגר אחר גרגר, על הבוכנה של גליל גז. גם בוכנה במנוע של מכונית היא קירוב טוב, מבחינת הלחץ: הקול חוצה את הגליל פעמים רבות בכל מהלך.",
      },
    },
    {
      question: { en: "Is every quasi-static process reversible?", he: "האם כל תהליך קוואזי־סטטי הוא הפיך?" },
      answer: {
        en: "No. A slow change with friction, or slow heat flow through a poor conductor between a hot and a cold body, is quasi-static but cannot be undone without leaving a trace. It works the other way round: every reversible process is quasi-static.",
        he: "לא. שינוי איטי עם חיכוך, או זרימת חום איטית דרך מוליך גרוע בין גוף חם לגוף קר, הם קוואזי־סטטיים, אבל אי אפשר לבטל אותם בלי להשאיר עקבות. ההפך הוא הנכון: כל תהליך הפיך הוא קוואזי־סטטי.",
      },
    },
    {
      question: { en: "Is free expansion quasi-static?", he: "האם התפשטות חופשית היא קוואזי־סטטית?" },
      answer: {
        en: "No. When a gas bursts into an empty vessel its pressure and density differ from place to place until it has settled. Only the first and last states can be put on a diagram. See [[term:free-expansion|free expansion]].",
        he: "לא. כשגז פורץ אל כלי ריק, הלחץ והצפיפות שלו שונים ממקום למקום עד שהוא נרגע. רק את המצב הראשון ואת האחרון אפשר לסמן בדיאגרמה. ראו [[term:free-expansion|התפשטות חופשית]].",
      },
    },
    {
      question: { en: "Is an adiabatic process always quasi-static?", he: "האם תהליך אדיאבטי הוא תמיד קוואזי־סטטי?" },
      answer: {
        en: "No. Adiabatic means only that no heat is exchanged. A slow stroke in an insulated cylinder is both; a violent one is adiabatic but not quasi-static, and the rule $PV^{\\gamma} = \\text{const}$ then fails.",
        he: "לא. אדיאבטי פירושו רק שאין חילופי חום. מהלך איטי בגליל מבודד הוא גם וגם; מהלך אלים הוא אדיאבטי אבל לא קוואזי־סטטי, ואז הכלל $PV^{\\gamma} = \\text{const}$ לא מתקיים.",
      },
    },
  ],
  related: [
    "reversible-process",
    "pv-diagram",
    "irreversible-process",
    "thermal-equilibrium",
    "adiabatic-process",
    "isothermal-process",
    "work-thermodynamic",
    "free-expansion",
  ],
  links: [
    {
      url: "https://www3.nd.edu/~powers/ame.20231/caratheodory1909.pdf",
      label: { en: "Carathéodory's paper of 1909, in German", he: "המאמר של קרתאודורי מ־1909, בגרמנית" },
      publisher: "Mathematische Annalen",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0005327",
      label: { en: "Uffink: Clausius, Planck and Carathéodory on reversible and quasi-static", he: "אופינק: קלאוזיוס, פלאנק וקרתאודורי על הפיך וקוואזי־סטטי" },
      publisher: "arXiv",
    },
    {
      url: "https://sites.pitt.edu/~jdnorton/papers/Reversible_final.pdf",
      label: { en: "Norton: The impossible process, thermodynamic reversibility", he: "נורטון: התהליך הבלתי אפשרי, הפיכות תרמודינמית" },
      publisher: "University of Pittsburgh",
    },
    {
      url: "https://www.gutenberg.org/ebooks/78610",
      label: { en: "Carnot, Reflections on the motive power of heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy",
      label: { en: "Quasi-static processes and work", he: "תהליכים קוואזי־סטטיים ועבודה" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Quasistatic_process",
      label: { en: "Quasi-static process: slow but irreversible examples", he: "תהליך קוואזי־סטטי: דוגמאות איטיות אך בלתי הפיכות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mean_piston_speed",
      label: { en: "Usual speeds of engine pistons", he: "מהירויות רגילות של בוכנות במנועים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermal_diffusivity",
      label: { en: "Thermal diffusivity of air, water and copper", he: "הדיפוזיביות התרמית של אוויר, מים ונחושת" },
      publisher: "Wikipedia",
    },
  ],
};
