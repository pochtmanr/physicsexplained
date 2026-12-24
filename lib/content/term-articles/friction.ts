import type { TermArticle } from "./types";

export const friction: TermArticle = {
  seo: {
    title: { en: "Friction: What It Is, What Causes It and Its Laws", he: "חיכוך: מה זה, מה גורם לו ומהם החוקים שלו" },
    description: {
      en: "Friction is the force that resists sliding between surfaces. What causes it, why contact area hardly matters, typical coefficients and its history.",
      he: "חיכוך הוא הכוח שמתנגד להחלקה בין משטחים. מה גורם לו, למה שטח המגע כמעט לא משנה, מקדמים אופייניים וההיסטוריה שלו.",
    },
  },
  definition: [
    {
      en: "Friction is the force between two surfaces that resists their sliding over each other. It acts along the surfaces, on both bodies, and each feels it against the direction in which it slides or would slide past the other.",
      he: "חיכוך הוא הכוח בין שני משטחים שמתנגד להחלקה של האחד על פני השני. הוא פועל לאורך המשטחים, על שני הגופים, ועל כל גוף הוא פונה נגד הכיוון שבו הגוף מחליק, או היה מחליק, ביחס לשני.",
    },
    {
      en: "It comes in two kinds. [[term:static-friction|Static friction]] holds a resting body in place and grows with the push, up to a limit. [[term:kinetic-friction|Kinetic friction]] acts once the surfaces slide, and is usually smaller. Both are proportional to the [[term:normal-force|normal force]] $N$, the force that presses the surfaces together, and the constant of proportion is the coefficient of friction $\\mu$.",
      he: "יש שני סוגים. [[term:static-friction|חיכוך סטטי]] מחזיק גוף במנוחה וגדל יחד עם הדחיפה, עד גבול מסוים. [[term:kinetic-friction|חיכוך קינטי]] פועל כשהמשטחים כבר מחליקים, ובדרך כלל הוא קטן יותר. שניהם פרופורציוניים ל[[term:normal-force|כוח הנורמלי]] $N$, הכוח שמצמיד את המשטחים זה לזה, וקבוע הפרופורציה הוא מקדם החיכוך $\\mu$.",
    },
    {
      en: "Take a 10 kg wooden block on a wooden floor, with coefficients of 0.5 at rest and 0.3 in motion. Push it with 20 N and nothing happens, because the floor pushes back with 20 N. Only at 49 N does it give way, and then friction falls to 29 N.",
      he: "קחו גוף מעץ של ⁦10 kg⁩ על רצפת עץ, עם מקדם 0.5 במנוחה ו־0.3 בתנועה. דחפו אותו ב־⁦20 N⁩ ולא קורה כלום, כי הרצפה דוחפת חזרה ב־⁦20 N⁩. רק ב־⁦49 N⁩ הוא מתחיל לזוז, ואז החיכוך יורד ל־⁦29 N⁩.",
    },
    {
      scene: "StaticKineticScene",
      caption: {
        en: "Friction follows the push, reaches its limit and drops. Drag the time slider to stop the push at any value. The two arrows are equal until the block slips. After that the friction arrow stays the same however hard you push.",
        he: "החיכוך עוקב אחרי הדחיפה, מגיע לגבול וצונח. גררו את סרגל הזמן כדי לעצור את הדחיפה בכל ערך. שני החצים שווים עד שהגוף מחליק. אחר כך חץ החיכוך נשאר כמו שהוא, לא משנה כמה חזק דוחפים.",
      },
    },
    {
      en: "The figure also shows why a heavy box starts with a jerk. The push that was just enough to free it is far more than sliding needs, and the difference accelerates the box.",
      he: "האיור גם מראה למה ארגז כבד מתחיל לנוע בקפיצה. הדחיפה שבקושי הספיקה כדי לשחרר אותו גדולה בהרבה ממה שדרוש להחלקה, וההפרש מאיץ את הארגז.",
    },
  ],
  sections: [
    {
      title: { en: "What causes friction", he: "מה גורם לחיכוך" },
      blocks: [
        {
          en: "Even polished metal is hilly on the scale of a thousandth of a millimetre. Lay one block on another and only the highest hilltops touch. They carry the whole load, so the pressure on them is enormous, and they flatten until they are just wide enough to bear it. For a metal that pressure is its hardness $H$, and the true contact area is $N/H$.",
          he: "גם מתכת מלוטשת נראית כמו נוף של גבעות, בקנה מידה של אלפית המילימטר. הניחו גוף אחד על אחר, ורק ראשי הגבעות הגבוהות ביותר נוגעים. הם נושאים את כל העומס, ולכן הלחץ עליהם עצום, והם נמעכים עד שהם רחבים בדיוק במידה שמספיקה כדי לשאת אותו. במתכת הלחץ הזה הוא הקשיות שלה, $H$, ושטח המגע האמיתי הוא $N/H$.",
        },
        {
          scene: "FrictionContactScene",
          caption: {
            en: "The surfaces meet only on the tops of their hills. The thick marks are the places that carry the block. Turn the block onto its narrow face: fewer hills touch, each is flattened more, and the total area is the same. Raise the load and it grows in proportion.",
            he: "המשטחים נפגשים רק בראשי הגבעות. הסימונים העבים הם המקומות שנושאים את הגוף. העמידו את הגוף על הפאה הצרה: פחות גבעות נוגעות, כל אחת נמעכת יותר, והשטח הכולל לא משתנה. הגדילו את העומס, והשטח גדל ביחס ישר אליו.",
          },
        },
        {
          en: "On those spots the atoms of the two bodies are as close as atoms inside one solid, and they bond. Sliding means shearing the bonds, over and over. If a stress $s$ is needed for that, the friction is $s$ times $N/H$, so the coefficient is $s/H$: a ratio of two strengths of the material. This picture was worked out by Philip Bowden and David Tabor in Cambridge in the 1930s.",
          he: "בנקודות האלה האטומים של שני הגופים קרובים זה לזה כמו אטומים בתוך מוצק אחד, והם נקשרים. להחליק פירושו לגזור את הקשרים האלה, שוב ושוב. אם לשם כך דרוש מאמץ גזירה $s$, החיכוך הוא $s$ כפול $N/H$, ולכן המקדם הוא $s/H$: יחס בין שתי תכונות חוזק של החומר. את התמונה הזאת גיבשו פיליפ באודן ודייוויד טייבור בקיימברידג׳ בשנות ה־30 של המאה ה־20.",
        },
        {
          en: "It is a good picture of clean metals. It is not the whole story. Hard hills also plough grooves through softer material, rubber loses energy by being flexed, and in air most metals wear a skin of oxide that keeps them from welding. Two clean pieces of the same metal in a vacuum can seize solid.",
          he: "זו תמונה טובה של מתכות נקיות, אבל היא לא כל הסיפור. גבעות קשות גם חורשות חריצים בחומר רך יותר, גומי מאבד אנרגיה כשהוא מתכופף וחוזר, ובאוויר רוב המתכות עטופות בשכבת תחמוצת שמונעת מהן להתרתך זו לזו. שתי חתיכות נקיות של אותה מתכת, בריק, עלולות להידבק לגוש אחד.",
        },
      ],
    },
    {
      title: { en: "Why the contact area does not matter", he: "למה שטח המגע לא משנה" },
      blocks: [
        {
          en: "A brick drags equally hard on its broad side and on its edge. That seems wrong until you separate two areas: the face you can measure with a ruler, and the spots that really touch. Turning the brick changes the first. The second depends only on the load, and friction follows the second.",
          he: "קשה לגרור לבנה על הפאה הרחבה שלה באותה מידה שקשה לגרור אותה על הצלע הצרה. זה נשמע שגוי, עד שמבחינים בין שני שטחים: הפאה, שאפשר למדוד בסרגל, והנקודות שבאמת נוגעות. כשהופכים את הלבנה משתנה הראשון. השני תלוי רק בעומס, והחיכוך הולך אחרי השני.",
        },
        {
          en: "The numbers are startling. A steel cube with 10 cm sides weighs 77 N and stands on about 0.05 mm² of real contact, out of a face of 10,000 mm².",
          he: "המספרים מפתיעים. קובייה מפלדה שאורך הצלע שלה ⁦10 cm⁩ שוקלת ⁦77 N⁩, ועומדת על כ־⁦0.05 mm²⁩ של מגע אמיתי, מתוך פאה של ⁦10,000 mm²⁩.",
        },
        {
          en: "The rule fails for soft or sticky bodies. Tyre rubber moulds itself to the road, its true contact does not grow in step with the load, and a wide tyre can grip better than a narrow one. Adhesive tape resists sliding with no load at all.",
          he: "בגופים רכים או דביקים הכלל נכשל. הגומי של צמיג מתעצב לפי הכביש, שטח המגע האמיתי שלו לא גדל בקצב של העומס, וצמיג רחב יכול להיאחז טוב יותר מצמיג צר. סרט דביק מתנגד להחלקה גם בלי שום עומס.",
        },
      ],
    },
    {
      title: { en: "Friction that moves you forward", he: "החיכוך שמניע אתכם קדימה" },
      blocks: [
        {
          en: "Friction opposes *sliding*, not motion. When you walk, your foot pushes backwards on the ground and would slip backwards on ice. The ground's friction on your shoe points forwards, and it is the force that speeds you up. In the same way the road pushes a car forward at its driven wheels. By [[term:newtons-laws-of-motion|Newton's third law]] the car pushes the road back equally hard.",
          he: "החיכוך מתנגד *להחלקה*, לא לתנועה. כשאתם הולכים, כף הרגל דוחפת את הקרקע אחורה, ועל קרח היא באמת הייתה מחליקה אחורה. החיכוך שהקרקע מפעילה על הנעל פונה קדימה, והוא הכוח שמאיץ אתכם. באותו אופן הכביש דוחף מכונית קדימה בגלגלים המונעים שלה. לפי [[term:newtons-laws-of-motion|החוק השלישי של ניוטון]] המכונית דוחפת את הכביש אחורה באותו כוח.",
        },
        {
          en: "Without friction knots would come undone, nails and screws would work loose, and nobody could turn a corner. The [[term:centripetal-force|centripetal force]] on a car in a flat bend is static friction and nothing else.",
          he: "בלי חיכוך קשרים היו נפרמים, מסמרים וברגים היו משתחררים, ואיש לא היה מצליח לפנות בעיקול. [[term:centripetal-force|הכוח הצנטריפטלי]] על מכונית בעיקול אופקי הוא חיכוך סטטי, ותו לא.",
        },
      ],
    },
    {
      title: { en: "Where the energy goes, and how to lose less of it", he: "לאן הולכת האנרגיה, ואיך מאבדים ממנה פחות" },
      blocks: [
        {
          en: "Sliding friction turns [[term:kinetic-energy|kinetic energy]] into heat. Rub your hands together and you feel it; brake a car hard from high speed and its discs can glow in the dark. Static friction makes no heat, since nothing slides.",
          he: "חיכוך בהחלקה הופך [[term:kinetic-energy|אנרגיה קינטית]] לחום. שפשפו את הידיים ותרגישו; בבלימה חזקה ממהירות גבוהה דיסקות הבלמים של מכונית יכולות לזהור בחושך. חיכוך סטטי לא יוצר חום, כי שום דבר לא מחליק.",
        },
        {
          en: "There are two ways to avoid the loss. One is to keep the surfaces apart: a film of oil lowers the coefficient of steel on steel from 0.6 to 0.05, because the metal hills hardly meet and the liquid between them shears easily. The other is not to slide at all. A rolling wheel touches the ground at a spot that is at rest for a moment. What remains is the small loss from bending wheel and road, and for a steel wheel on a rail it is only 0.1% to 0.2% of the load.",
          he: "יש שתי דרכים להימנע מההפסד. האחת היא להרחיק את המשטחים זה מזה: שכבה דקה של שמן מורידה את המקדם של פלדה על פלדה מ־0.6 ל־0.05, כי גבעות המתכת כמעט לא נפגשות, והנוזל שביניהן נגזר בקלות. הדרך השנייה היא לא להחליק בכלל. גלגל שמתגלגל נוגע בקרקע בנקודה שנמצאת לרגע במנוחה. נשאר רק ההפסד הקטן מהעיוות של הגלגל והדרך, ובגלגל פלדה על מסילה הוא רק 0.1% עד 0.2% מהעומס.",
        },
        {
          en: "A body moving *through* a fluid meets a different resistance, [[term:drag|drag]], which depends on speed and frontal area in a way dry friction does not. The topic page on [[/classical-mechanics/friction-and-drag|friction and drag]] works with both.",
          he: "גוף שנע *בתוך* זורם, כלומר נוזל או גז, פוגש התנגדות אחרת, [[term:drag|גרר]], שתלויה במהירות ובשטח החזית כפי שחיכוך יבש אינו תלוי בהם. בדף הנושא על [[/classical-mechanics/friction-and-drag|חיכוך וגרר]] עובדים עם שניהם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f_s \\le \\mu_s N",
      text: {
        en: "At rest, friction takes whatever value keeps the body still, up to this limit.",
        he: "במנוחה החיכוך מקבל כל ערך שדרוש כדי שהגוף יישאר במקומו, עד הגבול הזה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "f_k = \\mu_k N",
      text: {
        en: "While sliding, friction has one value, set by the normal force and the pair of surfaces.",
        he: "בהחלקה יש לחיכוך ערך אחד, שנקבע לפי הכוח הנורמלי וזוג המשטחים.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "A_{\\text{true}} = \\dfrac{N}{H}",
      text: { en: "The area on which two hard bodies really touch: load divided by hardness.", he: "השטח שבו שני גופים קשים באמת נוגעים: העומס חלקי הקשיות." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "\\mu = \\dfrac{s}{H}",
      text: {
        en: "In Bowden and Tabor's picture the coefficient is the shear strength of the contacts over the hardness.",
        he: "בתמונה של באודן וטייבור המקדם הוא מאמץ הגזירה של נקודות המגע חלקי הקשיות.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
  ],
  table: {
    title: { en: "Typical coefficients of friction", he: "מקדמי חיכוך אופייניים" },
    intro: {
      en: "From OpenStax, University Physics. Coefficients have no unit. They belong to a pair of surfaces, and dirt, damp or polish can change them a great deal.",
      he: "מתוך OpenStax, University Physics. למקדמים אין יחידות. הם שייכים לזוג משטחים, ולכלוך, לחות או ליטוש יכולים לשנות אותם מאוד.",
    },
    header: [
      { en: "Surfaces", he: "המשטחים" },
      { en: "Static", he: "סטטי" },
      { en: "Kinetic", he: "קינטי" },
    ],
    rows: [
      [
        { en: "Rubber on dry concrete", he: "גומי על בטון יבש" },
        "1.0",
        "0.7",
      ],
      [
        { en: "Steel on steel, dry", he: "פלדה על פלדה, יבש" },
        "0.6",
        "0.3",
      ],
      [
        { en: "Wood on wood", he: "עץ על עץ" },
        "0.5",
        "0.3",
      ],
      [
        { en: "Steel on steel, oiled", he: "פלדה על פלדה, משומן" },
        "0.05",
        "0.03",
      ],
      [
        { en: "Steel on ice", he: "פלדה על קרח" },
        "0.04",
        "0.02",
      ],
      [
        { en: "Teflon on steel", he: "טפלון על פלדה" },
        "0.04",
        "0.04",
      ],
    ],
  },
  timeline: [
    {
      year: "1493",
      title: { en: "Leonardo's notebook", he: "הפנקס של לאונרדו" },
      text: {
        en: "In a small notebook of about 1493 or 1494, now in the Victoria and Albert Museum, Leonardo da Vinci writes that friction doubles when the weight doubles. He never publishes it.",
        he: "בפנקס קטן מ־1493 או 1494 בערך, שנמצא היום במוזיאון ויקטוריה ואלברט, כותב לאונרדו דה וינצ׳י שהחיכוך מוכפל כשהמשקל מוכפל. הוא לא מפרסם זאת מעולם.",
      },
    },
    {
      year: "1699",
      title: { en: "Amontons' two rules", he: "שני הכללים של אמונטון" },
      text: {
        en: "[[person:guillaume-amontons|Guillaume Amontons]] tells the Paris Academy that friction is about a third of the load and does not depend on the size of the surfaces. The news is received with some doubt.",
        he: "[[person:guillaume-amontons|גיום אמונטון]] מספר לאקדמיה בפריז שהחיכוך הוא כשליש מהעומס ולא תלוי בגודל המשטחים. החדשות מתקבלות במידה של ספק.",
      },
    },
    {
      year: "1785",
      title: { en: "Coulomb's measurements", he: "המדידות של קולון" },
      text: {
        en: "[[person:charles-augustin-de-coulomb|Charles-Augustin de Coulomb]]'s trials with loaded sledges at the port of Rochefort, which won a prize in 1781, appear in print. They separate friction at rest from friction in motion.",
        he: "הניסויים של [[person:charles-augustin-de-coulomb|שארל־אוגוסטן דה קולון]] במזחלות עמוסות בנמל רושפור, שזכו בפרס ב־1781, יוצאים בדפוס. הם מבדילים בין חיכוך במנוחה לחיכוך בתנועה.",
      },
    },
    {
      year: "1939",
      title: { en: "The real area of contact", he: "שטח המגע האמיתי" },
      text: {
        en: "Bowden and Tabor pass a current through touching metals, and from the electrical resistance find that they meet on a tiny fraction of their faces.",
        he: "באודן וטייבור מעבירים זרם דרך מתכות שנוגעות זו בזו, ומההתנגדות החשמלית מגלים שהן נפגשות בחלק זעיר בלבד מהפאות שלהן.",
      },
    },
    {
      year: "1994",
      title: { en: "Contacts seen through glass", he: "רואים את המגע דרך זכוכית" },
      text: {
        en: "James Dieterich and Brian Kilgore photograph the touching spots through transparent blocks and watch them grow while the load rests on them.",
        he: "ג׳יימס דיטריך ובריאן קילגור מצלמים את נקודות המגע דרך גופים שקופים, ורואים אותן גדלות כל עוד העומס מונח עליהן.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is friction in simple words?", he: "מה זה חיכוך במילים פשוטות?" },
      answer: {
        en: "A force that makes it hard for two touching surfaces to slide over each other. It lets you walk, hold a pencil and stop a car, and it also wears out shoes and engines.",
        he: "כוח שמקשה על שני משטחים שנוגעים זה בזה להחליק. בזכותו אפשר ללכת, להחזיק עיפרון ולעצור מכונית, והוא גם שוחק נעליים ומנועים.",
      },
    },
    {
      question: { en: "Does friction depend on surface area?", he: "האם החיכוך תלוי בשטח הפנים?" },
      answer: {
        en: "For hard, dry bodies hardly at all. The parts that truly touch depend on the load, not on the size of the face. Soft rubber and sticky surfaces are exceptions.",
        he: "בגופים קשים ויבשים כמעט בכלל לא. החלקים שבאמת נוגעים תלויים בעומס, לא בגודל הפאה. גומי רך ומשטחים דביקים הם יוצאים מן הכלל.",
      },
    },
    {
      question: { en: "Can the coefficient of friction be larger than 1?", he: "האם מקדם החיכוך יכול להיות גדול מ־1?" },
      answer: {
        en: "Yes. It only means that friction can exceed the normal force. Rubber on dry concrete is about 1, and racing tyres and clean metals go higher. A block with a coefficient of 1 stays put on slopes up to 45 degrees.",
        he: "כן. פירוש הדבר רק שהחיכוך יכול להיות גדול מהכוח הנורמלי. בגומי על בטון יבש המקדם הוא בערך 1, ובצמיגי מרוץ ובמתכות נקיות הוא גבוה יותר. גוף עם מקדם 1 נשאר במקומו בשיפועים של עד 45 מעלות.",
      },
    },
    {
      question: { en: "Do smoother surfaces have less friction?", he: "האם במשטחים חלקים יותר החיכוך קטן יותר?" },
      answer: {
        en: "Up to a point. Polishing removes the hills that catch and plough. But very smooth, very clean surfaces touch over a larger area and bond, so their friction rises again.",
        he: "עד גבול מסוים. ליטוש מסיר את הגבעות שנתפסות וחורשות. אבל משטחים חלקים מאוד ונקיים מאוד נוגעים בשטח גדול יותר ונקשרים, ולכן החיכוך ביניהם שוב עולה.",
      },
    },
    {
      question: { en: "Does friction always oppose motion?", he: "האם החיכוך תמיד מתנגד לתנועה?" },
      answer: {
        en: "It opposes the sliding of one surface over the other. The friction on your shoe as you walk, or on a box standing on a truck that pulls away, points in the direction of motion.",
        he: "הוא מתנגד להחלקה של משטח אחד על פני האחר. החיכוך על הנעל בזמן הליכה, או על ארגז שעומד על משאית שמתחילה לנסוע, פונה בכיוון התנועה.",
      },
    },
  ],
  related: ["static-friction", "kinetic-friction", "normal-force", "drag", "centripetal-force", "kinetic-energy"],
  links: [
    {
      url: "https://www.esa.int/About_Us/ESA_Publications/STM-279_Assessment_of_the_Cold_Welding_between_Separable_Contact_due_to_Impact_and_Fretting_under_Vacuum",
      label: { en: "Cold welding between metal contacts in a vacuum", he: "ריתוך קר בין מגעי מתכת בריק" },
      publisher: "ESA",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
      label: { en: "Friction, with a table of typical coefficients", he: "חיכוך, עם טבלה של מקדמים אופייניים" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://www.ifm.eng.cam.ac.uk/uploads/Hutchings_Leonardo_Friction_2016_v2.pdf",
      label: { en: "Leonardo da Vinci's studies of friction, by Ian Hutchings (2016)", he: "המחקרים של לאונרדו דה וינצ׳י על חיכוך, מאת איאן האצ׳ינגס (2016)" },
      publisher: "University of Cambridge",
    },
    {
      url: "https://dbc.wroc.pl//Content/1564/PDF/001333.pdf",
      label: { en: "Coulomb, Théorie des machines simples, 1821 edition, in French", he: "קולון, Théorie des machines simples, מהדורת 1821, בצרפתית" },
      publisher: "Dolnośląska Biblioteka Cyfrowa",
    },
    {
      url: "https://makingscience.royalsociety.org/items/rr_65_33",
      label: { en: "The referee's report on Bowden and Tabor's paper on the area of contact", he: "חוות הדעת של השופט על המאמר של באודן וטייבור על שטח המגע" },
      publisher: "Royal Society",
    },
    {
      url: "https://earthquake.usgs.gov/static/lfs/research/rockphysics/Observation_contacts.pdf",
      label: { en: "Dieterich and Kilgore: watching frictional contacts grow (1994)", he: "דיטריך וקילגור: צופים בנקודות המגע גדלות (1994)" },
      publisher: "USGS",
    },
    {
      url: "https://www.engineeringtoolbox.com/rolling-friction-resistance-d_1303.html",
      label: { en: "Rolling resistance of wheels on rails and roads", he: "התנגדות הגלגול של גלגלים על מסילות ועל כבישים" },
      publisher: "Engineering ToolBox",
    },
    {
      url: "https://en.wikipedia.org/wiki/Guillaume_Amontons",
      label: { en: "Guillaume Amontons, with the reference to his memoir of 1699", he: "גיום אמונטון, עם הפניה למאמר שלו מ־1699" },
      publisher: "Wikipedia",
    },
  ],
};
