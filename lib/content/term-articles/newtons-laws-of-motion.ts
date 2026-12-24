import type { TermArticle } from "./types";

export const newtonsLawsOfMotion: TermArticle = {
  seo: {
    title: { en: "Newton's Laws of Motion: The Three Laws in Short", he: "חוקי התנועה של ניוטון: שלושת החוקים בקצרה" },
    description: {
      en: "The three laws in plain words: a body keeps its velocity, net force is mass times acceleration, and forces come in pairs. One collision shows them all.",
      he: "שלושת החוקים במילים פשוטות: גוף שומר על מהירותו, הכוח השקול הוא מסה כפול תאוצה, וכוחות באים בזוגות. התנגשות אחת מראה את כולם.",
    },
  },
  definition: [
    {
      en: "Newton's laws of motion are three statements that connect the motion of bodies with the [[term:force|forces]] on them. First: without a net force a body stays at rest or moves on in a straight line at a constant speed. Second: the net force equals mass times acceleration, $\\sum\\mathbf F = m\\,\\mathbf a$. Third: when one body pushes another, the other pushes back equally hard in the opposite direction.",
      he: "חוקי התנועה של ניוטון הם שלושה משפטים שקושרים בין תנועת הגופים לבין [[term:force|הכוחות]] שפועלים עליהם. הראשון: בלי כוח שקול, גוף נשאר במנוחה או ממשיך בקו ישר במהירות קבועה. השני: הכוח השקול שווה למסה כפול התאוצה, $\\sum\\mathbf F = m\\,\\mathbf a$. השלישי: כשגוף אחד דוחף גוף אחר, האחר דוחף אותו בחזרה באותה עוצמה ובכיוון המנוגד.",
    },
    {
      en: "[[person:isaac-newton|Isaac Newton]] set them at the beginning of his *Principia* of 1687, under the heading “Axioms, or Laws of Motion”. Together with a rule for the forces themselves they are enough to work out how a ball flies, how a bridge holds and how the planets move.",
      he: "[[person:isaac-newton|אייזק ניוטון]] הציב אותם בתחילת *הפרינקיפיה* שלו מ־1687, תחת הכותרת ״אקסיומות, או חוקי התנועה״. יחד עם כלל לכוחות עצמם, הם מספיקים כדי לחשב איך כדור עף, איך גשר מחזיק ואיך כוכבי הלכת נעים.",
    },
    {
      en: "A single collision shows all three. In the figure a cart meets another at rest, with a spring buffer between them. Watch the graphs before, during and after the contact.",
      he: "התנגשות אחת מראה את שלושתם. באיור עגלה פוגעת בעגלה אחרת שנמצאת במנוחה, וביניהן פגוש קפיצי. הסתכלו על הגרפים לפני המגע, במהלכו ואחריו.",
    },
    {
      scene: "CollisionLawsScene",
      caption: {
        en: "One collision, and all three laws in it. Before and after the contact no force acts and each momentum stays constant. During the contact the two forces are mirror images, and each force is the slope of that cart's momentum.",
        he: "התנגשות אחת, וכל שלושת החוקים בתוכה. לפני המגע ואחריו לא פועל כוח, וכל תנע נשאר קבוע. בזמן המגע שני הכוחות הם תמונת ראי זה של זה, וכל כוח הוא השיפוע של התנע של אותה עגלה.",
      },
    },
    {
      en: "Where the momentum lines are level, no force acts: that is the first law. Where a line rises or falls, its slope is the force on that cart: the second law. The two force curves mirror each other at every moment: the third law. As a result the sum of the two [[term:momentum|momenta]] never changes.",
      he: "היכן שקווי התנע אופקיים, לא פועל כוח: זה החוק הראשון. היכן שקו עולה או יורד, השיפוע שלו הוא הכוח על אותה עגלה: החוק השני. שתי עקומות הכוח הן תמונת ראי זו של זו בכל רגע: החוק השלישי. לכן הסכום של שני [[term:momentum|התנעים]] לא משתנה אף פעם.",
    },
  ],
  sections: [
    {
      title: { en: "The first law: motion needs no cause", he: "החוק הראשון: תנועה לא צריכה סיבה" },
      blocks: [
        {
          en: "A body has [[term:inertia|inertia]]: it keeps its velocity by itself. Only a change of speed or direction calls for a force. Things around us stop when we no longer push them because friction and air act on them.",
          he: "לגוף יש [[term:inertia|אינרציה]]: הוא שומר על המהירות שלו מעצמו. רק שינוי בגודל המהירות או בכיוון שלה דורש כוח. דברים סביבנו נעצרים כשאנחנו מפסיקים לדחוף אותם, כי החיכוך והאוויר פועלים עליהם.",
        },
        {
          en: "The law speaks of the *net* force. A lamp that hangs from the ceiling has two forces on it, and they balance. It also needs a suitable observer: in a braking bus loose objects roll with nothing pushing them. A frame in which the first law is true is called an [[term:inertial-frame|inertial frame]], and the other two laws are written for such frames.",
          he: "החוק מדבר על הכוח *השקול*. על מנורה שתלויה מהתקרה פועלים שני כוחות, והם מאזנים זה את זה. החוק דורש גם צופה מתאים: באוטובוס שבולם חפצים חופשיים מתגלגלים בלי ששום דבר דוחף אותם. מערכת שבה החוק הראשון נכון נקראת [[term:inertial-frame|מערכת ייחוס אינרציאלית]], ושני החוקים האחרים כתובים למערכות כאלה.",
        },
      ],
    },
    {
      title: { en: "The second law: how much a force changes", he: "החוק השני: כמה כוח משנה" },
      blocks: [
        {
          en: "Twice the force gives twice the acceleration, and twice the [[term:mass|mass]] gives half of it. The acceleration points where the net force points, which need not be where the body is going.",
          he: "כוח כפול נותן תאוצה כפולה, ו[[term:mass|מסה]] כפולה נותנת חצי ממנה. התאוצה פונה לכיוון של הכוח השקול, וזה לא חייב להיות הכיוון שאליו הגוף נע.",
        },
        {
          scene: "FMaScene",
          caption: {
            en: "The second law on a straight track. A constant force pulls a ball from rest. Change the force or the mass during the run: the velocity never jumps, only the rate at which it grows changes.",
            he: "החוק השני על מסלול ישר. כוח קבוע מושך כדור ממנוחה. שנו את הכוח או את המסה תוך כדי התנועה: המהירות לא קופצת אף פעם, רק הקצב שבו היא גדלה משתנה.",
          },
        },
        {
          en: "Newton himself did not write $F = ma$. His sentence says that the change of motion is proportional to the force and happens along its line, and by motion he meant mass times velocity. In the notation of calculus, which others gave it later, his law is $\\sum\\mathbf F = d\\mathbf p/dt$. It holds for a system that no matter enters or leaves. For a rocket the momentum of the gas that leaves has to be counted too.",
          he: "ניוטון עצמו לא כתב $F = ma$. המשפט שלו אומר שהשינוי בתנועה פרופורציוני לכוח ונעשה לאורך הקו שלו, וב״תנועה״ הוא התכוון למסה כפול מהירות. בסימון של החשבון האינפיניטסימלי, שאחרים נתנו לו מאוחר יותר, החוק שלו הוא $\\sum\\mathbf F = d\\mathbf p/dt$. הוא נכון למערכת ששום חומר לא נכנס אליה ולא יוצא ממנה. ברקטה צריך לספור גם את התנע של הגז שעוזב אותה.",
        },
      ],
    },
    {
      title: { en: "The third law: forces come in pairs", he: "החוק השלישי: כוחות באים בזוגות" },
      blocks: [
        {
          en: "The two forces of a pair are equal and opposite, of the same kind, and act on *different* bodies. Therefore they never cancel. You walk because your foot pushes the ground backwards and the ground pushes your foot forwards. A rocket pushes gas out and the gas pushes the rocket. It needs no air to push against.",
          he: "שני הכוחות בזוג שווים ומנוגדים, מאותו סוג, ופועלים על גופים *שונים*. לכן הם אף פעם לא מבטלים זה את זה. אתם הולכים כי כף הרגל דוחפת את הקרקע לאחור, והקרקע דוחפת את כף הרגל קדימה. רקטה דוחפת גז החוצה, והגז דוחף את הרקטה. היא לא צריכה אוויר כדי להידחף ממנו.",
        },
        {
          en: "A book on a table is the usual trap. Its [[term:weight|weight]] and the [[term:normal-force|normal force]] of the table are equal and opposite, but both act on the book, so they are not such a pair. They balance because the book does not accelerate, which is the second law. The partner of the weight is the pull of the book on the Earth.",
          he: "ספר על שולחן הוא המלכודת הרגילה. [[term:weight|המשקל]] שלו ו[[term:normal-force|הכוח הנורמלי]] של השולחן שווים ומנוגדים, אבל שניהם פועלים על הספר, ולכן הם לא זוג כזה. הם מאזנים זה את זה כי הספר לא מאיץ, וזה החוק השני. בן הזוג של המשקל הוא הכוח שבו הספר מושך את כדור הארץ.",
        },
      ],
    },
    {
      title: { en: "How far the laws reach", he: "עד היכן החוקים מגיעים" },
      blocks: [
        {
          en: "The laws hold with great accuracy from dust grains to planets. Close to the speed of light momentum is no longer $m\\mathbf v$, and special relativity takes over. Inside atoms a particle has no definite path, and quantum mechanics takes over. In both cases Newton's laws come out again as the limit for slow or for large bodies.",
          he: "החוקים נכונים בדיוק רב, מגרגרי אבק ועד כוכבי לכת. קרוב למהירות האור התנע כבר אינו $m\\mathbf v$, ואת מקומם תופסת היחסות הפרטית. בתוך אטומים אין לחלקיק מסלול מוגדר, ואת מקומם תופסת מכניקת הקוונטים. בשני המקרים חוקי ניוטון מתקבלים שוב כגבול, לגופים איטיים או לגופים גדולים.",
        },
        {
          en: "In an accelerating or rotating frame the laws can be kept by adding [[term:fictitious-force|fictitious forces]]. Each law is worked through, with free-body diagrams and problems, in [[/classical-mechanics/newtons-three-laws|the article on the three laws]].",
          he: "במערכת מואצת או מסתובבת אפשר לשמור על החוקים אם מוסיפים [[term:fictitious-force|כוחות מדומים]]. [[/classical-mechanics/newtons-three-laws|המאמר על שלושת החוקים]] עובר על כל חוק לעומק, עם תרשימי כוחות ובעיות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\sum \\mathbf F = 0 \\iff \\mathbf v = \\text{const}",
      text: {
        en: "First law: no net force, no change of velocity, seen from an inertial frame.",
        he: "החוק הראשון: אין כוח שקול, אין שינוי במהירות, כשמסתכלים ממערכת ייחוס אינרציאלית.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "\\sum \\mathbf F = m\\,\\mathbf a",
      text: {
        en: "Second law, for a body of constant mass m: the vector sum of all forces on it gives its acceleration a.",
        he: "החוק השני, לגוף שמסתו הקבועה היא m: הסכום הווקטורי של כל הכוחות עליו קובע את התאוצה שלו, a.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "\\mathbf F_{AB} = -\\,\\mathbf F_{BA}",
      text: {
        en: "Third law: the force of A on B is equal and opposite to the force of B on A.",
        he: "החוק השלישי: הכוח ש־A מפעיל על B שווה ומנוגד לכוח ש־B מפעיל על A.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "m_A\\mathbf v_A + m_B\\mathbf v_B = \\text{const}",
      text: {
        en: "What the second and third laws give together: two bodies that act only on each other keep their total momentum.",
        he: "מה שהחוק השני והשלישי נותנים יחד: שני גופים שפועלים רק זה על זה שומרים על התנע הכולל שלהם.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    },
  ],
  table: {
    title: { en: "The three laws side by side", he: "שלושת החוקים זה לצד זה" },
    header: [
      { en: "Law", he: "חוק" },
      { en: "What it says", he: "מה הוא אומר" },
      { en: "Example", he: "דוגמה" },
      { en: "Common mistake", he: "טעות נפוצה" },
    ],
    rows: [
      [
        { en: "First", he: "ראשון" },
        { en: "No net force: the velocity stays as it is", he: "אין כוח שקול: המהירות נשארת כפי שהיא" },
        { en: "A puck glides on over smooth ice", he: "דיסקית ממשיכה להחליק על קרח חלק" },
        { en: "To think that a steady motion needs a steady force", he: "לחשוב שתנועה קבועה צריכה כוח קבוע" },
      ],
      [
        { en: "Second", he: "שני" },
        { en: "Net force equals mass times acceleration", he: "הכוח השקול שווה למסה כפול התאוצה" },
        { en: "30 N on 5 kg gives 6 m/s²", he: "⁦30 N⁩ על ⁦5 kg⁩ נותנים ⁦6 m/s²⁩" },
        { en: "To put in one force and forget the others", he: "להציב כוח אחד ולשכוח את האחרים" },
      ],
      [
        { en: "Third", he: "שלישי" },
        { en: "Two bodies act on each other equally and oppositely", he: "שני גופים פועלים זה על זה במידה שווה ובכיוונים מנוגדים" },
        { en: "Two skaters push off and both move", he: "שני מחליקים דוחפים זה את זה, ושניהם זזים" },
        { en: "To let the two forces cancel, though they act on two bodies", he: "לבטל את שני הכוחות זה בזה, אף שהם פועלים על שני גופים" },
      ],
    ],
  },
  timeline: [
    {
      year: "1638",
      title: { en: "Galileo's groundwork", he: "היסודות שהניח גלילאו" },
      text: {
        en: "[[person:galileo-galilei|Galileo]] argues that motion on a level plane goes on by itself, and shows that falling bodies gain speed in proportion to the time.",
        he: "[[person:galileo-galilei|גלילאו]] טוען שתנועה על מישור אופקי נמשכת מעצמה, ומראה שגופים נופלים צוברים מהירות ביחס ישר לזמן.",
      },
    },
    {
      year: "1684",
      title: { en: "Nine pages for Halley", he: "תשעה דפים להאלי" },
      text: {
        en: "After a question from Edmond Halley, Newton sends him a short treatise on the motion of bodies in orbit in November. Over the next year and a half it grows into the *Principia*.",
        he: "בעקבות שאלה של אדמונד האלי, ניוטון שולח לו בנובמבר חיבור קצר על תנועת גופים במסלול. בשנה וחצי הבאות הוא גדל ונעשה *הפרינקיפיה*.",
      },
    },
    {
      year: "1687",
      title: { en: "The *Principia*", he: "*הפרינקיפיה*" },
      text: {
        en: "The three laws appear in print. Newton supports the third with collisions of hanging balls and credits [[person:john-wallis|John Wallis]], Christopher Wren and [[person:christiaan-huygens|Christiaan Huygens]] with the rules for hard bodies.",
        he: "שלושת החוקים מופיעים בדפוס. ניוטון תומך בשלישי בעזרת התנגשויות של כדורים תלויים, ומייחס את הכללים לגופים קשיחים ל[[person:john-wallis|ג׳ון ואליס]], לכריסטופר רן ול[[person:christiaan-huygens|כריסטיאן הויגנס]].",
      },
    },
    {
      year: "1750",
      title: { en: "Euler's equations", he: "המשוואות של אוילר" },
      text: {
        en: "[[person:leonhard-euler|Leonhard Euler]] proposes the second law, as force equal to mass times acceleration, for every small part of a body or a fluid. It becomes the starting point for the mechanics of rigid bodies and flows.",
        he: "[[person:leonhard-euler|לאונרד אוילר]] מציע להחיל את החוק השני, כוח שווה למסה כפול תאוצה, על כל חלק קטן של גוף או של נוזל. זו נעשית נקודת המוצא של המכניקה של גופים קשיחים ושל זרימות.",
      },
    },
    {
      year: "1885",
      title: { en: "Frames made explicit", he: "מערכות הייחוס מקבלות הגדרה" },
      text: {
        en: "Ludwig Lange defines the inertial system, the frame in which the laws hold, without Newton's absolute space.",
        he: "לודוויג לנגה מגדיר את המערכת האינרציאלית, המערכת שבה החוקים נכונים, בלי המרחב המוחלט של ניוטון.",
      },
    },
    {
      year: "1905",
      title: { en: "A limit is found", he: "נמצא גבול" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] shows with special relativity that Newton's mechanics is an approximation for speeds far below that of light.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] מראה ביחסות הפרטית שהמכניקה של ניוטון היא קירוב, למהירויות קטנות בהרבה ממהירות האור.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What are Newton's three laws in simple words?", he: "מהם שלושת חוקי ניוטון במילים פשוטות?" },
      answer: {
        en: "One: things keep doing what they are doing unless something pushes or pulls them. Two: the harder the push and the smaller the mass, the faster the motion changes. Three: whatever you push pushes you back just as hard.",
        he: "אחד: דברים ממשיכים לעשות מה שהם עושים, אלא אם משהו דוחף או מושך אותם. שניים: ככל שהדחיפה חזקה יותר והמסה קטנה יותר, התנועה משתנה מהר יותר. שלושה: כל מה שאתם דוחפים דוחף אתכם בחזרה באותה עוצמה.",
      },
    },
    {
      question: { en: "Is the first law just the second law with zero force?", he: "האם החוק הראשון הוא רק החוק השני עם כוח אפס?" },
      answer: {
        en: "The formula of the second law does give zero acceleration for zero net force. But the first law also says that there are frames in which free bodies keep their velocity. The second law needs such a frame before it means anything.",
        he: "הנוסחה של החוק השני אכן נותנת תאוצה אפס כשהכוח השקול הוא אפס. אבל החוק הראשון אומר גם שיש מערכות ייחוס שבהן גופים חופשיים שומרים על המהירות שלהם. החוק השני זקוק למערכת כזאת לפני שיש לו משמעות.",
      },
    },
    {
      question: { en: "Why do action and reaction not cancel out?", he: "למה הפעולה והתגובה לא מבטלות זו את זו?" },
      answer: {
        en: "Because they act on two different bodies. Only forces on the same body can balance each other. When two skaters push off, each feels one of the two forces, and both start to move.",
        he: "כי הן פועלות על שני גופים שונים. רק כוחות על אותו גוף יכולים לאזן זה את זה. כששני מחליקים דוחפים זה את זה, כל אחד מרגיש אחד משני הכוחות, ושניהם מתחילים לנוע.",
      },
    },
    {
      question: { en: "Are Newton's laws still valid?", he: "האם חוקי ניוטון עדיין נכונים?" },
      answer: {
        en: "Yes, within their range. Engineers use them for buildings, cars and aircraft, and they serve for most work with spacecraft. They fail near the speed of light, in very strong gravity and on the scale of atoms.",
        he: "כן, בתחום שלהם. מהנדסים משתמשים בהם לבניינים, למכוניות ולמטוסים, והם מספיקים לרוב העבודה עם חלליות. הם נכשלים קרוב למהירות האור, בכבידה חזקה מאוד ובקנה המידה של אטומים.",
      },
    },
  ],
  related: ["force", "mass", "inertia", "acceleration", "inertial-frame", "momentum", "normal-force", "weight", "elastic-collision"],
  links: [
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion",
      label: { en: "Newton's Principia, the laws of motion, in Motte's translation", he: "״פרינקיפיה״ של ניוטון, חוקי התנועה, בתרגומו של מוט" },
      publisher: "Wikisource",
    },
    {
      url: "https://plato.stanford.edu/entries/newton-principia/",
      label: { en: "Newton's Philosophiae Naturalis Principia Mathematica", he: "״העקרונות המתמטיים של פילוסופיית הטבע״ של ניוטון" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://plato.stanford.edu/entries/newton/",
      label: { en: "Isaac Newton, and Euler's part in Newtonian mechanics", he: "אייזק ניוטון, וחלקו של אוילר במכניקה הניוטונית" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://plato.stanford.edu/entries/spacetime-iframes/",
      label: { en: "Inertial frames, from Newton to Einstein", he: "מערכות אינרציאליות, מניוטון עד איינשטיין" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://galileoandeinstein.phys.virginia.edu/tns_draft/tns_160to243.html",
      label: { en: "Galileo, Two New Sciences, Third Day", he: "״שני מדעים חדשים״ של גלילאו, היום השלישי" },
      publisher: "University of Virginia",
    },
    {
      url: "https://scholarlycommons.pacific.edu/euler-works/177/",
      label: { en: "Euler's paper on a new principle of mechanics (1750, printed 1752)", he: "המאמר של אוילר על עיקרון חדש במכניקה (1750, נדפס ב־1752)" },
      publisher: "Euler Archive",
    },
  ],
};
