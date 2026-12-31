import type { TermArticle } from "./types";

export const monteCarloMethod: TermArticle = {
  seo: {
    title: { en: "Monte Carlo Method Explained: π, Metropolis and Physics", he: "שיטת מונטה קרלו: הסבר, חישוב π, מטרופוליס ופיזיקה" },
    description: { en: "The Monte Carlo method finds a number by random trials. See it estimate π, how the error shrinks with more points, and how it simulates matter.", he: "שיטת מונטה קרלו מוצאת מספר בעזרת ניסיונות אקראיים. ראו איך היא אומדת את π, איך השגיאה קטנה ככל שיש יותר נקודות, ואיך היא מדמה חומר." },
  },
  definition: [
    { en: "The Monte Carlo method finds the answer to a problem by random trials. Instead of calculating a quantity directly, one lets a computer try many random cases and takes the average. It is named after the casino in Monaco.", he: "שיטת מונטה קרלו מוצאת תשובה לבעיה בעזרת ניסיונות אקראיים. במקום לחשב גודל ישירות, נותנים למחשב לנסות הרבה מקרים אקראיים ולוקחים את הממוצע. היא נקראת על שם הקזינו במונקו." },
    { en: "A small example is the number π. Draw a square and a quarter of a circle inside it. The quarter circle covers $\\pi/4$ of the square. Now place points at random. The share that lands inside the arc is close to $\\pi/4$, and four times that share is an estimate of π.", he: "דוגמה קטנה היא המספר π. ציירו ריבוע ובתוכו רבע עיגול. רבע העיגול מכסה $\\pi/4$ מהריבוע. עכשיו פזרו נקודות באקראי. החלק שנופל בתוך הקשת קרוב ל־$\\pi/4$, וארבע פעמים החלק הזה הוא אומדן של π." },
    {
      scene: "PiPointsScene",
      caption: { en: "Random points in a square find the value of π. The share of points inside the quarter circle, times four, is the estimate. It jumps about at first and settles as the points add up. The shaded band shows the error to expect. Start again with other random numbers, and the line takes a different path into the same band.", he: "נקודות אקראיות בריבוע מוצאות את הערך של π. האומדן הוא חלק הנקודות שבתוך רבע העיגול, כפול ארבע. בהתחלה הוא קופץ, והוא מתייצב ככל שמצטברות נקודות. הרצועה המוצללת מראה איזו שגיאה לצפות. התחילו שוב עם מספרים אקראיים אחרים, והקו מגיע בדרך אחרת לאותה רצועה." },
    },
    { en: "Nothing in the result is certain, but the likely error is known. That makes it a method and not a gamble.", he: "שום דבר בתוצאה אינו ודאי, אבל השגיאה הסבירה ידועה. לכן זו שיטה ולא הימור." },
  ],
  sections: [
    {
      title: { en: "How good is a random answer", he: "כמה טובה תשובה אקראית" },
      blocks: [
        { en: "The error shrinks as one over the square root of the number of trials. With 100 points the estimate of π is typically off by 0.16. With 10,000 points it is off by 0.016. One more correct digit costs a hundred times the work.", he: "השגיאה קטנה כמו אחד חלקי השורש הריבועי של מספר הניסיונות. עם 100 נקודות האומדן של π שגוי בדרך כלל ב־0.16. עם 10,000 נקודות הוא שגוי ב־0.016. ספרה נכונה אחת נוספת עולה פי מאה עבודה." },
        { en: "For π that is a poor bargain. The strength of the method shows when many quantities vary at once. Suppose that you want an average over the positions of 224 discs in a plane. Each disc has two coordinates, which makes 448 numbers. To try only ten values of each would take $10^{448}$ cases. Random trials do not care how many quantities there are. The error after $N$ independent trials still falls as $1/\\sqrt N$.", he: "בשביל π זו עסקה גרועה. הכוח של השיטה מתגלה כשגדלים רבים משתנים בבת אחת. נניח שאתם רוצים ממוצע על המקומות של 224 דסקיות במישור. לכל דסקית שתי קואורדינטות, ויחד אלה 448 מספרים. כדי לנסות רק עשרה ערכים לכל אחד היו דרושים $10^{448}$ מקרים. לניסיונות אקראיים לא אכפת כמה גדלים יש. השגיאה אחרי $N$ ניסיונות בלתי תלויים עדיין קטנה כמו $1/\\sqrt N$." },
      ],
    },
    {
      title: { en: "A walk in place of darts", he: "הליכה במקום חצים למטרה" },
      blocks: [
        { en: "Matter at a given temperature poses a harder problem. The states of a system are not equally likely. Each is weighed by its [[term:boltzmann-factor|Boltzmann factor]] $e^{-E/k_BT}$. If one picks states of a liquid or a magnet blindly, nearly every one has an enormous energy and no weight at all. The computer would wait for ever for a state that matters.", he: "חומר בטמפרטורה נתונה מציב בעיה קשה יותר. המצבים של מערכת אינם סבירים באותה מידה. כל אחד נשקל לפי [[term:boltzmann-factor|גורם בולצמן]] שלו, $e^{-E/k_BT}$. אם בוחרים בעיוורון מצבים של נוזל או של מגנט, כמעט לכל אחד מהם יש אנרגיה עצומה ושום משקל. המחשב היה מחכה לנצח למצב שיש לו חשיבות." },
        { en: "The way out was published in 1953. Do not throw darts, but walk. From the present state try a small random change, such as moving one atom or turning over one [[term:spin|spin]]. If the energy falls, accept the change. If it rises by $\\Delta E$, accept it with the chance $e^{-\\Delta E/k_BT}$, and otherwise stay where you are. After a while the walk visits every state as often as nature would at that temperature. Then a plain average over the walk is the answer.", he: "המוצא פורסם ב־1953. אל תזרקו חצים, אלא לכו. מהמצב הנוכחי נסו שינוי אקראי קטן, כמו הזזה של אטום אחד או היפוך של [[term:spin|ספין]] אחד. אם האנרגיה יורדת, קבלו את השינוי. אם היא עולה ב־$\\Delta E$, קבלו אותו בהסתברות $e^{-\\Delta E/k_BT}$, ואם לא, הישארו במקום. אחרי זמן מה ההליכה מבקרת בכל מצב באותה תדירות שבה הטבע היה מבקר בו בטמפרטורה הזאת. אז ממוצע פשוט על ההליכה הוא התשובה." },
        { en: "The steps uphill are the heart of the rule. Without them the walk would slide into the nearest low state and stick there. With too many it would ignore the energy. The Boltzmann factor gives the right share, because for any two states the traffic in one direction then balances the traffic in the other.", he: "הצעדים במעלה ההר הם לב הכלל. בלעדיהם ההליכה הייתה מחליקה למצב הנמוך הקרוב ונתקעת שם. עם יותר מדי מהם היא הייתה מתעלמת מהאנרגיה. גורם בולצמן נותן את החלק הנכון, כי כך בין כל שני מצבים התנועה לכיוון אחד מאזנת את התנועה לכיוון האחר." },
        { en: "This is the *Metropolis rule*. Close relatives accept a change with the chance $1/(1+e^{\\Delta E/k_BT})$, which leads to the same averages. The figures on this site use that one.", he: "זהו *הכלל של מטרופוליס*. קרובי משפחה שלו מקבלים שינוי בהסתברות $1/(1+e^{\\Delta E/k_BT})$, שמובילה לאותם ממוצעים. האיורים באתר הזה משתמשים בה." },
      ],
    },
    {
      title: { en: "Checking it on a magnet", he: "בדיקה על מגנט" },
      blocks: [
        { en: "Can the walk be trusted? The [[term:ising-model|Ising model]] of a magnet is a good test, because for a flat grid the exact answer is known. A grid of 32 by 32 spins has $2^{1024}$ states, a number of 309 digits. At each temperature the walk of the figure tries fewer than a million steps.", he: "האם אפשר לסמוך על ההליכה? [[term:ising-model|מודל איזינג]] של מגנט הוא מבחן טוב, כי לסריג שטוח התשובה המדויקת ידועה. לסריג של 32 על 32 ספינים יש $2^{1024}$ מצבים, מספר בן 309 ספרות. בכל טמפרטורה ההליכה שבאיור מנסה פחות ממיליון צעדים." },
        {
          scene: "IsingPhaseScene",
          caption: { en: "A simulated magnet, measured while it cools, beside the exact result. Each point is an average over a random walk. Well below the critical temperature the points lie on the curve. Near it they stray, and above it they never quite reach zero, because the grid is small. Try the three sizes.", he: "מגנט מדומה, שנמדד בזמן שהוא מתקרר, לצד התוצאה המדויקת. כל נקודה היא ממוצע על הילוך אקראי. הרבה מתחת לטמפרטורה הקריטית הנקודות מונחות על העקומה. קרוב אליה הן סוטות, ומעליה הן אף פעם לא מגיעות ממש לאפס, כי הסריג קטן. נסו את שלושת הגדלים." },
        },
        { en: "The figure also shows where the method struggles. Near the critical temperature the spins turn in large patches, while the walk changes one spin at a time. Neighbouring steps are then almost the same state, and thousands of them count as one independent trial. In 1987 Robert Swendsen and Jian-Sheng Wang found a way to turn whole patches at once. The page on [[/thermodynamics/the-ising-model|the Ising model]] follows a single flip in detail.", he: "האיור מראה גם איפה השיטה מתקשה. קרוב לטמפרטורה הקריטית הספינים מתהפכים באזורים גדולים, ואילו ההליכה משנה ספין אחד בכל פעם. צעדים סמוכים הם אז כמעט אותו מצב, ואלפים מהם שווים לניסיון בלתי תלוי אחד. ב־1987 מצאו רוברט סוונדסן וג׳יאן־שנג ואנג דרך להפוך אזורים שלמים בבת אחת. העמוד על [[/thermodynamics/the-ising-model|מודל איזינג]] עוקב בפירוט אחרי היפוך אחד." },
      ],
    },
    {
      title: { en: "From a card game to the bomb", he: "ממשחק קלפים אל הפצצה" },
      blocks: [
        { en: "In 1946 the mathematician Stanisław Ulam was recovering from an illness and played solitaire. He wondered how often the game can be won, and could not calculate it. It would be easier, he saw, to lay out a hundred games and count. The first electronic computers had just begun to work, and he thought of doing the same with neutrons in a nuclear weapon.", he: "ב־1946 החלים המתמטיקאי סטניסלב אולם ממחלה ושיחק סוליטר. הוא שאל את עצמו באיזו תדירות אפשר לנצח במשחק, ולא הצליח לחשב את זה. הוא הבין שקל יותר לסדר מאה משחקים ולספור. המחשבים האלקטרוניים הראשונים רק התחילו לעבוד, והוא חשב לעשות אותו דבר עם נייטרונים בנשק גרעיני." },
        { en: "John von Neumann worked out a plan in a letter of March 1947. Nicholas Metropolis suggested the name, because Ulam had an uncle who would borrow money from relatives since he \"just had to go to Monte Carlo\". The first runs, on the computer ENIAC, followed in 1948. Enrico Fermi had used random numbers by hand for neutrons about fifteen years earlier, but had not published it.", he: "ג׳ון פון נוימן פיתח תוכנית במכתב ממרץ 1947. ניקולס מטרופוליס הציע את השם, כי לאולם היה דוד שנהג ללוות כסף מקרובי משפחה מפני שהוא ״פשוט היה חייב לנסוע למונטה קרלו״. ההרצות הראשונות, על המחשב ENIAC, באו ב־1948. אנריקו פרמי השתמש במספרים אקראיים לנייטרונים, ביד, כחמש עשרה שנה קודם לכן, אבל לא פרסם את זה." },
        { en: "The rule of 1953 carries the name of Metropolis, the first of five authors in alphabetical order. The others were Arianna and Marshall Rosenbluth and Augusta and Edward Teller. By Marshall Rosenbluth's later account, he and Arianna did the work, she wrote the program, and Metropolis gave the computer time.", he: "הכלל מ־1953 נושא את שמו של מטרופוליס, הראשון בסדר האלפביתי מבין חמישה מחברים. האחרים היו אריאנה ומרשל רוזנבלות׳ ואוגוסטה ואדוארד טלר. לפי מה שסיפר מרשל רוזנבלות׳ שנים אחר כך, הוא ואריאנה עשו את העבודה, היא כתבה את התוכנית, ומטרופוליס נתן את זמן המחשב." },
      ],
    },
    {
      title: { en: "What it is used for", he: "למה היא משמשת" },
      blocks: [
        { en: "In physics the method follows neutrons through a reactor and particles through a detector. It also gives the properties of liquids and magnets for which no exact solution is known. Outside physics it prices financial risks and estimates the chance that a project will be late. The common point is always the same: the rules for one case are simple, and the cases are too many to go through.", he: "בפיזיקה השיטה עוקבת אחרי נייטרונים בכור ואחרי חלקיקים בגלאי. היא גם נותנת את התכונות של נוזלים ומגנטים שאין להם פתרון מדויק ידוע. מחוץ לפיזיקה היא מתמחרת סיכונים פיננסיים ואומדת את ההסתברות שפרויקט יאחר. המשותף הוא תמיד אותו דבר: הכללים למקרה אחד פשוטים, והמקרים רבים מכדי לעבור על כולם." },
        { en: "It should be kept apart from a simulation of motion. A Monte Carlo walk goes through likely states in an order that has no meaning. It says how matter is, not how it gets there. A [[term:random-walk|random walk]] of a grain in water, as in [[/thermodynamics/brownian-motion|Brownian motion]], is a real path in time.", he: "צריך להבדיל אותה מהדמיה של תנועה. הליכת מונטה קרלו עוברת בין מצבים סבירים בסדר שאין לו משמעות. היא אומרת איך החומר נראה, לא איך הוא מגיע לשם. [[term:random-walk|הילוך אקראי]] של גרגיר במים, כמו ב[[/thermodynamics/brownian-motion|תנועה בראונית]], הוא מסלול אמיתי בזמן." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\langle A\\rangle \\approx \\frac{1}{N}\\sum_{k=1}^{N} A_k",
      text: { en: "The estimate: the plain average of a quantity A over N random samples.", he: "האומדן: הממוצע הפשוט של גודל A על N דגימות אקראיות." },
    },
    {
      tex: "\\Delta = \\frac{\\sigma}{\\sqrt N}",
      text: { en: "Its typical error, if the samples are independent and single values scatter by σ.", he: "השגיאה האופיינית שלו, אם הדגימות בלתי תלויות והערכים הבודדים מתפזרים בשיעור σ." },
    },
    {
      tex: "P = \\min\\!\\left(1,\\;e^{-\\Delta E/k_BT}\\right)",
      text: { en: "The Metropolis rule: the chance to accept a change that raises the energy by ΔE.", he: "הכלל של מטרופוליס: ההסתברות לקבל שינוי שמעלה את האנרגיה ב־⁦ΔE⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    },
    {
      tex: "P = \\frac{1}{1 + e^{\\Delta E/k_BT}}",
      text: { en: "Glauber's rule, which leads to the same averages.", he: "הכלל של גלאובר, שמוביל לאותם ממוצעים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    },
  ],
  table: {
    title: { en: "How often a spin is turned over", he: "באיזו תדירות ספין מתהפך" },
    intro: { en: "A spin on a square grid of the Ising model at its critical temperature, 2.269 J/k_B. The more neighbours agree with it, the more a flip costs.", he: "ספין בסריג ריבועי של מודל איזינג בטמפרטורה הקריטית שלו, ⁦2.269 J/k_B⁩. ככל שיותר שכנים מסכימים איתו, ההיפוך יקר יותר." },
    header: [{ en: "Neighbours that agree", he: "שכנים שמסכימים" }, { en: "Energy change of a flip", he: "שינוי האנרגיה בהיפוך" }, { en: "Metropolis rule", he: "הכלל של מטרופוליס" }, { en: "Glauber's rule", he: "הכלל של גלאובר" }],
    rows: [
      [{ en: "4 of 4", he: "4 מתוך 4" }, { en: "+8 J", he: "⁦+8 J⁩" }, { en: "2.9%", he: "2.9%" }, { en: "2.9%", he: "2.9%" }],
      [{ en: "3 of 4", he: "3 מתוך 4" }, { en: "+4 J", he: "⁦+4 J⁩" }, { en: "17%", he: "17%" }, { en: "15%", he: "15%" }],
      [{ en: "2 of 4", he: "2 מתוך 4" }, { en: "0", he: "0" }, { en: "100%", he: "100%" }, { en: "50%", he: "50%" }],
      [{ en: "1 of 4", he: "1 מתוך 4" }, { en: "−4 J", he: "⁦−4 J⁩" }, { en: "100%", he: "100%" }, { en: "85%", he: "85%" }],
      [{ en: "0 of 4", he: "0 מתוך 4" }, { en: "−8 J", he: "⁦−8 J⁩" }, { en: "100%", he: "100%" }, { en: "97%", he: "97%" }],
    ],
  },
  timeline: [
    { year: { en: "1930s", he: "שנות ה־30 של המאה ה־20" }, title: { en: "Fermi's trials", he: "הניסיונות של פרמי" }, text: { en: "Enrico Fermi uses random numbers to study neutrons in Rome and does not publish it.", he: "אנריקו פרמי משתמש במספרים אקראיים כדי לחקור נייטרונים ברומא, ולא מפרסם את זה." } },
    { year: "1946", title: { en: "Ulam's solitaire", he: "הסוליטר של אולם" }, text: { en: "Stanisław Ulam thinks of replacing a calculation by many random trials on a computer.", he: "סטניסלב אולם חושב להחליף חישוב בהרבה ניסיונות אקראיים במחשב." } },
    { year: "1947", title: { en: "Von Neumann's letter", he: "המכתב של פון נוימן" }, text: { en: "John von Neumann writes down in detail how to follow neutrons by random numbers.", he: "ג׳ון פון נוימן כותב בפירוט איך לעקוב אחרי נייטרונים בעזרת מספרים אקראיים." } },
    { year: "1949", title: { en: "The name in print", he: "השם מופיע בדפוס" }, text: { en: "Nicholas Metropolis and Ulam publish a paper called *The Monte Carlo Method*.", he: "ניקולס מטרופוליס וסטניסלב אולם מפרסמים מאמר בשם *שיטת מונטה קרלו*." } },
    { year: "1953", title: { en: "The Metropolis rule", he: "הכלל של מטרופוליס" }, text: { en: "Five authors at Los Alamos simulate 224 discs. One round of moves takes about three minutes.", he: "חמישה מחברים בלוס אלמוס מדמים 224 דסקיות. סבב אחד של הזזות נמשך כשלוש דקות." } },
    { year: "1963", title: { en: "Glauber's rule", he: "הכלל של גלאובר" }, text: { en: "Roy Glauber studies the Ising model with spins that flip at random.", he: "רוי גלאובר חוקר את מודל איזינג עם ספינים שמתהפכים באקראי." } },
    { year: "1970", title: { en: "Hastings", he: "הייסטינגס" }, text: { en: "W. K. Hastings widens the rule to any distribution. It becomes a tool of statistics.", he: "ו׳ ק׳ הייסטינגס מרחיב את הכלל לכל התפלגות. הוא נעשה כלי של הסטטיסטיקה." } },
    { year: "1987", title: { en: "Whole patches at once", he: "אזורים שלמים בבת אחת" }, text: { en: "Robert Swendsen and Jian-Sheng Wang speed up simulations near a critical point.", he: "רוברט סוונדסן וג׳יאן־שנג ואנג מאיצים הדמיות ליד נקודה קריטית." } },
  ],
  questions: [
    { question: { en: "Why is it called Monte Carlo?", he: "למה היא נקראת מונטה קרלו?" }, answer: { en: "After the casino in Monaco. Nicholas Metropolis suggested the name, because an uncle of Stanisław Ulam used to gamble there.", he: "על שם הקזינו במונקו. ניקולס מטרופוליס הציע את השם, כי דוד של סטניסלב אולם נהג להמר שם." } },
    { question: { en: "How many trials are needed?", he: "כמה ניסיונות דרושים?" }, answer: { en: "That depends on the error you accept. To halve it takes four times as many trials, and to get one more correct digit a hundred times as many.", he: "זה תלוי בשגיאה שאתם מוכנים לקבל. כדי להקטין אותה בחצי דרושים פי ארבעה ניסיונות, וכדי לקבל ספרה נכונה אחת נוספת דרושים פי מאה." } },
    { question: { en: "Is the Monte Carlo method exact?", he: "האם שיטת מונטה קרלו מדויקת?" }, answer: { en: "No, it gives an estimate with a known likely error. The error can be made as small as you like if you can wait, provided that the random numbers are good and the trials are independent enough.", he: "לא, היא נותנת אומדן ששגיאתו הסבירה ידועה. אפשר להקטין את השגיאה כרצונכם אם יש לכם זמן לחכות, בתנאי שהמספרים האקראיים טובים ושהניסיונות בלתי תלויים במידה מספקת." } },
    { question: { en: "What is the difference between Monte Carlo and molecular dynamics?", he: "מה ההבדל בין מונטה קרלו לדינמיקה מולקולרית?" }, answer: { en: "Molecular dynamics follows atoms by Newton's laws, moment by moment. Monte Carlo jumps between likely states and has no clock. Both give the same averages in equilibrium. Only the first shows how fast things happen.", he: "דינמיקה מולקולרית עוקבת אחרי אטומים לפי חוקי ניוטון, רגע אחר רגע. מונטה קרלו קופצת בין מצבים סבירים, ואין לה שעון. בשיווי משקל שתיהן נותנות אותם ממוצעים. רק הראשונה מראה כמה מהר דברים קורים." } },
    { question: { en: "Are the random numbers of a computer really random?", he: "האם המספרים האקראיים של מחשב באמת אקראיים?" }, answer: { en: "Usually not. A fixed recipe produces them, and the same start gives the same numbers. For most purposes a good recipe is enough. A bad one can spoil a result without any warning.", he: "בדרך כלל לא. מתכון קבוע יוצר אותם, ואותה התחלה נותנת אותם מספרים. לרוב המטרות מתכון טוב מספיק. מתכון גרוע יכול לקלקל תוצאה בלי שום אזהרה." } },
  ],
  related: ["ising-model", "boltzmann-factor", "boltzmann-distribution", "random-walk", "partition-function", "ensemble", "canonical-ensemble", "spin"],
  links: [
    { url: "https://mcnp.lanl.gov/pdf_files/Article_1987_LAS_Metropolis_125--130.pdf", label: { en: "N. Metropolis, The beginning of the Monte Carlo method (1987)", he: "נ׳ מטרופוליס, ראשיתה של שיטת מונטה קרלו (1987)" }, publisher: "Los Alamos Science" },
    { url: "https://mcnp.lanl.gov/pdf_files/Article_1987_LAS_Eckhardt_131--141.pdf", label: { en: "R. Eckhardt, Stan Ulam, John von Neumann, and the Monte Carlo method (1987)", he: "ר׳ אקהרדט, סטן אולם, ג׳ון פון נוימן ושיטת מונטה קרלו (1987)" }, publisher: "Los Alamos Science" },
    { url: "https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm", label: { en: "Metropolis–Hastings algorithm", he: "אלגוריתם מטרופוליס–הייסטינגס" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Equation_of_State_Calculations_by_Fast_Computing_Machines", label: { en: "Equation of State Calculations by Fast Computing Machines", he: "חישובי משוואת מצב במכונות חישוב מהירות" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Monte_Carlo_method", label: { en: "Monte Carlo method", he: "שיטת מונטה קרלו" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Swendsen%E2%80%93Wang_algorithm", label: { en: "Swendsen–Wang algorithm", he: "אלגוריתם סוונדסן–ואנג" }, publisher: "Wikipedia" },
  ],
};
