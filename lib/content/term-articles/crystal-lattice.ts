import type { TermArticle } from "./types";

export const crystalLattice: TermArticle = {
  seo: {
    title: { en: "Crystal Lattice: Unit Cell, Cubic Types and Planes", he: "סריג גבישי: תא יחידה, סריגים קוביים ומישורים" },
    description: { en: "A crystal lattice is the regular grid of points on which a crystal repeats. Turn one in 3D, compare the cubic types and look up real cell sizes.", he: "סריג גבישי הוא רשת סדורה של נקודות שעליה הגביש חוזר על עצמו. סובבו סריג בתלת־ממד, השוו בין הסריגים הקוביים וראו גדלים אמיתיים של תאים." },
  },
  definition: [
    {
      en: "A crystal lattice is the regular grid of points on which a crystal repeats itself. Stand on any point of the grid and look round: the surroundings are exactly the same as from every other point. Salt, metals, diamond, ice and quartz are built this way.",
      he: "סריג גבישי הוא רשת סדורה של נקודות, שעליה הגביש חוזר על עצמו. עמדו על נקודה כלשהי ברשת והביטו סביב: הסביבה זהה לגמרי לזו שרואים מכל נקודה אחרת. כך בנויים מלח, מתכות, יהלום, קרח וקוורץ.",
    },
    {
      en: "The lattice itself is only the pattern of repetition. To get the crystal, put the same group of atoms, called the *basis*, on every point. The basis can be one atom, as in nickel or gold, or thousands, as in a crystal of a protein.",
      he: "הסריג עצמו הוא רק תבנית החזרה. כדי לקבל את הגביש, מציבים על כל נקודה אותה קבוצה של אטומים, שנקראת *בסיס*. הבסיס יכול להיות אטום אחד, כמו בניקל או בזהב, או אלפי אטומים, כמו בגביש של חלבון.",
    },
    {
      en: "The smallest convenient block that repeats is the *unit cell*. Set copies of it side by side, above and behind one another, and they fill the whole crystal with no gaps. The lengths of its edges are the *lattice constants*, usually a few tenths of a nanometre.",
      he: "הגוש הקטן והנוח ביותר שחוזר על עצמו הוא *תא היחידה*. הניחו עותקים שלו זה לצד זה, זה מעל זה וזה מאחורי זה, והם ימלאו את כל הגביש בלי רווחים. אורכי הצלעות שלו הם *קבועי הסריג*, בדרך כלל כמה עשיריות הננומטר.",
    },
    {
      scene: "CrystalLatticeScene",
      caption: {
        en: "Eight cells of a cubic crystal, with one cell outlined. Choose simple, body-centred or face-centred, and a family of planes to shade. The arrow is the distance d between two neighbouring planes, computed for polonium, iron and nickel.",
        he: "שמונה תאים של גביש קובי, ותא אחד מודגש. בחרו סריג פשוט, ממורכז גוף או ממורכז פאה, ומשפחה של מישורים להצללה. החץ הוא המרחק ⁦d⁩ בין שני מישורים שכנים, מחושב לפולוניום, לברזל ולניקל.",
      },
    },
  ],
  sections: [
    {
      title: { en: "The three cubic lattices", he: "שלושת הסריגים הקוביים" },
      blocks: [
        {
          en: "**Simple cubic** has points only at the corners of the cube. Each corner is shared by eight cells, so a cell owns one point. Balls on such points fill little more than half of the space, and only one element, polonium, crystallises like this under ordinary conditions.",
          he: "**קובי פשוט**: נקודות רק בקודקודי הקובייה. כל קודקוד משותף לשמונה תאים, ולכן לתא שייכת נקודה אחת. כדורים שמונחים על נקודות כאלה ממלאים קצת יותר ממחצית הנפח, ורק יסוד אחד, פולוניום, מתגבש כך בתנאים רגילים.",
        },
        {
          en: "**Body-centred cubic** adds a point in the middle of the cube. Each point now has eight nearest neighbours, and balls fill 68 % of the space. Iron at room temperature is the best-known example.",
          he: "**קובי ממורכז גוף**: נוספת נקודה במרכז הקובייה. לכל נקודה יש עכשיו שמונה שכנות קרובות ביותר, וכדורים ממלאים 68 אחוז מהנפח. הדוגמה הידועה ביותר היא ברזל בטמפרטורת החדר.",
        },
        {
          en: "**Face-centred cubic** has a point in the middle of each face instead. There are four points to a cell and twelve nearest neighbours to a point, and balls fill 74 % of the space. No arrangement of equal balls fills more. Copper, silver, gold, aluminium and nickel choose it.",
          he: "**קובי ממורכז פאה**: הנקודות הנוספות נמצאות במרכז כל פאה. לתא שייכות ארבע נקודות, לכל נקודה שתים עשרה שכנות קרובות ביותר, וכדורים ממלאים 74 אחוז מהנפח. שום סידור של כדורים שווים אינו ממלא יותר. נחושת, כסף, זהב, אלומיניום וניקל בנויים כך.",
        },
        {
          en: "A cell need not be a cube. Its edges can differ and its angles need not be right angles. In three dimensions there are exactly 14 different lattices, named after Auguste Bravais, who counted them correctly in 1848.",
          he: "תא אינו חייב להיות קובייה. הצלעות שלו יכולות להיות שונות זו מזו, והזוויות אינן חייבות להיות ישרות. בשלושה ממדים יש בדיוק 14 סריגים שונים, הקרויים על שם אוגוסט ברווה, שספר אותם נכון ב־1848.",
        },
      ],
    },
    {
      title: { en: "Planes and their numbers", he: "המישורים והמספרים שלהם" },
      blocks: [
        {
          en: "Through the points of a lattice you can lay sheets in many directions, and each sheet belongs to a family of parallel, evenly spaced ones. A family is named by three whole numbers, its *Miller indices*. They count into how many parts the family cuts each edge of the cell. The planes (100) are parallel to a face of the cube; (111) cut all three edges at equal distances.",
          he: "דרך נקודות הסריג אפשר להעביר מישורים בכיוונים רבים, וכל מישור שייך למשפחה של מישורים מקבילים במרווחים שווים. משפחה מסומנת בשלושה מספרים שלמים, *אינדקסי מילר*. הם אומרים לכמה חלקים המשפחה מחלקת כל צלע של התא. המישורים ⁦(100)⁩ מקבילים לפאה של הקובייה; ⁦(111)⁩ חותכים את שלוש הצלעות במרחקים שווים.",
        },
        {
          en: "For a cubic cell with edge $a$ the spacing is $a/\\sqrt{h^2+k^2+l^2}$. In a centred lattice some families have an extra sheet halfway, through the centring points, and the true distance is half as large. The figure shows this if you go from simple to body-centred with (100).",
          he: "בתא קובי בעל צלע $a$ המרווח הוא $a/\\sqrt{h^2+k^2+l^2}$. בסריג ממורכז יש לכמה מהמשפחות מישור נוסף באמצע הדרך, שעובר בנקודות הנוספות, והמרחק האמיתי קטן פי שניים. תראו זאת באיור אם תעברו מסריג פשוט לממורכז גוף עם ⁦(100)⁩.",
        },
        {
          en: "These planes are more than a way of counting. Crystals tend to split and to grow along sheets that are densely covered with atoms, as salt does when it breaks into little cubes. And the distance between the sheets is what [[term:braggs-law|Bragg's law]] measures.",
          he: "המישורים האלה הם יותר מדרך לספור. גבישים נוטים להיסדק ולגדול לאורך מישורים צפופים באטומים, כמו מלח שנשבר לקוביות קטנות. ואת המרחק בין המישורים מודד [[term:braggs-law|חוק בראג]].",
        },
      ],
    },
    {
      title: { en: "How a lattice shows itself", he: "איך סריג מתגלה" },
      blocks: [
        {
          en: "The points of a lattice are about as far apart as an X-ray, a slow electron or a slow neutron is long. For such waves a crystal is a ready-made [[term:diffraction-em|diffraction]] grating. A wave scattered by a regular grid comes out strongly only in a few directions, and these directions give the grid.",
          he: "המרחק בין נקודות הסריג דומה לאורך הגל של קרן רנטגן, של אלקטרון איטי או של נייטרון איטי. לגלים כאלה הגביש הוא סריג [[term:diffraction-em|עקיפה]] מוכן מראש. גל שמתפזר מרשת סדורה יוצא בעוצמה רק בכמה כיוונים, ומהכיוונים האלה אפשר לשחזר את הרשת.",
        },
        {
          en: "The experiment below did it with electrons. The rows of atoms on a nickel crystal are 0.215 nm apart. Electrons of 54 eV came off strongly at 50°, the direction in which waves from neighbouring rows are one [[term:de-broglie-wavelength|wavelength]] out.",
          he: "הניסוי שבאיור הבא עשה זאת באלקטרונים. שורות האטומים על פני גביש ניקל נמצאות במרחק ⁦0.215 nm⁩ זו מזו. אלקטרונים של ⁦54 eV⁩ יצאו בעוצמה בזווית ⁦50°⁩, הכיוון שבו גלים משורות שכנות נבדלים ב[[term:de-broglie-wavelength|אורך גל]] אחד.",
        },
        {
          scene: "DavissonGermerScene",
          caption: {
            en: "The rows of atoms on nickel act as a grating for electrons. The curve shows the current at each angle. The dashed line is the direction computed from the spacing of the rows and the electron's wavelength. The height of the peak is schematic.",
            he: "שורות האטומים על ניקל פועלות כסריג עקיפה לאלקטרונים. העקומה מראה את הזרם בכל זווית. הקו המקווקו הוא הכיוון שמחושב מהמרווח בין השורות ומאורך הגל של האלקטרון. גובה השיא סכמטי.",
          },
        },
        {
          en: "The directions depend only on the lattice. How strong each beam is depends on the basis, the atoms that sit on every point. From both together the whole structure can be worked out. The [[/quantum/electron-diffraction|topic on electron diffraction]] takes this further, and the [[/play/matter-wave-lab|Matter Wave Lab]] lets you send different particles through a metal foil.",
          he: "הכיוונים תלויים רק בסריג. העוצמה של כל אלומה תלויה בבסיס, באטומים שיושבים על כל נקודה. משניהם יחד אפשר לפענח את המבנה כולו. [[/quantum/electron-diffraction|הפרק על עקיפת אלקטרונים]] ממשיך מכאן, וב[[/play/matter-wave-lab|מעבדת גלי החומר]] אפשר לשלוח חלקיקים שונים דרך רדיד מתכת.",
        },
      ],
    },
    {
      title: { en: "Lattice, structure and real crystals", he: "סריג, מבנה וגבישים אמיתיים" },
      blocks: [
        {
          en: "In everyday speech *lattice* often means the atoms themselves. The difference matters for a crystal such as table salt. Its lattice is face-centred cubic, and each point carries two ions, one of sodium and one of chlorine. Diamond has the same lattice with two carbon atoms on each point, and is a very different solid.",
          he: "בדיבור הרגיל *סריג* הוא לעיתים קרובות האטומים עצמם. ההבדל חשוב בגביש כמו מלח בישול. הסריג שלו קובי ממורכז פאה, וכל נקודה נושאת שני יונים, אחד של נתרן ואחד של כלור. ליהלום יש אותו סריג, עם שני אטומי פחמן על כל נקודה, והוא מוצק שונה לגמרי.",
        },
        {
          en: "A perfect lattice would go on for ever. A real crystal ends at its surface, its atoms vibrate about their places, some places are empty, and rows can be out of line. Many properties of solids come from these faults: a metal bends because misfits in the lattice, called *dislocations*, can glide. Most pieces of metal are also not one crystal but a mass of small grains, each with its lattice turned a different way.",
          he: "סריג מושלם היה נמשך עד אין סוף. גביש אמיתי נגמר בפני השטח שלו, האטומים שלו רוטטים סביב מקומם, חלק מהמקומות ריקים, ושורות יכולות להיות מוזזות. תכונות רבות של מוצקים באות מהפגמים האלה: מתכת מתכופפת כי אי־התאמות בסריג, הקרויות *נקעים*, יכולות להחליק. רוב חתיכות המתכת גם אינן גביש אחד אלא גוש של גרגירים קטנים, שהסריג של כל אחד מהם פונה לכיוון אחר.",
        },
        {
          en: "Not every ordered solid repeats. On 8 April 1982 Dan Shechtman saw ten bright spots in a ring from an alloy of aluminium and manganese, a symmetry that no repeating lattice can have. These *quasicrystals* are ordered but never repeat. Ten years later the International Union of Crystallography changed its definition of a crystal, which now rests on a sharp diffraction pattern and not on repetition.",
          he: "לא כל מוצק מסודר חוזר על עצמו. ב־8 באפריל 1982 ראה דן שכטמן עשרה כתמים בהירים במעגל, שיצרה סגסוגת של אלומיניום ומנגן. זו סימטרייה ששום סריג מחזורי אינו יכול לתת. *קוואזי־גבישים* כאלה מסודרים, אבל לעולם אינם חוזרים על עצמם. עשר שנים אחר כך שינה האיגוד הבין־לאומי לקריסטלוגרפיה את ההגדרה של גביש, והיום היא נשענת על תבנית עקיפה חדה ולא על חזרה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathbf{R} = n_1\\mathbf{a}_1 + n_2\\mathbf{a}_2 + n_3\\mathbf{a}_3",
      text: { en: "Every point of a lattice is reached from any other by whole numbers of three fixed steps, which need not be at right angles.", he: "מכל נקודה של הסריג מגיעים לכל נקודה אחרת במספרים שלמים של שלושה צעדים קבועים, שאינם חייבים להיות מאונכים זה לזה." },
    },
    {
      tex: "d_{hkl} = \\frac{a}{\\sqrt{h^2 + k^2 + l^2}}",
      text: { en: "Spacing of the planes (hkl) in a cubic lattice with cell edge a. Halve it if centring adds a sheet halfway.", he: "המרווח בין המישורים ⁦(hkl)⁩ בסריג קובי שצלע התא שלו ⁦a⁩. חלקו אותו בשתיים אם הנקודות הנוספות יוצרות מישור באמצע הדרך." },
      topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    },
    {
      tex: "r_{\\text{simple}} = a, \\qquad r_{\\text{bcc}} = \\frac{\\sqrt{3}}{2}\\,a, \\qquad r_{\\text{fcc}} = \\frac{a}{\\sqrt{2}}",
      text: { en: "Distance between nearest points in the simple, body-centred (bcc) and face-centred (fcc) cubic lattice.", he: "המרחק בין הנקודות הקרובות ביותר בסריג קובי פשוט, ממורכז גוף (⁦bcc⁩) וממורכז פאה (⁦fcc⁩)." },
    },
    {
      tex: "\\rho = \\frac{Z\\,M}{N_A\\,a^3}",
      text: { en: "Density of a cubic crystal with Z formula units of molar mass M in each cell. N_A is Avogadro's number. With X-rays for a and a balance for ρ, it counts atoms.", he: "הצפיפות של גביש קובי שבכל תא שלו ⁦Z⁩ יחידות נוסחה בעלות מסה מולרית ⁦M⁩. ⁦N_A⁩ הוא מספר אבוגדרו. עם קרני רנטגן שמודדות את ⁦a⁩ ומאזניים שמודדים את ⁦ρ⁩, הנוסחה סופרת אטומים." },
    },
  ],
  table: {
    title: { en: "Cell sizes of common cubic crystals", he: "גודל התא בגבישים קוביים נפוצים" },
    intro: { en: "Cell edge a at about room temperature. The distance between nearest atoms is computed from it.", he: "צלע התא ⁦a⁩ בטמפרטורת החדר בקירוב. המרחק בין האטומים הקרובים ביותר מחושב ממנה." },
    header: [
      { en: "Crystal", he: "גביש" },
      { en: "Lattice", he: "סריג" },
      { en: "Atoms on each point", he: "אטומים על כל נקודה" },
      { en: "Cell edge a", he: "צלע התא ⁦a⁩" },
      { en: "Nearest atoms", he: "האטומים הקרובים ביותר" },
    ],
    rows: [
      [{ en: "Polonium", he: "פולוניום" }, { en: "simple", he: "פשוט" }, "1", "0.335 nm", "0.335 nm"],
      [{ en: "Iron", he: "ברזל" }, { en: "body-centred", he: "ממורכז גוף" }, "1", "0.287 nm", "0.248 nm"],
      [{ en: "Nickel", he: "ניקל" }, { en: "face-centred", he: "ממורכז פאה" }, "1", "0.352 nm", "0.249 nm"],
      [{ en: "Copper", he: "נחושת" }, { en: "face-centred", he: "ממורכז פאה" }, "1", "0.361 nm", "0.256 nm"],
      [{ en: "Aluminium", he: "אלומיניום" }, { en: "face-centred", he: "ממורכז פאה" }, "1", "0.405 nm", "0.286 nm"],
      [{ en: "Gold", he: "זהב" }, { en: "face-centred", he: "ממורכז פאה" }, "1", "0.408 nm", "0.288 nm"],
      [{ en: "Diamond", he: "יהלום" }, { en: "face-centred", he: "ממורכז פאה" }, "2", "0.357 nm", "0.154 nm"],
      [{ en: "Silicon", he: "צורן" }, { en: "face-centred", he: "ממורכז פאה" }, "2", "0.543 nm", "0.235 nm"],
      [{ en: "Table salt", he: "מלח בישול" }, { en: "face-centred", he: "ממורכז פאה" }, "2", "0.564 nm", "0.282 nm"],
      [{ en: "Caesium chloride", he: "צזיום כלורי" }, { en: "simple", he: "פשוט" }, "2", "0.412 nm", "0.357 nm"],
    ],
  },
  timeline: [
    {
      year: "1611",
      title: { en: "Kepler's snowflake", he: "פתית השלג של קפלר" },
      text: { en: "[[person:johannes-kepler|Johannes Kepler]] asks why snowflakes have six corners and suggests that small spheres are packed in a regular way.", he: "[[person:johannes-kepler|יוהנס קפלר]] שואל מדוע לפתיתי שלג יש שש פינות, ומציע שכדורים קטנים ארוזים בהם בסדר קבוע." },
    },
    {
      year: "1784",
      title: { en: "Blocks that repeat", he: "לבנים שחוזרות על עצמן" },
      text: { en: "René-Just Haüy explains the faces of crystals by tiny equal blocks stacked in three directions. The idea of a lattice grows out of it.", he: "רנה ז׳וסט אאווי מסביר את הפאות של גבישים בלבנים זעירות ושוות, הערומות בשלושה כיוונים. מכאן צומח רעיון הסריג." },
    },
    {
      year: "1848",
      title: { en: "Fourteen lattices", he: "ארבעה עשר סריגים" },
      text: { en: "Auguste Bravais tells the Paris Academy that there are 14 lattices in space. Moritz Frankenheim had counted 15 in 1842; two of them were the same.", he: "אוגוסט ברווה מודיע לאקדמיה של פריז שיש 14 סריגים במרחב. מוריץ פרנקנהיים ספר 15 ב־1842; שניים מהם היו זהים." },
    },
    {
      year: "1912",
      title: { en: "The lattice made visible", he: "הסריג נעשה גלוי" },
      text: { en: "Max von Laue, Walter Friedrich and Paul Knipping diffract X-rays with a crystal. It shows that X-rays are waves and that crystals are regular grids.", he: "מקס פון לאואה, ולטר פרידריך ופאול קניפינג מקבלים עקיפה של קרני רנטגן בגביש. התוצאה מראה שקרני רנטגן הן גלים ושגבישים הם רשתות סדורות." },
    },
    {
      year: "1913",
      title: { en: "Atoms put in their places", he: "האטומים מקבלים מקום" },
      text: { en: "[[person:william-lawrence-bragg|Lawrence]] and [[person:william-henry-bragg|William Henry Bragg]] settle the structure of rock salt and go on to diamond, calcite and others.", he: "[[person:william-lawrence-bragg|לורנס]] ו[[person:william-henry-bragg|ויליאם הנרי בראג]] קובעים את המבנה של מלח בישול, וממשיכים ליהלום, לקלציט ולאחרים." },
    },
    {
      year: "1927",
      title: { en: "A grating for electrons", he: "סריג עקיפה לאלקטרונים" },
      text: { en: "[[person:clinton-davisson|Davisson]] and [[person:lester-germer|Germer]] use a nickel crystal to measure the wavelength of electrons.", he: "[[person:clinton-davisson|דייוויסון]] ו[[person:lester-germer|גרמר]] משתמשים בגביש ניקל כדי למדוד את אורך הגל של אלקטרונים." },
    },
    {
      year: "1982",
      title: { en: "Order without repetition", he: "סדר בלי חזרה" },
      text: { en: "Dan Shechtman finds a quasicrystal. The discovery brings him the 2011 Nobel Prize in Chemistry.", he: "דן שכטמן מוצא קוואזי־גביש. התגלית מביאה לו את פרס נובל לכימיה לשנת 2011." },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between a lattice and a unit cell?", he: "מה ההבדל בין סריג לתא יחידה?" },
      answer: { en: "The lattice is the whole endless grid of points. The unit cell is one block of it. Repeating the block in three directions gives the lattice back.", he: "הסריג הוא כל הרשת האין־סופית של הנקודות. תא היחידה הוא לבנה אחת ממנה. כשחוזרים על הלבנה בשלושה כיוונים, מקבלים שוב את הסריג." },
    },
    {
      question: { en: "What is the difference between a crystal lattice and a crystal structure?", he: "מה ההבדל בין סריג גבישי למבנה גבישי?" },
      answer: { en: "The lattice says where the pattern repeats; the structure says what is there. Structure is lattice plus basis, the group of atoms on each point.", he: "הסריג אומר היכן התבנית חוזרת; המבנה אומר מה נמצא שם. מבנה הוא סריג ועוד בסיס, קבוצת האטומים שעל כל נקודה." },
    },
    {
      question: { en: "How many atoms are in a unit cell?", he: "כמה אטומים יש בתא יחידה?" },
      answer: { en: "With one atom on each point: one in a simple cubic cell, two in a body-centred and four in a face-centred cell. With a larger basis, multiply. Table salt has four sodium and four chlorine ions in a cell.", he: "כשיש אטום אחד על כל נקודה: אחד בתא קובי פשוט, שניים בתא ממורכז גוף וארבעה בתא ממורכז פאה. כשהבסיס גדול יותר, כופלים. במלח בישול יש בתא ארבעה יוני נתרן וארבעה יוני כלור." },
    },
    {
      question: { en: "How big is a unit cell?", he: "מה הגודל של תא יחידה?" },
      answer: { en: "Between about 0.3 and 0.6 nm along an edge for metals and simple salts. A grain of table salt 0.3 mm across has about half a million cells along each edge.", he: "בין ⁦0.3⁩ ל־⁦0.6 nm⁩ בערך לאורך צלע, במתכות ובמלחים פשוטים. בגרגיר מלח בישול ברוחב ⁦0.3 mm⁩ יש כחצי מיליון תאים לאורך כל צלע." },
    },
    {
      question: { en: "Does glass have a crystal lattice?", he: "האם לזכוכית יש סריג גבישי?" },
      answer: { en: "No. The atoms of glass keep fixed distances to their nearest neighbours, but there is no pattern that repeats over long distances. X-rays give broad, soft rings and no sharp spots.", he: "לא. האטומים של זכוכית שומרים על מרחקים קבועים משכניהם הקרובים, אבל אין תבנית שחוזרת למרחקים ארוכים. קרני רנטגן נותנות טבעות רחבות ורכות, בלי כתמים חדים." },
    },
  ],
  related: [
    "braggs-law",
    "electron-diffraction",
    "davisson-germer-experiment",
    "electron-microscope",
    "diffraction-em",
    "avogadro-number",
  ],
  links: [
    {
      url: "https://www.nobelprize.org/uploads/2018/06/wl-bragg-lecture.pdf",
      label: { en: "W. L. Bragg's Nobel lecture, The diffraction of X-rays by crystals (1922)", he: "ו׳ ל׳ בראג, עקיפה של קרני רנטגן בגבישים, הרצאת הנובל (1922)" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bravais_lattice",
      label: { en: "Bravais lattice", he: "סריג ברווה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Moritz_Ludwig_Frankenheim",
      label: { en: "Moritz Ludwig Frankenheim and the count of lattices", he: "מוריץ לודוויג פרנקנהיים וספירת הסריגים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ren%C3%A9_Just_Ha%C3%BCy",
      label: { en: "René Just Haüy", he: "רנה ז׳וסט אאווי (⁦René Just Haüy⁩)" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Cubic_crystal_system",
      label: { en: "Cubic crystal system: neighbours and packing", he: "המערכת הגבישית הקובית: שכנים ואריזה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lattice_constant",
      label: { en: "Table of lattice constants", he: "טבלה של קבועי סריג" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?asil",
      label: { en: "CODATA value of the lattice parameter of silicon", he: "ערך CODATA של קבוע הסריג של צורן" },
      publisher: "NIST",
    },
    {
      url: "https://www.nobelprize.org/prizes/chemistry/2011/press-release/",
      label: { en: "The Nobel Prize in Chemistry 2011: quasicrystals", he: "פרס נובל לכימיה 2011: קוואזי־גבישים" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://en.wikipedia.org/wiki/Quasicrystal",
      label: { en: "Quasicrystal, with the 1992 definition of a crystal", he: "קוואזי־גביש, עם ההגדרה של גביש מ־1992" },
      publisher: "Wikipedia",
    },
  ],
};
