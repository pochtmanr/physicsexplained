import type { TermArticle } from "./types";

export const isingModel: TermArticle = {
  seo: {
    title: { en: "Ising Model: Simple Definition, Energy Formula and Uses", he: "מודל איזינג: הסבר פשוט, נוסחת האנרגיה ושימושים" },
    description: { en: "The Ising model is a grid of spins that point up or down and prefer to agree with their neighbours. Its rule, a 16-spin example, and where it is used.", he: "מודל איזינג הוא סריג של ספינים שפונים למעלה או למטה ומעדיפים להסכים עם שכניהם. הכלל, דוגמה עם 16 ספינים, ואיפה משתמשים בו." },
  },
  definition: [
    { en: "The Ising model is a grid of small arrows, called [[term:spin|spins]], each of which can only point up or down. Two neighbours that point the same way have a lower energy than two that disagree. That is the whole model. It was invented to explain why iron is magnetic below a certain temperature and not above it.", he: "מודל איזינג הוא סריג של חצים קטנים, שנקראים [[term:spin|ספינים]], וכל אחד מהם יכול לפנות רק למעלה או למטה. לשני שכנים שפונים לאותו כיוון יש אנרגיה נמוכה יותר מאשר לשניים שלא מסכימים. זה כל המודל. הוא הומצא כדי להסביר למה הברזל מגנטי מתחת לטמפרטורה מסוימת, ומעליה לא." },
    { en: "Heat works against the agreement, because it lets spins point the wrong way now and then. On a flat grid the result is a sharp change. Below a [[term:critical-temperature|critical temperature]] most spins agree across the whole grid, and the model is a [[term:ferromagnet|ferromagnet]]. Above it they agree only in patches, and the average is zero.", he: "החום פועל נגד ההסכמה, כי הוא מאפשר לספינים לפנות מדי פעם לכיוון הלא נכון. בסריג שטוח התוצאה היא שינוי חד. מתחת ל[[term:critical-temperature|טמפרטורה קריטית]] רוב הספינים מסכימים ביניהם לרוחב הסריג כולו, והמודל הוא [[term:ferromagnet|פרומגנט]]. מעליה הם מסכימים רק באזורים, והממוצע הוא אפס." },
    {
      scene: "Ising2dScene",
      caption: { en: "A grid of 96 × 96 spins that turn over at random. Full cells are up and faint cells are down. In the cold large areas agree, and in the heat only small patches do. The graph follows the average of all spins, the magnetisation.", he: "סריג של ⁦96 × 96⁩ ספינים שמתהפכים באקראי. תאים מלאים פונים למעלה ותאים חיוורים למטה. בקור מסכימים ביניהם אזורים גדולים, ובחום רק אזורים קטנים. הגרף עוקב אחרי הממוצע של כל הספינים, המגנטיזציה." },
    },
    { en: "The model is much simpler than any real magnet. It leaves out how atoms move, how their spins turn and how far their forces reach. Yet it is one of the most studied models in physics, because it is simple enough to calculate and still shows a true [[term:phase-transition|phase transition]].", he: "המודל פשוט בהרבה מכל מגנט אמיתי. אין בו התנועה של האטומים, הסיבוב של הספינים והטווח של הכוחות. ובכל זאת הוא אחד המודלים הנחקרים ביותר בפיזיקה, כי הוא פשוט מספיק לחישוב, ועדיין מראה [[term:phase-transition|מעבר פאזה]] אמיתי." },
  ],
  sections: [
    {
      title: { en: "The rule, with sixteen spins", he: "הכלל, עם שישה עשר ספינים" },
      blocks: [
        { en: "Write $\\sigma = +1$ for up and $\\sigma = -1$ for down. The product of two neighbours is $+1$ if they agree and $-1$ if they do not. A pair that agrees gets the energy $-J$, and a pair that does not gets $+J$. The number $J$ is the *coupling*, the strength of the wish to agree.", he: "כתבו $\\sigma = +1$ ללמעלה ו־$\\sigma = -1$ ללמטה. המכפלה של שני שכנים היא $+1$ אם הם מסכימים ו־$-1$ אם לא. זוג שמסכים מקבל את האנרגיה $-J$, וזוג שלא מסכים מקבל $+J$. המספר $J$ הוא *הצימוד*, עוצמת הרצון להסכים." },
        { en: "On a grid of 4 by 4 with its edges joined there are 32 neighbouring pairs. With all spins up the energy is $-32\\,J$. Turn one over, and its four pairs change from $-J$ to $+J$. The energy rises by $8J$.", he: "בסריג של 4 על 4 שהקצוות שלו מחוברים יש 32 זוגות של שכנים. כשכל הספינים למעלה, האנרגיה היא $-32\\,J$. הפכו אחד מהם, וארבעת הזוגות שלו עוברים מ־$-J$ ל־$+J$. האנרגיה עולה ב־$8J$." },
        {
          scene: "TinyLatticeScene",
          caption: { en: "All 65,536 patterns of sixteen spins, sorted by energy. Turn single spins and see the energy of your pattern. The outlined bars count the patterns at each energy, and the filled bars show how often each energy occurs at the chosen temperature. Raise the temperature and watch the bars move from the few ordered patterns to the many mixed ones.", he: "כל 65,536 התבניות של שישה עשר ספינים, ממוינות לפי אנרגיה. הפכו ספינים בודדים וראו את האנרגיה של התבנית שלכם. העמודות הריקות סופרות את התבניות בכל אנרגיה, והמלאות מראות באיזו תדירות כל אנרגיה מופיעה בטמפרטורה שנבחרה. העלו את הטמפרטורה וראו איך העמודות עוברות מהתבניות המסודרות המעטות אל המעורבות הרבות." },
        },
        { en: "The figure shows the contest behind every phase transition. Low energies are favoured, because each pattern is weighed by its [[term:boltzmann-factor|Boltzmann factor]] $e^{-E/k_BT}$. But only two patterns have the lowest energy, and 20,524 have the energy zero. When it is cold the weight wins. When it is hot the number wins.", he: "האיור מראה את התחרות שמאחורי כל מעבר פאזה. לאנרגיות נמוכות יש יתרון, כי כל תבנית נשקלת לפי [[term:boltzmann-factor|גורם בולצמן]] שלה, $e^{-E/k_BT}$. אבל רק לשתי תבניות יש האנרגיה הנמוכה ביותר, ול־20,524 יש אנרגיה אפס. כשקר, המשקל מנצח. כשחם, המספר מנצח." },
        { en: "Sixteen spins change over gradually. The larger the grid, the narrower the range of temperature in which the balance tips. On a grid without end it tips at a single temperature.", he: "שישה עשר ספינים משתנים בהדרגה. ככל שהסריג גדול יותר, תחום הטמפרטורות שבו הכף נוטה לצד השני צר יותר. בסריג אינסופי זה קורה בטמפרטורה אחת." },
      ],
    },
    {
      title: { en: "Why the number of dimensions matters", he: "למה מספר הממדים חשוב" },
      blocks: [
        { en: "In a single row of spins the change never happens. To break the order, turn over everything beyond some point. That costs one disagreeing pair, $2J$, however long the row is. There are many places for the break, so heat always finds one. A row is ordered only at absolute zero.", he: "בשרשרת אחת של ספינים השינוי לא קורה אף פעם. כדי לשבור את הסדר, הפכו את כל מה שמעבר לנקודה כלשהי. זה עולה זוג אחד שלא מסכים, $2J$, ארוכה השרשרת ככל שתהיה. יש הרבה מקומות אפשריים לשבר, ולכן החום תמיד מוצא אחד. שרשרת מסודרת רק באפס המוחלט." },
        { en: "In a plane a patch of turned spins has a border that grows with the patch, and every step of the border costs $2J$. Large patches are too expensive as long as it is cold, and the order holds. On the square grid it fails at $k_BT_c = 2.269\\,J$. In space it holds up to $4.512\\,J$. The page on [[/thermodynamics/the-ising-model|the Ising model]] derives both the failure in the row and the exact temperature in the plane.", he: "במישור, לאזור של ספינים הפוכים יש שפה שגדלה יחד איתו, וכל צעד לאורך השפה עולה $2J$. כל עוד קר, אזורים גדולים יקרים מדי, והסדר מחזיק מעמד. בסריג הריבועי הוא נשבר ב־$k_BT_c = 2.269\\,J$. במרחב הוא מחזיק עד $4.512\\,J$. בעמוד על [[/thermodynamics/the-ising-model|מודל איזינג]] מוכיחים גם את הכישלון בשרשרת וגם את הטמפרטורה המדויקת במישור." },
        { en: "More neighbours help too, but the dimension counts for more than their number. A triangular grid in the plane and a cubic grid in space both give each spin six neighbours. The cubic one stays ordered to a higher temperature.", he: "גם יותר שכנים עוזרים, אבל הממד חשוב יותר ממספרם. סריג משולשים במישור וסריג קובי במרחב נותנים שניהם לכל ספין שישה שכנים. הקובי נשאר מסודר עד טמפרטורה גבוהה יותר." },
      ],
    },
    {
      title: { en: "What else it describes", he: "מה עוד הוא מתאר" },
      blocks: [
        { en: "Nothing in the rule mentions magnetism. Let up mean \"a molecule is here\" and down \"this place is empty\", and the model describes a gas that condenses into a liquid. Let the two values be two kinds of atom, and it describes an alloy whose atoms sort themselves into a pattern.", he: "שום דבר בכלל אינו מזכיר מגנטיות. אם למעלה פירושו ״יש כאן מולקולה״ ולמטה פירושו ״המקום הזה ריק״, המודל מתאר גז שמתעבה לנוזל. אם שני הערכים הם שני סוגי אטומים, הוא מתאר סגסוגת שהאטומים שלה מסתדרים בתבנית." },
        { en: "Close to the critical temperature the agreement becomes exact in one respect. The [[term:critical-exponent|exponent]] that says how the order fades is the same, 0.326, for the cubic Ising model and for the difference in density between a liquid and its vapour. This is [[term:universality|universality]]. Iron, for which the model was made, has a different exponent, because its spins can point in every direction.", he: "קרוב לטמפרטורה הקריטית ההתאמה נעשית מדויקת בעניין אחד. [[term:critical-exponent|המעריך]] שאומר איך הסדר דועך הוא אותו מעריך, 0.326, במודל איזינג הקובי ובהפרש הצפיפויות בין נוזל לאדים שלו. זוהי [[term:universality|אוניברסליות]]. לברזל, שבשבילו נבנה המודל, יש מעריך אחר, כי הספינים שלו יכולים לפנות לכל כיוון." },
        { en: "In 1982 John Hopfield gave every pair of units its own coupling and used the model as a memory: a network that recalls a whole pattern from a damaged one. The work brought him a share of the Nobel Prize in Physics in 2024.", he: "ב־1982 נתן ג׳ון הופפילד לכל זוג יחידות צימוד משלו, והשתמש במודל כזיכרון: רשת שנזכרת בתבנית שלמה מתוך תבנית פגומה. על העבודה הזאת קיבל חלק מפרס נובל לפיזיקה ב־2024." },
      ],
    },
    {
      title: { en: "A model with the wrong inventor's name", he: "מודל שלא נקרא על שם הממציא" },
      blocks: [
        { en: "[[person:wilhelm-lenz|Wilhelm Lenz]] proposed the model in 1920 and gave it to his student [[person:ernst-ising|Ernst Ising]] in Hamburg. Ising solved the row in his thesis of 1924 and found no magnet. He expected the same in space, which was a mistake. Rudolf Peierls argued in 1936 that a plane does become ordered. His paper was called *On Ising's Model of Ferromagnetism*, and the name stayed with the student.", he: "[[person:wilhelm-lenz|וילהלם לנץ]] הציע את המודל ב־1920 ונתן אותו לתלמידו [[person:ernst-ising|ארנסט איזינג]] בהמבורג. איזינג פתר את השרשרת בעבודת הדוקטור שלו מ־1924 ולא מצא מגנט. הוא ציפה לאותו דבר גם במרחב, וזו הייתה טעות. רודולף פיירלס טען ב־1936 שמישור כן נעשה מסודר. המאמר שלו נקרא *על מודל הפרומגנטיות של איזינג*, והשם נשאר אצל התלמיד." },
        { en: "[[person:lars-onsager|Lars Onsager]] solved the plane exactly in 1944. For the grid in space nobody has found an exact solution. What is known about it comes from computers, mostly by the [[term:monte-carlo-method|Monte Carlo method]].", he: "[[person:lars-onsager|לארס אונסאגר]] פתר את המישור במדויק ב־1944. לסריג במרחב איש לא מצא פתרון מדויק. מה שידוע עליו בא ממחשבים, בעיקר ב[[term:monte-carlo-method|שיטת מונטה קרלו]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "H = -J\\sum_{\\langle ij\\rangle}\\sigma_i\\sigma_j - h\\sum_i\\sigma_i",
      text: { en: "The energy. The first sum takes every neighbouring pair once. The second is the effect of an outside field h, which favours up.", he: "האנרגיה. הסכום הראשון עובר על כל זוג שכנים פעם אחת. השני הוא ההשפעה של שדה חיצוני h, שמעדיף את הכיוון למעלה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    },
    {
      tex: "m = \\frac{1}{N}\\sum_i\\sigma_i",
      text: { en: "The magnetisation, the average of all N spins. It is ±1 when all agree and 0 when up and down balance.", he: "המגנטיזציה, הממוצע של כל N הספינים. היא ⁦±1⁩ כשכולם מסכימים ו־0 כשלמעלה ולמטה מאוזנים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    },
    {
      tex: "k_BT_c = \\frac{2J}{\\ln(1+\\sqrt2)} \\approx 2.269\\,J",
      text: { en: "The critical temperature of the square grid.", he: "הטמפרטורה הקריטית של הסריג הריבועי." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    },
  ],
  table: {
    title: { en: "Critical temperature on different grids", he: "הטמפרטורה הקריטית בסריגים שונים" },
    intro: { en: "Spins that prefer to agree with their nearest neighbours, no outside field. The estimate assumes that every spin feels only the average of its neighbours.", he: "ספינים שמעדיפים להסכים עם השכנים הקרובים ביותר, בלי שדה חיצוני. האומדן מניח שכל ספין מרגיש רק את הממוצע של שכניו." },
    header: [{ en: "Grid", he: "סריג" }, { en: "Neighbours of a spin", he: "שכנים לכל ספין" }, { en: "Critical temperature (J/k_B)", he: "טמפרטורה קריטית (⁦J/k_B⁩)" }, { en: "Mean-field estimate (J/k_B)", he: "אומדן השדה הממוצע (⁦J/k_B⁩)" }],
    rows: [
      [{ en: "Row", he: "שרשרת" }, { en: "2", he: "2" }, { en: "0", he: "0" }, { en: "2", he: "2" }],
      [{ en: "Honeycomb, plane", he: "חלת דבש, במישור" }, { en: "3", he: "3" }, { en: "1.519", he: "1.519" }, { en: "3", he: "3" }],
      [{ en: "Square, plane", he: "ריבועי, במישור" }, { en: "4", he: "4" }, { en: "2.269", he: "2.269" }, { en: "4", he: "4" }],
      [{ en: "Triangular, plane", he: "משולשים, במישור" }, { en: "6", he: "6" }, { en: "3.641", he: "3.641" }, { en: "6", he: "6" }],
      [{ en: "Cubic, space", he: "קובי, במרחב" }, { en: "6", he: "6" }, { en: "4.512", he: "4.512" }, { en: "6", he: "6" }],
    ],
  },
  timeline: [
    { year: "1920", title: { en: "Lenz's idea", he: "הרעיון של לנץ" }, text: { en: "[[person:wilhelm-lenz|Wilhelm Lenz]] suggests that the atoms of a magnet can only point one way or the opposite way.", he: "[[person:wilhelm-lenz|וילהלם לנץ]] מציע שהאטומים של מגנט יכולים לפנות רק לכיוון אחד או לכיוון ההפוך." } },
    { year: "1924", title: { en: "The row is solved", he: "השרשרת נפתרת" }, text: { en: "[[person:ernst-ising|Ernst Ising]] shows in his thesis that a row of spins is never a magnet. His short paper follows in 1925.", he: "[[person:ernst-ising|ארנסט איזינג]] מראה בעבודת הדוקטור שלו ששרשרת של ספינים אף פעם אינה מגנט. המאמר הקצר שלו מופיע ב־1925." } },
    { year: "1936", title: { en: "The plane is ordered", he: "המישור מסודר" }, text: { en: "Rudolf Peierls argues that borders between patches are too costly in a plane at low temperature.", he: "רודולף פיירלס טוען שבמישור, בטמפרטורה נמוכה, הגבולות בין אזורים יקרים מדי." } },
    { year: "1941", title: { en: "The exact temperature", he: "הטמפרטורה המדויקת" }, text: { en: "Hendrik Kramers and Gregory Wannier find the critical temperature of the square grid.", he: "הנדריק קרמרס וגרגורי ונייה מוצאים את הטמפרטורה הקריטית של הסריג הריבועי." } },
    { year: "1944", title: { en: "Onsager's solution", he: "הפתרון של אונסאגר" }, text: { en: "[[person:lars-onsager|Lars Onsager]] calculates the free energy of the square grid exactly.", he: "[[person:lars-onsager|לארס אונסאגר]] מחשב במדויק את האנרגיה החופשית של הסריג הריבועי." } },
    { year: "1952", title: { en: "The magnetisation proved", he: "המגנטיזציה מוכחת" }, text: { en: "Chen Ning Yang publishes the first proof of the formula that Onsager had announced in 1948.", he: "צ׳ן נינג יאנג מפרסם את ההוכחה הראשונה לנוסחה שאונסאגר הודיע עליה ב־1948." } },
    { year: "2018", title: { en: "A billion spins", he: "מיליארד ספינים" }, text: { en: "A simulation of cubic grids with up to 1024 spins on a side fixes the critical temperature in space to about eight digits.", he: "הדמיה של סריגים קוביים שלאורך הצלע שלהם יש עד 1024 ספינים קובעת את הטמפרטורה הקריטית במרחב בדיוק של כשמונה ספרות." } },
  ],
  questions: [
    { question: { en: "What is the Ising model used for?", he: "למה משמש מודל איזינג?" }, answer: { en: "For everything in which many units choose between two states and influence their neighbours. It describes some magnets, condensing gases and alloys. It is also a standard test for new methods of calculation, and the starting point of models of memory.", he: "לכל דבר שבו הרבה יחידות בוחרות בין שני מצבים ומשפיעות על שכנותיהן. הוא מתאר חלק מהמגנטים, גזים שמתעבים וסגסוגות. הוא גם מבחן מקובל לשיטות חישוב חדשות, ונקודת המוצא של מודלים של זיכרון." } },
    { question: { en: "Is the Ising model a quantum model?", he: "האם מודל איזינג הוא מודל קוונטי?" }, answer: { en: "No. Its spins are plain numbers, +1 or −1, and the energy is an ordinary sum. Real [[term:spin|spin]] obeys quantum rules. The two-valued arrow is a caricature of it, good for magnets whose atoms prefer one axis.", he: "לא. הספינים שלו הם מספרים רגילים, ⁦+1⁩ או ⁦−1⁩, והאנרגיה היא סכום רגיל. [[term:spin|ספין]] אמיתי מציית לכללים קוונטיים. החץ בעל שני הערכים הוא קריקטורה שלו, טובה למגנטים שהאטומים שלהם מעדיפים ציר אחד." } },
    { question: { en: "Has the Ising model been solved?", he: "האם מודל איזינג נפתר?" }, answer: { en: "In one and two dimensions, yes, the second without an outside field. In three dimensions there is no accepted exact solution, only very precise numbers.", he: "בממד אחד ובשני ממדים כן, ובשניים רק בלי שדה חיצוני. בשלושה ממדים אין פתרון מדויק מוסכם, רק מספרים מדויקים מאוד." } },
    { question: { en: "How do you pronounce Ising?", he: "איך מבטאים Ising?" }, answer: { en: "The name is German and is said *EE-zing*. In English one often hears *EYE-zing*.", he: "השם גרמני, ונהגה *אִיזינג*, עם אִי בהתחלה. באנגלית שומעים לעיתים קרובות *אַייזינג*." } },
    { question: { en: "What does a negative J mean?", he: "מה פירושו של J שלילי?" }, answer: { en: "Then neighbours prefer to disagree. On a square grid the ordered state is a checkerboard. Such a magnet is called an antiferromagnet, and it has no magnetisation as a whole.", he: "אז השכנים מעדיפים לא להסכים. בסריג ריבועי המצב המסודר הוא לוח שחמט. מגנט כזה נקרא אנטי־פרומגנט, ואין לו מגנטיזציה כשלם." } },
  ],
  related: ["spin", "ferromagnet", "phase-transition", "critical-temperature", "monte-carlo-method", "order-parameter", "mean-field-theory", "universality", "boltzmann-factor"],
  links: [
    { url: "https://arxiv.org/abs/1706.01764", label: { en: "T. Ising, R. Folk, R. Kenna, B. Berche and Y. Holovatch, The fate of Ernst Ising and the fate of his model (2017)", he: "ת׳ איזינג, ר׳ פולק, ר׳ קנה, ב׳ ברש וי׳ הולובאץ׳, גורלו של ארנסט איזינג וגורלו של המודל שלו (2017)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/2203.13849", label: { en: "R. Folk, The survival of Ernst Ising and the struggle to solve his model (2022)", he: "ר׳ פולק, הישרדותו של ארנסט איזינג והמאבק לפתור את המודל שלו (2022)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1806.03558", label: { en: "A. M. Ferrenberg, J. Xu and D. P. Landau, Pushing the limits of Monte Carlo simulations for the 3d Ising model (2018)", he: "א׳ מ׳ פרנברג, ג׳ שו וד׳ פ׳ לנדאו, מותחים את גבולות ההדמיה בשיטת מונטה קרלו של מודל איזינג התלת־ממדי (2018)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1511.03031", label: { en: "J. Strečka and M. Jaščur, A brief account of the Ising and Ising-like models (2015)", he: "י׳ סטרצ׳קה ומ׳ יאשצ׳ור, סקירה קצרה של מודל איזינג ושל מודלים דומים לו (2015)" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Ising_model", label: { en: "Ising model", he: "מודל איזינג" }, publisher: "Wikipedia" },
  ],
};
