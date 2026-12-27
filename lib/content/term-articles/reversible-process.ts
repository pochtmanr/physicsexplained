import type { TermArticle } from "./types";

export const reversibleProcess: TermArticle = {
  seo: {
    title: { en: "Reversible Process: Definition, Conditions and Examples", he: "תהליך הפיך: הגדרה, תנאים ודוגמאות" },
    description: {
      en: "A reversible process can be undone with no trace left anywhere. It must be slow and free of friction, and it gives the most work. See what breaks it.",
      he: "תהליך הפיך אפשר לבטל בלי להשאיר עקבות בשום מקום. הוא חייב להיות איטי וללא חיכוך, והוא נותן את מרב העבודה. ראו מה מקלקל אותו.",
    },
  },
  definition: [
    {
      en: "A reversible process is a change that can be undone so completely that no trace is left, either in the system or in anything around it. No real process manages this in full. It is an ideal, and it matters because no real process can do better.",
      he: "תהליך הפיך הוא שינוי שאפשר לבטל באופן מלא כל כך שלא נשארות עקבות, לא במערכת ולא בשום דבר שסביבה. שום תהליך אמיתי לא עומד בזה במלואו. זהו אידאל, והוא חשוב כי שום תהליך אמיתי לא יכול להצליח יותר ממנו.",
    },
    {
      en: "The word asks for more than it seems to. Almost any gas can be brought back to its first state, if you are willing to pay. The question is who paid. Let a gas push a piston out, then push it back: if the way back cost more work than the way out gave, the surroundings are poorer in work and richer in [[term:heat|heat]], and the process was not reversible.",
      he: "המילה דורשת יותר ממה שנדמה. כמעט כל גז אפשר להחזיר למצבו הראשון, אם מוכנים לשלם. השאלה היא מי שילם. תנו לגז לדחוף בוכנה החוצה, ואז דחפו אותה חזרה: אם הדרך חזור עלתה יותר עבודה ממה שהדרך הלוך נתנה, לסביבה נשארו פחות עבודה ויותר [[term:heat|חום]], והתהליך לא היה הפיך.",
    },
    {
      scene: "ReversibleVsIrreversibleScene",
      caption: {
        en: "The same expansion done gradually and in steps, and then the way back. Gradually, the return costs exactly what the expansion gave. In steps, the gas gives less on the way out and takes more on the way back.",
        he: "אותה התפשטות, בהדרגה ובצעדים, ואחריה הדרך חזרה. בהדרגה, החזרה עולה בדיוק כמו מה שההתפשטות נתנה. בצעדים, הגז נותן פחות בדרך הלוך ולוקח יותר בדרך חזור.",
      },
    },
    {
      en: "For one mole at 300 K between 10 and 25 litres, the gradual expansion gives 2286 J and the gradual compression costs 2286 J. In a single step each way, it gives 1497 J and costs 3742 J. The gas ends as it began, but 2245 J of work has become heat in the surroundings.",
      he: "במול אחד ב־⁦300 K⁩ בין 10 ל־25 ליטר, ההתפשטות ההדרגתית נותנת ⁦2286 J⁩ והדחיסה ההדרגתית עולה ⁦2286 J⁩. בצעד אחד לכל כיוון ההתפשטות נותנת ⁦1497 J⁩ והדחיסה עולה ⁦3742 J⁩. הגז מסיים כמו שהתחיל, אבל ⁦2245 J⁩ של עבודה נעשו חום בסביבה.",
    },
  ],
  sections: [
    {
      title: { en: "Three conditions", he: "שלושה תנאים" },
      blocks: [
        {
          en: "First, the push must always be almost balanced. The gas and the piston, or any other pair that act on each other, may differ only by a hair, so that a tiny change could turn the motion round. That makes the change slow: every reversible process is [[term:quasi-static-process|quasi-static]].",
          he: "ראשית, הדחיפה חייבת להיות תמיד כמעט מאוזנת. בין הגז לבוכנה, או בין כל שני גופים אחרים שפועלים זה על זה, מותר רק הבדל זעיר, כך ששינוי קטנטן היה הופך את כיוון התנועה. זה עושה את השינוי איטי: כל תהליך הפיך הוא [[term:quasi-static-process|קוואזי־סטטי]].",
        },
        {
          en: "Second, there must be no [[term:friction|friction]] or anything like it: no turbulence, no electrical resistance, no lasting bend in a piece of metal. Third, heat may cross only between bodies at practically the same temperature. Heat that has fallen from hot to cold does not climb back.",
          he: "שנית, אסור שיהיה [[term:friction|חיכוך]] או משהו שדומה לו: לא מערבולות, לא התנגדות חשמלית, לא כיפוף שנשאר בפיסת מתכת. שלישית, חום יכול לעבור רק בין גופים שהטמפרטורה שלהם כמעט זהה. חום שירד מחם לקר לא מטפס חזרה.",
        },
        {
          en: "The first condition is not enough on its own. The next figure takes a gas out and back, with a piston that may rub.",
          he: "התנאי הראשון לבדו לא מספיק. האיור הבא לוקח גז הלוך ושוב, עם בוכנה שיכול להיות בה חיכוך.",
        },
        {
          scene: "RoundTripCostScene",
          caption: {
            en: "The price of a round trip: more steps shrink it, but friction stays. The two staircases are the outside pressure on the way out and on the way back. The loop between them is the work lost.",
            he: "המחיר של הלוך ושוב: עוד צעדים מקטינים אותו, אבל החיכוך נשאר. שני גרמי המדרגות הם הלחץ החיצוני בדרך הלוך ובדרך חזור. הלולאה שביניהם היא העבודה שאבדה.",
          },
        },
        {
          en: "Without friction, fifty steps each way bring the loss down from 2245 J to 42 J, and more steps would bring it as near to zero as you like. Give the piston friction worth 10 kPa, and fifty steps lose 342 J. Of that, 300 J would be lost at any speed. Going slowly removes the first cause of loss and leaves the second untouched.",
          he: "בלי חיכוך, חמישים צעדים לכל כיוון מורידים את ההפסד מ־⁦2245 J⁩ ל־⁦42 J⁩, ועוד צעדים יקרבו אותו לאפס כרצונכם. תנו לבוכנה חיכוך ששווה ⁦10 kPa⁩, וחמישים צעדים יפסידו ⁦342 J⁩. מתוכם ⁦300 J⁩ היו אובדים בכל מהירות. התקדמות איטית מסלקת את הגורם הראשון להפסד ולא נוגעת בשני.",
        },
      ],
    },
    {
      title: { en: "The best that can be done", he: "הטוב ביותר שאפשר" },
      blocks: [
        {
          en: "In a given change of state, with surroundings at one temperature, the reversible way yields the most work, and the same in reverse costs the least. That makes it the mark against which machines are judged.",
          he: "בשינוי מצב נתון, כשהסביבה בטמפרטורה אחת, הדרך ההפיכה נותנת את מרב העבודה, ואותה דרך בכיוון ההפוך עולה הכי מעט. לכן היא אמת המידה שלפיה שופטים מכונות.",
        },
        {
          en: "[[person:sadi-carnot|Sadi Carnot]] saw this in 1824 for engines. If any engine did better than one that can run backwards, the better one could drive the other in reverse and return all the heat to the hot side, with work to spare. So no engine between two temperatures beats a reversible one, and all reversible ones are equally good, whatever they are made of. The [[term:carnot-cycle|Carnot cycle]] is the standard example, and the argument is set out in [[/thermodynamics/heat-engines-and-carnot|heat engines and Carnot]].",
          he: "[[person:sadi-carnot|סאדי קרנו]] ראה זאת ב־1824 עבור מנועים. אילו היה מנוע טוב יותר ממנוע שיכול לפעול לאחור, הטוב יותר היה יכול להפעיל את האחר בכיוון ההפוך ולהחזיר את כל החום לצד החם, ועוד הייתה נשארת עבודה. לכן שום מנוע בין שתי טמפרטורות לא מנצח מנוע הפיך, וכל המנועים ההפיכים טובים באותה מידה, ולא משנה ממה הם עשויים. [[term:carnot-cycle|מחזור קרנו]] הוא הדוגמה המקובלת, והטיעון מוסבר בעמוד על [[/thermodynamics/heat-engines-and-carnot|מנועי חום וקרנו]].",
        },
        {
          en: "There is a price. An engine that runs reversibly runs infinitely slowly, and gives no power at all. Real engines trade part of the work for getting it in time.",
          he: "יש לזה מחיר. מנוע שפועל באופן הפיך פועל לאט עד אינסוף, ולא מספק הספק בכלל. מנועים אמיתיים מוותרים על חלק מהעבודה כדי לקבל אותה בזמן.",
        },
      ],
    },
    {
      title: { en: "Reversible means no new entropy", he: "הפיך פירושו בלי אנטרופיה חדשה" },
      blocks: [
        {
          en: "The modern test uses [[term:entropy|entropy]]. In a reversible process the entropy of the system and its surroundings together stays the same. One may gain, but only what the other loses. In every real process the total grows, and the [[term:second-law-of-thermodynamics|second law]] says it can never shrink.",
          he: "המבחן המודרני משתמש ב[[term:entropy|אנטרופיה]]. בתהליך הפיך האנטרופיה של המערכת והסביבה יחד לא משתנה. אחת מהן יכולה להרוויח, אבל רק את מה שהאחרת מפסידה. בכל תהליך אמיתי הסכום גדל, ו[[term:second-law-of-thermodynamics|החוק השני]] אומר שהוא לעולם לא יכול לקטון.",
        },
        {
          en: "Ice shows the difference. Melt a kilogram of it in a room at 0.001 °C, and the process is as good as reversible: cool the room by a hair, and the water freezes again. Melt it in a room at 20 °C, and the ice gains 1223 J/K while the room loses only 1139 J/K. The 83 J/K of difference are new, and nothing can remove them. The full account is on the page about [[/thermodynamics/entropy-and-the-clausius-inequality|entropy]].",
          he: "קרח מראה את ההבדל. התיכו קילוגרם ממנו בחדר ב־⁦0.001 °C⁩, והתהליך הפיך כמעט לגמרי: קררו את החדר במשהו זעיר, והמים יקפאו שוב. התיכו אותו בחדר ב־⁦20 °C⁩, והקרח ירוויח ⁦1223 J/K⁩ בזמן שהחדר יפסיד רק ⁦1139 J/K⁩. ההפרש, ⁦83 J/K⁩, הוא חדש, ושום דבר לא יכול לסלק אותו. החשבון המלא נמצא בעמוד על [[/thermodynamics/entropy-and-the-clausius-inequality|אנטרופיה]].",
        },
        {
          en: "Note what is not required. The entropy of the *gas* may change a great deal in a reversible process. It stays the same only if no heat is exchanged as well, and then the process is called [[term:isentropic-process|isentropic]].",
          he: "שימו לב מה לא נדרש. האנטרופיה של *הגז* יכולה להשתנות מאוד בתהליך הפיך. היא נשארת קבועה רק אם גם אין חילופי חום, ואז התהליך נקרא [[term:isentropic-process|איזנטרופי]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S_{\\text{system}} + \\Delta S_{\\text{surroundings}} = 0",
      text: {
        en: "The test for a reversible process. In every real process the sum is greater than zero.",
        he: "המבחן לתהליך הפיך. בכל תהליך אמיתי הסכום גדול מאפס.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
    {
      tex: "W_{\\text{rev}} = nRT\\ln\\frac{V_2}{V_1}",
      text: {
        en: "The most work n moles of ideal gas can give in expanding at the temperature T of their surroundings. The same amount brings them back.",
        he: "מרב העבודה ש־n מולים של גז אידאלי יכולים לתת כשהם מתפשטים בטמפרטורה T של הסביבה. אותה כמות מחזירה אותם.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "W_{\\text{lost}} = T_0\\,\\Delta S_{\\text{total}}",
      text: {
        en: "Work lost in a real process whose surroundings are at the temperature T₀. The 2245 J of the round trip at 300 K stand for 7.5 J/K of new entropy.",
        he: "העבודה שאובדת בתהליך אמיתי שהסביבה שלו נמצאת בטמפרטורה T₀. ⁦2245 J⁩ של ההלוך ושוב ב־⁦300 K⁩ הם ⁦7.5 J/K⁩ של אנטרופיה חדשה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
    {
      tex: "\\eta_{\\text{rev}} = 1 - \\frac{T_c}{T_h}",
      text: {
        en: "Efficiency of any reversible engine between two temperatures in kelvin: the limit for all others.",
        he: "הנצילות של כל מנוע הפיך בין שתי טמפרטורות בקלווין: הגבול לכל האחרים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
  ],
  table: {
    title: { en: "How much comes back?", he: "כמה חוזר?" },
    intro: {
      en: "The share of the energy put in that a round trip returns as work or electricity. A reversible round trip would return all of it. The gas rows are calculated for one mole at 300 K between 10 and 25 L. The electricity figures are averages for the United States in 2019.",
      he: "החלק מהאנרגיה שהושקעה שחוזר כעבודה או כחשמל אחרי הלוך ושוב. הלוך ושוב הפיך היה מחזיר את כולה. השורות על גז מחושבות למול אחד ב־⁦300 K⁩ בין 10 ל־⁦25 L⁩. המספרים על חשמל הם ממוצעים לארצות הברית ב־2019.",
    },
    header: [
      { en: "Round trip", he: "הלוך ושוב" },
      { en: "Comes back", he: "חוזר" },
    ],
    rows: [
      [
        { en: "Gas compressed and expanded, one step each way", he: "גז נדחס ומתפשט, צעד אחד לכל כיוון" },
        { en: "40 %", he: "40%" },
      ],
      [
        { en: "Pumped-storage power station", he: "תחנת כוח של אגירה שאובה" },
        { en: "79 %", he: "79%" },
      ],
      [
        { en: "Large battery on the power grid", he: "סוללה גדולה ברשת החשמל" },
        { en: "82 %", he: "82%" },
      ],
      [
        { en: "Gas, ten steps each way", he: "גז, עשרה צעדים לכל כיוון" },
        { en: "91 %", he: "91%" },
      ],
      [
        { en: "Gas, fifty steps each way", he: "גז, חמישים צעדים לכל כיוון" },
        { en: "98 %", he: "98%" },
      ],
      [
        { en: "A reversible process", he: "תהליך הפיך" },
        { en: "100 %", he: "100%" },
      ],
    ],
  },
  timeline: [
    {
      year: "1808",
      title: { en: "No blows", he: "בלי מכות" },
      text: {
        en: "[[person:lazare-carnot|Lazare Carnot]], engineer and father of Sadi, writes that a machine gives its greatest effect when nothing in it collides and all movement changes by imperceptible degrees.",
        he: "[[person:lazare-carnot|לזאר קרנו]], מהנדס ואביו של סאדי, כותב שמכונה נותנת את השפעתה הגדולה ביותר כששום דבר בה לא מתנגש וכל תנועה משתנה בדרגות שאי אפשר להבחין בהן.",
      },
    },
    {
      year: "1824",
      title: { en: "Forwards and backwards", he: "קדימה ואחורה" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] remarks that the operations of his ideal steam engine might have been performed in an inverse direction and order, and shows that no engine can beat it.",
        he: "[[person:sadi-carnot|סאדי קרנו]] מעיר שאת הפעולות של מנוע הקיטור האידאלי שלו אפשר היה לבצע גם בכיוון ובסדר ההפוכים, ומראה ששום מנוע לא יכול לנצח אותו.",
      },
    },
    {
      year: "1852",
      title: { en: "What friction spoils", he: "מה החיכוך מקלקל" },
      text: {
        en: "[[person:lord-kelvin|William Thomson]] writes that heat made by a reversible process can be turned back, while heat made by an *unreversible* one, such as friction, means that full restoration is impossible.",
        he: "[[person:lord-kelvin|ויליאם תומסון]] כותב שחום שנוצר בתהליך הפיך אפשר להפוך חזרה, ואילו חום שנוצר בתהליך *unreversible*, לא הפיך, כמו חיכוך, פירושו ששחזור מלא אינו אפשרי.",
      },
    },
    {
      year: "1864",
      title: { en: "Never reached, always nearer", he: "לעולם לא מגיעים, תמיד מתקרבים" },
      text: {
        en: "[[person:rudolf-clausius|Rudolf Clausius]] describes the reversible change as a limiting case, which can never be fully attained but can be approached as closely as one likes.",
        he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מתאר את השינוי ההפיך כמקרה גבולי, שלעולם אי אפשר להשיג במלואו אבל אפשר להתקרב אליו כרצוננו.",
      },
    },
    {
      year: "1865",
      title: { en: "Entropy", he: "אנטרופיה" },
      text: {
        en: "Clausius names entropy, and defines its change by the heat taken in along a reversible path, divided by the temperature.",
        he: "קלאוזיוס נותן לאנטרופיה את שמה, ומגדיר את השינוי שלה לפי החום שנקלט לאורך מסלול הפיך, חלקי הטמפרטורה.",
      },
    },
    {
      year: "1973",
      title: { en: "Computers that run backwards", he: "מחשבים שפועלים לאחור" },
      text: {
        en: "[[person:charles-bennett|Charles Bennett]] of IBM shows that any computation can be done in logically reversible steps, so the laws of heat set no least amount of energy for computing as such.",
        he: "[[person:charles-bennett|צ׳ארלס בנט]] מ־IBM מראה שכל חישוב אפשר לבצע בצעדים הפיכים מבחינה לוגית, ולכן חוקי החום לא קובעים כמות אנרגיה מזערית לחישוב עצמו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a reversible process in simple terms?", he: "מהו תהליך הפיך במילים פשוטות?" },
      answer: {
        en: "A change you could run backwards and leave everything, not only the thing itself, exactly as it was. It needs perfect balance at every stage and no friction, so it is an ideal that real changes only approach.",
        he: "שינוי שהייתם יכולים להריץ לאחור ולהשאיר הכול, ולא רק את הדבר עצמו, בדיוק כמו שהיה. הוא דורש איזון מושלם בכל שלב והיעדר חיכוך, ולכן הוא אידאל ששינויים אמיתיים רק מתקרבים אליו.",
      },
    },
    {
      question: { en: "What are examples of reversible processes?", he: "מהן דוגמאות לתהליכים הפיכים?" },
      answer: {
        en: "Strictly there are none. Good approximations are the slow expansion of a gas with a well-oiled piston, ice melting in surroundings at almost exactly 0 °C, and a pendulum swinging in a vacuum on a fine pivot.",
        he: "אם מקפידים, אין כאלה. קירובים טובים הם התפשטות איטית של גז עם בוכנה משומנת היטב, קרח שניתך בסביבה של כמעט בדיוק ⁦0 °C⁩, ומטוטלת שמתנדנדת בריק על ציר עדין.",
      },
    },
    {
      question: { en: "What is the difference between reversible and irreversible?", he: "מה ההבדל בין הפיך לבלתי הפיך?" },
      answer: {
        en: "A reversible process makes no new entropy and can be undone without a trace. An [[term:irreversible-process|irreversible]] one makes entropy: friction, mixing, heat flowing from hot to cold, a gas rushing into a vacuum. The system can still be brought back, but something else has to change for good.",
        he: "תהליך הפיך לא יוצר אנטרופיה חדשה ואפשר לבטל אותו בלי עקבות. תהליך [[term:irreversible-process|בלתי הפיך]] יוצר אנטרופיה: חיכוך, ערבוב, חום שזורם מחם לקר, גז שפורץ אל ריק. את המערכת עדיין אפשר להחזיר, אבל משהו אחר חייב להשתנות לתמיד.",
      },
    },
    {
      question: { en: "Why does a reversible process give the maximum work?", he: "למה תהליך הפיך נותן את מרב העבודה?" },
      answer: {
        en: "Because the gas always pushes against the greatest load it can move. If the load is lighter than it could be, the piston still goes out, but less work is collected. That missed work cannot be claimed later.",
        he: "כי הגז תמיד דוחף כנגד העומס הגדול ביותר שהוא יכול להזיז. אם העומס קל ממה שהיה יכול להיות, הבוכנה עדיין יוצאת, אבל נאספת פחות עבודה. את העבודה שהוחמצה אי אפשר לקבל אחר כך.",
      },
    },
    {
      question: { en: "Is a reversible process the same as a quasi-static one?", he: "האם תהליך הפיך הוא אותו דבר כמו תהליך קוואזי־סטטי?" },
      answer: {
        en: "No. Quasi-static means slow enough for the system to stay in balance. Reversible also requires that there is no friction and that heat crosses no gap of temperature. A slow slide of a box over a rough floor is the first and not the second.",
        he: "לא. קוואזי־סטטי פירושו איטי מספיק כדי שהמערכת תישאר בשיווי משקל. הפיך דורש גם שלא יהיה חיכוך ושחום לא יחצה שום פער של טמפרטורה. גרירה איטית של תיבה על רצפה מחוספסת היא הראשון ולא השני.",
      },
    },
    {
      question: { en: "Is it the same as a reversible reaction in chemistry?", he: "האם זה אותו דבר כמו תגובה הפיכה בכימיה?" },
      answer: {
        en: "No. A chemical reaction is called reversible when it can go both ways, whatever is lost in doing so. In thermodynamics the word means that nothing at all is lost.",
        he: "לא. תגובה כימית נקראת הפיכה כשהיא יכולה להתקדם בשני הכיוונים, ולא משנה מה אובד בדרך. בתרמודינמיקה פירוש המילה הוא ששום דבר לא אובד.",
      },
    },
  ],
  related: [
    "irreversible-process",
    "quasi-static-process",
    "entropy",
    "carnot-cycle",
    "second-law-of-thermodynamics",
    "isentropic-process",
    "free-expansion",
    "work-thermodynamic",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-1-reversible-and-irreversible-processes",
      label: { en: "Reversible and irreversible processes", he: "תהליכים הפיכים ובלתי הפיכים" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.gutenberg.org/ebooks/78610",
      label: { en: "Carnot, Reflections on the motive power of heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://sites.pitt.edu/~jdnorton/papers/Reversible_final.pdf",
      label: { en: "Norton: The impossible process, thermodynamic reversibility", he: "נורטון: התהליך הבלתי אפשרי, הפיכות תרמודינמית" },
      publisher: "University of Pittsburgh",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0005327",
      label: { en: "Uffink: Clausius, Planck and Carathéodory on reversible and quasi-static", he: "אופינק: קלאוזיוס, פלאנק וקרתאודורי על הפיך וקוואזי־סטטי" },
      publisher: "arXiv",
    },
    {
      url: "https://informationphilosopher.com/solutions/scientists/thomson/universal_tendency.html",
      label: { en: "Thomson's paper of 1852 on the dissipation of energy", he: "המאמר של תומסון מ־1852 על פיזור האנרגיה" },
      publisher: "Information Philosopher",
    },
    {
      url: "https://en.wikipedia.org/wiki/Reversible_computing",
      label: { en: "Reversible computing: Landauer and Bennett", he: "חישוב הפיך: לנדאואר ובנט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.eia.gov/todayinenergy/detail.php?id=46756",
      label: { en: "Round-trip efficiency of batteries and pumped storage", he: "נצילות הלוך ושוב של סוללות ואגירה שאובה" },
      publisher: "US Energy Information Administration",
    },
  ],
};
