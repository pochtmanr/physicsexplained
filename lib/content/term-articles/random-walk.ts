import type { TermArticle } from "./types";

const TOPIC = { branchSlug: "thermodynamics", topicSlug: "brownian-motion" } as const;

export const randomWalk: TermArticle = {
  seo: {
    title: { en: "Random Walk: Definition, Square-Root Rule and Examples", he: "הילוך אקראי: הגדרה, כלל השורש ודוגמאות" },
    description: { en: "A random walk is a path of steps, each taken by chance. Why N steps lead only √N away, whether the walker comes home, and where it is used.", he: "הילוך אקראי הוא מסלול של צעדים שכל אחד מהם נקבע במקרה. למה ⁦N⁩ צעדים מרחיקים רק ⁦√N⁩, האם ההולך חוזר הביתה, והיכן משתמשים בזה." },
  },
  definition: [
    { en: "A random walk is a path made of steps whose directions are left to chance, each independent of the ones before. Toss a coin: heads, one step forward; tails, one step back. Toss again. That is the simplest random walk there is.", he: "הילוך אקראי הוא מסלול של צעדים שהכיוונים שלהם נקבעים במקרה, וכל אחד בלתי תלוי בקודמיו. הטילו מטבע: עץ, צעד אחד קדימה; פלי, צעד אחד אחורה. הטילו שוב. זה ההילוך האקראי הפשוט ביותר שיש." },
    { en: "Where will you be after many tosses? On average exactly where you began, since forward and back are equally likely. But hardly anyone ends up there. After $N$ steps a typical walker is about $\\sqrt N$ steps away: 10 steps after 100, 100 after 10,000. This square root is the most important fact about random walks.", he: "היכן תהיו אחרי הטלות רבות? בממוצע בדיוק במקום שבו התחלתם, כי קדימה ואחורה סבירים באותה מידה. אבל כמעט אף אחד לא מסיים שם. אחרי $N$ צעדים הולך אופייני נמצא במרחק של בערך $\\sqrt N$ צעדים: 10 צעדים אחרי 100, 100 אחרי 10,000. השורש הזה הוא העובדה החשובה ביותר על הילוכים אקראיים." },
    {
      scene: "CoinWalkScene",
      caption: { en: "A crowd of walkers widens as the square root of the steps. Each path belongs to a walker who tosses a coin for every step. The dashed curves are √N on both sides of the start. The bars show how many are at each place, and they fill out a bell curve. The one in bold may be anywhere.", he: "המון של הולכים מתרחב כמו השורש של מספר הצעדים. כל מסלול שייך להולך שמטיל מטבע לפני כל צעד. העקומות המקווקוות הן ⁦√N⁩ משני צידי ההתחלה. העמודות מראות כמה הולכים נמצאים בכל מקום, ויחד הן ממלאות עקומת פעמון. ההולך המודגש יכול להיות בכל מקום." },
    },
    { en: "A single walker can do nearly anything. The rule is about the crowd. The place of one cannot be foretold, yet the width of the crowd can be foretold very well.", he: "הולך יחיד יכול לעשות כמעט כל דבר. הכלל מדבר על ההמון. את מקומו של אחד אי אפשר לחזות, אבל את רוחב ההמון אפשר לחזות היטב." },
  ],
  sections: [
    {
      title: { en: "Where the square root comes from", he: "מאין בא השורש" },
      blocks: [
        { en: "Two steps are enough to see it. The four ways to toss twice lead to the places $+2$, $0$, $0$ and $-2$. Their average is 0. The average of their *squares* is $(4 + 0 + 0 + 4)/4 = 2$. With three steps it is 3, and with $N$ steps it is $N$.", he: "שני צעדים מספיקים כדי לראות את זה. ארבע הדרכים להטיל פעמיים מובילות למקומות $+2$, $0$, $0$ ו־$-2$. הממוצע שלהם הוא 0. הממוצע של ה*ריבועים* שלהם הוא $(4 + 0 + 0 + 4)/4 = 2$. בשלושה צעדים הוא 3, וב־$N$ צעדים הוא $N$." },
        { en: "The reason is that a step has no memory. From any place $x$ the next step leads to $x+1$ or $x-1$. The average of $(x+1)^2$ and $(x-1)^2$ is $x^2 + 1$. So every step adds exactly one to the mean square, wherever the walker is. The typical distance is the root of the mean square, hence $\\sqrt N$. If each step has the length $\\ell$, it is $\\ell\\sqrt N$. The same holds in a plane and in space, whatever the directions, as long as the steps are independent.", he: "הסיבה היא שלצעד אין זיכרון. מכל מקום $x$ הצעד הבא מוביל ל־$x+1$ או ל־$x-1$. הממוצע של $(x+1)^2$ ושל $(x-1)^2$ הוא $x^2 + 1$. לכן כל צעד מוסיף בדיוק אחד לממוצע הריבועים, בכל מקום שבו נמצא ההולך. המרחק האופייני הוא השורש של ממוצע הריבועים, ומכאן $\\sqrt N$. אם האורך של כל צעד הוא $\\ell$, הוא $\\ell\\sqrt N$. כך גם במישור ובמרחב, יהיו הכיוונים אשר יהיו, כל עוד הצעדים בלתי תלויים." },
        { en: "Compare it with walking straight. A person who takes a hundred steps of one metre in one direction is 100 m away. A random walker is about 10 m away and needs 10,000 steps to get to 100 m. For short distances chance is not a bad way to travel. For long ones it is hopeless.", he: "השוו להליכה ישרה. מי שצועד מאה צעדים של מטר אחד בכיוון אחד מתרחק ⁦100 m⁩. הולך אקראי נמצא במרחק של בערך ⁦10 m⁩, וצריך 10,000 צעדים כדי להגיע ל־⁦100 m⁩. למרחקים קצרים המקרה הוא דרך לא רעה לנסוע. לארוכים הוא חסר תקווה." },
      ],
    },
    {
      title: { en: "Will the walker come home?", he: "האם ההולך יחזור הביתה?" },
      blocks: [
        { en: "On a line, sooner or later, certainly. In a city with square blocks also certainly, though it may take absurdly long. In space, where a step can also go up or down, no: about two walkers in three never come back. George Pólya proved this in 1921. The mathematician Shizuo Kakutani put it this way: \"A drunk man will eventually find his way home, but a drunk bird may get lost forever.\"", he: "על קו, במוקדם או במאוחר, בוודאות. בעיר של רחובות בריבועים גם כן בוודאות, אף שזה יכול לקחת זמן ארוך עד אבסורד. במרחב, שבו צעד יכול גם לעלות או לרדת, לא: בערך שניים מכל שלושה הולכים לא חוזרים לעולם. ג׳ורג׳ פוליה הוכיח זאת ב־1921. המתמטיקאי שיזואו קקוטאני ניסח את זה כך: ״אדם שיכור ימצא בסוף את דרכו הביתה, אבל ציפור שיכורה עלולה ללכת לאיבוד לנצח.״" },
        {
          scene: "WayHomeScene",
          caption: { en: "On a line nearly all come home, in space most never do. The curves give the share of walkers who have stood at their start again, against the number of steps. In space the share stops at 34%. In a plane it creeps on towards 100%, and after 10,000 steps it has reached 74%.", he: "על קו כמעט כולם חוזרים הביתה, במרחב רובם לא חוזרים לעולם. העקומות נותנות את חלקם של ההולכים שכבר עמדו שוב בהתחלה, מול מספר הצעדים. במרחב החלק נעצר ב־34%. במישור הוא זוחל הלאה לעבר 100%, ואחרי 10,000 צעדים הגיע ל־74%." },
        },
        { en: "The square root explains it. After $N$ steps the walker is somewhere within about $\\sqrt N$ of the start. In space that region holds about $N^{3/2}$ places, far more than the $N$ it has had time to visit, so most places are missed, home included. In a plane it holds about $N$ places, which is just the border case.", he: "השורש מסביר את זה. אחרי $N$ צעדים ההולך נמצא אי שם במרחק של עד $\\sqrt N$ בערך מההתחלה. במרחב יש באזור הזה בערך $N^{3/2}$ מקומות, הרבה יותר מ־$N$ המקומות שהספיק לבקר בהם, ולכן רוב המקומות מוחמצים, והבית ביניהם. במישור יש בו בערך $N$ מקומות, וזה בדיוק מקרה הגבול." },
        { en: "Scientific American retells how Pólya came to the question. On his walks in the woods near Zurich he kept meeting the same student and his fiancée. He was embarrassed, and wanted to know how likely that was if everybody wandered at random.", he: "⁦Scientific American⁩ מספר איך הגיע פוליה לשאלה. בטיולים ביער ליד ציריך הוא פגש שוב ושוב אותו סטודנט ואת ארוסתו. הוא היה נבוך, ורצה לדעת כמה זה סביר אם כולם משוטטים באקראי." },
      ],
    },
    {
      title: { en: "Random walks in nature", he: "הילוכים אקראיים בטבע" },
      blocks: [
        { en: "A molecule of the air is a random walker. In nitrogen at 300 K it flies 476 m in a second, but in seven billion pieces, each about 67 nm long on average, with a collision after each. All that leaves it about 8 mm from where it was. A grain in water is another example, and its walk is called [[term:brownian-motion|Brownian motion]]. When many walkers start close together, the crowd spreads, and we speak of [[term:diffusion|diffusion]].", he: "מולקולה של אוויר היא הולכת אקראית. בחנקן ב־⁦300 K⁩ היא עפה ⁦476 m⁩ בשנייה, אבל בשבעה מיליארד קטעים, כל אחד באורך של בערך ⁦67 nm⁩ בממוצע, עם התנגשות אחרי כל אחד. כל זה משאיר אותה במרחק של בערך ⁦8 mm⁩ מהמקום שבו הייתה. גרגיר במים הוא דוגמה נוספת, וההילוך שלו נקרא [[term:brownian-motion|תנועה בראונית]]. כשהולכים רבים מתחילים קרוב זה לזה, ההמון מתפשט, ואז מדברים על [[term:diffusion|דיפוזיה]]." },
        { en: "A long thread-like molecule in a liquid is a random walk frozen in space. DNA keeps its direction for about 50 nm, so it behaves like a chain of independent steps of 100 nm. A thread 1.6 mm long, the length of the DNA of the bacterium *Escherichia coli*, has 16,000 such steps, and its ends would lie about 13 µm apart. The bacterium is only 2 µm long. Its DNA has to be packed.", he: "מולקולה ארוכה דמוית חוט בנוזל היא הילוך אקראי שקפא במרחב. ‏DNA שומר על הכיוון שלו לאורך של בערך ⁦50 nm⁩, ולכן הוא מתנהג כמו שרשרת של צעדים בלתי תלויים של ⁦100 nm⁩. בחוט באורך ⁦1.6 mm⁩, אורך ה־DNA של החיידק *Escherichia coli*, יש 16,000 צעדים כאלה, והקצוות שלו היו נמצאים במרחק של בערך ⁦13 µm⁩ זה מזה. החיידק עצמו הוא באורך ⁦2 µm⁩ בלבד. את ה־DNA שלו צריך לארוז." },
        { en: "Money can walk too. In 1900 Louis Bachelier in Paris described prices on the stock exchange as random walks, five years before Einstein's paper on grains. And a gambler who plays a fair game against a bank without limits will in the end lose everything, because on a line a random walk visits every place, zero included.", he: "גם כסף יכול להלך. ב־1900 תיאר לואי בשלייה בפריז את המחירים בבורסה כהילוכים אקראיים, חמש שנים לפני המאמר של איינשטיין על גרגירים. ומהמר שמשחק משחק הוגן נגד בנק בלי גבול יפסיד בסוף הכול, כי על קו הילוך אקראי מבקר בכל מקום, גם באפס." },
      ],
    },
    {
      title: { en: "When the rule fails", he: "מתי הכלל נכשל" },
      blocks: [
        { en: "The square root needs steps that are independent and not too unequal. If a step remembers the one before, the walk is straighter at first. Once the memory has faded, the root returns with a longer effective step. A bias, such as a slope or a wind, adds a drift that grows with $N$ itself and in the end outruns the wandering.", he: "השורש דורש צעדים שהם בלתי תלויים ולא שונים מדי באורכם. אם צעד זוכר את קודמו, ההילוך ישר יותר בהתחלה. כשהזיכרון דועך, השורש חוזר עם צעד אפקטיבי ארוך יותר. הטיה, כמו מדרון או רוח, מוסיפה סחיפה שגדלה כמו $N$ עצמו, ובסוף עוקפת את הנדידה." },
        { en: "Two cases really are different. A chain that may not cross itself, like a real thread molecule in a good solvent, is wider than $\\sqrt N$. And where now and then an enormous step occurs, that one step can decide everything, and the crowd spreads faster.", he: "שני מקרים שונים באמת. שרשרת שאסור לה לחצות את עצמה, כמו מולקולת חוט אמיתית בממס טוב, רחבה מ־$\\sqrt N$. וכשמדי פעם מופיע צעד עצום, הצעד האחד הזה יכול להכריע הכול, וההמון מתפשט מהר יותר." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\sqrt{\\langle r^2 \\rangle} = \\ell\\sqrt N",
      text: { en: "The typical distance from the start after N independent steps of length ℓ, on a line, in a plane or in space.", he: "המרחק האופייני מההתחלה אחרי N צעדים בלתי תלויים באורך ℓ, על קו, במישור או במרחב." },
      topic: TOPIC,
    },
    {
      tex: "D = \\frac{\\ell^2}{2\\tau}",
      text: { en: "From steps to diffusion: a walker on a line who takes a step ℓ in every time τ has this diffusion coefficient.", he: "מצעדים לדיפוזיה: זהו מקדם הדיפוזיה של הולך על קו שעושה צעד ℓ בכל פרק זמן τ." },
      topic: TOPIC,
    },
    {
      tex: "P_N = \\binom{N}{N/2}\\,2^{-N} \\approx \\sqrt{\\frac{2}{\\pi N}}",
      text: { en: "The chance to be exactly at the start after an even number N of steps on a line. It falls slowly, which is why everybody comes home in the end.", he: "הסיכוי להיות בדיוק בהתחלה אחרי מספר זוגי N של צעדים על קו. הוא יורד לאט, ולכן בסוף כולם חוזרים הביתה." },
    },
  ],
  table: {
    title: { en: "The coin walk in numbers", he: "ההילוך של המטבע במספרים" },
    intro: { en: "Calculated for steps of one unit on a line. The typical distance is the root of the mean square. The plain average of the distance is a little smaller.", he: "מחושב לצעדים של יחידה אחת על קו. המרחק האופייני הוא השורש של ממוצע הריבועים. הממוצע הפשוט של המרחק קטן ממנו במעט." },
    header: [{ en: "Steps", he: "צעדים" }, { en: "Typical distance", he: "המרחק האופייני" }, { en: "Average distance", he: "המרחק הממוצע" }, { en: "Chance to be at the start", he: "הסיכוי להיות בהתחלה" }],
    rows: [
      ["4", "2", "1.5", "37.5%"],
      ["100", "10", "8.0", "8.0%"],
      ["400", "20", "16", "4.0%"],
      ["10,000", "100", "80", "0.80%"],
      ["1,000,000", "1000", "798", "0.080%"],
    ],
  },
  timeline: [
    {
      year: "1880",
      title: { en: "Sounds that add up by chance", he: "צלילים שמצטברים במקרה" },
      text: { en: "[[person:john-william-strutt-rayleigh|Lord Rayleigh]] works out how strong many equal vibrations are together when their phases are random. It is the same problem as a walk in a plane.", he: "[[person:john-william-strutt-rayleigh|לורד ריילי]] מחשב מה העוצמה של רעידות שוות רבות יחד, כשהמופעים שלהן אקראיים. זו אותה בעיה כמו הילוך במישור." },
    },
    {
      year: "1900",
      title: { en: "The stock exchange", he: "הבורסה" },
      text: { en: "Louis Bachelier defends his thesis on speculation in Paris, with [[person:henri-poincare|Henri Poincaré]] on the jury. Prices move in it by chance, and their spread grows with the root of the time.", he: "לואי בשלייה מגן בפריז על עבודת הדוקטור שלו על ספקולציה, ו[[person:henri-poincare|אנרי פואנקרה]] בין הבוחנים. המחירים בה נעים במקרה, והפיזור שלהם גדל עם השורש של הזמן." },
    },
    {
      year: "1905",
      title: { en: "The name", he: "השם" },
      text: { en: "Karl Pearson asks in the journal Nature for the solution of \"The Problem of the Random Walk\". Rayleigh answers a week later that he has had it for 25 years.", he: "קרל פירסון מבקש בכתב העת Nature את הפתרון של ״בעיית ההילוך האקראי״. ריילי עונה כעבור שבוע שהפתרון בידיו כבר 25 שנה." },
    },
    {
      year: "1906",
      title: { en: "Grains as walkers", he: "גרגירים כהולכים" },
      text: { en: "[[person:marian-smoluchowski|Marian Smoluchowski]] treats Brownian motion as a random walk, a year after [[person:albert-einstein|Einstein]]'s first paper on it.", he: "[[person:marian-smoluchowski|מריאן סמולוכובסקי]] מתייחס לתנועה הבראונית כאל הילוך אקראי, שנה אחרי המאמר הראשון של [[person:albert-einstein|איינשטיין]] עליה." },
    },
    {
      year: "1921",
      title: { en: "The way home", he: "הדרך הביתה" },
      text: { en: "George Pólya proves that a walker on a line or in a plane is sure to return, and that a walker in space is not.", he: "ג׳ורג׳ פוליה מוכיח שהולך על קו או במישור חוזר בוודאות, ושהולך במרחב לא." },
    },
  ],
  questions: [
    {
      question: { en: "What is a random walk in simple terms?", he: "מהו הילוך אקראי במילים פשוטות?" },
      answer: { en: "A path in which every step is decided by chance, like the path of someone who tosses a coin before each step to choose between forward and back.", he: "מסלול שבו כל צעד נקבע במקרה, כמו הדרך של מי שמטיל מטבע לפני כל צעד כדי לבחור בין קדימה לאחורה." },
    },
    {
      question: { en: "How far does a random walk get?", he: "כמה רחוק מגיע הילוך אקראי?" },
      answer: { en: "About the step length times the square root of the number of steps. A hundred steps of one metre lead typically 10 m away. To get twice as far takes four times as many steps.", he: "בערך אורך הצעד כפול השורש של מספר הצעדים. מאה צעדים של מטר אחד מרחיקים בדרך כלל ⁦10 m⁩. כדי להגיע רחוק פי שניים צריך פי ארבעה צעדים." },
    },
    {
      question: { en: "Does a random walk always return to its start?", he: "האם הילוך אקראי תמיד חוזר להתחלה?" },
      answer: { en: "On a line and in a plane yes, with certainty if it goes on for ever. On a lattice in space only 34% of walkers ever return.", he: "על קו ובמישור כן, בוודאות, אם הוא נמשך לנצח. על סריג במרחב רק 34% מההולכים חוזרים אי פעם." },
    },
    {
      question: { en: "What is the difference between a random walk and Brownian motion?", he: "מה ההבדל בין הילוך אקראי לתנועה בראונית?" },
      answer: { en: "A random walk is a mathematical model with separate steps. Brownian motion is the real jitter of a small particle. Seen over times much longer than a single step, the two look the same. Mathematicians also use the name Brownian motion for the limit of ever shorter and more frequent steps.", he: "הילוך אקראי הוא מודל מתמטי עם צעדים נפרדים. תנועה בראונית היא הריצוד האמיתי של חלקיק קטן. כשמסתכלים על זמנים ארוכים בהרבה מצעד אחד, השניים נראים אותו דבר. מתמטיקאים משתמשים בשם תנועה בראונית גם לגבול של צעדים קצרים ותכופים יותר ויותר." },
    },
    {
      question: { en: "Are stock prices a random walk?", he: "האם מחירי מניות הם הילוך אקראי?" },
      answer: { en: "Roughly, over days and months, which is why it is so hard to predict them. But large jumps are more common than the bell curve allows, and calm and wild periods come in stretches, so the plain model is only a first guess.", he: "בערך, לאורך ימים וחודשים, ולכן קשה כל כך לחזות אותם. אבל קפיצות גדולות נפוצות יותר ממה שעקומת הפעמון מרשה, ותקופות שקטות וסוערות באות ברצף, ולכן המודל הפשוט הוא רק ניחוש ראשון." },
    },
  ],
  related: ["brownian-motion", "diffusion", "einstein-relation", "mean-free-path", "fluctuation", "poincare-recurrence", "multiplicity"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Random_walk", label: { en: "Random walks: average distance, return, gambler's ruin, uses", he: "הילוכים אקראיים: המרחק הממוצע, חזרה, חורבן המהמר, שימושים" }, publisher: "Wikipedia" },
    { url: "https://mathworld.wolfram.com/PolyasRandomWalkConstants.html", label: { en: "The chance to return in three and more dimensions", he: "הסיכוי לחזור בשלושה ממדים ויותר" }, publisher: "MathWorld" },
    { url: "https://www.scientificamerican.com/article/this-mathematician-proved-the-random-walk-theorem-to-clear-his-name-as-a/", label: { en: "How Pólya came to his theorem", he: "איך הגיע פוליה למשפט שלו" }, publisher: "Scientific American" },
    { url: "https://telescoper.blog/2009/10/24/a-random-walk/", label: { en: "Pearson's question and Rayleigh's answer", he: "השאלה של פירסון והתשובה של ריילי" }, publisher: "Peter Coles" },
    { url: "https://arxiv.org/pdf/0705.1951", label: { en: "Duplantier on Bachelier, Smoluchowski and random walks", he: "דופלנטייה על בשלייה, סמולוכובסקי והילוכים אקראיים" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Worm-like_chain", label: { en: "DNA as a chain: how long it keeps its direction", he: "‏DNA כשרשרת: לאורך איזה מרחק הוא שומר על הכיוון שלו" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Escherichia_coli", label: { en: "Size and genome of the bacterium", he: "הגודל והגנום של החיידק" }, publisher: "Wikipedia" },
  ],
};
