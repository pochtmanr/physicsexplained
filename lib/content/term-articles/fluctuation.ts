import type { TermArticle } from "./types";

const FLUCTUATIONS = { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" } as const;
const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;
const MICROSTATES = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;

export const fluctuation: TermArticle = {
  seo: {
    title: { en: "What Is a Fluctuation in Physics? Size, Causes, Examples", he: "מהי תנודה בפיזיקה? גודל, סיבות ודוגמאות" },
    description: { en: "A fluctuation is a random departure of a quantity from its average, even at rest. Why it falls as one over the square root of N, and where it can be seen.", he: "תנודה היא סטייה אקראית של גודל מהממוצע שלו, גם במנוחה. למה היא קטנה כמו אחד חלקי השורש של N, ואיפה אפשר לראות אותה." },
  },
  definition: [
    { en: "A fluctuation is a random departure of a quantity from its average value. Count the air molecules in a small box a few times. Now there are some more than the average, now some fewer. Nothing outside causes this. The molecules move, and nobody arranges how many are in the box.", he: "תנודה (פלוקטואציה) היא סטייה אקראית של גודל מהערך הממוצע שלו. ספרו כמה פעמים את מולקולות האוויר בתיבה קטנה. פעם יש קצת יותר מהממוצע, פעם קצת פחות. שום דבר מבחוץ לא גורם לזה. המולקולות נעות, ואיש לא קובע כמה מהן יהיו בתיבה." },
    { en: "Every quantity that is a sum over many molecules does the same: the energy of a cup of tea in a room, the pressure on a wall, the voltage of a resistor. Its size is given by the root mean square, the square root of the average squared deviation. For a count of $N$ independent particles the rule is short. The typical deviation is $\\sqrt{N}$.", he: "כל גודל שהוא סכום על הרבה מולקולות מתנהג כך: האנרגיה של כוס תה בחדר, הלחץ על קיר, המתח על נגד. את עוצמת התנודה מודדים בשורש של ממוצע הריבועים: מעלים כל סטייה בריבוע, לוקחים ממוצע ומוציאים שורש. לספירה של $N$ חלקיקים בלתי תלויים יש כלל קצר. הסטייה האופיינית היא $\\sqrt{N}$." },
    {
      scene: "WestgrenCountsScene",
      caption: { en: "Gold particles in a drop of water, counted every 1.39 seconds. These are real counts, made by Arne Westgren. The upper part shows 73 looks in a row, the lower part how often each number came up in all 1583. The dots of the law need one number only, the mean. Move the slider and see which mean fits.", he: "חלקיקי זהב בטיפת מים, שנספרו כל 1.39 שניות. אלה ספירות אמיתיות, של ארנה וסטגרן. החלק העליון מראה 73 הצצות ברצף, והתחתון כמה פעמים הופיע כל מספר בכל 1583 ההצצות. הנקודות של החוק צריכות מספר אחד בלבד, הממוצע. הזיזו את המחוון וראו איזה ממוצע מתאים." },
    },
    { en: "The particles were in balance with the water all along. So [[term:thermal-equilibrium|thermal equilibrium]] does not mean that nothing happens. It means that the averages stay put, while the values themselves go on wandering around them.", he: "החלקיקים היו כל הזמן בשיווי משקל עם המים. מכאן ש[[term:thermal-equilibrium|שיווי משקל תרמי]] אין פירושו ששום דבר לא קורה. פירושו שהממוצעים נשארים במקומם, והערכים עצמם ממשיכים לנדוד סביבם." },
  ],
  sections: [
    {
      title: { en: "The square-root rule", he: "כלל השורש הריבועי" },
      blocks: [
        { en: "Why the square root? Each molecule adds its own bit of chance, in one direction or the other. Most of these bits cancel, and what is left over grows more slowly than the number of molecules, just as in a [[term:random-walk|random walk]]. With four times as many molecules the leftover is twice as large.", he: "למה דווקא שורש? כל מולקולה מוסיפה קצת מקריות משלה, לכיוון אחד או לכיוון האחר. רוב התרומות האלה מתקזזות, ומה שנשאר גדל לאט יותר ממספר המולקולות, בדיוק כמו ב[[term:random-walk|הילוך אקראי]]. כשיש פי ארבע מולקולות, השארית גדולה רק פי שניים." },
        { en: "As a *share* of the whole, it therefore shrinks: $\\sqrt{N}/N = 1/\\sqrt{N}$. A cube of air with an edge of 50 nm holds about 3000 molecules, and their number varies by 1.8%. Half a litre of air, one breath, holds $1.2\\times10^{22}$. There the share is about $10^{-11}$, and no gauge will ever show it.", he: "כ*חלק* מהשלם היא אפוא מצטמצמת: $\\sqrt{N}/N = 1/\\sqrt{N}$. בקוביית אוויר שאורך הצלע שלה ⁦50 nm⁩ יש כ־3000 מולקולות, והמספר שלהן משתנה ב־1.8%. בחצי ליטר אוויר, נשימה אחת, יש $1.2\\times10^{22}$. שם החלק הוא בערך $10^{-11}$, ושום מכשיר לא יראה אותו לעולם." },
        {
          scene: "FluctuationScalingScene",
          caption: { en: "The more atoms, the steadier the energy. The energy of a gas in a heat bath wanders within a band. On a fixed scale the trace flattens as atoms are added. Let the scale follow the spread, and the same restless trace comes back, even for 10²³ atoms.", he: "ככל שיש יותר אטומים, האנרגיה יציבה יותר. האנרגיה של גז באמבט חום נודדת בתוך רצועה. בקנה מידה קבוע העקומה משתטחת כשמוסיפים אטומים. תנו לקנה המידה לעקוב אחרי הפיזור, ואותה עקומה חסרת מנוחה חוזרת, אפילו ב־⁦10²³⁩ אטומים." },
        },
        { en: "This is why thermodynamics can speak of *the* energy and *the* pressure of a gas. The spread in joules grows with every added atom, but its share of the total sinks out of sight. The rule needs parts that are nearly independent. Where they act together over long distances, the deviations are far larger.", he: "לכן התרמודינמיקה יכולה לדבר על *האנרגיה* ועל *הלחץ* של גז. הפיזור בג׳אולים גדל עם כל אטום שנוסף, אבל חלקו בסך הכול נעלם מהעין. הכלל דורש שהחלקים יהיו כמעט בלתי תלויים. כשהם פועלים יחד על פני מרחקים ארוכים, הסטיות גדולות בהרבה." },
      ],
    },
    {
      title: { en: "A large response, a large fluctuation", he: "תגובה גדולה, תנודה גדולה" },
      blocks: [
        { en: "For other quantities the size follows from something that can be looked up in a table. A body that takes in much heat for each degree also has an energy that wanders widely. With the [[term:molar-heat-capacity|heat capacity]] $C_V$ of the whole body, $\\langle(\\Delta E)^2\\rangle = k_BT^2C_V$. The proof takes three lines and is on the page about [[/thermodynamics/fluctuations-and-dissipation|fluctuations and dissipation]].", he: "אצל גדלים אחרים, עוצמת התנודה נובעת ממשהו שאפשר למצוא בטבלה. גוף שקולט הרבה חום לכל מעלה הוא גם גוף שהאנרגיה שלו נודדת הרבה. אם [[term:molar-heat-capacity|קיבול החום]] של הגוף כולו הוא $C_V$, אז $\\langle(\\Delta E)^2\\rangle = k_BT^2C_V$. ההוכחה היא בת שלוש שורות ונמצאת בעמוד על [[/thermodynamics/fluctuations-and-dissipation|תנודות ודיסיפציה]]." },
        { en: "Volume works in the same way. What is easy to squeeze also swells and shrinks a lot by itself. Take a cube of water with an edge of 10 nm at 300 K, about 33,000 molecules. Its energy wanders by as much as half a degree of warming would add. Its volume wanders by 0.14%.", he: "כך גם הנפח. מה שקל לדחוס גם מתנפח ומתכווץ הרבה מעצמו. קחו קובייה של מים שאורך הצלע שלה ⁦10 nm⁩, ב־⁦300 K⁩, כ־33,000 מולקולות. האנרגיה שלה נודדת בשיעור שחימום בחצי מעלה היה מוסיף. הנפח שלה נודד ב־0.14%." },
        { en: "The pattern goes on for things that move. Whatever brakes a motion also shakes it at random, and the exact link is the [[term:fluctuation-dissipation-theorem|fluctuation–dissipation theorem]].", he: "אותו דפוס נמשך בדברים שנעים. כל מה שבולם תנועה גם מנער אותה באקראי, והקשר המדויק הוא [[term:fluctuation-dissipation-theorem|משפט התנודות והדיסיפציה]]." },
      ],
    },
    {
      title: { en: "Where you can see them", he: "איפה אפשר לראות אותן" },
      blocks: [
        { en: "Look up on a clear day. Perfectly even air would let sunlight pass straight through. The air is not even, because the number of molecules differs a little from one tiny region to the next, and this unevenness scatters light sideways. Blue light is scattered more than red, and so the sky is blue.", he: "הביטו למעלה ביום בהיר. אוויר אחיד לגמרי היה נותן לאור השמש לעבור ישר דרכו. האוויר לא אחיד, כי מספר המולקולות שונה מעט מאזור זעיר אחד לשכנו, ואי־האחידות הזאת מפזרת אור לצדדים. אור כחול מתפזר יותר מאדום, ולכן השמיים כחולים." },
        { en: "At one point these differences grow enormous. Near the critical point of a fluid, where liquid and gas become the same, squeezing costs almost nothing, and the density varies over lengths far longer than the gaps between molecules, long enough to scatter light. The clear fluid turns milky. This is [[term:critical-opalescence|critical opalescence]], described on the page about [[/thermodynamics/critical-phenomena-and-universality|critical points]].", he: "בנקודה אחת ההבדלים האלה גדלים מאוד. ליד הנקודה הקריטית של זורם, שבה הנוזל והגז נעשים זהים, הדחיסה לא עולה כמעט כלום, והצפיפות משתנה על פני מרחקים ארוכים בהרבה מהרווחים שבין המולקולות, ארוכים מספיק כדי לפזר אור. הזורם הצלול נעשה חלבי. זוהי [[term:critical-opalescence|אופלסצנציה קריטית]], והיא מתוארת בעמוד על [[/thermodynamics/critical-phenomena-and-universality|הנקודות הקריטיות]]." },
        { en: "A grain of dust in water is pushed about by the uneven blows of the molecules. That is [[term:brownian-motion|Brownian motion]]. And in every electronic amplifier the random motion of charges can be heard as a hiss, the [[term:johnson-noise|Johnson noise]].", he: "גרגיר אבק במים נדחף לכאן ולכאן, כי המולקולות מכות בו באופן לא אחיד. זוהי [[term:brownian-motion|תנועה בראונית]]. ובכל מגבר אלקטרוני אפשר לשמוע את התנועה האקראית של המטענים כרחש, [[term:johnson-noise|רעש ג׳ונסון]]." },
      ],
    },
    {
      title: { en: "From a nuisance to a proof", he: "ממטרד להוכחה" },
      blocks: [
        { en: "[[person:josiah-willard-gibbs|Willard Gibbs]] had the formula for the energy in his book of 1902. He remarked that such deviations are, for an observer, vanishing quantities. In 1904 [[person:albert-einstein|Albert Einstein]] found the same formula by himself and asked the opposite question: is there any system in which the deviation is large? He tried it on the heat radiation in a small box.", he: "ל[[person:josiah-willard-gibbs|וילארד גיבס]] הייתה הנוסחה לאנרגיה בספרו מ־1902. הוא העיר שסטיות כאלה הן, בשביל צופה, גדלים אפסיים. ב־1904 מצא [[person:albert-einstein|אלברט איינשטיין]] את אותה נוסחה בעצמו, ושאל את השאלה ההפוכה: האם יש מערכת שבה הסטייה גדולה? הוא ניסה את זה על קרינת החום בתיבה קטנה." },
        { en: "[[person:marian-smoluchowski|Marian Smoluchowski]] saw that a count of particles would do. If matter is made of independent particles, a small volume must hold 0, 1, 2 or more of them with the chances of the Poisson law, and the changes from look to look must follow from [[term:diffusion|diffusion]]. The first counts to be compared with this were those of The Svedberg in Sweden. Later Westgren made the longer series of the figure above to test it.", he: "[[person:marian-smoluchowski|מריאן סמולוכובסקי]] ראה שדי בספירה של חלקיקים. אם החומר עשוי מחלקיקים בלתי תלויים, בנפח קטן חייבים להיות 0, 1, 2 או יותר מהם בהסתברויות של חוק פואסון, והשינויים מהצצה להצצה חייבים לנבוע מ[[term:diffusion|דיפוזיה]]. הספירות הראשונות שהושוו לזה היו של תאודור סוודברג בשוודיה. אחר כך ערך וסטגרן, כדי לבחון את החוק, את הסדרה הארוכה יותר שבאיור למעלה." },
        { en: "The counts agreed. The deviations that had seemed a flaw of the theory had become evidence that atoms exist. They also changed what the [[term:second-law-of-thermodynamics|second law]] says: for a few particles, a step against it is not impossible, only less likely than a step with it.", he: "הספירות הסכימו. הסטיות, שנראו כמו פגם בתאוריה, נעשו עדות לקיומם של האטומים. הן גם שינו את מה שאומר [[term:second-law-of-thermodynamics|החוק השני]]: כשיש חלקיקים מעטים, צעד נגדו אינו בלתי אפשרי, רק סביר פחות מצעד לפיו." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{\\Delta N}{N} = \\frac{1}{\\sqrt{N}}",
      text: { en: "The typical deviation of a count of independent particles, as a share of the mean.", he: "הסטייה האופיינית של ספירת חלקיקים בלתי תלויים, כחלק מהממוצע." },
      topic: MICROSTATES,
    },
    {
      tex: "\\langle(\\Delta E)^2\\rangle = k_BT^2\\,C_V",
      text: { en: "The mean square deviation of the energy of a body in a heat bath. C_V is the heat capacity of the whole body.", he: "ממוצע הריבוע של סטיית האנרגיה, לגוף באמבט חום. ⁦C_V⁩ הוא קיבול החום של הגוף כולו." },
      topic: FLUCTUATIONS,
    },
    {
      tex: "P(n) = \\frac{\\nu^{n}}{n!}\\,e^{-\\nu}",
      text: { en: "The Poisson law: the chance of finding n independent particles where ν are found on average.", he: "חוק פואסון: ההסתברות למצוא n חלקיקים בלתי תלויים במקום שבו נמצאים בממוצע ν." },
    },
    {
      tex: "\\langle(\\Delta E)^2\\rangle = \\frac{\\partial^2 \\ln Z}{\\partial\\beta^2}",
      text: { en: "The same mean square from the partition function Z, with β = 1/k_BT.", he: "אותו ממוצע ריבוע מתוך פונקציית החלוקה Z, כאשר ⁦β = 1/k_BT⁩." },
      topic: PARTITION,
    },
  ],
  table: {
    title: { en: "How large the wandering is", he: "כמה גדולה הנדידה" },
    intro: { en: "Typical deviations at 300 K, unless the row says otherwise.", he: "סטיות אופייניות ב־⁦300 K⁩, אלא אם כתוב בשורה אחרת." },
    header: [{ en: "What wanders", he: "מה נודד" }, { en: "Where", he: "איפה" }, { en: "Typical deviation", he: "סטייה אופיינית" }],
    rows: [
      [{ en: "Number of molecules", he: "מספר המולקולות" }, { en: "Cube of air, edge 50 nm", he: "קוביית אוויר, צלע ⁦50 nm⁩" }, { en: "1.8% of 3000", he: "1.8% מתוך 3000" }],
      [{ en: "Number of molecules", he: "מספר המולקולות" }, { en: "One breath, half a litre", he: "נשימה אחת, חצי ליטר" }, { en: "about 10⁻⁹ %", he: "בערך ⁦10⁻⁹ %⁩" }],
      [{ en: "Energy", he: "אנרגיה" }, { en: "Gas of 100 atoms", he: "גז של 100 אטומים" }, { en: "8.2%", he: "8.2%" }],
      [{ en: "Energy", he: "אנרגיה" }, { en: "Gas of 10²³ atoms", he: "גז של ⁦10²³⁩ אטומים" }, { en: "2.6 × 10⁻¹⁰ %", he: "⁦2.6 × 10⁻¹⁰ %⁩" }],
      [{ en: "Volume", he: "נפח" }, { en: "Cube of water, edge 10 nm", he: "קוביית מים, צלע ⁦10 nm⁩" }, { en: "0.14%", he: "0.14%" }],
      [{ en: "Gold particles in view", he: "חלקיקי זהב בשדה הראייה" }, { en: "Westgren's cell, mean 1.43", he: "התא של וסטגרן, ממוצע 1.43" }, { en: "1.2 particles", he: "1.2 חלקיקים" }],
      [{ en: "Voltage", he: "מתח" }, { en: "Resistor of 10 kΩ, bandwidth 10 kHz", he: "נגד של ⁦10 kΩ⁩, רוחב פס ⁦10 kHz⁩" }, { en: "1.3 µV", he: "⁦1.3 µV⁩" }],
    ],
  },
  timeline: [
    { year: "1902", title: { en: "Gibbs has the formula", he: "לגיבס יש הנוסחה" }, text: { en: "[[person:josiah-willard-gibbs|Willard Gibbs]] publishes the spread of the energy of a body in a heat bath, and calls it too small to observe.", he: "[[person:josiah-willard-gibbs|וילארד גיבס]] מפרסם את הפיזור של האנרגיה לגוף באמבט חום, וקובע שהוא קטן מכדי לצפות בו." } },
    { year: "1904", title: { en: "Einstein looks for a visible case", he: "איינשטיין מחפש מקרה שאפשר לראות" }, text: { en: "[[person:albert-einstein|Einstein]] derives the formula again and applies it to radiation in a small box.", he: "[[person:albert-einstein|איינשטיין]] גוזר שוב את הנוסחה ומחיל אותה על קרינה בתיבה קטנה." } },
    { year: "1905–1906", title: { en: "The wandering grain", he: "הגרגיר הנודד" }, text: { en: "Einstein and [[person:marian-smoluchowski|Smoluchowski]] explain [[term:brownian-motion|Brownian motion]] by uneven blows of molecules.", he: "איינשטיין ו[[person:marian-smoluchowski|סמולוכובסקי]] מסבירים את ה[[term:brownian-motion|תנועה הבראונית]] במכות לא אחידות של מולקולות." } },
    { year: "1908", title: { en: "Milky fluids", he: "זורמים חלביים" }, text: { en: "Smoluchowski explains the cloudiness of a fluid at its critical point by fluctuations of its density.", he: "סמולוכובסקי מסביר את העכירות של זורם בנקודה הקריטית שלו בתנודות של הצפיפות." } },
    { year: "1910", title: { en: "Light on uneven matter", he: "אור על חומר לא אחיד" }, text: { en: "Einstein works out how much light such fluctuations scatter, and connects the result with the blue of the sky.", he: "איינשטיין מחשב כמה אור מפזרות תנודות כאלה, וקושר את התוצאה לכחול של השמיים." } },
    { year: "1927", title: { en: "The hiss of a resistor", he: "הרחש של נגד" }, text: { en: "[[person:john-b-johnson|John B. Johnson]] reports a fluctuating voltage in ordinary resistors, with nothing connected to them.", he: "[[person:john-b-johnson|ג׳ון ב׳ ג׳ונסון]] מדווח על מתח מתנודד בנגדים רגילים, ששום דבר לא מחובר אליהם." } },
  ],
  questions: [
    { question: { en: "Is a fluctuation an error of measurement?", he: "האם תנודה היא שגיאת מדידה?" }, answer: { en: "No. The quantity itself changes from one moment to the next. A better instrument shows a fluctuation more clearly, while a measuring error becomes smaller.", he: "לא. הגודל עצמו משתנה מרגע לרגע. מכשיר טוב יותר מראה תנודה בבירור רב יותר, ואילו שגיאת מדידה קטנה אצלו." } },
    { question: { en: "Do fluctuations break the second law of thermodynamics?", he: "האם תנודות מפרות את החוק השני של התרמודינמיקה?" }, answer: { en: "For a short time and a few particles the entropy can go down. The [[term:second-law-of-thermodynamics|second law]] speaks of averages and of large bodies. Nobody can collect such chance decreases and make an engine of them, because the engine itself is shaken in the same way.", he: "לזמן קצר ובמספר קטן של חלקיקים, האנטרופיה יכולה לרדת. [[term:second-law-of-thermodynamics|החוק השני]] מדבר על ממוצעים ועל גופים גדולים. איש לא יכול לאסוף ירידות מקריות כאלה ולבנות מהן מנוע, כי גם המנוע עצמו מתנער באותה צורה." } },
    { question: { en: "Do they stop at absolute zero?", he: "האם הן נפסקות באפס המוחלט?" }, answer: { en: "The thermal ones described here do, since they are proportional to the temperature or to its square. Quantum mechanics leaves some jitter even at [[term:absolute-zero|absolute zero]], for example in the position of an atom in a crystal.", he: "התנודות התרמיות שמתוארות כאן כן, כי הן פרופורציונליות לטמפרטורה או לריבוע שלה. מכניקת הקוונטים משאירה ריצוד מסוים גם ב[[term:absolute-zero|אפס המוחלט]], למשל במקום של אטום בגביש." } },
    { question: { en: "Why is the deviation squared before it is averaged?", he: "למה מעלים את הסטייה בריבוע לפני שלוקחים ממוצע?" }, answer: { en: "The plain average of the deviations is zero, since they lie on both sides of the mean. Squares are never negative, so they do not cancel. Taking the root at the end brings back the original unit.", he: "הממוצע הפשוט של הסטיות הוא אפס, כי הן נמצאות משני צדי הממוצע. ריבועים אף פעם אינם שליליים, ולכן הם לא מתקזזים. השורש שמוציאים בסוף מחזיר את היחידה המקורית." } },
  ],
  related: ["fluctuation-dissipation-theorem", "brownian-motion", "johnson-noise", "critical-opalescence", "random-walk", "canonical-ensemble", "molar-heat-capacity", "thermal-equilibrium"],
  links: [
    { url: "https://archive.org/details/dli.ernet.285281", label: { en: "S. Chandrasekhar, Stochastic Problems in Physics and Astronomy (1943), in N. Wax, Selected Papers on Noise and Stochastic Processes", he: "ס׳ צ׳נדראסקאר, בעיות סטוכסטיות בפיזיקה ובאסטרונומיה (1943), בתוך: נ׳ וקס, מאמרים נבחרים על רעש ותהליכים סטוכסטיים" }, publisher: "Internet Archive" },
    { url: "https://arxiv.org/abs/1606.04890", label: { en: "L. Peliti and R. Rechtman, Einstein's Approach to Statistical Mechanics: The 1902–04 Papers", he: "ל׳ פליטי ור׳ רכטמן, הגישה של איינשטיין למכניקה הסטטיסטית: המאמרים של ⁦1902–04⁩" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Thermal_fluctuations", label: { en: "Thermal fluctuations", he: "תנודות תרמיות" }, publisher: "Wikipedia" },
    { url: "https://indico.cern.ch/event/425383/attachments/902988/1273850/lect.12.pdf", label: { en: "N. Straumann, Einstein's Impact on the Physics of the Twentieth Century", he: "נ׳ שטראומן, השפעתו של איינשטיין על הפיזיקה של המאה העשרים" }, publisher: "CERN" },
  ],
};
