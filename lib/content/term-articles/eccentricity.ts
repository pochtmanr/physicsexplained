import type { TermArticle } from "./types";

export const eccentricity: TermArticle = {
  seo: {
    title: {
      en: "Eccentricity of an Orbit: Meaning, Formula, Planet Values",
      he: "אקסצנטריות של מסלול: משמעות, נוסחה וערכים לכוכבי הלכת",
    },
    description: {
      en: "Eccentricity says how far an orbit is from a circle. See what 0, 0.0167, 1 and more look like, with planet values, and why it is not behind the seasons.",
      he: "האקסצנטריות אומרת כמה מסלול רחוק ממעגל. ראו איך נראים 0, ‏0.0167, 1 ויותר, עם ערכים לכוכבי הלכת, ולמה היא לא הסיבה לעונות השנה.",
    },
  },
  definition: [
    {
      en: "Eccentricity is a number, written $e$, that tells you the shape of an orbit. A circle has $e = 0$. Between 0 and 1 the orbit is an [[term:ellipse|ellipse]], and the larger the number, the farther the Sun sits from the middle. At 1 the path no longer closes, and the body never comes back.",
      he: "אקסצנטריות היא מספר, שמסומן ב־$e$, שאומר מהי צורת המסלול. למעגל יש $e = 0$. בין 0 ל־1 המסלול הוא [[term:ellipse|אליפסה]], וככל שהמספר גדול יותר, השמש רחוקה יותר מהאמצע. ב־1 המסלול כבר לא נסגר, והגוף לא חוזר לעולם.",
    },
    {
      en: "It has no unit, because it compares two lengths: the distance from the centre of the orbit to the Sun, divided by half the orbit's longest width. For the Earth that is 2.5 million km out of 149.6 million km, so $e = 0.0167$. The size of the orbit is a separate number, the [[term:semi-major-axis|semi-major axis]].",
      he: "אין לה יחידה, כי היא משווה בין שני אורכים: המרחק ממרכז המסלול אל השמש, חלקי מחצית הרוחב הגדול ביותר של המסלול. בכדור הארץ אלה 2.5 מיליון ק״מ מתוך 149.6 מיליון ק״מ, ולכן $e = 0.0167$. גודל המסלול הוא מספר נפרד, [[term:semi-major-axis|חצי הציר הגדול]].",
    },
    {
      en: "Small values fool the eye. The figure keeps the length of the orbit fixed and lets you change only $e$. Choose the Earth: the orbit lies exactly on the dashed circle, yet the Sun has already left the cross that marks the centre.",
      he: "ערכים קטנים מטעים את העין. באיור אורך המסלול קבוע, ואתם משנים רק את $e$. בחרו בכדור הארץ: המסלול מונח בדיוק על המעגל המקווקו, ובכל זאת השמש כבר עזבה את הצלב שמסמן את המרכז.",
    },
    {
      scene: "EccentricitySlider",
      caption: {
        en: "The Sun moves off centre long before the orbit looks squashed. At e = 0.2, close to Mercury's value, the Sun is 20% of the way to the edge, but the orbit is only 2% narrower than a circle. In the graph the gold line climbs steadily from the start, while the cyan one stays near 100% and then plunges.",
        he: "השמש זזה מהמרכז הרבה לפני שהמסלול נראה פחוס. ב־⁦e = 0.2⁩, קרוב לערך של כוכב חמה, השמש נמצאת 20% מהדרך אל הקצה, אבל המסלול צר ממעגל ב־2% בלבד. בגרף הקו הזהוב עולה בקצב קבוע מההתחלה, והקו התכלת נשאר קרוב ל־100% ואז צונח.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why a small eccentricity is so hard to see", he: "למה כל כך קשה לראות אקסצנטריות קטנה" },
      blocks: [
        {
          en: "Draw the Earth's orbit 20 cm long. The Sun belongs 1.7 mm from the centre, which you can see. The width should be 0.03 mm less than the length, which is thinner than the pencil line. The reason is in the formula $b/a = \\sqrt{1 - e^2}$. The flattening depends on the square of $e$, and the square of a small number is tiny.",
          he: "ציירו את המסלול של כדור הארץ באורך ⁦20 cm⁩. מקומה של השמש הוא ⁦1.7 mm⁩ מהמרכז, ואת זה אפשר לראות. הרוחב צריך להיות קטן מהאורך ב־⁦0.03 mm⁩, פחות מעובי הקו של העיפרון. הסיבה נמצאת בנוסחה $b/a = \\sqrt{1 - e^2}$. הפחיסות תלויה בריבוע של $e$, והריבוע של מספר קטן הוא זעיר.",
        },
        {
          en: "So the long thin ovals in many drawings of the Earth's orbit are exaggerated, or show a circle seen at a slant. If you remember one thing about a nearly round orbit, let it be that the Sun is off centre, not that the path is oval. The exact spot where the Sun sits is called the [[term:focus|focus]].",
          he: "הסגלגלים הארוכים והצרים ברבים מהציורים של מסלול כדור הארץ הם אפוא מוגזמים, או מראים מעגל שרואים באלכסון. אם תזכרו דבר אחד על מסלול כמעט עגול, שיהיה זה שהשמש לא במרכז, ולא שהמסלול סגלגל. הנקודה המדויקת שבה נמצאת השמש נקראת [[term:focus|מוקד]].",
        },
        {
          en: "This is also why the true shape was found so late. [[person:johannes-kepler|Kepler]] worked on Mars, where $e$ is 0.093. Its orbit is less than half a percent narrower than it is long. An off-centre circle comes very close, and it took observations as good as [[person:tycho-brahe|Tycho Brahe]]'s to show that it was not quite right.",
          he: "זו גם הסיבה שהצורה האמיתית התגלתה כל כך מאוחר. [[person:johannes-kepler|קפלר]] עבד על מאדים, ששם $e$ הוא 0.093. הרוחב של המסלול הזה קטן מאורכו בפחות מחצי אחוז. מעגל שמרכזו מוסט מתקרב אליו מאוד, ונדרשו תצפיות טובות כמו אלה של [[person:tycho-brahe|טיכו ברהה]] כדי להראות שהוא לא לגמרי נכון.",
        },
      ],
    },
    {
      title: { en: "From circle to hyperbola", he: "ממעגל להיפרבולה" },
      blocks: [
        {
          en: "Imagine many bodies that pass the Sun at the same nearest distance but at different speeds. The speed there decides the eccentricity. At one particular speed the path is a circle. A faster body swings farther out before it returns, on an ellipse with a larger $e$.",
          he: "דמיינו גופים רבים שחולפים ליד השמש באותו מרחק קרוב ביותר, אבל במהירויות שונות. המהירות שם קובעת את האקסצנטריות. במהירות מסוימת אחת המסלול הוא מעגל. גוף מהיר יותר מתרחק יותר לפני שהוא חוזר, על אליפסה עם $e$ גדול יותר.",
        },
        {
          en: "At about 1.41 times the circular speed, the square root of 2, the far end has moved off to infinity. This is [[term:escape-velocity|escape velocity]], and the path is a parabola with $e$ exactly 1. Anything faster follows a hyperbola, with $e$ above 1. It bends round the Sun once and leaves with speed to spare.",
          he: "במהירות גדולה פי 1.41 בערך מהמהירות המעגלית, השורש הריבועי של 2, הקצה הרחוק כבר ברח לאינסוף. זו [[term:escape-velocity|מהירות המילוט]], והמסלול הוא פרבולה עם $e$ ששווה בדיוק ל־1. כל גוף מהיר יותר נע על היפרבולה, עם $e$ גדול מ־1. הוא מתעקל סביב השמש פעם אחת ועוזב עם מהירות עודפת.",
        },
        {
          scene: "EccentricityConicsScene",
          caption: {
            en: "One nearest distance, four kinds of path. Below e = 1 the path closes, and the farthest point runs away as e approaches 1. The dashed parabola is the border. Beyond it the path is open and straightens as e grows. The arrow shows the speed needed at the nearest point.",
            he: "מרחק קרוב אחד, ארבעה סוגי מסלולים. מתחת ל־⁦e = 1⁩ המסלול נסגר, והנקודה הרחוקה בורחת ככל ש־e מתקרב ל־1. הפרבולה המקווקוות היא הגבול. מעבר לה המסלול פתוח, והוא מתיישר ככל ש־e גדל. החץ מראה את המהירות הדרושה בנקודה הקרובה.",
          },
        },
        {
          en: "A real path is never exactly a parabola or exactly a circle, because that would take one perfect value of the speed. The parabola is still useful. Near the Sun, a comet with $e = 0.97$ moves almost as if $e$ were 1, and early comet orbits were worked out that way.",
          he: "מסלול אמיתי אף פעם איננו בדיוק פרבולה או בדיוק מעגל, כי לשם כך נדרש ערך מושלם אחד של המהירות. ועדיין הפרבולה שימושית. קרוב לשמש, שביט עם $e = 0.97$ נע כמעט כאילו $e$ הוא 1, וכך חושבו המסלולים הראשונים של שביטים.",
        },
        {
          en: "It is often said that an ellipse turns into a parabola when you squash it enough. That is true only if the nearest distance stays the same. If you keep the length the same instead, as in the first figure, an ellipse with $e$ close to 1 shrinks to a thin needle.",
          he: "לא פעם אומרים שאליפסה הופכת לפרבולה כשפוחסים אותה מספיק. זה נכון רק אם המרחק הקרוב ביותר נשאר קבוע. אם במקום זה האורך נשאר קבוע, כמו באיור הראשון, אליפסה עם $e$ קרוב ל־1 מצטמצמת למחט דקה.",
        },
      ],
    },
    {
      title: { en: "What it does to distance, sunlight and speed", he: "מה היא עושה למרחק, לאור השמש ולמהירות" },
      blocks: [
        {
          en: "The nearest distance is $a(1-e)$ and the farthest is $a(1+e)$, where $a$ is the semi-major axis. So $e$ is the swing in distance, as a share of the average of those two. The Earth comes 1.67% closer than $a$ and goes 1.67% farther.",
          he: "המרחק הקרוב ביותר הוא $a(1-e)$ והרחוק ביותר הוא $a(1+e)$, כאשר $a$ הוא חצי הציר הגדול. לכן $e$ הוא השינוי במרחק לכל צד, כחלק מהממוצע של השניים. כדור הארץ מתקרב עד 1.67% פחות מ־$a$ ומתרחק עד 1.67% יותר.",
        },
        {
          en: "Sunlight swings about twice as much, because it follows the [[term:inverse-square-law|inverse-square law]]. At its nearest the Earth gets about 7% more than at its farthest. For Mars the difference is about 45%. Mercury, with the most eccentric orbit of the eight planets, gets 2.3 times as much.",
          he: "אור השמש משתנה בערך פי שניים מזה, כי הוא מציית ל[[term:inverse-square-law|חוק הריבוע ההפוך]]. בנקודה הקרובה כדור הארץ מקבל כ־7% יותר מאשר ברחוקה. במאדים ההבדל הוא כ־45%. כוכב חמה, שמסלולו הוא האקסצנטרי ביותר מבין שמונת כוכבי הלכת, מקבל פי 2.3.",
        },
        {
          en: "The speed changes too. A planet moves fastest at its nearest point and slowest at its farthest, because its [[term:angular-momentum|angular momentum]] stays the same. The Earth goes from 30.3 to 29.3 km/s, Mercury from 59.0 to 38.9 km/s. So a planet hurries through the bright part of its year. [[/classical-mechanics/kepler|The topic on Kepler's laws]] shows the rule behind this.",
          he: "גם המהירות משתנה. כוכב לכת נע הכי מהר בנקודה הקרובה והכי לאט ברחוקה, כי [[term:angular-momentum|התנע הזוויתי]] שלו נשמר. כדור הארץ עובר מ־⁦30.3⁩ ל־⁦29.3 km/s⁩, וכוכב חמה מ־⁦59.0⁩ ל־⁦38.9 km/s⁩. כוכב לכת ממהר אפוא בחלק המואר של השנה שלו. [[/classical-mechanics/kepler|הנושא על חוקי קפלר]] מראה את הכלל שמאחורי זה.",
        },
        {
          scene: "EccentricitySunlightScene",
          caption: {
            en: "Sunlight and speed through one orbit. The trip starts at the farthest point, so the peak in the middle is the nearest. For the Earth both lines are almost flat. For Mercury the sunlight runs from 69% to 158% of what a circular orbit would get. The larger e is, the taller and narrower the peak.",
            he: "אור השמש והמהירות לאורך הקפה אחת. המסע מתחיל בנקודה הרחוקה, ולכן השיא באמצע הוא הנקודה הקרובה. בכדור הארץ שני הקווים כמעט שטוחים. בכוכב חמה האור נע בין 69% ל־158% ממה שהיה מתקבל במסלול מעגלי. ככל ש־e גדול יותר, השיא גבוה וצר יותר.",
          },
        },
        {
          en: "Add up the whole year, and the bright part wins by a little: the average sunlight is larger than on a circle with the same $a$ by the factor $1/\\sqrt{1-e^2}$. For the Earth that is an extra 0.014%.",
          he: "בסיכום על פני שנה שלמה החלק המואר מנצח במעט: האור הממוצע גדול מאשר במעגל עם אותו $a$ פי $1/\\sqrt{1-e^2}$. בכדור הארץ זו תוספת של 0.014%.",
        },
      ],
    },
    {
      title: { en: "Why it does not cause the seasons", he: "למה היא לא גורמת לעונות השנה" },
      blocks: [
        {
          en: "The Earth is nearest the Sun at the beginning of January, in the middle of the northern winter, and farthest away in early July. If distance made the seasons, the whole planet would have summer in January. Instead, the two hemispheres always have opposite seasons.",
          he: "כדור הארץ קרוב ביותר לשמש בתחילת ינואר, באמצע החורף הצפוני, ורחוק ביותר ממנה בתחילת יולי. אילו המרחק היה יוצר את העונות, בכל כדור הארץ היה קיץ בינואר. אבל בשני חצאי הכדור העונות תמיד הפוכות.",
        },
        {
          en: "The cause is the [[term:obliquity|tilt of the axis]], 23.4°. The half that leans towards the Sun gets higher Sun and longer days, and half a year later it is the other half's turn. Next to that, a 7% change in sunlight is a small effect.",
          he: "הסיבה היא [[term:obliquity|נטיית הציר]], 23.4°. בחצי הכדור שנוטה אל השמש היא גבוהה יותר והימים ארוכים יותר, וכעבור חצי שנה מגיע תורו של החצי השני. לעומת זאת, שינוי של 7% באור השמש הוא השפעה קטנה.",
        },
        {
          en: "Eccentricity does leave a mark on the calendar. The Earth moves more slowly in July, so the northern summer is about four and a half days longer than the northern winter. On Mars the effect is hard to miss: the northern spring lasts 194 Martian days and the autumn only 142.",
          he: "האקסצנטריות בכל זאת משאירה סימן בלוח השנה. ביולי כדור הארץ נע לאט יותר, ולכן הקיץ הצפוני ארוך מהחורף הצפוני בכארבעה ימים וחצי. במאדים קשה לפספס את זה: האביב הצפוני נמשך 194 ימים מאדימיים, והסתיו רק 142.",
        },
        {
          en: "The number itself also changes. The pull of Jupiter and Saturn takes the Earth's eccentricity from almost zero to about three times today's value and back, over roughly 100,000 years. This is one of the [[term:milankovitch-cycles|Milankovitch cycles]], which help to set the rhythm of the ice ages.",
          he: "גם המספר עצמו משתנה. המשיכה של צדק ושבתאי מעבירה את האקסצנטריות של כדור הארץ מכמעט אפס עד פי שלושה בערך מהערך של היום ובחזרה, במשך כ־100,000 שנה. זה אחד מ[[term:milankovitch-cycles|מחזורי מילנקוביץ׳]], שעוזרים לקבוע את הקצב של עידני הקרח.",
        },
      ],
    },
    {
      title: { en: "A word older than the ellipse", he: "מילה עתיקה מהאליפסה" },
      blocks: [
        {
          en: "*Eccentric* comes from the Greek for *out of the centre*. Ancient astronomers knew that the seasons have unequal lengths, and [[person:hipparchus|Hipparchus]] explained it by letting the Sun go round a circle at a steady speed with the Earth a little to one side. From the lengths of spring and summer he found an offset of 1/24 of the radius.",
          he: "המילה *אקסצנטרי* באה מיוונית ופירושה *מחוץ למרכז*. האסטרונומים הקדמונים ידעו שאורכי העונות אינם שווים, ו[[person:hipparchus|היפרכוס]] הסביר זאת כך: השמש סובבת על מעגל במהירות קבועה, וכדור הארץ נמצא מעט הצידה. מאורכי האביב והקיץ הוא מצא היסט של 1/24 מהרדיוס.",
        },
        {
          en: "That is 0.042, about two and a half times the modern 0.0167. Much of the difference is in the model. A real planet changes speed as well as distance, and a circle travelled at a steady speed must be shifted twice as far to imitate both. Kepler saw this and cut the Earth's offset in half.",
          he: "זה 0.042, פי שניים וחצי בערך מהערך המודרני, 0.0167. חלק גדול מההבדל טמון במודל. אצל כוכב לכת אמיתי משתנה לא רק המרחק אלא גם המהירות, וכדי שמעגל במהירות קבועה יחקה את שניהם צריך להסיט אותו פי שניים. קפלר הבין זאת וחתך את ההיסט של כדור הארץ בחצי.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "e = \\frac{c}{a} = \\sqrt{1 - \\frac{b^{2}}{a^{2}}}",
      text: {
        en: "For an ellipse: c is the distance from the centre to the Sun, a half the longest width and b half the shortest. With b = a the orbit is a circle and e = 0.",
        he: "באליפסה: c הוא המרחק מהמרכז אל השמש, a הוא מחצית הרוחב הגדול ביותר ו־b מחצית הקטן ביותר. כאשר ⁦b = a⁩ המסלול הוא מעגל ו־⁦e = 0⁩.",
      },
    },
    {
      tex: "e = \\frac{r_{\\max} - r_{\\min}}{r_{\\max} + r_{\\min}}",
      text: {
        en: "From the farthest and nearest distances. For the Earth, 152.1 and 147.1 million km give 5.0 / 299.2 = 0.0167.",
        he: "מתוך המרחק הרחוק והמרחק הקרוב. בכדור הארץ, 152.1 ו־147.1 מיליון ק״מ נותנים ⁦5.0 / 299.2 = 0.0167⁩.",
      },
    },
    {
      tex: "r_{\\min} = a(1 - e), \\qquad r_{\\max} = a(1 + e)",
      text: {
        en: "The other way round: the nearest and farthest distances from the size and the eccentricity. The second one holds only while e is below 1.",
        he: "ובכיוון ההפוך: המרחק הקרוב והמרחק הרחוק מתוך הגודל והאקסצנטריות. הנוסחה השנייה נכונה רק כל עוד e קטן מ־1.",
      },
    },
    {
      tex: "r(\\theta) = \\frac{r_{\\min}\\,(1 + e)}{1 + e\\cos\\theta}",
      text: {
        en: "Distance from the Sun at angle θ from the nearest point. One formula covers the circle, the ellipse, the parabola and the hyperbola.",
        he: "המרחק מהשמש בזווית θ מהנקודה הקרובה. נוסחה אחת למעגל, לאליפסה, לפרבולה ולהיפרבולה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    },
    {
      tex: "\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{1 + e}{1 - e}\\right)^{2}, \\qquad \\frac{v_{\\max}}{v_{\\min}} = \\frac{1 + e}{1 - e}",
      text: {
        en: "Strongest over weakest sunlight, and fastest over slowest speed, in one orbit. For Mercury, with e = 0.2056, they are 2.30 and 1.52.",
        he: "היחס בין האור החזק לחלש, ובין המהירות הגבוהה לנמוכה, בהקפה אחת. בכוכב חמה, עם ⁦e = 0.2056⁩, הם 2.30 ו־1.52.",
      },
    },
    {
      tex: "v_{\\text{nearest}} = v_{\\text{circle}}\\,\\sqrt{1 + e}",
      text: {
        en: "Speed at the nearest point, compared with a circular orbit at that distance. At e = 1 the factor is the square root of 2, which is escape speed.",
        he: "המהירות בנקודה הקרובה, לעומת מסלול מעגלי באותו מרחק. ב־⁦e = 1⁩ הגורם הוא השורש הריבועי של 2, וזו מהירות המילוט.",
      },
    },
  ],
  table: {
    title: { en: "Eccentricity of planets, the Moon and comets", he: "אקסצנטריות של כוכבי לכת, הירח ושביטים" },
    intro: {
      en: "Distances are from the Sun, and for the Moon from the Earth. The last column is the width of the orbit divided by its length, calculated from e. The last three rows are visitors from outside the solar system, on open paths.",
      he: "המרחקים הם מהשמש, ובירח מכדור הארץ. העמודה האחרונה היא רוחב המסלול חלקי אורכו, מחושב מ־e. שלוש השורות האחרונות הן אורחים מחוץ למערכת השמש, במסלולים פתוחים.",
    },
    header: [
      { en: "Body", he: "גוף" },
      { en: "Eccentricity", he: "אקסצנטריות" },
      { en: "Nearest (million km)", he: "הקרוב ביותר (מיליון ק״מ)" },
      { en: "Farthest (million km)", he: "הרחוק ביותר (מיליון ק״מ)" },
      { en: "Width ÷ length", he: "רוחב ÷ אורך" },
    ],
    rows: [
      [{ en: "Venus", he: "נוגה" }, "0.0068", "107.5", "108.9", "0.99998"],
      [{ en: "Earth", he: "כדור הארץ" }, "0.0167", "147.1", "152.1", "0.99986"],
      [{ en: "The Moon", he: "הירח" }, "0.0549", "0.363", "0.406", "0.9985"],
      [{ en: "Mars", he: "מאדים" }, "0.0935", "206.7", "249.3", "0.9956"],
      [{ en: "Mercury", he: "כוכב חמה" }, "0.2056", "46.0", "69.8", "0.979"],
      [{ en: "Pluto", he: "פלוטו" }, "0.249", "4437", "7376", "0.969"],
      [{ en: "Halley's comet", he: "השביט של האלי" }, "0.968", "86", "5280", "0.25"],
      [{ en: "ʻOumuamua", he: "אומואמואה" }, "1.20", "38", { en: "does not return", he: "לא חוזר" }, "–"],
      [{ en: "Comet Borisov", he: "השביט בוריסוב" }, "3.36", "300", { en: "does not return", he: "לא חוזר" }, "–"],
      [{ en: "Comet 3I/ATLAS", he: "השביט ⁦3I/ATLAS⁩" }, "6.12", "202", { en: "does not return", he: "לא חוזר" }, "–"],
    ],
  },
  timeline: [
    {
      year: { en: "2nd century BC", he: "המאה ה־2 לפנה״ס" },
      title: { en: "Hipparchus moves the Earth off centre", he: "היפרכוס מזיז את כדור הארץ מהמרכז" },
      text: {
        en: "From a spring of 94½ days and a summer of 92½ days, [[person:hipparchus|Hipparchus]] works out that the Earth lies 1/24 of the radius from the centre of the Sun's circle.",
        he: "מאביב של 94½ ימים ומקיץ של 92½ ימים [[person:hipparchus|היפרכוס]] מחשב שכדור הארץ נמצא 1/24 מהרדיוס ממרכז המעגל של השמש.",
      },
    },
    {
      year: { en: "4th century", he: "המאה ה־4" },
      title: { en: "Pappus: one ratio, three curves", he: "פאפוס: יחס אחד, שלוש עקומות" },
      text: {
        en: "Pappus of Alexandria proves that the ratio of the distances to a point and to a line fixes the curve: below 1 an ellipse, at 1 a parabola, above 1 a hyperbola. Today that ratio is called the eccentricity.",
        he: "פאפוס מאלכסנדריה מוכיח שהיחס בין המרחק מנקודה למרחק מישר קובע את העקומה: מתחת ל־1 אליפסה, ב־1 פרבולה, מעל 1 היפרבולה. היום היחס הזה נקרא אקסצנטריות.",
      },
    },
    {
      year: "1609",
      title: { en: "Kepler's ellipse", he: "האליפסה של קפלר" },
      text: {
        en: "In *Astronomia nova* [[person:johannes-kepler|Johannes Kepler]] gives Mars an elliptical orbit. The eccentricity now describes the shape of the path and the place of the Sun at once.",
        he: "ב־*Astronomia nova* [[person:johannes-kepler|יוהנס קפלר]] נותן למאדים מסלול אליפטי. מעכשיו האקסצנטריות מתארת בבת אחת את צורת המסלול ואת מקומה של השמש.",
      },
    },
    {
      year: "1676",
      title: { en: "Halley on finding eccentricities", he: "האלי על מציאת אקסצנטריות" },
      text: {
        en: "The *Philosophical Transactions* prints a paper by Edmond Halley on a direct way to find the aphelia, eccentricities and proportions of the planets' orbits.",
        he: "כתב העת *Philosophical Transactions* מדפיס מאמר של אדמונד האלי על דרך ישירה למצוא את הנקודות הרחוקות, את האקסצנטריות ואת היחסים של מסלולי כוכבי הלכת.",
      },
    },
    {
      year: "1705",
      title: { en: "A comet that should come back", he: "שביט שאמור לחזור" },
      text: {
        en: "Halley publishes parabolic orbits for two dozen comets. Those of 1531, 1607 and 1682 are so alike that he takes them for one comet on a closed path and expects it again in 1758.",
        he: "האלי מפרסם מסלולים פרבוליים ל־24 שביטים. אלה של 1531, 1607 ו־1682 דומים כל כך, שהוא מסיק שזה שביט אחד במסלול סגור ומצפה לו שוב ב־1758.",
      },
    },
    {
      year: "2017",
      title: { en: "The first visitor from another star", he: "האורח הראשון מכוכב אחר" },
      text: {
        en: "ʻOumuamua is discovered on 19 October. Its eccentricity of 1.20 shows that it is not bound to the Sun.",
        he: "אומואמואה מתגלה ב־19 באוקטובר. האקסצנטריות שלו, 1.20, מראה שהוא לא קשור לשמש.",
      },
    },
    {
      year: "2019",
      title: { en: "An interstellar comet", he: "שביט בין־כוכבי" },
      text: {
        en: "The amateur astronomer Gennady Borisov finds the second one on 30 August, a comet with an eccentricity of 3.36.",
        he: "האסטרונום החובב גנאדי בוריסוב מוצא ב־30 באוגוסט את השני, שביט עם אקסצנטריות של 3.36.",
      },
    },
    {
      year: "2025",
      title: { en: "The highest value yet", he: "הערך הגבוה ביותר עד כה" },
      text: {
        en: "The third, 3I/ATLAS, is reported on 1 July by a survey telescope in Chile. With an eccentricity of 6.12, its path past the Sun is the straightest of the three.",
        he: "על השלישי, ⁦3I/ATLAS⁩, מדווח ב־1 ביולי טלסקופ סקר בצ׳ילה. עם אקסצנטריות של 6.12, המסלול שלו ליד השמש הוא הישר ביותר מבין השלושה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does the eccentricity of an orbit tell you?", he: "מה אומרת האקסצנטריות של מסלול?" },
      answer: {
        en: "How far the orbit is from a circle, and so how much the distance to the Sun changes on the way round. It says nothing about the size of the orbit.",
        he: "כמה המסלול רחוק ממעגל, ולכן גם כמה המרחק מהשמש משתנה לאורך ההקפה. היא לא אומרת דבר על גודל המסלול.",
      },
    },
    {
      question: { en: "What does an eccentricity of 0 mean? And of 1?", he: "מה פירוש אקסצנטריות 0? ומה פירוש 1?" },
      answer: {
        en: "At 0 the orbit is a perfect circle with the Sun in the middle. At 1 it is a parabola: the body has just enough speed to escape, and does not return.",
        he: "ב־0 המסלול הוא מעגל מושלם והשמש באמצע. ב־1 הוא פרבולה: לגוף יש בדיוק המהירות הדרושה כדי להימלט, והוא לא חוזר.",
      },
    },
    {
      question: { en: "Can eccentricity be greater than 1?", he: "האם האקסצנטריות יכולה להיות גדולה מ־1?" },
      answer: {
        en: "Yes. The path is then a hyperbola, which is open. ʻOumuamua passed the Sun with an eccentricity of 1.20 and comet 3I/ATLAS with 6.12. An ellipse always has a value below 1.",
        he: "כן. אז המסלול הוא היפרבולה, שהיא פתוחה. אומואמואה חלף ליד השמש עם אקסצנטריות של 1.20, והשביט ⁦3I/ATLAS⁩ עם 6.12. לאליפסה יש תמיד ערך קטן מ־1.",
      },
    },
    {
      question: { en: "What is the eccentricity of the Earth's orbit?", he: "מהי האקסצנטריות של מסלול כדור הארץ?" },
      answer: {
        en: "About 0.0167. The distance to the Sun runs from 147.1 million km in early January to 152.1 million km in early July. Drawn to scale, the orbit cannot be told from a circle.",
        he: "בערך 0.0167. המרחק מהשמש נע בין 147.1 מיליון ק״מ בתחילת ינואר ל־152.1 מיליון ק״מ בתחילת יולי. בציור בקנה מידה אי אפשר להבדיל בין המסלול למעגל.",
      },
    },
    {
      question: { en: "Does the Earth's eccentricity cause the seasons?", he: "האם האקסצנטריות של כדור הארץ גורמת לעונות?" },
      answer: {
        en: "No. The tilt of the Earth's axis does. The Earth is nearest the Sun in January, when the northern half has winter. Eccentricity only makes the seasons slightly unequal in length.",
        he: "לא. נטיית הציר של כדור הארץ היא הגורמת להן. כדור הארץ קרוב ביותר לשמש בינואר, כשבחצי הצפוני חורף. האקסצנטריות רק גורמת לכך שאורכי העונות שונים מעט זה מזה.",
      },
    },
    {
      question: { en: "Which planet has the most eccentric orbit?", he: "לאיזה כוכב לכת יש המסלול האקסצנטרי ביותר?" },
      answer: {
        en: "Mercury, with 0.2056. Venus has the least eccentric, with 0.0068. Pluto, a dwarf planet, has about 0.25.",
        he: "לכוכב חמה, עם 0.2056. המסלול הכי פחות אקסצנטרי הוא של נוגה, עם 0.0068. לפלוטו, שהוא כוכב לכת ננסי, יש בערך 0.25.",
      },
    },
  ],
  related: [
    "ellipse",
    "focus",
    "semi-major-axis",
    "escape-velocity",
    "vis-viva",
    "milankovitch-cycles",
    "obliquity",
    "parabola",
  ],
  links: [
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
      label: {
        en: "Planetary fact sheets: eccentricity, distances and speeds",
        he: "דפי נתונים על כוכבי הלכת: אקסצנטריות, מרחקים ומהירויות",
      },
      publisher: "NASA",
    },
    {
      url: "https://ssd-api.jpl.nasa.gov/sbdb.api?sstr=1P",
      label: {
        en: "Orbit of Halley's comet in the Small-Body Database (1I, 2I and 3I give the interstellar objects)",
        he: "המסלול של השביט של האלי במאגר הגופים הקטנים (⁦1I⁩, ⁦2I⁩ ו־⁦3I⁩ נותנים את הגופים הבין־כוכביים)",
      },
      publisher: "NASA JPL",
    },
    {
      url: "https://science.nasa.gov/science-research/earth-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/",
      label: {
        en: "Orbital cycles, sunlight and the length of the seasons",
        he: "מחזורי המסלול, אור השמש ואורך העונות",
      },
      publisher: "NASA",
    },
    {
      url: "https://aa.usno.navy.mil/faq/seasons_orbit",
      label: { en: "The seasons and the Earth's orbit", he: "עונות השנה ומסלול כדור הארץ" },
      publisher: "US Naval Observatory",
    },
    {
      url: "https://spaceplace.nasa.gov/seasons/en/",
      label: { en: "What causes the seasons?", he: "מה גורם לעונות השנה?" },
      publisher: "NASA",
    },
    {
      url: "https://science.nasa.gov/helio-and-you-seasons-on-earth-mars-and-beyond/",
      label: { en: "Seasons on the Earth, Mars and beyond", he: "עונות בכדור הארץ, במאדים ומעבר להם" },
      publisher: "NASA",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Hipparchus.pdf",
      label: { en: "Hipparchus, with his model of the Sun's motion", he: "היפרכוס, עם המודל שלו לתנועת השמש" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Apollonius.pdf",
      label: {
        en: "Apollonius and the conic sections, with Pappus's proof",
        he: "אפולוניוס וחתכי החרוט, עם ההוכחה של פאפוס",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/e/",
      label: {
        en: "Earliest known uses of mathematical words: eccentricity",
        he: "השימושים המוקדמים הידועים במונחים מתמטיים: אקסצנטריות",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://farside.ph.utexas.edu/books/Syntaxis/Almagest/node5.html",
      label: {
        en: "Kepler's changes to the model of the Sun and Mars (Richard Fitzpatrick)",
        he: "השינויים של קפלר במודל של השמש ומאדים (ריצ׳רד פיצפטריק)",
      },
      publisher: "University of Texas at Austin",
    },
    {
      url: "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/17F556637EA6A31497AC7E2EE093954B/S0252921100084074a.pdf/the-dynamical-history-of-comet-halley.pdf",
      label: { en: "The dynamical history of comet Halley", he: "ההיסטוריה של תנועת השביט של האלי" },
      publisher: "Cambridge University Press",
    },
    {
      url: "https://science.nasa.gov/solar-system/comets/oumuamua/",
      label: { en: "ʻOumuamua", he: "אומואמואה" },
      publisher: "NASA",
    },
    {
      url: "https://science.nasa.gov/solar-system/comets/2i-borisov/",
      label: { en: "Comet 2I/Borisov", he: "השביט ⁦2I/Borisov⁩" },
      publisher: "NASA",
    },
    {
      url: "https://science.nasa.gov/solar-system/comets/3i-atlas/",
      label: { en: "Comet 3I/ATLAS", he: "השביט ⁦3I/ATLAS⁩" },
      publisher: "NASA",
    },
  ],
};
