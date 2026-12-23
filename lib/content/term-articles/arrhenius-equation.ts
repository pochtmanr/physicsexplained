import type { TermArticle } from "./types";

export const arrheniusEquation: TermArticle = {
  seo: {
    title: {
      en: "Arrhenius Equation: Activation Energy and the Arrhenius Plot",
      he: "משוואת ארניוס: אנרגיית שפעול וגרף ארניוס",
    },
    description: {
      en: "The Arrhenius equation says how a reaction speeds up with temperature. Read an activation energy off real data, with a table and worked examples.",
      he: "משוואת ארניוס אומרת כמה תגובה מואצת כשמחממים. קראו אנרגיית שפעול מתוך מדידות אמיתיות, עם טבלת ערכים ודוגמאות מחושבות.",
    },
  },
  definition: [
    {
      en: "The Arrhenius equation, $k = A\\,e^{-E_a/RT}$, says how fast a chemical reaction runs at a given temperature. The *rate constant* k grows steeply when the [[term:temperature|temperature]] T rises, and how steeply depends on one number, the *activation energy* $E_a$.",
      he: "משוואת ארניוס, $k = A\\,e^{-E_a/RT}$, אומרת כמה מהר מתקדמת תגובה כימית בטמפרטורה נתונה. *קבוע הקצב* k גדל בחדות כשה[[term:temperature|טמפרטורה]] T עולה, ומידת החדות תלויה במספר אחד, *אנרגיית השפעול* $E_a$.",
    },
    {
      en: "The activation energy is the energy molecules must gather before they can react: enough to loosen old bonds so that new ones can form. The exponential says how rare that is. The factor A in front says how often the molecules try, and R is the [[term:gas-constant|gas constant]].",
      he: "אנרגיית השפעול היא האנרגיה שהמולקולות צריכות לצבור לפני שהן יכולות להגיב: די כדי לרופף קשרים ישנים ולאפשר לחדשים להיווצר. האקספוננט אומר כמה זה נדיר. הגורם A שלפניו אומר באיזו תדירות המולקולות מנסות, ו־R הוא [[term:gas-constant|קבוע הגזים]].",
    },
    {
      en: "Take the logarithm and the equation becomes a straight line: ln k against 1/T falls with a slope of $-E_a/R$. This graph is called an *Arrhenius plot*, and it is how activation energies are measured. The points below are real measurements. Choose an activation energy and see whether the line can pass through them.",
      he: "אם לוקחים לוגריתם, המשוואה נעשית קו ישר: ⁦ln k⁩ מול ⁦1/T⁩ יורד בשיפוע $-E_a/R$. לגרף הזה קוראים *גרף ארניוס*, וכך מודדים אנרגיות שפעול. הנקודות שלמטה הן מדידות אמיתיות. בחרו אנרגיית שפעול ובדקו אם הקו מצליח לעבור דרכן.",
    },
    {
      scene: "ArrheniusPlotScene",
      caption: {
        en: "An Arrhenius plot of measured reaction rates. Each point is a rate constant measured at one temperature. The line has the slope of the chosen activation energy. Only one value fits every point, and that value is the measurement. Switch the axes to see the same numbers as a curve against temperature.",
        he: "גרף ארניוס של קצבי תגובה שנמדדו. כל נקודה היא קבוע קצב שנמדד בטמפרטורה אחת. שיפוע הקו נקבע לפי אנרגיית השפעול שבחרתם. רק ערך אחד מתאים לכל הנקודות, והוא תוצאת המדידה. החליפו צירים כדי לראות את אותם מספרים כעקומה מול הטמפרטורה.",
      },
    },
    {
      en: "The hydrogen iodide points run from 282 to 508 °C. Over that range the rate grows more than 100,000 times, yet a straight line passes within 13% of every point. The best line gives 185 kJ/mol. That is about 1.9 [[term:electron-volt|electronvolts]] for each event, at temperatures where the typical thermal energy is only 0.05 to 0.07 eV.",
      he: "נקודות המימן היודי נמדדו בין ⁦282 °C⁩ ל־⁦508 °C⁩. בתחום הזה הקצב גדל פי יותר מ־100,000, ובכל זאת קו ישר עובר במרחק של 13% לכל היותר מכל נקודה. הקו הטוב ביותר נותן ⁦185 kJ/mol⁩. אלה בערך 1.9 [[term:electron-volt|אלקטרון־וולט]] לכל אירוע, בטמפרטורות שבהן האנרגיה התרמית האופיינית היא רק ⁦0.05 eV⁩ עד ⁦0.07 eV⁩.",
    },
  ],
  sections: [
    {
      title: { en: "Why a little heat makes such a difference", he: "למה מעט חום משנה כל כך הרבה" },
      blocks: [
        {
          en: "It is tempting to say that warm molecules react faster because they collide more often. [[term:kinetic-theory|Kinetic theory]] shows that this is far too weak. In his 1889 paper Svante Arrhenius put the two numbers side by side. One degree of warming makes gas molecules about 1/6 of a per cent faster, but it makes a typical reaction 10 to 15 per cent faster.",
          he: "מפתה לומר שמולקולות חמות מגיבות מהר יותר כי הן מתנגשות לעיתים קרובות יותר. [[term:kinetic-theory|התאוריה הקינטית]] מראה שההשפעה הזאת חלשה מדי. במאמרו מ־1889 העמיד סוונטה ארניוס את שני המספרים זה מול זה. חימום במעלה אחת מגדיל את מהירות המולקולות בגז בשישית האחוז בערך, אבל את קצב התגובה הוא מגדיל בדרך כלל ב־10 עד 15 אחוזים.",
        },
        {
          en: "What changes quickly is not the average molecule but the exceptional one. At any moment the molecules of a gas have a wide spread of speeds, the [[term:maxwell-boltzmann-distribution|Maxwell–Boltzmann distribution]], and only those far out in its tail carry enough energy to react.",
          he: "מה שמשתנה מהר הוא לא המולקולה הממוצעת אלא היוצאת מן הכלל. בכל רגע למולקולות בגז יש מגוון רחב של מהירויות, [[term:maxwell-boltzmann-distribution|התפלגות מקסוול–בולצמן]], ורק אלה שנמצאות הרחק בזנב שלה נושאות די אנרגיה כדי להגיב.",
        },
        {
          scene: "MaxwellBoltzmannScene",
          caption: {
            en: "The fast tail grows much faster than the average speed. The shaded part of the curve is the share of molecules faster than the chosen speed. In nitrogen at 300 K about 1% are faster than 1000 m/s. At 600 K it is 13%, although the average speed has risen by only 41%.",
            he: "הזנב המהיר גדל הרבה יותר מהמהירות הממוצעת. החלק המוצלל בעקומה הוא חלקן של המולקולות המהירות יותר מהמהירות שנבחרה. בחנקן ב־⁦300 K⁩ כ־1% מהן מהירות יותר מ־⁦1000 m/s⁩. ב־⁦600 K⁩ אלה כבר 13%, אף שהמהירות הממוצעת עלתה ב־41% בלבד.",
          },
        },
        {
          en: "For an energy $E_a$ far above the average, the share of the lucky ones is close to the [[term:boltzmann-factor|Boltzmann factor]] $e^{-E_a/RT}$. The higher the barrier, the further out in the tail it lies, and the more a small rise in temperature matters. That is all the exponential in the equation means. The [[/thermodynamics/the-maxwell-boltzmann-distribution|topic on the Maxwell–Boltzmann distribution]] derives the tail itself.",
          he: "כשהאנרגיה $E_a$ גבוהה בהרבה מהממוצע, חלקן של בנות המזל קרוב ל[[term:boltzmann-factor|גורם בולצמן]] $e^{-E_a/RT}$. ככל שהמחסום גבוה יותר הוא נמצא רחוק יותר בזנב, ועלייה קטנה בטמפרטורה חשובה יותר. זו כל המשמעות של האקספוננט במשוואה. [[/thermodynamics/the-maxwell-boltzmann-distribution|הנושא על התפלגות מקסוול–בולצמן]] מפתח את הזנב עצמו.",
        },
      ],
    },
    {
      title: { en: "Twice as fast for every 10 °C?", he: "פי שניים על כל 10 מעלות?" },
      blocks: [
        {
          en: "A common rule says that a reaction doubles its speed for each 10 °C. The equation shows when this is true: near room temperature, for an activation energy of about 53 kJ/mol. Many reactions in kitchens and laboratories have barriers not far from that, so the rule is a fair guess. It is not a law. At 100 kJ/mol the factor is 3.7, and at 20 kJ/mol it is only 1.3.",
          he: "כלל נפוץ אומר שתגובה מכפילה את מהירותה על כל ⁦10 °C⁩. המשוואה מראה מתי זה נכון: סביב טמפרטורת החדר, כשאנרגיית השפעול היא ⁦53 kJ/mol⁩ בערך. לתגובות רבות במטבח ובמעבדה יש מחסומים לא רחוקים מזה, ולכן הכלל הוא ניחוש סביר. הוא לא חוק. ב־⁦100 kJ/mol⁩ הגורם הוא 3.7, וב־⁦20 kJ/mol⁩ הוא רק 1.3.",
        },
        {
          en: "The same sum explains a refrigerator. Cooling from 25 to 4 °C slows a reaction with a barrier of 50 kJ/mol to between a fourth and a fifth of its speed. Nothing is stopped. The energetic molecules are only made rarer.",
          he: "אותו חישוב מסביר את המקרר. קירור מ־⁦25 °C⁩ ל־⁦4 °C⁩ מאט תגובה שהמחסום שלה ⁦50 kJ/mol⁩ לרבע עד חמישית ממהירותה. שום דבר לא נעצר. המולקולות האנרגטיות רק נעשות נדירות יותר.",
        },
        {
          heading: { en: "What a catalyst changes", he: "מה משנה זרז" },
        },
        {
          en: "Heating is one way to get more molecules over the barrier. The other is to open a path with a lower one, and that is what a catalyst does. Hydrogen peroxide falls apart into water and oxygen with a barrier of 75 kJ/mol. Iodide ions lower it to 56. The enzyme catalase, found in lettuce and in liver, lowers it to about 19. At 25 °C the first step alone, if A stayed the same, would multiply the rate by about 2000.",
          he: "חימום הוא דרך אחת להעביר יותר מולקולות מעל המחסום. הדרך השנייה היא לפתוח מסלול עם מחסום נמוך יותר, וזה מה שזרז עושה. מי חמצן מתפרקים למים ולחמצן עם מחסום של ⁦75 kJ/mol⁩. יוני יודיד מורידים אותו ל־56. האנזים קטלאז, שנמצא בחסה ובכבד, מוריד אותו ל־19 בערך. ב־⁦25 °C⁩ הצעד הראשון לבדו, אילו A לא היה משתנה, היה מכפיל את הקצב פי 2000 בערך.",
        },
        {
          en: "Enzymes also show where the simple picture ends. Catalase is a folded protein, and heat unfolds it. That is a change with a barrier of its own, measured at 185 kJ/mol for the enzyme from beef liver, so between 45 and 55 °C it speeds up more than eight times. The enzyme's work speeds up only a little over the same ten degrees. Above some temperature the machine is wrecked faster than it is sped up, and the overall rate falls.",
          he: "אנזימים גם מראים איפה נגמרת התמונה הפשוטה. קטלאז הוא חלבון מקופל, והחום פורם אותו. לשינוי הזה יש מחסום משלו, שנמדד כ־⁦185 kJ/mol⁩ באנזים מכבד בקר, ולכן בין ⁦45 °C⁩ ל־⁦55 °C⁩ הוא מואץ פי יותר משמונה. העבודה של האנזים מואצת באותן עשר מעלות רק במעט. מעל טמפרטורה מסוימת המכונה נהרסת מהר יותר משהיא מואצת, והקצב הכולל יורד.",
        },
      ],
    },
    {
      title: { en: "How the equation won", he: "איך המשוואה ניצחה" },
      blocks: [
        {
          en: "Arrhenius did not invent the formula from nothing. In 1884 the Dutch chemist Jacobus van 't Hoff had found how the balance between a reaction and its reverse shifts with temperature, and he argued that each rate should follow a law of the same shape. Arrhenius supplied the picture. Studying how acids split cane sugar, he proposed that only a tiny amount of the sugar is “active” at any moment, and that this amount grows by about 12 per cent per degree.",
          he: "ארניוס לא המציא את הנוסחה יש מאין. ב־1884 מצא הכימאי ההולנדי יעקובוס ואן 'ט הוף איך שיווי המשקל בין תגובה לתגובה ההפוכה זז עם הטמפרטורה, וטען שכל אחד מהקצבים צריך לציית לחוק מאותה צורה. ארניוס הוסיף את התמונה. הוא חקר איך חומצות מפרקות סוכר קנים, והציע שבכל רגע רק כמות זעירה מהסוכר היא ״פעילה״, ושהכמות הזאת גדלה ב־12 אחוזים בערך לכל מעלה.",
        },
        {
          en: "It took about twenty years to win. Several other formulas fitted the measurements just as well, and in 1904 a leading textbook still quoted Wilhelm Ostwald calling the question one of the darkest chapters of chemistry. The Arrhenius form was accepted by about 1910. The chemist and historian Keith Laidler gave the reason: the constants in the rival formulas meant nothing, while $E_a$ could be read as the height of a real barrier.",
          he: "הניצחון ארך כעשרים שנה. כמה נוסחאות אחרות התאימו למדידות באותה מידה, וב־1904 ספר לימוד מוביל עדיין ציטט את וילהלם אוסטוולד, שכינה את השאלה אחד הפרקים האפלים ביותר בכימיה. הצורה של ארניוס התקבלה בסביבות 1910. הכימאי וההיסטוריון קית׳ ליידלר הסביר למה: לקבועים שבנוסחאות המתחרות לא הייתה משמעות, ואילו את $E_a$ אפשר לקרוא כגובה של מחסום ממשי.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "k = A\\,e^{-E_a/RT}",
      text: {
        en: "The Arrhenius equation. T is in kelvin and R = 8.314 J/(mol·K). A has the same unit as k and is the rate if every attempt succeeded. For energies per molecule, as physicists prefer, write k_B in place of R.",
        he: "משוואת ארניוס. T בקלווין ו־⁦R = 8.314 J/(mol·K)⁩. ל־A יש אותה יחידה כמו ל־k, והוא הקצב אילו כל ניסיון היה מצליח. כשהאנרגיה היא למולקולה אחת, כמו שנוהגים בפיזיקה, כותבים ⁦k_B⁩ במקום R.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    },
    {
      tex: "\\ln k = \\ln A - \\frac{E_a}{R}\\cdot\\frac{1}{T}",
      text: {
        en: "The straight line of the Arrhenius plot. The activation energy is the slope times −R. For hydrogen iodide the slope is −22,300 K, which gives 185 kJ/mol.",
        he: "הקו הישר של גרף ארניוס. אנרגיית השפעול היא השיפוע כפול ⁦−R⁩. למימן יודי השיפוע הוא ⁦−22,300 K⁩, ומכאן ⁦185 kJ/mol⁩.",
      },
    },
    {
      tex: "\\frac{k_2}{k_1} = \\exp\\!\\left[\\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]",
      text: {
        en: "How many times faster a reaction runs at T₂ than at T₁. A drops out. With 53 kJ/mol, going from 298 K to 308 K gives a factor of 2.",
        he: "פי כמה מהירה התגובה ב־⁦T₂⁩ לעומת ⁦T₁⁩. A מצטמצם. עם ⁦53 kJ/mol⁩, מעבר מ־⁦298 K⁩ ל־⁦308 K⁩ נותן גורם של 2.",
      },
    },
    {
      tex: "E_a = \\frac{R\\,\\ln(k_2/k_1)}{1/T_1 - 1/T_2}",
      text: {
        en: "The activation energy from two measurements. It is quick, but any error in either one goes straight into the answer. A line through several points is safer.",
        he: "אנרגיית השפעול משתי מדידות. זה מהיר, אבל כל שגיאה באחת מהן נכנסת ישר לתשובה. קו דרך כמה נקודות בטוח יותר.",
      },
    },
  ],
  table: {
    title: { en: "Activation energies of some processes", he: "אנרגיות שפעול של כמה תהליכים" },
    intro: {
      en: "The last two columns are calculated from the activation energy: how many times faster the process runs at 35 °C than at 25 °C, and at 25 °C than in a refrigerator at 4 °C.",
      he: "שתי העמודות האחרונות מחושבות מאנרגיית השפעול: פי כמה התהליך מהיר ב־⁦35 °C⁩ לעומת ⁦25 °C⁩, וב־⁦25 °C⁩ לעומת מקרר ב־⁦4 °C⁩.",
    },
    header: [
      { en: "Process", he: "תהליך" },
      { en: "Eₐ (kJ/mol)", he: "Eₐ (⁦kJ/mol⁩)" },
      { en: "From 25 to 35 °C", he: "מ־25 ל־⁦35 °C⁩" },
      { en: "From 4 to 25 °C", he: "מ־4 ל־⁦25 °C⁩" },
    ],
    rows: [
      [{ en: "Ozone and nitric oxide, in the air", he: "אוזון ותחמוצת חנקן, באוויר" }, "12.5", "×1.2", "×1.5"],
      [{ en: "Hydrogen peroxide with catalase", he: "פירוק מי חמצן עם קטלאז" }, "19", "×1.3", "×1.8"],
      [{ en: "Chirping of the snowy tree cricket", he: "הצרצור של צרצר העצים" }, "52", "×2.0", "×4.9"],
      [{ en: "Hydrogen peroxide with iodide", he: "פירוק מי חמצן עם יודיד" }, "56", "×2.1", "×5.5"],
      [{ en: "Hydrogen peroxide alone", he: "פירוק מי חמצן בלי זרז" }, "75", "×2.7", "×9.9"],
      [{ en: "Nitrogen pentoxide breaking up", he: "פירוק דו־חנקן חמש־חמצני" }, "103", "×3.9", "×23"],
      [{ en: "Hydrogen iodide breaking up", he: "פירוק מימן יודי" }, "185", "×11", "×290"],
    ],
  },
  timeline: [
    {
      year: "1850",
      title: { en: "The first formula", he: "הנוסחה הראשונה" },
      text: {
        en: "Ludwig Wilhelmy appears to be the first to write an equation for how a reaction rate depends on temperature.",
        he: "לודוויג וילהלמי הוא כנראה הראשון שכותב משוואה לתלות של קצב תגובה בטמפרטורה.",
      },
    },
    {
      year: "1867",
      title: { en: "Only the energetic react", he: "רק האנרגטיות מגיבות" },
      text: {
        en: "Leopold Pfaundler uses [[person:james-clerk-maxwell|Maxwell's]] law of molecular speeds to argue that only molecules above a critical energy can react. His work was largely forgotten.",
        he: "לאופולד פאונדלר נעזר בחוק המהירויות של [[person:james-clerk-maxwell|מקסוול]] וטוען שרק מולקולות מעל אנרגיה קריטית יכולות להגיב. עבודתו נשכחה ברובה.",
      },
    },
    {
      year: "1884",
      title: { en: "Van 't Hoff's textbook", he: "ספרו של ואן 'ט הוף" },
      text: {
        en: "Jacobus van 't Hoff derives how chemical equilibrium moves with temperature and carries the form over to reaction rates.",
        he: "יעקובוס ואן 'ט הוף מפתח איך שיווי משקל כימי זז עם הטמפרטורה, ומעביר את אותה צורה לקצבי תגובה.",
      },
    },
    {
      year: "1889",
      title: { en: "Active sugar", he: "סוכר פעיל" },
      text: {
        en: "Svante Arrhenius explains the law by a small, fast-growing number of “active” molecules. His Nobel Prize of 1903 was for a different idea, that salts split into ions in water.",
        he: "סוונטה ארניוס מסביר את החוק במספר קטן של מולקולות ״פעילות״ שגדל מהר. בפרס נובל לשנת 1903 הוא זכה על רעיון אחר, שמלחים מתפרקים במים ליונים.",
      },
    },
    {
      year: "1921",
      title: { en: "A clean test in a gas", he: "מבחן נקי בגז" },
      text: {
        en: "Farrington Daniels and Elmer Johnston measure nitrogen pentoxide from 0 to 65 °C and find the activation energy practically constant, 24,700 calories per mole.",
        he: "פרינגטון דניאלס ואלמר ג׳ונסטון מודדים דו־חנקן חמש־חמצני בין ⁦0 °C⁩ ל־⁦65 °C⁩, ומוצאים שאנרגיית השפעול כמעט קבועה, 24,700 קלוריות למול.",
      },
    },
    {
      year: "1935",
      title: { en: "The top of the barrier", he: "ראש המחסום" },
      text: {
        en: "Henry Eyring, and Meredith Evans with Michael Polanyi, publish transition-state theory, which calculates A and the barrier from the arrangement of atoms at the top of it.",
        he: "הנרי איירינג, ומרדית אוונס עם מייקל פולני, מפרסמים את תאוריית מצב המעבר, שמחשבת את A ואת המחסום מסידור האטומים בראש המחסום.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does the Arrhenius equation tell you?", he: "מה אומרת משוואת ארניוס?" },
      answer: {
        en: "How much faster a reaction goes when it is warmed. If you know its activation energy and its rate at one temperature, you can work out the rate at another. Read backwards, rates measured at several temperatures give the activation energy.",
        he: "כמה מהר יותר תתקדם תגובה כשמחממים אותה. אם יודעים את אנרגיית השפעול ואת הקצב בטמפרטורה אחת, אפשר לחשב את הקצב בטמפרטורה אחרת. ובכיוון ההפוך, קצבים שנמדדו בכמה טמפרטורות נותנים את אנרגיית השפעול.",
      },
    },
    {
      question: {
        en: "How do you find the activation energy from a graph?",
        he: "איך מוצאים אנרגיית שפעול מגרף?",
      },
      answer: {
        en: "Plot ln k against 1/T, with T in kelvin, and draw the best straight line. Multiply its slope by −8.314 J/(mol·K). A slope of −12,400 K, for example, means 103 kJ/mol. If the points bend, one constant activation energy does not describe the reaction over that range.",
        he: "מציירים ⁦ln k⁩ מול ⁦1/T⁩, עם T בקלווין, ומעבירים את הקו הישר המתאים ביותר. מכפילים את השיפוע ב־⁦−8.314 J/(mol·K)⁩. שיפוע של ⁦−12,400 K⁩, למשל, פירושו ⁦103 kJ/mol⁩. אם הנקודות מתעקלות, אנרגיית שפעול קבועה אחת לא מתארת את התגובה בתחום הזה.",
      },
    },
    {
      question: { en: "What is A in the Arrhenius equation?", he: "מה זה A במשוואת ארניוס?" },
      answer: {
        en: "The pre-exponential factor, or frequency factor. It counts the attempts: how often molecules meet in the right position. For nitrogen pentoxide the fit gives about 4 × 10¹³ per second, close to the rate at which atoms in a molecule vibrate, as if each vibration were a try at breaking the bond.",
        he: "הגורם הקדם־אקספוננציאלי, או גורם התדירות. הוא סופר את הניסיונות: באיזו תדירות המולקולות נפגשות במצב הנכון. לדו־חנקן חמש־חמצני ההתאמה נותנת בערך ⁦4 × 10¹³⁩ לשנייה, קרוב לקצב שבו אטומים רוטטים במולקולה, כאילו כל תנודה היא ניסיון לשבור את הקשר.",
      },
    },
    {
      question: {
        en: "Does a catalyst change the activation energy?",
        he: "האם זרז משנה את אנרגיית השפעול?",
      },
      answer: {
        en: "It opens another path that has a lower one. The first path is still there, but nearly all the molecules now go the easier way. The energy released or absorbed by the reaction as a whole does not change.",
        he: "הוא פותח מסלול אחר, שהמחסום שלו נמוך יותר. המסלול הראשון עדיין קיים, אבל כמעט כל המולקולות עוברות עכשיו בדרך הקלה. האנרגיה שהתגובה כולה פולטת או בולעת לא משתנה.",
      },
    },
  ],
  related: [
    "boltzmann-factor",
    "maxwell-boltzmann-distribution",
    "temperature",
    "gas-constant",
    "boltzmann-constant",
    "kinetic-theory",
  ],
  links: [
    {
      url: "https://web.lemoyne.edu/GIUNTA/arrlaw.html",
      label: {
        en: "Arrhenius, On the reaction velocity of the inversion of cane sugar by acids, 1889, in English",
        he: "ארניוס, על מהירות הפירוק של סוכר קנים בחומצות, 1889, באנגלית",
      },
      publisher: "Le Moyne College",
    },
    {
      url: "https://web.iitd.ac.in/~nkurur/2015-16/Isem/cml103/Laidler_ArrheniusEqn.pdf",
      label: { en: "Keith Laidler, The development of the Arrhenius equation", he: "קית׳ ליידלר, התפתחותה של משוואת ארניוס" },
      publisher: "Journal of Chemical Education, 1984",
    },
    {
      url: "https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory",
      label: { en: "Collision theory, with the hydrogen iodide data", he: "תאוריית ההתנגשויות, עם הנתונים של מימן יודי" },
      publisher: "OpenStax",
    },
    {
      url: "https://zenodo.org/records/2110604",
      label: { en: "Daniels and Johnston, The thermal decomposition of nitrogen pentoxide, 1921", he: "דניאלס וג׳ונסטון, הפירוק התרמי של דו־חנקן חמש־חמצני, 1921" },
      publisher: "Journal of the American Chemical Society",
    },
    {
      url: "https://edu.rsc.org/feature/investigating-activation-energies/2020172.article",
      label: { en: "Activation energies for hydrogen peroxide and catalase", he: "אנרגיות שפעול של מי חמצן ושל קטלאז" },
      publisher: "Royal Society of Chemistry",
    },
    {
      url: "https://www2.atmos.umd.edu/~rjs/class/fall2020/problem_sets/JPL2015_Bimolecular_Rates_pset03.pdf",
      label: { en: "Rate constants for reactions in the atmosphere, evaluation 18", he: "קבועי קצב לתגובות באטמוספרה, הערכה 18" },
      publisher: "NASA Jet Propulsion Laboratory, 2015",
    },
    {
      url: "https://www.all-science-fair-projects.com/science_fair_projects/13.html",
      label: { en: "Cricket chirps fitted with the Arrhenius equation", he: "התאמת משוואת ארניוס לצרצור של צרצרים" },
      publisher: "All Science Fair Projects",
    },
    {
      url: "https://www.nobelprize.org/prizes/chemistry/1903/arrhenius/facts/",
      label: { en: "Svante Arrhenius: facts", he: "סוונטה ארניוס: עובדות" },
      publisher: "NobelPrize.org",
    },
  ],
};
