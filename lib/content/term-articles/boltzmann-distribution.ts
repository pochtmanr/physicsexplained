import type { TermArticle } from "./types";

const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;

export const boltzmannDistribution: TermArticle = {
  seo: {
    title: { en: "Boltzmann Distribution: Definition, Formula and Examples", he: "התפלגות בולצמן: הגדרה, נוסחה ודוגמאות" },
    description: { en: "The Boltzmann distribution gives the probability of every state of a system at a fixed temperature. How to work it out, step by step, with real molecules.", he: "התפלגות בולצמן נותנת את ההסתברות של כל מצב במערכת שהטמפרטורה שלה קבועה. איך מחשבים אותה, צעד אחר צעד, עם מולקולות אמיתיות." },
  },
  definition: [
    { en: "The Boltzmann distribution gives the probability of finding a system in each of its states when it is in contact with surroundings at a fixed temperature. The lower the energy of a state, the more likely it is. All the probabilities together add up to 1.", he: "התפלגות בולצמן נותנת את ההסתברות למצוא מערכת בכל אחד מהמצבים שלה, כשהיא במגע עם סביבה בטמפרטורה קבועה. ככל שהאנרגיה של מצב נמוכה יותר, הוא סביר יותר. כל ההסתברויות יחד מסתכמות ל־1." },
    { en: "To get it you need two steps. Give every state a weight, its [[term:boltzmann-factor|Boltzmann factor]] $e^{-E/k_BT}$. Then divide each weight by the sum of all of them. That sum is called the [[term:partition-function|partition function]] and written $Z$.", he: "כדי לקבל אותה צריך שני צעדים. תנו לכל מצב משקל, [[term:boltzmann-factor|גורם בולצמן]] שלו $e^{-E/k_BT}$. אחר כך חלקו כל משקל בסכום של כולם. לסכום הזה קוראים [[term:partition-function|פונקציית החלוקה]], ומסמנים אותו ב־$Z$." },
    { en: "Try three states with energies of 0, 1 and 2 steps, at a temperature where $k_BT$ is one step. The weights are 1, 0.368 and 0.135. They add up to 1.503. Divide, and the probabilities are 66.5%, 24.5% and 9.0%. The figure does this for other small systems.", he: "נסו שלושה מצבים שהאנרגיות שלהם 0, 1 ו־2 מדרגות, בטמפרטורה שבה $k_BT$ הוא מדרגה אחת. המשקלים הם 1, 0.368 ו־0.135. הסכום שלהם 1.503. חלקו, וההסתברויות הן 66.5%, 24.5% ו־9.0%. האיור עושה זאת למערכות קטנות אחרות." },
    {
      scene: "LevelSharesScene",
      caption: { en: "Every state gets a share, and the shares add up to 100%. The marks are the states at their energies, and the bars are the probabilities. Turn up the temperature and the shares even out. Raise all the energies together and only Z changes.", he: "כל מצב מקבל חלק, והחלקים מסתכמים ל־100%. הסימנים הם המצבים לפי האנרגיות שלהם, והעמודות הן ההסתברויות. העלו את הטמפרטורה, והחלקים מתקרבים זה לזה. העלו את כל האנרגיות יחד, ורק Z משתנה." },
    },
    { en: "The last step of the figure is worth trying. Counting energy from another zero multiplies every weight by the same number. The sum grows or shrinks along with them, and the division takes it out again. Only differences in energy can matter.", he: "את הצעד האחרון באיור כדאי לנסות. כשסופרים את האנרגיה מאפס אחר, כל משקל מוכפל באותו מספר. הסכום גדל או קטן יחד איתם, והחילוק מבטל את זה. רק הפרשים של אנרגיה יכולים להשפיע." },
  ],
  sections: [
    {
      title: { en: "Factor and distribution: which is which", he: "גורם והתפלגות: מי זה מי" },
      blocks: [
        { en: "The Boltzmann *factor* compares two states. For it you need to know nothing about the rest of the system. The Boltzmann *distribution* answers a bigger question: how likely is this state, out of all there are? For that you must know all the others, because they share in the same 100%.", he: "*גורם* בולצמן משווה שני מצבים. בשבילו לא צריך לדעת דבר על שאר המערכת. *התפלגות* בולצמן עונה על שאלה גדולה יותר: כמה סביר המצב הזה, מתוך כל המצבים שיש? לשם כך צריך להכיר את כל האחרים, כי הם מתחלקים באותם 100%." },
        { en: "A state can have a fixed factor and still a different probability. With two states one step apart, at $k_BT$ equal to one step, the upper one has 27%. Add four more states at the same height. The factor of each is still 0.368, but each now has only 13%.", he: "למצב יכול להיות גורם קבוע ובכל זאת הסתברות שונה. בשני מצבים במרחק מדרגה אחת, כש־$k_BT$ שווה למדרגה אחת, לעליון יש 27%. הוסיפו עוד ארבעה מצבים באותו גובה. הגורם של כל אחד עדיין 0.368, אבל לכל אחד יש עכשיו רק 13%." },
      ],
    },
    {
      title: { en: "States and levels: why the lowest is not always the fullest", he: "מצבים ורמות: למה הנמוכה ביותר אינה תמיד המלאה ביותר" },
      blocks: [
        { en: "Several states can have the same energy. Together they form an [[term:energy-level|energy level]]. Each state gets its own share, so a level with many states can hold more molecules than the lowest level, although each of its states holds fewer.", he: "לכמה מצבים יכולה להיות אותה אנרגיה. יחד הם יוצרים [[term:energy-level|רמת אנרגיה]]. כל מצב מקבל חלק משלו, ולכן ברמה עם מצבים רבים יכולות להיות יותר מולקולות מאשר ברמה הנמוכה ביותר, אף שבכל אחד מהמצבים שלה יש פחות." },
        { en: "Molecules that rotate show this well. Carbon monoxide can turn only at certain rates, numbered $J = 0, 1, 2, \\dots$ Level $J$ has $2J+1$ states and the energy $hcB\\,J(J+1)$, where $B$ is a number measured for each molecule. The number of states grows, the factor falls, and the fullest level is somewhere in between.", he: "מולקולות שמסתובבות מראות זאת היטב. פחמן חד־חמצני יכול להסתובב רק בקצבים מסוימים, שממוספרים $J = 0, 1, 2, \\dots$ לרמה $J$ יש $2J+1$ מצבים והאנרגיה $hcB\\,J(J+1)$, כאשר $B$ הוא מספר שנמדד לכל מולקולה. מספר המצבים גדל, הגורם יורד, והרמה המלאה ביותר נמצאת אי שם ביניהם." },
        {
          scene: "RotorLevelsScene",
          caption: { en: "The levels of rotation of carbon monoxide, and how full each one is. The dashed line is the factor of a single state, which only falls. The bars count all the states of a level. At 300 K the level J = 7 is the fullest. Cool the gas and the molecules gather in the lowest ones.", he: "רמות הסיבוב של פחמן חד־חמצני, וכמה כל אחת מהן מלאה. הקו המקווקו הוא הגורם של מצב בודד, שרק יורד. העמודות סופרות את כל המצבים של רמה. ב־⁦300 K⁩ הרמה ⁦J = 7⁩ היא המלאה ביותר. קררו את הגז, והמולקולות מתאספות ברמות הנמוכות ביותר." },
        },
        { en: "You can see this pattern in the infrared spectrum of the gas. The lines from the fullest levels are strongest, and the shape of the whole band gives away the temperature. Astronomers take the temperature of distant gas this way.", he: "את הדפוס הזה אפשר לראות בספקטרום התת־אדום של הגז. הקווים מהרמות המלאות ביותר הם החזקים ביותר, והצורה של הפס כולו מסגירה את הטמפרטורה. כך מודדים אסטרונומים את הטמפרטורה של גז רחוק." },
      ],
    },
    {
      title: { en: "A thermometer between the stars", he: "מד־חום בין הכוכבים" },
      blocks: [
        { en: "Around 1940 Andrew McKellar studied starlight that had passed through thin gas in space. Molecules of cyanogen, CN, had taken out one line from their lowest level of rotation and a weaker one from the next. From the ratio he could tell how many molecules were in each, and turned that into a temperature: 2.3 K.", he: "בסביבות 1940 חקר אנדרו מק׳קלר אור כוכבים שעבר דרך גז דליל בחלל. מולקולות של ציאנוגן, ⁦CN⁩, גרעו ממנו קו אחד מרמת הסיבוב הנמוכה ביותר שלהן וקו חלש יותר מהרמה הבאה. מהיחס ביניהם יכול היה לומר כמה מולקולות היו בכל אחת, ותרגם את זה לטמפרטורה: ⁦2.3 K⁩." },
        { en: "Nobody knew why it was not zero. The answer is the [[term:cosmic-microwave-background|cosmic microwave background]], which fills all space at 2.725 K. The next level lies 5.45 K up, counted as $E/k_B$. Its factor is $e^{-5.45/2.725} = 0.135$, it has three states, and so there are 0.41 molecules in it for each one in the lowest.", he: "איש לא ידע למה היא לא אפס. התשובה היא [[term:cosmic-microwave-background|קרינת הרקע הקוסמית]], שממלאת את כל החלל ב־⁦2.725 K⁩. הרמה הבאה נמצאת ⁦5.45 K⁩ למעלה, כשסופרים את האנרגיה כ־$E/k_B$. הגורם שלה הוא $e^{-5.45/2.725} = 0.135$, יש לה שלושה מצבים, ולכן יש בה 0.41 מולקולות על כל אחת שברמה הנמוכה ביותר." },
      ],
    },
    {
      title: { en: "What it is not", he: "מה היא לא" },
      blocks: [
        { en: "The [[term:maxwell-boltzmann-distribution|Maxwell–Boltzmann distribution]] of speeds is one case of this rule, for molecules in free flight. There the states are velocities, so close together that the sum becomes an area.", he: "[[term:maxwell-boltzmann-distribution|התפלגות מקסוול–בולצמן]] של המהירויות היא מקרה אחד של הכלל הזה, למולקולות במעוף חופשי. המצבים שם הם מהירויות, צפופות כל כך שהסכום נעשה שטח." },
        { en: "The rule holds for a system that can exchange energy but is otherwise left alone, at a fixed temperature. If the energy is fixed instead, all allowed states are equally likely, and one speaks of the [[term:microcanonical-ensemble|microcanonical ensemble]]. For many identical particles that crowd into the same states, the numbers per state follow the [[term:bose-einstein-distribution|Bose–Einstein]] or [[term:fermi-dirac-distribution|Fermi–Dirac distribution]].", he: "הכלל תקף למערכת שיכולה להחליף אנרגיה אבל מלבד זאת מניחים לה, בטמפרטורה קבועה. אם במקום זה האנרגיה קבועה, כל המצבים המותרים סבירים באותה מידה, ומדברים על [[term:microcanonical-ensemble|הצבר המיקרו־קנוני]]. בחלקיקים זהים רבים שמצטופפים באותם מצבים, מספר החלקיקים במצב הולך לפי [[term:bose-einstein-distribution|התפלגות בוז–איינשטיין]] או [[term:fermi-dirac-distribution|התפלגות פרמי–דיראק]]." },
        { en: "In mathematics the same formula is called the Gibbs distribution, and in physics also the canonical distribution. The [[/thermodynamics/the-partition-function|topic page]] proves it and shows how much more can be got out of $Z$.", he: "במתמטיקה קוראים לאותה נוסחה התפלגות גיבס, ובפיזיקה גם ההתפלגות הקנונית. [[/thermodynamics/the-partition-function|עמוד הנושא]] מוכיח אותה ומראה כמה עוד אפשר להפיק מ־$Z$." },
      ],
    },
  ],
  formulas: [
    { tex: "p_i = \\frac{e^{-E_i/k_BT}}{Z}", text: { en: "The probability of state i, for a system at temperature T. E_i is the energy of that state.", he: "ההסתברות של מצב ⁦i⁩, במערכת בטמפרטורה T. ‏⁦E_i⁩ היא האנרגיה של אותו מצב." }, topic: PARTITION },
    { tex: "Z = \\sum_j e^{-E_j/k_BT}", text: { en: "The partition function: the sum of the weights of all the states. It makes the probabilities add up to 1.", he: "פונקציית החלוקה: סכום המשקלים של כל המצבים. היא דואגת שההסתברויות יסתכמו ל־1." }, topic: PARTITION },
    { tex: "p(E) = \\frac{g(E)\\,e^{-E/k_BT}}{Z}", text: { en: "The probability of a whole level, when g states share the energy E.", he: "ההסתברות של רמה שלמה, כש־⁦g⁩ מצבים חולקים את האנרגיה E." }, topic: PARTITION },
    { tex: "\\langle E\\rangle = \\sum_i p_i\\,E_i", text: { en: "The mean energy: each energy counted with its probability.", he: "האנרגיה הממוצעת: כל אנרגיה נספרת עם ההסתברות שלה." }, topic: PARTITION },
  ],
  table: {
    title: { en: "Carbon monoxide, level by level", he: "פחמן חד־חמצני, רמה אחר רמה" },
    intro: { en: "Share of the molecules in some levels of rotation, calculated from the measured constant B. The energy is given as a temperature, E divided by the Boltzmann constant.", he: "חלקן של המולקולות בכמה רמות סיבוב, מחושב מהקבוע B שנמדד. האנרגיה נתונה כטמפרטורה, E חלקי קבוע בולצמן." },
    header: [
      { en: "Level J", he: "רמה ⁦J⁩" },
      { en: "States", he: "מצבים" },
      { en: "Energy (K)", he: "אנרגיה (⁦K⁩)" },
      { en: "At 10 K", he: "ב־⁦10 K⁩" },
      { en: "At 100 K", he: "ב־⁦100 K⁩" },
      { en: "At 300 K", he: "ב־⁦300 K⁩" },
    ],
    rows: [
      ["0", "1", "0", "25.2%", "2.7%", "0.9%"],
      ["1", "3", "5.5", "43.5%", "7.8%", "2.7%"],
      ["2", "5", "16.6", "24.0%", "11.6%", "4.3%"],
      ["3", "7", "33.2", "6.4%", "13.8%", "5.8%"],
      ["5", "11", "83", "0.07%", "13.1%", "7.7%"],
      ["7", "15", "155", "–", "8.7%", "8.2%"],
      ["10", "21", "304", "–", "2.7%", "7.0%"],
      ["15", "31", "664", "–", "0.11%", "3.1%"],
      ["20", "41", "1162", "–", "–", "0.8%"],
    ],
  },
  timeline: [
    { year: "1860", title: { en: "Speeds first", he: "המהירויות תחילה" }, text: { en: "[[person:james-clerk-maxwell|Maxwell]] publishes how the speeds in a gas are spread. It is the first case of the rule.", he: "[[person:james-clerk-maxwell|מקסוול]] מפרסם איך מתפלגות המהירויות בגז. זה המקרה הראשון של הכלל." } },
    { year: "1868", title: { en: "Every kind of energy", he: "כל סוג של אנרגיה" }, text: { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] extends it to molecules under forces. In the same paper he starts from a fixed total energy, shared out in every possible way, and reaches the same law without following any collisions.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] מרחיב אותו למולקולות שפועלים עליהן כוחות. באותו מאמר הוא מתחיל מאנרגיה כוללת קבועה, שמחולקת בכל דרך אפשרית, ומגיע לאותו חוק בלי לעקוב אחרי שום התנגשות." } },
    { year: "1877", title: { en: "By counting", he: "בספירה" }, text: { en: "Boltzmann asks which way of sharing energy among many molecules can come about in the most ways. The answer is again his distribution.", he: "בולצמן שואל איזו חלוקה של אנרגיה בין מולקולות רבות יכולה להתרחש במספר הדרכים הגדול ביותר. התשובה היא שוב ההתפלגות שלו." } },
    { year: "1902", title: { en: "A general rule", he: "כלל כללי" }, text: { en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] applies it to whole systems of any kind. Because of its “unique importance” he ventures to call the distribution canonical.", he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] מפעיל אותה על מערכות שלמות מכל סוג. בגלל ״החשיבות הייחודית״ שלה הוא מעז לקרוא להתפלגות קנונית." } },
    { year: { en: "Around 1940", he: "בסביבות 1940" }, title: { en: "Taking the temperature of space", he: "מודדים את הטמפרטורה של החלל" }, text: { en: "Andrew McKellar compares the lines of two levels of cyanogen in starlight and finds 2.3 K. Its meaning was understood only after the cosmic microwave background was discovered.", he: "אנדרו מק׳קלר משווה את הקווים של שתי רמות של ציאנוגן באור כוכבים, ומוצא ⁦2.3 K⁩. המשמעות הובנה רק אחרי שהתגלתה קרינת הרקע הקוסמית." } },
  ],
  questions: [
    { question: { en: "What is the Boltzmann distribution in simple terms?", he: "מהי התפלגות בולצמן במילים פשוטות?" }, answer: { en: "A rule for sharing out probability. Every state gets some, states of low energy get more, and the temperature decides how unequal the shares are.", he: "כלל לחלוקה של הסתברות. כל מצב מקבל משהו, מצבים של אנרגיה נמוכה מקבלים יותר, והטמפרטורה קובעת כמה החלקים אינם שווים." } },
    { question: { en: "What is the difference between the Boltzmann factor and the Boltzmann distribution?", he: "מה ההבדל בין גורם בולצמן להתפלגות בולצמן?" }, answer: { en: "The factor is the ratio of two states. The distribution is the full list of probabilities, one for each state. You get it by dividing all the factors by their sum.", he: "הגורם הוא היחס בין שני מצבים. ההתפלגות היא הרשימה המלאה של ההסתברויות, אחת לכל מצב. מקבלים אותה כשמחלקים את כל הגורמים בסכום שלהם." } },
    { question: { en: "What is the difference between the Boltzmann and the Maxwell–Boltzmann distribution?", he: "מה ההבדל בין התפלגות בולצמן להתפלגות מקסוול–בולצמן?" }, answer: { en: "The Boltzmann distribution is about states and their energies, in any system. The Maxwell–Boltzmann distribution is what it becomes for the speeds of molecules in a gas.", he: "התפלגות בולצמן עוסקת במצבים ובאנרגיות שלהם, בכל מערכת. התפלגות מקסוול–בולצמן היא מה שמתקבל ממנה למהירויות של מולקולות בגז." } },
    { question: { en: "Is the lowest state always the most likely?", he: "האם המצב הנמוך ביותר הוא תמיד הסביר ביותר?" }, answer: { en: "The lowest single *state*, yes, in equilibrium. The lowest *level*, no. A higher level with many states can hold more. In carbon monoxide at 300 K the lowest level of rotation holds only 0.9% of the molecules.", he: "ה*מצב* הבודד הנמוך ביותר, כן, בשיווי משקל. ה*רמה* הנמוכה ביותר, לא. ברמה גבוהה עם מצבים רבים יכולות להיות יותר. בפחמן חד־חמצני ב־⁦300 K⁩, ברמת הסיבוב הנמוכה ביותר נמצאות רק 0.9% מהמולקולות." } },
    { question: { en: "What happens at very high temperature?", he: "מה קורה בטמפרטורה גבוהה מאוד?" }, answer: { en: "If the number of states is limited, they all become equally likely. If there is no top state, the probability spreads over more and more of them and each one gets less.", he: "אם מספר המצבים מוגבל, כולם נעשים סבירים באותה מידה. אם אין מצב עליון, ההסתברות מתפזרת על עוד ועוד מצבים, וכל אחד מקבל פחות." } },
  ],
  related: ["boltzmann-factor", "partition-function", "maxwell-boltzmann-distribution", "canonical-ensemble", "energy-level", "bose-einstein-distribution", "fermi-dirac-distribution"],
  links: [
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Jos Uffink, Boltzmann's Work in Statistical Physics", he: "יוס אופינק, עבודתו של בולצמן בפיזיקה סטטיסטית, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://www.gutenberg.org/ebooks/50992", label: { en: "Gibbs, Elementary Principles in Statistical Mechanics, 1902", he: "גיבס, עקרונות יסוד במכניקה סטטיסטית (1902), באנגלית" }, publisher: "Project Gutenberg" },
    { url: "https://www.encyclopedia.com/people/science-and-technology/physics-biographies/ludwig-boltzmann", label: { en: "Ludwig Boltzmann, with the paper of 1868", he: "לודוויג בולצמן, עם המאמר מ־1868, באנגלית" }, publisher: "Encyclopedia.com" },
    { url: "https://sites.pitt.edu/~jdnorton/teaching/2559_Therm_Stat_Mech/docs/Maxwell_1860.pdf", label: { en: "Maxwell, Illustrations of the Dynamical Theory of Gases, 1860", he: "מקסוול, הדגמות של התאוריה הדינמית של הגזים (1860), באנגלית" }, publisher: "University of Pittsburgh" },
    { url: "https://webbook.nist.gov/cgi/cbook.cgi?ID=C630080&Mask=1000", label: { en: "Constants of the carbon monoxide molecule", he: "הקבועים של מולקולת הפחמן החד־חמצני, באנגלית" }, publisher: "NIST Chemistry WebBook" },
    { url: "https://en.wikipedia.org/wiki/Rotational_spectroscopy", label: { en: "Populations of rotational levels", he: "האכלוס של רמות סיבוב, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://astro.ucla.edu/~wright/CMB.html", label: { en: "The cosmic microwave background, with McKellar's cyanogen", he: "קרינת הרקע הקוסמית, עם הציאנוגן של מק׳קלר, באנגלית" }, publisher: "Edward L. Wright, UCLA" },
  ],
};
