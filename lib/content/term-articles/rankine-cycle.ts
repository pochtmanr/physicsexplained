import type { TermArticle } from "./types";

export const rankineCycle: TermArticle = {
  seo: {
    title: { en: "Rankine Cycle: Definition, Four Steps, TS Diagram, Examples", he: "מחזור רנקין: הגדרה, ארבעה שלבים, דיאגרמת TS ודוגמאות" },
    description: {
      en: "The Rankine cycle is how a steam power station works: pump, boiler, turbine, condenser. Follow a kilogram of water round it and see its efficiency.",
      he: "מחזור רנקין הוא הדרך שבה עובדת תחנת כוח קיטורית: משאבה, דוד, טורבינה, מעבה. עקבו אחרי קילוגרם מים סביבו וראו את הנצילות שלו.",
    },
  },
  definition: [
    {
      en: "The Rankine cycle is the ideal cycle of a steam power station. Water is pumped to a high pressure, boiled into steam, sent through a turbine that it turns, and cooled until it is water again. Then it goes back to the pump. Coal, nuclear and many solar and geothermal plants work this way.",
      he: "מחזור רנקין הוא המחזור האידאלי של תחנת כוח קיטורית. מים נשאבים ללחץ גבוה, רותחים והופכים לקיטור, עוברים בטורבינה ומסובבים אותה, ומתקררים עד שהם שוב מים. אחר כך הם חוזרים למשאבה. כך עובדות תחנות פחמיות וגרעיניות, והרבה תחנות סולאריות וגאותרמיות.",
    },
    {
      en: "Its special feature is that the [[term:working-substance|working substance]] changes between liquid and vapour. It is a large, hot, high-pressure steam that pushes the turbine, but a small volume of cold water that has to be pushed back in.",
      he: "הייחוד שלו הוא ש[[term:working-substance|חומר העבודה]] עובר בין נוזל לאדים. את הטורבינה דוחף נפח גדול של קיטור חם בלחץ גבוה, אבל בחזרה צריך לדחוף רק נפח קטן של מים קרים.",
    },
    {
      scene: "SteamPlantScene",
      caption: {
        en: "One kilogram of water on its way round a steam plant. It is a full disc as water and a ring of dots as steam. Heat comes in at the boiler and leaves at the condenser, the turbine delivers work, and the pump needs a little of it back.",
        he: "קילוגרם אחד של מים בדרכו סביב תחנת קיטור. כמים הוא דיסקה מלאה, וכקיטור טבעת של נקודות. חום נכנס בדוד ויוצא במעבה, הטורבינה מספקת עבודה, והמשאבה צריכה מעט ממנה בחזרה.",
      },
    },
    {
      en: "For a boiler at 10 MPa, steam at 500 °C and a condenser at 45 °C, each kilogram takes in 3177 kJ of heat. The turbine gets 1290 kJ of work from it, the pump uses 10 kJ, and 1896 kJ goes into the cooling water. The ideal [[term:efficiency|efficiency]] is 40.3 %.",
      he: "עם דוד ב־⁦10 MPa⁩, קיטור ב־⁦500 °C⁩ ומעבה ב־⁦45 °C⁩, כל קילוגרם קולט ⁦3177 kJ⁩ של חום. הטורבינה מפיקה ממנו ⁦1290 kJ⁩ של עבודה, המשאבה צורכת ⁦10 kJ⁩, ו־⁦1896 kJ⁩ הולכים למי הקירור. [[term:efficiency|הנצילות]] האידאלית היא ⁦40.3 %⁩.",
    },
  ],
  sections: [
    {
      title: { en: "Why boil the water?", he: "למה להרתיח את המים?" },
      blocks: [
        {
          en: "Pushing a fluid from a low pressure to a high one takes work equal to the pressure times the volume moved. A kilogram of water fills one litre and hardly shrinks, so the pump has an easy task. The same kilogram leaves the turbine as wet steam that fills about 12 cubic metres, 12 000 times as much. To press *that* back into the boiler would cost most of what the turbine gave.",
          he: "כדי לדחוף זורם מלחץ נמוך לגבוה צריך עבודה ששווה ללחץ כפול הנפח שמזיזים. קילוגרם מים ממלא ליטר אחד וכמעט אינו מתכווץ, ולכן למשאבה יש משימה קלה. אותו קילוגרם יוצא מהטורבינה כקיטור רטוב שממלא כ־12 מטרים מעוקבים, פי 12,000. לדחוס את *זה* בחזרה לדוד היה עולה את רוב מה שהטורבינה נתנה.",
        },
        {
          en: "So the plant turns the steam into water first. The price is the [[term:latent-heat-of-vaporisation|heat of condensation]], which has to be carried off by a river, the sea or a cooling tower. The clouds over a cooling tower are made of cooling water. The water of the cycle itself stays in its closed ring.",
          he: "לכן התחנה הופכת קודם את הקיטור למים. המחיר הוא [[term:latent-heat-of-vaporisation|חום העיבוי]], שנהר, הים או מגדל קירור צריכים לסלק. העננים שמעל מגדל קירור עשויים ממי הקירור. המים של המחזור עצמו נשארים בטבעת הסגורה שלהם.",
        },
      ],
    },
    {
      title: { en: "The cycle on a graph", he: "המחזור בגרף" },
      blocks: [
        {
          en: "Engineers draw the cycle with temperature upwards and [[term:entropy|entropy]] across. A dome marks the states where water and steam exist together. The water climbs its liquid side, crosses it on a level line while it boils, and may be heated further as dry steam. That is called *superheating*. An ideal turbine is a vertical line, an [[term:isentropic-process|isentropic]] expansion. The condenser is the level line at the bottom.",
          he: "מהנדסים משרטטים את המחזור עם הטמפרטורה בציר האנכי ו[[term:entropy|האנטרופיה]] בציר האופקי. כיפה מסמנת את המצבים שבהם מים וקיטור קיימים יחד. המים מטפסים לאורך צד הנוזל שלה, חוצים אותה בקו אופקי בזמן שהם רותחים, ואפשר להמשיך לחמם אותם כקיטור יבש. לזה קוראים *שיחון*. טורבינה אידאלית היא קו אנכי, התפשטות [[term:isentropic-process|איזנטרופית]]. המעבה הוא הקו האופקי שלמטה.",
        },
        {
          scene: "RankineCycleScene",
          caption: {
            en: "The Rankine cycle of one kilogram of water, on a graph of temperature against entropy. The area inside the loop is the net work. The dotted line marks the mean temperature at which the heat comes in, and that is what the efficiency depends on.",
            he: "מחזור רנקין של קילוגרם אחד של מים, בגרף של טמפרטורה מול אנטרופיה. השטח שבתוך הלולאה הוא העבודה נטו. הקו המנוקד מסמן את הטמפרטורה הממוצעת שבה נכנס החום, ובה תלויה הנצילות.",
          },
        },
        {
          en: "Between 500 °C and 45 °C a [[term:carnot-cycle|Carnot cycle]] would reach 58.9 %. The Rankine cycle reaches 40.3 %, because most of its heat comes in at 311 °C or below, while the water is still warming or boiling. The mean temperature of the heating is only 260 °C.",
          he: "בין ⁦500 °C⁩ ל־⁦45 °C⁩ [[term:carnot-cycle|מחזור קרנו]] היה מגיע ל־⁦58.9 %⁩. מחזור רנקין מגיע ל־⁦40.3 %⁩, כי רוב החום שלו נכנס ב־⁦311 °C⁩ או פחות, כשהמים עוד מתחממים או רותחים. הטמפרטורה הממוצעת של החימום היא רק ⁦260 °C⁩.",
        },
      ],
    },
    {
      title: { en: "How power stations raise the efficiency", he: "איך תחנות כוח מעלות את הנצילות" },
      blocks: [
        {
          en: "There are two ways: take the heat in hotter, or give it off colder. A higher pressure makes water boil at a higher temperature. Superheated steam raises the mean a little more and leaves fewer droplets at the end of the turbine, where they would wear the blades away.",
          he: "יש שתי דרכים: לקלוט את החום בטמפרטורה גבוהה יותר, או לפלוט אותו בנמוכה יותר. בלחץ גבוה יותר מים רותחים בטמפרטורה גבוהה יותר. קיטור משוחן מעלה עוד קצת את הממוצע, ומשאיר פחות טיפות בסוף הטורבינה, ששם היו שוחקות את הלהבים.",
        },
        {
          en: "Large plants also send the steam back to the boiler halfway through the turbine, which is called *reheating*, and warm the water on its way in with some steam from the turbine. Above the [[term:critical-point|critical point]], 22.1 MPa and 374 °C, water does not boil at all: it turns from dense to thin with no level line. Plants that work there are called *supercritical*.",
          he: "תחנות גדולות גם מחזירות את הקיטור לדוד באמצע הדרך דרך הטורבינה, מה שנקרא *חימום חוזר*, ומחממות את המים הנכנסים בעזרת מעט קיטור מהטורבינה. מעל [[term:critical-point|הנקודה הקריטית]], ⁦22.1 MPa⁩ ו־⁦374 °C⁩, מים לא רותחים כלל: הם עוברים מצפופים לדלילים בלי קו אופקי. תחנות שפועלות שם נקראות *על־קריטיות*.",
        },
        {
          en: "At the cold end the condenser matters most. Steam at 45 °C has a tenth of the pressure of the air, so the turbine can go on taking work from it long after an old steam engine would have puffed it out. With the same boiler and the steam released at 100 °C, 40.3 % falls to 33.0 %.",
          he: "בקצה הקר המעבה הוא החשוב ביותר. לקיטור ב־⁦45 °C⁩ יש עשירית מהלחץ של האוויר, ולכן הטורבינה יכולה להמשיך להפיק ממנו עבודה הרבה אחרי שמנוע קיטור ישן היה פולט אותו החוצה. עם אותו דוד, וקיטור שמשתחרר ב־⁦100 °C⁩, הנצילות יורדת מ־⁦40.3 %⁩ ל־⁦33.0 %⁩.",
        },
        {
          en: "Real plants stay a few points below the ideal of their own cycle, because turbines and pumps lose work and some heat goes up the chimney. A steam cycle can also run on the hot exhaust of a gas turbine. Such combined plants pass 60 %, as our [[/thermodynamics/engine-cycles|topic on engine cycles]] shows.",
          he: "תחנות אמיתיות נשארות כמה נקודות מתחת לאידאל של המחזור שלהן, כי טורבינות ומשאבות מפסידות עבודה וחלק מהחום יוצא בארובה. מחזור קיטור יכול לפעול גם על הפליטה החמה של טורבינת גז. תחנות משולבות כאלה עוברות את ⁦60 %⁩, כפי שמראה [[/thermodynamics/engine-cycles|העמוד על מחזורי מנוע]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\eta = \\frac{(h_3 - h_4) - (h_2 - h_1)}{h_3 - h_2}",
      text: {
        en: "The efficiency from the enthalpy h of a kilogram of water at the four corners: work of the turbine less work of the pump, over the heat of the boiler. The values come from steam tables.",
        he: "הנצילות מתוך האנתלפיה h של קילוגרם מים בארבע הפינות: עבודת הטורבינה פחות עבודת המשאבה, חלקי החום של הדוד. הערכים באים מטבלאות קיטור.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    },
    {
      tex: "w_{\\text{pump}} = h_2 - h_1 \\approx v\\,(p_2 - p_1)",
      text: {
        en: "The work of the pump for one kilogram. The volume v of a kilogram of water is about 0.001 m³, so 10 MPa costs only 10 kJ.",
        he: "עבודת המשאבה לקילוגרם אחד. הנפח v של קילוגרם מים הוא בערך ⁦0.001 m³⁩, ולכן ⁦10 MPa⁩ עולים רק ⁦10 kJ⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    },
    {
      tex: "\\eta = 1 - \\frac{T_c}{\\bar T_h}",
      text: {
        en: "The same efficiency from two temperatures in kelvin: the condenser's and the mean temperature of the heating. It is exact for an ideal cycle whose steam leaves the turbine wet.",
        he: "אותה נצילות משתי טמפרטורות בקלווין: זו של המעבה והטמפרטורה הממוצעת של החימום. היא מדויקת במחזור אידאלי שהקיטור יוצא בו מהטורבינה רטוב.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
  ],
  table: {
    title: { en: "Ideal steam cycles compared", he: "השוואה של מחזורי קיטור אידאליים" },
    intro: {
      en: "Worked out with the properties of real water, for a perfect turbine and pump. Real plants reach less; large ones use reheating and feed-water heating to win some of it back.",
      he: "מחושב עם התכונות של מים אמיתיים, לטורבינה ולמשאבה מושלמות. תחנות אמיתיות מגיעות לפחות; הגדולות משתמשות בחימום חוזר ובחימום מי ההזנה כדי להרוויח חלק מזה בחזרה.",
    },
    header: [
      { en: "Cycle", he: "המחזור" },
      { en: "Boiler", he: "הדוד" },
      { en: "Steam enters at", he: "הקיטור נכנס ב־" },
      { en: "Condenser", he: "המעבה" },
      { en: "Ideal efficiency", he: "נצילות אידאלית" },
      { en: "Carnot limit", he: "גבול קרנו" },
    ],
    rows: [
      [
        { en: "Steam plant of the figure", he: "תחנת הקיטור שבאיור" },
        "10 MPa",
        "500 °C",
        "45 °C",
        "40.3 %",
        "58.9 %",
      ],
      [
        { en: "The same, with hotter steam", he: "אותו דבר, עם קיטור חם יותר" },
        "16 MPa",
        "600 °C",
        "45 °C",
        "43.3 %",
        "63.6 %",
      ],
      [
        { en: "Nuclear plant, steam just boiled", he: "תחנה גרעינית, קיטור שרק הורתח" },
        "6.2 MPa",
        "278 °C",
        "45 °C",
        "35.6 %",
        "42.2 %",
      ],
      [
        { en: "Low pressure, steam just boiled", he: "לחץ נמוך, קיטור שרק הורתח" },
        "1 MPa",
        "180 °C",
        "45 °C",
        "26.9 %",
        "29.8 %",
      ],
      [
        { en: "Old steam engine, open exhaust", he: "מנוע קיטור ישן, פליטה פתוחה" },
        "1.2 MPa",
        "188 °C",
        "100 °C",
        "17.7 %",
        "19.1 %",
      ],
    ],
  },
  timeline: [
    {
      year: "1765",
      title: { en: "The separate condenser", he: "המעבה הנפרד" },
      text: {
        en: "[[person:james-watt|James Watt]] thinks of cooling the steam in a vessel of its own, so that the cylinder can stay hot. The condenser becomes a part of the engine.",
        he: "[[person:james-watt|ג׳יימס ואט]] חושב על קירור הקיטור בכלי משלו, כך שהגליל יוכל להישאר חם. המעבה נעשה חלק מהמנוע.",
      },
    },
    {
      year: "1859",
      title: { en: "Rankine's manual", he: "המדריך של רנקין" },
      text: {
        en: "William Rankine, professor of engineering in Glasgow, publishes *A Manual of the Steam Engine and Other Prime Movers*. His analysis of an ideal engine that runs on steam is later called the Rankine cycle.",
        he: "ויליאם רנקין, פרופסור להנדסה בגלזגו, מפרסם את *מדריך למנוע הקיטור ולמניעים ראשוניים אחרים*. הניתוח שלו של מנוע אידאלי שפועל על קיטור נקרא מאוחר יותר מחזור רנקין.",
      },
    },
    {
      year: "1884",
      title: { en: "The turbine", he: "הטורבינה" },
      text: {
        en: "Charles Parsons builds the first modern steam turbine and couples it to a dynamo. It gives 7.5 kilowatts.",
        he: "צ׳ארלס פרסונס בונה את טורבינת הקיטור המודרנית הראשונה ומחבר אותה לדינמו. היא נותנת 7.5 קילוואט.",
      },
    },
    {
      year: "1957",
      title: { en: "Above the critical point", he: "מעל הנקודה הקריטית" },
      text: {
        en: "Unit 6 of the Philo plant in Ohio starts up, the first commercial supercritical unit. It takes steam at 31 MPa and 621 °C and comes close to 40 %, when the average American plant that burned fuel reached 29.9 %.",
        he: "יחידה 6 של תחנת פילו באוהיו מתחילה לפעול, היחידה העל־קריטית המסחרית הראשונה. היא קולטת קיטור ב־⁦31 MPa⁩ וב־⁦621 °C⁩ ומתקרבת ל־⁦40 %⁩, כשתחנה אמריקאית ממוצעת ששרפה דלק הגיעה ל־⁦29.9 %⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What are the four steps of the Rankine cycle?", he: "מהם ארבעת השלבים של מחזור רנקין?" },
      answer: {
        en: "The pump raises the pressure of the water. The boiler heats it, boils it and often superheats the steam. The turbine lets the steam expand and takes work from it. The condenser cools the steam until it is water again.",
        he: "המשאבה מעלה את הלחץ של המים. הדוד מחמם אותם, מרתיח אותם ולעתים קרובות משחן את הקיטור. הטורבינה נותנת לקיטור להתפשט ומפיקה ממנו עבודה. המעבה מקרר את הקיטור עד שהוא שוב מים.",
      },
    },
    {
      question: { en: "Why is the steam condensed instead of being pumped back?", he: "למה מעבים את הקיטור ולא שואבים אותו בחזרה?" },
      answer: {
        en: "Because steam takes up thousands of times more room than water, and squeezing it back to boiler pressure would use up most of the work. Condensing it also lowers the pressure behind the turbine far below that of the air, so the steam gives more work.",
        he: "כי קיטור תופס פי אלפים יותר מקום ממים, ולדחוס אותו בחזרה ללחץ של הדוד היה בולע את רוב העבודה. העיבוי גם מוריד את הלחץ מאחורי הטורבינה הרבה מתחת ללחץ של האוויר, ולכן הקיטור נותן יותר עבודה.",
      },
    },
    {
      question: { en: "What is the difference between the Rankine and the Carnot cycle?", he: "מה ההבדל בין מחזור רנקין למחזור קרנו?" },
      answer: {
        en: "A Carnot cycle takes in all its heat at the highest temperature. The Rankine cycle takes in much of it while the water is still warming up, so its efficiency is lower. It is used all the same, because it needs only a small pump and delivers a great deal of work for each kilogram.",
        he: "מחזור קרנו קולט את כל החום שלו בטמפרטורה הגבוהה ביותר. מחזור רנקין קולט הרבה ממנו כשהמים עוד מתחממים, ולכן הנצילות שלו נמוכה יותר. ובכל זאת משתמשים בו, כי הוא צריך רק משאבה קטנה ומספק הרבה מאוד עבודה לכל קילוגרם.",
      },
    },
    {
      question: { en: "What is superheated steam?", he: "מהו קיטור משוחן?" },
      answer: {
        en: "Steam that is hotter than the boiling temperature at its pressure. It holds no droplets. Superheating raises the efficiency and keeps the end of the turbine drier.",
        he: "קיטור שחם יותר מטמפרטורת הרתיחה בלחץ שלו. אין בו טיפות. השיחון מעלה את הנצילות ושומר על סוף הטורבינה יבש יותר.",
      },
    },
    {
      question: { en: "Do nuclear power stations use the Rankine cycle?", he: "האם תחנות כוח גרעיניות משתמשות במחזור רנקין?" },
      answer: {
        en: "Yes. The reactor takes the place of the fire. In most of them the steam is at about 275 °C, cooler than in a coal plant, so the efficiency is lower: about a third of the heat becomes electricity at best.",
        he: "כן. הכור בא במקום האש. ברובן הקיטור הוא בכ־⁦275 °C⁩, קר יותר מאשר בתחנה פחמית, ולכן הנצילות נמוכה יותר: לכל היותר כשליש מהחום נעשה חשמל.",
      },
    },
  ],
  related: [
    "heat-engine",
    "working-substance",
    "carnot-cycle",
    "isentropic-process",
    "latent-heat-of-vaporisation",
    "enthalpy",
    "efficiency",
    "otto-cycle",
  ],
  links: [
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Rankine.pdf",
      label: { en: "William Rankine, his manuals and his steam cycle", he: "ויליאם רנקין, המדריכים שלו ומחזור הקיטור שלו" },
      publisher: "Dictionary of Scientific Biography",
    },
    {
      url: "https://www.asme.org/about-asme/engineering-history/landmarks/228-philo-6-steam-electric-generating-unit",
      label: { en: "Philo 6, the first commercial supercritical unit", he: "פילו 6, היחידה העל־קריטית המסחרית הראשונה" },
      publisher: "American Society of Mechanical Engineers",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rankine_cycle",
      label: { en: "Rankine cycle", he: "מחזור רנקין" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Watt_steam_engine",
      label: { en: "Watt's engine and the separate condenser", he: "המנוע של ואט והמעבה הנפרד" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Steam_turbine",
      label: { en: "Steam turbine", he: "טורבינת קיטור" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Pressurized_water_reactor",
      label: { en: "Pressurised water reactor: steam conditions", he: "כור מים בלחץ: תנאי הקיטור" },
      publisher: "Wikipedia",
    },
  ],
};
