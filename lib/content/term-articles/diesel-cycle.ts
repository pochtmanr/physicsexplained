import type { TermArticle } from "./types";

export const dieselCycle: TermArticle = {
  seo: {
    title: { en: "Diesel Cycle: Definition, PV Diagram, Cut-Off Ratio, Formula", he: "מחזור דיזל: הגדרה, דיאגרמת PV, יחס הניתוק ונוסחה" },
    description: {
      en: "The Diesel cycle is the ideal model of a diesel engine: squeeze air hard, then add heat at constant pressure. Try the ratios and compare it with Otto.",
      he: "מחזור דיזל הוא המודל האידאלי של מנוע דיזל: דוחסים אוויר חזק, ואז מוסיפים חום בלחץ קבוע. נסו את היחסים והשוו אותו לאוטו.",
    },
  },
  definition: [
    {
      en: "The Diesel cycle is the ideal cycle behind the diesel engine. Air is squeezed without heat until it is very hot, takes in heat while it expands at constant pressure, goes on expanding without heat, and is cooled at constant volume. The step at constant pressure stands for the oil that burns while it is being sprayed in.",
      he: "מחזור דיזל הוא המחזור האידאלי שמאחורי מנוע הדיזל. אוויר נדחס בלי חום עד שהוא חם מאוד, קולט חום כשהוא מתפשט בלחץ קבוע, ממשיך להתפשט בלי חום ומתקרר בנפח קבוע. השלב בלחץ קבוע מייצג את הסולר, שבוער בזמן שהוא מותז פנימה.",
    },
    {
      en: "A petrol engine lights a ready mixture with a spark. A diesel engine squeezes air alone and has no spark. The oil comes in at the end of the squeeze and lights in the hot air. With no fuel in the cylinder to go off too soon, the engine can squeeze much harder, and that is where its good [[term:efficiency|efficiency]] comes from.",
      he: "מנוע בנזין מצית בניצוץ תערובת מוכנה. מנוע דיזל דוחס אוויר לבדו, ואין בו ניצוץ. הסולר נכנס בסוף הדחיסה ונדלק באוויר החם. בלי דלק בגליל שיידלק מוקדם מדי, המנוע יכול לדחוס חזק בהרבה, ומשם באה [[term:efficiency|הנצילות]] הטובה שלו.",
    },
    {
      scene: "DieselCycleScene",
      caption: {
        en: "The Diesel cycle and its efficiency against the compression ratio. Heat comes in along the level leg at the top, while the piston is already moving. The longer that leg, the more work each round gives and the smaller the share of heat turned into work.",
        he: "מחזור דיזל והנצילות שלו מול יחס הדחיסה. חום נכנס לאורך הקטע האופקי שלמעלה, כשהבוכנה כבר נעה. ככל שהקטע הזה ארוך יותר, כל סיבוב נותן יותר עבודה, והחלק מהחום שנעשה עבודה קטן יותר.",
      },
    },
    {
      en: "In the figure one litre of air is squeezed to an eighteenth of its volume and its pressure rises to 5.7 MPa, 57 times that of the open air. It takes in heat until its volume has doubled. Of 1112 J of heat, 702 J becomes work: 63.2 %.",
      he: "באיור ליטר אחד של אוויר נדחס לאחד חלקי שמונה־עשר מנפחו, והלחץ שלו עולה ל־⁦5.7 MPa⁩, פי 57 מהלחץ של האוויר הפתוח. הוא קולט חום עד שנפחו מוכפל. מתוך ⁦1112 J⁩ של חום, ⁦702 J⁩ נעשים עבודה: ⁦63.2 %⁩.",
    },
  ],
  sections: [
    {
      title: { en: "Fire without a spark", he: "אש בלי ניצוץ" },
      blocks: [
        {
          en: "Squeezing heats air, as anyone knows who has held a bicycle pump. Air at 20 °C squeezed to a tenth of its volume without losing heat reaches 463 °C. At a ratio of 18:1 it reaches 658 °C. The squeeze is so quick that it is nearly [[term:adiabatic-process|adiabatic]].",
          he: "דחיסה מחממת אוויר, כמו שיודע כל מי שהחזיק משאבת אופניים. אוויר ב־⁦20 °C⁩ שנדחס לעשירית מנפחו בלי לאבד חום מגיע ל־⁦463 °C⁩. ביחס של ⁦18:1⁩ הוא מגיע ל־⁦658 °C⁩. הדחיסה מהירה כל כך שהיא כמעט [[term:adiabatic-process|אדיאבטית]].",
        },
        {
          en: "Diesel oil can light by itself at 210 °C in open air, so why squeeze so hard? Because an engine has no time to wait. The oil must light within a few thousandths of a second. Laboratories that measure how readily diesel oil lights spray it into compressed air at about 575 °C.",
          he: "סולר יכול להידלק מעצמו ב־⁦210 °C⁩ באוויר הפתוח, אז למה לדחוס כל כך חזק? כי למנוע אין זמן לחכות. הסולר חייב להידלק בתוך כמה אלפיות השנייה. מעבדות שמודדות כמה בקלות סולר נדלק מתיזות אותו לאוויר דחוס ב־⁦575 °C⁩ בערך.",
        },
        {
          scene: "CompressionIgnitionScene",
          caption: {
            en: "How hot air gets when it is squeezed, and when diesel oil lights in time. The curve crosses the dashed line at a ratio of about 14:1 for air at 20 °C. Cold air and cold walls push the crossing much higher.",
            he: "כמה חם אוויר נעשה בדחיסה, ומתי סולר נדלק בזמן. העקומה חוצה את הקו המקווקו ביחס של כ־⁦14:1⁩ כשהאוויר ב־⁦20 °C⁩. אוויר קר ודפנות קרות מעלים את נקודת החצייה בהרבה.",
          },
        },
        {
          en: "The figure also shows why diesel engines are hard to start in winter. The air begins colder, and cold metal takes heat from it on the way. Small engines therefore have *glow plugs*, electric heaters that warm the chamber before the first turn.",
          he: "האיור מראה גם למה קשה להתניע מנועי דיזל בחורף. האוויר מתחיל קר יותר, ומתכת קרה לוקחת ממנו חום בדרך. לכן במנועים קטנים יש *מצתי להט*, גופי חימום חשמליים שמחממים את תא הבעירה לפני הסיבוב הראשון.",
        },
      ],
    },
    {
      title: { en: "Two ratios instead of one", he: "שני יחסים במקום אחד" },
      blocks: [
        {
          en: "The shape of the loop is set by two ratios of volumes. The *compression ratio* r says how far the air is squeezed. The *cut-off ratio* ρ says how far the piston has moved when the oil is cut off: at ρ = 2 the volume has doubled by then.",
          he: "את צורת הלולאה קובעים שני יחסים של נפחים. *יחס הדחיסה* r אומר כמה האוויר נדחס. *יחס הניתוק* ρ אומר כמה הבוכנה זזה עד הרגע שבו מנתקים את הסולר: כש־⁦ρ = 2⁩, הנפח הוכפל עד אז.",
        },
        {
          en: "A small cut-off ratio is better for the efficiency, because heat that comes in late has less of the stroke left in which to push. At 18:1 the ideal efficiency is 67.3 % for ρ = 1.2 and 58.9 % for ρ = 3. But a small ratio also means little fuel and little work.",
          he: "יחס ניתוק קטן טוב יותר לנצילות, כי לחום שנכנס מאוחר נשאר פחות מהמהלך לדחוף בו. ב־⁦18:1⁩ הנצילות האידאלית היא ⁦67.3 %⁩ כש־⁦ρ = 1.2⁩ ו־⁦58.9 %⁩ כש־⁦ρ = 3⁩. אבל יחס קטן פירושו גם מעט דלק ומעט עבודה.",
        },
        {
          en: "When ρ approaches 1 the level leg vanishes and the formula becomes that of the [[term:otto-cycle|Otto cycle]].",
          he: "כש־ρ מתקרב ל־1 הקטע האופקי נעלם, והנוסחה נעשית זו של [[term:otto-cycle|מחזור אוטו]].",
        },
      ],
    },
    {
      title: { en: "Diesel or Otto: which is better?", he: "דיזל או אוטו: מה עדיף?" },
      blocks: [
        {
          en: "At the *same* compression ratio the Otto cycle wins. At 10:1 it reaches 60.2 %, and the Diesel cycle with ρ = 2 reaches 53.4 %. In practice the ratios are not the same. Diesel engines work between about 14:1 and 23:1, petrol engines mostly between 8:1 and 12:1, and the diesel comes out ahead.",
          he: "ביחס דחיסה *זהה* מחזור אוטו מנצח. ב־⁦10:1⁩ הוא מגיע ל־⁦60.2 %⁩, ומחזור דיזל עם ⁦ρ = 2⁩ מגיע ל־⁦53.4 %⁩. בפועל היחסים אינם זהים. מנועי דיזל פועלים בין ⁦14:1⁩ ל־⁦23:1⁩ בערך, מנועי בנזין לרוב בין ⁦8:1⁩ ל־⁦12:1⁩, והדיזל יוצא בראש.",
        },
        {
          en: "Real diesel engines reach up to 43 % in cars, 45 % in lorries and over 50 % in the largest ships, whose slow engines have cylinders almost a metre wide. In modern fast engines much of the fuel burns before the piston has moved far, so their real loop lies between the Otto and the Diesel shape.",
          he: "מנועי דיזל אמיתיים מגיעים עד ⁦43 %⁩ במכוניות, ⁦45 %⁩ במשאיות ויותר מ־⁦50 %⁩ באוניות הגדולות ביותר, שבמנועים האיטיים שלהן יש גלילים ברוחב של כמעט מטר. במנועים מודרניים מהירים הרבה מהדלק בוער לפני שהבוכנה זזה הרבה, ולכן הלולאה האמיתית שלהם נמצאת בין הצורה של אוטו לזו של דיזל.",
        },
        {
          en: "Both cycles stay below the [[term:carnot-efficiency|Carnot efficiency]] between their highest and lowest temperatures. You can run the engine itself in the [[/play/gas-lab|Gas Lab]]. Our [[/thermodynamics/engine-cycles|topic on engine cycles]] derives the efficiency.",
          he: "שני המחזורים נשארים מתחת ל[[term:carnot-efficiency|נצילות קרנו]] בין הטמפרטורה הגבוהה ביותר לנמוכה ביותר שלהם. את המנוע עצמו אפשר להריץ ב[[/play/gas-lab|מעבדת הגז]]. [[/thermodynamics/engine-cycles|העמוד על מחזורי מנוע]] גוזר את הנצילות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\eta = 1 - r^{\\,1-\\gamma}\\;\\frac{\\rho^{\\gamma} - 1}{\\gamma\\,(\\rho - 1)}",
      text: {
        en: "The efficiency of the ideal cycle. The last factor is always larger than 1, so the result is below that of an Otto cycle with the same r. For air γ = 1.4; r = 18 and ρ = 2 give 63.2 %.",
        he: "הנצילות של המחזור האידאלי. הגורם האחרון תמיד גדול מ־1, ולכן התוצאה נמוכה מזו של מחזור אוטו עם אותו r. באוויר ⁦γ = 1.4⁩; ⁦r = 18⁩ ו־⁦ρ = 2⁩ נותנים ⁦63.2 %⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    },
    {
      tex: "r = \\frac{V_1}{V_2}, \\qquad \\rho = \\frac{V_3}{V_2}",
      text: {
        en: "The compression ratio and the cut-off ratio. V₁ is the largest volume, V₂ the smallest, and V₃ the volume when the heating ends.",
        he: "יחס הדחיסה ויחס הניתוק. ⁦V₁⁩ הוא הנפח הגדול ביותר, ⁦V₂⁩ הקטן ביותר, ו־⁦V₃⁩ הנפח כשהחימום מסתיים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    },
    {
      tex: "T_2 = T_1\\,r^{\\,\\gamma-1}",
      text: {
        en: "Temperature of the air after the squeeze, in kelvin. From 293 K at 18:1 it is 932 K, or 658 °C.",
        he: "הטמפרטורה של האוויר אחרי הדחיסה, בקלווין. מ־⁦293 K⁩ ב־⁦18:1⁩ היא ⁦932 K⁩, כלומר ⁦658 °C⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "Q_h = nC_P(T_3 - T_2), \\qquad T_3 = \\rho\\,T_2",
      text: {
        en: "Heat taken in at constant pressure. Temperature and volume grow by the same factor ρ on this step.",
        he: "החום שנקלט בלחץ קבוע. הטמפרטורה והנפח גדלים באותו גורם ρ בשלב הזה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
  ],
  table: {
    title: { en: "Ideal efficiency of the Diesel cycle", he: "הנצילות האידאלית של מחזור דיזל" },
    intro: {
      en: "Worked out for air with γ = 1.4. The last column is an Otto cycle with the same compression ratio. Real engines reach less than either.",
      he: "מחושב לאוויר עם ⁦γ = 1.4⁩. העמודה האחרונה היא מחזור אוטו עם אותו יחס דחיסה. מנועים אמיתיים מגיעים לפחות משני הערכים.",
    },
    header: [
      { en: "Compression ratio", he: "יחס הדחיסה" },
      { en: "Cut-off ratio", he: "יחס הניתוק" },
      { en: "Diesel cycle", he: "מחזור דיזל" },
      { en: "Otto cycle, same ratio", he: "מחזור אוטו, אותו יחס" },
    ],
    rows: [
      [
        "10:1",
        "2",
        "53.4 %",
        "60.2 %",
      ],
      [
        "14:1",
        "2",
        "59.3 %",
        "65.2 %",
      ],
      [
        "18:1",
        "1.2",
        "67.3 %",
        "68.5 %",
      ],
      [
        "18:1",
        "2",
        "63.2 %",
        "68.5 %",
      ],
      [
        "18:1",
        "3",
        "58.9 %",
        "68.5 %",
      ],
      [
        "23:1",
        "2",
        "66.6 %",
        "71.5 %",
      ],
    ],
  },
  timeline: [
    {
      year: "1893",
      title: { en: "A patent and a book", he: "פטנט וספר" },
      text: {
        en: "[[person:rudolf-diesel|Rudolf Diesel]] receives a German patent in February and publishes his theory of a “rational heat motor”. He wants to burn the fuel at constant temperature, but finds within months that this would give hardly any work. He changes to constant pressure.",
        he: "[[person:rudolf-diesel|רודולף דיזל]] מקבל בפברואר פטנט גרמני ומפרסם את התאוריה שלו על ״מנוע חום רציונלי״. הוא רוצה לשרוף את הדלק בטמפרטורה קבועה, אבל מגלה בתוך חודשים שזה כמעט לא ייתן עבודה. הוא עובר ללחץ קבוע.",
      },
    },
    {
      year: "1893",
      title: { en: "The first firing", he: "ההצתה הראשונה" },
      text: {
        en: "On 10 August the test engine in Augsburg fires for the first time, on petrol, and wrecks the instrument that records its pressure.",
        he: "ב־10 באוגוסט מנוע הניסוי באוגסבורג מצית לראשונה, בבנזין, והורס את המכשיר שרושם את הלחץ שלו.",
      },
    },
    {
      year: "1897",
      title: { en: "The official test", he: "הבדיקה הרשמית" },
      text: {
        en: "On 17 February Moritz Schröter of Munich tests the finished engine: 26.2 % of the heat in the fuel arrives as work at the shaft, more than any other heat engine of the time.",
        he: "ב־17 בפברואר בודק מוריץ שרטר ממינכן את המנוע הגמור: ⁦26.2 %⁩ מהחום שבדלק מגיעים אל הציר כעבודה, יותר מבכל מנוע חום אחר של אותם ימים.",
      },
    },
    {
      year: "1912",
      title: { en: "Across the ocean", he: "אל מעבר לאוקיינוס" },
      text: {
        en: "The Danish ship Selandia becomes the first ocean-going vessel with diesel engines.",
        he: "האונייה הדנית סלנדיה נעשית לאוניית האוקיינוס הראשונה עם מנועי דיזל.",
      },
    },
    {
      year: "1936",
      title: { en: "On the road", he: "על הכביש" },
      text: {
        en: "Mercedes-Benz begins to build the 260 D, the first passenger car with a diesel engine made in large numbers.",
        he: "מרצדס־בנץ מתחילה לבנות את ⁦260 D⁩, מכונית הנוסעים הראשונה עם מנוע דיזל שמיוצרת במספרים גדולים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Diesel cycle in simple terms?", he: "מהו מחזור דיזל במילים פשוטות?" },
      answer: {
        en: "Squeeze air until it is hot enough to light oil, let the oil burn while the piston moves away at steady pressure, let the gas finish its push, and start again with fresh air.",
        he: "דחסו אוויר עד שהוא חם מספיק כדי להצית סולר, תנו לסולר לבעור כשהבוכנה מתרחקת בלחץ אחיד, תנו לגז לסיים את הדחיפה שלו, והתחילו שוב עם אוויר טרי.",
      },
    },
    {
      question: { en: "What is the difference between the Otto and the Diesel cycle?", he: "מה ההבדל בין מחזור אוטו למחזור דיזל?" },
      answer: {
        en: "The Otto cycle takes in its heat at constant volume, the Diesel cycle at constant pressure. In the engines, a petrol engine squeezes fuel and air together and lights them with a spark; a diesel engine squeezes air alone and lights the oil by heat.",
        he: "מחזור אוטו קולט את החום שלו בנפח קבוע, מחזור דיזל בלחץ קבוע. במנועים עצמם, מנוע בנזין דוחס דלק ואוויר יחד ומצית אותם בניצוץ; מנוע דיזל דוחס אוויר לבדו ומצית את הסולר בחום.",
      },
    },
    {
      question: { en: "What is the cut-off ratio?", he: "מהו יחס הניתוק?" },
      answer: {
        en: "The volume at the moment the heating stops, divided by the volume when it began. It tells how long the oil goes on burning. A smaller cut-off ratio gives a higher efficiency and less work per round.",
        he: "הנפח ברגע שהחימום נפסק חלקי הנפח כשהתחיל. הוא אומר כמה זמן הסולר ממשיך לבעור. יחס ניתוק קטן יותר נותן נצילות גבוהה יותר ופחות עבודה לסיבוב.",
      },
    },
    {
      question: { en: "Why is a diesel engine more efficient than a petrol engine?", he: "למה הנצילות של מנוע דיזל גבוהה מזו של מנוע בנזין?" },
      answer: {
        en: "Because it squeezes its air harder, 14 to 23 times instead of about 8 to 12, so the hot gas has a longer expansion. It also needs no throttle that makes the engine work to draw in air. At equal compression ratios the ideal Diesel cycle would be the less efficient one.",
        he: "כי הוא דוחס את האוויר שלו חזק יותר, פי 14 עד 23 במקום בערך פי 8 עד 12, ולכן לגז החם יש התפשטות ארוכה יותר. הוא גם אינו צריך מצערת, שמאלצת את המנוע לעבוד כדי לינוק אוויר. ביחסי דחיסה שווים דווקא למחזור דיזל האידאלי הייתה הנצילות הנמוכה יותר.",
      },
    },
    {
      question: { en: "Why do diesel engines have no spark plugs?", he: "למה במנועי דיזל אין מצתים?" },
      answer: {
        en: "They do not need any. The air is so hot after the squeeze that the oil lights on its own. Many have glow plugs, which look similar but only warm the chamber for a cold start.",
        he: "הם לא צריכים אותם. האוויר חם כל כך אחרי הדחיסה שהסולר נדלק מעצמו. ברבים מהם יש מצתי להט, שנראים דומים אבל רק מחממים את תא הבעירה להתנעה קרה.",
      },
    },
  ],
  related: [
    "otto-cycle",
    "carnot-cycle",
    "isobaric-process",
    "adiabatic-process",
    "heat-engine",
    "efficiency",
    "isentropic-process",
    "rankine-cycle",
  ],
  links: [
    {
      url: "https://archive.org/stream/dieselsrational00diesgoog/dieselsrational00diesgoog_djvu.txt",
      label: { en: "Diesel's Rational Heat Motor, 1897, with Schröter's test", he: "דיזל, מנוע החום הרציונלי, 1897, עם הבדיקה של שרטר" },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/Diesel_engine",
      label: { en: "Diesel engine: history, ratios and efficiencies", he: "מנוע דיזל: היסטוריה, יחסים ונצילויות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Cetane_number",
      label: { en: "How the ignition of diesel oil is measured", he: "איך מודדים את ההצתה של סולר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Autoignition_temperature",
      label: { en: "Autoignition temperatures of fuels", he: "טמפרטורות הצתה עצמית של דלקים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://hyperphysics.gsu.edu/hbase/thermo/diesel.html",
      label: { en: "Diesel engine cycle and its formula", he: "המחזור של מנוע הדיזל והנוסחה שלו" },
      publisher: "HyperPhysics",
    },
    {
      url: "https://en.wikipedia.org/wiki/W%C3%A4rtsil%C3%A4-Sulzer_RTA96-C",
      label: { en: "A ship's diesel engine with cylinders 96 cm wide", he: "מנוע דיזל של אונייה עם גלילים ברוחב ⁦96 cm⁩" },
      publisher: "Wikipedia",
    },
  ],
};
