import type { TermArticle } from "./types";

export const lineIntegral: TermArticle = {
  seo: {
    title: { en: "What Is a Line Integral? Adding Up Work Along a Path", he: "מהו אינטגרל קווי? מחברים עבודה לאורך מסלול" },
    description: {
      en: "A line integral adds up a field along a path, step by step. See the work grow, when the route matters, and what voltage has to do with it.",
      he: "אינטגרל קווי מחבר שדה לאורך מסלול, צעד אחר צעד. ראו איך העבודה מצטברת, מתי הדרך שבחרתם משנה, ומה הקשר למתח חשמלי.",
    },
  },
  definition: [
    {
      en: "A line integral is a sum taken along a path. You cut the path into short steps, multiply the length of each step by the part of the field that points along it, and add up the results.",
      he: "אינטגרל קווי הוא סכום לאורך מסלול. חותכים את המסלול לצעדים קצרים, כופלים את האורך של כל צעד בחלק של השדה שמצביע לאורכו, ומחברים את התוצאות.",
    },
    {
      en: "The best-known example is [[term:work|work]]. Push a crate 5 m along a straight floor with 20 N and the work is 20 times 5, or 100 J. One multiplication is enough because nothing changes on the way. When the path bends, or the [[term:force|force]] differs from place to place, one multiplication will not do. But a short enough step is nearly straight, and the force hardly changes along it. So multiply step by step, and add.",
      he: "הדוגמה המוכרת ביותר היא [[term:work|עבודה]]. דחפו ארגז ⁦5 m⁩ על רצפה ישרה בכוח של ⁦20 N⁩, והעבודה היא 20 כפול 5, כלומר ⁦100 J⁩. מכפלה אחת מספיקה, כי שום דבר לא משתנה בדרך. כשהמסלול מתעקל, או כש[[term:force|הכוח]] שונה ממקום למקום, מכפלה אחת כבר לא תספיק. אבל צעד קצר מספיק הוא כמעט ישר, והכוח כמעט לא משתנה לאורכו. לכן כופלים צעד אחר צעד, ומחברים.",
    },
    {
      en: "Only the part of the force along the step counts. A force straight across the path does no work, and a force against the motion gives a negative amount.",
      he: "רק החלק של הכוח שלאורך הצעד נחשב. כוח שניצב למסלול לא עושה עבודה, וכוח שפועל נגד התנועה נותן תרומה שלילית.",
    },
    {
      scene: "PathWorkScene",
      caption: {
        en: "Each step adds the force along it times its length. The bars are the steps, and their total area is the work. Compare the three ways from A to B, first with the same force everywhere and then in the whirl.",
        he: "כל צעד מוסיף את הכוח שלאורכו כפול האורך שלו. העמודות הן הצעדים, והשטח הכולל שלהן הוא העבודה. השוו בין שלוש הדרכים מ־A ל־B, קודם כשהכוח זהה בכל מקום ואחר כך במערבולת.",
      },
    },
    {
      en: "With more and shorter steps the sum settles on a definite value. That value is the line integral. In the whirl, the lower way gives 11.31 J with 4 steps, 12.42 J with 12 and 12.55 J with 40. The exact value is $4\\pi$, or 12.57 J.",
      he: "ככל שהצעדים רבים וקצרים יותר, הסכום מתייצב על ערך מוגדר. הערך הזה הוא האינטגרל הקווי. במערבולת, הדרך התחתונה נותנת ⁦11.31 J⁩ ב־4 צעדים, ⁦12.42 J⁩ ב־12 ו־⁦12.55 J⁩ ב־40. הערך המדויק הוא $4\\pi$, כלומר ⁦12.57 J⁩.",
    },
  ],
  sections: [
    {
      title: { en: "How to read the formula", he: "איך קוראים את הנוסחה" },
      blocks: [
        {
          en: "In symbols the work from A to B is $\\int_A^B \\mathbf F\\cdot d\\boldsymbol\\ell$. The stretched S stands for a sum. $d\\boldsymbol\\ell$ is one short step, with a length and a direction. The dot takes the part of $\\mathbf F$ along that step and multiplies it by the length.",
          he: "בסימנים, העבודה מ־A ל־B היא $\\int_A^B \\mathbf F\\cdot d\\boldsymbol\\ell$. האות S המתוחה מסמנת סכום. $d\\boldsymbol\\ell$ הוא צעד קצר אחד, עם אורך וכיוון. הנקודה לוקחת את החלק של $\\mathbf F$ שלאורך הצעד הזה וכופלת אותו באורך.",
        },
        {
          en: "Here is one done by hand. A force of 2 N across the page and 1 N up it acts everywhere. Go 4 m across: the work is $2\\times 4 = 8$ J, and the upward part adds nothing. Go up 3 m first, then 4 m across, then down 3 m. The three pieces are $+3$, $+8$ and $-3$ J, and the sum is again 8 J.",
          he: "הנה חישוב אחד ביד. בכל מקום פועל כוח של ⁦2 N⁩ לרוחב הדף ו־⁦1 N⁩ במעלה הדף. התקדמו ⁦4 m⁩ לרוחב: העבודה היא $2\\times 4 = 8$ ג׳אול, והחלק שפונה למעלה לא מוסיף דבר. עכשיו עלו קודם ⁦3 m⁩, התקדמו ⁦4 m⁩ לרוחב, ורדו ⁦3 m⁩. שלושת החלקים הם $+3$, $+8$ ו־$-3$ ג׳אול, והסכום הוא שוב ⁦8 J⁩.",
        },
        {
          en: "The path has a direction. Walk it backwards and every step changes its sign, so the whole integral does too.",
          he: "למסלול יש כיוון. לכו בו אחורה, והסימן של כל צעד מתהפך, ולכן גם של האינטגרל כולו.",
        },
      ],
    },
    {
      title: { en: "When the route does not matter", he: "מתי הדרך לא משנה" },
      blocks: [
        {
          en: "In that example every route gives the same work, because what is gained on a detour is paid back on the return. A force with this property is called *conservative*. Gravity is one, and so is the force between charges that stay at rest.",
          he: "בדוגמה הזאת כל דרך נותנת אותה עבודה, כי מה שמרוויחים בעיקוף מחזירים בדרך חזרה. לכוח שיש לו התכונה הזאת קוראים *כוח משמר*. הכבידה היא כוח כזה, וגם הכוח בין מטענים שנשארים במנוחה.",
        },
        {
          en: "It is a valuable property. If the work depends only on the two ends, it can be written as a difference between two numbers, one for each end. For a force that number is the [[term:potential-energy|potential energy]]. For the [[term:electric-field|electric field]] it is the [[term:electric-potential-term|potential]], and the line integral of the field from A to B is the voltage between them, $V_A - V_B$.",
          he: "זו תכונה יקרת ערך. אם העבודה תלויה רק בשני הקצוות, אפשר לכתוב אותה כהפרש בין שני מספרים, אחד לכל קצה. לכוח, המספר הזה הוא [[term:potential-energy|האנרגיה הפוטנציאלית]]. [[term:electric-field|לשדה החשמלי]] הוא [[term:electric-potential-term|הפוטנציאל]], והאינטגרל הקווי של השדה מ־A ל־B הוא המתח ביניהן, $V_A - V_B$.",
        },
        {
          scene: "VoltageRampScene",
          caption: {
            en: "Three routes from A to B end with the same change of energy. The test charge climbs and falls differently on each route. The work done against the field depends only on where it starts and where it ends.",
            he: "שלוש דרכים מ־A ל־B נגמרות באותו שינוי באנרגיה. מטען הבוחן עולה ויורד אחרת בכל דרך. העבודה שנעשית נגד השדה תלויה רק בנקודת ההתחלה ובנקודת הסוף.",
          },
        },
        {
          en: "The reason lies in the field of a single charge. It points straight away from the charge, so a step sideways costs nothing, and only the change of distance counts. In whatever way a path winds, its steps outwards and inwards add up to the difference in distance between its ends. Many charges at rest are only many such fields added together.",
          he: "הסיבה נמצאת בשדה של מטען יחיד. הוא מצביע היישר הרחק מהמטען, ולכן צעד הצידה לא עולה כלום, ורק השינוי במרחק נחשב. איך שלא יתפתל המסלול, הצעדים החוצה והצעדים פנימה מסתכמים בהפרש בין המרחקים של שני הקצוות. מטענים רבים במנוחה הם רק הרבה שדות כאלה שמתחברים.",
        },
      ],
    },
    {
      title: { en: "When it does", he: "מתי הדרך כן משנה" },
      blocks: [
        {
          en: "For the whirl in the first figure the route is everything. Straight across, the force points sideways at every step and the work is zero. Along the lower half of the circle the force pushes all the way and the work is 12.57 J. Along the upper half it resists all the way, and the work is −12.57 J.",
          he: "במערבולת שבאיור הראשון הדרך היא הכול. בקו הישר הכוח ניצב לכל צעד, והעבודה היא אפס. לאורך החצי התחתון של המעגל הכוח דוחף כל הדרך, והעבודה היא ⁦12.57 J⁩. לאורך החצי העליון הוא מתנגד כל הדרך, והעבודה היא ⁦−12.57 J⁩.",
        },
        {
          en: "Go out by the lower way and back by the upper one, and you return to A with 25.13 J gained. A line integral round a closed path is written $\\oint$ and called the *circulation*. For a conservative field it is zero round every loop. If it is not zero for some loop, no potential can describe the field.",
          he: "צאו בדרך התחתונה וחזרו בעליונה, ותגיעו שוב ל־A עם רווח של ⁦25.13 J⁩. אינטגרל קווי על מסלול סגור כותבים $\\oint$, וקוראים לו *צירקולציה*. בשדה משמר הוא אפס בכל לולאה. אם הוא לא אפס בלולאה כלשהי, אין פוטנציאל שיכול לתאר את השדה.",
        },
        {
          en: "[[term:friction|Friction]] depends on the route in a simpler way. It always points against the motion, so every step costs work, and a longer path costs more.",
          he: "[[term:friction|חיכוך]] תלוי בדרך באופן פשוט יותר. הוא תמיד פועל נגד התנועה, ולכן כל צעד עולה עבודה, ומסלול ארוך יותר עולה יותר.",
        },
        {
          en: "The electric field has both characters. That of charges at rest is conservative. The field that appears around a changing magnetic field is not. Its circulation round a loop of wire is the [[term:emf|electromotive force]] that drives the current in a generator.",
          he: "לשדה החשמלי יש שני פנים. השדה של מטענים במנוחה הוא משמר. השדה שמופיע סביב שדה מגנטי משתנה אינו משמר. הצירקולציה שלו סביב לולאת תיל היא [[term:emf|הכוח האלקטרומניע]] שמזרים את הזרם בגנרטור.",
        },
      ],
    },
    {
      title: { en: "Two kinds of integral over a field", he: "שני סוגים של אינטגרל על שדה" },
      blocks: [
        {
          en: "A line integral asks how much of the field runs *along* a curve. An integral over a surface asks how much runs *through* it, and that is the [[term:flux|flux]]. Between them they carry all the laws of electricity and magnetism. Gauss's law is about flux. Voltage, the electromotive force and the magnetic field around a current are about line integrals.",
          he: "אינטגרל קווי שואל כמה מהשדה עובר *לאורך* עקומה. אינטגרל על משטח שואל כמה ממנו עובר *דרכו*, וזה [[term:flux|השטף]]. שניהם יחד נושאים את כל חוקי החשמל והמגנטיות. חוק גאוס עוסק בשטף. המתח, הכוח האלקטרומניע והשדה המגנטי סביב זרם עוסקים באינטגרלים קוויים.",
        },
        {
          en: "The [[/electromagnetism/electric-potential|topic on electric potential]] builds the voltage from a line integral, and the [[/classical-mechanics/energy-and-work|topic on energy and work]] uses the mechanical one.",
          he: "[[/electromagnetism/electric-potential|הנושא על פוטנציאל חשמלי]] בונה את המתח מאינטגרל קווי, ו[[/classical-mechanics/energy-and-work|הנושא על אנרגיה ועבודה]] משתמש באינטגרל המכני.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "W = \\int_A^B \\mathbf F\\cdot d\\boldsymbol\\ell",
      text: {
        en: "Work along a path from A to B: the force along each short step times its length, added up.",
        he: "העבודה לאורך מסלול מ־A ל־B: הכוח שלאורך כל צעד קצר כפול האורך שלו, והכול יחד.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
    {
      tex: "W = F\\,d\\cos\\theta",
      text: {
        en: "The simplest case: a constant force at the angle θ to a straight path of length d.",
        he: "המקרה הפשוט ביותר: כוח קבוע בזווית θ למסלול ישר באורך d.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
    {
      tex: "V_A - V_B = \\int_A^B \\mathbf E\\cdot d\\boldsymbol\\ell",
      text: {
        en: "The voltage between two points is the line integral of the electric field, by any route when the charges are at rest.",
        he: "המתח בין שתי נקודות הוא האינטגרל הקווי של השדה החשמלי, בכל דרך, כשהמטענים במנוחה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "\\oint \\mathbf E\\cdot d\\boldsymbol\\ell = 0",
      text: {
        en: "Round a closed path the field of charges at rest adds up to nothing.",
        he: "על מסלול סגור השדה של מטענים במנוחה מסתכם באפס.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "\\oint \\mathbf E\\cdot d\\boldsymbol\\ell = -\\frac{d\\Phi_B}{dt}",
      text: {
        en: "Where the magnetic flux through the loop changes, the sum is not zero. This is Faraday's law of induction.",
        he: "כשהשטף המגנטי דרך הלולאה משתנה, הסכום אינו אפס. זהו חוק ההשראה של פאראדיי.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
    },
  ],
  table: {
    title: { en: "Line integrals in physics", he: "אינטגרלים קוויים בפיזיקה" },
    intro: {
      en: "The same sum along a path has a different name for each field.",
      he: "לאותו סכום לאורך מסלול יש שם אחר בכל שדה.",
    },
    header: [{ en: "Field", he: "שדה" }, { en: "Path", he: "מסלול" }, { en: "What the sum gives", he: "מה הסכום נותן" }, { en: "Unit", he: "יחידה" }],
    rows: [
      [{ en: "Force", he: "כוח" }, { en: "From A to B", he: "מ־A ל־B" }, { en: "Work", he: "עבודה" }, "J"],
      [{ en: "Electric field of charges at rest", he: "שדה חשמלי של מטענים במנוחה" }, { en: "From A to B", he: "מ־A ל־B" }, { en: "Voltage between A and B", he: "המתח בין A ל־B" }, "V"],
      [{ en: "Electric field of charges at rest", he: "שדה חשמלי של מטענים במנוחה" }, { en: "Closed loop", he: "לולאה סגורה" }, { en: "Zero", he: "אפס" }, "V"],
      [{ en: "Electric field near a changing magnetic field", he: "שדה חשמלי ליד שדה מגנטי משתנה" }, { en: "Closed loop", he: "לולאה סגורה" }, { en: "Electromotive force", he: "כוח אלקטרומניע" }, "V"],
      [{ en: "Magnetic field, steady currents", he: "שדה מגנטי, זרמים קבועים" }, { en: "Closed loop", he: "לולאה סגורה" }, { en: "Current through the loop times μ₀", he: "הזרם דרך הלולאה כפול μ₀" }, "T·m"],
      [{ en: "Gravitational field", he: "שדה כבידה" }, { en: "From A to B", he: "מ־A ל־B" }, { en: "Work for each kilogram", he: "עבודה לכל קילוגרם" }, "J/kg"],
      [{ en: "Velocity of a fluid", he: "מהירות של זורם" }, { en: "Closed loop", he: "לולאה סגורה" }, { en: "Circulation, which measures swirl", he: "צירקולציה, שמודדת כמה הזורם מתערבל" }, "m²/s"],
    ],
  },
  timeline: [
    {
      year: "1829",
      title: { en: "Work gets its name", he: "העבודה מקבלת את שמה" },
      text: {
        en: "Gaspard-Gustave de Coriolis publishes a book on the effect of machines. In it he uses the word *work* in its present sense.",
        he: "גספר־גוסטב דה קוריוליס מפרסם ספר על פעולתן של מכונות. הוא משתמש בו במילה *עבודה* במובן שלה היום.",
      },
    },
    {
      year: "1850",
      title: { en: "A letter to Stokes", he: "מכתב לסטוקס" },
      text: {
        en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], writes to [[person:george-gabriel-stokes|George Gabriel Stokes]] with a theorem that links the sum round a closed curve to an integral over a surface inside it.",
        he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], כותב ל[[person:george-gabriel-stokes|ג׳ורג׳ גבריאל סטוקס]] על משפט שמקשר בין הסכום על עקומה סגורה לבין אינטגרל על משטח שהעקומה תוחמת.",
      },
    },
    {
      year: "1854",
      title: { en: "An examination question", he: "שאלה בבחינה" },
      text: {
        en: "Stokes sets the theorem as a question in a prize examination at Cambridge. One of the candidates is [[person:james-clerk-maxwell|James Clerk Maxwell]].",
        he: "סטוקס נותן את המשפט כשאלה בבחינה תחרותית על פרס בקיימברידג׳. אחד הנבחנים הוא [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]].",
      },
    },
    {
      year: "1873",
      title: { en: "Line-integral", he: "השם line-integral" },
      text: {
        en: "Maxwell uses the name *line-integral* in his *Treatise*. For a force, he writes, it “represents the work done on a body carried along the line”.",
        he: "מקסוול משתמש בשם *line-integral* ב*חיבור על חשמל ומגנטיות*. כשמדובר בכוח, הוא כותב, האינטגרל ״מייצג את העבודה שנעשית על גוף שנישא לאורך הקו״.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a line integral in simple words?", he: "מהו אינטגרל קווי במילים פשוטות?" },
      answer: {
        en: "It is a total collected along a route. At each step you note how strongly the field points your way, multiply by the length of the step, and add.",
        he: "זהו סכום שנאסף לאורך דרך. בכל צעד בודקים כמה מהשדה מצביע לכיוון ההליכה, כופלים באורך הצעד, ומחברים.",
      },
    },
    {
      question: { en: "Does the line integral give the length of the path?", he: "האם האינטגרל הקווי נותן את אורך המסלול?" },
      answer: {
        en: "No. It weighs each bit of the length by the field along it. A long path can give zero, for example one that always runs at a right angle to the field, or a round trip in a conservative field.",
        he: "לא. הוא נותן לכל קטע משקל לפי השדה שלאורכו. מסלול ארוך יכול לתת אפס, למשל מסלול שניצב לשדה כל הזמן, או הלוך ושוב בשדה משמר.",
      },
    },
    {
      question: { en: "What is the difference between a line integral and an ordinary integral?", he: "מה ההבדל בין אינטגרל קווי לאינטגרל רגיל?" },
      answer: {
        en: "An ordinary integral runs along a straight axis, and the function is a plain number at each point. A line integral follows a curve in the plane or in space and takes the part of a vector that lies along the curve. Written in terms of the distance walked, it becomes an ordinary integral.",
        he: "אינטגרל רגיל הולך לאורך ציר ישר, והפונקציה היא מספר רגיל בכל נקודה. אינטגרל קווי הולך לאורך עקומה במישור או במרחב, ולוקח את החלק של וקטור שנמצא לאורך העקומה. כשכותבים אותו לפי המרחק שעברתם, הוא הופך לאינטגרל רגיל.",
      },
    },
    {
      question: { en: "When is a line integral independent of the path?", he: "מתי אינטגרל קווי לא תלוי במסלול?" },
      answer: {
        en: "When the field is conservative, which means that the sum round every closed loop is zero. The field is then the [[term:gradient|gradient]] of some quantity, and the integral is the difference between the values of that quantity at the two ends.",
        he: "כשהשדה משמר, כלומר כשהסכום על כל לולאה סגורה הוא אפס. השדה הוא אז [[term:gradient|הגרדיאנט]] של גודל כלשהו, והאינטגרל הוא ההפרש בין הערכים של הגודל הזה בשני הקצוות.",
      },
    },
    {
      question: { en: "Why is the line integral of the electric field a voltage?", he: "למה האינטגרל הקווי של השדה החשמלי הוא מתח?" },
      answer: {
        en: "The field is the force on each coulomb. Added up along a path, it gives the work on each coulomb, in joules per coulomb. That unit is the volt.",
        he: "השדה הוא הכוח על כל קולון. כשמחברים אותו לאורך מסלול מקבלים את העבודה על כל קולון, בג׳אול לקולון. היחידה הזאת היא הוולט.",
      },
    },
  ],
  related: ["work", "electric-potential-term", "potential-energy", "gradient", "curl", "flux", "emf", "volt"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/7-1-work",
      label: { en: "Work as an integral along a path", he: "עבודה כאינטגרל לאורך מסלול" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/8-2-conservative-and-non-conservative-forces",
      label: { en: "Conservative and non-conservative forces", he: "כוחות משמרים וכוחות לא משמרים" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/13-4-induced-electric-fields",
      label: { en: "The electric field that is not conservative", he: "השדה החשמלי שאינו משמר" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://en.wikisource.org/wiki/A_Treatise_on_Electricity_and_Magnetism/Preliminary",
      label: { en: "Maxwell on line-integrals, articles 14 and 16", he: "מקסוול על אינטגרלים קוויים, סעיפים 14 ו־16" },
      publisher: "A Treatise on Electricity and Magnetism, 1873, via Wikisource",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/s/",
      label: { en: "The origin of Stokes's theorem", he: "המקור של משפט סטוקס" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Coriolis/",
      label: { en: "Coriolis and the word “work”", he: "קוריוליס והמילה ״עבודה״" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Line_integral",
      label: { en: "Line integrals of scalar and vector fields", he: "אינטגרלים קוויים של שדות סקלריים ווקטוריים" },
      publisher: "Wikipedia",
    },
  ],
};
