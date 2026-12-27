import type { TermArticle } from "./types";

const SPEEDS = { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" } as const;
const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;

export const boltzmannFactor: TermArticle = {
  seo: {
    title: { en: "Boltzmann Factor: What e^(−E/kT) Means, with Examples", he: "גורם בולצמן: מה פירוש ⁦e^(−E/kT)⁩, עם דוגמאות" },
    description: { en: "The Boltzmann factor says how much rarer a state is when it costs more energy. The formula, what kT is for, and values from mountain air to MRI scanners.", he: "גורם בולצמן אומר כמה מצב נעשה נדיר יותר כשהוא עולה יותר אנרגיה. הנוסחה, תפקידו של ⁦kT⁩, וערכים מאוויר ההרים ועד סורקי ⁦MRI⁩." },
  },
  definition: [
    { en: "The Boltzmann factor compares two states of the same system. It says how often the one with more energy is occupied for each time the other is: $e^{-E/k_BT}$, where $E$ is the extra energy and $T$ the temperature. It is a ratio of two, and by itself it is not a probability.", he: "גורם בולצמן משווה שני מצבים של אותה מערכת. הוא אומר כמה פעמים מאוכלס המצב בעל האנרגיה הגבוהה יותר על כל פעם שהאחר מאוכלס: $e^{-E/k_BT}$, כאשר $E$ היא תוספת האנרגיה ו־$T$ הטמפרטורה. זה יחס בין שניים, והוא לבדו אינו הסתברות." },
    { en: "The yardstick is the thermal energy $k_BT$, about 0.026 eV at 300 K. If the extra energy is small beside it, the factor is near 1 and both states are used almost equally. If the extra energy is one $k_BT$, the higher state is used 0.37 times as often. At ten $k_BT$ it is 0.000045 times.", he: "קנה המידה הוא האנרגיה התרמית $k_BT$, בערך ⁦0.026 eV⁩ ב־⁦300 K⁩. אם תוספת האנרגיה קטנה לעומתה, הגורם קרוב ל־1 ושני המצבים מאוכלסים כמעט במידה שווה. אם התוספת היא $k_BT$ אחד, המצב הגבוה מאוכלס 0.37 ממספר הפעמים של הנמוך. בעשרה $k_BT$ זה 0.000045." },
    { en: "The air above you is an example. To lift a nitrogen molecule 9 km, about the height of Everest, takes 0.99 $k_BT$ at 300 K. So a layer of nitrogen at that height should hold 0.37 times as many molecules as an equal layer at sea level. The figure shows such a column.", he: "האוויר שמעליכם הוא דוגמה. כדי להרים מולקולת חנקן ⁦9 km⁩, בערך גובה האוורסט, צריך 0.99 $k_BT$ ב־⁦300 K⁩. לכן בשכבת חנקן בגובה הזה אמורות להיות 0.37 ממספר המולקולות שבשכבה שווה בגובה פני הים. האיור מראה עמוד כזה." },
    {
      scene: "AirLayersScene",
      caption: { en: "Molecules thin out with height by the Boltzmann factor. Two layers of equal thickness are marked in a column of gas at one temperature. The ring on the curve is the density up there compared with the ground. Change the height, the temperature and the gas, and watch what the factor does.", he: "המולקולות מתדלדלות עם הגובה לפי גורם בולצמן. בעמוד של גז בטמפרטורה אחת מסומנות שתי שכבות בעובי שווה. הטבעת שעל העקומה היא הצפיפות למעלה לעומת הקרקע. שנו את הגובה, את הטמפרטורה ואת הגז, וראו מה עושה הגורם." },
    },
    { en: "Go twice as high and the factor is squared: 0.14. This is the mark of an exponential. Equal steps in energy multiply the number by the same amount, wherever you start.", he: "עלו לגובה כפול, והגורם עולה בריבוע: 0.14. זה סימן ההיכר של אקספוננט. צעדים שווים באנרגיה מכפילים את המספר באותו גורם, מכל מקום שתתחילו." },
  ],
  sections: [
    {
      title: { en: "Why an exponential?", he: "למה אקספוננט?" },
      blocks: [
        { en: "Suppose the ratio of two states depends only on the difference in their energies. Take three states, one step apart. Going up two steps must give the ratio for the first step times the ratio for the second. So adding energies means multiplying ratios, and the function that turns sums into products is the exponential.", he: "נניח שהיחס בין שני מצבים תלוי רק בהפרש האנרגיות שלהם. קחו שלושה מצבים, במרחק צעד אחד זה מזה. עלייה של שני צעדים חייבת לתת את היחס של הצעד הראשון כפול היחס של השני. לחבר אנרגיות פירושו אפוא להכפיל יחסים, והפונקציה שהופכת סכומים למכפלות היא האקספוננט." },
        { en: "The temperature enters because it says what energy costs the surroundings. Energy that goes into the system is taken from everything around it, and the surroundings then have fewer ways to arrange what is left. In warm surroundings, giving up a little energy costs few ways. The full proof is on the page about the [[/thermodynamics/the-partition-function|partition function]].", he: "הטמפרטורה נכנסת כי היא אומרת כמה עולה אנרגיה לסביבה. אנרגיה שנכנסת למערכת נלקחת מכל מה שמסביב לה, ואז לסביבה יש פחות דרכים לסדר את מה שנשאר. בסביבה חמה, ויתור על מעט אנרגיה עולה במעט דרכים. ההוכחה המלאה נמצאת בעמוד על [[/thermodynamics/the-partition-function|פונקציית החלוקה]]." },
      ],
    },
    {
      title: { en: "kT is the yardstick", he: "‏⁦kT⁩ הוא קנה המידה" },
      blocks: [
        { en: "Only the ratio $E/k_BT$ counts. The next figure plots the factor against $E$ for four temperatures. Its vertical axis goes in powers of ten, so each exponential becomes a straight line. The colder it is, the steeper the line.", he: "קובע רק היחס $E/k_BT$. האיור הבא מצייר את הגורם מול $E$ בארבע טמפרטורות. הציר האנכי שלו עולה בחזקות של עשר, ולכן כל אקספוננט נעשה קו ישר. ככל שקר יותר, הקו תלול יותר." },
        { en: "A handy rule: every $2.3\\,k_BT$ of extra energy costs a factor of ten. At 300 K that is 0.060 eV. A state 0.6 eV up is then rarer by ten factors of ten, and doubling the temperature wins five of them back.", he: "כלל שימושי: כל $2.3\\,k_BT$ של תוספת אנרגיה עולים גורם של עשר. ב־⁦300 K⁩ אלה ⁦0.060 eV⁩. מצב שגבוה ב־⁦0.6 eV⁩ נדיר אפוא בעשרה גורמים של עשר, והכפלת הטמפרטורה מחזירה חמישה מהם." },
        {
          scene: "BoltzmannFactorScene",
          caption: { en: "The factor against energy, one straight line for each temperature. Move the energy and read the four values. At high energies a small change in temperature changes the factor by powers of ten. At low energies it hardly matters.", he: "הגורם מול האנרגיה, קו ישר אחד לכל טמפרטורה. הזיזו את האנרגיה וקראו את ארבעת הערכים. באנרגיות גבוהות, שינוי קטן בטמפרטורה משנה את הגורם בחזקות של עשר. באנרגיות נמוכות הוא כמעט לא חשוב." },
        },
        { en: "This is why some things react so strongly to a little warmth. With a barrier of 0.55 eV, ten degrees more, from 300 to 310 K, raise the factor from $5.8\\times10^{-10}$ to $1.1\\times10^{-9}$. It doubles. That is the heart of the [[term:arrhenius-equation|Arrhenius equation]].", he: "לכן יש דברים שמגיבים בחדות כזאת למעט חום. במחסום של ⁦0.55 eV⁩, עוד עשר מעלות, מ־300 ל־⁦310 K⁩, מעלות את הגורם מ־$5.8\\times10^{-10}$ ל־$1.1\\times10^{-9}$. הוא מוכפל. זה לב העניין ב[[term:arrhenius-equation|משוואת ארניוס]]." },
      ],
    },
    {
      title: { en: "One state, not one energy", he: "מצב אחד, לא אנרגיה אחת" },
      blocks: [
        { en: "The factor compares *single* states. Often several states share an energy, and then you must count them. In a flame at 2000 K, one excited state of a sodium atom, 2.10 eV up, has a factor of $5.1\\times10^{-6}$. There are six such states and two lowest ones, so the ratio of excited atoms to unexcited ones is three times larger.", he: "הגורם משווה מצבים *בודדים*. לעיתים קרובות כמה מצבים חולקים אותה אנרגיה, ואז צריך לספור אותם. בלהבה ב־⁦2000 K⁩, למצב מעורר אחד של אטום נתרן, שגבוה ב־⁦2.10 eV⁩, יש גורם של $5.1\\times10^{-6}$. יש שישה מצבים כאלה ושניים נמוכים ביותר, ולכן היחס בין האטומים המעוררים לאלה שאינם מעוררים גדול פי שלושה." },
        { en: "The factor is also not the share of molecules with more energy than $E$. For ten $k_BT$ it is $4.5\\times10^{-5}$, but the share of gas molecules that fly with more energy than this is $1.7\\times10^{-4}$. High speeds have more states, and the count makes up for some of the rarity.", he: "הגורם גם אינו חלקן של המולקולות שהאנרגיה שלהן גדולה מ־$E$. בעשרה $k_BT$ הוא $4.5\\times10^{-5}$, אבל חלקן של מולקולות הגז שעפות עם אנרגיה גדולה מזו הוא $1.7\\times10^{-4}$. למהירויות גבוהות יש יותר מצבים, והמספר שלהם מפצה על חלק מהנדירות." },
        { en: "To get real probabilities, write down the factors of *all* the states and divide each by their sum. The result is the [[term:boltzmann-distribution|Boltzmann distribution]], and the sum is the [[term:partition-function|partition function]].", he: "כדי לקבל הסתברויות של ממש, רשמו את הגורמים של *כל* המצבים וחלקו כל אחד בסכום שלהם. התוצאה היא [[term:boltzmann-distribution|התפלגות בולצמן]], והסכום הוא [[term:partition-function|פונקציית החלוקה]]." },
      ],
    },
    {
      title: { en: "A factor of almost exactly 1", he: "גורם של כמעט בדיוק 1" },
      blocks: [
        { en: "Small energies matter too. In an MRI scanner of 3 tesla, a hydrogen nucleus can line up with the field or against it. The step is only 0.0000005 eV, so at body temperature the factor is 0.99998. Of a million nuclei only about ten more point along the field than against it. The scanner lives off those ten, and it works because a body has so many nuclei.", he: "גם אנרגיות קטנות חשובות. בסורק ⁦MRI⁩ של 3 טסלה, גרעין מימן יכול להסתדר עם השדה או נגדו. המדרגה היא רק ⁦0.0000005 eV⁩, ולכן בטמפרטורת הגוף הגורם הוא 0.99998. מתוך מיליון גרעינים, רק בערך עשרה יותר פונים עם השדה מאשר נגדו. הסורק חי מהעשרה האלה, והוא עובד כי בגוף יש כל כך הרבה גרעינים." },
        { en: "This is why the magnets are so strong. Twice the field means twice the energy step and twice the surplus.", he: "לכן המגנטים חזקים כל כך. שדה חזק פי שניים פירושו מדרגת אנרגיה כפולה ועודף כפול." },
      ],
    },
  ],
  formulas: [
    { tex: "\\frac{p_2}{p_1} = e^{-(E_2 - E_1)/k_BT}", text: { en: "The factor as a ratio of two states. Only the difference in energy matters, so it makes no difference where you count energy from.", he: "הגורם כיחס בין שני מצבים. רק הפרש האנרגיות חשוב, ולכן לא משנה מאיפה סופרים את האנרגיה." }, topic: SPEEDS },
    { tex: "\\frac{N_2}{N_1} = \\frac{g_2}{g_1}\\, e^{-(E_2 - E_1)/k_BT}", text: { en: "For two energies that are shared by several states: g is the number of states at each.", he: "לשתי אנרגיות שחולקים אותן כמה מצבים: g הוא מספר המצבים בכל אחת." }, topic: PARTITION },
    { tex: "\\frac{n(h)}{n(0)} = e^{-mgh/k_BT}", text: { en: "A gas at one temperature under gravity. The extra energy is that of lifting one molecule to the height h.", he: "גז בטמפרטורה אחת בכוח הכבידה. תוספת האנרגיה היא זו שדרושה להרמת מולקולה אחת לגובה h." }, topic: SPEEDS },
    { tex: "E = k_BT\\,\\ln 10 \\approx 2.3\\,k_BT", text: { en: "The extra energy that makes a state ten times rarer: 0.060 eV at 300 K.", he: "תוספת האנרגיה שעושה מצב נדיר פי עשרה: ⁦0.060 eV⁩ ב־⁦300 K⁩." }, topic: SPEEDS },
  ],
  table: {
    title: { en: "From almost 1 to one in a billion", he: "מכמעט 1 ועד אחד למיליארד" },
    intro: { en: "Boltzmann factors of real pairs of states. Each compares one state with one other.", he: "גורמי בולצמן של זוגות מצבים אמיתיים. כל אחד משווה מצב אחד עם מצב אחד אחר." },
    header: [
      { en: "Higher state, compared with the lower", he: "המצב הגבוה, לעומת הנמוך" },
      { en: "Extra energy (eV)", he: "תוספת אנרגיה (⁦eV⁩)" },
      { en: "Temperature", he: "טמפרטורה" },
      { en: "E/kT", he: "⁦E/kT⁩" },
      { en: "Factor", he: "גורם" },
    ],
    rows: [
      [{ en: "Hydrogen nucleus against a 3 T field, not along it", he: "גרעין מימן נגד שדה של ⁦3 T⁩, לא איתו" }, "5.3 × 10⁻⁷", "310 K", "0.000020", "0.99998"],
      [{ en: "Carbon monoxide rotating at its slowest, not at rest", he: "פחמן חד־חמצני בסיבוב האיטי ביותר, לא במנוחה" }, "0.00048", "300 K", "0.018", "0.98"],
      [{ en: "Nitrogen molecule 9 km up, not at sea level", he: "מולקולת חנקן בגובה ⁦9 km⁩, לא בגובה פני הים" }, "0.026", "300 K", "0.99", "0.37"],
      [{ en: "Nitrogen molecule vibrating, not still", he: "מולקולת חנקן רוטטת, לא דוממת" }, "0.289", "300 K", "11.2", "1.4 × 10⁻⁵"],
      [{ en: "Sodium atom ready to give yellow light, in a flame", he: "אטום נתרן שמוכן לתת אור צהוב, בלהבה" }, "2.10", "2000 K", "12.2", "5.1 × 10⁻⁶"],
      [{ en: "Top of a 0.55 eV barrier", he: "ראש מחסום של ⁦0.55 eV⁩" }, "0.55", "300 K", "21.3", "5.8 × 10⁻¹⁰"],
      [{ en: "The same barrier, ten degrees warmer", he: "אותו מחסום, בעשר מעלות יותר" }, "0.55", "310 K", "20.6", "1.1 × 10⁻⁹"],
      [{ en: "Hydrogen atom in its first excited state, at the Sun's surface", he: "אטום מימן במצב המעורר הראשון, בפני השטח של השמש" }, "10.2", "5772 K", "20.5", "1.2 × 10⁻⁹"],
    ],
  },
  timeline: [
    { year: "1860", title: { en: "The first exponential", he: "האקספוננט הראשון" }, text: { en: "[[person:james-clerk-maxwell|Maxwell]] prints his law of molecular speeds. Its exponent holds the energy of motion, though he writes it with the square of the speed.", he: "[[person:james-clerk-maxwell|מקסוול]] מדפיס את חוק המהירויות שלו למולקולות. המעריך שבו מכיל את אנרגיית התנועה, אף שהוא כותב אותה בעזרת ריבוע המהירות." } },
    { year: "1868", title: { en: "Any energy will do", he: "כל אנרגיה מתאימה" }, text: { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] treats a gas on which forces act. The energy of position now stands in the exponent beside the energy of motion. This is the factor that bears his name.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] מטפל בגז שפועלים עליו כוחות. אנרגיית המקום עומדת עכשיו במעריך לצד אנרגיית התנועה. זה הגורם שנושא את שמו." } },
    { year: "1889", title: { en: "Chemistry", he: "כימיה" }, text: { en: "Svante Arrhenius explains why warmth speeds up reactions so much: only “active” molecules react, and their number grows exponentially.", he: "סוונטה ארניוס מסביר למה חום מזרז תגובות כל כך: רק מולקולות ״פעילות״ מגיבות, והמספר שלהן גדל באופן אקספוננציאלי." } },
    { year: "1909", title: { en: "Counted under a microscope", he: "נספר תחת מיקרוסקופ" }, text: { en: "[[person:jean-baptiste-perrin|Jean Perrin]] counts grains of resin at four levels in a layer of water a tenth of a millimetre deep. The numbers go as 100, 47, 22.6 and 12: equal steps up, equal factors down.", he: "[[person:jean-baptiste-perrin|ז׳אן פרן]] סופר גרגירי שרף בארבעה מפלסים בשכבת מים שעומקה עשירית המילימטר. המספרים יורדים לפי 100, 47, 22.6 ו־12: צעדים שווים למעלה, גורמים שווים למטה." } },
  ],
  questions: [
    { question: { en: "What does the Boltzmann factor tell you?", he: "מה אומר לכם גורם בולצמן?" }, answer: { en: "How many times rarer a state is than another that lies lower in energy, at a given temperature. A factor of 0.01 means that for each hundred visits to the lower state there is one to the higher.", he: "פי כמה נדיר מצב לעומת מצב אחר שאנרגייתו נמוכה יותר, בטמפרטורה נתונה. גורם של 0.01 פירושו שעל כל מאה ביקורים במצב הנמוך יש אחד בגבוה." } },
    { question: { en: "Is the Boltzmann factor a probability?", he: "האם גורם בולצמן הוא הסתברות?" }, answer: { en: "No. It is a ratio of two probabilities. To turn it into a probability, divide it by the sum of the factors of all the states.", he: "לא. הוא יחס בין שתי הסתברויות. כדי להפוך אותו להסתברות, חלקו אותו בסכום הגורמים של כל המצבים." } },
    { question: { en: "What is kT?", he: "מה זה ⁦kT⁩?" }, answer: { en: "The [[term:boltzmann-constant|Boltzmann constant]] times the temperature. It is the typical size of the portions of energy that heat hands around: $4.14\\times10^{-21}$ J, or 0.026 eV, at 300 K.", he: "[[term:boltzmann-constant|קבוע בולצמן]] כפול הטמפרטורה. זה הגודל האופייני של מנות האנרגיה שהחום מחלק: $4.14\\times10^{-21}$ ⁦J⁩, או ⁦0.026 eV⁩, ב־⁦300 K⁩." } },
    { question: { en: "What happens to the factor at very high or very low temperature?", he: "מה קורה לגורם בטמפרטורה גבוהה מאוד או נמוכה מאוד?" }, answer: { en: "When it gets very hot, every factor approaches 1 and all states are used alike. Near absolute zero every factor approaches 0, and only the lowest state is left.", he: "כשנעשה חם מאוד, כל גורם מתקרב ל־1 וכל המצבים מאוכלסים במידה שווה. ליד האפס המוחלט כל גורם מתקרב ל־0, ונשאר רק המצב הנמוך ביותר." } },
    { question: { en: "Can the Boltzmann factor be greater than 1?", he: "האם גורם בולצמן יכול להיות גדול מ־1?" }, answer: { en: "Only if you compare a lower state with a higher one. In thermal equilibrium a single state of higher energy is never more likely than one of lower energy. A laser needs the opposite, and so it has to be kept out of equilibrium.", he: "רק אם משווים מצב נמוך למצב גבוה. בשיווי משקל תרמי, מצב בודד של אנרגיה גבוהה אף פעם אינו סביר יותר ממצב של אנרגיה נמוכה. לייזר צריך את ההפך, ולכן צריך להחזיק אותו מחוץ לשיווי משקל." } },
  ],
  related: ["boltzmann-distribution", "boltzmann-constant", "partition-function", "arrhenius-equation", "maxwell-boltzmann-distribution", "atmospheric-pressure", "ground-state"],
  links: [
    { url: "https://www.encyclopedia.com/people/science-and-technology/physics-biographies/ludwig-boltzmann", label: { en: "Ludwig Boltzmann, with the paper of 1868", he: "לודוויג בולצמן, עם המאמר מ־1868, באנגלית" }, publisher: "Encyclopedia.com" },
    { url: "https://sites.pitt.edu/~jdnorton/teaching/2559_Therm_Stat_Mech/docs/Maxwell_1860.pdf", label: { en: "Maxwell, Illustrations of the Dynamical Theory of Gases, 1860", he: "מקסוול, הדגמות של התאוריה הדינמית של הגזים (1860), באנגלית" }, publisher: "University of Pittsburgh" },
    { url: "https://web.lemoyne.edu/GIUNTA/perrin.html", label: { en: "Perrin, Brownian Movement and Molecular Reality, 1909, in English", he: "פרן, תנועה בראונית והמציאות המולקולרית (1909), בתרגום לאנגלית" }, publisher: "Le Moyne College" },
    { url: "https://web.lemoyne.edu/GIUNTA/arrlaw.html", label: { en: "Arrhenius on reaction velocity, 1889, in English", he: "ארניוס על מהירות התגובה (1889), בתרגום לאנגלית" }, publisher: "Le Moyne College" },
    { url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8822568/", label: { en: "Polarisation of protons in MRI at 3 T", he: "קיטוב של פרוטונים ב־⁦MRI⁩ של ⁦3 T⁩, באנגלית" }, publisher: "PubMed Central" },
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Jos Uffink, Boltzmann's Work in Statistical Physics", he: "יוס אופינק, עבודתו של בולצמן בפיזיקה סטטיסטית, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
  ],
};
