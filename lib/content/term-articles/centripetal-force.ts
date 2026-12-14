import type { TermArticle } from "./types";

export const centripetalForce: TermArticle = {
  seo: {
    title: {
      en: "Centripetal Force: What Provides It and Why v²",
      he: "כוח צנטריפטלי: מי מספק אותו ולמה המהירות בריבוע",
    },
    description: {
      en: "Centripetal force is the inward pull that bends a path into a circle. See what provides it, why speed is squared, and whether centrifugal force is real.",
      he: "כוח צנטריפטלי הוא המשיכה פנימה שמעקלת מסלול למעגל. ראו מי מספק אותו, למה המהירות בריבוע, והאם הכוח הצנטריפוגלי אמיתי.",
    },
  },
  definition: [
    {
      en: "Centripetal force is the net force towards the centre that keeps an object moving in a circle. For a mass $m$ moving at speed $v$ on a circle of radius $r$ it equals $mv^2/r$, and it is measured in newtons.",
      he: "כוח צנטריפטלי הוא הכוח השקול לעבר המרכז ששומר על גוף בתנועה במעגל. למסה $m$ שנעה במהירות $v$ על מעגל ברדיוס $r$ הוא שווה ל־$mv^2/r$, והוא נמדד בניוטונים.",
    },
    {
      en: "It is not a separate kind of force. The name describes a job, and some ordinary force has to do it. A string does it by pulling on a ball, gravity does it for the Earth on its way round the Sun, and the grip of the tyres does it for a car on a bend.",
      he: "זה לא סוג נפרד של כוח. השם מתאר תפקיד, וכוח רגיל כלשהו צריך למלא אותו. חוט ממלא אותו כשהוא מושך כדור, הכבידה ממלאת אותו עבור כדור הארץ בדרכו סביב השמש, ואחיזת הצמיגים ממלאת אותו עבור מכונית בעיקול.",
    },
    {
      en: "An object left alone moves in a straight line at a steady speed. That is [[term:inertia|inertia]]. Bending the path takes a sideways push or pull at every moment. If it stops, the object does not fly straight out from the centre. It carries on in the direction it was already going, along the tangent of the circle.",
      he: "גוף שמניחים לו נע בקו ישר ובמהירות קבועה. זו [[term:inertia|ההתמדה]]. כדי לעקל את המסלול צריך לדחוף או למשוך הצידה בכל רגע. אם זה נפסק, הגוף לא עף ישר החוצה מהמרכז. הוא ממשיך בכיוון שבו כבר נע, לאורך המשיק למעגל.",
    },
    {
      scene: "CentripetalForceScene",
      caption: {
        en: "Three different forces do the same job. A string, gravity and tyre grip each pull a moving object towards the centre. Take the force away at any moment and watch which way the ball, the Earth and the car go.",
        he: "שלושה כוחות שונים עושים אותה עבודה. חוט, כבידה ואחיזת צמיגים מושכים כל אחד גוף נע אל המרכז. סלקו את הכוח ברגע כלשהו וראו לאן הכדור, כדור הארץ והמכונית ממשיכים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What actually provides the force", he: "מי באמת מספק את הכוח" },
      blocks: [
        {
          en: "To find the centripetal force, list the real forces on the object and add up the parts that point to the centre. Nothing extra goes on the list. On a level bend the only sideways force on a car is [[term:static-friction|static friction]] from the road, so friction is the centripetal force. In a spinning washing machine it is the wall of the drum, pressing the clothes inward.",
          he: "כדי למצוא את הכוח הצנטריפטלי, רשמו את הכוחות האמיתיים שפועלים על הגוף וחברו את החלקים שפונים אל המרכז. שום דבר נוסף לא נכנס לרשימה. בעיקול אופקי הכוח היחיד שפועל על המכונית הצידה הוא [[term:static-friction|החיכוך הסטטי]] מהכביש, ולכן החיכוך הוא הכוח הצנטריפטלי. במכונת כביסה שסוחטת זו דופן התוף, שלוחצת את הבגדים פנימה.",
        },
        {
          en: "Sometimes several forces share the work. On a banked road the surface itself leans into the bend, so part of its push points inward and friction has less to do. At the top of a roller-coaster loop, gravity and the track both push towards the centre.",
          he: "לפעמים כמה כוחות מתחלקים בעבודה. בכביש משופע המשטח עצמו נוטה אל תוך העיקול, ולכן חלק מהדחיפה שלו פונה פנימה ולחיכוך נשאר פחות לעשות. בראש לולאה של רכבת הרים גם הכבידה וגם המסילה דוחפות אל המרכז.",
        },
        {
          en: "A force that always points at right angles to the motion changes its direction but not its speed. It does no [[term:work|work]], which is why a planet on a circular orbit needs no fuel. If the speed changes as well, as when a car brakes in a bend, there is a second part of the force along the path. Only the inward part is called centripetal.",
          he: "כוח שתמיד ניצב לתנועה משנה את הכיוון שלה אבל לא את גודל המהירות. הוא לא עושה [[term:work|עבודה]], ולכן כוכב לכת במסלול מעגלי לא צריך דלק. אם גם גודל המהירות משתנה, כמו במכונית שבולמת בעיקול, יש לכוח חלק שני לאורך המסלול. רק החלק שפונה פנימה נקרא צנטריפטלי.",
        },
      ],
    },
    {
      title: { en: "Why the speed is squared", he: "למה המהירות בריבוע" },
      blocks: [
        {
          en: "Think of the [[term:velocity|velocity]] as an arrow that has to be turned. Double the speed on the same circle and two things happen. The arrow is twice as long, so turning it through a given angle is twice as large a change. And the object goes round twice as fast, so the arrow has to turn twice as quickly. Twice times twice is four.",
          he: "חשבו על [[term:velocity|המהירות]] כעל חץ שצריך לסובב. הכפילו את המהירות על אותו מעגל, ושני דברים קורים. החץ ארוך פי שניים, ולכן סיבוב שלו בזווית נתונה הוא שינוי גדול פי שניים. והגוף מקיף את המעגל מהר פי שניים, ולכן החץ צריך להסתובב מהר פי שניים. פעמיים שניים הם ארבעה.",
        },
        {
          en: "The radius works the other way. At the same speed, a circle twice as large takes twice as long to go round. The velocity turns half as quickly, and half the force is enough. The result is an inward [[term:acceleration|acceleration]] of $v^2/r$, and by [[term:newtons-laws-of-motion|Newton's second law]] the force is the mass times that. The [[/classical-mechanics/circular-motion|topic on circular motion]] works this out step by step.",
          he: "הרדיוס פועל הפוך. באותה מהירות, הקפה של מעגל גדול פי שניים נמשכת זמן כפול. המהירות מסתובבת בחצי מהקצב, וחצי מהכוח מספיק. התוצאה היא [[term:acceleration|תאוצה]] פנימה של $v^2/r$, ולפי [[term:newtons-laws-of-motion|החוק השני של ניוטון]] הכוח הוא המסה כפול התאוצה הזאת. [[/classical-mechanics/circular-motion|הנושא על תנועה מעגלית]] מראה זאת צעד אחר צעד.",
        },
        {
          en: "There is a trap here. Is the force larger on a small circle or on a large one? At the same speed, on the small one. At the same number of turns per minute, on the large one, because $m\\omega^2 r$ grows with $r$. Two riders on a merry-go-round share the [[term:angular-velocity|angular velocity]] $\\omega$, so the one at the edge needs the larger force.",
          he: "יש כאן מלכודת. האם הכוח גדול יותר על מעגל קטן או על מעגל גדול? באותה מהירות, על הקטן. באותו מספר סיבובים לדקה, על הגדול, כי $m\\omega^2 r$ גדל עם $r$. לשני רוכבים על קרוסלה יש אותה [[term:angular-velocity|מהירות זוויתית]] $\\omega$, ולכן מי שיושב בשוליים צריך כוח גדול יותר.",
        },
      ],
    },
    {
      title: { en: "A car on a bend", he: "מכונית בעיקול" },
      blocks: [
        {
          en: "Tyres can only grip so hard. On a level road the most they can give is the grip coefficient $\\mu$ times the weight of the car. A typical figure is about 0.7 on a dry road and 0.4 on a wet one, though tyres, road surface and depth of water change it a good deal. The bend does not care about any of this. It demands $mv^2/r$, and if the tyres cannot supply it, the car runs wide.",
          he: "לאחיזה של צמיגים יש גבול. בכביש אופקי הכוח הגדול ביותר שהם יכולים לתת הוא מקדם האחיזה $\\mu$ כפול משקל המכונית. ערך אופייני הוא 0.7 בערך בכביש יבש ו־0.4 בכביש רטוב, אף שהצמיגים, פני הכביש ועומק המים משנים אותו לא מעט. לעיקול לא אכפת מכל זה. הוא דורש $mv^2/r$, ואם הצמיגים לא יכולים לספק זאת, המכונית נסחפת החוצה.",
        },
        {
          en: "Take a 1200 kg car on a bend with a radius of 50 m. At 30 km/h it needs 1.7 kN. At 60 km/h it needs four times as much, 6.7 kN. The dry road can give 8.2 kN and the wet road only 4.7 kN. The limit is 67 km/h in the dry and 50 km/h in the wet.",
          he: "קחו מכונית של ⁦1200 kg⁩ בעיקול ברדיוס ⁦50 m⁩. ב־⁦30 km/h⁩ היא צריכה ⁦1.7 kN⁩. ב־⁦60 km/h⁩ היא צריכה פי ארבעה, ⁦6.7 kN⁩. הכביש היבש יכול לתת ⁦8.2 kN⁩, והרטוב רק ⁦4.7 kN⁩. הגבול הוא ⁦67 km/h⁩ ביבש ו־⁦50 km/h⁩ ברטוב.",
        },
        {
          scene: "BendGripScene",
          caption: {
            en: "The force a bend needs, against what the tyres can give. The needed force climbs with the square of the speed and falls as the bend gets wider. Where the curve crosses the dashed line for a dry or a wet road, the grip runs out.",
            he: "הכוח שהעיקול דורש מול מה שהצמיגים יכולים לתת. הכוח הדרוש עולה עם ריבוע המהירות, ויורד כשהעיקול רחב יותר. במקום שבו העקומה חוצה את הקו המקווקו של כביש יבש או רטוב, האחיזה נגמרת.",
          },
        },
        {
          en: "The mass cancels. A car twice as heavy needs twice the force, and in this simple model its tyres grip twice as hard, so the top speed is the same. Speed counts most. Going 10% faster takes 21% more force.",
          he: "המסה מצטמצמת. מכונית כבדה פי שניים צריכה כוח כפול, ובמודל הפשוט הזה הצמיגים שלה גם נאחזים חזק פי שניים, ולכן המהירות המרבית זהה. המהירות היא שחשובה ביותר. נסיעה מהירה ב־10% דורשת 21% יותר כוח.",
        },
        {
          en: "Road builders help by tilting the road. The design manual of the state of Texas normally allows a slope of up to 6% across a bend. On a radius of 500 m, that slope alone holds a car at 62 km/h, with no friction needed.",
          he: "סוללי הכבישים עוזרים בכך שהם מטים את הכביש. מדריך התכנון של מדינת טקסס מתיר בדרך כלל שיפוע של עד 6% לרוחב העיקול. ברדיוס של ⁦500 m⁩ השיפוע הזה לבדו מחזיק מכונית ב־⁦62 km/h⁩, בלי שום צורך בחיכוך.",
        },
      ],
    },
    {
      title: { en: "Is there a centrifugal force?", he: "האם יש כוח צנטריפוגלי?" },
      blocks: [
        {
          en: "Seen from the roadside, no outward force acts on the passenger in a turning car. The passenger's body tends to go straight on while the car turns, until the seat and the door push it inward. What feels like being thrown outwards is the car turning in front of you.",
          he: "במבט מצד הדרך, שום כוח לא פועל החוצה על הנוסעים במכונית פונה. הגוף שלהם נוטה להמשיך ישר בזמן שהמכונית פונה, עד שהמושב והדלת דוחפים אותו פנימה. מה שמרגיש כמו זריקה החוצה הוא המכונית שפונה לפניכם.",
        },
        {
          en: "Seen from inside the car, the passenger is at rest and yet is being pushed inward by the door. To make Newton's laws work there, physicists add an outward [[term:centrifugal-force|centrifugal force]] of the same size, $mv^2/r$. It comes from describing things in a rotating frame, not from any object that pushes. Used that way it is perfectly correct. The mistake is to mix the two views and draw both forces on a car seen from the roadside. They would cancel, and the car would go straight. It is a common slip: a Swedish study from 2026 found many new university students tempted to draw an outward force. An object that moves within the rotating frame needs one more term, the [[term:coriolis-force|Coriolis force]].",
          he: "במבט מתוך המכונית הנוסעים במנוחה, ובכל זאת הדלת דוחפת אותם פנימה. כדי שחוקי ניוטון יעבדו שם, פיזיקאים מוסיפים [[term:centrifugal-force|כוח צנטריפוגלי]] החוצה, באותו גודל, $mv^2/r$. הוא בא מהתיאור במערכת מסתובבת, לא מגוף כלשהו שדוחף. בשימוש כזה הוא נכון לגמרי. הטעות היא לערבב בין שני המבטים ולצייר את שני הכוחות על מכונית שרואים מצד הדרך. הם היו מבטלים זה את זה, והמכונית הייתה נוסעת ישר. זו טעות נפוצה: מחקר שוודי מ־2026 מצא שסטודנטים חדשים רבים מתפתים לצייר כוח החוצה. גוף שנע בתוך המערכת המסתובבת צריך איבר נוסף, [[term:coriolis-force|כוח קוריוליס]].",
        },
        {
          en: "The two are not an action and reaction pair either. The partner of the string's pull on the ball is the ball's pull on the string. That pull is real and points outward, but it acts on the string and not on the ball.",
          he: "השניים גם אינם צמד של פעולה ותגובה. בן הזוג של המשיכה שהחוט מושך את הכדור הוא המשיכה שהכדור מושך את החוט. המשיכה הזאת אמיתית ופונה החוצה, אבל היא פועלת על החוט ולא על הכדור.",
        },
      ],
    },
    {
      title: { en: "Huygens, Newton and the name", he: "הויגנס, ניוטון והשם" },
      blocks: [
        {
          en: "The outward name came first. In 1659 [[person:christiaan-huygens|Christiaan Huygens]] wrote a study called *De vi centrifuga*, on centrifugal force. He meant the pull that a circling body puts on its string, and he found that it grows with the square of the speed and shrinks as the radius grows. His method was to cut the cord in thought and compare the motion that follows with free fall.",
          he: "השם שפונה החוצה בא קודם. ב־1659 כתב [[person:christiaan-huygens|כריסטיאן הויגנס]] חיבור בשם *De vi centrifuga*, על הכוח הצנטריפוגלי. הוא התכוון למשיכה שגוף מסתובב מפעיל על החוט שלו, ומצא שהיא גדלה עם ריבוע המהירות וקטנה כשהרדיוס גדל. השיטה שלו הייתה לחתוך את החוט במחשבה ולהשוות את התנועה שאחר כך לנפילה חופשית.",
        },
        {
          en: "He had a larger aim: to explain gravity by a whirl of fine matter round the Earth. For this he worked out how fast that matter must circle to match the pull of gravity, and got about 17 turns in 24 hours. The explanation was wrong, but the number was good. It is the rate of a satellite that skims the ground on an airless Earth.",
          he: "הייתה לו מטרה גדולה יותר: להסביר את הכבידה במערבולת של חומר דק סביב כדור הארץ. לשם כך חישב באיזה קצב החומר הזה צריך להסתובב כדי להשתוות למשיכת הכבידה, וקיבל כ־17 סיבובים ב־24 שעות. ההסבר היה שגוי, אבל המספר היה טוב. זה הקצב של לוויין שחולף צמוד לקרקע בכדור ארץ בלי אוויר.",
        },
        {
          en: "He published the main results in 1673, without proofs, at the end of his book on the pendulum clock. [[person:isaac-newton|Isaac Newton]] had by then worked out circular motion on his own, in the plague years of the mid-1660s. In 1684 he turned Huygens's word round and wrote of *centripetal* force, from the Latin for “seeking the centre”. The change was more than a name. Newton looked at the force on the moving body and not at the one on the string, and did not ask what supplied it. The same law could then serve for a stone in a sling and for the Moon.",
          he: "את התוצאות העיקריות הוא פרסם ב־1673, בלי הוכחות, בסוף ספרו על שעון המטוטלת. עד אז כבר פיתח [[person:isaac-newton|אייזק ניוטון]] בעצמו את התנועה המעגלית, בשנות המגפה באמצע שנות ה־60 של המאה ה־17. ב־1684 הוא הפך את המילה של הויגנס וכתב על כוח *צנטריפטלי*, מלטינית ״שואף אל המרכז״. זה היה יותר משינוי שם. ניוטון הסתכל על הכוח שפועל על הגוף הנע ולא על זה שפועל על החוט, ולא שאל מי מספק אותו. כך אותו חוק יכול היה לשמש גם לאבן בקלע וגם לירח.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "F = \\frac{m v^2}{r}",
      text: {
        en: "Force towards the centre that a mass m needs to follow a circle of radius r at speed v. Twice the speed takes four times the force.",
        he: "הכוח לעבר המרכז שמסה m צריכה כדי לנוע במעגל ברדיוס r במהירות v. מהירות כפולה דורשת פי ארבעה כוח.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
    },
    {
      tex: "F = m\\,\\omega^2 r = \\frac{4\\pi^2 m\\,r}{T^2}",
      text: {
        en: "The same force from the angular velocity ω, or from the time T of one full turn. Handy for wheels, drums and orbits.",
        he: "אותו כוח מתוך המהירות הזוויתית ω, או מתוך הזמן T של סיבוב שלם. נוח לגלגלים, לתופים ולמסלולים.",
      },
    },
    {
      tex: "a = \\frac{v^2}{r}",
      text: {
        en: "The inward acceleration. It does not depend on the mass.",
        he: "התאוצה פנימה. היא לא תלויה במסה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
    },
    {
      tex: "v_{\\max} = \\sqrt{\\mu\\,g\\,r}",
      text: {
        en: "Highest speed on a level bend with grip coefficient μ. The mass of the car has cancelled out.",
        he: "המהירות המרבית בעיקול אופקי עם מקדם אחיזה μ. מסת המכונית הצטמצמה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "\\tan\\theta = \\frac{v^2}{g\\,r}",
      text: {
        en: "The bank angle θ at which a bend needs no friction at speed v. Slower cars tend to slip inwards, faster ones outwards.",
        he: "זווית השיפוע θ שבה העיקול לא דורש חיכוך במהירות v. מכוניות איטיות יותר נוטות להחליק פנימה, ומהירות יותר החוצה.",
      },
    },
  ],
  table: {
    title: { en: "Inward acceleration, from the Moon to a proton", he: "תאוצה פנימה, מהירח ועד פרוטון" },
    intro: {
      en: "Multiply by the mass in kilograms to get the force in newtons. The accelerations are worked out from the speed or turning time and the radius. For comparison, free fall at the Earth's surface is 9.8 m/s².",
      he: "הכפילו במסה בקילוגרמים כדי לקבל את הכוח בניוטונים. התאוצות חושבו מהמהירות או מזמן הסיבוב ומהרדיוס. לשם השוואה, תאוצת הנפילה החופשית על פני כדור הארץ היא ⁦9.8 m/s²⁩.",
    },
    header: [
      { en: "What goes round", he: "מה מסתובב" },
      { en: "Speed", he: "מהירות" },
      { en: "Radius", he: "רדיוס" },
      { en: "Acceleration (m/s²)", he: "תאוצה (⁦m/s²⁩)" },
      { en: "What provides the force", he: "מי מספק את הכוח" },
    ],
    rows: [
      [
        { en: "The Moon round the Earth", he: "הירח סביב כדור הארץ" },
        "1.02 km/s",
        "384,400 km",
        "0.0027",
        { en: "The Earth's gravity", he: "הכבידה של כדור הארץ" },
      ],
      [
        { en: "The Earth round the Sun", he: "כדור הארץ סביב השמש" },
        "29.8 km/s",
        { en: "149.6 million km", he: "149.6 מיליון ק״מ" },
        "0.0059",
        { en: "The Sun's gravity", he: "הכבידה של השמש" },
      ],
      [
        { en: "A person standing on the equator", he: "אדם שעומד על קו המשווה" },
        "465 m/s",
        "6378 km",
        "0.034",
        { en: "A small part of gravity", he: "חלק קטן מהכבידה" },
      ],
      [
        { en: "A car at 50 km/h on a bend", he: "מכונית ב־⁦50 km/h⁩ בעיקול" },
        "13.9 m/s",
        "50 m",
        "3.9",
        { en: "Friction between tyres and road", he: "החיכוך בין הצמיגים לכביש" },
      ],
      [
        { en: "The International Space Station", he: "תחנת החלל הבינלאומית" },
        "7.7 km/s",
        "6800 km",
        "8.6",
        { en: "The Earth's gravity", he: "הכבידה של כדור הארץ" },
      ],
      [
        {
          en: "A sample in a laboratory centrifuge at 15,000 turns per minute",
          he: "דגימה בצנטריפוגת מעבדה ב־15,000 סיבובים לדקה",
        },
        "132 m/s",
        "8.4 cm",
        "2.1 × 10⁵",
        { en: "The wall of the tube", he: "דופן המבחנה" },
      ],
      [
        {
          en: "A proton in a bending magnet of the Large Hadron Collider",
          he: "פרוטון במגנט מכופף של מאיץ ההדרונים הגדול",
        },
        { en: "Almost the speed of light", he: "כמעט מהירות האור" },
        "2804 m",
        "3.2 × 10¹³",
        { en: "The magnetic force", he: "הכוח המגנטי" },
      ],
    ],
  },
  timeline: [
    {
      year: "1659",
      title: { en: "Huygens studies centrifugal force", he: "הויגנס חוקר את הכוח הצנטריפוגלי" },
      text: {
        en: "[[person:christiaan-huygens|Huygens]] finds how the pull on a string depends on speed and radius. The manuscript, *De vi centrifuga*, stays unpublished.",
        he: "[[person:christiaan-huygens|הויגנס]] מוצא איך המשיכה על חוט תלויה במהירות וברדיוס. כתב היד, *De vi centrifuga*, לא מתפרסם.",
      },
    },
    {
      year: { en: "Mid-1660s", he: "אמצע שנות ה־60 של המאה ה־17" },
      title: { en: "Newton finds it independently", he: "ניוטון מוצא זאת בעצמו" },
      text: {
        en: "With the university closed by plague, [[person:isaac-newton|Newton]] works out the theory of steady circular motion without knowing of Huygens's result.",
        he: "כשהאוניברסיטה סגורה בגלל המגפה, [[person:isaac-newton|ניוטון]] מפתח את התאוריה של תנועה מעגלית קבועה בלי לדעת על התוצאה של הויגנס.",
      },
    },
    {
      year: "1673",
      title: { en: "The rules appear in print", he: "הכללים מופיעים בדפוס" },
      text: {
        en: "*Horologium oscillatorium* ends with thirteen propositions on circular motion, given without proofs.",
        he: "*Horologium oscillatorium* מסתיים בשלושה עשר משפטים על תנועה מעגלית, בלי הוכחות.",
      },
    },
    {
      year: "1684",
      title: { en: "The word centripetal", he: "המילה צנטריפטלי" },
      text: {
        en: "Newton uses his new term in *De motu*, a short tract sent to Edmond Halley in November. It shows that a pull towards one centre makes a body sweep out equal areas in equal times.",
        he: "ניוטון משתמש במונח החדש ב־*De motu*, חיבור קצר שנשלח לאדמונד האלי בנובמבר. הוא מראה שמשיכה אל מרכז אחד גורמת לגוף לכסות שטחים שווים בזמנים שווים.",
      },
    },
    {
      year: "1687",
      title: { en: "Definition V of the Principia", he: "הגדרה 5 בפרינקיפיה" },
      text: {
        en: "Newton defines centripetal force as that by which bodies are drawn or impelled towards a point as to a centre. His examples are gravity, magnetism and a stone in a sling.",
        he: "ניוטון מגדיר כוח צנטריפטלי ככוח שמושך או דוחף גופים אל נקודה כאל מרכז. הדוגמאות שלו הן כבידה, מגנטיות ואבן בקלע.",
      },
    },
    {
      year: "1703",
      title: { en: "Huygens's treatise is published", he: "החיבור של הויגנס מתפרסם" },
      text: {
        en: "*De vi centrifuga* comes out eight years after his death, 44 years after it was written.",
        he: "*De vi centrifuga* יוצא לאור שמונה שנים אחרי מותו, 44 שנה אחרי שנכתב.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is centripetal force in simple terms?", he: "מהו כוח צנטריפטלי במילים פשוטות?" },
      answer: {
        en: "It is the inward pull or push that keeps something going in a circle. Without it, the object would carry on in a straight line.",
        he: "זו המשיכה או הדחיפה פנימה ששומרת על גוף בתנועה במעגל. בלעדיה הגוף היה ממשיך בקו ישר.",
      },
    },
    {
      question: {
        en: "What is the difference between centripetal and centrifugal force?",
        he: "מה ההבדל בין כוח צנטריפטלי לכוח צנטריפוגלי?",
      },
      answer: {
        en: "Centripetal force points towards the centre and comes from something real, such as a string, gravity or friction. Centrifugal force points outwards and appears only when you describe the motion from a rotating frame, such as a turning car.",
        he: "כוח צנטריפטלי פונה אל המרכז ובא ממשהו אמיתי, כמו חוט, כבידה או חיכוך. כוח צנטריפוגלי פונה החוצה ומופיע רק כשמתארים את התנועה מתוך מערכת מסתובבת, כמו מכונית פונה.",
      },
    },
    {
      question: {
        en: "What happens if the centripetal force disappears?",
        he: "מה קורה אם הכוח הצנטריפטלי נעלם?",
      },
      answer: {
        en: "The object leaves along the tangent, in the direction it was moving at that moment, at the same speed. It does not shoot straight out from the centre.",
        he: "הגוף עוזב לאורך המשיק, בכיוון שבו נע באותו רגע ובאותה מהירות. הוא לא עף ישר החוצה מהמרכז.",
      },
    },
    {
      question: {
        en: "Does a heavier car skid sooner on a bend?",
        he: "האם מכונית כבדה מחליקה מוקדם יותר בעיקול?",
      },
      answer: {
        en: "In the simple model, no. It needs more force, but its tyres grip harder in the same proportion. Speed, radius and the road surface decide. Real tyres, and loads placed high up, can make a heavy vehicle worse.",
        he: "במודל הפשוט, לא. היא צריכה יותר כוח, אבל הצמיגים שלה נאחזים חזק יותר באותו יחס. המהירות, הרדיוס ופני הכביש הם שקובעים. צמיגים אמיתיים, ומטען שמונח גבוה, יכולים להרע את המצב ברכב כבד.",
      },
    },
    {
      question: {
        en: "Why does water stay in a bucket swung overhead?",
        he: "למה מים נשארים בדלי שמסובבים מעל הראש?",
      },
      answer: {
        en: "At the top, gravity pulls the water towards the centre of the circle. If the bucket moves fast enough, the circle needs more force than that, so the bottom of the bucket has to push the water down as well. For a circle of 1 m radius the speed at the top must be at least 3.1 m/s.",
        he: "בנקודה העליונה הכבידה מושכת את המים אל מרכז המעגל. אם הדלי נע מספיק מהר, המעגל דורש יותר כוח מזה, ולכן גם תחתית הדלי צריכה לדחוף את המים למטה. במעגל ברדיוס ⁦1 m⁩ המהירות למעלה צריכה להיות לפחות ⁦3.1 m/s⁩.",
      },
    },
  ],
  related: [
    "centrifugal-force",
    "coriolis-force",
    "angular-velocity",
    "static-friction",
    "central-force",
    "inertia",
    "inertial-frame",
    "newtons-laws-of-motion",
  ],
  links: [
    {
      url: "https://openstax.org/books/college-physics-2e/pages/6-3-centripetal-force",
      label: {
        en: "Centripetal force, with cars on level and banked bends",
        he: "כוח צנטריפטלי, עם מכוניות בעיקולים אופקיים ומשופעים",
      },
      publisher: "OpenStax",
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
      url: "https://www.txdot.gov/manuals/des/rdw/chapter-4--basic-design-criteria/4-7-horizontal-alignment.html",
      label: {
        en: "Roadway design manual, on bends and their slope",
        he: "מדריך לתכנון כבישים, על עיקולים והשיפוע שלהם",
      },
      publisher: "Texas Department of Transportation",
    },
    {
      url: "https://en.wikipedia.org/wiki/Banked_turn",
      label: { en: "Banked turn, with and without friction", he: "עיקול משופע, עם חיכוך ובלעדיו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://research.chalmers.se/publication/553050/file/553050_Fulltext.pdf",
      label: {
        en: "How students think about centrifugal and centripetal force (2026)",
        he: "איך סטודנטים חושבים על כוח צנטריפוגלי וצנטריפטלי (2026)",
      },
      publisher: "Chalmers University of Technology",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Huygens.pdf",
      label: {
        en: "Christiaan Huygens, in the Dictionary of Scientific Biography",
        he: "כריסטיאן הויגנס, מתוך המילון לביוגרפיה מדעית",
      },
      publisher: "University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Horologium_Oscillatorium",
      label: {
        en: "Horologium Oscillatorium and its part on circular motion",
        he: "⁦Horologium Oscillatorium⁩ והחלק שלו על תנועה מעגלית",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://plato.stanford.edu/entries/newton-principia/",
      label: {
        en: "Newton's Principia, on how he changed Huygens's idea and word",
        he: "הפרינקיפיה של ניוטון, ואיך הוא שינה את הרעיון והמילה של הויגנס",
      },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://plato.stanford.edu/entries/newton/",
      label: { en: "Isaac Newton, on the plague years", he: "אייזק ניוטון, על שנות המגפה" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Definitions",
      label: { en: "The definitions of the Principia, in English", he: "ההגדרות של הפרינקיפיה, באנגלית" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Centripetal_force",
      label: { en: "Centripetal force, with the origin of the word", he: "כוח צנטריפטלי, עם מקור המילה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
      label: { en: "Moon fact sheet", he: "דף נתונים על הירח" },
      publisher: "NASA",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
      label: { en: "Earth fact sheet", he: "דף נתונים על כדור הארץ" },
      publisher: "NASA",
    },
    {
      url: "https://en.wikipedia.org/wiki/International_Space_Station",
      label: {
        en: "International Space Station, height and orbital period",
        he: "תחנת החלל הבינלאומית, הגובה וזמן ההקפה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.eppendorf.com/product-media/doc/en/330723/Centrifugation_Operating-manual_Centrifuge-5424-R.pdf",
      label: {
        en: "Manual of a laboratory centrifuge, with speed and radius",
        he: "מדריך לצנטריפוגת מעבדה, עם המהירות והרדיוס",
      },
      publisher: "Eppendorf",
    },
    {
      url: "https://jinst.sissa.it/LHC/LHCmachine/ch03.pdf",
      label: {
        en: "The magnets of the Large Hadron Collider, with the bending radius",
        he: "המגנטים של מאיץ ההדרונים הגדול, עם רדיוס הכיפוף",
      },
      publisher: "CERN, via JINST",
    },
  ],
};
