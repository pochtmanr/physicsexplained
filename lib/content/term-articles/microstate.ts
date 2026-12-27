import type { TermArticle } from "./types";

const COUNTING = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;
const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;

export const microstate: TermArticle = {
  seo: {
    title: { en: "What Is a Microstate? Definition and Simple Examples", he: "מהו מיקרו־מצב? הגדרה ודוגמאות פשוטות" },
    description: { en: "A microstate is one exact arrangement of a system, down to the last molecule. Examples with dice, cards and gases, and how many microstates there are.", he: "מיקרו־מצב הוא סידור מדויק אחד של מערכת, עד המולקולה האחרונה. דוגמאות מקוביות, קלפים וגזים, וכמה מיקרו־מצבים יש." },
  },
  definition: [
    { en: "A microstate is one complete and exact arrangement of a system, with nothing left out. For two dice it is what the first die shows and what the second shows. For a gas it is the place and the velocity of every molecule at one moment.", he: "מיקרו־מצב הוא סידור אחד, מלא ומדויק, של מערכת, בלי להשמיט דבר. בשתי קוביות זה מה שמראה הקובייה הראשונה ומה שמראה השנייה. בגז זה המקום והמהירות של כל מולקולה ברגע אחד." },
    { en: "The figure writes one out. Each molecule has a line of its own in the table, and the whole table is one microstate. A moment later every number in it is different, and the gas is in another microstate.", he: "האיור כותב מיקרו־מצב אחד במלואו. לכל מולקולה יש שורה משלה בטבלה, והטבלה כולה היא מיקרו־מצב אחד. רגע אחר כך כל מספר בה שונה, והגז נמצא במיקרו־מצב אחר." },
    {
      scene: "GasListScene",
      caption: { en: "A few molecules, and the list that describes them completely. The table holds the place and the velocity of each nitrogen molecule in a flat box 10 nm wide. It changes all the time, while the energy it adds up to stays the same. Add a molecule, and the list grows by a line.", he: "כמה מולקולות, והרשימה שמתארת אותן במלואן. הטבלה מחזיקה את המקום ואת המהירות של כל מולקולת חנקן בתיבה שטוחה ברוחב ⁦10 nm⁩. היא משתנה כל הזמן, אבל האנרגיה שמתקבלת ממנה נשארת אותה אנרגיה. הוסיפו מולקולה, והרשימה תתארך בשורה." },
    },
    { en: "Nobody ever reads such a list for a real gas. The idea is useful because microstates can be *counted*. What you can measure from outside is called the [[term:macrostate|macrostate]], and the number of microstates that fit it decides how likely it is and how large its [[term:entropy|entropy]] is.", he: "איש לא קורא רשימה כזאת של גז אמיתי. הרעיון שימושי כי מיקרו־מצבים אפשר *לספור*. מה שאפשר למדוד מבחוץ נקרא [[term:macrostate|מאקרו־מצב]], ומספר המיקרו־מצבים שמתאימים לו קובע כמה הוא סביר ומה גודל ה[[term:entropy|אנטרופיה]] שלו." },
  ],
  sections: [
    {
      title: { en: "Two dice: the exact result and the sum", he: "שתי קוביות: התוצאה המדויקת והסכום" },
      blocks: [
        { en: "Roll two dice, one large and one small. The first can fall in six ways, and for each of them the second can fall in six. That makes 36 microstates, each as likely as any other. If you only write down the sum, you have named a macrostate. The sum 12 has one microstate, 6 and 6. The sum 11 has two, because the five can be on either die. The sum 7 has six.", he: "הטילו שתי קוביות, אחת גדולה ואחת קטנה. הראשונה יכולה ליפול בשש דרכים, ועל כל אחת מהן השנייה יכולה ליפול בשש. אלה 36 מיקרו־מצבים, כולם סבירים באותה מידה. אם רושמים רק את הסכום, נוקבים במאקרו־מצב. לסכום 12 יש מיקרו־מצב אחד, 6 ו־6. לסכום 11 יש שניים, כי החמש יכול להיות על כל אחת מהקוביות. לסכום 7 יש שישה." },
        {
          scene: "DiceGridScene",
          caption: { en: "Every square is one microstate of two dice. Choose a sum, and the results that give it are marked. The bars show the chance of each sum by counting, the rings the share found in 3600 simulated throws. Then count 5 + 6 and 6 + 5 as a single result, and see the bars miss the rings.", he: "כל משבצת היא מיקרו־מצב אחד של שתי קוביות. בחרו סכום, והתוצאות שנותנות אותו יסומנו. העמודות מראות את הסיכוי של כל סכום לפי ספירה, והטבעות את החלק שהתקבל ב־3600 הטלות מדומות. אחר כך ספרו את 5 + 6 ואת 6 + 5 כתוצאה אחת, וראו איך העמודות מחטיאות את הטבעות." },
        },
        { en: "It is easy to get the list wrong. [[person:gottfried-wilhelm-leibniz|Gottfried Wilhelm Leibniz]], one of the inventors of calculus, wrote that with two dice it is as easy to throw twelve as eleven, \"because one or the other can be done in only one manner\". He took 5 and 6 for a single result. Real dice throw eleven twice as often. The dice need not be of different sizes for that: they are two objects, whether or not you can tell which is which.", he: "קל לטעות ברשימה. [[person:gottfried-wilhelm-leibniz|גוטפריד וילהלם לייבניץ]], מממציאי החשבון האינפיניטסימלי, כתב שבשתי קוביות קל להטיל שנים־עשר כמו אחד־עשר, ״כי כל אחד מהם יכול להיעשות רק באופן אחד״. הוא ראה ב־5 וב־6 תוצאה יחידה. קוביות אמיתיות נותנות אחד־עשר בתדירות כפולה. הן לא צריכות להיות בגדלים שונים בשביל זה: הן שני עצמים, בין שאפשר להבחין מי היא מי ובין שלא." },
      ],
    },
    {
      title: { en: "How long the list is for a gas", he: "כמה ארוכה הרשימה של גז" },
      blocks: [
        { en: "A molecule moves in three directions, so its place takes three numbers and its velocity three more. For $N$ simple molecules the list has $6N$ numbers. For one mole that is $3.6\\times10^{24}$. If you read a million million of them every second, you would need about 114,000 years for a single microstate.", he: "מולקולה נעה בשלושה כיוונים, ולכן המקום שלה דורש שלושה מספרים והמהירות שלה עוד שלושה. ל־$N$ מולקולות פשוטות יש ברשימה $6N$ מספרים. במול אחד אלה $3.6\\times10^{24}$. אילו קראתם מיליון מיליון מהם בכל שנייה, הייתם צריכים בערך 114,000 שנים למיקרו־מצב אחד." },
        { en: "Physicists picture the list as one point in a space with $6N$ directions, called [[term:phase-space|phase space]]. (They use [[term:momentum|momentum]] there instead of velocity.) As the molecules move, the point travels. The microstate at one moment, together with the laws of motion, fixes all the later ones.", he: "פיזיקאים מציירים את הרשימה כנקודה אחת במרחב שיש לו $6N$ כיוונים, שנקרא [[term:phase-space|מרחב הפאזה]]. (במקום מהירות משתמשים שם ב[[term:momentum|תנע]].) כשהמולקולות נעות, הנקודה נודדת. המיקרו־מצב ברגע אחד, יחד עם חוקי התנועה, קובע את כל אלה שיבואו אחריו." },
        { en: "The list depends on what you need to describe. Molecules that turn or vibrate need more numbers. For a crystal of small magnets, where only their directions matter, a microstate is a row such as up, down, down, up.", he: "הרשימה תלויה במה שצריך לתאר. מולקולות שמסתובבות או רוטטות דורשות עוד מספרים. בגביש של מגנטים קטנים, שבו רק הכיוונים שלהם חשובים, מיקרו־מצב הוא שורה כמו למעלה, למטה, למטה, למעלה." },
      ],
    },
    {
      title: { en: "How many microstates there are", he: "כמה מיקרו־מצבים יש" },
      blocks: [
        { en: "Dice have a definite number of results. Places and velocities do not: between any two values there is always another. In classical physics you have to cut phase space into small cells and count the cells. [[person:ludwig-boltzmann|Boltzmann]] did so in 1877 as a device, with cells of any size he liked.", he: "לקוביות יש מספר מוגדר של תוצאות. למקומות ולמהירויות אין: בין כל שני ערכים תמיד יש עוד אחד. בפיזיקה הקלאסית צריך לחתוך את מרחב הפאזה לתאים קטנים ולספור את התאים. [[person:ludwig-boltzmann|בולצמן]] עשה זאת ב־1877 כאמצעי עזר, עם תאים בכל גודל שרצה." },
        { en: "Quantum physics sets the size. A microstate is then a quantum state of the whole system, and a body with limited energy in a limited space has a finite number of them. To each such state there corresponds a cell of phase space of size $h$, the [[term:planck-constant|Planck constant]], for every direction of motion. With [[person:max-planck|Max Planck]]'s cells the counting gives definite results that can be tested.", he: "את הגודל קובעת פיזיקת הקוונטים. מיקרו־מצב הוא אז מצב קוונטי של המערכת כולה, ולגוף עם אנרגיה מוגבלת במקום מוגבל יש מספר סופי של מצבים כאלה. לכל מצב כזה מתאים תא של מרחב הפאזה שגודלו $h$, [[term:planck-constant|קבוע פלאנק]], לכל כיוון תנועה. עם התאים של [[person:max-planck|מקס פלאנק]] הספירה נותנת תוצאות מוגדרות שאפשר לבחון." },
        { en: "The numbers are far beyond everyday ones. A mole of argon at 25 °C and 1 bar has an entropy of 154.8 J/K. That means about $10^{4.9\\times10^{24}}$ microstates, a one followed by $4.9\\times10^{24}$ zeros. The [[/thermodynamics/boltzmanns-entropy-formula|topic on Boltzmann's formula]] shows how entropy and this number are tied together.", he: "המספרים רחוקים מאוד ממספרים של יום־יום. למול של ארגון ב־⁦25 °C⁩ וב־⁦1 bar⁩ יש אנטרופיה של ⁦154.8 J/K⁩. פירוש הדבר בערך $10^{4.9\\times10^{24}}$ מיקרו־מצבים, אחת שאחריה $4.9\\times10^{24}$ אפסים. [[/thermodynamics/boltzmanns-entropy-formula|העמוד על הנוסחה של בולצמן]] מראה איך האנטרופיה והמספר הזה קשורים." },
      ],
    },
    {
      title: { en: "When two microstates are the same", he: "מתי שני מיקרו־מצבים הם אותו אחד" },
      blocks: [
        { en: "Exchange two dice, and 5 and 6 becomes 6 and 5: a new microstate. Exchange two atoms of the same kind, and nothing at all has changed. Identical atoms carry no labels, not even hidden ones, so in quantum physics the two lists are one and the same microstate. Forgetting this gives a gas the wrong entropy, a puzzle known as the [[term:gibbs-paradox|Gibbs paradox]].", he: "החליפו בין שתי קוביות, ו־5 ו־6 הופך ל־6 ו־5: מיקרו־מצב חדש. החליפו בין שני אטומים מאותו סוג, ושום דבר לא השתנה. אטומים זהים לא נושאים תוויות, גם לא נסתרות, ולכן בפיזיקת הקוונטים שתי הרשימות הן אותו מיקרו־מצב עצמו. מי ששוכח זאת מקבל לגז אנטרופיה שגויה, חידה שמכונה [[term:gibbs-paradox|פרדוקס גיבס]]." },
        { en: "It is a matter of experiment, just as with dice. In 1924 [[person:satyendra-nath-bose|Satyendra Nath Bose]] found the right law for the radiation of a hot body by counting the ways to share out photons without asking which photon is which.", he: "זה עניין לניסוי, בדיוק כמו בקוביות. ב־1924 מצא [[person:satyendra-nath-bose|סאטינדרה נאת בוז]] את החוק הנכון לקרינה של גוף חם כשספר את הדרכים לחלק פוטונים בלי לשאול איזה פוטון הוא איזה." },
      ],
    },
  ],
  formulas: [
    { tex: "6N", text: { en: "How many numbers fix a microstate of N simple molecules in classical physics: three for the place and three for the velocity of each.", he: "כמה מספרים קובעים מיקרו־מצב של N מולקולות פשוטות בפיזיקה הקלאסית: שלושה למקום ושלושה למהירות של כל אחת." }, topic: COUNTING },
    { tex: "\\Omega_{\\text{total}} = 6 \\times 6 = 36", text: { en: "Microstates of two dice. The numbers of ways of independent parts multiply.", he: "המיקרו־מצבים של שתי קוביות. מספרי הדרכים של חלקים בלתי תלויים מוכפלים." }, topic: COUNTING },
    { tex: "S = k_B \\ln \\Omega", text: { en: "Entropy from the number Ω of microstates that fit what is measured. The Boltzmann constant is 1.380649 × 10⁻²³ J/K.", he: "האנטרופיה מתוך המספר Ω של המיקרו־מצבים שמתאימים למה שנמדד. קבוע בולצמן הוא ⁦1.380649 × 10⁻²³ J/K⁩." }, topic: BOLTZMANN },
  ],
  table: {
    title: { en: "What a microstate lists, and how many there are", he: "מה מיקרו־מצב מפרט, וכמה כאלה יש" },
    intro: { en: "For matter, the number belongs to the state given in the first column.", he: "בחומר, המספר שייך למצב שכתוב בעמודה הראשונה." },
    header: [
      { en: "System", he: "המערכת" },
      { en: "One microstate says", he: "מיקרו־מצב אחד אומר" },
      { en: "Number of microstates", he: "מספר המיקרו־מצבים" },
    ],
    rows: [
      [{ en: "Two dice", he: "שתי קוביות" }, { en: "what each die shows", he: "מה מראה כל קובייה" }, "36"],
      [{ en: "Three dice", he: "שלוש קוביות" }, { en: "what each die shows", he: "מה מראה כל קובייה" }, "216"],
      [{ en: "Ten small magnets", he: "עשרה מגנטים קטנים" }, { en: "up or down, for each", he: "למעלה או למטה, לכל אחד" }, "1024"],
      [{ en: "A hand of five cards", he: "יד של חמישה קלפים" }, { en: "which five of the 52", he: "אילו חמישה מתוך ה־52" }, "2,598,960"],
      [{ en: "A shuffled pack", he: "חפיסה טרופה" }, { en: "the order of all 52 cards", he: "הסדר של כל 52 הקלפים" }, "8.07 × 10⁶⁷"],
      [{ en: "One mole of argon at 25 °C and 1 bar", he: "מול אחד של ארגון ב־⁦25 °C⁩ וב־⁦1 bar⁩" }, { en: "the quantum state of the whole gas", he: "המצב הקוונטי של הגז כולו" }, "10^(4.9 × 10²⁴)"],
    ],
  },
  timeline: [
    { year: { en: "Before 1642", he: "לפני 1642" }, title: { en: "Galileo lists the dice", he: "גלילאו מפרט את הקוביות" }, text: { en: "[[person:galileo-galilei|Galileo]] explains to gamblers why three dice give 10 a little more often than 9. Of the 216 results 27 add up to 10, and 25 to 9.", he: "[[person:galileo-galilei|גלילאו]] מסביר למהמרים למה שלוש קוביות נותנות 10 קצת יותר מאשר 9. מתוך 216 התוצאות, 27 מסתכמות ל־10 ו־25 ל־9." } },
    { year: "1860", title: { en: "Maxwell stops following molecules", he: "מקסוול מפסיק לעקוב אחרי מולקולות" }, text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] describes a gas by how many of its molecules have each speed, and not by what any one of them does.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מתאר גז לפי מספר המולקולות שיש לו בכל מהירות, ולא לפי מה שעושה מולקולה מסוימת." } },
    { year: "1877", title: { en: "Boltzmann's complexions", he: "הקומפלקסיות של בולצמן" }, text: { en: "[[person:ludwig-boltzmann|Boltzmann]] writes down the energy of each molecule in turn and calls such a list a *Komplexion*. He counts them: 7 molecules that share 7 portions of energy have 1716.", he: "[[person:ludwig-boltzmann|בולצמן]] רושם את האנרגיה של כל מולקולה בתורה וקורא לרשימה כזאת ⁦*Komplexion*⁩. הוא סופר אותן: ל־7 מולקולות שמתחלקות ב־7 מנות של אנרגיה יש 1716." } },
    { year: "1924", title: { en: "Photons without names", he: "פוטונים בלי שמות" }, text: { en: "[[person:satyendra-nath-bose|Bose]] counts the states of light as if photons had no identity, and obtains Planck's law of radiation. [[person:albert-einstein|Einstein]] extends the method to atoms.", he: "[[person:satyendra-nath-bose|בוז]] סופר את המצבים של האור כאילו לפוטונים אין זהות, ומקבל את חוק הקרינה של פלאנק. [[person:albert-einstein|איינשטיין]] מרחיב את השיטה לאטומים." } },
  ],
  questions: [
    { question: { en: "What is a microstate in simple words?", he: "מהו מיקרו־מצב, במילים פשוטות?" }, answer: { en: "It is one exact arrangement of all the parts of something. If you throw ten coins, the full row of heads and tails is a microstate, and \"six heads\" is not, because many rows have six heads.", he: "סידור מדויק אחד של כל החלקים של דבר. אם מטילים עשרה מטבעות, השורה המלאה של עץ ופלי היא מיקרו־מצב, ו״שישה עצים״ לא, כי בהרבה שורות יש שישה עצים." } },
    { question: { en: "What is the difference between a microstate and a macrostate?", he: "מה ההבדל בין מיקרו־מצב למאקרו־מצב?" }, answer: { en: "A microstate gives every detail. A [[term:macrostate|macrostate]] gives only what you measure, such as energy, volume and pressure. One macrostate usually covers a huge number of microstates.", he: "מיקרו־מצב נותן כל פרט. [[term:macrostate|מאקרו־מצב]] נותן רק את מה שמודדים, כמו אנרגיה, נפח ולחץ. מאקרו־מצב אחד מכסה בדרך כלל מספר עצום של מיקרו־מצבים." } },
    { question: { en: "Can a microstate be measured?", he: "האם אפשר למדוד מיקרו־מצב?" }, answer: { en: "For a few atoms held in a trap, nearly so. For a gas in a bottle, no: there are too many molecules, and in air each is hit about seven thousand million times a second. Statistical physics gets by without measuring microstates. It counts them.", he: "בכמה אטומים שמוחזקים במלכודת, כמעט. בגז שבבקבוק, לא: יש יותר מדי מולקולות, ובאוויר כל אחת סופגת מכה בערך שבעת אלפים מיליון פעמים בשנייה. הפיזיקה הסטטיסטית מסתדרת בלי למדוד מיקרו־מצבים. היא סופרת אותם." } },
    { question: { en: "Are all microstates equally likely?", he: "האם כל המיקרו־מצבים סבירים באותה מידה?" }, answer: { en: "For an isolated system in equilibrium this is assumed, and the assumption works. It is called the [[term:fundamental-postulate-of-statistical-mechanics|fundamental postulate]]. A system that exchanges energy with its surroundings prefers microstates of low energy.", he: "במערכת מבודדת בשיווי משקל מניחים זאת, וההנחה עובדת. היא נקראת [[term:fundamental-postulate-of-statistical-mechanics|הנחת היסוד]]. מערכת שמחליפה אנרגיה עם סביבתה מעדיפה מיקרו־מצבים של אנרגיה נמוכה." } },
    { question: { en: "Is a perfect crystal at absolute zero in one microstate?", he: "האם גביש מושלם באפס המוחלט נמצא במיקרו־מצב אחד?" }, answer: { en: "Ideally yes, and then its entropy is zero. Some solids keep several arrangements however cold they get, and have a [[term:residual-entropy|residual entropy]].", he: "במקרה האידאלי כן, והאנטרופיה שלו אז אפס. יש מוצקים ששומרים על כמה סידורים קרים ככל שיהיו, ויש להם [[term:residual-entropy|אנטרופיה שיורית]]." } },
  ],
  related: ["macrostate", "multiplicity", "fundamental-postulate-of-statistical-mechanics", "phase-space", "entropy", "ensemble", "boltzmann-entropy-formula"],
  links: [
    { url: "https://www.mdpi.com/1099-4300/17/4/1971", label: { en: "Sharp and Matschinsky, translation of Boltzmann's paper of 1877, with notes on his complexions", he: "שארפ ומצ׳ינסקי, תרגום המאמר של בולצמן מ־1877, עם הערות על הקומפלקסיות שלו, באנגלית" }, publisher: "Entropy" },
    { url: "https://plato.stanford.edu/entries/statphys-statmech/", label: { en: "Philosophy of statistical mechanics: micro-states and macro-states", he: "הפילוסופיה של המכניקה הסטטיסטית: מיקרו־מצבים ומאקרו־מצבים, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://www.gutenberg.org/ebooks/40030", label: { en: "Planck, The Theory of Heat Radiation: cells of a definite size", he: "פלאנק, התאוריה של קרינת החום, באנגלית: תאים בגודל מוגדר" }, publisher: "Project Gutenberg" },
    { url: "https://www.york.ac.uk/depts/maths/histstat/galileo.htm", label: { en: "Galileo, On a discovery about dice, in English", he: "גלילאו, על תגלית בעניין קוביות, באנגלית" }, publisher: "University of York" },
    { url: "https://www.columbia.edu/~pg2113/index_files/Gorroochurn-Errors%20of%20Probability.pdf", label: { en: "Gorroochurn, Errors of Probability in Historical Context: Leibniz and the two dice", he: "גורוצ׳ורן, טעויות בהסתברות בהקשרן ההיסטורי, באנגלית: לייבניץ ושתי הקוביות" }, publisher: "Columbia University" },
    { url: "https://en.wikipedia.org/wiki/Poker_probability", label: { en: "Hands of five cards, counted", he: "ידיים של חמישה קלפים, ספורות" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Shuffling", label: { en: "Orders of a pack of cards", he: "הסדרים של חפיסת קלפים" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_statistics", label: { en: "Bose's count of photons", he: "ספירת הפוטונים של בוז" }, publisher: "Wikipedia" },
  ],
};
