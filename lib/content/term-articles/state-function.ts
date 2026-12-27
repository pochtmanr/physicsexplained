import type { TermArticle } from "./types";

export const stateFunction: TermArticle = {
  seo: {
    title: { en: "State Function: Definition, Examples and Path Functions", he: "פונקציית מצב: הגדרה, דוגמאות ופונקציות מסלול" },
    description: {
      en: "A state function depends only on the state a system is in, not on how it got there. Examples, the test with a closed cycle, and why heat and work fail it.",
      he: "פונקציית מצב תלויה רק במצב של המערכת, ולא בדרך שבה הגיעה אליו. דוגמאות, המבחן של מחזור סגור, ולמה חום ועבודה נכשלים בו.",
    },
  },
  definition: [
    {
      en: "A state function is a quantity whose value depends only on the present state of a system, not on how the system got there. Temperature, pressure, volume, [[term:internal-energy|internal energy]], [[term:enthalpy|enthalpy]] and [[term:entropy|entropy]] are state functions. [[term:heat|Heat]] and [[term:work-thermodynamic|work]] are not: their amounts depend on the route.",
      he: "פונקציית מצב היא גודל שהערך שלו תלוי רק במצב הנוכחי של מערכת, ולא בדרך שבה המערכת הגיעה אליו. טמפרטורה, לחץ, נפח, [[term:internal-energy|אנרגיה פנימית]], [[term:enthalpy|אנתלפיה]] ו[[term:entropy|אנטרופיה]] הן פונקציות מצב. [[term:heat|חום]] ו[[term:work-thermodynamic|עבודה]] אינם כאלה: הכמויות שלהם תלויות במסלול.",
    },
    {
      en: "A walk in the mountains shows the difference. Two people go from a car park at 900 m to a hut at 1400 m. One takes the steep path, the other the long one with a dip in it. Both end 500 m higher. The height gained is fixed by the two places, while the distance walked is not. Height is like a state function, distance like heat and work.",
      he: "טיול בהרים מראה את ההבדל. שני אנשים הולכים ממגרש חניה בגובה ⁦900 m⁩ לבקתה בגובה ⁦1400 m⁩. אחד בוחר בשביל התלול, והשני בשביל הארוך, שיש בו גם ירידה. שניהם מסיימים ⁦500 m⁩ גבוה יותר. שני המקומות קובעים את הגובה שהרוויחו, אבל לא את המרחק שהלכו. הגובה דומה לפונקציית מצב, והמרחק דומה לחום ולעבודה.",
    },
    {
      en: "The same comparison can be made with a gas. One mole is taken from state A, 300 K in 10 litres, to state B, 450 K in 25 litres, along two paths.",
      he: "אותה השוואה אפשר לעשות בגז. מעבירים מול אחד ממצב A, ⁦300 K⁩ ב־10 ליטר, למצב B, ⁦450 K⁩ ב־25 ליטר, בשני מסלולים.",
    },
    {
      scene: "TwoPathsPvScene",
      caption: {
        en: "Two paths between the same two states of a gas. The path through D is fixed; drag the corner C of the other. The work, which is the area under a path, and the heat change with the path. The change of internal energy stays at 1871 J wherever you put C.",
        he: "שני מסלולים בין אותם שני מצבים של גז. המסלול דרך D קבוע; גררו את הפינה C של המסלול האחר. העבודה, שהיא השטח שמתחת למסלול, והחום משתנים עם המסלול. השינוי באנרגיה הפנימית נשאר ⁦1871 J⁩ בכל מקום שתשימו את C.",
      },
    },
    {
      en: "With C at 249 kPa, one path takes in 5612 J of heat and does 3742 J of work. The other takes in 4116 J and does 2245 J. Subtract the work from the heat, and both give 1871 J. Two path-dependent amounts have a difference that depends on the end states only.",
      he: "כש־C ב־⁦249 kPa⁩, מסלול אחד קולט ⁦5612 J⁩ של חום ועושה ⁦3742 J⁩ של עבודה. האחר קולט ⁦4116 J⁩ ועושה ⁦2245 J⁩. חסרו את העבודה מהחום, ושניהם נותנים ⁦1871 J⁩. לשתי כמויות שתלויות במסלול יש הפרש שתלוי רק במצבי הקצה.",
    },
  ],
  sections: [
    {
      title: { en: "The test: come back to the start", he: "המבחן: לחזור להתחלה" },
      blocks: [
        {
          en: "There is a simple test for a state function. Take the system through any changes you like and bring it back to where it began. Everything that is a property of the state must have its old value again. In symbols, the changes add up to zero round any closed loop: $\\oint dU = 0$.",
          he: "יש מבחן פשוט לפונקציית מצב. העבירו את המערכת אילו שינויים שתרצו, והחזירו אותה למקום שבו התחילה. לכל מה שהוא תכונה של המצב חייב להיות שוב הערך הישן שלו. בסימונים, השינויים מסתכמים באפס סביב כל לולאה סגורה: $\\oint dU = 0$.",
        },
        {
          scene: "LapTotalsScene",
          caption: {
            en: "Three laps of the same cycle. A gas is taken round a loop of pressure and volume, and the totals of heat and work are kept from the start. They climb from lap to lap. The internal energy goes up and down on the way but is back at its first value after every lap.",
            he: "שלושה סיבובים של אותו מחזור. גז עובר סביב לולאה של לחץ ונפח, והסכומים של החום והעבודה נספרים מההתחלה. הם מטפסים מסיבוב לסיבוב. האנרגיה הפנימית עולה ויורדת בדרך, אבל חוזרת לערך הראשון שלה אחרי כל סיבוב.",
          },
        },
        {
          en: "After one lap 2245 J of heat has gone in and 2245 J of work has come out; after three laps, 6735 J of each. The gas is in state A every time. If someone hands you a gas in state A, you cannot tell how much heat it has \"had\", and the question has no answer. This is the exact reason why a body contains internal energy and does not contain heat. It is also how an [[term:pv-diagram|engine cycle]] can deliver work for ever from a gas that never changes in the long run.",
          he: "אחרי סיבוב אחד נכנסו ⁦2245 J⁩ של חום ויצאו ⁦2245 J⁩ של עבודה; אחרי שלושה סיבובים, ⁦6735 J⁩ מכל אחד. הגז נמצא במצב A בכל פעם. אם מישהו מוסר לכם גז במצב A, אי אפשר לומר כמה חום ״היה בו״, ולשאלה אין תשובה. זו בדיוק הסיבה שגוף מכיל אנרגיה פנימית ולא מכיל חום. זו גם הסיבה ש[[term:pv-diagram|מחזור של מנוע]] יכול לספק עבודה בלי סוף מגז שבטווח הארוך לא משתנה כלל.",
        },
      ],
    },
    {
      title: { en: "Why it is useful", he: "למה זה שימושי" },
      blocks: [
        {
          en: "**Choose an easy route.** To find how a state function changes in a messy process, an explosion for example, you may calculate it along any other route between the same end states. The answer is the same.",
          he: "**לבחור מסלול קל.** כדי למצוא איך פונקציית מצב משתנה בתהליך מסובך, פיצוץ למשל, אפשר לחשב אותה לאורך כל מסלול אחר בין אותם מצבי קצה. התשובה זהה.",
        },
        {
          en: "**Make tables.** A steam table can list one enthalpy for steam at 200 °C and 5 bar because it does not matter how the steam was made. A table of \"the heat in steam\" could not exist.",
          he: "**להכין טבלאות.** טבלת קיטור יכולה לרשום אנתלפיה אחת לקיטור ב־⁦200 °C⁩ וב־⁦5 bar⁩, כי לא משנה איך נוצר הקיטור. טבלה של ״החום שבקיטור״ לא הייתה יכולה להתקיים.",
        },
        {
          en: "**Add up steps.** The heat of a chemical reaction at constant pressure is a change of enthalpy, so it is the same in one step or in five. That is Hess's law. A reaction that cannot be measured is worked out from others that can.",
          he: "**לחבר שלבים.** חום של תגובה כימית בלחץ קבוע הוא שינוי באנתלפיה, ולכן הוא זהה בשלב אחד או בחמישה. זהו חוק הס. תגובה שאי אפשר למדוד מחשבים מתוך אחרות שאפשר.",
        },
        {
          en: "**Few numbers are enough.** For a given amount of a pure gas, two quantities such as temperature and pressure settle the state, and with it all the others. The link between them is the [[term:equation-of-state|equation of state]].",
          he: "**מספיקים מעט מספרים.** בכמות נתונה של גז טהור, שני גדלים כמו טמפרטורה ולחץ קובעים את המצב, ואיתו את כל השאר. הקשר ביניהם הוא [[term:equation-of-state|משוואת המצב]].",
        },
      ],
    },
    {
      title: { en: "d and δ: the notation", he: "d ו־δ: הסימון" },
      blocks: [
        {
          en: "A small change of a state function is written $dU$, $dT$, $dS$. A small amount of heat or work is written $\\delta Q$, $\\delta W$, and some books put a bar through the d. The two signs are there to remind you that $dU$ is a change *of* something, while no quantity \"$Q$ of the gas\" exists that $\\delta Q$ could be a change of.",
          he: "שינוי קטן בפונקציית מצב כותבים $dU$, $dT$, $dS$. כמות קטנה של חום או עבודה כותבים $\\delta Q$, $\\delta W$, ויש ספרים שמעבירים קו דרך האות d. שני הסימנים מזכירים ש־$dU$ הוא שינוי *של* משהו, ואילו גודל כמו ״$Q$ של הגז״, ש־$\\delta Q$ היה יכול להיות שינוי שלו, אינו קיים.",
        },
        {
          en: "Mathematicians call $dU$ an exact differential. If $U$ is given in terms of two variables, $x$ and $y$, its mixed second derivatives are equal, and this gives a check: from $dF = M\\,dx + N\\,dy$ it must follow that $\\partial M/\\partial y = \\partial N/\\partial x$. If the two sides differ, there is no function $F$ behind the expression.",
          he: "מתמטיקאים קוראים ל־$dU$ דיפרנציאל מדויק. אם $U$ נתונה לפי שני משתנים, $x$ ו־$y$, הנגזרות השניות המעורבות שלה שוות, וזה נותן בדיקה: מ־$dF = M\\,dx + N\\,dy$ חייב לנבוע ש־$\\partial M/\\partial y = \\partial N/\\partial x$. אם שני הצדדים שונים, אין שום פונקציה $F$ מאחורי הביטוי.",
        },
        {
          en: "Sometimes a factor repairs an expression that fails. The heat $\\delta Q$ taken in along a [[term:reversible-process|reversible path]] is not exact, but $\\delta Q/T$ is. The state function it belongs to is entropy.",
          he: "לפעמים גורם אחד מתקן ביטוי שנכשל. החום $\\delta Q$ שנקלט לאורך [[term:reversible-process|מסלול הפיך]] אינו מדויק, אבל $\\delta Q/T$ כן. פונקציית המצב ששייכת לו היא האנטרופיה.",
        },
      ],
    },
    {
      title: { en: "Two kinds of state function", he: "שני סוגים של פונקציות מצב" },
      blocks: [
        {
          en: "Some state functions grow with the size of the system. Two equal cups of tea poured together have twice the volume, twice the internal energy and twice the entropy. These are called *extensive*. Others stay as they are: the temperature and the pressure do not double. These are *intensive*. Dividing one extensive quantity by another gives an intensive one, such as density or energy per mole.",
          he: "יש פונקציות מצב שגדלות עם גודל המערכת. לשתי כוסות תה שוות שמוזגים יחד יש פי שניים נפח, פי שניים אנרגיה פנימית ופי שניים אנטרופיה. אלה נקראות *אקסטנסיביות*. אחרות נשארות כמו שהן: הטמפרטורה והלחץ לא מוכפלים. אלה *אינטנסיביות*. חלוקה של גודל אקסטנסיבי אחד באחר נותנת גודל אינטנסיבי, כמו צפיפות או אנרגיה למול.",
        },
        {
          en: "The idea needs a state that can be described. Temperature and pressure have one value for the whole system only when it is in [[term:thermal-equilibrium|equilibrium]] or close to it. In the middle of an explosion there is no single pressure. Before and after there is, and that is all a state function needs. The areas under different paths are worked through on the page about [[/thermodynamics/work-and-pv-diagrams|work and PV diagrams]].",
          he: "הרעיון דורש מצב שאפשר לתאר. לטמפרטורה וללחץ יש ערך אחד בכל המערכת רק כשהיא ב[[term:thermal-equilibrium|שיווי משקל]] או קרובה אליו. באמצע פיצוץ אין לחץ אחד. לפניו ואחריו יש, וזה כל מה שפונקציית מצב צריכה. השטחים שמתחת למסלולים שונים מחושבים בעמוד על [[/thermodynamics/work-and-pv-diagrams|עבודה ודיאגרמות PV]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta U = U_B - U_A",
      text: {
        en: "The change depends on the final state B and the first state A only. The same holds for every state function.",
        he: "השינוי תלוי רק במצב הסופי B ובמצב הראשון A. כך בכל פונקציית מצב.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "\\oint dU = 0",
      text: {
        en: "Round any closed cycle the changes of a state function add up to zero.",
        he: "סביב כל מחזור סגור השינויים של פונקציית מצב מסתכמים באפס.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "Q_1 - W_1 = Q_2 - W_2",
      text: {
        en: "Heat and work differ between path 1 and path 2, but their difference does not: it is the change of internal energy.",
        he: "החום והעבודה שונים בין מסלול 1 למסלול 2, אבל ההפרש ביניהם לא: הוא השינוי באנרגיה הפנימית.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    },
    {
      tex: "dF = M\\,dx + N\\,dy \\;\\text{ exact} \\iff \\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}",
      text: {
        en: "The test for an expression in two variables: only if it is passed is there a state function F.",
        he: "המבחן לביטוי בשני משתנים: רק אם הוא עומד בו, קיימת פונקציית מצב F.",
      },
    },
    {
      tex: "dS = \\frac{\\delta Q_{\\text{rev}}}{T}",
      text: {
        en: "Divided by the temperature, the heat of a reversible path becomes the change of a state function, the entropy S.",
        he: "אחרי חלוקה בטמפרטורה, החום של מסלול הפיך נעשה שינוי של פונקציית מצב, האנטרופיה S.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
  ],
  table: {
    title: { en: "State function or not?", he: "פונקציית מצב או לא?" },
    intro: {
      en: "Common quantities of thermodynamics. Extensive ones double when the system is doubled; intensive ones do not. Heat and work belong to a process, so neither word applies to them.",
      he: "גדלים נפוצים בתרמודינמיקה. האקסטנסיביים מוכפלים כשמכפילים את המערכת; האינטנסיביים לא. חום ועבודה שייכים לתהליך, ולכן אף אחת משתי המילים לא מתאימה להם.",
    },
    header: [
      { en: "Quantity", he: "הגודל" },
      { en: "Symbol", he: "הסימן" },
      { en: "State function?", he: "פונקציית מצב?" },
      { en: "Kind", he: "סוג" },
    ],
    rows: [
      [{ en: "Temperature", he: "טמפרטורה" }, "T", { en: "yes", he: "כן" }, { en: "intensive", he: "אינטנסיבי" }],
      [{ en: "Pressure", he: "לחץ" }, "P", { en: "yes", he: "כן" }, { en: "intensive", he: "אינטנסיבי" }],
      [{ en: "Volume", he: "נפח" }, "V", { en: "yes", he: "כן" }, { en: "extensive", he: "אקסטנסיבי" }],
      [{ en: "Internal energy", he: "אנרגיה פנימית" }, "U", { en: "yes", he: "כן" }, { en: "extensive", he: "אקסטנסיבי" }],
      [{ en: "Enthalpy", he: "אנתלפיה" }, "H = U + PV", { en: "yes", he: "כן" }, { en: "extensive", he: "אקסטנסיבי" }],
      [{ en: "Entropy", he: "אנטרופיה" }, "S", { en: "yes", he: "כן" }, { en: "extensive", he: "אקסטנסיבי" }],
      [{ en: "Gibbs free energy", he: "האנרגיה החופשית של גיבס" }, "G = H − TS", { en: "yes", he: "כן" }, { en: "extensive", he: "אקסטנסיבי" }],
      [{ en: "Heat", he: "חום" }, "Q", { en: "no", he: "לא" }, "—"],
      [{ en: "Work", he: "עבודה" }, "W", { en: "no", he: "לא" }, "—"],
    ],
  },
  timeline: [
    {
      year: "1840",
      title: { en: "Hess finds one in chemistry", he: "הס מוצא אחת בכימיה" },
      text: {
        en: "Germain Hess reports from his measurements that the heat of a combination is the same “whether the combination is performed directly or whether it takes place indirectly and in different steps”.",
        he: "גרמן הס מדווח מתוך מדידותיו שחום ההתרכבות זהה, ״בין שההתרכבות מתבצעת ישירות ובין שהיא מתרחשת בעקיפין ובשלבים שונים״.",
      },
    },
    {
      year: "1850",
      title: { en: "The energy U", he: "האנרגיה U" },
      text: {
        en: "[[person:rudolf-clausius|Rudolf Clausius]] introduces $U$. In his later book he says of it that it depends only on the condition of the body at the moment, “and not on the way in which it has arrived at that condition”.",
        he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מכניס את $U$. בספרו המאוחר יותר הוא אומר עליה שהיא תלויה רק במצב הגוף באותו רגע, ״ולא בדרך שבה הגיע אל המצב הזה״.",
      },
    },
    {
      year: "1865",
      title: { en: "Entropy", he: "אנטרופיה" },
      text: {
        en: "Clausius names a second one, [[term:entropy|entropy]], whose change is the heat divided by the temperature on a reversible path.",
        he: "קלאוזיוס נותן שם לשנייה, [[term:entropy|אנטרופיה]], שהשינוי שלה הוא החום חלקי הטמפרטורה במסלול הפיך.",
      },
    },
    {
      year: "1873",
      title: { en: "The words themselves", he: "המילים עצמן" },
      text: {
        en: "[[person:josiah-willard-gibbs|Willard Gibbs]] lists volume, pressure, temperature, energy and entropy, notes that they are determined when the state is given, and proposes to call them “functions of the state of the body”.",
        he: "[[person:josiah-willard-gibbs|וילארד גיבס]] מונה נפח, לחץ, טמפרטורה, אנרגיה ואנטרופיה, מעיר שהם נקבעים כשהמצב נתון, ומציע לקרוא להם ״פונקציות של מצב הגוף״.",
      },
    },
    {
      year: "1909",
      title: { en: "Carathéodory's axioms", he: "האקסיומות של קרתאודורי" },
      text: {
        en: "Constantin Carathéodory builds thermodynamics from the states of a system and the changes possible without heat. Energy as a function of the state comes first, and heat is defined from it.",
        he: "קונסטנטין קרתאודורי בונה את התרמודינמיקה מהמצבים של מערכת ומהשינויים שאפשריים בלי חום. האנרגיה כפונקציה של המצב באה תחילה, והחום מוגדר ממנה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a state function in simple words?", he: "מהי פונקציית מצב במילים פשוטות?" },
      answer: {
        en: "Something you can read off a system as it is now, without knowing its history: how hot it is, how large, how much energy it has.",
        he: "משהו שאפשר לקרוא ממערכת כמו שהיא עכשיו, בלי להכיר את ההיסטוריה שלה: כמה היא חמה, כמה היא גדולה, כמה אנרגיה יש לה.",
      },
    },
    {
      question: { en: "Why are heat and work not state functions?", he: "למה חום ועבודה אינם פונקציות מצב?" },
      answer: {
        en: "Because the same change can be made with different amounts of them. A gas can be warmed by 100 K with a flame and no work, or by stirring and no heat. The end state is the same, the heat is not.",
        he: "כי אותו שינוי אפשר לעשות בכמויות שונות שלהם. אפשר לחמם גז ב־⁦100 K⁩ בלהבה ובלי עבודה, או בבחישה ובלי חום. המצב הסופי זהה, החום לא.",
      },
    },
    {
      question: { en: "Is entropy a state function?", he: "האם אנטרופיה היא פונקציית מצב?" },
      answer: {
        en: "Yes. Its change between two states is the same on every route. It is *calculated* along a reversible route, but the result also holds for an irreversible change between the same states.",
        he: "כן. השינוי שלה בין שני מצבים זהה בכל מסלול. *מחשבים* אותו לאורך מסלול הפיך, אבל התוצאה נכונה גם לשינוי בלתי הפיך בין אותם מצבים.",
      },
    },
    {
      question: {
        en: "What is the difference between a state function and a path function?",
        he: "מה ההבדל בין פונקציית מצב לפונקציית מסלול?",
      },
      answer: {
        en: "A state function has a value in each state, and its change needs only the end points. A path function, such as heat, work or distance walked, has a value only for a whole route.",
        he: "לפונקציית מצב יש ערך בכל מצב, והשינוי שלה דורש רק את נקודות הקצה. לפונקציית מסלול, כמו חום, עבודה או מרחק שהלכו, יש ערך רק עבור מסלול שלם.",
      },
    },
    {
      question: { en: "Is temperature a state function?", he: "האם טמפרטורה היא פונקציית מצב?" },
      answer: {
        en: "Yes. A cup of tea at 60 °C is at 60 °C whether it was heated to that point or cooled down to it.",
        he: "כן. כוס תה ב־⁦60 °C⁩ נמצאת ב־⁦60 °C⁩, בין שחיממו אותה עד לשם ובין שהתקררה עד לשם.",
      },
    },
  ],
  related: [
    "internal-energy",
    "enthalpy",
    "entropy",
    "heat",
    "work-thermodynamic",
    "first-law-of-thermodynamics",
    "pv-diagram",
    "equation-of-state",
    "reversible-process",
    "thermodynamic-system",
  ],
  links: [
    {
      url: "https://archive.org/details/mechanicaltheory00clau_0",
      label: {
        en: "Rudolf Clausius, The Mechanical Theory of Heat (1879, translated by W. R. Browne): chapter I on the energy U, its names and its dependence on the state alone",
        he: "רודולף קלאוזיוס, התאוריה המכנית של החום (1879, בתרגום ו״ר בראון): פרק I על האנרגיה U, שמותיה והתלות שלה במצב בלבד",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://www.chemteam.info/Chem-History/Hess-1840.html",
      label: {
        en: "Germain Hess, Recherches thermochimiques (1840), in English translation",
        he: "גרמן הס, Recherches thermochimiques ‏(1840), בתרגום לאנגלית",
      },
      publisher: "ChemTeam",
    },
    {
      url: "https://en.wikipedia.org/wiki/State_function",
      label: {
        en: "State function: definition, Gibbs's sentence of 1873 and a list",
        he: "פונקציית מצב: הגדרה, המשפט של גיבס מ־1873 ורשימה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Constantin_Carath%C3%A9odory",
      label: {
        en: "Constantin Carathéodory and his paper of 1909 on the foundations of thermodynamics",
        he: "קונסטנטין קרתאודורי והמאמר שלו מ־1909 על יסודות התרמודינמיקה",
      },
      publisher: "Wikipedia",
    },
  ],
};
