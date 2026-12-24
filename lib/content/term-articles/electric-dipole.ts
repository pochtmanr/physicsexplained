import type { TermArticle } from "./types";

export const electricDipole: TermArticle = {
  seo: {
    title: { en: "Electric Dipole and Dipole Moment, With a Table of Molecules", he: "דיפול חשמלי ומומנט דיפול, עם טבלה של מולקולות" },
    description: {
      en: "Two equal and opposite charges a small distance apart make a dipole. Its moment, its field, its turning in a field, and measured moments of 14 molecules.",
      he: "שני מטענים שווים ומנוגדים במרחק קטן זה מזה הם דיפול. המומנט שלו, השדה שלו, איך הוא מסתובב בשדה, ומומנטים שנמדדו ב־14 מולקולות.",
    },
  },
  definition: [
    {
      en: "An electric dipole is a pair of equal and opposite charges a short distance apart. The two together have no net charge, but because they are not in the same place their fields do not quite cancel.",
      he: "דיפול חשמלי הוא זוג מטענים שווים בגודלם ומנוגדים בסימנם, במרחק קצר זה מזה. המטען הכולל של השניים הוא אפס, אבל הם לא נמצאים באותו מקום, ולכן השדות שלהם לא מבטלים זה את זה לגמרי.",
    },
    {
      en: "The strength of a dipole is its *dipole moment*, the charge times the distance: $\\mathbf p = q\\,\\mathbf d$. It is an arrow that points from the negative charge to the positive one. A small charge far apart and a large charge close together can have the same moment, and from a distance nobody could tell them apart.",
      he: "העוצמה של דיפול היא *מומנט הדיפול*, המטען כפול המרחק: $\\mathbf p = q\\,\\mathbf d$. זה חץ שפונה מהמטען השלילי אל החיובי. למטענים קטנים שרחוקים זה מזה ולמטענים גדולים שקרובים זה לזה יכול להיות אותו מומנט, וממרחק איש לא יבחין ביניהם.",
    },
    {
      scene: "FieldLinesDipoleScene",
      caption: {
        en: "Lines leave the positive charge and curve round to the negative one. Move the two apart and place the probe near and far. Far away the field falls with the cube of the distance.",
        he: "קווים יוצאים מהמטען החיובי ומתעקלים אל השלילי. הרחיקו את המטענים זה מזה, והניחו את הגשש קרוב ורחוק. במרחק גדול השדה נחלש לפי החזקה השלישית של המרחק.",
      },
    },
    {
      en: "Most dipoles you meet are molecules. In water the electrons sit a little closer to the oxygen, so that end is slightly negative and the hydrogen side slightly positive. Much of what makes water special begins there.",
      he: "רוב הדיפולים שתפגשו הם מולקולות. במים האלקטרונים נמצאים מעט קרוב יותר לחמצן, ולכן הקצה הזה שלילי במקצת והצד של המימנים חיובי במקצת. הרבה ממה שמיוחד במים מתחיל כאן.",
    },
  ],
  sections: [
    {
      title: { en: "The field of a dipole", he: "השדה של דיפול" },
      blocks: [
        {
          en: "Close to one of the two charges you feel mostly that one. Go far away and the two seem to sit in nearly the same place, with nearly opposite effects. What is left falls as $1/r^3$: at twice the distance only an eighth remains. The field of a single charge would still have a quarter.",
          he: "קרוב לאחד משני המטענים מרגישים בעיקר אותו. רחוק משם נדמה ששניהם נמצאים כמעט באותו מקום, עם השפעות כמעט הפוכות. מה שנשאר נחלש לפי $1/r^3$: במרחק כפול נותרת רק שמינית. מהשדה של מטען יחיד היה נשאר רבע.",
        },
        {
          en: "The direction matters too. At equal distances the field on the axis, in line with the two charges, is twice as strong as the field straight out to the side. On the axis it points along the moment, to the side it points against it.",
          he: "גם הכיוון חשוב. באותו מרחק, השדה על הציר, בקו אחד עם שני המטענים, חזק פי שניים מהשדה בניצב לציר. על הציר הוא פונה בכיוון המומנט, ובניצב לו הוא פונה בכיוון ההפוך.",
        },
        {
          en: "No line of the field is lost. All lines from the positive charge bend back to the negative one, except the one that runs straight out along the axis.",
          he: "אף קו של השדה לא הולך לאיבוד. כל הקווים מהמטען החיובי מתעקלים בחזרה אל השלילי, חוץ מהקו שיוצא ישר לאורך הציר.",
        },
      ],
    },
    {
      title: { en: "Why some molecules have a moment and others do not", he: "למה יש מולקולות עם מומנט ויש בלי" },
      blocks: [
        {
          en: "It takes two things: bonds in which the electrons are shared unequally, and a shape in which the bonds do not cancel each other. Each bond is a small dipole. The moment of the molecule is their sum, added as arrows.",
          he: "צריך שני דברים: קשרים שבהם האלקטרונים לא מתחלקים שווה בשווה, וצורה שבה הקשרים לא מבטלים זה את זה. כל קשר הוא דיפול קטן. המומנט של המולקולה הוא הסכום שלהם, בחיבור של חצים.",
        },
        {
          scene: "BondDipoleScene",
          caption: {
            en: "The same two bonds, and a moment that depends on the angle. At water's 104.5° the arrows add up to 1.85 debye. Straighten the molecule and they cancel completely.",
            he: "אותם שני קשרים, ומומנט שתלוי בזווית. בזווית של המים, ⁦104.5°⁩, סכום החצים הוא ⁦1.85⁩ דבאי. יישרו את המולקולה, והם יבטלו זה את זה לגמרי.",
          },
        },
        {
          en: "This is why water has a moment and carbon dioxide has none. In carbon dioxide the two oxygens pull on opposite sides of the carbon, in a straight line. Methane has four equal bonds that point to the corners of a tetrahedron, and they cancel as well.",
          he: "לכן יש מומנט למים, ואין מומנט לפחמן דו־חמצני. בפחמן דו־חמצני שני החמצנים מושכים משני צדיו של הפחמן, בקו ישר. למתאן יש ארבעה קשרים שווים שפונים לקודקודים של ארבעון, וגם הם מבטלים זה את זה.",
        },
        {
          en: "Unequal sharing can surprise. In carbon monoxide the oxygen attracts electrons more strongly, and yet the slightly negative end is the carbon. The moment is tiny, 0.11 debye.",
          he: "חלוקה לא שווה יכולה להפתיע. בפחמן חד־חמצני החמצן מושך אלקטרונים חזק יותר, ובכל זאת הקצה השלילי במקצת הוא הפחמן. המומנט זעיר, ⁦0.11⁩ דבאי.",
        },
      ],
    },
    {
      title: { en: "What does a field do to a dipole?", he: "מה עושה שדה לדיפול?" },
      blocks: [
        {
          en: "In an even field the two charges are pushed equally hard in opposite directions. The pushes cancel, so the dipole as a whole is not carried off. But they do not act at the same place, and so they turn it. The [[term:torque|torque]] is largest when the dipole stands across the field, and it stops when the dipole points along it.",
          he: "בשדה אחיד שני המטענים נדחפים באותה עוצמה בכיוונים מנוגדים. הדחיפות מבטלות זו את זו, ולכן הדיפול כולו לא נסחף. אבל הן לא פועלות באותו מקום, ולכן הן מסובבות אותו. [[term:torque|מומנט הכוח]] הוא הגדול ביותר כשהדיפול ניצב לשדה, והוא מתאפס כשהדיפול פונה לאורכו.",
        },
        {
          scene: "DipoleInFieldScene",
          caption: {
            en: "Two pushes that turn the dipole without moving it away. Set the angle and compare the torque with the energy. The numbers are for one water molecule.",
            he: "שתי דחיפות שמסובבות את הדיפול בלי להזיז אותו ממקומו. קבעו את הזווית והשוו את מומנט הכוח לאנרגיה. המספרים הם למולקולת מים אחת.",
          },
        },
        {
          en: "Heat works against this. At room temperature molecules knock each other about so hard that a field of 10 million V/m, three times what air can stand, only lines water molecules up very slightly. The average over many molecules is still enough to weaken the field between them. This is part of what [[term:polarization|polarization]] means.",
          he: "החום פועל נגד זה. בטמפרטורת החדר המולקולות מתנגשות זו בזו בחוזקה כזאת, ששדה של 10 מיליון ⁦V/m⁩, פי שלושה ממה שאוויר יכול לשאת, מסדר מולקולות מים רק במעט מאוד. ובכל זאת, הממוצע של מולקולות רבות מספיק כדי להחליש את השדה שביניהן. זה חלק ממה שנקרא [[term:polarization|קיטוב]].",
        },
        {
          en: "In a field that is stronger on one side than on the other, the pushes no longer cancel, and the dipole is pulled towards the stronger side once it has lined up.",
          he: "בשדה שחזק בצד אחד יותר מאשר בצד האחר, הדחיפות כבר לא מבטלות זו את זו, ואחרי שהדיפול הסתדר לאורך השדה הוא נמשך אל הצד החזק.",
        },
      ],
    },
    {
      title: { en: "Dipoles that a field makes", he: "דיפולים שהשדה יוצר" },
      blocks: [
        {
          en: "An atom on its own has its electrons spread evenly round the nucleus, so it has no moment. Put it in a field and the electrons shift a little one way and the nucleus the other. The atom is now an *induced* dipole, and the moment is gone as soon as the field is.",
          he: "באטום בודד האלקטרונים פרושים באופן אחיד סביב הגרעין, ולכן אין לו מומנט. שימו אותו בשדה, והאלקטרונים יזוזו מעט לכיוון אחד והגרעין לכיוון השני. עכשיו האטום הוא דיפול *מושרה*, והמומנט נעלם ברגע שהשדה נעלם.",
        },
        {
          en: "In this way neutral things are attracted by charged ones. A scrap of paper has no net charge, but every atom in it becomes a tiny dipole that is drawn towards the comb.",
          he: "כך גופים ניטרליים נמשכים לגופים טעונים. לפיסת נייר אין מטען כולל, אבל כל אטום בה נעשה דיפול זעיר שנמשך אל המסרק.",
        },
      ],
    },
    {
      title: { en: "Where dipoles matter", he: "איפה דיפולים חשובים" },
      blocks: [
        {
          en: "**Water as a solvent.** Water molecules turn their negative ends to a positive ion and their positive ends to a negative one. They wrap the ions of salt in this way and carry them off.",
          he: "**המים כממס.** מולקולות מים מפנות את הקצה השלילי שלהן אל יון חיובי, ואת הקצה החיובי אל יון שלילי. כך הן עוטפות את היונים של המלח ונושאות אותם איתן.",
        },
        {
          en: "**Microwave ovens.** The field in the oven reverses billions of times a second. Molecules with a moment, water above all, are turned back and forth, and their jostling becomes heat.",
          he: "**תנורי מיקרוגל.** השדה בתנור מתהפך מיליארדי פעמים בשנייה. מולקולות שיש להן מומנט, ובראשן המים, מסתובבות הלוך ושוב, וההתנגשויות ביניהן הופכות לחום.",
        },
        {
          en: "**Aerials.** Charge driven back and forth along a rod is a dipole that changes with time, and it sends out waves. See the [[term:hertzian-dipole|Hertzian dipole]].",
          he: "**אנטנות.** מטען שמניעים הלוך ושוב לאורך מוט הוא דיפול שמשתנה עם הזמן, והוא משדר גלים. ראו [[term:hertzian-dipole|דיפול הרץ]].",
        },
        {
          en: "**The electron.** Some theories of particles predict that an electron has a very small dipole moment of its own. None has been found. A measurement at the research institute JILA, reported in 2022, showed that it is smaller than 4.1 × 10⁻³⁰ of an electron charge times a centimetre.",
          he: "**האלקטרון.** יש תאוריות של חלקיקים שחוזות שלאלקטרון יש מומנט דיפול קטן מאוד משלו. עד היום לא נמצא כזה. מדידה במכון המחקר ⁦JILA⁩, שדווחה ב־2022, הראתה שהוא קטן ממטען האלקטרון כפול ⁦4.1 × 10⁻³⁰⁩ סנטימטר.",
        },
      ],
    },
    {
      title: { en: "Two conventions for the arrow", he: "שתי מוסכמות לחץ" },
      blocks: [
        {
          en: "Physicists draw the dipole moment from minus to plus. In chemistry books you will often see the arrow of a bond drawn the other way, towards the atom that attracts the electrons, with a small cross at its tail. The physics is the same. Check which one a book uses before you compare signs.",
          he: "פיזיקאים מציירים את מומנט הדיפול מהמינוס אל הפלוס. בספרי כימיה תראו לעיתים קרובות את החץ של קשר מצויר הפוך, אל האטום שמושך את האלקטרונים, עם צלב קטן בזנב. הפיזיקה היא אותה פיזיקה. בדקו באיזו מוסכמה הספר משתמש לפני שאתם משווים סימנים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathbf p = q\\,\\mathbf d",
      text: {
        en: "The dipole moment of the charges +q and −q. The arrow d runs from the negative charge to the positive one. The SI unit is the coulomb metre.",
        he: "מומנט הדיפול של המטענים ⁦+q⁩ ו־⁦−q⁩. החץ d יוצא מהמטען השלילי ומגיע אל החיובי. היחידה במערכת ⁦SI⁩ היא קולון־מטר.",
      },
    },
    {
      tex: "1\\ \\text{D} = 3.336 \\times 10^{-30}\\ \\text{C}\\cdot\\text{m}",
      text: {
        en: "The debye, the usual unit for molecules. A proton and an electron 0.1 nanometres apart have a moment of 4.8 D.",
        he: "הדבאי, היחידה המקובלת למולקולות. לפרוטון ולאלקטרון במרחק ⁦0.1⁩ ננומטר זה מזה יש מומנט של ⁦4.8 D⁩.",
      },
    },
    {
      tex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{2p}{r^3}",
      text: {
        en: "The field on the axis, far from the dipole. Straight out to the side it is half of this and points against p.",
        he: "השדה על הציר, הרחק מהדיפול. בניצב לציר, באותו מרחק, הוא חצי מזה ופונה נגד הכיוון של p.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
    {
      tex: "\\tau = p\\,E\\sin\\theta",
      text: {
        en: "The torque in an even field E, with θ the angle between the moment and the field.",
        he: "מומנט הכוח בשדה אחיד E, כאשר θ היא הזווית בין מומנט הדיפול לשדה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
    {
      tex: "U = -p\\,E\\cos\\theta",
      text: {
        en: "The energy of the dipole in the field, counted as zero when it stands across it. It is lowest along the field.",
        he: "האנרגיה של הדיפול בשדה, שנחשבת אפס כשהוא ניצב לשדה. היא הנמוכה ביותר כשהוא פונה לאורך השדה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
  ],
  table: {
    title: { en: "Dipole moments of molecules", he: "מומנטי דיפול של מולקולות" },
    intro: {
      en: "Measured on single molecules in a gas. Values from the NIST database of molecular properties, in debye.",
      he: "נמדדו במולקולות בודדות בגז. הערכים, בדבאי, הם ממאגר הנתונים של ⁦NIST⁩ על תכונות של מולקולות.",
    },
    header: [
      { en: "Molecule", he: "מולקולה" },
      { en: "Formula", he: "נוסחה" },
      { en: "Moment (D)", he: "מומנט (⁦D⁩)" },
    ],
    rows: [
      [{ en: "Carbon dioxide", he: "פחמן דו־חמצני" }, "CO₂", "0"],
      [{ en: "Methane", he: "מתאן" }, "CH₄", "0"],
      [{ en: "Carbon monoxide", he: "פחמן חד־חמצני" }, { en: "CO", he: "CO" }, "0.112"],
      [{ en: "Ozone", he: "אוזון" }, "O₃", "0.530"],
      [{ en: "Hydrogen sulfide", he: "מימן גופרי" }, "H₂S", "0.977"],
      [{ en: "Chloroform", he: "כלורופורם" }, "CHCl₃", "1.040"],
      [{ en: "Hydrogen chloride", he: "מימן כלורי" }, { en: "HCl", he: "HCl" }, "1.093"],
      [{ en: "Ammonia", he: "אמוניה" }, "NH₃", "1.476"],
      [{ en: "Sulfur dioxide", he: "גופרית דו־חמצנית" }, "SO₂", "1.633"],
      [{ en: "Hydrogen fluoride", he: "מימן פלואורי" }, { en: "HF", he: "HF" }, "1.827"],
      [{ en: "Water", he: "מים" }, "H₂O", "1.855"],
      [{ en: "Acetone", he: "אצטון" }, "C₃H₆O", "2.880"],
      [{ en: "Hydrogen cyanide", he: "מימן ציאנידי" }, { en: "HCN", he: "HCN" }, "2.980"],
      [{ en: "Sodium chloride, one pair of atoms", he: "נתרן כלורי, זוג אטומים אחד" }, { en: "NaCl", he: "NaCl" }, "8.971"],
    ],
  },
  timeline: [
    {
      year: "1912",
      title: { en: "Molecules with a moment", he: "מולקולות עם מומנט" },
      text: {
        en: "[[person:peter-debye|Peter Debye]] suggests that some molecules are lasting dipoles, which a field lines up against the disorder of heat. This explains why some substances weaken a field much more when they are cold.",
        he: "[[person:peter-debye|פטר דבאי]] מציע שיש מולקולות שהן דיפולים קבועים, ושהשדה מסדר אותן נגד אי־הסדר של החום. זה מסביר למה יש חומרים שמחלישים שדה הרבה יותר כשהם קרים.",
      },
    },
    {
      year: "1932",
      title: { en: "A unit gets a name", he: "ליחידה יש שם" },
      text: { en: "A German handbook of physical chemistry recommends the name debye for the unit of molecular moments, probably for the first time.", he: "ספר עזר גרמני לכימיה פיזיקלית ממליץ על השם דבאי ליחידת המומנט של מולקולות, כנראה בפעם הראשונה." },
    },
    {
      year: "1936",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: {
        en: "Debye receives the Nobel Prize in Chemistry for his work on the structure of molecules, through dipole moments and through the scattering of X-rays and electrons.",
        he: "דבאי מקבל את פרס נובל לכימיה על מחקריו במבנה של מולקולות, בעזרת מומנטי דיפול ובעזרת פיזור של קרני רנטגן ואלקטרונים.",
      },
    },
    {
      year: "2022",
      title: { en: "The electron, once more nothing", he: "האלקטרון, ושוב כלום" },
      text: {
        en: "A team at JILA in Colorado sets the tightest limit so far on a dipole moment of the electron.",
        he: "צוות ב־⁦JILA⁩ שבקולורדו קובע את הגבול ההדוק ביותר עד כה למומנט דיפול של האלקטרון.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an electric dipole in simple words?", he: "מהו דיפול חשמלי במילים פשוטות?" },
      answer: {
        en: "It is a pair of equal charges, one positive and one negative, a small distance apart. The total charge is zero, but the pair still makes a field and can be turned by one.",
        he: "זה זוג מטענים שווים בגודלם, אחד חיובי ואחד שלילי, במרחק קטן זה מזה. המטען הכולל הוא אפס, אבל הזוג בכל זאת יוצר שדה, ושדה יכול לסובב אותו.",
      },
    },
    {
      question: { en: "What is the difference between a dipole and a dipole moment?", he: "מה ההבדל בין דיפול למומנט דיפול?" },
      answer: {
        en: "The dipole is the pair of charges. The dipole moment is the number and direction that describe it: charge times distance, pointing from minus to plus.",
        he: "הדיפול הוא זוג המטענים. מומנט הדיפול הוא המספר והכיוון שמתארים אותו: המטען כפול המרחק, מהמינוס אל הפלוס.",
      },
    },
    {
      question: { en: "Which way does the dipole moment point?", he: "לאיזה כיוון פונה מומנט הדיפול?" },
      answer: {
        en: "From the negative charge to the positive one, in physics. In water it points from the oxygen towards the middle of the two hydrogens.",
        he: "בפיזיקה, מהמטען השלילי אל החיובי. במים הוא פונה מהחמצן אל האמצע שבין שני המימנים.",
      },
    },
    {
      question: { en: "Why does carbon dioxide have no dipole moment?", he: "למה לפחמן דו־חמצני אין מומנט דיפול?" },
      answer: {
        en: "Its three atoms lie in a straight line. The two bonds are equal dipoles that point in opposite directions, so they cancel.",
        he: "שלושת האטומים שלו נמצאים על קו ישר. שני הקשרים הם דיפולים שווים שפונים לכיוונים הפוכים, ולכן הם מבטלים זה את זה.",
      },
    },
    {
      question: { en: "What is the unit of dipole moment?", he: "מהי היחידה של מומנט דיפול?" },
      answer: {
        en: "The coulomb metre in SI units. For molecules the debye is used: 1 D is 3.336 × 10⁻³⁰ C·m.",
        he: "ביחידות ⁦SI⁩, קולון־מטר. למולקולות משתמשים בדבאי: ⁦1 D⁩ הוא ⁦3.336 × 10⁻³⁰ C·m⁩.",
      },
    },
    {
      question: { en: "Is there a net force on a dipole in a uniform field?", he: "האם פועל כוח שקול על דיפול בשדה אחיד?" },
      answer: {
        en: "No. The two pushes are equal and opposite, so there is only a torque. In a field that changes from place to place there is a net force too.",
        he: "לא. שתי הדחיפות שוות ומנוגדות, ולכן יש רק מומנט כוח. בשדה שמשתנה ממקום למקום פועל גם כוח שקול.",
      },
    },
  ],
  related: [
    "electric-charge",
    "electric-field",
    "field-line",
    "polarization",
    "polarization-density",
    "bound-charge",
    "hertzian-dipole",
    "magnetic-dipole-term",
    "torque",
    "superposition-principle",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/5-7-electric-dipoles",
      label: { en: "Electric dipoles, the torque on them and induced dipoles", he: "דיפולים חשמליים, מומנט הכוח שפועל עליהם ודיפולים מושרים" },
      publisher: "OpenStax",
    },
    {
      url: "https://cccbdb.nist.gov/diplistx.asp",
      label: { en: "Measured dipole moments of molecules", he: "מומנטי דיפול של מולקולות, ערכים מדודים" },
      publisher: "NIST",
    },
    {
      url: "https://cccbdb.nist.gov/expgeom2x.asp?casno=7732185&charge=0",
      label: { en: "The measured shape of the water molecule", he: "הצורה המדודה של מולקולת המים" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Debye",
      label: { en: "The debye and how it got its name", he: "הדבאי ואיך קיבל את שמו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nobelprize.org/prizes/chemistry/1936/debye/facts/",
      label: { en: "Peter Debye, Nobel Prize in Chemistry 1936", he: "פטר דבאי, פרס נובל לכימיה 1936" },
      publisher: "Nobel Foundation",
    },
    {
      url: "https://arxiv.org/abs/2212.11841",
      label: {
        en: "Roussy and others, A new bound on the electron's electric dipole moment",
        he: "רוסי ואחרים, גבול חדש למומנט הדיפול החשמלי של האלקטרון",
      },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Carbon_monoxide",
      label: { en: "Carbon monoxide and its small moment", he: "פחמן חד־חמצני והמומנט הקטן שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Chemical_polarity",
      label: { en: "Polar bonds, and the other convention for the arrow", he: "קשרים קוטביים, והמוסכמה האחרת לחץ" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Microwave_oven",
      label: { en: "How a microwave oven heats food", he: "איך תנור מיקרוגל מחמם אוכל" },
      publisher: "Wikipedia",
    },
  ],
};
