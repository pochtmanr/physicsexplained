import type { TermArticle } from "./types";

const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;
const SPEEDS = { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" } as const;
const GAS_LAW = { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" } as const;

export const boltzmannConstant: TermArticle = {
  seo: {
    title: { en: "Boltzmann Constant: Value, Units, Meaning and History", he: "קבוע בולצמן: הערך, היחידות, המשמעות וההיסטוריה" },
    description: { en: "The Boltzmann constant, 1.380649 × 10⁻²³ J/K, turns a temperature into an energy. Its value in other units, kT at real temperatures, and how it was found.", he: "קבוע בולצמן, ⁦1.380649 × 10⁻²³ J/K⁩, הופך טמפרטורה לאנרגיה. הערך שלו ביחידות אחרות, kT בטמפרטורות אמיתיות, ואיך מצאו אותו." },
  },
  definition: [
    { en: "The Boltzmann constant, $k_B$ or simply $k$, turns a temperature into an energy. Multiply a temperature in kelvins by $1.380649 \\times 10^{-23}$ joules per kelvin, and you have the size of the energy that heat gives to a single molecule. At room temperature, 300 K, that is $4.14 \\times 10^{-21}$ J, or about a fortieth of an electronvolt.", he: "קבוע בולצמן, $k_B$ או פשוט $k$, הופך טמפרטורה לאנרגיה. כפלו טמפרטורה בקלווין ב־$1.380649 \\times 10^{-23}$ ג׳אול לקלווין, וקיבלתם את סדר הגודל של האנרגיה שהחום נותן למולקולה אחת. בטמפרטורת החדר, ⁦300 K⁩, זה $4.14 \\times 10^{-21}$ ⁦J⁩, בערך חלק הארבעים של אלקטרון־וולט." },
    { en: "This energy, $k_BT$, decides what heat can do. A change that costs a molecule much less happens all the time. One that costs a hundred times as much almost never does. That is why helium boils at 4 K and water at 373 K, and why the hydrogen in the middle of the Sun has lost its electrons.", he: "האנרגיה הזאת, $k_BT$, קובעת מה החום יכול לעשות. שינוי שעולה למולקולה הרבה פחות ממנה קורה כל הזמן. שינוי שעולה פי מאה ממנה כמעט אף פעם לא קורה. לכן הליום רותח ב־⁦4 K⁩ ומים ב־⁦373 K⁩, ולכן המימן במרכז השמש איבד את האלקטרונים שלו." },
    {
      scene: "ThermalEnergyLineScene",
      caption: { en: "One constant joins temperature to energy. The sloping line is kT. The level lines show what it costs to free an atom from liquid helium or a molecule from water, to make visible light, to strip a hydrogen atom, and to split a deuteron. Heat begins to do each of these where kT is still well below its line.", he: "קבוע אחד מחבר טמפרטורה לאנרגיה. הקו המשופע הוא kT. הקווים האופקיים מראים כמה עולה לשחרר אטום מהליום נוזלי או מולקולה ממים, ליצור אור נראה, לקרוע את האלקטרון מאטום מימן ולפצל דאוטרון. החום מתחיל לעשות כל אחד מאלה כש־kT עוד הרבה מתחת לקו שלו." },
    },
    { en: "The constant is so small because molecules are. Written in joules, the energy of one of them is a tiny number, while a kelvin was chosen to suit people and thermometers.", he: "הקבוע קטן כל כך כי המולקולות קטנות. האנרגיה של אחת מהן, בג׳אולים, היא מספר זעיר, ואילו הקלווין נבחר כך שיתאים לבני אדם ולמדי־חום." },
  ],
  sections: [
    {
      title: { en: "An exchange rate", he: "שער חליפין" },
      blocks: [
        { en: "Temperature got its unit long before anyone knew that heat is the motion of molecules. So one and the same thing came to be measured in two units, the kelvin and the joule, and $k_B$ is the rate at which they are exchanged. If thermometers had always been marked in joules, there would be no such constant. Many physicists do set it to 1 and give temperatures as energies. The 158,000 K that belong to the binding energy of hydrogen are then simply 13.6 eV.", he: "לטמפרטורה הייתה יחידה הרבה לפני שמישהו ידע שחום הוא תנועה של מולקולות. כך קרה שאותו דבר נמדד בשתי יחידות, הקלווין והג׳אול, ו־$k_B$ הוא שער החליפין ביניהן. אילו סימנו את מדי־החום תמיד בג׳אולים, לא היה קבוע כזה. פיזיקאים רבים באמת קובעים שהוא 1, ומציינים טמפרטורות כאנרגיות. ⁦158,000 K⁩, הטמפרטורה ששייכת לאנרגיית הקשר של המימן, הם אז פשוט ⁦13.6 eV⁩." },
        { en: "It is worth knowing which multiple of $k_BT$ a quantity has. The molecules of any ordinary gas fly about with $\\tfrac32 k_BT$ on average, half a $k_BT$ for each direction in space. The [[term:equipartition-theorem|equipartition theorem]] tells how far this goes on for turning and vibrating. How rare a state of higher energy $E$ is, is told by the [[term:boltzmann-factor|Boltzmann factor]] $e^{-E/k_BT}$. For $E = 10\\,k_BT$ it is 1 in 22,000.", he: "כדאי לדעת איזו כפולה של $k_BT$ יש לכל גודל. המולקולות של כל גז רגיל עפות עם $\\tfrac32 k_BT$ בממוצע, חצי $k_BT$ לכל כיוון במרחב. [[term:equipartition-theorem|משפט החלוקה השווה]] אומר עד כמה זה נמשך גם בסיבוב ובתנודה. עד כמה נדיר מצב שהאנרגיה שלו גבוהה יותר, $E$, אומר [[term:boltzmann-factor|גורם בולצמן]] $e^{-E/k_BT}$. עבור $E = 10\\,k_BT$ הוא 1 ל־22,000." },
        { en: "The constant has a second task. In the [[term:boltzmann-entropy-formula|Boltzmann entropy formula]] $S = k_B \\ln \\Omega$ it turns a number of arrangements into an entropy. That it is the same constant is no accident. Temperature is defined by how fast the entropy grows with the energy, so both carry the same exchange rate.", he: "לקבוע יש גם תפקיד שני. ב[[term:boltzmann-entropy-formula|נוסחת האנטרופיה של בולצמן]] $S = k_B \\ln \\Omega$ הוא הופך מספר של סידורים לאנטרופיה. זה אותו קבוע, ולא במקרה. הטמפרטורה מוגדרת לפי הקצב שבו האנטרופיה גדלה עם האנרגיה, ולכן שתיהן נושאות אותו שער חליפין." },
      ],
    },
    {
      title: { en: "Its large brother, the gas constant", he: "האח הגדול, קבוע הגזים" },
      blocks: [
        { en: "Chemists count in moles. For a mole the [[term:ideal-gas-law|gas law]] reads $PV = RT$ with the [[term:gas-constant|gas constant]] $R = 8.314$ J/(mol·K). For a single molecule the same law contains $k_B$. One is the other times the number of molecules in a mole: $R = N_A k_B$.", he: "כימאים סופרים במולים. למול אחד [[term:ideal-gas-law|חוק הגז]] הוא $PV = RT$, עם [[term:gas-constant|קבוע הגזים]] $R = 8.314$ ⁦J/(mol·K)⁩. למולקולה אחת מופיע באותו חוק $k_B$. האחד הוא האחר כפול מספר המולקולות במול: $R = N_A k_B$." },
        { en: "The gas constant can be found with a pump, a balance and a thermometer. The Boltzmann constant cannot, for it needs the [[term:avogadro-number|number of molecules in a mole]]. For that reason it became known only when physicists learned to count molecules.", he: "את קבוע הגזים אפשר למצוא עם משאבה, מאזניים ומד־חום. את קבוע בולצמן לא, כי בשבילו צריך את [[term:avogadro-number|מספר המולקולות במול]]. לכן הוא נודע רק כשפיזיקאים למדו לספור מולקולות." },
      ],
    },
    {
      title: { en: "A century of measuring", he: "מאה שנים של מדידות" },
      blocks: [
        { en: "[[person:max-planck|Max Planck]] was the first to give the constant a letter and a value. Two numbers measured on the light of glowing bodies gave him both his own constant $h$ and $k$, and in 1901 he printed $1.346 \\times 10^{-23}$ J/K, 2.5% below today's value. He used it to find the number of molecules in a mole, and with it the charge of the electron.", he: "[[person:max-planck|מקס פלאנק]] היה הראשון שנתן לקבוע אות וערך. שני מספרים שנמדדו באור של גופים לוהטים נתנו לו גם את הקבוע שלו $h$ וגם את $k$, וב־1901 הוא הדפיס $1.346 \\times 10^{-23}$ ⁦J/K⁩, 2.5% מתחת לערך של היום. בעזרתו מצא את מספר המולקולות במול, ומתוכו את המטען של האלקטרון." },
        { en: "[[person:jean-baptiste-perrin|Jean Perrin]] came by quite another way. He watched tiny grains of resin in water, which spread out with height like the air above the Earth, and in 1909 gave 7.05 × 10²³ molecules to the mole. That makes $k_B$ 15% too small. [[person:robert-millikan|Robert Millikan]] measured the charge of the electron on oil drops. His number of 1917 leads to a value that is 0.66% low, three times the error he allowed for. He had used a wrong viscosity of air.", he: "[[person:jean-baptiste-perrin|ז׳אן פרן]] הגיע אליו בדרך אחרת לגמרי. הוא צפה בגרגרים זעירים של שרף במים, שמתפזרים עם הגובה כמו האוויר מעל כדור הארץ, וב־1909 נתן ⁦7.05 × 10²³⁩ מולקולות למול. מכאן יוצא $k_B$ קטן מדי ב־15%. [[person:robert-millikan|רוברט מיליקן]] מדד את מטען האלקטרון על טיפות שמן. המספר שלו מ־1917 מוביל לערך נמוך ב־0.66%, פי שלושה מהשגיאה שהביא בחשבון. הוא השתמש בערך שגוי של צמיגות האוויר." },
        {
          scene: "BoltzmannMeasuredScene",
          caption: { en: "From 15 percent off to less than one part in a million. Rings show how far each value lay from the one fixed in 2019, bars how far off its authors thought it might be. Each step of the grid is a factor of 100.", he: "מסטייה של 15 אחוזים עד פחות מחלק אחד למיליון. הטבעות מראות כמה רחוק היה כל ערך מזה שנקבע ב־2019, והעמודות כמה הוא עלול לסטות לדעת מי שפרסמו אותו. כל צעד ברשת הוא פי 100." },
        },
        { en: "The last and best values came from sound. In a gas of single atoms the speed of sound depends only on the mass of the atoms and on $k_BT$. In helium at 300 K it is about 1020 m/s. It was measured in metal vessels of precisely known shape, by finding the notes at which the gas inside rings. A quite different method, the electrical [[term:johnson-noise|noise of a resistor]], confirmed the result.", he: "הערכים האחרונים והטובים ביותר באו מהקול. בגז של אטומים בודדים מהירות הקול תלויה רק במסת האטומים וב־$k_BT$. בהליום ב־⁦300 K⁩ היא בערך ⁦1020 m/s⁩. מדדו אותה בכלי מתכת שצורתם ידועה בדיוק רב, לפי הצלילים שבהם הגז שבפנים מהדהד. שיטה שונה לגמרי, [[term:johnson-noise|הרעש החשמלי של נגד]], אישרה את התוצאה." },
      ],
    },
    {
      title: { en: "A number by decree", he: "מספר שנקבע בהחלטה" },
      blocks: [
        { en: "Since 20 May 2019 the constant is no longer measured. Its value is exactly $1.380649 \\times 10^{-23}$ J/K, by definition, and the [[term:kelvin-scale|kelvin]] follows from it: one kelvin is the change of temperature that changes $k_BT$ by $1.380649 \\times 10^{-23}$ J. Before that a kelvin was tied to the triple point of water, and so to one particular substance.", he: "מאז 20 במאי 2019 כבר לא מודדים את הקבוע. הערך שלו הוא בדיוק $1.380649 \\times 10^{-23}$ ⁦J/K⁩, לפי הגדרה, ו[[term:kelvin-scale|הקלווין]] נובע ממנו: קלווין אחד הוא שינוי הטמפרטורה שמשנה את $k_BT$ ב־$1.380649 \\times 10^{-23}$ ⁦J⁩. לפני כן היה הקלווין קשור לנקודה המשולשת של המים, כלומר לחומר מסוים אחד." },
        { en: "The digits were chosen to agree with the best measurement, $1.38064903(51) \\times 10^{-23}$, so that no thermometer had to be changed. The doubt has not vanished. It has moved to the triple point of water, whose temperature is now something to be measured.", he: "הספרות נבחרו כך שיתאימו למדידה הטובה ביותר, $1.38064903(51) \\times 10^{-23}$, ולכן לא היה צריך לשנות שום מד־חום. אי־הוודאות לא נעלמה. היא עברה לנקודה המשולשת של המים, שאת הטמפרטורה שלה צריך עכשיו למדוד." },
      ],
    },
  ],
  formulas: [
    {
      tex: "k_B = 1.380649 \\times 10^{-23}\\ \\text{J/K}",
      text: { en: "The value, exact since 2019. In electronvolts it is 8.617333 × 10⁻⁵ eV/K.", he: "הערך, מדויק מאז 2019. באלקטרון־וולט הוא ⁦8.617333 × 10⁻⁵ eV/K⁩." },
      topic: BOLTZMANN,
    },
    {
      tex: "k_B = \\dfrac{R}{N_A}",
      text: { en: "The gas constant R shared out among the N_A molecules of a mole.", he: "קבוע הגזים R, מחולק בין ⁦N_A⁩ המולקולות של מול." },
      topic: BOLTZMANN,
    },
    {
      tex: "\\overline{E}_{\\text{flight}} = \\tfrac32\\,k_B T",
      text: { en: "Average energy with which a molecule of an ordinary gas flies about at the temperature T, in kelvin. At 300 K it is 6.21 × 10⁻²¹ J.", he: "האנרגיה הממוצעת שבה עפה מולקולה של גז רגיל בטמפרטורה T, בקלווין. ב־⁦300 K⁩ היא ⁦6.21 × 10⁻²¹ J⁩." },
      topic: SPEEDS,
    },
    {
      tex: "PV = N k_B T",
      text: { en: "The gas law for N molecules at pressure P in the volume V.", he: "חוק הגז ל־N מולקולות בלחץ P ובנפח V." },
      topic: GAS_LAW,
    },
  ],
  table: {
    title: { en: "kT at some temperatures", he: "kT בכמה טמפרטורות" },
    intro: { en: "The Boltzmann constant times the temperature. The mean energy with which a gas molecule flies about is one and a half times as much.", he: "קבוע בולצמן כפול הטמפרטורה. האנרגיה הממוצעת שבה עפה מולקולה של גז גדולה ממנו פי אחד וחצי." },
    header: [{ en: "Place", he: "המקום" }, { en: "Temperature", he: "הטמפרטורה" }, { en: "kT in joules", he: "kT בג׳אול" }, { en: "kT in electronvolts", he: "kT באלקטרון־וולט" }],
    rows: [
      [{ en: "Radiation left over from the Big Bang", he: "הקרינה שנותרה מהמפץ הגדול" }, "2.725 K", "3.76 × 10⁻²³ J", "0.235 meV"],
      [{ en: "Boiling helium", he: "הליום רותח" }, "4.22 K", "5.83 × 10⁻²³ J", "0.364 meV"],
      [{ en: "Melting ice", he: "קרח נמס" }, "273.15 K", "3.77 × 10⁻²¹ J", "23.5 meV"],
      [{ en: "Warm room, the usual round figure", he: "חדר חמים, המספר העגול המקובל" }, "300 K", "4.14 × 10⁻²¹ J", "25.9 meV"],
      [{ en: "Human body", he: "גוף האדם" }, "310 K", "4.28 × 10⁻²¹ J", "26.7 meV"],
      [{ en: "Surface of the Sun", he: "פני השמש" }, "5772 K", "7.97 × 10⁻²⁰ J", "0.497 eV"],
      [{ en: "Centre of the Sun", he: "מרכז השמש" }, "1.57 × 10⁷ K", "2.17 × 10⁻¹⁶ J", "1.35 keV"],
    ],
  },
  timeline: [
    {
      year: "1877",
      title: { en: "An idea without a constant", he: "רעיון בלי קבוע" },
      text: { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] ties entropy to a number of arrangements. He works with whole gases and the gas constant, and never writes a constant for one molecule.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] קושר את האנטרופיה למספר של סידורים. הוא עובד עם גזים שלמים ועם קבוע הגזים, ומעולם לא כותב קבוע למולקולה אחת." },
    },
    {
      year: "1901",
      title: { en: "Planck gives k a value", he: "פלאנק נותן ל־k ערך" },
      text: { en: "From measurements on glowing bodies [[person:max-planck|Max Planck]] finds 1.346 × 10⁻²³ J/K.", he: "ממדידות על גופים לוהטים [[person:max-planck|מקס פלאנק]] מוצא ⁦1.346 × 10⁻²³ J/K⁩." },
    },
    {
      year: "1909",
      title: { en: "Perrin counts grains", he: "פרן סופר גרגרים" },
      text: { en: "[[person:jean-baptiste-perrin|Jean Perrin]] finds the number of molecules in a mole under the microscope and proposes the name Avogadro's constant.", he: "[[person:jean-baptiste-perrin|ז׳אן פרן]] מוצא את מספר המולקולות במול מתחת למיקרוסקופ, ומציע לקרוא לו קבוע אבוגדרו." },
    },
    {
      year: "1920",
      title: { en: "\"Never introduced it\"", he: "״מעולם לא הכניס אותו״" },
      text: { en: "In his Nobel lecture Planck remarks that the constant is often called Boltzmann's, \"although, to my knowledge, Boltzmann himself never introduced it\".", he: "בהרצאת הנובל שלו מעיר פלאנק שלעיתים קרובות קוראים לו הקבוע של בולצמן, ״אף שלמיטב ידיעתי בולצמן עצמו מעולם לא הכניס אותו״." },
    },
    {
      year: "1973",
      title: { en: "Good to 32 parts in a million", he: "מדויק עד 32 חלקים למיליון" },
      text: { en: "The committee CODATA recommends 1.380662 × 10⁻²³ J/K. By 2017 the uncertainty is about 90 times smaller.", he: "הוועדה CODATA ממליצה על ⁦1.380662 × 10⁻²³ J/K⁩. עד 2017 אי־הוודאות כבר קטנה בערך פי 90." },
    },
    {
      year: "2019",
      title: { en: "The kelvin rests on it", he: "הקלווין נשען עליו" },
      text: { en: "On 20 May the constant receives an exact value, and the kelvin is defined by it.", he: "ב־20 במאי מקבל הקבוע ערך מדויק, והקלווין מוגדר בעזרתו." },
    },
  ],
  questions: [
    {
      question: { en: "What is the value of the Boltzmann constant?", he: "מה הערך של קבוע בולצמן?" },
      answer: { en: "Exactly $1.380649 \\times 10^{-23}$ J/K. In other units: $8.617333 \\times 10^{-5}$ eV/K, or $2.083662 \\times 10^{10}$ Hz/K after division by Planck's constant.", he: "בדיוק $1.380649 \\times 10^{-23}$ ⁦J/K⁩. ביחידות אחרות: $8.617333 \\times 10^{-5}$ ⁦eV/K⁩, או $2.083662 \\times 10^{10}$ ⁦Hz/K⁩ אחרי חלוקה בקבוע פלאנק." },
    },
    {
      question: { en: "What does the Boltzmann constant tell us?", he: "מה אומר לנו קבוע בולצמן?" },
      answer: { en: "How much energy goes with a degree of temperature for a single particle. Warm a gas by one kelvin, and each molecule flies with $\\tfrac32 \\times 1.38 \\times 10^{-23}$ J more on average.", he: "כמה אנרגיה מתאימה למעלה אחת של טמפרטורה בחלקיק יחיד. חממו גז בקלווין אחד, וכל מולקולה תעוף עם $\\tfrac32 \\times 1.38 \\times 10^{-23}$ ⁦J⁩ יותר בממוצע." },
    },
    {
      question: { en: "What is the difference between k and R?", he: "מה ההבדל בין k ל־R?" },
      answer: { en: "$R$ is for a mole and $k_B$ for one molecule. $R = 6.02214076 \\times 10^{23} \\times k_B = 8.314$ J/(mol·K).", he: "$R$ שייך למול ו־$k_B$ למולקולה אחת. $R = 6.02214076 \\times 10^{23} \\times k_B = 8.314$ ⁦J/(mol·K)⁩." },
    },
    {
      question: { en: "Who discovered the Boltzmann constant?", he: "מי גילה את קבוע בולצמן?" },
      answer: { en: "The idea behind it is Boltzmann's. Planck introduced it into physics and gave it its first value, and it was named after Boltzmann by others.", he: "הרעיון שמאחוריו הוא של בולצמן. פלאנק הכניס אותו לפיזיקה ונתן לו את הערך הראשון, ואחרים קראו לו על שם בולצמן." },
    },
    {
      question: { en: "Is it a fundamental constant of nature?", he: "האם הוא קבוע יסודי של הטבע?" },
      answer: { en: "It is one of the seven constants that define the units of measurement. But it says more about our units than about nature, for it would not be needed if temperature were measured in joules.", he: "הוא אחד משבעת הקבועים שמגדירים את יחידות המידה. אבל הוא אומר יותר על היחידות שלנו מאשר על הטבע, כי לא היה בו צורך אילו מדדו טמפרטורה בג׳אולים." },
    },
  ],
  related: ["boltzmann-entropy-formula", "gas-constant", "avogadro-number", "temperature", "kelvin-scale", "boltzmann-factor", "equipartition-theorem", "planck-constant"],
  links: [
    { url: "https://physics.nist.gov/cgi-bin/cuu/Value?k", label: { en: "Boltzmann constant: the CODATA value", he: "קבוע בולצמן: הערך של CODATA, באנגלית" }, publisher: "NIST" },
    { url: "https://www.bipm.org/en/si-base-units/kelvin", label: { en: "The definition of the kelvin", he: "ההגדרה של הקלווין, באנגלית" }, publisher: "BIPM" },
    { url: "https://commons.wikimedia.org/wiki/File:Newell_2018_Metrologia_55_L13.pdf", label: { en: "Newell et al., The CODATA 2017 values of h, e, k and N_A for the revision of the SI", he: "ניואל ואחרים, ערכי CODATA של 2017 ל־h, ל־e, ל־k ול־⁦N_A⁩ לקראת עדכון ה־SI, באנגלית" }, publisher: "Metrologia" },
    { url: "https://physics.nist.gov/cuu/pdf/1973JPCRD.pdf", label: { en: "Cohen and Taylor, The 1973 least-squares adjustment of the fundamental constants", he: "כהן וטיילור, התאמת הקבועים היסודיים משנת 1973 בשיטת הריבועים הפחותים, באנגלית" }, publisher: "NIST" },
    { url: "https://www.nobelprize.org/prizes/physics/1918/planck/lecture/", label: { en: "Planck, Nobel lecture of 1920", he: "פלאנק, הרצאת הנובל מ־1920, באנגלית" }, publisher: "The Nobel Prize" },
    { url: "https://web.lemoyne.edu/~giunta/perrin.html", label: { en: "Perrin, Brownian movement and molecular reality (1909), extract in English", he: "פרן, תנועה בראונית והמציאות המולקולרית (1909), קטע בתרגום לאנגלית" }, publisher: "Le Moyne College" },
    { url: "https://pml.nist.gov/cuu/Constants/historical1.html", label: { en: "Millikan's oil drops and the viscosity of air", he: "טיפות השמן של מיליקן וצמיגות האוויר, באנגלית" }, publisher: "NIST" },
    { url: "https://en.wikipedia.org/wiki/Boltzmann_constant", label: { en: "Boltzmann constant: history, last measurements and other units", he: "קבוע בולצמן: היסטוריה, המדידות האחרונות ויחידות אחרות" }, publisher: "Wikipedia" },
  ],
};
