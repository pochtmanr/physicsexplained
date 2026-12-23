import type { TermArticle } from "./types";

export const action: TermArticle = {
  seo: {
    title: {
      en: "Action in Physics: Meaning, Formula and Units",
      he: "פעולה בפיזיקה: משמעות, נוסחה ויחידות",
    },
    description: {
      en: "Action is one number for a whole motion: kinetic minus potential energy, added up over time. Bend a path, watch S change, and see when it is not least.",
      he: "פעולה היא מספר אחד לתנועה שלמה: אנרגיה קינטית פחות פוטנציאלית, מסוכמת על פני הזמן. כופפו מסלול וראו איך S משתנה ומתי היא לא מינימלית.",
    },
  },
  definition: [
    {
      en: "Action is a number that belongs to a whole motion, from its start to its end. To get it, take the kinetic energy minus the potential energy at every moment and add the results up over the time of the motion. It is written $S$ and measured in joule-seconds.",
      he: "פעולה היא מספר ששייך לתנועה שלמה, מההתחלה ועד הסוף. כדי לקבל אותה לוקחים בכל רגע את האנרגיה הקינטית פחות האנרגיה הפוטנציאלית, ומסכמים את התוצאות על פני כל זמן התנועה. מסמנים אותה באות $S$ ומודדים אותה בג׳אול־שנייה.",
    },
    {
      en: "Speed, height and energy have a value at each instant. Action does not. Asking for the action of a ball *right now* is like asking for the length of a road at one milestone.",
      he: "למהירות, לגובה ולאנרגיה יש ערך בכל רגע. לפעולה אין. לשאול מה הפעולה של כדור *ברגע זה* זה כמו לשאול מה האורך של כביש באבן קילומטר אחת.",
    },
    {
      en: "The number can be worked out for any path you care to draw, including paths that no ball would ever take. That is what makes it useful. Compare the paths, and the real one stands out: a small change to it leaves the action almost the same.",
      he: "את המספר הזה אפשר לחשב לכל מסלול שתציירו, גם למסלול ששום כדור לא יעבור בו. זה מה שהופך אותו לשימושי. כשמשווים בין המסלולים, האמיתי בולט: שינוי קטן בו כמעט לא משנה את הפעולה.",
    },
    {
      scene: "ActionThrowScene",
      caption: {
        en: "Bend the path of a throw, and its action goes up. A 100 g ball is thrown up and caught one second later. The shaded area under T − V is the action of the trial path, and the last graph shows that action for every size of bend. Its lowest point is the real throw.",
        he: "מכופפים את המסלול של זריקה, והפעולה גדלה. כדור של ⁦100 g⁩ נזרק למעלה ונתפס אחרי שנייה. השטח הצבוע מתחת לגרף של ⁦T − V⁩ הוא הפעולה של מסלול הניסיון, והגרף האחרון מראה את הפעולה בכל גודל של כיפוף. הנקודה הנמוכה ביותר בו היא הזריקה האמיתית.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What the number measures", he: "מה המספר הזה מודד" },
      blocks: [
        {
          en: "The difference $T - V$ is called the [[term:lagrangian|Lagrangian]]. Time spent moving fast adds to the action, and time spent high up takes away from it. For the real throw in the figure the total is −0.401 J·s. The minus sign has no deep meaning, because it depends on the height we call zero.",
          he: "ההפרש $T - V$ נקרא [[term:lagrangian|לגרנז׳יאן]]. זמן של תנועה מהירה מגדיל את הפעולה, וזמן של שהייה בגובה מקטין אותה. בזריקה האמיתית שבאיור הסכום הוא ⁦−0.401 J·s⁩. לסימן המינוס אין משמעות עמוקה, כי הוא תלוי בגובה שבחרנו לקרוא לו אפס.",
        },
        {
          en: "Move that zero, and the action of every path with the same duration changes by the same amount. The order of the paths stays as it was. So only differences of action say anything about the motion.",
          he: "אם מזיזים את האפס, הפעולה של כל המסלולים שנמשכים אותו זמן משתנה באותה מידה. הסדר בין המסלולים נשאר כפי שהיה. לכן רק הפרשים בפעולה אומרים משהו על התנועה.",
        },
        {
          en: "A bend of 0.1 m in the middle of the throw costs only 0.0025 J·s. A bend ten times larger costs a hundred times more, 0.25 J·s. Near the real path the cost grows with the square of the change, so for a very small change it is practically zero. This is the exact meaning of [[term:stationary-action|stationary action]], and [[/classical-mechanics/the-principle-of-least-action|the principle of least action]] shows how the laws of motion follow from it.",
          he: "כיפוף של ⁦0.1 m⁩ באמצע הזריקה עולה רק ⁦0.0025 J·s⁩. כיפוף גדול פי עשרה עולה פי מאה, ⁦0.25 J·s⁩. ליד המסלול האמיתי המחיר גדל עם ריבוע השינוי, ולכן בשינוי קטן מאוד הוא כמעט אפס. זו בדיוק המשמעות של [[term:stationary-action|פעולה סטציונרית]], והנושא [[/classical-mechanics/the-principle-of-least-action|עקרון הפעולה המינימלית]] מראה איך חוקי התנועה נובעים ממנה.",
        },
      ],
    },
    {
      title: { en: "Least, but not always", he: "מינימלית, אבל לא תמיד" },
      blocks: [
        {
          en: "For a ball in steady gravity the real path always has the least action. For a mass on a spring this is true only for a while. Follow the swing for longer than half a period, and some nearby paths have a smaller action than the real one.",
          he: "בכדור שנע בכבידה קבועה, הפעולה של המסלול האמיתי היא תמיד הקטנה ביותר. במסה על קפיץ זה נכון רק לזמן מוגבל. אם עוקבים אחרי התנודה יותר מחצי מחזור, יש מסלולים קרובים שהפעולה שלהם קטנה מזו של המסלול האמיתי.",
        },
        {
          scene: "ActionSaddleScene",
          caption: {
            en: "After half a period, one kind of bend lowers the action. The mass swings on a spring with a period of 2 s. Two bent paths are compared with the real one over the time followed. The real path sits at the lowest point of both curves at first, and later at the lowest point of one and the highest point of the other.",
            he: "אחרי חצי מחזור, כיפוף מסוג אחד מקטין את הפעולה. המסה מתנדנדת על קפיץ עם זמן מחזור של ⁦2 s⁩. שני מסלולים מכופפים מושווים למסלול האמיתי לאורך זמן המעקב. בהתחלה המסלול האמיתי נמצא בנקודה הנמוכה של שתי העקומות, ואחר כך בנקודה הנמוכה של אחת ובנקודה הגבוהה של השנייה.",
          },
        },
        {
          en: "Half a period is special because swings of every size, started together from the middle, are back in the middle at that moment. Many real paths then join the same two ends. Physicists call such a meeting point a *kinetic focus*. Up to it the action is least. Beyond it the real path is a *saddle*: some changes raise the action and others lower it.",
          he: "חצי מחזור הוא רגע מיוחד, כי תנודות בכל גודל שיצאו יחד מהאמצע חוזרות לאמצע בדיוק אז. הרבה מסלולים אמיתיים מחברים באותו רגע את אותם שני קצוות. נקודת מפגש כזו נקראת *מוקד קינטי*. עד אליה הפעולה מינימלית. אחריה המסלול האמיתי הוא *נקודת אוכף*: יש שינויים שמגדילים את הפעולה ויש שינויים שמקטינים אותה.",
        },
        {
          en: "It is never the greatest. A path can always be given a rapid little wiggle, and that adds kinetic energy and raises the action. The mass itself notices nothing at half a period, and it obeys the same law before and after. What nature asks for is a stationary action, and *least* is a common special case.",
          he: "היא אף פעם לא מקסימלית. תמיד אפשר להוסיף למסלול רעידה קטנה ומהירה, שמוסיפה אנרגיה קינטית ומגדילה את הפעולה. המסה עצמה לא מרגישה דבר בחצי המחזור, והיא מצייתת לאותו חוק לפניו ואחריו. הטבע דורש פעולה סטציונרית, ו*מינימלית* היא מקרה פרטי נפוץ.",
        },
      ],
    },
    {
      title: { en: "Nature's own unit of action", he: "היחידה של הטבע לפעולה" },
      blocks: [
        {
          en: "[[person:max-planck|Max Planck]] found in 1900 that he needed a new constant to explain the light of hot bodies. It was an energy multiplied by a time, so he named it the *elementary quantum of action*. Today [[term:planck-constant|Planck's constant]] is fixed at exactly $6.62607015 \\times 10^{-34}$ J·s, and the kilogram is defined through it.",
          he: "ב־1900 גילה [[person:max-planck|מקס פלאנק]] שהוא צריך קבוע חדש כדי להסביר את האור של גופים חמים. הקבוע היה אנרגיה כפול זמן, ולכן הוא קרא לו *קוונט הפעולה היסודי*. היום [[term:planck-constant|קבוע פלאנק]] קבוע בדיוק על $6.62607015 \\times 10^{-34}$ ⁦J·s⁩, והקילוגרם מוגדר באמצעותו.",
        },
        {
          en: "In quantum mechanics every path counts, not only the stationary one. Each contributes a small arrow that turns through the angle $S/\\hbar$. Where the action changes from path to path, neighbouring arrows point in all directions and cancel. Around the stationary path they agree and add up.",
          he: "במכניקת הקוונטים כל מסלול נחשב, לא רק הסטציונרי. כל אחד תורם חץ קטן שמסתובב בזווית $S/\\hbar$. במקום שבו הפעולה משתנה ממסלול למסלול, חצים שכנים מצביעים לכל הכיוונים ומבטלים זה את זה. סביב המסלול הסטציונרי הם מסכימים ביניהם ומצטברים.",
        },
        {
          en: "For the ball in the figure, a bend of $2 \\times 10^{-17}$ m is enough to turn the arrow by one radian. That is far smaller than an atomic nucleus, so the ball seems to follow a single sharp path. An electron in an atom has an action of only a few $h$, and there the idea of one path fails.",
          he: "בכדור שבאיור, כיפוף של $2 \\times 10^{-17}$ ⁦m⁩ מספיק כדי לסובב את החץ ברדיאן אחד. זה קטן בהרבה מגרעין של אטום, ולכן נראה שהכדור הולך במסלול אחד וחד. לאלקטרון באטום יש פעולה של כמה $h$ בלבד, ושם הרעיון של מסלול יחיד כבר לא עובד.",
        },
      ],
    },
    {
      title: { en: "Two quantities, one name", he: "שני גדלים, שם אחד" },
      blocks: [
        {
          en: "The word is older than the formula. [[person:pierre-louis-maupertuis|Maupertuis]] used it in the 1740s for mass times speed times distance. That quantity is still in use as the *abbreviated action*, the momentum added up along the route. It fits problems where the energy is fixed and the time is free.",
          he: "המילה ותיקה מהנוסחה. [[person:pierre-louis-maupertuis|מופרטואי]] השתמש בה בשנות ה־40 של המאה ה־18 למסה כפול מהירות כפול מרחק. הגודל הזה עדיין בשימוש בשם *הפעולה המקוצרת*: התנע מסוכם לאורך הדרך. הוא מתאים לבעיות שבהן האנרגיה קבועה והזמן חופשי.",
        },
        {
          en: "The $S$ of this article is [[person:william-rowan-hamilton|Hamilton's]] version, for a fixed time. Both are measured in joule-seconds, and on a real path with energy $E$ they differ by $E$ times the duration. [[term:angular-momentum|Angular momentum]] has the same unit too, although it is a different quantity.",
          he: "ה־$S$ של המאמר הזה היא הגרסה של [[person:william-rowan-hamilton|המילטון]], לזמן קבוע. שתיהן נמדדות בג׳אול־שנייה, ובמסלול אמיתי עם אנרגיה $E$ ההפרש ביניהן הוא $E$ כפול משך התנועה. גם ל[[term:angular-momentum|תנע זוויתי]] יש אותה יחידה, אף שהוא גודל אחר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "S = \\int_{t_1}^{t_2} (T - V)\\,dt",
      text: {
        en: "The action of a path between two fixed moments. T is the kinetic energy and V the potential energy. The unit is the joule-second, the same as kg·m²/s.",
        he: "הפעולה של מסלול בין שני רגעים קבועים. T היא האנרגיה הקינטית ו־V האנרגיה הפוטנציאלית. היחידה היא ג׳אול־שנייה, ששווה ל־⁦kg·m²/s⁩.",
      },
    },
    {
      tex: "\\delta S = 0",
      text: {
        en: "The condition for a real path: a small change of the path, with both ends fixed, gives no change of action in the first order.",
        he: "התנאי למסלול אמיתי: שינוי קטן במסלול, כששני הקצוות קבועים, לא משנה את הפעולה בסדר ראשון.",
      },
    },
    {
      tex: "S = -\\frac{m g^2 T^3}{24}",
      text: {
        en: "The action of a ball thrown straight up and caught at the same height. Here T is the time in the air, and the potential energy is zero at the hand.",
        he: "הפעולה של כדור שנזרק ישר למעלה ונתפס באותו גובה. כאן T הוא הזמן באוויר, והאנרגיה הפוטנציאלית היא אפס בגובה היד.",
      },
    },
    {
      tex: "S_0 = \\int p\\,dq = S + E\\,(t_2 - t_1)",
      text: {
        en: "The abbreviated action: momentum p added up along the route q. The second form holds on a real path whose energy E is constant.",
        he: "הפעולה המקוצרת: התנע p מסוכם לאורך הדרך q. הצורה השנייה נכונה במסלול אמיתי שהאנרגיה שלו, E, קבועה.",
      },
    },
  ],
  table: {
    title: { en: "How much action, from an atom to a planet", he: "כמה פעולה, מאטום ועד כוכב לכת" },
    intro: {
      en: "Momentum times distance for five motions, in joule-seconds and in Planck constants. Quantum effects matter when the last column is small.",
      he: "תנע כפול מרחק בחמש תנועות, בג׳אול־שנייה ובקבועי פלאנק. תופעות קוונטיות חשובות כשהמספר בעמודה האחרונה קטן.",
    },
    header: [
      { en: "Motion", he: "תנועה" },
      { en: "Action (J·s)", he: "פעולה ⁦(J·s)⁩" },
      { en: "In units of h", he: "ביחידות של h" },
    ],
    rows: [
      [
        { en: "Electron, one lowest orbit of Bohr's hydrogen atom", he: "אלקטרון, הקפה אחת במסלול הנמוך באטום המימן של בוהר" },
        { en: "6.6 × 10⁻³⁴", he: "⁦6.6 × 10⁻³⁴⁩" },
        { en: "1", he: "1" },
      ],
      [
        { en: "Nitrogen molecule, 500 m/s over 0.1 µm", he: "מולקולת חנקן, ⁦500 m/s⁩ לאורך ⁦0.1 µm⁩" },
        { en: "2.3 × 10⁻³⁰", he: "⁦2.3 × 10⁻³⁰⁩" },
        { en: "3,500", he: "3,500" },
      ],
      [
        { en: "Dust grain of 1 µg, 1 cm/s over 1 cm", he: "גרגר אבק של ⁦1 µg⁩, ⁦1 cm/s⁩ לאורך ⁦1 cm⁩" },
        { en: "1 × 10⁻¹³", he: "⁦1 × 10⁻¹³⁩" },
        { en: "1.5 × 10²⁰", he: "⁦1.5 × 10²⁰⁩" },
      ],
      [
        { en: "Ball of 100 g, 10 m/s over 10 m", he: "כדור של ⁦100 g⁩, ⁦10 m/s⁩ לאורך ⁦10 m⁩" },
        { en: "10", he: "10" },
        { en: "1.5 × 10³⁴", he: "⁦1.5 × 10³⁴⁩" },
      ],
      [
        { en: "The Earth, one orbit of the Sun", he: "כדור הארץ, הקפה אחת של השמש" },
        { en: "1.7 × 10⁴¹", he: "⁦1.7 × 10⁴¹⁩" },
        { en: "2.5 × 10⁷⁴", he: "⁦2.5 × 10⁷⁴⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1744",
      title: { en: "Maupertuis and Euler", he: "מופרטואי ואוילר" },
      text: {
        en: "[[person:pierre-louis-maupertuis|Maupertuis]] tells the Paris Academy that light being refracted spends the least action. In the same year [[person:leonhard-euler|Euler]] publishes a mathematical version for moving bodies.",
        he: "[[person:pierre-louis-maupertuis|מופרטואי]] מציג באקדמיה בפריז את הטענה שאור שנשבר מוציא את הפעולה הקטנה ביותר. באותה שנה [[person:leonhard-euler|אוילר]] מפרסם גרסה מתמטית לגופים נעים.",
      },
    },
    {
      year: "1751",
      title: { en: "A quarrel over who was first", he: "מריבה על זכות הראשונים" },
      text: {
        en: "Samuel Koenig claims that Leibniz had the idea in a letter of 1707. The original cannot be found, the Berlin Academy calls the letter a forgery, and Voltaire makes fun of Maupertuis in print.",
        he: "סמואל קניג טוען שהרעיון הופיע כבר במכתב של לייבניץ מ־1707. המקור לא נמצא, האקדמיה בברלין קובעת שהמכתב מזויף, והסופר וולטר לועג למופרטואי בכתב.",
      },
    },
    {
      year: "1834",
      title: { en: "Hamilton's action", he: "הפעולה של המילטון" },
      text: {
        en: "[[person:william-rowan-hamilton|William Rowan Hamilton]] carries his method for light rays over to moving bodies. The action with a fixed time, used in this article, comes from this work.",
        he: "[[person:william-rowan-hamilton|ויליאם רואן המילטון]] מעביר את השיטה שפיתח לקרני אור אל גופים נעים. הפעולה לזמן קבוע, זו שבמאמר הזה, באה מהעבודה הזו.",
      },
    },
    {
      year: "1900",
      title: { en: "The quantum of action", he: "קוונט הפעולה" },
      text: {
        en: "[[person:max-planck|Planck]] introduces the constant h in his law of heat radiation. His first value, 6.55 × 10⁻³⁴ J·s, is about 1% below today's.",
        he: "[[person:max-planck|פלאנק]] מכניס את הקבוע h לחוק הקרינה שלו. הערך הראשון שקיבל, ⁦6.55 × 10⁻³⁴ J·s⁩, נמוך באחוז אחד בערך מהערך של היום.",
      },
    },
    {
      year: "1933–1948",
      title: { en: "Every path counts", he: "כל מסלול נחשב" },
      text: {
        en: "[[person:paul-dirac|Paul Dirac]] points out the link between the action and quantum mechanics. [[person:richard-feynman|Richard Feynman]] turns it into a complete method that adds up all the paths.",
        he: "[[person:paul-dirac|פול דיראק]] מצביע על הקשר בין הפעולה למכניקת הקוונטים. [[person:richard-feynman|ריצ׳רד פיינמן]] הופך אותו לשיטה שלמה שמסכמת את כל המסלולים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is this the action of “action and reaction”?", he: "זו אותה פעולה כמו ב״פעולה ותגובה״?" },
      answer: {
        en: "No, only the word is shared. In [[/classical-mechanics/newtons-three-laws|Newton's third law]] action means a force, measured in newtons. The action of this article is an energy added up over time, measured in joule-seconds.",
        he: "לא, רק המילה משותפת. ב[[/classical-mechanics/newtons-three-laws|חוק השלישי של ניוטון]] פעולה היא כוח, שנמדד בניוטון. הפעולה של המאמר הזה היא אנרגיה מסוכמת על פני זמן, שנמדדת בג׳אול־שנייה.",
      },
    },
    {
      question: { en: "Why T − V and not T + V?", he: "למה ⁦T − V⁩ ולא ⁦T + V⁩?" },
      answer: {
        en: "Because the difference is the one that gives Newton's law. With the sum, the stationary path of a thrown ball would curve upwards, as if gravity pushed it away from the ground. The sum is the total energy, which has its own use: it stays constant during the real motion.",
        he: "כי דווקא ההפרש נותן את החוק של ניוטון. עם הסכום, המסלול הסטציונרי של כדור שנזרק היה מתעקל כלפי מעלה, כאילו הכבידה דוחפת אותו מהקרקע. הסכום הוא האנרגיה הכוללת, ויש לו שימוש משלו: הוא נשאר קבוע בתנועה האמיתית.",
      },
    },
    {
      question: { en: "How can the ball know which path is best?", he: "איך הכדור יודע איזה מסלול הוא הטוב ביותר?" },
      answer: {
        en: "It does not need to. A path with stationary action obeys Newton's law at every moment, so the ball only has to respond to the force where it is. The rule for the whole path and the rule for each instant are two ways to say the same thing.",
        he: "הוא לא צריך לדעת. מסלול עם פעולה סטציונרית מקיים את החוק של ניוטון בכל רגע, ולכן הכדור רק צריך להגיב לכוח במקום שבו הוא נמצא. הכלל למסלול כולו והכלל לכל רגע הם שתי דרכים לומר אותו דבר.",
      },
    },
    {
      question: { en: "Can action be measured?", he: "אפשר למדוד פעולה?" },
      answer: {
        en: "Not with a single instrument, and its value depends on where the potential energy is set to zero. Differences between paths are another matter. In quantum experiments they appear as shifts of interference fringes.",
        he: "לא במכשיר אחד, והערך שלה תלוי במקום שבו קבענו שהאנרגיה הפוטנציאלית היא אפס. הפרשים בין מסלולים הם סיפור אחר: בניסויים קוונטיים רואים אותם כתזוזה של פסי התאבכות.",
      },
    },
  ],
  related: [
    "stationary-action",
    "principle-of-least-action",
    "lagrangian",
    "planck-constant",
    "fermats-principle",
    "euler-lagrange-equations",
    "simple-harmonic-oscillator",
  ],
  links: [
    {
      url: "https://doi.org/10.4249/scholarpedia.8291",
      label: { en: "The principle of least action, and when it is least", he: "עקרון הפעולה המינימלית, ומתי היא באמת מינימלית" },
      publisher: "Scholarpedia",
    },
    {
      url: "https://en.wikisource.org/wiki/Translation:Accord_between_different_laws_of_Nature_that_seemed_incompatible",
      label: { en: "Maupertuis's paper of 1744, in English", he: "המאמר של מופרטואי מ־1744, באנגלית" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Maupertuis%27s_principle",
      label: { en: "Maupertuis's principle and Koenig's claim", he: "העיקרון של מופרטואי והטענה של קניג" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Hamilton/",
      label: { en: "William Rowan Hamilton", he: "ויליאם רואן המילטון" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1918/planck/lecture/",
      label: { en: "Planck's Nobel lecture on the quantum of action", he: "הרצאת הנובל של פלאנק על קוונט הפעולה" },
      publisher: "The Nobel Prize",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?h",
      label: { en: "The value of Planck's constant", he: "הערך של קבוע פלאנק" },
      publisher: "NIST",
    },
    {
      url: "https://www.bipm.org/en/si-base-units/kilogram",
      label: { en: "How the kilogram is defined", he: "איך מוגדר הקילוגרם" },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/Path_integral_formulation",
      label: { en: "The sum over paths: Dirac and Feynman", he: "הסכום על כל המסלולים: דיראק ופיינמן" },
      publisher: "Wikipedia",
    },
  ],
};
