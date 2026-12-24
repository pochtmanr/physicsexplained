import type { TermArticle } from "./types";

export const kinematicEquations: TermArticle = {
  seo: {
    title: { en: "Kinematic Equations: The Five Formulas and When to Use Each", he: "משוואות הקינמטיקה: חמש הנוסחאות ומתי להשתמש בכל אחת" },
    description: {
      en: "The kinematic equations link time, distance, speed and constant acceleration. All five, how to pick the right one, worked examples and their limits.",
      he: "משוואות הקינמטיקה קושרות זמן, מרחק, מהירות ותאוצה קבועה. כל החמש, איך בוחרים את הנכונה, דוגמאות פתורות, והיכן הן מפסיקות לעבוד.",
    },
  },
  definition: [
    {
      en: "The kinematic equations are a small set of formulas for motion with constant acceleration. They connect the starting velocity, the final velocity, the acceleration, the time and the distance.",
      he: "משוואות הקינמטיקה הן קבוצה קטנה של נוסחאות לתנועה בתאוצה קבועה. הן קושרות בין המהירות ההתחלתית, המהירות הסופית, התאוצה, הזמן והמרחק.",
    },
    {
      en: "“Kinematic” means that they only describe the motion. They do not ask which [[term:force|force]] causes it. Whatever makes the acceleration constant, a weight, a brake or an engine, the equations are the same.",
      he: "״קינמטיות״ פירושו שהן רק מתארות את התנועה. הן לא שואלות איזה [[term:force|כוח]] גורם לה. לא משנה מה עושה את התאוצה קבועה, משקל, בלם או מנוע: המשוואות הן אותן משוואות.",
    },
    {
      en: "Two of them say everything. The velocity grows evenly, $v = v_0 + at$, and the distance is $x - x_0 = v_0 t + \\tfrac{1}{2}at^2$. The rest follow from these two by algebra. They are worth knowing because each leaves out a different quantity, so there is always one that fits the question.",
      he: "שתיים מהן אומרות הכול. המהירות גדלה בקצב אחיד, $v = v_0 + at$, והמרחק הוא $x - x_0 = v_0 t + \\tfrac{1}{2}at^2$. השאר נובעות מהשתיים האלה בעזרת אלגברה. כדאי להכיר גם אותן, כי בכל אחת חסר גודל אחר, וכך תמיד יש אחת שמתאימה לשאלה.",
    },
    {
      scene: "OresmeAreaScene",
      caption: {
        en: "The distance is the area under the line of velocity against time. A rectangle v₀t stands for the motion you would have had anyway, and a triangle ½at² for the speed gained on the way. That triangle is where the ½ comes from.",
        he: "המרחק הוא השטח שמתחת לקו של המהירות כתלות בזמן. המלבן ⁦v₀t⁩ מייצג את התנועה שהייתה מתקיימת בכל מקרה, והמשולש ⁦½at²⁩ את המהירות שנצברה בדרך. מהמשולש הזה בא ה־½.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Choosing the right one", he: "איך בוחרים את המשוואה הנכונה" },
      blocks: [
        {
          en: "Five quantities take part: $v_0$, $v$, $a$, $t$ and the distance $x - x_0$. Three of them must be known before you can find the other two. Write down the three you have and the one you want. The fifth, which nobody asked about, tells you which equation to take: the one that does not contain it. The table below is sorted in this way.",
          he: "חמישה גדלים משתתפים: $v_0$, $v$, $a$, $t$ והמרחק $x - x_0$. צריך לדעת שלושה מהם כדי למצוא את השניים האחרים. רשמו את השלושה שיש לכם ואת זה שאתם מחפשים. החמישי, שאיש לא שאל עליו, אומר לכם איזו משוואה לקחת: זו שהוא לא מופיע בה. הטבלה בהמשך מסודרת לפי העיקרון הזה.",
        },
        {
          en: "*An airliner needs 80 m/s to take off from a runway of 2000 m. What acceleration must it have?* Known are $v_0 = 0$, $v = 80$ m/s and the distance. The time is not mentioned, so use the equation without $t$: $a = \\frac{v^2}{2(x - x_0)} = \\frac{6400}{4000} = 1.6$ m/s². If you want the time after all, $t = v/a$ gives 50 s.",
          he: "*מטוס נוסעים צריך להגיע ל־⁦80 m/s⁩ כדי להמריא ממסלול באורך ⁦2000 m⁩. איזו תאוצה דרושה לו?* ידועים $v_0 = 0$, ⁦$v = 80$ m/s⁩ והמרחק. הזמן לא מוזכר, ולכן משתמשים במשוואה שאין בה $t$: ⁦$a = \\frac{v^2}{2(x - x_0)} = \\frac{6400}{4000} = 1.6$ m/s²⁩. אם רוצים בכל זאת את הזמן, $t = v/a$ נותן ⁦50 s⁩.",
        },
        {
          en: "Before you put in numbers, choose which direction is positive and give every quantity its sign. For a ball thrown upwards with “up” as positive, $v_0$ is positive and $a$ is −9.81 m/s². Most wrong answers come from a sign, not from the algebra.",
          he: "לפני שמציבים מספרים, בחרו איזה כיוון הוא החיובי ותנו לכל גודל את הסימן שלו. בכדור שנזרק כלפי מעלה, כש״למעלה״ הוא הכיוון החיובי, $v_0$ חיובי ו־$a$ היא ⁦−9.81 m/s²⁩. רוב התשובות השגויות נובעות מסימן, לא מהאלגברה.",
        },
      ],
    },
    {
      title: { en: "Time or distance: a braking car", he: "זמן או מרחק: מכונית בולמת" },
      blocks: [
        {
          en: "The same braking looks quite different in time and in distance. In every second the car loses the same amount of speed. In every *metre* it does not. At the start it is fast and crosses a metre in almost no time, so it loses hardly any speed there. The last metres take long and do most of the slowing.",
          he: "אותה בלימה נראית אחרת לגמרי כתלות בזמן וכתלות במרחק. בכל שנייה המכונית מאבדת אותה כמות של מהירות. בכל *מטר* לא. בהתחלה היא מהירה וחוצה מטר כמעט בלי זמן, ולכן כמעט לא מאבדת בו מהירות. המטרים האחרונים נמשכים הרבה זמן, ובהם נעשה רוב ההאטה.",
        },
        {
          scene: "BrakingGraphsScene",
          caption: {
            en: "Half the time takes away half the speed, half the distance does not. The upper graph is v = v₀ + at, the lower one v² = v₀² + 2a(x − x₀). At half the speed the car has already used three quarters of its braking distance.",
            he: "חצי מהזמן מוריד חצי מהמהירות, חצי מהמרחק לא. הגרף העליון הוא ⁦v = v₀ + at⁩, והתחתון ⁦v² = v₀² + 2a(x − x₀)⁩. כשנשארה חצי מהמהירות, המכונית כבר ניצלה שלושה רבעים ממרחק הבלימה.",
          },
        },
        {
          en: "The practical lesson is in the square. The braking distance is $v_0^2/2|a|$, so twice the speed needs four times the road. The British Highway Code gives 14 m of braking from 30 miles per hour and 75 m from 70. Both fit a steady braking of about 6.5 m/s². The distance covered before the driver's foot reaches the pedal comes on top. In that stretch the acceleration is zero, so it has to be worked out separately: 9 m and 21 m in the same table.",
          he: "הלקח המעשי נמצא בריבוע. מרחק הבלימה הוא $v_0^2/2|a|$, ולכן מהירות כפולה דורשת כביש ארוך פי ארבעה. ספר כללי הדרך הבריטי, ⁦Highway Code⁩, נותן ⁦14 m⁩ של בלימה ממהירות של 30 מייל לשעה, ו־⁦75 m⁩ ממהירות של 70. שני הערכים מתאימים לבלימה קבועה של כ־⁦6.5 m/s²⁩. לזה מתווסף המרחק שהמכונית עוברת לפני שהרגל של הנהג מגיעה לדוושה. בקטע הזה התאוצה היא אפס, ולכן צריך לחשב אותו בנפרד: ⁦9 m⁩ ו־⁦21 m⁩ באותה טבלה.",
        },
      ],
    },
    {
      title: { en: "When there are two answers", he: "כשיש שתי תשובות" },
      blocks: [
        {
          en: "If the time is unknown, the distance equation is quadratic and can have two solutions. Often both mean something. Throw a ball up at 15 m/s and ask when it is 10 m above the hand: the answers are 0.98 s and 2.08 s, once on the way up and once on the way down. Ask for 12 m, and there is no solution at all, because the ball only gets to 11.5 m. A negative time usually belongs to a moment before the motion began and is thrown out.",
          he: "כשהזמן לא ידוע, משוואת המרחק היא ריבועית ויכולים להיות לה שני פתרונות. לעתים קרובות לשניהם יש משמעות. זרקו כדור למעלה ב־⁦15 m/s⁩ ושאלו מתי הוא ⁦10 m⁩ מעל היד: התשובות הן ⁦0.98 s⁩ ו־⁦2.08 s⁩, פעם בדרך למעלה ופעם בדרך למטה. שאלו על ⁦12 m⁩, ואין שום פתרון, כי הכדור מגיע רק עד ⁦11.5 m⁩. זמן שלילי שייך בדרך כלל לרגע שלפני תחילת התנועה, ומשמיטים אותו.",
        },
      ],
    },
    {
      title: { en: "Where they stop working", he: "היכן הן מפסיקות לעבוד" },
      blocks: [
        {
          en: "All of this rests on one condition: the acceleration must be constant, in size and in direction. A ball falling a few metres and a car under steady braking come close. A mass on a spring does not, since its acceleration changes with position. Nor does a skydiver, for whom [[term:drag|drag]] grows with speed until the [[term:terminal-velocity|terminal velocity]] is reached. A rocket accelerates harder and harder as it burns its fuel.",
          he: "כל זה נשען על תנאי אחד: התאוצה חייבת להיות קבועה, בגודל ובכיוון. כדור שנופל כמה מטרים ומכונית שבולמת באופן אחיד קרובים לכך. משקולת על קפיץ לא, כי התאוצה שלה משתנה עם המיקום. גם צנחן לא, כי [[term:drag|הגרר]] שפועל עליו גדל עם המהירות, עד שהוא מגיע ל[[term:terminal-velocity|מהירות הסופית]]. והתאוצה של רקטה הולכת וגדלה ככל שהיא שורפת את הדלק שלה.",
        },
        {
          en: "Two ways out are common. If the acceleration is constant in pieces, treat each piece on its own and hand over the final velocity of one as the starting velocity of the next. If it changes all the time, go back to the definitions: velocity is the [[term:derivative|derivative]] of position, and acceleration the derivative of velocity. The motion is then built up from short steps, by integration or on a computer.",
          he: "יש שתי דרכים מקובלות לצאת מזה. אם התאוצה קבועה בקטעים, מטפלים בכל קטע לבדו, והמהירות הסופית של קטע אחד היא המהירות ההתחלתית של הבא אחריו. אם היא משתנה כל הזמן, חוזרים להגדרות: המהירות היא [[term:derivative|הנגזרת]] של המיקום, והתאוצה היא הנגזרת של המהירות. את התנועה בונים אז מצעדים קצרים, באינטגרציה או במחשב.",
        },
        {
          en: "In two dimensions the equations hold for each direction separately. A thrown ball has $a = 0$ along the ground and $a = -g$ upwards, and that is all there is to [[term:projectile-motion|projectile motion]].",
          he: "בשני ממדים המשוואות נכונות לכל כיוון בנפרד. לכדור שנזרק יש $a = 0$ לאורך הקרקע ו־$a = -g$ כלפי מעלה, וזה כל מה שיש ב[[term:projectile-motion|תנועת קליע]].",
        },
      ],
    },
    {
      title: { en: "Older than Galileo", he: "עתיקות יותר מגלילאו" },
      blocks: [
        {
          en: "The oldest of the five is the one with the mean speed. Scholars at Merton College in Oxford stated it in the 1330s, and [[person:nicole-oresme|Nicole Oresme]] in Paris proved it with a drawing of the area. They were studying change in general and did not say that anything in nature moves like that. The Spanish friar Domingo de Soto did, in a book of the 1550s, where he names falling bodies as an example.",
          he: "העתיקה מכל החמש היא זו שמופיעה בה המהירות הממוצעת. מלומדים בקולג׳ מרטון באוקספורד ניסחו אותה בשנות ה־30 של המאה ה־14, ו[[person:nicole-oresme|ניקול אורם]] הוכיח אותה בפריז בציור של השטח. הם חקרו שינוי באופן כללי, ולא אמרו שמשהו בטבע נע כך. הנזיר הספרדי דומינגו דה סוטו דווקא אמר, בספר משנות ה־50 של המאה ה־16, שבו הוא מזכיר גופים נופלים כדוגמה.",
        },
        {
          en: "[[person:galileo-galilei|Galileo]] made it the law of fall in 1638 and tested it on a ramp. He wrote it all in proportions between distances and times. The formulas with letters came later, once Newton and Leibniz had supplied the calculus. In Britain they are often called the *suvat* equations, after the letters s, u, v, a and t. The one without time is also known as Torricelli's equation.",
          he: "[[person:galileo-galilei|גלילאו]] עשה אותה לחוק הנפילה ב־1638, ובדק אותה במישור משופע. הוא כתב הכול כיחסים בין מרחקים וזמנים. הנוסחאות עם האותיות באו אחר כך, כשניוטון ולייבניץ כבר סיפקו את החשבון האינפיניטסימלי. בבריטניה קוראים להן לעתים קרובות משוואות *suvat*, על שם האותיות s, ‏u, ‏v, ‏a ו־t. המשוואה בלי הזמן ידועה גם כמשוואת טוריצ׳לי.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "v = v_0 + a\\,t",
      text: { en: "Velocity after a time t. Each second adds a to it.", he: "המהירות אחרי זמן t. כל שנייה מוסיפה לה a." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "x - x_0 = v_0 t + \\tfrac{1}{2}\\,a\\,t^2",
      text: {
        en: "Distance from the starting point after a time t: the steady part and the part added by the acceleration.",
        he: "המרחק מנקודת ההתחלה אחרי זמן t: החלק של המהירות הקבועה והחלק שהתאוצה מוסיפה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "v^2 = v_0^2 + 2a\\,(x - x_0)",
      text: {
        en: "Velocity after a given distance, without the time. Times half the mass, it says that the work done equals the gain in kinetic energy.",
        he: "המהירות אחרי מרחק נתון, בלי הזמן. כשמכפילים בחצי מהמסה, היא אומרת שהעבודה שנעשתה שווה לתוספת באנרגיה הקינטית.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "x - x_0 = \\tfrac{1}{2}(v_0 + v)\\,t",
      text: {
        en: "Mean speed times time. The mean is halfway between the first and the last velocity, but only when the acceleration is constant.",
        he: "מהירות ממוצעת כפול זמן. הממוצע נמצא באמצע בין המהירות הראשונה לאחרונה, אבל רק כשהתאוצה קבועה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "x - x_0 = v\\,t - \\tfrac{1}{2}\\,a\\,t^2",
      text: {
        en: "The same distance counted back from the final velocity, for problems in which the starting velocity is not known.",
        he: "אותו מרחק, כשמחשבים אותו לאחור מהמהירות הסופית, לשאלות שבהן המהירות ההתחלתית לא ידועה.",
      },
    },
  ],
  table: {
    title: { en: "Which equation for which question", he: "איזו משוואה לאיזו שאלה" },
    intro: {
      en: "s stands for the distance from the starting point, x − x₀. Find the quantity that is neither given nor asked for, and read off the equation.",
      he: "s הוא המרחק מנקודת ההתחלה, ⁦x − x₀⁩. מצאו את הגודל שלא נתון ולא שואלים עליו, וקראו את המשוואה.",
    },
    header: [{ en: "Not in the equation", he: "לא מופיע במשוואה" }, { en: "Equation", he: "משוואה" }, { en: "A typical question", he: "שאלה אופיינית" }],
    rows: [
      [{ en: "Distance s", he: "מרחק s" }, "v = v₀ + at", { en: "How fast is a stone after 3 s of falling?", he: "מה המהירות של אבן אחרי ⁦3 s⁩ של נפילה?" }],
      [{ en: "Final velocity v", he: "מהירות סופית v" }, "s = v₀t + ½at²", { en: "How deep is a well if the stone falls for 2 s?", he: "מה העומק של באר אם האבן נופלת ⁦2 s⁩?" }],
      [{ en: "Time t", he: "זמן t" }, "v² = v₀² + 2as", { en: "How long is the braking distance?", he: "מה מרחק הבלימה?" }],
      [{ en: "Acceleration a", he: "תאוצה a" }, "s = ½(v₀ + v)t", { en: "How far does a train go while it speeds up from 10 to 30 m/s in 40 s?", he: "איזה מרחק עוברת רכבת שמאיצה מ־10 ל־⁦30 m/s⁩ ב־⁦40 s⁩?" }],
      [{ en: "Starting velocity v₀", he: "מהירות התחלתית v₀" }, "s = vt − ½at²", { en: "A car stops in 4 s at a known braking. How far did it go?", he: "מכונית נעצרת ב־⁦4 s⁩ בבלימה ידועה. איזה מרחק עברה?" }],
    ],
  },
  timeline: [
    {
      year: { en: "1330s", he: "שנות ה־30 של המאה ה־14" },
      title: { en: "The mean-speed rule", he: "כלל המהירות הממוצעת" },
      text: {
        en: "William Heytesbury and others at Merton College, Oxford, state that evenly growing speed covers the same distance as the middle speed.",
        he: "ויליאם הייטסברי ואחרים בקולג׳ מרטון באוקספורד קובעים שגוף שמהירותו גדלה באופן אחיד עובר אותו מרחק כמו גוף שנע במהירות האמצעית.",
      },
    },
    {
      year: { en: "14th century", he: "המאה ה־14" },
      title: { en: "A proof by area", he: "הוכחה בעזרת שטח" },
      text: {
        en: "[[person:nicole-oresme|Nicole Oresme]] draws speed against time and reads the distance from the figure.",
        he: "[[person:nicole-oresme|ניקול אורם]] מצייר מהירות כתלות בזמן וקורא את המרחק מהצורה.",
      },
    },
    {
      year: { en: "1550s", he: "שנות ה־50 של המאה ה־16" },
      title: { en: "Falling bodies named", he: "הגופים הנופלים נקראים בשם" },
      text: {
        en: "In a book on Aristotle's *Physics*, printed from 1551 on, Domingo de Soto gives falling bodies as an example of evenly growing speed.",
        he: "בספר על *הפיזיקה* של אריסטו, שנדפס החל מ־1551, דומינגו דה סוטו נותן גופים נופלים כדוגמה למהירות שגדלה באופן אחיד.",
      },
    },
    {
      year: "1638",
      title: { en: "The law of fall", he: "חוק הנפילה" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] proves the mean-speed rule as his first theorem on accelerated motion and the rule of squares as his second.",
        he: "[[person:galileo-galilei|גלילאו]] מוכיח את כלל המהירות הממוצעת כמשפט הראשון שלו על תנועה מואצת, ואת כלל הריבועים כמשפט השני.",
      },
    },
    {
      year: "1700",
      title: { en: "In the language of calculus", he: "בשפה של החשבון האינפיניטסימלי" },
      text: {
        en: "Pierre Varignon writes velocity as dx/dt and connects force, velocity and distance by equations that hold for changing acceleration too.",
        he: "פייר וריניון כותב את המהירות כ־⁦dx/dt⁩, וקושר בין כוח, מהירות ומרחק במשוואות שנכונות גם לתאוצה משתנה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What are the kinematic equations?", he: "מהן משוואות הקינמטיקה?" },
      answer: {
        en: "With s for the distance: v = v₀ + at, s = v₀t + ½at², v² = v₀² + 2as and s = ½(v₀ + v)t. A fifth, s = vt − ½at², is less common. They hold only for constant acceleration.",
        he: "כש־s הוא המרחק: ⁦v = v₀ + at⁩, ‏⁦s = v₀t + ½at²⁩, ‏⁦v² = v₀² + 2as⁩ ו־⁦s = ½(v₀ + v)t⁩. החמישית, ⁦s = vt − ½at²⁩, פחות נפוצה. הן נכונות רק בתאוצה קבועה.",
      },
    },
    {
      question: { en: "What does suvat stand for?", he: "מה פירוש ⁦suvat⁩?" },
      answer: {
        en: "The five letters used in British schools: s for displacement, u for starting velocity, v for final velocity, a for acceleration and t for time. The equations are the same, with u in place of v₀.",
        he: "חמש האותיות שבהן משתמשים בבתי ספר בבריטניה: s להעתק, u למהירות ההתחלתית, v למהירות הסופית, a לתאוצה ו־t לזמן. המשוואות הן אותן משוואות, עם u במקום v₀.",
      },
    },
    {
      question: { en: "Can I use them if the acceleration is not constant?", he: "האם אפשר להשתמש בהן כשהתאוצה לא קבועה?" },
      answer: {
        en: "No. Even the mean speed is then no longer halfway between the first and the last. Split the motion into parts with constant acceleration, or use calculus.",
        he: "לא. אפילו המהירות הממוצעת כבר לא נמצאת אז באמצע בין הראשונה לאחרונה. חלקו את התנועה לקטעים שבהם התאוצה קבועה, או השתמשו בנגזרות ובאינטגרלים.",
      },
    },
    {
      question: { en: "Do they work for motion at constant speed?", he: "האם הן עובדות גם בתנועה במהירות קבועה?" },
      answer: { en: "Yes. Put a = 0, and they shrink to v = v₀ and s = v₀t.", he: "כן. הציבו ⁦a = 0⁩, והן מתקצרות ל־⁦v = v₀⁩ ול־⁦s = v₀t⁩." },
    },
    {
      question: { en: "Why is there a ½ in the distance formula?", he: "למה יש ½ בנוסחת המרחק?" },
      answer: {
        en: "Starting from rest, the speed grows from zero to at, so on average it is half of that. Half of at, multiplied by the time t, gives ½at². In the graph it is the area of a triangle.",
        he: "ממנוחה, המהירות גדלה מאפס ל־at, ולכן בממוצע היא חצי מזה. חצי מ־at, כפול הזמן t, נותן ⁦½at²⁩. בגרף זה השטח של משולש.",
      },
    },
  ],
  related: ["acceleration", "velocity", "free-fall", "derivative", "projectile-motion", "gravitational-acceleration", "kinetic-energy"],
  links: [
    {
      url: "https://plato.stanford.edu/entries/heytesbury/",
      label: { en: "William Heytesbury and the mean-speed rule", he: "ויליאם הייטסברי וכלל המהירות הממוצעת" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Oresme/",
      label: { en: "Nicole Oresme and his proof", he: "ניקול אורם וההוכחה שלו" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://physicstoday.aip.org/letters/domingo-de-soto-early-dynamics-theorist",
      label: { en: "Domingo de Soto on falling bodies", he: "דומינגו דה סוטו על גופים נופלים" },
      publisher: "Physics Today",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_160to243.html",
      label: { en: "Galileo's theorems on accelerated motion", he: "המשפטים של גלילאו על תנועה מואצת" },
      publisher: "University of Virginia",
    },
    {
      url: "https://www.scielo.br/j/rbef/a/czjtmGDVbtGnVKYPBfK3DTm/?lang=en",
      label: { en: "Varignon's mechanics of 1700", he: "המכניקה של וריניון מ־1700" },
      publisher: "Revista Brasileira de Ensino de Física",
    },
    {
      url: "https://en.wikipedia.org/wiki/Equations_of_motion",
      label: { en: "Equations of motion, with the names suvat and Torricelli", he: "משוואות התנועה, עם השמות ⁦suvat⁩ וטוריצ׳לי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://assets.publishing.service.gov.uk/media/65f97642aa9b760011fbda4e/the-highway-code-stopping-distances.pdf",
      label: { en: "Typical stopping distances in the Highway Code", he: "מרחקי עצירה אופייניים ב־⁦Highway Code⁩" },
      publisher: "UK Government",
    },
  ],
};
