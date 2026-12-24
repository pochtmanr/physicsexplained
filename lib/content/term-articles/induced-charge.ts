import type { TermArticle } from "./types";

export const inducedCharge: TermArticle = {
  seo: {
    title: { en: "What Is Induced Charge? Charging by Induction, Step by Step", he: "מהו מטען מושרה? טעינה בהשראה, צעד אחר צעד" },
    description: {
      en: "Induced charge gathers on a conductor when another charge is near. How to charge a metal ball by induction, and why a neutral object is attracted.",
      he: "מטען מושרה מצטבר על מוליך כשמטען אחר נמצא בקרבתו. איך טוענים כדור מתכת בהשראה, ולמה גוף טעון מושך גם גוף ניטרלי.",
    },
  },
  definition: [
    {
      en: "Induced charge is electric charge that collects on parts of a [[term:electrical-conductor|conductor]] because another charge is nearby. Nothing has to touch. The outside charge pulls or pushes the free electrons in the metal, and they shift until the [[term:electric-field|field]] inside the metal is zero.",
      he: "מטען מושרה הוא מטען חשמלי שמצטבר על חלקים של [[term:electrical-conductor|מוליך]] כי מטען אחר נמצא בקרבת מקום. אין צורך במגע. המטען החיצוני מושך או דוחה את האלקטרונים החופשיים שבמתכת, והם זזים עד [[term:electric-field|שהשדה]] בתוך המתכת הוא אפס.",
    },
    {
      en: "The side facing the outside charge takes on the opposite sign, and the far side the same sign. If the piece of metal is insulated, the two amounts are equal and its total stays zero. If it is connected to the ground, charge can come or go, and the piece ends up with a net charge.",
      he: "הצד שפונה אל המטען החיצוני מקבל את הסימן ההפוך, והצד הרחוק את אותו סימן. אם גוש המתכת מבודד, שתי הכמויות שוות והסכום נשאר אפס. אם הוא מחובר לאדמה, מטען יכול להגיע או לעזוב, ובסוף יש לגוש מטען נטו.",
    },
    {
      en: "This gives a way to charge a metal object without touching it with anything charged. It is called *charging by induction*. The figure goes through it one step at a time.",
      he: "כך אפשר לטעון גוף מתכת בלי לגעת בו בשום דבר טעון. לזה קוראים *טעינה בהשראה*. האיור עובר על התהליך צעד אחר צעד.",
    },
    {
      scene: "InductionStepsScene",
      caption: {
        en: "Charging a metal ball by induction, in five steps. Bring a negative rod near, join the ball to the ground, take the wire off, then take the rod away. The ball keeps a positive charge. If the rod goes away before the wire, it keeps nothing.",
        he: "טעינה של כדור מתכת בהשראה, בחמישה צעדים. קרבו מוט שלילי, חברו את הכדור לאדמה, נתקו את התיל, ואז הרחיקו את המוט. הכדור נשאר עם מטען חיובי. אם המוט מתרחק לפני שמנתקים את התיל, לא נשאר עליו דבר.",
      },
    },
    {
      en: "The effect is also called *electrostatic induction*. It is not the same as [[term:electromagnetic-induction|electromagnetic induction]], in which a changing magnetic field drives a current.",
      he: "לתופעה קוראים גם *השראה אלקטרוסטטית*. היא שונה מ[[term:electromagnetic-induction|השראה אלקטרומגנטית]], שבה שדה מגנטי משתנה מניע זרם.",
    },
  ],
  sections: [
    {
      title: { en: "How do you charge something by induction?", he: "איך טוענים גוף בהשראה?" },
      blocks: [
        {
          en: "Take a metal ball on an insulating stand and a plastic rod that has been rubbed with wool and carries a negative charge.",
          he: "קחו כדור מתכת על מעמד מבודד, ומוט פלסטיק ששופשף בצמר ונושא מטען שלילי.",
        },
        { en: "**Bring the rod near.** It pushes electrons in the ball to the far side. The near side is left positive. The ball as a whole is still neutral.", he: "**קרבו את המוט.** הוא דוחה אלקטרונים בכדור אל הצד הרחוק. הצד הקרוב נשאר חיובי. הכדור כולו עדיין ניטרלי." },
        { en: "**Join the ball to the ground**, with a wire or a finger. The electrons can now get further from the rod by leaving the ball, and some of them do.", he: "**חברו את הכדור לאדמה**, בתיל או באצבע. עכשיו האלקטרונים יכולים להתרחק מהמוט עוד יותר אם יעזבו את הכדור, וחלקם עושים זאת." },
        { en: "**Take the wire away**, with the rod still in place. The electrons that left cannot come back.", he: "**נתקו את התיל** כשהמוט עדיין במקומו. האלקטרונים שעזבו לא יכולים לחזור." },
        { en: "**Take the rod away.** The ball is short of electrons, so it is positive, and its charge spreads evenly over it.", he: "**הרחיקו את המוט.** לכדור חסרים אלקטרונים, ולכן הוא חיובי, והמטען שלו מתפזר עליו באופן שווה." },
        {
          en: "The ball ends with the *opposite* sign to the rod. Charging by contact would have given it the same sign. The rod loses nothing, so it can be used again and again. The energy comes from your hand, which has to pull the negative rod away from the positive ball.",
          he: "בסוף לכדור יש סימן *הפוך* מזה של המוט. טעינה במגע הייתה נותנת לו את אותו סימן. המוט לא מאבד דבר, ולכן אפשר להשתמש בו שוב ושוב. האנרגיה באה מהיד, שצריכה להרחיק את המוט השלילי מהכדור החיובי.",
        },
        {
          en: "The order matters. If the rod goes before the wire, the electrons simply run back up the wire, and the ball ends neutral. Nor does it matter which side of the ball the wire touches. The whole ball is at one [[term:equipotential|potential]], so electrons leave it just as well from the near side.",
          he: "הסדר חשוב. אם המוט מתרחק לפני שהתיל מנותק, האלקטרונים פשוט חוזרים בתיל, והכדור נשאר ניטרלי. לעומת זאת, לא משנה באיזה צד של הכדור נוגע התיל. לכל הכדור יש [[term:equipotential|פוטנציאל]] אחד, ולכן אלקטרונים עוזבים אותו באותה קלות גם מהצד הקרוב.",
        },
      ],
    },
    {
      title: { en: "Why does a charged object attract a neutral one?", he: "למה גוף טעון מושך גוף ניטרלי?" },
      blocks: [
        {
          en: "The two induced charges are equal, but they are not equally far away. The opposite charge is on the near side and is pulled. The like charge is on the far side and is pushed. By [[/electromagnetism/coulombs-law|Coulomb's law]] the force is weaker over the longer distance, so the pull wins.",
          he: "שני המטענים המושרים שווים, אבל המרחקים שלהם מהגוף הטעון אינם שווים. המטען ההפוך נמצא בצד הקרוב, והוא נמשך. המטען בעל אותו סימן נמצא בצד הרחוק, והוא נדחה. לפי [[/electromagnetism/coulombs-law|חוק קולון]] הכוח חלש יותר במרחק הגדול, ולכן המשיכה מנצחת.",
        },
        {
          scene: "NeutralPullScene",
          caption: {
            en: "A charged rod pulls a neutral metal ball, but only from close by. The graph gives the force against distance for three cases. Connecting the ball to the ground strengthens the pull. A ball charged like the rod is pushed when it is far and pulled when it is near.",
            he: "מוט טעון מושך כדור מתכת ניטרלי, אבל רק מקרוב. הגרף מראה את הכוח לפי המרחק בשלושה מקרים. חיבור הכדור לאדמה מחזק את המשיכה. כדור שטעון באותו סימן כמו המוט נדחה כשהוא רחוק ונמשך כשהוא קרוב.",
          },
        },
        {
          en: "The third case surprises people. Two bodies with charge of the same sign can attract, if one of them is a conductor with much less charge and they are close enough. So attraction does not prove that two objects have opposite charges. Repulsion is the safer test: it shows that both are charged.",
          he: "המקרה השלישי מפתיע. שני גופים עם מטען מאותו סימן יכולים להימשך זה לזה, אם אחד מהם הוא מוליך עם מטען קטן בהרבה והם קרובים מספיק. לכן משיכה לא מוכיחה שהמטענים הפוכים. דחייה היא מבחן אמין יותר: היא מראה ששני הגופים טעונים.",
        },
        {
          en: "Paper, dust and hair are pulled as well, although they are insulators. Their electrons cannot travel through the material, but in every molecule the charge shifts a tiny distance. This is [[term:polarization|polarization]], and it gives the same pull from the near side.",
          he: "גם נייר, אבק ושיער נמשכים, אף שהם מבודדים. האלקטרונים שלהם לא יכולים לנדוד בחומר, אבל בכל מולקולה המטען זז מרחק זעיר. זהו [[term:polarization|קיטוב]], וגם הוא גורם למשיכה חזקה יותר בצד הקרוב.",
        },
      ],
    },
    {
      title: { en: "How much charge is induced?", he: "כמה מטען מושרה?" },
      blocks: [
        {
          en: "It depends on the shape. A charge $Q$ in front of a very large grounded sheet of metal draws exactly $-Q$ onto it. A grounded ball gets less: $-QR/a$, where $R$ is its radius and $a$ the distance of the charge from its centre. At $a = 2R$ that is half of $Q$.",
          he: "זה תלוי בצורה. מטען $Q$ מול לוח מתכת מוארק וגדול מאוד מושך אליו בדיוק $-Q$. כדור מוארק מקבל פחות: $-QR/a$, כאשר $R$ הוא הרדיוס שלו ו־$a$ המרחק של המטען מהמרכז שלו. כש־$a = 2R$, זה חצי מ־$Q$.",
        },
        {
          en: "A charge that is completely enclosed by metal induces its full amount. If it hangs in a hollow conductor, $-Q$ gathers on the inner wall. When the conductor is insulated and neutral, $+Q$ is left on the outer surface. [[/electromagnetism/gauss-law|Gauss's law]] gives this for a hollow of any shape.",
          he: "מטען שמתכת סוגרת עליו מכל הצדדים משרה את מלוא הכמות שלו. אם הוא תלוי בתוך מוליך חלול, $-Q$ מצטבר על הדופן הפנימית. כשהמוליך מבודד וניטרלי, $+Q$ נשאר על הדופן החיצונית. [[/electromagnetism/gauss-law|חוק גאוס]] נותן זאת לחלל בכל צורה.",
        },
        {
          en: "How the charge is spread is harder to find. The [[term:image-charge|image charge]] solves it for a flat sheet and for a ball, and the [[/electromagnetism/method-of-images|topic on the method of images]] works out both.",
          he: "קשה יותר למצוא איך המטען מתפזר. [[term:image-charge|מטען הדמות]] פותר זאת ללוח שטוח ולכדור, ו[[/electromagnetism/method-of-images|הנושא על שיטת הדמויות]] מחשב את שני המקרים.",
        },
      ],
    },
    {
      title: { en: "Where is it used?", he: "איפה משתמשים בו?" },
      blocks: [
        {
          en: "In a [[term:capacitor|capacitor]], where the charge on one plate holds the opposite charge on the other. In the [[term:faraday-cage|Faraday cage]], where the induced charge on the walls cancels the outside field. In capacitive touch screens, where a finger near the glass changes the charge that a grid of thin conductors can hold.",
          he: "ב[[term:capacitor|קבל]], שבו המטען על לוח אחד מחזיק את המטען ההפוך על הלוח השני. ב[[term:faraday-cage|כלוב פאראדיי]], שבו המטען המושרה על הדפנות מבטל את השדה מבחוץ. במסכי מגע קיבוליים, שבהם אצבע ליד הזכוכית משנה את כמות המטען שרשת של מוליכים דקים יכולה להחזיק.",
        },
        {
          en: "Influence machines, such as the Wimshurst machine, charge by induction over and over as their discs turn, and reach high voltages with no rubbing at all. Lord Kelvin's water dropper does it with nothing but falling drops and two metal rings.",
          he: "מכונות השראה, כמו מכונת וימסהרסט, טוענות בהשראה פעם אחר פעם כשהדיסקות שלהן מסתובבות, ומגיעות למתח גבוה בלי שום שפשוף. מטפטף המים של לורד קלווין עושה זאת רק בעזרת טיפות נופלות ושתי טבעות מתכת.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "q_{\\text{near}} + q_{\\text{far}} = 0",
      text: { en: "On an insulated, neutral conductor induction only moves charge about. The total stays zero.", he: "במוליך מבודד וניטרלי ההשראה רק מזיזה מטען ממקום למקום. הסכום נשאר אפס." },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
    {
      tex: "q = -\\,Q\\,\\frac{R}{a}",
      text: {
        en: "Total charge that a point charge Q draws from the ground onto a ball of radius R whose centre is a distance a away. The ball alone must be near; other conductors change the result.",
        he: "המטען הכולל שמטען נקודתי Q מושך מהאדמה אל כדור ברדיוס R שמרכזו במרחק a ממנו. זה נכון רק כשאין בסביבה מוליכים אחרים; הם משנים את התוצאה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    },
    {
      tex: "\\sigma = \\varepsilon_0\\,E",
      text: {
        en: "Induced charge per square metre at a point on the surface, with E the outward field just outside it. The field meets the metal at right angles. Where it points into the metal, E and σ are negative.",
        he: "המטען המושרה למטר רבוע בנקודה על פני השטח, כאשר E הוא השדה כלפי חוץ ממש מחוץ לה. השדה פוגש את המתכת בזווית ישרה. במקום שבו הוא פונה אל תוך המתכת, E ו־σ שליליים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
    {
      tex: "q_{\\text{inner wall}} = -\\,Q",
      text: {
        en: "Charge on the wall of a hollow in a conductor when a charge Q hangs inside it. It holds for a hollow of any shape and wherever the charge hangs.",
        he: "המטען על דופן של חלל בתוך מוליך, כשבחלל תלוי מטען Q. זה נכון לחלל בכל צורה ולכל מקום שבו המטען תלוי.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
  ],
  table: {
    title: { en: "Three ways to charge an object", he: "שלוש דרכים לטעון גוף" },
    intro: { en: "All three move electrons from one body to another. None of them makes charge.", he: "בשלושתן אלקטרונים עוברים מגוף אחד לאחר. אף אחת מהן לא יוצרת מטען." },
    header: [
      { en: "Method", he: "שיטה" },
      { en: "What is done", he: "מה עושים" },
      { en: "Sign of the new charge", he: "הסימן של המטען החדש" },
      { en: "Works on", he: "למה זה מתאים" },
    ],
    rows: [
      [
        { en: "Rubbing", he: "שפשוף" }, { en: "Two different materials are rubbed together.", he: "משפשפים זה בזה שני חומרים שונים." },
        { en: "The two get opposite signs", he: "השניים מקבלים סימנים הפוכים" }, { en: "Insulators, and metals on an insulating handle", he: "מבודדים, ומתכות עם ידית מבודדת" },
      ],
      [
        { en: "Contact", he: "מגע" }, { en: "A charged body touches another.", he: "גוף טעון נוגע בגוף אחר." },
        { en: "Same as the charged body", he: "כמו של הגוף הטעון" }, { en: "Best with conductors", he: "בעיקר מוליכים" },
      ],
      [
        { en: "Induction", he: "השראה" }, { en: "A charged body is held near while the object is joined to the ground for a moment.", he: "מחזיקים גוף טעון קרוב, ולרגע מחברים את הגוף השני לאדמה." },
        { en: "Opposite to the charged body", he: "הפוך מזה של הגוף הטעון" }, { en: "Conductors only", he: "מוליכים בלבד" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "1729–1732", he: "1729–1732" },
      title: { en: "Attraction passed on without contact", he: "משיכה שעוברת בלי מגע" },
      text: {
        en: "Stephen Gray in England finds that electricity passes along a line of thread. Later he hangs a boy on silk cords and holds a rubbed tube near his feet without touching them. The boy's hands and face attract scraps of paper. The Royal Society gives him its medal for this in 1732.",
        he: "סטיבן גריי באנגליה מגלה שהחשמל עובר לאורך חוט. אחר כך הוא תולה ילד על חבלי משי ומחזיק צינור משופשף ליד כפות רגליו, בלי לגעת בהן. הידיים והפנים של הילד מושכות פיסות נייר. על כך מעניקה לו החברה המלכותית את המדליה שלה ב־1732.",
      },
    },
    {
      year: "1753",
      title: { en: "Canton describes induction", he: "קנטון מתאר את ההשראה" },
      text: {
        en: "John Canton, a school teacher in London, reports to the Royal Society that a charged body produces charge on an insulated body near it. If that body is touched, it is left with the opposite sign.",
        he: "ג׳ון קנטון, מורה בבית ספר בלונדון, מדווח לחברה המלכותית שגוף טעון מעורר מטען בגוף מבודד שלידו. אם נוגעים בגוף הזה, הוא נשאר עם הסימן ההפוך.",
      },
    },
    {
      year: "1762",
      title: { en: "Wilcke's plates", he: "הלוחות של וילקה" },
      text: {
        en: "The Swedish physicist Johan Carl Wilcke publishes experiments in which a charged metal plate below a sheet of glass acts on another plate above it. In the same year he makes the first electrophorus, a device that gives charge by induction again and again.",
        he: "הפיזיקאי השוודי יוהאן קרל וילקה מפרסם ניסויים שבהם לוח מתכת טעון מתחת ללוח זכוכית משפיע על לוח אחר שמעליו. באותה שנה הוא בונה את האלקטרופור הראשון, מכשיר שנותן מטען בהשראה שוב ושוב.",
      },
    },
    {
      year: "1775",
      title: { en: "Volta's electrophorus", he: "האלקטרופור של וולטה" },
      text: {
        en: "[[person:alessandro-volta|Alessandro Volta]] improves the device and makes it widely known as the *elettroforo perpetuo*: one rubbed cake of resin charges a metal plate as many times as you like.",
        he: "[[person:alessandro-volta|אלסנדרו וולטה]] משפר את המכשיר ומפרסם אותו ברבים בשם *elettroforo perpetuo*: עוגת שרף ששופשפה פעם אחת טוענת לוח מתכת כמה פעמים שרוצים.",
      },
    },
    {
      year: "1843",
      title: { en: "The ice-pail experiment", he: "ניסוי דלי הקרח" },
      text: {
        en: "[[person:michael-faraday|Michael Faraday]] lowers a charged brass ball into a pewter ice pail. He finds that the charge induced on the pail is exactly equal to the charge on the ball, wherever in the pail the ball hangs.",
        he: "[[person:michael-faraday|מייקל פאראדיי]] מוריד כדור פליז טעון לתוך דלי קרח מפיוטר. הוא מוצא שהמטען המושרה על הדלי שווה בדיוק למטען שעל הכדור, בכל מקום בדלי שבו הכדור תלוי.",
      },
    },
    {
      year: "1867",
      title: { en: "Voltage from falling water", he: "מתח ממים נופלים" },
      text: {
        en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], builds a machine in which drops of water, charged by induction as they fall through metal rings, build up a high voltage.",
        he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], בונה מכונה שבה טיפות מים נטענות בהשראה כשהן נופלות דרך טבעות מתכת, וצוברות מתח גבוה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Does induction create charge?", he: "האם השראה יוצרת מטען?" },
      answer: {
        en: "No. It only moves electrons that were there already. The total of ball, rod and ground is the same before and after.",
        he: "לא. היא רק מזיזה אלקטרונים שכבר היו שם. סכום המטענים של הכדור, המוט והאדמה זהה לפני ואחרי.",
      },
    },
    {
      question: { en: "Do the protons move too?", he: "האם גם הפרוטונים זזים?" },
      answer: {
        en: "Not in a metal. A positive side is a place that electrons have left. In a liquid, such as salt water, charged atoms of both signs do move.",
        he: "במתכת לא. צד חיובי הוא מקום שאלקטרונים עזבו. בנוזל, כמו מי מלח, אטומים טעונים משני הסימנים כן נעים.",
      },
    },
    {
      question: { en: "Can an insulator be charged by induction?", he: "אפשר לטעון מבודד בהשראה?" },
      answer: {
        en: "Not in this way. Its electrons cannot flow to the ground through it. The charge in its molecules shifts a little and comes back when the outside charge leaves.",
        he: "לא בדרך הזאת. האלקטרונים שלו לא יכולים לזרום דרכו לאדמה. המטען במולקולות שלו זז מעט, וחוזר למקומו כשהמטען החיצוני מתרחק.",
      },
    },
    {
      question: { en: "Why does a charged comb pick up paper and then sometimes throw it off?", he: "למה מסרק טעון מרים נייר, ולפעמים אחר כך מעיף אותו?" },
      answer: {
        en: "The neutral paper is pulled at first. When it touches the comb it can slowly pick up some of the comb's charge. The two then have the same sign and repel.",
        he: "בהתחלה הנייר הניטרלי נמשך. כשהוא נוגע במסרק הוא יכול לקבל לאט חלק מהמטען שלו. אז לשניהם יש אותו סימן, והם דוחים זה את זה.",
      },
    },
  ],
  related: ["electrical-conductor", "electric-charge", "image-charge", "faraday-cage", "polarization", "capacitor", "charge-density", "gaussian-surface"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/5-2-conductors-insulators-and-charging-by-induction",
      label: { en: "Conductors, insulators and charging by induction", he: "מוליכים, מבודדים וטעינה בהשראה" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrostatic_induction",
      label: { en: "Electrostatic induction", he: "השראה אלקטרוסטטית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Electricity",
      label: { en: "Electricity, with the work of Canton and Wilcke", he: "חשמל, עם העבודות של קנטון ושל וילקה" },
      publisher: "Encyclopædia Britannica, 1911",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrophorus",
      label: { en: "The electrophorus of Wilcke and Volta", he: "האלקטרופור של וילקה ושל וולטה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://commons.princeton.edu/josephhenry/wp-content/uploads/sites/71/2023/06/Experimental_Researches_in_Electricity_2.pdf",
      label: { en: "Faraday, On Static Electrical Inductive Action, 1843 (volume 2, page 279)", he: "פאראדיי, על פעולת ההשראה החשמלית הסטטית, 1843 (כרך 2, עמוד 279)" },
      publisher: "Princeton University",
    },
    {
      url: "https://en.wikipedia.org/wiki/Wimshurst_machine",
      label: { en: "The Wimshurst machine", he: "מכונת וימסהרסט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kelvin_water_dropper",
      label: { en: "The Kelvin water dropper", he: "מטפטף המים של קלווין" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Touchscreen",
      label: { en: "How touch screens sense a finger", he: "איך מסכי מגע חשים אצבע" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Stephen_Gray_(scientist)",
      label: { en: "Stephen Gray's experiments", he: "הניסויים של סטיבן גריי" },
      publisher: "Wikipedia",
    },
  ],
};
