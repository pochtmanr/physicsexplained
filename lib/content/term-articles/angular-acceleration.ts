import type { TermArticle } from "./types";

export const angularAcceleration: TermArticle = {
  seo: {
    title: {
      en: "Angular Acceleration: Formula, Units and Examples",
      he: "תאוצה זוויתית: נוסחה, יחידות ודוגמאות",
    },
    description: {
      en: "Angular acceleration is how fast a turning rate changes, in rad/s². See what torque does to a flywheel and how a point on the rim accelerates.",
      he: "תאוצה זוויתית היא הקצב שבו קצב הסיבוב משתנה, ב־⁦rad/s²⁩. ראו מה מומנט עושה לגלגל תנופה ואיך מאיצה נקודה על השפה.",
    },
  },
  definition: [
    {
      en: "Angular acceleration is how fast a turning rate changes: the change in [[term:angular-velocity|angular velocity]] divided by the time it takes. Its symbol is the Greek letter alpha, $\\alpha$, and its SI unit is the radian per second squared, rad/s².",
      he: "תאוצה זוויתית היא הקצב שבו קצב הסיבוב משתנה: השינוי [[term:angular-velocity|במהירות הזוויתית]] חלקי הזמן שהוא לוקח. מסמנים אותה באות היוונית אלפא, $\\alpha$, והיחידה שלה ב־⁦SI⁩ היא רדיאן לשנייה בריבוע, ⁦rad/s²⁩.",
    },
    {
      en: "A good DJ turntable goes from rest to 33⅓ turns a minute in 0.7 seconds. That is 3.5 rad/s gained in 0.7 s, an average angular acceleration of 5 rad/s². After that the platter turns steadily, and its angular acceleration is zero.",
      he: "פטיפון טוב לתקליטנים מגיע ממנוחה ל־33⅓ סיבובים לדקה ב־0.7 שניות. זו תוספת של ⁦3.5 rad/s⁩ ב־⁦0.7 s⁩, כלומר תאוצה זוויתית ממוצעת של ⁦5 rad/s²⁩. מאותו רגע הפטיפון מסתובב בקצב קבוע, והתאוצה הזוויתית שלו היא אפס.",
    },
    {
      en: "The flywheel below is pushed by a motor for three seconds. Watch the three graphs together: while $\\alpha$ is flat, $\\omega$ climbs in a straight line and the angle curves upwards.",
      he: "את גלגל התנופה שלמטה מסובב מנוע במשך שלוש שניות. עקבו אחרי שלושת הגרפים יחד: כל עוד $\\alpha$ קבועה, $\\omega$ עולה בקו ישר והזווית מתעקלת כלפי מעלה.",
    },
    {
      scene: "AngularAccelerationScene",
      caption: {
        en: "A steady torque gives a steady angular acceleration. When the motor stops, α drops to zero but the wheel keeps the turning rate it has reached. With the brake on, α is negative and the wheel comes to rest.",
        he: "מומנט קבוע נותן תאוצה זוויתית קבועה. כשהמנוע נעצר, α יורדת לאפס, אבל הגלגל שומר על קצב הסיבוב שהגיע אליו. בבלימה α שלילית, והגלגל נעצר.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What makes a turning rate change", he: "מה משנה את קצב הסיבוב" },
      blocks: [
        {
          en: "A push changes how fast a thing moves; a twist changes how fast it turns. The twist is the [[term:torque|torque]] $\\tau$, and the reluctance of the body is its [[term:moment-of-inertia|moment of inertia]] $I$. For turning about a fixed axis they are joined by $\\tau = I\\alpha$, which has the same form as $F = ma$.",
          he: "דחיפה משנה את מהירות התנועה של גוף, ופיתול משנה את קצב הסיבוב שלו. הפיתול הוא [[term:torque|המומנט]] $\\tau$, וההתנגדות של הגוף לשינוי היא [[term:moment-of-inertia|מומנט ההתמד]] שלו $I$. בסיבוב סביב ציר קבוע הם קשורים בנוסחה $\\tau = I\\alpha$, שצורתה זהה ל־$F = ma$.",
        },
        {
          en: "The moment of inertia depends on where the mass is, not only on how much there is. The same torque on two wheels of equal mass speeds up the one with the heavy hub sooner than the one with the heavy rim.",
          he: "מומנט ההתמד תלוי במקום שבו המסה נמצאת, ולא רק בכמות שלה. אם מפעילים אותו מומנט על שני גלגלים בעלי מסה שווה, זה שהמסה שלו מרוכזת בטבור יאיץ מהר יותר מזה שהמסה שלו מרוכזת בשפה.",
        },
        { heading: { en: "Falling faster than a stone", he: "ליפול מהר יותר מאבן" } },
        {
          en: "Hold a stick level, with one end resting on the edge of a table as if on a hinge, and let the other end go. Gravity gives it an angular acceleration of $\\tfrac{3}{2}\\,g/L$, where $L$ is its length. Multiply by the distance from the hinge and a surprise appears: the free end starts down at one and a half times $g$. A coin lying near that end is left behind in the air.",
          he: "החזיקו מקל במצב אופקי, כשקצה אחד שלו נשען על שפת שולחן כמו על ציר, ושחררו את הקצה השני. כוח הכבידה נותן לו תאוצה זוויתית של $\\tfrac{3}{2}\\,g/L$, כש־$L$ הוא אורכו. אם כופלים במרחק מהציר מתגלה הפתעה: הקצה החופשי מתחיל לרדת בתאוצה גדולה פי אחת וחצי מ־$g$. מטבע שמונח קרוב לקצה הזה נשאר מאחור באוויר.",
        },
        {
          en: "Nothing breaks the rule that all things fall alike, because the stick is not falling freely. Its stiff body drags the far end down faster than gravity alone would. A tall chimney that topples is bent by the same effect, and often snaps on the way down.",
          he: "אין כאן סתירה לכלל שכל הגופים נופלים באותו אופן, כי המקל לא נופל נפילה חופשית. הגוף הקשיח שלו מושך את הקצה הרחוק כלפי מטה מהר יותר מכפי שהכבידה לבדה הייתה עושה. אותה תופעה מכופפת ארובה גבוהה שמתמוטטת, ולעתים קרובות הארובה נשברת עוד לפני שהיא מגיעה לקרקע.",
        },
      ],
    },
    {
      title: { en: "How a point on the rim accelerates", he: "איך מאיצה נקודה על השפה" },
      blocks: [
        {
          en: "One angular acceleration belongs to the whole wheel. The ordinary [[term:acceleration|acceleration]] of a point on it, in metres per second squared, has two parts. The part along the path is $\\alpha r$ and changes the speed. The part toward the axis is $\\omega^2 r$ and only bends the path. It is there even when the wheel turns steadily.",
          he: "תאוצה זוויתית אחת שייכת לגלגל כולו. [[term:acceleration|לתאוצה]] הרגילה של נקודה עליו, במטרים לשנייה בריבוע, יש שני רכיבים. הרכיב לאורך המסלול הוא $\\alpha r$, והוא משנה את גודל המהירות. הרכיב לעבר הציר הוא $\\omega^2 r$, והוא רק מכופף את המסלול. הוא קיים גם כשהגלגל מסתובב בקצב קבוע.",
        },
        {
          scene: "RimAccelerationScene",
          caption: {
            en: "The two parts of a rim point's acceleration. The part along the path is there from the start. The inward part begins at zero and catches up after half a radian, about 29°, whatever the angular acceleration.",
            he: "שני הרכיבים של התאוצה של נקודה על השפה. הרכיב לאורך המסלול קיים מההתחלה. הרכיב לעבר הציר מתחיל מאפס ומשיג אותו אחרי חצי רדיאן, ⁦29°⁩ בערך, ולא משנה מהי התאוצה הזוויתית.",
          },
        },
        {
          en: "The inward part soon wins. For a wheel that starts from rest with a steady $\\alpha$, it is $2\\theta$ times the other, where $\\theta$ is the angle turned. After one full turn that is $4\\pi$, more than twelve times. On a carousel that starts up you first feel pushed back, and a moment later pushed outwards.",
          he: "הרכיב לעבר הציר גובר מהר. בגלגל שיוצא ממנוחה עם $\\alpha$ קבועה הוא גדול פי $2\\theta$ מהרכיב השני, כש־$\\theta$ היא הזווית שהגלגל הסתובב. אחרי סיבוב שלם זה $4\\pi$, יותר מפי שנים־עשר. בקרוסלה שמתחילה לנוע מרגישים קודם דחיפה לאחור, ורגע אחר כך דחיפה החוצה.",
        },
      ],
    },
    {
      title: { en: "Turning a telescope with nothing to push on", he: "לסובב טלסקופ בלי להישען על כלום" },
      blocks: [
        {
          en: "The Hubble Space Telescope has no ground to push against, so it uses its own wheels. Inside it are four reaction wheels, each about 60 cm across and 45 kg in mass. When the computer changes the speed of a wheel, the torque that speeds the wheel up acts back on the telescope and turns it the other way.",
          he: "לטלסקופ החלל האבל אין קרקע להישען עליה, ולכן הוא נעזר בגלגלים שלו. בתוכו יש ארבעה גלגלי תגובה, כל אחד בקוטר ⁦60 cm⁩ בערך ובמסה של ⁦45 kg⁩. כשהמחשב משנה את מהירות הסיבוב של גלגל, המומנט שמאיץ את הגלגל פועל בחזרה על הטלסקופ ומסובב אותו לכיוון ההפוך.",
        },
        {
          en: "The telescope is far harder to turn than a wheel, so its angular acceleration is far smaller. At its fastest it swings through 90° in about 15 minutes, the pace of a minute hand. Only a change in a wheel's speed does this. A wheel that turns steadily gives no torque about its axis at all.",
          he: "הרבה יותר קשה לסובב את הטלסקופ מאשר גלגל, ולכן התאוצה הזוויתית שלו קטנה בהרבה. במהירות המרבית שלו הוא פונה ב־⁦90°⁩ ב־15 דקות בערך, כמו מחוג הדקות. רק שינוי במהירות הגלגל עושה זאת. גלגל שמסתובב בקצב קבוע לא מפעיל שום מומנט סביב הציר שלו.",
        },
        { heading: { en: "When only the direction changes", he: "כשרק הכיוון משתנה" } },
        {
          en: "Angular velocity is a vector along the axis, so tilting the axis changes it even if the turning rate stays the same. That too is an angular acceleration, and it needs a torque. This is why a spinning [[term:gyroscope|gyroscope]] pulled by gravity does not simply fall but swings round slowly, in the motion called [[term:precession|precession]].",
          he: "מהירות זוויתית היא וקטור לאורך הציר, ולכן הטיה של הציר משנה אותה גם אם קצב הסיבוב לא משתנה. גם זו תאוצה זוויתית, וגם היא דורשת מומנט. לכן [[term:gyroscope|ג׳ירוסקופ]] מסתובב שכוח הכבידה מושך לא פשוט נופל, אלא סובב לאט סביב הציר האנכי, בתנועה שנקראת [[term:precession|נקיפה]].",
        },
      ],
    },
    {
      title: { en: "From a blow to the head to the length of the day", he: "ממכה בראש ועד אורך היממה" },
      blocks: [
        {
          en: "A blow that makes the head turn suddenly can injure the brain, which lags behind the skull. Researchers in the United States put sensors in the helmets of 335 football players and recorded about 301,000 impacts, 57 of them with a concussion. The average harmless impact reached 1,230 rad/s² and the average concussion 5,022 rad/s². These values last only a tiny fraction of a second.",
          he: "מכה שגורמת לראש להסתובב בפתאומיות עלולה לפגוע במוח, שמפגר אחרי הגולגולת. חוקרים בארצות הברית התקינו חיישנים בקסדות של 335 שחקני פוטבול ורשמו 301,000 מכות בערך, 57 מהן עם זעזוע מוח. המכה הממוצעת בלי זעזוע הגיעה ל־⁦1,230 rad/s²⁩, והמכה הממוצעת עם זעזוע ל־⁦5,022 rad/s²⁩. ערכים כאלה נמשכים רק חלקיק שנייה.",
        },
        {
          en: "At the other end is the Earth. The tides brake its rotation, and other changes inside it work slightly the other way. Records of eclipses since 720 BC show the result: the day grows longer by about 1.8 thousandths of a second per century. As an angular acceleration that is roughly $-5 \\times 10^{-22}$ rad/s².",
          he: "בקצה השני נמצא כדור הארץ. הגאות והשפל בולמים את הסיבוב שלו, ושינויים אחרים בתוכו פועלים מעט בכיוון ההפוך. תיעוד של ליקויים מאז שנת 720 לפני הספירה מראה את התוצאה: היממה מתארכת ב־1.8 אלפיות השנייה בערך בכל מאה שנים. כתאוצה זוויתית זה בערך $-5 \\times 10^{-22}$ ⁦rad/s²⁩.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\alpha = \\dfrac{d\\omega}{dt} \\approx \\dfrac{\\Delta\\omega}{\\Delta t}",
      text: {
        en: "The definition: the change in angular velocity divided by the time. In radians per second squared.",
        he: "ההגדרה: השינוי במהירות הזוויתית חלקי הזמן. ברדיאנים לשנייה בריבוע.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    },
    {
      tex: "\\tau = I\\,\\alpha",
      text: {
        en: "Newton's second law for turning about a fixed axis. τ is the total torque and I is the moment of inertia about that axis.",
        he: "החוק השני של ניוטון לסיבוב סביב ציר קבוע. τ הוא המומנט הכולל, ו־I הוא מומנט ההתמד סביב הציר הזה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    },
    {
      tex: "\\omega = \\omega_0 + \\alpha t, \\qquad \\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2",
      text: {
        en: "Turning rate and angle after a time t, when α is constant. ω₀ is the turning rate at the start.",
        he: "קצב הסיבוב והזווית אחרי זמן t, כש־α קבועה. ω₀ הוא קצב הסיבוב בהתחלה.",
      },
    },
    {
      tex: "\\omega^2 = \\omega_0^2 + 2\\alpha\\theta",
      text: {
        en: "The same motion without the time: useful when you know the angle turned.",
        he: "אותה תנועה בלי הזמן. שימושי כשיודעים את הזווית.",
      },
    },
    {
      tex: "a_t = \\alpha r, \\qquad a_c = \\omega^2 r",
      text: {
        en: "The acceleration of a point at distance r from the axis: along its path, and toward the axis.",
        he: "התאוצה של נקודה במרחק r מהציר: לאורך המסלול שלה, ולעבר הציר.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
    },
  ],
  table: {
    title: { en: "Angular accelerations, from tiny to violent", he: "תאוצות זוויתיות, מהזעירה לאלימה" },
    intro: {
      en: "A minus sign means that the turning slows down. The car and the stick are worked out from the numbers given; the others follow from measurements or specifications.",
      he: "סימן מינוס אומר שהסיבוב מאט. המכונית והמקל חושבו מהמספרים שבשורה, והאחרים נובעים ממדידות או ממפרטים.",
    },
    header: [
      { en: "What turns", he: "מה מסתובב" },
      { en: "What happens", he: "מה קורה" },
      { en: "α (rad/s²)", he: "⁦α (rad/s²)⁩" },
    ],
    rows: [
      [
        { en: "Earth", he: "כדור הארץ" },
        { en: "The day grows by 1.8 ms per century", he: "היממה מתארכת ב־⁦1.8 ms⁩ במאה שנים" },
        "−4.8 × 10⁻²²",
      ],
      [
        { en: "Crab pulsar", he: "הפולסר בערפילית הסרטן" },
        { en: "30 turns a second, slowly fading", he: "30 סיבובים בשנייה, בהאטה איטית" },
        "−2.3 × 10⁻⁹",
      ],
      [
        { en: "DJ turntable", he: "פטיפון לתקליטנים" },
        { en: "Rest to 33⅓ rpm in 0.7 s", he: "ממנוחה ל־33⅓ סיבובים לדקה ב־⁦0.7 s⁩" },
        "5.0",
      ],
      [
        { en: "Car wheel, 32 cm radius", he: "גלגל של מכונית, רדיוס ⁦32 cm⁩" },
        { en: "Rest to 100 km/h in 8 s", he: "ממנוחה ל־⁦100 km/h⁩ ב־⁦8 s⁩" },
        "10.9",
      ],
      [
        { en: "Hinged stick, 1 m long", he: "מקל על ציר, אורך ⁦1 m⁩" },
        { en: "Let go from level", he: "משוחרר ממצב אופקי" },
        "14.7",
      ],
      [
        { en: "Football player's head", he: "ראש של שחקן פוטבול" },
        { en: "Average impact with a concussion", he: "מכה ממוצעת עם זעזוע מוח" },
        "5,022",
      ],
    ],
  },
  timeline: [
    {
      year: "1765",
      title: { en: "Euler's treatise on rigid bodies", he: "הספר של אוילר על גופים קשיחים" },
      text: {
        en: "[[person:leonhard-euler|Leonhard Euler]] shows that the gain in turning speed is the moment of the force divided by a sum over the body, and names that sum the moment of inertia.",
        he: "[[person:leonhard-euler|לאונרד אוילר]] מראה שהתוספת למהירות הסיבוב היא המומנט של הכוח חלקי סכום על פני הגוף כולו, וקורא לסכום הזה מומנט ההתמד.",
      },
    },
    {
      year: "1784",
      title: { en: "Atwood's machine in print", he: "המכונה של אטווד בדפוס" },
      text: {
        en: "George Atwood publishes a treatise on straight motion and rotation. It describes his machine for showing steady acceleration, built by the London instrument maker George Adams.",
        he: "ג׳ורג׳ אטווד מפרסם ספר על תנועה בקו ישר ועל סיבוב. הספר מתאר את המכונה שלו להדגמת תאוצה קבועה, שבנה יצרן המכשירים הלונדוני ג׳ורג׳ אדמס.",
      },
    },
    {
      year: "1969",
      title: { en: "A pulsar is caught slowing down", he: "פולסר נתפס מאט" },
      text: {
        en: "The pulsar in the Crab Nebula, found a few months earlier, is seen to lose speed: its period grows by 38 billionths of a second a day. This supports the idea that pulsars are spinning [[term:neutron-star|neutron stars]].",
        he: "מתברר שהפולסר בערפילית הסרטן, שהתגלה כמה חודשים קודם לכן, מאט: זמן המחזור שלו גדל ב־38 מיליארדיות השנייה ביום. זה מחזק את הרעיון שפולסרים הם [[term:neutron-star|כוכבי נייטרונים]] מסתובבים.",
      },
    },
    {
      year: "1969",
      title: { en: "And another suddenly speeds up", he: "ואחר מאיץ פתאום" },
      text: {
        en: "Observers at Parkes in Australia and Goldstone in California report that the Vela pulsar jumped to a faster spin, by about two parts in a million. It is the first pulsar glitch known.",
        he: "צופים בפארקס שבאוסטרליה ובגולדסטון שבקליפורניה מדווחים שהפולסר ⁦Vela⁩ קפץ לסיבוב מהיר יותר, בשני חלקים למיליון בערך. זו הקפיצה הראשונה שידועה בפולסר.",
      },
    },
    {
      year: "2016",
      title: { en: "2,700 years of the Earth's rotation", he: "2,700 שנות סיבוב של כדור הארץ" },
      text: {
        en: "Stephenson, Morrison and Hohenkerk combine eclipse records from 720 BC onwards. The day lengthens by 1.8 ms per century, less than the 2.3 ms that the tides alone would cause.",
        he: "סטיבנסון, מוריסון והוהנקרק מאחדים תיעוד של ליקויים משנת 720 לפני הספירה ואילך. היממה מתארכת ב־⁦1.8 ms⁩ במאה שנים, פחות מ־⁦2.3 ms⁩ שהגאות והשפל לבדם היו גורמים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How do you calculate angular acceleration?", he: "איך מחשבים תאוצה זוויתית?" },
      answer: {
        en: "Subtract the first angular velocity from the last, both in rad/s, and divide by the time. A fan that goes from rest to 300 rpm, or 31.4 rad/s, in 4 s has an average angular acceleration of 7.9 rad/s².",
        he: "מחסרים את המהירות הזוויתית ההתחלתית מהסופית, שתיהן ב־⁦rad/s⁩, ומחלקים בזמן. למאוורר שמגיע ממנוחה ל־300 סיבובים לדקה, שהם ⁦31.4 rad/s⁩, ב־⁦4 s⁩ יש תאוצה זוויתית ממוצעת של ⁦7.9 rad/s²⁩.",
      },
    },
    {
      question: {
        en: "Does a negative angular acceleration always mean slowing down?",
        he: "האם תאוצה זוויתית שלילית תמיד אומרת האטה?",
      },
      answer: {
        en: "No. The sign only shows the sense of the change. If the wheel turns in the positive sense, a negative $\\alpha$ slows it. If it already turns in the negative sense, the same $\\alpha$ makes it turn faster. It slows only when $\\alpha$ and $\\omega$ have opposite signs.",
        he: "לא. הסימן מראה רק את כיוון השינוי. אם הגלגל מסתובב בכיוון החיובי, $\\alpha$ שלילית מאטה אותו. אם הוא כבר מסתובב בכיוון השלילי, אותה $\\alpha$ מאיצה אותו. הוא מאט רק כשהסימנים של $\\alpha$ ושל $\\omega$ הפוכים.",
      },
    },
    {
      question: {
        en: "What is the difference between angular and centripetal acceleration?",
        he: "מה ההבדל בין תאוצה זוויתית לתאוצה צנטריפטלית?",
      },
      answer: {
        en: "Angular acceleration, in rad/s², tells how the turning rate of a whole body changes. Centripetal acceleration, in m/s², belongs to one point and points toward the axis. A wheel turning steadily has zero angular acceleration, yet every point off its axis has a centripetal one.",
        he: "תאוצה זוויתית, ב־⁦rad/s²⁩, אומרת איך משתנה קצב הסיבוב של גוף שלם. תאוצה צנטריפטלית, ב־⁦m/s²⁩, שייכת לנקודה אחת ומכוונת אל הציר. לגלגל שמסתובב בקצב קבוע יש תאוצה זוויתית אפס, ובכל זאת לכל נקודה שמחוץ לציר שלו יש תאוצה צנטריפטלית.",
      },
    },
    {
      question: {
        en: "Can something have angular acceleration while it is not turning?",
        he: "האם לגוף שלא מסתובב יכולה להיות תאוצה זוויתית?",
      },
      answer: {
        en: "Yes, for an instant. When the motor starts, the flywheel is still at rest but its turning rate is already changing. A swinging pendulum does the same at each end of its swing: it stops, and its angular acceleration there is the largest of the whole swing.",
        he: "כן, לרגע אחד. כשהמנוע מתחיל לפעול גלגל התנופה עדיין במנוחה, אבל קצב הסיבוב שלו כבר משתנה. כך גם מטוטלת בכל קצה של התנודה: היא נעצרת, ודווקא שם התאוצה הזוויתית שלה היא הגדולה ביותר.",
      },
    },
  ],
  related: ["angular-velocity", "torque", "moment-of-inertia", "angular-momentum", "acceleration", "gyroscope", "precession"],
  links: [
    {
      url: "https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf",
      label: { en: "The SI Brochure, with the unit of angular acceleration", he: "חוברת ה־⁦SI⁩, עם היחידה של תאוצה זוויתית" },
      publisher: "BIPM",
    },
    {
      url: "https://help.na.panasonic.com/wp-content/uploads/2024/11/SL1200MK7_Specifications_US_1.pdf",
      label: { en: "Specifications of the SL-1200MK7 turntable", he: "המפרט של הפטיפון ⁦SL-1200MK7⁩" },
      publisher: "Technics",
    },
    {
      url: "https://arxiv.org/abs/physics/0210033",
      label: { en: "Toy models for the falling chimney", he: "דגמי צעצוע של ארובה נופלת" },
      publisher: "arXiv",
    },
    {
      url: "https://demoweb.physics.ucla.edu/content/40-falling-chimney",
      label: { en: "A demonstration of the falling chimney", he: "הדגמה של הארובה הנופלת" },
      publisher: "UCLA Physics & Astronomy",
    },
    {
      url: "https://science.nasa.gov/mission/hubble/observatory/design/pointing-control/",
      label: { en: "How Hubble points: the reaction wheels", he: "איך האבל מכוון את עצמו: גלגלי התגובה" },
      publisher: "NASA",
    },
    {
      url: "https://europepmc.org/article/MED/22012081",
      label: { en: "Rotational head kinematics in football impacts", he: "סיבוב הראש במכות בפוטבול" },
      publisher: "Annals of Biomedical Engineering",
    },
    {
      url: "https://europepmc.org/article/MED/28119545",
      label: { en: "Measurement of the Earth's rotation, 720 BC to AD 2015", he: "מדידת הסיבוב של כדור הארץ, 720 לפני הספירה עד 2015" },
      publisher: "Proceedings of the Royal Society A",
    },
    {
      url: "https://en.wikipedia.org/wiki/Crab_Pulsar",
      label: { en: "The Crab pulsar: period and slowing", he: "הפולסר בערפילית הסרטן: זמן המחזור וההאטה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physicstoday.aip.org/news/short-period-pulsar-slows-by-38-nanoseconds-per-day",
      label: { en: "Short-period pulsar slows by 38 nanoseconds per day", he: "פולסר מאט ב־38 ננו־שניות ביום" },
      publisher: "Physics Today, 1969",
    },
    {
      url: "https://arxiv.org/abs/1801.04332",
      label: { en: "The discovery of pulsar glitches", he: "גילוי הקפיצות בפולסרים" },
      publisher: "arXiv",
    },
    {
      url: "https://scholarlycommons.pacific.edu/euler-works/289/",
      label: { en: "Euler, Theory of the motion of rigid bodies", he: "אוילר, תורת התנועה של גופים קשיחים" },
      publisher: "Euler Archive",
    },
    {
      url: "https://www.17centurymaths.com/contents/euler/mechvol3/tmvol1ch5tr.pdf",
      label: { en: "Euler's chapter on the moment of inertia, in English", he: "הפרק של אוילר על מומנט ההתמד, באנגלית" },
      publisher: "17centurymaths.com",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Atwood/",
      label: { en: "George Atwood", he: "ג׳ורג׳ אטווד" },
      publisher: "MacTutor, University of St Andrews",
    },
  ],
};
