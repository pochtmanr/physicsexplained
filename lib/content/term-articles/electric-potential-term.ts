import type { TermArticle } from "./types";

export const electricPotentialTerm: TermArticle = {
  seo: {
    title: { en: "What Is Electric Potential? Meaning, Formula and Examples", he: "מהו פוטנציאל חשמלי? משמעות, נוסחה ודוגמאות" },
    description: {
      en: "Electric potential is the energy per coulomb at a point, in volts. How it differs from potential energy and voltage, where its zero is, and typical values.",
      he: "פוטנציאל חשמלי הוא האנרגיה לכל קולון בנקודה, בוולטים. במה הוא שונה מאנרגיה פוטנציאלית וממתח, איפה האפס שלו, וערכים אופייניים.",
    },
  },
  definition: [
    {
      en: "Electric potential is the energy that each coulomb of [[term:electric-charge|charge]] has because of where it is. It is a number that belongs to a place, in the way that a height belongs to a place on a map. Its symbol is $V$ and its unit is the [[term:volt|volt]], one joule per coulomb.",
      he: "פוטנציאל חשמלי הוא האנרגיה שיש לכל קולון של [[term:electric-charge|מטען]] בגלל המקום שבו הוא נמצא. זהו מספר ששייך למקום, כמו שגובה שייך למקום על מפה. הסימן שלו הוא $V$, והיחידה שלו היא ה[[term:volt|וולט]], ג׳אול אחד לקולון.",
    },
    {
      en: "Put a charge $q$ at a point where the potential is $V$, and its [[term:potential-energy|potential energy]] there is $U = qV$. Double the charge and the energy doubles. The potential does not change, because it is set by the other charges around and not by the one you bring.",
      he: "שימו מטען $q$ בנקודה שהפוטנציאל בה הוא $V$, ותהיה לו שם [[term:potential-energy|אנרגיה פוטנציאלית]] $U = qV$. הכפילו את המטען, וגם האנרגיה תוכפל. הפוטנציאל לא ישתנה, כי קובעים אותו המטענים האחרים שבסביבה, ולא המטען שהבאתם.",
    },
    {
      scene: "TestChargePotentialScene",
      caption: {
        en: "The potential belongs to the place, the energy to the charge in it. Change the test charge: its energy grows, shrinks and changes sign, and the curve of the potential does not move. Take the test charge away altogether and the potential is still there.",
        he: "הפוטנציאל שייך למקום, והאנרגיה שייכת למטען שנמצא בו. שנו את מטען הבוחן: האנרגיה שלו גדלה, קטנה ומחליפה סימן, ועקומת הפוטנציאל לא זזה. סלקו את מטען הבוחן לגמרי, והפוטנציאל עדיין שם.",
      },
    },
    {
      en: "Only differences of potential can be measured. The difference between two points is called the voltage between them. To give one point a value of its own, somebody has to say where zero is: often a place very far from all charges, and in a circuit usually the ground.",
      he: "אפשר למדוד רק הפרשים של פוטנציאל. ההפרש בין שתי נקודות נקרא המתח ביניהן. כדי לתת ערך לנקודה אחת לבדה, מישהו צריך לקבוע איפה האפס: לעיתים קרובות במקום רחוק מאוד מכל המטענים, ובמעגל חשמלי בדרך כלל באדמה.",
    },
  ],
  sections: [
    {
      title: { en: "How is potential different from potential energy?", he: "במה שונה פוטנציאל מאנרגיה פוטנציאלית?" },
      blocks: [
        {
          en: "Think of a hill. Its height is the same whoever climbs it, but a heavy rucksack takes more energy to carry up than a light one. Electric potential is like the height, and potential energy is like the energy of the rucksack. The first is in volts, the second in joules.",
          he: "חשבו על גבעה. הגובה שלה זהה לכל מי שמטפס עליה, אבל להעלות אליה תרמיל כבד דורש יותר אנרגיה מאשר להעלות תרמיל קל. פוטנציאל חשמלי דומה לגובה, ואנרגיה פוטנציאלית דומה לאנרגיה של התרמיל. הראשון נמדד בוולטים, השנייה בג׳אולים.",
        },
        {
          en: "Here are numbers. A small ball with $5\\ \\text{nC}$ makes a potential of $150\\ \\text{V}$ at a distance of $0.30\\ \\text{m}$. A charge of $+2\\ \\text{nC}$ placed there has $300\\ \\text{nJ}$. A charge of $-2\\ \\text{nC}$ in the same place has $-300\\ \\text{nJ}$. The place has one potential, and each charge its own energy.",
          he: "הנה מספרים. כדור קטן שמטענו $5\\ \\text{nC}$ יוצר פוטנציאל של $150\\ \\text{V}$ במרחק $0.30\\ \\text{m}$. למטען של $+2\\ \\text{nC}$ שנמצא שם יש אנרגיה של $300\\ \\text{nJ}$. למטען של $-2\\ \\text{nC}$ באותו מקום יש $-300\\ \\text{nJ}$. למקום יש פוטנציאל אחד, ולכל מטען אנרגיה משלו.",
        },
        {
          en: "The sign matters more than it does with hills. A positive charge is pushed towards lower potential, as a stone rolls downhill. A negative charge is pushed the other way, towards higher potential. The electrons in a wire therefore drift from the negative terminal of a battery to the positive one.",
          he: "הסימן חשוב כאן יותר מאשר בגבעות. מטען חיובי נדחף אל פוטנציאל נמוך יותר, כמו אבן שמתגלגלת במורד. מטען שלילי נדחף להפך, אל פוטנציאל גבוה יותר. לכן האלקטרונים בתיל נסחפים מההדק השלילי של הסוללה אל ההדק החיובי.",
        },
      ],
    },
    {
      title: { en: "Is electric potential the same as voltage?", he: "האם פוטנציאל חשמלי ומתח הם אותו דבר?" },
      blocks: [
        {
          en: "Almost. Potential is a value at one point. Voltage is the difference between the values at two points. A battery marked 1.5 V says nothing about the potential of either end; it says that one end is 1.5 V higher than the other.",
          he: "כמעט. פוטנציאל הוא ערך בנקודה אחת. מתח הוא ההפרש בין הערכים בשתי נקודות. סוללה שכתוב עליה ⁦1.5 V⁩ לא מספרת מה הפוטנציאל של אף אחד מהקצוות. היא אומרת שקצה אחד גבוה מהשני ב־⁦1.5 V⁩.",
        },
        {
          en: "People also say \"the voltage at this point\" and leave the second point out. In a circuit it is the ground, whose potential is called zero. A voltmeter always has two leads, because it can only compare.",
          he: "אומרים גם ״המתח בנקודה הזאת״ ומשמיטים את הנקודה השנייה. במעגל חשמלי זו האדמה, שאת הפוטנציאל שלה קובעים כאפס. למד מתח יש תמיד שני חוטי מדידה, כי הוא יודע רק להשוות.",
        },
        {
          en: "The choice of zero changes no force and no energy difference. Add 1,000 V to every point in a room and nothing happens. That is also why a bird can stand on a high-voltage wire: both of its feet are at nearly the same potential, and what matters is the difference between them. The entry [[term:equipotential|equipotential]] tells more.",
          he: "בחירת האפס לא משנה שום כוח ושום הפרש אנרגיה. הוסיפו ⁦1,000 V⁩ לכל נקודה בחדר, ולא יקרה דבר. מאותה סיבה ציפור יכולה לעמוד על תיל של מתח גבוה: שתי רגליה נמצאות כמעט באותו פוטנציאל, ומה שקובע הוא ההפרש ביניהן. עוד על כך בערך [[term:equipotential|שווה פוטנציאל]].",
        },
      ],
    },
    {
      title: { en: "What does the potential around charges look like?", he: "איך נראה הפוטנציאל סביב מטענים?" },
      blocks: [
        {
          en: "Take zero to be very far away. Then a positive charge is surrounded by positive potential, like a peak, and a negative charge by negative potential, like a pit. Close to a point charge the potential is large, and it falls as one over the distance: twice as far away, half the potential.",
          he: "נקבע שהאפס נמצא רחוק מאוד. אז מטען חיובי מוקף בפוטנציאל חיובי, כמו פסגה, ומטען שלילי מוקף בפוטנציאל שלילי, כמו בור. קרוב למטען נקודתי הפוטנציאל גדול, והוא קטן ביחס הפוך למרחק: במרחק כפול, חצי מהפוטנציאל.",
        },
        {
          en: "When there are several charges, their potentials are simply added. They are plain numbers with a sign, so there are no arrows to combine. This makes potential easier to work with than the [[term:electric-field|electric field]].",
          he: "כשיש כמה מטענים, פשוט מחברים את הפוטנציאלים שלהם. אלה מספרים רגילים עם סימן, ואין חצים שצריך לצרף. לכן קל יותר לעבוד עם פוטנציאל מאשר עם [[term:electric-field|השדה החשמלי]].",
        },
        {
          scene: "PotentialSurfaceScene",
          caption: {
            en: "The potential of two charges drawn as a map and as a landscape. Move the probe and see the two contributions and their sum. With opposite charges there is a level road of zero volts between the peak and the pit. With equal ones the middle is a mountain pass.",
            he: "הפוטנציאל של שני מטענים, כמפה וכנוף. הזיזו את הגשש וראו את שתי התרומות ואת הסכום שלהן. כשהמטענים הפוכים, דרך ישרה בגובה אפס וולט עוברת בין הפסגה לבור. כשהם שווים, באמצע יש מעבר הרים.",
          },
        },
        {
          en: "The field can be read from this landscape. It points straight down the slope, and it is strong where the slope is steep. In symbols the field is minus the [[term:gradient|gradient]] of the potential. In the opposite direction, the potential difference is found by adding up the field along a path, a [[term:line-integral|line integral]].",
          he: "אפשר לקרוא מהנוף הזה את השדה. הוא פונה ישר במורד, והוא חזק היכן שהמדרון תלול. בסימנים: השדה הוא מינוס [[term:gradient|הגרדיאנט]] של הפוטנציאל. בכיוון ההפוך, את הפרש הפוטנציאלים מוצאים כשסוכמים את השדה לאורך מסלול, וזה [[term:line-integral|אינטגרל קווי]].",
        },
        {
          en: "A high potential therefore does not mean a strong field. Midway between two equal charges of $+5\\ \\text{nC}$ the field is zero, because the two pushes cancel, and yet the potential there is far from zero. The figure below follows both along the line through the charges.",
          he: "לכן פוטנציאל גבוה לא אומר שדה חזק. באמצע בין שני מטענים שווים של $+5\\ \\text{nC}$ השדה הוא אפס, כי שתי הדחיפות מבטלות זו את זו, ובכל זאת הפוטנציאל שם רחוק מאפס. האיור הבא עוקב אחרי שניהם לאורך הקו שעובר דרך המטענים.",
        },
        {
          scene: "PotentialProfileScene",
          caption: {
            en: "The field is the slope of the potential, turned over. Drag the cursor along the line. Where the upper curve is level the field is zero, however high the curve stands. Where the upper curve crosses zero steeply, the field is strong.",
            he: "השדה הוא השיפוע של הפוטנציאל, בסימן הפוך. גררו את הסמן לאורך הקו. היכן שהעקומה העליונה אופקית השדה הוא אפס, גם אם העקומה נמצאת גבוה. היכן שהעקומה העליונה חוצה את האפס בתלילות, השדה חזק.",
          },
        },
        {
          en: "The page on [[/electromagnetism/electric-potential|electric potential and voltage]] derives all of this from Coulomb's law. The [[/play/electric-field-lab|electric field lab]] lets you place charges yourself.",
          he: "הנושא על [[/electromagnetism/electric-potential|פוטנציאל חשמלי ומתח]] מפתח את כל זה מתוך חוק קולון. ב[[/play/electric-field-lab|מעבדת השדה החשמלי]] אתם מציבים מטענים בעצמכם.",
        },
      ],
    },
    {
      title: { en: "Can every electric field be described by a potential?", he: "האם אפשר לתאר כל שדה חשמלי בעזרת פוטנציאל?" },
      blocks: [
        {
          en: "No. It works when the work done on a charge between two points is the same along every route. For charges at rest this is always so, and going round any closed loop gives zero in total.",
          he: "לא. זה אפשרי כשהעבודה שנעשית על מטען בין שתי נקודות זהה בכל דרך. כשהמטענים נחים זה תמיד כך, ובסיבוב שלם על כל מסלול סגור הסכום הוא אפס.",
        },
        {
          en: "A changing magnetic field makes an electric field that runs in loops. A charge taken round such a loop gains energy on every turn, so no single number can be given to each place. Generators and transformers rely on this. The potential can still be used there, but it no longer tells the whole story and needs a partner, the [[term:vector-potential|vector potential]].",
          he: "שדה מגנטי משתנה יוצר שדה חשמלי שמסתובב בלולאות. מטען שמקיף לולאה כזאת צובר אנרגיה בכל סיבוב, ולכן אי אפשר להצמיד לכל מקום מספר אחד. גנרטורים ושנאים עובדים בזכות זה. גם שם אפשר להשתמש בפוטנציאל, אבל הוא כבר לא מספר את כל הסיפור וצריך שותף, [[term:vector-potential|הפוטנציאל הווקטורי]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "V = \\frac{U}{q}",
      text: {
        en: "The meaning of potential: the potential energy $U$ of a small charge $q$, divided by that charge. The charge must be small enough not to push the other charges about.",
        he: "המשמעות של פוטנציאל: האנרגיה הפוטנציאלית $U$ של מטען קטן $q$, חלקי המטען הזה. המטען צריך להיות קטן מספיק כדי שלא יזיז את המטענים האחרים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "V = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{Q}{r}",
      text: {
        en: "The potential at a distance $r$ from a point charge $Q$, or outside a charged ball, with zero very far away. The constant in front is $8.99\\times10^{9}\\ \\text{V}\\cdot\\text{m/C}$.",
        he: "הפוטנציאל במרחק $r$ ממטען נקודתי $Q$, או מחוץ לכדור טעון, כשהאפס רחוק מאוד. הקבוע שבהתחלה הוא $8.99\\times10^{9}\\ \\text{V}\\cdot\\text{m/C}$.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "V_A - V_B = \\int_A^B \\mathbf E \\cdot d\\mathbf l",
      text: {
        en: "The voltage between two points: the work the field $\\mathbf E$ does on each coulomb that goes from $A$ to $B$. For charges at rest every route gives the same answer.",
        he: "המתח בין שתי נקודות: העבודה שהשדה $\\mathbf E$ עושה על כל קולון שעובר מ־$A$ ל־$B$. כשהמטענים נחים, כל הדרכים נותנות אותה תשובה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "\\mathbf E = -\\nabla V",
      text: {
        en: "The field from the potential. It points where the potential falls fastest, and its strength is the number of volts lost per metre.",
        he: "השדה מתוך הפוטנציאל. הוא פונה לכיוון שבו הפוטנציאל יורד הכי מהר, וגודלו הוא מספר הוולטים שאובדים בכל מטר.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
  ],
  table: {
    title: { en: "Potentials from atoms to thunderclouds", he: "פוטנציאלים, מאטומים ועד ענני סערה" },
    intro: {
      en: "The first four rows are calculated for a point charge or a ball, with zero very far away. The others are measured differences, with the second place named in the row.",
      he: "ארבע השורות הראשונות חושבו למטען נקודתי או לכדור, כשהאפס רחוק מאוד. השאר הם הפרשים שנמדדו, והמקום השני מצוין בשורה.",
    },
    header: [
      { en: "Where", he: "היכן" },
      { en: "Potential", he: "פוטנציאל" },
      { en: "Note", he: "הערה" },
    ],
    rows: [
      [{ en: "1 m from a charge of 1 nC", he: "⁦1 m⁩ ממטען של ⁦1 nC⁩" }, "9.0 V", { en: "falls to half at 2 m", he: "יורד לחצי במרחק ⁦2 m⁩" }],
      [{ en: "1 cm from a charge of 1 nC", he: "⁦1 cm⁩ ממטען של ⁦1 nC⁩" }, "900 V", { en: "a hundred times nearer, a hundred times higher", he: "קרוב פי מאה, גבוה פי מאה" }],
      [
        { en: "53 pm from a hydrogen nucleus", he: "⁦53 pm⁩ מגרעין של מימן" },
        "27.2 V",
        { en: "the Bohr radius, the size of the atom", he: "רדיוס בוהר, הגודל של האטום" },
      ],
      [
        { en: "Surface of a uranium nucleus", he: "פני הגרעין של אורניום" },
        { en: "about 18 million V", he: "כ־18 מיליון ⁦V⁩" },
        { en: "for a radius of 7.4 fm", he: "לרדיוס של ⁦7.4 fm⁩" },
      ],
      [
        { en: "Inside a resting nerve cell", he: "בתוך תא עצב במנוחה" },
        { en: "about −70 mV", he: "כ־⁦−70 mV⁩" },
        { en: "compared with the fluid outside", he: "לעומת הנוזל שבחוץ" },
      ],
      [
        { en: "1 m above open ground in fair weather", he: "⁦1 m⁩ מעל קרקע פתוחה במזג אוויר נאה" },
        { en: "about 120 V", he: "כ־⁦120 V⁩" },
        { en: "compared with the ground, at sea level", he: "לעומת הקרקע, בגובה פני הים" },
      ],
      [
        { en: "Largest electrostatic accelerator", he: "המאיץ האלקטרוסטטי הגדול ביותר" },
        { en: "25.5 million V", he: "25.5 מיליון ⁦V⁩" },
        { en: "Oak Ridge, compared with the ground", he: "אוק רידג׳, לעומת הקרקע" },
      ],
      [
        { en: "Across a thundercloud, December 2014", he: "בין שני קצות ענן סערה, דצמבר 2014" },
        { en: "about 1.3 billion V", he: "כ־1.3 מיליארד ⁦V⁩" },
        { en: "found from the muons that came through it", he: "חושב לפי המיואונים שעברו דרכו" },
      ],
    ],
  },
  timeline: [
    {
      year: "1773",
      title: { en: "A potential for gravity", he: "פוטנציאל לכבידה" },
      text: {
        en: "[[person:joseph-louis-lagrange|Joseph-Louis Lagrange]] adds up the masses of a body, each divided by its distance from a point. The slope of the result gives the pull of gravity there. It is the idea of a potential, without the name.",
        he: "[[person:joseph-louis-lagrange|ז׳וזף־לואי לגראנז׳]] מחלק כל מסה בגוף במרחקה מנקודה וסוכם את הכול. השיפוע של התוצאה נותן את כוח הכבידה בנקודה. זה הרעיון של פוטנציאל, עדיין בלי השם.",
      },
    },
    {
      year: "1812",
      title: { en: "The same idea for electricity", he: "אותו רעיון לחשמל" },
      text: {
        en: "[[person:simeon-denis-poisson|Siméon Denis Poisson]] presents his work on how charge spreads over conductors to the Academy in Paris. He uses the same kind of function for electricity.",
        he: "[[person:simeon-denis-poisson|סימאון דני פואסון]] מציג לאקדמיה בפריז את עבודתו על האופן שבו מטען מתפזר על מוליכים. הוא משתמש באותו סוג של פונקציה, הפעם לחשמל.",
      },
    },
    {
      year: "1828",
      title: { en: "Green gives it a name", he: "גרין נותן לו שם" },
      text: {
        en: "George Green, who came from a family of bakers in Nottingham, prints an essay on electricity and magnetism. He writes that he has \"ventured to call it the potential function\". Hardly anyone notices.",
        he: "ג׳ורג׳ גרין, בן למשפחת אופים מנוטינגהאם, מדפיס מסה על חשמל ומגנטיות. הוא כותב ש״הרשה לעצמו לקרוא לה פונקציית הפוטנציאל״. כמעט איש לא שם לב.",
      },
    },
    {
      year: "1845",
      title: { en: "The essay is found again", he: "המסה נמצאת מחדש" },
      text: {
        en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], receives copies just after his degree at Cambridge and shows them in Paris that summer. He has the essay reprinted in the years 1850 to 1854.",
        he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], מקבל עותקים מיד אחרי שסיים את התואר בקיימברידג׳, ובאותו קיץ מראה אותם בפריז. בשנים 1850 עד 1854 הוא דואג להדפסה חדשה של המסה.",
      },
    },
    {
      year: "1873",
      title: { en: "Maxwell's Treatise", he: "החיבור הגדול של מקסוול" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] builds his account of electricity on the potential and credits the name to Green.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] בונה את תורת החשמל שלו על הפוטנציאל, ומייחס את השם לגרין.",
      },
    },
    {
      year: "2019",
      title: { en: "The potential of a storm", he: "הפוטנציאל של סופה" },
      text: {
        en: "A team from India and Japan publishes the potential difference across a thundercloud of 2014, about 1.3 billion volts. They worked it out from how the storm changed the number of muons that reached the ground.",
        he: "צוות מהודו ומיפן מפרסם את הפרש הפוטנציאלים בין קצותיו של ענן סערה מ־2014, כ־1.3 מיליארד וולט. הם חישבו אותו מתוך השינוי במספר המיואונים שהגיעו לקרקע בזמן הסופה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is electric potential a vector or a scalar?", he: "פוטנציאל חשמלי הוא וקטור או סקלר?" },
      answer: {
        en: "A scalar: one number with a sign at each point, and no direction. The electric field is the vector that goes with it.",
        he: "סקלר: מספר אחד עם סימן בכל נקודה, בלי כיוון. הווקטור שמתלווה אליו הוא השדה החשמלי.",
      },
    },
    {
      question: { en: "What does a negative potential mean?", he: "מה פירוש פוטנציאל שלילי?" },
      answer: {
        en: "That the point is lower than the place chosen as zero. A positive charge has less energy there than at zero, and a negative charge has more. Move the zero and the sign can change.",
        he: "שהנקודה נמוכה מהמקום שנבחר כאפס. למטען חיובי יש שם פחות אנרגיה מאשר באפס, ולמטען שלילי יש יותר. הזיזו את האפס, והסימן יכול להשתנות.",
      },
    },
    {
      question: { en: "Can the potential be zero where there is a field?", he: "האם הפוטנציאל יכול להיות אפס במקום שיש בו שדה?" },
      answer: {
        en: "Yes. Midway between equal and opposite charges the potential is zero and the field is strong. The reverse also happens: midway between two equal charges the field is zero and the potential is not.",
        he: "כן. באמצע בין מטענים שווים והפוכים הפוטנציאל הוא אפס והשדה חזק. קורה גם ההפך: באמצע בין שני מטענים שווים השדה הוא אפס והפוטנציאל לא.",
      },
    },
    {
      question: { en: "Why is the potential the same all through a piece of metal?", he: "למה הפוטנציאל זהה בכל גוש מתכת?" },
      answer: {
        en: "If two points differed, the field between them would push the free charges until the difference was gone. So once charge is at rest, the whole piece is at one potential. When a current flows, small differences remain.",
        he: "אילו היה הפרש בין שתי נקודות, השדה ביניהן היה דוחף את המטענים החופשיים עד שההפרש היה נעלם. לכן, אחרי שהמטען נח, כל הגוש נמצא בפוטנציאל אחד. כשזורם זרם נשארים הפרשים קטנים.",
      },
    },
  ],
  related: [
    "volt",
    "equipotential",
    "potential-energy",
    "electric-field",
    "gradient",
    "line-integral",
    "electron-volt",
    "electric-charge",
    "superposition-principle",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/7-2-electric-potential-and-potential-difference",
      label: { en: "Electric potential and potential difference", he: "פוטנציאל חשמלי והפרש פוטנציאלים" },
      publisher: "OpenStax",
    },
    {
      url: "https://arxiv.org/pdf/0807.0088",
      label: { en: "Green's essay of 1828, with the name potential function", he: "המסה של גרין מ־1828, עם השם פונקציית הפוטנציאל" },
      publisher: "arXiv",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Green/",
      label: { en: "George Green, and how Thomson found his essay", he: "ג׳ורג׳ גרין, ואיך תומסון מצא את המסה שלו" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Poisson/",
      label: { en: "Poisson and the prize on electricity of 1812", he: "פואסון והפרס על חשמל מ־1812" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joseph-Louis_Lagrange",
      label: { en: "Lagrange, with the potential in his work of 1773", he: "לגראנז׳, עם הפוטנציאל בעבודתו מ־1773" },
      publisher: "Wikipedia",
    },
    {
      url: "https://archive.org/details/electricandmagne01maxwrich",
      label: { en: "Maxwell, A Treatise on Electricity and Magnetism, volume 1", he: "מקסוול, חיבור על חשמל ומגנטיות, כרך 1" },
      publisher: "Internet Archive",
    },
    {
      url: "https://physicsworld.com/a/billion-volt-thunderstorm-studied-using-muons/",
      label: { en: "The billion-volt thunderstorm", he: "סופת הרעמים של מיליארד הוולט" },
      publisher: "Physics World",
    },
    {
      url: "https://www.sciencefocus.com/science/whats-the-highest-voltage-ever-produced",
      label: { en: "The highest voltage ever produced", he: "המתח הגבוה ביותר שהופק אי פעם" },
      publisher: "BBC Science Focus",
    },
    {
      url: "https://en.wikipedia.org/wiki/Resting_potential",
      label: { en: "The resting potential of cells", he: "פוטנציאל המנוחה של תאים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Global_atmospheric_electrical_circuit",
      label: { en: "The electric field of the air in fair weather", he: "השדה החשמלי של האוויר במזג אוויר נאה" },
      publisher: "Wikipedia",
    },
  ],
};
