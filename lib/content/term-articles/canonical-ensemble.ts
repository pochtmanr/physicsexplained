import type { TermArticle } from "./types";

const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;
const FLUCTUATIONS = { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" } as const;

export const canonicalEnsemble: TermArticle = {
  seo: {
    title: { en: "Canonical Ensemble (NVT): Meaning, Formula and Examples", he: "הצבר הקנוני (⁦NVT⁩): משמעות, נוסחה ודוגמאות" },
    description: { en: "The canonical ensemble describes a system held at a fixed temperature while its energy varies. Why the energy wavers, by how much, and when to use it.", he: "הצבר הקנוני מתאר מערכת שמוחזקת בטמפרטורה קבועה בזמן שהאנרגיה שלה משתנה. למה האנרגיה מתנודדת, בכמה, ומתי משתמשים בו." },
  },
  definition: [
    { en: "The canonical ensemble is the collection of all the states a system can be in when its surroundings hold it at a fixed temperature, each with its probability. The number of particles and the volume are fixed too, so it is also called the *NVT ensemble*. The energy is not fixed: it can pass to and from the surroundings.", he: "הצבר הקנוני הוא האוסף של כל המצבים שמערכת יכולה להיות בהם כשהסביבה מחזיקה אותה בטמפרטורה קבועה, כל אחד עם ההסתברות שלו. גם מספר החלקיקים והנפח קבועים, ולכן הוא נקרא גם *צבר ⁦NVT⁩*. האנרגיה לא קבועה: היא יכולה לעבור אל הסביבה וממנה." },
    { en: "Think of a bottle standing in a large water bath. The bath sets the temperature. The energy of what is in the bottle rises and falls a little all the time, as molecules on both sides knock against the glass. A state with energy $E$ turns up with a probability proportional to $e^{-E/k_BT}$, the [[term:boltzmann-factor|Boltzmann factor]].", he: "חשבו על בקבוק שעומד באמבט מים גדול. האמבט קובע את הטמפרטורה. האנרגיה של מה שבבקבוק עולה ויורדת מעט כל הזמן, כי מולקולות משני הצדדים נתקלות בזכוכית. מצב שהאנרגיה שלו $E$ מופיע בהסתברות שפרופורציונלית ל־$e^{-E/k_BT}$, [[term:boltzmann-factor|גורם בולצמן]]." },
    {
      scene: "BathContactScene",
      caption: { en: "Three oscillators trade energy with a bath, one quantum at a time. The upper graph follows their energy. The bars below show how much of the time they spent at each value, and the circles show the canonical law. With 300 oscillators in the bath the two agree. With only 3 they do not: such a bath cannot hold the temperature steady.", he: "שלושה מתנדים סוחרים באנרגיה עם אמבט, קוונט אחד בכל פעם. הגרף העליון עוקב אחרי האנרגיה שלהם. העמודות שמתחתיו מראות כמה מהזמן הם היו בכל ערך, והעיגולים מראים את החוק הקנוני. כשיש באמבט 300 מתנדים, השניים מתאימים. כשיש בו רק 3 הם לא: אמבט כזה לא יכול להחזיק טמפרטורה יציבה." },
    },
    { en: "The word *ensemble* stands for a great number of imagined copies of the system, explained under [[term:ensemble|ensemble]]. In the canonical one the copies share a temperature and differ in energy.", he: "המילה *צבר* מציינת מספר גדול של עותקים מדומיינים של המערכת, כפי שמוסבר בערך [[term:ensemble|צבר]]. בצבר הקנוני לעותקים יש אותה טמפרטורה ואנרגיות שונות." },
  ],
  sections: [
    {
      title: { en: "Why high energy is rare", he: "למה אנרגיה גבוהה נדירה" },
      blocks: [
        { en: "Nothing pushes the system towards low energy. What counts is the bath. Every quantum the system holds is one the bath does not have, and with less energy the bath has fewer ways to be arranged. A state of high energy is rare because it leaves the surroundings with so few states of their own.", he: "שום דבר לא דוחף את המערכת לאנרגיה נמוכה. מה שקובע הוא האמבט. כל קוונט שהמערכת מחזיקה חסר לאמבט, ועם פחות אנרגיה יש לאמבט פחות דרכים להסתדר. מצב של אנרגיה גבוהה נדיר כי הוא משאיר לסביבה כל כך מעט מצבים משלה." },
        { en: "Every extra $k_BT$ in the system cuts the number of ways left to the bath by the same factor, 2.7. That is why the law is an exponential, and why it is the same for a molecule, a crystal or a cup of tea. It holds as long as the [[term:heat-reservoir|reservoir]] is so large that its temperature does not notice the loan. The [[/thermodynamics/the-partition-function|topic on the partition function]] gives the derivation.", he: "כל $k_BT$ נוסף במערכת מקטין את מספר הדרכים שנשארות לאמבט באותו גורם, 2.7. לכן החוק הוא מעריכי, ולכן הוא זהה למולקולה, לגביש ולכוס תה. הוא תקף כל עוד ה[[term:heat-reservoir|מאגר]] גדול כל כך שהטמפרטורה שלו לא מרגישה בהלוואה. [[/thermodynamics/the-partition-function|העמוד על פונקציית החלוקה]] מביא את ההוכחה." },
        { en: "The sum of all the Boltzmann factors is the [[term:partition-function|partition function]] $Z$. Dividing by it turns the factors into probabilities. The quantity that settles which way changes go at a fixed temperature and volume is the [[term:helmholtz-free-energy|Helmholtz free energy]], $-k_BT\\ln Z$.", he: "הסכום של כל גורמי בולצמן הוא [[term:partition-function|פונקציית החלוקה]] $Z$. החילוק בה הופך את הגורמים להסתברויות. הגודל שקובע לאיזה כיוון הולכים שינויים בטמפרטורה ובנפח קבועים הוא [[term:helmholtz-free-energy|האנרגיה החופשית של הלמהולץ]], $-k_BT\\ln Z$." },
      ],
    },
    {
      title: { en: "How much does the energy waver?", he: "עד כמה האנרגיה מתנודדת?" },
      blocks: [
        { en: "The Boltzmann factor favours low energy. So why does a gas not sit at the lowest energy it can have? Because there is only one such state, or a few, while at higher energies the number of states is enormous. The probability of an energy is the number of states there times the factor. One rises, the other falls, and in between is a peak.", he: "גורם בולצמן מעדיף אנרגיה נמוכה. אז למה גז לא יושב באנרגיה הנמוכה ביותר שלו? כי יש רק מצב אחד כזה, או כמה, ואילו באנרגיות גבוהות יותר מספר המצבים עצום. ההסתברות של אנרגיה היא מספר המצבים שם כפול הגורם. האחד עולה, האחר יורד, וביניהם יש שיא." },
        { en: "For one atom the peak is very broad. Its energy can be almost anything, and the typical distance from the mean is 82% of the mean. Put more atoms together and their highs and lows cancel. A hundred atoms stray by 8%, a million by 0.08%.", he: "באטום אחד השיא רחב מאוד. האנרגיה שלו יכולה להיות כמעט כל דבר, והמרחק האופייני מהממוצע הוא 82% מהממוצע. צרפו עוד אטומים, והעליות והירידות שלהם מבטלות זו את זו. מאה אטומים סוטים ב־8%, מיליון ב־0.08%." },
        {
          scene: "EnergyPeakScene",
          caption: { en: "Why a gas at a fixed temperature has a nearly fixed energy. The upper graph shows the number of states, which climbs with energy, and the Boltzmann factor, which drops. The lower one shows their product. Add atoms and the peak closes in on the mean, which is set by the temperature alone.", he: "למה לגז בטמפרטורה קבועה יש אנרגיה כמעט קבועה. הגרף העליון מראה את מספר המצבים, שמטפס עם האנרגיה, ואת גורם בולצמן, שיורד. התחתון מראה את המכפלה שלהם. הוסיפו אטומים, והשיא נסגר על הממוצע, שרק הטמפרטורה קובעת." },
        },
        { en: "For $10^{23}$ atoms the spread is 2.6 parts in $10^{12}$. No thermometer or calorimeter would ever show it. Such a gas might just as well have a fixed energy, and that is why the canonical and the [[term:microcanonical-ensemble|microcanonical ensemble]] give the same pressure and the same heat capacity.", he: "ב־$10^{23}$ אטומים הפיזור הוא 2.6 חלקים ב־$10^{12}$. שום מד־חום או קלורימטר לא יראה אותו לעולם. לגז כזה הייתה יכולה באותה מידה להיות אנרגיה קבועה, ולכן הצבר הקנוני ו[[term:microcanonical-ensemble|הצבר המיקרו־קנוני]] נותנים אותו לחץ ואותו קיבול חום." },
        { en: "The wavering is real all the same, and useful. Its size is set by the heat capacity: a body that takes up energy easily also wavers more. One can therefore find the heat capacity of a model substance in a computer without heating it, by watching its energy tremble. More on this in [[/thermodynamics/fluctuations-and-dissipation|fluctuations and dissipation]].", he: "ובכל זאת התנודות אמיתיות, וגם שימושיות. הגודל שלהן נקבע לפי קיבול החום: גוף שקולט אנרגיה בקלות גם מתנודד יותר. לכן אפשר למצוא במחשב את קיבול החום של חומר מודל בלי לחמם אותו, רק מהתבוננות ברעידות של האנרגיה שלו. עוד על כך ב[[/thermodynamics/fluctuations-and-dissipation|עמוד על תנודות ודיסיפציה]]." },
      ],
    },
    {
      title: { en: "When to use it, and when not", he: "מתי להשתמש בו, ומתי לא" },
      blocks: [
        { en: "It is the right description for most of what stands on a laboratory bench: a sample in a bath of liquid helium, a protein in water, one atom among the others of a crystal. The system may be of any size, a single molecule included. The bath must be large, and the contact weak, so that the energy of the contact itself can be left out.", he: "זה התיאור הנכון לרוב מה שעומד על שולחן במעבדה: דגימה באמבט של הליום נוזלי, חלבון במים, אטום אחד בין האחרים בגביש. המערכת יכולה להיות בכל גודל, גם מולקולה אחת. האמבט צריך להיות גדול, והמגע חלש, כדי שאפשר יהיה להתעלם מהאנרגיה של המגע עצמו." },
        { en: "It is also the easiest to calculate with. In the microcanonical ensemble one has to count the states of exactly one energy. Here all states are allowed, and the sum often falls apart into small factors.", he: "הוא גם הקל ביותר לחישוב. בצבר המיקרו־קנוני צריך לספור את המצבים של אנרגיה אחת בדיוק. כאן כל המצבים מותרים, והסכום מתפרק לעיתים קרובות לגורמים קטנים." },
        {
          heading: { en: "Where it fails", he: "היכן הוא נכשל" },
        },
        { en: "If particles can come and go, the number $N$ is not fixed, and the [[term:grand-canonical-ensemble|grand canonical ensemble]] takes over. If the system is cut off from everything, the microcanonical one is meant. And for a star cluster held together by its own gravity the canonical ensemble does not work at all. Gibbs himself noted that point masses which attract each other by the inverse square of the distance have to be left out.", he: "אם חלקיקים יכולים לבוא וללכת, המספר $N$ לא קבוע, ואת המקום תופס [[term:grand-canonical-ensemble|הצבר הגרנד־קנוני]]. אם המערכת מנותקת מהכול, מתאים הצבר המיקרו־קנוני. ובצביר כוכבים שהכבידה שלו עצמו מחזיקה אותו יחד, הצבר הקנוני לא עובד כלל. גיבס עצמו ציין שיש להוציא מהכלל מסות נקודתיות שנמשכות זו לזו ביחס הפוך לריבוע המרחק." },
        { en: "The law also says nothing about how fast the system gets there. Hot coffee that has just been poured into a cold cup is not in the canonical ensemble yet.", he: "החוק גם לא אומר דבר על המהירות שבה המערכת מגיעה לשם. קפה חם שנמזג זה עתה לכוס קרה עדיין אינו בצבר הקנוני." },
      ],
    },
    {
      title: { en: "What is canonical about it?", he: "מה קנוני בו?" },
      blocks: [
        { en: "*Canonical* means standard, the one that sets the rule. [[person:josiah-willard-gibbs|Josiah Willard Gibbs]] chose the word in his book of 1902. The distribution, he wrote, \"on account of its unique importance in the theory of statistical equilibrium, I have ventured to call canonical\". One constant in it, the one we write as $k_BT$, plays the part of temperature: two systems that can exchange energy are in equilibrium when it is the same for both.", he: "*קנוני* פירושו תקני, זה שקובע את הכלל. [[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] בחר במילה בספרו מ־1902. להתפלגות הזאת, כתב, ״בשל החשיבות הייחודית שלה בתאוריה של שיווי המשקל הסטטיסטי, הרשיתי לעצמי לקרוא קנונית״. קבוע אחד בה, זה שאנחנו כותבים $k_BT$, ממלא את תפקיד הטמפרטורה: שתי מערכות שיכולות להחליף אנרגיה נמצאות בשיווי משקל כשהוא זהה בשתיהן." },
        { en: "He was not the first to use it. [[person:ludwig-boltzmann|Ludwig Boltzmann]] had described the same collection in 1884, under the name *holode*. His paper was little read and the name did not last.", he: "הוא לא היה הראשון שהשתמש בו. [[person:ludwig-boltzmann|לודוויג בולצמן]] תיאר את אותו אוסף כבר ב־1884, בשם *הולודה* (⁦holode⁩). המאמר שלו נקרא מעט, והשם לא החזיק מעמד." },
      ],
    },
  ],
  formulas: [
    {
      tex: "p_i = \\frac{e^{-E_i/k_BT}}{Z}, \\qquad Z = \\sum_i e^{-E_i/k_BT}",
      text: { en: "The canonical distribution: the probability of one state i with the energy E at the temperature T.", he: "ההתפלגות הקנונית: ההסתברות של מצב אחד ⁦i⁩ שהאנרגיה שלו E, בטמפרטורה T." },
      topic: PARTITION,
    },
    {
      tex: "P(E) = \\frac{\\Omega(E)\\,e^{-E/k_BT}}{Z}",
      text: { en: "The probability of an energy, which many states may share. Ω is the number of states that have it.", he: "ההסתברות של אנרגיה, שמצבים רבים יכולים לחלוק. Ω הוא מספר המצבים שיש להם האנרגיה הזאת." },
      topic: PARTITION,
    },
    {
      tex: "F = -k_BT\\ln Z",
      text: { en: "The Helmholtz free energy, the thermodynamic quantity that belongs to this ensemble.", he: "האנרגיה החופשית של הלמהולץ, הגודל התרמודינמי ששייך לצבר הזה." },
      topic: PARTITION,
    },
    {
      tex: "\\sigma_E^2 = k_BT^2\\,C_V",
      text: { en: "The spread of the energy, squared. C is the heat capacity of the whole system at constant volume.", he: "הפיזור של האנרגיה, בריבוע. C הוא קיבול החום של המערכת כולה בנפח קבוע." },
      topic: FLUCTUATIONS,
    },
    {
      tex: "\\frac{\\sigma_E}{\\langle E\\rangle} = \\sqrt{\\frac{2}{3N}}",
      text: { en: "The same for an ideal gas of N single atoms, as a share of the mean energy.", he: "אותו דבר לגז אידאלי של N אטומים בודדים, כחלק מהאנרגיה הממוצעת." },
      topic: FLUCTUATIONS,
    },
  ],
  table: {
    title: { en: "How steady is the energy of a gas?", he: "כמה יציבה האנרגיה של גז?" },
    intro: { en: "Spread of the energy of a gas of single atoms in contact with a bath. The second column is the side of a cube that holds so many atoms at 300 K and 1 atm.", he: "הפיזור של האנרגיה בגז חד־אטומי שנמצא במגע עם אמבט. העמודה השנייה היא הצלע של קובייה שיש בה מספר כזה של אטומים ב־⁦300 K⁩ וב־⁦1 atm⁩." },
    header: [{ en: "Atoms", he: "אטומים" }, { en: "Side of the cube", he: "צלע הקובייה" }, { en: "Spread of the energy", he: "פיזור האנרגיה" }],
    rows: [
      [{ en: "1", he: "1" }, { en: "3.4 nm", he: "⁦3.4 nm⁩" }, { en: "82%", he: "82%" }],
      [{ en: "100", he: "100" }, { en: "16 nm", he: "⁦16 nm⁩" }, { en: "8.2%", he: "8.2%" }],
      [{ en: "10⁶", he: "⁦10⁶⁩" }, { en: "0.34 µm", he: "⁦0.34 µm⁩" }, { en: "0.082%", he: "0.082%" }],
      [{ en: "10¹²", he: "⁦10¹²⁩" }, { en: "34 µm", he: "⁦34 µm⁩" }, { en: "8 parts in 10 million", he: "8 חלקים ב־10 מיליון" }],
      [{ en: "10²³", he: "⁦10²³⁩" }, { en: "16 cm", he: "⁦16 cm⁩" }, { en: "2.6 parts in a million million", he: "2.6 חלקים במיליון מיליון" }],
    ],
  },
  timeline: [
    {
      year: "1884",
      title: { en: "Boltzmann's holode", he: "ההולודה של בולצמן" },
      text: { en: "[[person:ludwig-boltzmann|Boltzmann]] describes collections of systems that behave as bodies in heat equilibrium do. One of them is today's canonical ensemble.", he: "[[person:ludwig-boltzmann|בולצמן]] מתאר אוספים של מערכות שמתנהגים כמו גופים בשיווי משקל תרמי. אחד מהם הוא הצבר הקנוני של היום." },
    },
    {
      year: "1902",
      title: { en: "Gibbs names it", he: "גיבס נותן לו שם" },
      text: { en: "[[person:josiah-willard-gibbs|Gibbs]] makes the canonical ensemble the centre of statistical mechanics. He also shows that large systems in it would \"appear to human observation\" as if all had the same energy.", he: "[[person:josiah-willard-gibbs|גיבס]] שם את הצבר הקנוני במרכז המכניקה הסטטיסטית. הוא גם מראה שמערכות גדולות בצבר הזה ״ייראו להתבוננות האנושית״ כאילו לכולן אותה אנרגיה." },
    },
    {
      year: "1922",
      title: { en: "Averages instead of the likeliest state", he: "ממוצעים במקום המצב הסביר ביותר" },
      text: { en: "Charles Galton Darwin and Ralph Fowler reach the same results in another way, by calculating the average over all ways to share out the energy of many systems.", he: "צ׳ארלס גלטון דרווין וראלף פאולר מגיעים לאותן תוצאות בדרך אחרת, כשהם מחשבים את הממוצע על כל הדרכים לחלק את האנרגיה של מערכות רבות." },
    },
    {
      year: "1953",
      title: { en: "The ensemble inside a computer", he: "הצבר בתוך מחשב" },
      text: { en: "Metropolis, the Rosenbluths and the Tellers publish a method that wanders through states so that each turns up with its canonical probability. It is still at the base of many simulations of liquids and molecules.", he: "מטרופוליס, בני הזוג רוזנבלות׳ ובני הזוג טלר מפרסמים שיטה שנודדת בין מצבים כך שכל אחד מופיע בהסתברות הקנונית שלו. היא עדיין הבסיס להדמיות רבות של נוזלים ומולקולות." },
    },
  ],
  questions: [
    {
      question: { en: "What is the canonical ensemble in simple terms?", he: "מהו הצבר הקנוני, במילים פשוטות?" },
      answer: { en: "All the states a system can have while its surroundings keep it at a fixed temperature, each weighted by how likely it is. Its energy may vary, its number of particles may not.", he: "כל המצבים שיכולים להיות למערכת כשהסביבה מחזיקה אותה בטמפרטורה קבועה, כל אחד עם משקל לפי כמה הוא סביר. האנרגיה שלה יכולה להשתנות, מספר החלקיקים שלה לא." },
    },
    {
      question: { en: "What is constant in the canonical ensemble?", he: "מה קבוע בצבר הקנוני?" },
      answer: { en: "The number of particles, the volume and the temperature, hence NVT. The energy fluctuates.", he: "מספר החלקיקים, הנפח והטמפרטורה, ומכאן ⁦NVT⁩. האנרגיה מתנודדת." },
    },
    {
      question: { en: "What is the difference between canonical and grand canonical?", he: "מה ההבדל בין הצבר הקנוני לצבר הגרנד־קנוני?" },
      answer: { en: "In both, energy passes to and from the surroundings. In the [[term:grand-canonical-ensemble|grand canonical ensemble]] particles do too, so their number also fluctuates.", he: "בשניהם אנרגיה עוברת אל הסביבה וממנה. ב[[term:grand-canonical-ensemble|צבר הגרנד־קנוני]] עוברים גם חלקיקים, ולכן גם המספר שלהם מתנודד." },
    },
    {
      question: { en: "Is energy conserved in the canonical ensemble?", he: "האם האנרגיה נשמרת בצבר הקנוני?" },
      answer: { en: "For the system together with the bath, yes. The energy of the system alone goes up when the bath's goes down.", he: "במערכת ובאמבט יחד, כן. האנרגיה של המערכת לבדה עולה כשזו של האמבט יורדת." },
    },
    {
      question: { en: "Can a single atom be described by the canonical ensemble?", he: "האם אפשר לתאר אטום בודד בעזרת הצבר הקנוני?" },
      answer: { en: "Yes. The rest of the crystal or gas is its bath. It is the bath that must be large, not the system.", he: "כן. שאר הגביש או הגז הוא האמבט שלו. האמבט הוא שצריך להיות גדול, לא המערכת." },
    },
  ],
  related: ["ensemble", "microcanonical-ensemble", "grand-canonical-ensemble", "partition-function", "boltzmann-distribution", "boltzmann-factor", "heat-reservoir", "helmholtz-free-energy", "fluctuation"],
  links: [
    { url: "https://archive.org/stream/elementaryprinci00gibbrich/elementaryprinci00gibbrich_djvu.txt", label: { en: "Gibbs, Elementary Principles in Statistical Mechanics (1902): preface and chapter IV", he: "גיבס, עקרונות יסוד במכניקה סטטיסטית (1902): ההקדמה ופרק 4, באנגלית" }, publisher: "Internet Archive" },
    { url: "https://arxiv.org/pdf/1604.04239", label: { en: "Gallavotti, Ergodicity: a historical perspective (2016), on Boltzmann's holode", he: "גלבוטי, ארגודיות: מבט היסטורי (2016), על ההולודה של בולצמן, באנגלית" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Canonical_ensemble", label: { en: "Canonical ensemble", he: "הצבר הקנוני, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://mathshistory.st-andrews.ac.uk/Obituaries/Fowler_RAS/", label: { en: "Ralph Fowler's obituary: the method of averages of 1922", he: "הספד לראלף פאולר: שיטת הממוצעים מ־1922, באנגלית" }, publisher: "MacTutor, University of St Andrews" },
    { url: "https://en.wikipedia.org/wiki/Equation_of_State_Calculations_by_Fast_Computing_Machines", label: { en: "The computing method of 1953", he: "שיטת החישוב מ־1953, באנגלית" }, publisher: "Wikipedia" },
  ],
};
