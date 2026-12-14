import type { TermArticle } from "./types";

export const ellipse: TermArticle = {
  seo: {
    title: {
      en: "What Is an Ellipse? How to Draw One, Area and Perimeter",
      he: "מהי אליפסה? איך מציירים אותה, שטח והיקף",
    },
    description: {
      en: "An ellipse is a circle stretched in one direction. Draw one with string and two pins, cut one from a cone, and find its equation, area and perimeter.",
      he: "אליפסה היא מעגל שנמתח בכיוון אחד. ציירו אחת עם חוט ושני נעצים, חתכו אחת מחרוט, ומצאו את המשוואה, השטח וההיקף שלה.",
    },
  },
  definition: [
    {
      en: "An ellipse is a closed curve with the shape of a circle that has been stretched or squashed evenly in one direction. For every point on it, the distances to two fixed points inside always add up to the same length.",
      he: "אליפסה היא עקומה סגורה בצורת מעגל שנמתח או נמעך באופן אחיד בכיוון אחד. לכל נקודה עליה, סכום המרחקים משתי נקודות קבועות בפנים הוא תמיד אותו אורך.",
    },
    {
      en: "That second property lets you draw one. Push two pins into a board and tie one end of a string to each, leaving some slack. Pull the string tight with a pencil and move the pencil around, keeping it tight. The two pieces of string change in length, but the string as a whole does not, and the pencil draws an ellipse.",
      he: "התכונה השנייה מאפשרת לצייר אותה. נעצו שני נעצים בלוח וקשרו לכל אחד קצה של חוט, כך שהחוט יישאר רפוי. מתחו את החוט עם עיפרון, והזיזו את העיפרון מסביב בלי לרפות. שני חלקי החוט משנים את אורכם, אבל החוט כולו לא משתנה, והעיפרון מצייר אליפסה.",
    },
    {
      scene: "EllipseConstruction",
      caption: {
        en: "Two pins, one string, one ellipse. The string is 20 cm long and the pins are 10 cm apart. The pieces PF₁ and PF₂ trade length all the way round but always add up to 20 cm. Move the pins together for a circle, or apart for a longer, thinner curve.",
        he: "שני נעצים, חוט אחד, אליפסה אחת. אורך החוט ⁦20 cm⁩ והמרחק בין הנעצים ⁦10 cm⁩. החלקים ⁦PF₁⁩ ו־⁦PF₂⁩ מתחלפים באורך לאורך כל הסיבוב, אבל יחד הם תמיד ⁦20 cm⁩. קרבו את הנעצים כדי לקבל מעגל, או הרחיקו אותם כדי לקבל עקומה ארוכה וצרה יותר.",
      },
    },
    {
      en: "The pins stand at the two [[term:focus|foci]], points that matter whenever light, sound or a planet meets an ellipse. The long axis runs through both pins from end to end, and the short axis crosses it at the centre. Half the long axis is called $a$, the [[term:semi-major-axis|semi-major axis]], which measures the size of the curve. Half the short axis is $b$.",
      he: "הנעצים עומדים בשני [[term:focus|המוקדים]], נקודות שחשובות בכל פעם שאור, קול או כוכב לכת פוגשים אליפסה. הציר הארוך עובר דרך שני הנעצים מקצה לקצה, והציר הקצר חוצה אותו במרכז. מחצית הציר הארוך מסומנת ב־$a$ ונקראת [[term:semi-major-axis|חצי הציר הגדול]], והיא מודדת את גודל העקומה. מחצית הציר הקצר היא $b$.",
    },
    {
      en: "A circle is the special case in which the two pins share one hole, and then $a = b$. How far an ellipse is from a circle is given by a single number, its [[term:eccentricity|eccentricity]].",
      he: "מעגל הוא המקרה המיוחד שבו שני הנעצים חולקים חור אחד, ואז $a = b$. כמה אליפסה רחוקה ממעגל אומר מספר אחד, [[term:eccentricity|האקסצנטריות]] שלה.",
    },
  ],
  sections: [
    {
      title: { en: "How to draw the size you want", he: "איך מציירים בגודל שרוצים" },
      blocks: [
        {
          en: "The string sets the width. At the end of the long axis the pencil has gone out past one pin and back again, and the two pieces together are exactly as long as the ellipse is wide. So for an ellipse 20 cm wide you need 20 cm of string between the pins.",
          he: "החוט קובע את הרוחב. בקצה הציר הארוך החוט עובר את הנעץ הקרוב וחוזר אליו, ושני החלקים יחד ארוכים בדיוק כרוחב האליפסה. לכן לאליפסה ברוחב ⁦20 cm⁩ צריך ⁦20 cm⁩ של חוט בין הנעצים.",
        },
        {
          en: "The pins set the height. At the top of the curve the two pieces are equal, 10 cm each, and each one is the long side of a right triangle. By Pythagoras, the gap between the pins is $\\sqrt{\\text{width}^2 - \\text{height}^2}$. To get a height of 12 cm, put the pins $\\sqrt{20^2 - 12^2} = 16$ cm apart. Try it in the figure.",
          he: "הנעצים קובעים את הגובה. בראש העקומה שני החלקים שווים, ⁦10 cm⁩ כל אחד, וכל אחד הוא היתר של משולש ישר זווית. לפי פיתגורס, המרחק בין הנעצים הוא השורש של ריבוע הרוחב פחות ריבוע הגובה. כדי לקבל גובה של ⁦12 cm⁩, הציבו את הנעצים במרחק $\\sqrt{20^2 - 12^2} = 16$ סנטימטרים. נסו זאת באיור.",
        },
        {
          en: "It is often easier to tie the string in a loop around both pins. The loop has to be longer by the gap between the pins, because one side of it lies along that gap: 36 cm in this example.",
          he: "לרוב קל יותר לקשור את החוט ללולאה סביב שני הנעצים. הלולאה צריכה להיות ארוכה יותר במרחק שבין הנעצים, כי צד אחד שלה מונח לאורכו: ⁦36 cm⁩ בדוגמה הזאת.",
        },
      ],
    },
    {
      title: { en: "A squashed circle", he: "מעגל מעוך" },
      blocks: [
        {
          en: "Draw a circle and divide it into thin upright strips. Now shorten every strip to half its height, keeping its middle where it is. The result is an ellipse, and this gives its equation. A circle of radius $a$ satisfies $x^2 + y^2 = a^2$. Squash the heights by the factor $b/a$ and it becomes $x^2/a^2 + y^2/b^2 = 1$.",
          he: "ציירו מעגל וחלקו אותו לרצועות זקופות דקות. עכשיו קצרו כל רצועה לחצי מגובהה, והשאירו את האמצע שלה במקום. התוצאה היא אליפסה, ומכאן גם המשוואה שלה. מעגל ברדיוס $a$ מקיים $x^2 + y^2 = a^2$. מעכו את הגבהים ביחס $b/a$ ותקבלו $x^2/a^2 + y^2/b^2 = 1$.",
        },
        {
          en: "It gives the area too. If every strip keeps half its height, the whole keeps half its area. The circle had $\\pi a^2$, so the ellipse has $\\pi a b$. [[person:archimedes|Archimedes]] proved this in the 3rd century BC: the ellipse is to the circle around it as the short axis is to the long one.",
          he: "מכאן מקבלים גם את השטח. אם כל רצועה שומרת על חצי מגובהה, השלם שומר על חצי משטחו. שטח המעגל היה $\\pi a^2$, ולכן שטח האליפסה הוא $\\pi a b$. [[person:archimedes|ארכימדס]] הוכיח זאת במאה ה־3 לפנה״ס: היחס בין האליפסה למעגל שסביבה הוא כיחס בין הציר הקצר לארוך.",
        },
        {
          en: "The outline does not follow such a simple rule. A piece near the left or right end runs almost upright, so it shrinks a lot. A piece near the top runs almost level and hardly changes. Squash the circle and compare the two.",
          he: "קו המתאר לא מציית לכלל פשוט כזה. קטע ליד הקצה השמאלי או הימני כמעט זקוף, ולכן הוא מתקצר מאוד. קטע ליד הראש כמעט אופקי וכמעט לא משתנה. מעכו את המעגל והשוו בין השניים.",
        },
        {
          scene: "EllipseSquashScene",
          caption: {
            en: "Half the area, but three quarters of the outline. At half the height the area is 50% of the circle's and the perimeter is still 77.1%. Squashed completely flat, the area is gone, but the outline runs along the line and back, so 63.7% is left.",
            he: "חצי מהשטח, אבל שלושה רבעים מקו המתאר. בחצי הגובה השטח הוא 50% משטח המעגל, וההיקף עדיין 77.1%. כשמועכים עד הסוף השטח נעלם, אבל קו המתאר הולך לאורך הקו וחוזר, ולכן נשארים 63.7%.",
          },
        },
        {
          en: "You see squashed circles all day. A plate, a wheel or a coin seen at a slant looks like an ellipse: its width stays the same and its height shrinks with the cosine of the angle. Turn a plate 60° from face on, look at it from a good distance, and it appears half as high as it is wide.",
          he: "אתם רואים מעגלים מעוכים כל היום. צלחת, גלגל או מטבע שמביטים בהם באלכסון נראים כמו אליפסה: הרוחב נשאר, והגובה מתקצר עם הקוסינוס של הזווית. סובבו צלחת ב־60° ממצב שבו היא פונה ישר אליכם, הביטו בה ממרחק, והגובה שלה ייראה חצי מהרוחב.",
        },
      ],
    },
    {
      title: { en: "Why the perimeter has no simple formula", he: "למה אין נוסחה פשוטה להיקף" },
      blocks: [
        {
          en: "There is an exact answer, but not one you can write with a finite number of roots, powers, logarithms, sines and cosines. Adding up the tiny pieces of the outline leads to a new kind of function. Because it came from this problem it is called an [[term:elliptic-integral|elliptic integral]]. A computer works it out in a few steps.",
          he: "יש תשובה מדויקת, אבל אי אפשר לכתוב אותה עם מספר סופי של שורשים, חזקות, לוגריתמים, סינוסים וקוסינוסים. סיכום הקטעים הזעירים של קו המתאר מוביל לסוג חדש של פונקציה. מכיוון שהיא נולדה מהבעיה הזאת, היא נקראת [[term:elliptic-integral|אינטגרל אליפטי]]. מחשב מוצא אותה בכמה צעדים.",
        },
        {
          en: "By hand, people use approximations. The easiest is to take a circle with the average of the two radii, $\\pi(a+b)$, the dashed line in the figure above. It is never too long, and it is good for an ellipse that is nearly round. A far better one was published by the Indian mathematician Srinivasa Ramanujan in 1914. For an ellipse twice as wide as high it is off by about 3 parts in a million.",
          he: "בחישוב ידני משתמשים בקירובים. הקל ביותר הוא לקחת מעגל עם הממוצע של שני הרדיוסים, $\\pi(a+b)$, הקו המקווקו באיור שלמעלה. הוא אף פעם לא ארוך מדי, והוא טוב לאליפסה כמעט עגולה. קירוב טוב בהרבה פרסם המתמטיקאי ההודי סריניוואסה רמנוג׳אן ב־1914. באליפסה שרוחבה כפול מגובהה הוא טועה ב־3 מיליוניות בערך.",
        },
      ],
    },
    {
      title: { en: "A slice of a cone", he: "פרוסה של חרוט" },
      blocks: [
        {
          en: "Cut straight across a cone and the cut is a circle. Tilt the knife and it is an ellipse. You might expect an egg, with its blunt end where the cone is wider, but the two ends come out exactly alike.",
          he: "חתכו חרוט ישר לרוחבו, והחתך הוא מעגל. הטו את הסכין, והוא אליפסה. אפשר היה לצפות לצורת ביצה, עם קצה קהה במקום שבו החרוט רחב יותר, אבל שני הקצוות יוצאים זהים לגמרי.",
        },
        {
          scene: "EllipseConeCutScene",
          caption: {
            en: "A tilted cut through a cone is an ellipse. The sides of this cone rise at 60°. A level cut gives a circle 11.5 cm wide. Tilted by 30°, the cut is 15.0 cm long and 12.2 cm wide. The steeper the cut, the longer it gets, and at 60° it would never close.",
            he: "חתך נטוי דרך חרוט הוא אליפסה. הדפנות של החרוט הזה עולות בזווית של 60°. חתך אופקי נותן מעגל ברוחב ⁦11.5 cm⁩. בנטייה של 30° אורך החתך ⁦15.0 cm⁩ ורוחבו ⁦12.2 cm⁩. ככל שהחתך תלול יותר הוא ארוך יותר, וב־60° הוא לא היה נסגר לעולם.",
          },
        },
        {
          en: "When the cut is as steep as the side of the cone, it runs on for ever and becomes a [[term:parabola|parabola]]. Steeper still, it is a hyperbola. All of these are called *conic sections*. A slanted cut through a cylinder is an ellipse as well: the surface of the water in a round, straight-sided glass becomes one when you tip it.",
          he: "כשהחתך תלול כמו הדופן של החרוט, הוא נמשך לנצח והופך ל[[term:parabola|פרבולה]]. תלול עוד יותר, והוא היפרבולה. כל אלה נקראים *חתכי חרוט*. גם חתך אלכסוני דרך גליל הוא אליפסה: פני המים בכוס עגולה עם דפנות ישרות הופכים לאליפסה כשמטים אותה.",
        },
        {
          en: "Why should a slice have anything to do with a string? The French mathematician Germinal Dandelin gave a short answer in 1822. Fit one ball into the cone above the cut and one below, each touching both the cone and the cut. They touch the cut at two points, and those are the places for the pins.",
          he: "מה הקשר בין פרוסה לחוט? המתמטיקאי הצרפתי ז׳רמינל דנדלן נתן תשובה קצרה ב־1822. הכניסו לחרוט כדור אחד מעל החתך ואחד מתחתיו, כך שכל אחד נוגע גם בחרוט וגם בחתך. הם נוגעים בחתך בשתי נקודות, ואלה המקומות של הנעצים.",
        },
      ],
    },
    {
      title: { en: "Where ellipses turn up", he: "איפה פוגשים אליפסות" },
      blocks: [
        {
          en: "**Orbits.** Two bodies held together by gravity move on ellipses, as [[person:johannes-kepler|Kepler]] found for Mars and [[person:isaac-newton|Newton]] explained. The planets pull on each other as well, so their real paths are very close to ellipses, not perfect ones. Diagrams often exaggerate the shape. Draw the Earth's orbit 1 metre wide and its short axis is only 0.14 mm shorter. The topic on [[/classical-mechanics/kepler|Kepler's laws]] takes it from there.",
          he: "**מסלולים.** שני גופים שהכבידה קושרת ביניהם נעים על אליפסות, כפי ש[[person:johannes-kepler|קפלר]] מצא במאדים ו[[person:isaac-newton|ניוטון]] הסביר. כוכבי הלכת מושכים גם זה את זה, ולכן המסלולים האמיתיים שלהם קרובים מאוד לאליפסות, אבל לא מושלמים. ציורים מגזימים לא פעם בצורה. ציירו את מסלול כדור הארץ ברוחב מטר, והציר הקצר יהיה קצר יותר ב־⁦0.14 mm⁩ בלבד. הנושא על [[/classical-mechanics/kepler|חוקי קפלר]] ממשיך מכאן.",
        },
        {
          en: "**The Earth itself.** Spin makes our planet bulge at the [[term:equatorial-bulge|equator]]. A slice through the poles is nearly an ellipse, 12,756 km across the equator and 43 km less from pole to pole.",
          he: "**כדור הארץ עצמו.** הסיבוב גורם לכוכב הלכת שלנו לבלוט ב[[term:equatorial-bulge|קו המשווה]]. חתך דרך הקטבים הוא כמעט אליפסה, ⁦12,756 km⁩ לרוחב קו המשווה ו־⁦43 km⁩ פחות מקוטב לקוטב.",
        },
        {
          en: "**Swings and light.** Pull a pendulum aside, give it a small push sideways, and the bob goes round in an ellipse, at least for small swings. The electric field of [[term:elliptical-polarization|elliptically polarized]] light does the same as the wave passes.",
          he: "**תנודות ואור.** הסיטו מטוטלת, תנו לה דחיפה קלה הצידה, והמשקולת תסתובב באליפסה, לפחות בתנודות קטנות. השדה החשמלי של אור ב[[term:elliptical-polarization|קיטוב אליפטי]] עושה אותו דבר כשהגל חולף.",
        },
        {
          en: "**Whispering galleries, but not all of them.** In a room shaped like an ellipse turned about its long axis, a whisper at one focus gathers again at the other. The gallery at the science museum in Chicago, open since 1938, is built like this. The famous one at St Paul's Cathedral in London is not: it is round. There, as Lord Rayleigh worked out, the sound clings to the curved wall and travels along it.",
          he: "**גלריות לחישה, אבל לא כולן.** בחדר בצורת אליפסה שסובבו אותה סביב הציר הארוך, לחישה במוקד אחד מתאספת שוב בשני. כך בנויה הגלריה במוזאון המדע בשיקגו, שפתוחה מאז 1938. הגלריה המפורסמת בקתדרלת סנט פול בלונדון לא כזאת: היא עגולה. שם, כפי שגילה לורד ריילי, הקול נצמד לקיר המעוגל ונע לאורכו.",
        },
        {
          en: "Not every oval is an ellipse. An egg has one blunt end and one pointed end. A standard running track is made of two straights and two half circles. No stretched circle has either of these shapes.",
          he: "לא כל צורה סגלגלה היא אליפסה. לביצה יש קצה קהה אחד וקצה מחודד אחד. מסלול ריצה רגיל מורכב משני קטעים ישרים ומשני חצאי מעגל. לשום מעגל מתוח אין צורה כזאת.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1",
      text: {
        en: "The equation of an ellipse with its centre at the origin, a wide and b high on each side. With a = 10 cm and b = 6 cm, the point x = 8 cm is at height y = 3.6 cm.",
        he: "המשוואה של אליפסה שמרכזה בראשית, ברוחב a ובגובה b לכל צד. עם ⁦a = 10 cm⁩ ו־⁦b = 6 cm⁩, הנקודה ⁦x = 8 cm⁩ נמצאת בגובה ⁦y = 3.6 cm⁩.",
      },
    },
    {
      tex: "PF_1 + PF_2 = 2a",
      text: {
        en: "The string rule. The distances from any point P of the curve to the two foci add up to the long axis, 2a.",
        he: "כלל החוט. סכום המרחקים מכל נקודה P על העקומה אל שני המוקדים שווה לציר הארוך, 2a.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    },
    {
      tex: "b = \\sqrt{a^2 - c^2}",
      text: {
        en: "Half the short axis, when each focus is a distance c from the centre. A string of 20 cm and pins 16 cm apart give a = 10, c = 8 and b = 6 cm.",
        he: "מחצית הציר הקצר, כשכל מוקד נמצא במרחק c מהמרכז. חוט של ⁦20 cm⁩ ונעצים במרחק ⁦16 cm⁩ נותנים ⁦a = 10⁩, ‏⁦c = 8⁩ ו־⁦b = 6 cm⁩.",
      },
    },
    {
      tex: "A = \\pi a b",
      text: {
        en: "The area. Take half of each axis, not the whole. For an ellipse 20 cm by 12 cm it is π × 10 × 6, about 188 cm². If a = b it becomes the area of a circle.",
        he: "השטח. קחו מחצית מכל ציר, לא את כולו. לאליפסה של ⁦20 cm⁩ על ⁦12 cm⁩ זה ⁦π × 10 × 6⁩, בערך ⁦188 cm²⁩. אם ⁦a = b⁩ מתקבל השטח של עיגול.",
      },
    },
    {
      tex: "P \\approx \\pi\\left[3(a+b) - \\sqrt{(3a+b)(a+3b)}\\right]",
      text: {
        en: "Ramanujan's approximation for the perimeter. It is always slightly short, by 0.42% at the very worst, when the ellipse is completely flat.",
        he: "הקירוב של רמנוג׳אן להיקף. הוא תמיד קצר במעט, ב־0.42% במקרה הגרוע ביותר, כשהאליפסה שטוחה לגמרי.",
      },
    },
    {
      tex: "P = 4a \\int_0^{\\pi/2} \\sqrt{1 - e^2 \\sin^2\\theta}\\; d\\theta",
      text: {
        en: "The exact perimeter, with e the eccentricity. The integral is the complete elliptic integral of the second kind. For a circle e = 0 and P = 2πa.",
        he: "ההיקף המדויק, כאשר e היא האקסצנטריות. האינטגרל הוא האינטגרל האליפטי השלם מהסוג השני. במעגל ⁦e = 0⁩ ו־⁦P = 2πa⁩.",
      },
    },
  ],
  table: {
    title: { en: "Perimeter of an ellipse, worked out", he: "היקף של אליפסה, מחושב" },
    intro: {
      en: "Find the row for your ellipse and multiply the second column by its full width. One 20 cm wide and 10 cm high has an outline of 20 × 2.422 = 48.4 cm. The last two columns show how far each approximation falls short. All the numbers are our own calculation.",
      he: "מצאו את השורה של האליפסה שלכם וכפלו את העמודה השנייה ברוחב המלא שלה. אליפסה ברוחב ⁦20 cm⁩ ובגובה ⁦10 cm⁩ היא בעלת היקף של ⁦20 × 2.422 = 48.4 cm⁩. שתי העמודות האחרונות מראות בכמה כל קירוב קצר מדי. את כל המספרים חישבנו בעצמנו.",
    },
    header: [
      { en: "Height ÷ width", he: "גובה ÷ רוחב" },
      { en: "Perimeter ÷ width", he: "היקף ÷ רוחב" },
      { en: "Share of the circle's perimeter", he: "חלק מהיקף המעגל" },
      { en: "Average radius, π(a + b)", he: "רדיוס ממוצע, ⁦π(a + b)⁩" },
      { en: "Ramanujan", he: "רמנוג׳אן" },
    ],
    rows: [
      [{ en: "1 (circle)", he: "1 (מעגל)" }, "3.142", "100%", "0", "0"],
      ["0.9", "2.987", "95.1%", "−0.07%", { en: "under 0.0001%", he: "פחות מ־0.0001%" }],
      ["0.75", "2.763", "87.9%", "−0.51%", { en: "under 0.0001%", he: "פחות מ־0.0001%" }],
      ["0.5", "2.422", "77.1%", "−2.7%", "−0.0003%"],
      ["0.25", "2.145", "68.3%", "−8.4%", "−0.011%"],
      ["0.1", "2.032", "64.7%", "−15%", "−0.084%"],
      [{ en: "0 (flat)", he: "0 (שטוחה)" }, "2", "63.7%", "−21%", "−0.42%"],
    ],
  },
  timeline: [
    {
      year: { en: "4th century BC", he: "המאה ה־4 לפנה״ס" },
      title: { en: "Curves cut from cones", he: "עקומות שנחתכו מחרוטים" },
      text: {
        en: "The Greek mathematician Menaechmus is credited with discovering the ellipse, parabola and hyperbola as slices of cones. His own writings on them are lost.",
        he: "למתמטיקאי היווני מנכמוס מייחסים את גילוי האליפסה, הפרבולה וההיפרבולה כפרוסות של חרוטים. הכתבים שלו עליהן אבדו.",
      },
    },
    {
      year: { en: "3rd century BC", he: "המאה ה־3 לפנה״ס" },
      title: { en: "Archimedes finds the area", he: "ארכימדס מוצא את השטח" },
      text: {
        en: "In *On Conoids and Spheroids* [[person:archimedes|Archimedes]] proves that an ellipse is to the circle drawn around it as its short axis is to its long axis.",
        he: "בחיבור *על קונואידים וספרואידים* [[person:archimedes|ארכימדס]] מוכיח שהיחס בין אליפסה למעגל שמצויר סביבה הוא כיחס בין הציר הקצר שלה לארוך.",
      },
    },
    {
      year: { en: "About 200 BC", he: "בערך 200 לפנה״ס" },
      title: { en: "The ellipse gets its name", he: "האליפסה מקבלת את שמה" },
      text: {
        en: "Apollonius of Perga writes the *Conics*. He probably introduced the name *ellipse*, from a Greek word for falling short: in his description of the curve, one rectangle falls short of another.",
        he: "אפולוניוס מפרגה כותב את *חתכי החרוט*. כנראה הוא שטבע את השם *אליפסה*, ממילה יוונית שפירושה חוסר: בתיאור שלו לעקומה, מלבן אחד קטן ממלבן אחר.",
      },
    },
    {
      year: { en: "6th century", he: "המאה ה־6" },
      title: { en: "A loop of string", he: "לולאה של חוט" },
      text: {
        en: "Anthemius of Tralles, one of the architects of Hagia Sophia, describes drawing an ellipse with a loop of string around the foci. He needs the shape for a mirror that keeps a sunbeam on one spot.",
        he: "אנתמיוס מטראלס, מאדריכלי האיה סופיה, מתאר ציור של אליפסה בעזרת לולאת חוט סביב המוקדים. הוא צריך את הצורה למראה שמחזיקה קרן שמש על נקודה אחת.",
      },
    },
    {
      year: "1609",
      title: { en: "The path of Mars", he: "המסלול של מאדים" },
      text: {
        en: "[[person:johannes-kepler|Kepler]] publishes his finding that Mars moves on an ellipse. The same year he gives a rough rule for the perimeter of one.",
        he: "[[person:johannes-kepler|קפלר]] מפרסם את הממצא שלו שמאדים נע על אליפסה. באותה שנה הוא נותן כלל מקורב להיקף של אליפסה.",
      },
    },
    {
      year: "1742",
      title: { en: "The perimeter as an endless sum", he: "ההיקף כסכום אינסופי" },
      text: {
        en: "The Scottish mathematician Colin Maclaurin publishes an infinite series for the perimeter. John Wallis and [[person:isaac-newton|Newton]] had already published series for lengths along the curve.",
        he: "המתמטיקאי הסקוטי קולין מקלורן מפרסם טור אינסופי להיקף. ג׳ון ואליס ו[[person:isaac-newton|ניוטון]] כבר פרסמו קודם טורים לאורכים לאורך העקומה.",
      },
    },
    {
      year: "1822",
      title: { en: "Two balls in a cone", he: "שני כדורים בחרוט" },
      text: {
        en: "Germinal Dandelin shows with two balls why a slice of a cone obeys the rule of the string. Adolphe Quetelet is sometimes given part of the credit.",
        he: "ז׳רמינל דנדלן מראה בעזרת שני כדורים למה פרוסה של חרוט מצייתת לכלל החוט. לפעמים מייחסים חלק מהקרדיט לאדולף קטלה.",
      },
    },
    {
      year: "1914",
      title: { en: "Ramanujan's approximations", he: "הקירובים של רמנוג׳אן" },
      text: {
        en: "Srinivasa Ramanujan publishes two short formulas for the perimeter. Of the second he says only that he found it “empirically”.",
        he: "סריניוואסה רמנוג׳אן מפרסם שתי נוסחאות קצרות להיקף. על השנייה הוא אומר רק שמצא אותה ״באופן אמפירי״.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an ellipse in simple words?", he: "מהי אליפסה במילים פשוטות?" },
      answer: {
        en: "A circle that has been stretched or squashed evenly in one direction. It is also the curve you get with two pins, a loose string and a pencil that keeps the string tight.",
        he: "מעגל שנמתח או נמעך באופן אחיד בכיוון אחד. זו גם העקומה שמתקבלת משני נעצים, חוט רפוי ועיפרון שמחזיק את החוט מתוח.",
      },
    },
    {
      question: { en: "How do you draw an ellipse with string?", he: "איך מציירים אליפסה עם חוט?" },
      answer: {
        en: "Use as much string between the pins as the ellipse is wide. Put the pins √(width² − height²) apart, pull the string tight with a pencil and go round. For 20 cm by 12 cm, the string is 20 cm and the pins are 16 cm apart.",
        he: "השתמשו בחוט שאורכו בין הנעצים כרוחב האליפסה. הציבו את הנעצים במרחק ששווה לשורש של ריבוע הרוחב פחות ריבוע הגובה, מתחו את החוט עם עיפרון והקיפו. ל־⁦20 cm⁩ על ⁦12 cm⁩ החוט הוא ⁦20 cm⁩ והמרחק בין הנעצים ⁦16 cm⁩.",
      },
    },
    {
      question: { en: "Is a circle an ellipse?", he: "האם מעגל הוא אליפסה?" },
      answer: {
        en: "Yes. It is the ellipse whose two axes are equal and whose two foci are the same point, the centre.",
        he: "כן. זו האליפסה ששני הצירים שלה שווים ושני המוקדים שלה הם אותה נקודה, המרכז.",
      },
    },
    {
      question: { en: "What is the difference between an ellipse and an oval?", he: "מה ההבדל בין אליפסה לסגלגל?" },
      answer: {
        en: "*Oval* is a loose word for any rounded, longish shape, such as an egg or a running track. An ellipse is one exact curve with an equation. Every ellipse can be called an oval, but few ovals are ellipses.",
        he: "*סגלגל* היא מילה כללית לכל צורה מעוגלת ומוארכת, כמו ביצה או מסלול ריצה. אליפסה היא עקומה מדויקת אחת, עם משוואה. כל אליפסה היא סגלגלה, אבל מעט צורות סגלגלות הן אליפסות.",
      },
    },
    {
      question: { en: "How do you calculate the perimeter of an ellipse?", he: "איך מחשבים היקף של אליפסה?" },
      answer: {
        en: "For a quick answer use π(a + b), where a and b are half the width and half the height. It is less than 1% short if the height is at least 0.7 of the width. For a precise answer use Ramanujan's formula above. There is no exact formula made of ordinary functions.",
        he: "לתשובה מהירה השתמשו ב־⁦π(a + b)⁩, כאשר a ו־b הם מחצית הרוחב ומחצית הגובה. היא קצרה בפחות מ־1% אם הגובה הוא לפחות 0.7 מהרוחב. לתשובה מדויקת השתמשו בנוסחה של רמנוג׳אן שלמעלה. אין נוסחה מדויקת שמורכבת מפונקציות רגילות.",
      },
    },
    {
      question: { en: "Why is it called an ellipse?", he: "למה היא נקראת אליפסה?" },
      answer: {
        en: "The word comes from the Greek for falling short. It refers to a comparison of two areas in the geometry of Apollonius, not to the curve falling short of a circle.",
        he: "המילה באה מיוונית ופירושה חוסר. היא מתייחסת להשוואה בין שני שטחים בגאומטריה של אפולוניוס, ולא לכך שחסר לעקומה משהו כדי להיות מעגל.",
      },
    },
  ],
  related: [
    "focus",
    "eccentricity",
    "semi-major-axis",
    "parabola",
    "elliptic-integral",
    "epicycle",
    "elliptical-polarization",
    "equatorial-bulge",
  ],
  links: [
    {
      url: "https://mathshistory.st-andrews.ac.uk/Curves/Ellipse/",
      label: {
        en: "The ellipse: equation, area, perimeter and history",
        he: "האליפסה: משוואה, שטח, היקף והיסטוריה",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathworld.wolfram.com/Ellipse.html",
      label: { en: "Properties of the ellipse and its exact perimeter", he: "תכונות האליפסה וההיקף המדויק שלה" },
      publisher: "MathWorld",
    },
    {
      url: "https://archive.org/download/worksofarchimede00arch/worksofarchimede00arch_djvu.txt",
      label: {
        en: "The works of Archimedes in English, with Proposition 4 on the area of an ellipse (T. L. Heath)",
        he: "כתבי ארכימדס באנגלית, עם משפט 4 על שטח האליפסה (ת׳ ל׳ הית׳)",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Apollonius.pdf",
      label: {
        en: "Apollonius, the older way of cutting cones and the name of the ellipse",
        he: "אפולוניוס, הדרך הישנה לחתוך חרוטים ושמה של האליפסה",
      },
      publisher: "Dictionary of Scientific Biography",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Anthemius.pdf",
      label: { en: "Anthemius of Tralles and the loop of string", he: "אנתמיוס מטראלס ולולאת החוט" },
      publisher: "Dictionary of Scientific Biography",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Menaechmus/",
      label: { en: "Menaechmus and the discovery of the conic sections", he: "מנכמוס וגילוי חתכי החרוט" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Dandelin/",
      label: { en: "Germinal Dandelin and his theorem on the cone", he: "ז׳רמינל דנדלן והמשפט שלו על החרוט" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Dandelin_spheres",
      label: { en: "The two balls in a cone, with the proof", he: "שני הכדורים בחרוט, עם ההוכחה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.numericana.com/answer/ellipse.htm",
      label: {
        en: "Formulas for the perimeter from Kepler to Ramanujan, with their errors",
        he: "נוסחאות להיקף מקפלר עד רמנוג׳אן, עם השגיאות שלהן",
      },
      publisher: "Numericana",
    },
    {
      url: "https://arxiv.org/pdf/math.CA/0506384",
      label: {
        en: "Ramanujan's perimeter of an ellipse (Mark Villarino)",
        he: "ההיקף של רמנוג׳אן לאליפסה (מארק ויארינו)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Elliptic_functions/",
      label: {
        en: "How elliptic integrals began with the length of the ellipse",
        he: "איך האינטגרלים האליפטיים התחילו מאורך האליפסה",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
      label: {
        en: "Earth fact sheet, with the size of the Earth and its orbit",
        he: "דף נתונים על כדור הארץ, עם גודלו ומסלולו",
      },
      publisher: "NASA",
    },
    {
      url: "https://www.griffinmsi.org/exhibits/whispering-gallery",
      label: { en: "The ellipsoid whispering gallery in Chicago", he: "גלריית הלחישה האליפסואידית בשיקגו" },
      publisher: "Griffin Museum of Science and Industry",
    },
    {
      url: "https://sites.ualberta.ca/~ameldrum/science/science3a.html",
      label: {
        en: "How sound follows the wall at St Paul's Cathedral",
        he: "איך הקול עוקב אחרי הקיר בקתדרלת סנט פול",
      },
      publisher: "University of Alberta",
    },
  ],
};
