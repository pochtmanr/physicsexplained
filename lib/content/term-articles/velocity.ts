import type { TermArticle } from "./types";

export const velocity: TermArticle = {
  seo: {
    title: { en: "What Is Velocity? Speed, Direction, Formula and Units", he: "מהי מהירות? גודל, כיוון, נוסחה ויחידות" },
    description: {
      en: "Velocity is speed with a direction: how fast a position changes, and which way. Average, instantaneous and relative velocity, with a table of real speeds.",
      he: "מהירות אומרת כמה מהר המיקום משתנה ולאיזה כיוון. מהירות ממוצעת, רגעית ויחסית, וטבלה של מהירויות אמיתיות, מאצן ועד אור.",
    },
  },
  definition: [
    {
      en: "Velocity is the rate at which a position changes. It says how fast something moves and in which direction, and it is measured in metres per second, m/s.",
      he: "מהירות היא הקצב שבו המיקום משתנה. היא אומרת כמה מהר גוף נע ולאיזה כיוון, והיא נמדדת במטרים לשנייה, ⁦m/s⁩.",
    },
    {
      en: "*Speed* is only the first half of that. A car going north at 50 km/h and a car going south at 50 km/h have the same speed and opposite velocities. Because it has a size and a direction, velocity is a [[term:vector|vector]], drawn as an arrow. Its length is the speed.",
      he: "*גודל המהירות* הוא רק החצי הראשון. למכונית שנוסעת צפונה ב־⁦50 km/h⁩ ולמכונית שנוסעת דרומה ב־⁦50 km/h⁩ יש אותו גודל מהירות, אבל המהירויות שלהן מנוגדות. מכיוון שיש לה גודל וכיוון, המהירות היא [[term:vector|וקטור]], ומציירים אותה כחץ. אורך החץ הוא גודל המהירות.",
    },
    {
      en: "The difference shows on a running track. A runner who completes a 400 m lap in 80 seconds has an average speed of 5 m/s. The average *velocity* over the lap is zero, because the runner ends where the lap began and the position has not changed at all.",
      he: "במסלול ריצה רואים את ההבדל היטב. אצן שמשלים הקפה של ⁦400 m⁩ ב־80 שניות רץ בקצב ממוצע של ⁦5 m/s⁩: זה הגודל הממוצע של המהירות שלו. *המהירות* הממוצעת בהקפה, לעומת זאת, היא אפס, כי האצן מסיים במקום שבו התחיל, והמיקום שלו לא השתנה כלל.",
    },
    {
      scene: "LapVelocityScene",
      caption: {
        en: "One lap: the speed stays the same, the average velocity drops to zero. The solid arrow is the velocity at each moment, and the dashed line is the displacement from the start. Divide its length by the time, and you have the size of the average velocity.",
        he: "הקפה אחת: קצב הריצה קבוע, והמהירות הממוצעת יורדת לאפס. החץ הרציף הוא המהירות בכל רגע, והקו המקווקו הוא ההעתק מנקודת ההתחלה. חלקו את אורכו בזמן, ותקבלו את גודל המהירות הממוצעת.",
      },
    },
    {
      en: "Two different lengths are at work here. The *distance* is the length of the path. The *displacement* is the straight line from start to finish, with its direction. Distance divided by time gives average speed, and displacement divided by time gives average velocity.",
      he: "שני אורכים שונים מעורבים כאן. *המרחק* הוא אורך הדרך. *ההעתק* הוא הקו הישר מההתחלה אל הסוף, יחד עם הכיוון שלו. מרחק חלקי זמן נותן את הגודל הממוצע של המהירות, והעתק חלקי זמן נותן את המהירות הממוצעת.",
    },
  ],
  sections: [
    {
      title: { en: "Average and instantaneous velocity", he: "מהירות ממוצעת ומהירות רגעית" },
      blocks: [
        {
          en: "An average hides what happened on the way. A driver who covers 100 km in two hours has averaged 50 km/h, perhaps with a stretch at 110 and a long wait at a crossing. The speedometer shows something else: the speed at this instant.",
          he: "ממוצע מסתיר את מה שקרה בדרך. נהגת שעברה ⁦100 km⁩ בשעתיים נסעה בממוצע ⁦50 km/h⁩, ואולי היה שם קטע של 110 והמתנה ארוכה במחסום רכבת. מד המהירות מראה משהו אחר: את גודל המהירות ברגע הזה.",
        },
        {
          en: "What does “at this instant” mean, when nothing moves in no time at all? The answer is to take the average over a short time, then over a shorter one, and see which value the results close in on. For a falling stone the average between 1.00 s and 1.10 s is 10.3 m/s. Between 1.00 s and 1.01 s it is 9.86 m/s. The values settle on 9.81 m/s, and that is the velocity at 1 s. In mathematics this limit is the [[term:derivative|derivative]] of the position, and on a graph of position against time it is the slope of the curve. The [[/classical-mechanics/motion-in-a-straight-line|topic on motion in a straight line]] builds it step by step.",
          he: "מה פירוש ״ברגע הזה״, אם בזמן אפס שום דבר לא זז? התשובה היא לחשב ממוצע על פני זמן קצר, אחר כך על פני זמן קצר יותר, ולראות לאיזה ערך התוצאות מתקרבות. באבן נופלת, הממוצע בין ⁦1.00 s⁩ ל־⁦1.10 s⁩ הוא ⁦10.3 m/s⁩. בין ⁦1.00 s⁩ ל־⁦1.01 s⁩ הוא ⁦9.86 m/s⁩. הערכים מתייצבים על ⁦9.81 m/s⁩, וזו המהירות ברגע ⁦1 s⁩. במתמטיקה הגבול הזה הוא [[term:derivative|הנגזרת]] של המיקום, ובגרף של מיקום כתלות בזמן הוא השיפוע של העקומה. [[/classical-mechanics/motion-in-a-straight-line|הנושא על תנועה בקו ישר]] בונה אותו צעד אחר צעד.",
        },
        {
          en: "Along a straight line the direction needs only a sign. Choose one way as positive, and a velocity of −3 m/s means 3 m/s the other way. The sign depends on that choice. The speed, 3 m/s, does not.",
          he: "לאורך קו ישר מספיק סימן כדי לציין את הכיוון. בחרו כיוון אחד ככיוון החיובי, ומהירות של ⁦−3 m/s⁩ פירושה ⁦3 m/s⁩ לכיוון השני. הסימן תלוי בבחירה הזאת. גודל המהירות, ⁦3 m/s⁩, לא תלוי בה.",
        },
      ],
    },
    {
      title: { en: "Velocity compared with what?", he: "מהירות ביחס למה?" },
      blocks: [
        {
          en: "A velocity always belongs to a pair: the thing that moves and the observer who measures. A passenger asleep on a train is at rest for the neighbour in the next seat and moves at 200 km/h for a cow beside the line. Neither is wrong. In daily life we leave out “relative to the ground” because everybody means it.",
          he: "מהירות שייכת תמיד לזוג: למה שנע ולמי שמודד. נוסעת שנרדמה ברכבת נמצאת במנוחה מבחינת השכן שבמושב הסמוך, ונעה ב־⁦200 km/h⁩ מבחינת פרה שעומדת ליד המסילה. אף אחד מהם לא טועה. בחיי היומיום אנחנו משמיטים את המילים ״ביחס לקרקע״, כי כולם מתכוונים לכך.",
        },
        {
          en: "To change from one observer to another, subtract the velocity of the new observer. Two cars go the same way at 30 and 20 m/s. From the slower one the faster one comes up at only 10 m/s. If they drive towards each other, each sees the other approach at 50 m/s.",
          he: "כדי לעבור מצופה אחד לצופה אחר, מחסרים את המהירות של הצופה החדש. שתי מכוניות נוסעות באותו כיוון, ב־30 וב־⁦20 m/s⁩. מתוך המכונית האיטית רואים את המהירה מתקרבת ב־⁦10 m/s⁩ בלבד. אם הן נוסעות זו לקראת זו, כל אחת רואה את השנייה מתקרבת ב־⁦50 m/s⁩.",
        },
        {
          scene: "RelativeVelocityScene",
          caption: {
            en: "The same two cars seen by three observers. Change the observer and every line in the graph turns, but the lines cross at the same moment. The difference between the two velocities is the same for everyone.",
            he: "אותן שתי מכוניות בעיני שלושה צופים. החליפו צופה, וכל הקווים בגרף מסתובבים, אבל הם נחתכים באותו רגע. ההפרש בין שתי המהירויות זהה לכולם.",
          },
        },
        {
          en: "With velocities in different directions the subtraction is done with arrows. A swimmer who heads straight across a river is carried downstream as well, and the velocity over the ground is the sum of two arrows: swimmer through water, water over ground. At 1.2 m/s across and 0.9 m/s downstream the swimmer moves over the ground at 1.5 m/s, aslant.",
          he: "כשהמהירויות פונות לכיוונים שונים, החיסור נעשה בחצים. שחיין שחותר ישר אל הגדה השנייה של נהר נסחף גם עם הזרם, והמהירות שלו ביחס לקרקע היא סכום של שני חצים: השחיין ביחס למים, והמים ביחס לקרקע. ב־⁦1.2 m/s⁩ לרוחב הנהר וב־⁦0.9 m/s⁩ במורד הזרם, השחיין נע ביחס לקרקע ב־⁦1.5 m/s⁩, באלכסון.",
        },
        {
          en: "[[person:galileo-galilei|Galileo]] saw how much follows from this. In the cabin of a smoothly sailing ship, he wrote in 1632, butterflies fly and drops fall just as they do in harbour, and nothing in the cabin tells whether the ship moves. Physics has no use for an absolute velocity. An observer for whom a free body keeps a constant velocity is said to use an [[term:inertial-frame|inertial frame]], and all such observers find the same laws of motion.",
          he: "[[person:galileo-galilei|גלילאו]] ראה כמה דברים נובעים מכך. בתא של ספינה ששטה בלי טלטולים, כתב ב־1632, פרפרים עפים וטיפות נופלות בדיוק כמו בנמל, ושום דבר בתא לא מגלה אם הספינה נעה. לפיזיקה אין מה לעשות עם מהירות מוחלטת. צופה שרואה גוף חופשי שומר על מהירות קבועה נמצא ב[[term:inertial-frame|מערכת ייחוס אינרציאלית]], וכל הצופים האלה מוצאים אותם חוקי תנועה.",
        },
      ],
    },
    {
      title: { en: "When velocities no longer add up", he: "כשמהירויות כבר לא מתחברות" },
      blocks: [
        {
          en: "Adding and subtracting works for cars and planes, and even for space probes to a very good approximation. It fails near the [[term:speed-of-light|speed of light]]. A lamp on a moving train does not send out light any faster: every observer measures 299,792,458 m/s. [[person:albert-einstein|Einstein's]] rule of 1905 divides the plain sum by a second term, and the result never exceeds the speed of light. Two velocities of half the speed of light add up to 0.8 of it, not to the whole. See the topic on [[/relativity/velocity-addition|relativistic velocity addition]].",
          he: "חיבור וחיסור עובדים היטב במכוניות ובמטוסים, ובקירוב טוב מאוד גם בחלליות. הם נכשלים קרוב ל[[term:speed-of-light|מהירות האור]]. פנס על רכבת נוסעת לא שולח אור מהיר יותר: כל צופה מודד ⁦299,792,458 m/s⁩. הכלל של [[person:albert-einstein|איינשטיין]] מ־1905 מחלק את הסכום הרגיל בגורם נוסף, והתוצאה אף פעם לא עוברת את מהירות האור. שתי מהירויות של חצי ממהירות האור מצטרפות ל־0.8 ממנה, ולא למהירות האור כולה. ראו את הנושא על [[/relativity/velocity-addition|חיבור מהירויות ביחסות]].",
        },
      ],
    },
    {
      title: { en: "What changes a velocity", he: "מה משנה מהירות" },
      blocks: [
        {
          en: "Nothing is needed to keep a velocity. By [[term:newtons-laws-of-motion|Newton's first law]] a body with no net [[term:force|force]] on it keeps its velocity for ever, in size and in direction. A force is needed to change it, and the rate of that change is the [[term:acceleration|acceleration]].",
          he: "כדי לשמור על מהירות לא צריך דבר. לפי [[term:newtons-laws-of-motion|החוק הראשון של ניוטון]], גוף ש[[term:force|הכוח]] השקול עליו הוא אפס שומר על מהירותו לנצח, בגודל ובכיוון. כדי לשנות אותה צריך כוח, והקצב של השינוי הזה הוא [[term:acceleration|התאוצה]].",
        },
        {
          en: "The runner on the track is an example. The speed never changes, yet the direction does at every step, so the velocity changes too, and the ground must push the runner towards the middle of the curve. Going round at constant speed is not going at constant velocity.",
          he: "האצן על המסלול הוא דוגמה טובה. גודל המהירות שלו לא משתנה אף פעם, אבל הכיוון משתנה בכל צעד. לכן גם המהירות משתנה, והקרקע צריכה לדחוף את האצן אל מרכז העיקול. תנועה בעיקול בקצב קבוע איננה תנועה במהירות קבועה.",
        },
        {
          en: "Velocity also decides what a moving body can do. Multiplied by the [[term:mass|mass]] it gives the [[term:momentum|momentum]], which keeps its direction. In the [[term:kinetic-energy|kinetic energy]] the speed enters squared and the direction drops out.",
          he: "המהירות גם קובעת מה גוף נע מסוגל לעשות. כשמכפילים אותה ב[[term:mass|מסה]] מקבלים את [[term:momentum|התנע]], ששומר על הכיוון. ב[[term:kinetic-energy|אנרגיה הקינטית]] גודל המהירות מופיע בריבוע, והכיוון נעלם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\bar{\\mathbf v} = \\frac{\\Delta \\mathbf r}{\\Delta t}",
      text: {
        en: "Average velocity: the displacement, an arrow from the first position to the last, divided by the time. Along a line it is the change in x divided by the time.",
        he: "מהירות ממוצעת: ההעתק, חץ מהמיקום הראשון אל האחרון, חלקי הזמן. לאורך קו זהו השינוי ב־x חלקי הזמן.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "\\mathbf v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta \\mathbf r}{\\Delta t} = \\frac{d\\mathbf r}{dt}",
      text: {
        en: "Velocity at one instant: the value the average closes in on as the time interval shrinks. It points along the path.",
        he: "המהירות ברגע אחד: הערך שהממוצע מתקרב אליו כשפרק הזמן מתכווץ. היא פונה לאורך המסלול.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "v = |\\mathbf v| = \\sqrt{v_x^2 + v_y^2}",
      text: {
        en: "Speed from the two parts of a velocity in a plane. With 1.2 m/s across a river and 0.9 m/s along it, the speed is 1.5 m/s.",
        he: "גודל המהירות לפי שני הרכיבים שלה במישור. עם ⁦1.2 m/s⁩ לרוחב נהר ו־⁦0.9 m/s⁩ לאורכו, גודל המהירות הוא ⁦1.5 m/s⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    },
    {
      tex: "\\mathbf v_{AB} = \\mathbf v_A - \\mathbf v_B",
      text: {
        en: "Velocity of A as seen from B. Both velocities on the other side are measured by one and the same observer.",
        he: "המהירות של A כפי ש־B רואה אותה. את שתי המהירויות שבאגף השני מודד אותו צופה.",
      },
    },
    {
      tex: "v_x = \\frac{u_x + w}{1 + u_x w/c^2}",
      text: {
        en: "The relativistic rule for velocities along one line: something moves at u inside a vehicle that itself moves at w. At everyday speeds the lower part is practically 1, and the plain sum is left.",
        he: "הכלל היחסותי למהירויות לאורך קו אחד: משהו נע במהירות u בתוך כלי רכב שנע בעצמו במהירות w. במהירויות של חיי היומיום המכנה הוא כמעט בדיוק 1, ונשאר הסכום הרגיל.",
      },
      topic: { branchSlug: "relativity", topicSlug: "velocity-addition" },
    },
  ],
  table: {
    title: { en: "Speeds from a sprinter to light", he: "מהירויות, מאצן ועד אור" },
    intro: {
      en: "To turn m/s into km/h, multiply by 3.6. The sprinter's value is the average over the race, and the space station's is calculated for an orbit 400 km up. Each speed is relative to the ground, except where the row says otherwise.",
      he: "כדי לעבור מ־⁦m/s⁩ ל־⁦km/h⁩ מכפילים ב־3.6. הערך של האצן הוא הממוצע בכל המרוץ, והערך של תחנת החלל חושב למסלול בגובה ⁦400 km⁩. כל מהירות היא ביחס לקרקע, אלא אם השורה אומרת אחרת.",
    },
    header: [{ en: "What moves", he: "מה נע" }, { en: "Speed (m/s)", he: "מהירות (⁦m/s⁩)" }, { en: "Speed (km/h)", he: "מהירות (⁦km/h⁩)" }],
    rows: [
      [{ en: "Usain Bolt, 100 m in 9.58 s, 2009 (average)", he: "יוסיין בולט, ⁦100 m⁩ ב־9.58 שניות, 2009 (ממוצע)" }, "10.4", "37.6"],
      [{ en: "A hunting cheetah, highest speed in a 2013 study", he: "ברדלס בציד, המהירות הגבוהה ביותר במחקר מ־2013" }, "25.9", "93"],
      [{ en: "Maglev train, record test run in Japan, 2015", he: "רכבת ריחוף מגנטי, נסיעת מבחן שקבעה שיא ביפן, 2015" }, "167.5", "603"],
      [{ en: "Thrust SSC, the land speed record, 1997", he: "⁦Thrust SSC⁩, שיא המהירות היבשתי, 1997" }, "341.1", "1,228"],
      [{ en: "Space station, relative to the Earth's centre", he: "תחנת החלל, ביחס למרכז כדור הארץ" }, "7,670", "27,600"],
      [{ en: "The Earth, relative to the Sun", he: "כדור הארץ, ביחס לשמש" }, "29,800", "107,000"],
      [{ en: "Parker Solar Probe, relative to the Sun, 24 December 2024", he: "הגשושית פארקר, ביחס לשמש, 24 בדצמבר 2024" }, "192,220", "692,000"],
      [{ en: "Light in vacuum, relative to anybody", he: "אור בריק, ביחס לכל צופה" }, "299,792,458", "1,079,252,849"],
    ],
  },
  timeline: [
    {
      year: { en: "1330s", he: "שנות ה־30 של המאה ה־14" },
      title: { en: "Speeds that grow evenly", he: "מהירויות שגדלות באופן אחיד" },
      text: {
        en: "William Heytesbury and his colleagues at Merton College, Oxford, reason about a speed that changes from moment to moment. Their rule: a body that speeds up evenly goes as far as one moving at the middle speed.",
        he: "ויליאם הייטסברי ועמיתיו בקולג׳ מרטון באוקספורד דנים במהירות שמשתנה מרגע לרגע. הכלל שלהם: גוף שמהירותו גדלה בקצב אחיד עובר אותו מרחק כמו גוף שנע במהירות האמצעית.",
      },
    },
    {
      year: { en: "14th century", he: "המאה ה־14" },
      title: { en: "Speed becomes a height on a drawing", he: "המהירות נעשית גובה בציור" },
      text: {
        en: "[[person:nicole-oresme|Nicole Oresme]] in Paris draws the speed at each instant as an upright line above a line for the time, and proves the Oxford rule from the area.",
        he: "[[person:nicole-oresme|ניקול אורם]] מפריז מצייר את המהירות בכל רגע כקו אנכי מעל קו הזמן, ומוכיח את הכלל של אוקספורד בעזרת השטח.",
      },
    },
    {
      year: "1632",
      title: { en: "The ship's cabin", he: "התא בספינה" },
      text: {
        en: "In his *Dialogue* [[person:galileo-galilei|Galileo]] argues that no experiment below decks can tell a ship in steady motion from a ship at rest.",
        he: "בספרו *דיאלוג* [[person:galileo-galilei|גלילאו]] טוען ששום ניסוי מתחת לסיפון לא יכול להבחין בין ספינה בתנועה קבועה לספינה במנוחה.",
      },
    },
    {
      year: "1666",
      title: { en: "Velocity as a mathematical tool", he: "המהירות ככלי מתמטי" },
      text: {
        en: "[[person:isaac-newton|Newton]] writes a tract in which curves are drawn by moving points. The velocities of the coordinates, which he later calls *fluxions*, give the tangent.",
        he: "[[person:isaac-newton|ניוטון]] כותב חיבור שבו עקומות מצוירות בידי נקודות נעות. המהירויות של הקואורדינטות, שלימים יקרא להן *פלוקסיות*, נותנות את המשיק.",
      },
    },
    {
      year: "1700",
      title: { en: "Velocity as dx/dt", he: "המהירות כ־⁦dx/dt⁩" },
      text: {
        en: "In a paper for the Paris Academy, Pierre Varignon writes the velocity at each instant in Leibniz's notation, as a small distance divided by a small time.",
        he: "במאמר לאקדמיה של פריז כותב פייר וריניון את המהירות בכל רגע בסימון של לייבניץ, כמרחק קטן חלקי זמן קטן.",
      },
    },
    {
      year: "1905",
      title: { en: "A top speed", he: "מהירות שאין גבוהה ממנה" },
      text: {
        en: "[[person:albert-einstein|Einstein]] derives a new rule for combining velocities. Adding a velocity below that of light to the velocity of light gives the velocity of light again.",
        he: "[[person:albert-einstein|איינשטיין]] מגיע לכלל חדש לחיבור מהירויות. כשמוסיפים למהירות האור מהירות קטנה ממנה, מקבלים שוב את מהירות האור.",
      },
    },
    {
      year: "1983",
      title: { en: "A velocity defines the metre", he: "מהירות מגדירה את המטר" },
      text: {
        en: "The General Conference on Weights and Measures defines the metre as the path of light in 1/299,792,458 of a second. Since then the speed of light has an exact value.",
        he: "הוועידה הכללית למידות ולמשקלות מגדירה את המטר כדרך שהאור עובר ב־⁦1/299,792,458⁩ של שנייה. מאז יש למהירות האור ערך מדויק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between speed and velocity?", he: "מה ההבדל בין מהירות לגודל המהירות?" },
      answer: {
        en: "Speed says how fast, velocity says how fast and which way. Speed is a plain number that is never negative. Velocity is a vector, or along a line a number with a sign. A car on a roundabout can hold its speed, but its velocity changes all the time.",
        he: "גודל המהירות אומר כמה מהר. המהירות אומרת כמה מהר ולאיזה כיוון. גודל המהירות הוא מספר רגיל, והוא אף פעם לא שלילי. המהירות היא וקטור, או לאורך קו, מספר עם סימן. מכונית בכיכר יכולה לשמור על קריאה קבועה במד המהירות, אבל המהירות שלה משתנה כל הזמן.",
      },
    },
    {
      question: { en: "Can velocity be negative?", he: "האם מהירות יכולה להיות שלילית?" },
      answer: {
        en: "Along a line, yes. The minus sign says that the motion goes against the direction you chose as positive. The speed, which is the size of the velocity, is never negative.",
        he: "לאורך קו, כן. סימן המינוס אומר שהתנועה היא נגד הכיוון שבחרתם ככיוון החיובי. גודל המהירות אף פעם לא שלילי.",
      },
    },
    {
      question: { en: "What is the unit of velocity?", he: "מהי היחידה של מהירות?" },
      answer: {
        en: "Metres per second, m/s, in the international system. One m/s is 3.6 km/h, so a car at 50 km/h moves at 13.9 m/s. Ships and aircraft use the knot, one nautical mile (1852 m) per hour, which is 0.514 m/s.",
        he: "מטרים לשנייה, ⁦m/s⁩, במערכת היחידות הבינלאומית. ⁦1 m/s⁩ שווה ל־⁦3.6 km/h⁩, ולכן מכונית שנוסעת ב־⁦50 km/h⁩ נעה ב־⁦13.9 m/s⁩. בספינות ובמטוסים משתמשים בקשר, מייל ימי אחד (⁦1852 m⁩) לשעה, שהוא ⁦0.514 m/s⁩.",
      },
    },
    {
      question: { en: "If I drive out at 60 km/h and back at 30 km/h, what is my average speed?", he: "אם נסעתי הלוך ב־⁦60 km/h⁩ וחזור ב־⁦30 km/h⁩, מה הממוצע?" },
      answer: {
        en: "40 km/h, not 45. You spend twice as long on the slow half. For 60 km each way the times are 1 and 2 hours: 120 km in 3 hours. The average velocity for the round trip is zero.",
        he: "⁦40 km/h⁩, ולא 45. בחצי האיטי מבלים זמן כפול. אם כל כיוון הוא ⁦60 km⁩, הזמנים הם שעה ושעתיים: ⁦120 km⁩ בשלוש שעות. זה הגודל הממוצע של המהירות. המהירות הממוצעת בכל הנסיעה, הלוך וחזור, היא אפס.",
      },
    },
    {
      question: { en: "Can the velocity be zero while the acceleration is not?", he: "האם המהירות יכולה להיות אפס כשהתאוצה לא אפס?" },
      answer: {
        en: "Yes, for an instant. A ball thrown straight up has zero velocity at the top of its flight, while gravity still changes its velocity by 9.81 m/s every second. That is why it does not stay there.",
        he: "כן, לרגע אחד. לכדור שנזרק ישר למעלה יש מהירות אפס בנקודה הגבוהה ביותר, אבל הכבידה ממשיכה לשנות את מהירותו ב־⁦9.81 m/s⁩ בכל שנייה. לכן הוא לא נשאר שם.",
      },
    },
  ],
  related: ["acceleration", "derivative", "vector", "inertial-frame", "kinematic-equations", "momentum", "speed-of-light", "angular-velocity"],
  links: [
    {
      url: "https://plato.stanford.edu/entries/heytesbury/",
      label: { en: "William Heytesbury and the rule of the middle speed", he: "ויליאם הייטסברי וכלל המהירות האמצעית" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Oresme/",
      label: { en: "Nicole Oresme and the graph of motion", he: "ניקול אורם והגרף של התנועה" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://www.yorku.ca/menary/courses/phys1000/galquote.pdf",
      label: { en: "Galileo's ship, from the Dialogue of 1632", he: "הספינה של גלילאו, מתוך ה״דיאלוג״ מ־1632" },
      publisher: "York University",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/HistTopics/The_rise_of_calculus/",
      label: { en: "The rise of calculus, with Newton's tract of 1666", he: "עלייתו של החשבון האינפיניטסימלי, עם החיבור של ניוטון מ־1666" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://www.scielo.br/j/rbef/a/czjtmGDVbtGnVKYPBfK3DTm/?lang=en",
      label: { en: "Varignon's mechanics of 1700 in Leibniz's calculus", he: "המכניקה של וריניון מ־1700 בחשבון האינפיניטסימלי של לייבניץ" },
      publisher: "Revista Brasileira de Ensino de Física",
    },
    {
      url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
      label: { en: "Einstein's paper of 1905, with the composition of velocities", he: "המאמר של איינשטיין מ־1905, עם חיבור המהירויות" },
      publisher: "Fourmilab",
    },
    {
      url: "https://www.bipm.org/en/-/resolution-cgpm-17-1",
      label: { en: "The definition of the metre, 1983", he: "הגדרת המטר, 1983" },
      publisher: "BIPM",
    },
    {
      url: "https://www.guinnessworldrecords.com/world-records/fastest-run-100-metres-male-",
      label: { en: "The 100 m record of 2009", he: "השיא בריצת ⁦100 m⁩ מ־2009" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://www.nature.com/articles/nature12295",
      label: { en: "Speeds of hunting cheetahs, 2013", he: "המהירויות של ברדלסים בציד, 2013" },
      publisher: "Nature",
    },
    {
      url: "https://www.guinnessworldrecords.com/world-records/fastest-maglev-train/",
      label: { en: "The maglev record of 2015", he: "שיא רכבות הריחוף המגנטי מ־2015" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://www.guinnessworldrecords.com/world-records/land-speed-(fastest-car)",
      label: { en: "The land speed record of 1997", he: "שיא המהירות היבשתי מ־1997" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://www.guinnessworldrecords.com/world-records/sun-closest-approach-by-spacecraft",
      label: { en: "The speed of the Parker Solar Probe", he: "המהירות של הגשושית פארקר" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
      label: { en: "Orbital velocities of the planets", he: "מהירויות המסלול של כוכבי הלכת" },
      publisher: "NASA",
    },
  ],
};
