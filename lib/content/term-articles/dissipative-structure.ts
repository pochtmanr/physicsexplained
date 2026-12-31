import type { TermArticle } from "./types";

const LIFE = { branchSlug: "thermodynamics", topicSlug: "thermodynamics-meets-life" } as const;
const ENTROPY = { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" } as const;

export const dissipativeStructure: TermArticle = {
  seo: {
    title: { en: "Dissipative Structure: Order That Lives on a Flow of Energy", he: "מבנה דיסיפטיבי: סדר שחי על זרימה של אנרגיה" },
    description: { en: "A dissipative structure is a pattern that exists only while energy flows through it. Convection cells, chemical clocks, the threshold, and the second law.", he: "מבנה דיסיפטיבי הוא תבנית שקיימת רק כל עוד זורמת דרכה אנרגיה. תאי הסעה, שעונים כימיים, הסף שממנו הסדר מתחיל, ולמה החוק השני לא מופר." },
  },
  definition: [
    { en: "A dissipative structure is an ordered pattern that keeps itself up only as long as energy or matter flows through it. The cells of moving liquid in a pan heated from below are an example. So are the coloured waves in certain chemical mixtures, and a hurricane. Turn off the supply and the pattern goes.", he: "מבנה דיסיפטיבי הוא תבנית מסודרת שמחזיקה את עצמה רק כל עוד זורמים דרכה אנרגיה או חומר. התאים של נוזל נע בסיר שמחממים מלמטה הם דוגמה. כך גם הגלים הצבעוניים בתערובות כימיות מסוימות, והוריקן. הפסיקו את האספקה, והתבנית נעלמת." },
    { en: "This sets it apart from a crystal, which is also ordered but needs no supply. A crystal is at rest in [[term:thermal-equilibrium|equilibrium]] and can be put in a box and forgotten. A dissipative structure is far from equilibrium and always at work. *Dissipative* says that it uses up energy that could have done work and gives it off as heat.", he: "בזה הוא שונה מגביש, שגם הוא מסודר אבל לא צריך אספקה. גביש נמצא במנוחה, ב[[term:thermal-equilibrium|שיווי משקל]], ואפשר לשים אותו בקופסה ולשכוח ממנו. מבנה דיסיפטיבי רחוק משיווי משקל ותמיד פועל. המילה *דיסיפטיבי* אומרת שהוא מנצל אנרגיה שיכלה לעשות עבודה, ופולט אותה כחום." },
    { en: "The name comes from [[person:ilya-prigogine|Ilya Prigogine]], who introduced it in 1967 and received the Nobel Prize in Chemistry for 1977 for the theory.", he: "השם בא מ[[person:ilya-prigogine|איליה פריגוז׳ין]], שהציג אותו ב־1967 וקיבל על התאוריה את פרס נובל לכימיה לשנת 1977." },
    {
      scene: "DishPatternScene",
      caption: { en: "A pattern grows in an even mixture, and dies when the supply stops. The dish holds a model chemical reaction that is fed from outside. The graph shows how uneven it is. Change the supply, or cut it off.", he: "תבנית צומחת בתערובת אחידה, ומתה כשהאספקה נפסקת. בצלחת יש תגובה כימית של מודל, שמוזנת מבחוץ. הגרף מראה עד כמה היא לא אחידה. שנו את האספקה, או נתקו אותה." },
    },
  ],
  sections: [
    {
      title: { en: "How order can grow by itself", he: "איך סדר יכול לצמוח מעצמו" },
      blocks: [
        { en: "The [[term:second-law-of-thermodynamics|second law]] says that the [[term:entropy|entropy]] of an isolated system does not fall. A pattern has less entropy than the even mixture it came from. There is no conflict, because the system is not isolated. It takes in energy in a useful form and gives it off in a less useful one, and entropy goes out with it. The surroundings gain more than the system loses.", he: "[[term:second-law-of-thermodynamics|החוק השני]] אומר שה[[term:entropy|אנטרופיה]] של מערכת מבודדת לא יורדת. לתבנית יש פחות אנטרופיה מאשר לתערובת האחידה שממנה באה. אין כאן סתירה, כי המערכת לא מבודדת. היא קולטת אנרגיה בצורה שימושית ופולטת אותה בצורה שימושית פחות, והאנטרופיה יוצאת איתה. הסביבה מרוויחה יותר ממה שהמערכת מפסידה." },
        { en: "A flow is needed but it is not enough. A metal rod with one hot end and one cold end carries heat for ever, and no pattern appears in it. Two more things are required. The system must be driven beyond a certain *threshold*. And something in it must reinforce itself, so that a small chance difference grows and does not fade.", he: "זרימה נחוצה, אבל היא לא מספיקה. מוט מתכת שקצה אחד שלו חם והאחר קר מוליך חום לנצח, ושום תבנית לא מופיעה בו. דרושים עוד שני דברים. את המערכת צריך לדחוף אל מעבר ל*סף* מסוים. ומשהו בה צריך לחזק את עצמו, כדי שהבדל קטן ומקרי יגדל ולא ידעך." },
        { en: "In a heated layer of liquid it is warm liquid that rises and draws up more warm liquid behind it. In a chemical mixture it is a substance that helps to make more of itself. The system does not need a plan. Which way a given cell turns, or where a given spot sits, is decided by chance. The size of the cells and spots is not: it follows from the laws of the flow.", he: "בשכבה מחוממת של נוזל, נוזל חם עולה ומושך אחריו עוד נוזל חם. בתערובת כימית זה חומר שעוזר לייצר עוד מעצמו. המערכת לא צריכה תוכנית. לאיזה כיוון יסתובב תא מסוים, או איפה יישב כתם מסוים, קובע המקרה. את הגודל של התאים והכתמים המקרה לא קובע: הוא נובע מחוקי הזרימה." },
      ],
    },
    {
      title: { en: "Patterns in time: the chemical clock", he: "תבניות בזמן: השעון הכימי" },
      blocks: [
        { en: "Order can also be a rhythm. In some reactions the amounts of two substances rise and fall in turn, minute after minute, and the colour of the liquid with them. Billions of billions of molecules keep time without anyone giving the beat.", he: "סדר יכול להיות גם קצב. בתגובות מסוימות הכמויות של שני חומרים עולות ויורדות לסירוגין, דקה אחרי דקה, ואיתן הצבע של הנוזל. מיליארדי מיליארדים של מולקולות שומרות על הקצב בלי שאיש מכתיב אותו." },
        { en: "When Boris Belousov found such a reaction in 1950, editors did not believe it. Reactions were supposed to run straight to equilibrium. The mixture does run down in the end. The swings are in the substances formed on the way, while the useful energy of the whole falls steadily. In a closed flask they stop when the raw materials are used up. With a steady supply they can go on for ever.", he: "כשבוריס בלוסוב מצא תגובה כזאת ב־1950, העורכים לא האמינו לה. תגובות היו אמורות לרוץ ישר לשיווי משקל. בסוף התערובת אכן דועכת. מתנודדים רק החומרים שנוצרים בדרך, בזמן שהאנרגיה השימושית של הכול יורדת בהתמדה. בכלי סגור התנודות נפסקות כשחומרי הגלם נגמרים. עם אספקה קבועה הן יכולות להימשך לנצח." },
        {
          scene: "FlaskClockScene",
          caption: { en: "A chemical clock swings in the same loop wherever it starts. Two substances in a stirred flask are shown against time and against each other. Raise the supply above its threshold, then disturb the flask and see whether it returns.", he: "שעון כימי מתנודד באותה לולאה, לא משנה מאיפה הוא מתחיל. שני חומרים בכלי שמערבבים מוצגים לאורך הזמן, וזה מול זה. העלו את האספקה מעל הסף, הפריעו לכלי ובדקו אם הוא חוזר." },
        },
        { en: "The loop in the figure has a property that a pendulum lacks. Push a frictionless pendulum and it swings wider from then on. Disturb the chemical clock and it returns to the same swing. Its rhythm is set by the reaction and the supply, not by its past.", he: "ללולאה שבאיור יש תכונה שאין למטוטלת. דחפו מטוטלת בלי חיכוך, ומאותו רגע היא תתנדנד רחב יותר. הפריעו לשעון הכימי, והוא חוזר לאותה תנודה. את הקצב שלו קובעות התגובה והאספקה, ולא העבר שלו." },
      ],
    },
    {
      title: { en: "Near equilibrium and far from it", he: "קרוב לשיווי משקל ורחוק ממנו" },
      blocks: [
        { en: "Close to equilibrium things are simple. Flows are proportional to what drives them, small disturbances die out, and Prigogine proved in 1945 that the steady state is then the one that produces the least entropy. No patterns form there.", he: "קרוב לשיווי משקל הדברים פשוטים. הזרימות יחסיות למה שמניע אותן, הפרעות קטנות דועכות, ופריגוז׳ין הוכיח ב־1945 שהמצב העמיד הוא אז זה שמייצר הכי מעט אנטרופיה. שום תבנית לא נוצרת שם." },
        { en: "This is often quoted the wrong way round, as if dissipative structures made as little entropy as possible. The theorem holds only near equilibrium, where there are no such structures. Far from it no general rule of this kind is known. A layer of water 5 mm deep begins to turn over at a difference of 0.97 K. At 2 K the rolls carry 1.75 times the heat that still water would, and so they produce *more* entropy.", he: "לעיתים קרובות מצטטים את זה הפוך, כאילו מבנים דיסיפטיביים מייצרים כמה שפחות אנטרופיה. המשפט תקף רק קרוב לשיווי משקל, ושם אין מבנים כאלה. רחוק ממנו לא ידוע שום חוק כללי מהסוג הזה. שכבת מים בעומק ⁦5 mm⁩ מתחילה להתהפך בהפרש של ⁦0.97 K⁩. ב־⁦2 K⁩ הגלילים נושאים פי 1.75 חום ממה שהיו מעבירים מים עומדים, ולכן הם מייצרים *יותר* אנטרופיה." },
      ],
    },
    {
      title: { en: "Examples, and living things", he: "דוגמאות, ודברים חיים" },
      blocks: [
        { en: "Convection is the classic case. The page [[/thermodynamics/thermodynamics-meets-life|Thermodynamics meets life]] has a figure of the cells and of their threshold, and [[term:convection|convection]] explains the flow. The cells that Henri Bénard saw in thin open layers in 1900 were later found to be driven mainly by surface tension. The rolls between two plates are the ones driven by buoyancy.", he: "הסעה היא המקרה הקלאסי. בעמוד [[/thermodynamics/thermodynamics-meets-life|תרמודינמיקה פוגשת חיים]] יש איור של התאים ושל הסף שלהם, והמאמר על [[term:convection|הסעת חום]] מסביר את הזרימה. התאים שאנרי בנאר ראה בשכבות דקות ופתוחות ב־1900 מונעים, כפי שהתברר אחר כך, בעיקר במתח הפנים. הגלילים שבין שני לוחות הם אלה שהציפה מניעה." },
        { en: "Patterns that stand still were predicted by Alan Turing in 1952. He showed that two substances that react and spread at different speeds can part into spots or stripes. The first clear one in the laboratory was reported in 1990, in a gel fed with chemicals from outside. Its spots were 0.2 mm apart.", he: "תבניות שעומדות במקום חזה אלן טיורינג ב־1952. הוא הראה ששני חומרים שמגיבים ומתפשטים במהירויות שונות יכולים להיפרד לכתמים או לפסים. על התבנית הברורה הראשונה במעבדה דיווחו ב־1990, בג׳ל שהזינו בכימיקלים מבחוץ. המרחק בין הכתמים שלה היה ⁦0.2 mm⁩." },
        { en: "A living cell fits the description. It is highly ordered, it takes in food or light and gives off heat, and it falls apart when the supply ends. But the term explains only what makes such order possible. It does not explain heredity, or how a cell uses its stored information, and a flame that feeds itself is not alive.", he: "תא חי מתאים לתיאור. הוא מסודר מאוד, קולט מזון או אור ופולט חום, ומתפרק כשהאספקה נגמרת. אבל המושג מסביר רק מה מאפשר סדר כזה. הוא לא מסביר תורשה, או איך תא משתמש במידע ששמור בו, ולהבה שמזינה את עצמה איננה חיה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{dS}{dt} = \\frac{d_iS}{dt} + \\frac{d_eS}{dt},\\qquad \\frac{d_iS}{dt} \\ge 0",
      text: { en: "Entropy of an open system. The first part is produced inside and is never negative. The second is exchanged with the surroundings and can be negative. A steady structure needs d_eS/dt = −d_iS/dt.", he: "האנטרופיה של מערכת פתוחה. החלק הראשון נוצר בפנים ואף פעם לא שלילי. השני מוחלף עם הסביבה ויכול להיות שלילי. מבנה עמיד צריך ⁦d_eS/dt = −d_iS/dt⁩." },
      topic: LIFE,
    },
    {
      tex: "B_c = \\left(1 + A\\sqrt{\\frac{D_X}{D_Y}}\\right)^2",
      text: { en: "Threshold of supply for a pattern in the model of the first figure. A and B are the raw materials, D_X and D_Y say how fast the two substances spread. If the first spreads much more slowly than the second, the threshold is low.", he: "סף האספקה לתבנית במודל של האיור הראשון. A ו־B הם חומרי הגלם, ו־⁦D_X⁩ ו־⁦D_Y⁩ אומרים כמה מהר שני החומרים מתפשטים. אם הראשון מתפשט הרבה יותר לאט מהשני, הסף נמוך." },
    },
    {
      tex: "B_c = 1 + A^2",
      text: { en: "Threshold of supply for the swings in the stirred flask, where nothing has to spread.", he: "סף האספקה לתנודות בכלי שמערבבים, שבו שום דבר לא צריך להתפשט." },
    },
    {
      tex: "\\mathrm{Ra} = \\frac{g\\,\\alpha\\,\\Delta T\\,d^3}{\\nu\\,\\kappa}",
      text: { en: "The Rayleigh number of a layer of thickness d heated from below. α is the thermal expansion, ν the viscosity and κ the diffusivity of heat. Between two solid plates the liquid begins to turn over at 1708.", he: "מספר ריילי של שכבה בעובי d שמחממים מלמטה. α היא ההתפשטות התרמית, ν הצמיגות ו־κ הדיפוזיביות של החום. בין שני לוחות מוצקים הנוזל מתחיל להתהפך ב־1708." },
      topic: LIFE,
    },
  ],
  table: {
    title: { en: "Dissipative structures and what feeds them", he: "מבנים דיסיפטיביים ומה שמזין אותם" },
    intro: { en: "In every case the pattern goes when the supply in the second column ends.", he: "בכל המקרים התבנית נעלמת כשהאספקה שבעמודה השנייה נגמרת." },
    header: [{ en: "Structure", he: "מבנה" }, { en: "Supply", he: "אספקה" }, { en: "Pattern", he: "תבנית" }, { en: "Size or rhythm", he: "גודל או קצב" }],
    rows: [
      [{ en: "Convection rolls between plates", he: "גלילי הסעה בין לוחות" }, { en: "Heat from below", he: "חום מלמטה" }, { en: "Turning rolls", he: "גלילים מסתובבים" }, { en: "About the thickness of the layer", he: "בערך עובי השכבה" }],
      [{ en: "Cloud streets", he: "רחובות עננים" }, { en: "Warm ground, wind", he: "קרקע חמה, רוח" }, { en: "Parallel rolls of air with rows of clouds", he: "גלילי אוויר מקבילים עם שורות של עננים" }, { en: "1–2 km deep, a few times that apart", he: "עומק של ⁦1–2 km⁩, ומרחק של פי כמה מזה ביניהם" }],
      [{ en: "Chemical waves", he: "גלים כימיים" }, { en: "Chemicals in the dish", he: "הכימיקלים שבצלחת" }, { en: "Rings and spirals that travel", he: "טבעות וספירלות נעות" }, { en: "Minutes from wave to wave", he: "דקות מגל לגל" }],
      [{ en: "Turing patterns in a gel", he: "תבניות טיורינג בג׳ל" }, { en: "Fresh chemicals from outside", he: "כימיקלים טריים מבחוץ" }, { en: "Spots or stripes that stand still", he: "כתמים או פסים שעומדים במקום" }, { en: "0.2 mm apart", he: "מרחק של ⁦0.2 mm⁩ ביניהם" }],
      [{ en: "Hurricane", he: "הוריקן" }, { en: "Heat and vapour from a warm sea", he: "חום ואדי מים מאוקיינוס חמים" }, { en: "One great vortex", he: "מערבולת אחת גדולה" }, { en: "Hundreds of kilometres", he: "מאות קילומטרים" }],
      [{ en: "Laser", he: "לייזר" }, { en: "Light or current that excites its atoms", he: "אור או זרם שמעוררים את האטומים שלו" }, { en: "Light waves in step", he: "גלי אור באותו קצב" }, { en: "Starts at a sharp threshold", he: "מתחיל בסף חד" }],
      [{ en: "Living cell", he: "תא חי" }, { en: "Food or sunlight", he: "מזון או אור שמש" }, { en: "Membranes, molecules, cycles of reactions", he: "קרומים, מולקולות, מחזורים של תגובות" }, { en: "A few thousandths of a millimetre", he: "כמה אלפיות המילימטר" }],
    ],
  },
  timeline: [
    {
      year: "1900",
      title: { en: "Cells in a heated layer", he: "תאים בשכבה מחוממת" },
      text: { en: "Henri Bénard studies the regular cells that form in a thin layer of liquid heated from below.", he: "אנרי בנאר חוקר את התאים הסדירים שנוצרים בשכבה דקה של נוזל שמחממים מלמטה." },
    },
    {
      year: "1916",
      title: { en: "The threshold", he: "הסף" },
      text: { en: "Lord Rayleigh works out when a heated layer must begin to turn over.", he: "לורד ריילי מחשב מתי שכבה מחוממת חייבת להתחיל להתהפך." },
    },
    {
      year: "1945",
      title: { en: "Near equilibrium", he: "קרוב לשיווי משקל" },
      text: { en: "Prigogine proves his theorem of least entropy production for steady states close to equilibrium.", he: "פריגוז׳ין מוכיח את המשפט שלו על ייצור האנטרופיה הקטן ביותר, למצבים עמידים קרוב לשיווי משקל." },
    },
    {
      year: "1950",
      title: { en: "A reaction that swings", he: "תגובה מתנודדת" },
      text: { en: "Belousov sees a mixture change colour back and forth. A journal rejects his paper of 1951. Anatol Zhabotinsky takes up the work in 1961.", he: "בלוסוב רואה תערובת שמשנה את צבעה הלוך ושוב. כתב עת דוחה את המאמר שלו מ־1951. אנטול ז׳בוטינסקי ממשיך את העבודה ב־1961." },
    },
    {
      year: "1952",
      title: { en: "Turing’s patterns", he: "התבניות של טיורינג" },
      text: { en: "Alan Turing shows how reaction and diffusion can turn an even mixture into a pattern.", he: "אלן טיורינג מראה איך תגובה ודיפוזיה יכולות להפוך תערובת אחידה לתבנית." },
    },
    {
      year: "1967",
      title: { en: "A name", he: "שם" },
      text: { en: "Prigogine introduces the term in “Structure, dissipation and life”, a paper for a conference in Versailles. The conference volume follows in 1969.", he: "פריגוז׳ין מציג את המונח ב״מבנה, דיסיפציה וחיים״, מאמר לכנס בוורסאי. ספר הכנס יוצא ב־1969." },
    },
    {
      year: "1968",
      title: { en: "A model from Brussels", he: "מודל מבריסל" },
      text: { en: "Prigogine and René Lefever publish a simple reaction with a threshold. In 1973 it is given the name Brusselator.", he: "פריגוז׳ין ורנה לפבר מפרסמים תגובה פשוטה עם סף. ב־1973 היא מקבלת את השם בריסלטור." },
    },
    {
      year: "1977",
      title: { en: "The Nobel Prize", he: "פרס נובל" },
      text: { en: "Prigogine receives the prize in chemistry, in particular for the theory of dissipative structures.", he: "פריגוז׳ין מקבל את הפרס בכימיה, במיוחד על תאוריית המבנים הדיסיפטיביים." },
    },
    {
      year: "1990",
      title: { en: "A standing pattern", he: "תבנית עומדת" },
      text: { en: "V. Castets, P. De Kepper and their colleagues in Bordeaux publish a Turing pattern seen in a gel.", he: "ו. קסטס, פ. דה קפר ועמיתיהם בבורדו מפרסמים תבנית טיורינג שנראתה בג׳ל." },
    },
  ],
  questions: [
    {
      question: { en: "What is a dissipative structure, in simple words?", he: "מהו מבנה דיסיפטיבי, במילים פשוטות?" },
      answer: { en: "A pattern that lives on a flow. Like a whirlpool above a drain it keeps its shape while its material is replaced all the time. Stop the flow and it is gone.", he: "תבנית שחיה על זרימה. כמו מערבולת מעל פתח ניקוז, היא שומרת על צורתה בזמן שהחומר שלה מתחלף כל הזמן. עצרו את הזרימה, והיא נעלמת." },
    },
    {
      question: { en: "Do dissipative structures violate the second law?", he: "האם מבנים דיסיפטיביים מפרים את החוק השני?" },
      answer: { en: "No. They are open systems. Their own entropy can stay low because they pass entropy on to the surroundings. System and surroundings together always gain entropy.", he: "לא. הם מערכות פתוחות. האנטרופיה שלהם יכולה להישאר נמוכה כי הם מעבירים אנטרופיה לסביבה. האנטרופיה של המערכת והסביבה יחד תמיד גדלה." },
    },
    {
      question: { en: "What is the difference between a crystal and a dissipative structure?", he: "מה ההבדל בין גביש למבנה דיסיפטיבי?" },
      answer: { en: "A crystal is ordered at equilibrium and needs nothing to last. Its spacing is that of atoms. A dissipative structure is ordered only while it is driven, and its spacing is usually many times larger than a molecule.", he: "גביש מסודר בשיווי משקל ולא צריך דבר כדי להתקיים. המרווחים בו הם מרווחים של אטומים. מבנה דיסיפטיבי מסודר רק כל עוד מניעים אותו, והמרווחים בו גדולים בדרך כלל פי כמה וכמה ממולקולה." },
    },
    {
      question: { en: "Are living things dissipative structures?", he: "האם יצורים חיים הם מבנים דיסיפטיביים?" },
      answer: { en: "They meet the description, since they are ordered and live on a flow of energy. The term says why such order does not break the laws of physics. It does not by itself explain how life began or how it evolves.", he: "הם מתאימים לתיאור, כי הם מסודרים וחיים על זרימה של אנרגיה. המושג אומר למה סדר כזה לא מפר את חוקי הפיזיקה. הוא לא מסביר בעצמו איך החיים התחילו או איך הם מתפתחים." },
    },
    {
      question: { en: "Do dissipative structures produce the least entropy?", he: "האם מבנים דיסיפטיביים מייצרים את האנטרופיה הקטנה ביותר?" },
      answer: { en: "No. Prigogine’s theorem of least entropy production holds only for steady states near equilibrium. Dissipative structures appear far from it, and heat convection, for one, produces more entropy than plain conduction would.", he: "לא. המשפט של פריגוז׳ין על ייצור האנטרופיה הקטן ביותר תקף רק למצבים עמידים קרוב לשיווי משקל. מבנים דיסיפטיביים מופיעים רחוק ממנו, והסעת חום, למשל, מייצרת יותר אנטרופיה ממה שהולכה לבדה הייתה מייצרת." },
    },
  ],
  related: ["entropy", "second-law-of-thermodynamics", "convection", "thermal-equilibrium", "diffusion", "irreversible-process", "fluctuation", "phase-transition", "chaos"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Dissipative_system", label: { en: "Dissipative systems and structures", he: "מערכות ומבנים דיסיפטיביים, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://utc.ulb.be/ARTICLES/2003_Goldbeter_J_Biosci.pdf", label: { en: "Albert Goldbeter, Ilya Prigogine (1917–2003): how the concept was introduced", he: "אלבר גולדבטר, איליה פריגוז׳ין (1917–2003), באנגלית: איך הוצג המושג" }, publisher: "Journal of Biosciences" },
    { url: "https://www.chem.fsu.edu/~steinbck/papers/chaos06a.pdf", label: { en: "Epstein, Pojman and Steinbock (2006): Belousov, the Brussels school and the Brusselator", he: "אפשטיין, פוימן וסטיינבוק (2006), באנגלית: בלוסוב, אסכולת בריסל והבריסלטור" }, publisher: "Chaos" },
    { url: "https://en.wikipedia.org/wiki/Prigogine%27s_theorem", label: { en: "The theorem of least entropy production and where it holds", he: "המשפט על ייצור האנטרופיה הקטן ביותר והיכן הוא תקף, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/abs/2501.16059", label: { en: "A recent paper on entropy production that dates the theorem to 1945", he: "מאמר חדש על ייצור אנטרופיה שמתארך את המשפט ל־1945, באנגלית" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Rayleigh%E2%80%93B%C3%A9nard_convection", label: { en: "Convection cells, the critical Rayleigh number and surface tension", he: "תאי הסעה, מספר ריילי הקריטי ומתח הפנים, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://nlpc.ulb.be/pdf/02.IntJBifChaos.pdf", label: { en: "Turing patterns in gels: the experiments and their 0.2 mm spacing", he: "תבניות טיורינג בג׳לים, באנגלית: הניסויים והמרווח של ⁦0.2 mm⁩" }, publisher: "International Journal of Bifurcation and Chaos" },
    { url: "https://en.wikipedia.org/wiki/Brusselator", label: { en: "The Brusselator: reactions, equations and threshold", he: "הבריסלטור, באנגלית: תגובות, משוואות וסף" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Belousov%E2%80%93Zhabotinsky_reaction", label: { en: "The Belousov–Zhabotinsky reaction", he: "התגובה של בלוסוב וז׳בוטינסקי, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Horizontal_convective_rolls", label: { en: "Cloud streets: rolls of air 1–2 km deep", he: "רחובות עננים, באנגלית: גלילי אוויר בעומק ⁦1–2 km⁩" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Turing_pattern", label: { en: "Turing patterns", he: "תבניות טיורינג, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Tropical_cyclone", label: { en: "Tropical cyclones: where their energy comes from and how large they are", he: "ציקלונים טרופיים, באנגלית: מאיפה באה האנרגיה שלהם וכמה הם גדולים" }, publisher: "Wikipedia" },
  ],
};
