import type { TermArticle } from "./types";

export const isobaricProcess: TermArticle = {
  seo: {
    title: { en: "Isobaric Process: Definition, Formula, Work and Examples", he: "תהליך איזובארי: הגדרה, נוסחה, עבודה ודוגמאות" },
    description: {
      en: "An isobaric process is a change at constant pressure. The gas does work W = PΔV and takes in heat Q = nC_PΔT. See where the heat goes, with examples.",
      he: "תהליך איזובארי הוא שינוי בלחץ קבוע. הגז עושה עבודה ⁦W = PΔV⁩ וקולט חום ⁦Q = nC_PΔT⁩. ראו לאן החום הולך, עם דוגמאות.",
    },
  },
  definition: [
    {
      en: "An isobaric process is a change during which the pressure stays the same. The volume, the [[term:temperature|temperature]] and the energy may all change, but the system pushes on its surroundings equally hard from beginning to end.",
      he: "תהליך איזובארי הוא שינוי שבמהלכו הלחץ נשאר קבוע. הנפח, [[term:temperature|הטמפרטורה]] והאנרגיה יכולים כולם להשתנות, אבל המערכת דוחפת את הסביבה באותה עוצמה מההתחלה ועד הסוף.",
    },
    {
      en: "It is the most ordinary way to heat something. Everything warmed in the open is under the [[term:atmospheric-pressure|pressure of the air]], which hardly changes meanwhile: water in a pan without a lid, the air of a room, a piece of metal in the sun. In the laboratory the usual picture is a gas in a cylinder, closed by a piston that is free to slide and carries a fixed load.",
      he: "זו הדרך הרגילה ביותר לחמם משהו. כל מה שמתחמם בחוץ נמצא בלחץ של [[term:atmospheric-pressure|האוויר]], שכמעט אינו משתנה בינתיים: מים בסיר בלי מכסה, האוויר בחדר, חתיכת מתכת בשמש. במעבדה התמונה הרגילה היא גז בגליל, סגור בבוכנה שחופשית להחליק ונושאת עומס קבוע.",
    },
    {
      scene: "IsobaricHeatingScene",
      caption: {
        en: "Heat goes into a gas under a loaded piston. The pressure is set by the load and does not change, so the path on the graph is horizontal. The bar shows how the heat is divided: one part stays in the gas, the other lifts the piston.",
        he: "חום נכנס לגז שמתחת לבוכנה עמוסה. העומס קובע את הלחץ והוא אינו משתנה, ולכן המסלול בגרף אופקי. הפס מראה איך החום מתחלק: חלק אחד נשאר בגז, והחלק האחר מרים את הבוכנה.",
      },
    },
    {
      en: "Give one mole of helium 3000 J under a pressure of 200 kPa, as in the figure. It swells from 12.5 to 18.5 litres and warms from 300 to 444 K. Of the 3000 J, 1800 J stay in the gas as [[term:internal-energy|internal energy]] and 1200 J leave again as [[term:work-thermodynamic|work]] on the piston.",
      he: "תנו למול אחד של הליום ⁦3000 J⁩ בלחץ של ⁦200 kPa⁩, כמו באיור. הוא מתפשט מ־12.5 ל־18.5 ליטר ומתחמם מ־300 ל־⁦444 K⁩. מתוך ⁦3000 J⁩, ‏⁦1800 J⁩ נשארים בגז כ[[term:internal-energy|אנרגיה פנימית]] ו־⁦1200 J⁩ יוצאים שוב כ[[term:work-thermodynamic|עבודה]] על הבוכנה.",
    },
    {
      en: "The name comes from the Greek *isos*, equal, and *baros*, weight. The weight on the piston stays equal, and so does the pressure.",
      he: "השם בא מהמילים היווניות *isos*, שווה, ו־*baros*, משקל. המשקל שעל הבוכנה נשאר שווה, וכך גם הלחץ.",
    },
  ],
  sections: [
    {
      title: { en: "The work is a rectangle", he: "העבודה היא מלבן" },
      blocks: [
        {
          en: "Because the pressure is one number, the work is easy to find. A force that does not change does work equal to the force times the distance. For a piston this becomes the pressure times the change of volume, $W = P\\,\\Delta V$. On a [[term:pv-diagram|diagram of pressure against volume]] the path is a horizontal line and the work is the rectangle beneath it.",
          he: "הלחץ הוא מספר אחד, ולכן קל למצוא את העבודה. כוח שאינו משתנה עושה עבודה ששווה לכוח כפול המרחק. בבוכנה זה נעשה הלחץ כפול שינוי הנפח, $W = P\\,\\Delta V$. ב[[term:pv-diagram|דיאגרמה של לחץ מול נפח]] המסלול הוא קו אופקי, והעבודה היא המלבן שמתחתיו.",
        },
        {
          en: "The units help. One kilopascal times one litre is one joule. At 200 kPa, a gain of 6 litres is $200 \\times 6 = 1200\\ \\text{J}$, as in the figure. When a gas is cooled at constant pressure it shrinks, $\\Delta V$ is negative, and the surroundings do the work.",
          he: "היחידות עוזרות. קילופסקל אחד כפול ליטר אחד הם ג׳אול אחד. ב־⁦200 kPa⁩, תוספת של 6 ליטר היא $200 \\times 6 = 1200\\ \\text{J}$, כמו באיור. כשמקררים גז בלחץ קבוע הוא מתכווץ, $\\Delta V$ שלילי, והסביבה היא שעושה את העבודה.",
        },
        {
          en: "The next figure lets you compare an isobaric change with the three other named ones from the same start. Choose *constant P* and move the end to 25 litres.",
          he: "האיור הבא מאפשר להשוות שינוי איזובארי לשלושת התהליכים האחרים שיש להם שם, מאותה נקודת התחלה. בחרו *P קבוע* והזיזו את הסוף ל־25 ליטר.",
        },
        {
          scene: "PvDiagramScene",
          caption: {
            en: "An isobaric path beside three others from the same state. One mole of a gas of single atoms starts at 10 litres and 300 K. At constant pressure the area under the path is a rectangle, and it is the largest of all for the same increase in volume.",
            he: "מסלול איזובארי ליד שלושה אחרים מאותו מצב. מול אחד של גז של אטומים בודדים מתחיל ב־10 ליטר וב־⁦300 K⁩. בלחץ קבוע השטח שמתחת למסלול הוא מלבן, והוא הגדול מכולם עבור אותה עלייה בנפח.",
          },
        },
        {
          en: "From 10 to 25 litres the gas does 3742 J of work at constant pressure, against 2286 J in an [[term:isothermal-process|isothermal]] change and 1710 J in an [[term:adiabatic-process|adiabatic]] one. The pressure is kept up only because heat keeps coming in, 9354 J in this case, and the gas ends at 750 K. Our page on [[/thermodynamics/work-and-pv-diagrams|work and PV diagrams]] compares the four paths in detail.",
          he: "מ־10 ל־25 ליטר הגז עושה ⁦3742 J⁩ של עבודה בלחץ קבוע, לעומת ⁦2286 J⁩ בשינוי [[term:isothermal-process|איזותרמי]] ו־⁦1710 J⁩ בשינוי [[term:adiabatic-process|אדיאבטי]]. הלחץ נשמר רק מפני שחום ממשיך להיכנס, ⁦9354 J⁩ במקרה הזה, והגז מסיים ב־⁦750 K⁩. העמוד שלנו על [[/thermodynamics/work-and-pv-diagrams|עבודה ודיאגרמות PV]] משווה את ארבעת המסלולים בפירוט.",
        },
      ],
    },
    {
      title: { en: "Volume follows temperature", he: "הנפח הולך אחרי הטמפרטורה" },
      blocks: [
        {
          en: "The [[term:ideal-gas-law|ideal gas law]] is $PV = nRT$. With $P$ and $n$ fixed, the volume is proportional to the temperature in [[term:kelvin-scale|kelvin]]: twice the temperature, twice the volume. This is [[term:charles-law|Charles's law]], so Charles's law describes an isobaric process, as [[term:boyles-law|Boyle's law]] describes an isothermal one.",
          he: "[[term:ideal-gas-law|חוק הגז האידאלי]] הוא $PV = nRT$. כש־$P$ ו־$n$ קבועים, הנפח פרופורציוני לטמפרטורה ב[[term:kelvin-scale|קלווין]]: פי שניים טמפרטורה, פי שניים נפח. זה [[term:charles-law|חוק שארל]], ולכן חוק שארל מתאר תהליך איזובארי, כמו ש[[term:boyles-law|חוק בויל]] מתאר תהליך איזותרמי.",
        },
        {
          en: "The proportion holds in kelvin only. Air heated from 0 to 100 °C goes from 273 to 373 K and grows by 37 %. In 1802 [[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] measured 37.5 % for this step, and nearly the same for every gas he tried.",
          he: "היחס הזה מתקיים רק בקלווין. אוויר שמתחמם מ־0 ל־⁦100 °C⁩ עובר מ־273 ל־⁦373 K⁩ וגדל ב־⁦37 %⁩. ב־1802 מדד [[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] ⁦37.5 %⁩ לצעד הזה, וכמעט אותו ערך בכל גז שניסה.",
        },
        {
          en: "This is what lifts a hot-air balloon. The bag is open below, so the air inside stays at the pressure outside. Heated from 15 to 100 °C it swells by 30 %, the surplus spills out, and what is left weighs less than the cool air it displaces.",
          he: "זה מה שמרים כדור פורח. המעטפת פתוחה מלמטה, ולכן האוויר שבתוכה נשאר בלחץ שבחוץ. כשהוא מתחמם מ־15 ל־⁦100 °C⁩ הוא מתפשט ב־⁦30 %⁩, העודף גולש החוצה, ומה שנשאר שוקל פחות מהאוויר הקריר שהוא דוחה.",
        },
      ],
    },
    {
      title: { en: "Where the heat goes", he: "לאן החום הולך" },
      blocks: [
        {
          en: "Under constant pressure the heat has two things to pay for: a hotter gas and the work of expansion. The [[term:first-law-of-thermodynamics|first law]] says $Q = \\Delta U + W$. A gas therefore needs more heat per degree than it would in a rigid vessel, and has a heat capacity of its own for this case, $C_P$. The two capacities are explained in the article on [[term:cv-cp|C_V and C_P]].",
          he: "בלחץ קבוע החום צריך לשלם על שני דברים: גז חם יותר ועבודת ההתפשטות. [[term:first-law-of-thermodynamics|החוק הראשון]] אומר $Q = \\Delta U + W$. לכן גז צריך יותר חום לכל מעלה מאשר בכלי קשיח, ויש לו קיבול חום משלו למקרה הזה, $C_P$. שני קיבולי החום מוסברים במאמר על [[term:cv-cp|⁦C_V⁩ ו־⁦C_P⁩]].",
        },
        {
          en: "For an ideal gas the work comes out as $nR\\,\\Delta T$. It contains neither the pressure nor the volume. Under a heavy load the piston rises a little, under a light one it rises far, and the work is the same. The share of the heat that becomes work is $R/C_P$: two fifths for single atoms such as helium, two sevenths for air. You can check this in the first figure by moving the pressure while the heat stays put.",
          he: "בגז אידאלי העבודה יוצאת $nR\\,\\Delta T$. אין בה לא לחץ ולא נפח. מתחת לעומס כבד הבוכנה עולה מעט, מתחת לעומס קל היא עולה הרבה, והעבודה זהה. החלק מהחום שנעשה עבודה הוא $R/C_P$: שתי חמישיות באטומים בודדים כמו הליום, שתי שביעיות באוויר. אפשר לבדוק זאת באיור הראשון: שנו את הלחץ והשאירו את החום כפי שהוא.",
        },
        {
          en: "Heat at constant pressure is so common that it has a quantity of its own, the [[term:enthalpy|enthalpy]] $H = U + PV$. When the pressure does not change and the only work is that of expansion, the heat taken in is exactly the increase of $H$. The [[term:latent-heat|latent heats]] in tables are of this kind: they are measured at constant pressure and include the work of making room for the vapour.",
          he: "חום בלחץ קבוע נפוץ כל כך שיש לו גודל משלו, [[term:enthalpy|האנתלפיה]] $H = U + PV$. כשהלחץ אינו משתנה והעבודה היחידה היא עבודת התפשטות, החום שנקלט הוא בדיוק הגידול ב־$H$. [[term:latent-heat|החום הכמוס]] שבטבלאות הוא מהסוג הזה: מודדים אותו בלחץ קבוע, והוא כולל את העבודה שמפנה מקום לאדים.",
        },
      ],
    },
    {
      title: { en: "Boiling, turbines and diesel engines", he: "רתיחה, טורבינות ומנועי דיזל" },
      blocks: [
        {
          en: "Water that boils in an open pan is at constant pressure and, while it lasts, at constant temperature too. The change is isobaric and isothermal at once, which a gas alone cannot manage. A kilogram of water becomes 1.67 cubic metres of steam and pushes that much air aside, which takes 170 kJ of the 2260 kJ of heat.",
          he: "מים שרותחים בסיר פתוח נמצאים בלחץ קבוע, וכל עוד הרתיחה נמשכת גם בטמפרטורה קבועה. השינוי הוא איזובארי ואיזותרמי בבת אחת, וגז לבדו אינו מסוגל לכך. קילוגרם של מים הופך ל־1.67 מטרים מעוקבים של קיטור ודוחק הצידה אוויר באותו נפח, וזה לוקח ⁦170 kJ⁩ מתוך ⁦2260 kJ⁩ של חום.",
        },
        {
          en: "In a gas turbine, the kind that drives most airliners, compressed air streams through a chamber in which fuel burns while the pressure stays nearly constant. The hot gas then expands through the turbine. The ideal form of this engine, the Brayton cycle, has two isobaric steps, one that takes in heat and one that gives it out. The ideal [[term:diesel-cycle|Diesel cycle]] has one: the fuel is thought of as burning just fast enough to hold the pressure steady while the piston moves away. The page on [[/thermodynamics/engine-cycles|engine cycles]] works through it.",
          he: "בטורבינת גז, מהסוג שמניע את רוב מטוסי הנוסעים, אוויר דחוס זורם דרך תא שבו דלק בוער והלחץ נשאר כמעט קבוע. אחר כך הגז החם מתפשט דרך הטורבינה. בצורה האידאלית של המנוע הזה, מחזור ברייטון, יש שני שלבים איזובאריים, אחד שקולט חום ואחד שפולט אותו. ב[[term:diesel-cycle|מחזור דיזל]] האידאלי יש אחד: חושבים על הדלק כאילו הוא בוער בדיוק בקצב ששומר על הלחץ קבוע בזמן שהבוכנה מתרחקת. העמוד על [[/thermodynamics/engine-cycles|מחזורי מנוע]] עובר עליו צעד אחר צעד.",
        },
        {
          en: "Real changes are isobaric only approximately. If a gas is heated so fast that the piston cannot keep up, the pressure inside rises for a while and differs from place to place. The change has to be slow compared with the time that sound needs to cross the vessel, which for a small cylinder is less than a thousandth of a second. In the [[/play/gas-lab|Gas Lab]] you can hold the pressure of a gas fixed and watch the volume follow the temperature.",
          he: "שינויים אמיתיים הם איזובאריים רק בקירוב. אם מחממים גז מהר כל כך שהבוכנה אינה מספיקה לעקוב, הלחץ בפנים עולה לזמן מה ושונה ממקום למקום. השינוי צריך להיות איטי לעומת הזמן שהקול צריך כדי לחצות את הכלי, ובגליל קטן זה פחות מאלפית השנייה. ב[[/play/gas-lab|מעבדת הגז]] אפשר להחזיק את לחץ הגז קבוע ולראות איך הנפח הולך אחרי הטמפרטורה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "P = \\text{const} \\;\\Longrightarrow\\; W = P\\,(V_2 - V_1)",
      text: {
        en: "Work done by the system at constant pressure. Positive for an expansion, negative for a contraction. With P in kilopascals and V in litres the result is in joules.",
        he: "העבודה שהמערכת עושה בלחץ קבוע. חיובית בהתפשטות, שלילית בהתכווצות. כש־P בקילופסקל ו־V בליטרים התוצאה היא בג׳אולים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "W = nR\\,\\Delta T",
      text: {
        en: "The same work for n moles of an ideal gas, written with the change of temperature. The pressure has dropped out.",
        he: "אותה עבודה ל־n מולים של גז אידאלי, כתובה בעזרת שינוי הטמפרטורה. הלחץ נעלם מהנוסחה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "Q = n\\,C_P\\,\\Delta T = \\Delta H",
      text: {
        en: "Heat taken in at constant pressure. C_P is the molar heat capacity at constant pressure, 20.8 J/(mol·K) for helium and 29.1 for air. The heat equals the change of enthalpy H.",
        he: "החום שנקלט בלחץ קבוע. ⁦C_P⁩ הוא קיבול החום המולרי בלחץ קבוע, ⁦20.8 J/(mol·K)⁩ להליום ו־29.1 לאוויר. החום שווה לשינוי האנתלפיה H.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
      text: {
        en: "Charles's law for a fixed amount of an ideal gas: the volume is proportional to the temperature. T must be in kelvin.",
        he: "חוק שארל לכמות קבועה של גז אידאלי: הנפח פרופורציוני לטמפרטורה. T חייבת להיות בקלווין.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\frac{W}{Q} = \\frac{R}{C_P}",
      text: {
        en: "The part of the heat that an ideal gas turns into work at constant pressure: 40 % for single atoms, 28.6 % for molecules of two atoms.",
        he: "החלק מהחום שגז אידאלי הופך לעבודה בלחץ קבוע: ⁦40 %⁩ באטומים בודדים, ⁦28.6 %⁩ במולקולות של שני אטומים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
  ],
  table: {
    title: { en: "How much of the heat becomes work at constant pressure", he: "כמה מהחום נעשה עבודה בלחץ קבוע" },
    intro: {
      en: "All at one atmosphere. The gases are taken as ideal, near 25 °C, per mole. The liquid and the metal are per kilogram, near 20 °C, worked out from their thermal expansion: they swell so little that nearly all the heat stays inside.",
      he: "הכול באטמוספרה אחת. הגזים נחשבים אידאליים, ליד ⁦25 °C⁩, למול. הנוזל והמתכת הם לקילוגרם, ליד ⁦20 °C⁩, מחושבים מההתפשטות התרמית שלהם: הם תופחים כל כך מעט שכמעט כל החום נשאר בפנים.",
    },
    header: [
      { en: "What is heated", he: "מה מחממים" },
      { en: "Heat needed", he: "החום הדרוש" },
      { en: "Of it, work", he: "מתוכו, עבודה" },
      { en: "Share", he: "החלק" },
    ],
    rows: [
      [{ en: "Helium, neon or argon, 1 mol by 1 K", he: "הליום, נאון או ארגון, ⁦1 mol⁩ ב־⁦1 K⁩" }, "20.8 J", "8.31 J", "40.0 %"],
      [{ en: "Air or nitrogen, 1 mol by 1 K", he: "אוויר או חנקן, ⁦1 mol⁩ ב־⁦1 K⁩" }, "29.1 J", "8.31 J", "28.6 %"],
      [{ en: "Carbon dioxide, 1 mol by 1 K", he: "פחמן דו־חמצני, ⁦1 mol⁩ ב־⁦1 K⁩" }, "36.9 J", "8.31 J", "22.5 %"],
      [{ en: "Boiling water at 100 °C, 1 kg into steam", he: "מים רותחים ב־⁦100 °C⁩, ‏⁦1 kg⁩ לקיטור" }, "2260 kJ", "170 kJ", "7.5 %"],
      [{ en: "Liquid water, 1 kg by 1 K", he: "מים נוזליים, ⁦1 kg⁩ ב־⁦1 K⁩" }, "4186 J", "0.021 J", "0.0005 %"],
      [{ en: "Copper, 1 kg by 1 K", he: "נחושת, ⁦1 kg⁩ ב־⁦1 K⁩" }, "385 J", "0.0006 J", "0.00015 %"],
    ],
  },
  timeline: [
    {
      year: "1802",
      title: { en: "All gases swell alike", he: "כל הגזים מתפשטים באותה מידה" },
      text: {
        en: "[[person:joseph-louis-gay-lussac|Gay-Lussac]] reports in Paris that every gas he heated at constant pressure from 0 to 100 °C grew by the same fraction, 37.5 %. He gives credit to unpublished work of [[person:jacques-charles|Jacques Charles]] from the 1780s. John Dalton had come to a similar result in 1801.",
        he: "[[person:joseph-louis-gay-lussac|גה־ליסאק]] מדווח בפריז שכל גז שחימם בלחץ קבוע מ־0 ל־⁦100 °C⁩ גדל באותו חלק, ⁦37.5 %⁩. הוא מזכיר עבודה קודמת, שלא פורסמה, של [[person:jacques-charles|ז׳אק שארל]] משנות ה־80 של המאה ה־18. ג׳ון דלטון הגיע לתוצאה דומה ב־1801.",
      },
    },
    {
      year: "1813",
      title: { en: "Heat capacities of flowing gases", he: "קיבולי חום של גזים זורמים" },
      text: {
        en: "François Delaroche and Jacques Étienne Bérard publish the heat capacities of common gases. They send warm gas at constant pressure through a spiral tube in a copper vessel of water and measure how the water warms.",
        he: "פרנסואה דלארוש וז׳אק אטיין ברר מפרסמים את קיבולי החום של גזים נפוצים. הם מזרימים גז חם בלחץ קבוע דרך צינור לולייני בתוך כלי נחושת עם מים, ומודדים בכמה המים מתחממים.",
      },
    },
    {
      year: "1834",
      title: { en: "A line on a diagram", he: "קו בדיאגרמה" },
      text: {
        en: "[[person:benoit-clapeyron|Benoît Clapeyron]] draws pressure against volume and states that the area under a path is the work. A change at constant pressure becomes a straight line with a rectangle under it.",
        he: "[[person:benoit-clapeyron|בנואה קלפרון]] משרטט לחץ מול נפח וקובע שהשטח שמתחת למסלול הוא העבודה. שינוי בלחץ קבוע נעשה קו ישר ומתחתיו מלבן.",
      },
    },
    {
      year: "1842",
      title: { en: "The extra heat is work", he: "החום הנוסף הוא עבודה" },
      text: {
        en: "[[person:julius-von-mayer|Julius von Mayer]] argues that a gas needs more heat at constant pressure because it does work as it expands, and uses the difference to find how much work a unit of heat is worth.",
        he: "[[person:julius-von-mayer|יוליוס פון מאייר]] טוען שגז צריך יותר חום בלחץ קבוע מפני שהוא עושה עבודה כשהוא מתפשט, ומשתמש בהפרש כדי למצוא כמה עבודה שווה יחידה של חום.",
      },
    },
    {
      year: "1872",
      title: { en: "An engine at constant pressure", he: "מנוע בלחץ קבוע" },
      text: {
        en: "The American engineer George Brayton patents an engine that burns its fuel gradually, at constant pressure, in a stream of compressed air. The cycle of the gas turbine now carries his name, although John Barber had patented a turbine of this kind in England in 1791.",
        he: "המהנדס האמריקאי ג׳ורג׳ ברייטון רושם פטנט על מנוע ששורף את הדלק שלו בהדרגה, בלחץ קבוע, בזרם של אוויר דחוס. מחזור טורבינת הגז נושא היום את שמו, אף שג׳ון ברבר רשם באנגליה פטנט על טורבינה כזאת כבר ב־1791.",
      },
    },
    {
      year: "1873",
      title: { en: "Names for the lines", he: "שמות לקווים" },
      text: {
        en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]], in his first paper on thermodynamics, calls a line of constant pressure an *isopiestic*. The word *isobaric* means the same and is the one that lasted.",
        he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]], במאמרו הראשון על תרמודינמיקה, קורא לקו של לחץ קבוע *isopiestic*. המילה *isobaric*, איזובארי, אומרת אותו דבר, והיא זו ששרדה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an isobaric process in simple terms?", he: "מהו תהליך איזובארי במילים פשוטות?" },
      answer: {
        en: "A change at constant pressure. Warm a gas under a piston that is free to move, and it expands and pushes the piston out while its pressure stays the same. Heating water in an open pan is another example.",
        he: "שינוי בלחץ קבוע. חממו גז מתחת לבוכנה שחופשית לנוע, והוא מתפשט ודוחף אותה החוצה והלחץ שלו אינו משתנה. חימום מים בסיר פתוח הוא דוגמה נוספת.",
      },
    },
    {
      question: { en: "Is work done in an isobaric process?", he: "האם נעשית עבודה בתהליך איזובארי?" },
      answer: {
        en: "Yes, whenever the volume changes: $W = P\\,\\Delta V$. A gas that expands from 10 to 25 litres at 249 kPa does 3742 J of work. If the volume does not change either, no work is done.",
        he: "כן, בכל פעם שהנפח משתנה: $W = P\\,\\Delta V$. גז שמתפשט מ־10 ל־25 ליטר ב־⁦249 kPa⁩ עושה ⁦3742 J⁩ של עבודה. אם גם הנפח אינו משתנה, לא נעשית עבודה.",
      },
    },
    {
      question: { en: "What is the difference between isobaric and isochoric?", he: "מה ההבדל בין איזובארי לאיזוכורי?" },
      answer: {
        en: "In an isobaric process the pressure is constant and the volume changes, so work is done. In an [[term:isochoric-process|isochoric process]] the volume is constant and the pressure changes, and no work of expansion is done. On a PV diagram the first is a horizontal line and the second a vertical one.",
        he: "בתהליך איזובארי הלחץ קבוע והנפח משתנה, ולכן נעשית עבודה. ב[[term:isochoric-process|תהליך איזוכורי]] הנפח קבוע והלחץ משתנה, ולא נעשית עבודת התפשטות. בדיאגרמת PV הראשון הוא קו אופקי והשני קו אנכי.",
      },
    },
    {
      question: { en: "Does the temperature change in an isobaric process?", he: "האם הטמפרטורה משתנה בתהליך איזובארי?" },
      answer: {
        en: "In a gas, yes: at constant pressure the temperature in kelvin rises in proportion to the volume. During melting or boiling at constant pressure it does not, because the heat goes into the change of phase.",
        he: "בגז כן: בלחץ קבוע הטמפרטורה בקלווין עולה ביחס ישר לנפח. בהתכה או ברתיחה בלחץ קבוע היא אינה משתנה, כי החום הולך למעבר הפאזה.",
      },
    },
    {
      question: { en: "Why does Q equal the change of enthalpy at constant pressure?", he: "למה Q שווה לשינוי האנתלפיה בלחץ קבוע?" },
      answer: {
        en: "Enthalpy is $H = U + PV$. If $P$ is constant, its change is $\\Delta U + P\\,\\Delta V$, which is the change of internal energy plus the work of expansion. By the first law that sum is the heat.",
        he: "האנתלפיה היא $H = U + PV$. אם $P$ קבוע, השינוי שלה הוא $\\Delta U + P\\,\\Delta V$, כלומר שינוי האנרגיה הפנימית ועוד עבודת ההתפשטות. לפי החוק הראשון הסכום הזה הוא החום.",
      },
    },
  ],
  related: [
    "isochoric-process",
    "isothermal-process",
    "adiabatic-process",
    "cv-cp",
    "enthalpy",
    "charles-law",
    "work-thermodynamic",
    "pv-diagram",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes",
      label: { en: "Thermodynamic processes: isobaric, isochoric, isothermal", he: "תהליכים תרמודינמיים: איזובארי, איזוכורי, איזותרמי" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Isobaric_process",
      label: { en: "Isobaric process: formulas and the origin of the name", he: "תהליך איזובארי: נוסחאות ומקור השם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Charles%27s_law",
      label: { en: "Charles, Dalton and Gay-Lussac on the expansion of gases", he: "שארל, דלטון וגה־ליסאק על התפשטות הגזים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/berard-jacques",
      label: { en: "Bérard and the specific heats of gases", he: "ברר והחום הסגולי של גזים" },
      publisher: "Complete Dictionary of Scientific Biography",
    },
    {
      url: "https://www.cambridge.org/core/journals/british-journal-for-the-history-of-science/article/delaroche-and-berard-and-experimental-error/F6471EFEDC49C64E902E4876928E1824",
      label: { en: "Delaroche and Bérard and experimental error (Mendoza)", he: "דלארוש וברר ושגיאות בניסוי (מנדוזה)" },
      publisher: "British Journal for the History of Science",
    },
    {
      url: "https://en.wikipedia.org/wiki/Brayton_cycle",
      label: { en: "The Brayton cycle, Brayton and Barber", he: "מחזור ברייטון, ברייטון וברבר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Diesel_cycle",
      label: { en: "The Diesel cycle and its step at constant pressure", he: "מחזור דיזל והשלב שלו בלחץ קבוע" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www3.nd.edu/~powers/ame.20231/gibbs1873a.pdf",
      label: { en: "Gibbs, Graphical Methods in the Thermodynamics of Fluids, 1873", he: "גיבס, שיטות גרפיות בתרמודינמיקה של זורמים, 1873" },
      publisher: "University of Notre Dame",
    },
    {
      url: "https://en.wikipedia.org/wiki/Table_of_specific_heat_capacities",
      label: { en: "Heat capacities of gases, liquids and solids", he: "קיבולי חום של גזים, נוזלים ומוצקים" },
      publisher: "Wikipedia",
    },
  ],
};
