import type { TermArticle } from "./types";

export const parabola: TermArticle = {
  seo: {
    title: { en: "Parabola: Focus, Directrix and Why Throws Follow One", he: "פרבולה: מוקד, מדריך, ולמה זריקות נראות כך" },
    description: {
      en: "A parabola is the curve equally far from a point and a line. See how it gathers light in one point, and how a throw is the end of a very long ellipse.",
      he: "פרבולה היא העקומה שמרחקה מנקודה שווה למרחקה מישר. ראו איך היא מרכזת אור בנקודה אחת, ואיך זריקה היא קצה של אליפסה ארוכה מאוד.",
    },
  },
  definition: [
    {
      en: "A parabola is the curve of all points that are equally far from one point, the *focus*, and from one straight line, the *directrix*. It is open at one end, has a mirror axis, and is sharpest at its *vertex*, halfway between the focus and the line.",
      he: "פרבולה היא העקומה של כל הנקודות שמרחקן מנקודה אחת, *המוקד*, שווה למרחקן מישר אחד, *המדריך*. היא פתוחה בצד אחד, יש לה ציר סימטריה, והיא מתעקלת בחדות הרבה ביותר ב*קודקוד*, באמצע הדרך בין המוקד לישר.",
    },
    {
      en: "The same curve is the graph of a square, $y = ax^2$, and it is what appears when a cone is cut parallel to its side. A ball thrown without air follows a parabola, and the mirrors of telescopes and satellite dishes have the shape that a parabola makes when it spins about its axis.",
      he: "אותה עקומה היא הגרף של ריבוע, $y = ax^2$, והיא מתקבלת גם כשחותכים חרוט במקביל לדופן שלו. כדור שנזרק בלי אוויר נע לאורך פרבולה, ולמראות של טלסקופים ולצלחות לוויין יש הצורה שפרבולה יוצרת כשהיא מסתובבת סביב הציר שלה.",
    },
    {
      scene: "ParabolaFocusScene",
      caption: {
        en: "Every point of a parabola is as far from the focus as from a line. Move the point P and compare the two distances. Then play the pulses: they fall side by side and all arrive at the focus together.",
        he: "כל נקודה בפרבולה רחוקה מהמוקד בדיוק כמו מישר אחד. הזיזו את הנקודה P והשוו בין שני המרחקים. אחר כך הפעילו את הפולסים: הם נופלים זה לצד זה, וכולם מגיעים אל המוקד יחד.",
      },
    },
    {
      en: "All parabolas have the same shape. A shallow one and a deep one differ only in size: enlarge the tip of the shallow curve or shrink the deep one, and they fit on each other. Circles share this property. [[term:ellipse|Ellipses]] do not.",
      he: "לכל הפרבולות אותה צורה. פרבולה רדודה ופרבולה עמוקה שונות רק בגודל: הגדילו את הקצה של הרדודה או הקטינו את העמוקה, והן יתלכדו. כך גם המעגלים. [[term:ellipse|האליפסות]] לא.",
    },
  ],
  sections: [
    {
      title: { en: "Why the mirror has a focus", he: "למה למראה יש מוקד" },
      blocks: [
        {
          en: "Light that comes in parallel to the axis is reflected to the focus from every part of the curve. The definition says why. A ray that has just reached the mirror at P has a distance to go to the focus that equals its distance to the directrix. So its whole way is as long as if it had gone straight on to the directrix, and that is the same for every ray.",
          he: "אור שמגיע במקביל לציר מוחזר אל המוקד מכל חלק של העקומה. ההגדרה אומרת למה. לקרן שהגיעה זה עתה אל המראה בנקודה P נשאר עד המוקד מרחק ששווה למרחק שלה מהמדריך. לכן כל הדרך שלה ארוכה בדיוק כאילו המשיכה ישר אל המדריך, והאורך הזה זהה לכל הקרניים.",
        },
        {
          en: "Equal ways mean equal times. The parts of one flat wave front meet at the focus in step, and their waves add up. This holds for radio waves and sound as well as for light. It also works backwards: a lamp at the [[term:focus|focus]] sends out a parallel beam, as in a searchlight.",
          he: "דרכים שוות פירושן זמנים שווים. כל החלקים של חזית גל ישרה אחת מגיעים אל המוקד באותו רגע, והגלים שלהם מתחזקים. זה נכון לגלי רדיו ולקול כמו לאור. זה עובד גם בכיוון ההפוך: מנורה ב[[term:focus|מוקד]] שולחת אלומה מקבילה, כמו בזרקור.",
        },
        {
          en: "The mirror does this only for rays along its axis. Light that comes in at an angle is smeared out, which limits the field of view of a [[term:telescope|telescope]] with a single parabolic mirror. A spherical mirror is easier to make, but it has no exact focus even for rays along the axis.",
          he: "המראה עושה זאת רק לקרניים שמקבילות לציר שלה. אור שמגיע בזווית נמרח, וזה מגביל את שדה הראייה של [[term:telescope|טלסקופ]] שיש לו מראה פרבולית אחת. מראה כדורית קל יותר לייצר, אבל אין לה מוקד מדויק גם לקרניים שמקבילות לציר.",
        },
      ],
    },
    {
      title: { en: "A throw is one end of a long ellipse", he: "זריקה היא קצה של אליפסה ארוכה" },
      blocks: [
        {
          en: "A thrown ball moves steadily sideways while it falls faster and faster. The distance sideways grows with the time and the fall with the square of the time, and a square is what makes a parabola. The [[/classical-mechanics/vectors-and-projectile-motion|topic on projectile motion]] derives the curve.",
          he: "כדור שנזרק מתקדם הצידה בקצב קבוע ונופל מהר יותר ויותר. המרחק הצידה גדל עם הזמן, והנפילה גדלה עם ריבוע הזמן, וריבוע הוא מה שיוצר פרבולה. [[/classical-mechanics/vectors-and-projectile-motion|הנושא על תנועת קליע]] גוזר את העקומה.",
        },
        {
          en: "This assumes that gravity points in the same direction everywhere. In fact it points to the centre of the Earth, and lines to the centre are not quite parallel. A ball without air therefore follows an ellipse, with the centre of the Earth at one focus.",
          he: "כאן מניחים שהכבידה פונה לאותו כיוון בכל מקום. למעשה היא פונה אל מרכז כדור הארץ, והקווים אל המרכז לא ממש מקבילים. לכן כדור בלי אוויר נע לאורך אליפסה, ומרכז כדור הארץ נמצא באחד המוקדים שלה.",
        },
        {
          scene: "ThrowEllipseScene",
          caption: {
            en: "The path of a throw is a very long ellipse, close to a parabola. The dashed path is the parabola over flat ground, the solid one the ellipse above a round Earth. The graph shows how much farther the ellipse goes. Lower the speed until the two agree, then look at the whole ellipse.",
            he: "המסלול של זריקה הוא אליפסה ארוכה מאוד, קרובה לפרבולה. המסלול המקווקו הוא הפרבולה מעל קרקע שטוחה, והמסלול הרציף הוא האליפסה מעל כדור הארץ העגול. הגרף מראה בכמה האליפסה מגיעה רחוק יותר. הורידו את המהירות עד ששתיהן מתלכדות, ואחר כך הביטו באליפסה כולה.",
          },
        },
        {
          en: "For a throw of 41 m the two landing points are about a tenth of a millimetre apart. The ellipse is then a needle some 6370 km long, and we see only its upper tip. Its second focus lies near that tip, exactly where the parabola has its only one. Move the far focus away without limit, and the ellipse becomes a parabola. [[person:isaac-newton|Newton]] noted in the *Principia* that an ellipse turns into a parabola when its centre lies infinitely far away, and called the result \"Galileo's theorem\".",
          he: "בזריקה של ⁦41 m⁩ המרחק בין שתי נקודות הנחיתה הוא בערך עשירית המילימטר. האליפסה היא אז מחט באורך של כ־⁦6370 km⁩, ואנחנו רואים רק את הקצה העליון שלה. המוקד השני שלה נמצא ליד הקצה הזה, בדיוק במקום שבו נמצא המוקד היחיד של הפרבולה. הרחיקו את המוקד הרחוק בלי גבול, והאליפסה תהפוך לפרבולה. [[person:isaac-newton|ניוטון]] העיר ב־*Principia* שאליפסה נעשית פרבולה כשהמרכז שלה רחוק עד אין סוף, וקרא לתוצאה ״המשפט של גלילאו״.",
        },
        {
          en: "[[person:galileo-galilei|Galileo]] had seen the difficulty himself. No path that leads towards the centre of the Earth can be a parabola, he let a speaker object, since a parabola moves farther and farther from its axis. His answer was that cannon reach no farther than four miles, and the centre is thousands of miles away.",
          he: "[[person:galileo-galilei|גלילאו]] ראה את הקושי בעצמו. שום מסלול שמוביל אל מרכז כדור הארץ לא יכול להיות פרבולה, טוען אצלו אחד הדוברים, כי פרבולה מתרחקת עוד ועוד מהציר שלה. התשובה שלו הייתה שתותחים לא מגיעים רחוק יותר מארבעה מיילים, ועד המרכז יש אלפי מיילים.",
        },
      ],
    },
    {
      title: { en: "Parabolas in orbits", he: "פרבולות במסלולים בחלל" },
      blocks: [
        {
          en: "An open path round the Sun or the Earth can be a parabola too. It belongs to a body that moves at exactly the [[term:escape-velocity|escape velocity]]. A little slower and the path closes into an ellipse; a little faster and it is a hyperbola. The number that tells them apart is the [[term:eccentricity|eccentricity]], and the parabola has the value 1.",
          he: "גם מסלול פתוח סביב השמש או סביב כדור הארץ יכול להיות פרבולה. זה המסלול של גוף שנע בדיוק ב[[term:escape-velocity|מהירות המילוט]]. קצת לאט יותר, והמסלול נסגר לאליפסה; קצת מהר יותר, והוא היפרבולה. המספר שמבדיל ביניהם הוא [[term:eccentricity|האקסצנטריות]], ובפרבולה הוא 1.",
        },
        {
          en: "No real body has exactly this value. Many comets come close, because they fall in from very far away, and near the Sun their long ellipses can hardly be told from parabolas.",
          he: "לשום גוף אמיתי אין בדיוק הערך הזה. כוכבי שביט רבים מתקרבים אליו, כי הם נופלים פנימה ממרחק גדול מאוד, וליד השמש קשה להבדיל בין האליפסות הארוכות שלהם לפרבולות.",
        },
      ],
    },
    {
      title: { en: "Spinning liquids and bridges", he: "נוזלים מסתובבים וגשרים" },
      blocks: [
        {
          en: "Spin a bowl of liquid at a steady rate and its surface sinks in the middle and climbs at the edge, in the shape of a parabola. The focal length depends only on gravity and on the rate of turning. The International Liquid Mirror Telescope in India uses a dish of mercury 4 m across. Turning about once in 8 seconds, it has a focal length of about 8 m.",
          he: "סובבו קערה עם נוזל בקצב קבוע, והפנים שלו ישקעו באמצע ויטפסו בשוליים, בצורת פרבולה. אורך המוקד תלוי רק בכבידה ובקצב הסיבוב. טלסקופ מראת הנוזל הבין־לאומי בהודו משתמש בצלחת כספית ברוחב ⁦4 m⁩. היא מסתובבת פעם ב־8 שניות בערך, ואורך המוקד שלה הוא כ־⁦8 m⁩.",
        },
        {
          en: "The main cables of a suspension bridge come close to a parabola, because they carry a roadway whose weight is spread evenly along the horizontal. A chain that hangs freely has its own weight spread along its length and forms a different curve, the *catenary*. The two look alike as long as the chain sags little. Galileo described the hanging chain as nearly a parabola, and wrote that the fit is better the flatter it hangs.",
          he: "הכבלים הראשיים של גשר תלוי קרובים לפרבולה, כי הם נושאים כביש שהמשקל שלו מפוזר באופן שווה לאורך האופק. בשרשרת שתלויה חופשי המשקל מפוזר לאורך השרשרת עצמה, והיא יוצרת עקומה אחרת, *קו השרשרת*. השתיים נראות דומות כל עוד השרשרת שוקעת רק מעט. גלילאו תיאר את השרשרת התלויה ככמעט פרבולה, וכתב שההתאמה טובה יותר ככל שהיא תלויה שטוח יותר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "y = \\frac{x^2}{4f}",
      text: {
        en: "A parabola with its vertex at the origin. The focus is at the height f, and the directrix lies at −f.",
        he: "פרבולה שהקודקוד שלה בראשית. המוקד נמצא בגובה f, והמדריך ב־⁦−f⁩.",
      },
    },
    {
      tex: "y = x\\tan\\theta - \\frac{g}{2v_0^2\\cos^2\\theta}\\,x^2",
      text: {
        en: "The path of a throw at speed v₀ and angle θ, without air. It is a parabola that opens downwards.",
        he: "המסלול של זריקה במהירות v₀ ובזווית θ, בלי אוויר. זו פרבולה שנפתחת כלפי מטה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    },
    {
      tex: "f = \\frac{v_0^2\\cos^2\\theta}{2g}",
      text: {
        en: "Distance between the top of that path and its focus. Only the horizontal speed counts.",
        he: "המרחק בין שיא המסלול הזה למוקד שלו. רק המהירות האופקית קובעת.",
      },
    },
    {
      tex: "f = \\frac{D^2}{16\\,d}",
      text: {
        en: "Focal length of a dish of diameter D and depth d. It lets you find the focus of a dish with a ruler.",
        he: "אורך המוקד של צלחת שקוטרה D ועומקה d. כך אפשר למצוא את המוקד של צלחת בעזרת סרגל.",
      },
    },
    {
      tex: "f = \\frac{g}{2\\,\\omega^2}",
      text: {
        en: "Focal length of a liquid surface that turns at the angular velocity ω. The kind of liquid does not matter.",
        he: "אורך המוקד של פני נוזל שמסתובב במהירות זוויתית ω. סוג הנוזל לא משנה.",
      },
    },
    {
      tex: "A = \\tfrac43\\, A_{\\text{triangle}}",
      text: {
        en: "Area cut off from a parabola by a straight line, compared with the triangle on the same base whose tip lies where the tangent is parallel to that base. Archimedes proved it.",
        he: "השטח שישר חותך מפרבולה, בהשוואה למשולש על אותו בסיס שהקודקוד שלו נמצא במקום שבו המשיק מקביל לבסיס. ארכימדס הוכיח זאת.",
      },
    },
  ],
  table: {
    title: { en: "Parabolas and their focal lengths", he: "פרבולות ואורכי המוקד שלהן" },
    intro: {
      en: "The depth is calculated from the width and the focal length. A deep dish has its focus close to the opening or inside it.",
      he: "העומק מחושב מהרוחב ומאורך המוקד. בצלחת עמוקה המוקד נמצא קרוב לפתח או בתוך הצלחת.",
    },
    header: [
      { en: "Parabola", he: "הפרבולה" },
      { en: "Width", he: "רוחב" },
      { en: "Focal length", he: "אורך המוקד" },
      { en: "Depth", he: "עומק" },
    ],
    rows: [
      [
        { en: "Hale Telescope, Palomar", he: "טלסקופ הייל, פאלומאר" },
        "5.08 m",
        "16.76 m",
        "9.6 cm",
      ],
      [
        { en: "International Liquid Mirror Telescope", he: "טלסקופ מראת הנוזל הבין־לאומי" },
        "4 m",
        { en: "About 8 m", he: "כ־⁦8 m⁩" },
        { en: "About 13 cm", he: "כ־⁦13 cm⁩" },
      ],
      [
        { en: "Lovell Telescope, Jodrell Bank", he: "טלסקופ לוול, ג׳ודרל בנק" },
        "76.2 m",
        "22.9 m",
        "15.8 m",
      ],
      [
        { en: "Effelsberg radio telescope", he: "טלסקופ הרדיו באפלסברג" },
        "100 m",
        "30 m",
        "20.8 m",
      ],
      [
        { en: "Path of a ball thrown at 20 m/s and 45°", he: "מסלול של כדור שנזרק ב־⁦20 m/s⁩ וב־45°" },
        "40.8 m",
        "10.2 m",
        "10.2 m",
      ],
    ],
  },
  timeline: [
    {
      year: { en: "4th century BC", he: "המאה ה־4 לפנה״ס" },
      title: { en: "Curves from a cone", he: "עקומות מתוך חרוט" },
      text: {
        en: "Menaechmus uses parabolas in an attempt to double the volume of a cube. He is the first known to have treated them as cuts through a cone.",
        he: "מנכמוס משתמש בפרבולות בניסיון להכפיל נפח של קובייה. הוא הראשון שידוע שהתייחס אליהן כאל חתכים של חרוט.",
      },
    },
    {
      year: { en: "3rd century BC", he: "המאה ה־3 לפנה״ס" },
      title: { en: "Archimedes measures the area", he: "ארכימדס מודד את השטח" },
      text: {
        en: "In *Quadrature of the Parabola* [[person:archimedes|Archimedes]] shows that a piece cut off by a straight line has 4/3 of the area of a triangle inside it. His second proof adds up an endless series of ever smaller triangles.",
        he: "ב*תרבוע הפרבולה* מראה [[person:archimedes|ארכימדס]] שהשטח של חתיכה שישר חותך הוא 4/3 מהשטח של משולש שבתוכה. ההוכחה השנייה שלו מחברת סדרה אין־סופית של משולשים קטנים והולכים.",
      },
    },
    {
      year: { en: "c. 200 BC", he: "סביב 200 לפנה״ס" },
      title: { en: "Apollonius and Diocles", he: "אפולוניוס ודיוקלס" },
      text: {
        en: "Apollonius of Perga uses the name in his *Conics*. Diocles proves in *On Burning Mirrors* that a parabolic mirror sends the Sun's rays to one point, and constructs the curve from its focus and directrix.",
        he: "אפולוניוס מפרגה משתמש בשם הזה ב*חתכי החרוט* שלו. דיוקלס מוכיח ב*על מראות מציתות* שמראה פרבולית שולחת את קרני השמש לנקודה אחת, ובונה את העקומה מהמוקד ומהמדריך שלה.",
      },
    },
    {
      year: "1638",
      title: { en: "The path of a projectile", he: "המסלול של קליע" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] proves in *Two New Sciences* that steady horizontal motion and uniformly accelerated fall together give a parabola. Bonaventura Cavalieri had printed the result in 1632, in a book on burning mirrors.",
        he: "[[person:galileo-galilei|גלילאו]] מוכיח ב*שני מדעים חדשים* שתנועה אופקית במהירות קבועה ונפילה בתאוצה קבועה נותנות יחד פרבולה. בונוונטורה קוואליירי הדפיס את התוצאה כבר ב־1632, בספר על מראות מציתות.",
      },
    },
    {
      year: "1687",
      title: { en: "The limit of an ellipse", he: "הגבול של אליפסה" },
      text: {
        en: "[[person:isaac-newton|Newton]] notes in the *Principia* that when the centre of an elliptical path moves off to infinity, the path turns into a parabola and the force becomes uniform.",
        he: "[[person:isaac-newton|ניוטון]] מעיר ב־*Principia* שכשהמרכז של מסלול אליפטי מתרחק לאין סוף, המסלול נעשה פרבולה והכוח נעשה אחיד.",
      },
    },
    {
      year: "1721",
      title: { en: "A parabolic telescope mirror", he: "מראה פרבולית לטלסקופ" },
      text: {
        en: "John Hadley shows the Royal Society a Newtonian telescope with a parabolic mirror 15 cm across. It stands up well against the very long lens telescopes of the day.",
        he: "ג׳ון האדלי מראה לחברה המלכותית טלסקופ ניוטוני עם מראה פרבולית ברוחב ⁦15 cm⁩. הוא עומד יפה בהשוואה לטלסקופי העדשות הארוכים מאוד של התקופה.",
      },
    },
    {
      year: "2022",
      title: { en: "A mirror that spins", he: "מראה שמסתובבת" },
      text: {
        en: "The International Liquid Mirror Telescope sees first light on a mountain in northern India.",
        he: "טלסקופ מראת הנוזל הבין־לאומי קולט את האור הראשון שלו, על הר בצפון הודו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a parabola in simple words?", he: "מה זו פרבולה במילים פשוטות?" },
      answer: {
        en: "An open, symmetrical curve, like the path of a ball or the cut through a satellite dish. Each of its points is exactly as far from a fixed point as from a fixed line.",
        he: "עקומה פתוחה וסימטרית, כמו המסלול של כדור או החתך של צלחת לוויין. כל נקודה שלה רחוקה מנקודה קבועה בדיוק כמו מישר קבוע.",
      },
    },
    {
      question: { en: "Why is the path of a thrown ball a parabola?", he: "למה המסלול של כדור שנזרק הוא פרבולה?" },
      answer: {
        en: "Because the ball moves evenly sideways while its fall grows with the square of the time. Air changes the curve: it makes the second half shorter and steeper.",
        he: "כי הכדור מתקדם הצידה בקצב אחיד, והנפילה שלו גדלה עם ריבוע הזמן. האוויר משנה את העקומה: הוא עושה את החצי השני קצר ותלול יותר.",
      },
    },
    {
      question: { en: "Where is the focus of a parabola?", he: "היכן נמצא המוקד של פרבולה?" },
      answer: {
        en: "On its axis, inside the curve. For $y = ax^2$ it lies at the height $1/(4a)$ above the lowest point. For a dish, square the diameter and divide by 16 times the depth.",
        he: "על הציר שלה, בצד הפנימי של העקומה. ב־$y = ax^2$ הוא נמצא בגובה $1/(4a)$ מעל הנקודה הנמוכה ביותר. בצלחת, העלו את הקוטר בריבוע וחלקו ב־16 כפול העומק.",
      },
    },
    {
      question: { en: "Is a hanging chain a parabola?", he: "האם שרשרת תלויה היא פרבולה?" },
      answer: {
        en: "No, it is a catenary. The two are close when the chain is nearly flat. A cable that carries a heavy, level roadway is very nearly a parabola.",
        he: "לא, היא קו השרשרת. השתיים קרובות כשהשרשרת כמעט שטוחה. כבל שנושא כביש כבד ואופקי הוא כמעט בדיוק פרבולה.",
      },
    },
    {
      question: { en: "What is the difference between a parabola and a hyperbola?", he: "מה ההבדל בין פרבולה להיפרבולה?" },
      answer: {
        en: "Both are open. The two arms of a parabola become more and more parallel, while the arms of a hyperbola approach two straight lines that spread apart.",
        he: "שתיהן פתוחות. שתי הזרועות של פרבולה נעשות מקבילות יותר ויותר, והזרועות של היפרבולה מתקרבות לשני ישרים שהולכים ומתרחקים זה מזה.",
      },
    },
  ],
  related: [
    "projectile-motion",
    "focus",
    "ellipse",
    "eccentricity",
    "range",
    "telescope",
    "free-fall",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Parabola",
      label: { en: "Parabola", he: "פרבולה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Diocles/",
      label: { en: "Diocles and his book On Burning Mirrors", he: "דיוקלס והספר שלו על מראות מציתות" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Menaechmus/",
      label: { en: "Menaechmus", he: "מנכמוס" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Apollonius/",
      label: { en: "Apollonius of Perga", he: "אפולוניוס מפרגה" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Cavalieri/",
      label: { en: "Bonaventura Cavalieri", he: "בונוונטורה קוואליירי" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Quadrature_of_the_Parabola",
      label: { en: "Quadrature of the Parabola", he: "תרבוע הפרבולה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_244to279.html",
      label: { en: "Galileo's Two New Sciences, the Fourth Day", he: "״שני מדעים חדשים״ של גלילאו, היום הרביעי" },
      publisher: "University of Virginia",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookI-II",
      label: { en: "Newton's Principia, Book I, Section II", he: "ה־Principia של ניוטון, ספר ראשון, פרק 2" },
      publisher: "Wikisource",
    },
    {
      url: "https://arxiv.org/pdf/2311.05615",
      label: { en: "The 4m International Liquid Mirror Telescope project", he: "הפרויקט של טלסקופ מראת הנוזל הבין־לאומי, ⁦4 m⁩" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/International_Liquid_Mirror_Telescope",
      label: { en: "International Liquid Mirror Telescope", he: "טלסקופ מראת הנוזל הבין־לאומי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://sites.astro.caltech.edu/palomar/about/telescopes/hale.html",
      label: { en: "The Hale Telescope", he: "טלסקופ הייל" },
      publisher: "Palomar Observatory, Caltech",
    },
    {
      url: "https://www.jb.man.ac.uk/aboutus/lovell/facts.html",
      label: { en: "The Lovell Telescope: facts and figures", he: "טלסקופ לוול: עובדות ומספרים" },
      publisher: "Jodrell Bank Observatory",
    },
    {
      url: "https://en.wikipedia.org/wiki/Effelsberg_100-m_Radio_Telescope",
      label: { en: "Effelsberg 100-m Radio Telescope", he: "טלסקופ הרדיו באפלסברג, ⁦100 m⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/John_Hadley",
      label: { en: "John Hadley", he: "ג׳ון האדלי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Catenary",
      label: { en: "Catenary", he: "קו השרשרת" },
      publisher: "Wikipedia",
    },
  ],
};
