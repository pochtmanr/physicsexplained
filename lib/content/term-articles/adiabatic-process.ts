import type { TermArticle } from "./types";

export const adiabaticProcess: TermArticle = {
  seo: {
    title: {
      en: "Adiabatic Process: Meaning, Formula and Examples",
      he: "תהליך אדיאבטי: הסבר, נוסחה ודוגמאות",
    },
    description: {
      en: "In an adiabatic process no heat goes in or out, so squeezing a gas heats it and letting it expand cools it. Try a pump, compare the curves, see examples.",
      he: "בתהליך אדיאבטי חום לא נכנס ולא יוצא, ולכן דחיסה מחממת גז והתפשטות מקררת אותו. הפעילו משאבה, השוו בין העקומות וראו דוגמאות אמיתיות.",
    },
  },
  definition: [
    {
      en: "An adiabatic process is a change in which no heat enters or leaves the system. Its energy can still change, but only through [[term:work-thermodynamic|work]]: a gas that is squeezed gets hotter, and a gas that pushes its way outwards gets colder.",
      he: "תהליך אדיאבטי הוא שינוי שבו שום חום לא נכנס למערכת ולא יוצא ממנה. האנרגיה שלה עדיין יכולה להשתנות, אבל רק באמצעות [[term:work-thermodynamic|עבודה]]: גז שדוחסים אותו מתחמם, וגז שדוחף את דרכו החוצה מתקרר.",
    },
    {
      en: "There are two ways to keep the [[term:heat|heat]] in. One is a wall that insulates well. The other is speed: heat needs time to cross a wall, and a change that is over sooner is adiabatic even in a bare metal cylinder. That is how most adiabatic processes around us happen.",
      he: "יש שתי דרכים להשאיר את [[term:heat|החום]] בפנים. האחת היא דופן שמבודדת היטב. השנייה היא מהירות: חום צריך זמן כדי לעבור דרך דופן, ושינוי שמסתיים לפני כן הוא אדיאבטי גם בגליל מתכת חשוף. כך קורים רוב התהליכים האדיאבטיים שסביבנו.",
    },
    {
      scene: "BicyclePumpScene",
      caption: {
        en: "One stroke of a pump, fast or slow. The air is squeezed to the same volume every time. In a fast stroke the heat has no time to leave and the temperature follows the adiabatic limit. In a slow one it leaks out as quickly as it is made.",
        he: "מהלך אחד של משאבה, מהיר או איטי. האוויר נדחס בכל פעם לאותו נפח. במהלך מהיר לחום אין זמן לצאת, והטמפרטורה עוקבת אחרי הגבול האדיאבטי. במהלך איטי הוא דולף החוצה באותו קצב שבו הוא נוצר.",
      },
    },
    {
      en: "No real process is perfectly adiabatic, just as no surface is perfectly smooth. The question to ask is whether the heat that slips through is small next to the work done. For the stroke of an engine it is a fair first guess, and for a sound wave in air it is an excellent one.",
      he: "אף תהליך אמיתי אינו אדיאבטי באופן מושלם, כמו שאף משטח אינו חלק באופן מושלם. השאלה היא אם החום שחומק קטן ביחס לעבודה שנעשית. במהלך של מנוע זה קירוב ראשון סביר, ובגל קול באוויר זה קירוב מצוין.",
    },
  ],
  sections: [
    {
      title: { en: "Why squeezing heats a gas", he: "למה דחיסה מחממת גז" },
      blocks: [
        {
          en: "Watch one molecule meet the piston. If the piston stands still, the molecule bounces off as fast as it came. If the piston is moving in, the molecule leaves faster, like a ball struck by a racket. Millions of such collisions raise the average speed of the molecules, and that average is what [[term:temperature|temperature]] measures. When the piston moves out, each molecule rebounds a little slower, and the gas cools.",
          he: "עקבו אחרי מולקולה אחת שפוגשת את הבוכנה. אם הבוכנה עומדת, המולקולה ניתזת ממנה במהירות שבה הגיעה. אם הבוכנה נעה פנימה, המולקולה עוזבת מהר יותר, כמו כדור שחובט בו מחבט. מיליוני התנגשויות כאלה מעלים את המהירות הממוצעת של המולקולות, והממוצע הזה הוא מה ש[[term:temperature|הטמפרטורה]] מודדת. כשהבוכנה נעה החוצה, כל מולקולה ניתזת קצת לאט יותר, והגז מתקרר.",
        },
        {
          en: "The [[term:first-law-of-thermodynamics|first law of thermodynamics]] says the same in one line. The [[term:internal-energy|internal energy]] of a gas changes by the heat it takes in minus the work it does. Take the heat away and only the work is left, $\\Delta U = -W$. A gas that expands against a piston pays for that work out of its own store of energy.",
          he: "[[term:first-law-of-thermodynamics|החוק הראשון של התרמודינמיקה]] אומר את אותו הדבר בשורה אחת. [[term:internal-energy|האנרגיה הפנימית]] של גז משתנה לפי החום שהוא קולט פחות העבודה שהוא עושה. בלי חום נשארת רק העבודה, $\\Delta U = -W$. גז שמתפשט כנגד בוכנה משלם על העבודה הזאת ממאגר האנרגיה שלו.",
        },
        {
          en: "This is why *adiabatic* does not mean *at constant temperature*. Heat and temperature are different things: here the heat is zero and the temperature changes a great deal.",
          he: "לכן *אדיאבטי* אינו *בטמפרטורה קבועה*. חום וטמפרטורה הם דברים שונים: כאן החום הוא אפס, והטמפרטורה משתנה מאוד.",
        },
      ],
    },
    {
      title: { en: "Adiabatic and isothermal", he: "אדיאבטי ואיזותרמי" },
      blocks: [
        {
          en: "The opposite extreme is an [[term:isothermal-process|isothermal process]]. The gas is squeezed so slowly, with walls that conduct so well, that all the heat drains into the surroundings and the temperature stays put. On a [[term:pv-diagram|graph of pressure against volume]] the two start together and then part.",
          he: "הקיצוניות ההפוכה היא [[term:isothermal-process|תהליך איזותרמי]]. הגז נדחס לאט כל כך, ובדפנות שמוליכות חום טוב כל כך, שכל החום יוצא לסביבה והטמפרטורה לא זזה. ב[[term:pv-diagram|גרף של לחץ מול נפח]] שתי העקומות מתחילות יחד ואז נפרדות.",
        },
        {
          scene: "IsothermalVsAdiabaticScene",
          caption: {
            en: "The same squeeze with the heat kept in and let out. Both paths begin at one point and end at one volume. The adiabatic curve climbs more steeply, because the gas is not only packed closer but hotter too.",
            he: "אותה דחיסה, פעם כשהחום נשאר ופעם כשהוא יוצא. שני המסלולים מתחילים באותה נקודה ומסתיימים באותו נפח. העקומה האדיאבטית עולה בתלילות רבה יותר, כי הגז לא רק צפוף יותר אלא גם חם יותר.",
          },
        },
        {
          en: "How much steeper depends on the gas, through a single number, the [[term:adiabatic-exponent|adiabatic exponent]] γ. The area under each curve is the work done on the gas, so the adiabatic squeeze also costs more. Our page on [[/thermodynamics/isothermal-and-adiabatic-processes|isothermal and adiabatic processes]] derives both curves.",
          he: "כמה תלולה יותר, זה תלוי בגז, דרך מספר אחד: [[term:adiabatic-exponent|המעריך האדיאבטי]] γ. השטח שמתחת לכל עקומה הוא העבודה שנעשתה על הגז, ולכן הדחיסה האדיאבטית גם עולה יותר. העמוד שלנו על [[/thermodynamics/isothermal-and-adiabatic-processes|תהליכים איזותרמיים ואדיאבטיים]] גוזר את שתי העקומות.",
        },
      ],
    },
    {
      title: { en: "When the formula does not apply", he: "מתי הנוסחה לא חלה" },
      blocks: [
        {
          en: "Zero heat is not enough to guarantee $pV^{\\gamma} = \\text{const}$. The change must also be smooth, so that the gas has one pressure at every moment. Let a gas burst into an empty flask and no heat flows, but it has nothing to push against and does no work. In this [[term:free-expansion|free expansion]] an ideal gas does not cool at all.",
          he: "אפס חום לא מספיק כדי להבטיח ש־$pV^{\\gamma} = \\text{const}$. השינוי צריך להיות גם חלק, כך שבכל רגע יש לגז לחץ אחד. אם נותנים לגז לפרוץ אל כלי ריק, שום חום לא זורם, אבל אין לו כנגד מה לדחוף והוא לא עושה עבודה. ב[[term:free-expansion|התפשטות חופשית]] כזאת גז אידאלי לא מתקרר בכלל.",
        },
        {
          en: "The difference is in the [[term:entropy|entropy]]. In a smooth, [[term:reversible-process|reversible]] adiabatic process it stays the same, and the process is called [[term:isentropic-process|isentropic]]. In a violent one it grows, although no heat has come in. A reversible adiabatic process is always isentropic, but not every adiabatic process is.",
          he: "ההבדל הוא [[term:entropy|באנטרופיה]]. בתהליך אדיאבטי חלק ו[[term:reversible-process|הפיך]] היא לא משתנה, והתהליך נקרא [[term:isentropic-process|איזנטרופי]]. בתהליך סוער היא גדלה, אף ששום חום לא נכנס. תהליך אדיאבטי הפיך הוא תמיד איזנטרופי, אבל לא כל תהליך אדיאבטי הוא כזה.",
        },
      ],
    },
    {
      title: { en: "Clouds, warm winds and engines", he: "עננים, רוחות חמות ומנועים" },
      blocks: [
        {
          en: "The largest adiabatic processes are overhead. A mass of air a kilometre wide has almost no contact with its surroundings for its size, and air conducts heat badly. When it rises, the [[term:atmospheric-pressure|pressure]] around it drops, it expands, and it cools by 9.8 °C for every kilometre. If it reaches the temperature at which its vapour condenses, a cloud forms, and the heat of condensation slows the cooling from there on.",
          he: "התהליכים האדיאבטיים הגדולים ביותר נמצאים מעלינו. לגוש אוויר ברוחב קילומטר יש מעט מאוד מגע עם הסביבה ביחס לגודלו, ואוויר מוליך חום גרוע. כשהוא עולה, [[term:atmospheric-pressure|הלחץ]] סביבו יורד, הוא מתפשט ומתקרר ב־⁦9.8 °C⁩ בכל קילומטר. אם הוא מגיע לטמפרטורה שבה האדים שבו מתעבים, נוצר ענן, ומשם והלאה חום העיבוי מאט את ההתקררות.",
        },
        {
          en: "Air that sinks is squeezed and warms at the same rate. That is the source of the foehn, the warm dry wind on the far side of a mountain range: the air drops its rain on the way up, cooling slowly, and warms at the full 9.8 °C per kilometre on the way down.",
          he: "אוויר שיורד נדחס ומתחמם באותו קצב. זה המקור של הפן, הרוח החמה והיבשה שמעברו השני של רכס הרים: האוויר מוריד את הגשם שלו בדרך למעלה, כשהוא מתקרר לאט, ומתחמם בדרך למטה בקצב המלא של ⁦9.8 °C⁩ לקילומטר.",
        },
        {
          en: "A diesel engine turns the same effect into a lighter. It squeezes plain air to between a fifteenth and a twentieth of its volume, and the fuel sprayed in at the end catches fire with no spark. The [[term:carnot-cycle|Carnot cycle]], the ideal against which every engine is judged, also has two adiabatic steps. They move the gas between its hot and cold temperatures without wasting any heat.",
          he: "מנוע דיזל הופך את אותה תופעה למצת. הוא דוחס אוויר נקי לנפח קטן פי 15 עד 20, והדלק שמותז בסוף הדחיסה נדלק בלי ניצוץ. גם ב[[term:carnot-cycle|מחזור קרנו]], האידאל שלפיו שופטים כל מנוע, יש שני שלבים אדיאבטיים. הם מעבירים את הגז בין הטמפרטורה החמה לקרה בלי לבזבז חום.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = 0 \\;\\Longrightarrow\\; \\Delta U = -W",
      text: {
        en: "The definition, put into the first law. W is the work done by the gas: positive when it expands, so its internal energy U falls.",
        he: "ההגדרה, בתוך החוק הראשון. W היא העבודה שהגז עושה: חיובית כשהוא מתפשט, ולכן האנרגיה הפנימית שלו U יורדת.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "p\\,V^{\\gamma} = \\text{const}",
      text: {
        en: "Pressure and volume of an ideal gas in a smooth adiabatic process. For air γ = 1.4: half the volume gives 2.64 times the pressure, where constant temperature would only double it.",
        he: "הלחץ והנפח של גז אידאלי בתהליך אדיאבטי חלק. באוויר γ = 1.4: חצי מהנפח נותן לחץ גדול פי 2.64, בעוד שבטמפרטורה קבועה הוא היה גדל רק פי 2.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "T\\,V^{\\gamma-1} = \\text{const}, \\qquad \\frac{T_2}{T_1} = \\left(\\frac{p_2}{p_1}\\right)^{(\\gamma-1)/\\gamma}",
      text: {
        en: "The same law for the temperature, from the volumes or from the pressures. T must be in kelvin.",
        he: "אותו חוק עבור הטמפרטורה, מתוך הנפחים או מתוך הלחצים. T חייבת להיות בקלווין.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "W = \\frac{p_1V_1 - p_2V_2}{\\gamma - 1}",
      text: {
        en: "The work done by the gas between two states: the area under the adiabatic curve. It is negative when the gas is squeezed.",
        he: "העבודה שהגז עושה בין שני מצבים: השטח שמתחת לעקומה האדיאבטית. היא שלילית כשהגז נדחס.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
  ],
  table: {
    title: { en: "How hot, how cold", he: "כמה חם, כמה קר" },
    intro: {
      en: "Worked out for dry air with γ = 1.4 and no heat exchanged at all. Real machines lose some heat, so they fall a little short.",
      he: "מחושב לאוויר יבש עם γ = 1.4 ובלי שום חילופי חום. מכונות אמיתיות מאבדות קצת חום, ולכן הן לא מגיעות עד הסוף.",
    },
    header: [
      { en: "What happens to the air", he: "מה קורה לאוויר" },
      { en: "Starts at", he: "מתחיל ב־" },
      { en: "Ends at", he: "מסתיים ב־" },
    ],
    rows: [
      [
        { en: "Squeezed to half its volume", he: "נדחס לחצי מהנפח" },
        { en: "20 °C", he: "⁦20 °C⁩" },
        { en: "114 °C", he: "⁦114 °C⁩" },
      ],
      [
        { en: "Expands to twice its volume", he: "מתפשט לנפח כפול" },
        { en: "20 °C", he: "⁦20 °C⁩" },
        { en: "−51 °C", he: "⁦−51 °C⁩" },
      ],
      [
        { en: "Petrol engine, squeezed 6 times", he: "מנוע בנזין, נדחס פי 6" },
        { en: "20 °C", he: "⁦20 °C⁩" },
        { en: "327 °C", he: "⁦327 °C⁩" },
      ],
      [
        { en: "Diesel engine, squeezed 15 to 20 times", he: "מנוע דיזל, נדחס פי 15 עד 20" },
        { en: "27 °C", he: "⁦27 °C⁩" },
        { en: "614 to 722 °C", he: "⁦614⁩ עד ⁦722 °C⁩" },
      ],
      [
        { en: "Rises one kilometre", he: "עולה קילומטר אחד" },
        { en: "20 °C", he: "⁦20 °C⁩" },
        { en: "about 10 °C", he: "בערך ⁦10 °C⁩" },
      ],
      [
        { en: "Sinks two kilometres down a mountain", he: "יורד שני קילומטרים במורד הר" },
        { en: "0 °C", he: "⁦0 °C⁩" },
        { en: "about 20 °C", he: "בערך ⁦20 °C⁩" },
      ],
      [
        { en: "Loud sound, pressure swing of 1 Pa", he: "קול חזק, תנודת לחץ של ⁦1 Pa⁩" },
        { en: "20 °C", he: "⁦20 °C⁩" },
        { en: "changes by 0.0008 °C", he: "משתנה ב־⁦0.0008 °C⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1802",
      title: { en: "Fire from squeezed air", he: "אש מאוויר דחוס" },
      text: {
        en: "A worker at the arms factory of Saint-Étienne notices that a scrap of linen catches fire in the pump of an air gun. Joseph Mollet, a professor in Lyon, reports it to the scholars of the day.",
        he: "פועל במפעל הנשק של סנט־אטיין שם לב שפיסת פשתן נדלקת בתוך המשאבה של רובה אוויר. ז׳וזף מולה, פרופסור בליון, מדווח על כך למלומדי התקופה.",
      },
    },
    {
      year: "1807",
      title: { en: "The fire piston", he: "בוכנת האש" },
      text: {
        en: "Richard Lorentz patents one in London: a small tube and plunger that light tinder with a single blow. The Paris firm of Dumotiez was already selling them.",
        he: "ריצ׳רד לורנץ רושם פטנט בלונדון על צינור קטן ובוכנה שמדליקים חומר בעירה במכה אחת. החברה הפריזאית דומוטייה כבר מכרה מכשירים כאלה.",
      },
    },
    {
      year: "1816",
      title: { en: "Sound is adiabatic", he: "הקול אדיאבטי" },
      text: {
        en: "[[person:pierre-simon-laplace|Laplace]] tells the Academy in Paris why sound travels faster than Newton's formula allows: the air in a sound wave heats up as it is squeezed, and the heat has no time to spread.",
        he: "[[person:pierre-simon-laplace|לפלס]] מסביר לאקדמיה בפריז למה הקול מהיר יותר ממה שמתירה הנוסחה של ניוטון: האוויר בגל הקול מתחמם כשהוא נדחס, ולחום אין זמן להתפשט.",
      },
    },
    {
      year: "1823",
      title: { en: "The law of the curve", he: "החוק של העקומה" },
      text: {
        en: "[[person:simeon-denis-poisson|Poisson]] publishes the relations between pressure, density and temperature when no heat is exchanged. In today's letters they are $pV^{\\gamma} = \\text{const}$. The word adiabatic does not exist yet.",
        he: "[[person:simeon-denis-poisson|פואסון]] מפרסם את הקשרים בין לחץ, צפיפות וטמפרטורה כשאין חילופי חום. בסימון של היום זהו $pV^{\\gamma} = \\text{const}$. המילה אדיאבטי עוד לא קיימת.",
      },
    },
    {
      year: "1845",
      title: { en: "Expansion without cooling", he: "התפשטות בלי התקררות" },
      text: {
        en: "[[person:james-prescott-joule|Joule]] lets compressed air burst into an empty vessel and finds no change in temperature. Without work there is nothing to pay for.",
        he: "[[person:james-prescott-joule|ג׳אול]] נותן לאוויר דחוס לפרוץ אל כלי ריק ולא מוצא שינוי בטמפרטורה. בלי עבודה אין על מה לשלם.",
      },
    },
    {
      year: "1859",
      title: { en: "The name", he: "השם" },
      text: {
        en: "William Rankine, an engineer in Glasgow, writes of *adiabatic* curves, “curves of no transmission”. The Greek word behind it means impassable and was used of rivers that could not be crossed.",
        he: "ויליאם רנקין, מהנדס מגלזגו, כותב על עקומות *אדיאבטיות*, ״עקומות של אי־מעבר״. המילה היוונית שמאחורי השם פירושה בלתי עביר, ונאמרה על נהרות שאי אפשר לחצות.",
      },
    },
    {
      year: { en: "1893 to 1897", he: "1893 עד 1897" },
      title: { en: "Diesel's engine", he: "המנוע של דיזל" },
      text: {
        en: "Rudolf Diesel patents an engine that lights its fuel by compression alone. After several years of trials, and an explosion that nearly killed him, it runs successfully in 1897.",
        he: "רודולף דיזל רושם פטנט על מנוע שמצית את הדלק בדחיסה בלבד. אחרי שנים של ניסויים, ופיצוץ שכמעט הרג אותו, המנוע פועל בהצלחה ב־1897.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an adiabatic process in simple terms?", he: "מה זה תהליך אדיאבטי במילים פשוטות?" },
      answer: {
        en: "A change that happens without heat going in or out, because the thing is well insulated or because it is all over too quickly. A gas that is squeezed this way heats up, and one that expands cools down.",
        he: "שינוי שקורה בלי שחום נכנס או יוצא, כי המערכת מבודדת היטב או כי הכול נגמר מהר מדי. גז שנדחס כך מתחמם, וגז שמתפשט מתקרר.",
      },
    },
    {
      question: {
        en: "What is the difference between adiabatic and isothermal?",
        he: "מה ההבדל בין תהליך אדיאבטי לאיזותרמי?",
      },
      answer: {
        en: "In an adiabatic process the heat is zero and the temperature changes. In an isothermal process the temperature is constant, and heat must flow to keep it so. Fast changes tend to be adiabatic and slow ones, in contact with the surroundings, isothermal.",
        he: "בתהליך אדיאבטי החום הוא אפס והטמפרטורה משתנה. בתהליך איזותרמי הטמפרטורה קבועה, וחום חייב לזרום כדי לשמור עליה. שינויים מהירים נוטים להיות אדיאבטיים, ושינויים איטיים במגע עם הסביבה נוטים להיות איזותרמיים.",
      },
    },
    {
      question: { en: "Why does a bicycle pump get hot?", he: "למה משאבת אופניים מתחממת?" },
      answer: {
        en: "Mostly because of the air inside, not friction. Each quick stroke does work on the air and heats it by a hundred degrees or more for a moment. The hot air warms the barrel, most of all near the outlet, where the air is squeezed hardest.",
        he: "בעיקר בגלל האוויר שבפנים, ולא בגלל חיכוך. כל מהלך מהיר עושה עבודה על האוויר ומחמם אותו לרגע במאה מעלות ואף יותר. האוויר החם מחמם את הגליל, ובמיוחד ליד הפתח, שם האוויר דחוס ביותר.",
      },
    },
    {
      question: { en: "Does temperature change in an adiabatic process?", he: "האם הטמפרטורה משתנה בתהליך אדיאבטי?" },
      answer: {
        en: "Usually, yes. Squeezing raises it and expansion against a piston lowers it. The exception is free expansion into empty space, where the gas does no work: an ideal gas then keeps its temperature, and a real one changes only slightly.",
        he: "בדרך כלל כן. דחיסה מעלה אותה, והתפשטות כנגד בוכנה מורידה אותה. היוצא מן הכלל הוא התפשטות חופשית אל ריק, שבה הגז לא עושה עבודה: גז אידאלי שומר אז על הטמפרטורה שלו, וגז אמיתי משתנה רק מעט.",
      },
    },
    {
      question: { en: "Why does air cool when it rises?", he: "למה אוויר מתקרר כשהוא עולה?" },
      answer: {
        en: "Because it expands, not because the air higher up is cold. The pressure falls with height, the rising air swells and pushes its surroundings aside, and it pays for that work with its own energy. Dry air loses 9.8 °C per kilometre this way.",
        he: "כי הוא מתפשט, ולא כי האוויר למעלה קר. הלחץ יורד עם הגובה, האוויר העולה תופח ודוחף הצידה את סביבתו, ומשלם על העבודה הזאת מהאנרגיה שלו. אוויר יבש מאבד כך ⁦9.8 °C⁩ בכל קילומטר.",
      },
    },
  ],
  related: [
    "isothermal-process",
    "adiabatic-exponent",
    "isentropic-process",
    "free-expansion",
    "first-law-of-thermodynamics",
    "pv-diagram",
    "carnot-cycle",
    "internal-energy",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-6-adiabatic-processes-for-an-ideal-gas",
      label: { en: "Adiabatic processes for an ideal gas", he: "תהליכים אדיאבטיים בגז אידאלי" },
      publisher: "OpenStax",
    },
    {
      url: "https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-108696/",
      label: {
        en: "Rankine's paper of 1859 with the word adiabatic",
        he: "המאמר של רנקין מ־1859 עם המילה אדיאבטי",
      },
      publisher: "Philosophical Transactions",
    },
    {
      url: "https://en.wikipedia.org/wiki/Adiabatic_process",
      label: { en: "Adiabatic process: the origin of the word", he: "תהליך אדיאבטי: מקור המילה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Poisson.pdf",
      label: { en: "Poisson and the gas laws of 1823", he: "פואסון וחוקי הגזים מ־1823" },
      publisher: "Dictionary of Scientific Biography",
    },
    {
      url: "https://personal.lse.ac.uk/ROBERT49/ebooks/philsciadventures/img/Laplace_VitesseEN.pdf",
      label: { en: "Laplace on the speed of sound, 1816, in English", he: "לפלס על מהירות הקול, 1816, באנגלית" },
      publisher: "London School of Economics",
    },
    {
      url: "https://gwern.net/doc/technology/1969-fox.pdf",
      label: { en: "The fire piston and its origins in Europe (Fox)", he: "בוכנת האש ומקורותיה באירופה (פוקס)" },
      publisher: "Technology and Culture",
    },
    {
      url: "https://beeld.teylersmuseum.nl/digital_library/Emags/Van_Marum%27s_Scientific_Instruments/page_75.html",
      label: { en: "A fire syringe in the Van Marum collection", he: "מזרק אש באוסף ואן מרום" },
      publisher: "Teylers Museum",
    },
    {
      url: "https://hyperphysics.gsu.edu/hbase/thermo/diesel.html",
      label: { en: "The diesel engine", he: "מנוע הדיזל" },
      publisher: "HyperPhysics",
    },
    {
      url: "https://lemelson.mit.edu/resources/rudolf-diesel",
      label: { en: "Rudolf Diesel", he: "רודולף דיזל" },
      publisher: "Lemelson-MIT",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lapse_rate",
      label: { en: "The cooling rate of rising air", he: "קצב ההתקררות של אוויר עולה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Foehn_wind",
      label: { en: "The foehn wind", he: "רוח הפן" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joule_expansion",
      label: { en: "Joule's expansion of 1845", he: "ההתפשטות של ג׳אול מ־1845" },
      publisher: "Wikipedia",
    },
  ],
};
