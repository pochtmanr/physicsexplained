import type { TermArticle } from "./types";

export const degreesOfFreedom: TermArticle = {
  seo: {
    title: { en: "Degrees of Freedom in Physics: Meaning and How to Count", he: "דרגות חופש בפיזיקה: משמעות ואיך סופרים אותן" },
    description: { en: "Degrees of freedom are the independent ways a thing can move. Count them for a molecule, see why some are asleep, and read them off a heat capacity.", he: "דרגות חופש הן הדרכים הבלתי תלויות שבהן דבר יכול לנוע. ספרו אותן במולקולה, ראו למה חלקן רדומות, וקראו אותן מקיבול החום." },
  },
  definition: [
    { en: "The degrees of freedom of a thing are the independent ways in which it can move. A train on a straight track has one: a single number, the distance along the track, says where it is. A ball that can go anywhere in a room has three. A brick thrown through the air has six, three for where it is and three for how it is turned.", he: "דרגות החופש של דבר הן הדרכים הבלתי תלויות שבהן הוא יכול לנוע. לרכבת על מסילה ישרה יש אחת: מספר יחיד, המרחק לאורך המסילה, אומר איפה היא. לכדור שיכול להגיע לכל מקום בחדר יש שלוש. ללבנה שנזרקת באוויר יש שש, שלוש למקום שבו היא נמצאת ושלוש לכיוון שאליו היא מופנית." },
    { en: "In the physics of heat the words have a second, slightly different meaning. There they count the ways in which a molecule can hold energy, because each of them takes a share of the [[term:heat|heat]] that flows into a gas. The number is written $f$. A helium atom has $f = 3$, and a nitrogen molecule at room temperature has $f = 5$.", he: "בתורת החום יש למילים משמעות שנייה, שונה במקצת. שם הן סופרות את הדרכים שבהן מולקולה יכולה להחזיק אנרגיה, כי כל אחת מהן לוקחת חלק מה[[term:heat|חום]] שזורם אל הגז. את המספר מסמנים ב־$f$. לאטום הליום יש $f = 3$, ולמולקולת חנקן בטמפרטורת החדר יש $f = 5$." },
    {
      scene: "DegreesOfFreedomScene",
      caption: { en: "The ways a molecule can hold energy, drawn and counted. Choose helium, nitrogen or an atom in a crystal. Every tile is one way to hold energy. An empty tile belongs to a motion that exists but takes almost nothing at this temperature.", he: "הדרכים שבהן מולקולה יכולה להחזיק אנרגיה, בציור ובספירה. בחרו בהליום, בחנקן או באטום בגביש. כל אריח הוא דרך אחת להחזיק אנרגיה. אריח ריק שייך לתנועה שקיימת, אבל כמעט לא לוקחת דבר בטמפרטורה הזאת." },
    },
    { en: "The two meanings agree for flying and for turning, and differ for vibration. A vibration is one way of moving, but it holds energy in two forms: energy of motion and energy of stretch, like a weight on a spring. For heat it counts twice.", he: "שתי המשמעויות מסכימות במעוף ובסיבוב, ונבדלות ברטט. רטט הוא דרך תנועה אחת, אבל הוא מחזיק אנרגיה בשתי צורות: אנרגיית תנועה ואנרגיית מתיחה, כמו משקולת על קפיץ. לעניין החום הוא נספר פעמיים." },
  ],
  sections: [
    {
      title: { en: "How to count them for a molecule", he: "איך סופרים אותן במולקולה" },
      blocks: [
        { en: "Start with the atoms. One atom needs three numbers to say where it is, so a molecule of $N$ atoms has $3N$ ways of moving. Joining the atoms does not change that number. It only sorts the ways into three kinds.", he: "התחילו מהאטומים. לאטום אחד צריך שלושה מספרים כדי לומר איפה הוא, ולכן למולקולה של $N$ אטומים יש $3N$ דרכי תנועה. החיבור בין האטומים לא משנה את המספר הזה. הוא רק ממיין את הדרכים לשלושה סוגים." },
        { en: "The molecule can fly as a whole: always 3. It can turn: 3 for most shapes, but only 2 for a molecule whose atoms lie in one line, because turning about that line moves no atom. All the rest are vibrations of its bonds. A pair of atoms has 6 ways in all: 3 of flight, 2 of turning and 1 vibration. Water, which is bent, has 9: 3 and 3 and 3 vibrations. Carbon dioxide has 9 too, but its atoms lie in one line, so it has only 2 of turning and 4 vibrations.", he: "המולקולה יכולה לעוף כגוף אחד: תמיד 3. היא יכולה להסתובב: 3 ברוב הצורות, אבל רק 2 במולקולה שהאטומים שלה מונחים על קו אחד, כי סיבוב סביב הקו הזה לא מזיז אף אטום. כל השאר הם רטטים של הקשרים. לזוג אטומים יש 6 דרכים בסך הכול: 3 של מעוף, 2 של סיבוב ורטט 1. למים, שהמולקולה שלהם כפופה, יש 9: 3 ועוד 3 ועוד 3 רטטים. גם לפחמן דו־חמצני יש 9, אבל האטומים שלו מונחים על קו אחד, ולכן יש לו רק 2 של סיבוב ו־4 רטטים." },
        { heading: { en: "From ways of moving to shares of energy", he: "מדרכי תנועה לחלקים של אנרגיה" } },
        { en: "Each way of flying or turning holds one kind of energy, proportional to the square of a speed. Each vibration holds two, one with the square of a speed and one with the square of a stretch. So a pair of atoms has $3 + 2 + 2 = 7$ squares, water has $3 + 3 + 6 = 12$ and carbon dioxide $3 + 2 + 8 = 13$. In classical physics every square holds the same average energy, $\\tfrac12 k_BT$. This is the [[term:equipartition-theorem|equipartition theorem]], and it turns a count into a [[term:molar-heat-capacity|heat capacity]]: $C_V = \\tfrac{f}{2}R$.", he: "כל דרך של מעוף או סיבוב מחזיקה סוג אחד של אנרגיה, שפרופורציוני לריבוע של מהירות. כל רטט מחזיק שניים, אחד עם ריבוע של מהירות ואחד עם ריבוע של מתיחה. לכן לזוג אטומים יש $3 + 2 + 2 = 7$ ריבועים, למים $3 + 3 + 6 = 12$ ולפחמן דו־חמצני $3 + 2 + 8 = 13$. בפיזיקה הקלאסית כל ריבוע מחזיק אותה אנרגיה ממוצעת, $\\tfrac12 k_BT$. זהו [[term:equipartition-theorem|משפט החלוקה השווה]], והוא הופך ספירה ל[[term:molar-heat-capacity|קיבול חום]]: $C_V = \\tfrac{f}{2}R$." },
      ],
    },
    {
      title: { en: "Why some of them are asleep", he: "למה חלק מהן רדומות" },
      blocks: [
        { en: "Nitrogen has seven squares, but its heat capacity is that of five. Its bond does vibrate; spectra show it. The explanation came with [[term:planck-constant|quantum physics]]. The energy of a vibration climbs in steps, and for the stiff nitrogen bond one step is as large as $k_BT$ at 3353 K. In a room the collisions between molecules are far too weak to supply it. The vibration stays in its lowest state and takes no share of the heat. Physicists say that it is *frozen out*.", he: "לחנקן יש שבעה ריבועים, אבל קיבול החום שלו הוא של חמישה. הקשר שלו כן רוטט; הספקטרום מראה זאת. ההסבר בא עם [[term:planck-constant|הפיזיקה הקוונטית]]. האנרגיה של רטט עולה במדרגות, ובקשר הקשיח של חנקן מדרגה אחת גדולה כמו $k_BT$ ב־⁦3353 K⁩. בחדר, ההתנגשויות בין המולקולות חלשות מכדי לספק אותה. הרטט נשאר במצב הנמוך ביותר שלו ולא לוקח שום חלק מהחום. פיזיקאים אומרים שהוא *קפוא*." },
        { en: "Turning has steps too, much smaller ones. For most gases they are tiny even in the deepest cold at which the substance is still a gas. Hydrogen is the exception, because its molecule is so light and so short. Cooled to 50 K, hydrogen gas has almost stopped turning, and it takes up heat like a gas of single atoms.", he: "גם לסיבוב יש מדרגות, קטנות בהרבה. ברוב הגזים הן זעירות אפילו בקור העמוק ביותר שבו החומר עדיין גז. המימן הוא החריג, כי המולקולה שלו קלה וקצרה כל כך. גז מימן שקורר ל־⁦50 K⁩ כמעט הפסיק להסתובב, והוא קולט חום כמו גז של אטומים בודדים." },
        {
          scene: "GammaTemperatureScene",
          caption: { en: "Degrees of freedom read from a gas, from deep cold to white heat. The curves show the ratio γ of the two heat capacities. The dotted lines mark the values for 3, 5 and 7 whole degrees of freedom. Hydrogen slides from 3 to 5 as it begins to turn. Hot nitrogen leaves 5 as its bond begins to vibrate.", he: "דרגות חופש שנקראות מתוך גז, מקור עמוק ועד חום לוהט. העקומות מראות את γ, היחס בין שני קיבולי החום. הקווים המנוקדים מסמנים את הערכים ל־3, 5 ו־7 דרגות חופש שלמות. המימן גולש מ־3 ל־5 כשהוא מתחיל להסתובב. חנקן חם עוזב את 5 כשהקשר שלו מתחיל לרטוט." },
        },
        { en: "So the number of degrees of freedom of a gas is not fixed, and need not be whole. It is a measured quantity that grows with temperature. A value such as 5.9, for nitrogen at 1000 K, means that the vibration is partly awake. The page about [[/thermodynamics/equipartition-and-degrees-of-freedom|equipartition and degrees of freedom]] works out how the steps lead to these curves.", he: "מספר דרגות החופש של גז אינו קבוע אפוא, והוא לא חייב להיות שלם. זהו גודל מדוד שגדל עם הטמפרטורה. ערך כמו 5.9, לחנקן ב־⁦1000 K⁩, אומר שהרטט ער בחלקו. העמוד על [[/thermodynamics/equipartition-and-degrees-of-freedom|חלוקה שווה ודרגות חופש]] מפתח איך המדרגות מובילות לעקומות האלה." },
      ],
    },
    {
      title: { en: "How to measure them", he: "איך מודדים אותן" },
      blocks: [
        { en: "No microscope is needed. The ratio of the two heat capacities of an ideal gas, the [[term:adiabatic-exponent|adiabatic exponent]], is $\\gamma = (f+2)/f$. The same ratio sets the speed of sound. Time a sound in the gas, find $\\gamma$, and turn the formula round: $f = 2/(\\gamma - 1)$. Air has $\\gamma = 1.40$, which gives 5.", he: "אין צורך במיקרוסקופ. היחס בין שני קיבולי החום של גז אידאלי, [[term:adiabatic-exponent|המעריך האדיאבטי]], הוא $\\gamma = (f+2)/f$. אותו יחס קובע את מהירות הקול. מדדו כמה זמן קול עובר בגז, מצאו את $\\gamma$, והפכו את הנוסחה: $f = 2/(\\gamma - 1)$. לאוויר יש $\\gamma = 1.40$, וזה נותן 5." },
        { en: "In the 1870s August Kundt and Emil Warburg did this with the vapour of mercury and found $\\gamma = 1.67$, which gives 3. Chemists had concluded that mercury vapour consists of single atoms, and its sound agreed.", he: "בשנות השבעים של המאה התשע־עשרה עשו זאת אוגוסט קונדט ואמיל ורבורג עם אדי כספית ומצאו $\\gamma = 1.67$, וזה נותן 3. הכימאים כבר הסיקו שאדי כספית עשויים מאטומים בודדים, והקול שלהם הסכים." },
      ],
    },
    {
      title: { en: "Outside the theory of heat", he: "מחוץ לתורת החום" },
      blocks: [
        { en: "In mechanics the count tells how many equations of motion a problem needs. A pendulum that swings in one plane has one degree of freedom, a double pendulum two. A robot arm needs at least six joints to put a tool at any place and at any angle, because a solid body has six degrees of freedom. Every constraint removes some: put the brick on a smooth table and three are left, two of sliding and one of spinning.", he: "במכניקה הספירה אומרת כמה משוואות תנועה צריך לבעיה. למטוטלת שמתנדנדת במישור אחד יש דרגת חופש אחת, ולמטוטלת כפולה שתיים. זרוע של רובוט צריכה לפחות שישה מפרקים כדי להביא כלי לכל מקום ובכל זווית, כי לגוף קשיח יש שש דרגות חופש. כל אילוץ מוריד כמה מהן: הניחו את הלבנה על שולחן חלק ונשארות שלוש, שתיים של החלקה ואחת של סיבוב." },
        { en: "Statistics uses the same words for the number of values that are free to vary once some totals are fixed. The idea is related, but it has nothing to do with energy.", he: "בסטטיסטיקה משתמשים באותן מילים למספר הערכים שנשארים חופשיים להשתנות אחרי שכמה סכומים נקבעו. הרעיון קרוב, אבל אין לו שום קשר לאנרגיה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "3N = \\underbrace{3}_{\\text{flight}} + \\underbrace{3\\ \\text{or}\\ 2}_{\\text{turning}} + \\text{vibrations}",
      text: { en: "Ways of moving of a molecule of N atoms. A straight molecule has 2 of turning and 3N − 5 vibrations, a bent one 3 of turning and 3N − 6 vibrations.", he: "דרכי התנועה של מולקולה של N אטומים: מעוף, סיבוב ורטטים. למולקולה ישרה יש 2 של סיבוב ו־⁦3N − 5⁩ רטטים, לכפופה 3 של סיבוב ו־⁦3N − 6⁩ רטטים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "C_V = \\frac{f}{2}\\,R",
      text: { en: "Molar heat capacity of a gas at constant volume, when f ways of holding energy are awake. R = 8.314 J/(mol·K) is the gas constant, so each one adds 4.16 J/(mol·K).", he: "קיבול החום המולרי של גז בנפח קבוע, כש־f דרכים להחזיק אנרגיה ערות. ⁦R = 8.314 J/(mol·K)⁩ הוא קבוע הגזים, ולכן כל אחת מוסיפה ⁦4.16 J/(mol·K)⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "\\gamma = \\frac{f+2}{f} \\qquad\\Longleftrightarrow\\qquad f = \\frac{2}{\\gamma - 1}",
      text: { en: "The adiabatic exponent of an ideal gas from f, and f from a measured exponent.", he: "המעריך האדיאבטי של גז אידאלי מתוך f, ו־f מתוך מעריך מדוד." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "\\langle E \\rangle = \\frac{f}{2}\\,k_B T",
      text: { en: "Average energy of one molecule. At 300 K a nitrogen molecule, with f = 5, holds 1.04 × 10⁻²⁰ J.", he: "האנרגיה הממוצעת של מולקולה אחת. ב־⁦300 K⁩ מולקולת חנקן, עם ⁦f = 5⁩, מחזיקה ⁦1.04 × 10⁻²⁰ J⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
  ],
  table: {
    title: { en: "Degrees of freedom of gases, counted and measured", he: "דרגות החופש של גזים, בספירה ובמדידה" },
    intro: { en: "The first two columns are counts of squares in the energy: flight and turning only, and all of them with vibrations. The last two are found from tables of heat capacity as 2C_V/R. At 25 °C most gases show flight and turning and little else. At 1000 K vibrations have begun to join in.", he: "שתי העמודות הראשונות הן ספירה של ריבועים באנרגיה: מעוף וסיבוב בלבד, וכולם יחד עם הרטטים. שתי האחרונות נמצאו מטבלאות של קיבול חום, לפי ⁦2C_V/R⁩. ב־⁦25 °C⁩ רוב הגזים מראים מעוף וסיבוב וכמעט שום דבר אחר. ב־⁦1000 K⁩ הרטטים כבר התחילו להצטרף." },
    header: [
      { en: "Gas", he: "גז" },
      { en: "Flight and turning", he: "מעוף וסיבוב" },
      { en: "With vibrations", he: "עם רטטים" },
      { en: "Measured, 25 °C", he: "מדוד, ⁦25 °C⁩" },
      { en: "Measured, 1000 K", he: "מדוד, ⁦1000 K⁩" },
    ],
    rows: [
      [{ en: "Helium", he: "הליום" }, "3", "3", "3.00", "3.00"],
      [{ en: "Hydrogen, H₂", he: "מימן, H₂" }, "5", "7", "4.94", "5.27"],
      [{ en: "Nitrogen, N₂", he: "חנקן, N₂" }, "5", "7", "5.01", "5.87"],
      [{ en: "Oxygen, O₂", he: "חמצן, O₂" }, "5", "7", "5.07", "6.39"],
      [{ en: "Chlorine, Cl₂", he: "כלור, Cl₂" }, "5", "7", "6.17", "7.01"],
      [{ en: "Carbon dioxide, CO₂", he: "פחמן דו־חמצני, CO₂" }, "5", "13", "6.93", "11.06"],
      [{ en: "Water vapour, H₂O", he: "אדי מים, H₂O" }, "6", "12", "6.08", "7.93"],
      [{ en: "Methane, CH₄", he: "מתאן, CH₄" }, "6", "24", "6.57", "15.27"],
    ],
  },
  timeline: [
    {
      year: "1860",
      title: { en: "A theory that counts too many", he: "תאוריה שסופרת יותר מדי" },
      text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] works out how a gas of hard bodies shares energy between flying and turning. Bodies that are not round should have six ways, and measured heat capacities do not allow that many.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מחשב איך גז של גופים קשים מחלק אנרגיה בין מעוף לסיבוב. לגופים שאינם כדורים צריכות להיות שש דרכים, וקיבולי החום המדודים לא מתירים כל כך הרבה." },
    },
    {
      year: "1867",
      title: { en: "The words", he: "המילים" },
      text: { en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], and Peter Guthrie Tait use “degrees of freedom” in their *Treatise on Natural Philosophy*: a free point has three, a free rigid body six.", he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], ופיטר גאת׳רי טייט משתמשים בביטוי ״דרגות חופש״ בספרם *Treatise on Natural Philosophy*: לנקודה חופשית יש שלוש, לגוף קשיח חופשי שש." },
    },
    {
      year: "1876",
      title: { en: "Two atoms, five ways", he: "שני אטומים, חמש דרכים" },
      text: { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] pictures the molecules of air as rigid dumbbells with five degrees of freedom, which gives the measured ratio of heat capacities, 1.4. Why the bond should not vibrate remains unexplained.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] מתאר את המולקולות של האוויר כמשקולות קשיחות של שני כדורים, עם חמש דרגות חופש, וזה נותן את היחס המדוד בין קיבולי החום, 1.4. למה הקשר לא רוטט נשאר בלי הסבר." },
    },
    {
      year: "1902",
      title: { en: "A warning", he: "אזהרה" },
      text: { en: "In the preface to his *Elementary Principles in Statistical Mechanics*, [[person:josiah-willard-gibbs|Josiah Willard Gibbs]] complains that theory gives a two-atom gas six degrees of freedom, while “in our experiments on specific heat we cannot account for more than five”.", he: "בהקדמה לספרו *Elementary Principles in Statistical Mechanics* מתלונן [[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] שהתאוריה נותנת לגז של שני אטומים שש דרגות חופש, ואילו ״בניסויים שלנו על חום סגולי איננו יכולים למצוא יותר מחמש״." },
    },
    {
      year: "1912",
      title: { en: "Hydrogen stops turning", he: "המימן מפסיק להסתובב" },
      text: { en: "In Berlin Arnold Eucken measures the heat capacity of hydrogen in the cold. It falls to that of a gas of single atoms: two degrees of freedom have gone to sleep.", he: "בברלין מודד ארנולד אויקן את קיבול החום של מימן בקור. הוא יורד לערך של גז של אטומים בודדים: שתי דרגות חופש נרדמו." },
    },
  ],
  questions: [
    {
      question: { en: "What are degrees of freedom in simple words?", he: "מה הן דרגות חופש במילים פשוטות?" },
      answer: { en: "The independent ways in which something can move, or the number of figures needed to say where it is and how it is turned. A bead on a wire has one, a coin sliding on a table has three, an aeroplane has six.", he: "הדרכים הבלתי תלויות שבהן דבר יכול לנוע, או כמה מספרים צריך כדי לומר איפה הוא ולאן הוא מופנה. לחרוז על חוט יש אחת, למטבע שמחליק על שולחן יש שלוש, למטוס יש שש." },
    },
    {
      question: { en: "How many degrees of freedom does a diatomic gas have?", he: "כמה דרגות חופש יש לגז דו־אטומי?" },
      answer: { en: "Five at room temperature: three for flight and two for turning. The vibration of the bond would add two more, but in most such gases it is frozen out at room temperature and wakes only in a hot gas. Chlorine, with heavy atoms and a softer bond, already shows about 6.2 at 25 °C.", he: "חמש בטמפרטורת החדר: שלוש למעוף ושתיים לסיבוב. הרטט של הקשר היה מוסיף עוד שתיים, אבל ברוב הגזים האלה הוא קפוא בטמפרטורת החדר ומתעורר רק בגז חם. כלור, שהאטומים שלו כבדים והקשר שלו רך יותר, מראה כבר ב־⁦25 °C⁩ בערך 6.2." },
    },
    {
      question: { en: "How many degrees of freedom does a monatomic gas have?", he: "כמה דרגות חופש יש לגז חד־אטומי?" },
      answer: { en: "Three, one for each direction of flight. A single atom also has nothing to turn: almost all its mass sits in a tiny nucleus, and setting it spinning would take far more energy than collisions can give.", he: "שלוש, אחת לכל כיוון של מעוף. באטום בודד גם אין מה לסובב: כמעט כל המסה שלו יושבת בגרעין זעיר, וכדי לסחרר אותו צריך הרבה יותר אנרגיה ממה שהתנגשויות יכולות לתת." },
    },
    {
      question: { en: "Why does a vibration count as two?", he: "למה רטט נספר כשתיים?" },
      answer: { en: "Because it holds energy in two forms, the motion of the atoms and the stretch of the bond. On average the two hold equal amounts. So a vibration that is fully awake takes $k_BT$, twice as much as one direction of flight.", he: "כי הוא מחזיק אנרגיה בשתי צורות, התנועה של האטומים והמתיחה של הקשר. בממוצע שתיהן מחזיקות כמויות שוות. לכן רטט שער לגמרי לוקח $k_BT$, פי שניים מכיוון אחד של מעוף." },
    },
    {
      question: { en: "Do degrees of freedom depend on temperature?", he: "האם דרגות החופש תלויות בטמפרטורה?" },
      answer: { en: "The ways of moving do not, but the number that takes part in sharing heat does. A motion joins in when $k_BT$ is comparable to its smallest step of energy. That is why the heat capacity of a gas rises as it gets hotter.", he: "דרכי התנועה לא, אבל המספר שמשתתף בחלוקת החום כן. תנועה מצטרפת כש־$k_BT$ דומה בגודלו למדרגת האנרגיה הקטנה ביותר שלה. לכן קיבול החום של גז עולה כשהוא מתחמם." },
    },
  ],
  related: [
    "equipartition-theorem",
    "molar-heat-capacity",
    "adiabatic-exponent",
    "cv-cp",
    "internal-energy",
    "moment-of-inertia",
    "kinetic-theory",
    "energy-level",
  ],
  links: [
    {
      url: "https://archive.org/details/in.ernet.dli.2015.228470",
      label: { en: "Thomson and Tait, Treatise on Natural Philosophy (1867), sections 195 to 201 on degrees of freedom", he: "תומסון וטייט, Treatise on Natural Philosophy ‏(1867), סעיפים 195 עד 201 על דרגות חופש" },
      publisher: "Internet Archive",
    },
    {
      url: "https://www.gutenberg.org/ebooks/50992",
      label: { en: "Gibbs, Elementary Principles in Statistical Mechanics (1902), with the remark on six and five", he: "גיבס, Elementary Principles in Statistical Mechanics ‏(1902), עם ההערה על שש וחמש" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://www.scielo.br/j/rbef/a/sqbKjfQ4KtLVHYvdNsRzBkB/?lang=en",
      label: { en: "M. J. de Oliveira, Equipartition of energy, Avogadro law and ratio of specific heats: Maxwell, Boltzmann, Kundt and Warburg", he: "מ׳ ז׳ דה אוליביירה, חלוקה שווה של האנרגיה, חוק אבוגדרו והיחס בין החומים הסגוליים: מקסוול, בולצמן, קונדט וורבורג" },
      publisher: "Revista Brasileira de Ensino de Física",
    },
    {
      url: "https://janaf.nist.gov/tables/N-023.html",
      label: { en: "Heat capacity of nitrogen against temperature, one of the tables used here", he: "קיבול החום של חנקן לעומת הטמפרטורה, אחת הטבלאות ששימשו כאן" },
      publisher: "NIST-JANAF",
    },
    {
      url: "https://en.wikipedia.org/wiki/Degrees_of_freedom_(physics_and_chemistry)",
      label: { en: "Degrees of freedom in physics and chemistry", he: "דרגות חופש בפיזיקה ובכימיה" },
      publisher: "Wikipedia",
    },
  ],
};
