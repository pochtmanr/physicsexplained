import type { TermArticle } from "./types";

export const inertialFrame: TermArticle = {
  seo: {
    title: { en: "Inertial Frame of Reference: Definition and Examples", he: "מערכת ייחוס אינרציאלית: הגדרה ודוגמאות" },
    description: {
      en: "An inertial frame is one in which a free body moves in a straight line at constant speed. Test a train for yourself, and see how good the Earth is.",
      he: "מערכת אינרציאלית היא מערכת שבה גוף חופשי נע בקו ישר ובמהירות קבועה. בדקו בעצמכם רכבת, וראו עד כמה כדור הארץ מתאים.",
    },
  },
  definition: [
    {
      en: "An inertial frame is a frame of reference in which a body that no net force acts on moves in a straight line at constant speed, or stays at rest. In such a frame [[term:newtons-laws-of-motion|Newton's laws]] hold as they are written, with real forces only.",
      he: "מערכת ייחוס אינרציאלית היא מערכת ייחוס שבה גוף ששום כוח שקול לא פועל עליו נע בקו ישר ובמהירות קבועה, או נשאר במנוחה. במערכת כזאת [[term:newtons-laws-of-motion|חוקי ניוטון]] נכונים כפי שהם כתובים, עם כוחות אמיתיים בלבד.",
    },
    {
      en: "A frame of reference is whatever you measure positions and times from: a room, a train, the deck of a ship, the stars. If one frame is inertial, so is every frame that moves past it at a constant [[term:velocity|velocity]]. None of them can claim to be the one that is really at rest. A frame that speeds up, brakes, bends its path or turns is not inertial.",
      he: "מערכת ייחוס היא מה שממנו מודדים מיקומים וזמנים: חדר, רכבת, סיפון של ספינה, הכוכבים. אם מערכת אחת אינרציאלית, גם כל מערכת שחולפת על פניה ב[[term:velocity|מהירות]] קבועה היא אינרציאלית. אף אחת מהן לא יכולה לטעון שהיא זו שנמצאת באמת במנוחה. מערכת שמאיצה, בולמת, מעקלת את מסלולה או מסתובבת אינה אינרציאלית.",
    },
    {
      en: "There is a simple test. Let go of something and leave it alone. In the figure a ball rolls freely on the floor of a train, and two people measure how far it goes, one beside the track and one in the carriage.",
      he: "יש מבחן פשוט. שחררו משהו ואל תיגעו בו. באיור כדור מתגלגל חופשי על רצפה של רכבת, ושני אנשים מודדים כמה הוא מתקדם, אחד ליד המסילה ואחד בקרון.",
    },
    {
      scene: "FreeBallFramesScene",
      caption: {
        en: "One free ball, measured from the track and from the train. The graph shows the distance it covers in each frame. While the train keeps its speed, both lines are straight. Let the train speed up or brake, and only the line from the track stays straight.",
        he: "כדור חופשי אחד, שמודדים אותו מהמסילה ומהרכבת. הגרף מראה את המרחק שהוא עובר בכל מערכת. כל עוד הרכבת שומרת על מהירותה, שני הקווים ישרים. תנו לרכבת להאיץ או לבלום, ורק הקו מהמסילה יישאר ישר.",
      },
    },
    {
      en: "Changing the speed of the train alters nothing inside it. Changing the acceleration does, at once. That is the difference between a frame that moves and a frame that is not inertial.",
      he: "שינוי של מהירות הרכבת לא משנה דבר בתוכה. שינוי של התאוצה משנה מיד. זה ההבדל בין מערכת שנעה לבין מערכת שאינה אינרציאלית.",
    },
  ],
  sections: [
    {
      title: { en: "Moving is not the problem", he: "לא התנועה היא הבעיה" },
      blocks: [
        {
          en: "In 1632 [[person:galileo-galilei|Galileo]] asked his readers to shut themselves in the cabin below the decks of a large ship, with butterflies, a bowl of fish and a bottle that drips into a vessel. While the ship moves uniformly, he wrote, you will find not the least change in any of them, and nothing in the cabin will tell you whether the ship is moving or standing still. [[person:isaac-newton|Newton]] proved it from his laws, as their fifth corollary.",
          he: "ב־1632 ביקש [[person:galileo-galilei|גלילאו]] מקוראיו להסתגר בתא שמתחת לסיפון של ספינה גדולה, עם פרפרים, קערת דגים ובקבוק שמטפטף לתוך כלי. כל עוד הספינה נעה בקצב קבוע, כתב, לא תמצאו שום שינוי באף אחד מהם, ושום דבר בתא לא יגלה לכם אם הספינה נעה או עומדת. [[person:isaac-newton|ניוטון]] הוכיח זאת מהחוקים שלו, כמסקנה החמישית.",
        },
        {
          en: "The reason is short. Two observers who pass each other at a constant velocity disagree about the velocity of a ball by a fixed amount. A fixed amount drops out when they work out how the velocity changes, so both find the same [[term:acceleration|acceleration]] and the same [[term:force|force]]. This is the principle of relativity in mechanics. [[person:albert-einstein|Einstein]] kept it in 1905 and widened it: all the laws of physics, the speed of light among them, are the same in every inertial frame. What had to change was the rule for passing from one frame to another, which became the [[term:lorentz-transformation|Lorentz transformation]].",
          he: "הסיבה קצרה. שני צופים שחולפים זה על פני זה במהירות קבועה חלוקים על מהירות הכדור, וההפרש ביניהם קבוע. הפרש קבוע מצטמצם כשמחשבים איך המהירות משתנה, ולכן שניהם מוצאים אותה [[term:acceleration|תאוצה]] ואותו [[term:force|כוח]]. זהו עקרון היחסות במכניקה. [[person:albert-einstein|איינשטיין]] שמר עליו ב־1905 והרחיב אותו: כל חוקי הפיזיקה, ובהם מהירות האור, זהים בכל מערכת אינרציאלית. מה שהיה צריך להשתנות הוא הכלל למעבר ממערכת אחת לאחרת, והוא נעשה [[term:lorentz-transformation|טרנספורמציית לורנץ]].",
        },
      ],
    },
    {
      title: { en: "What goes wrong in a frame that turns", he: "מה משתבש במערכת שמסתובבת" },
      blocks: [
        {
          en: "Turning is a kind of acceleration too, even at a steady rate, because the velocity of every point off the axis keeps changing direction. A frame fixed to a carousel fails the test of the free body at once. Let go of a ball there, and it sets off by itself from rest, with nobody pushing it.",
          he: "גם סיבוב הוא סוג של תאוצה, אפילו כשהקצב קבוע, כי המהירות של כל נקודה מחוץ לציר משנה כל הזמן את כיוונה. מערכת שמחוברת לקרוסלה נכשלת מיד במבחן הגוף החופשי. שחררו שם כדור, והוא יתחיל לנוע מעצמו ממנוחה, בלי שמישהו דוחף אותו.",
        },
        {
          en: "Seen from outside, nothing strange has happened. The ball was already moving with the carousel. Once released, it kept that velocity and went straight, while the seat was pulled round its circle. To describe the same thing from the seat with Newton's laws, one has to add a [[term:fictitious-force|fictitious force]]: the [[term:centrifugal-force|centrifugal force]] and, once the ball moves, the [[term:coriolis-force|Coriolis force]].",
          he: "במבט מבחוץ לא קרה שום דבר מוזר. הכדור כבר נע יחד עם הקרוסלה. אחרי השחרור הוא שמר על המהירות הזאת והמשיך ישר, והמושב הוא שנמשך לאורך המעגל שלו. כדי לתאר אותו דבר מהמושב בעזרת חוקי ניוטון צריך להוסיף [[term:fictitious-force|כוח מדומה]]: [[term:centrifugal-force|הכוח הצנטריפוגלי]], וכשהכדור כבר נע, גם [[term:coriolis-force|כוח קוריוליס]].",
        },
        {
          scene: "CarouselScene",
          caption: {
            en: "The test on a carousel: let go of a ball and watch. From outside it leaves in a straight line, as a free body should. From the seat it starts to move without a cause and then bends. The first view is from an inertial frame, the second is not.",
            he: "המבחן על קרוסלה: שחררו כדור והסתכלו. מבחוץ הוא יוצא בקו ישר, כמו שגוף חופשי אמור לנוע. מהמושב הוא מתחיל לנוע בלי סיבה, ואחר כך המסלול שלו מתעקל. המבט הראשון הוא ממערכת אינרציאלית, השני לא.",
          },
        },
      ],
    },
    {
      title: { en: "Is the Earth an inertial frame?", he: "האם כדור הארץ הוא מערכת אינרציאלית?" },
      blocks: [
        {
          en: "Nearly. The ground turns once in 23.93 hours. A falling stone, a car or a game of billiards is over long before that matters, and a laboratory can be treated as inertial. Wait longer and the turning shows. A [[term:foucault-pendulum|Foucault pendulum]] in Paris swings round by 11.3° in an hour, and winds that blow for days circle the regions of low pressure.",
          he: "כמעט. הקרקע מסתובבת פעם ב־23.93 שעות. אבן נופלת, נסיעה במכונית או משחק ביליארד נגמרים הרבה לפני שזה נעשה חשוב, ואפשר להתייחס למעבדה כאל מערכת אינרציאלית. חכו יותר, והסיבוב מתגלה. [[term:foucault-pendulum|מטוטלת פוקו]] בפריז מסתובבת ב־11.3° בשעה, ורוחות שנושבות ימים שלמים חגות סביב אזורים של לחץ נמוך.",
        },
        {
          en: "A better frame has its origin at the centre of the Earth and axes that point to fixed stars. Satellites are tracked in it. The Earth as a whole falls towards the Sun with $0.0059\\ \\text{m/s}^2$, but a satellite falls with it at almost the same rate, so the shared acceleration does not show. Newton had seen this as well: bodies that are all urged equally along parallel lines move among themselves as if nothing urged them. What is left over is the small difference across the distance between them, the [[term:tidal-force|tidal force]].",
          he: "במערכת טובה יותר הראשית היא מרכז כדור הארץ, והצירים פונים אל כוכבים קבועים. בה עוקבים אחרי לוויינים. כדור הארץ כולו נופל אל השמש ב־$0.0059\\ \\text{m/s}^2$, אבל לוויין נופל איתו כמעט באותו קצב, ולכן התאוצה המשותפת לא נראית. גם את זה ראה ניוטון: גופים שכולם נדחפים במידה שווה לאורך קווים מקבילים נעים זה ביחס לזה כאילו שום דבר לא דוחף אותם. מה שנשאר הוא ההבדל הקטן לאורך המרחק שביניהם, [[term:tidal-force|כוח הגאות]].",
        },
        {
          en: "The best frame in use today does not rest on any object nearby. Its axes are set by radio sources far outside our galaxy, so distant that their own motions across the sky are too small to see. The current version lists 4536 of them, observed over nearly 40 years. Even this frame has an origin that accelerates. The Sun is falling round the centre of the Galaxy, and in 2020 the team of the Gaia satellite measured how fast, from the slow drift it gives to the apparent places of quasars.",
          he: "המערכת הטובה ביותר שמשתמשים בה היום לא נשענת על שום גוף קרוב. את הצירים שלה קובעים מקורות רדיו הרחק מחוץ לגלקסיה שלנו, רחוקים עד כדי כך שהתנועה שלהם על פני השמיים קטנה מכדי לראות אותה. בגרסה הנוכחית יש 4536 מקורות כאלה, שנצפו במשך כמעט 40 שנה. גם למערכת הזאת יש ראשית שמאיצה. השמש נופלת סביב מרכז הגלקסיה, וב־2020 מדד הצוות של הלוויין גאיה באיזה קצב, לפי הסחיפה האיטית שזה גורם במיקומים הנראים של קוואזרים.",
        },
      ],
    },
    {
      title: { en: "At rest relative to what?", he: "במנוחה ביחס למה?" },
      blocks: [
        {
          en: "The definition seems to go round in a circle. An inertial frame is one where free bodies move uniformly, and a body is free if it moves uniformly in an inertial frame. Newton avoided the circle by speaking of absolute space, which nobody can observe. In 1885 the German physicist Ludwig Lange gave a way out and the name: he called it an *inertial system*. Take three free bodies thrown from one point in directions that do not lie in one plane, and choose a frame in which all three move in straight lines. That much is a choice. That a fourth free body then moves in a straight line too is a fact about the world, and it can be tested.",
          he: "ההגדרה נראית כמו מעגל סגור. מערכת אינרציאלית היא זו שבה גופים חופשיים נעים בתנועה אחידה, וגוף הוא חופשי אם הוא נע בתנועה אחידה במערכת אינרציאלית. ניוטון עקף את המעגל כשדיבר על מרחב מוחלט, שאיש לא יכול לראות. ב־1885 הציע הפיזיקאי הגרמני לודוויג לנגה מוצא, וגם את השם: הוא קרא לה *מערכת אינרציאלית*. קחו שלושה גופים חופשיים שנזרקו מנקודה אחת בכיוונים שלא נמצאים במישור אחד, ובחרו מערכת שבה שלושתם נעים בקווים ישרים. עד כאן זו בחירה. העובדה שגם גוף חופשי רביעי נע אז בקו ישר היא עובדה על העולם, ואפשר לבדוק אותה.",
        },
        {
          en: "So the [[/classical-mechanics/newtons-three-laws|first law]] says more than it seems to. It claims that such frames exist. In general relativity the claim becomes local: in a small region, over a short time, the frame that is inertial is one that falls freely, and a room standing on the ground is not. How to work in the other kind of frame is the subject of the [[/classical-mechanics/non-inertial-frames|topic on non-inertial frames]].",
          he: "לכן [[/classical-mechanics/newtons-three-laws|החוק הראשון]] אומר יותר ממה שנראה. הוא טוען שיש מערכות כאלה. בתורת היחסות הכללית הטענה נעשית מקומית: באזור קטן ולזמן קצר, המערכת האינרציאלית היא זו שנופלת חופשי, וחדר שעומד על הקרקע אינו מערכת כזאת. איך עובדים במערכות מהסוג האחר הוא הנושא של [[/classical-mechanics/non-inertial-frames|מערכות ייחוס לא אינרציאליות]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\sum\\mathbf F = 0 \\;\\Rightarrow\\; \\mathbf v = \\text{constant}",
      text: {
        en: "The first law. A frame in which it holds for every free body is inertial.",
        he: "החוק הראשון. מערכת שבה הוא נכון לכל גוף חופשי היא אינרציאלית.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "\\mathbf r' = \\mathbf r - \\mathbf V t, \\qquad \\mathbf v' = \\mathbf v - \\mathbf V, \\qquad \\mathbf a' = \\mathbf a",
      text: {
        en: "Position, velocity and acceleration in a second frame that moves with the constant velocity V. The acceleration is the same in both, so the forces are too. This holds for speeds far below that of light.",
        he: "מיקום, מהירות ותאוצה במערכת שנייה, שנעה במהירות קבועה V. התאוצה זהה בשתי המערכות, ולכן גם הכוחות זהים. זה נכון למהירויות קטנות בהרבה ממהירות האור.",
      },
      topic: { branchSlug: "relativity", topicSlug: "galilean-relativity" },
    },
    {
      tex: "\\mathbf a' = \\mathbf a - \\mathbf a_{\\text{frame}}",
      text: {
        en: "The same for a frame that accelerates without turning. A free body has a = 0, yet in this frame it accelerates, and always in the direction opposite to the frame.",
        he: "אותו דבר במערכת שמאיצה בלי להסתובב. לגוף חופשי ⁦a = 0⁩, ובכל זאת במערכת הזאת הוא מאיץ, ותמיד בכיוון המנוגד לתאוצת המערכת.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    },
  ],
  table: {
    title: { en: "How close to inertial are the frames we use?", he: "עד כמה המערכות שלנו קרובות לאינרציאליות?" },
    intro: {
      en: "The second column gives the acceleration of the frame itself. The larger it is, the sooner a free body strays from a straight line.",
      he: "העמודה השנייה נותנת את התאוצה של המערכת עצמה. ככל שהיא גדולה יותר, גוף חופשי סוטה מוקדם יותר מקו ישר.",
    },
    header: [
      { en: "Frame", he: "מערכת" },
      { en: "Its acceleration (m/s²)", he: "התאוצה שלה (⁦m/s²⁩)" },
      { en: "What gives it away", he: "מה מסגיר אותה" },
    ],
    rows: [
      [
        { en: "A train at a steady 300 km/h on a straight, level track", he: "רכבת במהירות קבועה של ⁦300 km/h⁩ על מסילה ישרה ואופקית" },
        "0",
        { en: "Nothing, apart from the turning Earth", he: "שום דבר, חוץ מהסיבוב של כדור הארץ" },
      ],
      [
        { en: "A train that brakes", he: "רכבת שבולמת" },
        { en: "About 1", he: "בערך 1" },
        { en: "Hanging lamps tilt by 5.8°", he: "מנורות תלויות נוטות ב־5.8°" },
      ],
      [
        { en: "A seat 0.9 m from the axis of a carousel that turns once in 7 seconds", he: "מושב במרחק ⁦0.9 m⁩ מהציר של קרוסלה שמסתובבת פעם ב־7 שניות" },
        "0.73",
        { en: "A ball let go moves off by itself", he: "כדור שמשחררים מתחיל לנוע מעצמו" },
      ],
      [
        { en: "The ground at the equator", he: "הקרקע בקו המשווה" },
        "0.034",
        { en: "Weight is less than at the poles", he: "המשקל קטן יותר מאשר בקטבים" },
      ],
      [
        { en: "The centre of the Earth, axes fixed on the stars", he: "מרכז כדור הארץ, עם צירים שקבועים ביחס לכוכבים" },
        "0.0059",
        { en: "Only the tides, because everything near the Earth shares the fall", he: "רק הגאות והשפל, כי כל מה שקרוב לכדור הארץ נופל יחד איתו" },
      ],
      [
        { en: "The centre of mass of the Solar System", he: "מרכז המסה של מערכת השמש" },
        "2.3 × 10⁻¹⁰",
        { en: "Quasars seem to drift by 5 millionths of an arcsecond a year", he: "קוואזרים נראים כאילו הם נסחפים ב־5 מיליוניות של שניית קשת בשנה" },
      ],
    ],
  },
  timeline: [
    {
      year: "1632",
      title: { en: "Galileo's cabin", he: "התא של גלילאו" },
      text: {
        en: "In the *Dialogue Concerning the Two Chief World Systems* [[person:galileo-galilei|Galileo]] argues that no experiment in a closed cabin can tell a ship at rest from one in uniform motion.",
        he: "ב*דיאלוג על שתי מערכות העולם הראשיות* טוען [[person:galileo-galilei|גלילאו]] ששום ניסוי בתא סגור לא יכול להבדיל בין ספינה במנוחה לספינה בתנועה אחידה.",
      },
    },
    {
      year: "1640",
      title: { en: "A stone from the mast", he: "אבן מראש התורן" },
      text: {
        en: "The French philosopher Pierre Gassendi has the old puzzle tried on a moving galley. A stone dropped from the mast lands at its foot, as it does in harbour.",
        he: "הפילוסוף הצרפתי פייר גסנדי דואג שהחידה הישנה תיבדק על ספינת משוטים בתנועה. אבן שנשמטת מראש התורן נוחתת למרגלותיו, כמו בנמל.",
      },
    },
    {
      year: "1687",
      title: { en: "Corollary V", he: "מסקנה 5" },
      text: {
        en: "[[person:isaac-newton|Newton]] proves that the motions of bodies in a given space are the same whether the space is at rest or moves uniformly in a straight line without turning.",
        he: "[[person:isaac-newton|ניוטון]] מוכיח שהתנועות של גופים במרחב נתון זהות, בין שהמרחב במנוחה ובין שהוא נע בתנועה אחידה בקו ישר בלי להסתובב.",
      },
    },
    {
      year: "1870",
      title: { en: "The body Alpha", he: "הגוף אלפא" },
      text: {
        en: "Carl Neumann asks relative to what a free body moves uniformly, and has to imagine a body somewhere in the universe to measure from.",
        he: "קרל נוימן שואל ביחס למה גוף חופשי נע בתנועה אחידה, ונאלץ לדמיין גוף אי־שם ביקום שממנו אפשר למדוד.",
      },
    },
    {
      year: { en: "1884 and 1885", he: "1884 ו־1885" },
      title: { en: "Two new names", he: "שני שמות חדשים" },
      text: {
        en: "James Thomson, the brother of Lord Kelvin, writes of a *reference frame*. A year later Ludwig Lange defines the *inertial system* by the motion of three free bodies.",
        he: "ג׳יימס תומסון, אחיו של לורד קלווין, כותב על *מערכת ייחוס*. שנה אחר כך מגדיר לודוויג לנגה את *המערכת האינרציאלית* לפי התנועה של שלושה גופים חופשיים.",
      },
    },
    {
      year: "1905",
      title: { en: "The same laws, light included", he: "אותם חוקים, כולל האור" },
      text: {
        en: "[[person:albert-einstein|Einstein]] builds special relativity on two statements: the laws of physics are the same in all inertial frames, and the speed of light does not depend on the motion of its source. Together they give light the same speed in every inertial frame.",
        he: "[[person:albert-einstein|איינשטיין]] בונה את תורת היחסות הפרטית על שתי הנחות: חוקי הפיזיקה זהים בכל המערכות האינרציאליות, ומהירות האור אינה תלויה בתנועת המקור שלו. משתיהן יחד נובע שמהירות האור זהה בכל מערכת אינרציאלית.",
      },
    },
    {
      year: "2020",
      title: { en: "The Sun's own acceleration", he: "התאוצה של השמש עצמה" },
      text: {
        en: "From the positions of about 1.6 million distant sources, the Gaia team finds that the Solar System accelerates by 2.32 × 10⁻¹⁰ m/s², close to what the pull of the Galaxy should give.",
        he: "לפי המיקומים של כ־1.6 מיליון מקורות רחוקים, צוות גאיה מוצא שמערכת השמש מאיצה ב־⁦2.32 × 10⁻¹⁰ m/s²⁩, קרוב למה שהמשיכה של הגלקסיה אמורה לתת.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an inertial frame in simple terms?", he: "מהי מערכת אינרציאלית במילים פשוטות?" },
      answer: {
        en: "A place to measure from that is not itself speeding up, slowing down or turning. In it, things that nobody pushes stay at rest or keep going straight at the same speed.",
        he: "מקום שמודדים ממנו, והוא עצמו לא מאיץ, לא מאט ולא מסתובב. בו דברים שאיש לא דוחף נשארים במנוחה, או ממשיכים ישר באותה מהירות.",
      },
    },
    {
      question: { en: "What is the difference between an inertial and a non-inertial frame?", he: "מה ההבדל בין מערכת אינרציאלית למערכת לא אינרציאלית?" },
      answer: {
        en: "In an inertial frame every acceleration has a real force behind it. In a non-inertial frame free things accelerate for no visible reason, and Newton's laws work only after [[term:fictitious-force|fictitious forces]] are added.",
        he: "במערכת אינרציאלית מאחורי כל תאוצה עומד כוח אמיתי. במערכת לא אינרציאלית דברים חופשיים מאיצים בלי סיבה נראית לעין, וחוקי ניוטון עובדים רק אחרי שמוסיפים [[term:fictitious-force|כוחות מדומים]].",
      },
    },
    {
      question: { en: "Is a car moving at constant speed an inertial frame?", he: "האם מכונית שנוסעת במהירות קבועה היא מערכת אינרציאלית?" },
      answer: {
        en: "On a straight, level road, yes, to a very good approximation. In a bend, no: the speed is constant but the direction changes, and that is an acceleration.",
        he: "בכביש ישר ואופקי כן, בקירוב טוב מאוד. בעיקול לא: גודל המהירות קבוע אבל הכיוון משתנה, וזו תאוצה.",
      },
    },
    {
      question: { en: "Does a perfect inertial frame exist?", he: "האם יש מערכת אינרציאלית מושלמת?" },
      answer: {
        en: "None is known that covers all of space. Every object we could tie a frame to is pulled by others. For any given task a frame can be found that is good enough, and the error can be worked out.",
        he: "לא ידועה אף אחת שמתאימה לכל המרחב. כל גוף שהיינו יכולים לחבר אליו מערכת נמשך על ידי גופים אחרים. לכל משימה נתונה אפשר למצוא מערכת טובה מספיק, ואפשר לחשב את השגיאה.",
      },
    },
    {
      question: { en: "Is a freely falling lift an inertial frame?", he: "האם מעלית בנפילה חופשית היא מערכת אינרציאלית?" },
      answer: {
        en: "In Newton's mechanics, no, because it accelerates towards the ground. Things inside it still float as if no force acted, since they all fall alike. General relativity takes that as the starting point and calls the falling lift the inertial one, as long as it is small.",
        he: "במכניקה של ניוטון לא, כי היא מאיצה אל הקרקע. ובכל זאת הדברים בתוכה מרחפים כאילו שום כוח לא פועל, כי כולם נופלים באותו אופן. תורת היחסות הכללית לוקחת זאת כנקודת מוצא, וקוראת דווקא למעלית הנופלת אינרציאלית, כל עוד היא קטנה.",
      },
    },
  ],
  related: [
    "fictitious-force",
    "newtons-laws-of-motion",
    "inertia",
    "centrifugal-force",
    "coriolis-force",
    "foucault-pendulum",
    "equivalence-principle",
    "lorentz-transformation",
  ],
  links: [
    {
      url: "https://plato.stanford.edu/entries/spacetime-iframes/",
      label: { en: "Space and time: inertial frames, with Neumann, Thomson and Lange", he: "מרחב וזמן: מערכות אינרציאליות, עם נוימן, תומסון ולנגה" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion",
      label: { en: "Newton's laws of motion with Corollaries V and VI, in English", he: "חוקי התנועה של ניוטון עם מסקנות 5 ו־6, באנגלית" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Galileo%27s_ship",
      label: { en: "Galileo's ship, with the text of the cabin experiment", he: "הספינה של גלילאו, עם הטקסט של הניסוי בתא" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/1008.4239",
      label: { en: "Galileo's theories tested on board a galley (Matthias Risch)", he: "התאוריות של גלילאו במבחן על ספינת משוטים (מתיאס ריש)" },
      publisher: "arXiv",
    },
    {
      url: "https://www.cosmos.esa.int/web/gaia/edr3-acceleration-solar-system",
      label: { en: "The acceleration of the Solar System, measured by Gaia", he: "התאוצה של מערכת השמש, במדידה של גאיה" },
      publisher: "European Space Agency",
    },
    {
      url: "https://arxiv.org/abs/2010.13625",
      label: { en: "The third International Celestial Reference Frame", he: "מערכת הייחוס השמימית הבין־לאומית השלישית" },
      publisher: "arXiv",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
      label: { en: "Earth fact sheet", he: "דף נתונים על כדור הארץ" },
      publisher: "NASA",
    },
  ],
};
