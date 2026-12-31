import type { TermArticle } from "./types";

export const coefficientOfPerformance: TermArticle = {
  seo: {
    title: { en: "Coefficient of Performance (COP): Meaning and Values", he: "מקדם הביצועים (COP): המשמעות וערכים" },
    description: { en: "The coefficient of performance is the heat a refrigerator or heat pump moves, divided by the work it uses. What is a good COP, and why can it be above 1?", he: "מקדם הביצועים הוא החום שמקרר או משאבת חום מעבירים, חלקי העבודה שהם צורכים. מהו COP טוב, ולמה הוא יכול להיות גדול מ־1?" },
  },
  definition: [
    {
      en: "The coefficient of performance, or COP, tells how much [[term:heat|heat]] a refrigerator or a heat pump moves for the work it uses. It is the useful heat divided by the work. A machine that moves 3 joules of heat for 1 joule of electricity has a COP of 3. It is a plain number without a unit.",
      he: "מקדם הביצועים, או ⁦COP⁩, אומר כמה [[term:heat|חום]] מקרר או משאבת חום מעבירים תמורת העבודה שהם צורכים. הוא החום המועיל חלקי העבודה. למכונה שמעבירה 3 ג׳אול של חום על כל ג׳אול אחד של חשמל יש ⁦COP⁩ של 3. זהו מספר פשוט, בלי יחידה.",
    },
    {
      en: "What counts as useful depends on what the machine is for. In a [[term:refrigerator|refrigerator]] it is the heat $Q_c$ taken out of the cold space. In a [[term:heat-pump|heat pump]] it is the heat $Q_h$ delivered to the warm one. The work arrives on the warm side too, so for one and the same machine the second number is larger by exactly 1.",
      he: "מה נחשב מועיל תלוי במטרה של המכונה. ב[[term:refrigerator|מקרר]] זה החום $Q_c$ שנלקח מהחלל הקר. ב[[term:heat-pump|משאבת חום]] זה החום $Q_h$ שנמסר לחלל החם. גם העבודה מגיעה לצד החם, ולכן באותה מכונה עצמה המספר השני גדול מהראשון בדיוק ב־1.",
    },
    {
      scene: "RatingAgainstLiftScene",
      caption: { en: "The rating falls as the temperature difference grows. The dashed line is the limit for any machine, the solid line a real one. Choose a freezer or a heat pump, then change how far the heat has to be lifted.", he: "המקדם יורד כשהפרש הטמפרטורות גדל. הקו המקווקו הוא הגבול לכל מכונה, והקו הרציף הוא מכונה אמיתית. בחרו מקפיא או משאבת חום, ואחר כך שנו את הגובה שאליו צריך להרים את החום." },
    },
    {
      en: "A COP above 1 creates no energy. An [[term:efficiency|efficiency]] can never exceed 1, because it compares what comes out with everything that goes in. The COP leaves out the heat from the cold side, which is free. The work does not turn into the heat that is moved. It carries heat that was there before.",
      he: "⁦COP⁩ גדול מ־1 לא יוצר אנרגיה. [[term:efficiency|נצילות]] לעולם אינה יכולה לעבור את 1, כי היא משווה את מה שיוצא לכל מה שנכנס. ה־⁦COP⁩ לא סופר את החום מהצד הקר, שמתקבל בחינם. העבודה לא הופכת לחום שמועבר. היא נושאת חום שכבר היה שם.",
    },
  ],
  sections: [
    {
      title: { en: "The limit", he: "הגבול" },
      blocks: [
        {
          en: "The [[term:second-law-of-thermodynamics|second law]] sets a highest value, and it contains nothing but the two temperatures in kelvin. For cooling it is the cold temperature divided by the difference. A freezer at 255 K in a kitchen at 298 K has a limit of $255/43 = 5.9$, and as a heat pump it would have 6.9.",
          he: "[[term:second-law-of-thermodynamics|החוק השני]] קובע ערך מרבי, ואין בו דבר מלבד שתי הטמפרטורות בקלווין. בקירור זו הטמפרטורה הקרה חלקי ההפרש. למקפיא ב־⁦255 K⁩ במטבח ב־⁦298 K⁩ יש גבול של $255/43 = 5.9$, וכמשאבת חום היה לו גבול של 6.9.",
        },
        {
          en: "The difference in temperature matters most. Halve it, and the limit about doubles. This is why a refrigerator works better with a clean coil and some space behind it, and why a heat pump prefers a warm floor to hot radiators.",
          he: "הפרש הטמפרטורות הוא החשוב ביותר. הקטינו אותו בחצי, והגבול גדל בערך פי שניים. לכן מקרר פועל טוב יותר כשהמעבה שלו נקי ויש קצת מרווח מאחוריו, ולכן משאבת חום מעדיפה רצפה חמימה על רדיאטורים חמים.",
        },
        {
          scene: "ReverseCarnotScene",
          caption: { en: "One joule of work, for an ideal and for a real machine. The gas goes round an ideal cycle. The hatched area is heat taken from the cold side, the area inside the loop is work. The bars show the heat that arrives for one joule of work. Change the share of the limit and watch the lower bar.", he: "ג׳אול אחד של עבודה, במכונה אידאלית ובמכונה אמיתית. הגז עובר מחזור אידאלי. השטח המסומן בקווים הוא חום שנלקח מהצד הקר, והשטח שבתוך הלולאה הוא עבודה. העמודות מראות את החום שמגיע תמורת ג׳אול אחד של עבודה. שנו את החלק מהגבול ועקבו אחרי העמודה התחתונה." },
        },
        {
          en: "Real machines stay well below the limit. A freezer cycle with isobutane reaches 1.92, about a third of 5.9. Part of the loss lies in the machine: a compressor wastes work, and the valve wastes the pressure. The other part is the price of speed. Heat flows only if the fluid is colder than the freezer and warmer than the kitchen, so inside the machine the difference is 65 K instead of 43 K. [[/thermodynamics/refrigerators-and-heat-pumps|Refrigerators and heat pumps]] goes through the steps.",
          he: "מכונות אמיתיות נשארות הרבה מתחת לגבול. מחזור של מקפיא עם איזובוטאן מגיע ל־1.92, בערך שליש מ־5.9. חלק מההפסד נמצא במכונה: המדחס מבזבז עבודה, והמצערת מבזבזת את הלחץ. החלק האחר הוא מחיר המהירות. חום זורם רק אם הזורם קר מהמקפיא וחם מהמטבח, ולכן בתוך המכונה ההפרש הוא ⁦65 K⁩ במקום ⁦43 K⁩. העמוד [[/thermodynamics/refrigerators-and-heat-pumps|מקררים ומשאבות חום]] עובר על השלבים.",
        },
      ],
    },
    {
      title: { en: "COP, EER, SEER and SCOP", he: "⁦COP⁩, ⁦EER⁩, ⁦SEER⁩ ו־⁦SCOP⁩" },
      blocks: [
        {
          en: "A COP belongs to one pair of temperatures. Without them the number says little. Buyers need an average over a year, and for this there are seasonal ratings: the heat of a whole season divided by the electricity of the whole season. In Europe the seasonal value for heating is called SCOP and the one for cooling SEER.",
          he: "⁦COP⁩ שייך לזוג אחד של טמפרטורות. בלעדיהן המספר אומר מעט. קונים צריכים ממוצע של שנה, ולשם כך יש מקדמים עונתיים: החום של עונה שלמה חלקי החשמל של העונה כולה. באירופה המקדם העונתי לחימום נקרא ⁦SCOP⁩, והמקדם לקירור נקרא ⁦SEER⁩.",
        },
        {
          en: "American labels use the same idea with other units. The EER is the cooling in British thermal units divided by the electricity in watt-hours, so it equals 3.412 times the COP. A COP of 3.5 is an EER of 11.9. The American SEER is the seasonal version. The European SEER is a plain ratio, so the two cannot be compared directly.",
          he: "בתוויות אמריקניות משתמשים באותו רעיון ביחידות אחרות. ה־⁦EER⁩ הוא הקירור ביחידות חום בריטיות (⁦BTU⁩) חלקי החשמל בוואט־שעות, ולכן הוא שווה ל־⁦COP⁩ כפול 3.412. ⁦COP⁩ של 3.5 הוא ⁦EER⁩ של 11.9. ה־⁦SEER⁩ האמריקני הוא הגרסה העונתית. ה־⁦SEER⁩ האירופי הוא יחס פשוט, ולכן אי אפשר להשוות ישירות בין השניים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathrm{COP}_{\\text{fridge}} = \\frac{Q_c}{W} \\le \\frac{T_c}{T_h - T_c}",
      text: { en: "For cooling: heat removed from the cold side divided by the work, and its limit. Temperatures in kelvin.", he: "בקירור: החום שהוצא מהצד הקר חלקי העבודה, והגבול שלו. הטמפרטורות בקלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\mathrm{COP}_{\\text{pump}} = \\frac{Q_h}{W} \\le \\frac{T_h}{T_h - T_c}",
      text: { en: "For heating: heat delivered to the warm side divided by the work, and its limit.", he: "בחימום: החום שנמסר לצד החם חלקי העבודה, והגבול שלו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\mathrm{COP}_{\\text{pump}} = \\mathrm{COP}_{\\text{fridge}} + 1",
      text: { en: "The same machine, rated for its warm side and for its cold side. It follows from the first law alone.", he: "אותה מכונה, פעם לפי הצד החם שלה ופעם לפי הצד הקר. הקשר נובע מהחוק הראשון לבדו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    },
    {
      tex: "\\mathrm{EER} = 3.412\\,\\mathrm{COP}_{\\text{fridge}}",
      text: { en: "The American rating in BTU per watt-hour. One watt-hour is 3.412 BTU.", he: "המקדם האמריקני ב־⁦BTU⁩ לוואט־שעה. וואט־שעה אחד הוא ⁦3.412 BTU⁩." },
    },
  ],
  table: {
    title: { en: "COP values and their limits", he: "ערכי ⁦COP⁩ והגבולות שלהם" },
    intro: { en: "The first row counts cooling, all others heating. The Zürich values were measured on the building's own machines; the first is an average over a winter with all pumps included.", he: "השורה הראשונה סופרת קירור, וכל האחרות חימום. הערכים של ציריך נמדדו במכונות של הבניין עצמו; הראשון הוא ממוצע של חורף, כולל כל המשאבות." },
    header: [{ en: "Machine", he: "המכונה" }, { en: "From", he: "מ־" }, { en: "To", he: "ל־" }, { en: "COP", he: "⁦COP⁩" }, { en: "Limit", he: "הגבול" }],
    rows: [
      [{ en: "Freezer, model with isobutane", he: "מקפיא, מודל עם איזובוטאן" }, "−18 °C", "25 °C", "1.9", "5.9"],
      [{ en: "Electric heater", he: "תנור חשמלי" }, "—", "—", "1", "1"],
      [{ en: "Heat pump, outdoor air, radiators", he: "משאבת חום, אוויר החוץ, רדיאטורים" }, "0 °C", "55 °C", "2.6", "6.0"],
      [{ en: "Heat pump, outdoor air, floor heating", he: "משאבת חום, אוויר החוץ, חימום תת־רצפתי" }, "0 °C", "35 °C", "3.5", "8.8"],
      [{ en: "Heat pump, soil, floor heating", he: "משאבת חום, קרקע, חימום תת־רצפתי" }, "10 °C", "35 °C", "5.1", "12.3"],
      [{ en: "Zürich town hall, 1938", he: "בית העירייה של ציריך, 1938" }, "7 °C", "60 °C", "2.2", "6.3"],
      [{ en: "Zürich town hall, 2001", he: "בית העירייה של ציריך, 2001" }, "3.5 °C", "55 °C", "3.3", "6.4"],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "A bound on engines", he: "חסם על מנועים" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] argues that the work of an ideal engine depends only on the two temperatures, and that such an engine can be run backwards.", he: "[[person:sadi-carnot|סאדי קרנו]] טוען שהעבודה של מנוע אידאלי תלויה רק בשתי הטמפרטורות, ושמנוע כזה יכול לפעול לאחור." },
    },
    {
      year: "1852",
      title: { en: "Heating with less fuel", he: "לחמם בפחות דלק" },
      text: { en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], shows that a reversed engine would deliver more heat to a room than the fuel would give by burning there.", he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], מראה שמנוע הפוך היה מספק לחדר יותר חום ממה שהדלק היה נותן אילו נשרף בתוכו." },
    },
    {
      year: { en: "1887 and 1890", he: "1887 ו־1890" },
      title: { en: "The Munich trials", he: "הניסויים של מינכן" },
      text: { en: "The Polytechnic Society of Munich publishes tests of working refrigerating machines, led by Moritz Schröter. In between it builds a testing station and invites makers to send their machines.", he: "האגודה הפוליטכנית של מינכן מפרסמת מבחנים של מכונות קירור פועלות, בהנהגת מוריץ שרטר. בין שני הפרסומים היא בונה תחנת בדיקה ומזמינה יצרנים לשלוח את המכונות שלהם." },
    },
    {
      year: "1908",
      title: { en: "In a textbook", he: "בספר לימוד" },
      text: { en: "James Alfred Ewing's book on mechanical refrigeration defines the coefficient of performance as the heat extracted divided by the work, and calculates its highest value.", he: "ספרו של ג׳יימס אלפרד יואינג על קירור מכני מגדיר את מקדם הביצועים כחום שמוצא חלקי העבודה, ומחשב את הערך הגדול ביותר שלו." },
    },
    {
      year: { en: "1938 to 1939", he: "1938 עד 1939" },
      title: { en: "Measured over a winter", he: "נמדד לאורך חורף" },
      text: { en: "The heat pump of Zürich town hall delivers 2.16 units of heat for each unit of electricity, averaged over the season.", he: "משאבת החום של בית העירייה של ציריך מספקת 2.16 יחידות חום על כל יחידת חשמל, בממוצע של העונה." },
    },
  ],
  questions: [
    {
      question: { en: "What is a good COP?", he: "מהו COP טוב?" },
      answer: { en: "It depends on the temperatures. For heating a house from outdoor air at 0 °C, tested machines reach about 3.5 with water at 35 °C and 2.6 with water at 55 °C. The household freezer above reaches 1.9.", he: "זה תלוי בטמפרטורות. בחימום בית מאוויר חוץ ב־⁦0 °C⁩, מכונות שנבדקו מגיעות בערך ל־3.5 עם מים ב־⁦35 °C⁩ ול־2.6 עם מים ב־⁦55 °C⁩. המקפיא הביתי שלמעלה מגיע ל־1.9." },
    },
    {
      question: { en: "Can the COP be greater than 1?", he: "האם COP יכול להיות גדול מ־1?" },
      answer: { en: "Yes, and for a heat pump it always is. The machine moves heat and does not make it from the work, so no energy is created.", he: "כן, ובמשאבת חום הוא תמיד כזה. המכונה מעבירה חום ולא מייצרת אותו מהעבודה, ולכן לא נוצרת אנרגיה." },
    },
    {
      question: { en: "Can the COP be less than 1?", he: "האם COP יכול להיות קטן מ־1?" },
      answer: { en: "For cooling, yes. When the cold side is very cold, a joule removed costs more than a joule of work. With liquid nitrogen at 77 K and a room at 25 °C, even the limit is only 0.35.", he: "בקירור, כן. כשהצד הקר קר מאוד, ג׳אול שמוציאים עולה יותר מג׳אול של עבודה. בחנקן נוזלי ב־⁦77 K⁩ ובחדר ב־⁦25 °C⁩, אפילו הגבול הוא רק 0.35." },
    },
    {
      question: { en: "What is the difference between COP and efficiency?", he: "מה ההבדל בין COP לנצילות?" },
      answer: { en: "Efficiency is useful energy divided by all the energy that goes in, so it is at most 1. The COP divides by the work only and leaves out the heat taken from the cold side.", he: "נצילות היא האנרגיה המועילה חלקי כל האנרגיה שנכנסת, ולכן היא לכל היותר 1. ב־⁦COP⁩ מחלקים רק בעבודה, ולא סופרים את החום שנלקח מהצד הקר." },
    },
    {
      question: { en: "How do I convert EER to COP?", he: "איך ממירים EER ל־COP?" },
      answer: { en: "Divide by 3.412. An EER of 12 is a COP of 3.5.", he: "מחלקים ב־3.412. ⁦EER⁩ של 12 הוא ⁦COP⁩ של 3.5." },
    },
  ],
  related: ["heat-pump", "refrigerator", "reverse-carnot-cycle", "efficiency", "carnot-efficiency", "vapour-compression-cycle", "second-law-of-thermodynamics"],
  links: [
    {
      url: "https://archive.org/details/mechanicalproduc00ewinuoft",
      label: { en: "The Mechanical Production of Cold (Ewing, first edition 1908)", he: "הייצור המכני של קור (יואינג, מהדורה ראשונה 1908), באנגלית" },
      publisher: "Internet Archive",
    },
    {
      url: "https://www.zogg-engineering.ch/publi/historyhp.pdf",
      label: { en: "History of heat pumps: Swiss contributions and international milestones (Zogg, 2008)", he: "ההיסטוריה של משאבות החום: תרומות שווייצריות ואבני דרך בעולם (צוג, 2008), באנגלית" },
      publisher: "Swiss Federal Office of Energy",
    },
    {
      url: "https://doi.org/10.1038/s41597-019-0199-y",
      label: { en: "Time series of heat demand and heat pump efficiency: fits to test data (Ruhnau, Hirth and Praktiknjo, 2019)", he: "סדרות זמן של הצורך בחום ושל יעילות משאבות חום: התאמות לנתוני בדיקה (רוהנאו, הירט ופרקטיקניו, 2019), באנגלית" },
      publisher: "Scientific Data",
    },
    {
      url: "https://en.wikipedia.org/wiki/Coefficient_of_performance",
      label: { en: "Coefficient of performance", he: "מקדם הביצועים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Seasonal_energy_efficiency_ratio",
      label: { en: "EER and SEER, with the conversion to COP", he: "⁦EER⁩ ו־⁦SEER⁩, עם ההמרה ל־⁦COP⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.coolprop.org/",
      label: { en: "CoolProp, the program behind the isobutane figures", he: "⁦CoolProp⁩, התוכנה שממנה באים המספרים של האיזובוטאן" },
      publisher: "CoolProp",
    },
  ],
};
