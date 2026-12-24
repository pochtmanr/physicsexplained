import type { TermArticle } from "./types";

export const flux: TermArticle = {
  seo: {
    title: { en: "What Is Flux? Flow, Electric Flux and Magnetic Flux", he: "מהו שטף? זרימה, שטף חשמלי ושטף מגנטי" },
    description: {
      en: "Flux is how much of a flow or a field goes through a surface. What the word means for water, light, electric and magnetic fields, with units and examples.",
      he: "שטף הוא הכמות של זרימה או של שדה שעוברת דרך משטח. מה פירוש המילה במים, באור, בשדה חשמלי ובשדה מגנטי, עם היחידות ודוגמאות.",
    },
  },
  definition: [
    {
      en: "Flux is a measure of how much of something goes through a surface. For water through a hoop it is the volume that passes each second. For an electric or magnetic field, where nothing really flows, it is the same sum: the strength of the field times the area it goes straight through.",
      he: "שטף הוא מדד לכמות של משהו שעוברת דרך משטח. במים שעוברים בחישוק זה הנפח שעובר בכל שנייה. בשדה חשמלי או מגנטי שום דבר לא באמת זורם, אבל החישוב זהה: עוצמת השדה כפול השטח שהוא חוצה בניצב.",
    },
    {
      en: "Three things set it: how strong the flow or field is, how large the surface is, and how the surface is turned. Face a river with the hoop and it catches the most. Turn it edge on and nothing goes through.",
      he: "שלושה דברים קובעים אותו: כמה חזקים הזרימה או השדה, כמה גדול המשטח, ואיך הוא מוטה. החזיקו את החישוק ניצב לזרם של נהר, והוא יתפוס הכי הרבה. סובבו אותו כך שהזרם פוגש רק את השפה שלו, ושום דבר לא יעבור.",
    },
    {
      scene: "FluxThroughHoopScene",
      caption: {
        en: "The same hoop in water, sunlight, an electric field and a magnetic field. Turn it and change its size. The units differ, but the graph of the flux keeps its shape.",
        he: "אותו חישוק במים, באור שמש, בשדה חשמלי ובשדה מגנטי. סובבו אותו ושנו את גודלו. היחידות שונות, אבל גרף השטף שומר על צורתו.",
      },
    },
    {
      en: "In a formula the turning is a cosine: $\\Phi = E A\\cos\\theta$, where $\\theta$ is the angle between the field and the *normal*, the arrow at right angles to the surface. At 60° half of the flux is left.",
      he: "בנוסחה, ההטיה היא קוסינוס: $\\Phi = E A\\cos\\theta$, כאשר $\\theta$ היא הזווית בין השדה ל*נורמל*, החץ שניצב למשטח. ב־60° נשאר חצי מהשטף.",
    },
  ],
  sections: [
    {
      title: { en: "One word, several meanings", he: "מילה אחת, כמה משמעויות" },
      blocks: [
        {
          en: "**Electric flux** $\\Phi_E$ is the field summed over a surface. Its unit is the volt metre, V·m, which is the same as N·m²/C.",
          he: "**שטף חשמלי** $\\Phi_E$ הוא השדה מסוכם על פני משטח. היחידה שלו היא וולט־מטר, ⁦V·m⁩, והיא שווה ל־⁦N·m²/C⁩.",
        },
        {
          en: "**Magnetic flux** $\\Phi_B$ is the same sum for a [[term:magnetic-field|magnetic field]]. Its unit has a name of its own, the [[term:weber-unit|weber]]: one tesla through one square metre.",
          he: "**שטף מגנטי** $\\Phi_B$ הוא אותו סכום לשדה [[term:magnetic-field|מגנטי]]. ליחידה שלו יש שם משלה, [[term:weber-unit|ובר]]: טסלה אחת דרך מטר רבוע אחד.",
        },
        {
          en: "**Flow** of water, heat, light or particles really carries something across. Here the flux through a surface is an amount per second: litres per second, or watts.",
          he: "**זרימה** של מים, חום, אור או חלקיקים באמת מעבירה משהו. כאן השטף דרך משטח הוא כמות בשנייה: ליטרים בשנייה, או ואטים.",
        },
        {
          en: "There is a trap. In the study of heat, light and particles many books call the amount per second *and per square metre* the flux. When they say that the flux of sunlight at the Earth is about 1361 W/m², they mean the strength of the flow, not a total. The unit tells you which meaning is used: if it contains “per square metre”, it is the strength.",
          he: "יש כאן מלכודת. כשעוסקים בחום, באור ובחלקיקים, ספרים רבים קוראים שטף לכמות בשנייה *ובמטר רבוע*. כשהם אומרים שהשטף של אור השמש בכדור הארץ הוא כ־⁦1361 W/m²⁩, הם מתכוונים לעוצמת הזרימה, לא לסכום הכולל. היחידה מגלה לכם לאיזו משמעות הכוונה: אם כתוב בה ״למטר רבוע״, זו העוצמה.",
        },
      ],
    },
    {
      title: { en: "When is flux negative?", he: "מתי השטף שלילי?" },
      blocks: [
        {
          en: "A flat surface has two sides, and you choose which way its normal points. Field that goes through along the normal counts as positive, field that goes the other way as negative. Turn the surface over and the sign changes, although nothing in the field has.",
          he: "למשטח שטוח יש שני צדדים, ואתם בוחרים לאן הנורמל שלו פונה. שדה שעובר בכיוון הנורמל נחשב חיובי, ושדה שעובר בכיוון ההפוך נחשב שלילי. הפכו את המשטח, והסימן ישתנה, אף שבשדה עצמו לא השתנה דבר.",
        },
        {
          en: "For a *closed* surface, one with an inside, the custom is that the normal points out. Flux is then positive where the field leaves and negative where it enters.",
          he: "במשטח *סגור*, כזה שמקיף נפח, מקובל שהנורמל פונה החוצה. אז השטף חיובי במקום שהשדה יוצא ושלילי במקום שהוא נכנס.",
        },
      ],
    },
    {
      title: { en: "Flux through a closed surface counts the charge inside", he: "השטף דרך משטח סגור סופר את המטען שבפנים" },
      blocks: [
        {
          en: "Put a net round a tap that is running under water, and as much water leaves the net as the tap gives, whatever the shape of the net. A net with no tap in it has as much water coming in as going out.",
          he: "שימו רשת סביב ברז שזורם מתחת למים. כמות המים שיוצאת מהרשת שווה לכמות שהברז נותן, תהיה צורת הרשת אשר תהיה. ברשת שאין בה ברז נכנסת בדיוק אותה כמות שיוצאת.",
        },
        {
          en: "The electric field does the same, with charge in place of the tap. The total flux out of a closed surface is the charge inside divided by $\\varepsilon_0$. This is Gauss's law. A charge of 1 nC sends out 113 V·m, through any surface drawn round it.",
          he: "כך מתנהג גם השדה החשמלי, עם מטען במקום הברז. השטף הכולל שיוצא ממשטח סגור הוא המטען שבפנים חלקי $\\varepsilon_0$. זה חוק גאוס. ממטען של ⁦1 nC⁩ יוצאים ⁦113 V·m⁩, דרך כל משטח שמקיף אותו.",
        },
        {
          scene: "GaussianSurfacesScene",
          caption: {
            en: "Only the charge inside counts. Drag the line of charge about and try other shapes. The outline changes where the flux goes through, and the total stays the same until the charge is outside.",
            he: "רק המטען שבפנים קובע. גררו את קו המטען ונסו צורות אחרות. קו המתאר משנה את המקומות שבהם השטף עובר, והסכום נשאר אותו סכום עד שהמטען יוצא החוצה.",
          },
        },
        {
          en: "Zero flux does not mean that there is no field. Outside charges make a field on the surface too, but what they send in on one side goes out on the other. The [[/electromagnetism/gauss-law|topic on Gauss's law]] shows what can be done with this, and [[term:gaussian-surface|Gaussian surface]] tells how to choose a useful shape.",
          he: "שטף אפס לא אומר שאין שדה. גם מטענים שבחוץ יוצרים שדה על המשטח, אבל מה שהם מכניסים בצד אחד יוצא בצד השני. [[/electromagnetism/gauss-law|הנושא על חוק גאוס]] מראה מה אפשר לעשות עם זה, והערך [[term:gaussian-surface|משטח גאוס]] מסביר איך בוחרים צורה שימושית.",
        },
        {
          en: "For a magnetic field the total through a closed surface is always zero. No magnetic charge has ever been found that could act as the tap.",
          he: "בשדה מגנטי השטף הכולל דרך משטח סגור הוא תמיד אפס. מעולם לא נמצא מטען מגנטי שיכול למלא את תפקיד הברז.",
        },
      ],
    },
    {
      title: { en: "Why magnetic flux runs our power stations", he: "איך שטף מגנטי מפעיל את תחנות הכוח" },
      blocks: [
        {
          en: "The flux of a magnetic field through a loop of wire is worth knowing because of what happens when it *changes*. A changing flux drives a current round the loop, and the faster it changes the stronger the push. This is [[term:faradays-law-term|Faraday's law]]. In a generator a coil turns in a magnetic field. The area and the field stay the same, and the angle does the work.",
          he: "השטף של שדה מגנטי דרך לולאת תיל חשוב בגלל מה שקורה כשהוא *משתנה*. שטף משתנה מניע זרם בלולאה, וככל שהוא משתנה מהר יותר הדחיפה חזקה יותר. זה [[term:faradays-law-term|חוק פאראדיי]]. בגנרטור סליל מסתובב בתוך שדה מגנטי. השטח והשדה לא משתנים, והזווית עושה את העבודה.",
        },
        {
          en: "In a ring of superconducting metal the magnetic flux cannot take just any value. It comes in equal steps of 2.07 × 10⁻¹⁵ weber. In the magnetic field of the Earth that much goes through a square with sides of about six thousandths of a millimetre.",
          he: "בטבעת של מתכת מוליכת־על השטף המגנטי לא יכול לקבל כל ערך. הוא בא במנות שוות של ⁦2.07 × 10⁻¹⁵⁩ ובר. בשדה המגנטי של כדור הארץ זה מה שעובר דרך ריבוע שצלעו כשש אלפיות המילימטר.",
        },
      ],
    },
    {
      title: { en: "Flux is not the field", he: "השטף אינו השדה" },
      blocks: [
        {
          en: "The field belongs to a point. The flux belongs to a surface, and it is a single number without a direction. A weak field over a large area and a strong field over a small one can have the same flux.",
          he: "השדה שייך לנקודה. השטף שייך למשטח, והוא מספר אחד בלי כיוון. לשדה חלש על שטח גדול ולשדה חזק על שטח קטן יכול להיות אותו שטף.",
        },
        {
          en: "In a drawing you can think of flux as the number of [[term:field-line|field lines]] that go through the surface, with those going back counted as minus. It is a good way to guess a sign or to compare two surfaces. The true value comes from the field, not from the lines someone chose to draw.",
          he: "בציור אפשר לחשוב על השטף כעל מספר [[term:field-line|קווי השדה]] שעוברים דרך המשטח, כשאלה שחוזרים נספרים במינוס. זו דרך טובה לנחש סימן או להשוות בין שני משטחים. הערך האמיתי בא מהשדה, לא מהקווים שמישהו בחר לצייר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Phi_E = E A\\cos\\theta",
      text: {
        en: "A flat surface of area A in an even field E. The angle θ is measured from the normal, not from the surface.",
        he: "משטח שטוח ששטחו A בשדה אחיד E. הזווית θ נמדדת מהנורמל, לא מהמשטח.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "\\Phi_E = \\int \\mathbf E\\cdot d\\mathbf A",
      text: {
        en: "Any surface in any field: cut it into patches small enough to be flat, work out each one and add them.",
        he: "כל משטח בכל שדה: חותכים אותו לפיסות קטנות עד שהן שטוחות, מחשבים כל אחת ומחברים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "\\oint \\mathbf E\\cdot d\\mathbf A = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}",
      text: {
        en: "Gauss's law. The circle on the integral means a closed surface, and only the charge inside it counts.",
        he: "חוק גאוס. העיגול שעל האינטגרל אומר שהמשטח סגור, ורק המטען שבתוכו נחשב.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "\\Phi_B = \\int \\mathbf B\\cdot d\\mathbf A, \\quad \\mathcal E = -\\frac{d\\Phi_B}{dt}",
      text: {
        en: "Magnetic flux, and Faraday's law: the voltage driven round a loop is set by how fast the flux through it changes.",
        he: "שטף מגנטי, וחוק פאראדיי: המתח שמניע זרם בלולאה נקבע לפי הקצב שבו השטף דרכה משתנה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
    },
  ],
  table: {
    title: { en: "One hoop, four kinds of flux", he: "חישוק אחד, ארבעה סוגי שטף" },
    intro: {
      en: "A hoop of 0.20 m², about half a metre across, facing the flow or field.",
      he: "חישוק ששטחו ⁦0.20 m²⁩, ברוחב של כחצי מטר, כשהוא ניצב לזרימה או לשדה.",
    },
    header: [
      { en: "What goes through", he: "מה עובר" },
      { en: "Strength", he: "עוצמה" },
      { en: "Flux", he: "שטף" },
    ],
    rows: [
      [{ en: "A slow river", he: "נהר איטי" }, "0.5 m/s", "100 L/s"],
      [{ en: "Full sunlight at the ground", he: "אור שמש מלא על הקרקע" }, "1000 W/m²", "200 W"],
      [{ en: "The electric field of the air in fine weather", he: "השדה החשמלי של האוויר במזג אוויר נאה" }, "120 V/m", "24 V·m"],
      [{ en: "The magnetic field of the Earth", he: "השדה המגנטי של כדור הארץ" }, "50 µT", "10 µWb"],
    ],
  },
  timeline: [
    {
      year: "1822",
      title: { en: "Heat that flows", he: "חום שזורם" },
      text: {
        en: "[[person:joseph-fourier|Joseph Fourier]] publishes his theory of heat, in which the heat that flows through a surface is a central quantity.",
        he: "[[person:joseph-fourier|ז׳וזף פורייה]] מפרסם את תורת החום שלו, שבה החום שזורם דרך משטח הוא גודל מרכזי.",
      },
    },
    {
      year: "1831",
      title: { en: "Changing magnetism makes a current", he: "מגנטיות משתנה יוצרת זרם" },
      text: {
        en: "[[person:michael-faraday|Michael Faraday]] discovers induction. He describes it with magnetic curves that a wire cuts through, a picture that later became magnetic flux.",
        he: "[[person:michael-faraday|מייקל פאראדיי]] מגלה את ההשראה. הוא מתאר אותה בעזרת עקומות מגנטיות שתיל חוצה, תמונה שהפכה לימים לשטף המגנטי.",
      },
    },
    {
      year: "1840",
      title: { en: "Flux and charge", he: "שטף ומטען" },
      text: {
        en: "[[person:carl-friedrich-gauss|Carl Friedrich Gauss]] publishes his general theorems on forces that fall with the square of the distance. One of them ties the flux out of a closed surface to what it encloses.",
        he: "[[person:carl-friedrich-gauss|קרל פרידריך גאוס]] מפרסם את המשפטים הכלליים שלו על כוחות שנחלשים לפי ריבוע המרחק. אחד מהם קושר בין השטף שיוצא ממשטח סגור למה שנמצא בתוכו.",
      },
    },
    {
      year: "1873",
      title: { en: "Forces and fluxes", he: "כוחות ושטפים" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] sorts the quantities of electricity into “Forces”, which belong to lines, and “Fluxes”, which belong to areas.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] ממיין את הגדלים של החשמל ל״כוחות״, ששייכים לקווים, ול״שטפים״, ששייכים לשטחים.",
      },
    },
    {
      year: "1935",
      title: { en: "The weber", he: "היחידה ובר" },
      text: {
        en: "A committee of the International Electrotechnical Commission recommends the name weber for the unit of magnetic flux, after Wilhelm Eduard Weber.",
        he: "ועדה של הנציבות הבינלאומית לאלקטרוטכניקה ממליצה על השם ובר ליחידת השטף המגנטי, על שם וילהלם אדוארד ובר.",
      },
    },
    {
      year: "1961",
      title: { en: "Flux in steps", he: "שטף במנות" },
      text: {
        en: "Two teams, working independently, find that the magnetic flux held by a superconductor comes in equal steps.",
        he: "שני צוותים, שעובדים כל אחד לבדו, מוצאים שהשטף המגנטי שכלוא במוליך־על בא במנות שוות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is flux in simple words?", he: "מהו שטף במילים פשוטות?" },
      answer: {
        en: "It is how much of something goes through a surface. For water it is the volume per second, for a field it is the field strength times the area it goes straight through.",
        he: "זו הכמות של משהו שעוברת דרך משטח. במים זה הנפח בשנייה, ובשדה זו עוצמת השדה כפול השטח שהוא חוצה בניצב.",
      },
    },
    {
      question: {
        en: "What is the difference between electric flux and electric field?",
        he: "מה ההבדל בין שטף חשמלי לשדה חשמלי?",
      },
      answer: {
        en: "The field is a push per coulomb at one point and has a direction. The flux is a number for a whole surface, made by adding up the field over it.",
        he: "השדה הוא הדחיפה לכל קולון בנקודה אחת, ויש לו כיוון. השטף הוא מספר אחד למשטח שלם, והוא מתקבל כשמסכמים עליו את השדה.",
      },
    },
    {
      question: { en: "What is the unit of flux?", he: "מהי היחידה של שטף?" },
      answer: {
        en: "It depends on the kind. Electric flux is measured in volt metres, magnetic flux in webers, the flow of water in litres or cubic metres per second, and light in watts.",
        he: "זה תלוי בסוג. שטף חשמלי נמדד בוולט־מטר, שטף מגנטי בובר, זרימת מים בליטרים או במטרים מעוקבים בשנייה, ואור בוואטים.",
      },
    },
    {
      question: { en: "Does anything flow in electric flux?", he: "האם משהו זורם בשטף חשמלי?" },
      answer: {
        en: "No. The word is borrowed from flowing water because the arithmetic is the same. A field at rest carries nothing through the surface.",
        he: "לא. המילה מושאלת ממים זורמים, כי החשבון זהה. שדה במנוחה לא מעביר שום דבר דרך המשטח.",
      },
    },
    {
      question: { en: "When is the flux through a surface zero?", he: "מתי השטף דרך משטח הוא אפס?" },
      answer: {
        en: "When there is no field, when the field runs along the surface without crossing it, or when as much goes in as comes out.",
        he: "כשאין שדה, כשהשדה עובר לאורך המשטח ולא חוצה אותו, או כשמה שנכנס שווה למה שיוצא.",
      },
    },
    {
      question: { en: "Where does the word flux come from?", he: "מאיפה בא השם שטף?" },
      answer: { en: "From the Latin *fluxus*, which means flow.", he: "זה התרגום של ⁦flux⁩, מהמילה הלטינית *fluxus*, שפירושה זרימה." },
    },
  ],
  related: [
    "electric-field",
    "field-line",
    "gaussian-surface",
    "magnetic-field",
    "weber-unit",
    "faradays-law-term",
    "divergence",
    "flux-linkage",
    "charge-density",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/6-1-electric-flux",
      label: { en: "Electric flux, with the hoop in the river", he: "שטף חשמלי, עם החישוק בנהר" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law",
      label: { en: "Magnetic flux and Faraday's law", he: "שטף מגנטי וחוק פאראדיי" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Flux",
      label: { en: "The two meanings of flux and the origin of the word", he: "שתי המשמעויות של שטף ומקור המילה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikisource.org/wiki/A_Treatise_on_Electricity_and_Magnetism/Preliminary",
      label: {
        en: "Maxwell, Treatise on Electricity and Magnetism, on forces and fluxes",
        he: "מקסוול, חיבור על חשמל ומגנטיות, על כוחות ושטפים",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/",
      label: { en: "Gauss and his papers of 1840 on magnetism and forces", he: "גאוס והמאמרים שלו מ־1840 על מגנטיות ועל כוחות" },
      publisher: "MacTutor",
    },
    {
      url: "https://en.wikipedia.org/wiki/Weber_(unit)",
      label: { en: "The weber and its name", he: "היחידה ובר והשם שלה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?flxquhs2e",
      label: { en: "The value of the magnetic flux quantum", he: "הערך של קוונט השטף המגנטי" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Magnetic_flux_quantum",
      label: { en: "The discovery of the steps of magnetic flux", he: "גילוי המנות של השטף המגנטי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Solar_constant",
      label: { en: "The strength of sunlight above the air", he: "עוצמת אור השמש מעל האטמוספרה" },
      publisher: "Wikipedia",
    },
  ],
};
