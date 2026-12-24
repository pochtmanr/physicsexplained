import type { TermArticle } from "./types";

export const drag: TermArticle = {
  seo: {
    title: { en: "Drag: How Air and Water Resist a Moving Body", he: "גרר: איך האוויר והמים מתנגדים לגוף נע" },
    description: {
      en: "Drag is the force of a fluid on a body moving through it. Its two causes, when it grows with v or v², why cyclists crouch, and typical drag forces.",
      he: "גרר הוא הכוח שזורם מפעיל על גוף שנע בתוכו. שני המקורות שלו, מתי הוא גדל עם v ומתי עם ⁦v²⁩, למה רוכבי אופניים מתכופפים, וערכים אופייניים.",
    },
  },
  definition: [
    {
      en: "Drag is the force that a liquid or a gas exerts on a body moving through it, against the motion. It is what you feel when you put your hand out of a car window or wade through water. If the body stands still and the fluid streams past, the force is the same: only the relative velocity counts.",
      he: "גרר הוא הכוח שנוזל או גז מפעיל על גוף שנע בתוכו, נגד התנועה. זה מה שמרגישים כשמוציאים יד מחלון של מכונית או כשהולכים בתוך מים. אם הגוף עומד והזורם חולף על פניו, הכוח זהה: רק המהירות היחסית קובעת.",
    },
    {
      en: "Unlike [[term:friction|friction]] between solids, drag depends strongly on speed. A body at rest in still air has none. It also depends on size and shape and on two properties of the fluid, its density $\\rho$ and its [[term:viscosity|viscosity]] $\\eta$.",
      he: "בשונה מה[[term:friction|חיכוך]] בין מוצקים, הגרר תלוי מאוד במהירות. על גוף שנח באוויר עומד אין גרר בכלל. הוא תלוי גם בגודל ובצורה, ובשתי תכונות של הזורם: הצפיפות $\\rho$ וה[[term:viscosity|צמיגות]] $\\eta$.",
    },
    {
      en: "Drag has two sources. The fluid sticks to the surface and layers further out are dragged along, which costs a force proportional to the speed, $F = bv$. The body must also push fluid aside and leaves it swirling behind, which costs a force that grows with the square of the speed, $F = \\tfrac12\\rho C_d A v^2$. Here $A$ is the area the body shows to the stream and $C_d$ its [[term:drag-coefficient|drag coefficient]].",
      he: "לגרר יש שני מקורות. הזורם נצמד למשטח הגוף וסוחב איתו גם שכבות רחוקות יותר, וזה עולה בכוח שפרופורציוני למהירות, $F = bv$. בנוסף, הגוף צריך לדחוק את הזורם הצידה, והוא משאיר אותו מתערבל מאחוריו. זה עולה בכוח שגדל עם ריבוע המהירות, $F = \\tfrac12\\rho C_d A v^2$. כאן $A$ הוא השטח שהגוף מפנה אל הזרימה, ו־$C_d$ הוא [[term:drag-coefficient|מקדם הגרר]] שלו.",
    },
    {
      scene: "DragRegimesScene",
      caption: {
        en: "At low speed one kind of drag rules, at high speed the other. Both axes are logarithmic, so each kind is a straight line and the steeper one is the square law. The total is their sum at every speed. Change the two coefficients and the crossing point moves.",
        he: "במהירות נמוכה שולט סוג אחד של גרר, במהירות גבוהה האחר. שני הצירים לוגריתמיים, ולכן כל סוג הוא קו ישר, והתלול מביניהם הוא החוק הריבועי. הגרר הכולל הוא הסכום שלהם בכל מהירות. שנו את שני המקדמים ונקודת החיתוך תזוז.",
      },
    },
    {
      en: "For a sphere the two are equal where the [[term:reynolds-number|Reynolds number]] is about 50. A pollen grain drifting to the ground is far below that, at 0.05, and a thrown baseball far above, near 200,000. For nearly everything you can see moving through air, the square law is the one to use.",
      he: "בכדור השניים שווים כש[[term:reynolds-number|מספר ריינולדס]] הוא בערך 50. גרגר אבקה ששוקע אל הקרקע נמצא הרבה מתחת לזה, ב־0.05, וכדור בייסבול שנזרק נמצא הרבה מעל, קרוב ל־200,000. כמעט לכל מה שרואים נע באוויר, החוק הריבועי הוא זה שצריך להשתמש בו.",
    },
  ],
  sections: [
    {
      title: { en: "What the square law means on the road", he: "מה משמעות החוק הריבועי על הכביש" },
      blocks: [
        {
          en: "Double your speed on a bicycle and the air pushes back four times as hard. You also cover twice the distance each second, so the power that goes into the air is eight times as large. That is why a rider who cruises easily at 20 km/h struggles to hold 40.",
          he: "הכפילו את המהירות על אופניים, והאוויר דוחף חזרה חזק פי ארבעה. בכל שנייה אתם גם עוברים מרחק כפול, ולכן ההספק שהולך לאוויר גדול פי שמונה. לכן מי שרוכב בנוחות ב־⁦20 km/h⁩ מתקשה להחזיק 40.",
        },
        {
          scene: "CyclistDragScene",
          caption: {
            en: "Air drag passes rolling resistance at a gentle pace and then runs away. The straight line is the power lost in the tyres. The curve is the total. Change the posture, ride close behind another rider, or add a headwind.",
            he: "גרר האוויר עובר את התנגדות הגלגול כבר ברכיבה נינוחה, ואז בורח. הקו הישר הוא ההספק שאובד בצמיגים. העקומה היא ההספק הכולל. שנו את התנוחה, רכבו צמוד מאחורי רוכב אחר, או הוסיפו רוח נגדית.",
          },
        },
        {
          en: "The figure explains most of what racing cyclists do. They crouch to cut the area and the coefficient together. They ride in each other's wake, where the air is already moving with them. The fastest machines hide the rider in a smooth shell: in 2016 one reached 144 km/h on a level road by leg power alone.",
          he: "האיור מסביר את רוב מה שרוכבי מרוצים עושים. הם מתכופפים כדי להקטין גם את השטח וגם את המקדם. הם רוכבים זה בשובל של זה, במקום שבו האוויר כבר נע איתם. בכלים המהירים ביותר הרוכב מוסתר בתוך מעטפת חלקה: ב־2016 הגיע כלי כזה ל־⁦144 km/h⁩ בכביש אופקי, בכוח הרגליים בלבד.",
        },
        {
          en: "Cars obey the same rule. At motorway speed more than half of the power of the engine goes into the air, so driving a little slower saves a good deal of fuel.",
          he: "גם מכוניות מצייתות לאותו כלל. במהירות של כביש מהיר יותר ממחצית ההספק של המנוע הולך לאוויר, ולכן נסיעה קצת יותר איטית חוסכת לא מעט דלק.",
        },
      ],
    },
    {
      title: { en: "Pressure and skin", he: "לחץ וחיכוך" },
      blocks: [
        {
          en: "Engineers split drag another way. *Pressure drag* arises because the fluid presses on the front harder than on the back, where the flow has broken away and left a wake of eddies at low pressure. *Skin friction* is the viscous pull along the surface.",
          he: "מהנדסים מחלקים את הגרר בדרך אחרת. *גרר לחץ* נוצר כי הזורם לוחץ על החזית חזק יותר מאשר על הגב, שם הזרימה כבר ניתקה מהגוף והשאירה שובל של מערבולות בלחץ נמוך. *גרר חיכוך* הוא המשיכה הצמיגית לאורך פני הגוף.",
        },
        {
          en: "A flat plate held across the wind has almost only the first, and the same plate held edge-on almost only the second. A streamlined body tapers slowly so that the flow can follow it to the end. It trades a large pressure drag for a modest skin friction, and gets by with about a tenth of the drag of a sphere of the same width.",
          he: "בלוח שטוח שמוחזק בניצב לרוח יש כמעט רק את הסוג הראשון, ובאותו לוח כשהקצה שלו פונה לרוח יש כמעט רק את השני. גוף אווירודינמי הולך ונעשה צר לאט, כך שהזרימה יכולה ללוות אותו עד הסוף. הוא מחליף גרר לחץ גדול בגרר חיכוך צנוע, ומסתפק בכעשירית מהגרר של כדור באותו רוחב.",
        },
        {
          en: "For a long time theory could not explain drag at all. In 1752 [[person:jean-d-alembert|Jean le Rond d'Alembert]] proved that a fluid without viscosity would exert no net force on a body moving through it steadily. The way out came in 1904, when Ludwig Prandtl showed that viscosity, however small, always matters in a thin layer at the surface. There the flow can break away and form the wake.",
          he: "במשך זמן רב התאוריה לא הצליחה להסביר את הגרר בכלל. ב־1752 הוכיח [[person:jean-d-alembert|ז׳אן לה רון ד׳אלמבר]] שזורם בלי צמיגות לא היה מפעיל שום כוח שקול על גוף שנע בו במהירות קבועה. המוצא נמצא ב־1904, כשלודוויג פרנדטל הראה שהצמיגות, קטנה ככל שתהיה, תמיד חשובה בשכבה דקה שצמודה למשטח הגוף. שם הזרימה יכולה להינתק וליצור את השובל.",
        },
      ],
    },
    {
      title: { en: "Falling through air", he: "נפילה באוויר" },
      blocks: [
        {
          en: "Without air a falling body speeds up without end. With air, drag grows until it equals the weight, and from then on the speed is constant. That is the [[term:terminal-velocity|terminal velocity]]: about 55 m/s for a skydiver lying flat, 1.2 cm/s for a cloud droplet.",
          he: "בלי אוויר גוף נופל מאיץ בלי סוף. כשיש אוויר, הגרר גדל עד שהוא שווה למשקל, ומאותו רגע המהירות קבועה. זו [[term:terminal-velocity|המהירות הסופית]]: בערך ⁦55 m/s⁩ לצנחן ששוכב אופקית, ⁦1.2 cm/s⁩ לטיפת ענן.",
        },
        {
          en: "Drag also bends the path of everything that is thrown. A ball flies less far than the parabola of [[term:projectile-motion|projectile motion]] and comes down more steeply than it went up.",
          he: "הגרר גם מעקם את המסלול של כל מה שזורקים. כדור עף למרחק קצר יותר מהפרבולה של [[term:projectile-motion|תנועת קליע]], ויורד בזווית תלולה יותר מזו שבה עלה.",
        },
        {
          en: "The equations of motion with both kinds of drag are solved on the topic page [[/classical-mechanics/friction-and-drag|friction and drag]].",
          he: "את משוואות התנועה עם שני סוגי הגרר פותרים בדף הנושא [[/classical-mechanics/friction-and-drag|חיכוך וגרר]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "F_d = b v",
      text: {
        en: "Slow, small or in a thick fluid: drag from viscosity. For a sphere $b = 6\\pi\\eta r$.",
        he: "איטי, קטן או בזורם סמיך: גרר שמקורו בצמיגות. לכדור $b = 6\\pi\\eta r$.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "F_d = \\tfrac12\\,\\rho\\,C_d A\\,v^2",
      text: { en: "Fast or large: drag from pushing the fluid aside.", he: "מהיר או גדול: גרר שמקורו בדחיקת הזורם הצידה." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "\\mathrm{Re} = \\dfrac{\\rho v L}{\\eta}",
      text: { en: "The Reynolds number decides between them. For a sphere $L$ is the diameter.", he: "מספר ריינולדס מכריע ביניהם. לכדור $L$ הוא הקוטר." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "P = \\tfrac12\\,\\rho\\,C_d A\\,v^3",
      text: { en: "The power needed to overcome air drag at a steady speed in still air.", he: "ההספק שדרוש כדי להתגבר על גרר האוויר במהירות קבועה, באוויר עומד." },
    },
  ],
  table: {
    title: { en: "Drag forces in air", he: "כוחות גרר באוויר" },
    intro: {
      en: "Worked out with the square law for air at 20 °C, except for two bodies falling at their terminal speed, the droplet and the skydiver, where drag simply equals the weight.",
      he: "חושבו לפי החוק הריבועי לאוויר ב־⁦20 °C⁩, חוץ משני גופים שנופלים במהירות הסופית שלהם, הטיפה והצנחן: אצלם הגרר פשוט שווה למשקל.",
    },
    header: [
      { en: "Body", he: "הגוף" },
      { en: "Speed", he: "מהירות" },
      { en: "Drag", he: "גרר" },
    ],
    rows: [
      [
        { en: "Cloud droplet, 0.02 mm", he: "טיפת ענן, ⁦0.02 mm⁩" },
        "1.2 cm/s",
        "4 × 10⁻¹¹ N",
      ],
      [
        { en: "Cyclist, upright", he: "רוכב אופניים, זקוף" },
        "20 km/h",
        "10 N",
      ],
      [
        { en: "Cyclist, upright", he: "רוכב אופניים, זקוף" },
        "40 km/h",
        "42 N",
      ],
      [
        { en: "Car with a drag area of 0.62 m²", he: "מכונית עם שטח גרר של ⁦0.62 m²⁩" },
        "50 km/h",
        "72 N",
      ],
      [
        { en: "The same car", he: "אותה מכונית" },
        "120 km/h",
        "410 N",
      ],
      [
        { en: "Skydiver of 90 kg, lying flat", he: "צנחן של ⁦90 kg⁩, שוכב אופקית" },
        "54 m/s",
        "880 N",
      ],
    ],
  },
  timeline: [
    {
      year: "1687",
      title: { en: "Newton's Principia", he: "ה־Principia של ניוטון" },
      text: {
        en: "The second book of [[person:isaac-newton|Newton]]'s *Principia* treats resistance in proportion to the speed and to its square, and tests the theory with pendulums and falling globes.",
        he: "הספר השני של ה־*Principia* של [[person:isaac-newton|ניוטון]] עוסק בהתנגדות שפרופורציונית למהירות ובהתנגדות שפרופורציונית לריבוע שלה, ובוחן את התאוריה בעזרת מטוטלות וכדורים נופלים.",
      },
    },
    {
      year: "1752",
      title: { en: "A theory without drag", he: "תאוריה בלי גרר" },
      text: {
        en: "D'Alembert proves that a fluid without viscosity gives no drag at all, against all experience.",
        he: "ד׳אלמבר מוכיח שזורם בלי צמיגות לא נותן שום גרר, בניגוד לכל מה שרואים במציאות.",
      },
    },
    {
      year: "1850",
      title: { en: "Drag from viscosity", he: "גרר שמקורו בצמיגות" },
      text: {
        en: "[[person:george-gabriel-stokes|George Gabriel Stokes]] calculates the resistance of a small sphere in a viscous fluid.",
        he: "[[person:george-gabriel-stokes|ג׳ורג׳ גבריאל סטוקס]] מחשב את ההתנגדות לכדור קטן בזורם צמיג.",
      },
    },
    {
      year: "1883",
      title: { en: "One number for the flow", he: "מספר אחד לזרימה" },
      text: {
        en: "[[person:osborne-reynolds|Osborne Reynolds]] finds what decides between smooth and turbulent flow in pipes: the combination now called the Reynolds number.",
        he: "[[person:osborne-reynolds|אוסבורן ריינולדס]] מגלה מה מכריע בין זרימה חלקה לזרימה מערבולתית בצינורות: הצירוף שנקרא היום מספר ריינולדס.",
      },
    },
    {
      year: "1904",
      title: { en: "The boundary layer", he: "שכבת הגבול" },
      text: {
        en: "Prandtl shows that viscosity acts in a thin layer at the surface, and that the layer can break away.",
        he: "פרנדטל מראה שהצמיגות פועלת בשכבה דקה שצמודה למשטח הגוף, ושהשכבה הזאת יכולה להינתק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is drag in simple words?", he: "מה זה גרר במילים פשוטות?" },
      answer: {
        en: "The push of air or water against something moving through it. The faster you go, the harder it pushes.",
        he: "הדחיפה של אוויר או מים נגד משהו שנע בתוכם. ככל שאתם מהירים יותר, הם דוחפים חזק יותר.",
      },
    },
    {
      question: { en: "Is drag proportional to v or to v²?", he: "האם הגרר פרופורציוני ל־v או ל־⁦v²⁩?" },
      answer: {
        en: "To $v$ for very small, slow bodies or very thick fluids, and to $v^2$ for almost everything in daily life. In between, both parts count.",
        he: "ל־$v$ בגופים קטנים ואיטיים מאוד או בזורמים סמיכים מאוד, ול־$v^2$ כמעט בכל דבר בחיי היום־יום. באמצע שני החלקים חשובים.",
      },
    },
    {
      question: { en: "What is the difference between drag and friction?", he: "מה ההבדל בין גרר לחיכוך?" },
      answer: {
        en: "Friction acts between two solids and depends mainly on the force pressing them together. Drag acts between a body and a fluid and depends on speed, shape and size. Viscosity, a friction inside the fluid, is part of its cause.",
        he: "חיכוך פועל בין שני מוצקים ותלוי בעיקר בכוח שמצמיד אותם. גרר פועל בין גוף לזורם ותלוי במהירות, בצורה ובגודל. הצמיגות, שהיא חיכוך בתוך הזורם, היא חלק מהסיבה לו.",
      },
    },
    {
      question: { en: "Does drag depend on mass?", he: "האם הגרר תלוי במסה?" },
      answer: {
        en: "No. Two balls of the same size and surface feel the same drag at the same speed. The heavier one is slowed less by it, because the same force gives a larger mass less [[term:acceleration|acceleration]].",
        he: "לא. על שני כדורים באותו גודל ועם אותם פני שטח פועל אותו גרר באותה מהירות. הכבד מואט פחות, כי אותו כוח נותן למסה גדולה יותר [[term:acceleration|תאוצה]] קטנה יותר.",
      },
    },
  ],
  related: ["drag-coefficient", "terminal-velocity", "stokes-law", "reynolds-number", "viscosity", "friction"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed",
      label: { en: "Drag force and terminal speed", he: "כוח הגרר והמהירות הסופית" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookII-VII",
      label: { en: "Newton, Principia, Book II, Section VII: the resistance of globes", he: "ניוטון, Principia, ספר שני, פרק ⁦VII⁩: ההתנגדות לכדורים" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/D%27Alembert%27s_paradox",
      label: { en: "D'Alembert's paradox and its resolution", he: "הפרדוקס של ד׳אלמבר והפתרון שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www3.nd.edu/~powers/ame.60635/stokes1851.pdf",
      label: { en: "Stokes' paper on the internal friction of fluids (read 1850)", he: "המאמר של סטוקס על החיכוך הפנימי של זורמים (הוצג ב־1850)" },
      publisher: "University of Notre Dame",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bicycle_performance",
      label: { en: "Bicycle performance: power, drag and the speed record", he: "ביצועים באופניים: הספק, גרר ושיא המהירות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.engineeringtoolbox.com/drag-coefficient-d_627.html",
      label: { en: "Drag coefficients of common bodies", he: "מקדמי גרר של גופים נפוצים" },
      publisher: "Engineering ToolBox",
    },
    {
      url: "https://arxiv.org/abs/2005.04229",
      label: { en: "A measurement of the air and rolling resistance of a cyclist", he: "מדידה של התנגדות האוויר והתנגדות הגלגול של רוכב אופניים" },
      publisher: "arXiv",
    },
  ],
};
