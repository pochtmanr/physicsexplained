import type { TermArticle } from "./types";

export const derivative: TermArticle = {
  seo: {
    title: { en: "What Is a Derivative? Slope, Rate of Change and Examples", he: "מהי נגזרת? שיפוע, קצב שינוי ודוגמאות" },
    description: {
      en: "A derivative tells how fast one quantity changes with another. The idea of the limit, the slope of a curve, simple rules, and why physics needs it.",
      he: "נגזרת אומרת כמה מהר גודל אחד משתנה עם גודל אחר. רעיון הגבול, השיפוע של עקומה, כללים פשוטים, ולמה הפיזיקה זקוקה לה.",
    },
  },
  definition: [
    {
      en: "The derivative of a quantity tells how fast it changes at one point. On a graph it is the slope of the curve there: how much the height grows for each unit you go along.",
      he: "הנגזרת של גודל אומרת כמה מהר הוא משתנה בנקודה אחת. בגרף היא השיפוע של העקומה באותה נקודה: כמה הגובה גדל על כל יחידה שמתקדמים.",
    },
    {
      en: "The idea is easiest to see in motion. If $x(t)$ is the position of a car at time $t$, its derivative is the [[term:velocity|velocity]], and the speedometer shows its size. A steep piece of the graph means fast, a flat piece means at rest, and a piece that goes down means driving back.",
      he: "הכי קל לראות את הרעיון בתנועה. אם $x(t)$ הוא המיקום של מכונית בזמן $t$, הנגזרת שלו היא [[term:velocity|המהירות]], ומד המהירות מראה את הגודל שלה. קטע תלול בגרף פירושו נסיעה מהירה, קטע אופקי פירושו עמידה במקום, וקטע יורד פירושו נסיעה חזרה.",
    },
    {
      en: "The difficulty is the word *point*. A slope needs two points, a rise and a run. So take a second point a little way off, and draw the straight line through both. Its slope is the average rate of change between them. Then move the second point closer. The line turns, and its slope settles on a definite value. That value is the derivative.",
      he: "הקושי הוא במילה *נקודה*. לשיפוע צריך שתי נקודות, עלייה והתקדמות. לכן קחו נקודה שנייה במרחק מה, והעבירו קו ישר דרך שתיהן. השיפוע שלו הוא קצב השינוי הממוצע ביניהן. עכשיו קרבו את הנקודה השנייה. הקו מסתובב, והשיפוע שלו מתייצב על ערך מוגדר. הערך הזה הוא הנגזרת.",
    },
    {
      scene: "TangentZoomScene",
      caption: {
        en: "The dashed line through two points turns into the tangent. Make the interval Δt smaller and compare the two slopes. The average over the interval closes in on the slope at the single moment t.",
        he: "הקו המקווקו שעובר דרך שתי נקודות הופך למשיק. הקטינו את פרק הזמן Δt והשוו בין שני השיפועים. הממוצע על פני פרק הזמן מתקרב לשיפוע ברגע היחיד t.",
      },
    },
    {
      en: "Two ways of writing it are in use. Leibniz's $\\frac{dx}{dt}$ recalls the small change in $x$ divided by the small change in $t$. Lagrange's $f'(x)$, read “f prime of x”, is shorter when the function has a name. Both mean the same number.",
      he: "יש שתי דרכים מקובלות לכתוב אותה. $\\frac{dx}{dt}$ של לייבניץ מזכיר את השינוי הקטן ב־$x$ חלקי השינוי הקטן ב־$t$. $f'(x)$ של לגרנז׳, שקוראים ״f תג של x״, קצר יותר כשיש לפונקציה שם. שניהם מציינים אותו מספר.",
    },
  ],
  sections: [
    {
      title: { en: "Working one out", he: "איך מחשבים נגזרת" },
      blocks: [
        {
          en: "Take a square with side $x$. Its area is $x^2$. Make the side longer by a small amount $h$, and the area grows by $2xh + h^2$: two strips along the sides and a tiny square in the corner. Divide by $h$ to get the growth for each unit of side, and $2x + h$ is left.",
          he: "קחו ריבוע שאורך הצלע שלו $x$. השטח שלו הוא $x^2$. האריכו את הצלע במעט, ב־$h$, והשטח גדל ב־$2xh + h^2$: שתי רצועות לאורך הצלעות וריבוע זעיר בפינה. חלקו ב־$h$ כדי לקבל את הגידול על כל יחידה של צלע, ונשאר $2x + h$.",
        },
        {
          en: "For a side of 3 and a step of 0.1 that gives 6.1. For a step of 0.01 it gives 6.01, and for 0.001 it gives 6.001. The step can be made as small as you like, and the result comes as close to 6 as you like. So the derivative of $x^2$ is $2x$, and at $x = 3$ it is 6.",
          he: "לצלע באורך 3 ולתוספת של 0.1 מקבלים 6.1. לתוספת של 0.01 מקבלים 6.01, ול־0.001 מקבלים 6.001. אפשר להקטין את התוספת כרצוננו, והתוצאה מתקרבת ל־6 כרצוננו. לכן הנגזרת של $x^2$ היא $2x$, וב־$x = 3$ היא 6.",
        },
        {
          en: "Notice what did not happen. We never set $h$ equal to zero in the division, which would have given 0/0. We asked which value the quotient approaches. That is what mathematicians call a *limit*.",
          he: "שימו לב למה שלא עשינו. לא הצבנו $h$ שווה לאפס בחילוק, כי אז היינו מקבלים ⁦0/0⁩. שאלנו לאיזה ערך המנה מתקרבת. לזה מתמטיקאים קוראים *גבול*.",
        },
      ],
    },
    {
      title: { en: "The derivative is a function too", he: "גם הנגזרת היא פונקציה" },
      blocks: [
        {
          en: "The slope of a curve usually differs from place to place. Find it everywhere, plot the results, and a new curve appears. Where the first curve is steepest, the new one is highest. Where the first has a peak or a valley, the new one crosses zero. This makes the derivative a tool for finding the largest and smallest values of anything.",
          he: "השיפוע של עקומה משתנה בדרך כלל ממקום למקום. מצאו אותו בכל נקודה, שרטטו את התוצאות, ותתקבל עקומה חדשה. היכן שהעקומה הראשונה הכי תלולה בעלייה, החדשה הכי גבוהה. היכן שלראשונה יש פסגה או עמק, החדשה חוצה את האפס. לכן הנגזרת היא כלי למציאת הערך הגדול ביותר והקטן ביותר של כל דבר.",
        },
        {
          scene: "DerivativeCurveScene",
          caption: {
            en: "The slope of the upper curve is the height of the lower one. Move the point along x² and its slope grows in step with x. Try eˣ, where the slope always equals the height, and |x|, which has no slope at its corner.",
            he: "השיפוע של העקומה העליונה הוא הגובה של העקומה התחתונה. הזיזו את הנקודה לאורך ⁦x²⁩ והשיפוע שלה גדל יחד עם x. נסו את ⁦eˣ⁩, שבה השיפוע שווה תמיד לגובה, ואת ⁦|x|⁩, שאין לה שיפוע בפינה.",
          },
        },
        {
          en: "The derivative can itself be differentiated. The derivative of position is velocity, and the derivative of velocity is [[term:acceleration|acceleration]], the *second* derivative of position. A thrown ball at the top of its flight has zero velocity but not zero acceleration, and the graph shows it: the curve is level there, and still bent.",
          he: "גם את הנגזרת אפשר לגזור. הנגזרת של המיקום היא המהירות, והנגזרת של המהירות היא [[term:acceleration|התאוצה]], כלומר הנגזרת *השנייה* של המיקום. לכדור שנזרק יש בנקודה הגבוהה ביותר מהירות אפס, אבל התאוצה שלו אינה אפס, והגרף מראה זאת: העקומה אופקית שם, ועדיין מתכופפת.",
        },
      ],
    },
    {
      title: { en: "Why physics is written in derivatives", he: "למה הפיזיקה כתובה בנגזרות" },
      blocks: [
        {
          en: "Laws of nature are often simple when they speak about the next moment, and complicated when they speak about the whole story. [[term:newtons-laws-of-motion|Newton's second law]] does not say where a planet will be next year. It says how its velocity is changing now. The path has to be worked out from that, step by step, and an equation of this kind, with an unknown function and its derivatives, is called a *differential equation*.",
          he: "חוקי טבע הם לעתים קרובות פשוטים כשהם מדברים על הרגע הבא, ומסובכים כשהם מדברים על הסיפור כולו. [[term:newtons-laws-of-motion|החוק השני של ניוטון]] לא אומר היכן כוכב לכת יהיה בשנה הבאה. הוא אומר איך המהירות שלו משתנה עכשיו. את המסלול צריך לחשב מזה, צעד אחר צעד. למשוואה מהסוג הזה, שיש בה פונקציה לא ידועה ונגזרות שלה, קוראים *משוואה דיפרנציאלית*.",
        },
        {
          en: "The variable does not have to be time. The slope of the [[term:potential-energy|potential energy]] along a path, with a minus sign, is the [[term:force|force]] along that path: a ball on a hillside is pushed towards lower ground, and harder where the hill is steeper. When a quantity depends on several directions, as the temperature in a room does, there is one derivative for each direction, and together they make the [[term:gradient|gradient]].",
          he: "המשתנה לא חייב להיות הזמן. השיפוע של [[term:potential-energy|האנרגיה הפוטנציאלית]] לאורך מסלול, עם סימן מינוס, הוא [[term:force|הכוח]] לאורך אותו מסלול: כדור על צלע גבעה נדחף אל הקרקע הנמוכה יותר, וחזק יותר היכן שהגבעה תלולה יותר. כשגודל תלוי בכמה כיוונים, כמו הטמפרטורה בחדר, יש נגזרת אחת לכל כיוון, וכולן יחד יוצרות את [[term:gradient|הגרדיאנט]].",
        },
        {
          en: "Going the other way, from the rate back to the quantity, is called *integration*. It adds up the small changes. On a graph of velocity it gives the area under the curve, and that area is the distance covered. The [[/classical-mechanics/motion-in-a-straight-line|topic on motion in a straight line]] uses both directions.",
          he: "לדרך ההפוכה, מהקצב בחזרה אל הגודל, קוראים *אינטגרציה*. היא מחברת את השינויים הקטנים. בגרף של מהירות היא נותנת את השטח שמתחת לעקומה, והשטח הזה הוא המרחק שהגוף עבר. [[/classical-mechanics/motion-in-a-straight-line|הנושא על תנועה בקו ישר]] משתמש בשני הכיוונים.",
        },
      ],
    },
    {
      title: { en: "Where there is no derivative", he: "היכן אין נגזרת" },
      blocks: [
        {
          en: "Not every curve has a slope at every point. At a sharp corner the slope from one side differs from the slope from the other, and at a jump there is nothing to draw a tangent to. In physics such corners are usually a simplification. A bouncing ball seems to turn round in an instant, but it is squeezed against the floor for a few thousandths of a second, and during that time the velocity changes smoothly.",
          he: "לא לכל עקומה יש שיפוע בכל נקודה. בפינה חדה השיפוע מצד אחד שונה מהשיפוע מהצד האחר, ובקפיצה אין למה להעביר משיק. בפיזיקה פינות כאלה הן בדרך כלל פישוט. כדור קופץ נראה כאילו הוא הופך כיוון ברגע אחד, אבל בפועל הוא נמעך אל הרצפה למשך כמה אלפיות השנייה, ובזמן הזה המהירות משתנה באופן חלק.",
        },
        {
          en: "Mathematics went further. In 1872 Karl Weierstrass presented a curve without a single jump that has no slope at *any* point. However far you zoom in, it stays jagged. An ordinary smooth curve does the opposite: under enough magnification it looks like a straight line, and the slope of that line is the derivative.",
          he: "המתמטיקה הלכה רחוק יותר. ב־1872 הציג קרל ויירשטראס עקומה בלי שום קפיצה, שאין לה שיפוע ב*אף* נקודה. גם אם תגדילו אותה שוב ושוב, היא תישאר משוננת. עקומה חלקה רגילה מתנהגת הפוך: בהגדלה מספקת היא נראית כמו קו ישר, והשיפוע של הקו הזה הוא הנגזרת.",
        },
      ],
    },
    {
      title: { en: "Two inventors and a quarrel", he: "שני ממציאים ומריבה" },
      blocks: [
        {
          en: "[[person:isaac-newton|Isaac Newton]] thought of curves as drawn by a moving point. In a tract of October 1666 he found the tangent from the speeds of the two coordinates. He later called those speeds *fluxions* and marked them with a dot, as in $\\dot x$, which physicists still use for derivatives in time. He let friends read his work but did not print it for decades.",
          he: "[[person:isaac-newton|אייזק ניוטון]] חשב על עקומות כעל ציור של נקודה נעה. בחיבור מאוקטובר 1666 הוא מצא את המשיק מתוך המהירויות של שתי הקואורדינטות. לימים קרא למהירויות האלה *פלוקסיות* וסימן אותן בנקודה, כמו ב־$\\dot x$, סימון שפיזיקאים משתמשים בו עד היום לנגזרות לפי זמן. הוא נתן לידידים לקרוא את עבודתו, אבל במשך עשרות שנים לא הדפיס אותה.",
        },
        {
          en: "[[person:gottfried-wilhelm-leibniz|Gottfried Wilhelm Leibniz]] came to the same rules by another way, through differences between neighbouring values. A manuscript of November 1675 already has $dx$ and $dy$. He published first, in 1684. From 1711 the two sides quarrelled openly over who had been first, and in 1713 the Royal Society issued a report in Newton's favour, which Newton himself had written. Today both are credited with independent discoveries.",
          he: "[[person:gottfried-wilhelm-leibniz|גוטפריד וילהלם לייבניץ]] הגיע לאותם כללים בדרך אחרת, דרך הפרשים בין ערכים שכנים. בכתב יד מנובמבר 1675 כבר מופיעים $dx$ ו־$dy$. הוא היה הראשון שפרסם, ב־1684. מ־1711 רבו שני הצדדים בגלוי על השאלה מי היה ראשון, וב־1713 פרסמה החברה המלכותית דוח שפסק לטובת ניוטון, וניוטון עצמו הוא שכתב אותו. היום מייחסים לשניהם תגליות בלתי תלויות.",
        },
        {
          en: "Both used quantities that were not zero while dividing and then dropped as if they were. In 1734 the philosopher George Berkeley mocked them as “the ghosts of departed quantities”. The clean answer came from Augustin-Louis Cauchy in 1823: the derivative is the limit of a ratio, and no vanishing quantity is needed.",
          he: "שניהם השתמשו בגדלים שלא היו אפס בזמן החילוק, ואחר כך הושמטו כאילו היו אפס. ב־1734 לעג להם הפילוסוף ג׳ורג׳ ברקלי וקרא לגדלים האלה ״רוחות הרפאים של גדלים שהסתלקו״. את התשובה הנקייה נתן אוגוסטן־לואי קושי ב־1823: הנגזרת היא גבול של יחס, ואין צורך בשום גודל שנעלם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}",
      text: {
        en: "The definition: change of the function divided by the step, and the value this ratio approaches as the step h shrinks.",
        he: "ההגדרה: השינוי בפונקציה חלקי הצעד, והערך שהיחס הזה מתקרב אליו כשהצעד h מתכווץ.",
      },
    },
    {
      tex: "v = \\frac{dx}{dt}, \\qquad a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}",
      text: {
        en: "In motion: velocity is the derivative of position, and acceleration the derivative of velocity.",
        he: "בתנועה: המהירות היא הנגזרת של המיקום, והתאוצה היא הנגזרת של המהירות.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "\\frac{d}{dx}\\,x^n = n\\,x^{n-1}",
      text: {
        en: "The rule for powers. The derivative of x² is 2x, that of x³ is 3x², and that of a constant is zero.",
        he: "הכלל לחזקות. הנגזרת של ⁦x²⁩ היא ⁦2x⁩, של ⁦x³⁩ היא ⁦3x²⁩, ושל קבוע היא אפס.",
      },
    },
    {
      tex: "\\frac{d}{dt}\\left(x_0 + v_0 t + \\tfrac{1}{2}at^2\\right) = v_0 + at",
      text: {
        en: "The rule at work on steady acceleration. The starting position drops out, and the half cancels the 2 that comes down from the square.",
        he: "הכלל בפעולה, בתנועה בתאוצה קבועה. המיקום ההתחלתי נעלם, והחצי מצטמצם עם ה־2 שיורד מהריבוע.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "F = -\\frac{dU}{dx}",
      text: {
        en: "A derivative along a path instead of in time: the force is the downhill slope of the potential energy U.",
        he: "נגזרת לאורך מסלול במקום לפי זמן: הכוח הוא השיפוע של האנרגיה הפוטנציאלית U, בכיוון הירידה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
  ],
  table: {
    title: { en: "Common functions and their derivatives", he: "פונקציות נפוצות והנגזרות שלהן" },
    intro: {
      en: "In the trigonometric rows x is an angle in radians. In degrees an extra factor of π/180 would appear.",
      he: "בשורות הטריגונומטריות x הוא זווית ברדיאנים. במעלות היה מופיע גורם נוסף של ⁦π/180⁩.",
    },
    header: [{ en: "Function", he: "פונקציה" }, { en: "Derivative", he: "נגזרת" }, { en: "Where it turns up", he: "היכן פוגשים אותה" }],
    rows: [
      [{ en: "a constant", he: "קבוע" }, "0", { en: "The position of a body at rest", he: "המיקום של גוף במנוחה" }],
      ["x", "1", { en: "The position at a steady 1 m/s", he: "המיקום במהירות קבועה של ⁦1 m/s⁩" }],
      ["x²", "2x", { en: "Distance and speed under constant acceleration", he: "מרחק ומהירות בתאוצה קבועה" }],
      ["1/x", "−1/x²", { en: "Potential energy and force of gravity", he: "אנרגיה פוטנציאלית וכוח של הכבידה" }],
      ["sin x", "cos x", { en: "Position and velocity of an oscillation", he: "מיקום ומהירות בתנודה" }],
      ["cos x", "−sin x", { en: "The same, a quarter of a cycle later", he: "אותו דבר, רבע מחזור אחר כך" }],
      ["eˣ", "eˣ", { en: "Growth in proportion to what is there", he: "גידול ביחס ישר למה שכבר יש" }],
      ["e⁻ˣ", "−e⁻ˣ", { en: "Radioactive decay, a cooling cup", he: "דעיכה רדיואקטיבית, כוס שמתקררת" }],
      ["ln x", "1/x", { en: "Entropy of a gas as its volume grows", he: "האנטרופיה של גז כשהנפח שלו גדל" }],
    ],
  },
  timeline: [
    {
      year: "1666",
      title: { en: "Newton's tract", he: "החיבור של ניוטון" },
      text: {
        en: "[[person:isaac-newton|Newton]] finds tangents from the speeds of moving coordinates. The tract passes among mathematicians but is not printed.",
        he: "[[person:isaac-newton|ניוטון]] מוצא משיקים מתוך המהירויות של קואורדינטות נעות. החיבור עובר בין מתמטיקאים, אבל לא מודפס.",
      },
    },
    {
      year: "1675",
      title: { en: "dx and dy", he: "⁦dx⁩ ו־⁦dy⁩" },
      text: {
        en: "[[person:gottfried-wilhelm-leibniz|Leibniz]] writes the symbols in a manuscript dated 11 November, and ten days later finds the rule for a product.",
        he: "[[person:gottfried-wilhelm-leibniz|לייבניץ]] כותב את הסימנים בכתב יד מ־11 בנובמבר, וכעבור עשרה ימים מוצא את הכלל לנגזרת של מכפלה.",
      },
    },
    {
      year: "1684",
      title: { en: "The first publication", he: "הפרסום הראשון" },
      text: {
        en: "Leibniz prints his rules of differentiation in the journal *Acta Eruditorum*, without proofs.",
        he: "לייבניץ מדפיס את כללי הגזירה שלו בכתב העת *Acta Eruditorum*, בלי הוכחות.",
      },
    },
    {
      year: "1734",
      title: { en: "Berkeley's attack", he: "ההתקפה של ברקלי" },
      text: {
        en: "In *The Analyst* George Berkeley asks how a quantity can be divided by and then thrown away. The rules work, but nobody has said clearly why.",
        he: "ב־*The Analyst* שואל ג׳ורג׳ ברקלי איך אפשר לחלק בגודל ואחר כך להשליך אותו. הכללים עובדים, אבל איש עוד לא אמר בבירור למה.",
      },
    },
    {
      year: "1797",
      title: { en: "f prime", he: "f תג" },
      text: {
        en: "[[person:joseph-louis-lagrange|Joseph-Louis Lagrange]] uses the notation f′ in his textbook. His word *dérivée*, “derived”, gave the derivative its name.",
        he: "[[person:joseph-louis-lagrange|ז׳וזף־לואי לגרנז׳]] משתמש בסימון ⁦f′⁩ בספר הלימוד שלו. המילה שבחר, *dérivée*, ״נגזרת״, נתנה לה את שמה.",
      },
    },
    {
      year: "1823",
      title: { en: "A limit", he: "גבול" },
      text: {
        en: "Augustin-Louis Cauchy defines the derivative as the limit of a ratio, and uses the definition in proofs.",
        he: "אוגוסטן־לואי קושי מגדיר את הנגזרת כגבול של יחס, ומשתמש בהגדרה בהוכחות.",
      },
    },
    {
      year: "1872",
      title: { en: "A curve with no slope", he: "עקומה בלי שיפוע" },
      text: {
        en: "Karl Weierstrass presents a function that is continuous everywhere and has a derivative nowhere.",
        he: "קרל ויירשטראס מציג פונקציה רציפה בכל מקום, שאין לה נגזרת בשום מקום.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a derivative in simple words?", he: "מהי נגזרת במילים פשוטות?" },
      answer: {
        en: "It is the rate at which something changes, at one moment or one place. The speed on a speedometer is a derivative: the rate at which your distance grows, right now.",
        he: "זהו הקצב שבו משהו משתנה, ברגע אחד או במקום אחד. המספר שמראה מד המהירות הוא נגזרת: הקצב שבו הדרך שעברתם גדלה, ממש עכשיו.",
      },
    },
    {
      question: { en: "What does dx/dt mean?", he: "מה פירוש ⁦dx/dt⁩?" },
      answer: {
        en: "The change in x for each unit of t, taken over an interval so short that a shorter one would make no difference. It is written like a fraction and often behaves like one, but strictly it is one symbol for a limit.",
        he: "השינוי ב־x על כל יחידה של t, כשהוא נמדד בפרק זמן קצר כל כך, שפרק קצר יותר לא היה משנה דבר. כותבים אותו כמו שבר, ולעתים קרובות הוא גם מתנהג כמו שבר, אבל למעשה זהו סמל אחד לגבול.",
      },
    },
    {
      question: { en: "What unit does a derivative have?", he: "מהי היחידה של נגזרת?" },
      answer: {
        en: "The unit of the quantity divided by the unit of the variable. Position in metres by time in seconds gives m/s. Energy in joules by distance in metres gives J/m, which is a newton, the unit of force.",
        he: "היחידה של הגודל חלקי היחידה של המשתנה. מיקום במטרים לפי זמן בשניות נותן ⁦m/s⁩. אנרגיה בג׳אול לפי מרחק במטרים נותנת ⁦J/m⁩, שהוא ניוטון, היחידה של כוח.",
      },
    },
    {
      question: { en: "What is the difference between a derivative and an integral?", he: "מה ההבדל בין נגזרת לאינטגרל?" },
      answer: {
        en: "The derivative goes from a quantity to its rate of change, the integral from the rate back to the quantity. On graphs, one is a slope and the other an area. Each undoes the other, apart from a constant such as the starting position.",
        he: "הנגזרת מובילה מגודל אל קצב השינוי שלו, והאינטגרל מהקצב בחזרה אל הגודל. בגרפים, האחת היא שיפוע והאחר הוא שטח. כל אחד מהם מבטל את האחר, עד כדי קבוע, כמו המיקום ההתחלתי.",
      },
    },
    {
      question: { en: "What does it mean if the derivative is zero?", he: "מה זה אומר כשהנגזרת היא אפס?" },
      answer: {
        en: "At that point the quantity is not changing, and its graph is level. It may be at a peak or in a valley, or only pausing before it goes on: x³ is level at zero, and it rises both before and after.",
        he: "באותה נקודה הגודל לא משתנה, והגרף שלו אופקי. ייתכן שהוא בפסגה או בעמק, וייתכן שהוא רק עוצר לרגע לפני שהוא ממשיך: ⁦x³⁩ אופקית באפס, והיא עולה גם לפניו וגם אחריו.",
      },
    },
  ],
  related: ["velocity", "acceleration", "kinematic-equations", "gradient", "newtons-laws-of-motion", "potential-energy", "free-fall"],
  links: [
    {
      url: "https://mathshistory.st-andrews.ac.uk/HistTopics/The_rise_of_calculus/",
      label: { en: "The rise of calculus", he: "עלייתו של החשבון האינפיניטסימלי" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Leibniz/",
      label: { en: "Leibniz, his papers and the quarrel with Newton", he: "לייבניץ, ניירותיו והמריבה עם ניוטון" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathsym/calculus/",
      label: { en: "Who first used which symbol of calculus", he: "מי השתמש ראשון בכל סימן של החשבון האינפיניטסימלי" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/d/",
      label: { en: "Where the word “derivative” comes from", he: "מאין באה המילה ״נגזרת״" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://plato.stanford.edu/entries/continuity/",
      label: { en: "Infinitesimals, fluxions and Berkeley's objection", he: "אינפיניטסימלים, פלוקסיות והביקורת של ברקלי" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://abel.math.harvard.edu/~knill/teaching/summer2014/exhibits/lagrange/grabiner.pdf",
      label: {
        en: "Judith Grabiner on the changing concept of the derivative, from Fermat to Weierstrass",
        he: "ג׳ודית גרבינר על התפתחות המושג נגזרת, מפרמה ועד ויירשטראס",
      },
      publisher: "Mathematics Magazine, via Harvard University",
    },
    {
      url: "https://www.quantamagazine.org/the-jagged-monstrous-function-that-broke-calculus-20250123/",
      label: { en: "Weierstrass's curve without a slope", he: "העקומה של ויירשטראס, שאין לה שיפוע" },
      publisher: "Quanta Magazine",
    },
  ],
};
