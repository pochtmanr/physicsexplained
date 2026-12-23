import type { TermArticle } from "./types";

const WOBBLING = { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" } as const;

export const axialPrecession: TermArticle = {
  seo: {
    title: {
      en: "Axial Precession: Pole Stars and the 26,000-Year Cycle",
      he: "נקיפת ציר כדור הארץ: כוכבי הקוטב ומחזור של 26,000 שנה",
    },
    description: {
      en: "Axial precession turns the Earth's axis once in about 25,800 years. Follow the pole among real stars, from Thuban to Polaris to Vega, and see why it moves.",
      he: "נקיפת הציר מסובבת את ציר כדור הארץ פעם ב־25,800 שנה בערך. עקבו אחרי הקוטב בין כוכבים אמיתיים, מתובאן דרך כוכב הצפון ועד וגה, וראו מה מניע אותו.",
    },
  },
  definition: [
    {
      en: "Axial precession is the slow turning of the direction of the Earth's axis. The axis keeps nearly the same tilt, about 23.4°, but the way it leans swings round once in about 25,800 years, like the axis of a leaning top.",
      he: "נקיפת הציר, שנקראת גם נקיפת שיווי היום והלילה, היא השינוי האיטי בכיוון של ציר כדור הארץ. הציר שומר כמעט על אותה נטייה, 23.4° בערך, אבל הכיוון שאליו הוא נוטה משלים סיבוב אחד ב־25,800 שנה בערך, כמו ציר של סביבון נטוי.",
    },
    {
      en: "The day does not change, and neither does the place of the poles on the ground. What changes is where the axis points in the sky. That point is the *celestial pole*, and the whole sky seems to turn around it every day.",
      he: "אורך היממה לא משתנה, וגם המקום של הקטבים על פני הקרקע לא. מה שמשתנה הוא הנקודה בשמיים שהציר מצביע עליה. הנקודה הזו היא *הקוטב השמימי*, וכל השמיים נראים כאילו הם מסתובבים סביבה בכל יממה.",
    },
    {
      en: "The map below follows the north celestial pole through one whole turn. It moves among real stars, with their measured positions, and some of them take a turn as the pole star.",
      he: "המפה שלמטה עוקבת אחרי הקוטב השמימי הצפוני לאורך סיבוב שלם. הוא נע בין כוכבים אמיתיים, במקומות שנמדדו, וכמה מהם מקבלים בתורם את התפקיד של כוכב הקוטב.",
    },
    {
      scene: "PoleStarCircleScene",
      caption: {
        en: "The celestial pole makes a circle among the stars in 26,000 years. The map shows the sky as seen from the Earth, centred on the direction at right angles to the Earth's orbit. The pole passes Thuban, Polaris, Errai, Alderamin and Vega.",
        he: "הקוטב השמימי משלים מעגל בין הכוכבים ב־26,000 שנה. המפה מראה את השמיים כפי שהם נראים מכדור הארץ, ובמרכזה הכיוון שניצב למסלול של כדור הארץ. הקוטב עובר ליד תובאן, כוכב הצפון, אראי, אלדרמין ווגה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Pole stars come and go", he: "כוכבי קוטב באים והולכים" },
      blocks: [
        {
          en: "Polaris is the North Star only because the axis happens to point close to it now. In 2026 it stands 0.6° from the true pole, a little more than the width of the full Moon. It will be nearest around the year 2100, at 0.46°, and then the pole will move away.",
          he: "כוכב הצפון, פולאריס, מסמן את הצפון רק מפני שהציר מצביע היום קרוב אליו. ב־2026 הוא נמצא 0.6° מהקוטב האמיתי, קצת יותר מהרוחב של ירח מלא. הוא יהיה הכי קרוב סביב שנת 2100, במרחק של 0.46°, ואחר כך הקוטב יתרחק ממנו.",
        },
        {
          picture: 0,
          size: [1600, 1051],
          works: "PoleStarDistanceScene",
          caption: {
            en: "Star trails over Kitt Peak, Arizona. In a long exposure every star draws an arc around the celestial pole, and Polaris, close to the centre, hardly moves. When Vega takes over the role, it will draw a circle some 11° wide. Photo: KPNO/NOIRLab/NSF/AURA, CC BY 4.0.",
            he: "עקבות כוכבים מעל קיט פיק, אריזונה. בחשיפה ארוכה כל כוכב מצייר קשת סביב הקוטב השמימי, וכוכב הצפון, שקרוב למרכז, כמעט לא זז. כשווגה תקבל את התפקיד, היא תצייר מעגל ברוחב של 11° בערך. צילום: ⁦KPNO/NOIRLab/NSF/AURA⁩, ⁦CC BY 4.0⁩.",
          },
        },
        {
          en: "A pole star as good as this is rare. Count the years in one turn when any of the stars in the figure is within 1° of the pole, and you get fewer than 700 out of 26,000: some for Thuban around 2800 BC and some for Polaris, from about 1950 to 2260.",
          he: "כוכב קוטב טוב כל כך הוא דבר נדיר. אם סופרים את השנים בסיבוב אחד שבהן אחד הכוכבים שבאיור נמצא בתוך 1° מהקוטב, מקבלים פחות מ־700 מתוך 26,000: חלק שייכות לתובאן, סביב 2800 לפנה״ס, וחלק לכוכב הצפון, מ־1950 בערך ועד 2260.",
        },
        {
          scene: "PoleStarDistanceScene",
          caption: {
            en: "How far each star is from the pole, year by year. Every curve dips when the pole passes its star. Thuban and Polaris come very close, while Deneb and Vega never get nearer than 5°. The picture of the sky shows two hours of star trails in the chosen year.",
            he: "המרחק של כל כוכב מהקוטב, שנה אחר שנה. כל עקומה יורדת כשהקוטב עובר ליד הכוכב שלה. תובאן וכוכב הצפון מתקרבים מאוד, ואילו דנב ווגה לא מגיעים למרחק קטן מ־5°. תמונת השמיים מראה עקבות כוכבים של שעתיים בשנה שנבחרה.",
          },
        },
        {
          en: "Between two pole stars the sky can go for thousands of years without one. When [[person:hipparchus|Hipparchus]] was observing, in the second century BC, the nearest bright star was Kochab, 8° away. The south pole traces the same kind of circle in the southern sky, and at present it has only the faint Sigma Octantis, about 1° away.",
          he: "בין כוכב קוטב אחד לבא אחריו יכולות לעבור אלפי שנים בלי אף כוכב כזה. כש[[person:hipparchus|היפרכוס]] ערך תצפיות, במאה ה־2 לפנה״ס, הכוכב הבהיר הקרוב ביותר היה כוכאב, במרחק 8°. הקוטב הדרומי משרטט מעגל דומה בשמי הדרום, והיום יש לידו רק כוכב חלש, סיגמא אוקטנט, במרחק 1° בערך.",
        },
      ],
    },
    {
      title: { en: "Why the Sun and Moon turn the axis", he: "למה השמש והירח מסובבים את הציר" },
      blocks: [
        {
          en: "The spin of the Earth makes it bulge: the equator is about 21 km farther from the centre than the poles are. The Moon and the Sun pull harder on the near side of this [[term:equatorial-bulge|bulge]] than on the far side. Because the bulge is tilted to the direction of the pull, the difference is a [[term:torque|torque]] that tries to stand the axis upright.",
          he: "הסיבוב של כדור הארץ גורם לו לבלוט: קו המשווה רחוק מהמרכז ב־⁦21 km⁩ בערך יותר מהקטבים. הירח והשמש מושכים את הצד הקרוב של [[term:equatorial-bulge|הבלט]] חזק יותר מאת הצד הרחוק. מכיוון שהבלט נטוי ביחס לכיוון המשיכה, ההפרש הוא [[term:torque|מומנט]] שמנסה ליישר את הציר.",
        },
        {
          en: "A globe at rest would obey and swing upright. A spinning one has [[term:angular-momentum|angular momentum]], so the axis moves at right angles to the push and goes round, as a [[term:gyroscope|gyroscope]] does. The Moon supplies about two thirds of the effect and the Sun one third. The Moon has far less mass, but this kind of pull weakens with the cube of the distance, and the Moon is close.",
          he: "כדור שאינו מסתובב היה מציית ומתיישר. לכדור מסתובב יש [[term:angular-momentum|תנע זוויתי]], ולכן הציר נע בניצב לדחיפה וסובב במעגל, כמו [[term:gyroscope|ג׳ירוסקופ]]. הירח אחראי לשני שלישים מהאפקט בערך, והשמש לשליש. המסה של הירח קטנה בהרבה, אבל משיכה מהסוג הזה נחלשת עם החזקה השלישית של המרחק, והירח קרוב.",
        },
        {
          en: "The planets add a smaller effect of a different kind: they slowly tilt the plane of the Earth's orbit. That is one reason why the circle on the map does not close exactly. The full derivation of the rate is on the page [[/classical-mechanics/the-wobbling-earth|The Wobbling Earth]].",
          he: "כוכבי הלכת מוסיפים אפקט קטן יותר מסוג אחר: הם מטים לאט את מישור המסלול של כדור הארץ. זו אחת הסיבות לכך שהמעגל במפה לא נסגר בדיוק. את הפיתוח המלא של הקצב אפשר לקרוא בעמוד [[/classical-mechanics/the-wobbling-earth|כדור הארץ המתנדנד]].",
        },
      ],
    },
    {
      title: { en: "The shifting equinox and the zodiac", he: "נקודת השוויון הנודדת וגלגל המזלות" },
      blocks: [
        {
          en: "The equator turns with the axis, so the two points where it crosses the Sun's yearly path slide along that path by 50.3 seconds of arc a year, or 1° in 72 years. This is the [[term:precession-of-equinoxes|precession of the equinoxes]]. It is the same motion as axial precession, described by its effect on the calendar and the star map.",
          he: "קו המשווה מסתובב עם הציר, ולכן שתי הנקודות שבהן הוא חוצה את המסלול השנתי של השמש זזות לאורך המסלול הזה ב־50.3 שניות קשת בשנה, או 1° ב־72 שנה. זו [[term:precession-of-equinoxes|נקיפת נקודות השוויון]]. זו אותה תנועה כמו נקיפת הציר, אלא שמתארים אותה לפי ההשפעה שלה על לוח השנה ועל מפת הכוכבים.",
        },
        {
          en: "In Hipparchus's day the Sun stood in the constellation Aries at the March equinox, and that point is still called the first point of Aries. Since then it has moved by about 30°, a whole sign, and now it lies in Pisces. That is why the dates of the zodiac signs no longer match the stars behind the Sun.",
          he: "בימיו של היפרכוס השמש עמדה בקבוצת הכוכבים טלה ביום השוויון של מרץ, ועד היום הנקודה הזו נקראת הנקודה הראשונה של טלה. מאז היא זזה ב־30° בערך, מזל שלם, והיום היא נמצאת בקבוצת דגים. לכן התאריכים של המזלות כבר לא מתאימים לכוכבים שמאחורי השמש.",
        },
        {
          en: "Astronomers live with this every night. The usual coordinates of a star are measured from the equator and the equinox, so they are out of date as soon as they are printed. Catalogues state the year their grid belongs to, most often 2000, and telescopes correct for the years since.",
          he: "אסטרונומים מתמודדים עם זה בכל לילה. הקואורדינטות הרגילות של כוכב נמדדות מקו המשווה ומנקודת השוויון, ולכן הן מתיישנות ברגע שמדפיסים אותן. בקטלוגים כתוב לאיזו שנה שייכת הרשת, בדרך כלל 2000, והטלסקופים מתקנים לפי השנים שעברו מאז.",
        },
      ],
    },
    {
      title: {
        en: "Not nutation, and not the Chandler wobble",
        he: "לא ניוטציה, ולא תנודת צ׳נדלר",
      },
      blocks: [
        {
          en: "Three motions of the axis are easy to confuse. Precession is the large, steady one. [[term:nutation|Nutation]] is a small nodding on top of it: the pull of the Moon and the Sun is not constant, and the axis sways by about 9 seconds of arc, mainly in 18.6 years. On the map above that is far less than the thickness of the line.",
          he: "קל לבלבל בין שלוש תנועות של הציר. הנקיפה היא הגדולה והיציבה. [[term:nutation|ניוטציה]] היא נענוע קטן שמתווסף אליה: המשיכה של הירח והשמש לא קבועה, והציר מתנדנד ב־9 שניות קשת בערך, בעיקר במחזור של 18.6 שנים. במפה שלמעלה זה הרבה פחות מעובי הקו.",
        },
        {
          en: "The [[term:chandler-wobble|Chandler wobble]] is something else. In precession and nutation the axis turns in space and carries the whole Earth with it. In the Chandler wobble the Earth shifts by a few metres about its own axis, in about 14 months, with no pull from outside to set the pace. It changes the latitude of every town by a tiny amount and leaves the pole star where it was.",
          he: "[[term:chandler-wobble|תנודת צ׳נדלר]] היא דבר אחר. בנקיפה ובניוטציה הציר מסתובב בחלל ולוקח איתו את כל כדור הארץ. בתנודת צ׳נדלר כדור הארץ זז בכמה מטרים ביחס לציר הסיבוב שלו, במחזור של 14 חודשים בערך, בלי משיכה מבחוץ שקובעת את הקצב. היא משנה בקצת את קו הרוחב של כל עיר, ולא מזיזה את כוכב הקוטב.",
        },
      ],
    },
    {
      title: { en: "What it does to the climate", he: "מה היא עושה לאקלים" },
      blocks: [
        {
          en: "The Earth is nearest the Sun in early January, in the northern winter, which makes northern seasons a little milder. Half a cycle ago it was nearest in the northern summer. About 10,000 years ago summer sunlight over North Africa was some 7% stronger, the monsoon reached farther north, and much of the Sahara was green.",
          he: "כדור הארץ הכי קרוב לשמש בתחילת ינואר, בחורף הצפוני, וזה ממתן קצת את העונות בצפון. לפני חצי מחזור הוא היה הכי קרוב אליה דווקא בקיץ הצפוני. לפני כ־10,000 שנה קרינת השמש בקיץ מעל צפון אפריקה הייתה חזקה ב־7% בערך, המונסון הגיע רחוק יותר צפונה, וחלק גדול מהסהרה היה ירוק.",
        },
        {
          en: "This climate cycle is shorter than 26,000 years, because the long axis of the Earth's orbit slowly turns to meet the precession. Together they repeat after about 23,000 years on average. It is one of the three [[term:milankovitch-cycles|Milankovitch cycles]] that pace the ice ages, with the changes in the [[term:obliquity|tilt]] of the axis and in the shape of the orbit.",
          he: "המחזור האקלימי הזה קצר מ־26,000 שנה, כי גם הציר הארוך של מסלול כדור הארץ מסתובב לאט, לקראת הנקיפה. ביחד הם חוזרים על עצמם אחרי כ־23,000 שנה בממוצע. זה אחד משלושת [[term:milankovitch-cycles|מחזורי מילנקוביץ׳]] שקובעים את הקצב של תקופות הקרח, לצד השינויים [[term:obliquity|בנטיית הציר]] ובצורת המסלול.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T = \\frac{360^\\circ}{p} = \\frac{1\\,296\\,000''}{50.288''/\\text{yr}} \\approx 25\\,772\\ \\text{yr}",
      text: {
        en: "One turn of the axis at the present rate p. The rate itself changes slowly, so the next turn will not take exactly this long.",
        he: "סיבוב אחד של הציר בקצב הנוכחי p. הקצב עצמו משתנה לאט, ולכן הסיבוב הבא לא יימשך בדיוק כך.",
      },
      topic: WOBBLING,
    },
    {
      tex: "\\Omega = \\frac{\\tau}{L\\,\\sin\\varepsilon}",
      text: {
        en: "The precession rate from the average torque τ, the angular momentum L of the Earth's spin and the tilt ε. The observed rate needs a torque of about 2 × 10²² N·m.",
        he: "קצב הנקיפה לפי המומנט הממוצע τ, התנע הזוויתי L של סיבוב כדור הארץ והנטייה ε. הקצב שנמדד מחייב מומנט של ⁦2 × 10²² N·m⁩ בערך.",
      },
      topic: WOBBLING,
    },
    {
      tex: "d_{\\min} \\approx \\left|\\,90^\\circ - \\beta - \\varepsilon\\,\\right|",
      text: {
        en: "How close the pole gets to a star whose angle from the plane of the Earth's orbit is β. For a perfect circle this would be exact; in fact it is good to about a degree. A star makes a good pole star only if β is near 66.6°.",
        he: "עד כמה הקוטב מתקרב לכוכב שהזווית שלו ממישור המסלול של כדור הארץ היא β. במעגל מושלם זה היה מדויק, ובפועל הדיוק הוא מעלה אחת בערך. כוכב יכול להיות כוכב קוטב טוב רק אם β קרובה ל־66.6°.",
      },
    },
    {
      tex: "\\frac{1}{T_{\\text{trop}}} - \\frac{1}{T_{\\text{sid}}} = \\frac{1}{25\\,772\\ \\text{yr}}",
      text: {
        en: "The year of the seasons is about 20 minutes shorter than one orbit measured against the stars. After a whole turn of the axis the difference adds up to one year.",
        he: "שנת העונות קצרה בכ־20 דקות מהקפה אחת שנמדדת ביחס לכוכבים. אחרי סיבוב שלם של הציר ההפרש מצטבר לשנה אחת.",
      },
    },
  ],
  table: {
    title: { en: "Pole stars of one precession cycle", he: "כוכבי הקוטב במחזור נקיפה אחד" },
    intro: {
      en: "The closest approach of the north celestial pole to seven stars, worked out from the Hipparcos catalogue and a long-term precession model. A smaller magnitude means a brighter star.",
      he: "המעבר הקרוב ביותר של הקוטב השמימי הצפוני ליד שבעה כוכבים, לפי קטלוג היפרכוס ומודל נקיפה ארוך טווח. ככל שמספר הבהירות קטן יותר, הכוכב בהיר יותר.",
    },
    header: [
      { en: "Star", he: "כוכב" },
      { en: "Magnitude", he: "בהירות" },
      { en: "Nearest the pole", he: "הכי קרוב לקוטב" },
      { en: "Distance then", he: "המרחק אז" },
    ],
    rows: [
      [
        { en: "Thuban (α Draconis)", he: "תובאן (אלפא דרקון)" },
        { en: "3.7", he: "3.7" },
        { en: "2800 BC", he: "2800 לפנה״ס" },
        { en: "0.1°", he: "0.1°" },
      ],
      [
        { en: "Kochab (β Ursae Minoris)", he: "כוכאב (בטא דובה קטנה)" },
        { en: "2.1", he: "2.1" },
        { en: "1060 BC", he: "1060 לפנה״ס" },
        { en: "6.5°", he: "6.5°" },
      ],
      [
        { en: "Polaris (α Ursae Minoris)", he: "כוכב הצפון, פולאריס (אלפא דובה קטנה)" },
        { en: "2.0", he: "2.0" },
        { en: "AD 2100", he: "2100 לספירה" },
        { en: "0.46°", he: "0.46°" },
      ],
      [
        { en: "Errai (γ Cephei)", he: "אראי (גמא קפאוס)" },
        { en: "3.2", he: "3.2" },
        { en: "AD 4100", he: "4100 לספירה" },
        { en: "1.8°", he: "1.8°" },
      ],
      [
        { en: "Alderamin (α Cephei)", he: "אלדרמין (אלפא קפאוס)" },
        { en: "2.5", he: "2.5" },
        { en: "AD 7500", he: "7500 לספירה" },
        { en: "1.9°", he: "1.9°" },
      ],
      [
        { en: "Deneb (α Cygni)", he: "דנב (אלפא ברבור)" },
        { en: "1.3", he: "1.3" },
        { en: "AD 10,200", he: "10,200 לספירה" },
        { en: "7.5°", he: "7.5°" },
      ],
      [
        { en: "Vega (α Lyrae)", he: "וגה (אלפא נבל)" },
        { en: "0.0", he: "0.0" },
        { en: "AD 13,600", he: "13,600 לספירה" },
        { en: "5.7°", he: "5.7°" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "2nd century BC", he: "המאה ה־2 לפנה״ס" },
      title: { en: "Hipparchus finds the drift", he: "היפרכוס מגלה את התזוזה" },
      text: {
        en: "[[person:hipparchus|Hipparchus]] compares his own measurements with older ones and concludes that the equinoxes move by at least 1° in a century. He seems to have been unsure what was really moving.",
        he: "[[person:hipparchus|היפרכוס]] משווה את המדידות שלו למדידות ישנות יותר ומסיק שנקודות השוויון זזות לפחות מעלה אחת במאה שנה. כנראה לא היה לו ברור מה בעצם זז.",
      },
    },
    {
      year: { en: "2nd century AD", he: "המאה ה־2 לספירה" },
      title: { en: "Ptolemy's 1° in 100 years", he: "מעלה ב־100 שנה של תלמי" },
      text: {
        en: "[[person:claudius-ptolemy|Ptolemy]] confirms that all the stars take part and fixes the rate at 1° a century. The value is too slow, since the true figure is 1° in 72 years, but it is copied for centuries.",
        he: "[[person:claudius-ptolemy|תלמי]] מאשר שכל הכוכבים משתתפים בתנועה וקובע את הקצב על מעלה אחת במאה שנה. הערך איטי מדי, כי הנתון הנכון הוא מעלה ב־72 שנה, אבל מעתיקים אותו במשך מאות שנים.",
      },
    },
    {
      year: "1543",
      title: { en: "The axis moves, not the sky", he: "הציר זז, לא השמיים" },
      text: {
        en: "[[person:nicolaus-copernicus|Copernicus]] explains the drift as a motion of the Earth's own axis, one of the motions he gives to the Earth.",
        he: "[[person:nicolaus-copernicus|קופרניקוס]] מסביר את התזוזה כתנועה של ציר כדור הארץ עצמו, אחת התנועות שהוא מייחס לכדור הארץ.",
      },
    },
    {
      year: "1687",
      title: { en: "Newton gives the cause", he: "ניוטון נותן את הסיבה" },
      text: {
        en: "In the *Principia* [[person:isaac-newton|Newton]] traces precession to the pull of the Sun and Moon on the Earth's bulge. The idea is right, but his calculation has errors.",
        he: "ב־*Principia* [[person:isaac-newton|ניוטון]] מייחס את הנקיפה למשיכה של השמש והירח על הבלט של כדור הארץ. הרעיון נכון, אבל בחישוב שלו יש שגיאות.",
      },
    },
    {
      year: "1749",
      title: { en: "D'Alembert's theory", he: "התאוריה של ד׳אלמבר" },
      text: {
        en: "A year after James Bradley announces nutation, [[person:jean-d-alembert|d'Alembert]] explains both motions from Newton's law in one treatise. It includes a critique of Newton's own calculation.",
        he: "שנה אחרי שג׳יימס ברדלי מודיע על הניוטציה, [[person:jean-d-alembert|ד׳אלמבר]] מסביר את שתי התנועות מתוך חוק ניוטון בחיבור אחד. יש בו גם ביקורת על החישוב של ניוטון עצמו.",
      },
    },
    {
      year: "1976",
      title: { en: "The cycle in the sea floor", he: "המחזור בקרקעית הים" },
      text: {
        en: "James Hays, John Imbrie and Nicholas Shackleton find precession periods of about 23,000 years in ocean sediments, beside those of the tilt and the orbit. It is strong support for the theory of [[person:milutin-milankovic|Milanković]].",
        he: "ג׳יימס הייז, ג׳ון אימברי וניקולס שקלטון מוצאים במשקעי אוקיינוס מחזורי נקיפה של כ־23,000 שנה, לצד המחזורים של הנטייה ושל המסלול. זו תמיכה חזקה בתאוריה של [[person:milutin-milankovic|מילנקוביץ׳]].",
      },
    },
  ],
  questions: [
    {
      question: { en: "Will Polaris always be the North Star?", he: "האם כוכב הצפון יסמן תמיד את הצפון?" },
      answer: {
        en: "No. It gets better until about 2100 and then worse. By the year 3000 it will be 5° from the pole, and around 4100 Errai, in Cepheus, will be the nearest. The pole comes back to the neighbourhood of Polaris after a full turn, some 26,000 years from now.",
        he: "לא. עד 2100 בערך הוא ישתפר, ואחר כך יחמיר. בשנת 3000 הוא יהיה 5° מהקוטב, וסביב 4100 הכוכב הקרוב ביותר יהיה אראי, בקבוצת קפאוס. הקוטב יחזור לסביבה של כוכב הצפון אחרי סיבוב שלם, בעוד כ־26,000 שנה.",
      },
    },
    {
      question: { en: "When will Vega be the North Star?", he: "מתי וגה תהיה כוכב הצפון?" },
      answer: {
        en: "Around AD 13,600, and it was near the pole around 12,000 BC as well. It will be easy to find, because it is one of the brightest stars in the sky, but it will be a rough guide: almost 6° from the pole even at its best.",
        he: "סביב שנת 13,600 לספירה, והיא הייתה קרובה לקוטב גם סביב 12,000 לפנה״ס. יהיה קל למצוא אותה, כי היא אחד הכוכבים הבהירים בשמיים, אבל היא תסמן את הצפון רק בקירוב: גם בשיאה היא תהיה כמעט 6° מהקוטב.",
      },
    },
    {
      question: { en: "Will summer and winter swap dates?", he: "האם הקיץ והחורף יתחלפו בלוח השנה?" },
      answer: {
        en: "No. The calendar follows the seasons, so June stays a summer month in the north. What shifts is the background: in 13,000 years the stars we now see on winter evenings will be the stars of summer evenings.",
        he: "לא. לוח השנה הולך לפי העונות, ולכן יוני יישאר חודש קיץ בצפון. מה שישתנה הוא הרקע: בעוד 13,000 שנה הכוכבים שאנחנו רואים היום בערבי חורף יהיו הכוכבים של ערבי הקיץ.",
      },
    },
    {
      question: {
        en: "What is the difference between axial precession and the precession of the equinoxes?",
        he: "מה ההבדל בין נקיפת הציר לנקיפת נקודות השוויון?",
      },
      answer: {
        en: "They are two views of one motion. Axial precession names the cause, the axis turning in space. The precession of the equinoxes names what an observer measures, the crossing points of the equator sliding through the zodiac.",
        he: "אלה שני מבטים על אותה תנועה. נקיפת הציר היא הסיבה: הציר מסתובב בחלל. נקיפת נקודות השוויון היא מה שהצופה מודד: נקודות החצייה של קו המשווה זזות לאורך גלגל המזלות.",
      },
    },
    {
      question: { en: "Can you notice precession in a lifetime?", he: "אפשר להבחין בנקיפה במשך חיי אדם?" },
      answer: {
        en: "Not by eye. In 72 years the equinox moves 1° and the pole itself only about 0.4° across the sky. With a telescope it is obvious within a few years, because stars drift away from the positions printed in an old atlas.",
        he: "לא בעין. ב־72 שנה נקודת השוויון זזה ב־1°, והקוטב עצמו זז בשמיים רק ב־0.4° בערך. בטלסקופ רואים את זה בתוך כמה שנים, כי הכוכבים מתרחקים מהמקומות שמודפסים באטלס ישן.",
      },
    },
  ],
  related: [
    "precession-of-equinoxes",
    "nutation",
    "chandler-wobble",
    "obliquity",
    "milankovitch-cycles",
    "precession",
    "equatorial-bulge",
    "astrolabe",
  ],
  links: [
    {
      url: "https://syrte.obspm.fr/journees2010/pdf/Vondrak.pdf",
      label: {
        en: "Long-term precession formulas (Vondrák, Capitaine and Wallace)",
        he: "נוסחאות נקיפה לטווח ארוך (וונדראק, קפיטן ווואלאס)",
      },
      publisher: "Paris Observatory",
    },
    {
      url: "https://github.com/liberfa/erfa/blob/master/src/ltpequ.c",
      label: { en: "The precession model used in the figures", he: "מודל הנקיפה שבו משתמשים האיורים" },
      publisher: "ERFA",
    },
    {
      url: "https://vizier.cfa.harvard.edu/viz-bin/VizieR?-source=I/239",
      label: { en: "The Hipparcos star catalogue", he: "קטלוג הכוכבים היפרכוס" },
      publisher: "ESA, VizieR",
    },
    {
      url: "https://articles.adsabs.harvard.edu/pdf/1994AJ....108..711W",
      label: {
        en: "Precession rate and the shares of the Sun and Moon (Williams, 1994)",
        he: "קצב הנקיפה והחלקים של השמש והירח (ויליאמס, 1994)",
      },
      publisher: "The Astronomical Journal",
    },
    {
      url: "https://science.nasa.gov/science-research/earth-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/",
      label: { en: "Milankovitch cycles and the Earth's climate", he: "מחזורי מילנקוביץ׳ והאקלים של כדור הארץ" },
      publisher: "NASA",
    },
    {
      url: "https://www.nature.com/scitable/knowledge/library/green-sahara-african-humid-periods-paced-by-82884405/",
      label: { en: "Green Sahara: humid periods paced by precession", he: "סהרה ירוקה: תקופות לחות בקצב הנקיפה" },
      publisher: "Nature Education",
    },
    {
      url: "https://mantleplumes.awh.durham.ac.uk/WebDocuments/Hays1976.pdf",
      label: { en: "Pacemaker of the Ice Ages (1976)", he: "קוצב הלב של תקופות הקרח (1976)" },
      publisher: "Science",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/BEA/hipparchus_bea.pdf",
      label: { en: "Hipparchus and the drift of the equinoxes", he: "היפרכוס ותזוזת נקודות השוויון" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/BEA/dalembert_bea.pdf",
      label: { en: "D'Alembert's theory of precession and nutation", he: "תאוריית הנקיפה והניוטציה של ד׳אלמבר" },
      publisher: "University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Axial_precession",
      label: { en: "Axial precession: rates, history and the two years", he: "נקיפת הציר: קצב, היסטוריה ושתי השנים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Chandler_wobble",
      label: { en: "The Chandler wobble: size and period", he: "תנודת צ׳נדלר: גודל ומחזור" },
      publisher: "Wikipedia",
    },
    {
      url: "https://noirlab.edu/public/images/iotw2033a/",
      label: { en: "Trails Through the Night Sky (photograph)", he: "עקבות בשמי הלילה (צילום)" },
      publisher: "NOIRLab",
    },
  ],
};
