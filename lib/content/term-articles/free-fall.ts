import type { TermArticle } from "./types";

export const freeFall: TermArticle = {
  seo: {
    title: { en: "What Is Free Fall? Definition, Formulas and Examples", he: "מהי נפילה חופשית? הגדרה, נוסחאות ודוגמאות" },
    description: {
      en: "Free fall is motion with gravity as the only force. Why everything falls alike, how long a drop takes, and why astronauts in orbit are falling too.",
      he: "נפילה חופשית היא תנועה שרק הכבידה פועלת בה. למה הכול נופל באותו אופן, כמה זמן נמשכת נפילה, ולמה גם אסטרונאוטים במסלול נופלים.",
    },
  },
  definition: [
    {
      en: "Free fall is motion in which gravity is the only force acting. Nothing holds the body up, nothing pushes it, and there is no air in the way.",
      he: "נפילה חופשית היא תנועה שבה הכבידה היא הכוח היחיד שפועל. שום דבר לא מחזיק את הגוף, שום דבר לא דוחף אותו, ואין אוויר בדרך.",
    },
    {
      en: "Near the Earth's surface a body in free fall gains 9.81 m/s of downward speed in every second, whatever its mass. After one second it moves at 9.8 m/s and after two at 19.6 m/s. This rate is the [[term:gravitational-acceleration|gravitational acceleration]], g.",
      he: "סמוך לפני כדור הארץ, גוף בנפילה חופשית צובר ⁦9.81 m/s⁩ כלפי מטה בכל שנייה, ולא משנה מה המסה שלו. אחרי שנייה אחת הוא נע ב־⁦9.8 m/s⁩, ואחרי שתיים ב־⁦19.6 m/s⁩. הקצב הזה הוא [[term:gravitational-acceleration|תאוצת הכובד]], g.",
    },
    {
      en: "The word *fall* misleads a little. A ball thrown straight up is in free fall from the moment it leaves the hand, on the way up as well as on the way down, because gravity alone acts on it. It loses 9.81 m/s every second while it rises and gains it back while it drops. A satellite is in free fall as well, and it never lands.",
      he: "המילה *נפילה* קצת מטעה. כדור שנזרק ישר למעלה נמצא בנפילה חופשית מהרגע שעזב את היד, בדרך למעלה כמו בדרך למטה, כי רק הכבידה פועלת עליו. הוא מאבד ⁦9.81 m/s⁩ בכל שנייה כשהוא עולה, ומקבל אותם בחזרה כשהוא יורד. גם לוויין נמצא בנפילה חופשית, והוא לא נוחת אף פעם.",
    },
    {
      scene: "FreeFallScene",
      caption: {
        en: "A hammer and a feather, dropped with and without air. Choose Vacuum, and both reach the floor 2.2 m below after 0.67 s. In air the feather soon stops gaining speed and lands long after the hammer.",
        he: "פטיש ונוצה נופלים, עם אוויר ובלי אוויר. בחרו ״ריק״, ושניהם מגיעים לרצפה, ⁦2.2 m⁩ למטה, אחרי ⁦0.67 s⁩. באוויר הנוצה מפסיקה מהר מאוד לצבור מהירות, ונוחתת הרבה אחרי הפטיש.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why heavy and light fall alike", he: "למה כבד וקל נופלים אותו דבר" },
      blocks: [
        {
          en: "A brick that weighs ten times as much as a pebble is pulled ten times as hard. It should fall faster, one might think. But it also has ten times the [[term:mass|mass]], and so it is ten times harder to set moving. The two effects cancel exactly:",
          he: "לבנה ששוקלת פי עשרה מחלוק נחל נמשכת בכוח גדול פי עשרה. אפשר היה לחשוב שהיא צריכה ליפול מהר יותר. אבל גם [[term:mass|המסה]] שלה גדולה פי עשרה, ולכן קשה פי עשרה להניע אותה. שתי ההשפעות מבטלות זו את זו בדיוק:",
        },
        { en: "$a = \\frac{F}{m} = \\frac{mg}{m} = g$", he: "$a = \\frac{F}{m} = \\frac{mg}{m} = g$" },
        {
          en: "There is something strange in this. The mass that resists a push and the mass that gravity pulls on could have been two different things. The satellite MICROSCOPE compared how cylinders of titanium and platinum fall around the Earth. Its final results of 2022 show no difference, down to a few parts in 10¹⁵. Einstein took this equality as the starting point of his theory of gravity, and it is known as the [[term:equivalence-principle|equivalence principle]].",
          he: "יש בזה משהו מוזר. המסה שמתנגדת לדחיפה והמסה שהכבידה מושכת יכלו להיות שני דברים שונים. הלוויין ⁦MICROSCOPE⁩ השווה איך גלילים של טיטניום ושל פלטינה נופלים סביב כדור הארץ. התוצאות הסופיות שלו, מ־2022, לא מראות שום הבדל, עד כדי כמה חלקים ב־10¹⁵. איינשטיין לקח את השוויון הזה כנקודת המוצא של תורת הכבידה שלו, והוא נקרא [[term:equivalence-principle|עקרון השקילות]].",
        },
      ],
    },
    {
      title: { en: "How long and how fast", he: "כמה זמן וכמה מהר" },
      blocks: [
        {
          en: "From rest, the speed grows in step with the time, $v = gt$, and the distance with the square of the time, $h = \\tfrac{1}{2}gt^2$. Turned round, the second gives the time for a known height. A drop of 20 m takes 2.02 s and ends at 19.8 m/s, which is 71 km/h. For twice the time you need four times the height.",
          he: "ממנוחה, המהירות גדלה ביחס ישר לזמן, $v = gt$, והמרחק ביחס ישר לריבוע הזמן, $h = \\tfrac{1}{2}gt^2$. אם הופכים את הנוסחה השנייה, מקבלים את הזמן לגובה ידוע. נפילה מ־⁦20 m⁩ נמשכת ⁦2.02 s⁩ ומסתיימת ב־⁦19.8 m/s⁩, שהם ⁦71 km/h⁩. כדי ליפול זמן כפול צריך גובה גדול פי ארבעה.",
        },
        {
          scene: "FallWorldsScene",
          caption: {
            en: "The same fall on the Moon, Mars, the Earth and Jupiter. The marks show the ball every half second. A stronger pull shortens the fall, but the growing gaps between the marks follow the same pattern everywhere.",
            he: "אותה נפילה על הירח, על מאדים, על כדור הארץ ועל צדק. הסימונים מראים את הכדור בכל חצי שנייה. משיכה חזקה יותר מקצרת את הנפילה, אבל הרווחים בין הסימונים גדלים לפי אותו דפוס בכל מקום.",
          },
        },
        {
          en: "In equal times from rest the distances go as 1, 3, 5, 7 and so on. The pattern does not depend on g, so it gives away steady acceleration on any world, even in a film of unknown origin. The [[/classical-mechanics/motion-in-a-straight-line|topic on motion in a straight line]] shows how Galileo found it on a ramp.",
          he: "בזמנים שווים, החל ממנוחה, המרחקים הם ביחס 1, 3, 5, 7 וכן הלאה. הדפוס לא תלוי ב־g, ולכן הוא מסגיר תאוצה קבועה בכל עולם, אפילו בסרטון שלא ידוע היכן צולם. [[/classical-mechanics/motion-in-a-straight-line|הנושא על תנועה בקו ישר]] מראה איך גלילאו מצא אותו במישור משופע.",
        },
      ],
    },
    {
      title: { en: "What air changes", he: "מה האוויר משנה" },
      blocks: [
        {
          en: "In air a second force appears, [[term:drag|drag]], which grows with the speed. Strictly, the fall is then no longer free. For a stone dropped from a few metres the difference is too small to see. For a feather or a sheet of paper it is nearly everything. Crumple the paper into a ball, and it falls almost like the stone, though its weight is the same: shape matters, not only weight.",
          he: "באוויר מופיע כוח שני, [[term:drag|הגרר]], שגדל עם המהירות. אם מדייקים, הנפילה כבר לא חופשית. באבן שנופלת מגובה של כמה מטרים ההבדל קטן מכדי לראות אותו. בנוצה או בדף נייר הוא כמעט הכול. קמטו את הדף לכדור, והוא ייפול כמעט כמו האבן, אף שהמשקל שלו לא השתנה: גם הצורה קובעת, לא רק המשקל.",
        },
        {
          en: "If a fall lasts long enough, drag grows until it equals the weight. From then on the speed stays constant, at the [[term:terminal-velocity|terminal velocity]]. Skydivers call the time before the parachute opens “free fall”, but for most of it they move at a steady speed. In the language of physics, that is the opposite of free fall.",
          he: "אם הנפילה נמשכת מספיק זמן, הגרר גדל עד שהוא שווה למשקל. מאותו רגע המהירות נשארת קבועה, וזו [[term:terminal-velocity|המהירות הסופית]]. צנחנים קוראים לזמן שלפני פתיחת המצנח ״נפילה חופשית״, אבל ברובו הם נעים במהירות קבועה. בשפה של הפיזיקה זה ההפך מנפילה חופשית.",
        },
        {
          en: "To get the real thing on the Earth, one must take the air away. NASA drops experiments down a shaft in Cleveland, Ohio, pumped empty of air. They fall 132 m in 5.18 s. The tower in Bremen gives 4.74 s for a simple drop and 9.3 s if a catapult first throws the capsule up from the bottom. The capsule is in free fall on the way up too.",
          he: "כדי לקבל על כדור הארץ את הדבר האמיתי, צריך לסלק את האוויר. נאס״א מפילה ניסויים בפיר בקליבלנד שבאוהיו, שהאוויר נשאב ממנו. הם נופלים ⁦132 m⁩ ב־⁦5.18 s⁩. המגדל בברמן נותן ⁦4.74 s⁩ בנפילה פשוטה, ו־⁦9.3 s⁩ אם קטפולטה זורקת קודם את הקפסולה מהתחתית למעלה. הקפסולה בנפילה חופשית גם בדרך למעלה.",
        },
      ],
    },
    {
      title: { en: "Falling around the Earth", he: "ליפול סביב כדור הארץ" },
      blocks: [
        {
          en: "Inside the falling capsule everything floats. The capsule, the instruments and the air in it all fall alike, so nothing presses on anything else. That is what weightlessness means. It does not mean that gravity is absent.",
          he: "בתוך הקפסולה הנופלת הכול מרחף. הקפסולה, המכשירים והאוויר שבה נופלים כולם באותו אופן, ולכן שום דבר לא לוחץ על שום דבר אחר. זה פירושו של חוסר משקל. הוא לא אומר שאין כבידה.",
        },
        {
          en: "The International Space Station, some 400 km up, is the best-known case. Gravity there is still 89 % of its value on the ground. In one second the station drops about 4.3 m towards the Earth. In the same second it moves 7.7 km sideways, and over that stretch the round Earth curves away by the same 4.3 m. The station falls all the time and gets no closer.",
          he: "תחנת החלל הבינלאומית, בגובה של כ־⁦400 km⁩, היא המקרה המוכר ביותר. הכבידה שם היא עדיין 89% מערכה על הקרקע. בשנייה אחת התחנה נופלת כ־⁦4.3 m⁩ לעבר כדור הארץ. באותה שנייה היא נעה ⁦7.7 km⁩ הצידה, ולאורך הקטע הזה פני כדור הארץ מתעקלים ומתרחקים באותם ⁦4.3 m⁩. התחנה נופלת כל הזמן ולא מתקרבת.",
        },
        {
          en: "In 1907 [[person:albert-einstein|Albert Einstein]], then at the patent office in Bern, had the idea he later called the happiest thought of his life: a person who falls freely does not feel their own weight. In a small falling room no experiment can tell the fall from floating far away from every star. In general relativity free fall is therefore the natural, undisturbed kind of motion, and it is the floor under your feet that pushes you off that path.",
          he: "ב־1907 עלה בדעתו של [[person:albert-einstein|אלברט איינשטיין]], אז עובד במשרד הפטנטים בברן, רעיון שלימים קרא לו המחשבה המאושרת ביותר בחייו: אדם שנופל נפילה חופשית לא מרגיש את משקלו. בחדר קטן שנופל, שום ניסוי לא יכול להבחין בין הנפילה לבין ריחוף הרחק מכל כוכב. לכן ביחסות הכללית הנפילה החופשית היא התנועה הטבעית, שדבר אינו מפריע לה, והרצפה שמתחת לרגליכם היא זו שדוחפת אתכם מהמסלול הזה.",
        },
      ],
    },
    {
      title: { en: "Who found it out", he: "מי גילה זאת" },
      blocks: [
        {
          en: "Aristotle's physics taught that heavier things fall faster in proportion to their weight. The doubts are old. John Philoponus rejected the rule in the 6th century and appealed to the same kind of experiment that Galileo later carried out. In 1586 [[person:simon-stevin|Simon Stevin]] reported that two lead balls, one ten times as heavy as the other, had fallen 30 feet from the church tower in Delft in the same time.",
          he: "הפיזיקה של אריסטו לימדה שגופים כבדים יותר נופלים מהר יותר, ביחס ישר למשקלם. הספקות עתיקים. יוחנן פילופונוס דחה את הכלל במאה ה־6, והסתמך על ניסוי מאותו סוג שגלילאו עשה מאוחר יותר. ב־1586 דיווח [[person:simon-stevin|סימון סטווין]] ששני כדורי עופרת, אחד כבד פי עשרה מהשני, נפלו 30 רגל ממגדל הכנסייה בדלפט באותו זמן.",
        },
        {
          en: "[[person:galileo-galilei|Galileo]] added the law. In *Two New Sciences* of 1638 he described fall as motion that gains equal speed in equal times, drew the rule of squares from it, and tested the rule with balls on a ramp. An early careful test with falling bodies came from the Jesuit Giovanni Battista Riccioli. He dropped balls from a tower in Bologna, timed them with a pendulum, and published in 1651 distances that grow as the squares of the times.",
          he: "[[person:galileo-galilei|גלילאו]] הוסיף את החוק. ב*שני מדעים חדשים* מ־1638 הוא תיאר את הנפילה כתנועה שצוברת תוספות מהירות שוות בזמנים שווים, הסיק מכך את כלל הריבועים, ובדק אותו בכדורים על מישור משופע. את אחד הניסויים הקפדניים המוקדמים בגופים נופלים ערך הישועי ג׳ובאני בטיסטה ריצ׳ולי. הוא הפיל כדורים ממגדל בבולוניה, מדד את הזמן במטוטלת, וב־1651 פרסם מרחקים שגדלים כמו ריבועי הזמנים.",
        },
        {
          en: "The best-known demonstration came much later. On 2 August 1971 the astronaut David Scott let go of a hammer and a falcon's feather on the Moon, where there is no air. They fell side by side and landed together.",
          he: "ההדגמה המפורסמת ביותר באה הרבה אחר כך. ב־2 באוגוסט 1971 שמט האסטרונאוט דייוויד סקוט פטיש ונוצת בז על הירח, שאין בו אוויר. הם נפלו זה לצד זה ונחתו יחד.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "v = g\\,t",
      text: {
        en: "Speed after a time t, starting from rest. On the Earth, 9.81 m/s more with every second.",
        he: "המהירות אחרי זמן t, החל ממנוחה. על כדור הארץ, עוד ⁦9.81 m/s⁩ בכל שנייה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "h = \\tfrac{1}{2}\\,g\\,t^2",
      text: {
        en: "Distance fallen from rest in time t: 4.9 m after one second, 19.6 m after two, 44.1 m after three.",
        he: "המרחק שגוף נופל ממנוחה בזמן t: ⁦4.9 m⁩ אחרי שנייה אחת, ⁦19.6 m⁩ אחרי שתיים, ⁦44.1 m⁩ אחרי שלוש.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "t = \\sqrt{\\frac{2h}{g}}",
      text: { en: "Time to fall a height h from rest. The mass does not appear.", he: "הזמן שנדרש ליפול מגובה h ממנוחה. המסה לא מופיעה." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "v = \\sqrt{2gh}",
      text: {
        en: "Speed after falling a height h. It is also the speed a ball needs to be thrown up to that height.",
        he: "המהירות אחרי נפילה מגובה h. זו גם המהירות שבה צריך לזרוק כדור כדי שיגיע לגובה הזה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "y = v_0 t - \\tfrac{1}{2}\\,g\\,t^2",
      text: {
        en: "Height above the hand for a ball thrown straight up at v₀. It turns back after v₀/g seconds: 1.5 s for a throw at 15 m/s.",
        he: "הגובה מעל היד של כדור שנזרק ישר למעלה במהירות v₀. הוא חוזר אחרי ⁦v₀/g⁩ שניות: ⁦1.5 s⁩ בזריקה של ⁦15 m/s⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
  ],
  table: {
    title: { en: "How long a fall takes", he: "כמה זמן נמשכת נפילה" },
    intro: {
      en: "Calculated for a drop from rest without air, with g = 9.807 m/s² on the Earth and 1.62 m/s² on the Moon. In real air the longer falls take more time and end more slowly, above all for light objects.",
      he: "חושב לנפילה ממנוחה בלי אוויר, עם ⁦g = 9.807 m/s²⁩ על כדור הארץ ו־⁦1.62 m/s²⁩ על הירח. באוויר אמיתי הנפילות הארוכות נמשכות יותר זמן ומסתיימות לאט יותר, במיוחד בגופים קלים.",
    },
    header: [{ en: "Height", he: "גובה" }, { en: "Time on the Earth", he: "זמן על כדור הארץ" }, { en: "Speed at the end", he: "מהירות בסוף" }, { en: "Time on the Moon", he: "זמן על הירח" }],
    rows: [
      ["1 m", "0.45 s", { en: "4.4 m/s (16 km/h)", he: "⁦4.4 m/s (16 km/h)⁩" }, "1.11 s"],
      ["2 m", "0.64 s", { en: "6.3 m/s (23 km/h)", he: "⁦6.3 m/s (23 km/h)⁩" }, "1.57 s"],
      ["5 m", "1.01 s", { en: "9.9 m/s (36 km/h)", he: "⁦9.9 m/s (36 km/h)⁩" }, "2.48 s"],
      ["10 m", "1.43 s", { en: "14.0 m/s (50 km/h)", he: "⁦14.0 m/s (50 km/h)⁩" }, "3.51 s"],
      ["20 m", "2.02 s", { en: "19.8 m/s (71 km/h)", he: "⁦19.8 m/s (71 km/h)⁩" }, "4.97 s"],
      ["50 m", "3.19 s", { en: "31.3 m/s (113 km/h)", he: "⁦31.3 m/s (113 km/h)⁩" }, "7.86 s"],
      ["100 m", "4.52 s", { en: "44.3 m/s (159 km/h)", he: "⁦44.3 m/s (159 km/h)⁩" }, "11.1 s"],
    ],
  },
  timeline: [
    {
      year: { en: "6th century", he: "המאה ה־6" },
      title: { en: "Doubts about Aristotle", he: "ספקות באריסטו" },
      text: {
        en: "John Philoponus of Alexandria rejects the rule that speed of fall is proportional to weight, and points to experiment.",
        he: "יוחנן פילופונוס מאלכסנדריה דוחה את הכלל שמהירות הנפילה פרופורציונית למשקל, ומפנה לניסוי.",
      },
    },
    {
      year: "1586",
      title: { en: "Two lead balls", he: "שני כדורי עופרת" },
      text: {
        en: "[[person:simon-stevin|Simon Stevin]] publishes the result of a drop from a church tower in Delft: ten times the weight, the same time.",
        he: "[[person:simon-stevin|סימון סטווין]] מפרסם את התוצאה של נפילה ממגדל כנסייה בדלפט: משקל גדול פי עשרה, אותו זמן.",
      },
    },
    {
      year: "1638",
      title: { en: "The law of squares", he: "חוק הריבועים" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] publishes the law that the distances grow as the squares of the times.",
        he: "[[person:galileo-galilei|גלילאו]] מפרסם את החוק שלפיו המרחקים גדלים כמו ריבועי הזמנים.",
      },
    },
    {
      year: "1651",
      title: { en: "Drops from a tower", he: "נפילות ממגדל" },
      text: {
        en: "Giovanni Battista Riccioli reports falls of up to 280 Roman feet, timed with a fast pendulum. They agree with Galileo's rule, and the value they give for g is about 5 % too low.",
        he: "ג׳ובאני בטיסטה ריצ׳ולי מדווח על נפילות מגובה של עד 280 רגל רומיות, שנמדדו במטוטלת מהירה. הן מתאימות לכלל של גלילאו, והערך שהן נותנות ל־g נמוך בכ־5%.",
      },
    },
    {
      year: "1687",
      title: { en: "The same law for the Moon", he: "אותו חוק גם לירח" },
      text: {
        en: "In the *Principia* [[person:isaac-newton|Newton]] shows that one force makes stones fall and keeps the Moon on its path.",
        he: "ב*פרינקיפיה* [[person:isaac-newton|ניוטון]] מראה שכוח אחד מפיל אבנים ומחזיק את הירח במסלולו.",
      },
    },
    {
      year: "1907",
      title: { en: "No weight in a fall", he: "אין משקל בנפילה" },
      text: {
        en: "[[person:albert-einstein|Einstein]] realises that somebody who falls freely feels no weight. It leads him to general relativity.",
        he: "[[person:albert-einstein|איינשטיין]] מבין שמי שנופל נפילה חופשית לא מרגיש משקל. ההבנה הזאת מובילה אותו אל היחסות הכללית.",
      },
    },
    {
      year: "1971",
      title: { en: "Hammer and feather", he: "פטיש ונוצה" },
      text: {
        en: "David Scott of Apollo 15 drops both on the airless Moon in front of a television camera.",
        he: "דייוויד סקוט מאפולו 15 שומט את שניהם על הירח, שאין בו אוויר, מול מצלמת טלוויזיה.",
      },
    },
    {
      year: "2022",
      title: { en: "A test in orbit", he: "מבחן במסלול" },
      text: {
        en: "The MICROSCOPE team publishes its final results: titanium and platinum fall alike to within a few parts in 10¹⁵.",
        he: "צוות ⁦MICROSCOPE⁩ מפרסם את תוצאותיו הסופיות: טיטניום ופלטינה נופלים אותו דבר, עד כדי כמה חלקים ב־10¹⁵.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Do heavier objects fall faster?", he: "האם גופים כבדים נופלים מהר יותר?" },
      answer: {
        en: "Without air, no: all bodies gain speed at the same rate. In air a heavy body often lands first, because drag matters less for it. A bowling ball and a marble dropped from a table land together as far as the eye can tell.",
        he: "בלי אוויר, לא: כל הגופים צוברים מהירות באותו קצב. באוויר הגוף הכבד נוחת לא פעם ראשון, כי הגרר משפיע עליו פחות. כדור באולינג וגולה שנופלים משולחן נוחתים יחד, ככל שהעין יכולה לראות.",
      },
    },
    {
      question: { en: "How fast do you fall after 1, 2 and 3 seconds?", he: "באיזו מהירות נופלים אחרי 1, 2 ו־3 שניות?" },
      answer: {
        en: "Without air 9.8, 19.6 and 29.4 m/s, or 35, 71 and 106 km/h. You have then fallen 4.9, 19.6 and 44.1 m.",
        he: "בלי אוויר ב־9.8, ב־19.6 וב־⁦29.4 m/s⁩, או 35, 71 ו־⁦106 km/h⁩. עד אז נפלתם 4.9, ‏19.6 ו־⁦44.1 m⁩.",
      },
    },
    {
      question: { en: "Is a ball in free fall while it is going up?", he: "האם כדור נמצא בנפילה חופשית כשהוא עולה?" },
      answer: {
        en: "Yes, if air drag can be ignored. After it has left the hand only gravity acts on it. Its acceleration points down and has the same size all the way, at the highest point too.",
        he: "כן, אם אפשר להזניח את התנגדות האוויר. אחרי שעזב את היד רק הכבידה פועלת עליו. התאוצה שלו פונה למטה, וגודלה זהה לאורך כל הדרך, גם בנקודה הגבוהה ביותר.",
      },
    },
    {
      question: { en: "Are astronauts in orbit beyond the reach of gravity?", he: "האם הכבידה לא מגיעה אל אסטרונאוטים במסלול?" },
      answer: {
        en: "No. At the height of the space station gravity has 89 % of its strength on the ground. The astronauts float because they and the station are falling together.",
        he: "היא מגיעה. בגובה של תחנת החלל עוצמת הכבידה היא 89% מעוצמתה על הקרקע. האסטרונאוטים מרחפים כי הם והתחנה נופלים יחד.",
      },
    },
    {
      question: { en: "Is a skydiver in free fall?", he: "האם צנחן נמצא בנפילה חופשית?" },
      answer: {
        en: "Only in the first moments. Drag soon becomes important, and after a while it balances the weight completely. The skydiver then falls at constant speed, with no acceleration at all.",
        he: "רק ברגעים הראשונים. הגרר נעשה חשוב מהר מאוד, וכעבור זמן מה הוא מאזן את המשקל לגמרי. אז הצנחן נופל במהירות קבועה, בלי שום תאוצה.",
      },
    },
  ],
  related: ["gravitational-acceleration", "terminal-velocity", "drag", "kinematic-equations", "equivalence-principle", "projectile-motion", "acceleration", "mass"],
  links: [
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_160to243.html",
      label: { en: "Galileo's Two New Sciences, Third Day: the law of fall", he: "״שני מדעים חדשים״ של גלילאו, היום השלישי: חוק הנפילה" },
      publisher: "University of Virginia",
    },
    {
      url: "https://plato.stanford.edu/entries/philoponus/",
      label: { en: "John Philoponus and his criticism of Aristotle", he: "יוחנן פילופונוס והביקורת שלו על אריסטו" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/",
      label: { en: "Simon Stevin and the drop in Delft", he: "סימון סטווין והניסוי בדלפט" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://physicstoday.aip.org/features/anatomy-of-a-fall-giovanni-battista-riccioli-and-the-story-of-g",
      label: { en: "Riccioli's falling balls and the story of g", he: "הכדורים הנופלים של ריצ׳ולי והסיפור של g" },
      publisher: "Physics Today",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookIII-Prop1",
      label: { en: "Newton on the Moon and gravity, Principia, Book III", he: "ניוטון על הירח והכבידה, ״פרינקיפיה״, ספר שלישי" },
      publisher: "Wikisource",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html",
      label: { en: "The hammer and the feather on the Moon, with film", he: "הפטיש והנוצה על הירח, עם סרטון" },
      publisher: "NASA",
    },
    {
      url: "https://www.nasa.gov/glenn/research/zero-gravity-research-facility/",
      label: { en: "The 132 m drop shaft in Cleveland", he: "פיר הנפילה של ⁦132 m⁩ בקליבלנד" },
      publisher: "NASA Glenn Research Center",
    },
    {
      url: "https://www.esa.int/Education/Drop_Your_Thesis/The_ZARM_drop_tower_in_Bremen",
      label: { en: "The drop tower in Bremen", he: "מגדל הנפילה בברמן" },
      publisher: "ESA",
    },
    {
      url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/",
      label: { en: "Why astronauts float", he: "למה אסטרונאוטים מרחפים" },
      publisher: "NASA",
    },
    {
      url: "https://arxiv.org/pdf/gr-qc/0703149",
      label: { en: "Einstein's happiest thought, in his own words", he: "המחשבה המאושרת של איינשטיין, במילים שלו" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/2209.15487",
      label: { en: "MICROSCOPE: the final results", he: "⁦MICROSCOPE⁩: התוצאות הסופיות" },
      publisher: "arXiv",
    },
  ],
};
