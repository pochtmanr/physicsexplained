import type { TermArticle } from "./types";

const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;

export const partitionFunction: TermArticle = {
  seo: {
    title: { en: "What Is a Partition Function? Z in Plain Words", he: "מהי פונקציית החלוקה? המשמעות של Z במילים פשוטות" },
    description: { en: "The partition function Z counts the states a system can reach at a given temperature. What its value means, worked examples, and why the letter is Z.", he: "פונקציית החלוקה Z סופרת כמה מצבים של מערכת נמצאים בהישג יד בטמפרטורה נתונה. מה אומר הערך שלה, דוגמאות מחושבות, ולמה האות היא Z." },
  },
  definition: [
    { en: "The partition function is a number that tells how many states a system can reach at a given temperature. Every state is counted, but a state that costs a lot of energy counts for less than one. The symbol is $Z$.", he: "פונקציית החלוקה היא מספר שאומר כמה מצבים של מערכת נמצאים בהישג יד בטמפרטורה נתונה. כל מצב נספר, אבל מצב שעולה הרבה אנרגיה נחשב לפחות מאחד. הסימן שלה הוא $Z$." },
    { en: "The weight of a state is its [[term:boltzmann-factor|Boltzmann factor]]. It compares the energy of the state with the thermal energy $k_BT$, which is 0.026 eV at room temperature. The lowest state counts as 1. A state $k_BT$ higher counts as 0.37, and one $10\\,k_BT$ higher as 0.00005. Add up the weights of all the states, and the sum is $Z$.", he: "המשקל של מצב הוא [[term:boltzmann-factor|גורם בולצמן]] שלו. הוא משווה את האנרגיה של המצב לאנרגיה התרמית $k_BT$, שהיא ⁦0.026 eV⁩ בטמפרטורת החדר. המצב הנמוך ביותר נחשב ל־1. מצב שגבוה ממנו ב־$k_BT$ נחשב ל־0.37, ומצב שגבוה ממנו ב־$10\\,k_BT$ נחשב ל־0.00005. חברו את המשקלים של כל המצבים, והסכום הוא $Z$." },
    {
      scene: "SumOverStatesScene",
      caption: { en: "The sum over states, built up one term at a time. Every bar is a state of a small system, drawn at the height of its energy and as long as its weight. Each begins where the one below it ends, so the last one ends at Z. Heat the system and more states join in; move the levels apart and only the lowest is left.", he: "הסכום על המצבים נבנה איבר אחר איבר. כל עמודה היא מצב של מערכת קטנה, מצוירת בגובה האנרגיה שלו, והאורך שלה הוא המשקל שלו. כל אחת מתחילה במקום שבו נגמרת זו שמתחתיה, ולכן האחרונה נגמרת ב־Z. חממו את המערכת, ועוד מצבים מצטרפים; הרחיקו את הרמות זו מזו, ונשאר רק הנמוך ביותר." },
    },
    { en: "So $Z = 1.6$ says that the system is mostly in its lowest state and now and then in another. $Z = 50$ says that it wanders among some fifty. This plain count turns out to hold the energy, the [[term:entropy|entropy]] and the pressure of the system as well.", he: "לכן $Z = 1.6$ אומר שהמערכת נמצאת בדרך כלל במצב הנמוך ביותר, ומדי פעם במצב אחר. $Z = 50$ אומר שהיא נודדת בין כחמישים מצבים. מתברר שהספירה הפשוטה הזאת מכילה גם את האנרגיה, את ה[[term:entropy|אנטרופיה]] ואת הלחץ של המערכת." },
  ],
  sections: [
    {
      title: { en: "What a value of Z means", he: "מה אומר הערך של Z" },
      blocks: [
        { en: "The first use of $Z$ is to turn weights into probabilities. A weight of 0.37 is not a chance of 37%. Divide it by the sum of all the weights, and it becomes one. If the states lie 25 meV apart at 300 K, the weights are 1, 0.38, 0.14 and so on, with the sum 1.61. The system is in its lowest state for $1/1.61 = 62\\%$ of the time. This is the [[term:boltzmann-distribution|Boltzmann distribution]].", he: "השימוש הראשון ב־$Z$ הוא להפוך משקלים להסתברויות. משקל של 0.37 אינו סיכוי של 37%. חלקו אותו בסכום של כל המשקלים, והוא נעשה סיכוי. אם המרחק בין המצבים הוא ⁦25 meV⁩ והטמפרטורה ⁦300 K⁩, המשקלים הם 1, 0.38, 0.14 וכן הלאה, והסכום הוא 1.61. המערכת נמצאת במצב הנמוך ביותר $1/1.61 = 62\\%$ מהזמן. זו [[term:boltzmann-distribution|התפלגות בולצמן]]." },
        { en: "In the cold, only the lowest state is within reach, and $Z$ goes to 1. If several states share the lowest energy, it goes to their number. In the heat $Z$ grows. For an atom with two states it can never pass 2, because there is nothing more to count. A vibration has an endless ladder of states, and its $Z$ grows for ever.", he: "בקור רק המצב הנמוך ביותר בהישג יד, ו־$Z$ יורד ל־1. אם כמה מצבים חולקים את האנרגיה הנמוכה ביותר, הוא יורד למספר שלהם. בחום $Z$ גדל. באטום שיש לו שני מצבים הוא לא יכול לעבור את 2, כי אין עוד מה לספור. לרטט יש סולם אינסופי של מצבים, וה־$Z$ שלו גדל בלי סוף." },
        { en: "Two warnings. The sum runs over states, not over energies: if five states share one energy, that energy is counted five times. And the value depends on where energy is counted from. Measured from the lowest state, as here, $Z$ is the plain count described above. Move the zero and every weight changes by the same factor, but no probability does.", he: "שתי אזהרות. הסכום הוא על מצבים ולא על אנרגיות: אם חמישה מצבים חולקים אנרגיה אחת, האנרגיה הזאת נספרת חמש פעמים. והערך תלוי במקום שממנו סופרים את האנרגיה. כשסופרים מהמצב הנמוך ביותר, כמו כאן, $Z$ הוא הספירה הפשוטה שתוארה למעלה. הזיזו את האפס, וכל המשקלים משתנים באותו גורם, אבל אף הסתברות לא משתנה." },
      ],
    },
    {
      title: { en: "Two parts together: the sums multiply", he: "שני חלקים יחד: הסכומים מוכפלים" },
      blocks: [
        { en: "Suppose a molecule can spin in 3 ways and vibrate in 2, and the two have nothing to do with each other. Then it has $3 \\times 2 = 6$ states. Weighted counts do the same. If a system has two parts that do not act on each other, the energy of the whole is the sum of the two energies, the weight is the product of the two weights, and $Z$ is the product of the two sums.", he: "נניח שמולקולה יכולה להסתובב ב־3 דרכים ולרטוט ב־2, ושאין שום קשר בין השתיים. אז יש לה $3 \\times 2 = 6$ מצבים. כך גם בספירה עם משקלים. אם במערכת יש שני חלקים שלא פועלים זה על זה, האנרגיה של השלם היא סכום שתי האנרגיות, המשקל הוא מכפלת שני המשקלים, ו־$Z$ הוא מכפלת שני הסכומים." },
        { en: "This is what makes real systems manageable. The states of $N$ separate magnets in a crystal are far too many to list. But one magnet has a sum of two terms, $z$, and the whole crystal has $Z = z^N$. For atoms in a gas there is one more step: they are identical and can change places, so the product is divided by the number of ways to exchange them, $N!$. The reason is told under [[term:gibbs-paradox|Gibbs paradox]].", he: "זה מה שמאפשר לטפל במערכות אמיתיות. המצבים של $N$ מגנטים נפרדים בגביש רבים מכדי לרשום אותם. אבל למגנט אחד יש סכום של שני איברים, $z$, ולגביש כולו יש $Z = z^N$. באטומים של גז יש עוד צעד: הם זהים ויכולים להחליף מקומות, ולכן מחלקים את המכפלה במספר הדרכים להחליף ביניהם, $N!$. הסיבה מוסברת בערך [[term:gibbs-paradox|פרדוקס גיבס]]." },
        {
          scene: "StateProductScene",
          caption: { en: "Two parts of one system, and every pair of their states. The terms of one part are stacked upward, those of the other lie side by side. Each small rectangle is one pair, and its area is the weight of that pair. So the whole area is the product of the two sums. Change the temperature or either spacing: the product and the long sum always agree.", he: "שני חלקים של מערכת אחת, וכל הזוגות של המצבים שלהם. האיברים של חלק אחד נערמים כלפי מעלה, ואלה של האחר עומדים זה לצד זה. כל מלבן קטן הוא זוג אחד, והשטח שלו הוא המשקל של הזוג. לכן השטח כולו הוא מכפלת שני הסכומים. שנו את הטמפרטורה או את אחד המרווחים: המכפלה והסכום הארוך תמיד שווים." },
        },
        { en: "When the parts do act on each other, the rule fails. The energy then belongs to the arrangement as a whole. A hundred two-state magnets that feel their neighbours have $2^{100}$ arrangements, about $10^{30}$, and there is no shortcut in general. A few cases have been solved exactly. The best known is a flat sheet of such magnets, the [[term:ising-model|Ising model]], solved by [[person:lars-onsager|Lars Onsager]] in 1944.", he: "כשהחלקים כן פועלים זה על זה, הכלל נכשל. האנרגיה שייכת אז לסידור כולו. למאה מגנטים עם שני מצבים, שמרגישים את השכנים שלהם, יש $2^{100}$ סידורים, בערך $10^{30}$, ובדרך כלל אין קיצור דרך. כמה מקרים נפתרו במדויק. הידוע שבהם הוא לוח שטוח של מגנטים כאלה, [[term:ising-model|מודל איזינג]], ש[[person:lars-onsager|לארס אונסאגר]] פתר ב־1944." },
      ],
    },
    {
      title: { en: "Why one number holds so much", he: "למה מספר אחד מכיל כל כך הרבה" },
      blocks: [
        { en: "Ask how $Z$ changes when the system gets a little warmer. If the states that join in are cheap, it grows slowly; if they are costly, it grows fast. So the growth of $Z$ with temperature knows the average energy. How the average energy changes in turn is the [[term:molar-heat-capacity|heat capacity]]. And how $Z$ changes when the box gets larger gives the pressure.", he: "שאלו איך $Z$ משתנה כשהמערכת מתחממת מעט. אם המצבים שמצטרפים זולים, הוא גדל לאט; אם הם יקרים, הוא גדל מהר. לכן הקצב שבו $Z$ גדל עם הטמפרטורה יודע מהי האנרגיה הממוצעת. הקצב שבו האנרגיה הממוצעת עצמה משתנה הוא [[term:molar-heat-capacity|קיבול החום]]. והשינוי של $Z$ כשהתיבה גדלה נותן את הלחץ." },
        { en: "The link to thermodynamics is the [[term:helmholtz-free-energy|free energy]], $F = -k_BT\\ln Z$. The logarithm is there for a good reason. Weights multiply when systems are put together, while energies add, and a logarithm turns the one into the other.", he: "הקשר לתרמודינמיקה הוא [[term:helmholtz-free-energy|האנרגיה החופשית]], $F = -k_BT\\ln Z$. יש סיבה טובה ללוגריתם. כשמחברים מערכות זו לזו המשקלים מוכפלים והאנרגיות מתחברות, ולוגריתם הופך את האחד לאחר." },
        {
          scene: "PartitionToThermoScene",
          caption: { en: "Free energy, mean energy, entropy and heat capacity, all taken from Z. Nothing else is put in. Choose two levels, a vibration or argon gas, and move the temperature. The curves look different because the energy levels are different; the steps from Z to the curves are the same.", he: "אנרגיה חופשית, אנרגיה ממוצעת, אנטרופיה וקיבול חום, כולם מתוך Z. שום דבר אחר לא נכנס. בחרו שתי רמות, רטט או גז ארגון, והזיזו את הטמפרטורה. העקומות נראות שונות כי רמות האנרגיה שונות; הצעדים מ־Z אל העקומות הם אותם צעדים." },
        },
        { en: "The [[/thermodynamics/the-partition-function|topic page on the partition function]] proves these relations one after another and uses them to calculate the entropy of argon, 154.8 J/(mol·K), from the mass of its atom and Planck's constant alone.", he: "[[/thermodynamics/the-partition-function|העמוד על פונקציית החלוקה]] מוכיח את הקשרים האלה בזה אחר זה, ומחשב בעזרתם את האנטרופיה של ארגון, ⁦154.8 J/(mol·K)⁩, רק מהמסה של האטום שלו ומקבוע פלאנק." },
      ],
    },
    {
      title: { en: "Where the name and the letter come from", he: "מאין באים השם והאות" },
      blocks: [
        { en: "The letter $Z$ is short for the German *Zustandssumme*, \"sum over states\". It is the better name, since it says what is done. \"Partition function\" is English. It goes back to Charles Galton Darwin and Ralph Fowler, who asked in 1922 how energy is *partitioned* among many systems. The partition is of energy, not of a box with a wall in it.", he: "האות $Z$ היא קיצור של המילה הגרמנית *⁦Zustandssumme⁩*, ״סכום על מצבים״. זה השם הטוב יותר, כי הוא אומר מה עושים. ״פונקציית החלוקה״ הוא תרגום של השם האנגלי, ⁦partition function⁩. מקורו אצל צ׳ארלס גלטון דרווין וראלף פאולר, ששאלו ב־1922 איך אנרגיה *מתחלקת* בין מערכות רבות. החלוקה היא של אנרגיה, לא של תיבה שיש בה מחיצה." },
        { en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] had the quantity twenty years earlier, and had no name for it. In his book of 1902 it sits in an exponent, as $e^{-\\psi/\\Theta}$, where $\\psi$ is the free energy and $\\Theta$ stands for $k_BT$. For him it was an integral over positions and momenta. The sum over separate levels came with quantum physics.", he: "ל[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] היה הגודל הזה עשרים שנה קודם, ולא היה לו שם בשבילו. בספרו מ־1902 הוא יושב בתוך מעריך, בצורה $e^{-\\psi/\\Theta}$, כאשר $\\psi$ היא האנרגיה החופשית ו־$\\Theta$ עומד במקום $k_BT$. אצלו זה היה אינטגרל על מקומות ותנעים. הסכום על רמות נפרדות הגיע עם הפיזיקה הקוונטית." },
        { en: "Number theory has a partition function too, and it is something else: the number of ways to write a whole number as a sum, such as 4 = 3 + 1 = 2 + 2. The two share a name and little more.", he: "גם בתורת המספרים יש פונקציית חלוקה, והיא דבר אחר: מספר הדרכים לכתוב מספר שלם כסכום, למשל ⁦4 = 3 + 1 = 2 + 2⁩. לשתיים יש שם משותף, וכמעט שום דבר מעבר לזה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "Z = \\sum_i e^{-E_i/k_BT}",
      text: { en: "The partition function: the Boltzmann factors of all states i, added up. E is the energy of a state and T the temperature in kelvin.", he: "פונקציית החלוקה: גורמי בולצמן של כל המצבים ⁦i⁩, מחוברים יחד. E היא האנרגיה של מצב ו־T היא הטמפרטורה בקלווין." },
      topic: PARTITION,
    },
    {
      tex: "Z = \\sum_n g_n\\,e^{-E_n/k_BT}",
      text: { en: "The same sum over energy levels. A level that contains g states is counted g times.", he: "אותו סכום על רמות אנרגיה. רמה שיש בה ⁦g⁩ מצבים נספרת ⁦g⁩ פעמים." },
      topic: PARTITION,
    },
    {
      tex: "p_i = \\frac{e^{-E_i/k_BT}}{Z}",
      text: { en: "The probability of finding the system in state i.", he: "ההסתברות למצוא את המערכת במצב ⁦i⁩." },
      topic: PARTITION,
    },
    {
      tex: "Z_{A+B} = Z_A\\,Z_B",
      text: { en: "Two parts that do not act on each other. For N identical atoms in a gas this becomes the N-th power of one atom's sum, divided by N!.", he: "שני חלקים שלא פועלים זה על זה. ב־N אטומים זהים בגז מתקבלת מזה החזקה ה־N־ית של הסכום של אטום אחד, חלקי ⁦N!⁩." },
      topic: PARTITION,
    },
    {
      tex: "F = -k_BT\\ln Z, \\qquad \\langle E\\rangle = k_BT^2\\,\\frac{\\partial \\ln Z}{\\partial T}",
      text: { en: "The free energy, and the mean energy as the growth of ln Z with temperature.", he: "האנרגיה החופשית, והאנרגיה הממוצעת כקצב הגידול של ⁦ln Z⁩ עם הטמפרטורה." },
      topic: PARTITION,
    },
  ],
  table: {
    title: { en: "How large is Z?", he: "כמה גדול Z?" },
    intro: { en: "Calculated values, with energies counted from the lowest state. Each line is for one molecule, atom or nucleus.", he: "ערכים מחושבים, כשסופרים את האנרגיה מהמצב הנמוך ביותר. כל שורה היא של מולקולה אחת, אטום אחד או גרעין אחד." },
    header: [{ en: "System", he: "מערכת" }, { en: "Temperature", he: "טמפרטורה" }, { en: "Z", he: "Z" }, { en: "What it says", he: "מה זה אומר" }],
    rows: [
      [{ en: "Vibration of a nitrogen molecule", he: "רטט של מולקולת חנקן" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "1.00001", he: "1.00001" }, { en: "almost no molecule vibrates", he: "כמעט אף מולקולה לא רוטטת" }],
      [{ en: "Evenly spaced levels, 25 meV apart", he: "רמות במרווחים שווים של ⁦25 meV⁩" }, { en: "300 K", he: "⁦300 K⁩" }, { en: "1.61", he: "1.61" }, { en: "the lowest state holds 62%", he: "במצב הנמוך ביותר נמצאים 62%" }],
      [{ en: "Hydrogen nucleus in a 1.5 T hospital scanner", he: "גרעין מימן בסורק של ⁦1.5 T⁩ בבית חולים" }, { en: "310 K", he: "⁦310 K⁩" }, { en: "1.99999", he: "1.99999" }, { en: "both of its states almost equally full", he: "שני המצבים שלו מלאים כמעט במידה שווה" }],
      [{ en: "Rotation of a nitrogen molecule", he: "סיבוב של מולקולת חנקן" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "52", he: "52" }, { en: "some fifty ways of turning", he: "כחמישים דרכים להסתובב" }],
      [{ en: "Flight of an argon atom in 1 cm³", he: "מעוף של אטום ארגון ב־⁦1 cm³⁩" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "2.4 × 10²⁶", he: "⁦2.4 × 10²⁶⁩" }, { en: "an immense number of places and speeds", he: "מספר עצום של מקומות ומהירויות" }],
    ],
  },
  timeline: [
    {
      year: "1902",
      title: { en: "Gibbs's normalising factor", he: "הגורם המנרמל של גיבס" },
      text: { en: "In *Elementary Principles in Statistical Mechanics* [[person:josiah-willard-gibbs|Gibbs]] shows that the constant which makes the probabilities add up to 1 behaves as the free energy of thermodynamics.", he: "ב*עקרונות יסוד במכניקה סטטיסטית* מראה [[person:josiah-willard-gibbs|גיבס]] שהקבוע שדואג שההסתברויות יסתכמו ל־1 מתנהג כמו האנרגיה החופשית של התרמודינמיקה." },
    },
    {
      year: "1916",
      title: { en: "Planck builds on the sum", he: "פלאנק בונה על הסכום" },
      text: { en: "[[person:max-planck|Max Planck]] derives the entropy of a gas of single atoms from a sum over quantum states. The function he starts from is, in today's symbols, $k_B\\ln Z$.", he: "[[person:max-planck|מקס פלאנק]] גוזר את האנטרופיה של גז חד־אטומי מסכום על מצבים קוונטיים. הפונקציה שממנה הוא מתחיל היא, בסימנים של היום, $k_B\\ln Z$." },
    },
    {
      year: "1922",
      title: { en: "The English name", he: "השם האנגלי" },
      text: { en: "Charles Galton Darwin and Ralph Fowler publish on the partition of energy. They work with averages in place of the most probable state, and call their sums partition functions.", he: "צ׳ארלס גלטון דרווין וראלף פאולר מפרסמים מאמרים על החלוקה של אנרגיה. הם עובדים עם ממוצעים במקום עם המצב הסביר ביותר, וקוראים לסכומים שלהם פונקציות חלוקה." },
    },
    {
      year: "1944",
      title: { en: "An exact sum for magnets in contact", he: "סכום מדויק למגנטים שנוגעים זה בזה" },
      text: { en: "[[person:lars-onsager|Lars Onsager]] finds the partition function of a flat sheet of two-state magnets that act on their neighbours.", he: "[[person:lars-onsager|לארס אונסאגר]] מוצא את פונקציית החלוקה של לוח שטוח של מגנטים עם שני מצבים, שפועלים על השכנים שלהם." },
    },
    {
      year: "1953",
      title: { en: "Computers go around the sum", he: "מחשבים עוקפים את הסכום" },
      text: { en: "Nicholas Metropolis, Arianna and Marshall Rosenbluth, and Augusta and Edward Teller publish a way to pick states with the right probabilities without ever knowing $Z$. It needs only the ratio of two weights, and $Z$ cancels.", he: "ניקולס מטרופוליס, אריאנה ומרשל רוזנבלות׳, ואוגוסטה ואדוארד טלר מפרסמים דרך לבחור מצבים בהסתברויות הנכונות בלי לדעת כלל את $Z$. היא צריכה רק את היחס בין שני משקלים, ו־$Z$ מצטמצם." },
    },
  ],
  questions: [
    {
      question: { en: "What does the partition function tell you?", he: "מה אומרת לנו פונקציית החלוקה?" },
      answer: { en: "Roughly how many states a system can reach at its temperature. From the way it changes with temperature and volume one gets the energy, entropy, heat capacity and pressure.", he: "בערך כמה מצבים של המערכת נמצאים בהישג יד בטמפרטורה שלה. מהאופן שבו היא משתנה עם הטמפרטורה ועם הנפח מקבלים את האנרגיה, האנטרופיה, קיבול החום והלחץ." },
    },
    {
      question: { en: "Does the partition function have units?", he: "האם לפונקציית החלוקה יש יחידות?" },
      answer: { en: "No. It is a pure number, a sum of numbers between 0 and 1 when energies are counted from the lowest state.", he: "לא. היא מספר טהור, סכום של מספרים בין 0 ל־1 כשסופרים את האנרגיות מהמצב הנמוך ביותר." },
    },
    {
      question: { en: "Can Z be less than 1?", he: "האם Z יכול להיות קטן מ־1?" },
      answer: { en: "Yes, if energies are counted from some point below the lowest state. A vibration counted from the bottom of its well is an example. The physics is the same: only the zero has been moved.", he: "כן, אם סופרים את האנרגיות מנקודה שמתחת למצב הנמוך ביותר. דוגמה לכך היא רטט שנספר מתחתית הבור שלו. הפיזיקה היא אותה פיזיקה: רק האפס זז." },
    },
    {
      question: { en: "Why is it called Z?", he: "למה קוראים לה Z?" },
      answer: { en: "From the German word Zustandssumme, which means sum over states.", he: "מהמילה הגרמנית ⁦Zustandssumme⁩, שפירושה סכום על מצבים." },
    },
    {
      question: { en: "What is the difference between the partition function and the Boltzmann factor?", he: "מה ההבדל בין פונקציית החלוקה לגורם בולצמן?" },
      answer: { en: "The [[term:boltzmann-factor|Boltzmann factor]] is the weight of one state. The partition function is the sum of these weights over all states.", he: "[[term:boltzmann-factor|גורם בולצמן]] הוא המשקל של מצב אחד. פונקציית החלוקה היא סכום המשקלים האלה על כל המצבים." },
    },
  ],
  related: ["boltzmann-factor", "boltzmann-distribution", "canonical-ensemble", "grand-canonical-ensemble", "helmholtz-free-energy", "thermal-de-broglie-wavelength", "gibbs-paradox", "microstate", "ising-model"],
  links: [
    { url: "https://archive.org/stream/elementaryprinci00gibbrich/elementaryprinci00gibbrich_djvu.txt", label: { en: "Gibbs, Elementary Principles in Statistical Mechanics (1902)", he: "גיבס, עקרונות יסוד במכניקה סטטיסטית (1902), באנגלית" }, publisher: "Internet Archive" },
    { url: "https://mathshistory.st-andrews.ac.uk/Obituaries/Fowler_RAS/", label: { en: "Ralph Fowler's obituary: the papers with Darwin and their partition functions", he: "הספד לראלף פאולר: המאמרים עם דרווין ופונקציות החלוקה שלהם, באנגלית" }, publisher: "MacTutor, University of St Andrews" },
    { url: "https://arxiv.org/html/2404.00948v1", label: { en: "Planck's paper of 1916 on the entropy of monatomic bodies, in English translation", he: "המאמר של פלאנק מ־1916 על האנטרופיה של גופים חד־אטומיים, בתרגום לאנגלית" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Partition_function_(statistical_mechanics)", label: { en: "Partition function in statistical mechanics", he: "פונקציית החלוקה במכניקה סטטיסטית, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Square_lattice_Ising_model", label: { en: "Onsager's exact solution of 1944", he: "הפתרון המדויק של אונסאגר מ־1944, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Equation_of_State_Calculations_by_Fast_Computing_Machines", label: { en: "The computing method of 1953", he: "שיטת החישוב מ־1953, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Rotational_temperature", label: { en: "Rotational temperatures of molecules, used for the table", he: "טמפרטורות הסיבוב של מולקולות, ששימשו לטבלה, באנגלית" }, publisher: "Wikipedia" },
  ],
};
