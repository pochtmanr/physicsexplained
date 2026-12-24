import type { TermArticle } from "./types";

export const normalForce: TermArticle = {
  seo: {
    title: { en: "Normal Force: Definition, Formula and When It Is Not mg", he: "הכוח הנורמלי: הגדרה, נוסחה, ומתי הוא לא ⁦mg⁩" },
    description: {
      en: "The normal force is the push of a surface at right angles to itself. See why it equals mg only sometimes: on slopes, in lifts and under a pressing hand.",
      he: "הכוח הנורמלי הוא הדחיפה של משטח בניצב לעצמו. למה הוא שווה ל־⁦mg⁩ רק לפעמים: במישור משופע, במעלית ותחת יד לוחצת.",
    },
  },
  definition: [
    {
      en: "The normal force is the push of a surface on a body that touches it, at right angles to the surface. It is what keeps a book from sinking through a table. It is written $N$ and measured in newtons. *Normal* is the word used in geometry for *perpendicular*; it does not mean usual.",
      he: "הכוח הנורמלי הוא הכוח שבו משטח דוחף גוף שנוגע בו, בניצב למשטח. הוא מה שמונע מספר לשקוע דרך השולחן. מסמנים אותו $N$ ומודדים אותו בניוטונים. *נורמלי* היא המילה הגאומטרית ל*ניצב*; אין פירושה ״רגיל״.",
    },
    {
      en: "A surface has no fixed normal force. It pushes exactly as hard as it must to keep the body from entering it, until it breaks or gives way. So the value has to be worked out for each case, from the other forces and from the [[term:acceleration|acceleration]] of the body.",
      he: "למשטח אין כוח נורמלי קבוע. הוא דוחף בדיוק כמה שצריך כדי שהגוף לא יחדור אליו, עד שהוא נשבר או נכנע. לכן צריך לחשב את הערך בכל מקרה לגופו, מתוך הכוחות האחרים ומתוך [[term:acceleration|התאוצה]] של הגוף.",
    },
    {
      en: "On a level surface at rest, with nothing else pressing or lifting, it equals the [[term:weight|weight]]: $N = mg$. This is a special case and not the definition. Tilt the surface, ride in a lift or press on the body with a hand, and $N$ changes while the weight stays the same.",
      he: "על משטח אופקי, במנוחה, כשדבר נוסף לא לוחץ ולא מרים, הוא שווה ל[[term:weight|משקל]]: $N = mg$. זה מקרה מיוחד ולא ההגדרה. הטו את המשטח, עלו במעלית או לחצו על הגוף ביד, ו־$N$ משתנה בזמן שהמשקל נשאר אותו משקל.",
    },
    {
      scene: "NormalForceScene",
      caption: {
        en: "The normal force equals the weight only in special cases. Tilt a plank, change the acceleration of a lift or press on a block. The dashed line in the graph is the weight, and the curve is the push of the surface.",
        he: "הכוח הנורמלי שווה למשקל רק במקרים מיוחדים. הטו קרש, שנו את התאוצה של מעלית או לחצו על גוש. הקו המקווקו בגרף הוא המשקל, והעקומה היא הדחיפה של המשטח.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How to find it", he: "איך מוצאים אותו" },
      blocks: [
        {
          en: "Draw all forces on the body, take the direction at right angles to the surface, and apply the second law along it. If the body does not accelerate in that direction, the forces along it add up to zero. That equation gives $N$.",
          he: "ציירו את כל הכוחות על הגוף, קחו את הכיוון שניצב למשטח, והפעילו לאורכו את החוק השני. אם הגוף לא מאיץ בכיוון הזה, סכום הכוחות לאורכו הוא אפס. המשוואה הזאת נותנת את $N$.",
        },
        {
          en: "On a slope of angle $\\theta$ only a part of the weight presses into the surface, and $N = mg\\cos\\theta$. In a lift that accelerates upwards with $a$ the floor carries the weight and speeds the person up as well, so $N = m(g + a)$. If a rope pulls a block obliquely upwards with a force $T$ at an angle $\\alpha$, the rope carries some of the weight and $N = mg - T\\sin\\alpha$.",
          he: "במישור משופע בזווית $\\theta$ רק חלק מהמשקל לוחץ אל המשטח, ו־$N = mg\\cos\\theta$. במעלית שמאיצה כלפי מעלה בתאוצה $a$ הרצפה גם נושאת את המשקל וגם מגבירה את מהירות האדם, ולכן $N = m(g + a)$. אם חבל מושך גוש באלכסון כלפי מעלה בכוח $T$ ובזווית $\\alpha$, החבל נושא חלק מהמשקל, ו־$N = mg - T\\sin\\alpha$.",
        },
        {
          scene: "FreeBodyDiagramScene",
          caption: {
            en: "Three free-body diagrams in which N differs from mg. A sliding block, a person in a lift and a block on a rope. In each the normal force is whatever makes the arrows add up to the net force.",
            he: "שלושה תרשימי כוחות שבהם N שונה מ־⁦mg⁩. גוש מחליק, אדם במעלית וגוש על חבל. בכל אחד מהם הכוח הנורמלי הוא מה שדרוש כדי שהחצים יתחברו לכוח השקול.",
          },
        },
        {
          en: "The normal force can fall to zero but not below, because a plain surface can push and cannot pull. $N = 0$ is the sign that contact is lost: a car leaves the road over a sharp hump, or a passenger floats in a falling lift.",
          he: "הכוח הנורמלי יכול לרדת לאפס אבל לא מתחתיו, כי משטח רגיל יכול לדחוף ולא יכול למשוך. $N = 0$ הוא הסימן שהמגע אבד: מכונית מתנתקת מהכביש מעל גבשושית חדה, או נוסע מרחף במעלית נופלת.",
        },
      ],
    },
    {
      title: { en: "It is not the partner of the weight", he: "הוא לא בן הזוג של המשקל" },
      blocks: [
        {
          en: "A book lies on a table. Its weight points down, the normal force points up, and the two are equal. Many people take them for the action and reaction of [[term:newtons-laws-of-motion|Newton's third law]]. They are not. The forces of such a pair act on two different bodies and are of the same kind.",
          he: "ספר מונח על שולחן. המשקל שלו פונה למטה, הכוח הנורמלי פונה למעלה, והשניים שווים. רבים חושבים שהם הפעולה והתגובה של [[term:newtons-laws-of-motion|החוק השלישי של ניוטון]]. הם לא. הכוחות בזוג כזה פועלים על שני גופים שונים, והם מאותו סוג.",
        },
        {
          en: "Here both forces act on the book, one is gravity and the other is contact, and they are equal only because the book does not accelerate. In a lift that starts upwards they differ. The real partner of the normal force is the push of the book on the table. The real partner of the weight is the pull of the book on the Earth.",
          he: "כאן שני הכוחות פועלים על הספר, אחד מהם הוא כבידה והאחר הוא מגע, והם שווים רק כי הספר לא מאיץ. במעלית שמתחילה לעלות הם שונים. בן הזוג האמיתי של הכוח הנורמלי הוא הכוח שבו הספר דוחף את השולחן. בן הזוג האמיתי של המשקל הוא הכוח שבו הספר מושך את כדור הארץ.",
        },
      ],
    },
    {
      title: { en: "How a table knows how hard to push", he: "איך השולחן יודע כמה חזק לדחוף" },
      blocks: [
        {
          en: "A table is a very stiff spring. When a book is put on it, the top bends by an amount too small to see, and its atoms are pressed a little closer together. They resist, and the book sinks until the resistance balances its load. A heavier book bends the table a little more and gets a larger push.",
          he: "שולחן הוא קפיץ קשיח מאוד. כשמניחים עליו ספר, המשטח שלו מתכופף במידה קטנה מכדי לראות, והאטומים שלו נדחסים מעט זה אל זה. הם מתנגדים, והספר שוקע עד שההתנגדות מאזנת את העומס שלו. ספר כבד יותר מכופף את השולחן קצת יותר, ומקבל דחיפה גדולה יותר.",
        },
        {
          en: "The resistance itself comes from the electrons at the two surfaces. The electric force acts between them, and the Pauli principle forbids electrons to crowd into the same state, so pressing atoms into each other costs much energy. The normal force is therefore not a fundamental force. In 1967 Freeman Dyson and Andrew Lenard proved that ordinary matter is stable, and that it is the Pauli principle that makes it so.",
          he: "ההתנגדות עצמה באה מהאלקטרונים שבשני המשטחים. ביניהם פועל הכוח החשמלי, ועקרון פאולי אוסר על אלקטרונים להצטופף באותו מצב, ולכן עולה הרבה אנרגיה לדחוס אטומים זה לתוך זה. הכוח הנורמלי, אם כן, איננו כוח יסודי. ב־1967 הוכיחו פרימן דייסון ואנדרו לנארד שהחומר הרגיל יציב, ושעקרון פאולי הוא שעושה אותו כזה.",
        },
      ],
    },
    {
      title: { en: "Why it matters", he: "למה זה חשוב" },
      blocks: [
        {
          en: "[[term:friction|Friction]] is proportional to the normal force and not to the weight: $f_k = \\mu_k N$. That is why a block slides more easily on a steep slope, why it helps to pull a sledge slightly upwards, and why racing cars are shaped so that the air presses them onto the road.",
          he: "[[term:friction|החיכוך]] פרופורציוני לכוח הנורמלי ולא למשקל: $f_k = \\mu_k N$. לכן גוש מחליק בקלות רבה יותר במדרון תלול, לכן עוזר למשוך מזחלת מעט כלפי מעלה, ולכן מכוניות מרוץ מעוצבות כך שהאוויר ילחץ אותן אל הכביש.",
        },
        {
          en: "The normal force is also what you feel as your own weight. A bathroom scale shows the normal force and not the pull of the Earth. In orbit the Earth still pulls on an astronaut, but no floor pushes back, and this is what we call weightlessness.",
          he: "הכוח הנורמלי הוא גם מה שאתם מרגישים כמשקל של עצמכם. מאזני אמבטיה מראים את הכוח הנורמלי ולא את המשיכה של כדור הארץ. במסלול כדור הארץ עדיין מושך את האסטרונאוט, אבל שום רצפה לא דוחפת בחזרה, ולזה אנחנו קוראים חוסר משקל.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "N = m g",
      text: {
        en: "Only on a level surface that does not accelerate, with no other force that presses or lifts.",
        he: "רק על משטח אופקי שלא מאיץ, כששום כוח אחר לא לוחץ ולא מרים.",
      },
    },
    {
      tex: "N = m g\\cos\\theta",
      text: {
        en: "On a slope of angle θ, whether the body slides or stays in place. At 60° it is half the weight.",
        he: "במישור משופע בזווית θ, בין שהגוף מחליק ובין שהוא נשאר במקום. ב־60° זה חצי מהמשקל.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "N = m\\,(g + a)",
      text: {
        en: "On the floor of a lift with the acceleration a, counted positive upwards. For a = −g it is zero.",
        he: "על רצפת מעלית בתאוצה a, שנחשבת חיובית כלפי מעלה. כש־⁦a = −g⁩ הוא אפס.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "f_s \\le \\mu_s N, \\qquad f_k = \\mu_k N",
      text: {
        en: "What the normal force is mostly needed for: the largest static friction and the kinetic friction between dry surfaces.",
        he: "למה צריך בדרך כלל את הכוח הנורמלי: החיכוך הסטטי המרבי והחיכוך הקינטי בין משטחים יבשים.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
  ],
  table: {
    title: { en: "One person, many normal forces", he: "אדם אחד, הרבה כוחות נורמליים" },
    intro: {
      en: "A person of 70 kg. On the Earth the weight is 687 N in every row, with g = 9.81 m/s².",
      he: "אדם שמסתו ⁦70 kg⁩. על כדור הארץ המשקל הוא ⁦687 N⁩ בכל שורה, עם ⁦g = 9.81 m/s²⁩.",
    },
    header: [
      { en: "Situation", he: "מצב" },
      { en: "Normal force", he: "הכוח הנורמלי" },
      { en: "Share of mg", he: "ביחס ל־⁦mg⁩" },
    ],
    rows: [
      [{ en: "Standing on level ground", he: "עמידה על קרקע אופקית" }, "687 N", "1.00"],
      [{ en: "The same on two feet, under each foot", he: "אותו דבר על שתי רגליים, מתחת לכל כף רגל" }, "343 N", "0.50"],
      [{ en: "Standing on a slope of 30°", he: "עמידה על מדרון של 30°" }, "595 N", "0.87"],
      [{ en: "Standing on a slope of 45°", he: "עמידה על מדרון של 45°" }, "486 N", "0.71"],
      [{ en: "Lift that accelerates upwards at 1.2 m/s²", he: "מעלית שמאיצה כלפי מעלה ב־⁦1.2 m/s²⁩" }, "771 N", "1.12"],
      [{ en: "Lift that moves at a steady speed", he: "מעלית שנעה במהירות קבועה" }, "687 N", "1.00"],
      [{ en: "Lift that accelerates downwards at 1.2 m/s²", he: "מעלית שמאיצה כלפי מטה ב־⁦1.2 m/s²⁩" }, "603 N", "0.88"],
      [{ en: "Lift in free fall, or a cabin in orbit", he: "מעלית בנפילה חופשית, או תא במסלול" }, "0 N", "0"],
      [{ en: "Standing on the Moon (weight there 113 N)", he: "עמידה על הירח (שם המשקל ⁦113 N⁩)" }, "113 N", "0.17"],
    ],
  },
  timeline: [
    {
      year: "1586",
      title: { en: "A load on a slope", he: "עומס על מישור משופע" },
      text: {
        en: "[[person:simon-stevin|Simon Stevin]] finds the balance of weights on two slopes from a closed chain of balls laid over them, and publishes the triangle of forces.",
        he: "[[person:simon-stevin|סימון סטווין]] מוצא את שיווי המשקל של משקולות על שני מישורים משופעים, מתוך שרשרת סגורה של כדורים שמונחת עליהם, ומפרסם את משולש הכוחות.",
      },
    },
    {
      year: "1687",
      title: { en: "The stone pushes the finger", he: "האבן דוחפת את האצבע" },
      text: {
        en: "To explain his third law [[person:isaac-newton|Isaac Newton]] chooses a contact force: “If you press a stone with your finger, the finger is also pressed by the stone.”",
        he: "כדי להסביר את החוק השלישי שלו בוחר [[person:isaac-newton|אייזק ניוטון]] בכוח מגע: ״אם תלחץ על אבן באצבע, גם האצבע נלחצת על ידי האבן.״",
      },
    },
    {
      year: "1699",
      title: { en: "Friction follows the load", he: "החיכוך הולך אחרי העומס" },
      text: {
        en: "[[person:guillaume-amontons|Guillaume Amontons]] reports that friction is proportional to the force that presses two surfaces together and does not depend on their size.",
        he: "[[person:guillaume-amontons|גיום אמונטון]] מדווח שהחיכוך פרופורציוני לכוח שלוחץ שני משטחים זה אל זה, ולא תלוי בגודל שלהם.",
      },
    },
    {
      year: "1781",
      title: { en: "Coulomb's machines", he: "המכונות של קולון" },
      text: {
        en: "[[person:charles-augustin-de-coulomb|Charles-Augustin de Coulomb]] wins the prize of the Paris Academy for a study of friction in which he varies the normal force, the speed and the time of contact.",
        he: "[[person:charles-augustin-de-coulomb|שארל־אוגוסטן דה קולון]] זוכה בפרס האקדמיה של פריז על מחקר בחיכוך, שבו הוא משנה את הכוח הנורמלי, את המהירות ואת זמן המגע.",
      },
    },
    {
      year: "1967",
      title: { en: "Why matter takes up room", he: "למה חומר תופס מקום" },
      text: {
        en: "Freeman Dyson and Andrew Lenard prove that matter made of nuclei and electrons is stable, and that the Pauli principle is essential for it.",
        he: "פרימן דייסון ואנדרו לנארד מוכיחים שחומר שעשוי מגרעינים ומאלקטרונים יציב, ושעקרון פאולי הכרחי לכך.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is the normal force always equal to mg?", he: "האם הכוח הנורמלי תמיד שווה ל־⁦mg⁩?" },
      answer: {
        en: "No. It equals $mg$ on a level surface without vertical acceleration and without other vertical forces. On a slope it is smaller. In a lift it can be larger or smaller, and under a pressing hand it is larger.",
        he: "לא. הוא שווה ל־$mg$ על משטח אופקי, בלי תאוצה אנכית ובלי כוחות אנכיים אחרים. במישור משופע הוא קטן יותר. במעלית הוא יכול להיות גדול יותר או קטן יותר, ותחת יד לוחצת הוא גדול יותר.",
      },
    },
    {
      question: { en: "Does the normal force always point up?", he: "האם הכוח הנורמלי תמיד פונה למעלה?" },
      answer: {
        en: "No. It points at right angles to the surface and away from it. A wall you lean on pushes you sideways. At the top of a loop the track is above the car and pushes it down.",
        he: "לא. הוא פונה בניצב למשטח, והרחק ממנו. קיר שאתם נשענים עליו דוחף אתכם הצידה. בראש לולאה המסילה נמצאת מעל הקרון ודוחפת אותו למטה.",
      },
    },
    {
      question: { en: "Can the normal force be negative?", he: "האם הכוח הנורמלי יכול להיות שלילי?" },
      answer: {
        en: "No. If a calculation gives a negative $N$, the assumption of contact was wrong: the body has left the surface, or it would need glue, a hook or a magnet to stay on it.",
        he: "לא. אם בחישוב יוצא $N$ שלילי, ההנחה שיש מגע הייתה שגויה: הגוף עזב את המשטח, או שהוא צריך דבק, וו או מגנט כדי להישאר עליו.",
      },
    },
    {
      question: { en: "Does the normal force do work?", he: "האם הכוח הנורמלי עושה עבודה?" },
      answer: {
        en: "On a surface at rest it does not, because it is at right angles to the motion. A moving surface can do [[term:work|work]] with it: the floor of a rising lift lifts you by its normal force.",
        he: "על משטח במנוחה לא, כי הוא ניצב לתנועה. משטח נע יכול לעשות בעזרתו [[term:work|עבודה]]: הרצפה של מעלית עולה מרימה אתכם בכוח הנורמלי שלה.",
      },
    },
  ],
  related: ["weight", "friction", "static-friction", "kinetic-friction", "newtons-laws-of-motion", "force", "free-fall", "centripetal-force"],
  links: [
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion",
      label: { en: "Newton's Principia, the third law, in Motte's translation", he: "״פרינקיפיה״ של ניוטון, החוק השלישי, בתרגומו של מוט" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Normal_force",
      label: { en: "Normal force, with its physical origin", he: "הכוח הנורמלי והמקור הפיזיקלי שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/math-ph/0209034",
      label: { en: "The stability of matter, by Elliott Lieb", he: "היציבות של החומר, מאת אליוט ליב" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Simon_Stevin",
      label: { en: "Simon Stevin and the balance on two slopes", he: "סימון סטווין ושיווי המשקל על שני מישורים משופעים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Friction",
      label: { en: "The laws of friction and their history", he: "חוקי החיכוך וההיסטוריה שלהם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Coulomb/",
      label: { en: "Charles Augustin Coulomb, a biography", he: "שארל־אוגוסטן דה קולון, ביוגרפיה" },
      publisher: "MacTutor",
    },
  ],
};
