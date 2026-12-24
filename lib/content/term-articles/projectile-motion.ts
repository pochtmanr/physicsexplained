import type { TermArticle } from "./types";

export const projectileMotion: TermArticle = {
  seo: {
    title: {
      en: "Projectile Motion: Why 45° Is Rarely the Best Angle",
      he: "תנועת קליע: למה 45° היא רק לעתים הזווית הטובה ביותר",
    },
    description: {
      en: "Projectile motion is the flight of anything thrown, kicked or fired. See why the path is a parabola, and why real throws go farthest well below 45°.",
      he: "תנועת קליע היא המעוף של כל מה שנזרק, נבעט או נורה. ראו למה המסלול הוא פרבולה, ולמה זריקות אמיתיות מגיעות הכי רחוק הרבה מתחת ל־45°.",
    },
  },
  definition: [
    {
      en: "Projectile motion is the motion of something that has been thrown, kicked or fired and is then left to gravity. Without air, its path is a [[term:parabola|parabola]].",
      he: "תנועת קליע היא התנועה של גוף שנזרק, נבעט או נורה, ומאותו רגע רק הכבידה פועלת עליו. בלי אוויר, המסלול שלו הוא [[term:parabola|פרבולה]].",
    },
    {
      en: "Two simple motions make up that curve. Sideways, nothing pushes the object, so it covers the same distance in every second. Up and down, [[term:free-fall|gravity]] changes its velocity by 9.8 m/s each second, exactly as if it had been thrown straight up.",
      he: "שתי תנועות פשוטות מרכיבות את העקומה הזאת. בכיוון האופקי שום דבר לא דוחף את הגוף, ולכן הוא עובר אותו מרחק בכל שנייה. בכיוון האנכי [[term:free-fall|הכבידה]] משנה את המהירות שלו ב־⁦9.8 m/s⁩ בכל שנייה, בדיוק כאילו נזרק ישר למעלה.",
    },
    {
      scene: "ProjectileScene",
      caption: {
        en: "A ball in flight, with its velocity split into two parts. The sideways arrow keeps its length from launch to landing, while the vertical one shrinks to nothing at the top and then grows downwards. Change the angle and the speed, or press All angles to draw six launches at once.",
        he: "כדור במעוף, כשהמהירות שלו מפורקת לשני חלקים. החץ האופקי שומר על אורכו מהשיגור ועד הנחיתה, ואילו האנכי מתקצר עד שנעלם בשיא, ואז גדל כלפי מטה. שנו את הזווית ואת המהירות, או לחצו על ״כל הזוויות״ כדי לצייר שישה שיגורים בבת אחת.",
      },
    },
    {
      en: "A basketball shot, a long jumper and a jet from a garden hose all move this way, at least roughly. A rocket does not while its engine runs, and neither does a bird or a paper plane, because other forces steer them.",
      he: "זריקה לסל, קפיצה לרוחק וסילון מים מצינור גינה נעים כולם כך, לפחות בקירוב. רקטה לא נעה כך כל עוד המנוע שלה פועל, וגם לא ציפור או מטוס נייר, כי כוחות אחרים מכוונים אותם.",
    },
  ],
  sections: [
    {
      title: { en: "Dropped and thrown balls land together", he: "כדור שנשמט וכדור שנזרק נוחתים יחד" },
      blocks: [
        {
          en: "Drop one ball and throw another level from the same height at the same moment. They reach the floor together, however hard the second one is thrown. The throw adds sideways motion and nothing else, and gravity does not care about sideways motion. The classic test of this idea is the [[term:monkey-and-hunter|monkey and the hunter]], and the [[/classical-mechanics/vectors-and-projectile-motion|topic on projectile motion]] derives the whole path from it.",
          he: "שמטו כדור אחד וזרקו כדור שני אופקית מאותו גובה ובאותו רגע. הם מגיעים לרצפה יחד, חזקה ככל שתהיה הזריקה. הזריקה מוסיפה תנועה אופקית ותו לא, ולכבידה לא אכפת מתנועה אופקית. המבחן הקלסי של הרעיון הוא [[term:monkey-and-hunter|הקוף והצייד]], ו[[/classical-mechanics/vectors-and-projectile-motion|הנושא על תנועת קליע]] גוזר ממנו את כל המסלול.",
        },
        {
          scene: "ProjectileDropScene",
          caption: {
            en: "A dropped ball and a thrown one stay level all the way down. The graph shows height against time, and one curve serves both balls. Throw harder, then start from higher up, and see which of the two changes the time of the fall.",
            he: "כדור שנשמט וכדור שנזרק נשארים באותו גובה לאורך כל הנפילה. הגרף מראה את הגובה מול הזמן, ועקומה אחת מתאימה לשני הכדורים. זרקו חזק יותר, ואחר כך התחילו מגובה רב יותר, ובדקו מה משני אלה משנה את זמן הנפילה.",
          },
        },
        {
          en: "Another way to see it is to run along below the thrown ball at its own sideways speed. From there it simply goes up and down. Both views are equally good, which is the idea behind [[term:galilean-invariance|Galilean invariance]].",
          he: "דרך אחרת לראות זאת היא לרוץ מתחת לכדור הזרוק במהירות האופקית שלו. משם הוא פשוט עולה ויורד. שני המבטים טובים באותה מידה, וזה הרעיון שמאחורי [[term:galilean-invariance|אינווריאנטיות גלילאו]].",
        },
        {
          en: "In air the rule is only nearly true. [[term:drag|Drag]] grows faster than speed does, so the ball that moves quickly sideways is also held back a little more on its way down, and lands slightly later. With heavy balls and gentle throws you will not notice.",
          he: "באוויר הכלל נכון רק בערך. [[term:drag|הגרר]] גדל מהר יותר מהמהירות, ולכן כדור שנע מהר הצידה נבלם מעט יותר גם בדרכו למטה, ונוחת מעט מאוחר יותר. בכדורים כבדים ובזריקות עדינות לא תבחינו בכך.",
        },
      ],
    },
    {
      title: { en: "Which angle goes farthest?", he: "איזו זווית מגיעה הכי רחוק?" },
      blocks: [
        {
          en: "A steep throw stays up long but moves forward slowly. A flat one moves forward fast but lands soon. On level ground without air the best compromise is 45°. Angles equally far above and below it give the same [[term:range|range]]: 30° and 60° land on the same spot, one shot low and quick, the other high and slow.",
          he: "זריקה תלולה נשארת באוויר הרבה זמן אבל מתקדמת לאט. זריקה שטוחה מתקדמת מהר אבל נוחתת מוקדם. על קרקע אופקית ובלי אוויר הפשרה הטובה ביותר היא 45°. זוויות במרחק שווה מעליה ומתחתיה נותנות אותו [[term:range|טווח]]: 30° ו־60° נוחתות באותו מקום, האחת נמוכה ומהירה, השנייה גבוהה ואיטית.",
        },
        {
          scene: "ProjectileRangeScene",
          caption: {
            en: "Range against launch angle, with the flight drawn above. Every range except the greatest can be reached by two angles. Raise the launch point or switch on the air, and the best angle moves below 45°.",
            he: "הטווח מול זווית השיגור, והמעוף מצויר מעליו. לכל טווח חוץ מהגדול ביותר אפשר להגיע בשתי זוויות. הגביהו את נקודת השיגור או הפעילו את האוויר, והזווית הטובה ביותר יורדת מתחת ל־45°.",
          },
        },
        {
          en: "Height changes the answer. If the ball lands lower than it started, the extra fall gives a flat throw more time to run, so the best angle drops. At 10 m/s from a height of 5 m it is about 35°. If the target is higher than the hand, the best angle rises instead.",
          he: "הגובה משנה את התשובה. אם הכדור נוחת נמוך מהמקום שבו התחיל, הנפילה הנוספת נותנת לזריקה שטוחה יותר זמן להתקדם, ולכן הזווית הטובה ביותר קטנה. ב־⁦10 m/s⁩ מגובה ⁦5 m⁩ היא בערך 35°. אם המטרה גבוהה מהיד, הזווית הטובה ביותר דווקא גדלה.",
        },
        {
          en: "One rule covers all these cases. The best direction lies exactly halfway between straight up and the line to the place where the ball lands. For a basketball free throw that gives about 51°, the angle that needs the least speed. Computer studies of the shot recommend 52°.",
          he: "כלל אחד מכסה את כל המקרים האלה. הכיוון הטוב ביותר נמצא בדיוק באמצע בין ישר למעלה לבין הקו אל המקום שבו הכדור נוחת. בזריקת עונשין בכדורסל זה נותן 51° בערך, הזווית שדורשת את המהירות הקטנה ביותר. מחקרי מחשב על הזריקה ממליצים על 52°.",
        },
      ],
    },
    {
      title: { en: "Why athletes throw lower than 45°", he: "למה ספורטאים זורקים מתחת ל־45°" },
      blocks: [
        {
          en: "Measured throws and jumps are nearly all flatter than 45°. Shot-putters release at 26° to 41° and long jumpers take off at 15° to 27°. Release height explains little of this: for a shot launched from 2.1 m at 13 m/s, the best angle only falls to 42°.",
          he: "כמעט כל הזריקות והקפיצות שנמדדו שטוחות מ־45°. הודפי כדור ברזל משחררים אותו ב־26° עד 41°, וקופצים לרוחק מנתרים ב־15° עד 27°. גובה השחרור מסביר מזה רק מעט: לכדור ברזל שמשוחרר מ־⁦2.1 m⁩ במהירות ⁦13 m/s⁩, הזווית הטובה ביותר יורדת רק ל־42°.",
        },
        {
          en: "The real reason is in the body. The formula for 45° assumes the same speed at every angle, and people cannot do that. An arm pushes harder forwards than upwards. A long jumper brings about 10 m/s from the run-up but can add only 3 or 4 m/s upwards at take-off. Range grows with the square of the speed, so a faster, flatter launch wins.",
          he: "הסיבה האמיתית נמצאת בגוף. הנוסחה של 45° מניחה אותה מהירות בכל זווית, ואנשים לא מסוגלים לזה. הזרוע דוחפת חזק יותר קדימה מאשר למעלה. קופץ לרוחק מביא כ־⁦10 m/s⁩ מההרצה, אבל יכול להוסיף בניתור רק 3 או ⁦4 m/s⁩ כלפי מעלה. הטווח גדל עם ריבוע המהירות, ולכן שיגור מהיר ושטוח יותר מנצח.",
        },
        {
          en: "The hammer is the exception among the throws. It leaves at 37° to 44°, close to the textbook value.",
          he: "יידוי פטיש הוא היוצא מן הכלל. הפטיש יוצא ב־37° עד 44°, קרוב לערך שבספרי הלימוד.",
        },
      ],
    },
    {
      title: { en: "What the air does to the path", he: "מה האוויר עושה למסלול" },
      blocks: [
        {
          en: "Air slows the ball all the way, so the second half of the flight is shorter and steeper than the first. The path is no longer a parabola. How much it changes depends on the launch speed compared with the ball's [[term:terminal-velocity|terminal velocity]], the speed at which drag equals its weight.",
          he: "האוויר מאט את הכדור לאורך כל הדרך, ולכן החצי השני של המעוף קצר ותלול מהראשון. המסלול כבר איננו פרבולה. מידת השינוי תלויה ביחס בין מהירות השיגור ל[[term:terminal-velocity|מהירות הסופית]] של הכדור, המהירות שבה הגרר שווה למשקל שלו.",
        },
        {
          en: "A baseball has a terminal velocity of roughly 40 m/s. In the figure above, launched at 40 m/s, it flies about 97 m instead of 163 m. Its best angle is 41° and it comes down at more than 50°. A table tennis ball at the same speed gets only 17 m, and its best angle is near 30°.",
          he: "המהירות הסופית של כדור בייסבול היא בערך ⁦40 m/s⁩. באיור שלמעלה, בשיגור של ⁦40 m/s⁩, הוא עף ⁦97 m⁩ בערך במקום ⁦163 m⁩. הזווית הטובה ביותר שלו היא 41°, והוא יורד ביותר מ־50°. כדור טניס שולחן באותה מהירות מגיע רק ל־⁦17 m⁩, והזווית הטובה ביותר שלו קרובה ל־30°.",
        },
        {
          en: "Spin matters too. Backspin makes the air push a ball upwards, so it can start lower and still stay up. This is why the longest fly balls in baseball leave the bat at 25° to 30°, lower than drag alone would explain. Professional golfers launch their drives at only about 10°, and the ball flies farther than it would at that angle with no air at all.",
          he: "גם הסיבוב חשוב. כשכדור מסתובב לאחור האוויר דוחף אותו למעלה, ולכן הוא יכול לצאת נמוך יותר ועדיין להישאר באוויר. זו הסיבה שהחבטות הארוכות ביותר בבייסבול יוצאות מהמחבט ב־25° עד 30°, פחות ממה שהגרר לבדו היה מסביר. גולפאים מקצועיים משגרים את חבטת הפתיחה ב־10° בערך בלבד, והכדור עף רחוק יותר ממה שהיה עף בזווית הזאת בלי אוויר כלל.",
        },
        {
          en: "With drag there is no simple formula for the path, so it is worked out step by step. The parabola has one more limit. It assumes that gravity is the same everywhere and points in one fixed direction. For a missile that crosses continents, the path outside the air is part of an [[term:ellipse|ellipse]] around the centre of the Earth. Throw fast enough and it never comes down, which is the story of [[term:escape-velocity|escape velocity]].",
          he: "כשיש גרר אין נוסחה פשוטה למסלול, ומחשבים אותו צעד אחר צעד. לפרבולה יש עוד מגבלה. היא מניחה שהכבידה זהה בכל מקום ופונה תמיד לאותו כיוון. אצל טיל שחוצה יבשות, המסלול שמחוץ לאוויר הוא חלק מ[[term:ellipse|אליפסה]] סביב מרכז כדור הארץ. זרקו מהר מספיק והגוף לא יחזור לעולם, וזה הסיפור של [[term:escape-velocity|מהירות המילוט]].",
        },
      ],
    },
    {
      title: { en: "How the parabola was found", he: "איך נמצאה הפרבולה" },
      blocks: [
        {
          en: "Gunners knew about 45° before anyone could explain it. Niccolò Tartaglia argued for it in 1537, although he had no correct theory of the path. The friend who had asked him thought 45° too high, and in air he was right.",
          he: "תותחנים הכירו את 45° לפני שמישהו ידע להסביר אותה. ניקולו טרטליה טען בעדה ב־1537, אף שלא הייתה לו תאוריה נכונה של המסלול. החבר ששאל אותו חשב ש־45° גבוהה מדי, ובאוויר הוא צדק.",
        },
        {
          en: "[[person:galileo-galilei|Galileo]] supplied the theory. His notes contain experiments in which a ball rolls off the edge of a table and falls to the floor. They are usually dated to about 1608, but historians still argue over the date and over what each page shows. He published much later, and was nearly too late: in 1632 his pupil Bonaventura Cavalieri put the parabola into print first. Galileo complained bitterly that the first fruits of forty years of study were being taken from him.",
          he: "את התאוריה נתן [[person:galileo-galilei|גלילאו]]. ברשימותיו יש ניסויים שבהם כדור מתגלגל מקצה שולחן ונופל לרצפה. בדרך כלל מתארכים אותם ל־1608 בערך, אבל ההיסטוריונים עדיין חלוקים על התאריך ועל מה שכל דף מראה. הוא פרסם הרבה יותר מאוחר, וכמעט מאוחר מדי: ב־1632 תלמידו בונוונטורה קוואליירי הדפיס את הפרבולה ראשון. גלילאו התלונן במרירות שלוקחים ממנו את הפרי הראשון של ארבעים שנות מחקר.",
        },
        {
          en: "His own proof came in 1638, in *Two New Sciences*. It also shows why 45° is best and why angles equally far from 45° have equal ranges. He knew its limits. Air, he wrote, hardly matters for arrows or for balls thrown from a sling, but the enormous speed of gunfire may deform the parabola.",
          he: "ההוכחה שלו עצמו הופיעה ב־1638, ב*שני מדעים חדשים*. היא מראה גם למה 45° היא הטובה ביותר, ולמה לזוויות במרחק שווה מ־45° יש טווחים שווים. הוא הכיר את המגבלות שלה. האוויר, כתב, כמעט לא חשוב לחצים או לכדורים מקלע, אבל המהירות העצומה של ירי תותחים עלולה לעוות את הפרבולה.",
        },
        {
          en: "He was right to warn. In 1742 Benjamin Robins measured how quickly air slows a shot. He worked out that a 24-pound cannonball leaving the gun met a resistance about 24 times its own weight. For guns, the parabola was not even close.",
          he: "האזהרה הייתה במקומה. ב־1742 מדד בנג׳מין רובינס כמה מהר האוויר מאט ירייה. לפי חישוביו, כדור תותח של 24 ליברות שיוצא מהקנה פוגש התנגדות גדולה פי 24 בערך ממשקלו. בתותחים הפרבולה אפילו לא הייתה קרובה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "x = v\\cos\\theta\\; t, \\qquad y = v\\sin\\theta\\; t - \\tfrac{1}{2}\\,g\\,t^2",
      text: {
        en: "Position after time t for a launch at speed v and angle θ. The first part is steady motion, the second is a vertical throw.",
        he: "המקום אחרי זמן t לשיגור במהירות v ובזווית θ. החלק הראשון הוא תנועה במהירות קבועה, השני הוא זריקה אנכית.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    },
    {
      tex: "y = x\\tan\\theta - \\frac{g\\,x^2}{2\\,v^2\\cos^2\\theta}",
      text: {
        en: "The path itself, with time removed. The square of x makes it a parabola.",
        he: "המסלול עצמו, בלי הזמן. הריבוע של x הופך אותו לפרבולה.",
      },
    },
    {
      tex: "R = \\frac{v^2\\sin 2\\theta}{g}",
      text: {
        en: "Range when the landing is level with the launch. Twice the speed gives four times the distance.",
        he: "הטווח כשהנחיתה באותו גובה כמו השיגור. מהירות כפולה נותנת מרחק גדול פי ארבעה.",
      },
    },
    {
      tex: "T = \\frac{2\\,v\\sin\\theta}{g}, \\qquad H = \\frac{v^2\\sin^2\\theta}{2\\,g}",
      text: {
        en: "Time in the air and greatest height, for the same level ground. Only the upward part of the velocity counts.",
        he: "זמן המעוף והגובה המרבי, על אותה קרקע אופקית. רק החלק האנכי של המהירות נחשב.",
      },
    },
    {
      tex: "\\theta_{\\text{best}} = 45^\\circ + \\frac{\\beta}{2}",
      text: {
        en: "Best angle for a landing point seen at an angle β above the horizontal. Below the horizontal, β is negative. No air, and the same speed at every angle.",
        he: "הזווית הטובה ביותר לנקודת נחיתה שנראית בזווית β מעל האופק. מתחת לאופק β שלילית. בלי אוויר, ובאותה מהירות בכל זווית.",
      },
    },
    {
      tex: "\\tan\\theta_{\\text{best}} = \\frac{v}{\\sqrt{v^2 + 2\\,g\\,h}}",
      text: {
        en: "The same best angle worked out from the speed v and the height h of the launch above the landing.",
        he: "אותה זווית, מחושבת מהמהירות v ומהגובה h של השיגור מעל הנחיתה.",
      },
    },
  ],
  table: {
    title: { en: "Launch angles in real sports", he: "זוויות שיגור בספורט אמיתי" },
    intro: {
      en: "Typical measured angles above the horizontal. Only the free throw is aimed at a mark instead of at distance.",
      he: "זוויות אופייניות שנמדדו מעל האופק. רק זריקת העונשין מכוונת למטרה ולא למרחק.",
    },
    header: [
      { en: "Event", he: "ענף" },
      { en: "Launch angle", he: "זווית שיגור" },
      { en: "Why not 45°", he: "למה לא 45°" },
    ],
    rows: [
      [
        { en: "Golf drive, PGA Tour average", he: "חבטת פתיחה בגולף, ממוצע סבב ה־⁦PGA⁩" },
        "10.4°",
        { en: "Backspin holds the ball up", he: "הסיבוב לאחור מחזיק את הכדור באוויר" },
      ],
      [
        { en: "Long jump", he: "קפיצה לרוחק" },
        "15°–27°",
        { en: "The run-up is far faster than any upward push", he: "ההרצה מהירה בהרבה מכל דחיפה למעלה" },
      ],
      [
        { en: "Football (soccer) throw-in", he: "זריקת חוץ בכדורגל" },
        "23°–37°",
        { en: "The arms throw faster at low angles", he: "הזרועות זורקות מהר יותר בזוויות נמוכות" },
      ],
      [
        { en: "Longest fly balls in baseball", he: "החבטות הארוכות ביותר בבייסבול" },
        "25°–30°",
        { en: "Drag and backspin", he: "גרר וסיבוב לאחור" },
      ],
      [
        { en: "Standing long jump", he: "קפיצה לרוחק מהמקום" },
        "25°–31°",
        { en: "Take-off is faster at low angles", he: "הניתור מהיר יותר בזוויות נמוכות" },
      ],
      [
        { en: "Shot put", he: "הדיפת כדור ברזל" },
        "26°–41°",
        { en: "The arm pushes harder forwards than upwards", he: "הזרוע דוחפת חזק יותר קדימה מאשר למעלה" },
      ],
      [
        { en: "Javelin throw", he: "הטלת כידון" },
        "26°–40°",
        {
          en: "Release is faster at low angles, and air plays a small part",
          he: "השחרור מהיר יותר בזוויות נמוכות, ולאוויר יש חלק קטן",
        },
      ],
      [
        { en: "Hammer throw", he: "יידוי פטיש" },
        "37°–44°",
        { en: "Close to it: height and air matter little", he: "קרוב לכך: הגובה והאוויר כמעט לא חשובים" },
      ],
      [
        { en: "Basketball free throw", he: "זריקת עונשין בכדורסל" },
        { en: "About 52°", he: "בערך 52°" },
        { en: "The basket is higher than the hand", he: "הסל גבוה מהיד" },
      ],
    ],
  },
  timeline: [
    {
      year: "1537",
      title: { en: "Tartaglia argues for 45°", he: "טרטליה טוען בעד 45°" },
      text: {
        en: "His *Nova Scientia* treats the flight of cannonballs as a mathematical problem. The angle is right for a world without air, the reasoning is not.",
        he: "ספרו *Nova Scientia* מטפל במעוף של כדורי תותח כבעיה מתמטית. הזווית נכונה לעולם בלי אוויר, הנימוק לא.",
      },
    },
    {
      year: { en: "c. 1607", he: "בערך 1607" },
      title: { en: "Harriot's tilted parabola", he: "הפרבולה הנטויה של הריוט" },
      text: {
        en: "In England Thomas Harriot splits the motion into two parts, allows for the air, and arrives at a parabola that leans over. He does not publish it.",
        he: "באנגליה תומס הריוט מפרק את התנועה לשני חלקים, מביא בחשבון את האוויר, ומגיע לפרבולה נטויה. הוא לא מפרסם אותה.",
      },
    },
    {
      year: "1632",
      title: { en: "The parabola appears in print", he: "הפרבולה מופיעה בדפוס" },
      text: {
        en: "Bonaventura Cavalieri includes it in a book on burning mirrors, *Lo Specchio Ustorio*. Galileo protests that the discovery is his.",
        he: "בונוונטורה קוואליירי כולל אותה בספר על מראות שורפות, *Lo Specchio Ustorio*. גלילאו מוחה שהתגלית שלו.",
      },
    },
    {
      year: "1638",
      title: { en: "Galileo's *Two New Sciences*", he: "*שני מדעים חדשים* של גלילאו" },
      text: {
        en: "The Fourth Day proves that steady sideways motion and a uniformly accelerated fall together make a parabola, and that 45° carries farthest.",
        he: "היום הרביעי בספר מוכיח שתנועה אופקית קבועה ונפילה בתאוצה קבועה יוצרות יחד פרבולה, ושזווית של 45° מגיעה הכי רחוק.",
      },
    },
    {
      year: "1644",
      title: { en: "Torricelli handles every angle", he: "טוריצ׳לי מטפל בכל זווית" },
      text: {
        en: "[[person:evangelista-torricelli|Evangelista Torricelli]] extends the theory to slanting shots. He shows that all paths with one launch speed stay under a single curve, the parabola of safety, and adds tables for gunners.",
        he: "[[person:evangelista-torricelli|אוונג׳ליסטה טוריצ׳לי]] מרחיב את התאוריה לירי אלכסוני. הוא מראה שכל המסלולים באותה מהירות שיגור נשארים מתחת לעקומה אחת, פרבולת הביטחון, ומוסיף טבלאות לתותחנים.",
      },
    },
    {
      year: "1687",
      title: { en: "Newton puts in the air", he: "ניוטון מוסיף את האוויר" },
      text: {
        en: "Book II of the *Principia* treats motion in a resisting medium. [[person:isaac-newton|Newton]] concludes that the real path is nearer to a kind of hyperbola than to a parabola.",
        he: "הספר השני של ה*פרינקיפיה* עוסק בתנועה בתווך מתנגד. [[person:isaac-newton|ניוטון]] מסיק שהמסלול האמיתי קרוב יותר לסוג של היפרבולה מאשר לפרבולה.",
      },
    },
    {
      year: "1742",
      title: { en: "Robins measures the resistance", he: "רובינס מודד את ההתנגדות" },
      text: {
        en: "*New Principles of Gunnery* describes the ballistic pendulum, which turns the speed of a bullet into a swing that can be measured. [[person:leonhard-euler|Euler]] translates the book into German in 1745.",
        he: "*New Principles of Gunnery* מתאר את המטוטלת הבליסטית, שהופכת את מהירות הקליע לתנודה שאפשר למדוד. [[person:leonhard-euler|אוילר]] מתרגם את הספר לגרמנית ב־1745.",
      },
    },
    {
      year: "1945",
      title: { en: "A computer for trajectories", he: "מחשב למסלולים" },
      text: {
        en: "ENIAC, one of the first electronic computers, is completed in the United States. It was designed to calculate firing tables for artillery.",
        he: "⁦ENIAC⁩, אחד המחשבים האלקטרוניים הראשונים, מושלם בארצות הברית. הוא תוכנן כדי לחשב טבלאות ירי לארטילריה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is projectile motion in simple words?", he: "מהי תנועת קליע במילים פשוטות?" },
      answer: {
        en: "It is how something moves after it has been thrown and only gravity acts on it. It keeps its sideways speed while it rises, slows, and falls, and the result is a curve called a parabola.",
        he: "כך נע גוף אחרי שנזרק, כשרק הכבידה פועלת עליו. הוא שומר על המהירות האופקית בזמן שהוא עולה, מאט ונופל, והתוצאה היא עקומה שנקראת פרבולה.",
      },
    },
    {
      question: { en: "Is 45 degrees always the best angle?", he: "האם 45 מעלות היא תמיד הזווית הטובה ביותר?" },
      answer: {
        en: "No. It is best only without air, on level ground, and if you can launch equally fast at every angle. Athletes usually do best between about 20° and 40°.",
        he: "לא. היא הטובה ביותר רק בלי אוויר, על קרקע אופקית, ואם אפשר לשגר באותה מהירות בכל זווית. ספורטאים מצליחים בדרך כלל הכי טוב בין 20° ל־40° בערך.",
      },
    },
    {
      question: { en: "Does a heavier ball fly farther?", he: "האם כדור כבד עף רחוק יותר?" },
      answer: {
        en: "Without air the mass makes no difference. In air, of two balls of the same size launched equally fast, the heavier one goes farther, because the same drag slows it less. Throwing a heavy ball that fast is harder, of course.",
        he: "בלי אוויר המסה לא משנה. באוויר, מבין שני כדורים באותו גודל ובאותה מהירות שיגור, הכבד מגיע רחוק יותר, כי אותו גרר מאט אותו פחות. כמובן, קשה יותר לזרוק כדור כבד במהירות כזאת.",
      },
    },
    {
      question: { en: "What is the velocity at the highest point?", he: "מהי המהירות בנקודה הגבוהה ביותר?" },
      answer: {
        en: "Not zero, unless the throw was straight up. The vertical part is zero for an instant, but the sideways part is the same as at launch. The acceleration there is still 9.8 m/s² downwards.",
        he: "לא אפס, אלא אם הזריקה הייתה ישר למעלה. החלק האנכי הוא אפס לרגע, אבל החלק האופקי זהה לזה שהיה בשיגור. התאוצה שם היא עדיין ⁦9.8 m/s²⁩ כלפי מטה.",
      },
    },
    {
      question: {
        en: "Does a bullet fall as fast as one that is dropped?",
        he: "האם קליע שנורה נופל באותו קצב כמו קליע שנשמט?",
      },
      answer: {
        en: "Without air, yes: fired level over flat ground, it would land at the same moment as one dropped from the same height. In air the match is only rough, because drag on a fast bullet also acts on its fall.",
        he: "בלי אוויר, כן: אם יורים אותו אופקית מעל קרקע שטוחה, הוא ינחת באותו רגע כמו קליע שנשמט מאותו גובה. באוויר ההתאמה רק גסה, כי הגרר על קליע מהיר משפיע גם על הנפילה שלו.",
      },
    },
  ],
  related: [
    "range",
    "parabola",
    "monkey-and-hunter",
    "free-fall",
    "terminal-velocity",
    "drag",
    "vector",
    "escape-velocity",
  ],
  links: [
    {
      url: "https://arxiv.org/pdf/physics/0601148",
      label: {
        en: "Throwing and jumping for maximum horizontal range (Nicholas Linthorne)",
        he: "זריקה וקפיצה לטווח אופקי מרבי (ניקולס לינת׳ורן)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://ojs.ub.uni-konstanz.de/cpa/article/view/653/578",
      label: {
        en: "The optimum take-off angle in the long jump",
        he: "זווית הניתור הטובה ביותר בקפיצה לרוחק",
      },
      publisher: "International Society of Biomechanics in Sports",
    },
    {
      url: "https://arxiv.org/pdf/1007.3689",
      label: {
        en: "The optimal angle of release in shot put (Alexander Lenz, Florian Rappl)",
        he: "זווית השחרור הטובה ביותר בהדיפת כדור ברזל (אלכסנדר לנץ, פלוריאן ראפל)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://www.trackman.com/blog/golf/launch-angle",
      label: {
        en: "Launch angle of golf drives, tour averages",
        he: "זווית השיגור של חבטות פתיחה בגולף, ממוצעי הסבבים",
      },
      publisher: "Trackman",
    },
    {
      url: "https://www.golfmonthly.com/tour/how-far-pga-tour-players-hit-every-club-in-the-bag",
      label: {
        en: "Ball speed and carry on the PGA Tour, 2023 data",
        he: "מהירות הכדור ומרחק המעוף בסבב ה־⁦PGA⁩, נתוני 2023",
      },
      publisher: "Golf Monthly",
    },
    {
      url: "https://tht.fangraphs.com/going-deep-on-goin-deep/",
      label: {
        en: "Fly ball distance against launch angle (Alan Nathan)",
        he: "מרחק החבטה בבייסבול מול זווית השיגור (אלן נייתן)",
      },
      publisher: "The Hardball Times",
    },
    {
      url: "https://www.scientificamerican.com/article/the-math-behind-the-perfect-free-throw/",
      label: { en: "The math behind the perfect free throw", he: "המתמטיקה של זריקת העונשין המושלמת" },
      publisher: "Scientific American",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_244to279.html",
      label: {
        en: "Galileo's Two New Sciences, the Fourth Day",
        he: "שני מדעים חדשים של גלילאו, היום הרביעי",
      },
      publisher: "University of Virginia",
    },
    {
      url: "https://galileo.library.rice.edu/lib/student_work/experiment95/paraintr.html",
      label: { en: "Galileo's table experiments on projectiles", he: "ניסויי השולחן של גלילאו בתנועת קליע" },
      publisher: "The Galileo Project, Rice University",
    },
    {
      url: "https://www.mpiwg-berlin.mpg.de/sites/default/files/migrated/p97.pdf",
      label: {
        en: "Hunting the White Elephant: when Galileo found the parabola",
        he: "הציד אחר הפיל הלבן: מתי גלילאו מצא את הפרבולה",
      },
      publisher: "Max Planck Institute for the History of Science",
    },
    {
      url: "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/9D6444B26F343C00F32FA782AD279CE5/S0269889701000448a.pdf/discovery_of_the_parabolic_shape_of_the_projectile_trajectory.pdf",
      label: {
        en: "Galileo, Cavalieri and the parabola (Emil Wohlwill)",
        he: "גלילאו, קוואליירי והפרבולה (אמיל וולוויל)",
      },
      publisher: "Science in Context, Cambridge University Press",
    },
    {
      url: "https://arxiv.org/pdf/1804.00716",
      label: {
        en: "Aristotle, projectiles and guns: Tartaglia, Harriot and Robins",
        he: "אריסטו, קליעים ותותחים: טרטליה, הריוט ורובינס",
      },
      publisher: "arXiv",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Harriot/",
      label: { en: "Thomas Harriot", he: "תומס הריוט" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Torricelli.pdf",
      label: {
        en: "Torricelli, from the Dictionary of Scientific Biography",
        he: "טוריצ׳לי, מתוך המילון לביוגרפיה מדעית",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookII-II",
      label: { en: "Newton's Principia, Book II, Section II", he: "הפרינקיפיה של ניוטון, ספר 2, חלק 2" },
      publisher: "Wikisource",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Robins.html",
      label: { en: "Benjamin Robins and the ballistic pendulum", he: "בנג׳מין רובינס והמטוטלת הבליסטית" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Projectile_motion",
      label: {
        en: "Projectile motion, with the paths of long-range missiles",
        he: "תנועת קליע, עם מסלולי טילים ארוכי טווח",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/ENIAC",
      label: { en: "ENIAC", he: "⁦ENIAC⁩" },
      publisher: "Wikipedia",
    },
  ],
};
