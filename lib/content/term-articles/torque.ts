import type { TermArticle } from "./types";

export const torque: TermArticle = {
  seo: {
    title: {
      en: "Torque: What It Is and Why a Longer Handle Helps",
      he: "מומנט: מהו, ולמה ידית ארוכה עוזרת",
    },
    description: {
      en: "Torque is the turning effect of a force: force times lever arm. See why angle and handle length matter, and how torque differs from energy and power.",
      he: "מומנט הוא היכולת של כוח לסובב: הכוח כפול הזרוע. ראו למה הזווית ואורך הידית חשובים, ובמה מומנט שונה מאנרגיה ומהספק.",
    },
  },
  definition: [
    {
      en: "Torque is the turning effect of a force. It equals the force times its lever arm, the shortest distance from the axis to the line along which the force acts, and it is measured in newton-metres.",
      he: "מומנט הוא היכולת של כוח לסובב. הוא שווה לכוח כפול הזרוע שלו, המרחק הקצר ביותר מהציר אל הקו שלאורכו הכוח פועל, והוא נמדד בניוטון־מטר.",
    },
    {
      en: "That is why a longer handle makes turning easier. The same hand at twice the distance from a bolt gives twice the torque. It is also why a door handle sits far from the hinges: push next to them and you need many times the force for the same effect.",
      he: "לכן קל יותר לסובב עם ידית ארוכה. אותה יד במרחק כפול מהבורג נותנת מומנט כפול. מאותה סיבה ידית של דלת נמצאת רחוק מהצירים: אם תדחפו ממש לידם, תצטרכו כוח גדול פי כמה לאותה תוצאה.",
    },
    {
      en: "Direction matters as much as distance. A push straight towards the bolt, or a pull straight away from it, does not turn it at all, however strong. A push at a right angle to the handle turns it best.",
      he: "הכיוון חשוב לא פחות מהמרחק. דחיפה ישר אל הבורג, או משיכה ישר ממנו, לא מסובבת אותו כלל, חזקה ככל שתהיה. דחיפה בזווית ישרה לידית מסובבת אותו הכי טוב.",
    },
    {
      scene: "TorqueWrenchScene",
      caption: {
        en: "The same force turns best at a right angle to the handle. The graph shows the torque for every direction of the force. Swing the force round, lengthen the handle or push harder, and see whether you reach the 175 N·m of a car's wheel nut.",
        he: "אותו כוח מסובב הכי טוב בזווית ישרה לידית. הגרף מראה את המומנט לכל כיוון של הכוח. סובבו את הכוח, האריכו את הידית או דחפו חזק יותר, ובדקו אם הגעתם ל־⁦175 N·m⁩ של אום גלגל במכונית.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Only the part across the handle counts", he: "רק החלק שניצב לידית נחשב" },
      blocks: [
        {
          en: "Split the force into two parts, one along the handle and one across it. The part along the handle only pulls on the bolt or presses against it. The part across, $F\\sin\\theta$, does the turning, so the torque is $r \\cdot F\\sin\\theta$. Here $r$ is the distance from the axis to the hand and $\\theta$ is the angle between the handle and the force.",
          he: "פרקו את הכוח לשני חלקים, אחד לאורך הידית ואחד בניצב לה. החלק שלאורך הידית רק מושך את הבורג או לוחץ עליו. החלק הניצב, $F\\sin\\theta$, הוא שמסובב, ולכן המומנט הוא $r \\cdot F\\sin\\theta$. כאן $r$ הוא המרחק מהציר אל היד ו־$\\theta$ היא הזווית בין הידית לכוח.",
        },
        {
          en: "There is a second way to see it. Extend the force into a straight line and measure how far that line passes from the axis. This distance, $d = r\\sin\\theta$, is the lever arm, also called the [[term:moment-arm|moment arm]]. The torque is then $F \\cdot d$. Both routes multiply the same three things, so they always agree.",
          he: "יש דרך שנייה לראות זאת. האריכו את הכוח לקו ישר ומדדו באיזה מרחק הקו הזה עובר מהציר. המרחק הזה, $d = r\\sin\\theta$, הוא [[term:moment-arm|זרוע הכוח]]. המומנט הוא אז $F \\cdot d$. שתי הדרכים מכפילות את אותם שלושה גדלים, ולכן הן תמיד מסכימות.",
        },
        {
          en: "A small error in direction costs little. At 70° instead of 90° you still get 94% of the full torque. At 30° you are down to half.",
          he: "טעות קטנה בכיוון עולה מעט. ב־70° במקום 90° עדיין מקבלים 94% מהמומנט המלא. ב־30° נשאר רק חצי.",
        },
        {
          en: "A longer handle saves force, not work. With twice the length your hand needs half the force, but it has to travel twice as far for the same turn. Where the handle cannot grow, the force must. Researchers in Sheffield found that a jar lid 75 mm wide needs about 3 N·m on average to open, and that 40% of the women they tested could not reach it.",
          he: "ידית ארוכה חוסכת כוח, לא עבודה. באורך כפול היד צריכה חצי מהכוח, אבל עליה לעבור דרך כפולה לאותו סיבוב. כשאי אפשר להאריך את הידית, צריך יותר כוח. חוקרים בשפילד מצאו שכדי לפתוח מכסה של צנצנת ברוחב ⁦75 mm⁩ דרושים בממוצע כ־⁦3 N·m⁩, וש־40% מהנשים שנבדקו לא הצליחו להגיע לכך.",
        },
      ],
    },
    {
      title: { en: "Balance and the seesaw", he: "איזון ונדנדת קורה" },
      blocks: [
        {
          en: "Torque has a direction of turning, clockwise or anticlockwise. When the torques in the two directions are equal, they cancel. A child of 30 kg sitting 2 m from the middle of a seesaw balances one of 40 kg sitting 1.5 m away, because 30 × 2 and 40 × 1.5 are both 60. This is the law of the [[term:lever|lever]].",
          he: "למומנט יש כיוון סיבוב, עם כיוון השעון או נגדו. כשהמומנטים בשני הכיוונים שווים, הם מבטלים זה את זה. ילד של ⁦30 kg⁩ שיושב ⁦2 m⁩ מאמצע נדנדת קורה מאזן ילד של ⁦40 kg⁩ שיושב במרחק ⁦1.5 m⁩, כי גם ⁦30 × 2⁩ וגם ⁦40 × 1.5⁩ הם 60. זה חוק [[term:lever|המנוף]].",
        },
        {
          en: "Energy gives the same answer. Tilt a balanced seesaw slightly and the [[term:potential-energy|potential energy]] one child gains equals what the other loses, so neither side has any reason to win.",
          he: "האנרגיה נותנת אותה תשובה. הטו מעט נדנדה מאוזנת, ו[[term:potential-energy|האנרגיה הפוטנציאלית]] שילד אחד מרוויח שווה לזו שהאחר מפסיד, ולכן לאף צד אין סיבה לנצח.",
        },
        {
          en: "An object that stays at rest needs two balances at once: the forces must add up to zero, and so must the torques. Two equal and opposite forces that are not in line pass the first test and fail the second. Such a pair is called a couple. Your two hands make one on a steering wheel, which turns without being pushed to either side.",
          he: "גוף שנשאר במנוחה צריך שני איזונים בבת אחת: סכום הכוחות חייב להיות אפס, וגם סכום המומנטים. שני כוחות שווים והפוכים שאינם על אותו קו עוברים את המבחן הראשון ונכשלים בשני. זוג כזה נקרא צמד כוחות. שתי הידיים שלכם יוצרות צמד כזה על ההגה, שמסתובב בלי שדוחפים אותו לשום צד.",
        },
      ],
    },
    {
      title: { en: "What an unbalanced torque does", he: "מה עושה מומנט לא מאוזן" },
      blocks: [
        {
          en: "A net force changes an object's [[term:momentum|momentum]]. In the same way, a net torque changes its [[term:angular-momentum|angular momentum]], and the torque equals the rate of that change. With no net torque from outside, the angular momentum stays as it is. This is why a skater who pulls in the arms spins faster.",
          he: "כוח שקול משנה את [[term:momentum|התנע]] של גוף. באותו אופן מומנט שקול משנה את [[term:angular-momentum|התנע הזוויתי]] שלו, והמומנט שווה לקצב השינוי הזה. בלי מומנט שקול מבחוץ התנע הזוויתי נשמר. לכן מחליקים על הקרח מסתובבים מהר יותר כשהם אוספים את הידיים אל הגוף.",
        },
        {
          en: "For a rigid object turning about a fixed axis, the rule becomes $\\tau = I\\alpha$. Here $\\alpha$ is the [[term:angular-acceleration|angular acceleration]], and $I$ is the [[term:moment-of-inertia|moment of inertia]], which is larger the farther the mass lies from the axis. The [[/classical-mechanics/torque-and-rotational-dynamics|topic on torque and rotation]] derives this and applies it to wheels and pulleys.",
          he: "לגוף קשיח שמסתובב סביב ציר קבוע הכלל הופך ל־$\\tau = I\\alpha$. כאן $\\alpha$ היא [[term:angular-acceleration|התאוצה הזוויתית]], ו־$I$ הוא [[term:moment-of-inertia|מומנט ההתמד]], שגדל ככל שהמסה רחוקה יותר מהציר. [[/classical-mechanics/torque-and-rotational-dynamics|הנושא על מומנט וסיבוב]] גוזר את הכלל ומיישם אותו על גלגלים וגלגלות.",
        },
        {
          en: "In three dimensions torque is a vector along the axis it tends to turn things about. Curl the fingers of your right hand the way the force turns, and your thumb points along it. If that vector is at right angles to the angular momentum of a fast spinning wheel, the wheel does not topple. Its axis swings sideways instead, which is the [[term:precession|precession]] of a [[term:gyroscope|gyroscope]].",
          he: "בשלושה ממדים המומנט הוא וקטור לאורך הציר שסביבו הוא נוטה לסובב. כופפו את אצבעות יד ימין בכיוון שבו הכוח מסובב, והאגודל יצביע לאורכו. אם הווקטור הזה ניצב לתנע הזוויתי של גלגל שמסתובב מהר, הגלגל לא נופל. במקום זאת הציר שלו נע הצידה, וזו [[term:precession|הנקיפה]] של [[term:gyroscope|גירוסקופ]].",
        },
      ],
    },
    {
      title: { en: "Torque is not energy, and not power", he: "מומנט איננו אנרגיה, וגם לא הספק" },
      blocks: [
        {
          en: "A newton-metre of torque and a [[term:joule|joule]] of energy come down to the same basic units, yet they measure different things. In energy the metre lies *along* the force: how far it pushed something. In torque the metre lies *across* the force: how far from the axis it acts. You can hang on a stuck bolt all day with a large torque and do no work on it. The official guide to SI units says that the joule is never used for torque.",
          he: "ניוטון־מטר של מומנט ו[[term:joule|ג׳ול]] של אנרגיה מורכבים מאותן יחידות יסוד, אבל הם מודדים דברים שונים. באנרגיה המטר נמצא *לאורך* הכוח: כמה רחוק הוא דחף משהו. במומנט המטר *ניצב* לכוח: כמה רחוק מהציר הוא פועל. אפשר להיתלות כל היום על בורג תקוע במומנט גדול בלי לעשות עליו שום עבודה. המדריך הרשמי ליחידות ⁦SI⁩ אומר שהג׳ול לעולם לא משמש למומנט.",
        },
        {
          en: "The angle connects the two. A torque of 1 N·m that turns something by one radian, about 57°, does 1 J of work. Over a full turn it does 2π times as much, about 6.3 J. If nothing resists, that work becomes the [[term:kinetic-energy|kinetic energy]] of rotation.",
          he: "הזווית מחברת בין השניים. מומנט של ⁦1 N·m⁩ שמסובב משהו ברדיאן אחד, 57° בערך, עושה עבודה של ⁦1 J⁩. בסיבוב שלם הוא עושה פי 2π, בערך ⁦6.3 J⁩. אם שום דבר לא מתנגד, העבודה הזאת הופכת ל[[term:kinetic-energy|אנרגיה קינטית]] של סיבוב.",
        },
        {
          en: "[[term:power|Power]] adds time. It is the torque multiplied by the angular velocity, $P = \\tau\\omega$. An engine with modest torque can deliver great power by turning fast. A motor that strains against a locked shaft can have full torque and no power at all.",
          he: "[[term:power|הספק]] מוסיף את הזמן. הוא המומנט כפול המהירות הזוויתית, $P = \\tau\\omega$. מנוע עם מומנט צנוע יכול לספק הספק גדול אם הוא מסתובב מהר. מנוע שמתאמץ מול ציר נעול יכול לתת מומנט מלא בלי שום הספק.",
        },
        {
          scene: "TorquePowerCurvesScene",
          caption: {
            en: "Torque and power of a petrol engine and an electric motor. The shaded box is as high as the torque and as wide as the speed, so its area is the power. The electric motor has full torque at a standstill, while the petrol engine has to be turning first.",
            he: "מומנט והספק של מנוע בנזין ושל מנוע חשמלי. גובה המלבן המוצלל הוא המומנט ורוחבו הוא המהירות, ולכן השטח שלו הוא ההספק. למנוע החשמלי יש מומנט מלא כבר בעמידה, ואילו מנוע הבנזין צריך קודם להסתובב.",
          },
        },
        {
          en: "This is what a gearbox is for. Apart from friction, gears pass power on unchanged. A gear that halves the speed therefore doubles the torque, which is what a car needs to pull away or climb a hill.",
          he: "בשביל זה יש תיבת הילוכים. מלבד החיכוך, גלגלי שיניים מעבירים את ההספק בלי לשנות אותו. הילוך שחוצה את המהירות מכפיל אפוא את המומנט, וזה מה שמכונית צריכה כדי לזוז ממקומה או לעלות בגבעה.",
        },
      ],
    },
    {
      title: { en: "The lever, the boast and the word", he: "המנוף, ההתרברבות והמילה" },
      blocks: [
        {
          en: "The rule is older than its proof. The *Mechanical Problems*, a Greek text once credited to Aristotle but probably by a member of his school, says that the two weights on a lever are in the inverse ratio of their distances from the centre. [[person:archimedes|Archimedes]] proved it from a few stated assumptions in *On the Equilibrium of Planes*, for weights hung on a level beam.",
          he: "הכלל עתיק מההוכחה שלו. ב*בעיות מכניות*, טקסט יווני שיוחס פעם לאריסטו אבל נכתב כנראה בידי אחד מבני האסכולה שלו, נאמר ששתי המשקולות על מנוף עומדות ביחס הפוך למרחקיהן מהמרכז. [[person:archimedes|ארכימדס]] הוכיח זאת מתוך כמה הנחות מפורשות בחיבור *על שיווי המשקל של מישורים*, למשקולות שתלויות על קורה אופקית.",
        },
        {
          en: "He is famous for saying “Give me a place to stand, and I will move the Earth.” The line is in none of his surviving works. Plutarch, some three centuries after him, reports a similar boast: if there were another world to go to, he could move this one. The familiar wording comes from Pappus, around AD 340, and other versions exist. He may have said something of the kind, but nobody can show it.",
          he: "הוא מפורסם במשפט ״תנו לי מקום לעמוד, ואזיז את הארץ״. המשפט לא מופיע באף אחד מכתביו ששרדו. פלוטרכוס, כשלוש מאות שנה אחריו, מספר על התרברבות דומה: אילו היה עולם אחר לעבור אליו, היה יכול להזיז את העולם הזה. הנוסח המוכר בא מפאפוס, בערך בשנת 340 לספירה, ויש גם נוסחים אחרים. אולי הוא אמר משהו כזה, אבל איש לא יכול להוכיח זאת.",
        },
        {
          en: "The older name is *moment*, and engineers still use it. [[person:galileo-galilei|Galileo]] made *momento* a technical word around 1600, for a tendency to move downwards that depends on position as well as weight. *Torque*, from the Latin for “to twist”, is much younger. James Thomson, an engineer and the elder brother of [[person:lord-kelvin|Lord Kelvin]], used it in an examination paper dated 22 April 1884. The physicist Silvanus Thompson used it the same year in his textbook on dynamos. By 1886 he could write that it was “now often” the term.",
          he: "המילה העברית *מומנט* באה מהשם הישן, *moment*. [[person:galileo-galilei|גלילאו]] הפך את *momento* למונח מקצועי בסביבות 1600, לציון נטייה לנוע למטה שתלויה במקום ולא רק במשקל. המילה האנגלית *torque*, מלטינית ״לפתל״, צעירה בהרבה. ג׳יימס תומסון, מהנדס ואחיו הבכור של [[person:lord-kelvin|לורד קלווין]], השתמש בה בשאלון בחינה מ־22 באפריל 1884. באותה שנה השתמש בה גם הפיזיקאי סילבנוס תומפסון בספר הלימוד שלו על דינמו. ב־1886 כבר יכול היה לכתוב שזה המונח ״לעתים קרובות כיום״.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\tau = r\\,F\\sin\\theta",
      text: {
        en: "Torque of a force F acting at distance r from the axis. The angle θ is the one between the direction out from the axis and the force.",
        he: "המומנט של כוח F שפועל במרחק r מהציר. הזווית θ היא בין הכיוון שיוצא מהציר החוצה לבין הכוח.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    },
    {
      tex: "\\tau = F\\,d, \\qquad d = r\\sin\\theta",
      text: {
        en: "The same torque as force times lever arm. The lever arm d is the perpendicular distance from the axis to the line of the force.",
        he: "אותו מומנט ככוח כפול זרוע. הזרוע d היא המרחק הניצב מהציר אל קו הכוח.",
      },
    },
    {
      tex: "F_1\\,d_1 = F_2\\,d_2",
      text: {
        en: "Balance on a lever: the torque one way equals the torque the other way. The axis is the point of support.",
        he: "איזון על מנוף: המומנט בכיוון אחד שווה למומנט בכיוון השני. הציר הוא נקודת המשען.",
      },
    },
    {
      tex: "\\tau = \\frac{dL}{dt} = I\\alpha",
      text: {
        en: "The net torque is the rate at which angular momentum L changes. The second form holds for a rigid object turning about a fixed axis.",
        he: "המומנט השקול הוא הקצב שבו התנע הזוויתי L משתנה. הצורה השנייה נכונה לגוף קשיח שמסתובב סביב ציר קבוע.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    },
    {
      tex: "W = \\tau\\,\\varphi",
      text: {
        en: "Work done by a steady torque that turns something through an angle φ, in radians. A full turn is 2π radians.",
        he: "העבודה שעושה מומנט קבוע שמסובב משהו בזווית φ, ברדיאנים. סיבוב שלם הוא 2π רדיאנים.",
      },
    },
    {
      tex: "P = \\tau\\,\\omega",
      text: {
        en: "Power carried by a turning shaft. With the speed n in turns per minute, ω is 2πn/60.",
        he: "ההספק שמעביר ציר מסתובב. כשהמהירות n נתונה בסיבובים לדקה, ω הוא ⁦2πn/60⁩.",
      },
    },
  ],
  table: {
    title: { en: "Torques from a molecule to a ship", he: "מומנטים ממולקולה עד אונייה" },
    intro: {
      en: "All in newton-metres. The values for the cyclist and the ship are worked out from power and speed.",
      he: "הכול בניוטון־מטר. הערכים לרוכב האופניים ולאונייה חושבו מתוך ההספק והמהירות.",
    },
    header: [
      { en: "What turns", he: "מה מסתובב" },
      { en: "Torque (N·m)", he: "מומנט (N·m)" },
      { en: "Where the number comes from", he: "מאיפה המספר" },
    ],
    rows: [
      [
        {
          en: "F₁ motor, the part of a cell's machinery that makes ATP",
          he: "המנוע ⁦F₁⁩, חלק מהמנגנון שמייצר ⁦ATP⁩ בתא",
        },
        { en: "About 4 × 10⁻²⁰", he: "בערך ⁦4 × 10⁻²⁰⁩" },
        { en: "40 pN·nm, measured on single molecules", he: "⁦40 pN·nm⁩, נמדד במולקולות בודדות" },
      ],
      [
        { en: "A 100 g apple at the end of a level 1 m stick", he: "תפוח של ⁦100 g⁩ בקצה מקל אופקי של ⁦1 m⁩" },
        "0.98",
        { en: "Weight times distance", he: "משקל כפול מרחק" },
      ],
      [
        { en: "Opening a jar with a 75 mm lid", he: "פתיחת צנצנת עם מכסה של ⁦75 mm⁩" },
        { en: "About 3", he: "בערך 3" },
        {
          en: "Average of jars on sale, University of Sheffield, 2007",
          he: "ממוצע של צנצנות מהמדף, אוניברסיטת שפילד, 2007",
        },
      ],
      [
        {
          en: "Bicycle cranks at 260 W and 90 turns per minute, average",
          he: "קראנק של אופניים ב־⁦260 W⁩ וב־90 סיבובים לדקה, ממוצע",
        },
        "28",
        { en: "Power divided by angular velocity", he: "הספק חלקי מהירות זוויתית" },
      ],
      [
        { en: "Tightening a wheel nut, Tesla Model 3", he: "הידוק אום גלגל, ⁦Tesla Model 3⁩" },
        "175",
        { en: "Tesla service manual", he: "מדריך השירות של טסלה" },
      ],
      [
        {
          en: "Petrol engine of a family car, VW Golf 1.5 TSI (2017)",
          he: "מנוע בנזין של מכונית משפחתית, ⁦VW Golf 1.5 TSI⁩ (2017)",
        },
        "250",
        { en: "Volkswagen data sheet, maximum", he: "דף הנתונים של פולקסווגן, מרבי" },
      ],
      [
        {
          en: "Electric motor of a family car, VW ID.3",
          he: "מנוע חשמלי של מכונית משפחתית, ⁦VW ID.3⁩",
        },
        "310",
        { en: "Manufacturer's figure, maximum", he: "נתון היצרן, מרבי" },
      ],
      [
        {
          en: "Wärtsilä RT-flex96C ship engine with 14 cylinders",
          he: "מנוע אונייה ⁦Wärtsilä RT-flex96C⁩ עם 14 צילינדרים",
        },
        "7.5 × 10⁶",
        { en: "80,080 kW at 102 turns per minute, Wärtsilä", he: "⁦80,080 kW⁩ ב־102 סיבובים לדקה, ⁦Wärtsilä⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "3rd century BC", he: "המאה ה־3 לפנה״ס" },
      title: { en: "Archimedes proves the law of the lever", he: "ארכימדס מוכיח את חוק המנוף" },
      text: {
        en: "In *On the Equilibrium of Planes*, Propositions 6 and 7 of Book I show that two weights balance at distances inverse to their size.",
        he: "ב*על שיווי המשקל של מישורים*, משפטים 6 ו־7 בספר הראשון מראים ששתי משקולות מאוזנות במרחקים הפוכים לגודלן.",
      },
    },
    {
      year: { en: "c. 1600", he: "בערך 1600" },
      title: { en: "Galileo's *momento*", he: "*momento* של גלילאו" },
      text: {
        en: "His lectures on machines, *Le mecaniche*, give the word moment a technical sense. They circulate by hand and are printed in Italian only in 1649.",
        he: "הרצאותיו על מכונות, *Le mecaniche*, נותנות למילה מומנט מובן מקצועי. הן עוברות מיד ליד בכתב, ומודפסות באיטלקית רק ב־1649.",
      },
    },
    {
      year: "1775",
      title: { en: "Euler makes rotation a law of its own", he: "אוילר נותן לסיבוב חוק משלו" },
      text: {
        en: "[[person:leonhard-euler|Leonhard Euler]] treats the balance of torque and angular momentum as a principle beside the balance of force and momentum.",
        he: "[[person:leonhard-euler|לאונרד אוילר]] מתייחס למאזן של מומנט ותנע זוויתי כעיקרון לצד המאזן של כוח ותנע.",
      },
    },
    {
      year: "1803",
      title: { en: "Poinsot names the couple", he: "פואנסו נותן שם לצמד הכוחות" },
      text: {
        en: "Louis Poinsot's textbook on statics treats pairs of equal and opposite forces as things in their own right, beside single forces.",
        he: "ספר הלימוד של לואי פואנסו על סטטיקה מתייחס לזוגות של כוחות שווים והפוכים כדבר בפני עצמו, לצד כוחות בודדים.",
      },
    },
    {
      year: "1884",
      title: { en: "The word torque appears", he: "המילה torque מופיעה" },
      text: {
        en: "James Thomson uses it in printed examination papers on 22 April, and Silvanus Thompson in *Dynamo-Electric Machinery*.",
        he: "ג׳יימס תומסון משתמש בה בשאלוני בחינה מודפסים ב־22 באפריל, וסילבנוס תומפסון ב־*Dynamo-Electric Machinery*.",
      },
    },
    {
      year: "1997",
      title: { en: "A single molecule seen turning", he: "רואים מולקולה בודדת מסתובבת" },
      text: {
        en: "Hiroyuki Noji and colleagues watch the F₁ motor rotate under a microscope and find a torque of more than 40 piconewton-nanometres.",
        he: "הירויוקי נוג׳י ועמיתיו צופים במנוע ⁦F₁⁩ מסתובב מתחת למיקרוסקופ, ומוצאים מומנט של יותר מ־40 פיקו־ניוטון־ננומטר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is torque in simple terms?", he: "מהו מומנט במילים פשוטות?" },
      answer: {
        en: "Torque is how strongly a force turns something. It grows with the force and with the distance from the axis, and it is greatest when you push at a right angle.",
        he: "מומנט הוא כמה חזק כוח מסובב משהו. הוא גדל עם הכוח ועם המרחק מהציר, והוא הגדול ביותר כשדוחפים בזווית ישרה.",
      },
    },
    {
      question: {
        en: "Why is it easier to turn a bolt with a longer wrench?",
        he: "למה קל יותר לסובב בורג עם מפתח ארוך?",
      },
      answer: {
        en: "Because torque is force times distance. With twice the length, half the force gives the same torque. Your hand travels twice as far, so the work is the same.",
        he: "כי מומנט הוא כוח כפול מרחק. באורך כפול, חצי מהכוח נותן אותו מומנט. היד עוברת דרך כפולה, ולכן העבודה זהה.",
      },
    },
    {
      question: { en: "What is the difference between torque and power?", he: "מה ההבדל בין מומנט להספק?" },
      answer: {
        en: "Torque says how hard something is being turned. Power says how fast work is done, and equals torque times angular velocity. A stalled motor can have large torque and zero power.",
        he: "מומנט אומר כמה חזק מסובבים משהו. הספק אומר כמה מהר נעשית עבודה, והוא שווה למומנט כפול המהירות הזוויתית. למנוע תקוע יכול להיות מומנט גדול והספק אפס.",
      },
    },
    {
      question: { en: "Is a newton-metre the same as a joule?", he: "האם ניוטון־מטר זהה לג׳ול?" },
      answer: {
        en: "Their basic units match, but the quantities differ. A torque does work only when something turns: 1 N·m does 1 J for each radian. Torque is always given in newton-metres.",
        he: "יחידות היסוד שלהם זהות, אבל הגדלים שונים. מומנט עושה עבודה רק כשמשהו מסתובב: ⁦1 N·m⁩ עושה ⁦1 J⁩ על כל רדיאן. מומנט מציינים תמיד בניוטון־מטר.",
      },
    },
    {
      question: { en: "Are torque and moment the same thing?", he: "האם torque ו־moment הם אותו דבר?" },
      answer: {
        en: "Usually yes. Engineers often say moment of a force, above all for beams and structures, and keep torque for turning shafts. Physicists mostly say torque for both.",
        he: "בדרך כלל כן, ובעברית לשניהם קוראים מומנט. באנגלית מהנדסים אומרים לא פעם ⁦moment⁩, בעיקר בקורות ובמבנים, ושומרים את ⁦torque⁩ לצירים מסתובבים. פיזיקאים אומרים לרוב ⁦torque⁩ בשני המקרים.",
      },
    },
  ],
  related: [
    "moment-arm",
    "lever",
    "angular-momentum",
    "moment-of-inertia",
    "angular-acceleration",
    "static-equilibrium",
    "power",
    "gyroscope",
  ],
  links: [
    {
      url: "https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf",
      label: {
        en: "The SI Brochure, on the newton metre and the joule",
        he: "חוברת ה־⁦SI⁩, על הניוטון־מטר והג׳ול",
      },
      publisher: "BIPM",
    },
    {
      url: "https://www.gutenberg.org/files/35550/35550-h/35550-h.htm",
      label: {
        en: "Archimedes, by Thomas Heath: the lever and the famous saying",
        he: "ארכימדס, מאת תומס הית׳: המנוף והמשפט המפורסם",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://math.nyu.edu/Archimedes/Lever/LeverIntro.html",
      label: {
        en: "“Give me a place to stand”: the passage in Pappus",
        he: "״תנו לי מקום לעמוד״: הקטע אצל פאפוס",
      },
      publisher: "New York University",
    },
    {
      url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Marcellus*.html",
      label: {
        en: "Plutarch's Life of Marcellus, with the boast about another world",
        he: "חיי מרקלוס מאת פלוטרכוס, עם ההתרברבות על עולם אחר",
      },
      publisher: "University of Chicago",
    },
    {
      url: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Aristotle/Mechanica*.html",
      label: { en: "The Mechanical Problems, on the lever", he: "בעיות מכניות, על המנוף" },
      publisher: "University of Chicago",
    },
    {
      url: "https://en.wikipedia.org/wiki/Le_Mecaniche",
      label: {
        en: "Galileo's Le mecaniche and the word momento",
        he: "⁦Le mecaniche⁩ של גלילאו והמילה ⁦momento⁩",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Balance_of_angular_momentum",
      label: { en: "Euler and the balance of angular momentum", he: "אוילר ומאזן התנע הזוויתי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://researchonline.lse.ac.uk/id/eprint/54599",
      label: {
        en: "Louis Poinsot's theories of the couple (Ivor Grattan-Guinness)",
        he: "התאוריות של לואי פואנסו על צמד הכוחות (אייבור גרטן־גינס)",
      },
      publisher: "London School of Economics",
    },
    {
      url: "https://archive.org/stream/collectedpapers00larmgoog/collectedpapers00larmgoog_djvu.txt",
      label: {
        en: "James Thomson's collected papers, with his list of new words",
        he: "כל מאמריו של ג׳יימס תומסון, עם רשימת המילים החדשות שלו",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://www.wehd.com/96/Torque2.html",
      label: { en: "Early uses of the word torque", he: "שימושים מוקדמים במילה ⁦torque⁩" },
      publisher: "World English Historical Dictionary",
    },
    {
      url: "https://archive.org/stream/dynamoelectricma00thomrich/dynamoelectricma00thomrich_djvu.txt",
      label: {
        en: "Silvanus Thompson's Dynamo-Electric Machinery, 1886 edition",
        he: "⁦Dynamo-Electric Machinery⁩ של סילבנוס תומפסון, מהדורת 1886",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/Torque",
      label: {
        en: "Torque, with the use of the words torque and moment",
        he: "מומנט, עם השימוש במילים ⁦torque⁩ ו־⁦moment⁩",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://ideas.repec.org/a/nat/nature/v386y1997i6622d10.1038_386299a0.html",
      label: { en: "The 1997 report of F₁ turning, abstract", he: "הדיווח מ־1997 על סיבוב ⁦F₁⁩, תקציר" },
      publisher: "Nature, via RePEc",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1692765",
      label: { en: "The torque of a single F₁ motor", he: "המומנט של מנוע ⁦F₁⁩ בודד" },
      publisher: "PubMed Central",
    },
    {
      url: "https://etheses.whiterose.ac.uk/id/eprint/14919/1/485897.pdf",
      label: {
        en: "Openability of jar lids, doctoral thesis (Robert Janson)",
        he: "כמה קל לפתוח מכסי צנצנות, עבודת דוקטור (רוברט ג׳נסון)",
      },
      publisher: "University of Sheffield",
    },
    {
      url: "https://service.tesla.com/docs/Model3/ServiceManual/2024/en-us/GUID-977AABF4-388C-4D86-9348-BAF9394378B9.html",
      label: { en: "Wheel nut torque of the Model 3", he: "המומנט לאומי הגלגלים של ⁦Model 3⁩" },
      publisher: "Tesla",
    },
    {
      url: "https://www.autoevolution.com/pdf/news_attachements/2017-volkswagen-golf-15-tsi-evo-gets-specs-sheet-new-photos-115168.pdf",
      label: { en: "Data sheet of the Golf 1.5 TSI", he: "דף הנתונים של ⁦Golf 1.5 TSI⁩" },
      publisher: "Volkswagen, via autoevolution",
    },
    {
      url: "https://www.auto-data.net/en/volkswagen-id.3-pro-performance-62-kwh-204hp-41368",
      label: { en: "Data of the electric Volkswagen ID.3", he: "נתוני ⁦Volkswagen ID.3⁩ החשמלית" },
      publisher: "auto-data.net",
    },
    {
      url: "https://www.wartsila.com/media/news/12-09-2006-the-world%27s-most-powerful-engine-enters-service",
      label: { en: "The 14-cylinder ship engine enters service", he: "מנוע האונייה עם 14 הצילינדרים נכנס לשירות" },
      publisher: "Wärtsilä",
    },
  ],
};
