import type { TermArticle } from "./types";

export const semiMajorAxis: TermArticle = {
  seo: {
    title: {
      en: "Semi-Major Axis: What It Is and What It Decides",
      he: "חצי הציר הגדול: מהו ומה הוא קובע",
    },
    description: {
      en: "The semi-major axis is half an orbit's longest diameter. It alone sets the period and energy, whatever the shape. With formulas, graphs and real data.",
      he: "חצי הציר הגדול הוא מחצית הקוטר הארוך ביותר של מסלול. הוא לבדו קובע את זמן המחזור ואת האנרגיה, בכל צורה. עם נוסחאות, גרפים ונתונים אמיתיים.",
    },
  },
  definition: [
    {
      en: "The semi-major axis is half the longest diameter of an [[term:ellipse|ellipse]]. For an orbit it is the number that gives the size: it equals the average of the nearest and the farthest distance between the two bodies. It is written $a$, and in a circle it is simply the radius.",
      he: "חצי הציר הגדול הוא מחצית הקוטר הארוך ביותר של [[term:ellipse|אליפסה]]. במסלול זה המספר שנותן את הגודל: הוא שווה לממוצע של המרחק הקרוב והמרחק הרחוק ביותר בין שני הגופים. מסמנים אותו ב־$a$, ובמעגל הוא פשוט הרדיוס.",
    },
    {
      en: "It decides two things. Around a given star, the semi-major axis alone fixes how long one round takes and how much energy the orbit has for each kilogram. The shape has no say in either. A nearly round orbit and a long, thin one with the same semi-major axis have exactly the same period.",
      he: "הוא קובע שני דברים. סביב כוכב נתון, חצי הציר הגדול לבדו קובע כמה זמן נמשכת הקפה אחת וכמה אנרגיה יש למסלול לכל קילוגרם. לצורה אין השפעה על אף אחד מהם. למסלול כמעט עגול ולמסלול ארוך וצר עם אותו חצי ציר גדול יש בדיוק אותו זמן מחזור.",
    },
    {
      en: "In the figure three planets set off together on three very different orbits. One keeps a constant distance, one dives close to the Sun and swings far out again. Watch them come back.",
      he: "באיור שלושה כוכבי לכת יוצאים יחד לשלושה מסלולים שונים מאוד. אחד שומר על מרחק קבוע, ואחד צולל קרוב לשמש ומתרחק שוב. ראו איך הם חוזרים.",
    },
    {
      scene: "SemiMajorAxisPeriodScene",
      caption: {
        en: "Three orbits, one semi-major axis, one period. The bars under the orbits are their longest diameters, all of length 2a. The graph shows the distance of each planet from the Sun. The curves look nothing alike, but at every dashed line all three planets are back where they started.",
        he: "שלושה מסלולים, חצי ציר גדול אחד, זמן מחזור אחד. הפסים מתחת למסלולים הם הקטרים הארוכים שלהם, כולם באורך 2a. הגרף מראה את המרחק של כל כוכב לכת מהשמש. העקומות לא דומות כלל, אבל בכל קו מקווקו שלושת כוכבי הלכת חזרו למקום שממנו יצאו.",
      },
    },
  ],
  sections: [
    {
      title: { en: "An average, but of what?", he: "ממוצע, אבל של מה?" },
      blocks: [
        {
          en: "The Sun does not stand at the centre of a planet's orbit. It stands at a [[term:focus|focus]], off to one side, and the [[term:eccentricity|eccentricity]] $e$ says how far off. The nearest distance is $a(1-e)$ and the farthest is $a(1+e)$. Add them and $e$ cancels: the sum is the longest diameter, $2a$.",
          he: "השמש לא עומדת במרכז המסלול של כוכב לכת. היא עומדת ב[[term:focus|מוקד]], מוסטת הצידה, ו[[term:eccentricity|האקסצנטריות]] $e$ אומרת בכמה. המרחק הקרוב ביותר הוא $a(1-e)$ והרחוק ביותר הוא $a(1+e)$. חברו אותם ו־$e$ מתבטל: הסכום הוא הקוטר הארוך, $2a$.",
        },
        {
          en: "That is why the semi-major axis is often called the *mean distance*. The name misleads. A planet moves slowly when it is far out and quickly when it is close in, so it spends more of its time at large distances. Measure the distance every day for a whole year, take the average, and you get $a(1+e^2/2)$, which is larger than $a$ for every orbit that is not a circle.",
          he: "לכן קוראים לא פעם לחצי הציר הגדול *המרחק הממוצע*. השם מטעה. כוכב לכת נע לאט כשהוא רחוק ומהר כשהוא קרוב, ולכן הוא מבלה יותר מזמנו במרחקים גדולים. מדדו את המרחק בכל יום במשך שנה שלמה, חשבו ממוצע, ותקבלו $a(1+e^2/2)$, שגדול מ־$a$ בכל מסלול שאיננו מעגל.",
        },
        {
          scene: "SemiMajorAxisAverageScene",
          caption: {
            en: "Halfway between the extremes is not the average over time. The dots mark equal steps of time, and they crowd on the far side. With e = 0.50 the distance runs from 0.5 to 1.5 au and a is 1 au, but the average over the year is 1.125 au.",
            he: "האמצע בין הקצוות איננו הממוצע לאורך הזמן. הנקודות מסמנות צעדי זמן שווים, והן מצטופפות בצד הרחוק. עם ⁦e = 0.50⁩ המרחק נע בין 0.5 ל־⁦1.5 au⁩ ו־a הוא ⁦1 au⁩, אבל הממוצע על פני השנה הוא ⁦1.125 au⁩.",
          },
        },
        {
          en: "For the Earth the difference is slight: about 21,000 km in 150 million. For Halley's comet it is large. Its semi-major axis is 17.9 times the Earth's, while its distance averaged over time is about 26 times the Earth's. Average over the angle instead of the time and you get yet another number, half the *shortest* diameter. So it is safer to think of $a$ as a length in the drawing than as a typical distance.",
          he: "בכדור הארץ ההבדל זעיר: כ־⁦21,000 km⁩ מתוך 150 מיליון. בשביט של האלי הוא גדול. חצי הציר הגדול שלו הוא פי 17.9 מזה של כדור הארץ, ואילו המרחק הממוצע שלו לאורך הזמן הוא פי 26 בערך. אם ממצעים לפי הזווית במקום לפי הזמן, מקבלים מספר אחר לגמרי, מחצית הקוטר *הקצר* ביותר. לכן בטוח יותר לחשוב על $a$ כעל אורך בציור ולא כעל מרחק אופייני.",
        },
      ],
    },
    {
      title: { en: "What it decides: the period", he: "מה הוא קובע: זמן המחזור" },
      blocks: [
        {
          en: "[[person:johannes-kepler|Kepler]]'s third law says that the square of the period grows as the cube of the semi-major axis. An orbit four times as large takes eight times as long, because $4^3 = 8^2$. If the two orbits have the same shape, the delay has two causes: the path is four times as long, and the planet moves along it at half the speed.",
          he: "החוק השלישי של [[person:johannes-kepler|קפלר]] אומר שריבוע זמן המחזור גדל עם החזקה השלישית של חצי הציר הגדול. מסלול גדול פי ארבעה נמשך פי שמונה, כי $4^3 = 8^2$. אם לשני המסלולים אותה צורה, לעיכוב יש שתי סיבות: הדרך ארוכה פי ארבעה, וכוכב הלכת נע לאורכה בחצי המהירות.",
        },
        {
          en: "On a graph with logarithmic scales the law is a straight line that climbs 3 steps for every 2 to the right. All the planets lie on it. So does Halley's comet, although its orbit is so stretched that it comes closer to the Sun than Venus and goes farther out than Neptune.",
          he: "בגרף עם סולמות לוגריתמיים החוק הוא קו ישר שעולה 3 צעדים על כל 2 צעדים ימינה. כל כוכבי הלכת נמצאים עליו. כך גם השביט של האלי, אף שהמסלול שלו מתוח כל כך שהוא מתקרב לשמש יותר מנוגה ומתרחק ממנה יותר מנפטון.",
        },
        {
          scene: "SemiMajorAxisLawScene",
          caption: {
            en: "Period against semi-major axis: every orbit round the Sun is on one line. The step marked ×4 to the right goes with ×8 upwards. Change the mass of the star and the dashed line shifts but keeps its slope. A heavier star means shorter periods at every distance.",
            he: "זמן מחזור מול חצי ציר גדול: כל מסלול סביב השמש נמצא על קו אחד. הצעד המסומן ⁦×4⁩ ימינה הולך יחד עם ⁦×8⁩ למעלה. שנו את מסת הכוכב, והקו המקווקו יזוז אבל ישמור על השיפוע. כוכב כבד יותר פירושו זמני מחזור קצרים יותר בכל מרחק.",
          },
        },
        {
          en: "The height of the line depends on the mass at the centre, so it can be used as a balance. Measure the semi-major axis and the period of anything that orbits, and you have weighed what it orbits. The star S2 goes round the centre of our galaxy in 16.05 years on an orbit with a semi-major axis of about 1030 au. Cube one, square the other, divide, and the answer is 4.3 million Suns in one dark object.",
          he: "גובה הקו תלוי במסה שבמרכז, ולכן אפשר להשתמש בו כמאזניים. מדדו את חצי הציר הגדול ואת זמן המחזור של גוף שמקיף משהו, ושקלתם את מה שהוא מקיף. הכוכב ⁦S2⁩ מקיף את מרכז הגלקסיה שלנו ב־16.05 שנים, במסלול עם חצי ציר גדול של ⁦1030 au⁩ בערך. העלו את האחד בשלישית, את השני בריבוע, חלקו, והתשובה היא 4.3 מיליון שמשות בגוף אפל אחד.",
        },
        {
          en: "The [[/classical-mechanics/kepler|topic on Kepler's laws]] shows where the law comes from and how it sits beside the other two.",
          he: "[[/classical-mechanics/kepler|הנושא על חוקי קפלר]] מראה מאיפה בא החוק ואיך הוא משתלב עם שני האחרים.",
        },
      ],
    },
    {
      title: { en: "What it decides: the energy", he: "מה הוא קובע: האנרגיה" },
      blocks: [
        {
          en: "Add the [[term:kinetic-energy|kinetic energy]] and the [[term:potential-energy|potential energy]] of an orbiting body. Both change along the way, but the sum does not, and it comes out as $-GMm/2a$. The eccentricity has dropped out. The minus sign says that the body is bound: energy would have to be added to set it free. A larger orbit has an energy closer to zero, so it is bound more loosely.",
          he: "חברו את [[term:kinetic-energy|האנרגיה הקינטית]] ואת [[term:potential-energy|האנרגיה הפוטנציאלית]] של גוף במסלול. שתיהן משתנות בדרך, אבל הסכום לא, והוא יוצא $-GMm/2a$. האקסצנטריות נעלמה. סימן המינוס אומר שהגוף קשור: צריך להוסיף אנרגיה כדי לשחרר אותו. למסלול גדול יותר יש אנרגיה קרובה יותר לאפס, ולכן הוא קשור חלש יותר.",
        },
        {
          en: "This has a surprising result. Launch several probes from one point in space at the same speed but in different directions, too slowly to escape. They have the same energy, so they have the same semi-major axis and the same period. Their orbits differ in shape and tilt, yet all of them return to the launch point at the same moment, unless something gets in the way.",
          he: "יש לכך תוצאה מפתיעה. שגרו כמה חלליות מנקודה אחת בחלל, באותה מהירות אבל בכיוונים שונים, לאט מכדי להימלט. יש להן אותה אנרגיה, ולכן אותו חצי ציר גדול ואותו זמן מחזור. המסלולים שלהן שונים בצורה ובנטייה, ובכל זאת כולן חוזרות לנקודת השיגור באותו רגע, אלא אם משהו עומד בדרכן.",
        },
        {
          en: "It also tells a pilot what an engine does. Speeding up adds energy and makes $a$ larger, and braking makes it smaller. The [[term:vis-viva|vis-viva equation]] turns this into speeds, and a [[term:hohmann-transfer|Hohmann transfer]] uses two such changes to move between circular orbits. At [[term:escape-velocity|escape velocity]] the semi-major axis grows without limit and the orbit is no longer closed.",
          he: "זה גם אומר לטייס מה עושה המנוע. האצה מוסיפה אנרגיה ומגדילה את $a$, ובלימה מקטינה אותו. [[term:vis-viva|משוואת ויז־ויוה]] מתרגמת זאת למהירויות, ו[[term:hohmann-transfer|מעבר הוהמן]] משתמש בשני שינויים כאלה כדי לעבור בין מסלולים מעגליים. ב[[term:escape-velocity|מהירות המילוט]] חצי הציר הגדול גדל בלי גבול, והמסלול כבר לא סגור.",
        },
      ],
    },
    {
      title: { en: "How it is measured", he: "איך מודדים אותו" },
      blocks: [
        {
          en: "Nobody stretches a tape across an orbit. For a planet the easy quantity is time. Follow it among the stars, allow for the Earth's own motion, and you have its period. Kepler's third law then gives its semi-major axis compared with the Earth's. For centuries astronomers knew the proportions of the solar system well and its size in kilometres poorly.",
          he: "איש לא מותח סרט מדידה לרוחב מסלול. אצל כוכב לכת הגודל שקל למדוד הוא הזמן. עקבו אחריו בין הכוכבים, קחו בחשבון את התנועה של כדור הארץ, ויש לכם את זמן המחזור. החוק השלישי של קפלר נותן אז את חצי הציר הגדול שלו ביחס לזה של כדור הארץ. במשך מאות שנים האסטרונומים הכירו היטב את היחסים במערכת השמש, ורק בקושי את גודלה בקילומטרים.",
        },
        {
          en: "One real distance is enough to set the scale. In 1672 it came from Mars, seen from Paris and from Cayenne in South America at the same time. Later it came from Venus crossing the face of the Sun. Since 1961 it has come from radar: send a pulse to Venus, time the echo, multiply by the speed of light. Tracking of spacecraft has brought the uncertainty down to a few metres.",
          he: "מספיק מרחק אמיתי אחד כדי לקבוע את קנה המידה. ב־1672 הוא הגיע ממאדים, שנצפה באותו זמן מפריז ומקאיין שבדרום אמריקה. אחר כך הוא הגיע מנוגה כשחלפה על פני השמש. מאז 1961 הוא מגיע ממכ״ם: שולחים פולס אל נוגה, מודדים את זמן ההד ומכפילים במהירות האור. המעקב אחרי חלליות הוריד את אי־הוודאות למטרים ספורים.",
        },
        {
          en: "Strictly, the ellipse is an idealisation. The planets tug on one another, so the semi-major axis of each wavers a little. Tables give either a mean value over many years or the value at a stated date.",
          he: "ליתר דיוק, האליפסה היא אידיאל. כוכבי הלכת מושכים זה את זה, ולכן חצי הציר הגדול של כל אחד מתנדנד מעט. הטבלאות נותנות ערך ממוצע על פני שנים רבות, או את הערך בתאריך מסוים.",
        },
      ],
    },
    {
      title: { en: "The astronomical unit and the Earth's orbit", he: "היחידה האסטרונומית ומסלול כדור הארץ" },
      blocks: [
        {
          en: "Distances in the solar system are given in astronomical units, au. Since 2012 the unit is a fixed length, *149,597,870,700 metres exactly*. It is chosen to be close to the distance between the Earth and the Sun, but nothing about the Earth appears in the definition.",
          he: "מרחקים במערכת השמש נמדדים ביחידות אסטרונומיות, ⁦au⁩. מאז 2012 היחידה היא אורך קבוע, *149,597,870,700 מטרים בדיוק*. הוא נבחר כך שיהיה קרוב למרחק בין כדור הארץ לשמש, אבל שום דבר בהגדרה לא מזכיר את כדור הארץ.",
        },
        {
          en: "You may read that the unit used to be the Earth's semi-major axis. That was the idea behind it, but not the rule that 2012 replaced. The earlier definition fixed a number, the [[person:carl-friedrich-gauss|Gaussian]] gravitational constant. In effect the unit was the radius of a circular orbit on which a particle of no mass, pulled by the Sun alone, would move by exactly 0.01720209895 radians a day. That number came from an old measurement of the Earth's motion, so the two lengths almost agree.",
          he: "אפשר לקרוא במקומות שונים שהיחידה הייתה פעם חצי הציר הגדול של כדור הארץ. זה היה הרעיון שמאחוריה, אבל לא הכלל שהוחלף ב־2012. ההגדרה הקודמת קיבעה מספר, קבוע הכבידה של [[person:carl-friedrich-gauss|גאוס]]. למעשה היחידה הייתה הרדיוס של מסלול מעגלי שבו חלקיק חסר מסה, שרק השמש מושכת אותו, היה נע בדיוק 0.01720209895 רדיאנים ביום. המספר הזה בא ממדידה ישנה של תנועת כדור הארץ, ולכן שני האורכים כמעט שווים.",
        },
        {
          en: "Almost, but not quite. In the mean orbits published by the Jet Propulsion Laboratory, the Earth and Moon together have a semi-major axis of 1.00000261 au. The excess is about 400 km.",
          he: "כמעט, אבל לא לגמרי. במסלולים הממוצעים שמפרסמת המעבדה להנעה סילונית, ⁦JPL⁩, לכדור הארץ ולירח יחד יש חצי ציר גדול של ⁦1.00000261 au⁩. העודף הוא ⁦400 km⁩ בערך.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "a = \\frac{r_{\\min} + r_{\\max}}{2}",
      text: {
        en: "The semi-major axis from the nearest and the farthest distance. For Mars, (1.381 + 1.666) / 2 = 1.524 au.",
        he: "חצי הציר הגדול מתוך המרחק הקרוב והמרחק הרחוק. במאדים, ⁦(1.381 + 1.666) / 2 = 1.524 au⁩.",
      },
    },
    {
      tex: "r_{\\min} = a(1-e), \\qquad r_{\\max} = a(1+e)",
      text: {
        en: "The other way round: the extremes from the semi-major axis and the eccentricity e. In an orbit round the Sun they are called perihelion and aphelion.",
        he: "ובכיוון ההפוך: שני הקצוות מתוך חצי הציר הגדול והאקסצנטריות e. במסלול סביב השמש הם נקראים פריהליון ואפהליון.",
      },
    },
    {
      tex: "T = 2\\pi\\sqrt{\\frac{a^{3}}{GM}}",
      text: {
        en: "The period. M is the mass at the centre. If the orbiting body is not much lighter, M is the sum of both masses and a belongs to the orbit of one relative to the other.",
        he: "זמן המחזור. M היא המסה שבמרכז. אם הגוף המקיף לא קל בהרבה, M הוא סכום שתי המסות, ו־a שייך למסלול של האחד ביחס לשני.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    },
    {
      tex: "\\left(\\frac{T}{1\\ \\text{year}}\\right)^{2} = \\left(\\frac{a}{1\\ \\text{au}}\\right)^{3}",
      text: {
        en: "The same law for anything light that orbits the Sun, with no constants to remember. With a = 4 au the period is 8 years.",
        he: "אותו חוק לכל גוף קל שמקיף את השמש, בלי קבועים שצריך לזכור. עם ⁦a = 4 au⁩ זמן המחזור הוא 8 שנים.",
      },
    },
    {
      tex: "E = -\\frac{G M m}{2a}",
      text: {
        en: "Total energy of a body of mass m in orbit, when M is much larger. The eccentricity does not appear. For the Earth's orbit it is −444 million joules for each kilogram.",
        he: "האנרגיה הכוללת של גוף במסה m במסלול, כש־M גדולה בהרבה. האקסצנטריות לא מופיעה. במסלול של כדור הארץ זה ⁦−444⁩ מיליון ג׳ול לכל קילוגרם.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-in-orbit" },
    },
    {
      tex: "\\langle r \\rangle_{\\text{time}} = a\\left(1 + \\frac{e^{2}}{2}\\right)",
      text: {
        en: "The distance averaged over time. It equals a only for a circle, where e = 0.",
        he: "המרחק הממוצע לאורך הזמן. הוא שווה ל־a רק במעגל, שבו ⁦e = 0⁩.",
      },
    },
  ],
  table: {
    title: { en: "Semi-major axes in the solar system", he: "חצאי צירים גדולים במערכת השמש" },
    intro: {
      en: "Mean orbits of the planets for the years 1800 to 2050, and the orbit of Halley's comet as computed for 1968. The row marked Earth is for the Earth and Moon together. The semi-major axis is halfway between the two distances in the fourth column.",
      he: "המסלולים הממוצעים של כוכבי הלכת בשנים 1800 עד 2050, והמסלול של השביט של האלי כפי שחושב ל־1968. השורה של כדור הארץ היא לכדור הארץ ולירח יחד. חצי הציר הגדול נמצא באמצע בין שני המרחקים שבעמודה הרביעית.",
    },
    header: [
      { en: "Body", he: "גוף" },
      { en: "Semi-major axis (au)", he: "חצי ציר גדול (⁦au⁩)" },
      { en: "In million km", he: "במיליוני ק״מ" },
      { en: "Nearest and farthest (au)", he: "הקרוב והרחוק ביותר (⁦au⁩)" },
      { en: "Period (years)", he: "זמן מחזור (שנים)" },
    ],
    rows: [
      [{ en: "Mercury", he: "כוכב חמה" }, "0.387", "57.9", "0.307, 0.467", "0.241"],
      [{ en: "Venus", he: "נוגה" }, "0.723", "108.2", "0.718, 0.728", "0.615"],
      [{ en: "Earth", he: "כדור הארץ" }, "1.000", "149.6", "0.983, 1.017", "1.000"],
      [{ en: "Mars", he: "מאדים" }, "1.524", "227.9", "1.381, 1.666", "1.881"],
      [{ en: "Jupiter", he: "צדק" }, "5.203", "778.3", "4.951, 5.455", "11.86"],
      [{ en: "Saturn", he: "שבתאי" }, "9.537", "1426.7", "9.023, 10.05", "29.45"],
      [{ en: "Halley's comet", he: "השביט של האלי" }, "17.9", "2680", "0.575, 35.3", "75.8"],
      [{ en: "Uranus", he: "אורנוס" }, "19.19", "2870.7", "18.28, 20.10", "84.02"],
      [{ en: "Neptune", he: "נפטון" }, "30.07", "4498.4", "29.81, 30.33", "164.8"],
    ],
  },
  timeline: [
    {
      year: "1618",
      title: { en: "Kepler's third law", he: "החוק השלישי של קפלר" },
      text: {
        en: "On 15 May [[person:johannes-kepler|Kepler]] finds that the periods of the planets go as the 3/2 power of their *mean distances*. He prints it the next year in *Harmonice Mundi*.",
        he: "ב־15 במאי [[person:johannes-kepler|קפלר]] מגלה שזמני המחזור של כוכבי הלכת הולכים לפי חזקת 3/2 של *המרחקים הממוצעים* שלהם. הוא מדפיס זאת בשנה שאחריה ב־*Harmonice Mundi*.",
      },
    },
    {
      year: "1672",
      title: { en: "A first real scale", he: "קנה מידה אמיתי ראשון" },
      text: {
        en: "Giovanni Domenico Cassini in Paris and Jean Richer in Cayenne compare the position of Mars. Their distance to the Sun comes out somewhat too short, but for the first time the size of the solar system rests on a sound method.",
        he: "ג׳ובאני דומניקו קסיני בפריז וז׳אן רישה בקאיין משווים את מקומו של מאדים. המרחק לשמש שיצא להם קצר מדי במקצת, אבל לראשונה גודלה של מערכת השמש נשען על שיטה מבוססת.",
      },
    },
    {
      year: "1687",
      title: { en: "Newton names the axis", he: "ניוטון מצביע על הציר" },
      text: {
        en: "In the *Principia* [[person:isaac-newton|Newton]] proves from the [[term:inverse-square-law|inverse-square law]] that periods in ellipses go as the 3/2 power of their greater axes, and are the same as in circles of that diameter.",
        he: "ב*פרינקיפיה* [[person:isaac-newton|ניוטון]] מוכיח מתוך [[term:inverse-square-law|חוק הריבוע ההפוך]] שזמני המחזור באליפסות הולכים לפי חזקת 3/2 של הצירים הגדולים שלהן, ושווים לאלה של מעגלים באותו קוטר.",
      },
    },
    {
      year: { en: "1761 and 1769", he: "1761 ו־1769" },
      title: { en: "Venus in front of the Sun", he: "נוגה על פני השמש" },
      text: {
        en: "Expeditions travel the world to time the transits of Venus, a method Edmond Halley had urged in 1716. The results fall short of the accuracy he promised.",
        he: "משלחות יוצאות לכל העולם כדי למדוד את זמני המעבר של נוגה, שיטה שאדמונד האלי המליץ עליה ב־1716. התוצאות לא מגיעות לדיוק שהבטיח.",
      },
    },
    {
      year: "1961",
      title: { en: "Radar reaches Venus", he: "המכ״ם מגיע לנוגה" },
      text: {
        en: "The first echoes from Venus give the astronomical unit to within 2000 km in the roughest of the early results and 130 km in the finest.",
        he: "ההדים הראשונים מנוגה נותנים את היחידה האסטרונומית בדיוק של ⁦2000 km⁩ בגסה שבתוצאות המוקדמות, ושל ⁦130 km⁩ בעדינה שבהן.",
      },
    },
    {
      year: "2012",
      title: { en: "The unit becomes a fixed length", he: "היחידה הופכת לאורך קבוע" },
      text: {
        en: "The International Astronomical Union, meeting in Beijing, sets the astronomical unit at 149,597,870,700 m exactly and drops the Gaussian constant.",
        he: "האיגוד האסטרונומי הבין־לאומי, שמתכנס בבייג׳ינג, קובע את היחידה האסטרונומית ל־⁦149,597,870,700 m⁩ בדיוק ומוותר על הקבוע של גאוס.",
      },
    },
    {
      year: "2020",
      title: { en: "An orbit round a black hole", he: "מסלול סביב חור שחור" },
      text: {
        en: "The GRAVITY team publishes the orbit of the star S2 with its semi-major axis known to about 1 part in 3000 as an angle on the sky. The slow turning of that ellipse agrees with Einstein's theory.",
        he: "צוות ⁦GRAVITY⁩ מפרסם את המסלול של הכוכב ⁦S2⁩. חצי הציר הגדול שלו, כזווית בשמיים, ידוע בדיוק של 1 ל־3000 בערך. הסיבוב האיטי של האליפסה הזאת מתאים לתאוריה של איינשטיין.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the semi-major axis in simple terms?", he: "מהו חצי הציר הגדול במילים פשוטות?" },
      answer: {
        en: "Half the length of an orbit, measured along its longest line. Add the nearest and the farthest distance and divide by two.",
        he: "מחצית האורך של מסלול, לאורך הקו הארוך ביותר שלו. חברו את המרחק הקרוב ואת המרחק הרחוק וחלקו בשניים.",
      },
    },
    {
      question: {
        en: "Is the semi-major axis the average distance from the Sun?",
        he: "האם חצי הציר הגדול הוא המרחק הממוצע מהשמש?",
      },
      answer: {
        en: "It is the average of the smallest and the largest distance. It is not the average over time, which is always a little larger, because a planet lingers in the far part of its orbit.",
        he: "הוא הממוצע של המרחק הקטן ביותר והגדול ביותר. הוא לא הממוצע לאורך הזמן, שתמיד גדול במעט, כי כוכב לכת מתעכב בחלק הרחוק של מסלולו.",
      },
    },
    {
      question: { en: "Does eccentricity affect the orbital period?", he: "האם האקסצנטריות משפיעה על זמן המחזור?" },
      answer: {
        en: "No. Around the same star, two orbits with the same semi-major axis have the same period, however different their shapes. This holds exactly when only the two bodies pull on each other.",
        he: "לא. סביב אותו כוכב, לשני מסלולים עם אותו חצי ציר גדול יש אותו זמן מחזור, גם אם הצורות שלהם שונות מאוד. זה מדויק כשרק שני הגופים מושכים זה את זה.",
      },
    },
    {
      question: {
        en: "What is the Earth's semi-major axis in kilometres?",
        he: "מהו חצי הציר הגדול של כדור הארץ בקילומטרים?",
      },
      answer: {
        en: "About 149.6 million km, or 1.000003 au. The Earth's actual distance from the Sun runs from 147.1 million km in early January to 152.1 million km in early July.",
        he: "בערך 149.6 מיליון ק״מ, או ⁦1.000003 au⁩. המרחק בפועל של כדור הארץ מהשמש נע בין 147.1 מיליון ק״מ בתחילת ינואר ל־152.1 מיליון ק״מ בתחילת יולי.",
      },
    },
    {
      question: {
        en: "How do you find the semi-major axis from the period?",
        he: "איך מוצאים את חצי הציר הגדול מתוך זמן המחזור?",
      },
      answer: {
        en: "For an orbit round the Sun, square the period in years and take the cube root. A comet that returns every 27 years has 27² = 729, and the cube root is 9 au. For another star, multiply by its mass in Suns before taking the root.",
        he: "במסלול סביב השמש, העלו בריבוע את זמן המחזור בשנים והוציאו שורש שלישי. לשביט שחוזר כל 27 שנים מקבלים ⁦27² = 729⁩, והשורש השלישי הוא ⁦9 au⁩. בכוכב אחר, הכפילו במסה שלו ביחידות של שמשות לפני הוצאת השורש.",
      },
    },
    {
      question: {
        en: "How long would the Earth take to fall into the Sun if it stopped?",
        he: "כמה זמן היה כדור הארץ נופל אל השמש אילו נעצר?",
      },
      answer: {
        en: "About 65 days. The straight fall is half of an extremely thin orbit whose longest diameter is 1 au, so its semi-major axis is 0.5 au. That orbit has a period of 0.354 years, and half of it is 65 days.",
        he: "בערך 65 ימים. הנפילה הישרה היא חצי ממסלול דק ביותר שהקוטר הארוך שלו הוא ⁦1 au⁩, ולכן חצי הציר הגדול שלו הוא ⁦0.5 au⁩. זמן המחזור של מסלול כזה הוא 0.354 שנים, ומחציתו 65 ימים.",
      },
    },
  ],
  related: [
    "ellipse",
    "eccentricity",
    "focus",
    "vis-viva",
    "hohmann-transfer",
    "escape-velocity",
    "inverse-square-law",
  ],
  links: [
    {
      url: "https://syrte.obspm.fr/IAU_resolutions/Res_IAU2012_B2.pdf",
      label: {
        en: "Resolution B2 of 2012, which redefined the astronomical unit",
        he: "החלטה ⁦B2⁩ מ־2012, שהגדירה מחדש את היחידה האסטרונומית",
      },
      publisher: "International Astronomical Union",
    },
    {
      url: "https://syrte.obspm.fr/IAU_resolutions/Sumredef_au.html",
      label: {
        en: "Why the astronomical unit was redefined, and what the old definition said",
        he: "למה הוגדרה מחדש היחידה האסטרונומית, ומה אמרה ההגדרה הישנה",
      },
      publisher: "Paris Observatory",
    },
    {
      url: "https://ssd.jpl.nasa.gov/planets/approx_pos.html",
      label: {
        en: "Mean orbits of the planets: semi-major axes and eccentricities",
        he: "המסלולים הממוצעים של כוכבי הלכת: חצאי צירים גדולים ואקסצנטריות",
      },
      publisher: "NASA / JPL",
    },
    {
      url: "https://ssd.jpl.nasa.gov/planets/phys_par.html",
      label: { en: "Orbital periods of the planets", he: "זמני המחזור של כוכבי הלכת" },
      publisher: "NASA / JPL",
    },
    {
      url: "https://ssd-api.jpl.nasa.gov/sbdb.api?sstr=1P",
      label: { en: "Orbit of Halley's comet (data file)", he: "המסלול של השביט של האלי (קובץ נתונים)" },
      publisher: "NASA / JPL",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
      label: {
        en: "Planetary fact sheet, with nearest and farthest distances",
        he: "דף נתונים על כוכבי הלכת, עם המרחקים הקרובים והרחוקים",
      },
      publisher: "NASA",
    },
    {
      url: "https://www.johndcook.com/mean_distance_to_sun.pdf",
      label: {
        en: "The distance averaged over time, worked out step by step",
        he: "המרחק הממוצע לאורך הזמן, מחושב צעד אחר צעד",
      },
      publisher: "John D. Cook",
    },
    {
      url: "https://orbital-mechanics.space/the-orbit-equation/elliptical-orbits/",
      label: { en: "Period and energy of elliptical orbits", he: "זמן מחזור ואנרגיה של מסלולים אליפטיים" },
      publisher: "Orbital Mechanics & Astrodynamics",
    },
    {
      url: "https://archive.org/download/harmonies-of-the-world/harmonies-of-the-world_djvu.txt",
      label: {
        en: "Kepler, Harmonies of the World, English text with the third law",
        he: "קפלר, הרמוניות העולם, הטקסט האנגלי עם החוק השלישי",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookI-III",
      label: {
        en: "Newton's Principia, Book I, section III, with Proposition XV",
        he: "הפרינקיפיה של ניוטון, ספר ראשון, חלק 3, עם משפט 15",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://arxiv.org/abs/1906.09040",
      label: {
        en: "How the distance to the Sun was measured, from 1672 to today (François Mignard)",
        he: "איך נמדד המרחק לשמש, מ־1672 עד היום (פרנסואה מיניאר)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1511.01546",
      label: {
        en: "The astronomical unit and the first radar results, in a history of IAU Commission 4",
        he: "היחידה האסטרונומית ותוצאות המכ״ם הראשונות, בתולדות ועדה 4 של האיגוד האסטרונומי",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/2004.07187",
      label: {
        en: "The orbit of the star S2 round the black hole at the centre of the galaxy",
        he: "המסלול של הכוכב ⁦S2⁩ סביב החור השחור שבמרכז הגלקסיה",
      },
      publisher: "arXiv",
    },
  ],
};
