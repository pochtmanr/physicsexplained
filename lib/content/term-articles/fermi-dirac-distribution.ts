import type { TermArticle } from "./types";

export const fermiDiracDistribution: TermArticle = {
  seo: {
    title: { en: "Fermi–Dirac Distribution: Formula, Graph and Meaning", he: "התפלגות פרמי–דיראק: נוסחה, גרף ומשמעות" },
    description: { en: "The Fermi–Dirac distribution gives the chance that a state holds an electron. The formula in plain words, its graph, and its role in metals and chips.", he: "התפלגות פרמי–דיראק נותנת את ההסתברות שבמצב נמצא אלקטרון. הנוסחה במילים פשוטות, הגרף שלה, והתפקיד שלה במתכות ובשבבים." },
  },
  definition: [
    { en: "The Fermi–Dirac distribution gives the chance that a state is occupied, when the particles are of the kind that never share one. Such particles are called fermions. Electrons, protons and neutrons are fermions. No two identical ones can be in the same state at once. This is the exclusion principle, which Wolfgang Pauli stated for electrons in 1925.", he: "התפלגות פרמי–דיראק נותנת את ההסתברות שמצב מאוכלס, כשהחלקיקים הם מהסוג שלא חולק מצב אף פעם. חלקיקים כאלה נקראים פרמיונים. אלקטרונים, פרוטונים ונייטרונים הם פרמיונים. שניים זהים מהם לא יכולים להיות באותו מצב בבת אחת. זה עקרון האיסור, שוולפגנג פאולי ניסח לאלקטרונים ב־1925." },
    { en: "For a state of energy $\\varepsilon$ at the temperature $T$ the chance is $f = 1/(e^{(\\varepsilon-\\mu)/k_BT}+1)$. The energy $\\mu$ is the [[term:chemical-potential|chemical potential]], which electrical engineers call the Fermi level. A state exactly there is occupied half of the time. States well below it are almost always full, and states well above it almost always empty.", he: "למצב שהאנרגיה שלו $\\varepsilon$, בטמפרטורה $T$, ההסתברות היא $f = 1/(e^{(\\varepsilon-\\mu)/k_BT}+1)$. האנרגיה $\\mu$ היא [[term:chemical-potential|הפוטנציאל הכימי]], שמהנדסי חשמל קוראים לו רמת פרמי. מצב שנמצא בדיוק שם מאוכלס מחצית מהזמן. מצבים הרבה מתחתיו מלאים כמעט תמיד, ומצבים הרבה מעליו ריקים כמעט תמיד." },
    {
      scene: "FermiStepScene",
      caption: { en: "Full below, empty above, and undecided only near μ. Each dot is a state, filled at random with the chance that the curve gives. At absolute zero the edge is sharp. Heat softens it over a band about 4.4 kT wide, and leaves the rest alone.", he: "מלא למטה, ריק למעלה, ולא מוכרע רק ליד μ. כל נקודה היא מצב, שמתמלא באקראי בהסתברות שהעקומה נותנת. באפס המוחלט הקצה חד. החום מרכך אותו בתחום שרוחבו בערך ⁦4.4 kT⁩, ולא נוגע בשאר." },
    },
    { en: "The formula never gives more than 1, as it must be if no state holds two. The edge is narrow, since at room temperature $k_BT$ is only 0.026 [[term:electron-volt|electronvolts]]. A state 0.1 eV above $\\mu$ is filled 2% of the time, and one 0.3 eV above only nine times in a million.", he: "הנוסחה לא נותנת אף פעם יותר מ־1, כמו שצריך אם אין מצב שמחזיק שניים. הקצה צר, כי בטמפרטורת החדר $k_BT$ הוא רק 0.026 [[term:electron-volt|אלקטרון־וולט]]. מצב שנמצא ⁦0.1 eV⁩ מעל $\\mu$ מאוכלס 2% מהזמן, ומצב שנמצא ⁦0.3 eV⁩ מעליו רק תשע פעמים במיליון." },
  ],
  sections: [
    {
      title: { en: "Where the formula comes from", he: "מאיפה באה הנוסחה" },
      blocks: [
        { en: "There are only two cases to compare. A state is empty, or it holds one particle. Let the empty case have the weight 1. A particle costs the energy $\\varepsilon$ but is taken from a supply where it was worth $\\mu$, so the filled case has the weight $e^{-(\\varepsilon-\\mu)/k_BT}$, as in the [[term:grand-canonical-ensemble|grand canonical ensemble]].", he: "יש רק שני מקרים להשוות ביניהם. מצב הוא ריק, או שיש בו חלקיק אחד. ניתן למקרה הריק משקל 1. חלקיק עולה את האנרגיה $\\varepsilon$, אבל הוא נלקח ממאגר שבו היה שווה $\\mu$, ולכן למקרה המלא יש משקל $e^{-(\\varepsilon-\\mu)/k_BT}$, כמו ב[[term:grand-canonical-ensemble|צבר הגרנד־קנוני]]." },
        { en: "The chance of the filled case is its weight divided by the sum of both. Divide above and below by that weight, and the formula is there. With no limit to the number of particles the same sum would go on for ever. The $+1$ would turn into a $-1$, and the result would be the [[term:bose-einstein-distribution|Bose–Einstein distribution]].", he: "ההסתברות של המקרה המלא היא המשקל שלו חלקי הסכום של שני המשקלים. חלקו את המונה ואת המכנה במשקל הזה, והנוסחה לפניכם. בלי הגבלה על מספר החלקיקים היה אותו סכום נמשך עד אינסוף. ה־$+1$ היה נעשה $-1$, והתוצאה הייתה [[term:bose-einstein-distribution|התפלגות בוז–איינשטיין]]." },
        { en: "The curve has a neat symmetry. A state a little above $\\mu$ is full exactly as often as a state equally far below is empty. Engineers use the empty places as if they were particles themselves, and call them holes.", he: "לעקומה יש סימטרייה יפה. מצב מעט מעל $\\mu$ מלא בדיוק באותה תכיפות שבה מצב במרחק שווה מתחתיו ריק. מהנדסים מתייחסים אל המקומות הריקים כאילו היו חלקיקים בעצמם, וקוראים להם חורים." },
      ],
    },
    {
      title: { en: "A sea of electrons", he: "ים של אלקטרונים" },
      blocks: [
        { en: "In a metal some electrons are free to move through the whole piece. A cubic centimetre of copper has $8.5\\times10^{22}$ of them. They cannot all rest in the lowest state, so they fill the states from the bottom up, two in each state of motion, one for each direction of [[term:spin|spin]]. The last ones end up high.", he: "במתכת חלק מהאלקטרונים חופשיים לנוע דרך הגוש כולו. בסנטימטר מעוקב של נחושת יש $8.5\\times10^{22}$ כאלה. לא כולם יכולים לנוח במצב הנמוך ביותר, ולכן הם ממלאים את המצבים מלמטה למעלה, שניים בכל מצב תנועה, אחד לכל כיוון של ה[[term:spin|ספין]]. האחרונים מגיעים גבוה." },
        { en: "The highest filled energy at absolute zero is the Fermi energy. For copper it is 7.0 eV. Electrons at that energy move at about 1600 kilometres per second, however cold the metal is. In a classical gas they would need a temperature of 82,000 K for such an energy.", he: "האנרגיה המאוכלסת הגבוהה ביותר באפס המוחלט היא אנרגיית פרמי. בנחושת היא ⁦7.0 eV⁩. אלקטרונים באנרגיה הזאת נעים במהירות של כ־1600 קילומטרים לשנייה, קרה המתכת ככל שתהיה. בגז קלאסי הייתה דרושה להם טמפרטורה של ⁦82,000 K⁩ בשביל אנרגיה כזאת." },
        {
          scene: "FermiSeaScene",
          caption: { en: "The electrons of a metal fill its states like water in a basin. The curve gives the number of states at each energy, and the filled part shows the electrons. Room temperature hardly ruffles the surface. Try three metals, and temperatures far beyond their boiling points.", he: "האלקטרונים של מתכת ממלאים את המצבים שלה כמו מים באגן. העקומה נותנת את מספר המצבים בכל אנרגיה, והחלק המלא מראה את האלקטרונים. טמפרטורת החדר בקושי מסעירה את פני הים. נסו שלוש מתכות, וטמפרטורות הרבה מעבר לנקודות הרתיחה שלהן." },
        },
        { en: "This settled an old puzzle. By the classical rule every free electron should take up heat, and a metal should have a much larger [[term:specific-heat-capacity|heat capacity]] than an insulator. It does not. An electron deep in the sea has no empty state within reach. Only those near the surface can take up heat, and at 300 K each electron of copper contributes on average 0.018 $k_B$, not the 1.5 $k_B$ of a classical gas.", he: "זה פתר חידה ישנה. לפי הכלל הקלאסי כל אלקטרון חופשי אמור לקלוט חום, ולמתכת אמור להיות [[term:specific-heat-capacity|קיבול חום]] גדול בהרבה משל מבודד. זה לא כך. לאלקטרון בעומק הים אין מצב ריק בהישג יד. רק אלה שקרובים לפני הים יכולים לקלוט חום, וב־⁦300 K⁩ כל אלקטרון של נחושת תורם בממוצע 0.018 $k_B$, ולא 1.5 $k_B$ כמו בגז קלאסי." },
      ],
    },
    {
      title: { en: "From chips to stars", he: "משבבים עד כוכבים" },
      blocks: [
        { en: "In a semiconductor $\\mu$ lies in a gap, a range of energies in which there are no states. In pure silicon the nearest free states are about 0.56 eV above it. At 300 K such a state is filled four times in ten billion. That is why pure silicon conducts poorly, and why it conducts better when warm. A few added atoms move $\\mu$ up or down, and with it the number of carriers. Transistors are built on this.", he: "במוליך למחצה $\\mu$ נמצא בתוך פער, תחום של אנרגיות שאין בו מצבים. בצורן טהור המצבים הפנויים הקרובים ביותר נמצאים בערך ⁦0.56 eV⁩ מעליו. ב־⁦300 K⁩ מצב כזה מאוכלס ארבע פעמים בעשרה מיליארד. לכן צורן טהור מוליך בקושי, ולכן הוא מוליך טוב יותר כשהוא חם. תוספת של מעט אטומים זרים מזיזה את $\\mu$ למעלה או למטה, ואיתו את מספר נושאי המטען. על זה בנויים טרנזיסטורים." },
        { en: "Fermions also resist being squeezed. In a smaller space the states have higher energies, and the particles must fill them all the same. The pressure this makes remains at absolute zero. In 1926 Ralph Fowler saw that it holds up white dwarfs, burnt-out stars as heavy as the Sun and about as large as the Earth.", he: "פרמיונים גם מתנגדים לדחיסה. במרחב קטן יותר האנרגיות של המצבים גבוהות יותר, והחלקיקים חייבים למלא אותם בכל זאת. הלחץ שנוצר כך נשאר גם באפס המוחלט. ב־1926 ראה ראלף פאולר שהוא מחזיק ננסים לבנים, כוכבים שרופים כבדים כמו השמש וגדולים בערך כמו כדור הארץ." },
        { en: "The pressure is not a new force between the electrons. It is the kinetic energy of particles that have nowhere lower to go.", he: "הלחץ הזה איננו כוח חדש בין האלקטרונים. הוא האנרגיה הקינטית של חלקיקים שאין להם לאן לרדת." },
      ],
    },
    {
      title: { en: "Found twice in one year", he: "התגלתה פעמיים בשנה אחת" },
      blocks: [
        { en: "Enrico Fermi presented the count in Rome on 7 February 1926. He wanted to know what becomes of a gas near absolute zero if Pauli's rule holds for its atoms. [[person:paul-dirac|Paul Dirac]] reached the same law from the new quantum mechanics in a paper received on 26 August of that year. He showed that it belongs to particles whose common wave function changes its sign when two of them are exchanged.", he: "אנריקו פרמי הציג את הספירה ברומא ב־7 בפברואר 1926. הוא רצה לדעת מה קורה לגז ליד האפס המוחלט אם הכלל של פאולי תקף לאטומים שלו. [[person:paul-dirac|פול דיראק]] הגיע לאותו חוק מתוך מכניקת הקוונטים החדשה, במאמר שהתקבל ב־26 באוגוסט של אותה שנה. הוא הראה שהחוק שייך לחלקיקים שפונקציית הגל המשותפת שלהם מחליפה סימן כששניים מהם מתחלפים." },
        { en: "Arnold Sommerfeld applied the law to metals in 1927, and the electron theory of solids grew from there. When the filling of the states is small, the $+1$ no longer matters, and the law becomes the old [[term:boltzmann-distribution|Boltzmann distribution]]. That is the case for the air in a room and for the few free electrons in pure silicon. The page on [[/thermodynamics/bose-and-fermi-statistics|Bose and Fermi statistics]] derives the law and follows it into metals.", he: "ארנולד זומרפלד החיל את החוק על מתכות ב־1927, ומשם צמחה תורת האלקטרונים של המוצקים. כשהאכלוס של המצבים קטן, ה־$+1$ כבר לא חשוב, והחוק נעשה [[term:boltzmann-distribution|התפלגות בולצמן]] הישנה. כך זה באוויר שבחדר ובאלקטרונים החופשיים המעטים של צורן טהור. העמוד על [[/thermodynamics/bose-and-fermi-statistics|סטטיסטיקת בוז ופרמי]] גוזר את החוק ועוקב אחריו אל המתכות." },
        { en: "As for which particles are fermions, the [[term:spin|spin]] decides: a half, one and a half, and so on in units of $\\hbar$. An atom counts as a whole. Helium-3, with two protons, one neutron and two electrons, is a fermion. Helium-4, with one neutron more, is a boson.", he: "אילו חלקיקים הם פרמיונים? ה[[term:spin|ספין]] מכריע: חצי, אחד וחצי וכן הלאה, ביחידות של $\\hbar$. אטום נחשב כשלם אחד. הליום־3, עם שני פרוטונים, נייטרון אחד ושני אלקטרונים, הוא פרמיון. הליום־4, עם נייטרון אחד נוסף, הוא בוזון." },
      ],
    },
  ],
  formulas: [
    {
      tex: "f(\\varepsilon) = \\frac{1}{e^{(\\varepsilon-\\mu)/k_BT} + 1}",
      text: { en: "The chance that a state of energy ε is occupied. It is also the mean number of particles in the state.", he: "ההסתברות שמצב בעל אנרגיה ε מאוכלס. זה גם המספר הממוצע של חלקיקים במצב." },
      topic: { branchSlug: "thermodynamics", topicSlug: "bose-and-fermi-statistics" },
    },
    {
      tex: "1 - f(\\mu+\\delta) = f(\\mu-\\delta)",
      text: { en: "The symmetry about μ: a state above is empty as often as its mirror image below is full.", he: "הסימטרייה סביב μ: מצב שמעליו ריק באותה תכיפות שבה תמונת הראי שלו מתחתיו מלאה." },
    },
    {
      tex: "E_F = \\frac{\\hbar^2}{2m}\\left(3\\pi^2 n\\right)^{2/3}",
      text: { en: "The Fermi energy of n free electrons per volume, the highest filled energy at absolute zero.", he: "אנרגיית פרמי של n אלקטרונים חופשיים ליחידת נפח, האנרגיה המאוכלסת הגבוהה ביותר באפס המוחלט." },
    },
  ],
  table: {
    title: { en: "How often a state is filled", he: "כל כמה זמן מצב מאוכלס" },
    intro: { en: "The chance f for states at different heights above the chemical potential.", he: "ההסתברות f למצבים בגבהים שונים מעל הפוטנציאל הכימי." },
    header: [{ en: "Energy above μ", he: "אנרגיה מעל μ" }, { en: "300 K", he: "⁦300 K⁩" }, { en: "1000 K", he: "⁦1000 K⁩" }],
    rows: [
      [{ en: "−0.1 eV", he: "⁦−0.1 eV⁩" }, { en: "97.95%", he: "97.95%" }, { en: "76.1%", he: "76.1%" }],
      [{ en: "0", he: "0" }, { en: "50%", he: "50%" }, { en: "50%", he: "50%" }],
      [{ en: "0.1 eV", he: "⁦0.1 eV⁩" }, { en: "2.05%", he: "2.05%" }, { en: "23.9%", he: "23.9%" }],
      [{ en: "0.2 eV", he: "⁦0.2 eV⁩" }, { en: "0.044%", he: "0.044%" }, { en: "8.9%", he: "8.9%" }],
      [{ en: "0.3 eV", he: "⁦0.3 eV⁩" }, { en: "0.0009%", he: "0.0009%" }, { en: "3.0%", he: "3.0%" }],
    ],
  },
  timeline: [
    { year: "1925", title: { en: "The exclusion principle", he: "עקרון האיסור" }, text: { en: "Wolfgang Pauli finds that no two electrons of an atom are in the same state.", he: "וולפגנג פאולי מוצא שאין באטום שני אלקטרונים באותו מצב." } },
    { year: "1926", title: { en: "Fermi in February", he: "פרמי בפברואר" }, text: { en: "Enrico Fermi applies the principle to a gas and obtains the distribution.", he: "אנריקו פרמי מחיל את העיקרון על גז ומקבל את ההתפלגות." } },
    { year: "1926", title: { en: "Dirac in August", he: "דיראק באוגוסט" }, text: { en: "[[person:paul-dirac|Paul Dirac]] derives it from quantum mechanics and separates the two kinds of particles.", he: "[[person:paul-dirac|פול דיראק]] גוזר אותה ממכניקת הקוונטים ומפריד בין שני סוגי החלקיקים." } },
    { year: "1926", title: { en: "White dwarfs", he: "ננסים לבנים" }, text: { en: "Ralph Fowler uses the distribution for the matter of very dense stars.", he: "ראלף פאולר משתמש בהתפלגות לחומר של כוכבים צפופים מאוד." } },
    { year: "1927", title: { en: "Metals explained", he: "המתכות מוסברות" }, text: { en: "Arnold Sommerfeld shows why the free electrons of a metal add so little to its heat capacity.", he: "ארנולד זומרפלד מראה למה האלקטרונים החופשיים של מתכת מוסיפים כל כך מעט לקיבול החום שלה." } },
    { year: "1928", title: { en: "Electrons pulled out", he: "אלקטרונים נשלפים החוצה" }, text: { en: "Fowler and Lothar Nordheim explain with it how a strong electric field draws electrons out of a cold metal.", he: "פאולר ולותר נורדהיים מסבירים בעזרתה איך שדה חשמלי חזק שולף אלקטרונים ממתכת קרה." } },
  ],
  questions: [
    { question: { en: "Is the Fermi level the same as the Fermi energy?", he: "האם רמת פרמי ואנרגיית פרמי הן אותו דבר?" }, answer: { en: "Many books use both words freely. Strictly, the Fermi energy is the highest filled energy at absolute zero, counted from the lowest state. The Fermi level is the chemical potential at the actual temperature. For a metal at room temperature the two almost agree.", he: "ספרים רבים משתמשים בשתי המילים בחופשיות. בלשון מדויקת, אנרגיית פרמי היא האנרגיה המאוכלסת הגבוהה ביותר באפס המוחלט, כשסופרים מהמצב הנמוך ביותר. רמת פרמי היא הפוטנציאל הכימי בטמפרטורה שיש בפועל. במתכת בטמפרטורת החדר השתיים כמעט שוות." } },
    { question: { en: "Can two electrons be in the same place?", he: "האם שני אלקטרונים יכולים להיות באותו מקום?" }, answer: { en: "They can be in the same region, if they differ in something else, such as the direction of their spin or their motion. The principle forbids the same complete state.", he: "הם יכולים להיות באותו אזור, אם הם נבדלים במשהו אחר, למשל בכיוון הספין או התנועה שלהם. העיקרון אוסר על אותו מצב שלם." } },
    { question: { en: "What does a voltmeter measure?", he: "מה מודד מד מתח?" }, answer: { en: "The difference between the Fermi levels of the two points it touches, divided by the charge of the electron. When two metals are joined, electrons flow until their levels are equal.", he: "את ההפרש בין רמות פרמי של שתי הנקודות שהוא נוגע בהן, חלקי המטען של האלקטרון. כשמחברים שתי מתכות, אלקטרונים זורמים עד שהרמות שלהן משתוות." } },
    { question: { en: "Do electrons stop moving at absolute zero?", he: "האם אלקטרונים מפסיקים לנוע באפס המוחלט?" }, answer: { en: "No. They still fill the states up to the Fermi energy, and most of those states are states of fast motion. At [[term:absolute-zero|absolute zero]] they have the lowest *total* energy that the exclusion principle allows, which is far from zero.", he: "לא. הם עדיין ממלאים את המצבים עד אנרגיית פרמי, ורוב המצבים האלה הם מצבים של תנועה מהירה. ב[[term:absolute-zero|אפס המוחלט]] יש להם האנרגיה ה*כוללת* הנמוכה ביותר שעקרון האיסור מרשה, והיא רחוקה מאפס." } },
  ],
  related: ["bose-einstein-distribution", "chemical-potential", "grand-canonical-ensemble", "boltzmann-distribution", "energy-level", "spin", "electron-volt", "specific-heat-capacity"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Fermi%E2%80%93Dirac_statistics", label: { en: "Fermi–Dirac statistics", he: "סטטיסטיקת פרמי–דיראק" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Fermi_level", label: { en: "Fermi level", he: "רמת פרמי" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Pauli_exclusion_principle", label: { en: "Pauli exclusion principle", he: "עקרון האיסור של פאולי" }, publisher: "Wikipedia" },
  ],
};
