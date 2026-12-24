import type { TermArticle } from "./types";

export const equipotential: TermArticle = {
  seo: {
    title: { en: "Equipotential: Lines and Surfaces of Equal Voltage Explained", he: "שווה פוטנציאל: קווים ומשטחים של מתח שווה" },
    description: {
      en: "An equipotential joins points at the same electric potential. Why the field crosses it squarely, why birds can sit on wires, and what step voltage is.",
      he: "משטח שווה פוטנציאל מחבר נקודות באותו פוטנציאל חשמלי. למה השדה מאונך לו, למה ציפורים יכולות לשבת על תילים, ומהו מתח צעד.",
    },
  },
  definition: [
    {
      en: "An equipotential is a surface, or a line on a drawing, that joins all the points with the same [[term:electric-potential-term|electric potential]]. Between any two points on it there is no voltage. It is the electrical version of a contour line on a map, which joins places of the same height.",
      he: "משטח שווה פוטנציאל, או קו שווה פוטנציאל בציור, מחבר את כל הנקודות שיש להן אותו [[term:electric-potential-term|פוטנציאל חשמלי]]. בין שתי נקודות כלשהן עליו אין מתח. זו הגרסה החשמלית של קו גובה במפה, שמחבר מקומות באותו גובה.",
    },
    {
      en: "Move a charge from one point of an equipotential to another, and its energy at the end is the same as at the start. The [[term:electric-field|field]] does no net [[term:work|work]] on it. The field crosses every equipotential at a right angle, and it is strong where neighbouring equipotentials lie close together.",
      he: "העבירו מטען מנקודה אחת של משטח שווה פוטנציאל לנקודה אחרת שלו, והאנרגיה שלו בסוף תהיה זהה לאנרגיה בהתחלה. בסך הכול, [[term:electric-field|השדה]] לא עושה עליו [[term:work|עבודה]]. השדה חוצה כל משטח שווה פוטנציאל בזווית ישרה, והוא חזק היכן שמשטחים שכנים קרובים זה לזה.",
    },
    {
      scene: "EquipotentialLinesScene",
      caption: {
        en: "Field lines cross the equipotentials at right angles. Move the probe around the two opposite charges. The arrow shows the field, and the short bar at the probe lies along the equipotential. Where the lines crowd together, the field is strong and the next line is near.",
        he: "קווי השדה חוצים את הקווים שווי הפוטנציאל בזווית ישרה. הזיזו את הגשש סביב שני המטענים ההפוכים. החץ מראה את השדה, והקטע הקצר שעל הגשש מונח לאורך הקו שווה הפוטנציאל. היכן שהקווים מצטופפים השדה חזק, והקו הבא קרוב.",
      },
    },
    {
      en: "In space equipotentials are surfaces. A flat drawing cuts through them, so there they appear as lines. The lines are drawn at equal steps, for example one for every 10 volts.",
      he: "במרחב אלה משטחים. ציור שטוח חותך אותם, ולכן הם נראים בו כקווים. משרטטים את הקווים בצעדים שווים, למשל קו אחד לכל 10 וולט.",
    },
  ],
  sections: [
    {
      title: { en: "Why does the field cross an equipotential at a right angle?", he: "למה השדה חוצה משטח שווה פוטנציאל בזווית ישרה?" },
      blocks: [
        {
          en: "Suppose the field had a part that pointed along the equipotential. It would push a charge along it and do work, so the potential would change from point to point. But on an equipotential it does not change. So there is no such part, and the field can only point straight across.",
          he: "נניח שלשדה היה חלק שפונה לאורך המשטח. הוא היה דוחף מטען לאורכו ועושה עבודה, והפוטנציאל היה משתנה מנקודה לנקודה. אבל על משטח שווה פוטנציאל הוא לא משתנה. לכן אין חלק כזה, והשדה יכול רק לחצות את המשטח ישר.",
        },
        {
          en: "The same happens on a hillside. A contour line keeps to one height, and the steepest way down leaves it at a right angle. The [[term:gradient|gradient]] is the name for that steepest direction and its slope.",
          he: "אותו דבר קורה על צלע של הר. קו גובה נשאר בגובה אחד, והדרך התלולה ביותר למטה יוצאת ממנו בזווית ישרה. [[term:gradient|גרדיאנט]] הוא השם של הכיוון התלול ביותר ושל השיפוע בו.",
        },
        {
          en: "Spacing gives the strength. If two equipotentials 10 V apart are 5 cm from each other, the field between them is about $10\\ \\text{V}/0.05\\ \\text{m} = 200\\ \\text{V/m}$. An equipotential is therefore not a line of equal field: along one and the same line the neighbours may be near in one place and far in another.",
          he: "המרווח מגלה את העוצמה. אם שני קווים שהמתח ביניהם ⁦10 V⁩ נמצאים במרחק ⁦5 cm⁩ זה מזה, השדה ביניהם הוא בערך $10\\ \\text{V}/0.05\\ \\text{m} = 200\\ \\text{V/m}$. לכן קו שווה פוטנציאל הוא לא קו של שדה שווה: לאורך אותו קו עצמו, השכנים יכולים להיות קרובים במקום אחד ורחוקים במקום אחר.",
        },
      ],
    },
    {
      title: { en: "What shapes do equipotentials have?", he: "אילו צורות יש למשטחים שווי פוטנציאל?" },
      blocks: [
        {
          en: "Around a single point charge they are spheres, one inside the other. For a charge of $1\\ \\text{nC}$ the potential is 90 V at 10 cm, and the 80 V sphere is only 1.2 cm further out. The step from 20 V to 10 V takes 45 cm. Equal steps of voltage are not equal steps of distance.",
          he: "סביב מטען נקודתי יחיד אלה כדורים, אחד בתוך השני. למטען של $1\\ \\text{nC}$ הפוטנציאל הוא ⁦90 V⁩ במרחק ⁦10 cm⁩, והכדור של ⁦80 V⁩ רחוק ממנו רק ⁦1.2 cm⁩ נוספים. הצעד מ־⁦20 V⁩ ל־⁦10 V⁩ נמשך ⁦45 cm⁩. צעדים שווים של מתח אינם צעדים שווים של מרחק.",
        },
        {
          en: "Between two wide flat plates they are flat sheets, evenly spaced, because the field there is the same everywhere. Halfway between two equal and opposite charges there is a flat one at exactly zero volts.",
          he: "בין שני לוחות שטוחים ורחבים אלה מישורים במרווחים שווים, כי השדה שם זהה בכל מקום. בדיוק באמצע בין שני מטענים שווים והפוכים יש מישור אחד של אפס וולט.",
        },
        {
          en: "A piece of metal with its charge at rest is all one equipotential, inside and on the surface. Any difference would push the free charges until it was gone. That is why the field just outside a metal always stands at a right angle to its surface. The page on [[/electromagnetism/conductors-and-shielding|conductors and shielding]] works this out, and the [[/play/electric-field-lab|electric field lab]] draws equipotentials around charges you place.",
          he: "גוש מתכת שהמטען שלו נח נמצא כולו בפוטנציאל אחד, בפנים ועל פני השטח. כל הפרש היה דוחף את המטענים החופשיים עד שהיה נעלם. לכן השדה ממש מחוץ למתכת תמיד מאונך לפני השטח שלה. הנושא על [[/electromagnetism/conductors-and-shielding|מוליכים וסיכוך]] מפתח זאת, ו[[/play/electric-field-lab|מעבדת השדה החשמלי]] משרטטת קווים שווי פוטנציאל סביב מטענים שתציבו.",
        },
      ],
    },
    {
      title: { en: "Why can a bird sit on a power line?", he: "למה ציפור יכולה לשבת על קו מתח גבוה?" },
      blocks: [
        {
          en: "Both of its feet are on the same wire, so they are at almost the same potential. A cable with 500 square millimetres of aluminium has a resistance of about 0.05 ohm per kilometre. With 500 amperes in it, the voltage over the 5 cm between the feet is little more than a thousandth of a volt. Hardly any current goes through the bird.",
          he: "שתי הרגליים שלה על אותו תיל, ולכן הן כמעט באותו פוטנציאל. לכבל אלומיניום בשטח חתך של 500 מילימטר רבוע יש התנגדות של כ־0.05 אוהם לקילומטר. כשזורמים בו 500 אמפר, המתח לאורך ⁦5 cm⁩ שבין הרגליים הוא קצת יותר מאלפית הוולט. כמעט שום זרם לא עובר בציפור.",
        },
        {
          en: "The wire may be at 100,000 V compared with the ground, but the bird does not touch the ground. If it touched a second wire or the metal tower at the same time, the full voltage would be across its body.",
          he: "התיל יכול להיות ב־⁦100,000 V⁩ לעומת האדמה, אבל הציפור לא נוגעת באדמה. אילו נגעה באותו זמן בתיל שני או בעמוד המתכת, המתח המלא היה מופעל על גופה.",
        },
        {
          en: "Electricians use the same idea. They join all the metal parts within reach with thick wires, so that a person who touches two of them finds no voltage between them. This is called equipotential bonding.",
          he: "חשמלאים משתמשים באותו רעיון. הם מחברים בתילים עבים את כל חלקי המתכת שבהישג יד, כך שמי שנוגע בשניים מהם לא מוצא ביניהם מתח. לזה קוראים השוואת פוטנציאלים.",
        },
      ],
    },
    {
      title: { en: "What is step voltage?", he: "מהו מתח צעד?" },
      blocks: [
        {
          en: "When a live wire falls on the ground, current spreads out through the soil. The ground around it is then no longer all at one potential. The equipotentials are rings around the place where the wire touches, and they lie closest together near it.",
          he: "כשתיל חי נופל לקרקע, זרם מתפשט ממנו בתוך האדמה. הקרקע סביבו כבר לא נמצאת כולה בפוטנציאל אחד. הקווים שווי הפוטנציאל הם טבעות סביב המקום שבו התיל נוגע, והם צפופים ביותר לידו.",
        },
        {
          en: "A person standing there has two feet at two potentials. The difference is the step voltage, and it can drive a current up one leg and down the other without any touch of the wire.",
          he: "מי שעומד שם נמצא עם שתי רגליים בשני פוטנציאלים. ההפרש הוא מתח הצעד. הוא יכול להזרים זרם במעלה רגל אחת ובמורד השנייה, בלי שום נגיעה בתיל.",
        },
        {
          scene: "StepVoltageScene",
          caption: {
            en: "Two feet on the ground can stand at two different voltages. Change the length of the step and turn it. A long step straight away from the wire crosses several rings. A step along a ring, or no step at all, crosses none. On the graph the thick bar is the voltage between the feet.",
            he: "שתי רגליים על הקרקע יכולות להיות בשני מתחים שונים. שנו את אורך הצעד וסובבו אותו. צעד ארוך שפונה ישר הרחק מהתיל חוצה כמה טבעות. צעד לאורך טבעת, או רגליים צמודות, לא חוצים אף אחת. בגרף הפס העבה הוא המתח בין הרגליים.",
          },
        },
        {
          en: "With 100 A flowing into even soil of resistivity 100 Ω·m, a step of 80 cm with its middle two metres from the wire has 332 V across it. Ten metres away the same step has 13 V. The real numbers depend on the soil and on the line, so the only safe rule is to stay far away and call the electricity company.",
          he: "כש־⁦100 A⁩ זורמים לקרקע אחידה שההתנגדות הסגולית שלה היא ⁦100 Ω·m⁩, על צעד של ⁦80 cm⁩ שאמצעו שני מטרים מהתיל יש ⁦332 V⁩. במרחק עשרה מטרים יש על אותו צעד ⁦13 V⁩. המספרים האמיתיים תלויים בקרקע ובקו, ולכן הכלל הבטוח היחיד הוא להתרחק מאוד ולהתקשר לחברת החשמל.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "V_A = V_B \\quad\\Rightarrow\\quad W = q\\,(V_A - V_B) = 0",
      text: {
        en: "Between two points of one equipotential the field does no net work $W$ on a charge $q$, whatever route the charge takes between them.",
        he: "כשמטען $q$ עובר בין שתי נקודות על אותו משטח שווה פוטנציאל, העבודה הכוללת $W$ שהשדה עושה עליו היא אפס, בכל דרך שיעבור.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "E \\approx \\frac{\\Delta V}{\\Delta s}",
      text: {
        en: "The strength of the field between two neighbouring equipotentials: their voltage $\\Delta V$ divided by the shortest distance $\\Delta s$ between them. The closer they are, the better it holds.",
        he: "גודל השדה בין שני קווים שווי פוטנציאל שכנים: המתח ביניהם $\\Delta V$ חלקי המרחק הקצר ביותר ביניהם $\\Delta s$. ככל שהם קרובים יותר, הקירוב טוב יותר.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "r = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{Q}{V}",
      text: {
        en: "The radius of the sphere around a point charge $Q$ on which the potential is $V$. Half the potential means twice the radius.",
        he: "רדיוס הכדור סביב מטען נקודתי $Q$ שעליו הפוטנציאל הוא $V$. חצי מהפוטנציאל פירושו רדיוס כפול.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "V(r) = \\frac{\\rho I}{2\\pi r}",
      text: {
        en: "The potential of the ground at a distance $r$ from a point where a current $I$ enters even soil of resistivity $\\rho$. The step voltage is the difference between two such values.",
        he: "הפוטנציאל של הקרקע במרחק $r$ מהנקודה שבה זרם $I$ נכנס לקרקע אחידה בעלת התנגדות סגולית $\\rho$. מתח הצעד הוא ההפרש בין שני ערכים כאלה.",
      },
    },
  ],
  table: {
    title: { en: "Shapes of equipotentials", he: "צורות של משטחים שווי פוטנציאל" },
    intro: {
      en: "The spacing is that of surfaces drawn at equal steps of voltage.",
      he: "המרווח הוא בין משטחים שמשורטטים בצעדי מתח שווים.",
    },
    header: [
      { en: "Source of the field", he: "מקור השדה" },
      { en: "Equipotentials", he: "משטחים שווי פוטנציאל" },
      { en: "Spacing", he: "מרווח" },
      { en: "Field", he: "השדה" },
    ],
    rows: [
      [
        { en: "Point charge, or outside a charged ball", he: "מטען נקודתי, או מחוץ לכדור טעון" },
        { en: "spheres around it", he: "כדורים סביבו" },
        { en: "wider further out", he: "גדל עם המרחק" },
        { en: "along the radii", he: "לאורך הרדיוסים" },
      ],
      [
        { en: "Long straight charged wire", he: "תיל ארוך, ישר וטעון" },
        { en: "cylinders around it", he: "גלילים סביבו" },
        { en: "wider further out", he: "גדל עם המרחק" },
        { en: "straight away from the wire", he: "ישר הרחק מהתיל" },
      ],
      [
        { en: "Two wide parallel plates", he: "שני לוחות רחבים ומקבילים" },
        { en: "flat sheets", he: "מישורים" },
        { en: "even", he: "אחיד" },
        { en: "straight across the gap", he: "ישר לרוחב המרווח" },
      ],
      [
        { en: "Two equal and opposite charges", he: "שני מטענים שווים והפוכים" },
        { en: "closed surfaces around each, and a flat one at 0 V midway", he: "משטחים סגורים סביב כל אחד, ומישור של ⁦0 V⁩ באמצע" },
        { en: "closest near the charges and between them", he: "הכי צפוף ליד המטענים וביניהם" },
        { en: "curves from plus to minus", he: "עקומות מהפלוס אל המינוס" },
      ],
      [
        { en: "Metal with charge at rest", he: "מתכת שהמטען שלה נח" },
        { en: "the whole piece is one", he: "כל הגוש בפוטנציאל אחד" },
        { en: "none inside", he: "אין בפנים" },
        { en: "zero inside, at right angles to the surface outside", he: "אפס בפנים, מאונך לפני השטח בחוץ" },
      ],
    ],
  },
  timeline: [
    {
      year: "1828",
      title: { en: "Green's potential", he: "הפוטנציאל של גרין" },
      text: {
        en: "George Green names the potential function in an essay and uses it to treat charged conductors, where it has the same value throughout.",
        he: "ג׳ורג׳ גרין נותן במסה את השם לפונקציית הפוטנציאל, ומשתמש בה כדי לטפל במוליכים טעונים, שבהם הערך שלה זהה בכל מקום.",
      },
    },
    {
      year: "1873",
      title: { en: "Maxwell draws them", he: "מקסוול משרטט אותם" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] defines equipotential surfaces in his Treatise and prints plates of them for pairs of charges. He notes that two of different potential never meet, but that one may cross itself where the field is zero.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מגדיר בחיבורו הגדול משטחים שווי פוטנציאל, ומדפיס לוחות שלהם לזוגות של מטענים. הוא מציין ששני משטחים של פוטנציאל שונה לעולם לא נפגשים, אבל משטח אחד יכול לחצות את עצמו במקום שבו השדה הוא אפס.",
      },
    },
    {
      year: "1875",
      title: { en: "Curves in the laboratory", he: "עקומות במעבדה" },
      text: {
        en: "The Royal Society publishes a paper by W. G. Adams on the forms of equipotential curves and surfaces and on lines of flow. Maxwell is its referee.",
        he: "החברה המלכותית מפרסמת מאמר של ⁦W. G. Adams⁩ על הצורות של עקומות ומשטחים שווי פוטנציאל ועל קווי זרימה. מקסוול הוא הסוקר שלו.",
      },
    },
    {
      year: "2011",
      title: { en: "An equipotential of the whole Earth", he: "משטח שווה פוטנציאל של כל כדור הארץ" },
      text: {
        en: "A new model of the geoid from the GOCE satellite is shown in Munich. The geoid is the equipotential of gravity that fits the level of the sea.",
        he: "במינכן מציגים מודל חדש של הגאואיד לפי הלוויין ⁦GOCE⁩. הגאואיד הוא המשטח שווה הפוטנציאל של הכבידה שמתאים לגובה פני הים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Can two equipotentials cross?", he: "האם שני משטחים שווי פוטנציאל יכולים להיחתך?" },
      answer: {
        en: "Not if they have different values, since a point has only one potential. One equipotential can cross itself, but only at a point where the field is zero, such as midway between two equal charges.",
        he: "לא, אם הערכים שלהם שונים, כי לנקודה יש רק פוטנציאל אחד. משטח אחד יכול לחצות את עצמו, אבל רק בנקודה שבה השדה הוא אפס, למשל באמצע בין שני מטענים שווים.",
      },
    },
    {
      question: { en: "Is the field zero on an equipotential?", he: "האם השדה הוא אפס על משטח שווה פוטנציאל?" },
      answer: {
        en: "Usually not. The field has no part *along* the surface, but it can be strong *across* it. Inside a metal with charge at rest every point has the same potential, and there the field is zero.",
        he: "בדרך כלל לא. לשדה אין חלק *לאורך* המשטח, אבל הוא יכול להיות חזק *לרוחבו*. בתוך מתכת שהמטען שלה נח יש לכל נקודה אותו פוטנציאל, ושם השדה הוא אפס.",
      },
    },
    {
      question: { en: "What is the difference between an equipotential line and a field line?", he: "מה ההבדל בין קו שווה פוטנציאל לקו שדה?" },
      answer: {
        en: "A [[term:field-line|field line]] shows the direction in which the field pushes a positive charge. An equipotential shows where the voltage stays the same. They always meet at right angles, except where the field is zero.",
        he: "[[term:field-line|קו שדה]] מראה לאיזה כיוון השדה דוחף מטען חיובי. קו שווה פוטנציאל מראה היכן המתח לא משתנה. הם תמיד נפגשים בזווית ישרה, חוץ ממקומות שבהם השדה הוא אפס.",
      },
    },
    {
      question: { en: "Does gravity have equipotentials?", he: "האם גם לכבידה יש משטחים שווי פוטנציאל?" },
      answer: {
        en: "Yes. Calm water lies along one. The mean level of the sea, continued under the land, is close to an equipotential of the Earth's gravity called the geoid, and heights on maps are measured from it.",
        he: "כן. מים שקטים מונחים לאורך משטח כזה. הגובה הממוצע של פני הים, כשממשיכים אותו גם מתחת ליבשה, קרוב למשטח שווה פוטנציאל של הכבידה של כדור הארץ. הוא נקרא גאואיד, וממנו מודדים את הגבהים במפות.",
      },
    },
  ],
  related: [
    "electric-potential-term",
    "volt",
    "field-line",
    "gradient",
    "electric-field",
    "electrical-conductor",
    "faraday-cage",
    "work",
    "resistance",
  ],
  links: [
    {
      url: "https://archive.org/details/electricandmagne01maxwrich",
      label: { en: "Maxwell, A Treatise on Electricity and Magnetism, volume 1 (article 46 and the plates)", he: "מקסוול, חיבור על חשמל ומגנטיות, כרך 1 (סעיף 46 והלוחות)" },
      publisher: "Internet Archive",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/7-5-equipotential-surfaces-and-conductors",
      label: { en: "Equipotential surfaces and conductors", he: "משטחים שווי פוטנציאל ומוליכים" },
      publisher: "OpenStax",
    },
    {
      url: "https://arxiv.org/pdf/0807.0088",
      label: { en: "Green's essay of 1828", he: "המסה של גרין מ־1828" },
      publisher: "arXiv",
    },
    {
      url: "https://makingscience.royalsociety.org/items/rr_7_356/referees-report-by-james-clerk-maxwell-on-a-paper-on-the-forms-of-equipotential-curves-and-surfaces-and-on-lines-of-flow-by-w-g-adams",
      label: { en: "Maxwell's report on the paper by Adams, 1875", he: "חוות הדעת של מקסוול על המאמר של אדמס, 1875" },
      publisher: "The Royal Society",
    },
    {
      url: "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.269AppC",
      label: { en: "Step voltage, touch voltage and equipotential zones", he: "מתח צעד, מתח מגע ואזורים שווי פוטנציאל" },
      publisher: "US Occupational Safety and Health Administration",
    },
    {
      url: "https://van.physics.illinois.edu/ask/listing/1341",
      label: { en: "Birds on power lines", he: "ציפורים על קווי מתח" },
      publisher: "University of Illinois",
    },
    {
      url: "https://geodesy.noaa.gov/GEOID/tech2.html",
      label: { en: "Which equipotential surface is the geoid?", he: "איזה משטח שווה פוטנציאל הוא הגאואיד?" },
      publisher: "US National Geodetic Survey",
    },
    {
      url: "https://en.wikipedia.org/wiki/Geoid",
      label: { en: "The geoid and the GOCE satellite", he: "הגאואיד והלוויין ⁦GOCE⁩" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrical_bonding",
      label: { en: "Electrical bonding", he: "השוואת פוטנציאלים" },
      publisher: "Wikipedia",
    },
  ],
};
