import type { TermArticle } from "./types";

export const potentialEnergy: TermArticle = {
  seo: {
    title: {
      en: "Potential Energy: Meaning, Formulas and Where It Is Stored",
      he: "אנרגיה פוטנציאלית: משמעות, נוסחאות והיכן היא אגורה",
    },
    description: {
      en: "Potential energy is stored in how things are arranged. See where it sits, why you may choose its zero, and how its graph shows the force, with examples.",
      he: "אנרגיה פוטנציאלית אגורה בסידור של גופים. ראו היכן היא נמצאת, למה מותר לבחור את האפס שלה, ואיך הגרף שלה מראה את הכוח, עם דוגמאות.",
    },
  },
  definition: [
    {
      en: "Potential energy is energy stored in the arrangement of things: a weight above the ground, a stretched spring, two electric charges held apart. It is the work you get back if you let the arrangement return to where it was.",
      he: "אנרגיה פוטנציאלית היא אנרגיה שאגורה בסידור של גופים: משקולת מעל הקרקע, קפיץ מתוח, שני מטענים חשמליים שמחזיקים במרחק זה מזה. זו העבודה שתקבלו בחזרה אם תניחו לסידור לחזור למצבו הקודם.",
    },
    {
      en: "It belongs to a system, not to one object. We say that a lifted book *has* potential energy, but what changed is the distance between the book and the Earth, and without the Earth there would be nothing to store. [[term:momentum|Momentum]] and [[term:kinetic-energy|kinetic energy]] can be listed body by body. Potential energy is shared.",
      he: "היא שייכת למערכת, לא לגוף אחד. אנחנו אומרים שלספר מורם *יש* אנרגיה פוטנציאלית, אבל מה שהשתנה הוא המרחק בין הספר לכדור הארץ, ובלי כדור הארץ לא היה מה לאגור. [[term:momentum|תנע]] ו[[term:kinetic-energy|אנרגיה קינטית]] אפשר לרשום לכל גוף בנפרד. אנרגיה פוטנציאלית היא משותפת.",
    },
    {
      en: "Because it depends only on where things are, you can draw it as a graph. The figure does this for a bead on a smooth wire. The bead's total energy is a level line, since [[term:conservation-of-energy|energy is conserved]]. Whatever lies between that line and the curve is motion. Where the two meet the bead has no speed left, and it turns back.",
      he: "מכיוון שהיא תלויה רק במקום של הגופים, אפשר לצייר אותה כגרף. האיור עושה זאת לחרוז על תיל חלק. האנרגיה הכוללת של החרוז היא קו אופקי, כי [[term:conservation-of-energy|האנרגיה נשמרת]]. כל מה שבין הקו הזה לעקומה הוא תנועה. במקום שבו השניים נפגשים לא נשארה לחרוז מהירות, והוא חוזר לאחור.",
    },
    {
      scene: "PotentialEnergyLandscapeScene",
      caption: {
        en: "A bead on a wire, and its potential energy at every place. The amber bar is stored energy and the cyan bar is motion. The bead cannot enter the red parts, where the curve is above its total energy. The magenta line shows the slope of the curve: the steeper it is, the stronger the force, and the push is always downhill.",
        he: "חרוז על תיל, והאנרגיה הפוטנציאלית שלו בכל מקום. הפס הענברי הוא אנרגיה אגורה והפס התכלת הוא תנועה. החרוז לא יכול להיכנס לחלקים האדומים, שבהם העקומה גבוהה מהאנרגיה הכוללת שלו. הקו במגנטה מראה את שיפוע העקומה: ככל שהיא תלולה יותר הכוח חזק יותר, והוא דוחף תמיד במורד.",
      },
    },
  ],
  sections: [
    {
      title: { en: "The force is the slope", he: "הכוח הוא השיפוע" },
      blocks: [
        {
          en: "The graph tells you the force as well. Move a little way along it and see how much the potential energy changes: that change divided by the distance is the force, with a minus sign, $F = -\\Delta U/\\Delta x$. The minus sign says that the force pushes towards lower potential energy. A steep curve means a strong force, and a flat one means none.",
          he: "הגרף מגלה גם את הכוח. התקדמו מעט לאורכו וראו בכמה השתנתה האנרגיה הפוטנציאלית: השינוי הזה חלקי המרחק הוא הכוח, עם סימן מינוס, $F = -\\Delta U/\\Delta x$. סימן המינוס אומר שהכוח דוחף אל אנרגיה פוטנציאלית נמוכה יותר. עקומה תלולה פירושה כוח חזק, ועקומה שטוחה פירושה שאין כוח.",
        },
        {
          en: "So the flat places are places of rest. The bottom of a valley is stable: nudge the bead, and the slopes on both sides push it back. Here potential energy does the work of a [[term:restoring-force|restoring force]]. The top of a hill is flat too, but there the smallest nudge grows. If the position is an angle instead of a distance, the slope gives the [[term:torque|torque]].",
          he: "המקומות השטוחים הם אפוא מקומות של מנוחה. תחתית של עמק היא יציבה: הסיטו מעט את החרוז, והמדרונות משני הצדדים ידחפו אותו חזרה. כך נולד [[term:restoring-force|כוח משחזר]]. גם ראש הגבעה שטוח, אבל שם כל הסטה קטנה הולכת וגדלה. אם המקום הוא זווית ולא מרחק, השיפוע נותן את [[term:torque|המומנט]].",
        },
        {
          en: "It is often said that things *want* to lower their potential energy. The bead shows that this is only half true. Without friction it passes the lowest point at full speed and climbs out again, for ever. Things settle at the bottom only when something, usually friction, carries the energy away as [[term:heat|heat]].",
          he: "לא פעם אומרים שגופים *רוצים* להקטין את האנרגיה הפוטנציאלית שלהם. החרוז מראה שזו רק חצי אמת. בלי חיכוך הוא חולף בנקודה הנמוכה במלוא המהירות ומטפס שוב החוצה, לנצח. גופים מתייצבים בתחתית רק כשמשהו, בדרך כלל חיכוך, לוקח מהם את האנרגיה כ[[term:heat|חום]].",
        },
      ],
    },
    {
      title: { en: "You choose the zero", he: "את האפס בוחרים אתם" },
      blocks: [
        {
          en: "How much potential energy does a 1 kg book have on a table? There is no answer until you say from where you count. Measured from the floor it may be 7 joules, from the street below 100, and from the ceiling it is negative. All three are right, because only *differences* do anything. The book falls from the table to the floor with the same speed in every version.",
          he: "כמה אנרגיה פוטנציאלית יש לספר של קילוגרם על שולחן? אין תשובה עד שתגידו מאיפה סופרים. מהרצפה זה יכול להיות 7 ג׳ול, מהרחוב שלמטה 100, ומהתקרה המספר שלילי. שלוש התשובות נכונות, כי רק *להפרשים* יש השפעה. הספר נופל מהשולחן לרצפה באותה מהירות בכל אחת מהגרסאות.",
        },
        {
          en: "Near the ground the floor is a handy zero. For a spring it is the natural length. For planets and satellites no ground is special, so the zero is put infinitely far away, where the pull has faded to nothing. Every real distance then has a negative energy. The minus sign means *bound*: it is the energy someone would have to supply to pull the two apart.",
          he: "קרוב לקרקע הרצפה היא אפס נוח. בקפיץ זה האורך הטבעי. אצל כוכבי לכת ולוויינים אין קרקע מיוחדת, ולכן שמים את האפס במרחק אינסופי, ששם המשיכה כבר דעכה לגמרי. אז לכל מרחק אמיתי יש אנרגיה שלילית. סימן המינוס פירושו *קשור*: זו האנרגיה שמישהו יצטרך לספק כדי להפריד בין השניים.",
        },
        {
          scene: "PotentialEnergyZeroScene",
          caption: {
            en: "Move the zero: the numbers change, the physics does not. Choose a hill, the space around the Earth or a spring. As the zero moves, the amber energy grows, shrinks or turns negative. The cyan difference from the ring stays the same, and so does the force, the slope of the curve.",
            he: "הזיזו את האפס: המספרים משתנים, הפיזיקה לא. בחרו גבעה, את החלל סביב כדור הארץ או קפיץ. כשהאפס זז, האנרגיה בענבר גדלה, קטנה או הופכת לשלילית. ההפרש מהטבעת, בתכלת, לא משתנה, וגם לא הכוח, שהוא שיפוע העקומה.",
          },
        },
        {
          en: "The first two graphs are the same law at different scales. The straight line $mgh$ is a close-up of the curve $-GMm/r$ near the ground. At the height of the Space Station, about 400 km, using $mgh$ with the ground value of $g$ gives an answer about 6% too large. For anything you can throw, the error is far too small to notice.",
          he: "שני הגרפים הראשונים הם אותו חוק בקני מידה שונים. הקו הישר $mgh$ הוא תקריב של העקומה $-GMm/r$ ליד הקרקע. בגובה של תחנת החלל, כ־⁦400 km⁩, החישוב $mgh$ עם הערך של $g$ על הקרקע נותן תשובה גדולה מדי ב־6% בערך. לכל דבר שאפשר לזרוק ביד, השגיאה קטנה מכדי להבחין בה.",
        },
      ],
    },
    {
      title: { en: "Where is it stored?", he: "היכן היא אגורה?" },
      blocks: [
        {
          en: "In a spring or a bow the answer is easy to picture. Bending moves the atoms slightly out of their places, and the energy is spread through the strained material. In a charged capacitor it is spread through the [[term:electric-field|electric field]] between the plates, and one can say [[term:field-energy-density|how much each cubic centimetre holds]]. Batteries, food and fuel work with electric forces too, between the electrons and nuclei of their molecules.",
          he: "בקפיץ או בקשת קל לדמיין את התשובה. הכיפוף מזיז מעט את האטומים ממקומם, והאנרגיה פרושה על פני החומר המתוח. בקבל טעון היא פרושה ב[[term:electric-field|שדה החשמלי]] שבין הלוחות, ואפשר לומר [[term:field-energy-density|כמה יש בכל סנטימטר מעוקב]]. גם סוללות, מזון ודלק פועלים בעזרת כוחות חשמליים, בין האלקטרונים לגרעינים של המולקולות שלהם.",
        },
        {
          en: "A lifted stone is the hard case. The stone itself is no different from before: look at it as closely as you like and you will not find the energy. Textbooks disagree. Some place it in the stone, some in the pair of stone and Earth, and many say nothing. The careful answer is that the [[term:gravitational-field|gravitational field]] of the two has changed.",
          he: "אבן מורמת היא המקרה הקשה. האבן עצמה לא שונה ממה שהייתה: בדקו אותה מקרוב ככל שתרצו, ולא תמצאו בה את האנרגיה. ספרי הלימוד חלוקים. יש שמציבים אותה באבן, יש שבזוג של האבן וכדור הארץ, ורבים לא אומרים דבר. התשובה הזהירה היא ש[[term:gravitational-field|שדה הכבידה]] של השניים השתנה.",
        },
        {
          en: "That change cannot be pinned to one spot. When you lift the stone, the energy of the field goes up in some places and down in others. A study of this question in 2025 concluded that the change is spread over a region about as large as the Earth's radius. For most purposes it is enough to say that the energy belongs to the system.",
          he: "את השינוי הזה אי אפשר להצמיד לנקודה אחת. כשמרימים את האבן, אנרגיית השדה עולה במקומות מסוימים ויורדת באחרים. מחקר מ־2025 על השאלה הזאת הסיק שהשינוי פרוש על אזור שגודלו בערך כרדיוס של כדור הארץ. לרוב הצרכים מספיק לומר שהאנרגיה שייכת למערכת.",
        },
      ],
    },
    {
      title: { en: "Why friction has none", he: "למה לחיכוך אין כזאת" },
      blocks: [
        {
          en: "Not every force has a potential energy. Carry a box up the stairs by any route you like, straight or winding, and gravity takes the same amount of [[term:work|work]] from you. Bring the box back and you get it all back. Only because of this can every place be given one number. Such forces are called *conservative*. Gravity, springs and the force between charges at rest are the main ones.",
          he: "לא לכל כוח יש אנרגיה פוטנציאלית. העלו ארגז במדרגות בכל דרך שתרצו, ישרה או מפותלת, והכבידה תדרוש מכם אותה כמות של [[term:work|עבודה]]. החזירו את הארגז ותקבלו את כולה בחזרה. רק בזכות זה אפשר לתת לכל מקום מספר אחד. כוחות כאלה נקראים *משמרים*. העיקריים הם הכבידה, קפיצים והכוח בין מטענים במנוחה.",
        },
        {
          en: "Push the box across the floor and back, and it is where it started, but you have worked both ways. A longer route costs more. So there is no number that the place alone could have, and nothing is waiting to be returned: the work has warmed the box and the floor. [[term:friction|Friction]] and air [[term:drag|drag]] take energy, but they do not store it. The [[/classical-mechanics/energy-and-work|topic on energy and work]] builds the formulas from here.",
          he: "דחפו את הארגז לאורך הרצפה ובחזרה, והוא נמצא היכן שהתחיל, אבל עבדתם בשני הכיוונים. דרך ארוכה יותר עולה יותר. לכן אין מספר שתלוי רק במקום, ושום דבר לא מחכה לחזור: העבודה חיממה את הארגז ואת הרצפה. [[term:friction|חיכוך]] ו[[term:drag|גרר]] האוויר לוקחים אנרגיה, אבל לא אוגרים אותה. [[/classical-mechanics/energy-and-work|הנושא על אנרגיה ועבודה]] בונה מכאן את הנוסחאות.",
        },
      ],
    },
    {
      title: { en: "A name that had to be defended", he: "שם שהיה צריך להגן עליו" },
      blocks: [
        {
          en: "The idea came long before the name. In 1735 the Swiss mathematician Johann Bernoulli wrote that a strained spring has in itself a capacity for doing work and keeps it undiminished until it meets something to act on. Nine years later [[person:leonhard-euler|Euler]] printed an idea of Johann's son [[person:daniel-bernoulli|Daniel Bernoulli]]: a bent strip of metal takes the shape that makes its *vis potentialis*, its potential force, as small as possible. Today we would say potential energy.",
          he: "הרעיון קדם בהרבה לשם. ב־1735 כתב המתמטיקאי השווייצרי יוהאן ברנולי שלקפיץ דרוך יש בתוכו יכולת לבצע עבודה, והוא שומר עליה במלואה עד שהוא פוגש משהו לפעול עליו. תשע שנים אחר כך הדפיס [[person:leonhard-euler|אוילר]] רעיון של בנו של יוהאן, [[person:daniel-bernoulli|דניאל ברנולי]]: רצועת מתכת מכופפת מקבלת את הצורה שבה *vis potentialis* שלה, הכוח הפוטנציאלי, קטן ככל האפשר. היום היינו אומרים אנרגיה פוטנציאלית.",
        },
        {
          en: "Meanwhile the mathematics grew separately. In the 1770s [[person:joseph-louis-lagrange|Lagrange]] derived the attractions of many bodies from a single function, and in 1828 George Green called such a function a *potential function*. This became the [[term:electric-potential-term|electric potential]], which is potential energy per unit of charge. The two words are still easily mixed up.",
          he: "בינתיים המתמטיקה התפתחה בנפרד. בשנות ה־70 של המאה ה־18 [[person:joseph-louis-lagrange|לגראנז׳]] גזר את כוחות המשיכה של גופים רבים מפונקציה אחת, וב־1828 ג׳ורג׳ גרין קרא לפונקציה כזאת *פונקציית פוטנציאל*. מכאן צמח [[term:electric-potential-term|הפוטנציאל החשמלי]], שהוא אנרגיה פוטנציאלית ליחידת מטען. עד היום קל לבלבל בין שני המונחים.",
        },
        {
          en: "The Scottish engineer William Rankine proposed the phrase *potential energy* on 5 January 1853. It is often said that he took it from Aristotle, who set the potential against the actual. Rankine himself explained it more simply in 1867. He needed one adjective for energy of activity and one for energy of arrangement, and the “well-known pair” actual and potential seemed to fit. He does not name Aristotle, though the pair does come from that tradition. He also admits that he later found a near match in [[person:lazare-carnot|Lazare Carnot]]'s essay on machines, *force vive virtuelle*.",
          he: "המהנדס הסקוטי ויליאם רנקין הציע את הביטוי *potential energy* ב־5 בינואר 1853. לא פעם אומרים שלקח אותו מאריסטו, שהעמיד את מה שבכוח מול מה שבפועל. רנקין עצמו הסביר זאת בפשטות רבה יותר ב־1867. הוא היה צריך שם תואר אחד לאנרגיה של פעולה ואחד לאנרגיה של סידור, ו״הצמד הידוע״ בפועל ובכוח נראה לו מתאים. הוא לא מזכיר את אריסטו, אף שהצמד אכן בא מהמסורת הזאת. הוא גם מודה שמצא מאוחר יותר ביטוי דומה, *force vive virtuelle*, בחיבור על מכונות של [[person:lazare-carnot|לזאר קרנו]].",
        },
        {
          en: "He wrote this because the astronomer John Herschel had called the phrase unfortunate. If whatever goes missing is simply named potential energy, Herschel felt, then the conservation of energy becomes true by definition. Rankine replied that a definition proves nothing by itself. It has to be shown by experiment that real bodies fit it, and they do. His other term, *actual energy*, did not last: [[person:lord-kelvin|William Thomson]] and Peter Tait replaced it with *kinetic*.",
          he: "הוא כתב זאת משום שהאסטרונום ג׳ון הרשל קרא לביטוי לא מוצלח. אם כל מה שחסר מקבל פשוט את השם אנרגיה פוטנציאלית, סבר הרשל, שימור האנרגיה נעשה נכון מעצם ההגדרה. רנקין השיב שהגדרה לבדה לא מוכיחה דבר. צריך להראות בניסוי שגופים אמיתיים מתאימים לה, והם אכן מתאימים. המונח האחר שלו, *אנרגיה בפועל*, לא שרד: [[person:lord-kelvin|ויליאם תומסון]] ופיטר טייט החליפו אותו ב*קינטית*.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta U = -W",
      text: {
        en: "The definition. The potential energy changes by minus the work that the force itself does. When gravity pulls a stone down it does positive work, and the potential energy falls by that amount.",
        he: "ההגדרה. האנרגיה הפוטנציאלית משתנה במינוס העבודה שהכוח עצמו עושה. כשהכבידה מושכת אבן למטה היא עושה עבודה חיובית, והאנרגיה הפוטנציאלית יורדת באותה כמות.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
    {
      tex: "U = m g h",
      text: {
        en: "Near the ground, with h measured upwards from any level you choose. One kilogram gains 9.8 joules for each metre.",
        he: "קרוב לקרקע, כש־h נמדד כלפי מעלה מכל מפלס שתבחרו. קילוגרם אחד מקבל 9.8 ג׳ול על כל מטר.",
      },
    },
    {
      tex: "U = \\tfrac{1}{2}\\,k x^{2}",
      text: {
        en: "A spring of stiffness k, stretched or squeezed by x from its natural length. Twice the stretch stores four times the energy.",
        he: "קפיץ בקשיחות k, מתוח או מכווץ ב־x מהאורך הטבעי שלו. מתיחה כפולה אוגרת פי ארבעה אנרגיה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    },
    {
      tex: "U = -\\frac{G M m}{r}",
      text: {
        en: "Two bodies whose centres are a distance r apart, with the zero infinitely far away. Nearer together is lower, that is, more negative.",
        he: "שני גופים שמרכזיהם במרחק r זה מזה, כשהאפס במרחק אינסופי. קרוב יותר פירושו נמוך יותר, כלומר שלילי יותר.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    },
    {
      tex: "U = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{q_1 q_2}{r}",
      text: {
        en: "Two electric charges. Unlike charges give a negative energy, as gravity does. Like charges give a positive one, because it takes work to push them together.",
        he: "שני מטענים חשמליים. מטענים הפוכי סימן נותנים אנרגיה שלילית, כמו הכבידה. מטענים שווי סימן נותנים אנרגיה חיובית, כי נדרשת עבודה כדי לקרב ביניהם.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "F = -\\frac{dU}{dx}",
      text: {
        en: "From energy back to force: minus the slope of the curve. Adding a constant to U changes nothing here, which is why the zero is free.",
        he: "מהאנרגיה בחזרה אל הכוח: מינוס השיפוע של העקומה. הוספת קבוע ל־U לא משנה כאן דבר, ולכן האפס חופשי לבחירה.",
      },
    },
  ],
  table: {
    title: { en: "How much energy is stored in everyday things", he: "כמה אנרגיה אגורה בדברים יומיומיים" },
    intro: {
      en: "Energies that can be got out, in joules. The battery and the food are included for comparison: chemical stores are far denser than lifted weights. At low power an AA battery holds enough to lift its own 23 grams by about 60 km.",
      he: "אנרגיות שאפשר להפיק, בג׳ול. הסוללה והמזון מופיעים להשוואה: אגירה כימית צפופה בהרבה ממשקולות מורמות. בהספק נמוך יש בסוללת ⁦AA⁩ די אנרגיה כדי להרים את 23 הגרמים שלה עצמה לגובה של כ־⁦60 km⁩.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Energy", he: "אנרגיה" },
      { en: "Where the number comes from", he: "מאיפה המספר" },
    ],
    rows: [
      [
        { en: "Electron and proton, one atom's radius apart", he: "אלקטרון ופרוטון במרחק רדיוס אטומי אחד" },
        "−4.4 × 10⁻¹⁸ J",
        { en: "Minus the Hartree energy, NIST; zero when far apart", he: "מינוס אנרגיית הרטרי, ⁦NIST⁩; אפס במרחק רב" },
      ],
      [{ en: "A litre of water lifted by 1 m", he: "ליטר מים שהורם ב־⁦1 m⁩" }, "9.8 J", { en: "mgh", he: "⁦mgh⁩" }],
      [
        { en: "A compound bow at full draw", he: "קשת גלגלות במתיחה מלאה" },
        "74 J",
        { en: "Measured on one bow; its arrow flew off with 57 J", he: "נמדד בקשת אחת; החץ שלה יצא עם ⁦57 J⁩" },
      ],
      [
        { en: "A person of 70 kg, one floor up (3 m)", he: "אדם של ⁦70 kg⁩, קומה אחת למעלה (⁦3 m⁩)" },
        "2.1 × 10³ J",
        { en: "mgh", he: "⁦mgh⁩" },
      ],
      [
        { en: "One food calorie (1 kcal)", he: "קלוריה אחת של מזון (⁦1 kcal⁩)" },
        "4.2 × 10³ J",
        { en: "NIST conversion table", he: "טבלת ההמרות של ⁦NIST⁩" },
      ],
      [
        { en: "An AA alkaline battery", he: "סוללה אלקלית ⁦AA⁩" },
        { en: "Up to about 1.3 × 10⁴ J", he: "עד ⁦1.3 × 10⁴ J⁩ בערך" },
        { en: "Energizer data sheet, at very low power", he: "דף הנתונים של ⁦Energizer⁩, בהספק נמוך מאוד" },
      ],
      [
        { en: "One gram of fat", he: "גרם אחד של שומן" },
        { en: "About 3.8 × 10⁴ J", he: "בערך ⁦3.8 × 10⁴ J⁩" },
        { en: "9 kcal per gram, US Department of Agriculture", he: "⁦9 kcal⁩ לגרם, משרד החקלאות של ארצות הברית" },
      ],
      [
        { en: "1 kg taken from the ground to infinitely far away", he: "⁦1 kg⁩ מהקרקע אל מרחק אינסופי" },
        "6.3 × 10⁷ J",
        { en: "GM/R for the Earth, NASA", he: "⁦GM/R⁩ לכדור הארץ, ⁦NASA⁩" },
      ],
      [
        {
          en: "Upper lake of the Bath County pumped storage plant, Virginia",
          he: "האגם העליון בתחנת האגירה השאובה בת׳ קאונטי, וירג׳יניה",
        },
        { en: "About 1.0 × 10¹⁴ J", he: "בערך ⁦1.0 × 10¹⁴ J⁩" },
        {
          en: "mgh, from the volume and the levels in the 2026 licence notice",
          he: "⁦mgh⁩, לפי הנפח והמפלסים בהודעת הרישוי מ־2026",
        },
      ],
    ],
  },
  timeline: [
    {
      year: "1735",
      title: { en: "A strained spring can do work", he: "קפיץ דרוך יכול לבצע עבודה" },
      text: {
        en: "Johann Bernoulli describes living force as a capacity for doing work, which a strained spring keeps until there is something for it to act on.",
        he: "יוהאן ברנולי מתאר את הכוח החי כיכולת לבצע עבודה, שקפיץ דרוך שומר עליה עד שיש לו על מה לפעול.",
      },
    },
    {
      year: "1744",
      title: { en: "Vis potentialis", he: "Vis potentialis" },
      text: {
        en: "[[person:leonhard-euler|Euler]] publishes [[person:daniel-bernoulli|Daniel Bernoulli]]'s rule for a bent elastic strip: its *vis potentialis* is as small as it can be.",
        he: "[[person:leonhard-euler|אוילר]] מפרסם את הכלל של [[person:daniel-bernoulli|דניאל ברנולי]] לרצועה אלסטית מכופפת: *vis potentialis* שלה קטן ככל האפשר.",
      },
    },
    {
      year: "1777",
      title: { en: "One function for all the forces", he: "פונקציה אחת לכל הכוחות" },
      text: {
        en: "In a memoir on bodies that attract one another, [[person:joseph-louis-lagrange|Lagrange]] uses a single function of their positions, from which every force follows.",
        he: "בחיבור על גופים שמושכים זה את זה [[person:joseph-louis-lagrange|לגראנז׳]] משתמש בפונקציה אחת של מקומותיהם, שממנה נובעים כל הכוחות.",
      },
    },
    {
      year: "1828",
      title: { en: "Green's potential function", he: "פונקציית הפוטנציאל של גרין" },
      text: {
        en: "George Green, a miller in Nottingham, gives the function its name in an essay on electricity and magnetism. It has 51 subscribers and is hardly noticed until Thomson finds a copy in 1845.",
        he: "ג׳ורג׳ גרין, טוחן מנוטינגהאם, נותן לפונקציה את שמה במסה על חשמל ומגנטיות. יש לה 51 מנויים, וכמעט איש לא מבחין בה עד שתומסון מוצא עותק ב־1845.",
      },
    },
    {
      year: "1840",
      title: { en: "Gauss: the potential", he: "גאוס: הפוטנציאל" },
      text: {
        en: "[[person:carl-friedrich-gauss|Gauss]], who does not seem to know of Green, calls the function simply *the potential* of the masses.",
        he: "[[person:carl-friedrich-gauss|גאוס]], שכנראה לא מכיר את גרין, קורא לפונקציה פשוט *הפוטנציאל* של המסות.",
      },
    },
    {
      year: "1853",
      title: { en: "Rankine says potential energy", he: "רנקין אומר אנרגיה פוטנציאלית" },
      text: {
        en: "On 5 January William Rankine reads a paper to the Philosophical Society of Glasgow that divides all energy into actual and potential. [[person:lord-kelvin|William Thomson]] adopts the terms at once.",
        he: "ב־5 בינואר ויליאם רנקין מציג בפני החברה הפילוסופית של גלזגו מאמר שמחלק את כל האנרגיה לאנרגיה בפועל ולאנרגיה פוטנציאלית. [[person:lord-kelvin|ויליאם תומסון]] מאמץ את המונחים מיד.",
      },
    },
    {
      year: "1893",
      title: { en: "Energy in the gravitational field", he: "אנרגיה בשדה הכבידה" },
      text: {
        en: "[[person:oliver-heaviside|Oliver Heaviside]] works out how gravitational energy would be spread through space, by analogy with electricity.",
        he: "[[person:oliver-heaviside|אוליבר הביסייד]] מחשב איך אנרגיית הכבידה הייתה פרושה במרחב, בהשוואה לחשמל.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is potential energy in simple words?", he: "מהי אנרגיה פוטנציאלית במילים פשוטות?" },
      answer: {
        en: "Stored energy that comes from how things are placed. Lift, stretch or squeeze something and you put energy in. Let go, and you can get it back as motion.",
        he: "אנרגיה אגורה שנובעת מהאופן שבו דברים מסודרים. כשמרימים, מותחים או מכווצים משהו, מכניסים אנרגיה. כשמשחררים, אפשר לקבל אותה בחזרה כתנועה.",
      },
    },
    {
      question: { en: "What are the types of potential energy?", he: "אילו סוגים של אנרגיה פוטנציאלית יש?" },
      answer: {
        en: "Gravitational (a lifted weight, water behind a dam), elastic (a spring, a bow) and electric (charges held apart, a charged capacitor). Chemical and nuclear energy are often listed too. They come from the electric and nuclear forces inside molecules and nuclei.",
        he: "כבידתית (משקולת מורמת, מים מאחורי סכר), אלסטית (קפיץ, קשת) וחשמלית (מטענים שמחזיקים בנפרד, קבל טעון). לא פעם מוסיפים גם אנרגיה כימית וגרעינית. מקורן בכוחות החשמליים והגרעיניים שבתוך מולקולות וגרעינים.",
      },
    },
    {
      question: { en: "Can potential energy be negative?", he: "האם אנרגיה פוטנציאלית יכולה להיות שלילית?" },
      answer: {
        en: "Yes. Negative only means lower than the place you called zero. For satellites the zero is usually infinitely far away, so their potential energy is always negative. Kinetic energy, in contrast, is never below zero.",
        he: "כן. שלילית פירושה רק נמוכה מהמקום שבחרתם לקרוא לו אפס. בלוויינים האפס הוא בדרך כלל במרחק אינסופי, ולכן האנרגיה הפוטנציאלית שלהם תמיד שלילית. אנרגיה קינטית, לעומת זאת, אף פעם לא קטנה מאפס.",
      },
    },
    {
      question: {
        en: "Does an object have potential energy on its own?",
        he: "האם לגוף לבדו יש אנרגיה פוטנציאלית?",
      },
      answer: {
        en: "Strictly no. A lifted book shares it with the Earth, because it depends on the distance between them. It is usually credited to the book because the Earth is so heavy that it hardly moves.",
        he: "למען הדיוק, לא. ספר מורם חולק אותה עם כדור הארץ, כי היא תלויה במרחק ביניהם. בדרך כלל מייחסים אותה לספר, כי כדור הארץ כבד כל כך שהוא כמעט לא זז.",
      },
    },
    {
      question: {
        en: "What happens to potential energy when something falls?",
        he: "מה קורה לאנרגיה הפוטנציאלית כשמשהו נופל?",
      },
      answer: {
        en: "It turns into [[term:kinetic-energy|kinetic energy]], joule for joule if air drag is small. With drag, part of it warms the air instead. The [[term:conservation-of-energy|conservation of energy]] keeps the total the same.",
        he: "היא הופכת ל[[term:kinetic-energy|אנרגיה קינטית]], ג׳ול תמורת ג׳ול אם גרר האוויר קטן. כשיש גרר, חלק ממנה מחמם את האוויר. [[term:conservation-of-energy|שימור האנרגיה]] שומר על הסכום.",
      },
    },
  ],
  related: [
    "kinetic-energy",
    "conservation-of-energy",
    "work",
    "potential-well",
    "gravitational-field",
    "electric-potential-term",
    "restoring-force",
    "escape-velocity",
  ],
  links: [
    {
      url: "https://archive.org/details/miscellaneoussc00taitgoog",
      label: {
        en: "Rankine's papers of 1853 and 1867: the law of the transformation of energy (p. 203) and the phrase “potential energy” (p. 229)",
        he: "המאמרים של רנקין מ־1853 ומ־1867: חוק המרת האנרגיה (עמ׳ 203) והביטוי ״אנרגיה פוטנציאלית״ (עמ׳ 229)",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Rankine.pdf",
      label: { en: "William Rankine and his science of energetics", he: "ויליאם רנקין ומדע האנרגטיקה שלו" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://energy-philosophy.ac.uk/actual-and-virtual-energy-from-aristotle-to-rankine-and-back-again/",
      label: {
        en: "Actual and virtual energy, from Aristotle to Rankine",
        he: "אנרגיה בפועל ואנרגיה בכוח, מאריסטו עד רנקין",
      },
      publisher: "Energy Philosophy",
    },
    {
      url: "https://ajsonline.org/article/63192.pdf",
      label: {
        en: "“Potential” a Bernoullian term (George F. Becker, 1893), with the Bernoullis, Lagrange, Green and Gauss",
        he: "״פוטנציאל״, מונח של ברנולי (ג׳ורג׳ בקר, 1893), עם בני ברנולי, לגראנז׳, גרין וגאוס",
      },
      publisher: "American Journal of Science",
    },
    {
      url: "https://arxiv.org/abs/0807.0088",
      label: { en: "George Green's essay of 1828", he: "המסה של ג׳ורג׳ גרין מ־1828" },
      publisher: "arXiv",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Green/",
      label: {
        en: "George Green and how his essay was rediscovered",
        he: "ג׳ורג׳ גרין, ואיך התגלתה מחדש המסה שלו",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://publikationen.bibliothek.kit.edu/1000184255/164647237",
      label: {
        en: "Where does gravitational potential energy reside? (Friedrich Herrmann and Michael Pohlig, 2025)",
        he: "היכן נמצאת האנרגיה הפוטנציאלית הכבידתית? (פרידריך הרמן ומיכאל פוליג, 2025)",
      },
      publisher: "Karlsruhe Institute of Technology",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system",
      label: {
        en: "Potential energy of a system, and the choice of zero",
        he: "אנרגיה פוטנציאלית של מערכת, ובחירת האפס",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability",
      label: {
        en: "Potential energy diagrams, turning points and stability",
        he: "דיאגרמות של אנרגיה פוטנציאלית, נקודות מפנה ויציבות",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/8-2-conservative-and-non-conservative-forces",
      label: { en: "Conservative and non-conservative forces", he: "כוחות משמרים וכוחות לא משמרים" },
      publisher: "OpenStax",
    },
    {
      url: "https://arxiv.org/abs/1511.02250",
      label: {
        en: "The energy of a drawn bow, measured (H. O. Meyer)",
        he: "האנרגיה של קשת מתוחה, מדידה (ה׳ או׳ מאייר)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://public-inspection.federalregister.gov/2026-01077.pdf",
      label: {
        en: "Bath County Pumped Storage Project: reservoir volume and levels",
        he: "תחנת האגירה השאובה בת׳ קאונטי: נפח המאגר ומפלסיו",
      },
      publisher: "Federal Register",
    },
    {
      url: "https://courses.egr.uh.edu/ECE/ECE2100/Archive/Spring%202024%20Honors/E91.pdf",
      label: {
        en: "Data sheet of an AA alkaline battery (Energizer E91)",
        he: "דף נתונים של סוללה אלקלית ⁦AA⁩ (⁦Energizer E91⁩)",
      },
      publisher: "University of Houston",
    },
    {
      url: "https://agresearchmag.ars.usda.gov/2013/sep/calories",
      label: { en: "How the calories in food are counted", he: "איך סופרים את הקלוריות במזון" },
      publisher: "US Department of Agriculture",
    },
    {
      url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8",
      label: { en: "Conversion factors for units of energy", he: "מקדמי המרה ליחידות אנרגיה" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?hr",
      label: { en: "The Hartree energy", he: "אנרגיית הרטרי" },
      publisher: "NIST",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
      label: { en: "Earth fact sheet, with its mass and radius", he: "דף נתונים על כדור הארץ, עם המסה והרדיוס" },
      publisher: "NASA",
    },
  ],
};
