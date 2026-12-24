import type { TermArticle } from "./types";

export const foucaultPendulum: TermArticle = {
  seo: {
    title: { en: "Foucault Pendulum: How It Works and How Fast It Turns", he: "מטוטלת פוקו: איך היא עובדת ובאיזה קצב היא מסתובבת" },
    description: {
      en: "A Foucault pendulum is a long, heavy pendulum whose line of swing slowly turns because the Earth does. See the rate for any latitude, and real examples.",
      he: "מטוטלת פוקו היא מטוטלת ארוכה וכבדה, שקו התנודה שלה מסתובב לאט כי כדור הארץ מסתובב. ראו את הקצב בכל קו רוחב, ודוגמאות אמיתיות.",
    },
  },
  definition: [
    {
      en: "A Foucault pendulum is a heavy bob on a long wire, free to swing in any direction, whose line of swing turns slowly over the floor. The floor is what turns: the pendulum makes the rotation of the Earth visible inside a closed room.",
      he: "מטוטלת פוקו היא משקולת כבדה על תיל ארוך, שחופשייה להתנודד בכל כיוון, וקו התנודה שלה מסתובב לאט מעל הרצפה. מה שמסתובב הוא הרצפה: המטוטלת מראה את הסיבוב של כדור הארץ בתוך חדר סגור.",
    },
    {
      en: "[[person:leon-foucault|Léon Foucault]] built the first one in a Paris cellar in January 1851. The best-known hung from the dome of the Panthéon later that year, 28 kg on 67 m of wire. Many museums have one, often with a ring of pegs that the bob knocks over one by one.",
      he: "[[person:leon-foucault|לאון פוקו]] בנה את הראשונה במרתף בפריז בינואר 1851. המפורסמת מכולן נתלתה בהמשך אותה שנה מכיפת הפנתאון, ⁦28 kg⁩ על תיל של ⁦67 m⁩. במוזאונים רבים יש מטוטלת כזאת, לעתים קרובות עם מעגל של יתדות שהמשקולת מפילה אחת אחת.",
    },
    {
      en: "How fast the line turns depends only on the latitude. The length of the wire, the mass of the bob and the width of the swing do not enter. At a pole the full circle takes one sidereal day, 23.93 hours. In Paris it takes 31.8 hours, in Cairo 47.8. At the equator the line does not turn at all.",
      he: "קצב הסיבוב של הקו תלוי רק בקו הרוחב. אורך התיל, מסת המשקולת ורוחב התנודה לא משנים. בקוטב מעגל שלם נמשך יממה כוכבית אחת, 23.93 שעות. בפריז הוא נמשך 31.8 שעות, בקהיר 47.8. בקו המשווה הקו לא מסתובב בכלל.",
    },
    {
      scene: "FoucaultPendulumScene",
      caption: {
        en: "One day of a Foucault pendulum, at any latitude you choose. The floor is seen from above, with the line of the swing turning over it and a faint trace for every hour. The graph gives the hours for a full turn: shortest at the poles, without limit towards the equator.",
        he: "יממה אחת של מטוטלת פוקו, בכל קו רוחב שתבחרו. רואים את הרצפה מלמעלה, ומעליה מסתובב קו התנודה ומשאיר עקבה חיוורת לכל שעה. הגרף נותן את השעות לסיבוב שלם: הכי מעט בקטבים, ובלי גבול לקראת קו המשווה.",
      },
    },
    {
      en: "In the northern hemisphere the line turns clockwise, seen from above, and in the southern hemisphere anticlockwise. In each case it goes the opposite way to the ground beneath it.",
      he: "בחצי הכדור הצפוני הקו מסתובב בכיוון השעון, במבט מלמעלה, ובחצי הכדור הדרומי נגד כיוון השעון. בכל אחד מהמקרים הוא מסתובב הפוך מהקרקע שמתחתיו.",
    },
  ],
  sections: [
    {
      title: { en: "Why the bob does not turn with the building", he: "למה המשקולת לא מסתובבת עם הבניין" },
      blocks: [
        {
          en: "A swinging bob feels two forces, its weight and the pull of the wire. Both lie in the plane of the swing, so neither can turn that plane. At the North Pole this settles the matter. The swing keeps its direction among the stars, and the Earth turns once beneath it.",
          he: "על משקולת מתנודדת פועלים שני כוחות, המשקל שלה והמשיכה של התיל. שניהם נמצאים במישור התנודה, ולכן אף אחד מהם לא יכול לסובב את המישור הזה. בקוטב הצפוני זה סוף הסיפור. התנודה שומרת על כיוונה בין הכוכבים, וכדור הארץ מסתובב פעם אחת מתחתיה.",
        },
        {
          en: "Someone who stands on the floor and thinks of it as fixed needs another force to explain the turning. This is the [[term:coriolis-force|Coriolis force]]. It pushes the bob a little to the right on the way out, and to the right again on the way back. In a single swing the shift is a few millimetres. A pendulum swings for hours, and the shifts add up.",
          he: "מי שעומד על הרצפה וחושב שהיא נייחת צריך עוד כוח כדי להסביר את הסיבוב. זהו [[term:coriolis-force|כוח קוריוליס]]. הוא דוחף את המשקולת מעט ימינה מכיוון תנועתה בדרך הלוך, ושוב ימינה מכיוון תנועתה בדרך חזור. בתנודה אחת הסטייה היא כמה מילימטרים. מטוטלת מתנודדת במשך שעות, והסטיות מצטברות.",
        },
      ],
    },
    {
      title: { en: "Why Paris takes longer than the pole", he: "למה בפריז זה נמשך יותר מאשר בקוטב" },
      blocks: [
        {
          en: "Away from the poles the picture is less simple, because the vertical itself is carried round with the Earth, and the plane of the swing has to follow it. Of the Earth's rotation, only the part about the local vertical turns the floor under the bob. That part is the full rate times the sine of the latitude.",
          he: "הרחק מהקטבים התמונה פחות פשוטה, כי האנך עצמו נישא יחד עם כדור הארץ, ומישור התנודה חייב לעקוב אחריו. מתוך הסיבוב של כדור הארץ, רק החלק שסביב האנך המקומי מסובב את הרצפה מתחת למשקולת. החלק הזה הוא הקצב המלא כפול הסינוס של קו הרוחב.",
        },
        {
          en: "There is a way to see the sine. Take the strip of ground along one circle of latitude. A cone set over the globe like a hat touches it exactly along that strip. Cut the cone open, lay it flat, and the strip becomes an arc on a sector of a disc. On flat ground nothing turns the swing, so its line stays parallel to itself all along the arc. The way north, which always points to the tip of the cone, does not. When the ends of the cut are joined again, the swing has turned against the way north by the angle of the sector, $360^\\circ \\sin\\varphi$.",
          he: "יש דרך לראות את הסינוס. קחו את רצועת הקרקע שלאורך קו רוחב אחד. חרוט שמניחים על הגלובוס כמו כובע נוגע בו בדיוק לאורך הרצועה הזאת. חתכו את החרוט ופרשו אותו, והרצועה נעשית קשת על גזרה של עיגול. על קרקע שטוחה שום דבר לא מסובב את התנודה, ולכן הקו שלה נשאר מקביל לעצמו לאורך כל הקשת. הכיוון צפונה, שתמיד פונה אל קודקוד החרוט, לא נשאר מקביל. כשמחברים בחזרה את קצות החתך, התנודה הסתובבה ביחס לצפון בזווית של הגזרה, $360^\\circ \\sin\\varphi$.",
        },
        {
          scene: "LatitudeConeScene",
          caption: {
            en: "The sine of the latitude, seen on a cone laid flat. The globe carries a pendulum round once while the arrow shows the line of its swing. On the opened cone all the arrows are parallel. What turns is the way north, by the opening angle of the sector.",
            he: "הסינוס של קו הרוחב, על חרוט פרוש. הגלובוס נושא מטוטלת פעם אחת סביב, והחץ מראה את קו התנודה שלה. על החרוט הפתוח כל החצים מקבילים. מה שמסתובב הוא הכיוון צפונה, בזווית הפתיחה של הגזרה.",
          },
        },
        {
          en: "The full circle on the floor therefore takes longer than one turn of the Earth, by a factor of $1/\\sin\\varphi$. After one sidereal day in Paris the swing has turned 271°, and it does not return to its first line until 31.8 hours have passed. The [[/classical-mechanics/non-inertial-frames|topic on non-inertial frames]] gets the same result from the forces.",
          he: "לכן המעגל השלם על הרצפה נמשך יותר מסיבוב אחד של כדור הארץ, פי $1/\\sin\\varphi$. אחרי יממה כוכבית אחת בפריז התנודה הסתובבה ב־271°, והיא חוזרת לקו הראשון שלה רק אחרי 31.8 שעות. [[/classical-mechanics/non-inertial-frames|הנושא על מערכות ייחוס לא אינרציאליות]] מגיע לאותה תוצאה מתוך הכוחות.",
        },
      ],
    },
    {
      title: { en: "Why it is hard to build a good one", he: "למה קשה לבנות מטוטלת טובה" },
      blocks: [
        {
          en: "The effect is small, and almost anything can hide it. The slightest push at the start sends the bob into a narrow ellipse, and an ellipse turns by itself, for reasons that have nothing to do with the Earth. Foucault tied the bob to one side with a thread, waited until it was still and burned the thread. The wire must bend equally easily in every direction, and the bob must be well balanced. A long wire helps, because the swing is slow and the ellipse does less harm. A heavy bob loses its swing to the air more slowly.",
          he: "האפקט קטן, וכמעט כל דבר יכול להסתיר אותו. הדחיפה הקלה ביותר בהתחלה שולחת את המשקולת לאליפסה צרה, ואליפסה מסתובבת מעצמה, מסיבות שאין להן שום קשר לכדור הארץ. פוקו קשר את המשקולת הצידה בחוט, חכה עד שנרגעה ושרף את החוט. התיל חייב להתכופף באותה קלות לכל כיוון, והמשקולת חייבת להיות מאוזנת היטב. תיל ארוך עוזר, כי התנודה איטית והאליפסה מזיקה פחות. משקולת כבדה מאבדת לאט יותר את התנודה שלה לאוויר.",
        },
        {
          en: "Museum pendulums run all day, so something has to replace the lost energy. Usually a ring-shaped electromagnet near the top of the wire or under the bob gives a small tug on each swing, equally in all directions. Foucault himself devised an electromagnetic drive for an exhibition in 1855.",
          he: "מטוטלות במוזאונים פועלות כל היום, ולכן משהו צריך להחזיר את האנרגיה שאובדת. בדרך כלל אלקטרומגנט בצורת טבעת, ליד ראש התיל או מתחת למשקולת, נותן משיכה קטנה בכל תנודה, שווה לכל הכיוונים. פוקו עצמו תכנן הנעה אלקטרומגנטית לתערוכה ב־1855.",
        },
        {
          en: "In 2001 three members of the winter crew at the South Pole tried it at the one kind of place where the answer is a whole day. They hung 25 kg on 33 m of wire in the stairwell of a station building that was still under construction, while the temperature was 68 degrees below zero Celsius. Open flames were not allowed, so they learned to let go of the bob by hand. They marked its place every 20 minutes and found a full turn in 24 hours, give or take 50 minutes.",
          he: "ב־2001 ניסו זאת שלושה מאנשי צוות החורף בקוטב הדרומי, בסוג המקום היחיד שבו התשובה היא יממה שלמה. הם תלו ⁦25 kg⁩ על תיל של ⁦33 m⁩ בחדר המדרגות של מבנה תחנה שעדיין היה בבנייה, כשהטמפרטורה הייתה 68 מעלות צלזיוס מתחת לאפס. אש גלויה הייתה אסורה, ולכן הם למדו לשחרר את המשקולת ביד. הם סימנו את מקומה כל 20 דקות, ומצאו סיבוב שלם ב־24 שעות, פחות או יותר 50 דקות.",
        },
      ],
    },
    {
      title: { en: "What it proved", he: "מה היא הוכיחה" },
      blocks: [
        {
          en: "By 1851 educated people had long accepted that the Earth turns, on the evidence of astronomy. What was missing was a way to see it without looking at the sky. On 3 February 1851 the scientists of Paris, invited by Foucault, came to the Observatory to watch the Earth turn. His account to the Academy of Sciences bears the same date. He gave the rule with the sine and left its proof to the mathematicians.",
          he: "עד 1851 אנשים משכילים כבר קיבלו מזמן שכדור הארץ מסתובב, לפי הראיות של האסטרונומיה. מה שחסר היה דרך לראות זאת בלי להביט בשמיים. ב־3 בפברואר 1851 באו המדענים של פריז, בהזמנת פוקו, אל מצפה הכוכבים כדי לצפות בכדור הארץ מסתובב. הדיווח שלו לאקדמיה למדעים נושא אותו תאריך. הוא נתן את הכלל עם הסינוס, ואת ההוכחה השאיר למתמטיקאים.",
        },
        {
          en: "The effect itself had been noticed before. In 1661 Vincenzo Viviani, a pupil of [[person:galileo-galilei|Galileo]], saw that a pendulum on a single thread drifts away from its first line. He took it for a nuisance and thought the bob should hang from two threads instead. In 1852 Foucault followed the pendulum with the [[term:gyroscope|gyroscope]], another device that shows the rotation of the Earth.",
          he: "את האפקט עצמו ראו כבר קודם. ב־1661 ראה וינצ׳נצו ויוויאני, תלמידו של [[person:galileo-galilei|גלילאו]], שמטוטלת על חוט אחד נסחפת מהקו הראשון שלה. הוא ראה בכך מטרד, וחשב שעדיף לתלות את המשקולת על שני חוטים. ב־1852 הוסיף פוקו למטוטלת את [[term:gyroscope|הג׳ירוסקופ]], עוד מכשיר שמראה את הסיבוב של כדור הארץ.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T_F = \\frac{T_{\\text{sid}}}{\\sin\\varphi}",
      text: {
        en: "Time for a full turn of the line of swing at latitude φ. The sidereal day is 23.93 hours, the time of one turn of the Earth relative to the stars.",
        he: "הזמן לסיבוב שלם של קו התנודה בקו רוחב φ. היממה הכוכבית היא 23.93 שעות, הזמן של סיבוב אחד של כדור הארץ ביחס לכוכבים.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
    {
      tex: "\\Omega_\\perp = \\Omega\\,\\sin\\varphi \\approx 15.04^\\circ/\\text{h} \\times \\sin\\varphi",
      text: {
        en: "How fast the line turns over the floor. This is the part of the Earth's rotation about the local vertical.",
        he: "באיזה קצב הקו מסתובב מעל הרצפה. זה החלק של סיבוב כדור הארץ שסביב האנך המקומי.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
    {
      tex: "\\varphi = \\arcsin\\frac{T_{\\text{sid}}}{T_F}",
      text: {
        en: "Read backwards, the pendulum measures latitude without any view of the sky. A full turn in 47.9 hours means 30°.",
        he: "בקריאה הפוכה, המטוטלת מודדת קו רוחב בלי לראות את השמיים. סיבוב שלם ב־47.9 שעות פירושו 30°.",
      },
    },
    {
      tex: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
      text: {
        en: "Time of one swing out and back for a wire of length L. For 67 m it is 16.4 seconds. It has no effect on how fast the line of swing turns.",
        he: "הזמן של תנודה אחת הלוך וחזור לתיל באורך L. ל־⁦67 m⁩ הוא 16.4 שניות. הוא לא משפיע על הקצב שבו קו התנודה מסתובב.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    },
  ],
  table: {
    title: { en: "Foucault pendulums and their full turn", he: "מטוטלות פוקו והסיבוב השלם שלהן" },
    intro: {
      en: "The last column is worked out from the latitude, except at the South Pole, where it was measured. South of the equator the line turns anticlockwise.",
      he: "העמודה האחרונה מחושבת לפי קו הרוחב, חוץ מהקוטב הדרומי, ששם היא נמדדה. מדרום לקו המשווה הקו מסתובב נגד כיוון השעון.",
    },
    header: [
      { en: "Place", he: "מקום" },
      { en: "Latitude", he: "קו רוחב" },
      { en: "Wire", he: "תיל" },
      { en: "Bob", he: "משקולת" },
      { en: "Full turn (hours)", he: "סיבוב שלם (שעות)" },
    ],
    rows: [
      [
        { en: "South Pole station, 2001", he: "התחנה בקוטב הדרומי, 2001" },
        { en: "90° south", he: "90° דרום" },
        "33 m",
        "25 kg",
        "24 ± 0.8",
      ],
      [{ en: "Panthéon, Paris", he: "הפנתאון, פריז" }, { en: "48.8° north", he: "48.8° צפון" }, "67 m", "28 kg", "31.8"],
      [
        { en: "Deutsches Museum, Munich", he: "המוזאון הגרמני, מינכן" },
        { en: "48.1° north", he: "48.1° צפון" },
        { en: "About 60 m", he: "כ־⁦60 m⁩" },
        "30 kg",
        "32.1",
      ],
      [
        { en: "United Nations, New York", he: "האומות המאוחדות, ניו יורק" },
        { en: "40.8° north", he: "40.8° צפון" },
        "23 m",
        "91 kg",
        "36.7",
      ],
      [
        { en: "Griffith Observatory, Los Angeles", he: "מצפה גריפית׳, לוס אנג׳לס" },
        { en: "34.1° north", he: "34.1° צפון" },
        "12 m",
        "109 kg",
        "42.7",
      ],
    ],
  },
  timeline: [
    {
      year: "1661",
      title: { en: "Viviani sees the drift", he: "ויוויאני רואה את הסחיפה" },
      text: {
        en: "In Florence Vincenzo Viviani notes that a pendulum on one thread leaves its first line. Nothing shows that he connected this with the Earth.",
        he: "בפירנצה רושם וינצ׳נצו ויוויאני שמטוטלת על חוט אחד עוזבת את הקו הראשון שלה. שום דבר לא מעיד שהוא קישר זאת לכדור הארץ.",
      },
    },
    {
      year: { en: "February 1851", he: "פברואר 1851" },
      title: { en: "“You are invited to see the Earth turn”", he: "״אתם מוזמנים לראות את כדור הארץ מסתובב״" },
      text: {
        en: "[[person:leon-foucault|Foucault]] shows an 11 m pendulum in the Meridian Room of the Paris Observatory. In his cellar he had used 2 m of wire and a ball of 5 kg.",
        he: "[[person:leon-foucault|פוקו]] מציג מטוטלת של ⁦11 m⁩ באולם המרידיאן של מצפה הכוכבים בפריז. במרתף שלו הוא השתמש בתיל של ⁦2 m⁩ ובכדור של ⁦5 kg⁩.",
      },
    },
    {
      year: { en: "March 1851", he: "מרץ 1851" },
      title: { en: "The Panthéon", he: "הפנתאון" },
      text: {
        en: "The large pendulum is hung from the dome, with a point under the ball that cuts into a bank of sand. The coup d'état of December 1851 ends the display.",
        he: "המטוטלת הגדולה נתלית מהכיפה, ומתחת לכדור חוד שחורץ תלולית חול. ההפיכה של דצמבר 1851 שמה קץ לתצוגה.",
      },
    },
    {
      year: "1879",
      title: { en: "The theory of the imperfect pendulum", he: "התאוריה של המטוטלת הלא מושלמת" },
      text: {
        en: "In his doctoral thesis [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] works out how small faults in the suspension turn a straight swing into an ellipse. The low temperatures that made him famous came later.",
        he: "בעבודת הדוקטור שלו מחשב [[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] איך פגמים קטנים בתלייה הופכים תנודה ישרה לאליפסה. הטמפרטורות הנמוכות שפרסמו אותו באו אחר כך.",
      },
    },
    {
      year: "1902",
      title: { en: "Back to the Panthéon", he: "חזרה אל הפנתאון" },
      text: {
        en: "Camille Flammarion repeats the experiment for its fiftieth anniversary, and more than 2000 people come to the first session. Since 1995 a copy has swung there again.",
        he: "קמיל פלמריון חוזר על הניסוי ליום השנה החמישים שלו, ויותר מ־2000 איש באים למפגש הראשון. מאז 1995 שוב מתנודד שם העתק.",
      },
    },
    {
      year: "1955",
      title: { en: "A gift to the United Nations", he: "מתנה לאומות המאוחדות" },
      text: {
        en: "The Netherlands give a pendulum of 200 pounds to the General Assembly building in New York.",
        he: "הולנד נותנת מטוטלת של 200 פאונד לבניין העצרת הכללית בניו יורק.",
      },
    },
    {
      year: "2010",
      title: { en: "The old bob falls", he: "המשקולת הישנה נופלת" },
      text: {
        en: "On 6 April the cable of the pendulum in the Musée des Arts et Métiers in Paris snaps. The original bob is damaged beyond repair, and is now shown in a case beside its replacement.",
        he: "ב־6 באפריל נקרע הכבל של המטוטלת במוזאון Musée des Arts et Métiers בפריז. המשקולת המקורית ניזוקה בלי אפשרות לתיקון, והיום היא מוצגת בארון תצוגה ליד המחליפה שלה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How does a Foucault pendulum prove that the Earth rotates?", he: "איך מטוטלת פוקו מוכיחה שכדור הארץ מסתובב?" },
      answer: {
        en: "Nothing that acts on the bob can turn its line of swing. The line turns over the floor all the same, at the rate and in the direction that a rotating Earth predicts for that latitude.",
        he: "שום דבר שפועל על המשקולת לא יכול לסובב את קו התנודה שלה. ובכל זאת הקו מסתובב מעל הרצפה, בקצב ובכיוון שכדור ארץ מסתובב צריך לתת בקו הרוחב הזה.",
      },
    },
    {
      question: { en: "Why does it not take exactly 24 hours?", he: "למה זה לא נמשך בדיוק 24 שעות?" },
      answer: {
        en: "Only at the poles does the ground turn at the full rate under the bob, and there the time is 23.93 hours, one turn relative to the stars. Everywhere else the ground turns more slowly about the vertical, and the time is longer.",
        he: "רק בקטבים הקרקע מסתובבת בקצב המלא מתחת למשקולת, ושם הזמן הוא 23.93 שעות, סיבוב אחד ביחס לכוכבים. בכל מקום אחר הקרקע מסתובבת לאט יותר סביב האנך, והזמן ארוך יותר.",
      },
    },
    {
      question: { en: "Does a Foucault pendulum work at the equator?", he: "האם מטוטלת פוקו עובדת בקו המשווה?" },
      answer: {
        en: "It swings, but its line does not turn. The ground there is carried along and tipped over without turning about the vertical.",
        he: "היא מתנודדת, אבל הקו שלה לא מסתובב. הקרקע שם נישאת הלאה ומתהפכת, בלי להסתובב סביב האנך.",
      },
    },
    {
      question: { en: "What keeps a museum pendulum swinging?", he: "מה שומר על התנודה של מטוטלת במוזאון?" },
      answer: {
        en: "An electromagnet that gives it a small tug on every swing. The tug replaces the energy lost to the air and is the same in all directions, so it does not steer the swing.",
        he: "אלקטרומגנט שנותן לה משיכה קטנה בכל תנודה. המשיכה מחזירה את האנרגיה שאבדה לאוויר, והיא שווה לכל הכיוונים, ולכן היא לא מכוונת את התנודה.",
      },
    },
    {
      question: { en: "Can I build one at home?", he: "האם אפשר לבנות מטוטלת כזאת בבית?" },
      answer: {
        en: "Yes, with patience. Foucault began with 2 m of wire. Use a heavy, round weight, a clamp that holds the wire evenly on all sides, and burn a thread to release it. At middle latitudes the line should turn about 10° in an hour. If it turns the wrong way, the swing has become an ellipse.",
        he: "כן, בסבלנות. פוקו התחיל עם תיל של ⁦2 m⁩. קחו משקולת כבדה ועגולה ומלחציים שמחזיקים את התיל באופן שווה מכל הצדדים, ושרפו חוט כדי לשחרר אותה. בקווי הרוחב האמצעיים הקו אמור להסתובב כ־10° בשעה. אם הוא מסתובב לכיוון הלא נכון, התנודה נעשתה אליפסה.",
      },
    },
  ],
  related: [
    "coriolis-force",
    "inertial-frame",
    "angular-velocity",
    "gyroscope",
    "fictitious-force",
    "centrifugal-force",
    "pendulum-clock",
  ],
  links: [
    {
      url: "https://fr.wikisource.org/wiki/D%C3%A9monstration_physique_du_mouvement_de_rotation_de_la_Terre_au_moyen_du_pendule",
      label: { en: "Foucault's note to the Academy of Sciences, 1851, in French", he: "ההודעה של פוקו לאקדמיה למדעים, 1851, בצרפתית" },
      publisher: "Wikisource",
    },
    {
      url: "https://www.aps.org/apsnews/2007/02/foucault-earth-rotates",
      label: { en: "Foucault demonstrates that the Earth rotates", he: "פוקו מראה שכדור הארץ מסתובב" },
      publisher: "American Physical Society",
    },
    {
      url: "https://www.paris-pantheon.fr/en/discover/foucault-s-pendulum",
      label: { en: "Foucault's pendulum at the Panthéon", he: "המטוטלת של פוקו בפנתאון" },
      publisher: "Centre des monuments nationaux",
    },
    {
      url: "https://en.wikipedia.org/wiki/Foucault_pendulum",
      label: { en: "Foucault pendulum, with Viviani, Kamerlingh Onnes and the accident of 2010", he: "מטוטלת פוקו, עם ויוויאני, קמרלינג אונס והתאונה מ־2010" },
      publisher: "Wikipedia",
    },
    {
      url: "https://southpolestation.com/trivia/00s/southpolefoucault.html",
      label: { en: "The South Pole Foucault pendulum, 2001", he: "מטוטלת פוקו בקוטב הדרומי, 2001" },
      publisher: "southpolestation.com",
    },
    {
      url: "https://www.un.org/ungifts/foucault-pendulum",
      label: { en: "The pendulum of the General Assembly building", he: "המטוטלת בבניין העצרת הכללית" },
      publisher: "United Nations",
    },
    {
      url: "https://griffithobservatory.org/exhibits/w-m-keck-foundation-central-rotunda/foucault-pendulum/",
      label: { en: "The pendulum of the Griffith Observatory", he: "המטוטלת במצפה גריפית׳" },
      publisher: "Griffith Observatory",
    },
    {
      url: "https://www.deutsches-museum.de/en/museum-island/exhibitions/foucaults-pendulum",
      label: { en: "The pendulum in the museum tower", he: "המטוטלת במגדל המוזאון" },
      publisher: "Deutsches Museum",
    },
  ],
};
