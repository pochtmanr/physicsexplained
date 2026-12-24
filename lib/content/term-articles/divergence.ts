import type { TermArticle } from "./types";

export const divergence: TermArticle = {
  seo: {
    title: { en: "What Is Divergence? Sources and Sinks of a Field", he: "מהו דיברגנץ? מקורות ובורות של שדה" },
    description: {
      en: "Divergence tells how much more of a field leaves a tiny box than enters it. See it with moving air and with charge, and why spreading out is not enough.",
      he: "הדיברגנץ אומר כמה יותר מהשדה יוצא מתיבה זעירה מאשר נכנס אליה. ראו זאת באוויר נע ובמטען חשמלי, ולמה לא מספיק שהחצים מתפזרים.",
    },
  },
  definition: [
    {
      en: "Divergence tells whether a field has a source at a point. Put a tiny box there and compare what flows out of it with what flows in. If more leaves than enters, the divergence is positive. If more enters, it is negative. If the two are equal, it is zero.",
      he: "הדיברגנץ אומר אם יש לשדה מקור בנקודה מסוימת. הציבו שם תיבה זעירה, והשוו בין מה שזורם ממנה החוצה למה שזורם פנימה. אם יוצא יותר, הדיברגנץ חיובי. אם נכנס יותר, הוא שלילי. אם השניים שווים, הוא אפס.",
    },
    {
      en: "To make it a property of the point and not of the box, divide the net outflow by the volume. Suppose that air enters a cube with 10 cm sides through one face at 2.0 m/s and leaves through the opposite face at 2.1 m/s. The net outflow is 0.1 m/s times 0.01 m², or 0.001 m³ each second. The volume is 0.001 m³. So the divergence is 1 per second: every cubic metre there sends out one extra cubic metre of air each second.",
      he: "כדי שזו תהיה תכונה של הנקודה ולא של התיבה, מחלקים את הזרימה נטו החוצה בנפח. נניח שאוויר נכנס לקובייה שאורך הצלע שלה ⁦10 cm⁩ דרך פאה אחת במהירות ⁦2.0 m/s⁩, ויוצא דרך הפאה שמולה במהירות ⁦2.1 m/s⁩. הזרימה נטו החוצה היא ⁦0.1 m/s⁩ כפול ⁦0.01 m²⁩, כלומר ⁦0.001 m³⁩ בכל שנייה. הנפח הוא ⁦0.001 m³⁩. לכן הדיברגנץ הוא 1 לשנייה: כל מטר מעוקב שם שולח החוצה מטר מעוקב נוסף של אוויר בכל שנייה.",
    },
    {
      en: "The box must be small, because the answer can differ from place to place. As it shrinks, the outflow falls with the volume and their ratio settles.",
      he: "התיבה חייבת להיות קטנה, כי התשובה יכולה להשתנות ממקום למקום. כשהיא מתכווצת, הזרימה החוצה קטנה יחד עם הנפח, והיחס ביניהן מתייצב.",
    },
    {
      scene: "BoxFlowScene",
      caption: {
        en: "A box shows a source only when more flows out than in. Each side has its own bar, and the last bar is the sum. Move the box in and out of the disc where air is released, and change its size.",
        he: "תיבה מגלה מקור רק כשיוצא ממנה יותר משנכנס. לכל צלע יש עמודה משלה, והעמודה האחרונה היא הסכום. הזיזו את התיבה אל תוך הדיסק שבו משתחרר אוויר ומחוצה לו, ושנו את הגודל שלה.",
      },
    },
    {
      en: "Divergence is a plain number at each point, with a sign and no direction. Its unit is that of the field divided by metres.",
      he: "הדיברגנץ הוא מספר רגיל בכל נקודה, עם סימן ובלי כיוון. היחידה שלו היא היחידה של השדה חלקי מטר.",
    },
  ],
  sections: [
    {
      title: { en: "Spreading out is not divergence", he: "התפזרות אינה דיברגנץ" },
      blocks: [
        {
          en: "The word suggests arrows that fan out, and that picture misleads. Outside the disc in the figure the air fans out in all directions, and yet the net outflow of any box there is zero. The arrows spread, but they also get shorter. The two effects cancel.",
          he: "המילה, שפירושה *התבדרות*, מזמינה תמונה של חצים שנפתחים כמו מניפה, והתמונה הזאת מטעה. מחוץ לדיסק שבאיור האוויר מתפזר לכל הכיוונים, ובכל זאת הזרימה נטו מכל תיבה שם היא אפס. החצים מתפזרים, אבל הם גם מתקצרים. שתי ההשפעות מתקזזות.",
        },
        {
          en: "The opposite happens too. Arrows that are all parallel can have a divergence, if they grow longer along their own direction. The cube above is such a case: straight wind that speeds up.",
          he: "קורה גם ההפך. לחצים מקבילים לגמרי יכול להיות דיברגנץ, אם הם מתארכים בכיוון שלהם עצמם. הקובייה שלמעלה היא מקרה כזה: רוח ישרה שמאיצה.",
        },
        {
          en: "The [[term:electric-field|field]] of a point charge spreads in every direction and has no divergence anywhere except at the charge itself. It weakens as $1/r^2$, while the area it passes through grows as $r^2$. What crosses a small sphere also crosses a large one, and nothing is added on the way. Only the inverse-square fall does this in space. A field that spread in the same way but fell as $1/r$ would need sources all along its path.",
          he: "[[term:electric-field|השדה]] של מטען נקודתי מתפזר לכל עבר, ואין לו דיברגנץ בשום מקום חוץ מהמטען עצמו. הוא נחלש כמו $1/r^2$, והשטח שהוא עובר דרכו גדל כמו $r^2$. מה שחוצה כדור קטן חוצה גם כדור גדול, ושום דבר לא נוסף בדרך. במרחב רק ירידה לפי הריבוע ההפוך עושה זאת. שדה שמתפזר באותה צורה אבל יורד כמו $1/r$ היה זקוק למקורות לאורך כל הדרך.",
        },
      ],
    },
    {
      title: { en: "What charge does to the field", he: "מה המטען עושה לשדה" },
      blocks: [
        {
          en: "For the electric field the sources are charges. [[/electromagnetism/gauss-law|Gauss's law]] says that the [[term:flux|flux]] out of a closed surface is the charge inside divided by $\\varepsilon_0$. Shrink the surface to a tiny box and divide by its volume. The charge divided by the volume is the [[term:charge-density|charge density]] $\\rho$, and what is left is $\\nabla\\cdot\\mathbf E = \\rho/\\varepsilon_0$.",
          he: "בשדה החשמלי המקורות הם מטענים. [[/electromagnetism/gauss-law|חוק גאוס]] אומר ש[[term:flux|השטף]] שיוצא ממשטח סגור הוא המטען שבפנים חלקי $\\varepsilon_0$. כווצו את המשטח לתיבה זעירה וחלקו בנפח שלה. המטען חלקי הנפח הוא [[term:charge-density|צפיפות המטען]] $\\rho$, ומה שנשאר הוא $\\nabla\\cdot\\mathbf E = \\rho/\\varepsilon_0$.",
        },
        {
          en: "This is Gauss's law at a point. Where there is positive charge the field has a source, where there is negative charge it has a sink, and in empty space its divergence is zero, however strong the field may be.",
          he: "זהו חוק גאוס בנקודה. היכן שיש מטען חיובי יש לשדה מקור, היכן שיש מטען שלילי יש לו בור, ובריק הדיברגנץ שלו הוא אפס, חזק ככל שהשדה יהיה.",
        },
        {
          en: "Flat layers of charge show it most simply, because the field has only one direction. The divergence is then the slope of the field.",
          he: "הכי פשוט לראות זאת בשכבות שטוחות של מטען, כי שם לשדה יש רק כיוון אחד. הדיברגנץ הוא אז השיפוע של השדה.",
        },
        {
          scene: "ChargedLayersScene",
          caption: {
            en: "The slope of the field is the charge density at that place. Change the charge in the two layers and move the mark. Outside the layers the field can be strong, but it is level: there is no charge and no divergence.",
            he: "שיפוע השדה נקבע לפי צפיפות המטען באותו מקום. שנו את המטען בשתי השכבות והזיזו את הסמן. מחוץ לשכבות השדה יכול להיות חזק, אבל הוא אופקי בגרף: אין שם מטען ואין דיברגנץ.",
          },
        },
        {
          en: "A strong field and a large divergence are different things. With only the first layer charged, there is a field on both sides of it but no divergence there. With both layers charged alike, the field in the middle is zero and the divergence is not.",
          he: "שדה חזק ודיברגנץ גדול הם שני דברים שונים. כשרק השכבה הראשונה טעונה, יש שדה משני הצדדים שלה, אבל אין שם דיברגנץ. כששתי השכבות טעונות במידה שווה, השדה באמצע הוא אפס, והדיברגנץ לא.",
        },
        {
          en: "The rule also works backwards: measure the field, take its slope, and you know the charge. In fair weather the electric field near the ground is about 120 V/m, and it weakens with height. From that change, researchers work out the charge in the air. A few kilometres up it is only about 0.1 picocoulomb in each cubic metre, which changes the field by about 11 V/m for each kilometre.",
          he: "הכלל עובד גם בכיוון ההפוך: מדדו את השדה, חשבו את השיפוע שלו, ותדעו מה המטען. במזג אוויר נאה השדה החשמלי ליד הקרקע הוא כ־⁦120 V/m⁩, והוא נחלש עם הגובה. מהשינוי הזה חוקרים מחשבים את המטען שבאוויר. בגובה של כמה קילומטרים הוא רק כ־0.1 פיקוקולון בכל מטר מעוקב, והוא משנה את השדה בכ־⁦11 V/m⁩ לכל קילומטר.",
        },
      ],
    },
    {
      title: { en: "Adding up many small boxes", he: "מחברים הרבה תיבות קטנות" },
      blocks: [
        {
          en: "Fill a room with small boxes. Air that leaves one box through an inner wall enters its neighbour, so all the inner walls cancel. What remains is the flow through the walls of the room. The divergence added up over the whole volume therefore equals the flux through its surface. This is the *divergence theorem*, and it turns a statement about every point into one about a [[term:gaussian-surface|closed surface]], and back.",
          he: "מלאו חדר בתיבות קטנות. אוויר שיוצא מתיבה אחת דרך דופן פנימית נכנס לתיבה השכנה, ולכן כל הדפנות הפנימיות מתקזזות. מה שנשאר הוא הזרימה דרך קירות החדר. לכן הדיברגנץ, כשמחברים אותו על פני כל הנפח, שווה לשטף דרך המעטפת. זהו *משפט הדיברגנץ*, והוא הופך טענה על כל נקודה לטענה על [[term:gaussian-surface|משטח סגור]], ובחזרה.",
        },
        {
          en: "Fluids gave the first use of the idea. Water hardly changes its volume, so as much must leave any small box as enters it, and the divergence of its velocity is zero everywhere away from taps and drains. For the magnetic field the divergence is zero without exception as far as anyone has found. It has no charges of its own, and its lines have no beginning and no end.",
          he: "השימוש הראשון ברעיון היה בנוזלים. מים כמעט לא משנים את נפחם, ולכן מכל תיבה קטנה חייב לצאת בדיוק מה שנכנס, והדיברגנץ של המהירות שלהם הוא אפס בכל מקום, חוץ מברזים ומפתחי ניקוז. בשדה המגנטי הדיברגנץ הוא אפס בלי שום יוצא מן הכלל, עד כמה שידוע. אין לו מטענים משלו, ולקווים שלו אין התחלה ואין סוף.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\nabla\\cdot\\mathbf F = \\lim_{V\\to 0}\\frac{1}{V}\\oint_S \\mathbf F\\cdot d\\mathbf A",
      text: {
        en: "What it means: the outflow from a small volume, divided by the volume.",
        he: "המשמעות: הזרימה החוצה מנפח קטן, חלקי הנפח.",
      },
    },
    {
      tex: "\\nabla\\cdot\\mathbf F = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z}",
      text: {
        en: "How it is worked out: the rate at which each part of the field grows along its own direction, added up.",
        he: "איך מחשבים: הקצב שבו כל רכיב של השדה גדל בכיוון שלו עצמו, והכול יחד.",
      },
    },
    {
      tex: "\\nabla\\cdot\\mathbf E = \\frac{\\rho}{\\varepsilon_0}",
      text: {
        en: "Gauss's law at a point. Charge is the source of the electric field.",
        he: "חוק גאוס בנקודה. המטען הוא המקור של השדה החשמלי.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "\\oint_S \\mathbf F\\cdot d\\mathbf A = \\int_V \\nabla\\cdot\\mathbf F\\,dV",
      text: {
        en: "The divergence theorem: what leaves through the surface is what the sources inside give off.",
        he: "משפט הדיברגנץ: מה שיוצא דרך המשטח הוא מה שהמקורות שבפנים פולטים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "\\nabla\\cdot\\mathbf B = 0",
      text: {
        en: "The magnetic field has no sources. No magnetic charge has been found.",
        he: "לשדה המגנטי אין מקורות. מטען מגנטי מעולם לא נמצא.",
      },
    },
  ],
  table: {
    title: { en: "Fields and their divergence", he: "שדות והדיברגנץ שלהם" },
    intro: {
      en: "Here r is the distance from the centre and k, a and ω are constants. The first five rows are pictures to test the idea on, the others are laws.",
      he: "כאן r הוא המרחק מהמרכז, ו־k, ‏a ו־ω הם קבועים. חמש השורות הראשונות הן תמונות לבדיקת הרעיון, והאחרות הן חוקי טבע.",
    },
    header: [{ en: "Field", he: "שדה" }, { en: "How it looks", he: "איך הוא נראה" }, { en: "Divergence", he: "דיברגנץ" }],
    rows: [
      [{ en: "Same strength and direction everywhere", he: "אותם עוצמה וכיוון בכל מקום" }, { en: "Parallel arrows of one length", he: "חצים מקבילים באורך אחיד" }, "0"],
      [{ en: "Speed a·r straight out from a point", he: "מהירות ⁦a·r⁩ ישר החוצה מנקודה" }, { en: "Fans out and grows", he: "מתפזר וגדל" }, "3a"],
      [{ en: "k/r² straight out from a point", he: "⁦k/r²⁩ ישר החוצה מנקודה" }, { en: "Fans out and shrinks", he: "מתפזר וקטן" }, { en: "0, except at the point itself", he: "0, חוץ מהנקודה עצמה" }],
      [{ en: "k/r straight out from a point", he: "⁦k/r⁩ ישר החוצה מנקודה" }, { en: "Fans out and shrinks more slowly", he: "מתפזר וקטן לאט יותר" }, "k/r²"],
      [{ en: "Turning like a solid disc at the rate ω", he: "סיבוב כמו דיסק קשיח בקצב ω" }, { en: "Circles", he: "מעגלים" }, "0"],
      [{ en: "Electric field", he: "שדה חשמלי" }, { en: "Starts and ends on charge", he: "מתחיל ונגמר במטענים" }, "ρ/ε₀"],
      [{ en: "Magnetic field", he: "שדה מגנטי" }, { en: "Closed or endless lines", he: "קווים סגורים או אינסופיים" }, "0"],
      [{ en: "Velocity of water", he: "מהירות של מים" }, { en: "Any", he: "כל צורה" }, { en: "0, as long as its density stays the same", he: "0, כל עוד הצפיפות נשארת קבועה" }],
    ],
  },
  timeline: [
    {
      year: "1761",
      title: { en: "Euler's fluid", he: "הזורם של אוילר" },
      text: {
        en: "A paper by [[person:leonhard-euler|Leonhard Euler]] on the motion of fluids is printed. It contains the condition that the three rates add up to zero when a fluid keeps its volume.",
        he: "מאמר של [[person:leonhard-euler|לאונרד אוילר]] על תנועת זורמים יוצא בדפוס. יש בו התנאי ששלושת הקצבים מסתכמים באפס כשהזורם שומר על נפחו.",
      },
    },
    {
      year: "1762",
      title: { en: "Volume into surface", he: "מנפח למשטח" },
      text: {
        en: "[[person:joseph-louis-lagrange|Joseph-Louis Lagrange]] turns integrals over a volume into integrals over its surface in a paper on sound. [[person:carl-friedrich-gauss|Carl Friedrich Gauss]] does so again in 1813 for special cases.",
        he: "[[person:joseph-louis-lagrange|ז׳וזף־לואי לגראנז׳]] הופך אינטגרלים על נפח לאינטגרלים על המשטח שתוחם אותו, במאמר על קול. [[person:carl-friedrich-gauss|קרל פרידריך גאוס]] עושה זאת שוב ב־1813 במקרים מיוחדים.",
      },
    },
    {
      year: "1826",
      title: { en: "A general proof", he: "הוכחה כללית" },
      text: {
        en: "Mikhail Ostrogradsky presents a proof of the divergence theorem to the Paris Academy, as part of his work on heat. A shortened version is printed in St Petersburg in 1831.",
        he: "מיכאיל אוסטרוגרדסקי מציג לאקדמיה בפריז הוכחה של משפט הדיברגנץ, כחלק מעבודתו על חום. גרסה מקוצרת נדפסת בסנקט פטרבורג ב־1831.",
      },
    },
    {
      year: "1871",
      title: { en: "Convergence", he: "התכנסות" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] names the quantity in a paper on physical quantities, but with the opposite sign. His *convergence* is positive where the field points inwards. He uses it again in his *Treatise* of 1873.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] נותן לגודל שם במאמר על גדלים פיזיקליים, אבל בסימן ההפוך. ה־*convergence* שלו, ״התכנסות״, חיובי היכן שהשדה מצביע פנימה. הוא משתמש בו שוב ב*חיבור על חשמל ומגנטיות* מ־1873.",
      },
    },
    {
      year: "1878",
      title: { en: "Divergence", he: "דיברגנץ" },
      text: {
        en: "William Kingdon Clifford turns the sign round and introduces the word *divergence* in his book *Elements of Dynamic*.",
        he: "ויליאם קינגדון קליפורד הופך את הסימן, ומציג את המילה *divergence* בספרו *Elements of Dynamic*.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is divergence in simple words?", he: "מהו דיברגנץ במילים פשוטות?" },
      answer: {
        en: "It is the net outflow from a tiny region, for each unit of its volume. A tap has positive divergence, a drain negative, and a stretch of pipe between them none.",
        he: "זו הזרימה נטו החוצה מאזור זעיר, על כל יחידה של נפח. לברז יש דיברגנץ חיובי, לפתח ניקוז שלילי, ולקטע הצינור שביניהם אין בכלל.",
      },
    },
    {
      question: { en: "What does zero divergence mean?", he: "מה המשמעות של דיברגנץ אפס?" },
      answer: {
        en: "That as much enters any tiny region as leaves it. The field can still be strong, can bend and can spread. It only has no source or sink there.",
        he: "שלכל אזור זעיר נכנס בדיוק מה שיוצא ממנו. השדה עדיין יכול להיות חזק, להתעקל ולהתפזר. רק אין לו שם מקור או בור.",
      },
    },
    {
      question: { en: "What is the difference between divergence and gradient?", he: "מה ההבדל בין דיברגנץ לגרדיאנט?" },
      answer: {
        en: "The [[term:gradient|gradient]] starts from a plain number at each point and gives an arrow. The divergence starts from an arrow at each point and gives a plain number.",
        he: "[[term:gradient|הגרדיאנט]] מתחיל ממספר רגיל בכל נקודה ונותן חץ. הדיברגנץ מתחיל מחץ בכל נקודה ונותן מספר רגיל.",
      },
    },
    {
      question: { en: "What is the difference between divergence and curl?", he: "מה ההבדל בין דיברגנץ לרוטור?" },
      answer: {
        en: "Divergence measures how much a field flows out of a point. [[term:curl|Curl]] measures how much it turns around a point. A pure whirl has curl and no divergence, and the field of a charge at rest has divergence at the charge and no curl.",
        he: "הדיברגנץ מודד כמה השדה זורם החוצה מנקודה. [[term:curl|הרוטור]] מודד כמה הוא מסתובב סביב נקודה. למערבולת טהורה יש רוטור ואין דיברגנץ, ולשדה של מטען במנוחה יש דיברגנץ במקום המטען ואין רוטור.",
      },
    },
    {
      question: { en: "How is divergence related to flux?", he: "מה הקשר בין דיברגנץ לשטף?" },
      answer: {
        en: "Flux belongs to a surface, divergence to a point. The divergence is the flux out of a tiny closed surface, divided by the volume inside. Added up over a larger volume, it gives the flux out of the larger surface.",
        he: "שטף שייך למשטח, ודיברגנץ שייך לנקודה. הדיברגנץ הוא השטף שיוצא ממשטח סגור זעיר, חלקי הנפח שבתוכו. כשמחברים אותו על פני נפח גדול יותר, מקבלים את השטף שיוצא מהמשטח הגדול.",
      },
    },
  ],
  related: ["flux", "gaussian-surface", "charge-density", "gradient", "curl", "electric-field", "laplace-equation", "field-line"],
  links: [
    {
      url: "https://en.wikisource.org/wiki/A_Treatise_on_Electricity_and_Magnetism/Preliminary",
      label: { en: "Maxwell on convergence, article 25", he: "מקסוול על convergence, סעיף 25" },
      publisher: "A Treatise on Electricity and Magnetism, 1873, via Wikisource",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/d/",
      label: { en: "The words “divergence” and “divergence theorem”", he: "המילים divergence ו־divergence theorem" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Divergence_theorem",
      label: { en: "Who proved the divergence theorem, and when", he: "מי הוכיח את משפט הדיברגנץ, ומתי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://encyclopediaofmath.org/wiki/Ostrogradski_formula",
      label: { en: "The divergence theorem", he: "משפט הדיברגנץ" },
      publisher: "Encyclopedia of Mathematics",
    },
    {
      url: "https://scholarlycommons.pacific.edu/euler-works/258/",
      label: { en: "Euler's Principia motus fluidorum", he: "Principia motus fluidorum של אוילר" },
      publisher: "Euler Archive, University of the Pacific",
    },
    {
      url: "https://en.wikipedia.org/wiki/Divergence",
      label: { en: "Divergence in different coordinates", he: "דיברגנץ במערכות צירים שונות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gauss%27s_law_for_magnetism",
      label: { en: "Why the magnetic field has no divergence", he: "למה לשדה המגנטי אין דיברגנץ" },
      publisher: "Wikipedia",
    },
    {
      url: "https://centaur.reading.ac.uk/24952/1/Rycroft%26Harrison_ElectromagneticPlasmaCoupling_SSR_preprint.pdf",
      label: { en: "Rycroft and Harrison on charge in the air found from Gauss's law", he: "רייקרופט והריסון על מטען באוויר שמחושב מחוק גאוס" },
      publisher: "University of Reading",
    },
  ],
};
