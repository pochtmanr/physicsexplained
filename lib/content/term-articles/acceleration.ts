import type { TermArticle } from "./types";

export const acceleration: TermArticle = {
  seo: {
    title: {
      en: "Acceleration: Definition, Formula, Units and Examples",
      he: "תאוצה: הגדרה, נוסחה, יחידות ודוגמאות",
    },
    description: {
      en: "Acceleration is how fast velocity changes: speeding up, slowing down or turning. The formula, the units, the sign, and values from cars to cheetahs.",
      he: "תאוצה היא הקצב שבו המהירות משתנה: בהאצה, בבלימה ובפנייה. הנוסחה, היחידות, הסימן, וערכים אמיתיים ממכוניות ועד ברדלסים.",
    },
  },
  definition: [
    {
      en: "Acceleration is the rate at which [[term:velocity|velocity]] changes. It is measured in metres per second squared, m/s², which means metres per second gained or lost in every second.",
      he: "תאוצה היא הקצב שבו [[term:velocity|המהירות]] משתנה. היא נמדדת במטרים לשנייה בריבוע, ⁦m/s²⁩, כלומר כמה מטרים לשנייה נוספים למהירות או יורדים ממנה בכל שנייה.",
    },
    {
      en: "A car that goes from rest to 100 km/h in 8 seconds gains 27.8 m/s in that time. Its average acceleration is 27.8 divided by 8, about 3.5 m/s². Every second, on average, adds 3.5 m/s, or 12.5 km/h, to what the speedometer shows.",
      he: "מכונית שמגיעה ממנוחה ל־⁦100 km/h⁩ ב־8 שניות צוברת בזמן הזה ⁦27.8 m/s⁩. התאוצה הממוצעת שלה היא 27.8 חלקי 8, בערך ⁦3.5 m/s²⁩. כל שנייה מוסיפה בממוצע ⁦3.5 m/s⁩, שהם ⁦12.5 km/h⁩, למה שמראה מד המהירות.",
    },
    {
      en: "Velocity has a direction as well as a size, so acceleration is a [[term:vector|vector]] too. In physics a car accelerates when it speeds up, when it brakes and when it goes round a bend at a steady speed. Only an object that keeps both its speed and its direction has no acceleration, and an airliner cruising straight at 900 km/h is very nearly one.",
      he: "למהירות יש כיוון ולא רק גודל, ולכן גם התאוצה היא [[term:vector|וקטור]]. בפיזיקה מכונית נמצאת בתאוצה כשהיא מגבירה מהירות, כשהיא בולמת וגם כשהיא עוברת בעיקול במהירות שגודלה קבוע. רק לגוף ששומר גם על גודל המהירות וגם על הכיוון אין תאוצה, ומטוס נוסעים שטס ישר ב־⁦900 km/h⁩ קרוב מאוד לכך.",
    },
    {
      scene: "KinematicsGraphScene",
      caption: {
        en: "Acceleration is the slope of the velocity graph. Set the starting velocity to 2 m/s and the acceleration to −1 m/s². The ball slows, stops for an instant after 2 seconds and comes back, while the acceleration stays the same throughout.",
        he: "התאוצה היא השיפוע של גרף המהירות. קבעו מהירות התחלתית של ⁦2 m/s⁩ ותאוצה של ⁦−1 m/s²⁩. הכדור מאט, נעצר לרגע אחרי 2 שניות וחוזר, והתאוצה נשארת זהה לאורך כל הדרך.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Average and instantaneous", he: "תאוצה ממוצעת ותאוצה רגעית" },
      blocks: [
        {
          en: "Dividing the change in velocity by the time it took gives the *average* acceleration. It says nothing about what happened on the way. The *instantaneous* acceleration is the value at one moment. It is what the average tends to when the time interval is made shorter and shorter, and in mathematics that is the [[term:derivative|derivative]] of the velocity.",
          he: "כשמחלקים את השינוי במהירות בזמן שהוא נמשך מקבלים את התאוצה *הממוצעת*. היא לא מספרת מה קרה בדרך. התאוצה *הרגעית* היא הערך ברגע אחד. זה הערך שהממוצע מתקרב אליו כשמקצרים עוד ועוד את פרק הזמן, ובמתמטיקה זו [[term:derivative|הנגזרת]] של המהירות.",
        },
        {
          en: "The difference can matter a great deal. In December 1954 the American flight surgeon John Stapp rode a rocket sled to 632 miles per hour, 283 m/s, and was stopped in 1.4 seconds. The average works out at about 200 m/s², some 21 times the acceleration of free fall. The reported peak was more than twice as high, 46.2 times. It was the peak that his body had to survive.",
          he: "ההבדל יכול להיות חשוב מאוד. בדצמבר 1954 נסע הרופא הצבאי האמריקאי ג׳ון סטאפ על מזחלת רקטית במהירות של 632 מייל לשעה, ⁦283 m/s⁩, ונעצר בתוך 1.4 שניות. הממוצע יוצא בערך ⁦200 m/s²⁩, פי 21 בקירוב מתאוצת הנפילה החופשית. השיא שדווח היה גבוה יותר מפי שניים מזה: פי 46.2. את השיא הזה הגוף שלו היה צריך לשרוד.",
        },
        {
          en: "If the acceleration is constant, the two are equal and motion becomes easy to predict. That special case has its own set of formulas, the [[term:kinematic-equations|kinematic equations]]. The [[/classical-mechanics/motion-in-a-straight-line|topic on motion in a straight line]] derives them.",
          he: "כשהתאוצה קבועה, שני הערכים שווים וקל לחזות את התנועה. למקרה המיוחד הזה יש נוסחאות משלו, [[term:kinematic-equations|משוואות הקינמטיקה]]. [[/classical-mechanics/motion-in-a-straight-line|הנושא על תנועה בקו ישר]] מראה איך מגיעים אליהן.",
        },
      ],
    },
    {
      title: { en: "What a minus sign means", he: "מה אומר סימן המינוס" },
      blocks: [
        {
          en: "Along a line, one direction is chosen as positive. A negative acceleration points the other way, and that is all the sign says. It does not have to mean slowing down. What decides is whether the acceleration and the velocity point the same way. If they do, the object speeds up. If they are opposite, it slows down, which is often called *deceleration*.",
          he: "כשהתנועה היא לאורך קו, בוחרים כיוון אחד ככיוון החיובי. תאוצה שלילית פונה לכיוון השני, וזה כל מה שהסימן אומר. היא לא בהכרח האטה. מה שקובע הוא אם התאוצה והמהירות פונות לאותו כיוון. אם כן, הגוף מגביר מהירות. אם הן מנוגדות, הוא מאט, ולזה קוראים בדרך כלל *תאוטה*.",
        },
        {
          en: "A ball thrown straight up shows both. Count upwards as positive, and its acceleration is −9.8 m/s² for the whole flight, if air drag is ignored. On the way up the ball slows. On the way down the same negative acceleration makes it faster. At the very top the velocity is zero, but the acceleration is not. If it were, the ball would hang there.",
          he: "כדור שנזרק ישר למעלה מדגים את שני המקרים. אם הכיוון כלפי מעלה הוא החיובי, התאוצה שלו היא ⁦−9.8 m/s²⁩ לאורך כל המעוף, בהזנחת התנגדות האוויר. בדרך למעלה הכדור מאט. בדרך למטה אותה תאוצה שלילית מגבירה את מהירותו. בנקודה הגבוהה ביותר המהירות היא אפס, אבל התאוצה לא. אילו הייתה אפס, הכדור היה נשאר תלוי שם.",
        },
      ],
    },
    {
      title: { en: "Turning at a steady speed", he: "פנייה במהירות שגודלה קבוע" },
      blocks: [
        {
          en: "On a circle at constant speed the needle of the speedometer stands still, yet the velocity changes all the time because its direction does. To find the acceleration, draw the velocity now and the velocity a moment later from the same point. The short arrow that joins their tips is the change. For a very short moment it points towards the centre of the circle, and that is the direction of the acceleration.",
          he: "בתנועה במעגל במהירות שגודלה קבוע, המחוג של מד המהירות עומד במקום, ובכל זאת המהירות משתנה כל הזמן, כי הכיוון שלה משתנה. כדי למצוא את התאוצה, ציירו מאותה נקודה את המהירות עכשיו ואת המהירות כעבור רגע. החץ הקצר שמחבר בין הקצוות שלהן הוא השינוי. כשהרגע קצר מאוד הוא פונה אל מרכז המעגל, וזה הכיוון של התאוצה.",
        },
        {
          scene: "VelocityTriangleScene",
          caption: {
            en: "The speed stays the same, but the velocity does not. The solid arrow v is the velocity now, the dashed one the velocity a moment later. The arrow Δv between their tips is the change, and it points roughly to the centre. The shorter the moment, the closer it comes to pointing exactly there.",
            he: "גודל המהירות נשאר זהה, אבל המהירות עצמה לא. החץ הרציף v הוא המהירות עכשיו, והמקווקו הוא המהירות כעבור רגע. החץ Δv שבין הקצוות שלהם הוא השינוי, והוא פונה בערך אל המרכז. ככל שהרגע קצר יותר, הכיוון מתקרב למרכז בדיוק.",
          },
        },
        {
          en: "The size of this inward acceleration is $v^2/r$. A car at 50 km/h on a bend of 50 m radius has 3.9 m/s², more than the car above needed to reach 100 km/h in 8 seconds. The force that provides it is the subject of [[term:centripetal-force|centripetal force]].",
          he: "גודל התאוצה הזאת פנימה הוא $v^2/r$. למכונית שנוסעת ב־⁦50 km/h⁩ בעיקול ברדיוס ⁦50 m⁩ יש תאוצה של ⁦3.9 m/s²⁩, יותר ממה שהמכונית מההתחלה הייתה צריכה כדי להגיע ל־⁦100 km/h⁩ ב־8 שניות. על הכוח שמספק אותה אפשר לקרוא בערך [[term:centripetal-force|כוח צנטריפטלי]].",
        },
        {
          en: "Speeding up while turning combines the two. One part of the acceleration lies along the path and changes the speed. The other part points inward and changes the direction. When the rate of turning itself changes, as in a wheel starting to spin, that is described by the [[term:angular-acceleration|angular acceleration]], a separate quantity with its own unit.",
          he: "האצה תוך כדי פנייה משלבת את השתיים. חלק אחד של התאוצה מכוון לאורך המסלול ומשנה את גודל המהירות. החלק השני פונה פנימה ומשנה את הכיוון. כשקצב הסיבוב עצמו משתנה, כמו בגלגל שמתחיל להסתובב, מתארים זאת בעזרת [[term:angular-acceleration|התאוצה הזוויתית]], גודל נפרד עם יחידה משלו.",
        },
      ],
    },
    {
      title: { en: "What causes it, and what you feel", he: "מה גורם לה, ומה מרגישים" },
      blocks: [
        {
          en: "A [[term:force|force]] does. By [[term:newtons-laws-of-motion|Newton's second law]] the acceleration equals the net force divided by the [[term:mass|mass]], and it points the way the net force does. The same push gives an empty trolley twice the acceleration of one with twice the mass. Speed does not come into it: an object can move very fast with no force on it at all.",
          he: "[[term:force|כוח]]. לפי [[term:newtons-laws-of-motion|החוק השני של ניוטון]] התאוצה שווה לכוח השקול חלקי [[term:mass|המסה]], והיא פונה לכיוון של הכוח השקול. אותה דחיפה נותנת לעגלה ריקה תאוצה כפולה מזו של עגלה שמסתה כפולה. למהירות אין כאן תפקיד: גוף יכול לנוע מהר מאוד בלי שיפעל עליו שום כוח.",
        },
        {
          en: "In [[term:free-fall|free fall]] the force is the weight, which is itself proportional to the mass. The mass cancels, and near the Earth's surface everything falls with about 9.8 m/s² if air drag can be ignored. This value, called g, also serves as a yardstick. Engineers and pilots quote accelerations as so many g, with 1 g fixed at exactly 9.80665 m/s².",
          he: "ב[[term:free-fall|נפילה חופשית]] הכוח הוא המשקל, וגם הוא יחסי למסה. המסה מצטמצמת, וסמוך לפני כדור הארץ הכול נופל בתאוצה של ⁦9.8 m/s²⁩ בערך, כשאפשר להזניח את התנגדות האוויר. הערך הזה, שמסומן g, משמש גם כאמת מידה. מהנדסים וטייסים מציינים תאוצה כמספר של g, כאשר ⁦1 g⁩ נקבע בדיוק ל־⁦9.80665 m/s²⁩.",
        },
        {
          en: "The accelerometer in a phone gives a surprising answer. Lying still on a table it reads 1 g, and thrown into the air it reads zero. It does not measure the change of velocity seen from the ground. It measures how hard its own casing pushes on the parts inside, and in free fall nothing pushes. You feel the same thing: the seat pressing on your back in a car, and weightlessness in a fall. Einstein built on this fact, which is now called the [[term:equivalence-principle|equivalence principle]].",
          he: "מד התאוצה שבטלפון נותן תשובה מפתיעה. כשהטלפון מונח על שולחן הוא מראה ⁦1 g⁩, וכשזורקים אותו באוויר הוא מראה אפס. הוא לא מודד את השינוי במהירות כפי שרואים אותו מהקרקע. הוא מודד כמה חזק המארז שלו דוחף את החלקים שבתוכו, ובנפילה חופשית שום דבר לא דוחף. גם אתם מרגישים כך: את המושב שלוחץ על הגב במכונית, ואת חוסר המשקל בנפילה. איינשטיין בנה על העובדה הזאת, שנקראת היום [[term:equivalence-principle|עקרון השקילות]].",
        },
      ],
    },
    {
      title: { en: "Galileo's choice: time, not distance", he: "הבחירה של גלילאו: זמן ולא מרחק" },
      blocks: [
        {
          en: "Everyone can see that a falling stone gets faster. But faster per what? [[person:galileo-galilei|Galileo]] first assumed that the speed grows in proportion to the distance fallen. In a letter of 1604 he had the right law for the distances, resting on this wrong assumption. Later he saw that speed must grow with *time*. In his *Two New Sciences* a character reports that the author himself “had for some time shared the same fallacy”.",
          he: "כל אחד רואה שאבן נופלת נעה מהר יותר ויותר. אבל מהר יותר לכל מה? [[person:galileo-galilei|גלילאו]] הניח תחילה שהמהירות גדלה ביחס ישר למרחק הנפילה. במכתב מ־1604 כבר היה לו החוק הנכון למרחקים, והוא נשען על ההנחה השגויה הזאת. אחר כך הבין שהמהירות חייבת לגדול עם *הזמן*. בספרו *שני מדעים חדשים* אחת הדמויות מספרת שגם המחבר עצמו החזיק במשך זמן מה באותה טעות.",
        },
        {
          en: "The definition he settled on is the modern one: uniformly accelerated motion gains equal increments of speed in equal intervals of time. He could not measure speeds directly, so he tested a consequence of it. From rest, the distance must grow as the square of the time. He let a bronze ball run down a grooved board about 12 cubits long and weighed the water that flowed from a vessel during each run. The book says the runs were “repeated a full hundred times” and that the squares held at every slope.",
          he: "ההגדרה שבחר היא זו שמקובלת גם היום: בתנועה בתאוצה קבועה נוספות למהירות תוספות שוות בפרקי זמן שווים. הוא לא יכול היה למדוד מהירויות ישירות, ולכן בדק תוצאה שנובעת מההגדרה. ממנוחה, המרחק חייב לגדול כמו ריבוע הזמן. הוא הניח לכדור ברונזה להתגלגל במורד חריץ בקורה באורך של כ־12 אמות, ושקל את המים שזרמו מכלי בזמן כל גלגול. בספר נכתב שהניסויים חזרו מאה פעמים, ושהריבועים התקיימו בכל שיפוע.",
        },
        {
          scene: "InclinedPlaneScene",
          caption: {
            en: "Equal times, longer and longer stretches. The marks show where the ball is after each fifth of the run, and the stretches between them go as 1, 3, 5, 7, 9. Make the ramp steeper: the acceleration grows, but the pattern stays.",
            he: "זמנים שווים, קטעים ארוכים יותר ויותר. הסימונים מראים היכן הכדור נמצא אחרי כל חמישית מהזמן, והקטעים שביניהם הם ביחס 1, 3, 5, 7, 9. הגדילו את השיפוע: התאוצה גדלה, אבל הדפוס נשאר.",
          },
        },
        {
          en: "On a slope without friction the acceleration is $g\\sin\\theta$, only a part of g, which is why the ramp made the motion slow enough to time. A solid ball that rolls gains speed more slowly still, at 5/7 of that value, because some of the effort goes into making it spin. The pattern of the squares is not affected.",
          he: "במישור משופע בלי חיכוך התאוצה היא $g\\sin\\theta$, רק חלק מ־g, ולכן התנועה במישור איטית מספיק כדי למדוד את זמנה. כדור מלא שמתגלגל צובר מהירות לאט עוד יותר, ב־5/7 מהערך הזה, כי חלק מהמאמץ הולך לסיבוב הכדור. הדפוס של הריבועים לא משתנה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\bar a = \\frac{\\Delta v}{\\Delta t} = \\frac{v_2 - v_1}{t_2 - t_1}",
      text: {
        en: "Average acceleration: the change in velocity divided by the time it took. Use m/s and seconds to get m/s². To turn km/h into m/s, divide by 3.6.",
        he: "תאוצה ממוצעת: השינוי במהירות חלקי הזמן שהוא נמשך. עם ⁦m/s⁩ ושניות מקבלים ⁦m/s²⁩. כדי להפוך ⁦km/h⁩ ל־⁦m/s⁩ מחלקים ב־3.6.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "\\vec a = \\frac{d\\vec v}{dt} = \\frac{d^2\\vec r}{dt^2}",
      text: {
        en: "Acceleration at one instant: the derivative of the velocity, and the second derivative of the position. The arrows are a reminder that direction counts.",
        he: "התאוצה ברגע אחד: הנגזרת של המהירות, והנגזרת השנייה של המקום. החצים מזכירים שגם הכיוון נחשב.",
      },
    },
    {
      tex: "a = \\frac{v^2}{2d}",
      text: {
        en: "The constant acceleration that brings an object from rest to speed v, or from v to rest, over a distance d. Braking at 6.9 m/s² from 100 km/h takes 56 m, not counting the driver's reaction time.",
        he: "התאוצה הקבועה שמביאה גוף ממנוחה למהירות v, או ממהירות v לעצירה, לאורך מרחק d. בלימה של ⁦6.9 m/s²⁩ ממהירות של ⁦100 km/h⁩ דורשת ⁦56 m⁩, בלי זמן התגובה של הנהג.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    },
    {
      tex: "\\vec a = \\frac{\\vec F_{\\text{net}}}{m}",
      text: {
        en: "Newton's second law, solved for the acceleration. Forces that balance give no acceleration, however large each of them is.",
        he: "החוק השני של ניוטון, פתור עבור התאוצה. כוחות שמאזנים זה את זה לא נותנים תאוצה, גדולים ככל שיהיו.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "a_c = \\frac{v^2}{r}",
      text: {
        en: "The acceleration towards the centre for motion at speed v on a circle of radius r, even when the speed never changes.",
        he: "התאוצה אל המרכז בתנועה במהירות v על מעגל ברדיוס r, גם כשגודל המהירות לא משתנה כלל.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
    },
  ],
  table: {
    title: { en: "Accelerations from orbits to a shrimp's punch", he: "תאוצות, ממסלול בחלל ועד מכה של חסילון" },
    intro: {
      en: "The last column divides by the standard value of g, 9.80665 m/s². The rows for the Earth's orbit, the car and the braking are calculated. The others are published values.",
      he: "בעמודה האחרונה הערך מחולק בערך התקני של g, ⁦9.80665 m/s²⁩. השורות על מסלול כדור הארץ, על המכונית ועל הבלימה חושבו. השאר הם ערכים שפורסמו.",
    },
    header: [
      { en: "Motion", he: "תנועה" },
      { en: "Acceleration (m/s²)", he: "תאוצה (⁦m/s²⁩)" },
      { en: "In units of g", he: "ביחידות של g" },
    ],
    rows: [
      [{ en: "The Earth on its orbit round the Sun", he: "כדור הארץ במסלולו סביב השמש" }, "0.0059", "0.0006"],
      [{ en: "Free fall on the Moon", he: "נפילה חופשית על הירח" }, "1.6", "0.16"],
      [
        { en: "A car, 0 to 100 km/h in 8 s (average)", he: "מכונית, מ־0 ל־⁦100 km/h⁩ ב־8 שניות (ממוצע)" },
        "3.5",
        "0.35",
      ],
      [{ en: "Free fall on Mars", he: "נפילה חופשית על מאדים" }, "3.7", "0.38"],
      [
        {
          en: "Hard braking on a dry road, friction coefficient 0.7",
          he: "בלימה חזקה בכביש יבש, מקדם חיכוך 0.7",
        },
        "6.9",
        "0.7",
      ],
      [
        { en: "A hunting cheetah, highest measured in one study", he: "ברדלס בציד, הערך הגבוה ביותר שנמדד במחקר אחד" },
        "7.5",
        "0.76",
      ],
      [{ en: "Free fall on the Earth", he: "נפילה חופשית על כדור הארץ" }, "9.8", "1"],
      [{ en: "Free fall in Jupiter's upper atmosphere", he: "נפילה חופשית באטמוספרה העליונה של צדק" }, "23.1", "2.4"],
      [{ en: "John Stapp on the rocket sled, 1954 (peak)", he: "ג׳ון סטאפ על המזחלת הרקטית, 1954 (שיא)" }, "453", "46.2"],
      [
        { en: "The strike of a peacock mantis shrimp (peak)", he: "המכה של חסילון גמל־שלמה טווסי (שיא)" },
        { en: "62,000 to 78,000", he: "62,000 עד 78,000" },
        { en: "6,300 to 8,000", he: "6,300 עד 8,000" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "1330s", he: "שנות ה־30 של המאה ה־14" },
      title: { en: "Uniform acceleration is defined at Oxford", he: "באוקספורד מגדירים תאוצה קבועה" },
      text: {
        en: "William Heytesbury describes motion that gains equal amounts of speed in equal times. He states that it covers the same distance as steady motion at the middle speed.",
        he: "ויליאם הייטסברי מתאר תנועה שצוברת תוספות מהירות שוות בזמנים שווים. הוא קובע שהיא עוברת אותו מרחק כמו תנועה קבועה במהירות האמצעית.",
      },
    },
    {
      year: { en: "14th century", he: "המאה ה־14" },
      title: { en: "Oresme draws it", he: "אורם מצייר אותה" },
      text: {
        en: "[[person:nicole-oresme|Nicole Oresme]] in Paris proposes showing a changing quantity as a graph, and proves the Oxford rule.",
        he: "[[person:nicole-oresme|ניקול אורם]] מפריז מציע להציג גודל משתנה כגרף, ומוכיח את הכלל של אוקספורד.",
      },
    },
    {
      year: "1604",
      title: { en: "A right law from a wrong idea", he: "חוק נכון מרעיון שגוי" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] writes to Paolo Sarpi that distances of fall go as the squares of the times. He still believes that speed grows with distance.",
        he: "[[person:galileo-galilei|גלילאו]] כותב לפאולו סרפי שמרחקי הנפילה הם כמו ריבועי הזמנים. הוא עדיין מאמין שהמהירות גדלה עם המרחק.",
      },
    },
    {
      year: "1638",
      title: { en: "*Two New Sciences*", he: "*שני מדעים חדשים*" },
      text: {
        en: "Galileo publishes the definition by time, and the experiment with the ball and the ramp.",
        he: "גלילאו מפרסם את ההגדרה לפי הזמן, ואת הניסוי עם הכדור והמישור המשופע.",
      },
    },
    {
      year: "1687",
      title: { en: "Force is tied to the change of motion", he: "הכוח נקשר לשינוי בתנועה" },
      text: {
        en: "[[person:isaac-newton|Newton's]] second law says that the change of motion is proportional to the force and in its direction. The familiar form with a for acceleration came later.",
        he: "החוק השני של [[person:isaac-newton|ניוטון]] אומר שהשינוי בתנועה יחסי לכוח ופונה לכיוונו. הצורה המוכרת, עם a לתאוצה, הגיעה אחר כך.",
      },
    },
    {
      year: "1700",
      title: { en: "Acceleration as a derivative", he: "תאוצה כנגזרת" },
      text: {
        en: "Pierre Varignon writes the laws of motion in Leibniz's calculus, with the force on a unit of mass equal to dv/dt. His papers may be the first to do so.",
        he: "פייר וריניון כותב את חוקי התנועה בחשבון האינפיניטסימלי של לייבניץ, כשהכוח על יחידת מסה שווה ל־dv/dt. ייתכן שהמאמרים שלו הם הראשונים שעשו זאת.",
      },
    },
    {
      year: "1901",
      title: { en: "A standard g", he: "ערך תקני ל־g" },
      text: {
        en: "The third General Conference on Weights and Measures records 980.665 cm/s² as the standard acceleration due to gravity.",
        he: "הוועידה הכללית השלישית למידות ולמשקלות רושמת ⁦980.665 cm/s²⁩ כערך התקני של תאוצת הכבידה.",
      },
    },
    {
      year: "1954",
      title: { en: "Stapp's rocket sled", he: "המזחלת הרקטית של סטאפ" },
      text: {
        en: "On 10 December John Stapp is stopped from 632 miles per hour and survives without permanent injury. His research later fed into safety standards for cars.",
        he: "ב־10 בדצמבר ג׳ון סטאפ נעצר ממהירות של 632 מייל לשעה ושורד בלי פגיעה קבועה. המחקר שלו תרם אחר כך לתקני הבטיחות של מכוניות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is acceleration in simple terms?", he: "מהי תאוצה במילים פשוטות?" },
      answer: {
        en: "It tells you how quickly velocity is changing. An acceleration of 2 m/s² along the motion means that the speed grows by 2 m/s in every second.",
        he: "היא אומרת באיזה קצב המהירות משתנה. תאוצה של ⁦2 m/s²⁩ בכיוון התנועה פירושה שהמהירות גדלה ב־⁦2 m/s⁩ בכל שנייה.",
      },
    },
    {
      question: {
        en: "What is the difference between velocity and acceleration?",
        he: "מה ההבדל בין מהירות לתאוצה?",
      },
      answer: {
        en: "Velocity says how fast the position changes and in which direction. Acceleration says how fast the velocity changes. A train at a steady 300 km/h on straight track has a large velocity and no acceleration. The same train just pulling out of a station has a small velocity and a clear acceleration.",
        he: "המהירות אומרת באיזה קצב המקום משתנה ולאיזה כיוון. התאוצה אומרת באיזה קצב המהירות משתנה. לרכבת שנוסעת ב־⁦300 km/h⁩ קבועים על מסילה ישרה יש מהירות גדולה ואין לה תאוצה. לאותה רכבת, ברגע שהיא יוצאת מהתחנה, יש מהירות קטנה ותאוצה ברורה.",
      },
    },
    {
      question: {
        en: "Can an object accelerate at constant speed?",
        he: "האם גוף יכול להיות בתאוצה כשגודל המהירות קבוע?",
      },
      answer: {
        en: "Yes, if its direction changes. A car on a bend, a satellite on a circular orbit and a point on a spinning wheel all accelerate towards the centre while their speed stays the same.",
        he: "כן, אם הכיוון משתנה. למכונית בעיקול, ללוויין במסלול מעגלי ולנקודה על גלגל מסתובב יש תאוצה אל המרכז, אף שגודל המהירות שלהם לא משתנה.",
      },
    },
    {
      question: {
        en: "Does negative acceleration mean slowing down?",
        he: "האם תאוצה שלילית פירושה האטה?",
      },
      answer: {
        en: "Only if the velocity is positive. The sign gives a direction. A car that reverses faster and faster also has a negative acceleration, if forwards counts as positive.",
        he: "רק אם המהירות חיובית. הסימן מציין כיוון. גם למכונית שנוסעת לאחור מהר יותר ויותר יש תאוצה שלילית, אם הכיוון קדימה הוא החיובי.",
      },
    },
    {
      question: { en: "Why are the units seconds squared?", he: "למה היחידה היא שנייה בריבוע?" },
      answer: {
        en: "Because time is divided by twice. Velocity is metres per second, and acceleration is that velocity per second: (m/s)/s = m/s². Nobody has to imagine a square second.",
        he: "כי מחלקים בזמן פעמיים. מהירות היא מטרים לשנייה, ותאוצה היא השינוי במהירות הזאת לכל שנייה: ⁦(m/s)/s = m/s²⁩. אין צורך לדמיין שנייה מרובעת.",
      },
    },
  ],
  related: [
    "velocity",
    "force",
    "free-fall",
    "kinematic-equations",
    "derivative",
    "centripetal-force",
    "angular-acceleration",
    "equivalence-principle",
  ],
  links: [
    {
      url: "https://openstax.org/books/college-physics-2e/pages/2-4-acceleration",
      label: {
        en: "Acceleration, deceleration and the meaning of the sign",
        he: "תאוצה, תאוטה ומשמעות הסימן",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_160to243.html",
      label: {
        en: "Galileo's Two New Sciences, Third Day: the definition and the ramp",
        he: "״שני מדעים חדשים״ של גלילאו, היום השלישי: ההגדרה והמישור המשופע",
      },
      publisher: "University of Virginia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Galileo.pdf",
      label: {
        en: "Galileo, with the 1604 letter to Sarpi",
        he: "גלילאו, עם המכתב לסרפי מ־1604",
      },
      publisher: "Dictionary of Scientific Biography, via MacTutor",
    },
    {
      url: "https://plato.stanford.edu/entries/heytesbury/",
      label: {
        en: "William Heytesbury and uniformly accelerated motion",
        he: "ויליאם הייטסברי והתנועה בתאוצה קבועה",
      },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Oresme/",
      label: { en: "Nicole Oresme and the graph of motion", he: "ניקול אורם והגרף של התנועה" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion",
      label: { en: "Newton's laws of motion in the Principia", he: "חוקי התנועה של ניוטון בפרינקיפיה" },
      publisher: "Wikisource",
    },
    {
      url: "https://scielo.br/j/rbef/a/czjtmGDVbtGnVKYPBfK3DTm/?lang=en",
      label: {
        en: "Varignon's mechanics of 1700 in Leibniz's calculus",
        he: "המכניקה של וריניון מ־1700 בחשבון האינפיניטסימלי של לייבניץ",
      },
      publisher: "Revista Brasileira de Ensino de Física",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2",
      label: { en: "The standard acceleration due to gravity, 1901", he: "הערך התקני של תאוצת הכבידה, 1901" },
      publisher: "BIPM",
    },
    {
      url: "https://oer.hax.psu.edu/lul29/sites/phys211/the-accelerometer",
      label: { en: "What an accelerometer measures", he: "מה מודד מד תאוצה" },
      publisher: "Penn State",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
      label: { en: "Gravity and orbits of the planets", he: "הכבידה והמסלולים של כוכבי הלכת" },
      publisher: "NASA",
    },
    {
      url: "https://hyperphysics.gsu.edu/hbase/Mechanics/frictire.html",
      label: {
        en: "Friction of car tyres on dry and wet roads",
        he: "החיכוך של צמיגי מכונית בכביש יבש ורטוב",
      },
      publisher: "HyperPhysics, Georgia State University",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3971710",
      label: { en: "Speed and acceleration of hunting cheetahs", he: "המהירות והתאוצה של ברדלסים בציד" },
      publisher: "Biology Letters",
    },
    {
      url: "https://airandspace.si.edu/stories/editorial/man-behind-high-speed-safety-standards",
      label: { en: "John Stapp's rocket sled ride and its 46.2 g", he: "הנסיעה של ג׳ון סטאפ על המזחלת הרקטית" },
      publisher: "Smithsonian National Air and Space Museum",
    },
    {
      url: "https://www.space.com/27990-rocket-sled-fastest-man-alive.html",
      label: { en: "The 1954 run: speed and stopping time", he: "הנסיעה של 1954: המהירות וזמן העצירה" },
      publisher: "Space.com",
    },
    {
      url: "https://newsarchive.berkeley.edu/news/media/releases/2004/04/21_shrimp.shtml",
      label: { en: "The strike of the peacock mantis shrimp", he: "המכה של חסילון גמל־שלמה הטווסי" },
      publisher: "UC Berkeley",
    },
  ],
};
