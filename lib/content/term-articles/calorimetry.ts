import type { TermArticle } from "./types";

export const calorimetry: TermArticle = {
  seo: {
    title: {
      en: "Calorimetry: What It Is and How a Calorimeter Measures Heat",
      he: "קלורימטריה: מה היא, ואיך קלורימטר מודד חום",
    },
    description: {
      en: "Calorimetry is the measurement of heat. A calorimeter lets a process warm a known mass of water and reads the rise. Methods, corrections and types.",
      he: "קלורימטריה היא מדידת חום. בקלורימטר נותנים לתהליך לחמם מסה ידועה של מים וקוראים בכמה התחממו. שיטות, תיקונים וסוגים.",
    },
  },
  definition: [
    {
      en: "Calorimetry is the measurement of [[term:heat|heat]]. Heat cannot be read off an instrument directly, so a calorimeter lets it flow into something whose response is known, most often a weighed amount of water, and measures the change in [[term:temperature|temperature]] with a thermometer.",
      he: "קלורימטריה היא מדידה של [[term:heat|חום]]. אי אפשר לקרוא חום ישירות ממכשיר, ולכן קלורימטר נותן לו לזרום אל משהו שהתגובה שלו ידועה, לרוב כמות שקולה של מים, ומודדים במד־חום את השינוי ב[[term:temperature|טמפרטורה]].",
    },
    {
      en: "The rule behind every calorimeter is that energy is not lost. Inside a vessel that lets no heat in or out, whatever one body gives up, the others take. Warming one gram of water by one kelvin takes 4.186 joules, so 200 g of water that warm by 5 K have received $200 \\times 4.186 \\times 5 \\approx 4200$ J, and the process in the vessel gave off 4200 J.",
      he: "הכלל שמאחורי כל קלורימטר הוא שאנרגיה אינה אובדת. בתוך כלי שאינו נותן לחום להיכנס או לצאת, מה שגוף אחד מוסר האחרים מקבלים. חימום של גרם אחד של מים בקלווין אחד דורש 4.186 ג׳אול, ולכן ⁦200 g⁩ של מים שהתחממו ב־⁦5 K⁩ קיבלו $200 \\times 4.186 \\times 5 \\approx 4200$ ג׳אול, והתהליך שבכלי פלט ⁦4200 J⁩.",
    },
    {
      scene: "CalorimeterMixtureScene",
      caption: {
        en: "The method of mixtures. A hot metal block is lowered into 200 g of water at 20 °C in an insulated cup, and the graph follows both temperatures until they meet. The heat that left the block is the heat that entered the water. Cup and block are to scale; the time axis is schematic.",
        he: "שיטת התערובות. גוש מתכת חם יורד לתוך ⁦200 g⁩ של מים ב־⁦20 °C⁩ בכוס מבודדת, והגרף עוקב אחרי שתי הטמפרטורות עד שהן נפגשות. החום שיצא מהגוש הוא החום שנכנס למים. הכוס והגוש בקנה מידה; ציר הזמן סכמטי.",
      },
    },
    {
      en: "This is the oldest method, the method of mixtures, and it is how the [[term:specific-heat-capacity|specific heat]] of a material is found. Weigh the sample and the water, heat the sample to a known temperature, drop it in, and read the temperature at which the two settle. Everything in the heat balance is then known except the specific heat of the sample.",
      he: "זו השיטה הישנה ביותר, שיטת התערובות, וכך מוצאים את [[term:specific-heat-capacity|החום הסגולי]] של חומר. שקלו את הדגימה ואת המים, חממו את הדגימה לטמפרטורה ידועה, הפילו אותה פנימה וקראו באיזו טמפרטורה השניים מתייצבים. אז הכול במאזן החום ידוע, מלבד החום הסגולי של הדגימה.",
    },
  ],
  sections: [
    {
      title: { en: "Working out the result", he: "חישוב התוצאה" },
      blocks: [
        {
          en: "Call the sample $s$ and the water $w$, and let both end at the temperature $T_{\\text{eq}}$, when they are in [[term:thermal-equilibrium|thermal equilibrium]]. The heat the sample gives up is $m_s c_s (T_s - T_{\\text{eq}})$ and the heat the water takes is $m_w c_w (T_{\\text{eq}} - T_w)$. Setting the two equal and solving gives $c_s$.",
          he: "סמנו את הדגימה ב־$s$ ואת המים ב־$w$, ותנו לשניהם להגיע לטמפרטורה $T_{\\text{eq}}$, שבה הם ב[[term:thermal-equilibrium|שיווי משקל תרמי]]. החום שהדגימה מוסרת הוא $m_s c_s (T_s - T_{\\text{eq}})$ והחום שהמים מקבלים הוא $m_w c_w (T_{\\text{eq}} - T_w)$. משווים בין השניים, פותרים, ומקבלים את $c_s$.",
        },
        {
          en: "In the figure, 150 g of copper at 100 °C goes into 200 g of water at 20 °C and both end at 25.2 °C. The water has gained $200 \\times 4.186 \\times 5.2 \\approx 4350$ J. The copper has cooled by 74.8 K, so its specific heat is $4350 \\div (150 \\times 74.8) \\approx 0.39$ J/(g·K). The water rises little because its heat capacity, 837 J/K, is fourteen times that of the copper block, and this is the weakness of the method: the whole result hangs on a rise of a few kelvin, so the thermometer has to be read to a few hundredths of a degree.",
          he: "באיור, ⁦150 g⁩ של נחושת ב־⁦100 °C⁩ נכנסים ל־⁦200 g⁩ של מים ב־⁦20 °C⁩, ושניהם מגיעים ל־⁦25.2 °C⁩. המים קיבלו $200 \\times 4.186 \\times 5.2 \\approx 4350$ ג׳אול. הנחושת התקררה ב־⁦74.8 K⁩, ולכן החום הסגולי שלה הוא $4350 \\div (150 \\times 74.8) \\approx 0.39$ ⁦J/(g·K)⁩. המים מתחממים מעט כי קיבול החום שלהם, ⁦837 J/K⁩, גדול פי ארבעה־עשר מזה של גוש הנחושת, וזו חולשת השיטה: כל התוצאה תלויה בעלייה של קלווינים ספורים, ולכן צריך לקרוא את מד־החום בדיוק של מאיות אחדות של מעלה.",
        },
      ],
    },
    {
      title: { en: "What a real calorimeter has to correct", he: "מה צריך לתקן בקלורימטר אמיתי" },
      blocks: [
        { heading: { en: "The vessel warms too", he: "גם הכלי מתחמם" } },
        {
          en: "The cup, the stirrer and the thermometer warm along with the water, and their heat capacity has to be added to the water's side of the balance. An aluminium cup of 50 g adds $50 \\times 0.897 = 45$ J/K to the 837 J/K of the water, about 5%. It is often quoted as a *water equivalent*: this cup counts as 10.7 g of extra water. For a complicated instrument the heat capacity of the whole is not calculated but measured, by releasing a known amount of heat inside it. The result is the *calorimeter constant*.",
          he: "הכוס, הבוחש ומד־החום מתחממים יחד עם המים, ואת קיבול החום שלהם צריך להוסיף לצד של המים במאזן. כוס אלומיניום של ⁦50 g⁩ מוסיפה $50 \\times 0.897 = 45$ ⁦J/K⁩ ל־⁦837 J/K⁩ של המים, בערך 5%. לעתים קרובות נותנים זאת כ*שווה־ערך במים*: הכוס הזאת נחשבת כמו ⁦10.7 g⁩ נוספים של מים. במכשיר מורכב לא מחשבים את קיבול החום של המכלול אלא מודדים אותו, בשחרור כמות ידועה של חום בתוכו. התוצאה היא *קבוע הקלורימטר*.",
        },
        { heading: { en: "Heat leaks", he: "חום דולף" } },
        {
          en: "No vessel is a perfect insulator. While the sample is still passing its heat to the water, the water is already losing some to the room, so the highest reading of the thermometer is lower than the temperature the balance assumes. The answer is to keep reading the thermometer for several minutes after the peak. The slow fall of those late readings shows how fast the vessel leaks, and following them back to the moment the sample went in gives the temperature the water would have reached without the leak. This is the cooling correction.",
          he: "שום כלי אינו מבודד מושלם. בזמן שהדגימה עוד מעבירה את החום שלה למים, המים כבר מאבדים חלק ממנו לחדר, ולכן הקריאה הגבוהה ביותר של מד־החום נמוכה מהטמפרטורה שהמאזן מניח. הפתרון הוא להמשיך לקרוא את מד־החום כמה דקות אחרי השיא. הירידה האיטית של הקריאות המאוחרות מראה כמה מהר הכלי דולף, וכשממשיכים אותן לאחור עד לרגע שבו נכנסה הדגימה מקבלים את הטמפרטורה שהמים היו מגיעים אליה בלי הדליפה. זהו תיקון ההתקררות.",
        },
        {
          scene: "CoolingCorrectionScene",
          caption: {
            en: "A calorimetry run in a cup that leaks heat, with its correction. The curve is the water temperature over ten minutes; the sample goes in after one. The peak stays below the level of a perfect cup. The dashed curve follows the late readings back to the moment of the drop. Simulated readings.",
            he: "מדידה קלורימטרית בכוס שדולפת ממנה חום, עם התיקון שלה. העקומה היא טמפרטורת המים במשך עשר דקות; הדגימה נכנסת אחרי דקה אחת. השיא נשאר מתחת לקו של כוס מושלמת. העקומה המקווקוות ממשיכה את הקריאות המאוחרות לאחור עד לרגע ההפלה. קריאות מדומות.",
          },
        },
        {
          en: "With a leak of 3% of the excess temperature per minute the peak reads 24.89 °C, where a perfect cup would give 25.16 °C. That quarter of a degree makes the specific heat come out 5% too low. The corrected temperature brings the error down to about 1%. Stirring helps as well: the faster the sample gives up its heat, the less escapes meanwhile.",
          he: "בדליפה של 3% מעודף הטמפרטורה בכל דקה השיא מראה ⁦24.89 °C⁩, וכוס מושלמת הייתה נותנת ⁦25.16 °C⁩. רבע המעלה הזה גורם לחום הסגולי לצאת נמוך מדי ב־5%. הטמפרטורה המתוקנת מורידה את השגיאה לכ־1%. גם בחישה עוזרת: ככל שהדגימה מוסרת את החום שלה מהר יותר, כך בורח פחות בינתיים.",
        },
        {
          en: "An old trick, proposed by [[person:count-rumford|Count Rumford]], reduces the leak before any correction. Start with the water as far below room temperature as it is expected to end above it. Heat then leaks in during the first part of the run and out during the second. The two cancel only in part, because the parts seldom last equally long.",
          he: "טריק ישן, שהציע [[person:count-rumford|הרוזן רמפורד]], מקטין את הדליפה עוד לפני כל תיקון. התחילו כשהמים מתחת לטמפרטורת החדר באותו הפרש שבו הם צפויים לסיים מעליה. אז חום דולף פנימה בחלק הראשון של המדידה והחוצה בחלק השני. השניים מתקזזים רק בחלקם, כי החלקים נמשכים רק לעתים רחוקות אותו זמן.",
        },
      ],
    },
    {
      title: { en: "Kinds of calorimeter", he: "סוגי קלורימטרים" },
      blocks: [
        {
          en: "The cup of water is one design among many. They differ in what takes up the heat and in what is held fixed.",
          he: "כוס המים היא מבנה אחד מרבים. הם נבדלים במה שקולט את החום ובמה שנשמר קבוע.",
        },
        { heading: { en: "The ice calorimeter", he: "קלורימטר הקרח" } },
        {
          en: "Antoine Lavoisier and [[person:pierre-simon-laplace|Pierre-Simon Laplace]] used one in Paris in the winter of 1782–83. The sample sits in a chamber packed round with ice, and the heat it gives off is measured by the mass of meltwater that runs out: each gram of ice melted stands for 334 J. Nothing has to be read from a thermometer, because melting ice stays at 0 °C. The method rests on the [[term:latent-heat|latent heat]] that [[person:joseph-black|Joseph Black]] had found some twenty years earlier. It was Lavoisier who named the instrument a calorimeter.",
          he: "אנטואן לבואזיה ו[[person:pierre-simon-laplace|פייר־סימון לפלס]] השתמשו בו בפריז בחורף 1782–83. הדגימה יושבת בתא מוקף קרח מכל עבר, ואת החום שהיא פולטת מודדים לפי מסת המים שנוטפים מההתכה: כל גרם של קרח שנמס מייצג ⁦334 J⁩. אין צורך לקרוא דבר ממד־חום, כי קרח נמס נשאר ב־⁦0 °C⁩. השיטה נשענת על [[term:latent-heat|החום הכמוס]] ש[[person:joseph-black|ג׳וזף בלק]] מצא כעשרים שנה קודם לכן. לבואזיה הוא שנתן למכשיר את השם קלורימטר.",
        },
        { heading: { en: "The bomb calorimeter", he: "קלורימטר הפצצה" } },
        {
          en: "To measure the energy of a fuel or a food, about a gram of it is sealed in a strong steel vessel, the bomb, filled with oxygen at about 30 atmospheres and sunk in about two litres of water. A wire ignites the sample, it burns completely, and the water warms by a few kelvin. Because the bomb cannot expand, this is calorimetry at constant volume. The calorimeter constant is found by first burning a substance whose heat of combustion is known, usually benzoic acid. Marcellin Berthelot developed the first modern bomb calorimeter in the 1870s.",
          he: "כדי למדוד את האנרגיה של דלק או של מזון, אוטמים כגרם ממנו בכלי פלדה חזק, הפצצה, ממלאים אותו חמצן בלחץ של כ־30 אטמוספרות ומשקיעים אותו בכשני ליטרים של מים. תיל מצית את הדגימה, היא נשרפת עד תום, והמים מתחממים בקלווינים ספורים. הפצצה אינה יכולה להתפשט, ולכן זו קלורימטריה בנפח קבוע. את קבוע הקלורימטר מוצאים בשרפה מוקדמת של חומר שחום השרפה שלו ידוע, בדרך כלל חומצה בנזואית. מרסלן ברטלו פיתח את קלורימטר הפצצה המודרני הראשון בשנות ה־70 של המאה ה־19.",
        },
        { heading: { en: "The coffee-cup calorimeter", he: "קלורימטר כוס הקפה" } },
        {
          en: "Two foam cups, one inside the other, with a lid, a thermometer and a stirrer. It is open to the air, so whatever happens in it happens at atmospheric pressure, and it is the usual instrument for the heat of a reaction in solution in a teaching laboratory.",
          he: "שתי כוסות קלקר, זו בתוך זו, עם מכסה, מד־חום ובוחש. הוא פתוח לאוויר, ולכן כל מה שקורה בו קורה בלחץ אטמוספרי, וזה המכשיר הרגיל במעבדת הוראה למדידת החום של תגובה בתמיסה.",
        },
        { heading: { en: "The scanning calorimeter", he: "הקלורימטר הסורק" } },
        {
          en: "A differential scanning calorimeter heats a few milligrams of sample and an empty reference pan side by side at a steady rate, and records how much more power the sample needs. The record shows the specific heat as a function of temperature, and every melting or other [[term:phase-transition|phase transition]] as a peak. E. S. Watson and M. J. O'Neill developed the technique in 1962.",
          he: "קלורימטר סריקה דיפרנציאלי מחמם מיליגרמים ספורים של דגימה לצד קערית ייחוס ריקה, בקצב קבוע, ורושם כמה הספק נוסף צריכה הדגימה. הרישום מראה את החום הסגולי כפונקציה של הטמפרטורה, וכל התכה או [[term:phase-transition|מעבר פאזה]] אחר כשיא. E. S. Watson ו־M. J. O'Neill פיתחו את הטכניקה ב־1962.",
        },
      ],
    },
    {
      title: { en: "What calorimetry established", he: "מה ביססה הקלורימטריה" },
      blocks: [
        {
          en: "Calorimetry made heat a quantity that can be counted, at a time when nobody knew what heat was. Black used it around 1760 to tell heat from temperature, and to show that each substance has its own capacity for heat and that melting takes heat without any rise in temperature. In 1819 Petit and Dulong measured the specific heats that gave the [[term:dulong-petit-law|Dulong–Petit law]]. And when [[person:james-prescott-joule|James Joule]] stirred water with a paddle wheel driven by falling weights, his vessel was a calorimeter: it showed that a fixed amount of work always produces the same amount of heat, which is the [[term:mechanical-equivalent-of-heat|mechanical equivalent of heat]].",
          he: "הקלורימטריה עשתה את החום לכמות שאפשר לספור, בתקופה שבה איש לא ידע מהו חום. בלק השתמש בה בסביבות 1760 כדי להבדיל בין חום לטמפרטורה, וכדי להראות שלכל חומר יש קיבול חום משלו ושהתכה מקבלת חום בלי שום עלייה בטמפרטורה. ב־1819 מדדו פטי ודולון את ערכי החום הסגולי שנתנו את [[term:dulong-petit-law|חוק דולון–פטי]]. וכש[[person:james-prescott-joule|ג׳יימס ג׳ול]] בחש מים בגלגל כפות שמשקולות נופלות הניעו, הכלי שלו היה קלורימטר: הוא הראה שכמות קבועה של עבודה יוצרת תמיד אותה כמות של חום, וזה [[term:mechanical-equivalent-of-heat|השקול המכני של החום]].",
        },
        {
          en: "The older unit of heat comes straight from the method. A [[term:calorie|calorie]] is the heat that warms one gram of water by one degree, 4.186 J for the 15 °C calorie. The topic page on [[/thermodynamics/heat-capacity-and-calorimetry|heat capacity and calorimetry]] derives the heat balance and works through problems with it.",
          he: "יחידת החום הישנה באה היישר מהשיטה. [[term:calorie|קלוריה]] היא החום שמחמם גרם אחד של מים במעלה אחת, ⁦4.186 J⁩ בקלוריית ⁦15 °C⁩. עמוד הנושא על [[/thermodynamics/heat-capacity-and-calorimetry|קיבול חום וקלורימטריה]] מפתח את מאזן החום ופותר בעזרתו בעיות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "m_s\\,c_s\\,(T_s - T_{\\text{eq}}) = m_w\\,c_w\\,(T_{\\text{eq}} - T_w)",
      text: {
        en: "The heat balance of the method of mixtures: heat given up by the hot sample s equals heat taken by the water w, when nothing escapes.",
        he: "מאזן החום של שיטת התערובות: החום שמוסרת הדגימה החמה s שווה לחום שמקבלים המים w, כשדבר אינו בורח.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "c_s = \\frac{m_w\\,c_w\\,(T_{\\text{eq}} - T_w)}{m_s\\,(T_s - T_{\\text{eq}})}",
      text: {
        en: "The balance solved for the specific heat of the sample. With 150 g at 100 °C, 200 g of water at 20 °C and a final 25.2 °C it gives 0.39 J/(g·K), which is copper.",
        he: "המאזן, פתור בשביל החום הסגולי של הדגימה. עם ⁦150 g⁩ ב־⁦100 °C⁩, ‏⁦200 g⁩ של מים ב־⁦20 °C⁩ וטמפרטורה סופית ⁦25.2 °C⁩ הוא נותן ⁦0.39 J/(g·K)⁩, וזו נחושת.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "m_s\\,c_s\\,(T_s - T_{\\text{eq}}) = \\left(m_w\\,c_w + C_{\\text{cal}}\\right)(T_{\\text{eq}} - T_w)",
      text: {
        en: "The same balance with the heat capacity of the vessel, C_cal in J/K, added to the water's side.",
        he: "אותו מאזן, כשקיבול החום של הכלי, C_cal ב־⁦J/K⁩, נוסף לצד של המים.",
      },
    },
    {
      tex: "Q = C_{\\text{cal}}\\,\\Delta T",
      text: {
        en: "Heat released in a calorimeter whose total heat capacity C_cal, the calorimeter constant, has been found by calibration. This is how a bomb calorimeter is read.",
        he: "החום שמשתחרר בקלורימטר שקיבול החום הכולל שלו C_cal, קבוע הקלורימטר, נמצא בכיול. כך קוראים קלורימטר פצצה.",
      },
    },
    {
      tex: "Q = m_{\\text{ice}}\\,L_f, \\qquad L_f = 334\\ \\text{J/g}",
      text: {
        en: "The ice calorimeter: the heat is the mass of ice melted times the latent heat of fusion.",
        he: "קלורימטר הקרח: החום הוא מסת הקרח שנמס כפול החום הכמוס של ההתכה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "\\frac{dT}{dt} = -\\frac{T - T_{\\text{room}}}{\\tau}",
      text: {
        en: "Newton's law of cooling, on which the cooling correction rests: the water loses its excess over the room at a rate proportional to that excess. τ is the time constant of the vessel.",
        he: "חוק ההתקררות של ניוטון, שעליו נשען תיקון ההתקררות: המים מאבדים את העודף שלהם מעל החדר בקצב פרופורציוני לעודף הזה. τ הוא קבוע הזמן של הכלי.",
      },
    },
  ],
  table: {
    title: { en: "Calorimeters compared", he: "השוואה בין קלורימטרים" },
    intro: {
      en: "Each design lets the heat act on something whose response is known. What is read, and what is held fixed, decides what the instrument is good for.",
      he: "כל מבנה נותן לחום לפעול על משהו שהתגובה שלו ידועה. מה שקוראים ומה שמחזיקים קבוע קובעים למה המכשיר טוב.",
    },
    header: [
      { en: "Calorimeter", he: "קלורימטר" },
      { en: "What takes up the heat", he: "מה קולט את החום" },
      { en: "What is read", he: "מה קוראים" },
      { en: "Used for", he: "משמש ל" },
    ],
    rows: [
      [
        { en: "Mixture, in an insulated cup", he: "תערובת, בכוס מבודדת" },
        { en: "A weighed amount of water", he: "כמות שקולה של מים" },
        { en: "Rise in temperature", he: "עליית הטמפרטורה" },
        { en: "Specific heats of solids and liquids", he: "חום סגולי של מוצקים ונוזלים" },
      ],
      [
        { en: "Ice calorimeter", he: "קלורימטר קרח" },
        { en: "Ice at 0 °C", he: "קרח ב־⁦0 °C⁩" },
        { en: "Mass of meltwater, 334 J per gram", he: "מסת המים שנמסו, ⁦334 J⁩ לגרם" },
        { en: "Heats of reaction, specific heats; first used 1782–83", he: "חום של תגובות, חום סגולי; שימוש ראשון 1782–83" },
      ],
      [
        { en: "Bomb calorimeter", he: "קלורימטר פצצה" },
        { en: "A steel bomb in about 2 litres of water", he: "פצצת פלדה בכ־2 ליטרים של מים" },
        { en: "Rise in temperature, at constant volume", he: "עליית הטמפרטורה, בנפח קבוע" },
        { en: "Energy of fuels and foods", he: "אנרגיה של דלקים ומזונות" },
      ],
      [
        { en: "Coffee-cup calorimeter", he: "קלורימטר כוס קפה" },
        { en: "The solution itself", he: "התמיסה עצמה" },
        { en: "Rise or fall in temperature, at constant pressure", he: "עליית הטמפרטורה או ירידתה, בלחץ קבוע" },
        { en: "Heats of reaction in solution", he: "חום של תגובות בתמיסה" },
      ],
      [
        { en: "Electrical calorimeter", he: "קלורימטר חשמלי" },
        { en: "The sample, warmed by a heater", he: "הדגימה, שגוף חימום מחמם" },
        { en: "Electrical energy supplied and the rise in temperature", he: "האנרגיה החשמלית שסופקה ועליית הטמפרטורה" },
        { en: "Specific heats, also at very low temperature", he: "חום סגולי, גם בטמפרטורה נמוכה מאוד" },
      ],
      [
        { en: "Differential scanning calorimeter", he: "קלורימטר סריקה דיפרנציאלי" },
        { en: "A few milligrams of sample, beside a reference", he: "מיליגרמים ספורים של דגימה, לצד ייחוס" },
        { en: "Extra heating power against temperature", he: "הספק חימום נוסף לעומת הטמפרטורה" },
        { en: "Melting points, phase transitions, specific heat against temperature", he: "נקודות התכה, מעברי פאזה, חום סגולי לעומת הטמפרטורה" },
      ],
    ],
  },
  timeline: [
    {
      year: "1760",
      title: { en: "Heat lost equals heat gained", he: "החום שאבד שווה לחום שהתקבל" },
      text: {
        en: "[[person:joseph-black|Joseph Black]] in Glasgow analyses mixtures of water and mercury at different temperatures on the principle that the heat one gains is the heat the other loses, and finds that their capacities for heat differ.",
        he: "[[person:joseph-black|ג׳וזף בלק]] בגלזגו מנתח תערובות של מים וכספית בטמפרטורות שונות לפי העיקרון שהחום שהאחד מקבל הוא החום שהשני מאבד, ומוצא שקיבולי החום שלהם שונים.",
      },
    },
    {
      year: "1782–1783",
      title: { en: "The ice calorimeter", he: "קלורימטר הקרח" },
      text: {
        en: "Antoine Lavoisier and [[person:pierre-simon-laplace|Pierre-Simon Laplace]] measure heat by the amount of ice it melts. In his textbook of 1789 Lavoisier calls the apparatus a calorimeter.",
        he: "אנטואן לבואזיה ו[[person:pierre-simon-laplace|פייר־סימון לפלס]] מודדים חום לפי כמות הקרח שהוא מתיך. בספר הלימוד שלו מ־1789 לבואזיה קורא למתקן קלורימטר.",
      },
    },
    {
      year: "1819",
      title: { en: "Timing the cooling", he: "תזמון ההתקררות" },
      text: {
        en: "[[person:alexis-petit|Alexis Petit]] and [[person:pierre-louis-dulong|Pierre Louis Dulong]] measure the specific heats of thirteen elements from the time small samples take to cool, and check the method against mixtures.",
        he: "[[person:alexis-petit|אלכסיס פטי]] ו[[person:pierre-louis-dulong|פייר לואי דולון]] מודדים את החום הסגולי של שלושה־עשר יסודות לפי הזמן שלוקח לדגימות קטנות להתקרר, ובודקים את השיטה מול תערובות.",
      },
    },
    {
      year: "1850",
      title: { en: "Work into heat", he: "עבודה לחום" },
      text: {
        en: "[[person:james-prescott-joule|James Joule]] prints his paddle-wheel experiment: 772 foot-pounds of work warm a pound of water by one degree Fahrenheit. The rise he had to measure was about half a degree, on thermometers read to 1/200 of a degree.",
        he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]] מפרסם את ניסוי גלגל הכפות שלו: 772 רגל־ליברה של עבודה מחממות ליברה של מים במעלת פרנהייט אחת. העלייה שהיה עליו למדוד הייתה בערך חצי מעלה, במדי־חום שקראו עד ⁦1/200⁩ של מעלה.",
      },
    },
    {
      year: "1870s",
      title: { en: "The bomb", he: "הפצצה" },
      text: {
        en: "Marcellin Berthelot develops the first modern bomb calorimeter, for the heat of combustion.",
        he: "מרסלן ברטלו מפתח את קלורימטר הפצצה המודרני הראשון, למדידת חום השרפה.",
      },
    },
    {
      year: "1962",
      title: { en: "Scanning calorimetry", he: "קלורימטריית סריקה" },
      text: {
        en: "E. S. Watson and M. J. O'Neill develop the differential scanning calorimeter, which goes on sale the following year.",
        he: "E. S. Watson ו־M. J. O'Neill מפתחים את קלורימטר הסריקה הדיפרנציאלי, שיוצא למכירה בשנה שלאחר מכן.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is calorimetry used for?", he: "למה משמשת קלורימטריה?" },
      answer: {
        en: "To measure quantities of heat: the specific heat of a material, the heat needed to melt or boil it, the heat a chemical reaction gives off or takes in, and the energy content of fuels and foods.",
        he: "למדידת כמויות של חום: החום הסגולי של חומר, החום שדרוש כדי להתיך או להרתיח אותו, החום שתגובה כימית פולטת או קולטת, ותכולת האנרגיה של דלקים ומזונות.",
      },
    },
    {
      question: { en: "Why is water used in a calorimeter?", he: "למה משתמשים במים בקלורימטר?" },
      answer: {
        en: "Its specific heat is known very precisely and is large, 4.186 J/(g·K), so a modest amount of water can take up a lot of heat. It is also easy to stir, which keeps the whole of it at one temperature. The large specific heat has a cost: the rise is small and needs a fine thermometer.",
        he: "החום הסגולי שלהם ידוע בדיוק רב מאוד והוא גדול, ⁦4.186 J/(g·K)⁩, ולכן כמות צנועה של מים יכולה לקלוט הרבה חום. גם קל לבחוש אותם, וכך כולם נשארים בטמפרטורה אחת. לחום הסגולי הגדול יש מחיר: העלייה קטנה וצריך מד־חום עדין.",
      },
    },
    {
      question: { en: "What is the calorimeter constant?", he: "מהו קבוע הקלורימטר?" },
      answer: {
        en: "The heat capacity of the whole instrument, in joules per kelvin: how much heat it takes to warm the vessel, its water and its fittings by one kelvin. It is found by releasing a known amount of heat inside and measuring the rise.",
        he: "קיבול החום של המכשיר כולו, בג׳אול לקלווין: כמה חום דרוש כדי לחמם את הכלי, את המים שבו ואת האביזרים שלו בקלווין אחד. מוצאים אותו בשחרור כמות ידועה של חום בפנים ובמדידת העלייה.",
      },
    },
    {
      question: { en: "How does a bomb calorimeter work?", he: "איך עובד קלורימטר פצצה?" },
      answer: {
        en: "A weighed sample is burned in oxygen inside a sealed steel vessel that stands in water. The heat of the burning warms the vessel and the water, and the rise in temperature times the calorimeter constant is the energy released.",
        he: "דגימה שקולה נשרפת בחמצן בתוך כלי פלדה אטום שעומד במים. חום השרפה מחמם את הכלי ואת המים, ועליית הטמפרטורה כפול קבוע הקלורימטר היא האנרגיה שהשתחררה.",
      },
    },
    {
      question: { en: "What are the main sources of error in calorimetry?", he: "מהם מקורות השגיאה העיקריים בקלורימטריה?" },
      answer: {
        en: "Heat that leaks to or from the room, the heat taken up by the vessel itself, a sample that cools on its way into the water, poor stirring, and the small size of the temperature rise. The first is handled by the cooling correction and the second by the calorimeter constant.",
        he: "חום שדולף אל החדר או ממנו, החום שהכלי עצמו קולט, דגימה שמתקררת בדרכה אל המים, בחישה לקויה, והגודל הקטן של עליית הטמפרטורה. בראשון מטפל תיקון ההתקררות, ובשני קבוע הקלורימטר.",
      },
    },
  ],
  related: [
    "specific-heat-capacity",
    "heat",
    "calorie",
    "latent-heat",
    "thermal-equilibrium",
    "molar-heat-capacity",
    "mechanical-equivalent-of-heat",
    "thermometer",
  ],
  links: [
    {
      url: "https://web.lemoyne.edu/~giunta/blackheat.html",
      label: {
        en: "Joseph Black on mixtures of water and mercury, from his lectures (1803)",
        he: "ג׳וזף בלק על תערובות של מים וכספית, מתוך ההרצאות שלו (1803)",
      },
      publisher: "Le Moyne College, Classic Chemistry",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Calorimetry",
      label: { en: "Calorimetry in the Encyclopædia Britannica of 1911: heat losses and Rumford's way of balancing them", he: "קלורימטריה באנציקלופדיה בריטניקה מ־1911: איבודי חום והדרך של רמפורד לאזן אותם" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Calorimeter",
      label: {
        en: "Calorimeters: the ice calorimeter, the bomb, the coffee cup and others",
        he: "קלורימטרים: קלורימטר הקרח, הפצצה, כוס הקפה ואחרים",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Calorimetry",
      label: { en: "Calorimetry and its history", he: "הקלורימטריה וההיסטוריה שלה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Differential_scanning_calorimetry",
      label: { en: "Differential scanning calorimetry", he: "קלורימטריית סריקה דיפרנציאלית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://web.lemoyne.edu/~giunta/PETIT.html",
      label: {
        en: "Petit and Dulong (1819) on measuring specific heats by cooling",
        he: "פטי ודולון (1819) על מדידת חום סגולי בעזרת התקררות",
      },
      publisher: "Le Moyne College, Classic Chemistry",
    },
  ],
};
