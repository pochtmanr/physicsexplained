import type { TermArticle } from "./types";

export const ottoCycle: TermArticle = {
  seo: {
    title: { en: "Otto Cycle: Definition, Four Steps, PV Diagram, Efficiency", he: "מחזור אוטו: הגדרה, ארבעה שלבים, דיאגרמת PV ונצילות" },
    description: {
      en: "The Otto cycle is the ideal model of a petrol engine: squeeze, heat at constant volume, expand, cool. See it run, with its efficiency formula and numbers.",
      he: "מחזור אוטו הוא המודל האידאלי של מנוע בנזין: דחיסה, חימום בנפח קבוע, התפשטות, קירור. ראו אותו פועל, עם נוסחת הנצילות ומספרים.",
    },
  },
  definition: [
    {
      en: "The Otto cycle is the ideal cycle behind the petrol engine. A fixed amount of air is squeezed without heat, heated while its volume stands still, allowed to expand without heat, and cooled while its volume stands still. The heating takes the place of the burning fuel, and the cooling takes the place of the exhaust.",
      he: "מחזור אוטו הוא המחזור האידאלי שמאחורי מנוע הבנזין. כמות קבועה של אוויר נדחסת בלי חום, מתחממת בנפח קבוע, מתפשטת בלי חום ומתקררת בנפח קבוע. החימום בא במקום הדלק הבוער, והקירור במקום הפליטה.",
    },
    {
      en: "It is a model and leaves a great deal out. No fuel burns, no gas goes in or out, and no heat leaks into the walls. What is left shows clearly what the engine's [[term:efficiency|efficiency]] depends on.",
      he: "זה מודל, והוא משמיט הרבה. שום דלק לא בוער, גז לא נכנס ולא יוצא, וחום לא דולף אל הדפנות. מה שנשאר מראה בבירור במה תלויה [[term:efficiency|הנצילות]] של המנוע.",
    },
    {
      scene: "FourStrokeScene",
      caption: {
        en: "A petrol engine in slow motion, beside the pressure and volume of its gas. The piston makes four strokes while the crank turns twice. The point on the graph runs once round the Otto cycle and along the lowest line when gas is let in and pushed out.",
        he: "מנוע בנזין בהילוך איטי, לצד הלחץ והנפח של הגז שלו. הבוכנה עושה ארבע פעימות בזמן שגל הארכובה מסתובב פעמיים. הנקודה בגרף עוברת פעם אחת סביב מחזור אוטו, ועוברת לאורך הקו הנמוך ביותר כשהגז נכנס וכשהוא נדחף החוצה.",
      },
    },
    {
      en: "One stroke in four does the work. The gas is let in, squeezed, lit and expanded, and pushed out. A heavy flywheel carries the engine through the other three strokes.",
      he: "פעימה אחת מתוך ארבע עושה את העבודה. הגז נכנס, נדחס, ניצת ומתפשט, ונדחף החוצה. גלגל תנופה כבד נושא את המנוע דרך שלוש הפעימות האחרות.",
    },
  ],
  sections: [
    {
      title: { en: "The four steps of the ideal cycle", he: "ארבעת השלבים של המחזור האידאלי" },
      blocks: [
        {
          en: "The four *strokes* are movements of the piston. The four *steps* of the cycle are changes of the gas, and they are not the same list. Two of the steps happen while the piston stands at the end of its travel, and letting the gas in and out does not count at all.",
          he: "ארבע ה*פעימות* הן תנועות של הבוכנה. ארבעת ה*שלבים* של המחזור הם שינויים של הגז, והרשימות אינן זהות. שניים מהשלבים קורים כשהבוכנה עומדת בקצה המהלך שלה, והכנסת הגז והוצאתו אינן נספרות כלל.",
        },
        {
          en: "**1 to 2:** the air is squeezed, with no heat exchanged, and gets hot. **2 to 3:** heat comes in at constant volume, an [[term:isochoric-process|isochoric]] step, and the pressure jumps. **3 to 4:** the hot air expands without heat and pushes the piston. **4 to 1:** heat leaves at constant volume until the air is back at the start.",
          he: "**מ־1 ל־2:** האוויר נדחס, בלי חילופי חום, ומתחמם. **מ־2 ל־3:** חום נכנס בנפח קבוע, שלב [[term:isochoric-process|איזוכורי]], והלחץ קופץ. **מ־3 ל־4:** האוויר החם מתפשט בלי חום ודוחף את הבוכנה. **מ־4 ל־1:** חום יוצא בנפח קבוע עד שהאוויר חוזר להתחלה.",
        },
        {
          en: "Both steps without heat are taken as [[term:isentropic-process|isentropic]]: no heat, and no friction either. The net work is the area of the loop on the [[term:pv-diagram|graph of pressure and volume]].",
          he: "את שני השלבים בלי חום מניחים כ[[term:isentropic-process|איזנטרופיים]]: בלי חום, וגם בלי חיכוך. העבודה נטו היא השטח של הלולאה ב[[term:pv-diagram|גרף של לחץ ונפח]].",
        },
      ],
    },
    {
      title: { en: "One number decides", he: "מספר אחד קובע" },
      blocks: [
        {
          en: "The largest volume divided by the smallest is the *compression ratio*. An engine that squeezes 500 cubic centimetres into 50 has a ratio of 10:1. In the ideal cycle the efficiency depends on this ratio and on the gas, and on nothing else. More fuel gives more work, but the same share.",
          he: "הנפח הגדול ביותר חלקי הקטן ביותר הוא *יחס הדחיסה*. למנוע שדוחס 500 סנטימטרים מעוקבים ל־50 יש יחס של ⁦10:1⁩. במחזור האידאלי הנצילות תלויה ביחס הזה ובגז, ובשום דבר אחר. יותר דלק נותן יותר עבודה, אבל אותו חלק.",
        },
        {
          scene: "EngineCyclesScene",
          caption: {
            en: "The Otto cycle and its efficiency against the compression ratio. More heat makes the loop taller, and the efficiency stays where it is. Only a higher ratio moves the point up its curve.",
            he: "מחזור אוטו והנצילות שלו מול יחס הדחיסה. יותר חום עושה את הלולאה גבוהה יותר, והנצילות נשארת במקומה. רק יחס גבוה יותר מזיז את הנקודה במעלה העקומה שלה.",
          },
        },
        {
          en: "The reason lies in the expansion. Whatever the gas has not given to the piston by the end of the stroke leaves as hot exhaust. A higher ratio means a longer expansion from the same small space, so the gas leaves cooler. In the figure at 10:1 it falls from 1714 K to 682 K while it pushes.",
          he: "הסיבה היא ההתפשטות. מה שהגז לא נתן לבוכנה עד סוף הפעימה יוצא כפליטה חמה. יחס גבוה יותר פירושו התפשטות ארוכה יותר מאותו חלל קטן, ולכן הגז יוצא קר יותר. באיור, ב־⁦10:1⁩, הוא מתקרר מ־⁦1714 K⁩ ל־⁦682 K⁩ בזמן שהוא דוחף.",
        },
        {
          en: "At 10:1 the ideal cycle turns 60.2 % of the heat into work. The gain gets smaller as the ratio goes up: from 4:1 to 6:1 it is nearly nine points, from 10:1 to 12:1 less than three.",
          he: "ב־⁦10:1⁩ המחזור האידאלי הופך לעבודה ⁦60.2 %⁩ מהחום. הרווח קטן ככל שהיחס עולה: מ־⁦4:1⁩ ל־⁦6:1⁩ הוא כמעט תשע נקודות, ומ־⁦10:1⁩ ל־⁦12:1⁩ פחות משלוש.",
        },
      ],
    },
    {
      title: { en: "Why real engines stay far below", he: "למה מנועים אמיתיים נשארים הרחק מתחתיה" },
      blocks: [
        {
          en: "The first limit is *knock*. Squeezing heats the mixture of petrol and air, and if it gets too hot, part of it lights by itself before the flame arrives. The pressure then jumps with a hard ringing sound that can damage the engine. This is why petrol engines have mostly stayed between 8:1 and 12:1, with a few at 14:1 or above.",
          he: "המגבלה הראשונה היא *נקישה*. הדחיסה מחממת את תערובת הבנזין והאוויר, ואם היא מתחממת מדי, חלק ממנה נדלק מעצמו לפני שהלהבה מגיעה. אז הלחץ קופץ בצלצול קשה, שעלול להזיק למנוע. לכן מנועי בנזין נשארו ברובם בין ⁦8:1⁩ ל־⁦12:1⁩, וכמה מהם ב־⁦14:1⁩ או יותר.",
        },
        {
          en: "The octane number of a fuel says how well it resists knock. It does not say how much energy the fuel holds.",
          he: "מספר האוקטן של דלק אומר כמה טוב הוא עמיד בפני נקישה. הוא לא אומר כמה אנרגיה יש בדלק.",
        },
        {
          en: "The other losses come from what the model leaves out. Burning takes time, the walls take heat, parts rub, and very hot gas has a lower [[term:adiabatic-exponent|exponent]] γ than cool air. A petrol car turns about a quarter of the energy of its fuel into work. An engine at its best point does better.",
          he: "ההפסדים האחרים באים ממה שהמודל משמיט. הבעירה אורכת זמן, הדפנות לוקחות חום, החלקים משתפשפים, ולגז חם מאוד יש [[term:adiabatic-exponent|מעריך]] γ נמוך יותר מאשר לאוויר קר. מכונית בנזין הופכת לעבודה בערך רבע מהאנרגיה של הדלק שלה. מנוע בנקודת הפעולה הטובה ביותר שלו מצליח יותר.",
        },
        {
          en: "The [[term:diesel-cycle|Diesel cycle]] avoids knock by squeezing air alone. The two loops, and the [[term:carnot-cycle|Carnot cycle]] that limits both, can be run with several gases in the [[/play/gas-lab|Gas Lab]]. Our [[/thermodynamics/engine-cycles|topic on engine cycles]] derives the efficiency step by step.",
          he: "[[term:diesel-cycle|מחזור דיזל]] נמנע מנקישה כי הוא דוחס אוויר לבדו. את שתי הלולאות, ואת [[term:carnot-cycle|מחזור קרנו]] שמגביל את שתיהן, אפשר להריץ עם כמה גזים ב[[/play/gas-lab|מעבדת הגז]]. [[/thermodynamics/engine-cycles|העמוד על מחזורי מנוע]] גוזר את הנצילות צעד אחר צעד.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "r = \\frac{V_1}{V_2}",
      text: {
        en: "The compression ratio: volume with the piston at the bottom over volume with the piston at the top. It is a ratio of volumes, not of pressures.",
        he: "יחס הדחיסה: הנפח כשהבוכנה למטה חלקי הנפח כשהבוכנה למעלה. זה יחס של נפחים, לא של לחצים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    },
    {
      tex: "\\eta = 1 - r^{\\,1-\\gamma} = 1 - \\frac{1}{r^{\\,\\gamma-1}}",
      text: { en: "The efficiency of the ideal cycle. For air γ = 1.4, and r = 10 gives 60.2 %.", he: "הנצילות של המחזור האידאלי. באוויר ⁦γ = 1.4⁩, ו־⁦r = 10⁩ נותן ⁦60.2 %⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    },
    {
      tex: "\\frac{T_2}{T_1} = r^{\\,\\gamma-1}, \\qquad \\frac{p_2}{p_1} = r^{\\,\\gamma}",
      text: {
        en: "What the squeeze does to the air. At 10:1 the temperature rises from 300 K to 754 K and the pressure 25 times.",
        he: "מה הדחיסה עושה לאוויר. ב־⁦10:1⁩ הטמפרטורה עולה מ־⁦300 K⁩ ל־⁦754 K⁩, והלחץ עולה פי 25.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "Q_h = nC_V(T_3 - T_2), \\qquad Q_c = nC_V(T_4 - T_1)",
      text: {
        en: "The heat taken in and given off. The volume does not change on these steps, so no work is done and all the heat goes into the temperature.",
        he: "החום שנקלט ונפלט. הנפח אינו משתנה בשלבים האלה, ולכן לא נעשית עבודה וכל החום הולך לטמפרטורה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
  ],
  table: {
    title: { en: "Compression ratio and ideal efficiency", he: "יחס הדחיסה והנצילות האידאלית" },
    intro: {
      en: "The ideal cycle, starting with air at 300 K. The last column uses γ = 1.3, closer to the hot gas in a real cylinder. Real engines reach less than either.",
      he: "המחזור האידאלי, החל באוויר ב־⁦300 K⁩. העמודה האחרונה משתמשת ב־⁦γ = 1.3⁩, קרוב יותר לגז החם בגליל אמיתי. מנועים אמיתיים מגיעים לפחות משני הערכים.",
    },
    header: [
      { en: "Compression ratio", he: "יחס הדחיסה" },
      { en: "Air after the squeeze", he: "האוויר אחרי הדחיסה" },
      { en: "Ideal efficiency, γ = 1.4", he: "נצילות אידאלית, ⁦γ = 1.4⁩" },
      { en: "With γ = 1.3", he: "עם ⁦γ = 1.3⁩" },
    ],
    rows: [
      [
        { en: "2.65:1, an Otto engine tested in 1881", he: "⁦2.65:1⁩, מנוע אוטו שנבדק ב־1881" },
        "443 K",
        "32.3 %",
        "25.3 %",
      ],
      [
        "4:1",
        "522 K",
        "42.6 %",
        "34.0 %",
      ],
      [
        "6:1",
        "614 K",
        "51.2 %",
        "41.6 %",
      ],
      [
        "8:1",
        "689 K",
        "56.5 %",
        "46.4 %",
      ],
      [
        { en: "10:1, a common petrol engine", he: "⁦10:1⁩, מנוע בנזין נפוץ" },
        "754 K",
        "60.2 %",
        "49.9 %",
      ],
      [
        "12:1",
        "811 K",
        "63.0 %",
        "52.5 %",
      ],
      [
        "14:1",
        "862 K",
        "65.2 %",
        "54.7 %",
      ],
    ],
  },
  timeline: [
    {
      year: "1862",
      title: { en: "Four strokes on paper", he: "ארבע פעימות על הנייר" },
      text: {
        en: "Alphonse Beau de Rochas publishes a pamphlet in Paris. It lists the four strokes of an engine that squeezes its gas before lighting it. He does not build one.",
        he: "אלפונס בו דה רושה מפרסם חוברת בפריז. היא מונה את ארבע הפעימות של מנוע שדוחס את הגז שלו לפני שהוא מצית אותו. הוא לא בונה מנוע כזה.",
      },
    },
    {
      year: "1876",
      title: { en: "The engine runs", he: "המנוע פועל" },
      text: {
        en: "In Deutz near Cologne [[person:nikolaus-otto|Nikolaus Otto]] and the designer Franz Rings get a four-stroke gas engine to work. An early trial of the idea, in 1862, had wrecked itself.",
        he: "בדויץ, ליד קלן, מצליחים [[person:nikolaus-otto|ניקולאוס אוטו]] והמתכנן פרנץ רינגס להפעיל מנוע גז בארבע פעימות. ניסיון מוקדם של הרעיון, ב־1862, הרס את עצמו.",
      },
    },
    {
      year: "1881",
      title: { en: "Where the heat goes", he: "לאן הולך החום" },
      text: {
        en: "Rudolf Slaby tests an engine at Otto's works. Of 100 parts of heat 16 become work in the cylinder, 51 go into the walls and 31 leave with the exhaust.",
        he: "רודולף סלאבי בודק מנוע במפעל של אוטו. מתוך 100 חלקים של חום 16 נעשים עבודה בגליל, 51 הולכים לדפנות ו־31 יוצאים עם הפליטה.",
      },
    },
    {
      year: "1882",
      title: { en: "An ideal for comparison", he: "אידאל להשוואה" },
      text: {
        en: "The engineer Dugald Clerk proposes the *air standard*: judge a gas engine against an ideal one filled with plain air.",
        he: "המהנדס דוגלד קלרק מציע את *האוויר התקני*: לשפוט מנוע גז מול מנוע אידאלי שמלא באוויר רגיל.",
      },
    },
    {
      year: "1886",
      title: { en: "The patent falls", he: "הפטנט נופל" },
      text: {
        en: "The German Supreme Court cancels most of Otto's claims, the four-stroke engine among them, because the idea was already known. His British patent stays in force until it expires in 1890.",
        he: "בית המשפט העליון של גרמניה מבטל את רוב התביעות בפטנט של אוטו, ובהן מנוע ארבע הפעימות, כי הרעיון כבר היה ידוע. הפטנט הבריטי שלו נשאר בתוקף עד שהוא פג ב־1890.",
      },
    },
    {
      year: "1905",
      title: { en: "The standard becomes official", he: "התקן נעשה רשמי" },
      text: {
        en: "A committee of the Institution of Civil Engineers in London adopts the air standard, with γ = 1.4.",
        he: "ועדה של מוסד המהנדסים האזרחיים בלונדון מאמצת את האוויר התקני, עם ⁦γ = 1.4⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Otto cycle in simple terms?", he: "מהו מחזור אוטו במילים פשוטות?" },
      answer: {
        en: "Squeeze air, heat it at once, let it push a piston, then cool it back to the start. It is the simplified picture of what happens in a petrol engine.",
        he: "דחסו אוויר, חממו אותו בבת אחת, תנו לו לדחוף בוכנה, ואז קררו אותו בחזרה להתחלה. זו התמונה המפושטת של מה שקורה במנוע בנזין.",
      },
    },
    {
      question: { en: "Is the Otto cycle the same as a four-stroke engine?", he: "האם מחזור אוטו הוא אותו דבר כמו מנוע ארבע פעימות?" },
      answer: {
        en: "No. The Otto cycle describes what happens to the gas: two steps without heat and two at constant volume. Four strokes are one way of carrying it out. A small two-stroke petrol engine follows roughly the same cycle, and a diesel engine can have four strokes but follows a different one.",
        he: "לא. מחזור אוטו מתאר מה קורה לגז: שני שלבים בלי חום ושניים בנפח קבוע. ארבע פעימות הן דרך אחת לבצע אותו. מנוע בנזין קטן של שתי פעימות עובר בקירוב אותו מחזור, ומנוע דיזל יכול להיות בעל ארבע פעימות אבל עובר מחזור אחר.",
      },
    },
    {
      question: { en: "What limits the efficiency of the Otto cycle?", he: "מה מגביל את הנצילות של מחזור אוטו?" },
      answer: {
        en: "In the ideal cycle, the compression ratio and the gas. In a real engine knock keeps the ratio down, and friction, heat lost to the walls and the time needed for burning take away more.",
        he: "במחזור האידאלי, יחס הדחיסה והגז. במנוע אמיתי הנקישה שומרת על יחס נמוך, וחיכוך, חום שאובד לדפנות והזמן שהבעירה דורשת לוקחים עוד.",
      },
    },
    {
      question: { en: "How does the Otto cycle differ from the Diesel cycle?", he: "במה שונה מחזור אוטו ממחזור דיזל?" },
      answer: {
        en: "In the way heat comes in: at constant volume in the Otto cycle, at constant pressure in the [[term:diesel-cycle|Diesel cycle]]. At the same compression ratio the Otto cycle is more efficient, but diesel engines work at much higher ratios.",
        he: "בדרך שבה החום נכנס: בנפח קבוע במחזור אוטו, בלחץ קבוע ב[[term:diesel-cycle|מחזור דיזל]]. ביחס דחיסה שווה הנצילות של מחזור אוטו גבוהה יותר, אבל מנועי דיזל פועלים ביחסים גבוהים בהרבה.",
      },
    },
    {
      question: { en: "Is the Otto cycle more efficient than the Carnot cycle?", he: "האם הנצילות של מחזור אוטו גבוהה מזו של מחזור קרנו?" },
      answer: {
        en: "No. At 10:1 the cycle in the figure reaches 60.2 % between 300 K and 1714 K. A Carnot cycle between those temperatures would reach 82.5 %.",
        he: "לא. ב־⁦10:1⁩ המחזור שבאיור מגיע ל־⁦60.2 %⁩ בין ⁦300 K⁩ ל־⁦1714 K⁩. מחזור קרנו בין הטמפרטורות האלה היה מגיע ל־⁦82.5 %⁩.",
      },
    },
  ],
  related: [
    "diesel-cycle",
    "carnot-cycle",
    "heat-engine",
    "efficiency",
    "isochoric-process",
    "isentropic-process",
    "adiabatic-exponent",
    "rankine-cycle",
  ],
  links: [
    {
      url: "https://www.deutsche-biographie.de/sfz74255.html",
      label: { en: "Nikolaus Otto, with the engine of 1876 and the patents (in German)", he: "ניקולאוס אוטו, עם המנוע מ־1876 והפטנטים (בגרמנית)" },
      publisher: "Neue Deutsche Biographie",
    },
    {
      url: "https://archive.org/stream/gasoilengine00clerrich/gasoilengine00clerrich_djvu.txt",
      label: { en: "Dugald Clerk, The Gas and Oil Engine, with Slaby's test", he: "דוגלד קלרק, מנוע הגז והנפט, עם הבדיקה של סלאבי" },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Gas_Engine",
      label: { en: "Gas engine: Beau de Rochas and the air standard", he: "מנוע גז: בו דה רושה והאוויר התקני" },
      publisher: "Encyclopædia Britannica, 1911",
    },
    {
      url: "https://en.wikipedia.org/wiki/Compression_ratio",
      label: { en: "Compression ratios of real engines", he: "יחסי דחיסה של מנועים אמיתיים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Otto_cycle",
      label: { en: "Otto cycle", he: "מחזור אוטו" },
      publisher: "Wikipedia",
    },
  ],
};
