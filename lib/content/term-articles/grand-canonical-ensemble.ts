import type { TermArticle } from "./types";

const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;
const FREE = { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" } as const;

export const grandCanonicalEnsemble: TermArticle = {
  seo: {
    title: { en: "Grand Canonical Ensemble (µVT): Open Systems Explained", he: "הצבר הגרנד־קנוני (⁦µVT⁩): מערכות פתוחות, הסבר ודוגמאות" },
    description: { en: "The grand canonical ensemble describes a system that trades energy and particles with its surroundings. Its formula, how N fluctuates, and an example.", he: "הצבר הגרנד־קנוני מתאר מערכת שמחליפה אנרגיה וחלקיקים עם הסביבה שלה. הנוסחה שלו, איך N מתנודד, ודוגמה מחושבת." },
  },
  definition: [
    { en: "The grand canonical ensemble is the collection of all the states a system can be in when it exchanges both energy and particles with its surroundings. Three things are fixed: the volume, the temperature, and the [[term:chemical-potential|chemical potential]] $\\mu$, which says how readily the surroundings give up a particle. It is also called the *µVT ensemble*.", he: "הצבר הגרנד־קנוני הוא האוסף של כל המצבים שמערכת יכולה להיות בהם כשהיא מחליפה עם הסביבה גם אנרגיה וגם חלקיקים. שלושה דברים קבועים: הנפח, הטמפרטורה ו[[term:chemical-potential|הפוטנציאל הכימי]] $\\mu$, שאומר עד כמה הסביבה מוותרת בקלות על חלקיק. הוא נקרא גם *צבר ⁦µVT⁩*." },
    { en: "The simplest case is a piece of a gas with no wall around it. Mark off one cubic centimetre of the air in a room. Molecules cross its faces all the time in both directions. The number inside is never settled, but it stays close to a mean, and the rest of the room acts as a store of energy and molecules.", he: "המקרה הפשוט ביותר הוא חלק מגז, בלי שום קיר סביבו. סמנו סנטימטר מעוקב אחד מהאוויר שבחדר. מולקולות חוצות את הפאות שלו כל הזמן בשני הכיוונים. המספר שבפנים לעולם לא קבוע, אבל הוא נשאר קרוב לממוצע, ושאר החדר משמש מאגר של אנרגיה ושל מולקולות." },
    {
      scene: "OpenWindowScene",
      caption: { en: "Molecules pass through a window in a gas, and their number wavers. The dashed square has no walls. The graph follows the number inside, and the bars beside it show how often each number came up. Make the window smaller and the wavering grows compared with the mean.", he: "מולקולות עוברות דרך חלון בגז, והמספר שלהן מתנודד. לריבוע המקווקו אין קירות. הגרף עוקב אחרי המספר שבפנים, והעמודות שלצידו מראות כמה פעמים הופיע כל מספר. הקטינו את החלון, והתנודות גדלות בהשוואה לממוצע." },
    },
    { en: "The name comes from [[person:josiah-willard-gibbs|Josiah Willard Gibbs]]. He called an [[term:ensemble|ensemble]] *grand* if its systems differ in the number of particles, and *petit* if they do not. The grand one is made of many petit ones, one for every number.", he: "השם בא מ[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]]. הוא קרא ל[[term:ensemble|צבר]] *⁦grand⁩*, גדול, אם המערכות שלו שונות זו מזו במספר החלקיקים, ו*⁦petit⁩*, קטן, אם לא. הצבר הגדול מורכב מהרבה צברים קטנים, אחד לכל מספר." },
  ],
  sections: [
    {
      title: { en: "The weight of a state with N particles", he: "המשקל של מצב עם N חלקיקים" },
      blocks: [
        { en: "In the [[term:canonical-ensemble|canonical ensemble]] a state of energy $E$ has the weight $e^{-E/k_BT}$. It is rare if it takes much energy from the surroundings. Now the system can take particles as well, and that costs the surroundings something too, or gains them something. The chemical potential is the price of one particle. A state with $N$ particles and energy $E$ has the weight $e^{-(E-\\mu N)/k_BT}$.", he: "ב[[term:canonical-ensemble|צבר הקנוני]] למצב שהאנרגיה שלו $E$ יש המשקל $e^{-E/k_BT}$. הוא נדיר אם הוא לוקח הרבה אנרגיה מהסביבה. עכשיו המערכת יכולה לקחת גם חלקיקים, וגם זה עולה לסביבה משהו, או מרוויח לה משהו. הפוטנציאל הכימי הוא המחיר של חלקיק אחד. למצב עם $N$ חלקיקים ואנרגיה $E$ יש המשקל $e^{-(E-\\mu N)/k_BT}$." },
        { en: "Add up the weights over all numbers of particles and all states, and you have the *grand partition function*, written $\\Xi$, the Greek capital xi. It does the work of the [[term:partition-function|partition function]]: divide a weight by it, and you have a probability. The term for no particles at all belongs to the sum. Gibbs called the empty system \"a barren subject of study in itself\", but he kept it.", he: "חברו את המשקלים על כל מספרי החלקיקים ועל כל המצבים, ותקבלו את *פונקציית החלוקה הגרנד־קנונית*, שמסמנים $\\Xi$, האות היוונית הגדולה קסי. היא עושה את העבודה של [[term:partition-function|פונקציית החלוקה]]: חלקו בה משקל, ותקבלו הסתברות. האיבר של אפס חלקיקים שייך לסכום. גיבס קרא למערכת הריקה ״נושא עקר למחקר בפני עצמו״, אבל השאיר אותה." },
        { en: "The logarithm of $\\Xi$ has a very direct meaning. For a uniform substance, $k_BT\\ln\\Xi$ is the pressure times the volume.", he: "ללוגריתם של $\\Xi$ יש משמעות ישירה מאוד. בחומר אחיד, $k_BT\\ln\\Xi$ הוא הלחץ כפול הנפח." },
      ],
    },
    {
      title: { en: "An example with only two terms", he: "דוגמה עם שני איברים בלבד" },
      blocks: [
        { en: "Muscle holds oxygen in a protein called myoglobin. Each molecule of it has one place where one oxygen molecule can sit. Treat that place as the system. It has two states, empty and full, so the grand sum has two terms: 1 for empty, and $e^{(\\mu-E)/k_BT}$ for full, where $E$ is the energy of the bound molecule.", he: "השריר מחזיק חמצן בחלבון ששמו מיוגלובין. בכל מולקולה שלו יש מקום אחד שמולקולת חמצן אחת יכולה לשבת בו. התייחסו למקום הזה כמערכת. יש לה שני מצבים, ריק ומלא, ולכן בסכום הגרנד־קנוני יש שני איברים: 1 לריק, ו־$e^{(\\mu-E)/k_BT}$ למלא, כאשר $E$ היא האנרגיה של המולקולה הקשורה." },
        { en: "The chemical potential of the oxygen rises with its pressure $P$, in such a way that the second term is simply proportional to $P$. So the sum is $1 + P/P_{1/2}$, where $P_{1/2}$ is the pressure at which half the places are filled. The share of full places is the second term divided by the sum. One number describes the whole curve. For the myoglobin of hoofed land animals it was measured as 3.7 mmHg.", he: "הפוטנציאל הכימי של החמצן עולה עם הלחץ שלו $P$, כך שהאיבר השני פשוט פרופורציונלי ל־$P$. לכן הסכום הוא $1 + P/P_{1/2}$, כאשר $P_{1/2}$ הוא הלחץ שבו חצי מהמקומות מלאים. חלקם של המקומות המלאים הוא האיבר השני חלקי הסכום. מספר אחד מתאר את העקומה כולה. במיוגלובין של פרסתניים יבשתיים נמדד הערך ⁦3.7 mmHg⁩." },
        {
          scene: "OxygenSiteScene",
          caption: { en: "One place for one oxygen molecule, empty or full. The strip shows the two terms of the grand sum as shares. The curve shows how the full share rises with the oxygen pressure and then levels off, because a full place can take no more. The upright bar is the spread of the number bound, largest at half filling.", he: "מקום אחד למולקולת חמצן אחת, ריק או מלא. הרצועה מראה את שני האיברים של הסכום הגרנד־קנוני כחלקים. העקומה מראה איך החלק המלא עולה עם לחץ החמצן ואז מתיישר, כי מקום מלא לא יכול לקבל עוד. הקו האנכי הוא הפיזור של המספר הקשור, והוא הגדול ביותר כשחצי מהמקומות מלאים." },
        },
        { en: "The same two terms describe gas molecules sticking to separate places on a clean surface. That law is named after Irving Langmuir, who found it by balancing arrivals and departures. The grand sum needs no such story. It does not ask how the molecules come and go, only which states exist and what they cost.", he: "אותם שני איברים מתארים מולקולות גז שנצמדות למקומות נפרדים על משטח נקי. החוק הזה נקרא על שם אירווינג לנגמיור, שמצא אותו מהאיזון בין מגיעות לעוזבות. הסכום הגרנד־קנוני לא צריך סיפור כזה. הוא לא שואל איך המולקולות באות והולכות, רק אילו מצבים קיימים וכמה הם עולים." },
      ],
    },
    {
      title: { en: "How much does the number waver?", he: "עד כמה המספר מתנודד?" },
      blocks: [
        { en: "For an ideal gas the spread of the number is the square root of its mean. A window that holds 20 molecules on average will typically hold between 15 and 25. For a million the spread is a thousand, a tenth of a percent. This is the same rule that holds for tossed coins and raindrops, since the molecules pay no attention to each other.", he: "בגז אידאלי הפיזור של המספר הוא השורש של הממוצע שלו. בחלון שיש בו בממוצע 20 מולקולות יהיו בדרך כלל בין 15 ל־25. במיליון הפיזור הוא אלף, עשירית האחוז. זה אותו כלל שמתקיים בהטלות מטבע ובטיפות גשם, כי המולקולות לא שמות לב זו לזו." },
        { en: "In a real substance they do, and the spread tells how easily it can be compressed. Liquid water resists compression strongly, so the number of molecules in a small volume of it is much steadier than in a gas. Close to the [[term:critical-point|critical point]] of a fluid it is the other way round: the fluid gives way to the slightest push, and the number wavers so strongly that a clear liquid turns milky.", he: "בחומר אמיתי הן כן, והפיזור אומר כמה קל לדחוס אותו. מים נוזליים מתנגדים בחוזקה לדחיסה, ולכן מספר המולקולות בנפח קטן של מים יציב בהרבה מאשר בגז. קרוב ל[[term:critical-point|נקודה הקריטית]] של זורם המצב הפוך: הזורם נכנע לדחיפה הקלה ביותר, והמספר מתנודד כל כך שנוזל צלול נעשה חלבי." },
        { en: "For everyday amounts the wavering is far below anything one could measure. Then it makes no difference whether the number is fixed or free, and the grand canonical and the canonical ensemble give the same results. One picks the easier sum.", he: "בכמויות יומיומיות התנודות קטנות בהרבה מכל מה שאפשר למדוד. אז אין הבדל אם המספר קבוע או חופשי, והצבר הגרנד־קנוני והצבר הקנוני נותנים אותן תוצאות. בוחרים את הסכום הקל יותר." },
      ],
    },
    {
      title: { en: "Why quantum physics needs it", he: "למה הפיזיקה הקוונטית צריכה אותו" },
      blocks: [
        { en: "For electrons and other quantum particles the free number is a great help even when the true number is fixed. Look at a single quantum state as an open system. Particles in the other states are its surroundings. For electrons, which never share a state, there are again two terms, empty and full. For particles that may share, such as helium-4 atoms, there is a term for every number.", he: "באלקטרונים ובחלקיקים קוונטיים אחרים המספר החופשי עוזר מאוד גם כשהמספר האמיתי קבוע. הביטו במצב קוונטי יחיד כמערכת פתוחה. החלקיקים שבמצבים האחרים הם הסביבה שלו. לאלקטרונים, שלעולם לא חולקים מצב, יש שוב שני איברים, ריק ומלא. לחלקיקים שיכולים לחלוק, כמו אטומי הליום־4, יש איבר לכל מספר." },
        { en: "From these short sums follow the [[term:fermi-dirac-distribution|Fermi–Dirac]] and the [[term:bose-einstein-distribution|Bose–Einstein distribution]], which say how many particles a state holds on average. With a fixed total number the states could not be treated one by one, since a particle more in one would mean a particle less in another. The page on [[/thermodynamics/bose-and-fermi-statistics|Bose and Fermi statistics]] works through both sums.", he: "מהסכומים הקצרים האלה נובעות [[term:fermi-dirac-distribution|התפלגות פרמי–דיראק]] ו[[term:bose-einstein-distribution|התפלגות בוז–איינשטיין]], שאומרות כמה חלקיקים יש בממוצע במצב. עם מספר כולל קבוע לא היה אפשר לטפל במצבים אחד אחד, כי חלקיק נוסף באחד פירושו חלקיק פחות באחר. העמוד על [[/thermodynamics/bose-and-fermi-statistics|סטטיסטיקת בוז ופרמי]] עובר על שני הסכומים." },
        { en: "There is also a case where the number is not fixed by anything. Photons in a hot oven are made and swallowed by its walls all the time. Nothing has to be paid for one more, apart from its energy, and their chemical potential is zero.", he: "יש גם מקרה שבו שום דבר לא קובע את המספר. פוטונים בתנור חם נוצרים כל הזמן בקירות שלו ונבלעים בהם. לא צריך לשלם דבר על עוד אחד, מלבד האנרגיה שלו, והפוטנציאל הכימי שלהם הוא אפס." },
      ],
    },
  ],
  formulas: [
    {
      tex: "p_i = \\frac{e^{-(E_i-\\mu N_i)/k_BT}}{\\Xi}",
      text: { en: "The probability of a state i that has the energy E and N particles. µ is the chemical potential of the surroundings.", he: "ההסתברות של מצב ⁦i⁩ שיש לו אנרגיה E ו־N חלקיקים. µ הוא הפוטנציאל הכימי של הסביבה." },
      topic: PARTITION,
    },
    {
      tex: "\\Xi = \\sum_{N=0}^{\\infty} e^{\\mu N/k_BT}\\,Z_N",
      text: { en: "The grand partition function, sorted by the number of particles. Z with the index N is the ordinary partition function of a system with N particles, and it is 1 for none.", he: "פונקציית החלוקה הגרנד־קנונית, מסודרת לפי מספר החלקיקים. Z עם האינדקס N היא פונקציית החלוקה הרגילה של מערכת עם N חלקיקים, וכשאין חלקיקים היא 1." },
      topic: PARTITION,
    },
    {
      tex: "PV = k_BT\\ln\\Xi",
      text: { en: "The pressure of a uniform substance, straight from the sum.", he: "הלחץ של חומר אחיד, ישר מתוך הסכום." },
      topic: FREE,
    },
    {
      tex: "\\langle N\\rangle = k_BT\\,\\frac{\\partial \\ln\\Xi}{\\partial \\mu}",
      text: { en: "The mean number of particles, at fixed temperature and volume.", he: "המספר הממוצע של חלקיקים, בטמפרטורה ובנפח קבועים." },
      topic: FREE,
    },
    {
      tex: "\\sigma_N^2 = k_BT\\,\\frac{\\partial\\langle N\\rangle}{\\partial\\mu} = \\langle N\\rangle \\;\\;\\text{(ideal gas)}",
      text: { en: "The spread of the number, squared. For an ideal gas it equals the mean.", he: "הפיזור של המספר, בריבוע. בגז אידאלי הוא שווה לממוצע." },
      topic: FREE,
    },
  ],
  table: {
    title: { en: "Molecules in a small volume of air", he: "מולקולות בנפח קטן של אוויר" },
    intro: { en: "Air treated as an ideal gas at 300 K and 1 atm. The volume is a cube with no walls.", he: "האוויר נחשב לגז אידאלי ב־⁦300 K⁩ וב־⁦1 atm⁩. הנפח הוא קובייה בלי קירות." },
    header: [{ en: "Side of the cube", he: "צלע הקובייה" }, { en: "Mean number", he: "מספר ממוצע" }, { en: "Spread", he: "פיזור" }, { en: "Spread as a share", he: "הפיזור כחלק מהממוצע" }],
    rows: [
      [{ en: "10 nm", he: "⁦10 nm⁩" }, { en: "24", he: "24" }, { en: "4.9", he: "4.9" }, { en: "20%", he: "20%" }],
      [{ en: "100 nm", he: "⁦100 nm⁩" }, { en: "24,500", he: "24,500" }, { en: "160", he: "160" }, { en: "0.64%", he: "0.64%" }],
      [{ en: "1 µm", he: "⁦1 µm⁩" }, { en: "24 million", he: "24 מיליון" }, { en: "4,900", he: "4,900" }, { en: "0.02%", he: "0.02%" }],
      [{ en: "1 mm", he: "⁦1 mm⁩" }, { en: "2.4 × 10¹⁶", he: "⁦2.4 × 10¹⁶⁩" }, { en: "1.6 × 10⁸", he: "⁦1.6 × 10⁸⁩" }, { en: "6 parts in 10⁹", he: "6 חלקים ב־⁦10⁹⁩" }],
      [{ en: "1 cm", he: "⁦1 cm⁩" }, { en: "2.4 × 10¹⁹", he: "⁦2.4 × 10¹⁹⁩" }, { en: "4.9 × 10⁹", he: "⁦4.9 × 10⁹⁩" }, { en: "2 parts in 10¹⁰", he: "2 חלקים ב־⁦10¹⁰⁩" }],
    ],
  },
  timeline: [
    {
      year: "1902",
      title: { en: "Gibbs's last chapter", he: "הפרק האחרון של גיבס" },
      text: { en: "[[person:josiah-willard-gibbs|Gibbs]] ends his book on statistical mechanics with systems \"composed of molecules\" whose number may vary, and introduces the grand ensemble.", he: "[[person:josiah-willard-gibbs|גיבס]] מסיים את ספרו על מכניקה סטטיסטית במערכות ש״מורכבות ממולקולות״ והמספר שלהן יכול להשתנות, ומציג את הצבר הגדול." },
    },
    {
      year: "1918",
      title: { en: "Langmuir's law of adsorption", he: "חוק הספיחה של לנגמיור" },
      text: { en: "Irving Langmuir publishes his study of gases on glass, mica and platinum. His curve for a surface that fills up is the one that a grand sum of two terms gives.", he: "אירווינג לנגמיור מפרסם את המחקר שלו על גזים שעל זכוכית, נציץ ופלטינה. העקומה שלו למשטח שמתמלא היא זו שנותן סכום גרנד־קנוני של שני איברים." },
    },
    {
      year: "1926",
      title: { en: "Into quantum physics", he: "אל הפיזיקה הקוונטית" },
      text: { en: "Wolfgang Pauli uses the grand canonical ensemble to simplify Fermi's calculation for a gas of particles that exclude each other. He applies it to the magnetism of metals.", he: "וולפגנג פאולי משתמש בצבר הגרנד־קנוני כדי לפשט את החישוב של פרמי לגז של חלקיקים שמוציאים זה את זה. הוא מיישם אותו על המגנטיות של מתכות." },
    },
    {
      year: "1935",
      title: { en: "Fowler removes the mechanism", he: "פאולר מסיר את המנגנון" },
      text: { en: "Ralph Fowler derives Langmuir's law by statistics alone. It depends, he writes, only on \"the whole set of states, adsorbed and free, accessible to the molecules in question\".", he: "ראלף פאולר גוזר את החוק של לנגמיור בעזרת סטטיסטיקה בלבד. הוא תלוי, הוא כותב, רק ב״קבוצה השלמה של המצבים, הספוחים והחופשיים, הנגישים למולקולות הנדונות״." },
    },
    {
      year: "2015",
      title: { en: "Myoglobin across the animals", he: "מיוגלובין אצל בעלי חיים שונים" },
      text: { en: "Traver Wright and Randall Davis compare the myoglobin of 25 species of birds and mammals. The half-filling pressures all lie between 2.40 and 4.85 mmHg, diving animals included.", he: "טרייבר רייט ורנדל דייוויס משווים את המיוגלובין של 25 מינים של עופות ויונקים. הלחצים שבהם חצי מהמקומות מלאים נמצאים כולם בין 2.40 ל־⁦4.85 mmHg⁩, גם אצל בעלי חיים צוללים." },
    },
  ],
  questions: [
    {
      question: { en: "What is the grand canonical ensemble in simple terms?", he: "מהו הצבר הגרנד־קנוני, במילים פשוטות?" },
      answer: { en: "All the states of a system that is open to its surroundings: energy and particles may come and go. The surroundings fix the temperature and the chemical potential.", he: "כל המצבים של מערכת שפתוחה לסביבה שלה: אנרגיה וחלקיקים יכולים לבוא וללכת. הסביבה קובעת את הטמפרטורה ואת הפוטנציאל הכימי." },
    },
    {
      question: { en: "When do you use the grand canonical ensemble?", he: "מתי משתמשים בצבר הגרנד־קנוני?" },
      answer: { en: "When the number of particles is not fixed, as in a part of a gas, on a surface that takes up molecules, or in an oven full of light. And for quantum gases, because it makes the sum easy.", he: "כשמספר החלקיקים לא קבוע, למשל בחלק מגז, על משטח שקולט מולקולות או בתנור מלא אור. וגם בגזים קוונטיים, כי הוא מקל על חישוב הסכום." },
    },
    {
      question: { en: "What is the grand partition function?", he: "מהי פונקציית החלוקה הגרנד־קנונית?" },
      answer: { en: "The sum of the weights of all states with all numbers of particles. Dividing by it turns the weights into probabilities.", he: "סכום המשקלים של כל המצבים עם כל מספרי החלקיקים. החילוק בה הופך את המשקלים להסתברויות." },
    },
    {
      question: { en: "Why is it called grand?", he: "למה הוא נקרא ״גרנד״?" },
      answer: { en: "Gibbs used the word for an ensemble made up of many ordinary ones, one for each number of particles. He called the ordinary ones petit.", he: "גיבס השתמש במילה ⁦grand⁩, גדול, לצבר שמורכב מהרבה צברים רגילים, אחד לכל מספר חלקיקים. לרגילים הוא קרא ⁦petit⁩, קטן." },
    },
    {
      question: { en: "What is the difference between the canonical and the grand canonical ensemble?", he: "מה ההבדל בין הצבר הקנוני לצבר הגרנד־קנוני?" },
      answer: { en: "In the [[term:canonical-ensemble|canonical ensemble]] the number of particles is fixed. In the grand canonical one it wavers, and the chemical potential is fixed in its place.", he: "ב[[term:canonical-ensemble|צבר הקנוני]] מספר החלקיקים קבוע. בצבר הגרנד־קנוני הוא מתנודד, ובמקומו קבוע הפוטנציאל הכימי." },
    },
  ],
  related: ["ensemble", "canonical-ensemble", "microcanonical-ensemble", "chemical-potential", "partition-function", "fluctuation", "fermi-dirac-distribution", "bose-einstein-distribution"],
  links: [
    { url: "https://archive.org/stream/elementaryprinci00gibbrich/elementaryprinci00gibbrich_djvu.txt", label: { en: "Gibbs, Elementary Principles in Statistical Mechanics (1902), chapter XV", he: "גיבס, עקרונות יסוד במכניקה סטטיסטית (1902), פרק 15, באנגלית" }, publisher: "Internet Archive" },
    { url: "https://en.wikipedia.org/wiki/Grand_canonical_ensemble", label: { en: "Grand canonical ensemble", he: "הצבר הגרנד־קנוני, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Langmuir_adsorption_model", label: { en: "Langmuir's adsorption law and its derivation from the grand sum", he: "חוק הספיחה של לנגמיור והגזירה שלו מהסכום הגרנד־קנוני, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://doi.org/10.1017/S0305004100013359", label: { en: "Fowler, A Statistical Derivation of Langmuir's Adsorption Isotherm (1935)", he: "פאולר, גזירה סטטיסטית של איזותרמת הספיחה של לנגמיור (1935), באנגלית" }, publisher: "Cambridge University Press" },
    { url: "https://pubmed.ncbi.nlm.nih.gov/25987728/", label: { en: "Myoglobin oxygen affinity in aquatic and terrestrial birds and mammals (2015)", he: "זיקת המיוגלובין לחמצן אצל עופות ויונקים במים וביבשה (2015), באנגלית" }, publisher: "PubMed" },
    { url: "https://arxiv.org/pdf/0810.2213", label: { en: "Straumann, Wolfgang Pauli and Modern Physics (2008)", he: "שטראומן, וולפגנג פאולי והפיזיקה המודרנית (2008), באנגלית" }, publisher: "arXiv" },
  ],
};
