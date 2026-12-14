import type { TermArticle } from "./types";

export const phasePortrait: TermArticle = {
  seo: {
    title: {
      en: "Phase Portrait: What It Is and How to Read One",
      he: "דיאגרמת פאזה: מה זה ואיך קוראים אותה",
    },
    description: {
      en: "A phase portrait maps every motion of a system as velocity against position. Read loops, spirals and saddles with a pendulum you can start anywhere.",
      he: "דיאגרמת פאזה ממפה את כל התנועות של מערכת: מהירות מול מקום. למדו לקרוא לולאות, ספירלות ואוכפים עם מטוטלת שאפשר להתחיל מכל מצב.",
    },
  },
  definition: [
    {
      en: "A phase portrait is a map of all the motions a system can make. One axis is position, the other is velocity, and each curve follows one motion from its past to its future. To read it, pick a point, which is a state, and follow the curve through it in the direction of travel.",
      he: "דיאגרמת פאזה היא מפה של כל התנועות שמערכת יכולה לבצע. ציר אחד הוא המקום, השני הוא המהירות, וכל עקומה עוקבת אחרי תנועה אחת מהעבר שלה אל העתיד שלה. כדי לקרוא אותה, בחרו נקודה, שהיא מצב אחד, ועקבו אחרי העקומה שעוברת בה בכיוון ההתקדמות.",
    },
    {
      en: "Position alone does not tell you what a moving thing will do next. A pendulum hanging straight down may be at rest or racing through the bottom of a swing. Add the velocity and the future is settled, as long as the forces depend only on those two numbers. So each point of the picture has exactly one curve through it.",
      he: "המקום לבדו לא מגלה מה גוף נע יעשה עכשיו. מטוטלת שתלויה ישר למטה יכולה להיות במנוחה, ויכולה לחלוף במהירות בתחתית התנודה. הוסיפו את המהירות והעתיד נקבע, כל עוד הכוחות תלויים רק בשני המספרים האלה. לכן דרך כל נקודה בתמונה עוברת עקומה אחת בדיוק.",
    },
    {
      en: "The direction of travel needs no arrows. Above the horizontal axis the velocity is positive, so the position must grow and the point moves right. Below the axis it moves left. A to-and-fro motion therefore always runs *clockwise* when velocity points up. In the figure, choose a start or click the portrait, and watch the pendulum and its point move together.",
      he: "כיוון ההתקדמות לא דורש חצים. מעל הציר האופקי המהירות חיובית, ולכן המקום חייב לגדול והנקודה נעה ימינה. מתחת לציר היא נעה שמאלה. תנועה של הלוך ושוב סובבת אפוא תמיד *עם כיוון השעון*, כשציר המהירות פונה למעלה. באיור, בחרו התחלה או לחצו על הדיאגרמה, וראו איך המטוטלת והנקודה שלה נעות יחד.",
    },
    {
      scene: "PhasePortraitPendulumScene",
      caption: {
        en: "A pendulum and its phase portrait. Inside the dashed red curve the pendulum swings and the point runs round a closed loop. Outside it, the pendulum goes over the top and the point runs across the picture from edge to edge.",
        he: "מטוטלת ודיאגרמת הפאזה שלה. בתוך העקומה האדומה המקווקוות המטוטלת מתנדנדת והנקודה סובבת בלולאה סגורה. מחוץ לה המטוטלת עוברת מעל הפסגה, והנקודה חוצה את התמונה מקצה לקצה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How to read one, step by step", he: "איך קוראים אותה, צעד אחר צעד" },
      blocks: [
        {
          en: "**Start with the resting points.** A system can stand still only where the velocity is zero and no net force acts. Those points, called *fixed points*, lie on the horizontal axis. A frictionless pendulum has two kinds: hanging straight down, at the middle of the loops, and balanced straight up, at the two edges.",
          he: "**התחילו מנקודות המנוחה.** מערכת יכולה לעמוד במקום רק כשהמהירות היא אפס ולא פועל כוח שקול. הנקודות האלה, שנקראות *נקודות שבת*, נמצאות על הציר האופקי. למטוטלת בלי חיכוך יש שני סוגים: תלויה ישר למטה, במרכז הלולאות, ומאוזנת ישר למעלה, בשני הקצוות.",
        },
        {
          en: "**Then look at the curves around them.** Closed loops mean a motion that repeats. Small loops around the lowest point are almost perfect ellipses, the mark of a [[term:simple-harmonic-oscillator|simple harmonic oscillator]], whose [[term:restoring-force|restoring force]] grows in step with the distance. Larger loops grow pointed at the ends, because the pendulum lingers near the top of a wide swing.",
          he: "**אחר כך הסתכלו על העקומות סביבן.** לולאות סגורות פירושן תנועה שחוזרת על עצמה. לולאות קטנות סביב הנקודה הנמוכה הן כמעט אליפסות מושלמות, סימן ההיכר של [[term:simple-harmonic-oscillator|מתנד הרמוני פשוט]], ש[[term:restoring-force|הכוח המשחזר]] שלו גדל יחד עם המרחק. לולאות גדולות יותר מתחדדות בקצוות, כי בתנודה רחבה המטוטלת מתעכבת ליד השיא.",
        },
        {
          en: "**Find the borders.** The curve that divides swinging from going round is the [[term:separatrix|separatrix]]. On it the pendulum has exactly the energy to stand upright, and it would take for ever to get there. With a rod 1 m long and a push at the bottom, the border is at 6.26 rad/s. At 6.25 the pendulum stops at 173° and falls back. At 6.30 it goes over.",
          he: "**מצאו את הגבולות.** העקומה שמפרידה בין תנודה לסיבוב מלא היא [[term:separatrix|הספרטריצה]]. עליה יש למטוטלת בדיוק האנרגיה הדרושה כדי לעמוד זקופה, ולהגיע לשם היה לוקח לה נצח. עם מוט באורך מטר ודחיפה בתחתית, הגבול הוא ⁦6.26 rad/s⁩. ב־6.25 המטוטלת נעצרת ב־173° ונופלת חזרה. ב־6.30 היא עוברת מעל.",
        },
        {
          en: "**Remember what is missing.** Time is not on either axis. A curve shows the order of events, not how long they take. Near the upright position the point crawls, and near the bottom it runs, yet the line looks the same. The topic page [[/classical-mechanics/beyond-small-angles|Beyond small angles]] works out the times.",
          he: "**זכרו מה חסר.** הזמן לא נמצא על אף אחד מהצירים. עקומה מראה את סדר האירועים, לא כמה זמן הם נמשכים. ליד המצב הזקוף הנקודה זוחלת, וליד התחתית היא רצה, אבל הקו נראה אותו דבר. את הזמנים מחשבים בעמוד הנושא [[/classical-mechanics/beyond-small-angles|מעבר לזוויות קטנות]].",
        },
      ],
    },
    {
      title: { en: "Loops, spirals and limit cycles", he: "לולאות, ספירלות ומחזורי גבול" },
      blocks: [
        {
          en: "Without friction the energy is fixed, so the point must come back to where it started: the curve closes. [[term:damping|Damping]] takes energy away on every swing. Each turn falls inside the last, and the loop becomes a spiral that winds down to rest. With very strong friction there is no spiral at all. The point heads for rest without going round, as a well-adjusted door closer does.",
          he: "בלי חיכוך האנרגיה קבועה, ולכן הנקודה חייבת לחזור למקום שממנו יצאה: העקומה נסגרת. [[term:damping|ריסון]] גוזל אנרגיה בכל תנודה. כל סיבוב נמצא בתוך קודמו, והלולאה הופכת לספירלה שמתכנסת אל המנוחה. בחיכוך חזק מאוד אין ספירלה כלל. הנקודה הולכת אל המנוחה בלי להקיף אותה, כמו מחזיר דלת שכוונן היטב.",
        },
        {
          en: "Some systems feed themselves. A pendulum clock, a bowed string and a beating heart take energy from a steady source and keep going at their own size of swing. In the portrait that is a *limit cycle*: one closed loop that nearby paths approach from inside and from outside. The figure uses a famous model of this kind, the van der Pol oscillator.",
          he: "יש מערכות שמזינות את עצמן. שעון מטוטלת, מיתר שקשת מנגנת עליו ולב פועם לוקחים אנרגיה ממקור קבוע וממשיכים בגודל תנודה משלהם. בדיאגרמה זהו *מחזור גבול*: לולאה סגורה אחת שמסלולים קרובים מתקרבים אליה מבפנים ומבחוץ. האיור משתמש במודל מפורסם מהסוג הזה, המתנד של ון דר פול.",
        },
        {
          scene: "PhasePortraitDampingScene",
          caption: {
            en: "Closed loop, spiral or limit cycle: two starts compared. The portrait and the graph of position against time show the same two masses. With light friction both paths spiral in to rest. Choose no friction and they close into loops. Choose self-driven and both end on one loop.",
            he: "לולאה סגורה, ספירלה או מחזור גבול: השוואה בין שתי התחלות. הדיאגרמה וגרף המקום מול הזמן מראים את אותן שתי מסות. בחיכוך קל שני המסלולים מסתלסלים פנימה אל המנוחה. בחרו בלי חיכוך, והם ייסגרו ללולאות. בחרו הנעה עצמית, ושניהם יסיימו על לולאה אחת.",
          },
        },
        {
          en: "The difference matters. A frictionless loop remembers its start: push harder and you get a larger loop. A limit cycle forgets it. That is why a pendulum clock, once it gets going, settles to the same swing whether the first push was a little weak or a little strong.",
          he: "ההבדל חשוב. לולאה בלי חיכוך זוכרת את ההתחלה שלה: דחפו חזק יותר ותקבלו לולאה גדולה יותר. מחזור גבול שוכח אותה. לכן שעון מטוטלת, ברגע שהוא פועל, מתייצב על אותה תנודה, בין שהדחיפה הראשונה הייתה קצת חלשה ובין שהייתה קצת חזקה.",
        },
      ],
    },
    {
      title: { en: "Why the curves never cross", he: "למה העקומות לעולם לא נחתכות" },
      blocks: [
        {
          en: "If two curves crossed, the same state would have two different futures. With smooth forces that depend only on position and velocity, this cannot happen. The separatrix of the pendulum seems to break the rule where its branches meet at the upright point. It does not: that point is a motion of its own, a pendulum balanced for ever, and the branches only approach it.",
          he: "אילו שתי עקומות היו נחתכות, לאותו מצב היו שני עתידים שונים. כשהכוחות חלקים ותלויים רק במקום ובמהירות, זה לא יכול לקרות. נדמה שהספרטריצה של המטוטלת שוברת את הכלל במקום שבו הענפים שלה נפגשים, בנקודה הזקופה. אבל לא: הנקודה הזאת היא תנועה בפני עצמה, מטוטלת שמאוזנת לנצח, והענפים רק מתקרבים אליה.",
        },
        {
          en: "The rule has a strong consequence. In a flat picture, a path that stays in a limited region has little room to do anything but settle at rest, approach a loop, or drift between resting points. [[term:chaos|Chaos]] needs at least three dimensions. A pendulum pushed by a regular outside force has a third one, the timing of the push, and it can be chaotic. Draw it in the flat plane and its path crosses itself.",
          he: "לכלל יש תוצאה חזקה. בתמונה שטוחה, למסלול שנשאר באזור מוגבל אין הרבה אפשרויות: להתייצב במנוחה, להתקרב ללולאה או לנדוד בין נקודות מנוחה. [[term:chaos|כאוס]] דורש לפחות שלושה ממדים. למטוטלת שכוח חיצוני דוחף אותה בקצב קבוע יש ממד שלישי, תזמון הדחיפה, והיא יכולה להיות כאוטית. שרטטו אותה במישור השטוח, והמסלול שלה יחתוך את עצמו.",
        },
        {
          en: "The plane of the portrait is the simplest case of [[term:phase-space|phase space]], which has two axes for every independent way a system can move. Textbooks often put momentum on the vertical axis instead of velocity. For a fixed mass that only changes the scale. The larger story, with Liouville's theorem, is on the topic page [[/classical-mechanics/phase-space|Phase space]].",
          he: "המישור של הדיאגרמה הוא המקרה הפשוט ביותר של [[term:phase-space|מרחב הפאזה]], שיש בו שני צירים לכל דרך עצמאית שבה המערכת יכולה לנוע. ספרי לימוד שמים לא פעם תנע על הציר האנכי במקום מהירות. כשהמסה קבועה, זה משנה רק את קנה המידה. הסיפור הרחב יותר, עם משפט ליוביל, נמצא בעמוד הנושא [[/classical-mechanics/phase-space|מרחב הפאזה]].",
        },
      ],
    },
    {
      title: { en: "Who drew the first ones", he: "מי צייר את הראשונות" },
      blocks: [
        {
          en: "Most differential equations cannot be solved with a formula. In a long memoir that began to appear in 1881, [[person:henri-poincare|Henri Poincaré]] asked what their curves look like as a whole instead. He sorted the special points into four kinds, *nœuds, cols, foyers* and *centres*. In English they are nodes, saddles, foci and centres.",
          he: "את רוב המשוואות הדיפרנציאליות אי אפשר לפתור בנוסחה. בחיבור ארוך שהחל להופיע ב־1881, [[person:henri-poincare|אנרי פואנקרה]] שאל במקום זה איך העקומות שלהן נראות כמכלול. הוא מיין את הנקודות המיוחדות לארבעה סוגים: *nœuds, cols, foyers* ו־*centres*. בעברית: צמתים, אוכפים, מוקדים ומרכזים.",
        },
        {
          en: "Radio gave the idea new work. In 1926 Balthasar van der Pol drew the curves of a vacuum-tube oscillator by hand and found them closing onto one loop. He did not yet see that Poincaré had described such loops. The Russian scientist Aleksandr Andronov made the link known in a short note of 1929. Poincaré had in fact made it himself, in lectures on wireless telegraphy in 1908 that were then long forgotten.",
          he: "הרדיו נתן לרעיון עבודה חדשה. ב־1926 בלתזר ון דר פול שרטט ביד את העקומות של מתנד עם שפופרת ריק, וגילה שהן נסגרות על לולאה אחת. הוא עוד לא ראה שפואנקרה כבר תיאר לולאות כאלה. המדען הרוסי אלכסנדר אנדרונוב פרסם את הקשר ברשימה קצרה ב־1929. למעשה פואנקרה עצמו כבר הצביע עליו, בהרצאות על טלגרף אלחוטי ב־1908 שנשכחו לזמן רב.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\dot{x} = v, \\qquad \\dot{v} = a(x, v)",
      text: {
        en: "The rule that moves the point: position changes at the rate v, velocity at the rate of the acceleration a. Together they give an arrow at every point of the plane.",
        he: "הכלל שמניע את הנקודה: המקום משתנה בקצב v, והמהירות בקצב התאוצה a. יחד הם נותנים חץ בכל נקודה במישור.",
      },
    },
    {
      tex: "\\frac{dv}{dx} = \\frac{a(x, v)}{v}",
      text: {
        en: "The slope of the curve. Where v is zero the curve crosses the horizontal axis straight up or down, except at a fixed point, where a is zero as well.",
        he: "השיפוע של העקומה. היכן ש־v הוא אפס העקומה חוצה את הציר האופקי ישר למעלה או למטה, חוץ מנקודת שבת, שבה גם a הוא אפס.",
      },
    },
    {
      tex: "\\frac{x^2}{A^2} + \\frac{v^2}{(\\omega_0 A)^2} = 1",
      text: {
        en: "The curve of a simple harmonic oscillator with amplitude A and angular frequency ω₀: an ellipse. Plot v/ω₀ instead of v and it is a circle.",
        he: "העקומה של מתנד הרמוני פשוט עם משרעת A ותדירות זוויתית ω₀: אליפסה. שרטטו ⁦v/ω₀⁩ במקום v, והיא תהיה מעגל.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    },
    {
      tex: "\\dot{\\theta} = \\pm\\sqrt{\\frac{2g}{L}\\,(\\cos\\theta - \\cos\\theta_0)}",
      text: {
        en: "The loop of a pendulum of length L that swings out to the angle θ₀. The plus sign is the upper half, moving right, and the minus sign the lower half. With θ₀ = 180° it is the separatrix.",
        he: "הלולאה של מטוטלת באורך L שמתנדנדת עד הזווית θ₀. סימן הפלוס הוא החצי העליון, שנע ימינה, וסימן המינוס הוא החצי התחתון. כאשר ⁦θ₀ = 180°⁩ זו הספרטריצה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    },
    {
      tex: "\\lambda = \\omega_0\\left(-\\frac{c}{2} \\pm \\sqrt{\\frac{c^2}{4} - 1}\\right)",
      text: {
        en: "The two eigenvalues of a spring with friction c. Below c = 2 the root is imaginary and the curves spiral. Above it both values are real and negative, and the curves go to rest without turning round it.",
        he: "שני הערכים העצמיים של קפיץ עם חיכוך c. מתחת ל־⁦c = 2⁩ השורש מדומה והעקומות מסתלסלות. מעליו שני הערכים ממשיים ושליליים, והעקומות מגיעות למנוחה בלי להקיף אותה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "damped-and-driven-oscillations" },
    },
  ],
  table: {
    title: { en: "Types of fixed point in a phase portrait", he: "סוגי נקודות שבת בדיאגרמת פאזה" },
    intro: {
      en: "Near a resting point a smooth system behaves almost like a linear one, and the two eigenvalues of that linear system usually decide the shape. The centre is the delicate case: the slightest friction turns it into a spiral.",
      he: "קרוב לנקודת מנוחה מערכת חלקה מתנהגת כמעט כמו מערכת לינארית, ושני הערכים העצמיים של המערכת הלינארית קובעים בדרך כלל את הצורה. המרכז הוא המקרה העדין: גם החיכוך הקל ביותר הופך אותו לספירלה.",
    },
    header: [
      { en: "Fixed point", he: "נקודת שבת" },
      { en: "Curves around it", he: "העקומות סביבה" },
      { en: "Eigenvalues", he: "ערכים עצמיים" },
      { en: "Example", he: "דוגמה" },
    ],
    rows: [
      [
        { en: "Centre", he: "מרכז" },
        { en: "Closed loops", he: "לולאות סגורות" },
        { en: "Purely imaginary", he: "מדומים טהורים" },
        { en: "Frictionless pendulum hanging down", he: "מטוטלת בלי חיכוך, תלויה למטה" },
      ],
      [
        { en: "Saddle", he: "אוכף" },
        { en: "Two ways in, two ways out, the rest sweep past", he: "שתי דרכים פנימה, שתיים החוצה, והשאר חולפות" },
        { en: "Real, opposite signs", he: "ממשיים, בסימנים הפוכים" },
        { en: "Pendulum balanced upright", he: "מטוטלת מאוזנת זקופה" },
      ],
      [
        { en: "Stable spiral (focus)", he: "ספירלה יציבה (מוקד)" },
        { en: "Wind inwards", he: "מסתלסלות פנימה" },
        { en: "Complex, negative real part", he: "מרוכבים, חלק ממשי שלילי" },
        { en: "Pendulum with light friction, hanging down", he: "מטוטלת עם חיכוך קל, תלויה למטה" },
      ],
      [
        { en: "Stable node", he: "צומת יציב" },
        { en: "Run in without circling", he: "נכנסות בלי להקיף" },
        { en: "Real, both negative", he: "ממשיים, שניהם שליליים" },
        { en: "Pendulum in thick oil, hanging down", he: "מטוטלת בשמן סמיך, תלויה למטה" },
      ],
      [
        { en: "Unstable spiral", he: "ספירלה לא יציבה" },
        { en: "Wind outwards", he: "מסתלסלות החוצה" },
        { en: "Complex, positive real part", he: "מרוכבים, חלק ממשי חיובי" },
        {
          en: "Van der Pol oscillator at rest, weak drive (0 < μ < 2)",
          he: "המתנד של ון דר פול במנוחה, הנעה חלשה (⁦0 < μ < 2⁩)",
        },
      ],
      [
        { en: "Unstable node", he: "צומת לא יציב" },
        { en: "Run out without circling", he: "יוצאות בלי להקיף" },
        { en: "Real, both positive", he: "ממשיים, שניהם חיוביים" },
        {
          en: "Van der Pol oscillator at rest, strong drive (μ > 2)",
          he: "המתנד של ון דר פול במנוחה, הנעה חזקה (⁦μ > 2⁩)",
        },
      ],
    ],
  },
  timeline: [
    {
      year: "1881",
      title: { en: "Poincaré studies curves, not formulas", he: "פואנקרה חוקר עקומות, לא נוסחאות" },
      text: {
        en: "The first part of his memoir on curves defined by a differential equation appears. It names four kinds of special point: node, saddle, focus and centre.",
        he: "מופיע החלק הראשון של חיבורו על עקומות המוגדרות בידי משוואה דיפרנציאלית. הוא נותן שמות לארבעה סוגים של נקודות מיוחדות: צומת, אוכף, מוקד ומרכז.",
      },
    },
    {
      year: "1882",
      title: { en: "The limit cycle", he: "מחזור הגבול" },
      text: {
        en: "The second part contains a chapter called *Théorie des cycles limites*, about closed curves that other curves wind towards without reaching.",
        he: "בחלק השני יש פרק בשם *Théorie des cycles limites*, על עקומות סגורות שעקומות אחרות מסתלסלות אליהן בלי להגיע.",
      },
    },
    {
      year: "1911",
      title: { en: "The words “phase space” in print", he: "המילים ״מרחב פאזה״ בדפוס" },
      text: {
        en: "Paul and Tatyana Ehrenfest use *Phasenraum* once, in an encyclopedia article on Boltzmann's work. The historian David Nolte takes this to be the first printed use.",
        he: "פאול וטטיאנה ארנפסט משתמשים במילה *Phasenraum* פעם אחת, בערך באנציקלופדיה על עבודתו של בולצמן. לדעת ההיסטוריון דייוויד נולטי זה השימוש הראשון בדפוס.",
      },
    },
    {
      year: "1926",
      title: { en: "Van der Pol draws a radio oscillator", he: "ון דר פול משרטט מתנד רדיו" },
      text: {
        en: "He builds the curves from lines of equal slope, for three strengths of drive. Each time they close onto a single loop.",
        he: "הוא בונה את העקומות מקווים של שיפוע שווה, לשלוש עוצמות של הנעה. בכל פעם הן נסגרות על לולאה אחת.",
      },
    },
    {
      year: "1929",
      title: { en: "Andronov connects the two", he: "אנדרונוב מחבר בין השניים" },
      text: {
        en: "A three-page note presented in Paris on 14 October identifies steady self-sustained oscillations with Poincaré's stable limit cycles.",
        he: "רשימה בת שלושה עמודים שהוצגה בפריז ב־14 באוקטובר מזהה תנודות קבועות שמקיימות את עצמן עם מחזורי הגבול היציבים של פואנקרה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does a phase portrait show?", he: "מה מראה דיאגרמת פאזה?" },
      answer: {
        en: "Every motion a system can make, in one picture. Each point is a state, with its position and velocity, and each curve is the series of states the system passes through.",
        he: "את כל התנועות שמערכת יכולה לבצע, בתמונה אחת. כל נקודה היא מצב, עם מקום ומהירות, וכל עקומה היא רצף המצבים שהמערכת עוברת בהם.",
      },
    },
    {
      question: { en: "Why do phase portraits go clockwise?", he: "למה התנועה בדיאגרמת פאזה היא עם כיוון השעון?" },
      answer: {
        en: "Because velocity is on the vertical axis. Above the horizontal axis the velocity is positive, so the point moves right, and below it the point moves left. That makes any loop round a resting point clockwise. If the axes are swapped, it runs anticlockwise.",
        he: "כי המהירות נמצאת על הציר האנכי. מעל הציר האופקי המהירות חיובית והנקודה נעה ימינה, ומתחתיו היא נעה שמאלה. לכן כל לולאה סביב נקודת מנוחה סובבת עם כיוון השעון. אם מחליפים בין הצירים, היא סובבת נגד כיוון השעון.",
      },
    },
    {
      question: {
        en: "What is the difference between a phase portrait and phase space?",
        he: "מה ההבדל בין דיאגרמת פאזה למרחב פאזה?",
      },
      answer: {
        en: "[[term:phase-space|Phase space]] is the empty map, the set of all possible states. The phase portrait is what is drawn on it: the curves that the motions follow.",
        he: "[[term:phase-space|מרחב הפאזה]] הוא המפה הריקה, אוסף כל המצבים האפשריים. דיאגרמת הפאזה היא מה שמצויר עליה: העקומות שהתנועות עוקבות אחריהן.",
      },
    },
    {
      question: { en: "What does a spiral in a phase portrait mean?", he: "מה פירוש ספירלה בדיאגרמת פאזה?" },
      answer: {
        en: "Winding inwards, it means the oscillation dies away, usually through friction. Winding outwards, it means the oscillation grows, because something feeds it energy.",
        he: "ספירלה פנימה פירושה שהתנודה דועכת, בדרך כלל בגלל חיכוך. ספירלה החוצה פירושה שהתנודה גדלה, כי משהו מזין אותה באנרגיה.",
      },
    },
    {
      question: { en: "Can two curves in a phase portrait cross?", he: "האם שתי עקומות בדיאגרמת פאזה יכולות להיחתך?" },
      answer: {
        en: "No, as long as the forces are smooth and depend only on position and velocity. A crossing would give one state two futures. Curves can seem to meet at a fixed point, but they need endless time to reach it.",
        he: "לא, כל עוד הכוחות חלקים ותלויים רק במקום ובמהירות. חיתוך היה נותן למצב אחד שני עתידים. לפעמים נדמה שעקומות נפגשות בנקודת שבת, אבל דרוש להן זמן אינסופי כדי להגיע אליה.",
      },
    },
  ],
  related: [
    "phase-space",
    "separatrix",
    "simple-harmonic-oscillator",
    "restoring-force",
    "damping",
    "libration",
    "nonlinear-dynamics",
    "chaos",
  ],
  links: [
    {
      url: "https://www.ocw.mit.edu/courses/12-006j-nonlinear-dynamics-chaos-fall-2022/mit12_006jf22_lec4-5.pdf",
      label: {
        en: "The pendulum's phase portrait and the types of fixed point (D. H. Rothman)",
        he: "דיאגרמת הפאזה של המטוטלת וסוגי נקודות השבת (ד׳ רותמן)",
      },
      publisher: "MIT OpenCourseWare",
    },
    {
      url: "https://ocw.mit.edu/courses/es-1803-differential-equations-spring-2024/mites_1803_s24_topic31.pdf",
      label: {
        en: "Pendulums with and without damping in the phase plane (Jeremy Orloff)",
        he: "מטוטלות עם ריסון ובלעדיו במישור הפאזה (ג׳רמי אורלוף)",
      },
      publisher: "MIT OpenCourseWare",
    },
    {
      url: "https://www.numdam.org/item/JMPA_1881_3_7__375_0.pdf",
      label: { en: "Henri Poincaré, the memoir of 1881, in French", he: "אנרי פואנקרה, החיבור מ־1881, בצרפתית" },
      publisher: "Numdam",
    },
    {
      url: "https://www.numdam.org/item/JMPA_1882_3_8__251_0.pdf",
      label: {
        en: "The second part, with the theory of limit cycles, in French",
        he: "החלק השני, עם התאוריה של מחזורי הגבול, בצרפתית",
      },
      publisher: "Numdam",
    },
    {
      url: "https://aip.brightspotcdn.com/PTO.v63.i4.33_1.online.pdf",
      label: {
        en: "David D. Nolte, The tangled tale of phase space",
        he: "דייוויד נולטי, הסיפור הסבוך של מרחב הפאזה",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://arxiv.org/pdf/1408.4890",
      label: {
        en: "Van der Pol and the history of relaxation oscillations",
        he: "ון דר פול וההיסטוריה של תנודות הרפיה",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/pdf/1501.03282",
      label: {
        en: "Self-excited oscillations: from Poincaré to Andronov (Jean-Marc Ginoux)",
        he: "תנודות שמעוררות את עצמן: מפואנקרה עד אנדרונוב (ז׳אן־מארק ז׳ינו)",
      },
      publisher: "arXiv",
    },
  ],
};
