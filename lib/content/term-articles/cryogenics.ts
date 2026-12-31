import type { TermArticle } from "./types";

const COLD = { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" } as const;
const FRIDGE = { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" } as const;

export const cryogenics: TermArticle = {
  seo: {
    title: { en: "Cryogenics: What It Is, How Cold It Starts and Its Uses", he: "קריוגניקה: מהי, מאיזו טמפרטורה היא מתחילה ולמה היא משמשת" },
    description: { en: "Cryogenics is the making and use of temperatures below about 120 K (−153 °C). The cold liquids, why helium is costly, uses in medicine, and the dangers.", he: "קריוגניקה היא ההפקה של טמפרטורות מתחת ל־⁦120 K⁩ בערך (⁦−153 °C⁩) והשימוש בהן. הנוזלים הקרים, למה הליום יקר, שימושים ברפואה והסכנות." },
  },
  definition: [
    { en: "Cryogenics is the science and engineering of very low temperatures: how to make them, how to keep them, and what matter does there. By convention it begins at 120 K, which is −153 °C. Cold above that line, down to a deep freezer or a tank of propane, counts as ordinary refrigeration.", he: "קריוגניקה היא המדע וההנדסה של טמפרטורות נמוכות מאוד: איך מגיעים אליהן, איך שומרים עליהן ומה החומר עושה שם. לפי המוסכמה היא מתחילה ב־⁦120 K⁩, שהם ⁦−153 °C⁩. קור שמעל הקו הזה, גם במקפיא עמוק או במכל של פרופאן, נחשב קירור רגיל." },
    { en: "The line is there for a reason. The main gases of the air, nitrogen, oxygen and argon, and also methane, hydrogen, neon and helium, all boil below 120 K. The fluids of ordinary refrigerators boil above it. A cold liquid used as a coolant is called a *cryogen*. The two that matter most are liquid nitrogen, at 77 K, and liquid helium, at 4.2 K.", he: "יש סיבה לכך שהקו נמצא שם. הגזים העיקריים של האוויר, חנקן, חמצן וארגון, וגם מתאן, מימן, נאון והליום, רותחים כולם מתחת ל־⁦120 K⁩. הזורמים של מקררים רגילים רותחים מעליו. נוזל קר שמשמש לקירור נקרא *נוזל קריוגני*. השניים החשובים ביותר הם חנקן נוזלי, ב־⁦77 K⁩, והליום נוזלי, ב־⁦4.2 K⁩." },
    {
      scene: "CryogenBoilOffScene",
      caption: { en: "The colder the liquid, the faster a leak of heat boils it away. Each point is one liquid at its boiling point. Its height tells how many litres are lost in an hour. Helium stands far above the rest. Choose a liquid and change the leak.", he: "ככל שהנוזל קר יותר, דליפת חום מרתיחה אותו מהר יותר. כל נקודה היא נוזל אחד בנקודת הרתיחה שלו. הגובה שלה אומר כמה ליטרים הולכים לאיבוד בשעה. ההליום נמצא הרבה מעל כל האחרים. בחרו נוזל ושנו את הדליפה." },
    },
    { en: "Helium is the hard case for two reasons. It takes very little heat to boil a litre of it, 63 times less than a litre of nitrogen. And carrying heat from 4.2 K up to room temperature takes at least 70 joules of work for every joule of heat, by the [[term:coefficient-of-performance|same rule]] that limits a kitchen refrigerator. This is why a laboratory saves its helium and is less careful with its nitrogen.", he: "ההליום הוא המקרה הקשה, משתי סיבות. צריך מעט מאוד חום כדי להרתיח ליטר שלו, פי 63 פחות מאשר לליטר חנקן. ולהעביר חום מ־⁦4.2 K⁩ עד טמפרטורת החדר עולה לפחות 70 ג׳אול של עבודה על כל ג׳אול של חום, לפי [[term:coefficient-of-performance|אותו כלל]] שמגביל מקרר במטבח. לכן מעבדה חוסכת בהליום שלה, ובחנקן היא מקפידה פחות." },
  ],
  sections: [
    {
      title: { en: "How cryogenic temperatures are made", he: "איך מגיעים לטמפרטורות קריוגניות" },
      blocks: [
        { en: "Most of cryogenics rests on three inventions. The first is a way to cool a gas without cold moving parts: let it expand through a narrow valve, the [[term:joule-thomson-effect|Joule–Thomson effect]]. The drop is small, so the second is a *counterflow heat exchanger*, in which the gas that has been cooled chills the gas that is about to be. Round after round the valve gets colder, until liquid drips out. The third is the [[term:dewar-flask|Dewar flask]], which keeps the liquid once you have it.", he: "רוב הקריוגניקה נשענת על שלוש המצאות. הראשונה היא דרך לקרר גז בלי חלקים נעים באזור הקר: נותנים לו להתפשט דרך שסתום צר, וזהו [[term:joule-thomson-effect|אפקט ג׳ול–תומסון]]. הירידה קטנה, ולכן השנייה היא *מחליף חום בזרימה נגדית*, שבו הגז שכבר התקרר מקרר את הגז שעוד לא. סיבוב אחרי סיבוב השסתום נעשה קר יותר, עד שמטפטף החוצה נוזל. השלישית היא [[term:dewar-flask|כלי דיואר]], ששומר על הנוזל אחרי שהשגתם אותו." },
        { en: "Hydrogen and helium need a start. At room temperature the valve warms them, so they are first cooled with another cold liquid or with an expansion engine.", he: "מימן והליום צריכים עזרה בהתחלה. בטמפרטורת החדר השסתום מחמם אותם, ולכן מקררים אותם קודם בנוזל קר אחר או במנוע התפשטות." },
        { en: "Many instruments today have no liquid to refill. A *cryocooler* sends pulses of helium gas through a cold finger and reaches 4 K from a wall socket. Below about 1 K other methods take over: [[term:adiabatic-demagnetisation|magnetic cooling]], the [[term:dilution-refrigerator|dilution refrigerator]], and for thin gases [[term:laser-cooling|laser light]].", he: "במכשירים רבים היום אין נוזל שצריך למלא מחדש. *מקרר קריוגני* שולח פעימות של גז הליום דרך אצבע קרה, ומגיע ל־⁦4 K⁩ מחיבור לשקע בקיר. מתחת ל־⁦1 K⁩ בערך באות במקומו שיטות אחרות: [[term:adiabatic-demagnetisation|קירור מגנטי]], [[term:dilution-refrigerator|מקרר המיהול]], ולגזים דלילים [[term:laser-cooling|אור לייזר]]." },
        {
          scene: "CoolingTimelineScene",
          caption: { en: "The early steps down were made with cold liquids, the last ones without. Round marks are solids and liquids, square ones the nuclear spins of a metal, diamonds clouds of atoms. Each step down the axis divides the temperature by a thousand.", he: "את הצעדים הראשונים למטה עשו עם נוזלים קרים, ואת האחרונים בלעדיהם. סימנים עגולים הם מוצקים ונוזלים, מרובעים הם הספינים הגרעיניים של מתכת, ומעוינים הם ענני אטומים. כל שנתה למטה על הציר מחלקת את הטמפרטורה באלף." },
        },
        { en: "How each method works, and where it stops, is the subject of the page on [[/thermodynamics/the-approach-to-absolute-zero|the approach to absolute zero]].", he: "איך כל שיטה פועלת, והיכן היא נעצרת, הוא הנושא של העמוד על [[/thermodynamics/the-approach-to-absolute-zero|הדרך אל האפס המוחלט]]." },
      ],
    },
    {
      title: { en: "What the cold is for", he: "בשביל מה צריך את הקור" },
      blocks: [
        { heading: { en: "Gases as goods", he: "גזים כסחורה" } },
        { en: "The largest use is the least noticed. Air is made liquid and distilled, like spirits, into oxygen, nitrogen and argon. The first big customer was welding, which needed pure oxygen for its flame. Natural gas is cooled to 112 K for shipping, because the liquid takes up some 600 times less room. Rockets carry liquid oxygen, and many burn it with liquid hydrogen.", he: "השימוש הגדול ביותר הוא זה ששמים לב אליו הכי פחות. הופכים אוויר לנוזל ומזקקים אותו, כמו משקה חריף, לחמצן, לחנקן ולארגון. הלקוח הגדול הראשון היה הריתוך, שצריך חמצן טהור ללהבה. גז טבעי מקררים ל־⁦112 K⁩ כדי להוביל אותו באוניות, כי הנוזל תופס בערך פי 600 פחות מקום. רקטות נושאות חמצן נוזלי, ורבות מהן שורפות אותו עם מימן נוזלי." },
        { heading: { en: "Magnets without resistance", he: "מגנטים בלי התנגדות" } },
        { en: "Many metals lose all electrical resistance when they are cold enough. A coil of such a wire can carry a huge current without heating up, and that makes strong magnets possible. The scanners used in hospitals for magnetic resonance imaging have such coils, cooled by helium. The largest cryogenic system in the world serves the Large Hadron Collider at CERN. It holds 120 tonnes of helium, and keeps the main magnets at 1.9 K, colder than empty space.", he: "מתכות רבות מאבדות את כל ההתנגדות החשמלית שלהן כשהן קרות מספיק. סליל של תיל כזה יכול לשאת זרם עצום בלי להתחמם, וכך אפשר לבנות מגנטים חזקים. בסורקים שבתי חולים משתמשים בהם לדימות בתהודה מגנטית יש סלילים כאלה, והליום מקרר אותם. המערכת הקריוגנית הגדולה בעולם משרתת את מאיץ ההדרונים הגדול ב־⁦CERN⁩. יש בה 120 טונות של הליום, והיא מחזיקה את המגנטים הראשיים ב־⁦1.9 K⁩, קר יותר מהחלל הריק." },
        { heading: { en: "Quiet detectors and frozen cells", he: "גלאים שקטים ותאים קפואים" } },
        { en: "Heat makes noise in a detector. Infrared cameras and telescopes are cooled so that they do not see their own glow. In biology, cells and blood are stored in liquid nitrogen or its vapour, and proteins are frozen so quickly that the water around them has no time to form crystals, then photographed in an electron microscope.", he: "חום יוצר רעש בגלאי. מצלמות וטלסקופים לתת־אדום מקררים כדי שלא יראו את הזוהר של עצמם. בביולוגיה שומרים תאים ודם בחנקן נוזלי או באדים שלו, וחלבונים מקפיאים מהר כל כך שלמים שסביבם אין זמן ליצור גבישים, ואז מצלמים אותם במיקרוסקופ אלקטרונים." },
      ],
    },
    {
      title: { en: "Why it is dangerous", he: "למה זה מסוכן" },
      blocks: [
        { en: "The best-known danger is a burn from the cold. The greater one is the gas. One litre of liquid nitrogen becomes about 700 litres of gas. In a small closed room that pushes out the oxygen, and a person gets no warning, because nitrogen has no smell. In a sealed vessel the same growth builds up pressure until the vessel bursts. In 2006 a nitrogen tank whose safety valves had been closed off exploded in a laboratory at Texas A&M University.", he: "הסכנה המוכרת ביותר היא כוויית קור. הסכנה הגדולה יותר היא הגז. ליטר אחד של חנקן נוזלי הופך ל־700 ליטרים בערך של גז. בחדר קטן וסגור הגז דוחק החוצה את החמצן, ולאדם אין שום אזהרה, כי לחנקן אין ריח. בכלי אטום אותה התפשטות מעלה את הלחץ עד שהכלי מתפוצץ. ב־2006 התפוצץ במעבדה באוניברסיטת ⁦Texas A&M⁩ מכל חנקן ששסתומי הביטחון שלו נחסמו." },
        { en: "Liquid nitrogen is also colder than the boiling point of oxygen. A surface at 77 K can therefore collect liquid oxygen from the air, and that makes many things burn fiercely. Rubber, many plastics and ordinary steel turn brittle in the cold and break when struck.", he: "חנקן נוזלי גם קר יותר מנקודת הרתיחה של חמצן. לכן משטח ב־⁦77 K⁩ יכול לאסוף חמצן נוזלי מהאוויר, ובנוכחותו דברים רבים בוערים בעוצמה רבה. גומי, סוגי פלסטיק רבים ופלדה רגילה נעשים שבירים בקור, ונשברים כשמכים בהם." },
      ],
    },
    {
      title: { en: "Cryogenics is not cryonics", he: "קריוגניקה אינה קריוניקה" },
      blocks: [
        { en: "*Cryonics* is the freezing of dead people in the hope that they can one day be revived. News reports often call it cryogenics by mistake. It uses liquid nitrogen, but it is not a branch of the science. *Cryobiology* is: it studies how living things respond to cold.", he: "*קריוניקה* היא הקפאה של אנשים מתים בתקווה שיום אחד יהיה אפשר להחזיר אותם לחיים. בחדשות קוראים לה לעיתים קרובות קריוגניקה, בטעות. היא משתמשת בחנקן נוזלי, אבל היא לא ענף של המדע הזה. *קריוביולוגיה* היא כן: היא חוקרת איך יצורים חיים מגיבים לקור." },
        { en: "The word itself is young. [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] made the adjective *cryogenic* in 1894 for the title of a paper about his laboratory in Leiden. It is Greek for “producing cold”.", he: "המילה עצמה צעירה. [[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] יצר את שם התואר *קריוגני* ב־1894, לכותרת של מאמר על המעבדה שלו בליידן. ביוונית פירושו ״מפיק קור״." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\dot V = \\frac{\\dot Q}{\\rho\\,L}",
      text: { en: "Volume of liquid lost each second when heat leaks in at the rate Q̇. ρ is the density of the liquid and L its heat of vaporisation per kilogram. One watt boils 1.4 litres of helium in an hour.", he: "נפח הנוזל שהולך לאיבוד בכל שנייה כשחום דולף פנימה בקצב ⁦Q̇⁩. ⁦ρ⁩ היא הצפיפות של הנוזל ו־L חום האידוי שלו לקילוגרם. ואט אחד מרתיח 1.4 ליטרים של הליום בשעה." },
      topic: COLD,
    },
    {
      tex: "P_{\\min} = \\dot Q\\,\\frac{T_h - T_c}{T_c}",
      text: { en: "Least power that carries heat from the cold temperature T_c up to a room at T_h, both in kelvin. For helium and a room at 300 K it is 70 watts for each watt.", he: "ההספק הקטן ביותר שמעביר חום מהטמפרטורה הקרה ⁦T_c⁩ אל חדר ב־⁦T_h⁩, שתיהן בקלווין. להליום ולחדר ב־⁦300 K⁩ הוא 70 ואט על כל ואט." },
      topic: FRIDGE,
    },
    {
      tex: "\\frac{V_{\\text{gas}}}{V_{\\text{liquid}}} = \\frac{\\rho}{M}\\,\\frac{RT}{P}",
      text: { en: "How much a cold liquid grows when it turns into gas at temperature T and pressure P. M is the mass of a mole. Nitrogen at 20 °C and one atmosphere: about 690.", he: "פי כמה גדל נוזל קר כשהוא הופך לגז בטמפרטורה T ובלחץ P. M היא המסה של מול. בחנקן ב־⁦20 °C⁩ ובאטמוספרה אחת: בערך 690." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
  ],
  table: {
    title: { en: "The cryogenic liquids", he: "הנוזלים הקריוגניים" },
    intro: { en: "At one atmosphere, from the NIST Chemistry WebBook. The last column is the liquid that one watt boils away in an hour.", he: "באטמוספרה אחת, מתוך ⁦NIST Chemistry WebBook⁩. העמודה האחרונה היא הנוזל שוואט אחד מרתיח בשעה." },
    header: [
      { en: "Liquid", he: "נוזל" }, { en: "Boils at", he: "רותח ב־" }, { en: "In °C", he: "ב־⁦°C⁩" }, { en: "Density", he: "צפיפות" }, { en: "Heat to boil 1 kg", he: "חום להרתחת ⁦1 kg⁩" }, { en: "Lost to 1 W", he: "אובדן מ־⁦1 W⁩" },
    ],
    rows: [
      [{ en: "Helium", he: "הליום" }, "4.22 K", "−268.9", "125 kg/m³", "20.6 kJ", "1.40 L/h"],
      [{ en: "Hydrogen", he: "מימן" }, "20.4 K", "−252.8", "70.8 kg/m³", "449 kJ", "0.113 L/h"],
      [{ en: "Neon", he: "נאון" }, "27.1 K", "−246.1", "1206 kg/m³", "85.8 kJ", "0.035 L/h"],
      [{ en: "Nitrogen", he: "חנקן" }, "77.4 K", "−195.8", "806 kg/m³", "199 kJ", "0.022 L/h"],
      [{ en: "Argon", he: "ארגון" }, "87.3 K", "−185.8", "1395 kg/m³", "161 kJ", "0.016 L/h"],
      [{ en: "Oxygen", he: "חמצן" }, "90.2 K", "−183.0", "1141 kg/m³", "213 kJ", "0.015 L/h"],
      [{ en: "Methane", he: "מתאן" }, "111.7 K", "−161.5", "422 kg/m³", "511 kJ", "0.017 L/h"],
    ],
  },
  timeline: [
    {
      year: "1877",
      title: { en: "A mist of oxygen", he: "ערפל של חמצן" },
      text: { en: "Louis Cailletet in Paris and Raoul Pictet in Geneva each see oxygen turn to liquid droplets, which are gone at once.", he: "לואי קאייטה בפריז וראול פיקטה בז׳נבה רואים, כל אחד לבדו, חמצן הופך לטיפות של נוזל שנעלמות מיד." },
    },
    {
      year: "1883",
      title: { en: "Enough to study", he: "מספיק כדי לחקור" },
      text: { en: "Zygmunt Wróblewski and Karol Olszewski in Kraków make liquid oxygen and nitrogen that stay long enough to be measured.", he: "זיגמונט ורובלבסקי וקרול אולשבסקי בקרקוב מפיקים חמצן וחנקן נוזליים שנשארים די זמן כדי למדוד אותם." },
    },
    {
      year: "1892",
      title: { en: "A vessel for the cold", he: "כלי לקור" },
      text: { en: "[[person:james-dewar|James Dewar]] keeps cold liquids in a silvered glass vessel with a vacuum in its wall. In 1898 he liquefies hydrogen.", he: "[[person:james-dewar|ג׳יימס דיואר]] שומר נוזלים קרים בכלי זכוכית מצופה כסף עם ריק בתוך הדופן. ב־1898 הוא הופך מימן לנוזל." },
    },
    {
      year: "1895",
      title: { en: "Liquid air by the hour", he: "אוויר נוזלי בלי הפסקה" },
      text: { en: "Carl von Linde in Germany and William Hampson in England join the valve to a heat exchanger and make liquid air without a break. Linde turns it into an industry.", he: "קרל פון לינדה בגרמניה וויליאם המפסון באנגליה מחברים את השסתום למחליף חום ומפיקים אוויר נוזלי ברציפות. לינדה הופך את זה לתעשייה." },
    },
    {
      year: "1908",
      title: { en: "The last gas", he: "הגז האחרון" },
      text: { en: "On 10 July [[person:heike-kamerlingh-onnes|Kamerlingh Onnes]] liquefies helium in Leiden. Three years later he finds that cold mercury has no electrical resistance.", he: "ב־10 ביולי הופך [[person:heike-kamerlingh-onnes|קמרלינג אונס]] הליום לנוזל בליידן. שלוש שנים אחר כך הוא מוצא שלכספית קרה אין התנגדות חשמלית." },
    },
    {
      year: "1923",
      title: { en: "A second helium laboratory", he: "מעבדת הליום שנייה" },
      text: { en: "John McLennan in Toronto makes liquid helium with a machine like the one in Leiden. Until then no other laboratory had it.", he: "ג׳ון מקלנן בטורונטו מפיק הליום נוזלי במכונה דומה לזו שבליידן. עד אז לא היה כזה בשום מעבדה אחרת." },
    },
    {
      year: "1971",
      title: { en: "A line at 120 K", he: "קו ב־⁦120 K⁩" },
      text: { en: "The International Congress of Refrigeration in Washington accepts 120 K as the boundary between refrigeration and cryogenics.", he: "הקונגרס הבינלאומי לקירור בוושינגטון מקבל את ⁦120 K⁩ כגבול שבין קירור רגיל לקריוגניקה." },
    },
  ],
  questions: [
    {
      question: { en: "What temperature is considered cryogenic?", he: "איזו טמפרטורה נחשבת קריוגנית?" },
      answer: { en: "Below about 120 K, or −153 °C. The limit is a convention, chosen because the gases once called permanent all boil below it.", he: "מתחת ל־⁦120 K⁩ בערך, שהם ⁦−153 °C⁩. הגבול הוא מוסכמה. הוא נבחר כי הגזים שפעם נקראו קבועים רותחים כולם מתחתיו." },
    },
    {
      question: { en: "What is the difference between cryogenics and cryonics?", he: "מה ההבדל בין קריוגניקה לקריוניקה?" },
      answer: { en: "Cryogenics is the science and engineering of very low temperatures. Cryonics is the practice of freezing dead people in the hope of reviving them later.", he: "קריוגניקה היא המדע וההנדסה של טמפרטורות נמוכות מאוד. קריוניקה היא הקפאה של אנשים מתים בתקווה להחזיר אותם לחיים בעתיד." },
    },
    {
      question: { en: "How cold is liquid nitrogen?", he: "כמה קר חנקן נוזלי?" },
      answer: { en: "77.4 K, or −195.8 °C, while it boils at one atmosphere. It cannot get warmer than that without turning into gas.", he: "⁦77.4 K⁩, שהם ⁦−195.8 °C⁩, בזמן שהוא רותח באטמוספרה אחת. הוא לא יכול להתחמם מעבר לזה בלי להפוך לגז." },
    },
    {
      question: { en: "Why is liquid helium used and not something cheaper?", he: "למה משתמשים בהליום נוזלי ולא במשהו זול יותר?" },
      answer: { en: "Below 14 K everything else is solid at ordinary pressure. Helium is the only liquid left, and most of the wires in superconducting magnets need less than 10 K.", he: "מתחת ל־⁦14 K⁩ כל השאר מוצק בלחץ רגיל. ההליום הוא הנוזל היחיד שנשאר, ורוב התילים במגנטים מוליכי־על צריכים פחות מ־⁦10 K⁩." },
    },
    {
      question: { en: "How are cryogenic liquids stored?", he: "איך שומרים נוזלים קריוגניים?" },
      answer: { en: "In double-walled vessels with a vacuum between the walls and an open or valved neck. They are never sealed, because the gas that boils off has to get out.", he: "בכלים עם שתי דפנות וריק ביניהן, ועם צוואר פתוח או צוואר עם שסתום. אף פעם לא אוטמים אותם, כי הגז שנוצר ברתיחה חייב לצאת." },
    },
  ],
  related: ["dewar-flask", "joule-thomson-effect", "dilution-refrigerator", "absolute-zero", "adiabatic-demagnetisation", "critical-temperature", "refrigerator", "superfluidity"],
  links: [
    { url: "https://trc.nist.gov/cryogenics/Papers/Review/2007-Historical_Summary_of_Cryogenics.pdf", label: { en: "Ray Radebaugh, Historical summary of cryogenic activity prior to 1950 (2007): the word, the liquefiers, the dates", he: "ריי רדבו, סיכום היסטורי של הפעילות הקריוגנית לפני 1950 (2007), באנגלית: המילה, המכונות להפיכת גזים לנוזל, התאריכים" }, publisher: "NIST" },
    { url: "https://en.wikipedia.org/wiki/Cryogenics", label: { en: "Cryogenics: the 120 K convention of 1971, uses, cryonics", he: "קריוגניקה: המוסכמה של ⁦120 K⁩ מ־1971, שימושים, קריוניקה" }, publisher: "Wikipedia" },
    { url: "https://webbook.nist.gov/chemistry/fluid/", label: { en: "Boiling points, densities and enthalpies of the cryogenic liquids", he: "נקודות רתיחה, צפיפויות ואנתלפיות של הנוזלים הקריוגניים" }, publisher: "NIST" },
    { url: "https://home.cern/science/engineering/cryogenics-low-temperatures-high-performance", label: { en: "The cryogenic system of the Large Hadron Collider", he: "המערכת הקריוגנית של מאיץ ההדרונים הגדול" }, publisher: "CERN" },
    { url: "https://en.wikipedia.org/wiki/Liquid_nitrogen", label: { en: "Liquid nitrogen: expansion, dangers and the accident of 2006", he: "חנקן נוזלי: ההתפשטות, הסכנות והתאונה מ־2006" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/pdf/1501.07154", label: { en: "Vittorio Parma, Cryostat design (2015): heat leaks and why accelerators use helium", he: "ויטוריו פארמה, תכנון קריוסטטים (2015), באנגלית: דליפות חום, ולמה מאיצים משתמשים בהליום" }, publisher: "arXiv" },
  ],
};
