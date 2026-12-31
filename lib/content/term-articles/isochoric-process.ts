import type { TermArticle } from "./types";

export const isochoricProcess: TermArticle = {
  seo: {
    title: { en: "Isochoric Process: Constant Volume, Zero Work, Examples", he: "תהליך איזוכורי: נפח קבוע, אפס עבודה, דוגמאות" },
    description: {
      en: "In an isochoric process the volume is constant, so a gas does no work and all the heat becomes internal energy. Formulas, a jar to heat, and a table.",
      he: "בתהליך איזוכורי הנפח קבוע, ולכן הגז אינו עושה עבודה וכל החום נעשה אנרגיה פנימית. עם נוסחאות, צנצנת שאפשר לחמם באיור וטבלת לחצים.",
    },
  },
  definition: [
    {
      en: "An isochoric process is a change during which the volume stays the same. Nothing is pushed out of the way, so no work of expansion is done, and all the [[term:heat|heat]] that goes in stays inside as [[term:internal-energy|internal energy]].",
      he: "תהליך איזוכורי הוא שינוי שבמהלכו הנפח נשאר קבוע. שום דבר אינו נדחק הצידה, ולכן לא נעשית עבודת התפשטות, וכל [[term:heat|החום]] שנכנס נשאר בפנים כ[[term:internal-energy|אנרגיה פנימית]].",
    },
    {
      en: "Heating a gas in a closed, rigid vessel is the standard case. The gas would like to expand and cannot, so its pressure climbs. The name comes from the Greek *isos*, equal, and *khôros*, space. The same thing is also called an isovolumetric, isometric or constant-volume process.",
      he: "חימום של גז בכלי סגור וקשיח הוא המקרה הרגיל. הגז היה מתפשט אילו יכול, והוא אינו יכול, ולכן הלחץ שלו מטפס. השם בא מהמילים היווניות *isos*, שווה, ו־*khôros*, מרחב. לאותו דבר קוראים גם תהליך איזוולומטרי, איזומטרי או תהליך בנפח קבוע.",
    },
    {
      scene: "ClosedJarScene",
      caption: {
        en: "Air shut in a one-litre jar, then heated or cooled. The volume is fixed, so the pressure follows the temperature along a straight line that points to zero kelvin. Above the pressure of the room the air pushes the lid out; below it the room pushes the lid in.",
        he: "אוויר שסגרו בצנצנת של ליטר אחד, ואז חיממו או קיררו. הנפח קבוע, ולכן הלחץ הולך אחרי הטמפרטורה לאורך קו ישר שמצביע אל אפס קלווין. מעל הלחץ של החדר האוויר דוחף את המכסה החוצה; מתחתיו החדר דוחף את המכסה פנימה.",
      },
    },
    {
      en: "Close an empty jar at 20 °C and put it in an oven at 200 °C. The air in it takes in only 156 J of heat, but its pressure rises from 101 to 164 kPa. On a lid 8 cm across that is a push of 311 N, about the weight of 32 kg. The other direction is familiar from the kitchen: a jar closed hot and left to cool holds its lid down, because the pressure inside falls below that of the room.",
      he: "סגרו צנצנת ריקה ב־⁦20 °C⁩ והכניסו אותה לתנור של ⁦200 °C⁩. האוויר שבתוכה קולט רק ⁦156 J⁩ של חום, אבל הלחץ שלו עולה מ־101 ל־⁦164 kPa⁩. על מכסה ברוחב ⁦8 cm⁩ זו דחיפה של ⁦311 N⁩, בערך המשקל של ⁦32 kg⁩. הכיוון ההפוך מוכר מהמטבח: צנצנת שנסגרה חמה והתקררה מחזיקה את המכסה שלה צמוד, כי הלחץ בפנים יורד מתחת ללחץ של החדר.",
    },
  ],
  sections: [
    {
      title: { en: "Why no work is done", he: "למה לא נעשית עבודה" },
      blocks: [
        {
          en: "Work is a force times the distance through which it moves something. The gas presses on the walls all the time, and harder as it gets hotter, but the walls stay where they are. With no distance there is no work. In the language of the [[term:pv-diagram|PV diagram]], an isochoric path is a vertical line: it has height but no width, so there is no area under it.",
          he: "עבודה היא כוח כפול המרחק שלאורכו הוא מזיז משהו. הגז לוחץ על הדפנות כל הזמן, וחזק יותר ככל שהוא מתחמם, אבל הדפנות נשארות במקומן. בלי מרחק אין עבודה. בשפה של [[term:pv-diagram|דיאגרמת PV]], מסלול איזוכורי הוא קו אנכי: יש לו גובה אבל אין לו רוחב, ולכן אין מתחתיו שטח.",
        },
        {
          en: "The [[term:first-law-of-thermodynamics|first law]], $\\Delta U = Q - W$, then loses a term and becomes $\\Delta U = Q$. This makes constant volume the cleanest way to find out how much energy a substance stores: measure the heat, and you have the change of internal energy. The heat needed per mole and kelvin under this condition is $C_V$, the smaller of the [[term:cv-cp|two heat capacities of a gas]].",
          he: "[[term:first-law-of-thermodynamics|החוק הראשון]], $\\Delta U = Q - W$, מאבד אז איבר ונעשה $\\Delta U = Q$. לכן נפח קבוע הוא הדרך הנקייה ביותר לגלות כמה אנרגיה אוגר חומר: מדדו את החום, וזה שינוי האנרגיה הפנימית. החום שדרוש בתנאי הזה למול ולקלווין הוא $C_V$, הקטן מבין [[term:cv-cp|שני קיבולי החום של גז]].",
        },
        {
          en: "One caution. Constant volume rules out the work of expansion, not every kind of work. A paddle turning inside a rigid vessel, or a current through a resistor in it, does work on the contents without changing the volume. In textbooks *isochoric* nearly always means that nothing of the sort is going on.",
          he: "הסתייגות אחת. נפח קבוע שולל את עבודת ההתפשטות, לא כל סוג של עבודה. בוחש שמסתובב בתוך כלי קשיח, או זרם שעובר בנגד שבתוכו, עושה עבודה על התוכן בלי לשנות את הנפח. בספרי לימוד *איזוכורי* אומר כמעט תמיד ששום דבר כזה אינו קורה.",
        },
      ],
    },
    {
      title: { en: "Pressure follows temperature", he: "הלחץ הולך אחרי הטמפרטורה" },
      blocks: [
        {
          en: "For an ideal gas $PV = nRT$. With $V$ and $n$ fixed, the pressure is proportional to the temperature in [[term:kelvin-scale|kelvin]]. Going from 100 to 200 °C does not double the pressure, because in kelvin the step is from 373 to 473, an increase of 27 %. To double the pressure of air that starts at 20 °C you must take it to 313 °C.",
          he: "בגז אידאלי $PV = nRT$. כש־$V$ ו־$n$ קבועים, הלחץ פרופורציוני לטמפרטורה ב[[term:kelvin-scale|קלווין]]. מעבר מ־100 ל־⁦200 °C⁩ אינו מכפיל את הלחץ, כי בקלווין הצעד הוא מ־373 ל־473, עלייה של ⁦27 %⁩. כדי להכפיל את הלחץ של אוויר שמתחיל ב־⁦20 °C⁩ צריך להביא אותו ל־⁦313 °C⁩.",
        },
        {
          en: "Around the year 1700 [[person:guillaume-amontons|Guillaume Amontons]] found that the pressure of trapped air grows by about a third between cold and boiling water, and concluded that at some lowest temperature it would vanish. The line in the figure points there. Constant volume was in this way one of the first roads to [[term:absolute-zero|absolute zero]], and gas thermometers still use it: a bulb of fixed volume, and a gauge that reads its pressure.",
          he: "בסביבות שנת 1700 מצא [[person:guillaume-amontons|גיום אמונטון]] שהלחץ של אוויר כלוא גדל בערך בשליש בין מים קרים למים רותחים, והסיק שבטמפרטורה נמוכה ביותר כלשהי הוא ייעלם. הקו שבאיור מצביע לשם. כך היה הנפח הקבוע אחת הדרכים הראשונות אל [[term:absolute-zero|האפס המוחלט]], ומדי־חום גז עדיין משתמשים בו: גולה בנפח קבוע, ומד שקורא את הלחץ שבה.",
        },
        {
          en: "A car tyre keeps nearly the same volume, so it behaves in the same way. Filled to 2.2 bar above the air outside at 20 °C, it holds air at 3.2 bar in all, and loses about 0.011 bar for each degree of cooling. A night that is 20 degrees colder costs it 0.2 bar with no leak at all.",
          he: "צמיג של מכונית שומר כמעט על אותו נפח, ולכן הוא מתנהג באותה דרך. כשהוא מנופח ל־⁦2.2 bar⁩ מעל האוויר שבחוץ ב־⁦20 °C⁩, יש בו אוויר ב־⁦3.2 bar⁩ בסך הכול, והוא מאבד בערך ⁦0.011 bar⁩ על כל מעלה של התקררות. לילה שקר ב־20 מעלות עולה לו ⁦0.2 bar⁩ בלי שום דליפה.",
        },
      ],
    },
    {
      title: { en: "Isochoric steps in a cycle", he: "שלבים איזוכוריים במחזור" },
      blocks: [
        {
          en: "A vertical step does no work, but an engine cannot do without something like it. To gain work from a loop, the gas must expand at a high pressure and be compressed again at a lower one. A step at constant volume is the simplest way to move between the two pressures.",
          he: "שלב אנכי אינו עושה עבודה, אבל מנוע אינו יכול להסתדר בלי משהו כזה. כדי להרוויח עבודה מלולאה הגז צריך להתפשט בלחץ גבוה ולהידחס שוב בלחץ נמוך יותר. שלב בנפח קבוע הוא הדרך הפשוטה ביותר לעבור בין שני הלחצים.",
        },
        {
          scene: "CycleWorkScene",
          caption: {
            en: "A loop with two steps at constant volume. On the two vertical legs heat goes in or out and no work is done. The work is done on the horizontal legs, and the vertical ones make sure that the way back is at a lower pressure than the way out.",
            he: "לולאה עם שני שלבים בנפח קבוע. בשני הקטעים האנכיים חום נכנס או יוצא ולא נעשית עבודה. העבודה נעשית בקטעים האופקיים, והאנכיים דואגים שהדרך חזרה תהיה בלחץ נמוך יותר מהדרך החוצה.",
          },
        },
        {
          en: "On one vertical leg of this loop, at 10 litres, the gas takes in 2245 J. On the other, at 25 litres, it gives out 5612 J. Both are changes of internal energy and nothing else. The same pressure step costs more heat in the larger volume because more temperature is involved: $U$ depends on the product $PV$.",
          he: "בקטע אנכי אחד של הלולאה הזאת, ב־10 ליטר, הגז קולט ⁦2245 J⁩. בקטע האנכי האחר, ב־25 ליטר, הוא פולט ⁦5612 J⁩. שניהם שינויים באנרגיה הפנימית ולא שום דבר אחר. אותו צעד בלחץ עולה יותר חום בנפח הגדול יותר, כי שינוי הטמפרטורה בו גדול יותר: $U$ תלויה במכפלה $PV$.",
        },
        {
          en: "The ideal form of the [[/thermodynamics/engine-cycles|petrol engine]], the [[term:otto-cycle|Otto cycle]], has two such steps. The spark is set off when the piston is at the end of its stroke and hardly moving, and the charge burns so quickly that the volume is taken as constant. The pressure shoots up, and then drives the piston. In a real engine the burning takes a little time, so the step leans over. The page on [[/thermodynamics/work-and-pv-diagrams|work and PV diagrams]] shows how the area of a loop gives its work.",
          he: "בצורה האידאלית של [[/thermodynamics/engine-cycles|מנוע הבנזין]], [[term:otto-cycle|מחזור אוטו]], יש שני שלבים כאלה. הניצוץ ניתן כשהבוכנה בקצה המהלך שלה וכמעט אינה זזה, והתערובת בוערת מהר כל כך שמתייחסים לנפח כקבוע. הלחץ מזנק, ואז דוחף את הבוכנה. במנוע אמיתי הבעירה אורכת מעט זמן, ולכן השלב נוטה הצידה. העמוד על [[/thermodynamics/work-and-pv-diagrams|עבודה ודיאגרמות PV]] מראה איך השטח של לולאה נותן את העבודה שלה.",
        },
      ],
    },
    {
      title: { en: "Measuring at constant volume, and a danger", he: "מדידה בנפח קבוע, וסכנה אחת" },
      blocks: [
        {
          en: "The energy content of fuels and food is found at constant volume. In a bomb calorimeter the sample burns in oxygen inside a strong steel vessel that stands in water. The steel does not give, no work is done, and the warming of the water shows the change of internal energy directly. Heats measured in the open are different: they include work against the air and give the change of [[term:enthalpy|enthalpy]].",
          he: "את תכולת האנרגיה של דלקים ושל מזון מוצאים בנפח קבוע. בקלורימטר פצצה הדגימה נשרפת בחמצן בתוך כלי פלדה חזק שעומד במים. הפלדה אינה נכנעת, לא נעשית עבודה, וההתחממות של המים מראה ישירות את שינוי האנרגיה הפנימית. כמויות חום שנמדדות באוויר הפתוח שונות: הן כוללות עבודה כנגד האוויר ונותנות את שינוי [[term:enthalpy|האנתלפיה]].",
        },
        {
          en: "A liquid at constant volume is a far greater hazard than a gas. Water at 20 °C that fills a rigid vessel completely gains about 4.5 atmospheres for every degree, because it wants to expand and can hardly be compressed. This is why vessels for liquids are not filled to the top. The transport rules for aerosol cans in the United States, for example, demand that the liquid must not fill the can even at 54 °C.",
          he: "נוזל בנפח קבוע מסוכן הרבה יותר מגז. במים ב־⁦20 °C⁩ שממלאים כלי קשיח עד הסוף הלחץ עולה בערך ב־4.5 אטמוספרות על כל מעלה, כי הם נוטים להתפשט וכמעט אי אפשר לדחוס אותם. לכן לא ממלאים כלים של נוזלים עד למעלה. תקנות ההובלה של מכלי תרסיס בארצות הברית, למשל, דורשות שהנוזל לא ימלא את המכל אפילו ב־⁦54 °C⁩.",
        },
        {
          en: "You can hold the volume of a gas fixed and heat it in the [[/play/gas-lab|Gas Lab]], and compare the pressure gauge with the line in the figure above.",
          he: "ב[[/play/gas-lab|מעבדת הגז]] אפשר להחזיק את נפח הגז קבוע, לחמם אותו ולהשוות את מד הלחץ לקו שבאיור למעלה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "V = \\text{const} \\;\\Longrightarrow\\; W = \\int P\\,dV = 0",
      text: {
        en: "No change of volume, no work of expansion, however large the pressure becomes.",
        he: "בלי שינוי בנפח אין עבודת התפשטות, גדול ככל שיהיה הלחץ.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "Q = \\Delta U",
      text: {
        en: "The first law at constant volume. Every joule of heat that goes in becomes internal energy.",
        he: "החוק הראשון בנפח קבוע. כל ג׳אול של חום שנכנס נעשה אנרגיה פנימית.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "Q = n\\,C_V\\,\\Delta T",
      text: {
        en: "Heat for a temperature change ΔT. C_V is the molar heat capacity at constant volume, 12.5 J/(mol·K) for helium and 20.8 for air near room temperature.",
        he: "החום לשינוי טמפרטורה ΔT. ‏⁦C_V⁩ הוא קיבול החום המולרי בנפח קבוע, ⁦12.5 J/(mol·K)⁩ להליום ו־20.8 לאוויר ליד טמפרטורת החדר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "\\frac{P_1}{T_1} = \\frac{P_2}{T_2}",
      text: {
        en: "Pressure and temperature of a fixed amount of ideal gas in a rigid vessel. T must be in kelvin and P is the full pressure, not the reading of a tyre gauge, which leaves out the pressure of the air.",
        he: "הלחץ והטמפרטורה של כמות קבועה של גז אידאלי בכלי קשיח. T חייבת להיות בקלווין, ו־P הוא הלחץ המלא ולא הקריאה של מד לחץ לצמיגים, שאינה כוללת את לחץ האוויר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
  ],
  table: {
    title: { en: "Air closed in at 20 °C: pressure at other temperatures", he: "אוויר שנסגר ב־⁦20 °C⁩: הלחץ בטמפרטורות אחרות" },
    intro: {
      en: "Worked out for dry air shut into a rigid vessel at one atmosphere, 101.3 kPa. The last column is the net push on a wall or lid of 100 cm², a square 10 cm by 10 cm. A minus sign means that the air outside pushes harder.",
      he: "מחושב לאוויר יבש שנסגר בכלי קשיח באטמוספרה אחת, ⁦101.3 kPa⁩. העמודה האחרונה היא הדחיפה נטו על דופן או מכסה של ⁦100 cm²⁩, ריבוע של ⁦10 cm⁩ על ⁦10 cm⁩. סימן מינוס פירושו שהאוויר שבחוץ דוחף חזק יותר.",
    },
    header: [
      { en: "Where", he: "היכן" },
      { en: "Temperature", he: "טמפרטורה" },
      { en: "Pressure inside", he: "הלחץ בפנים" },
      { en: "Net push on 100 cm²", he: "דחיפה נטו על ⁦100 cm²⁩" },
    ],
    rows: [
      [{ en: "In a freezer", he: "במקפיא" }, "−18 °C", "88.2 kPa", "−131 N"],
      [{ en: "In a refrigerator", he: "במקרר" }, "4 °C", "95.8 kPa", "−55 N"],
      [{ en: "In a car in the sun", he: "במכונית בשמש" }, "60 °C", "115.2 kPa", "138 N"],
      [{ en: "In boiling water", he: "במים רותחים" }, "100 °C", "129.0 kPa", "277 N"],
      [{ en: "In a hot oven", he: "בתנור חם" }, "200 °C", "163.5 kPa", "622 N"],
      [{ en: "In a fire", he: "באש" }, "600 °C", "301.8 kPa", "2005 N"],
    ],
  },
  timeline: [
    {
      year: { en: "About 1702", he: "בערך 1702" },
      title: { en: "The pressure of trapped air", he: "הלחץ של אוויר כלוא" },
      text: {
        en: "[[person:guillaume-amontons|Guillaume Amontons]] in Paris writes about a thermometer that reads the pressure of enclosed air. He finds a rise of about a third from cold to boiling water and reasons that extreme cold would leave no pressure at all.",
        he: "[[person:guillaume-amontons|גיום אמונטון]] בפריז כותב על מד־חום שקורא את הלחץ של אוויר סגור. הוא מוצא עלייה של שליש בערך ממים קרים למים רותחים, ומסיק שקור קיצוני לא היה משאיר לחץ כלל.",
      },
    },
    {
      year: "1873",
      title: { en: "The isometric line", he: "הקו האיזומטרי" },
      text: {
        en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] compares diagrams for fluids and notes that no work is done along a line of constant volume, which he calls an *isometric*.",
        he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] משווה דיאגרמות לזורמים ומציין שלא נעשית עבודה לאורך קו של נפח קבוע, שהוא קורא לו *isometric*.",
      },
    },
    {
      year: "1876",
      title: { en: "Otto's engine", he: "המנוע של אוטו" },
      text: {
        en: "[[person:nikolaus-otto|Nikolaus Otto's]] firm brings out the four-stroke engine that compresses its charge before lighting it. The ideal cycle named after him takes in its heat at constant volume.",
        he: "החברה של [[person:nikolaus-otto|ניקולאוס אוטו]] מוציאה את מנוע ארבע הפעימות, שדוחס את התערובת לפני ההצתה. המחזור האידאלי שנקרא על שמו קולט את החום שלו בנפח קבוע.",
      },
    },
    {
      year: "1881",
      title: { en: "The bomb calorimeter", he: "קלורימטר הפצצה" },
      text: {
        en: "Marcellin Berthelot introduces a steel vessel filled with oxygen at high pressure, in which substances burn completely at constant volume.",
        he: "מרסלן ברטלו מציג כלי פלדה מלא חמצן בלחץ גבוה, שבו חומרים נשרפים עד הסוף בנפח קבוע.",
      },
    },
    {
      year: "1888",
      title: { en: "Weighing the heat of a gas", he: "לשקול את החום של גז" },
      text: {
        en: "John Joly in Dublin reports measurements of the heat capacity of gases at constant volume. He hangs a copper sphere filled with compressed gas in steam and weighs the water that condenses on it.",
        he: "ג׳ון ג׳ולי בדבלין מדווח על מדידות של קיבול החום של גזים בנפח קבוע. הוא תולה בתוך קיטור כדור נחושת מלא גז דחוס, ושוקל את המים שמתעבים עליו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Why is the work zero in an isochoric process?", he: "למה העבודה בתהליך איזוכורי היא אפס?" },
      answer: {
        en: "Work of expansion needs a wall that moves. At constant volume nothing moves, so the pressure, however high, does no work. On a PV diagram the path is a vertical line with no area under it.",
        he: "עבודת התפשטות דורשת דופן שזזה. בנפח קבוע שום דבר אינו זז, ולכן הלחץ, גבוה ככל שיהיה, אינו עושה עבודה. בדיאגרמת PV המסלול הוא קו אנכי בלי שטח מתחתיו.",
      },
    },
    {
      question: { en: "What is an example of an isochoric process?", he: "מהי דוגמה לתהליך איזוכורי?" },
      answer: {
        en: "Heating air in a closed, rigid jar. Others are the burning of a sample in a bomb calorimeter, the change of a tyre's pressure with the weather, and, as an idealisation, the burning of the charge in a petrol engine.",
        he: "חימום אוויר בצנצנת סגורה וקשיחה. דוגמאות נוספות הן שרפה של דגימה בקלורימטר פצצה, השינוי של לחץ הצמיגים עם מזג האוויר, וכאידאליזציה גם הבעירה של התערובת במנוע בנזין.",
      },
    },
    {
      question: { en: "Is an isochoric process the same as an isometric or isovolumetric one?", he: "האם תהליך איזוכורי הוא אותו דבר כמו תהליך איזומטרי או איזוולומטרי?" },
      answer: {
        en: "Yes. All three words mean constant volume. *Isochoric* is the most common in physics, *isometric* is the older word used by Gibbs, and *isovolumetric* is the plainest.",
        he: "כן. שלוש המילים אומרות נפח קבוע. *איזוכורי* היא הנפוצה ביותר בפיזיקה, *איזומטרי* היא המילה הישנה יותר, שבה השתמש גיבס, ו*איזוולומטרי* היא הברורה ביותר.",
      },
    },
    {
      question: { en: "Does the temperature change in an isochoric process?", he: "האם הטמפרטורה משתנה בתהליך איזוכורי?" },
      answer: {
        en: "In a gas that is heated or cooled, yes. With no work done, all the heat goes into internal energy, and the temperature changes by $\\Delta T = Q/(nC_V)$. The pressure changes in the same proportion as the temperature in kelvin.",
        he: "בגז שמחממים או מקררים, כן. לא נעשית עבודה, ולכן כל החום הולך לאנרגיה הפנימית, והטמפרטורה משתנה ב־$\\Delta T = Q/(nC_V)$. הלחץ משתנה באותו יחס כמו הטמפרטורה בקלווין.",
      },
    },
    {
      question: { en: "Why does a gas need less heat at constant volume than at constant pressure?", he: "למה גז צריך פחות חום בנפח קבוע מאשר בלחץ קבוע?" },
      answer: {
        en: "Because none of the heat is spent on work. In a rigid vessel 20.8 J warm a mole of air by one kelvin. Under a free piston it takes 29.1 J, and the extra 8.3 J push the surroundings back.",
        he: "כי שום חלק של החום אינו מושקע בעבודה. בכלי קשיח ⁦20.8 J⁩ מחממים מול של אוויר בקלווין אחד. מתחת לבוכנה חופשית נדרשים ⁦29.1 J⁩, ו־⁦8.3 J⁩ הנוספים דוחפים את הסביבה.",
      },
    },
  ],
  related: [
    "isobaric-process",
    "isothermal-process",
    "adiabatic-process",
    "cv-cp",
    "internal-energy",
    "first-law-of-thermodynamics",
    "otto-cycle",
    "pv-diagram",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes",
      label: { en: "Thermodynamic processes: isobaric, isochoric, isothermal", he: "תהליכים תרמודינמיים: איזובארי, איזוכורי, איזותרמי" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Isochoric_process",
      label: { en: "Isochoric process: formulas, names and the origin of the word", he: "תהליך איזוכורי: נוסחאות, שמות ומקור המילה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Guillaume_Amontons",
      label: { en: "Guillaume Amontons and the pressure of air", he: "גיום אמונטון ולחץ האוויר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Otto_cycle",
      label: { en: "The Otto cycle and its two steps at constant volume", he: "מחזור אוטו ושני השלבים שלו בנפח קבוע" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Nicolaus_Otto",
      label: { en: "Nikolaus Otto and the engine of 1876", he: "ניקולאוס אוטו והמנוע של 1876" },
      publisher: "Wikipedia",
    },
    {
      url: "https://homepages.uc.edu/~jensenwb/museum-notes/16.%20The%20Parr%20Calorimeter.pdf",
      label: { en: "Berthelot's bomb calorimeter and its successors (Jensen)", he: "קלורימטר הפצצה של ברטלו ויורשיו (ג׳נסן)" },
      publisher: "University of Cincinnati",
    },
    {
      url: "https://makingscience.royalsociety.org/items/pp_13_2/paper-on-the-specific-heats-of-gases-at-constant-volume-preliminary-note-by-john-joly",
      label: { en: "Joly's note of 1888 on the specific heats of gases", he: "ההודעה של ג׳ולי מ־1888 על החום הסגולי של גזים" },
      publisher: "The Royal Society",
    },
    {
      url: "https://www3.nd.edu/~powers/ame.20231/gibbs1873a.pdf",
      label: { en: "Gibbs, Graphical Methods in the Thermodynamics of Fluids, 1873", he: "גיבס, שיטות גרפיות בתרמודינמיקה של זורמים, 1873" },
      publisher: "University of Notre Dame",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bulk_modulus",
      label: { en: "Bulk modulus of water, used for the filled vessel", he: "מודול הנפח של מים, ששימש לחישוב הכלי המלא" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.law.cornell.edu/cfr/text/49/173.306",
      label: { en: "United States transport rules for aerosol cans", he: "תקנות ההובלה של ארצות הברית למכלי תרסיס" },
      publisher: "Cornell Legal Information Institute",
    },
  ],
};
