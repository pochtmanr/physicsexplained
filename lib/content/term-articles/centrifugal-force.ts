import type { TermArticle } from "./types";

export const centrifugalForce: TermArticle = {
  seo: {
    title: { en: "Centrifugal Force: Is It Real? Formula and Examples", he: "כוח צנטריפוגלי: האם הוא אמיתי? נוסחה ודוגמאות" },
    description: {
      en: "Centrifugal force points away from the axis in anything that turns. See when it exists and when it does not, and how it hollows water and flattens planets.",
      he: "הכוח הצנטריפוגלי פונה הרחק מהציר בכל דבר שמסתובב. ראו מתי הוא קיים ומתי לא, ואיך הוא יוצר שקע במים ומשטח כוכבי לכת.",
    },
  },
  definition: [
    {
      en: "Centrifugal force is the outward force that appears when motion is described from something that turns. For a mass $m$ at a distance $r$ from the axis of a frame that turns at the rate $\\Omega$, its size is $m\\,\\Omega^2 r$, and it points straight away from the axis. It is a [[term:fictitious-force|fictitious force]]: nothing exerts it, and it is absent when the same motion is described from outside.",
      he: "הכוח הצנטריפוגלי הוא הכוח כלפי חוץ שמופיע כשמתארים תנועה מתוך משהו שמסתובב. למסה $m$ במרחק $r$ מהציר של מערכת שמסתובבת בקצב $\\Omega$, גודלו $m\\,\\Omega^2 r$, והוא פונה ישר הרחק מהציר. הוא [[term:fictitious-force|כוח מדומה]]: שום דבר לא מפעיל אותו, והוא לא קיים כשמתארים את אותה תנועה מבחוץ.",
    },
    {
      en: "Think of a rider on a carousel who holds a ball. Seen from the ground, the hand pulls the ball inwards all the time, and that pull bends its path into a circle. Seen from the seat, the ball is at rest. The hand still pulls inwards, so something must pull outwards just as hard. That is the centrifugal force.",
      he: "חשבו על רוכב בקרוסלה שמחזיק כדור. במבט מהקרקע, היד מושכת את הכדור פנימה כל הזמן, והמשיכה הזאת מעקלת את המסלול שלו למעגל. במבט מהמושב, הכדור במנוחה. היד עדיין מושכת פנימה, ולכן משהו חייב למשוך החוצה באותה עוצמה. זה הכוח הצנטריפוגלי.",
    },
    {
      en: "Now the rider lets go. The hand's pull is gone, and the two descriptions part. From the ground, no force is left, and the ball flies off along the tangent. From the seat, the outward force is still there, and the ball sets off straight away from the axis.",
      he: "עכשיו הרוכב מרפה. המשיכה של היד נעלמה, ושני התיאורים נפרדים. מהקרקע לא נשאר שום כוח, והכדור עף לאורך המשיק. מהמושב הכוח כלפי חוץ עדיין שם, והכדור יוצא לדרך ישר הרחק מהציר.",
    },
    {
      scene: "CarouselScene",
      caption: {
        en: "Hold a ball on a carousel, then let it go. From outside, one real force acts while the ball is held, and none afterwards. From the seat, the centrifugal force balances the hand at first and then drives the ball outwards. As the ball gains speed there, the Coriolis force bends its path.",
        he: "החזיקו כדור על קרוסלה, ואז שחררו אותו. מבחוץ פועל כוח אמיתי אחד כל עוד מחזיקים בכדור, ואף כוח אחר כך. מהמושב, הכוח הצנטריפוגלי מאזן תחילה את היד ואחר כך דוחף את הכדור החוצה. כשהכדור צובר שם מהירות, כוח קוריוליס מעקל את המסלול שלו.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Is centrifugal force real?", he: "האם הכוח הצנטריפוגלי אמיתי?" },
      blocks: [
        {
          en: "It depends on what is meant. No object produces it, it has no partner under [[term:newtons-laws-of-motion|Newton's third law]], and an observer in an [[term:inertial-frame|inertial frame]] never needs it. In that sense it is not real. Its effects are. Engineers who design a turbine blade work in the frame of the blade, use the centrifugal force there and get the correct strain in the metal.",
          he: "זה תלוי למה מתכוונים. שום גוף לא יוצר אותו, אין לו בן זוג לפי [[term:newtons-laws-of-motion|החוק השלישי של ניוטון]], וצופה ב[[term:inertial-frame|מערכת ייחוס אינרציאלית]] לא צריך אותו אף פעם. במובן הזה הוא לא אמיתי. התוצאות שלו כן. מהנדסים שמתכננים להב של טורבינה עובדים במערכת של הלהב, משתמשים בה בכוח הצנטריפוגלי, ומקבלים את העומס הנכון במתכת.",
        },
        {
          en: "The one mistake is to use both descriptions at once. In a car on a bend, seen from the road, the only level force on you is the push of the seat and the door towards the centre: the [[term:centripetal-force|centripetal force]]. Draw a centrifugal force beside it in the same picture, and the two cancel. Then you should be travelling in a straight line, which you are not.",
          he: "הטעות היחידה היא להשתמש בשני התיאורים בבת אחת. במכונית בעיקול, במבט מהכביש, הכוח האופקי היחיד עליכם הוא הדחיפה של המושב ושל הדלת אל המרכז: [[term:centripetal-force|הכוח הצנטריפטלי]]. ציירו לידו באותו ציור כוח צנטריפוגלי, והשניים מתבטלים. אז הייתם אמורים לנסוע בקו ישר, וזה לא מה שקורה.",
        },
        {
          en: "Nor are the two a pair of action and reaction. The partner of the door's push on you is your push on the door. It does point outwards, and it is a real force, but it acts on the door.",
          he: "השניים גם אינם זוג של פעולה ותגובה. בן הזוג של הדחיפה של הדלת עליכם הוא הדחיפה שלכם על הדלת. היא אמנם פונה החוצה, והיא כוח אמיתי, אבל היא פועלת על הדלת.",
        },
      ],
    },
    {
      title: { en: "Water in a spinning bucket", he: "מים בדלי מסתובב" },
      blocks: [
        {
          en: "Spin a bucket of water about its axis. At first only the bucket turns, and the water stays flat. Friction then takes the water along, and it climbs the sides and sinks in the middle. When it turns as one with the bucket, it is at rest in the turning frame, and its surface settles square to the sum of two pulls: gravity downwards and the centrifugal force outwards. The farther from the axis, the stronger the outward pull and the steeper the surface.",
          he: "סובבו דלי מים סביב הציר שלו. תחילה רק הדלי מסתובב, והמים נשארים שטוחים. אחר כך החיכוך סוחף את המים, והם מטפסים על הדפנות ושוקעים באמצע. כשהם מסתובבים יחד עם הדלי כגוף אחד, הם במנוחה במערכת המסתובבת, והפנים שלהם מתייצבים בניצב לסכום של שתי משיכות: הכבידה כלפי מטה והכוח הצנטריפוגלי כלפי חוץ. ככל שמתרחקים מהציר, המשיכה החוצה חזקה יותר ופני המים תלולים יותר.",
        },
        {
          en: "The surface that has the right slope everywhere is a [[term:parabola|parabola]] turned about its axis. The same shape brings parallel light to a point, so a slowly turning dish of mercury is a telescope mirror that needs no polishing. The International Liquid Mirror Telescope in the Indian Himalayas has one 4 m across. It turns once in about 8 seconds, which gives a focal length of 8 m. It can only look straight up.",
          he: "המשטח שהשיפוע שלו נכון בכל מקום הוא [[term:parabola|פרבולה]] שסובבו סביב הציר שלה. אותה צורה מביאה אור מקביל לנקודה אחת, ולכן צלחת כספית שמסתובבת לאט היא מראה לטלסקופ שלא צריך ללטש. לטלסקופ מראת הנוזל הבין־לאומי, בהרי ההימלאיה ההודיים, יש מראה כזאת ברוחב ⁦4 m⁩. היא מסתובבת פעם ב־8 שניות בערך, וזה נותן אורך מוקד של ⁦8 m⁩. היא יכולה להסתכל רק ישר למעלה.",
        },
        {
          scene: "SpinningWaterScene",
          caption: {
            en: "Gravity and centrifugal force share the shape of the water. The arrows show both accelerations and their sum at one point of the surface, which is always square to the sum. The graph shows how high the water climbs at the wall: twice the spin, four times the rise.",
            he: "הכבידה והכוח הצנטריפוגלי קובעים יחד את צורת המים. החצים מראים את שתי התאוצות ואת הסכום שלהן בנקודה אחת על פני המים, שתמיד ניצבים לסכום. הגרף מראה כמה גבוה המים מטפסים ליד הדופן: סיבוב מהיר פי שניים, עלייה גבוהה פי ארבעה.",
          },
        },
        {
          en: "[[person:isaac-newton|Newton]] described this experiment in the *Principia* of 1687 to make a point about space. The water is flat when it moves fastest relative to the bucket, and hollow when it does not move relative to the bucket at all. So the hollow does not come from turning relative to the bucket. He concluded that it shows true rotation, in absolute space. [[person:ernst-mach|Ernst Mach]] objected in 1883 that the experiment only rules out the bucket. The water also turns relative to the Earth and the stars, and nobody has tried it without them.",
          he: "[[person:isaac-newton|ניוטון]] תיאר את הניסוי הזה ב־*Principia* מ־1687 כדי לטעון משהו על המרחב. המים שטוחים כשהם נעים הכי מהר ביחס לדלי, ושקועים כשהם לא נעים ביחס לדלי בכלל. לכן השקע לא בא מסיבוב ביחס לדלי. הוא הסיק שהשקע מראה סיבוב אמיתי, במרחב המוחלט. [[person:ernst-mach|ארנסט מאך]] השיב ב־1883 שהניסוי שולל רק את הדלי. המים מסתובבים גם ביחס לכדור הארץ ולכוכבים, ואיש לא ניסה את זה בלעדיהם.",
        },
      ],
    },
    {
      title: { en: "How it shapes the Earth", he: "איך הוא מעצב את כדור הארץ" },
      blocks: [
        {
          en: "The ground is a turning frame. At the equator the centrifugal acceleration is $0.034\\ \\text{m/s}^2$, about a third of a percent of [[term:weight|gravity]]. It fades towards the poles, where the distance from the axis is zero. The force points away from the axis and not away from the centre of the Earth. At middle latitudes it therefore has a part along the ground, towards the equator.",
          he: "הקרקע היא מערכת מסתובבת. בקו המשווה התאוצה הצנטריפוגלית היא $0.034\\ \\text{m/s}^2$, בערך שליש אחוז מ[[term:weight|הכבידה]]. היא נחלשת לקראת הקטבים, ששם המרחק מהציר הוא אפס. הכוח פונה הרחק מהציר, לא הרחק ממרכז כדור הארץ. לכן בקווי הרוחב האמצעיים יש לו רכיב לאורך הקרקע, לכיוון קו המשווה.",
        },
        {
          en: "Over the ages the planet has given way to that sideways pull. The Earth is 21 km thicker from the centre to the equator than from the centre to a pole. Like the water in the bucket, its surface now stands square to the sum of gravity and centrifugal force, so nothing slides towards the equator any more. A plumb line shows the direction of the sum, and scales show its strength. Because of the spin and the bulge together, $g$ runs from 9.780 at the equator to $9.832\\ \\text{m/s}^2$ at the poles.",
          he: "במשך הדורות נכנע כוכב הלכת למשיכה הצידית הזאת. המרחק מהמרכז לקו המשווה גדול ב־⁦21 km⁩ מהמרחק מהמרכז לקוטב. כמו המים בדלי, פני כדור הארץ ניצבים היום לסכום של הכבידה והכוח הצנטריפוגלי, ולכן שום דבר כבר לא מחליק אל קו המשווה. אנך בנאים מראה את הכיוון של הסכום, ומאזניים מראים את עוצמתו. בגלל הסיבוב והבליטה יחד, $g$ עולה מ־9.780 בקו המשווה ל־$9.832\\ \\text{m/s}^2$ בקטבים.",
        },
        {
          en: "How fast would the Earth have to turn for the two to cancel at the equator? About once in 84 minutes, 17 times faster than it does. Saturn, which turns once in less than 11 hours and is far less dense, comes closer: there the centrifugal force takes off 15% of gravity, and the planet is visibly flattened, by a tenth.",
          he: "כמה מהר היה כדור הארץ צריך להסתובב כדי שהשניים יתבטלו בקו המשווה? בערך פעם ב־84 דקות, מהר פי 17 מהיום. שבתאי, שמסתובב פעם בפחות מ־11 שעות וצפיפותו קטנה בהרבה, קרוב יותר לכך: שם הכוח הצנטריפוגלי מוריד 15% מהכבידה, ורואים בעין שכוכב הלכת פחוס, בעשירית.",
        },
      ],
    },
    {
      title: { en: "Where the name comes from", he: "מאין בא השם" },
      blocks: [
        {
          en: "[[person:christiaan-huygens|Christiaan Huygens]] coined *vis centrifuga*, from the Latin for fleeing the centre, in a manuscript of 1659. He meant the strain that a whirled body puts on its string, and he compared it with the strain of a hanging weight. The modern meaning, a term that belongs to a turning frame, took shape in the eighteenth century. In 1746 [[person:daniel-bernoulli|Daniel Bernoulli]] showed that the size of the force depends on the point from which the motion is described, and [[person:joseph-louis-lagrange|Lagrange]] later tied it to the turning of the axes.",
          he: "[[person:christiaan-huygens|כריסטיאן הויגנס]] טבע את *vis centrifuga*, מלטינית: בורח מהמרכז, בכתב יד מ־1659. הוא התכוון למתיחה שגוף מסתובב מפעיל על החוט שלו, והשווה אותה למתיחה של משקולת תלויה. המשמעות המודרנית, איבר ששייך למערכת מסתובבת, התגבשה במאה ה־18. ב־1746 הראה [[person:daniel-bernoulli|דניאל ברנולי]] שגודל הכוח תלוי בנקודה שממנה מתארים את התנועה, ו[[person:joseph-louis-lagrange|לגראנז׳]] קשר אותו אחר כך לסיבוב של הצירים.",
        },
        {
          en: "The [[/classical-mechanics/non-inertial-frames|topic on non-inertial frames]] derives the force together with its companion, the [[term:coriolis-force|Coriolis force]], which acts on whatever moves in the turning frame.",
          he: "[[/classical-mechanics/non-inertial-frames|הנושא על מערכות ייחוס לא אינרציאליות]] גוזר את הכוח יחד עם בן לווייתו, [[term:coriolis-force|כוח קוריוליס]], שפועל על כל מה שנע במערכת המסתובבת.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "F_{\\text{cf}} = m\\,\\Omega^2 r",
      text: {
        en: "Outward force on a mass m at the distance r from the axis of a frame that turns at Ω radians per second. Twice the spin gives four times the force.",
        he: "הכוח כלפי חוץ על מסה m במרחק r מהציר של מערכת שמסתובבת ב־Ω רדיאנים לשנייה. סיבוב מהיר פי שניים נותן כוח גדול פי ארבעה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
    {
      tex: "\\mathbf F_{\\text{cf}} = -m\\,\\mathbf\\Omega \\times (\\mathbf\\Omega \\times \\mathbf r)",
      text: {
        en: "The same with directions. The two cross products pick out the part of r that is square to the axis and point along it, outwards.",
        he: "אותו דבר עם כיוונים. שתי המכפלות הווקטוריות בוררות את החלק של r שמאונך לציר, ופונות לאורכו, כלפי חוץ.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
    {
      tex: "h = \\frac{\\Omega^2 r^2}{2g}, \\qquad f = \\frac{g}{2\\,\\Omega^2}",
      text: {
        en: "Height of a spinning liquid above its lowest point, at the distance r from the axis, and the focal length of the mirror it makes. The kind of liquid does not matter.",
        he: "הגובה של נוזל מסתובב מעל הנקודה הנמוכה ביותר שלו, במרחק r מהציר, ואורך המוקד של המראה שהוא יוצר. סוג הנוזל לא משנה.",
      },
    },
    {
      tex: "\\Omega = \\sqrt{\\frac{g}{r}}",
      text: {
        en: "The spin at which the floor of a ring-shaped space station of radius r presses on people with their normal weight.",
        he: "קצב הסיבוב שבו הרצפה של תחנת חלל בצורת טבעת, ברדיוס r, לוחצת על אנשים בכוח ששווה למשקל הרגיל שלהם.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
  ],
  table: {
    title: { en: "Centrifugal acceleration, from a planet to a test tube", he: "תאוצה צנטריפוגלית, מכוכב לכת ועד מבחנה" },
    intro: {
      en: "Worked out as Ω²r from the time of one turn and the distance from the axis. Multiply by the mass in kilograms to get the force in newtons. For comparison, g is 9.81 m/s².",
      he: "חושב לפי ⁦Ω²r⁩, מהזמן של סיבוב אחד ומהמרחק מהציר. כפלו במסה בקילוגרמים כדי לקבל את הכוח בניוטונים. לשם השוואה, g הוא ⁦9.81 m/s²⁩.",
    },
    header: [
      { en: "Where", he: "היכן" },
      { en: "One turn in", he: "הזמן לסיבוב אחד" },
      { en: "Distance from the axis", he: "המרחק מהציר" },
      { en: "Acceleration (m/s²)", he: "תאוצה (⁦m/s²⁩)" },
    ],
    rows: [
      [{ en: "The ground at the equator", he: "הקרקע בקו המשווה" }, { en: "23.93 hours", he: "23.93 שעות" }, "6378 km", "0.034"],
      [
        { en: "A carousel at 0.9 radians per second", he: "קרוסלה ב־0.9 רדיאנים לשנייה" },
        { en: "7.0 seconds", he: "7.0 שניות" },
        "0.9 m",
        "0.73",
      ],
      [
        { en: "The rim of the 4 m liquid mirror", he: "השפה של מראת הנוזל, ⁦4 m⁩" },
        { en: "About 8 seconds", he: "כ־8 שניות" },
        "2 m",
        "1.2",
      ],
      [{ en: "Saturn's equator", he: "קו המשווה של שבתאי" }, { en: "10.66 hours", he: "10.66 שעות" }, "60,268 km", "1.6"],
      [{ en: "Jupiter's equator", he: "קו המשווה של צדק" }, { en: "9.93 hours", he: "9.93 שעות" }, "71,492 km", "2.2"],
      [
        { en: "The floor of a space station built to give normal weight", he: "רצפה של תחנת חלל שנבנתה כדי לתת משקל רגיל" },
        { en: "20.1 seconds", he: "20.1 שניות" },
        "100 m",
        "9.8",
      ],
      [
        { en: "A laboratory centrifuge at 15,000 turns per minute", he: "צנטריפוגה במעבדה ב־15,000 סיבובים לדקה" },
        { en: "4 milliseconds", he: "4 אלפיות השנייה" },
        "8.4 cm",
        "2.1 × 10⁵",
      ],
    ],
  },
  timeline: [
    {
      year: "1659",
      title: { en: "Huygens coins the word", he: "הויגנס טובע את המילה" },
      text: {
        en: "[[person:christiaan-huygens|Huygens]] works out how the strain on the string of a whirled body depends on speed and radius. The main results are printed in 1673, the treatise itself in 1703.",
        he: "[[person:christiaan-huygens|הויגנס]] מחשב איך המתיחה בחוט של גוף מסתובב תלויה במהירות וברדיוס. התוצאות העיקריות נדפסות ב־1673, והחיבור עצמו ב־1703.",
      },
    },
    {
      year: { en: "1672 and 1673", he: "1672 ו־1673" },
      title: { en: "A slow clock near the equator", he: "שעון איטי ליד קו המשווה" },
      text: {
        en: "In Cayenne Jean Richer finds that a pendulum has to be shortened to beat seconds as it does in Paris. Gravity is weaker there, and the turning of the Earth offers a reason.",
        he: "בקאיין ז׳אן רישה מגלה שצריך לקצר מטוטלת כדי שתתקתק שניות כמו בפריז. הכבידה שם חלשה יותר, והסיבוב של כדור הארץ מציע סיבה.",
      },
    },
    {
      year: "1687",
      title: { en: "A bucket and a flattened Earth", he: "דלי וכדור ארץ פחוס" },
      text: {
        en: "[[person:isaac-newton|Newton]]'s *Principia* describes the spinning bucket. It also works out that the Earth must bulge at the equator, by 3 parts in 692.",
        he: "ה־*Principia* של [[person:isaac-newton|ניוטון]] מתאר את הדלי המסתובב. הוא גם מחשב שכדור הארץ חייב לבלוט בקו המשווה, ב־3 חלקים מתוך 692.",
      },
    },
    {
      year: "1737",
      title: { en: "The bulge is measured", he: "מודדים את הבליטה" },
      text: {
        en: "[[person:pierre-louis-maupertuis|Maupertuis]] returns from Lapland, where his party has measured the length of a degree, and reports to the Paris Academy that the Earth is flattened at the poles.",
        he: "[[person:pierre-louis-maupertuis|מופרטואי]] חוזר מלפלנד, שם מדדה המשלחת שלו את האורך של מעלה אחת, ומדווח לאקדמיה בפריז שכדור הארץ פחוס בקטבים.",
      },
    },
    {
      year: "1746",
      title: { en: "A matter of description", he: "עניין של תיאור" },
      text: {
        en: "[[person:daniel-bernoulli|Daniel Bernoulli]] shows that the force depends on the point from which the motion is described.",
        he: "[[person:daniel-bernoulli|דניאל ברנולי]] מראה שהכוח תלוי בנקודה שממנה מתארים את התנועה.",
      },
    },
    {
      year: "1883",
      title: { en: "Mach on the bucket", he: "מאך על הדלי" },
      text: {
        en: "[[person:ernst-mach|Ernst Mach]] argues that the hollow water shows rotation relative to the rest of the matter in the universe, and not relative to empty space.",
        he: "[[person:ernst-mach|ארנסט מאך]] טוען שהשקע במים מראה סיבוב ביחס לשאר החומר ביקום, ולא ביחס למרחב ריק.",
      },
    },
    {
      year: "2022",
      title: { en: "A mirror of mercury in the Himalayas", he: "מראה של כספית בהימלאיה" },
      text: {
        en: "The International Liquid Mirror Telescope at Devasthal in India sees its first light on 29 April.",
        he: "טלסקופ מראת הנוזל הבין־לאומי בדווסטהאל שבהודו קולט את האור הראשון שלו ב־29 באפריל.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is centrifugal force in simple terms?", he: "מהו הכוח הצנטריפוגלי במילים פשוטות?" },
      answer: {
        en: "The outward push you seem to feel in anything that turns. Your body tends to go straight on, the vehicle bends its path, and from inside it looks as if something were pushing you outwards.",
        he: "הדחיפה החוצה שנדמה לכם שאתם מרגישים בכל דבר שמסתובב. הגוף שלכם נוטה להמשיך ישר, כלי הרכב מעקל את המסלול שלו, ומבפנים זה נראה כאילו משהו דוחף אתכם החוצה.",
      },
    },
    {
      question: { en: "What is the difference between centrifugal and centripetal force?", he: "מה ההבדל בין כוח צנטריפוגלי לכוח צנטריפטלי?" },
      answer: {
        en: "The [[term:centripetal-force|centripetal force]] points inwards, comes from a real object such as a string or a road, and exists for every observer. The centrifugal force points outwards and exists only for observers who turn along.",
        he: "[[term:centripetal-force|הכוח הצנטריפטלי]] פונה פנימה, בא מגוף אמיתי כמו חוט או כביש, וקיים בשביל כל צופה. הכוח הצנטריפוגלי פונה החוצה, וקיים רק בשביל צופים שמסתובבים יחד עם המערכת.",
      },
    },
    {
      question: { en: "How does a washing machine spin clothes dry?", he: "איך מכונת כביסה סוחטת את הבגדים?" },
      answer: {
        en: "The wall of the drum forces the clothes round in a circle. Where the drum has holes, nothing holds the water back, so it leaves. In the frame of the drum, the centrifugal force drives it out through the holes.",
        he: "הדופן של התוף מכריחה את הבגדים לנוע במעגל. במקום שיש בתוף חורים, שום דבר לא מחזיק את המים, והם יוצאים. במערכת של התוף, הכוח הצנטריפוגלי דוחף אותם החוצה דרך החורים.",
      },
    },
    {
      question: { en: "Do I weigh less at the equator because the Earth spins?", he: "האם אני שוקל פחות בקו המשווה כי כדור הארץ מסתובב?" },
      answer: {
        en: "Yes, by about half a percent compared with the poles. The centrifugal force makes up two thirds of the difference. The rest comes from the bulge, which puts you farther from the centre of the Earth.",
        he: "כן, בערך בחצי אחוז לעומת הקטבים. הכוח הצנטריפוגלי אחראי לשני שלישים מההפרש. השאר בא מהבליטה, שמרחיקה אתכם ממרכז כדור הארץ.",
      },
    },
    {
      question: { en: "Does an object let go on a circle fly straight outwards?", he: "האם גוף שמשחררים מתנועה במעגל עף ישר החוצה?" },
      answer: {
        en: "Seen from the ground, no. It leaves along the tangent, in the direction it was moving. Only for someone who turns with the circle does it start straight outwards.",
        he: "במבט מהקרקע לא. הוא יוצא לאורך המשיק, בכיוון שבו כבר נע. רק למי שמסתובב יחד עם המעגל הוא נראה יוצא ישר החוצה.",
      },
    },
  ],
  related: [
    "centripetal-force",
    "coriolis-force",
    "fictitious-force",
    "inertial-frame",
    "angular-velocity",
    "parabola",
    "weight",
    "foucault-pendulum",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Centrifugal_force",
      label: { en: "Centrifugal force, with the weight at the poles and the equator", he: "כוח צנטריפוגלי, עם המשקל בקטבים ובקו המשווה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/History_of_centrifugal_and_centripetal_forces",
      label: { en: "The history of centrifugal and centripetal forces", he: "ההיסטוריה של הכוח הצנטריפוגלי והכוח הצנטריפטלי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Huygens.pdf",
      label: { en: "Christiaan Huygens, in the Dictionary of Scientific Biography", he: "כריסטיאן הויגנס, מתוך המילון לביוגרפיה מדעית" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://plato.stanford.edu/entries/newton-stm/scholium.html",
      label: { en: "Newton's scholium on space and time, with the bucket", he: "ההערה של ניוטון על מרחב וזמן, עם הדלי" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bucket_argument",
      label: { en: "The bucket argument, with Mach's reply", he: "טיעון הדלי, עם התשובה של מאך" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.aps.org/apsnews/2022/10/newton-earth-shape",
      label: { en: "How Newton derived the shape of the Earth", he: "איך ניוטון גזר את הצורה של כדור הארץ" },
      publisher: "American Physical Society",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Richer.pdf",
      label: { en: "Jean Richer, in the Dictionary of Scientific Biography", he: "ז׳אן רישה, מתוך המילון לביוגרפיה מדעית" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Maupertuis/",
      label: { en: "Pierre Louis Moreau de Maupertuis, biography", he: "פייר לואי מורו דה מופרטואי, ביוגרפיה" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://arxiv.org/abs/2502.00564",
      label: { en: "The 4 m International Liquid Mirror Telescope", he: "טלסקופ מראת הנוזל הבין־לאומי, ⁦4 m⁩" },
      publisher: "arXiv",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html",
      label: { en: "Saturn fact sheet", he: "דף נתונים על שבתאי" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html",
      label: { en: "Jupiter fact sheet", he: "דף נתונים על צדק" },
      publisher: "NASA",
    },
    {
      url: "https://www.eppendorf.com/product-media/doc/en/330723/Centrifugation_Operating-manual_Centrifuge-5424-R.pdf",
      label: { en: "Manual of a laboratory centrifuge, with speed and radius", he: "חוברת הוראות של צנטריפוגת מעבדה, עם מהירות ורדיוס" },
      publisher: "Eppendorf",
    },
  ],
};
