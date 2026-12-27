import type { TermArticle } from "./types";

export const specificHeatCapacity: TermArticle = {
  seo: {
    title: {
      en: "Specific Heat Capacity: Meaning, Units and Table of Values",
      he: "קיבול חום סגולי: משמעות, יחידות וטבלת ערכים",
    },
    description: {
      en: "Specific heat capacity is the heat that warms one kilogram of a substance by one kelvin. Water: 4186 J/(kg·K). What it means, how it is measured, a table.",
      he: "קיבול חום סגולי הוא החום שמחמם קילוגרם אחד של חומר בקלווין אחד. במים: ⁦4186 J/(kg·K)⁩. מה משמעותו, איך מודדים אותו, וטבלה.",
    },
  },
  definition: [
    {
      en: "Specific heat capacity is the [[term:heat|heat]] needed to warm one kilogram of a substance by one kelvin. Its symbol is $c$ and its unit is the joule per kilogram and kelvin, J/(kg·K). A substance with a large specific heat warms slowly and cools slowly; one with a small specific heat changes [[term:temperature|temperature]] easily.",
      he: "קיבול חום סגולי הוא ה[[term:heat|חום]] שדרוש כדי לחמם קילוגרם אחד של חומר בקלווין אחד. מסמנים אותו $c$, והיחידה שלו היא ג׳אול לקילוגרם ולקלווין, ⁦J/(kg·K)⁩. חומר שהחום הסגולי שלו גדול מתחמם לאט ומתקרר לאט; חומר שהחום הסגולי שלו קטן משנה [[term:temperature|טמפרטורה]] בקלות.",
    },
    {
      en: "Water has $c = 4186$ J/(kg·K) and iron 449 J/(kg·K). Put a kilogram of each on the same stove, and the iron warms nine times as fast. A pan is hot in a minute, and the water in it takes many. The same numbers per gram are 4.186 and 0.449 J/(g·K), which is how tables usually print them.",
      he: "למים יש $c = 4186$ ⁦J/(kg·K)⁩ ולברזל ⁦449 J/(kg·K)⁩. שימו קילוגרם מכל אחד על אותן כיריים, והברזל יתחמם מהר פי תשעה. מחבת חמה בתוך דקה, והמים שבה צריכים דקות רבות. אותם מספרים לגרם הם 4.186 ו־⁦0.449 J/(g·K)⁩, וכך הם מודפסים בדרך כלל בטבלאות.",
    },
    {
      scene: "SpecificHeatBarScene",
      caption: {
        en: "Specific heats of nine substances near room temperature. Each bar is the heat in joules that warms one gram by one kelvin. Pick a bar to see how far one joule warms a gram of it. Water needs far more heat than any metal for the same rise.",
        he: "החום הסגולי של תשעה חומרים קרוב לטמפרטורת החדר. כל עמודה היא החום בג׳אול שמחמם גרם אחד בקלווין אחד. בחרו עמודה כדי לראות בכמה ג׳אול אחד מחמם גרם של החומר. לאותה עלייה המים צריכים הרבה יותר חום מכל מתכת.",
      },
    },
    {
      en: "The word *specific* means per unit of mass. The heat capacity of a particular object, in J/K, is its mass times the specific heat of its material: a 2 kg iron pan has $2 \\times 449 = 898$ J/K. The specific heat belongs to iron and is the same for a nail and a bridge.",
      he: "המילה *סגולי* פירושה ליחידת מסה. קיבול החום של עצם מסוים, ב־⁦J/K⁩, הוא המסה שלו כפול החום הסגולי של החומר שלו: למחבת ברזל של ⁦2 kg⁩ יש $2 \\times 449 = 898$ ⁦J/K⁩. החום הסגולי שייך לברזל, והוא זהה במסמר ובגשר.",
    },
  ],
  sections: [
    {
      title: { en: "How to use it", he: "איך משתמשים בו" },
      blocks: [
        {
          en: "Twice the mass needs twice the heat, and twice the rise in temperature needs twice the heat. So the heat $Q$ that warms a mass $m$ by $\\Delta T$ is $Q = mc\\,\\Delta T$. A kettle with 1.5 kg of water at 20 °C must supply $1.5 \\times 4186 \\times 80 \\approx 500{,}000$ J to reach the boil. A 2 kW element delivers 2000 J each second, so it takes a little over four minutes.",
          he: "מסה כפולה צריכה חום כפול, ועלייה כפולה בטמפרטורה צריכה חום כפול. לכן החום $Q$ שמחמם מסה $m$ ב־$\\Delta T$ הוא $Q = mc\\,\\Delta T$. קומקום עם ⁦1.5 kg⁩ של מים ב־⁦20 °C⁩ צריך לספק $1.5 \\times 4186 \\times 80 \\approx 500{,}000$ ג׳אול כדי להגיע לרתיחה. גוף חימום של ⁦2 kW⁩ מספק ⁦2000 J⁩ בכל שנייה, ולכן זה נמשך קצת יותר מארבע דקות.",
        },
        {
          en: "Read the other way, the formula says how much a temperature changes: $\\Delta T = Q/(mc)$. One joule warms a gram of water by 0.24 K and a gram of lead by 7.7 K. The formula works for cooling as well, with $Q$ the heat given off. It stops working when the substance melts or boils, because then heat goes in and the temperature stays where it is. That heat is the [[term:latent-heat|latent heat]].",
          he: "בקריאה הפוכה הנוסחה אומרת בכמה משתנה הטמפרטורה: $\\Delta T = Q/(mc)$. ג׳אול אחד מחמם גרם של מים ב־⁦0.24 K⁩ וגרם של עופרת ב־⁦7.7 K⁩. הנוסחה פועלת גם בקירור, ואז $Q$ הוא החום שנפלט. היא מפסיקה לפעול כשהחומר נמס או רותח, כי אז חום נכנס והטמפרטורה נשארת במקומה. החום הזה הוא [[term:latent-heat|החום הכמוס]].",
        },
      ],
    },
    {
      title: { en: "How it is measured", he: "איך מודדים אותו" },
      blocks: [
        {
          en: "The classical way is the method of mixtures. Heat a weighed sample to a known temperature, usually in boiling water, and drop it into a weighed amount of cool water in an insulated cup. Wait until both are at one temperature and read it. The heat the sample has lost is the heat the water has gained, and the specific heat of water is known, so the specific heat of the sample is the only unknown. This is [[term:calorimetry|calorimetry]].",
          he: "הדרך הקלאסית היא שיטת התערובות. חממו דגימה שקולה לטמפרטורה ידועה, בדרך כלל במים רותחים, והפילו אותה לכמות שקולה של מים קרים בכוס מבודדת. חכו עד ששניהם באותה טמפרטורה וקראו אותה. החום שהדגימה איבדה הוא החום שהמים קיבלו, והחום הסגולי של מים ידוע, ולכן החום הסגולי של הדגימה הוא הנעלם היחיד. זוהי [[term:calorimetry|קלורימטריה]].",
        },
        {
          scene: "CalorimeterMixtureScene",
          caption: {
            en: "A hot metal block cools in water, and the water hardly warms. The block goes into 200 g of water at 20 °C in an insulated cup, and the graph follows both temperatures to their common value. Change the metal and the mass to see what the final temperature tells about the block.",
            he: "גוש מתכת חם מתקרר במים, והמים כמעט אינם מתחממים. הגוש נכנס ל־⁦200 g⁩ של מים ב־⁦20 °C⁩ בכוס מבודדת, והגרף עוקב אחרי שתי הטמפרטורות עד לערך המשותף. שנו את המתכת ואת המסה כדי לראות מה הטמפרטורה הסופית מספרת על הגוש.",
          },
        },
        {
          en: "With 150 g of copper at 100 °C the figure ends at 25.2 °C. The copper has fallen by 74.8 K and the water has risen by 5.2 K. Working back, the water took $200 \\times 4.186 \\times 5.2 \\approx 4350$ J, so the copper's specific heat is $4350 \\div (150 \\times 74.8) \\approx 0.39$ J/(g·K). The small rise of the water against the large fall of the copper is the measurement.",
          he: "עם ⁦150 g⁩ של נחושת ב־⁦100 °C⁩ האיור מסתיים ב־⁦25.2 °C⁩. הנחושת ירדה ב־⁦74.8 K⁩ והמים עלו ב־⁦5.2 K⁩. בחישוב לאחור, המים קיבלו $200 \\times 4.186 \\times 5.2 \\approx 4350$ ג׳אול, ולכן החום הסגולי של הנחושת הוא $4350 \\div (150 \\times 74.8) \\approx 0.39$ ⁦J/(g·K)⁩. העלייה הקטנה של המים מול הירידה הגדולה של הנחושת היא המדידה.",
        },
        {
          en: "The other common way is to supply the heat electrically. A heater of known power $P$ runs for a time $t$ inside the sample, and $c = Pt/(m\\,\\Delta T)$. Modern instruments do this continuously while the temperature is swept, and record $c$ as a function of temperature.",
          he: "הדרך הנפוצה האחרת היא לספק את החום בחשמל. גוף חימום בהספק ידוע $P$ פועל זמן $t$ בתוך הדגימה, ו־$c = Pt/(m\\,\\Delta T)$. מכשירים מודרניים עושים זאת ברציפות בזמן שהטמפרטורה עולה בהדרגה, ורושמים את $c$ כפונקציה של הטמפרטורה.",
        },
      ],
    },
    {
      title: { en: "Why substances differ", he: "למה חומרים נבדלים זה מזה" },
      blocks: [
        {
          en: "Mostly because their atoms differ in mass. Heat goes into the motion of atoms, and near room temperature each atom of a solid takes about the same share, whatever the element. This is the [[term:dulong-petit-law|Dulong–Petit law]]. A gram of lead holds about an eighth as many atoms as a gram of aluminium, and it takes about a seventh as much heat per kelvin. Counted per [[term:mole|mole]] of atoms and not per gram, the metals come out alike; this count is the [[term:molar-heat-capacity|molar heat capacity]]. In the first figure, switch to \"per mole of atoms\" to see it.",
          he: "בעיקר משום שהמסות של האטומים שלהם שונות. החום הולך לתנועה של אטומים, וקרוב לטמפרטורת החדר כל אטום במוצק מקבל בערך אותו חלק, יהיה היסוד אשר יהיה. זהו [[term:dulong-petit-law|חוק דולון–פטי]]. בגרם עופרת יש בערך שמינית ממספר האטומים שבגרם אלומיניום, והוא צריך בערך שביעית מהחום לכל קלווין. כשסופרים לפי [[term:mole|מול]] של אטומים ולא לפי גרם, המתכות יוצאות דומות; הספירה הזאת היא [[term:molar-heat-capacity|קיבול החום המולרי]]. באיור הראשון, עברו ל״למול אטומים״ כדי לראות זאת.",
        },
        {
          en: "Water stands high for two reasons. Its atoms are light, so a gram contains many of them: four and a half times as many as a gram of aluminium. And in the liquid, the hydrogen bonds between molecules keep bending and breaking as the temperature rises, which takes energy on top of the energy of motion. Ice lacks the second effect, and its specific heat is half that of the liquid.",
          he: "הערך של מים גבוה משתי סיבות. האטומים שלהם קלים, ולכן יש רבים מהם בגרם: פי ארבעה וחצי מאשר בגרם אלומיניום. ובנוזל, קשרי המימן בין המולקולות ממשיכים להתכופף ולהישבר כשהטמפרטורה עולה, וזה דורש אנרגיה נוסף על אנרגיית התנועה. בקרח אין האפקט השני, והחום הסגולי שלו הוא חצי מזה של הנוזל.",
        },
        {
          en: "Among common liquids only ammonia, with 4.70 J/(g·K), exceeds water. The highest value of any substance at room temperature belongs to hydrogen gas, 14.3 J/(g·K), because its molecules are the lightest there are.",
          he: "בין הנוזלים הנפוצים רק האמוניה, עם ⁦4.70 J/(g·K)⁩, עולה על המים. הערך הגבוה ביותר של חומר כלשהו בטמפרטורת החדר שייך לגז מימן, ⁦14.3 J/(g·K)⁩, כי המולקולות שלו הן הקלות ביותר שיש.",
        },
      ],
    },
    {
      title: { en: "Not quite a constant", he: "לא קבוע לגמרי" },
      blocks: [
        {
          en: "A table gives one number per substance, but $c$ depends on the conditions. It changes with temperature: for water by about one percent between 0 °C and 100 °C, and for solids many times over between room temperature and the deep cold, where every specific heat falls towards zero. It changes with the state: ice has 2.09 J/(g·K), liquid water 4.186 and steam 2.01.",
          he: "בטבלה יש מספר אחד לכל חומר, אבל $c$ תלוי בתנאים. הוא משתנה עם הטמפרטורה: במים בערך באחוז אחד בין ⁦0 °C⁩ ל־⁦100 °C⁩, ובמוצקים פי כמה וכמה בין טמפרטורת החדר לקור העמוק, שם כל חום סגולי יורד לעבר אפס. הוא משתנה עם מצב הצבירה: לקרח יש ⁦2.09 J/(g·K)⁩, למים נוזליים 4.186 ולקיטור 2.01.",
        },
        {
          en: "For a gas it also depends on how the heating is done. A gas kept at constant pressure expands and does work as it warms, so it needs more heat than the same gas in a rigid vessel. Air takes 1.01 J/(g·K) at constant pressure and 0.72 at constant volume. Tables for gases say which one they list; for solids and liquids the difference is small and the value is the one at constant pressure.",
          he: "בגז הוא תלוי גם בדרך החימום. גז שמוחזק בלחץ קבוע מתפשט ועושה עבודה כשהוא מתחמם, ולכן הוא צריך יותר חום מאותו גז בכלי קשיח. אוויר צריך ⁦1.01 J/(g·K)⁩ בלחץ קבוע ו־0.72 בנפח קבוע. טבלאות של גזים מציינות איזה מהם הן מביאות; במוצקים ובנוזלים ההבדל קטן, והערך הוא זה שבלחץ קבוע.",
        },
        {
          en: "The slight change with temperature is the reason the [[term:calorie|calorie]] has more than one definition. A calorie was the heat that warms a gram of water by one degree, so its size depended on where the degree was taken: the 15 °C calorie is 4.186 J, and the thermochemical calorie is fixed at 4.184 J.",
          he: "השינוי הקל עם הטמפרטורה הוא הסיבה לכך של[[term:calorie|קלוריה]] יש יותר מהגדרה אחת. קלוריה הייתה החום שמחמם גרם של מים במעלה אחת, ולכן גודלה היה תלוי במקום שבו נלקחה המעלה: קלוריית ⁦15 °C⁩ היא ⁦4.186 J⁩, והקלוריה התרמוכימית קבועה ב־⁦4.184 J⁩.",
        },
      ],
    },
    {
      title: { en: "Where it matters", he: "היכן זה חשוב" },
      blocks: [
        {
          en: "A cubic metre of water that cools by one kelvin gives off 4.2 million joules, enough to warm about 3500 cubic metres of air by one kelvin. Seas and lakes therefore change temperature slowly, and they keep the climate of a coast milder than that of the land far from it. On a summer beach the dry sand, with 0.84 J/(g·K), is hot by noon while the sea has hardly changed.",
          he: "מטר מעוקב של מים שמתקרר בקלווין אחד פולט 4.2 מיליון ג׳אול, די כדי לחמם בערך 3500 מטר מעוקב של אוויר בקלווין אחד. לכן ימים ואגמים משנים טמפרטורה לאט, ואקלים החוף מתון מזה של האזורים הרחוקים מהים. בחוף בקיץ החול היבש, עם ⁦0.84 J/(g·K)⁩, לוהט כבר בצהריים, והים כמעט לא השתנה.",
        },
        {
          en: "Engineers choose water to carry heat for the same reason: in a car engine, a radiator or a power station, each kilogram moves a lot of heat for a small rise in temperature. The human body is mostly water and has about 3 J/(g·K), which helps it hold a steady temperature.",
          he: "מאותה סיבה בוחרים מהנדסים במים כדי להעביר חום: במנוע של מכונית, ברדיאטור או בתחנת כוח, כל קילוגרם מעביר הרבה חום בעלייה קטנה של הטמפרטורה. גוף האדם הוא ברובו מים ויש לו בערך ⁦3 J/(g·K)⁩, וזה עוזר לו לשמור על טמפרטורה יציבה.",
        },
      ],
    },
    {
      title: { en: "Where the idea came from", he: "מאין בא הרעיון" },
      blocks: [
        {
          en: "[[person:joseph-black|Joseph Black]], professor at Glasgow, reached it in 1760 from an experiment that [[person:daniel-fahrenheit|Daniel Fahrenheit]] had made for the Dutch physician Herman Boerhaave. Equal volumes of water at 100 degrees and mercury at 150 degrees do not settle at 125, as two lots of water would, but at 120: the mercury cools by 30 degrees while the water warms by only 20. Black concluded: \"Quicksilver, therefore, has less capacity for the matter of heat than water.\" He thought of heat as a fluid that bodies contain, and the word *capacity* is left from that picture. Today a specific heat is understood as the energy that must cross into a body to raise its temperature. The story is told on the page about [[/thermodynamics/heat-capacity-and-calorimetry|heat capacity and calorimetry]].",
          he: "[[person:joseph-black|ג׳וזף בלק]], פרופסור בגלזגו, הגיע אליו ב־1760 מתוך ניסוי ש[[person:daniel-fahrenheit|דניאל פרנהייט]] עשה בשביל הרופא ההולנדי הרמן בורהבה. נפחים שווים של מים ב־100 מעלות ושל כספית ב־150 מעלות אינם מתייצבים ב־125, כמו שתי מנות של מים, אלא ב־120: הכספית מתקררת ב־30 מעלות והמים מתחממים רק ב־20. בלק הסיק: ״לכספית יש אפוא קיבול קטן יותר לחומר החום מאשר למים״. הוא חשב על חום כנוזל שגופים מכילים, והמילה *קיבול* נשארה מהתמונה הזאת. היום מבינים חום סגולי כאנרגיה שחייבת לעבור אל הגוף כדי להעלות את הטמפרטורה שלו. הסיפור מסופר בעמוד על [[/thermodynamics/heat-capacity-and-calorimetry|קיבול חום וקלורימטריה]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = m\\,c\\,\\Delta T",
      text: {
        en: "Heat Q that warms a mass m by ΔT. With m in kilograms and c in J/(kg·K) the heat is in joules. A temperature difference is the same number in kelvin and in degrees Celsius.",
        he: "החום Q שמחמם מסה m ב־ΔT. כאשר m בקילוגרמים ו־c ב־⁦J/(kg·K)⁩, החום בג׳אול. הפרש טמפרטורות הוא אותו מספר בקלווין ובמעלות צלזיוס.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "c = \\frac{Q}{m\\,\\Delta T}",
      text: {
        en: "The definition, read as a measurement: supply a known heat to a known mass and divide by the rise in temperature.",
        he: "ההגדרה, כמתכון למדידה: ספקו חום ידוע למסה ידועה, וחלקו בעליית הטמפרטורה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "m_s\\,c_s\\,(T_s - T_{\\text{eq}}) = m_w\\,c_w\\,(T_{\\text{eq}} - T_w)",
      text: {
        en: "The method of mixtures. A hot sample s and cool water w end at the temperature T_eq; the heat one loses is the heat the other gains. Everything but c_s can be weighed or read from a thermometer.",
        he: "שיטת התערובות. דגימה חמה s ומים קרים w מגיעים בסוף לטמפרטורה T_eq; החום שהאחד מאבד הוא החום שהשני מקבל. את הכול חוץ מ־c_s אפשר לשקול או לקרוא ממד־חום.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "\\Delta T = \\frac{P\\,t}{m\\,c}",
      text: {
        en: "Rise in temperature when a heater of power P runs for a time t and no heat escapes. A 2 kW kettle warms 1.5 kg of water by 0.32 K each second.",
        he: "עליית הטמפרטורה כשגוף חימום בהספק P פועל זמן t ושום חום אינו בורח. קומקום של ⁦2 kW⁩ מחמם ⁦1.5 kg⁩ של מים ב־⁦0.32 K⁩ בכל שנייה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
    {
      tex: "C = M\\,c",
      text: {
        en: "Molar heat capacity C from the specific heat and the molar mass M. For iron, 55.8 g/mol × 0.449 J/(g·K) = 25.1 J/(mol·K).",
        he: "קיבול החום המולרי C מתוך החום הסגולי והמסה המולרית M. בברזל, ⁦55.8 g/mol × 0.449 J/(g·K) = 25.1 J/(mol·K)⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
  ],
  table: {
    title: {
      en: "Specific heat capacities near room temperature",
      he: "קיבול חום סגולי קרוב לטמפרטורת החדר",
    },
    intro: {
      en: "In J/(g·K), which is the same number as kJ/(kg·K); multiply by 1000 for J/(kg·K). At atmospheric pressure; the gases at constant pressure. The last column is how far one kilojoule warms one kilogram.",
      he: "ב־⁦J/(g·K)⁩, שהוא אותו מספר כמו ⁦kJ/(kg·K)⁩; הכפילו ב־1000 כדי לקבל ⁦J/(kg·K)⁩. בלחץ אטמוספרי; הגזים בלחץ קבוע. העמודה האחרונה אומרת בכמה קילו־ג׳אול אחד מחמם קילוגרם אחד.",
    },
    header: [
      { en: "Substance", he: "חומר" },
      { en: "c, J/(g·K)", he: "⁦c, J/(g·K)⁩" },
      { en: "Relative to water", he: "ביחס למים" },
      { en: "1 kJ warms 1 kg by", he: "⁦1 kJ⁩ מחמם ⁦1 kg⁩ ב־" },
    ],
    rows: [
      [{ en: "Hydrogen (gas)", he: "מימן (גז)" }, "14.3", "3.42", "0.07 K"],
      [{ en: "Helium (gas)", he: "הליום (גז)" }, "5.19", "1.24", "0.19 K"],
      [{ en: "Ammonia (liquid)", he: "אמוניה (נוזל)" }, "4.70", "1.12", "0.21 K"],
      [{ en: "Water", he: "מים" }, "4.186", "1", "0.24 K"],
      [{ en: "Ethanol", he: "אתנול" }, "2.44", "0.58", "0.41 K"],
      [{ en: "Petrol (octane)", he: "בנזין (אוקטן)" }, "2.22", "0.53", "0.45 K"],
      [{ en: "Ice, just below 0 °C", he: "קרח, מעט מתחת ל־⁦0 °C⁩" }, "2.09", "0.50", "0.48 K"],
      [{ en: "Steam at 100 °C", he: "קיטור ב־⁦100 °C⁩" }, "2.01", "0.48", "0.50 K"],
      [{ en: "Wood", he: "עץ" }, { en: "about 1.7", he: "בערך 1.7" }, "0.41", "0.59 K"],
      [{ en: "Air", he: "אוויר" }, "1.01", "0.24", "0.99 K"],
      [{ en: "Aluminium", he: "אלומיניום" }, "0.897", "0.21", "1.11 K"],
      [{ en: "Concrete", he: "בטון" }, "0.88", "0.21", "1.14 K"],
      [{ en: "Glass", he: "זכוכית" }, "0.84", "0.20", "1.19 K"],
      [{ en: "Sand", he: "חול" }, "0.835", "0.20", "1.20 K"],
      [{ en: "Granite", he: "גרניט" }, "0.79", "0.19", "1.27 K"],
      [{ en: "Diamond", he: "יהלום" }, "0.509", "0.12", "1.96 K"],
      [{ en: "Iron", he: "ברזל" }, "0.449", "0.11", "2.23 K"],
      [{ en: "Copper", he: "נחושת" }, "0.385", "0.092", "2.60 K"],
      [{ en: "Silver", he: "כסף" }, "0.233", "0.056", "4.29 K"],
      [{ en: "Mercury", he: "כספית" }, "0.140", "0.033", "7.14 K"],
      [{ en: "Lead", he: "עופרת" }, "0.130", "0.031", "7.69 K"],
      [{ en: "Gold", he: "זהב" }, "0.129", "0.031", "7.75 K"],
    ],
  },
  timeline: [
    {
      year: "1760",
      title: { en: "Capacity for heat", he: "קיבול לחום" },
      text: {
        en: "[[person:joseph-black|Joseph Black]] sees that mercury and water mixed at different temperatures do not share heat by mass or by volume, and concludes that each substance has its own capacity for heat.",
        he: "[[person:joseph-black|ג׳וזף בלק]] רואה שכספית ומים שמערבבים בטמפרטורות שונות אינם מתחלקים בחום לפי המסה וגם לא לפי הנפח, ומסיק שלכל חומר יש קיבול חום משלו.",
      },
    },
    {
      year: "1782–1783",
      title: { en: "Heat measured by melting ice", he: "חום שנמדד בהתכת קרח" },
      text: {
        en: "In Paris, Antoine Lavoisier and [[person:pierre-simon-laplace|Pierre-Simon Laplace]] use the first ice calorimeter, which measures a quantity of heat by the amount of ice it melts.",
        he: "בפריז משתמשים אנטואן לבואזיה ו[[person:pierre-simon-laplace|פייר־סימון לפלס]] בקלורימטר הקרח הראשון, שמודד כמות חום לפי כמות הקרח שהיא מתיכה.",
      },
    },
    {
      year: "1803",
      title: { en: "Black's lectures in print", he: "ההרצאות של בלק בדפוס" },
      text: {
        en: "The lectures in which Black taught his findings on heat, edited by John Robison, are printed four years after his death.",
        he: "ההרצאות שבהן לימד בלק את ממצאיו על חום, בעריכת ג׳ון רוביסון, נדפסות ארבע שנים אחרי מותו.",
      },
    },
    {
      year: "1819",
      title: { en: "The same for every atom", he: "אותו דבר לכל אטום" },
      text: {
        en: "[[person:alexis-petit|Alexis Petit]] and [[person:pierre-louis-dulong|Pierre Louis Dulong]] find that the specific heat of a solid element times its atomic weight is always about the same.",
        he: "[[person:alexis-petit|אלכסיס פטי]] ו[[person:pierre-louis-dulong|פייר לואי דולון]] מוצאים שהחום הסגולי של יסוד מוצק כפול המשקל האטומי שלו הוא תמיד בערך אותו מספר.",
      },
    },
    {
      year: "1850",
      title: { en: "The specific heat of water in units of work", he: "החום הסגולי של מים ביחידות של עבודה" },
      text: {
        en: "[[person:james-prescott-joule|James Joule]] prints his paddle-wheel measurement: stirring water with falling weights, 772 foot-pounds of work warm a pound of water by one degree Fahrenheit. That is 4.16 J for each gram and kelvin, within one percent of the modern value.",
        he: "[[person:james-prescott-joule|ג׳יימס ג׳ול]] מפרסם את המדידה שלו בגלגל הכפות: כשמשקולות נופלות בוחשות מים, 772 רגל־ליברה של עבודה מחממות ליברה של מים במעלת פרנהייט אחת. אלה ⁦4.16 J⁩ לכל גרם וקלווין, קרוב לערך המודרני עד כדי אחוז אחד.",
      },
    },
    {
      year: "1907",
      title: { en: "Why specific heats fall in the cold", he: "למה החום הסגולי יורד בקור" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] explains the low specific heat of diamond, and of all solids at low temperature, with quanta of vibration.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] מסביר את החום הסגולי הנמוך של יהלום, ושל כל המוצקים בטמפרטורה נמוכה, בעזרת קוונטים של תנודה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the specific heat capacity of water?", he: "מהו קיבול החום הסגולי של מים?" },
      answer: {
        en: "4186 J/(kg·K), or 4.186 J/(g·K), at 15 °C; this is the same as 1 calorie per gram and degree. It varies by about one percent between 0 °C and 100 °C, and tables for 25 °C give 4.18.",
        he: "⁦4186 J/(kg·K)⁩, או ⁦4.186 J/(g·K)⁩, ב־⁦15 °C⁩; זה שווה ל־⁦1⁩ קלוריה לגרם ולמעלה. הוא משתנה בערך באחוז אחד בין ⁦0 °C⁩ ל־⁦100 °C⁩, וטבלאות ל־⁦25 °C⁩ נותנות 4.18.",
      },
    },
    {
      question: {
        en: "What is the difference between heat capacity and specific heat capacity?",
        he: "מה ההבדל בין קיבול חום לקיבול חום סגולי?",
      },
      answer: {
        en: "Heat capacity belongs to an object and is measured in J/K: the heat that warms that object by one kelvin. Specific heat capacity belongs to a material and is measured in J/(kg·K): the heat capacity of one kilogram of it.",
        he: "קיבול חום שייך לעצם ונמדד ב־⁦J/K⁩: החום שמחמם את העצם הזה בקלווין אחד. קיבול חום סגולי שייך לחומר ונמדד ב־⁦J/(kg·K)⁩: קיבול החום של קילוגרם אחד ממנו.",
      },
    },
    {
      question: { en: "Why does water have such a high specific heat?", he: "למה החום הסגולי של מים גבוה כל כך?" },
      answer: {
        en: "Its atoms are light, so each gram holds many of them, and each atom takes its share of heat. In addition, warming liquid water bends and breaks hydrogen bonds between the molecules, and that takes extra energy.",
        he: "האטומים שלהם קלים, ולכן יש רבים מהם בכל גרם, וכל אטום מקבל את חלקו בחום. נוסף על כך, חימום של מים נוזליים מכופף ושובר קשרי מימן בין המולקולות, וזה דורש עוד אנרגיה.",
      },
    },
    {
      question: { en: "Does a high specific heat mean a substance is a good insulator?", he: "האם חומר שהחום הסגולי שלו גבוה הוא מבודד טוב?" },
      answer: {
        en: "No. Specific heat says how much heat a substance takes up per degree. How quickly heat passes through it is a different property, the thermal conductivity. Water has a high specific heat and still carries heat away from a hand quickly.",
        he: "לא. החום הסגולי אומר כמה חום קולט החומר לכל מעלה. כמה מהר חום עובר דרכו זו תכונה אחרת, המוליכות התרמית. למים יש חום סגולי גבוה, ובכל זאת הם מרחיקים חום מהיד במהירות.",
      },
    },
    {
      question: { en: "What are the units of specific heat capacity?", he: "מהן היחידות של קיבול חום סגולי?" },
      answer: {
        en: "In SI, joules per kilogram and kelvin, J/(kg·K). Tables often use J/(g·K), a thousand times smaller in number. Older tables use cal/(g·°C), in which water is 1; engineers in the United States use BTU/(lb·°F), in which water is also 1.",
        he: "ב־SI, ג׳אול לקילוגרם ולקלווין, ⁦J/(kg·K)⁩. בטבלאות משתמשים לעתים קרובות ב־⁦J/(g·K)⁩, ואז המספר קטן פי אלף. טבלאות ישנות יותר משתמשות ב־⁦cal/(g·°C)⁩, ובהן הערך של מים הוא 1; מהנדסים בארצות הברית משתמשים ב־⁦BTU/(lb·°F)⁩, וגם שם הערך של מים הוא 1.",
      },
    },
  ],
  related: [
    "molar-heat-capacity",
    "calorimetry",
    "heat",
    "calorie",
    "dulong-petit-law",
    "latent-heat",
    "temperature",
    "cv-cp",
  ],
  links: [
    {
      url: "https://web.lemoyne.edu/~giunta/blackheat.html",
      label: {
        en: "Joseph Black on the capacity of bodies for heat, from his lectures (1803)",
        he: "ג׳וזף בלק על הקיבול של גופים לחום, מתוך ההרצאות שלו (1803)",
      },
      publisher: "Le Moyne College, Classic Chemistry",
    },
    {
      url: "https://en.wikipedia.org/wiki/Specific_heat_capacity",
      label: {
        en: "Specific heat capacity: definition, units and history",
        he: "קיבול חום סגולי: הגדרה, יחידות והיסטוריה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Table_of_specific_heat_capacities",
      label: {
        en: "Table of specific heat capacities of elements, liquids, gases and building materials",
        he: "טבלת קיבול החום הסגולי של יסודות, נוזלים, גזים וחומרי בנייה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Properties_of_water",
      label: {
        en: "Properties of water: specific heat of water, ice and steam",
        he: "תכונות המים: החום הסגולי של מים, קרח וקיטור",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Calorimeter",
      label: {
        en: "The ice calorimeter of Lavoisier and Laplace, winter of 1782–83",
        he: "קלורימטר הקרח של לבואזיה ולפלס, חורף 1782–83",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://web.lemoyne.edu/~giunta/PETIT.html",
      label: { en: "Petit and Dulong's paper of 1819, in English", he: "המאמר של פטי ודולון מ־1819, באנגלית" },
      publisher: "Le Moyne College, Classic Chemistry",
    },
  ],
};
