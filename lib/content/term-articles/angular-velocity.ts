import type { TermArticle } from "./types";

export const angularVelocity: TermArticle = {
  seo: {
    title: {
      en: "Angular Velocity: Formula, Units and RPM to rad/s",
      he: "מהירות זוויתית: נוסחה, יחידות והמרה מסיבובים לדקה",
    },
    description: {
      en: "Angular velocity is how fast something turns, in radians per second. See why every point of a wheel shares it, and compare a record with a CD.",
      he: "מהירות זוויתית היא הקצב שבו משהו מסתובב, ברדיאנים לשנייה. ראו למה היא זהה בכל נקודה של גלגל, והשוו בין תקליט לתקליטור.",
    },
  },
  definition: [
    {
      en: "Angular velocity is how fast something turns: the angle it sweeps divided by the time taken. Its symbol is the Greek letter omega, $\\omega$, and its SI unit is the radian per second.",
      he: "מהירות זוויתית היא הקצב שבו משהו מסתובב: הזווית שהוא עובר חלקי הזמן שזה לוקח. מסמנים אותה באות היוונית אומגה, $\\omega$, והיחידה שלה ב־⁦SI⁩ היא רדיאן לשנייה.",
    },
    {
      en: "It says nothing about size. The second hand of a wristwatch and the second hand of a station clock both turn at 0.105 rad/s, although the tip of the big one moves far faster. A full description also needs the axis and the sense of the turn, so angular velocity is a vector that points along the axis.",
      he: "היא לא אומרת דבר על הגודל. מחוג השניות של שעון יד ומחוג השניות של שעון בתחנת רכבת מסתובבים שניהם ב־⁦0.105 rad/s⁩, אף שהקצה של המחוג הגדול נע הרבה יותר מהר. לתיאור מלא צריך גם את הציר ואת כיוון הסיבוב, ולכן מהירות זוויתית היא וקטור שמכוון לאורך הציר.",
    },
    {
      en: "The wheel below makes one turn in the time you choose. Compare the numbers it gives. The turning rate belongs to the whole wheel. The speed in metres per second belongs to one point: the point on the rim moves twice as fast as the one halfway out.",
      he: "הגלגל שלמטה משלים סיבוב בזמן שתבחרו. השוו בין המספרים שהוא מראה. קצב הסיבוב שייך לגלגל כולו. המהירות במטרים לשנייה שייכת לנקודה אחת: הנקודה שעל השפה נעה במהירות כפולה מזו של הנקודה שבאמצע הדרך.",
    },
    {
      scene: "AngularVelocityScene",
      caption: {
        en: "A turning wheel, with one point on its rim and one halfway out. The shorter the period T, the larger ω, and it is the same for both points. The arrows are their ordinary velocities, along the tangent, and the outer one is twice as long.",
        he: "גלגל מסתובב, עם נקודה אחת על השפה ואחת באמצע הדרך אליה. ככל שזמן המחזור T קצר יותר, ω גדולה יותר, והיא זהה בשתי הנקודות. החצים הם המהירויות הרגילות שלהן, לאורך המשיק, והחץ החיצוני ארוך פי שניים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "One rate for the whole body", he: "קצב אחד לגוף כולו" },
      blocks: [
        {
          en: "When a rigid body turns, every part of it completes the circle in the same time. The parts far from the axis have farther to go, so they move faster: $v = \\omega r$. The largest wind turbines turn slowly to the eye. A reference design for a 15-megawatt machine makes at most 7.56 turns a minute, yet with blades reaching 120 m from the axis its tips move at 95 m/s, or 342 km/h.",
          he: "כשגוף קשיח מסתובב, כל חלק בו משלים את המעגל באותו זמן. לחלקים הרחוקים מהציר יש דרך ארוכה יותר, ולכן הם נעים מהר יותר: $v = \\omega r$. טורבינות הרוח הגדולות ביותר נראות איטיות. תכנון ייחוס של טורבינה בהספק 15 מגה־ואט מגיע ל־7.56 סיבובים לדקה לכל היותר, ובכל זאת, כשהלהבים מגיעים למרחק ⁦120 m⁩ מהציר, הקצוות שלהם נעים ב־⁦95 m/s⁩, שהם ⁦342 km/h⁩.",
        },
        {
          en: "Machines that read a disc have to choose which of the two to keep steady. A record player keeps $\\omega$: the turntable makes 33⅓ turns a minute from the first groove to the last, and the groove runs under the needle more and more slowly as it nears the label. An audio CD needs its data to arrive at an even rate, so the player keeps $v$ and changes $\\omega$ all the time, from about 500 turns a minute at the inside to about 200 at the edge.",
          he: "מכשיר שקורא דיסקה צריך לבחור איזה מהשניים לשמור קבוע. פטיפון שומר על $\\omega$: הוא עושה 33⅓ סיבובים לדקה מהחריץ הראשון ועד האחרון, והחריץ עובר מתחת למחט לאט יותר ויותר ככל שמתקרבים לתווית. בתקליטור הנתונים צריכים להגיע בקצב אחיד, ולכן הנגן שומר על $v$ ומשנה את $\\omega$ כל הזמן, מ־500 סיבובים לדקה בערך בפנים ל־200 בערך בשוליים.",
        },
        {
          scene: "DiscSpeedScene",
          caption: {
            en: "A record keeps its angular velocity; a CD keeps its track speed. The shaded slice is the part of the disc that passes the reading head in a tenth of a second. The graphs show ω and v at every distance from the centre, for both discs.",
            he: "תקליט שומר על המהירות הזוויתית, ותקליטור על מהירות המסלול. הפרוסה הצבועה היא חלק הדיסקה שעובר מתחת לראש הקריאה בעשירית שנייה. הגרפים מראים את ω ואת v בכל מרחק מהמרכז, לשתי הדיסקות.",
          },
        },
        {
          en: "The outer grooves of a record therefore spend more than twice as much length on each second of music as the inner ones. The Earth does the same on a larger scale: everyone on it shares one $\\omega$, but the ground at the equator moves at 465 m/s and the ground at a pole only turns on the spot.",
          he: "לכן כל שנייה של מוזיקה תופסת בחריצים החיצוניים של תקליט אורך גדול יותר מפי שניים מאשר בפנימיים. כדור הארץ עושה אותו דבר בקנה מידה גדול יותר: לכל מי שנמצא עליו יש אותה $\\omega$, אבל הקרקע בקו המשווה נעה ב־⁦465 m/s⁩, ואילו הקרקע בקוטב רק מסתובבת במקומה.",
        },
      ],
    },
    {
      title: { en: "Radians, degrees and turns", he: "רדיאנים, מעלות וסיבובים" },
      blocks: [
        {
          en: "One radian is the angle whose arc is as long as the radius, about 57.3°. A full turn is $2\\pi$ radians. This is what makes $v = \\omega r$ so short: with $\\omega$ in degrees or turns, a factor such as $2\\pi/60$ has to be added every time.",
          he: "רדיאן אחד הוא הזווית שאורך הקשת שלה שווה לרדיוס, ⁦57.3°⁩ בערך. סיבוב שלם הוא $2\\pi$ רדיאנים. בזכות זה הנוסחה $v = \\omega r$ קצרה כל כך: אם $\\omega$ נמדדת במעלות או בסיבובים, צריך להוסיף בכל פעם גורם כמו $2\\pi/60$.",
        },
        {
          en: "Engines, drills and discs are usually rated in turns per minute, written rpm. To get radians per second, multiply by $2\\pi/60 \\approx 0.105$. As a rough check, 1000 rpm is about 105 rad/s.",
          he: "למנועים, למקדחות ולדיסקים מציינים בדרך כלל סיבובים לדקה (סל״ד, ובאנגלית ⁦rpm⁩). כדי לקבל רדיאנים לשנייה כופלים ב־$2\\pi/60 \\approx 0.105$. לבדיקה מהירה: 1000 סיבובים לדקה הם ⁦105 rad/s⁩ בערך.",
        },
        {
          en: "The hertz is a different unit. It counts whole cycles per second, so a wheel that turns at 1 Hz has $\\omega = 6.28$ rad/s. The SI rules ask that an angular velocity always be written in rad/s and a [[term:frequency|frequency]] in Hz. Writing plain “per second” for both invites an error of $2\\pi$.",
          he: "הרץ הוא יחידה אחרת. הוא סופר מחזורים שלמים בשנייה, ולכן לגלגל שמסתובב ב־⁦1 Hz⁩ יש $\\omega = 6.28$ רדיאנים לשנייה. לפי כללי ה־⁦SI⁩ כותבים מהירות זוויתית תמיד ב־⁦rad/s⁩ ו[[term:frequency|תדירות]] ב־⁦Hz⁩. מי שכותב בשני המקרים רק ״לשנייה״ מסתכן בטעות של $2\\pi$.",
        },
      ],
    },
    {
      title: { en: "Direction: a vector along the axis", he: "הכיוון: וקטור לאורך הציר" },
      blocks: [
        {
          en: "Curl the fingers of your right hand the way the body turns, and your thumb gives the direction of $\\vec\\omega$. For a clock on the wall it points into the wall. For the Earth it points out of the ground at the North Pole. No part of the body moves in that direction. The arrow names the one line that stays still.",
          he: "כופפו את אצבעות יד ימין בכיוון שבו הגוף מסתובב, והאגודל יראה את הכיוון של $\\vec\\omega$. בשעון קיר הוא מצביע אל תוך הקיר. בכדור הארץ הוא יוצא מהקרקע בקוטב הצפוני. שום חלק של הגוף לא נע בכיוון הזה. החץ מציין את הקו היחיד שנשאר במקומו.",
        },
        {
          en: "The arrow is more than a way of writing. Angular velocities about different axes add like any other [[term:vector|vectors]], and they can be split into parts. Finished turns do not behave this way. Tip a book forwards and then turn it to the side, repeat the two moves in the other order, and it ends up in a different position.",
          he: "החץ הוא יותר מצורת כתיבה. מהירויות זוויתיות סביב צירים שונים מתחברות כמו כל [[term:vector|וקטורים]] אחרים, ואפשר גם לפרק אותן לרכיבים. סיבובים שלמים לא מתנהגים כך. הטו ספר קדימה ואחר כך סובבו אותו הצידה, חזרו על שתי הפעולות בסדר הפוך, והספר יגיע למצב אחר.",
        },
        {
          en: "[[person:leon-foucault|Léon Foucault]] put one such part on show in 1851. The plane of his pendulum turns only with the share of the Earth's rotation that points straight up, $\\omega\\sin\\varphi$ at latitude $\\varphi$. At the pole that is a full turn a day, in Paris about 270°, and at the equator nothing. The same share sets the strength of the [[term:coriolis-force|Coriolis force]] on the wind.",
          he: "[[person:leon-foucault|לאון פוקו]] הציג לראווה רכיב כזה ב־1851. מישור המטוטלת שלו מסתובב רק עם החלק מסיבוב כדור הארץ שפונה ישר למעלה, $\\omega\\sin\\varphi$ בקו רוחב $\\varphi$. בקוטב זה סיבוב שלם ביממה, בפריז ⁦270°⁩ בערך, ובקו המשווה כלום. אותו רכיב קובע את העוצמה של [[term:coriolis-force|כוח קוריוליס]] שפועל על הרוח.",
        },
        {
          en: "If $\\omega$ changes, in size or in direction, the body has an [[term:angular-acceleration|angular acceleration]]. What it takes to keep a point on its circle is the business of the [[term:centripetal-force|centripetal force]], and the [[/classical-mechanics/circular-motion|topic on circular motion]] works through it.",
          he: "אם $\\omega$ משתנה, בגודל או בכיוון, לגוף יש [[term:angular-acceleration|תאוצה זוויתית]]. מה שדרוש כדי להחזיק נקודה על המעגל שלה הוא עניינו של [[term:centripetal-force|הכוח הצנטריפטלי]], ו[[/classical-mechanics/circular-motion|הנושא על תנועה מעגלית]] מפתח אותו.",
        },
      ],
    },
    {
      title: { en: "How fast does the Earth turn?", he: "באיזו מהירות כדור הארץ מסתובב?" },
      blocks: [
        {
          en: "The accepted value is $7.292115 \\times 10^{-5}$ rad/s. That is one turn in 23 hours and 56 minutes, not 24 hours. The Earth moves along its orbit while it spins, so after a full turn it needs about four more minutes to bring the Sun back to the same place in the sky. The hour hand of a clock turns twice as fast as the planet.",
          he: "הערך המקובל הוא $7.292115 \\times 10^{-5}$ רדיאנים לשנייה. זה סיבוב אחד ב־23 שעות ו־56 דקות, ולא ב־24 שעות. כדור הארץ מתקדם במסלול שלו תוך כדי הסיבוב, ולכן אחרי סיבוב שלם הוא צריך עוד ארבע דקות בערך עד שהשמש חוזרת לאותו מקום בשמיים. מחוג השעות של שעון מסתובב מהר פי שניים מכדור הארץ.",
        },
        {
          en: "The rate can be measured from inside, with no view of the stars. In an underground room at Wettzell in Germany, two laser beams run in opposite directions round a square with sides of 4 m. Because the room turns with the Earth, the two beams differ slightly in frequency, and the difference gives $\\omega$. In 2023 the team reported readings every three hours, good to a fraction of a millisecond in the length of the day.",
          he: "אפשר למדוד את הקצב מבפנים, בלי לראות את הכוכבים. בחדר תת־קרקעי בווטצל שבגרמניה שתי קרני לייזר רצות בכיוונים מנוגדים סביב ריבוע שאורך צלעו ⁦4 m⁩. החדר מסתובב עם כדור הארץ, ולכן יש בין שתי הקרניים הבדל קטן בתדירות, וממנו מקבלים את $\\omega$. ב־2023 דיווח הצוות על מדידה כל שלוש שעות, בדיוק של שבריר אלפית שנייה באורך היממה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\omega = \\frac{d\\theta}{dt}",
      text: {
        en: "The definition. θ is the angle in radians. For steady turning, take any angle and divide it by the time; otherwise this is the slope of the graph of θ against time.",
        he: "ההגדרה. θ היא הזווית ברדיאנים. בסיבוב קבוע לוקחים זווית כלשהי ומחלקים בזמן; אחרת זה השיפוע של גרף הזווית כתלות בזמן.",
      },
    },
    {
      tex: "\\omega = \\frac{2\\pi}{T} = 2\\pi f = \\frac{2\\pi n}{60}",
      text: {
        en: "From the time of one turn T in seconds, the turns per second f, or the turns per minute n. At 33⅓ turns a minute, T is 1.8 s and ω is 3.49 rad/s.",
        he: "מתוך זמן הסיבוב T בשניות, מספר הסיבובים בשנייה f או מספר הסיבובים בדקה n. ב־33⅓ סיבובים לדקה T הוא ⁦1.8 s⁩ ו־ω היא ⁦3.49 rad/s⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
    },
    {
      tex: "v = \\omega\\,r",
      text: {
        en: "The speed of a point at distance r from the axis. It holds only with ω in radians per second.",
        he: "המהירות של נקודה במרחק r מהציר. הנוסחה נכונה רק כש־ω ברדיאנים לשנייה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
    },
    {
      tex: "\\vec v = \\vec\\omega \\times \\vec r",
      text: {
        en: "The same rule with directions. r runs from any point on the axis to the moving point, and the cross product gives a velocity at right angles to both.",
        he: "אותו כלל עם כיוונים. r יוצא מנקודה כלשהי על הציר אל הנקודה הנעה, והמכפלה הווקטורית נותנת מהירות שמאונכת לשניהם.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    },
  ],
  table: {
    title: { en: "How fast things turn", he: "באיזו מהירות דברים מסתובבים" },
    intro: {
      en: "From slowest to fastest. A dentist's drill turns about nine times faster than the fastest known neutron star.",
      he: "מהאיטי למהיר. מקדחה של רופא שיניים מסתובבת מהר פי תשעה בערך מכוכב הנייטרונים המהיר ביותר שידוע.",
    },
    header: [
      { en: "What turns", he: "מה מסתובב" },
      { en: "Turns per minute", he: "סיבובים לדקה" },
      { en: "ω (rad/s)", he: "⁦ω (rad/s)⁩" },
    ],
    rows: [
      [{ en: "Earth around the Sun", he: "כדור הארץ סביב השמש" }, "1.9 × 10⁻⁶", "2.0 × 10⁻⁷"],
      [{ en: "Earth on its axis", he: "כדור הארץ סביב צירו" }, "0.00070", "7.29 × 10⁻⁵"],
      [{ en: "Hour hand of a clock", he: "מחוג השעות בשעון" }, "0.0014", "1.45 × 10⁻⁴"],
      [
        { en: "15 MW reference wind turbine, at most", he: "טורבינת ייחוס של ⁦15 MW⁩, לכל היותר" },
        "7.56",
        "0.79",
      ],
      [{ en: "Long-playing record", he: "תקליט אריך־נגן" }, "33⅓", "3.49"],
      [
        { en: "Audio CD, edge to inside", he: "תקליטור מוזיקה, מהשוליים פנימה" },
        { en: "About 200 to 500", he: "200 עד 500 בערך" },
        { en: "About 21 to 52", he: "21 עד 52 בערך" },
      ],
      [
        { en: "Fastest spin on ice skates (Olivia Oliver, 2015)", he: "הסיבוב המהיר ביותר על מחליקי קרח (אוליביה אוליבר, 2015)" },
        "342",
        "35.8",
      ],
      [{ en: "Hard disk in a desktop computer", he: "דיסק קשיח במחשב שולחני" }, "7,200", "754"],
      [
        { en: "Pulsar PSR J1748−2446ad", he: "הפולסר ⁦PSR J1748−2446ad⁩" },
        "42,960",
        "4,500",
      ],
      [{ en: "Benchtop ultracentrifuge, at most", he: "אולטרה־צנטריפוגה שולחנית, לכל היותר" }, "150,000", "15,700"],
      [{ en: "Dentist's air turbine, at most", he: "טורבינת אוויר של רופא שיניים, לכל היותר" }, "400,000", "41,900"],
    ],
  },
  timeline: [
    {
      year: { en: "Before 1716", he: "לפני 1716" },
      title: { en: "Angles measured by the radius", he: "זוויות שנמדדות ברדיוס" },
      text: {
        en: "Roger Cotes, a young colleague of [[person:isaac-newton|Newton]] at Cambridge, works out the radian measure of angles. The unit has no name yet.",
        he: "רוג׳ר קוטס, עמיתו הצעיר של [[person:isaac-newton|ניוטון]] בקיימברידג׳, מפתח את מדידת הזוויות ברדיאנים. ליחידה עדיין אין שם.",
      },
    },
    {
      year: "1752",
      title: { en: "Euler on turning bodies", he: "אוילר על גופים מסתובבים" },
      text: {
        en: "[[person:leonhard-euler|Leonhard Euler]] publishes a paper written two years earlier that begins the study of the general rigid body, and asks when it can go on turning about one axis.",
        he: "[[person:leonhard-euler|לאונרד אוילר]] מפרסם מאמר שכתב שנתיים קודם לכן. המאמר פותח את חקר הגוף הקשיח הכללי, ושואל מתי הוא יכול להמשיך להסתובב סביב ציר אחד.",
      },
    },
    {
      year: "1851",
      title: { en: "The Earth is seen to turn", he: "רואים את כדור הארץ מסתובב" },
      text: {
        en: "[[person:leon-foucault|Foucault]] invites the scientists of Paris to watch his pendulum on 3 February. In the following year he invents the [[term:gyroscope|gyroscope]] for the same purpose.",
        he: "[[person:leon-foucault|פוקו]] מזמין את מדעני פריז לצפות במטוטלת שלו ב־3 בפברואר. בשנה שאחריה הוא ממציא את [[term:gyroscope|הג׳ירוסקופ]] לאותה מטרה.",
      },
    },
    {
      year: "1873",
      title: { en: "The word radian", he: "המילה רדיאן" },
      text: {
        en: "James Thomson, the elder brother of Lord Kelvin, prints it in an examination paper in Belfast on 5 June. Thomas Muir in Scotland had arrived at the same word on his own.",
        he: "ג׳יימס תומסון, אחיו הבכור של הלורד קלווין, מדפיס אותה בשאלון בחינה בבלפסט ב־5 ביוני. תומס מיור בסקוטלנד הגיע לאותה מילה בעצמו.",
      },
    },
    {
      year: "1948",
      title: { en: "33⅓ turns a minute", he: "33⅓ סיבובים לדקה" },
      text: {
        en: "Columbia releases the long-playing record in June, with about 23 minutes of music on each side. The speed itself had been in use since the 1920s.",
        he: "חברת קולומביה מוציאה ביוני את התקליט אריך־הנגן, עם 23 דקות מוזיקה בערך בכל צד. המהירות עצמה הייתה בשימוש כבר משנות ה־20.",
      },
    },
    {
      year: "1995",
      title: { en: "The radian finds its place", he: "הרדיאן מוצא את מקומו" },
      text: {
        en: "The General Conference on Weights and Measures drops the class of “supplementary units” that had held the radian since 1960. It is now a derived unit without a dimension.",
        he: "הוועידה הכללית למשקלות ולמידות מבטלת את הסוג ״יחידות משלימות״, שאליו השתייך הרדיאן מאז 1960. מעכשיו הוא יחידה נגזרת חסרת ממד.",
      },
    },
    {
      year: "2006",
      title: { en: "A star at 716 turns a second", he: "כוכב שמסתובב 716 פעמים בשנייה" },
      text: {
        en: "Jason Hessels and colleagues report a pulsar in the star cluster Terzan 5 that breaks the old record. If its radius is 15 km, its equator moves at nearly a quarter of the speed of light.",
        he: "ג׳ייסון הסלס ועמיתיו מדווחים על פולסר בצביר הכוכבים ⁦Terzan 5⁩ ששובר את השיא הקודם. אם הרדיוס שלו הוא ⁦15 km⁩, קו המשווה שלו נע כמעט ברבע ממהירות האור.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How do you convert rpm to rad/s?", he: "איך ממירים סיבובים לדקה ל־⁦rad/s⁩?" },
      answer: {
        en: "Multiply by $2\\pi$ and divide by 60. For example, 3000 rpm is 314 rad/s. To go back, multiply by 60 and divide by $2\\pi$, which is the same as multiplying by about 9.55.",
        he: "כופלים ב־$2\\pi$ ומחלקים ב־60. לדוגמה, 3000 סיבובים לדקה הם ⁦314 rad/s⁩. בכיוון ההפוך כופלים ב־60 ומחלקים ב־$2\\pi$, כלומר כופלים ב־9.55 בערך.",
      },
    },
    {
      question: {
        en: "Do all points on a rotating object have the same angular velocity?",
        he: "האם לכל הנקודות על גוף מסתובב יש אותה מהירות זוויתית?",
      },
      answer: {
        en: "Yes, if the object is rigid. They have different speeds, in proportion to their distance from the axis. In things that are not rigid it is not so: the Sun's equator goes round in less time than the regions near its poles, and water in a drain turns faster near the middle.",
        he: "כן, אם הגוף קשיח. המהירויות שלהן שונות, ביחס ישר למרחק מהציר. בדברים שאינם קשיחים זה לא נכון: קו המשווה של השמש משלים סיבוב בפחות זמן מהאזורים הקרובים לקטבים, ומים שמתנקזים מסתובבים מהר יותר קרוב למרכז.",
      },
    },
    {
      question: {
        en: "What is the difference between angular velocity and angular frequency?",
        he: "מה ההבדל בין מהירות זוויתית לתדירות זוויתית?",
      },
      answer: {
        en: "Both are written $\\omega$ and measured in rad/s. Angular velocity belongs to something that really turns, and it has an axis. Angular frequency is $2\\pi f$ for anything that repeats, such as a spring or an alternating current, where the angle is only a way to mark the stage of the cycle.",
        he: "את שתיהן מסמנים ב־$\\omega$ ומודדים ב־⁦rad/s⁩. מהירות זוויתית שייכת למשהו שבאמת מסתובב, ויש לה ציר. תדירות זוויתית היא $2\\pi f$ של כל דבר שחוזר על עצמו, למשל קפיץ או זרם חילופין, ושם הזווית היא רק דרך לציין באיזה שלב של המחזור נמצאים.",
      },
    },
    {
      question: { en: "Can angular velocity be negative?", he: "האם מהירות זוויתית יכולה להיות שלילית?" },
      answer: {
        en: "Yes. For turning about a fixed axis a sign is enough to show the sense. The usual choice is plus for anticlockwise and minus for clockwise, as seen from the side the axis points to.",
        he: "כן. בסיבוב סביב ציר קבוע מספיק סימן כדי להראות את הכיוון. בדרך כלל בוחרים פלוס נגד כיוון השעון ומינוס עם כיוון השעון, במבט מהצד שאליו הציר מצביע.",
      },
    },
  ],
  related: [
    "angular-acceleration",
    "angular-momentum",
    "centripetal-force",
    "velocity",
    "frequency",
    "torque",
    "gyroscope",
    "coriolis-force",
  ],
  links: [
    {
      url: "https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf",
      label: {
        en: "The SI Brochure, on radians per second and the hertz",
        he: "חוברת ה־⁦SI⁩, על רדיאן לשנייה ועל ההרץ",
      },
      publisher: "BIPM",
    },
    {
      url: "https://hpiers.obspm.fr/eop-pc/models/constants.html",
      label: { en: "Earth rotation constants", he: "קבועי הסיבוב של כדור הארץ" },
      publisher: "IERS, Paris Observatory",
    },
    {
      url: "https://www.tum.de/en/news-and-events/all-news/press-releases/details/tum-makes-first-daily-current-measurements-of-changes-in-the-earths-rotation",
      label: { en: "The ring laser at Wettzell, 2023", he: "לייזר הטבעת בווטצל, 2023" },
      publisher: "Technical University of Munich",
    },
    {
      url: "https://www.aps.org/apsnews/2007/02/foucault-earth-rotates",
      label: { en: "Foucault demonstrates that the Earth rotates", he: "פוקו מראה שכדור הארץ מסתובב" },
      publisher: "American Physical Society",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/r/",
      label: { en: "Earliest uses of the word radian", he: "השימושים הראשונים במילה רדיאן" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://scholarlycommons.pacific.edu/euler-works/177/",
      label: { en: "Euler, Discovery of a new principle of mechanics", he: "אוילר, גילוי של עיקרון חדש במכניקה" },
      publisher: "Euler Archive",
    },
    {
      url: "https://blogs.loc.gov/now-see-hear/2019/04/inside-the-archival-box-the-first-long-playing-disc/",
      label: { en: "The first long-playing disc", he: "התקליט אריך־הנגן הראשון" },
      publisher: "Library of Congress",
    },
    {
      url: "https://www.aardvarkmastering.com/riaa.htm",
      label: { en: "RIAA dimensional standards for records", he: "תקני המידות של תקליטים, ⁦RIAA⁩" },
      publisher: "RIAA",
    },
    {
      url: "https://en.wikipedia.org/wiki/Compact_disc",
      label: { en: "Compact disc: dimensions and scanning speed", he: "תקליטור: מידות ומהירות קריאה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nrel.gov/docs/fy20osti/75698.pdf",
      label: { en: "The IEA 15-megawatt reference wind turbine", he: "טורבינת הייחוס של ⁦IEA⁩ בהספק 15 מגה־ואט" },
      publisher: "NREL",
    },
    {
      url: "https://arxiv.org/abs/astro-ph/0601337",
      label: { en: "A radio pulsar spinning at 716 Hz", he: "פולסר רדיו שמסתובב ב־⁦716 Hz⁩" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/astro-ph/0605117",
      label: { en: "The equator speed of the 716 Hz pulsar", he: "מהירות קו המשווה של הפולסר" },
      publisher: "arXiv",
    },
    {
      url: "https://guinnessworldrecords.com/world-records/fastest-spin-ice-skating",
      label: { en: "Fastest ice skating spin", he: "הסיבוב המהיר ביותר בהחלקה על הקרח" },
      publisher: "Guinness World Records",
    },
    {
      url: "https://store.beckman.com/p/optima-max-xp-benchtop-ultracentrifuge/393315",
      label: { en: "A benchtop ultracentrifuge", he: "אולטרה־צנטריפוגה שולחנית" },
      publisher: "Beckman Coulter",
    },
    {
      url: "https://dentistry.co.uk/2024/11/19/dentistrys-guide-to-handpieces/",
      label: { en: "Guide to dental handpieces", he: "מדריך לידיות של רופאי שיניים" },
      publisher: "Dentistry",
    },
  ],
};
