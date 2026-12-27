import type { TermArticle } from "./types";

const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;
const MICROSTATES = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;

export const boltzmannEntropyFormula: TermArticle = {
  seo: {
    title: { en: "What Is the Boltzmann Entropy Formula? S = k ln Ω in Words", he: "נוסחת האנטרופיה של בולצמן: מה אומרת S = k ln Ω" },
    description: { en: "Entropy is Boltzmann's constant times the logarithm of the number of arrangements. What each letter means, real numbers, and who wrote it down.", he: "האנטרופיה היא קבוע בולצמן כפול הלוגריתם של מספר הסידורים. מה אומרת כל אות, מספרים אמיתיים, ומי כתב את הנוסחה." },
  },
  definition: [
    { en: "The Boltzmann entropy formula says how entropy follows from counting. Count in how many ways the atoms of a thing can be arranged, and share out their energy, without any change that shows from outside. Take the logarithm of that number, multiply it by a constant, and you have the [[term:entropy|entropy]]: $S = k_B \\ln \\Omega$.", he: "נוסחת האנטרופיה של בולצמן אומרת איך האנטרופיה נובעת מספירה. ספרו בכמה דרכים אפשר לסדר את האטומים של גוף ולחלק ביניהם את האנרגיה שלהם, בלי שום שינוי שרואים מבחוץ. קחו את הלוגריתם של המספר הזה, כפלו בקבוע, וקיבלתם את [[term:entropy|האנטרופיה]]: $S = k_B \\ln \\Omega$." },
    { en: "Put more simply, the entropy tells how many *digits* the number of arrangements has. A pack of 52 cards can lie in $8.1 \\times 10^{67}$ orders, a number of 68 digits. When a mole of gas doubles its volume, the number of its arrangements is multiplied by one that has about $1.8 \\times 10^{23}$ digits. Written out at two millimetres a digit it would be 38,000 light years long. The entropy turns it into a modest 5.76 J/K.", he: "ובפשטות, האנטרופיה אומרת כמה *ספרות* יש במספר הסידורים. חפיסה של 52 קלפים יכולה להיות מסודרת ב־$8.1 \\times 10^{67}$ סדרים, מספר בן 68 ספרות. כשמול של גז מכפיל את נפחו, מספר הסידורים שלו מוכפל במספר שיש בו בערך $1.8 \\times 10^{23}$ ספרות. אילו כתבנו אותו, שני מילימטרים לספרה, אורכו היה 38,000 שנות אור. האנטרופיה הופכת אותו ל־⁦5.76 J/K⁩ צנועים." },
    {
      scene: "ArrangementScaleScene",
      caption: { en: "Entropy counts the digits of the number of arrangements. From one coin to a mole of argon, every example lies on one straight line. Twice as many digits mean twice the entropy, whatever the thing is made of.", he: "האנטרופיה סופרת את הספרות של מספר הסידורים. ממטבע אחד ועד מול של ארגון, כל הדוגמאות נמצאות על קו ישר אחד. פי שניים ספרות פירושן פי שניים אנטרופיה, לא משנה ממה עשוי הגוף." },
    },
    { en: "The formula joins two worlds. On one side stands a quantity that is measured with a heater and a thermometer. On the other stands a number of arrangements that nobody can see.", he: "הנוסחה מחברת שני עולמות. בצד אחד גודל שמודדים עם גוף חימום ומד־חום. בצד האחר מספר של סידורים שאיש לא יכול לראות." },
  ],
  sections: [
    {
      title: { en: "The letters one by one", he: "אות אחר אות" },
      blocks: [
        { en: "$S$ is the entropy, in joules per kelvin. It belongs to a [[term:macrostate|macrostate]], which is all that can be measured from outside, such as the volume, the energy and the number of molecules.", he: "$S$ היא האנטרופיה, בג׳אול לקלווין. היא שייכת ל[[term:macrostate|מאקרו־מצב]], כלומר לכל מה שאפשר למדוד מבחוץ, כמו הנפח, האנרגיה ומספר המולקולות." },
        { en: "$\\Omega$, the Greek capital omega, is the number of [[term:microstate|microstates]] that fit this description: complete lists of where every molecule is and how it moves. The number is also called the [[term:multiplicity|multiplicity]]. On Boltzmann's grave and in many books it is written $W$, from the German *Wahrscheinlichkeit*, probability. The two letters mean the same.", he: "$\\Omega$, האות היוונית אומגה גדולה, היא מספר [[term:microstate|המיקרו־מצבים]] שמתאימים לתיאור הזה: רשימות מלאות של המקום והתנועה של כל מולקולה. למספר הזה קוראים גם [[term:multiplicity|ריבוי]]. על קברו של בולצמן ובספרים רבים הוא נכתב $W$, מהמילה הגרמנית *Wahrscheinlichkeit*, הסתברות. המשמעות של שתי האותיות זהה." },
        { en: "$\\ln$ is the natural logarithm, which asks what power of 2.718 gives the number. It grows very slowly: $\\ln 10 = 2.3$ and $\\ln 10^{67} = 154$. The \"log\" on the grave is this logarithm too, and not the one to base 10.", he: "$\\ln$ הוא הלוגריתם הטבעי, ששואל באיזו חזקה צריך להעלות את 2.718 כדי לקבל את המספר. הוא גדל לאט מאוד: $\\ln 10 = 2.3$ ו־$\\ln 10^{67} = 154$. גם ה־⁦log⁩ שעל הקבר הוא הלוגריתם הזה, ולא הלוגריתם לפי בסיס 10." },
        { en: "$k_B$ is the [[term:boltzmann-constant|Boltzmann constant]], $1.380649 \\times 10^{-23}$ J/K. A count has no unit. The constant gives the result the unit in which entropy had already been measured for decades, and the right size.", he: "$k_B$ הוא [[term:boltzmann-constant|קבוע בולצמן]], $1.380649 \\times 10^{-23}$ ⁦J/K⁩. למניין אין יחידה. הקבוע נותן לתוצאה את היחידה שבה כבר מדדו אנטרופיה עשרות שנים, ואת הגודל הנכון." },
      ],
    },
    {
      title: { en: "Why there is a logarithm", he: "למה יש כאן לוגריתם" },
      blocks: [
        { en: "Three coins can lie in 8 ways, two coins in 4. All five together can lie in $8 \\times 4 = 32$ ways, because each lie of the first set goes with each of the second. Numbers of arrangements multiply. Entropies, however, add: two litres of water hold twice the entropy of one. The logarithm is what turns the one rule into the other.", he: "שלושה מטבעות יכולים לשכב ב־8 דרכים, ושני מטבעות ב־4. חמישתם יחד יכולים לשכב ב־$8 \\times 4 = 32$ דרכים, כי כל מצב של הקבוצה הראשונה יכול להופיע עם כל מצב של השנייה. מספרי הסידורים מוכפלים. האנטרופיות, לעומת זאת, מתחברות: בשני ליטרים של מים יש פי שניים אנטרופיה מאשר בליטר אחד. הלוגריתם הוא מה שהופך כלל אחד לאחר." },
        {
          scene: "MultiplyAddScene",
          caption: { en: "Counts multiply, and their logarithms add. Each square of the table pairs one arrangement of the first set of coins with one of the second. The bars show that the two counts laid end to end miss the true number, while the two logarithms meet it exactly.", he: "המספרים מוכפלים, והלוגריתמים שלהם מתחברים. כל משבצת בטבלה היא סידור אחד של קבוצת המטבעות הראשונה יחד עם סידור אחד של השנייה. בעמודות רואים ששני המספרים, זה בהמשך לזה, לא מגיעים למספר האמיתי, ואילו שני הלוגריתמים מגיעים אליו בדיוק." },
        },
        { en: "The [[/thermodynamics/boltzmanns-entropy-formula|topic on Boltzmann's formula]] proves that no other smooth function would do, and uses the formula to count a gas in full.", he: "[[/thermodynamics/boltzmanns-entropy-formula|העמוד על הנוסחה של בולצמן]] מוכיח ששום פונקציה חלקה אחרת לא הייתה מתאימה, ומשתמש בנוסחה כדי לספור גז עד הסוף." },
      ],
    },
    {
      title: { en: "Reading it backwards", he: "לקרוא אותה בכיוון ההפוך" },
      blocks: [
        { en: "Nobody counts the microstates of a kettle one by one. The formula is mostly used the other way round. An entropy that was measured with heat tells how the number of arrangements has changed: $\\Omega_2/\\Omega_1 = e^{\\Delta S/k_B}$.", he: "איש לא סופר אחד אחד את המיקרו־מצבים של קומקום. ברוב המקרים משתמשים בנוסחה הפוך. אנטרופיה שנמדדה בעזרת חום אומרת איך השתנה מספר הסידורים: $\\Omega_2/\\Omega_1 = e^{\\Delta S/k_B}$." },
        { en: "A handy case is heat added at a steady temperature, where $\\Delta S = Q/T$. Every portion of heat of the size $k_BT$ then multiplies $\\Omega$ by 2.718. At 300 K that is $4.14 \\times 10^{-21}$ J. A single joule put into a body at room temperature multiplies the number of its arrangements by 10 to the power $10^{20}$.", he: "מקרה נוח הוא חום שנכנס בטמפרטורה קבועה, ואז $\\Delta S = Q/T$. כל מנת חום בגודל $k_BT$ מכפילה את $\\Omega$ ב־2.718. ב־⁦300 K⁩ מנה כזאת היא $4.14 \\times 10^{-21}$ ⁦J⁩. ג׳אול אחד שנכנס לגוף בטמפרטורת החדר מגדיל את מספר הסידורים שלו פי 10 בחזקת $10^{20}$." },
        { en: "This is why the [[term:second-law-of-thermodynamics|second law]] is so strict. If a cup of coffee and the room together gain only 1 J/K while the coffee cools, there are $10^{3 \\times 10^{22}}$ times more arrangements after than before. To see the coffee warm itself again, all the atoms would have to hit upon one of the old ones by chance.", he: "לכן [[term:second-law-of-thermodynamics|החוק השני]] קפדן כל כך. אם כוס קפה והחדר יחד מרוויחים רק ⁦1 J/K⁩ בזמן שהקפה מתקרר, אחרי ההתקררות יש פי $10^{3 \\times 10^{22}}$ יותר סידורים מלפניה. כדי שנראה את הקפה מתחמם שוב מעצמו, כל האטומים היו צריכים לפגוע במקרה באחד הסידורים הישנים." },
      ],
    },
    {
      title: { en: "When it may be used", he: "מתי מותר להשתמש בה" },
      blocks: [
        { en: "The formula assumes that all the microstates it counts are equally likely. For a system left to itself, with a fixed energy, this is the [[term:fundamental-postulate-of-statistical-mechanics|basic postulate of statistical mechanics]].", he: "הנוסחה מניחה שכל המיקרו־מצבים שהיא סופרת סבירים באותה מידה. במערכת שהונחה לנפשה, עם אנרגיה קבועה, זו [[term:fundamental-postulate-of-statistical-mechanics|הנחת היסוד של המכניקה הסטטיסטית]]." },
        { en: "When some states are likelier than others, a more general form takes its place: $S = -k_B \\sum_i p_i \\ln p_i$, where $p_i$ is the probability of each state. A fair coin gives $0.69\\,k_B$. A bent coin that shows heads nine times in ten gives $0.33\\,k_B$, since its lie is easier to guess. If all $\\Omega$ probabilities equal $1/\\Omega$, the sum becomes $k_B \\ln \\Omega$ again.", he: "כשיש מצבים סבירים יותר מאחרים, באה במקומה צורה כללית יותר: $S = -k_B \\sum_i p_i \\ln p_i$, כש־$p_i$ היא ההסתברות של כל מצב. מטבע הוגן נותן $0.69\\,k_B$. מטבע עקום, שמראה עץ תשע פעמים מתוך עשר, נותן $0.33\\,k_B$, כי קל יותר לנחש איך הוא שוכב. אם כל $\\Omega$ ההסתברויות שוות ל־$1/\\Omega$, הסכום חוזר להיות $k_B \\ln \\Omega$." },
        { en: "It also matters what is counted as a different arrangement. Exchanging two identical atoms does not give a new one. Forgetting this leads to the [[term:gibbs-paradox|Gibbs paradox]].", he: "חשוב גם מה נחשב לסידור אחר. החלפה בין שני אטומים זהים לא נותנת סידור חדש. מי ששוכח זאת מגיע ל[[term:gibbs-paradox|פרדוקס גיבס]]." },
      ],
    },
    {
      title: { en: "Who wrote it", he: "מי כתב אותה" },
      blocks: [
        { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] had the idea and [[person:max-planck|Max Planck]] the formula. In 1877 Boltzmann counted the ways to share energy among molecules. His first example has seven molecules and seven equal portions of energy: 15 ways to share them out, which can be realised in 1716 arrangements. He showed that for a gas the logarithm of such a number follows the entropy. He wrote no constant and no short equation.", he: "הרעיון הוא של [[person:ludwig-boltzmann|לודוויג בולצמן]], והנוסחה של [[person:max-planck|מקס פלאנק]]. ב־1877 ספר בולצמן בכמה דרכים אפשר לחלק אנרגיה בין מולקולות. בדוגמה הראשונה שלו יש שבע מולקולות ושבע מנות אנרגיה שוות: 15 דרכים לחלק אותן, שאפשר לממש ב־1716 סידורים. הוא הראה שבגז הלוגריתם של מספר כזה הולך יחד עם האנטרופיה. הוא לא כתב קבוע וגם לא משוואה קצרה." },
        { en: "Planck took up the count for his law of heat radiation. His paper of 1901 has $S = k \\log W$ plus a constant, and in his lectures of 1906 the added constant is gone. The line now stands on Boltzmann's grave in Vienna, on a monument unveiled in 1933, 27 years after his death.", he: "פלאנק אימץ את הספירה לחוק קרינת החום שלו. במאמר שלו מ־1901 כתוב $S = k \\log W$ ועוד קבוע, ובהרצאות שלו מ־1906 הקבוע הנוסף כבר איננו. היום השורה חקוקה על קברו של בולצמן בווינה, על מצבה שנחנכה ב־1933, 27 שנים אחרי מותו." },
      ],
    },
  ],
  formulas: [
    {
      tex: "S = k_B \\ln \\Omega",
      text: { en: "Entropy S of a state that can be realised in Ω equally likely ways. k_B is the Boltzmann constant.", he: "האנטרופיה S של מצב שאפשר לממש ב־Ω דרכים סבירות באותה מידה. ⁦k_B⁩ הוא קבוע בולצמן." },
      topic: BOLTZMANN,
    },
    {
      tex: "\\Delta S = k_B \\ln \\dfrac{\\Omega_2}{\\Omega_1}",
      text: { en: "Change of entropy when the number of arrangements goes from Ω₁ to Ω₂. Only the ratio matters.", he: "שינוי האנטרופיה כשמספר הסידורים עובר מ־⁦Ω₁⁩ ל־⁦Ω₂⁩. רק היחס קובע." },
      topic: BOLTZMANN,
    },
    {
      tex: "\\Omega = e^{S/k_B}",
      text: { en: "The formula turned round: the number of arrangements that an entropy stands for.", he: "הנוסחה בכיוון ההפוך: מספר הסידורים שאנטרופיה מייצגת." },
      topic: MICROSTATES,
    },
    {
      tex: "S = -k_B \\sum_i p_i \\ln p_i",
      text: { en: "The general form, for states with different probabilities p. With Ω equal probabilities it is the first formula.", he: "הצורה הכללית, למצבים עם הסתברויות p שונות. כשיש Ω הסתברויות שוות זו הנוסחה הראשונה." },
    },
  ],
  table: {
    title: { en: "Entropies and the numbers behind them", he: "אנטרופיות והמספרים שמאחוריהן" },
    intro: { en: "Calculated. For the gas and the ice Ω is the factor by which the number of arrangements grows. For the cards, books and memory only their order or content is counted.", he: "ערכים מחושבים. בגז ובקרח Ω הוא הגורם שבו גדל מספר הסידורים. בקלפים, בספרים ובזיכרון נספרים רק הסדר או התוכן שלהם." },
    header: [{ en: "Case", he: "המקרה" }, { en: "Arrangements Ω", he: "הסידורים Ω" }, { en: "Entropy k ln Ω", he: "האנטרופיה ⁦k ln Ω⁩" }],
    rows: [
      [{ en: "One coin", he: "מטבע אחד" }, "2", "9.57 × 10⁻²⁴ J/K"],
      [{ en: "Boltzmann's seven molecules (1877)", he: "שבע המולקולות של בולצמן (1877)" }, "1716", "1.03 × 10⁻²² J/K"],
      [{ en: "A shuffled pack of 52 cards", he: "חפיסה טרופה של 52 קלפים" }, "8.1 × 10⁶⁷", "2.16 × 10⁻²¹ J/K"],
      [{ en: "1000 books in any order", he: "1000 ספרים בסדר כלשהו" }, "10^2568", "8.16 × 10⁻²⁰ J/K"],
      [{ en: "1 GB of memory, any content", he: "זיכרון של ⁦1 GB⁩, בכל תוכן" }, "10^(2.4 × 10⁹)", "7.66 × 10⁻¹⁴ J/K"],
      [{ en: "1 mol of gas doubles its volume", he: "⁦1 mol⁩ של גז מכפיל את נפחו" }, "10^(1.8 × 10²³)", "5.76 J/K"],
      [{ en: "A 30 g ice cube melts", he: "קוביית קרח של ⁦30 g⁩ נמסה" }, "10^(1.2 × 10²⁴)", "36.8 J/K"],
      [{ en: "1 mol of argon at 25 °C and 1 bar", he: "⁦1 mol⁩ של ארגון ב־⁦25 °C⁩ וב־⁦1 bar⁩" }, "10^(4.9 × 10²⁴)", "154.8 J/K"],
    ],
  },
  timeline: [
    {
      year: "1865",
      title: { en: "Entropy without atoms", he: "אנטרופיה בלי אטומים" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] names entropy and defines its change as heat over temperature.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] נותן לאנטרופיה את שמה, ומגדיר את השינוי שלה כחום חלקי טמפרטורה." },
    },
    {
      year: "1877",
      title: { en: "Boltzmann counts", he: "בולצמן סופר" },
      text: { en: "In a long paper read in Vienna in October, [[person:ludwig-boltzmann|Boltzmann]] ties the entropy of a gas to the logarithm of a number of arrangements.", he: "במאמר ארוך שהוקרא בווינה באוקטובר [[person:ludwig-boltzmann|בולצמן]] קושר את האנטרופיה של גז ללוגריתם של מספר סידורים." },
    },
    {
      year: "1901",
      title: { en: "Planck writes the equation", he: "פלאנק כותב את המשוואה" },
      text: { en: "In his paper on the light of hot bodies [[person:max-planck|Planck]] writes entropy as k log W plus a constant, and gives k a value.", he: "במאמר שלו על האור של גופים חמים [[person:max-planck|פלאנק]] כותב את האנטרופיה כ־⁦k log W⁩ ועוד קבוע, ונותן ל־k ערך." },
    },
    {
      year: "1902",
      title: { en: "Gibbs and unequal chances", he: "גיבס וסיכויים לא שווים" },
      text: { en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] publishes his book on statistical mechanics, where entropy is an average over the logarithm of probabilities.", he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] מפרסם את ספרו על מכניקה סטטיסטית, ושם האנטרופיה היא ממוצע של הלוגריתם של הסתברויות." },
    },
    {
      year: "1912",
      title: { en: "A gas counted in full", he: "גז שנספר עד הסוף" },
      text: { en: "Otto Sackur and Hugo Tetrode use Planck's constant to fix the size of the cells, and calculate the whole entropy of a gas with no constant left open.", he: "אוטו סאקור והוגו טטרודה קובעים את גודל התאים בעזרת קבוע פלאנק, ומחשבים את האנטרופיה המלאה של גז בלי שום קבוע פתוח." },
    },
    {
      year: "1933",
      title: { en: "Carved in stone", he: "חקוקה באבן" },
      text: { en: "On 4 July a monument is unveiled on Boltzmann's grave in Vienna, with the line S = k log W.", he: "ב־4 ביולי נחנכת מצבה על קברו של בולצמן בווינה, ועליה השורה ⁦S = k log W⁩." },
    },
  ],
  questions: [
    {
      question: { en: "What does W mean in S = k log W?", he: "מה פירוש W ב־⁦S = k log W⁩?" },
      answer: { en: "It is the number of microscopic arrangements that look the same from outside, today usually written Ω. The letter comes from the German word for probability. Unlike a probability it is a whole number, and an enormous one.", he: "זה מספר הסידורים המיקרוסקופיים שנראים אותו דבר מבחוץ, ובדרך כלל כותבים אותו היום Ω. האות באה מהמילה הגרמנית להסתברות. בניגוד להסתברות זה מספר שלם, ועצום." },
    },
    {
      question: { en: "Is it log or ln in Boltzmann's formula?", he: "בנוסחה של בולצמן יש log או ln?" },
      answer: { en: "The natural logarithm, ln. Older texts write \"log\" for it. With a logarithm to base 10 the constant would have to be 2.303 times larger.", he: "הלוגריתם הטבעי, ln. בטקסטים ישנים כותבים אותו ⁦log⁩. עם לוגריתם לפי בסיס 10 הקבוע היה צריך להיות גדול פי 2.303." },
    },
    {
      question: { en: "What is the entropy if there is only one microstate?", he: "מהי האנטרופיה אם יש רק מיקרו־מצב אחד?" },
      answer: { en: "Zero, because $\\ln 1 = 0$. A perfect crystal at absolute zero comes close to this case. Some solids keep more than one arrangement there, which gives them a [[term:residual-entropy|residual entropy]].", he: "אפס, כי $\\ln 1 = 0$. גביש מושלם באפס המוחלט קרוב למקרה הזה. יש מוצקים שנשאר בהם שם יותר מסידור אחד, וזה נותן להם [[term:residual-entropy|אנטרופיה שיורית]]." },
    },
    {
      question: { en: "Does it agree with entropy as heat over temperature?", he: "האם היא מתיישבת עם אנטרופיה כחום חלקי טמפרטורה?" },
      answer: { en: "Yes. For a gas that doubles its volume, counting gives $N k_B \\ln 2$ and heat over temperature gives $nR \\ln 2$. They are the same, because $R$ is the Boltzmann constant times the number of molecules in a mole.", he: "כן. לגז שמכפיל את נפחו הספירה נותנת $N k_B \\ln 2$, וחום חלקי טמפרטורה נותן $nR \\ln 2$. שני הביטויים שווים, כי $R$ הוא קבוע בולצמן כפול מספר המולקולות במול." },
    },
    {
      question: { en: "Can the formula be used for a messy room?", he: "אפשר להשתמש בנוסחה לחדר מבולגן?" },
      answer: { en: "Only as a joke. The ways to order 1000 books are worth $8 \\times 10^{-20}$ J/K, less than a trillionth of a trillionth of what the air in the room holds. Entropy counts the arrangements of atoms.", he: "רק כבדיחה. הדרכים לסדר 1000 ספרים שוות $8 \\times 10^{-20}$ ⁦J/K⁩, פחות ממיליונית המיליונית של מיליונית המיליונית ממה שיש באוויר שבחדר. אנטרופיה סופרת סידורים של אטומים." },
    },
  ],
  related: ["entropy", "microstate", "macrostate", "multiplicity", "boltzmann-constant", "gibbs-paradox", "residual-entropy", "h-theorem"],
  links: [
    { url: "https://www.mdpi.com/1099-4300/17/4/1971", label: { en: "Sharp and Matschinsky, translation of Boltzmann's paper of 1877 (2015)", he: "שארפ ומצ׳ינסקי, תרגום לאנגלית של המאמר של בולצמן מ־1877 (2015)" }, publisher: "Entropy" },
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Boltzmann's work in statistical physics", he: "עבודתו של בולצמן בפיזיקה סטטיסטית, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://en.wikipedia.org/wiki/Boltzmann%27s_entropy_formula", label: { en: "Boltzmann's entropy formula and its general form", he: "נוסחת האנטרופיה של בולצמן והצורה הכללית שלה" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Ludwig_Boltzmann", label: { en: "Ludwig Boltzmann: his life and his grave", he: "לודוויג בולצמן: חייו וקברו" }, publisher: "Wikipedia" },
  ],
};
