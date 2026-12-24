import type { TermArticle } from "./types";

export const vector: TermArticle = {
  seo: {
    title: { en: "Vector in Physics: Definition, Addition and Examples", he: "וקטור בפיזיקה: הגדרה, חיבור ודוגמאות" },
    description: {
      en: "A vector has a size and a direction, like a velocity or a force. See how vectors add, why 3 and 4 can make 5, and which quantities are not vectors.",
      he: "לווקטור יש גודל וכיוון, כמו למהירות או לכוח. ראו איך וקטורים מתחברים, למה 3 ועוד 4 יכולים לתת 5, ואילו גדלים אינם וקטורים.",
    },
  },
  definition: [
    {
      en: "A vector is a quantity that has a size and a direction. [[term:velocity|Velocity]], [[term:force|force]] and [[term:acceleration|acceleration]] are vectors. A quantity with a size only, such as [[term:mass|mass]], time or temperature, is called a scalar.",
      he: "וקטור הוא גודל שיש לו ערך וכיוון. [[term:velocity|מהירות]], [[term:force|כוח]] ו[[term:acceleration|תאוצה]] הם וקטורים. גודל שיש לו ערך בלבד, כמו [[term:mass|מסה]], זמן או טמפרטורה, נקרא סקלר.",
    },
    {
      en: "A vector is drawn as an arrow. Its length shows the size, and it points the way the quantity points. Where the arrow is drawn does not matter: two arrows of the same length and direction stand for the same vector.",
      he: "וקטור מציירים כחץ. האורך של החץ מראה את הגודל, והחץ פונה לכיוון של הווקטור. לא חשוב היכן מציירים אותו: שני חצים באותו אורך ובאותו כיוון הם אותו וקטור.",
    },
    {
      scene: "VectorAdditionScene",
      caption: {
        en: "Two vectors and the vector that replaces both. Drag the tip of either arrow. The sum is the diagonal of the parallelogram they form, and the numbers below give the parts and the length of each vector.",
        he: "שני וקטורים, והווקטור שבא במקום שניהם. גררו את הקצה של אחד החצים. הסכום הוא האלכסון של המקבילית שהם יוצרים, והמספרים שמתחת נותנים את הרכיבים ואת האורך של כל וקטור.",
      },
    },
    {
      en: "In print a vector is usually a bold letter, $\\mathbf v$, and the same letter in ordinary type, $v$, is its size. By hand people draw a small arrow over the letter or a line under it.",
      he: "בדפוס וקטור הוא בדרך כלל אות מודגשת, $\\mathbf v$, ואותה אות בכתב רגיל, $v$, היא הגודל שלו. בכתב יד מוסיפים חץ קטן מעל האות או קו מתחתיה.",
    },
  ],
  sections: [
    {
      title: { en: "How vectors add", he: "איך וקטורים מתחברים" },
      blocks: [
        {
          en: "To add two vectors, draw the second from the tip of the first. The sum runs from the start of the first to the end of the second. The order makes no difference.",
          he: "כדי לחבר שני וקטורים, מציירים את השני מהקצה של הראשון. הסכום יוצא מתחילת הראשון ומגיע לסוף השני. הסדר לא משנה.",
        },
        {
          en: "The size of the sum depends on the angle between the two. A walk of 3 km and another of 4 km end 7 km from the start only if both go the same way. If the second goes back along the first, they end 1 km from the start, and at a right angle 5 km.",
          he: "הגודל של הסכום תלוי בזווית שבין השניים. הליכה של ⁦3 km⁩ ואחריה הליכה של ⁦4 km⁩ מסתיימות במרחק ⁦7 km⁩ מההתחלה רק אם שתיהן באותו כיוון. אם השנייה חוזרת לאורך הראשונה, מגיעים למרחק ⁦1 km⁩ מההתחלה, ובזווית ישרה למרחק ⁦5 km⁩.",
        },
        {
          scene: "VectorAngleScene",
          caption: {
            en: "The angle decides how long the sum of two vectors is. Turn the second arrow from the direction of the first to the opposite one, and follow the length of the sum on the graph. It is never longer than the two lengths together, and never shorter than their difference.",
            he: "הזווית קובעת מה האורך של סכום שני וקטורים. סובבו את החץ השני מהכיוון של הראשון עד לכיוון ההפוך, ועקבו בגרף אחרי אורך הסכום. הוא אף פעם לא גדול משני האורכים יחד, ואף פעם לא קטן מההפרש ביניהם.",
          },
        },
        {
          en: "This is why two people who pull a cart by two ropes waste part of their effort when the ropes spread apart. With equal pulls and 120° between the ropes, the two together pull no harder than one.",
          he: "לכן שני אנשים שמושכים עגלה בשני חבלים מבזבזים חלק מהמאמץ כשהחבלים מתרחקים זה מזה. אם המשיכות שוות והזווית בין החבלים היא 120°, השניים יחד לא מושכים חזק יותר מאדם אחד.",
        },
      ],
    },
    {
      title: { en: "Splitting a vector into components", he: "פירוק וקטור לרכיבים" },
      blocks: [
        {
          en: "Any vector can be written as a sum of vectors along chosen axes. Their sizes, with a sign for the direction, are its *components*: $\\mathbf v = (v_x, v_y)$, or three numbers in space. A force of 10 N at 30° above the horizontal has a horizontal component of 8.7 N and a vertical one of 5 N.",
          he: "כל וקטור אפשר לכתוב כסכום של וקטורים לאורך צירים שבוחרים. הגדלים שלהם, עם סימן שמציין את הכיוון, הם *הרכיבים* שלו: $\\mathbf v = (v_x, v_y)$, או שלושה מספרים במרחב. לכוח של ⁦10 N⁩ בזווית 30° מעל האופק יש רכיב אופקי של ⁦8.7 N⁩ ורכיב אנכי של ⁦5 N⁩.",
        },
        {
          en: "Components turn geometry into arithmetic. To add vectors, add the numbers for each axis separately. They also let one hard problem be cut into two easy ones, which is how the [[/classical-mechanics/vectors-and-projectile-motion|motion of a thrown ball]] is solved.",
          he: "הרכיבים הופכים גאומטריה לחשבון. כדי לחבר וקטורים, מחברים את המספרים של כל ציר לחוד. הם גם מאפשרים לחתוך בעיה קשה אחת לשתי בעיות קלות, וכך פותרים את [[/classical-mechanics/vectors-and-projectile-motion|התנועה של כדור שנזרק]].",
        },
        {
          en: "The components depend on the axes, and the vector does not. Turn the axes and all the numbers change, while the arrow and its length stay as they were. A law written with vectors is therefore the same whichever way the axes point.",
          he: "הרכיבים תלויים בצירים, והווקטור לא. סובבו את הצירים, וכל המספרים ישתנו, אבל החץ והאורך שלו יישארו כשהיו. לכן חוק שכתוב בווקטורים הוא אותו חוק, לא משנה לאן הצירים פונים.",
        },
      ],
    },
    {
      title: { en: "Multiplying vectors", he: "כפל של וקטורים" },
      blocks: [
        {
          en: "A vector times a number keeps its line and changes its length. A negative number also turns it round. In $\\mathbf F = m\\mathbf a$ the force points where the acceleration does, because the mass is a positive number.",
          he: "וקטור כפול מספר נשאר על אותו קו, ורק האורך שלו משתנה. מספר שלילי גם הופך את כיוונו. ב־$\\mathbf F = m\\mathbf a$ הכוח פונה לכיוון של התאוצה, כי המסה היא מספר חיובי.",
        },
        {
          en: "Two vectors can be multiplied in two ways. The *dot product* gives a number, $ab\\cos\\varphi$, where $\\varphi$ is the angle between them. It is zero when they are at right angles. The [[term:work|work]] done by a force is the dot product of the force and the displacement.",
          he: "שני וקטורים אפשר לכפול בשתי דרכים. *המכפלה הסקלרית* נותנת מספר, $ab\\cos\\varphi$, כאשר $\\varphi$ היא הזווית ביניהם. היא אפס כשהם מאונכים זה לזה. [[term:work|העבודה]] שעושה כוח היא המכפלה הסקלרית של הכוח ושל ההעתק.",
        },
        {
          en: "The *cross product* gives a new vector at right angles to both, with the size $ab\\sin\\varphi$. It is used for turning, in [[term:torque|torque]] and [[term:angular-momentum|angular momentum]], and for the force on a charge that moves through a magnetic field.",
          he: "*המכפלה הווקטורית* נותנת וקטור חדש, שמאונך לשניהם וגודלו $ab\\sin\\varphi$. משתמשים בה כשמשהו מסתובב, ב[[term:torque|מומנט]] וב[[term:angular-momentum|תנע זוויתי]], וגם בכוח על מטען שנע בשדה מגנטי.",
        },
      ],
    },
    {
      title: { en: "An arrow is not always a vector", he: "לא כל חץ הוא וקטור" },
      blocks: [
        {
          en: "A size and a direction are not quite enough. The quantity must also add by the parallelogram rule. The current in a wire has a size and a direction along the wire, but where two wires join, the currents add like plain numbers, whatever the angle between the wires. Electric current is a scalar.",
          he: "ערך וכיוון עדיין לא מספיקים. הגודל צריך גם להתחבר לפי כלל המקבילית. לזרם בתיל יש ערך, ויש לו כיוון לאורך התיל, אבל בנקודה ששני תילים נפגשים בה הזרמים מתחברים כמו מספרים רגילים, בלי קשר לזווית שבין התילים. זרם חשמלי הוא סקלר.",
        },
        {
          en: "Rotations are another trap. Turn a book by a quarter turn about one axis and then about another. Do the same in the opposite order, and the book ends up facing a different way. Vectors give the same sum in either order, so large turns are not vectors. The rate of turning, the [[term:angular-velocity|angular velocity]], is one.",
          he: "גם סיבובים הם מלכודת. סובבו ספר ברבע סיבוב סביב ציר אחד, ואחר כך סביב ציר אחר. עשו אותו דבר בסדר ההפוך, והספר יפנה בסוף לכיוון אחר. וקטורים נותנים אותו סכום בכל סדר, ולכן סיבובים גדולים אינם וקטורים. קצב הסיבוב, [[term:angular-velocity|המהירות הזוויתית]], הוא כן וקטור.",
        },
        {
          en: "That forces do add as vectors is a fact found by experiment and not a matter of definition. Two forces acting together give a body the vector sum of the accelerations that each would give it alone.",
          he: "העובדה שכוחות מתחברים כווקטורים התגלתה בניסוי, והיא לא עניין של הגדרה. שני כוחות שפועלים יחד נותנים לגוף את הסכום הווקטורי של התאוצות שכל אחד מהם היה נותן לו לבדו.",
        },
      ],
    },
    {
      title: { en: "Where the idea came from", he: "מאין בא הרעיון" },
      blocks: [
        {
          en: "The rule is much older than the word. [[person:simon-stevin|Simon Stevin]] published the triangle of forces in 1586, for forces in balance. In 1687 [[person:isaac-newton|Newton]] put the parallelogram directly after his laws of motion, as their first corollary.",
          he: "הכלל עתיק בהרבה מהמילה. [[person:simon-stevin|סימון סטווין]] פרסם ב־1586 את משולש הכוחות, לכוחות שנמצאים בשיווי משקל. ב־1687 שם [[person:isaac-newton|ניוטון]] את המקבילית מיד אחרי חוקי התנועה שלו, כמסקנה הראשונה מהם.",
        },
        {
          en: "The word came in the 1840s from [[person:william-rowan-hamilton|William Rowan Hamilton]]. He was working with quaternions, numbers with four parts. The part that stands for a line in space he called a vector, and the remaining one a scalar. *Radius vector* was already a term in astronomy, but there it meant only a length.",
          he: "המילה הגיעה בשנות הארבעים של המאה ה־19, מ[[person:william-rowan-hamilton|ויליאם רואן המילטון]]. הוא עבד עם קווטרניונים, מספרים שיש להם ארבעה חלקים. לחלק שמייצג קו במרחב הוא קרא וקטור, ולחלק הנותר סקלר. הביטוי *רדיוס וקטור* כבר היה מוכר באסטרונומיה, אבל שם פירושו היה אורך בלבד.",
        },
        {
          en: "The vectors of today's textbooks were cut out of the quaternions later. [[person:josiah-willard-gibbs|Josiah Willard Gibbs]] had notes on them printed for his students at Yale in 1881 and 1884. A book based on his lectures, by Edwin Wilson, appeared in 1901 and spread the use of bold letters.",
          he: "הווקטורים של ספרי הלימוד של היום נחתכו מתוך הקווטרניונים מאוחר יותר. [[person:josiah-willard-gibbs|ג׳וסאיה וילארד גיבס]] הדפיס עליהם רשימות לתלמידיו בייל ב־1881 וב־1884. ספר שמבוסס על ההרצאות שלו, מאת אדווין וילסון, יצא ב־1901 והפיץ את השימוש באותיות מודגשות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathbf a + \\mathbf b = (a_x + b_x,\\; a_y + b_y)",
      text: {
        en: "Add the components one axis at a time. In space there is a third one.",
        he: "מחברים את הרכיבים ציר אחר ציר. במרחב יש גם רכיב שלישי.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    },
    {
      tex: "|\\mathbf v| = \\sqrt{v_x^2 + v_y^2}, \\qquad \\tan\\theta = \\frac{v_y}{v_x}",
      text: {
        en: "Length and direction from the components. The angle θ is measured from the x axis, and the signs of both components decide which quarter of the plane it lies in.",
        he: "האורך והכיוון לפי הרכיבים. הזווית θ נמדדת מציר x, והסימנים של שני הרכיבים קובעים באיזה רבע של המישור היא נמצאת.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    },
    {
      tex: "v_x = v\\cos\\theta, \\qquad v_y = v\\sin\\theta",
      text: {
        en: "Components from the length and the direction.",
        he: "הרכיבים לפי האורך והכיוון.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    },
    {
      tex: "|\\mathbf a + \\mathbf b| = \\sqrt{a^2 + b^2 + 2ab\\cos\\varphi}",
      text: {
        en: "Length of a sum when the two vectors make an angle φ. At 90° this is the theorem of Pythagoras.",
        he: "האורך של סכום כשבין שני הווקטורים יש זווית φ. ב־90° זה משפט פיתגורס.",
      },
    },
    {
      tex: "\\mathbf a \\cdot \\mathbf b = ab\\cos\\varphi = a_x b_x + a_y b_y",
      text: {
        en: "The dot product, a number. It is positive when the vectors point roughly the same way.",
        he: "המכפלה הסקלרית, מספר. היא חיובית כשהווקטורים פונים פחות או יותר לאותו כיוון.",
      },
    },
    {
      tex: "|\\mathbf a \\times \\mathbf b| = ab\\sin\\varphi",
      text: {
        en: "Size of the cross product: the area of the parallelogram formed by the two vectors.",
        he: "הגודל של המכפלה הווקטורית: השטח של המקבילית ששני הווקטורים יוצרים.",
      },
    },
  ],
  table: {
    title: { en: "Vector or scalar?", he: "וקטור או סקלר?" },
    intro: {
      en: "Everyday language mixes some of these pairs. In physics they are different quantities.",
      he: "בשפה היומיומית מערבבים חלק מהזוגות האלה. בפיזיקה אלה גדלים שונים.",
    },
    header: [
      { en: "Quantity", he: "הגודל" },
      { en: "Kind", he: "הסוג" },
      { en: "Unit", he: "היחידה" },
      { en: "What to notice", he: "למה לשים לב" },
    ],
    rows: [
      [
        { en: "Displacement", he: "העתק" },
        { en: "Vector", he: "וקטור" },
        "m",
        { en: "Straight from start to finish, with its direction", he: "ישר מההתחלה לסוף, יחד עם הכיוון" },
      ],
      [
        { en: "Distance travelled", he: "מרחק שנעבר" },
        { en: "Scalar", he: "סקלר" },
        "m",
        { en: "The length of the whole way; it never decreases", he: "האורך של כל הדרך; הוא אף פעם לא קטן" },
      ],
      [
        { en: "Velocity", he: "מהירות" },
        { en: "Vector", he: "וקטור" },
        "m/s",
        { en: "Changes in a bend, even at a steady speed", he: "משתנה בעיקול, גם כשגודלה קבוע" },
      ],
      [
        { en: "Speed", he: "גודל המהירות" },
        { en: "Scalar", he: "סקלר" },
        "m/s",
        { en: "The size of the velocity", he: "רק הגודל, בלי הכיוון" },
      ],
      [
        { en: "Acceleration", he: "תאוצה" },
        { en: "Vector", he: "וקטור" },
        "m/s²",
        { en: "Need not point along the motion", he: "לא חייבת לפנות לכיוון התנועה" },
      ],
      [
        { en: "Force, weight", he: "כוח, משקל" },
        { en: "Vector", he: "וקטור" },
        "N",
        { en: "Weight points down", he: "המשקל פונה למטה" },
      ],
      [
        { en: "Mass", he: "מסה" },
        { en: "Scalar", he: "סקלר" },
        "kg",
        { en: "The same in every direction", he: "זהה בכל הכיוונים" },
      ],
      [
        { en: "Momentum", he: "תנע" },
        { en: "Vector", he: "וקטור" },
        "kg·m/s",
        { en: "Opposite momenta can add to zero", he: "תנעים מנוגדים יכולים להסתכם באפס" },
      ],
      [
        { en: "Energy, work", he: "אנרגיה, עבודה" },
        { en: "Scalar", he: "סקלר" },
        "J",
        { en: "Work can be negative, but it has no direction", he: "עבודה יכולה להיות שלילית, אבל אין לה כיוון" },
      ],
      [
        { en: "Electric field", he: "שדה חשמלי" },
        { en: "Vector", he: "וקטור" },
        "V/m",
        { en: "One arrow at every point of space", he: "חץ אחד בכל נקודה במרחב" },
      ],
      [
        { en: "Electric current", he: "זרם חשמלי" },
        { en: "Scalar", he: "סקלר" },
        "A",
        { en: "Adds as a number where wires join", he: "מתחבר כמספר במקום שתילים נפגשים" },
      ],
      [
        { en: "Temperature", he: "טמפרטורה" },
        { en: "Scalar", he: "סקלר" },
        "K",
        { en: "Below zero on the Celsius scale is still no direction", he: "גם מתחת לאפס בסולם צלזיוס זה לא כיוון" },
      ],
    ],
  },
  timeline: [
    {
      year: "1586",
      title: { en: "Stevin's triangle of forces", he: "משולש הכוחות של סטווין" },
      text: {
        en: "[[person:simon-stevin|Simon Stevin]] prints it in *De Beghinselen der Weeghconst*, a book on weighing and balance.",
        he: "[[person:simon-stevin|סימון סטווין]] מדפיס אותו ב־*De Beghinselen der Weeghconst*, ספר על שקילה ועל שיווי משקל.",
      },
    },
    {
      year: "1687",
      title: { en: "Newton's parallelogram", he: "המקבילית של ניוטון" },
      text: {
        en: "Corollary I to the laws of motion: a body acted on by two forces together describes the diagonal in the time in which it would describe the sides under each of them alone.",
        he: "מסקנה 1 לחוקי התנועה: גוף ששני כוחות פועלים עליו יחד עובר את האלכסון באותו זמן שבו היה עובר כל אחת מהצלעות בהשפעת כוח אחד בלבד.",
      },
    },
    {
      year: "1844",
      title: { en: "The word *vector*", he: "המילה *וקטור*" },
      text: {
        en: "[[person:william-rowan-hamilton|Hamilton]] uses it in a paper read in Dublin on 11 November, for the part of a quaternion that is a line in space. In the same year Hermann Grassmann publishes *Die Ausdehnungslehre*, a general algebra of directed quantities.",
        he: "[[person:william-rowan-hamilton|המילטון]] משתמש בה במאמר שנקרא בדבלין ב־11 בנובמבר, לחלק של הקווטרניון שהוא קו במרחב. באותה שנה מפרסם הרמן גרסמן את *Die Ausdehnungslehre*, אלגברה כללית של גדלים בעלי כיוון.",
      },
    },
    {
      year: "1881",
      title: { en: "Gibbs's notes for students", he: "הרשימות של גיבס לתלמידים" },
      text: {
        en: "[[person:josiah-willard-gibbs|Gibbs]] has the first part of his *Elements of Vector Analysis* printed privately. It drops the quaternion and keeps the vector.",
        he: "[[person:josiah-willard-gibbs|גיבס]] מדפיס באופן פרטי את החלק הראשון של *יסודות האנליזה הווקטורית*. הוא מוותר על הקווטרניון ומשאיר את הווקטור.",
      },
    },
    {
      year: "1901",
      title: { en: "The textbook", he: "ספר הלימוד" },
      text: {
        en: "Edwin Wilson's *Vector Analysis*, based on the lectures of Gibbs, prints vectors in bold type and scalars in ordinary type.",
        he: "*Vector Analysis* של אדווין וילסון, שמבוסס על ההרצאות של גיבס, מדפיס וקטורים באותיות מודגשות וסקלרים באותיות רגילות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a vector in simple words?", he: "מה זה וקטור במילים פשוטות?" },
      answer: {
        en: "An amount with a direction. \"30 km/h\" is a speed; \"30 km/h to the north\" is a velocity, and velocity is a vector.",
        he: "כמות שיש לה כיוון. ״⁦30 km/h⁩״ הוא גודל של מהירות; ״⁦30 km/h⁩ צפונה״ היא מהירות במלוא המובן, ומהירות היא וקטור.",
      },
    },
    {
      question: { en: "What is the difference between a vector and a scalar?", he: "מה ההבדל בין וקטור לסקלר?" },
      answer: {
        en: "A scalar is one number with a unit, such as 5 kg or 20 °C. A vector also has a direction, so it needs an arrow, or one number for each axis.",
        he: "סקלר הוא מספר אחד עם יחידה, למשל ⁦5 kg⁩ או ⁦20 °C⁩. לווקטור יש גם כיוון, ולכן הוא צריך חץ, או מספר אחד לכל ציר.",
      },
    },
    {
      question: { en: "How can 3 and 4 add up to 5?", he: "איך 3 ועוד 4 יכולים להיות 5?" },
      answer: {
        en: "When the two vectors are at right angles. They are then the short sides of a right triangle, and the sum is its long side: $\\sqrt{3^2+4^2} = 5$.",
        he: "כששני הווקטורים מאונכים זה לזה. אז הם הניצבים במשולש ישר זווית, והסכום הוא היתר: $\\sqrt{3^2+4^2} = 5$.",
      },
    },
    {
      question: { en: "Can a vector be negative?", he: "האם וקטור יכול להיות שלילי?" },
      answer: {
        en: "A vector is not positive or negative, but $-\\mathbf a$ is the vector of the same length that points the opposite way. Components can be negative. The length cannot.",
        he: "וקטור אינו חיובי או שלילי, אבל $-\\mathbf a$ הוא וקטור באותו אורך שפונה לכיוון ההפוך. רכיבים יכולים להיות שליליים. האורך לא.",
      },
    },
    {
      question: { en: "Is weight a vector?", he: "האם משקל הוא וקטור?" },
      answer: {
        en: "Yes. It is a force, and it points down. Mass is a scalar.",
        he: "כן. הוא כוח, והוא פונה למטה. המסה היא סקלר.",
      },
    },
  ],
  related: [
    "velocity",
    "acceleration",
    "force",
    "projectile-motion",
    "cross-product",
    "momentum",
    "angular-velocity",
  ],
  links: [
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/v/",
      label: { en: "Earliest known uses of some of the words of mathematics: vector and scalar", he: "השימושים המוקדמים הידועים במילים מתמטיות: וקטור וסקלר" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathsym/matrices/",
      label: { en: "Earliest uses of symbols for matrices and vectors", he: "השימושים המוקדמים בסימנים למטריצות ולווקטורים" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Gibbs/",
      label: { en: "Josiah Willard Gibbs", he: "ג׳וסאיה וילארד גיבס" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/",
      label: { en: "Simon Stevin", he: "סימון סטווין" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion",
      label: { en: "Newton's Principia: the laws of motion and their corollaries", he: "ה־Principia של ניוטון: חוקי התנועה והמסקנות מהם" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Euclidean_vector",
      label: { en: "Euclidean vector", he: "וקטור אוקלידי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Parallelogram_of_force",
      label: { en: "Parallelogram of force", he: "מקבילית הכוחות" },
      publisher: "Wikipedia",
    },
  ],
};
