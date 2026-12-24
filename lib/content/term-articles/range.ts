import type { TermArticle } from "./types";

export const range: TermArticle = {
  seo: {
    title: { en: "Range in Physics: Formula, Speed and Real Distances", he: "טווח בפיזיקה: נוסחה, מהירות ומרחקים אמיתיים" },
    description: {
      en: "Range is how far a projectile lands from its launch. See why twice the speed gives four times the range, what air does to it, and real record distances.",
      he: "הטווח הוא המרחק בין מקום השיגור של קליע למקום הנחיתה. ראו למה מהירות כפולה נותנת טווח גדול פי ארבעה, מה האוויר עושה לו, ומה הם שיאי המרחק.",
    },
  },
  definition: [
    {
      en: "The range of a projectile is the horizontal distance from the place where it is launched to the place where it lands. Without air and over level ground it depends on three things: the launch speed, the launch angle and the strength of gravity.",
      he: "הטווח של קליע הוא המרחק האופקי בין המקום שבו הוא משוגר למקום שבו הוא נוחת. בלי אוויר ועל קרקע אופקית הוא תלוי בשלושה דברים: במהירות השיגור, בזווית השיגור ובעוצמת הכבידה.",
    },
    {
      en: "Speed counts most, because it enters as a square. A faster ball crosses the ground more quickly, and it also stays up longer. Twice the speed gives twice the pace and twice the time in the air, so four times the range.",
      he: "המהירות חשובה מכולם, כי היא נכנסת בריבוע. כדור מהיר יותר מתקדם מהר יותר מעל הקרקע, וגם נשאר באוויר זמן רב יותר. מהירות כפולה נותנת קצב כפול וזמן כפול באוויר, ולכן טווח גדול פי ארבעה.",
    },
    {
      scene: "RangeSpeedScene",
      caption: {
        en: "Twice the launch speed gives four times the range, but not in air. The second throw starts twice as fast as the first, at the same angle. Change the speed and the angle, then choose a ball and see how far the factor falls below four.",
        he: "מהירות שיגור כפולה נותנת טווח גדול פי ארבעה, אבל לא באוויר. הזריקה השנייה יוצאת במהירות כפולה מהראשונה, באותה זווית. שנו את המהירות ואת הזווית, ואחר כך בחרו כדור וראו כמה היחס יורד מתחת לארבע.",
      },
    },
    {
      en: "The range is not the length of the path. A ball launched at 45° travels along a curve that is about 15% longer than its range. On level ground the range is the size of the [[term:vector|displacement]], the straight line from start to finish.",
      he: "הטווח אינו אורך המסלול. כדור ששוגר ב־45° עובר לאורך עקומה שארוכה מהטווח ב־15% בערך. על קרקע אופקית הטווח הוא הגודל של [[term:vector|ההעתק]], הקו הישר מההתחלה לסוף.",
    },
  ],
  sections: [
    {
      title: { en: "The angle", he: "הזווית" },
      blocks: [
        {
          en: "The angle divides the launch speed between pace over the ground and time in the air. The range is the product of the two, and it is greatest at 45°, where it equals $v_0^2/g$. A pair of angles such as 30° and 60°, one as far below 45° as the other is above, gives the same range.",
          he: "הזווית מחלקת את מהירות השיגור בין התקדמות מעל הקרקע לבין זמן באוויר. הטווח הוא המכפלה של השניים, והוא הגדול ביותר ב־45°, ושם הוא שווה ל־$v_0^2/g$. זוג זוויות כמו 30° ו־60°, שאחת מהן קטנה מ־45° באותה מידה שהאחרת גדולה ממנה, נותן אותו טווח.",
        },
        {
          en: "Real throws rarely follow this rule. Air shifts the best angle below 45°, by a few degrees for a baseball and by more than ten for a table tennis ball. The lighter a ball is for its size, the larger the shift.",
          he: "זריקות אמיתיות כמעט אף פעם לא מצייתות לכלל הזה. האוויר מוריד את הזווית הטובה ביותר מתחת ל־45°, בכמה מעלות לכדור בייסבול וביותר מעשר לכדור טניס שולחן. ככל שהכדור קל יותר ביחס לגודלו, השינוי גדול יותר.",
        },
        {
          scene: "ProjectileDragScene",
          caption: {
            en: "The best angle and the greatest range of three balls in air. The dashed lines belong to the same throw without air. Compare the shot, which hardly notices the air, with the table tennis ball, which loses four fifths of its range at 45°.",
            he: "הזווית הטובה ביותר והטווח הגדול ביותר של שלושה כדורים באוויר. הקווים המקווקווים שייכים לאותה זריקה בלי אוויר. השוו בין כדור הברזל, שכמעט לא מרגיש את האוויר, לכדור טניס השולחן, שמאבד ארבע חמישיות מהטווח שלו ב־45°.",
          },
        },
        {
          en: "The article on [[term:projectile-motion|projectile motion]] follows the angle further: into sport, where the body and not the air sets the limit, and to throws that end lower or higher than they began.",
          he: "הערך על [[term:projectile-motion|תנועת קליע]] ממשיך עם הזווית: אל הספורט, ששם הגוף ולא האוויר קובע את הגבול, ואל זריקות שמסתיימות נמוך או גבוה מנקודת ההתחלה.",
        },
      ],
    },
    {
      title: { en: "Gravity and other worlds", he: "כבידה ועולמות אחרים" },
      blocks: [
        {
          en: "Weaker gravity gives a longer range in the same proportion. A ball launched at 20 m/s and 45° goes 41 m on Earth. On Mars, without air, it would go 108 m, and on the Moon 247 m.",
          he: "כבידה חלשה יותר נותנת טווח ארוך יותר, באותו יחס. כדור ששוגר ב־⁦20 m/s⁩ וב־45° מגיע ל־⁦41 m⁩ על כדור הארץ. על מאדים, בלי אוויר, הוא היה מגיע ל־⁦108 m⁩, ועל הירח ל־⁦247 m⁩.",
        },
        {
          en: "The Moon has seen a real test. In February 1971 the astronaut Alan Shepard hit two golf balls there and joked that the second went for \"miles and miles\". An analysis of the photographs published in 2021 put it at 40 yards, about 37 m. A stiff spacesuit had forced him to swing with one arm. With the same launch on Earth, and no air, the ball would have gone 6 m.",
          he: "על הירח כבר נערך מבחן אמיתי. בפברואר 1971 חבט שם האסטרונאוט אלן שפרד בשני כדורי גולף, והתבדח שהשני עף ״מיילים על גבי מיילים״. ניתוח של הצילומים שפורסם ב־2021 קבע 40 יארד, כ־⁦37 m⁩. חליפת החלל הנוקשה אילצה אותו להניף את המקל ביד אחת. באותו שיגור על כדור הארץ, בלי אוויר, הכדור היה מגיע ל־⁦6 m⁩.",
        },
      ],
    },
    {
      title: { en: "Why guns fall short", he: "למה תותחים לא מגיעים לטווח המחושב" },
      blocks: [
        {
          en: "In air a higher launch speed helps less and less. [[term:drag|Drag]] grows with the square of the speed. A ball that starts well above its [[term:terminal-velocity|terminal velocity]] loses most of the extra speed in the first part of the flight. For a baseball the step from 30 to 60 m/s makes the range 2.3 times as long and not four times.",
          he: "באוויר, מהירות שיגור גבוהה יותר עוזרת פחות ופחות. [[term:drag|הגרר]] גדל עם ריבוע המהירות. כדור שיוצא הרבה מעל [[term:terminal-velocity|המהירות הסופית]] שלו מאבד את רוב תוספת המהירות בחלק הראשון של המעוף. בכדור בייסבול, המעבר מ־30 ל־⁦60 m/s⁩ מאריך את הטווח פי 2.3 ולא פי ארבעה.",
        },
        {
          en: "In 1742 Benjamin Robins published *New Principles of Gunnery*, with experiments on the resistance of the air. They showed that for a fast bullet the air is no small correction to the parabola. It is the largest force on the bullet.",
          he: "ב־1742 פרסם בנג׳מין רובינס את *עקרונות חדשים של התותחנות*, עם ניסויים על התנגדות האוויר. הם הראו שלכדור רובה מהיר האוויר הוא לא תיקון קטן לפרבולה. הוא הכוח הגדול ביותר שפועל על הכדור.",
        },
        {
          en: "One way round the problem is to leave the dense air quickly. The Paris Gun of 1918 fired shells at 1640 m/s that rose to 42 km and came down up to 130 km away. In a vacuum the same speed would have carried them about 280 km.",
          he: "דרך אחת לעקוף את הבעיה היא לצאת מהר מהאוויר הצפוף. תותח פריז מ־1918 ירה פגזים ב־⁦1640 m/s⁩, והם עלו לגובה ⁦42 km⁩ ונפלו במרחק של עד ⁦130 km⁩. בריק, אותה מהירות הייתה נושאת אותם כ־⁦280 km⁩.",
        },
      ],
    },
    {
      title: { en: "When the ground is not flat", he: "כשהקרקע לא שטוחה" },
      blocks: [
        {
          en: "The formula takes the ground as flat and gravity as the same all along the path. For a throw that is as good as exact. At ranges of hundreds of kilometres the surface curves away under the projectile, which then flies farther than the formula says: 0.8% farther at 1 km/s, and 22% farther at 5 km/s. The figure in the article on the [[term:parabola|parabola]] shows why.",
          he: "הנוסחה מניחה שהקרקע שטוחה ושהכבידה זהה לאורך כל המסלול. לזריקה זה כמעט מדויק לגמרי. בטווחים של מאות קילומטרים פני הקרקע מתעקלים ומתרחקים מתחת לקליע, ולכן הוא עף רחוק יותר ממה שהנוסחה אומרת: ב־0.8% יותר ב־⁦1 km/s⁩, וב־22% יותר ב־⁦5 km/s⁩. האיור בערך על [[term:parabola|הפרבולה]] מראה למה.",
        },
        {
          en: "There is an upper end. At about 7.9 km/s, launched level and without air, the projectile falls exactly as fast as the ground curves away. It comes back to its starting point from behind, and the word range loses its meaning: the projectile is in orbit.",
          he: "יש גם גבול עליון. ב־⁦7.9 km/s⁩ בערך, בשיגור אופקי ובלי אוויר, הקליע נופל בדיוק באותו קצב שבו הקרקע מתעקלת ומתרחקת ממנו. הוא חוזר לנקודת ההתחלה מאחור, והמילה טווח מאבדת את המשמעות שלה: הקליע במסלול סביב כדור הארץ.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "R = \\frac{v_0^2\\sin 2\\theta}{g}",
      text: {
        en: "Range over level ground without air. The square of the speed makes the largest difference.",
        he: "הטווח על קרקע אופקית בלי אוויר. ריבוע המהירות משפיע יותר מכול.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    },
    {
      tex: "R_{\\max} = \\frac{v_0^2}{g}",
      text: {
        en: "Greatest range over level ground, at 45°. Turned round, it gives the least speed that can cover a distance: the square root of gR.",
        he: "הטווח הגדול ביותר על קרקע אופקית, ב־45°. בכיוון ההפוך, הנוסחה נותנת את המהירות הקטנה ביותר שמספיקה למרחק נתון: השורש הריבועי של gR.",
      },
    },
    {
      tex: "R = v_0\\cos\\theta\\; T",
      text: {
        en: "Horizontal speed times the time in the air. This holds for any landing height, as long as there is no air.",
        he: "המהירות האופקית כפול הזמן באוויר. זה נכון לכל גובה נחיתה, כל עוד אין אוויר.",
      },
    },
    {
      tex: "R = \\frac{v_0\\cos\\theta}{g}\\left(v_0\\sin\\theta + \\sqrt{v_0^2\\sin^2\\theta + 2gh}\\right)",
      text: {
        en: "Range when the launch point is a height h above the landing point. With h = 0 it is the first formula again.",
        he: "הטווח כשנקודת השיגור נמצאת בגובה h מעל נקודת הנחיתה. ב־⁦h = 0⁩ זו שוב הנוסחה הראשונה.",
      },
    },
    {
      tex: "R_{\\max} = \\frac{v_0}{g}\\sqrt{v_0^2 + 2gh}",
      text: {
        en: "Greatest range from the height h, reached at an angle below 45°.",
        he: "הטווח הגדול ביותר מגובה h, שמתקבל בזווית קטנה מ־45°.",
      },
    },
  ],
  table: {
    title: { en: "How far things have been thrown and fired", he: "כמה רחוק זרקו וירו דברים" },
    intro: {
      en: "The last column is the least launch speed that would cover the distance over level ground without air. Most of the real launches were faster, because of the air and because few throws leave at 45°. The shot needs a little less, since it leaves the hand about 2 m above the ground. Discus and javelin are partly carried by the air, and a good javelin throw goes farther than it would without any.",
      he: "העמודה האחרונה היא מהירות השיגור הקטנה ביותר שהייתה מספיקה למרחק הזה על קרקע אופקית בלי אוויר. רוב השיגורים האמיתיים היו מהירים יותר, בגלל האוויר ומפני שרק מעט זריקות יוצאות ב־45°. לכדור הברזל מספיק קצת פחות, כי הוא עוזב את היד בגובה של כ־⁦2 m⁩ מעל הקרקע. את הדיסקוס ואת הכידון האוויר גם נושא במידת מה, וזריקת כידון טובה מגיעה רחוק יותר ממה שהייתה מגיעה בלי אוויר.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Distance", he: "מרחק" },
      { en: "Who and when", he: "מי ומתי" },
      { en: "Least speed without air", he: "המהירות הקטנה ביותר בלי אוויר" },
    ],
    rows: [
      [
        { en: "Shot, 7.26 kg", he: "כדור ברזל, ⁦7.26 kg⁩" },
        "23.56 m",
        { en: "Ryan Crouser, 2023", he: "ריאן קראוזר, 2023" },
        "15 m/s",
      ],
      [
        { en: "Golf ball on the Moon", he: "כדור גולף על הירח" },
        { en: "About 37 m", he: "כ־⁦37 m⁩" },
        { en: "Alan Shepard, 1971", he: "אלן שפרד, 1971" },
        { en: "8 m/s, in lunar gravity", he: "⁦8 m/s⁩, בכבידה של הירח" },
      ],
      [
        { en: "Discus, men", he: "דיסקוס, גברים" },
        "75.56 m",
        { en: "Mykolas Alekna, 2025", he: "מיקולאס אלקנה, 2025" },
        "27 m/s",
      ],
      [
        { en: "Hammer, men", he: "פטיש, גברים" },
        "86.74 m",
        { en: "Yuriy Sedykh, 1986", he: "יורי סדיך, 1986" },
        "29 m/s",
      ],
      [
        { en: "Javelin, men", he: "כידון, גברים" },
        "98.48 m",
        { en: "Jan Železný, 1996", he: "יאן ז׳לזני, 1996" },
        "31 m/s",
      ],
      [
        { en: "Baseball, thrown", he: "כדור בייסבול, בזריקה" },
        "135.89 m",
        { en: "Glen Gorbous, 1957", he: "גלן גורבוס, 1957" },
        "37 m/s",
      ],
      [
        { en: "Shell of the Paris Gun", he: "פגז של תותח פריז" },
        { en: "Up to 130 km", he: "עד ⁦130 km⁩" },
        { en: "German army, 1918", he: "צבא גרמניה, 1918" },
        { en: "1130 m/s; the real speed was 1640 m/s", he: "⁦1130 m/s⁩; המהירות האמיתית הייתה ⁦1640 m/s⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1537",
      title: { en: "The gunners' question", he: "השאלה של התותחנים" },
      text: {
        en: "Niccolò Tartaglia argues that a gun shoots farthest at 45°. The friend who had asked him thinks the angle too high, and in air that is right.",
        he: "ניקולו טרטליה טוען שתותח יורה הכי רחוק ב־45°. הידיד ששאל אותו חושב שהזווית גבוהה מדי, ובאוויר הוא צודק.",
      },
    },
    {
      year: "1638",
      title: { en: "A reason for 45°", he: "נימוק ל־45°" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] derives it from the parabola in *Two New Sciences*, and shows that angles equally far from 45° have equal ranges.",
        he: "[[person:galileo-galilei|גלילאו]] גוזר זאת מהפרבולה ב*שני מדעים חדשים*, ומראה שלזוויות שרחוקות מ־45° באותה מידה יש טווחים שווים.",
      },
    },
    {
      year: "1644",
      title: { en: "Tables for gunners", he: "טבלאות לתותחנים" },
      text: {
        en: "[[person:evangelista-torricelli|Evangelista Torricelli]] extends the theory to every angle of launch. His last table gives the angle needed for a given distance, once the greatest range of the gun is known.",
        he: "[[person:evangelista-torricelli|אוונג׳ליסטה טוריצ׳לי]] מרחיב את התאוריה לכל זווית שיגור. הטבלה האחרונה שלו נותנת את הזווית הדרושה למרחק נתון, אם יודעים את הטווח הגדול ביותר של התותח.",
      },
    },
    {
      year: "1742",
      title: { en: "The air is measured", he: "מודדים את האוויר" },
      text: {
        en: "Benjamin Robins publishes *New Principles of Gunnery*. He measures the speed of bullets with a heavy pendulum that catches them.",
        he: "בנג׳מין רובינס מפרסם את *עקרונות חדשים של התותחנות*. הוא מודד את המהירות של כדורי רובה בעזרת מטוטלת כבדה שתופסת אותם.",
      },
    },
    {
      year: "1918",
      title: { en: "130 kilometres", he: "130 קילומטר" },
      text: {
        en: "From 23 March the Paris Gun shells the city from 120 km away. Its shells fly for about three minutes and rise to 42 km.",
        he: "מ־23 במרץ תותח פריז מפגיז את העיר ממרחק ⁦120 km⁩. הפגזים שלו עפים כשלוש דקות ועולים לגובה ⁦42 km⁩.",
      },
    },
    {
      year: "1971",
      title: { en: "A golf shot on the Moon", he: "חבטת גולף על הירח" },
      text: {
        en: "Alan Shepard hits two balls with a club head fixed to a sampling tool. They land 24 and 40 yards away, according to an analysis made fifty years later.",
        he: "אלן שפרד חובט בשני כדורים בעזרת ראש של מקל גולף שחובר לכלי לאיסוף דגימות. הם נוחתים במרחק 24 ו־40 יארד, לפי ניתוח שנעשה חמישים שנה אחר כך.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the range of a projectile?", he: "מה הוא הטווח של קליע?" },
      answer: {
        en: "The horizontal distance between launch and landing. On level ground without air it is $v_0^2\\sin 2\\theta/g$.",
        he: "המרחק האופקי בין השיגור לנחיתה. על קרקע אופקית בלי אוויר הוא $v_0^2\\sin 2\\theta/g$.",
      },
    },
    {
      question: { en: "Which angle gives the greatest range?", he: "איזו זווית נותנת את הטווח הגדול ביותר?" },
      answer: {
        en: "45°, if there is no air, the ground is level and the launch speed is the same at every angle. With air, or from a raised launch point, the best angle is lower.",
        he: "45°, אם אין אוויר, הקרקע אופקית ומהירות השיגור זהה בכל זווית. באוויר, או מנקודת שיגור גבוהה, הזווית הטובה ביותר קטנה יותר.",
      },
    },
    {
      question: { en: "Does a heavier object have a greater range?", he: "האם לגוף כבד יותר יש טווח גדול יותר?" },
      answer: {
        en: "Not without air. In air it does: at equal size and launch speed the drag is the same, and it takes less speed from the heavier ball, which lands farther away.",
        he: "בלי אוויר לא. באוויר כן: באותו גודל ובאותה מהירות שיגור הגרר שווה, והוא מוריד פחות מהירות מהכדור הכבד יותר, ולכן הכדור הזה נוחת רחוק יותר.",
      },
    },
    {
      question: { en: "What happens to the range if the speed doubles?", he: "מה קורה לטווח כשהמהירות מוכפלת?" },
      answer: {
        en: "Without air it becomes four times as long at any angle. In air it grows by less: about three times for a baseball going from 15 to 30 m/s.",
        he: "בלי אוויר הוא גדל פי ארבעה, בכל זווית. באוויר הוא גדל פחות: בערך פי שלושה לכדור בייסבול שעובר מ־15 ל־⁦30 m/s⁩.",
      },
    },
    {
      question: { en: "Why do 30° and 60° give the same range?", he: "למה 30° ו־60° נותנות אותו טווח?" },
      answer: {
        en: "The flat throw is 1.7 times as fast across the ground, and the steep one stays in the air 1.7 times as long. The two effects cancel exactly.",
        he: "הזריקה השטוחה מהירה פי 1.7 מעל הקרקע, והזריקה התלולה נשארת באוויר זמן ארוך פי 1.7. שתי ההשפעות מתקזזות בדיוק.",
      },
    },
  ],
  related: [
    "projectile-motion",
    "parabola",
    "drag",
    "terminal-velocity",
    "free-fall",
    "escape-velocity",
    "monkey-and-hunter",
  ],
  links: [
    {
      url: "https://ojs.ub.uni-konstanz.de/cpa/article/view/1422/1284",
      label: { en: "The flight of the shot, the discus and the javelin, with the part played by the air", he: "המעוף של כדור הברזל, הדיסקוס והכידון, והתפקיד של האוויר" },
      publisher: "International Society of Biomechanics in Sports",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_244to279.html",
      label: { en: "Galileo's Two New Sciences, the Fourth Day", he: "״שני מדעים חדשים״ של גלילאו, היום הרביעי" },
      publisher: "University of Virginia",
    },
    {
      url: "https://arxiv.org/pdf/1804.00716",
      label: { en: "Aristotle, projectiles and guns: Tartaglia, Harriot and Robins", he: "אריסטו, קליעים ותותחים: טרטליה, הריוט ורובינס" },
      publisher: "arXiv",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Torricelli.pdf",
      label: { en: "Torricelli, from the Dictionary of Scientific Biography", he: "טוריצ׳לי, מתוך המילון לביוגרפיה מדעית" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Robins/",
      label: { en: "Benjamin Robins", he: "בנג׳מין רובינס" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Paris_Gun",
      label: { en: "Paris Gun", he: "תותח פריז" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.astronomy.com/observing/alan-shepard-smacked-golf-balls-on-the-moon-and-now-we-know-where-they-landed/",
      label: { en: "Alan Shepard's golf balls on the Moon, and where they landed", he: "כדורי הגולף של אלן שפרד על הירח, והיכן נחתו" },
      publisher: "Astronomy",
    },
    {
      url: "https://guinnessworldrecords.com/news/2024/11/how-oldest-person-to-walk-on-the-moon-sparked-50-year-mystery-with-famous-golf-swing",
      label: { en: "The mystery of the golf swing on the Moon", he: "התעלומה של חבטת הגולף על הירח" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://en.wikipedia.org/wiki/List_of_world_records_in_athletics",
      label: { en: "List of world records in athletics", he: "רשימת שיאי העולם באתלטיקה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Glen_Gorbous",
      label: { en: "Glen Gorbous", he: "גלן גורבוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
      label: { en: "Moon fact sheet", he: "דף נתונים על הירח" },
      publisher: "NASA",
    },
  ],
};
