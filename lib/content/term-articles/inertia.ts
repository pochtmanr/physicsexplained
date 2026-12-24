import type { TermArticle } from "./types";

export const inertia: TermArticle = {
  seo: {
    title: { en: "What Is Inertia? Definition, Examples and History", he: "מהי אינרציה? הגדרה, דוגמאות והיסטוריה" },
    description: {
      en: "Inertia is the tendency of a body to keep its velocity unless a net force acts. See Galileo's two slopes, everyday examples and common mistakes.",
      he: "אינרציה היא הנטייה של גוף לשמור על מהירותו כל עוד לא פועל עליו כוח שקול. שני המדרונות של גלילאו, דוגמאות מהיומיום וטעויות נפוצות.",
    },
  },
  definition: [
    {
      en: "Inertia is the tendency of every body to keep the velocity it has. A body at rest stays at rest, and a moving body goes on in a straight line at the same speed, unless a net [[term:force|force]] acts on it. How much inertia a body has is measured by its [[term:mass|mass]], in kilograms.",
      he: "אינרציה (התמדה) היא הנטייה של כל גוף לשמור על המהירות שיש לו. גוף במנוחה נשאר במנוחה, וגוף נע ממשיך בקו ישר ובאותה מהירות, אלא אם פועל עליו [[term:force|כוח]] שקול. כמה אינרציה יש לגוף מודדים לפי [[term:mass|המסה]] שלו, בקילוגרמים.",
    },
    {
      en: "Inertia explains why you need no reason for a motion to go on, only for a motion to change. A puck slides on over smooth ice with nothing behind it. On a rough floor it soon stops, and what stops it is [[term:friction|friction]], a force.",
      he: "האינרציה מסבירה למה לא צריך סיבה כדי שתנועה תימשך, אלא רק כדי שתנועה תשתנה. דיסקית הוקי מחליקה הלאה על קרח חלק, בלי שום דבר שדוחף אותה. על רצפה מחוספסת היא נעצרת מהר, ומה שעוצר אותה הוא [[term:friction|החיכוך]], כוח.",
    },
    {
      en: "Inertia is not a force itself. When a bus brakes and you move forward against your seat belt, nothing throws you. Your body keeps the speed that it had, the bus loses its own, and the belt is the force that slows you down.",
      he: "האינרציה עצמה איננה כוח. כשאוטובוס בולם ואתם נעים קדימה אל חגורת הבטיחות, שום דבר לא זורק אתכם. הגוף שלכם שומר על המהירות שהייתה לו, האוטובוס מאבד את שלו, והחגורה היא הכוח שמאט אתכם.",
    },
    {
      scene: "FirstLawScene",
      caption: {
        en: "The less friction, the further one push carries. A block leaves with 3.2 m/s and only friction slows it. Halve the friction and it goes twice as far; take the friction away and it does not stop.",
        he: "ככל שהחיכוך קטן יותר, דחיפה אחת מגיעה רחוק יותר. גוש יוצא במהירות של ⁦3.2 m/s⁩, ורק החיכוך מאט אותו. הקטינו את החיכוך לחצי, והוא מגיע רחוק פי שניים; בטלו אותו, והגוש לא נעצר.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Galileo's two slopes", he: "שני המדרונות של גלילאו" },
      blocks: [
        {
          en: "No experiment can show a body that moves for ever. In the *Two New Sciences* of 1638 [[person:galileo-galilei|Galileo]] argued his way there. A ball that rolls down one slope and up another gains speed on the way down and loses it on the way up. If nothing hinders it, it climbs back to the height from which it started, whatever the angle of the second slope.",
          he: "שום ניסוי לא יכול להראות גוף שנע לנצח. ב*שני מדעים חדשים* מ־1638 הגיע [[person:galileo-galilei|גלילאו]] למסקנה הזאת בטיעון. כדור שמתגלגל במורד מדרון אחד ובמעלה מדרון שני צובר מהירות בירידה ומאבד אותה בעלייה. אם שום דבר לא מפריע לו, הוא עולה בחזרה לגובה שממנו יצא, תהיה זווית המדרון השני אשר תהיה.",
        },
        {
          scene: "TwoSlopesScene",
          caption: {
            en: "Lower the second slope and the ball rolls further. It always climbs to its starting height, so a gentler slope means a longer way. On a level track it can never reach that height, and it never slows down.",
            he: "הנמיכו את המדרון השני, והכדור יתגלגל רחוק יותר. הוא תמיד עולה לגובה ההתחלתי, ולכן מדרון מתון יותר פירושו דרך ארוכה יותר. על מסילה אופקית הוא לא יכול להגיע לגובה הזה אף פעם, והוא לא מאט אף פעם.",
          },
        },
        {
          en: "Now lower the second slope. The ball needs a longer way to regain its height, and its speed falls more slowly. Lower it until it is level: there is no climb, so there is nothing to slow the ball, and by the same rule it rolls on without end. Galileo wrote that motion along a horizontal plane is perpetual.",
          he: "עכשיו הנמיכו את המדרון השני. הכדור צריך דרך ארוכה יותר כדי לחזור לגובה שלו, והמהירות שלו יורדת לאט יותר. הנמיכו אותו עד שיהיה אופקי: אין עלייה, ולכן אין מה שיאט את הכדור, ולפי אותו כלל הוא מתגלגל בלי סוף. גלילאו כתב שתנועה לאורך מישור אופקי היא נצחית.",
        },
        {
          en: "His version was not yet the modern one. By a horizontal surface he meant one that is everywhere equally far from the centre of the Earth, so his endless motion would run around the globe. [[person:rene-descartes|René Descartes]] said in 1644 that a body left to itself tends to move along a *straight* line, and [[person:isaac-newton|Newton]] made this his first law.",
          he: "הגרסה שלו עדיין לא הייתה זו של היום. במישור אופקי הוא התכוון למשטח שכל נקודה בו נמצאת באותו מרחק ממרכז כדור הארץ, ולכן התנועה האינסופית שלו הייתה מקיפה את הגלובוס. [[person:rene-descartes|רנה דקארט]] אמר ב־1644 שגוף שמניחים לו לנפשו נוטה לנוע בקו *ישר*, ו[[person:isaac-newton|ניוטון]] עשה מזה את החוק הראשון שלו.",
        },
      ],
    },
    {
      title: { en: "Inertia in everyday life", he: "אינרציה בחיי היומיום" },
      blocks: [
        {
          en: "Coffee spills backwards over the rim when you set off with a full cup, because the cup moves and the liquid stays behind for a moment. Ketchup leaves the bottle when a fast bottle stops suddenly. A hammer head sits tighter on its handle after the end of the handle is struck on the floor: the handle stops and the heavy head keeps going.",
          he: "כשיוצאים לדרך עם ספל מלא, הקפה נשפך לאחור מעבר לשפה, כי הספל זז והנוזל נשאר לרגע מאחור. קטשופ יוצא מהבקבוק כשהבקבוק נע מהר ונעצר בבת אחת. ראש של פטיש מתהדק על הידית אחרי שמכים בקצה שלה על הרצפה: הידית נעצרת, והראש הכבד ממשיך.",
        },
        {
          en: "In a bend a car turns, and your body tends to go straight on. The door or the seat then pushes you towards the inside of the bend. It feels like a push outwards, but from the road one sees only a body trying to keep its line. That feeling has a name, the [[term:centrifugal-force|centrifugal force]], and it exists only for someone who describes the motion from inside the car.",
          he: "בעיקול המכונית פונה, והגוף שלכם נוטה להמשיך ישר. הדלת או המושב דוחפים אתכם אז אל פנים העיקול. מרגישים את זה כדחיפה החוצה, אבל מהכביש רואים רק גוף שמנסה לשמור על הקו שלו. להרגשה הזאת יש שם, [[term:centrifugal-force|הכוח הצנטריפוגלי]], והוא קיים רק למי שמתאר את התנועה מתוך המכונית.",
        },
      ],
    },
    {
      title: { en: "Mass, speed and rotation", he: "מסה, מהירות וסיבוב" },
      blocks: [
        {
          en: "Inertia depends on mass and on nothing else. A fast ball does not have more inertia than the same ball at rest. It is harder to *stop*, because it has more [[term:momentum|momentum]], but the same force changes its velocity by the same amount in every second.",
          he: "האינרציה תלויה במסה ובשום דבר אחר. לכדור מהיר אין יותר אינרציה מאשר לאותו כדור במנוחה. קשה יותר *לעצור* אותו, כי יש לו יותר [[term:momentum|תנע]], אבל אותו כוח משנה את המהירות שלו באותה מידה בכל שנייה.",
        },
        {
          en: "A spinning body resists a change of its spin in a similar way. There not only the mass counts but also how far it lies from the axis, and the measure is the [[term:moment-of-inertia|moment of inertia]]. A long pole has a large one, and that is why it helps a tightrope walker: it turns only slowly when they start to tip.",
          he: "גם גוף מסתובב מתנגד לשינוי בסיבוב שלו, באופן דומה. שם חשובה לא רק המסה אלא גם המרחק שלה מהציר, והמידה היא [[term:moment-of-inertia|מומנט ההתמד]]. למוט ארוך יש מומנט התמד גדול, ולכן הוא עוזר למהלך על חבל: כשהוא מתחיל לנטות, המוט מסתובב רק לאט.",
        },
        {
          en: "A frame of reference in which free bodies really do keep their velocity is called an [[term:inertial-frame|inertial frame]]. In a braking bus loose objects start to roll without any force on them. The bus is not an inertial frame while it brakes; the road is one to a good approximation.",
          he: "מערכת ייחוס שבה גופים חופשיים אכן שומרים על המהירות שלהם נקראת [[term:inertial-frame|מערכת ייחוס אינרציאלית]]. באוטובוס שבולם חפצים חופשיים מתחילים להתגלגל בלי שום כוח. האוטובוס איננו מערכת אינרציאלית בזמן הבלימה; הכביש הוא מערכת כזאת, בקירוב טוב.",
        },
        {
          en: "Why bodies have inertia at all is not explained by Newton's mechanics. [[person:ernst-mach|Ernst Mach]] pointed out in 1883 that the law of inertia, as it is used in practice, takes the distant stars as its background. Whether the rest of the universe has a part in causing inertia is still discussed.",
          he: "למה בכלל יש לגופים אינרציה, המכניקה של ניוטון לא מסבירה. [[person:ernst-mach|ארנסט מאך]] הצביע ב־1883 על כך שבשימוש המעשי, חוק האינרציה לוקח את הכוכבים הרחוקים כרקע. השאלה אם לשאר היקום יש חלק ביצירת האינרציה עדיין נידונה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\sum \\mathbf F = 0 \\iff \\mathbf v = \\text{const}",
      text: {
        en: "The law of inertia, Newton's first law: with no net force the velocity v keeps its size and its direction. It holds in an inertial frame.",
        he: "חוק האינרציה, החוק הראשון של ניוטון: כשהכוח השקול הוא אפס, המהירות v שומרת על גודלה ועל כיוונה. הוא נכון במערכת ייחוס אינרציאלית.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "\\mathbf a = \\frac{\\sum \\mathbf F}{m}",
      text: {
        en: "Mass as the measure of inertia: the larger m is, the smaller the acceleration that a given net force causes.",
        he: "המסה כמידה של האינרציה: ככל ש־m גדולה יותר, התאוצה שכוח שקול נתון גורם קטנה יותר.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "d = \\frac{h}{\\sin\\beta}",
      text: {
        en: "How far a ball travels up a second slope of angle β when it starts at the height h and nothing is lost. As β goes to zero, d grows without limit.",
        he: "כמה רחוק כדור עולה במדרון שני בזווית β, כשהוא מתחיל בגובה h ושום דבר לא הולך לאיבוד. כש־β שואפת לאפס, d גדל בלי גבול.",
      },
    },
  ],
  table: {
    title: { en: "The force it takes to change a motion", he: "הכוח שדרוש כדי לשנות תנועה" },
    intro: {
      en: "The net force that brings a body from rest to 10 m/s (36 km/h) in 10 seconds, and just as well the force that stops it again in the same time. The masses are round, typical values.",
      he: "הכוח השקול שמביא גוף ממנוחה ל־⁦10 m/s (36 km/h)⁩ ב־10 שניות, ובאותה מידה גם הכוח שעוצר אותו שוב באותו זמן. המסות הן ערכים אופייניים ומעוגלים.",
    },
    header: [
      { en: "Body", he: "גוף" },
      { en: "Mass", he: "מסה" },
      { en: "Net force", he: "כוח שקול" },
    ],
    rows: [
      [{ en: "Full shopping trolley", he: "עגלת קניות מלאה" }, "50 kg", "50 N"],
      [{ en: "Cyclist with bicycle", he: "רוכב עם האופניים" }, "80 kg", "80 N"],
      [{ en: "Car", he: "מכונית" }, "1500 kg", "1500 N"],
      [{ en: "Loaded lorry", he: "משאית עמוסה" }, "40,000 kg", "40,000 N"],
      [{ en: "Passenger train", he: "רכבת נוסעים" }, "400,000 kg", "400,000 N"],
      [{ en: "Large cargo ship", he: "ספינת משא גדולה" }, "200,000,000 kg", "200,000,000 N"],
    ],
  },
  timeline: [
    {
      year: "1613",
      title: { en: "Isaac Beeckman", he: "איזק בקמן" },
      text: {
        en: "The Dutch scholar holds that a body once set in motion keeps moving if nothing prevents it. He allows this for motion in a circle too.",
        he: "המלומד ההולנדי סבור שגוף שהונע פעם ממשיך לנוע אם שום דבר לא מונע זאת. לדעתו זה נכון גם לתנועה במעגל.",
      },
    },
    {
      year: "1621",
      title: { en: "The word", he: "המילה" },
      text: {
        en: "[[person:johannes-kepler|Johannes Kepler]] uses *inertia*, Latin for idleness, in his textbook of astronomy, printed in parts up to 1621. He means that matter resists being moved and tends to rest, which is not the modern sense.",
        he: "[[person:johannes-kepler|יוהנס קפלר]] משתמש במילה *inertia*, בלטינית עצלות, בספר לימוד באסטרונומיה שנדפס בחלקים עד 1621. הוא מתכוון שהחומר מתנגד להנעה ונוטה למנוחה, וזו לא המשמעות של היום.",
      },
    },
    {
      year: "1638",
      title: { en: "The level plane", he: "המישור האופקי" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] describes balls on two slopes and concludes that motion along a horizontal plane is uniform and perpetual.",
        he: "[[person:galileo-galilei|גלילאו]] מתאר כדורים על שני מדרונות, ומסיק שתנועה לאורך מישור אופקי היא אחידה ונצחית.",
      },
    },
    {
      year: "1644",
      title: { en: "In a straight line", he: "בקו ישר" },
      text: {
        en: "In his *Principles of Philosophy* [[person:rene-descartes|Descartes]] states two laws: each thing remains in its state, and every motion by itself runs along a straight line.",
        he: "ב*עקרונות הפילוסופיה* [[person:rene-descartes|דקארט]] מנסח שני חוקים: כל דבר נשאר במצבו, וכל תנועה, כשהיא לעצמה, נמשכת בקו ישר.",
      },
    },
    {
      year: "1687",
      title: { en: "The first law", he: "החוק הראשון" },
      text: {
        en: "[[person:isaac-newton|Newton]] calls the power of matter to resist change *vis inertiae*, says that it is proportional to the mass, and makes the persistence of rest and uniform motion his first law.",
        he: "[[person:isaac-newton|ניוטון]] קורא לכוח של החומר להתנגד לשינוי *vis inertiae*, אומר שהוא פרופורציוני למסה, ועושה את ההתמדה במנוחה ובתנועה אחידה לחוק הראשון שלו.",
      },
    },
    {
      year: "1885",
      title: { en: "Inertia needs a frame", he: "לאינרציה דרושה מערכת ייחוס" },
      text: {
        en: "Ludwig Lange introduces the *inertial system*: a frame in which free bodies move in straight lines. It gives the first law a meaning without absolute space.",
        he: "לודוויג לנגה מציג את *המערכת האינרציאלית*: מערכת ייחוס שבה גופים חופשיים נעים בקווים ישרים. היא נותנת לחוק הראשון משמעות בלי מרחב מוחלט.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is inertia a force?", he: "האם אינרציה היא כוח?" },
      answer: {
        en: "No. A force acts between two bodies and changes a motion. Inertia is a property of one body, and it is what the force has to work against. In a drawing of the forces on a body there is no arrow for inertia.",
        he: "לא. כוח פועל בין שני גופים ומשנה תנועה. אינרציה היא תכונה של גוף אחד, ומולה הכוח צריך לעבוד. בציור של הכוחות על גוף אין חץ לאינרציה.",
      },
    },
    {
      question: { en: "What is the difference between inertia and momentum?", he: "מה ההבדל בין אינרציה לתנע?" },
      answer: {
        en: "Inertia depends only on the mass and is there at rest too. [[term:momentum|Momentum]] is mass times velocity, so a body at rest has none. A parked lorry has much inertia and no momentum.",
        he: "האינרציה תלויה רק במסה, והיא קיימת גם במנוחה. [[term:momentum|תנע]] הוא מסה כפול מהירות, ולכן לגוף במנוחה אין תנע. למשאית חונה יש הרבה אינרציה ואין תנע.",
      },
    },
    {
      question: { en: "What are the three types of inertia?", he: "מהם שלושת סוגי האינרציה?" },
      answer: {
        en: "School books often list inertia of rest, of motion and of direction. They are one and the same thing: a body keeps its velocity, which may be zero and which has a direction.",
        he: "בספרי לימוד מונים לעתים קרובות אינרציה של מנוחה, של תנועה ושל כיוון. כולן אותו דבר: גוף שומר על המהירות שלו, שיכולה להיות אפס ושיש לה כיוון.",
      },
    },
    {
      question: { en: "Does inertia exist in space?", he: "האם יש אינרציה בחלל?" },
      answer: {
        en: "Yes, and it is easier to see there. A probe far from any planet coasts for years with its engine off. An astronaut has to push to start a floating crate, and push again to stop it.",
        he: "כן, ושם קל יותר לראות אותה. גשושית הרחק מכל כוכב לכת ממשיכה לנוע שנים במנוע כבוי. אסטרונאוט צריך לדחוף ארגז מרחף כדי להניע אותו, ולדחוף שוב כדי לעצור אותו.",
      },
    },
  ],
  related: ["mass", "newtons-laws-of-motion", "inertial-frame", "momentum", "moment-of-inertia", "force", "friction", "centrifugal-force"],
  links: [
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_160to243.html",
      label: { en: "Galileo, Two New Sciences, Third Day: the two slopes", he: "״שני מדעים חדשים״ של גלילאו, היום השלישי: שני המדרונות" },
      publisher: "University of Virginia",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_244to279.html",
      label: { en: "Galileo, Two New Sciences, Fourth Day: the level plane", he: "״שני מדעים חדשים״ של גלילאו, היום הרביעי: המישור האופקי" },
      publisher: "University of Virginia",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Definitions",
      label: { en: "Newton's Principia, Definition III, in Motte's translation", he: "״פרינקיפיה״ של ניוטון, הגדרה ⁦III⁩, בתרגומו של מוט" },
      publisher: "Wikisource",
    },
    {
      url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/beeckman-isaac",
      label: { en: "Isaac Beeckman and his principle of inertia of 1613", he: "איזק בקמן ועקרון האינרציה שלו מ־1613" },
      publisher: "Complete Dictionary of Scientific Biography",
    },
    {
      url: "https://plato.stanford.edu/entries/descartes-physics/",
      label: { en: "Descartes' physics and his laws of nature", he: "הפיזיקה של דקארט וחוקי הטבע שלו" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://plato.stanford.edu/entries/spacetime-iframes/",
      label: { en: "Inertial frames: Neumann, Mach and Lange", he: "מערכות אינרציאליות: נוימן, מאך ולנגה" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikipedia.org/wiki/Inertia",
      label: { en: "Inertia: Kepler and the history of the word", he: "אינרציה: קפלר והיסטוריה של המילה" },
      publisher: "Wikipedia",
    },
  ],
};
