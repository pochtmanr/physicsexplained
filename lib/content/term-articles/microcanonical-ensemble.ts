import type { TermArticle } from "./types";

const STATES = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;
const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;

export const microcanonicalEnsemble: TermArticle = {
  seo: {
    title: { en: "Microcanonical Ensemble: Definition, Entropy and Examples", he: "הצבר המיקרו־קנוני: הגדרה, אנטרופיה ודוגמאות" },
    description: { en: "All the states an isolated system can have at one fixed energy, each equally likely. A small example counted in full, and how temperature comes out of it.", he: "כל המצבים שמערכת מבודדת יכולה להיות בהם באנרגיה קבועה אחת, כולם סבירים באותה מידה. דוגמה קטנה שנספרת עד הסוף, ואיך הטמפרטורה יוצאת ממנה." },
  },
  definition: [
    { en: "The microcanonical ensemble is the collection of all [[term:microstate|microstates]] that an isolated system can have at one fixed energy, all of them equally likely. The volume and the number of particles are fixed too, so it is also called the *NVE ensemble*.", he: "הצבר המיקרו־קנוני הוא האוסף של כל ה[[term:microstate|מיקרו־מצבים]] שמערכת מבודדת יכולה להיות בהם באנרגיה קבועה אחת, כולם סבירים באותה מידה. גם הנפח ומספר החלקיקים קבועים, ולכן הוא נקרא גם *צבר ⁦NVE⁩*." },
    { en: "It describes a system that is left entirely alone. No heat goes in or out, no work is done on it and no particle leaves. The energy then never changes, and the system can only pass between states that have exactly that energy.", he: "הוא מתאר מערכת שמניחים לה לגמרי לנפשה. חום לא נכנס ולא יוצא, לא נעשית עליה עבודה ושום חלקיק לא עוזב. לכן האנרגיה לעולם לא משתנה, והמערכת יכולה לעבור רק בין מצבים שיש להם בדיוק האנרגיה הזאת." },
    {
      scene: "FixedEnergyStatesScene",
      caption: { en: "Every state of a small solid with a fixed energy, drawn in full. Four oscillators share six equal portions of energy, and there are 84 ways to do it. Each picture has the same chance. Now ask how much the first oscillator holds. In a third of the pictures it has nothing, and larger amounts get steadily rarer.", he: "כל המצבים של מוצק קטן באנרגיה קבועה, מצוירים עד האחרון. ארבעה מתנדים מתחלקים בשש מנות שוות של אנרגיה, ויש 84 דרכים לעשות זאת. לכל ציור אותו סיכוי. עכשיו שאלו כמה מחזיק המתנד הראשון. בשליש מהציורים אין לו כלום, וכמויות גדולות יותר נעשות נדירות והולכות." },
    },
    { en: "It is the simplest [[term:ensemble|ensemble]] to describe, and the others are derived from it. It is seldom the easiest one to calculate with.", he: "זה ה[[term:ensemble|צבר]] שהכי פשוט לתאר, והאחרים נגזרים ממנו. רק לעתים רחוקות הוא הנוח ביותר לחישוב." },
  ],
  sections: [
    {
      title: { en: "Why all states count the same", he: "למה כל המצבים נחשבים באותה מידה" },
      blocks: [
        { en: "An isolated system in equilibrium gives no reason to prefer one of its states to another. That they are all equally likely is an assumption, the [[term:fundamental-postulate-of-statistical-mechanics|fundamental postulate]] of statistical mechanics. If there are $\\Omega$ states, each has the probability $1/\\Omega$.", he: "מערכת מבודדת בשיווי משקל לא נותנת שום סיבה להעדיף אחד מהמצבים שלה על אחר. שכולם סבירים באותה מידה זו הנחה, [[term:fundamental-postulate-of-statistical-mechanics|הנחת היסוד]] של המכניקה הסטטיסטית. אם יש $\\Omega$ מצבים, לכל אחד ההסתברות $1/\\Omega$." },
        { en: "With an equal chance for every state, all of physics that remains is counting. The number $\\Omega$ is the [[term:multiplicity|multiplicity]]. For $N$ oscillators and $q$ quanta of energy it follows from a formula worked out in the [[/thermodynamics/microstates-and-macrostates|topic on microstates]]. It grows at a fearful rate. Four oscillators with six quanta have 84 states, ten with twenty have ten million, and a thousand with a thousand have about $10^{600}$.", he: "כשלכל מצב אותו סיכוי, כל הפיזיקה שנשארת היא ספירה. המספר $\\Omega$ הוא ה[[term:multiplicity|ריבוי]]. עבור $N$ מתנדים ו־$q$ קוונטים של אנרגיה נותנת אותו נוסחה שמפותחת ב[[/thermodynamics/microstates-and-macrostates|עמוד על מיקרו־מצבים]]. הוא גדל בקצב מבהיל. לארבעה מתנדים עם שישה קוונטים יש 84 מצבים, לעשרה עם עשרים יש עשרה מיליון, ולאלף עם אלף יש בערך $10^{600}$." },
      ],
    },
    {
      title: { en: "Entropy first, then temperature", he: "קודם אנטרופיה, אחר כך טמפרטורה" },
      blocks: [
        { en: "Nothing in the ensemble is called temperature. The energy is what is given. From the number of states follows the entropy, $S = k_B\\ln\\Omega$, and from the entropy follows everything else. Give the system a little more energy, count again, and see how much the entropy has grown. If it has grown by a lot, the system is cold. The temperature is defined by $1/T = \\partial S/\\partial U$.", he: "בצבר הזה אין שום דבר ששמו טמפרטורה. מה שנתון הוא האנרגיה. ממספר המצבים נובעת האנטרופיה, $S = k_B\\ln\\Omega$, ומהאנטרופיה נובע כל השאר. תנו למערכת עוד קצת אנרגיה, ספרו שוב, ובדקו כמה גדלה האנטרופיה. אם היא גדלה בהרבה, המערכת קרה. הטמפרטורה מוגדרת לפי $1/T = \\partial S/\\partial U$." },
        {
          scene: "EnergySharingScene",
          caption: { en: "Two solids that together have a fixed energy. As one closed system they form a microcanonical ensemble, and every state of the pair counts the same. The bars give the chance of each way to split the energy. Nearly all states lie close to the split where both slopes, and so both temperatures, are equal.", he: "שני מוצקים שיש להם יחד אנרגיה קבועה. כמערכת סגורה אחת הם יוצרים צבר מיקרו־קנוני, וכל מצב של הזוג נחשב באותה מידה. העמודות נותנות את הסיכוי של כל דרך לחלק את האנרגיה. כמעט כל המצבים קרובים לחלוקה שבה שני השיפועים, ולכן גם שתי הטמפרטורות, שווים." },
        },
        { en: "The pressure comes from the same count. Let the volume grow a little at fixed energy, and the change of the entropy gives $P/T$. In this way one function, the entropy as it depends on energy, volume and number of particles, contains the whole thermodynamics of a body.", he: "הלחץ יוצא מאותה ספירה. הגדילו מעט את הנפח באנרגיה קבועה, והשינוי באנטרופיה נותן את $P/T$. כך פונקציה אחת, האנטרופיה כתלות באנרגיה, בנפח ובמספר החלקיקים, מכילה את כל התרמודינמיקה של גוף." },
      ],
    },
    {
      title: { en: "A part of the system has no fixed energy", he: "לחלק מהמערכת אין אנרגיה קבועה" },
      blocks: [
        { en: "Only the whole has a fixed energy. In the first figure the oscillators trade quanta all the time, and the first of them may hold any number from none to six. But the numbers are not equally likely. Whatever it takes is missing for the others, and with less energy they have fewer states.", he: "רק לשלם יש אנרגיה קבועה. באיור הראשון המתנדים מחליפים ביניהם קוונטים כל הזמן, והראשון שבהם יכול להחזיק כל מספר מאפס עד שישה. אבל המספרים לא סבירים באותה מידה. מה שהוא לוקח חסר לאחרים, ועם פחות אנרגיה יש להם פחות מצבים." },
        { en: "With four oscillators the share falls from 28 states to 21, 15, 10, 6, 3 and 1. Make the solid larger and the pattern becomes simple. With 50 oscillators and 50 quanta, one of them holds nothing in 49.5% of the states, one quantum in 25.3%, two in 12.8% and three in 6.4%. Each further quantum about halves the chance.", he: "בארבעה מתנדים החלק יורד מ־28 מצבים ל־21, 15, 10, 6, 3 ו־1. הגדילו את המוצק והדפוס נעשה פשוט. עם 50 מתנדים ו־50 קוונטים, אחד מהם לא מחזיק כלום ב־49.5% מהמצבים, מחזיק קוונט אחד ב־25.3%, שניים ב־12.8% ושלושה ב־6.4%. כל קוונט נוסף מקטין את הסיכוי בערך בחצי." },
        { en: "This exponential fall is the [[term:boltzmann-distribution|Boltzmann distribution]]. Nobody put it in: equal chances for the whole and a fixed total energy are enough. A small part of a large isolated system sees the rest as surroundings at a fixed temperature, and it is described by the [[term:canonical-ensemble|canonical ensemble]].", he: "הירידה המעריכית הזאת היא [[term:boltzmann-distribution|התפלגות בולצמן]]. איש לא הכניס אותה פנימה: מספיקים סיכויים שווים לשלם ואנרגיה כוללת קבועה. חלק קטן של מערכת מבודדת גדולה רואה את כל השאר כסביבה בטמפרטורה קבועה, ואותו מתאר [[term:canonical-ensemble|הצבר הקנוני]]." },
      ],
    },
    {
      title: { en: "How exact is \"exactly one energy\"?", he: "עד כמה מדויקת ״בדיוק אנרגיה אחת״?" },
      blocks: [
        { en: "For molecules that move freely, the energy can have any value, and the chance of hitting one value exactly is nothing. So one takes a thin shell: all states between $E$ and $E + \\delta E$. It seems that the entropy would depend on how thin the shell is. For a large system it does not. A shell a thousand times wider holds a thousand times as many states, which adds $\\ln 1000 = 6.9$ to a logarithm of about $10^{23}$.", he: "למולקולות שנעות בחופשיות האנרגיה יכולה לקבל כל ערך, והסיכוי לפגוע בדיוק בערך אחד הוא אפס. לכן לוקחים קליפה דקה: כל המצבים בין $E$ ל־$E + \\delta E$. נדמה שהאנטרופיה תהיה תלויה בעובי הקליפה. במערכת גדולה היא לא. קליפה רחבה פי אלף מחזיקה פי אלף מצבים, וזה מוסיף $\\ln 1000 = 6.9$ ללוגריתם שגודלו בערך $10^{23}$." },
        { en: "No real system is perfectly isolated either. For large ones that does no harm, since the energy hardly wavers and the canonical ensemble gives the same results with less effort. [[person:josiah-willard-gibbs|Gibbs]] already called the canonical one \"much more manageable\".", he: "גם אין מערכת אמיתית שהיא מבודדת לגמרי. בגדולות זה לא מזיק, כי האנרגיה כמעט לא מתנדנדת, והצבר הקנוני נותן אותן תוצאות בפחות מאמץ. כבר [[person:josiah-willard-gibbs|גיבס]] כתב על הקנוני שהוא ״הרבה יותר נוח לטיפול״." },
      ],
    },
    {
      title: { en: "Where it cannot be replaced", he: "היכן אין לו תחליף" },
      blocks: [
        { en: "Computer models of molecules often start here. The program follows the laws of motion, which conserve energy, so a simulation without any added control samples states of one fixed energy.", he: "מודלים ממוחשבים של מולקולות מתחילים כאן לעתים קרובות. התוכנה פועלת לפי חוקי התנועה, שמשמרים אנרגיה, ולכן הדמיה בלי שום בקרה נוספת דוגמת מצבים של אנרגיה קבועה אחת." },
        { en: "Star clusters are the most curious case. Gravity holds them together, and when such a cluster *loses* energy its stars move faster: it gets hotter. Its heat capacity is negative. In contact with surroundings at a fixed temperature a body like that could not be stable, so the canonical ensemble has no place for it. For an isolated cluster the microcanonical ensemble describes it well. In 1970 the physicist Walter Thirring showed that the two ensembles really do disagree here.", he: "המקרה המוזר ביותר הוא צבירי כוכבים. הכבידה מחזיקה אותם יחד, וכשצביר כזה *מאבד* אנרגיה הכוכבים שלו נעים מהר יותר: הוא מתחמם. קיבול החום שלו שלילי. גוף כזה לא היה יכול להיות יציב במגע עם סביבה בטמפרטורה קבועה, ולכן בצבר הקנוני אין לו מקום. צביר מבודד מתואר היטב בצבר המיקרו־קנוני. ב־1970 הראה הפיזיקאי ולטר תירינג ששני הצברים באמת לא מסכימים כאן." },
      ],
    },
  ],
  formulas: [
    {
      tex: "p_i = \\frac{1}{\\Omega(U, V, N)}",
      text: { en: "The probability of each microstate with the energy U. States with any other energy have probability zero.", he: "ההסתברות של כל מיקרו־מצב שהאנרגיה שלו U. למצבים עם כל אנרגיה אחרת ההסתברות אפס." },
      topic: STATES,
    },
    {
      tex: "S = k_B \\ln \\Omega(U, V, N)",
      text: { en: "The entropy is the logarithm of the number of states, times the Boltzmann constant.", he: "האנטרופיה היא הלוגריתם של מספר המצבים, כפול קבוע בולצמן." },
      topic: BOLTZMANN,
    },
    {
      tex: "\\frac{1}{T} = \\frac{\\partial S}{\\partial U}, \\qquad \\frac{P}{T} = \\frac{\\partial S}{\\partial V}",
      text: { en: "Temperature and pressure are read from the slopes of the entropy against energy and against volume.", he: "קוראים את הטמפרטורה ואת הלחץ מהשיפועים של האנטרופיה מול האנרגיה ומול הנפח." },
      topic: STATES,
    },
    {
      tex: "P(n) = \\frac{\\Omega(N-1,\\, q-n)}{\\Omega(N,\\, q)}",
      text: { en: "The share of the states in which one chosen oscillator of N holds n of the q quanta: the number of ways to give the rest to the others, divided by the number of all states.", he: "החלק מהמצבים שבהם מתנד אחד נבחר מתוך N מחזיק n מתוך q הקוונטים: מספר הדרכים לתת את השאר לאחרים, חלקי מספר כל המצבים." },
      topic: STATES,
    },
  ],
  table: {
    title: { en: "Small solids counted in full", he: "מוצקים קטנים, נספרים עד הסוף" },
    intro: { en: "All states of N oscillators that share q quanta, and the part of them in which one chosen oscillator has none. The last column is that part for a solid without end and with the same energy per oscillator.", he: "כל המצבים של N מתנדים שמתחלקים ב־q קוונטים, והחלק מהם שבו למתנד אחד נבחר אין כלום. העמודה האחרונה היא אותו חלק במוצק אינסופי עם אותה אנרגיה למתנד." },
    header: [{ en: "Oscillators", he: "מתנדים" }, { en: "Quanta", he: "קוונטים" }, { en: "Microstates", he: "מיקרו־מצבים" }, { en: "One of them empty", he: "אחד מהם ריק" }, { en: "In an endless solid", he: "במוצק אינסופי" }],
    rows: [
      ["3", "3", "10", "40.0%", "50%"],
      ["4", "6", "84", "33.3%", "40%"],
      ["7", "7", "1716", "46.2%", "50%"],
      ["10", "20", "10,015,005", "31.0%", "33.3%"],
      ["50", "50", "5.0 × 10²⁸", "49.5%", "50%"],
      ["1000", "1000", "1.0 × 10⁶⁰⁰", "49.97%", "50%"],
    ],
  },
  timeline: [
    {
      year: "1868",
      title: { en: "Fixed energy, shared at random", he: "אנרגיה קבועה, מחולקת באקראי" },
      text: { en: "[[person:ludwig-boltzmann|Boltzmann]] gives every state of one total energy its due weight and asks what a single molecule does. For many molecules he finds [[person:james-clerk-maxwell|Maxwell's]] law of speeds.", he: "[[person:ludwig-boltzmann|בולצמן]] נותן לכל מצב של אנרגיה כוללת אחת את המשקל הראוי לו ושואל מה עושה מולקולה בודדת. כשיש מולקולות רבות הוא מקבל את חוק המהירויות של [[person:james-clerk-maxwell|מקסוול]]." },
    },
    {
      year: "1877",
      title: { en: "Seven molecules, seven portions", he: "שבע מולקולות, שבע מנות" },
      text: { en: "To show how the counting works, Boltzmann lets seven molecules share seven portions of energy and lists the 1716 ways.", he: "כדי להראות איך הספירה עובדת, בולצמן נותן לשבע מולקולות להתחלק בשבע מנות של אנרגיה ומונה את 1716 הדרכים." },
    },
    {
      year: "1879",
      title: { en: "The same energy in all", he: "אותה אנרגיה בכולן" },
      text: { en: "Maxwell imagines many systems that move differently, \"the total energy being the same in all\". They form a microcanonical ensemble before the name.", he: "מקסוול מדמיין מערכות רבות שנעות באופן שונה, ״כשהאנרגיה הכוללת זהה בכולן״. הן יוצרות צבר מיקרו־קנוני עוד לפני השם." },
    },
    {
      year: "1884",
      title: { en: "The ergode", he: "הארגודה" },
      text: { en: "Boltzmann gives such a collection a name of its own, the ergode. The word *ergodic* has remained.", he: "בולצמן נותן לאוסף כזה שם משלו, ארגודה. המילה *ארגודי* נשארה." },
    },
    {
      year: "1902",
      title: { en: "Gibbs names it", he: "גיבס נותן את השם" },
      text: { en: "[[person:josiah-willard-gibbs|Gibbs]] narrows a range of energies until one is left. \"We shall call the limiting distribution at which we arrive by this process *microcanonical*.\"", he: "[[person:josiah-willard-gibbs|גיבס]] מצמצם תחום של אנרגיות עד שנשארת אחת. ״להתפלגות הגבולית שאליה אנחנו מגיעים בתהליך הזה נקרא *מיקרו־קנונית*.״" },
    },
    {
      year: "1970",
      title: { en: "Where the ensembles part", he: "המקום שבו הצברים נפרדים" },
      text: { en: "Walter Thirring publishes \"Systems with negative specific heat\". The negative value shows only in the microcanonical ensemble.", he: "ולטר תירינג מפרסם את ״מערכות עם חום סגולי שלילי״. הערך השלילי מופיע רק בצבר המיקרו־קנוני." },
    },
  ],
  questions: [
    {
      question: { en: "What is the microcanonical ensemble in simple terms?", he: "מהו הצבר המיקרו־קנוני, במילים פשוטות?" },
      answer: { en: "All the ways an isolated system can be arranged without changing its energy, each given the same probability.", he: "כל הדרכים שבהן אפשר לסדר מערכת מבודדת בלי לשנות את האנרגיה שלה, ולכל אחת אותה הסתברות." },
    },
    {
      question: { en: "What is the difference between the microcanonical and the canonical ensemble?", he: "מה ההבדל בין הצבר המיקרו־קנוני לצבר הקנוני?" },
      answer: { en: "In the microcanonical ensemble the energy is fixed and the temperature follows from it. In the canonical ensemble the temperature is fixed by the surroundings and the energy fluctuates.", he: "בצבר המיקרו־קנוני האנרגיה קבועה והטמפרטורה נובעת ממנה. בצבר הקנוני הסביבה קובעת את הטמפרטורה והאנרגיה מתנודדת." },
    },
    {
      question: { en: "Why is it called microcanonical?", he: "למה הוא נקרא מיקרו־קנוני?" },
      answer: { en: "Gibbs called his main distribution canonical, that is, standard. It can be cut into very thin slices of nearly constant energy, and one such slice is microcanonical.", he: "גיבס קרא להתפלגות העיקרית שלו קנונית, כלומר תקנית. אפשר לחתוך אותה לפרוסות דקות מאוד של אנרגיה כמעט קבועה, ופרוסה אחת כזאת היא מיקרו־קנונית." },
    },
    {
      question: { en: "What is held constant in the NVE ensemble?", he: "מה מוחזק קבוע בצבר ⁦NVE⁩?" },
      answer: { en: "The number of particles N, the volume V and the energy E. Temperature and pressure are results.", he: "מספר החלקיקים N, הנפח V והאנרגיה E. הטמפרטורה והלחץ הם תוצאות." },
    },
    {
      question: { en: "Does every particle have the same energy?", he: "האם לכל חלקיק אותה אנרגיה?" },
      answer: { en: "No. Only the total is fixed. Single particles exchange energy all the time, and small amounts are more likely than large ones.", he: "לא. רק הסכום קבוע. חלקיקים בודדים מחליפים ביניהם אנרגיה כל הזמן, וכמויות קטנות סבירות יותר מגדולות." },
    },
  ],
  related: ["ensemble", "fundamental-postulate-of-statistical-mechanics", "canonical-ensemble", "multiplicity", "microstate", "boltzmann-entropy-formula", "boltzmann-distribution", "thermodynamic-system"],
  links: [
    { url: "https://archive.org/stream/elementaryprinci00gibbrich/elementaryprinci00gibbrich_djvu.txt", label: { en: "Gibbs, Elementary Principles in Statistical Mechanics (1902), chapter X", he: "גיבס, עקרונות יסוד במכניקה סטטיסטית (1902), פרק 10, באנגלית" }, publisher: "Internet Archive" },
    { url: "https://archive.org/stream/scientificpapers02maxwuoft/scientificpapers02maxwuoft_djvu.txt", label: { en: "Maxwell, On Boltzmann's Theorem (1879), in Scientific Papers, vol. II", he: "מקסוול, על המשפט של בולצמן (1879), בתוך כתבים מדעיים, כרך ב׳, באנגלית" }, publisher: "Internet Archive" },
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Boltzmann's Work in Statistical Physics: the paper of 1868", he: "עבודתו של בולצמן בפיזיקה סטטיסטית: המאמר מ־1868, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://arxiv.org/pdf/1604.04239", label: { en: "Gallavotti, Ergodicity: a historical perspective (2016): the ergode of 1884", he: "גלבוטי, ארגודיות: מבט היסטורי (2016), באנגלית: הארגודה מ־1884" }, publisher: "arXiv" },
    { url: "https://arxiv.org/pdf/cond-mat/9812172", label: { en: "Lynden-Bell, Negative Specific Heat in Astronomy, Physics and Chemistry (1998)", he: "לינדן־בל, חום סגולי שלילי באסטרונומיה, בפיזיקה ובכימיה (1998), באנגלית" }, publisher: "arXiv" },
    { url: "https://doi.org/10.1007/BF01403177", label: { en: "Thirring, Systems with Negative Specific Heat (1970)", he: "תירינג, מערכות עם חום סגולי שלילי (1970)" }, publisher: "Zeitschrift für Physik" },
    { url: "https://en.wikipedia.org/wiki/Microcanonical_ensemble", label: { en: "Microcanonical ensemble", he: "הצבר המיקרו־קנוני" }, publisher: "Wikipedia" },
  ],
};
