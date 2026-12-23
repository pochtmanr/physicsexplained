import type { TermArticle } from "./types";

export const adiabaticExponent: TermArticle = {
  seo: {
    title: {
      en: "Adiabatic Exponent γ: Values, Meaning and Measurement",
      he: "המעריך האדיאבטי γ: ערכים, משמעות ומדידה",
    },
    description: {
      en: "The adiabatic exponent γ = Cp/Cv is 1.67 for helium, 1.40 for air and 1.29 for CO₂. See where it comes from and measure it with a flask and a valve.",
      he: "המעריך האדיאבטי ⁦γ = Cp/Cv⁩ הוא 1.67 להליום, 1.40 לאוויר ו־1.29 ל־CO₂. ראו מאיפה הוא בא, ומדדו אותו עם בקבוק ושסתום.",
    },
  },
  definition: [
    {
      en: "The adiabatic exponent, written γ, is the ratio of a gas's two heat capacities: the heat that warms it by one degree at constant pressure, divided by the heat that does so at constant volume. It is a plain number with no unit, 1.40 for air, and it tells how strongly a gas reacts when it is squeezed with no heat escaping.",
      he: "המעריך האדיאבטי, שמסומן γ, הוא היחס בין שני קיבולי החום של גז: החום שמחמם אותו במעלה אחת בלחץ קבוע, חלקי החום שעושה זאת בנפח קבוע. זה מספר פשוט בלי יחידות, 1.40 לאוויר, והוא אומר כמה חזק גז מגיב כשדוחסים אותו בלי שחום יוצא.",
    },
    {
      en: "It is also called the *heat capacity ratio* or the *isentropic exponent*, and engineers often write κ or k. The name comes from the place where it appears: in an [[term:adiabatic-process|adiabatic process]] the pressure follows $pV^{\\gamma} = \\text{const}$, with γ as the exponent.",
      he: "קוראים לו גם *יחס קיבולי החום* או *המעריך האיזנטרופי*, ומהנדסים כותבים לעיתים קרובות κ או k. השם בא מהמקום שבו הוא מופיע: ב[[term:adiabatic-process|תהליך אדיאבטי]] הלחץ מקיים $pV^{\\gamma} = \\text{const}$, ו־γ הוא המעריך.",
    },
    {
      en: "The surprise is how much the number gives away. It does not care how heavy a molecule is, only how many ways the molecule has to hold energy. Measure γ, and you learn something about the shape of things far too small to see.",
      he: "מפתיע כמה המספר הזה מגלה. לא חשוב לו כמה כבדה המולקולה, רק כמה דרכים יש לה להחזיק אנרגיה. מודדים את γ, ולומדים משהו על הצורה של דברים קטנים מכדי שאפשר יהיה לראות אותם.",
    },
    {
      scene: "GammaTemperatureScene",
      caption: {
        en: "The adiabatic exponent of four gases, from deep cold to white heat. Single atoms keep one value for ever. In the other gases, turning and then vibrating wake up as the temperature rises, and each of them pulls γ down.",
        he: "המעריך האדיאבטי של ארבעה גזים, מקור עמוק ועד חום לוהט. אטומים בודדים שומרים על ערך אחד לתמיד. בגזים האחרים הסיבוב ואחריו הרטט מתעוררים כשהטמפרטורה עולה, וכל אחד מהם מושך את γ למטה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why a gas has two heat capacities", he: "למה לגז יש שני קיבולי חום" },
      blocks: [
        {
          en: "Heat a gas in a sealed steel bottle and all the heat goes into the motion of its molecules. Heat it under a loose piston and it also swells and lifts the piston. That [[term:work-thermodynamic|work]] has to be paid for as well, so the same rise in temperature takes more heat. The [[term:molar-heat-capacity|heat capacity]] at constant pressure, $C_p$, is therefore always larger than the one at constant volume, $C_V$, and γ is always larger than 1.",
          he: "מחממים גז בבקבוק פלדה אטום, וכל החום הולך לתנועת המולקולות. מחממים אותו מתחת לבוכנה חופשית, והוא גם תופח ומרים את הבוכנה. גם על [[term:work-thermodynamic|העבודה]] הזאת צריך לשלם, ולכן אותה עלייה בטמפרטורה דורשת יותר חום. לכן [[term:molar-heat-capacity|קיבול החום]] בלחץ קבוע, $C_p$, תמיד גדול מזה שבנפח קבוע, $C_V$, ו־γ תמיד גדול מ־1.",
        },
        {
          en: "For one mole of an ideal gas the extra cost is the same whatever the gas is made of: exactly the [[term:gas-constant|gas constant]] R. A gas that needs little heat of its own feels this surcharge strongly and has a large γ. A gas of big, floppy molecules hardly notices it, and its γ is close to 1.",
          he: "במול אחד של גז אידאלי התוספת הזאת זהה, לא משנה ממה הגז בנוי: בדיוק [[term:gas-constant|קבוע הגזים]] R. גז שצריך מעט חום לעצמו מרגיש את התוספת חזק, וה־γ שלו גדול. גז של מולקולות גדולות ורפויות כמעט לא שם לב אליה, וה־γ שלו קרוב ל־1.",
        },
      ],
    },
    {
      title: { en: "Where the values come from", he: "מאיפה באים הערכים" },
      blocks: [
        {
          en: "A molecule can fly in three directions, and each counts as one way to hold energy. These ways are its [[term:degrees-of-freedom|degrees of freedom]]. A single atom has only those three, which makes γ = 5/3 ≈ 1.67. A pair of atoms can also turn about two axes, like a dumbbell thrown end over end. That makes five, and γ = 7/5 = 1.40. Air is almost entirely nitrogen and oxygen, both of them pairs.",
          he: "מולקולה יכולה לעוף בשלושה כיוונים, וכל אחד מהם נחשב דרך אחת להחזיק אנרגיה. הדרכים האלה הן [[term:degrees-of-freedom|דרגות החופש]] שלה. לאטום בודד יש רק את השלוש האלה, ומכאן ⁦γ = 5/3 ≈ 1.67⁩. זוג אטומים יכול גם להסתובב סביב שני צירים, כמו משקולת יד שזורקים באוויר. אלה כבר חמש, ו־⁦γ = 7/5 = 1.40⁩. האוויר כמעט כולו חנקן וחמצן, ושניהם זוגות.",
        },
        {
          en: "Counting works only while each way is fully awake. Turning and vibrating take energy in fixed portions, and a cold molecule cannot collect even one portion. Chilled hydrogen stops turning and behaves like a gas of single atoms. Hot nitrogen begins to vibrate, and its γ slides from 1.40 to 1.34 at 1000 K. Nothing in the physics of the nineteenth century could explain this, and it became one of the early clues to [[/thermodynamics/equipartition-and-degrees-of-freedom|quantum theory]].",
          he: "הספירה עובדת רק כשכל דרך ערה לגמרי. סיבוב ורטט לוקחים אנרגיה במנות קבועות, ומולקולה קרה לא מצליחה לאסוף אפילו מנה אחת. מימן צונן מפסיק להסתובב ומתנהג כמו גז של אטומים בודדים. חנקן חם מתחיל לרטוט, וה־γ שלו גולש מ־1.40 ל־1.34 ב־⁦1000 K⁩. שום דבר בפיזיקה של המאה ה־19 לא יכול היה להסביר את זה, וזה נעשה אחד הרמזים המוקדמים ל[[/thermodynamics/equipartition-and-degrees-of-freedom|תורת הקוונטים]].",
        },
      ],
    },
    {
      title: { en: "How to measure it with a flask", he: "איך מודדים אותו בעזרת בקבוק" },
      blocks: [
        {
          en: "Weighing out heat is slow and imprecise. The experiment of Clément and Desormes needs no heater and no thermometer, only a flask, a valve and a water gauge. Pump in a little extra gas and wait until it is back at room temperature. Open the valve for an instant: the gas rushes out, the pressure drops to that of the room, and the gas left inside has cooled. Shut the valve and wait. As the gas warms up again, the pressure climbs part of the way back.",
          he: "מדידה ישירה של חום איטית ולא מדויקת. לניסוי של קלמן ודזורם לא צריך גוף חימום ולא מדחום, רק בקבוק, שסתום ומד מים. דוחסים פנימה מעט גז נוסף ומחכים שיחזור לטמפרטורת החדר. פותחים את השסתום לרגע: הגז פורץ החוצה, הלחץ צונח ללחץ החדר, והגז שנשאר בפנים התקרר. סוגרים את השסתום ומחכים. כשהגז מתחמם שוב, הלחץ חוזר ומטפס חלק מהדרך.",
        },
        {
          scene: "ClementDesormesScene",
          caption: {
            en: "Two heights on a water gauge are enough to find γ. The first height is the extra pressure at the start. The second is what comes back after the cold gas has warmed. The more the gas cooled, the more comes back.",
            he: "שני גבהים במד מים מספיקים כדי למצוא את γ. הגובה הראשון הוא הלחץ העודף בהתחלה. השני הוא מה שחוזר אחרי שהגז הקר התחמם. ככל שהגז התקרר יותר, חוזר יותר.",
          },
        },
        {
          en: "The part that comes back shows how much the gas cooled, and the cooling depends on γ. The art lies in the timing. Shut the valve too late and warmth has already crept in while the flask was open; the second height is then too small, and so is the γ you get.",
          he: "החלק שחוזר מראה כמה הגז התקרר, וההתקררות תלויה ב־γ. כל האומנות היא בתזמון. אם סוגרים את השסתום מאוחר מדי, חום כבר הספיק להיכנס בזמן שהבקבוק היה פתוח; הגובה השני יוצא אז קטן מדי, וכך גם ה־γ שמקבלים.",
        },
      ],
    },
    {
      title: { en: "How to hear it", he: "איך שומעים אותו" },
      blocks: [
        {
          en: "Sound is a train of tiny squeezes, each too quick for heat to leak away. A gas with a large γ pushes back harder, and sound runs through it faster. [[person:isaac-newton|Newton]] took the squeezes to be at constant temperature and got a speed about 15% too low for air. The square root of 1.4 closes the gap. Turned around, this gives the best simple way to measure γ: time the sound, or find the length of its waves in a tube.",
          he: "קול הוא שרשרת של דחיסות זעירות, מהירות מכדי שחום יספיק לדלוף מהן. גז עם γ גדול דוחף חזרה חזק יותר, והקול עובר בו מהר יותר. [[person:isaac-newton|ניוטון]] הניח שהדחיסות קורות בטמפרטורה קבועה, וקיבל מהירות נמוכה מדי באוויר בערך ב־15%. השורש הריבועי של 1.4 סוגר את הפער. בכיוון ההפוך זו הדרך הפשוטה הטובה ביותר למדוד את γ: מודדים את מהירות הקול, או את אורך הגלים שלו בתוך צינור.",
        },
        {
          en: "This is how argon turned out to be made of single atoms. The gas refused to react with anything, so there was no chemistry to go by. Its γ was 1.67.",
          he: "כך התברר שארגון בנוי מאטומים בודדים. הגז סירב להגיב עם כל דבר, ולכן לא הייתה כימיה להיעזר בה. ה־γ שלו היה 1.67.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\gamma = \\frac{C_p}{C_V} = 1 + \\frac{R}{C_V}",
      text: {
        en: "The definition, and what it becomes for an ideal gas, where the molar heat capacities differ by exactly R.",
        he: "ההגדרה, ומה שהיא נעשית בגז אידאלי, שבו ההפרש בין קיבולי החום המולריים הוא בדיוק R.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "\\gamma = \\frac{f + 2}{f}",
      text: {
        en: "γ from the number f of degrees of freedom that are awake: 5/3 for f = 3, 7/5 for f = 5 and 4/3 for f = 6, as in water vapour, whose bent molecules turn about three axes.",
        he: "γ מתוך המספר f של דרגות החופש הערות: ⁦5/3⁩ כש־⁦f = 3⁩, ⁦7/5⁩ כש־⁦f = 5⁩ ו־⁦4/3⁩ כש־⁦f = 6⁩, כמו באדי מים, שהמולקולות הכפופות שלהם מסתובבות סביב שלושה צירים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "v = \\sqrt{\\frac{\\gamma R T}{M}}",
      text: {
        en: "The speed of sound in an ideal gas of molar mass M at the temperature T in kelvin. Solve it for γ and a measured speed gives the exponent.",
        he: "מהירות הקול בגז אידאלי בעל מסה מולרית M בטמפרטורה T בקלווין. מבודדים את γ, ומהירות מדודה נותנת את המעריך.",
      },
    },
    {
      tex: "\\gamma \\approx \\frac{h_1}{h_1 - h_2}",
      text: {
        en: "The result of the Clément–Desormes experiment. h₁ and h₂ are the heights of the gauge before the valve opens and after the gas has warmed again.",
        he: "התוצאה של ניסוי קלמן–דזורם. h₁ ו־h₂ הם הגבהים במד לפני שהשסתום נפתח ואחרי שהגז התחמם שוב.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
  ],
  table: {
    title: { en: "Adiabatic exponents of common gases", he: "המעריך האדיאבטי של גזים נפוצים" },
    intro: {
      en: "Values for dilute gas at 25 °C, taken from the heat capacities in the NIST tables; for single atoms the value is 5/3. The speed of sound is worked out from γ for 20 °C.",
      he: "ערכים לגז דליל ב־⁦25 °C⁩, מתוך קיבולי החום בטבלאות של NIST; לאטומים בודדים הערך הוא ⁦5/3⁩. מהירות הקול מחושבת מתוך γ עבור ⁦20 °C⁩.",
    },
    header: [
      { en: "Gas", he: "גז" },
      { en: "Atoms in a molecule", he: "אטומים במולקולה" },
      { en: "γ", he: "γ" },
      { en: "Speed of sound", he: "מהירות הקול" },
    ],
    rows: [
      [{ en: "Helium", he: "הליום" }, { en: "1", he: "1" }, { en: "1.67", he: "1.67" }, { en: "1007 m/s", he: "⁦1007 m/s⁩" }],
      [{ en: "Argon", he: "ארגון" }, { en: "1", he: "1" }, { en: "1.67", he: "1.67" }, { en: "319 m/s", he: "⁦319 m/s⁩" }],
      [{ en: "Hydrogen", he: "מימן" }, { en: "2", he: "2" }, { en: "1.41", he: "1.41" }, { en: "1303 m/s", he: "⁦1303 m/s⁩" }],
      [{ en: "Nitrogen", he: "חנקן" }, { en: "2", he: "2" }, { en: "1.40", he: "1.40" }, { en: "349 m/s", he: "⁦349 m/s⁩" }],
      [
        { en: "Oxygen", he: "חמצן" },
        { en: "2", he: "2" },
        { en: "1.39", he: "1.39" },
        { en: "326 m/s", he: "⁦326 m/s⁩" },
      ],
      [
        { en: "Air, dry", he: "אוויר יבש" },
        { en: "mostly 2", he: "בעיקר 2" },
        { en: "1.40", he: "1.40" },
        { en: "343 m/s", he: "⁦343 m/s⁩" },
      ],
      [
        { en: "Water vapour", he: "אדי מים" },
        { en: "3, bent", he: "3, כפופה" },
        { en: "1.33", he: "1.33" },
        { en: "477 m/s at 100 °C", he: "⁦477 m/s⁩ ב־⁦100 °C⁩" },
      ],
      [
        { en: "Methane", he: "מתאן" },
        { en: "5", he: "5" },
        { en: "1.30", he: "1.30" },
        { en: "445 m/s", he: "⁦445 m/s⁩" },
      ],
      [
        { en: "Carbon dioxide", he: "פחמן דו־חמצני" },
        { en: "3, in a line", he: "3, בשורה" },
        { en: "1.29", he: "1.29" },
        { en: "267 m/s", he: "⁦267 m/s⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1687",
      title: { en: "A speed that falls short", he: "מהירות נמוכה מדי" },
      text: {
        en: "[[person:isaac-newton|Newton]] works out the speed of sound in the *Principia*. A later edition gives 979 feet per second, while experiments find about 1142. For more than a century nobody knows why.",
        he: "[[person:isaac-newton|ניוטון]] מחשב את מהירות הקול ב*פרינקיפיה*. מהדורה מאוחרת יותר נותנת 979 רגל בשנייה, בעוד שניסויים מוצאים בערך 1142. במשך יותר ממאה שנה איש לא יודע למה.",
      },
    },
    {
      year: "1816",
      title: { en: "The missing factor", he: "הגורם החסר" },
      text: {
        en: "[[person:pierre-simon-laplace|Laplace]] shows that Newton's speed must be multiplied by the square root of the ratio of the two specific heats. Working back from the measured speed he finds 1.4254, and suggests that sound may be the most accurate way to know the ratio.",
        he: "[[person:pierre-simon-laplace|לפלס]] מראה שאת המהירות של ניוטון צריך לכפול בשורש הריבועי של היחס בין שני החומים הסגוליים. מתוך המהירות המדודה הוא מוצא 1.4254, ומציע שהקול הוא אולי הדרך המדויקת ביותר לדעת את היחס.",
      },
    },
    {
      year: "1819",
      title: { en: "The flask", he: "הבקבוק" },
      text: {
        en: "Clément and Desormes publish their experiment. They start with a little too little air in the vessel instead of too much, let the outside air rush in, and watch the gauge as the warmed air cools again.",
        he: "קלמן ודזורם מפרסמים את הניסוי שלהם. הם מתחילים עם מעט פחות מדי אוויר בכלי ולא עם יותר מדי, נותנים לאוויר מבחוץ לפרוץ פנימה, ועוקבים אחרי המד בזמן שהאוויר שהתחמם מתקרר שוב.",
      },
    },
    {
      year: "1822",
      title: { en: "1.3748 for air", he: "1.3748 לאוויר" },
      text: {
        en: "[[person:joseph-louis-gay-lussac|Gay-Lussac]] and Welter repeat the measurement by nearly the same method and get within 2% of today's value.",
        he: "[[person:joseph-louis-gay-lussac|גה־ליסאק]] וולטר חוזרים על המדידה בשיטה כמעט זהה ומגיעים למרחק של 2% מהערך של היום.",
      },
    },
    {
      year: "1876",
      title: { en: "A gas of single atoms", he: "גז של אטומים בודדים" },
      text: {
        en: "August Kundt and Emil Warburg compare sound waves in hot mercury vapour and in air. They find γ = 1.666, just what the theory of gases predicts for round atoms that hold no energy by turning.",
        he: "אוגוסט קונדט ואמיל ורבורג משווים גלי קול באדי כספית חמים ובאוויר. הם מוצאים ⁦γ = 1.666⁩, בדיוק מה שתורת הגזים מנבאת לאטומים עגולים שלא מחזיקים אנרגיה בסיבוב.",
      },
    },
    {
      year: "1895",
      title: { en: "Argon", he: "ארגון" },
      text: {
        en: "Lord Rayleigh and William Ramsay describe a new gas found in air. Its ratio of specific heats, 1.67, is the highest possible, a sign that its molecules only fly about.",
        he: "לורד ריילי וויליאם רמזי מתארים גז חדש שנמצא באוויר. יחס החומים הסגוליים שלו, 1.67, הוא הגבוה ביותר האפשרי, סימן לכך שהמולקולות שלו רק מתעופפות.",
      },
    },
    {
      year: "1912",
      title: { en: "Hydrogen stops turning", he: "המימן מפסיק להסתובב" },
      text: {
        en: "Arnold Eucken, in [[person:walther-nernst|Nernst's]] laboratory in Berlin, measures the specific heat of cold hydrogen and sees it drop. A full explanation comes only in 1927, from quantum mechanics.",
        he: "ארנולד אויקן, במעבדה של [[person:walther-nernst|נרנסט]] בברלין, מודד את החום הסגולי של מימן קר ורואה אותו יורד. ההסבר המלא מגיע רק ב־1927, ממכניקת הקוונטים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the adiabatic exponent of air?", he: "מהו המעריך האדיאבטי של אוויר?" },
      answer: {
        en: "1.40 at ordinary temperatures. It falls slowly as air gets hotter, to about 1.39 at 500 K and 1.34 at 1000 K, which matters in engines and turbines.",
        he: "1.40 בטמפרטורות רגילות. הוא יורד לאט כשהאוויר מתחמם, לבערך 1.39 ב־⁦500 K⁩ ול־1.34 ב־⁦1000 K⁩, וזה חשוב במנועים ובטורבינות.",
      },
    },
    {
      question: { en: "Why is γ always greater than 1?", he: "למה γ תמיד גדול מ־1?" },
      answer: {
        en: "Because a gas that is heated at constant pressure also expands and does work, and the heat has to cover that too. The heat capacity at constant pressure is therefore the larger of the two. For an ideal gas γ lies between 1 and 5/3.",
        he: "כי גז שמחממים בלחץ קבוע גם מתפשט ועושה עבודה, והחום צריך לכסות גם אותה. לכן קיבול החום בלחץ קבוע הוא הגדול מבין השניים. בגז אידאלי γ נמצא בין 1 ל־⁦5/3⁩.",
      },
    },
    {
      question: { en: "Does the adiabatic exponent depend on temperature?", he: "האם המעריך האדיאבטי תלוי בטמפרטורה?" },
      answer: {
        en: "For gases of single atoms, such as helium and argon, no. For all others, yes: as the gas gets hotter its molecules begin to vibrate, the heat capacity grows and γ falls. Over the range of everyday temperatures the change in air is too small to notice.",
        he: "בגזים של אטומים בודדים, כמו הליום וארגון, לא. בכל האחרים כן: כשהגז מתחמם המולקולות שלו מתחילות לרטוט, קיבול החום גדל ו־γ יורד. בתחום הטמפרטורות של חיי היומיום השינוי באוויר קטן מכדי להרגיש בו.",
      },
    },
    {
      question: {
        en: "How is γ related to the speed of sound?",
        he: "מה הקשר בין γ למהירות הקול?",
      },
      answer: {
        en: "The speed grows with the square root of γ. At the same temperature and molar mass, a gas of single atoms carries sound about 9% faster than a gas of pairs. The mass matters too, which is why sound is so quick in light helium.",
        he: "המהירות גדלה עם השורש הריבועי של γ. באותה טמפרטורה ובאותה מסה מולרית, גז של אטומים בודדים מעביר קול מהר יותר בערך ב־9% מגז של זוגות. גם המסה חשובה, ולכן הקול מהיר כל כך בהליום הקל.",
      },
    },
    {
      question: {
        en: "Which gas heats up most when it is compressed?",
        he: "איזה גז מתחמם הכי הרבה בדחיסה?",
      },
      answer: {
        en: "One made of single atoms. Squeezed quickly to half its volume from 20 °C, helium or argon would reach 192 °C, air 114 °C and carbon dioxide about 85 °C, if no heat escaped and γ stayed the same.",
        he: "גז שבנוי מאטומים בודדים. בדחיסה מהירה לחצי מהנפח, החל מ־⁦20 °C⁩, הליום או ארגון היו מגיעים ל־⁦192 °C⁩, אוויר ל־⁦114 °C⁩ ופחמן דו־חמצני לבערך ⁦85 °C⁩, אם שום חום לא היה יוצא ו־γ היה נשאר קבוע.",
      },
    },
  ],
  related: [
    "adiabatic-process",
    "molar-heat-capacity",
    "degrees-of-freedom",
    "equipartition-theorem",
    "isentropic-process",
    "gas-constant",
    "mach-number",
  ],
  links: [
    {
      url: "https://janaf.nist.gov/tables/N-023.html",
      label: {
        en: "Heat capacity of nitrogen, one of the tables used here",
        he: "קיבול החום של חנקן, אחת הטבלאות ששימשו כאן",
      },
      publisher: "NIST-JANAF",
    },
    {
      url: "https://people.ohio.edu/urieli/thermo/property_tables/air/air_Cp_Cv.html",
      label: { en: "Specific heats of air from 250 to 1500 K", he: "החומים הסגוליים של אוויר מ־250 עד ⁦1500 K⁩" },
      publisher: "Ohio University",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound",
      label: { en: "The speed of sound in a gas", he: "מהירות הקול בגז" },
      publisher: "OpenStax",
    },
    {
      url: "https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Heat_and_Thermodynamics_(Tatum)/08%3A_Heat_Capacity_and_the_Expansion_of_Gases/8.05%3A_The_Clement-Desormes_Experiment",
      label: { en: "The Clément–Desormes experiment", he: "ניסוי קלמן–דזורם" },
      publisher: "LibreTexts",
    },
    {
      url: "https://www3.nd.edu/~powers/ame.20231/finn1964.pdf",
      label: { en: "Laplace and the speed of sound (Finn)", he: "לפלס ומהירות הקול (פין)" },
      publisher: "Isis",
    },
    {
      url: "https://personal.lse.ac.uk/ROBERT49/ebooks/philsciadventures/img/Laplace_VitesseEN.pdf",
      label: { en: "Laplace's paper of 1816, in English", he: "המאמר של לפלס מ־1816, באנגלית" },
      publisher: "London School of Economics",
    },
    {
      url: "https://acousticstoday.org/issues/2016AT/2016Winter/files/basic-html/page28.html",
      label: { en: "Kundt, Warburg and mercury vapour", he: "קונדט, ורבורג ואדי הכספית" },
      publisher: "Acoustics Today",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/strutt-lecture.pdf",
      label: { en: "Rayleigh's Nobel lecture on argon", he: "הרצאת הנובל של ריילי על הארגון" },
      publisher: "The Nobel Prize",
    },
    {
      url: "https://digitalcommons.csbsju.edu/physics_pubs/85",
      label: { en: "The specific heat of hydrogen in quantum theory", he: "החום הסגולי של מימן בתורת הקוונטים" },
      publisher: "College of Saint Benedict and Saint John's University",
    },
  ],
};
