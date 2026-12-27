import type { TermArticle } from "./types";

const SPEEDS = { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" } as const;

export const maxwellBoltzmannDistribution: TermArticle = {
  seo: {
    title: { en: "How to Read a Maxwell–Boltzmann Curve: Meaning and Shares", he: "איך קוראים את עקומת מקסוול–בולצמן: משמעות וחלקים" },
    description: { en: "The Maxwell–Boltzmann distribution says what share of gas molecules has each speed. What the curve shows, a table of shares, and how it was measured.", he: "התפלגות מקסוול–בולצמן אומרת איזה חלק ממולקולות הגז נע בכל מהירות. מה העקומה מראה, טבלה של חלקים, ואיך מדדו אותה." },
  },
  definition: [
    { en: "The Maxwell–Boltzmann distribution tells you what share of the molecules in a gas moves at each speed. A few are slow, most are somewhere in the middle, and a few are very fast. In nitrogen at 300 K, 36% of the molecules move at between 400 and 600 m/s, and 1% are faster than 1000 m/s.", he: "התפלגות מקסוול–בולצמן אומרת איזה חלק מהמולקולות בגז נע בכל מהירות. מעטות איטיות, רובן אי שם באמצע, ומעטות מהירות מאוד. בחנקן ב־⁦300 K⁩, ‏36% מהמולקולות נעות במהירות שבין 400 ל־⁦600 m/s⁩, ו־1% מהירות מ־⁦1000 m/s⁩." },
    { en: "The shares do not change with time, although in ordinary air every molecule changes its speed billions of times a second. Collisions speed some up and slow others down, in equal numbers. Two things decide the shares: the [[term:temperature|temperature]] and the mass of a molecule. Pressure, shape and the kind of force between the molecules play no part.", he: "החלקים לא משתנים עם הזמן, אף שבאוויר רגיל כל מולקולה משנה את מהירותה מיליארדי פעמים בשנייה. התנגשויות מאיצות חלק מהן ומאטות אחרות, במספר שווה. שני דברים קובעים את החלקים: [[term:temperature|הטמפרטורה]] והמסה של מולקולה. ללחץ, לצורה ולסוג הכוח שבין המולקולות אין כל תפקיד." },
    { en: "Picture a census. Take a hundred molecules, note their speeds, and sort them into ranges of 100 m/s. The bars are ragged, because a hundred is few. Count a hundred thousand and they settle onto a smooth curve. That curve is the distribution.", he: "דמיינו מפקד. קחו מאה מולקולות, רשמו את המהירויות שלהן ומיינו אותן לתחומים של ⁦100 m/s⁩. העמודות משוננות, כי מאה זה מעט. ספרו מאה אלף, והן מתייצבות על עקומה חלקה. העקומה הזאת היא ההתפלגות." },
    {
      scene: "SpeedCensusScene",
      caption: { en: "Count more molecules, and the bars settle onto the curve. Simulated nitrogen molecules at 300 K are sorted by speed. The highlighted range compares the number counted with the number the law expects. Make the ranges narrower and each holds fewer molecules, but the shape stays.", he: "ספרו עוד מולקולות, והעמודות מתייצבות על העקומה. מולקולות חנקן מדומות ב־⁦300 K⁩ ממוינות לפי מהירות. התחום המודגש משווה את המספר שנספר עם המספר שהחוק צופה. הצרו את התחומים, ובכל אחד יש פחות מולקולות, אבל הצורה נשארת." },
    },
    { en: "The figure also shows what the curve does *not* say. It gives no number of molecules at exactly 425 m/s, for there are none. It gives a number for a *range* of speeds, and a range half as wide holds half as many.", he: "האיור מראה גם מה העקומה *לא* אומרת. היא לא נותנת מספר של מולקולות שמהירותן בדיוק ⁦425 m/s⁩, כי אין כאלה. היא נותנת מספר ל*תחום* של מהירויות, ובתחום צר פי שניים יש חצי מהן." },
  ],
  sections: [
    {
      title: { en: "How to read the curve", he: "איך לקרוא את העקומה" },
      blocks: [
        { en: "Speed runs along the bottom. The height at a speed $v$ is written $f(v)$, and its unit is odd: seconds per metre. This is because the height is a share *per* metre per second. Multiply it by a width in metres per second and you get a plain share. At the peak for nitrogen at 300 K, $f = 0.00197$ s/m, so a range of 10 m/s there holds about 2% of the molecules.", he: "המהירות נמצאת על הציר האופקי. הגובה במהירות $v$ נכתב $f(v)$, והיחידה שלו מוזרה: שניות למטר. הסיבה היא שהגובה הוא חלק *לכל* מטר לשנייה. הכפילו אותו ברוחב במטרים לשנייה ותקבלו חלק רגיל. בשיא של חנקן ב־⁦300 K⁩, $f = 0.00197$ ⁦s/m⁩, ולכן בתחום של ⁦10 m/s⁩ נמצאות שם בערך 2% מהמולקולות." },
        { en: "So the area counts, not the height. The area over a range is the share in that range, and the whole area is 1. When you heat a gas the curve gets lower *and* wider. No molecules are lost. They are spread over more speeds.", he: "מה שקובע הוא אפוא השטח, לא הגובה. השטח שמעל תחום הוא חלקן של המולקולות שבתחום, והשטח כולו הוא 1. כשמחממים גז, העקומה נעשית נמוכה יותר *וגם* רחבה יותר. שום מולקולה לא הולכת לאיבוד. הן מפוזרות על פני יותר מהירויות." },
        { en: "Three speeds are often marked on it: the [[term:most-probable-speed|most probable speed]] at the top, then the mean, then the [[term:rms-speed|rms speed]]. For nitrogen at 300 K they are 422, 476 and 517 m/s. They come in this order because the curve leans: it has a tail on the fast side only.", he: "לעיתים קרובות מסמנים עליה שלוש מהירויות: [[term:most-probable-speed|המהירות הסבירה ביותר]] בפסגה, אחריה הממוצעת, ואחריה [[term:rms-speed|מהירות rms]]. בחנקן ב־⁦300 K⁩ הן 422, 476 ו־⁦517 m/s⁩. הן באות בסדר הזה כי העקומה נוטה: יש לה זנב רק בצד המהיר." },
      ],
    },
    {
      title: { en: "The tail does the work", he: "הזנב עושה את העבודה" },
      blocks: [
        { en: "Many things depend on the few fastest molecules. Heat nitrogen from 300 to 600 K, and the average speed goes up by 41%. The share above 1000 m/s goes from 1% to 13%.", he: "דברים רבים תלויים במעט המולקולות המהירות ביותר. חממו חנקן מ־300 ל־⁦600 K⁩, והמהירות הממוצעת עולה ב־41%. החלק שמעל ⁦1000 m/s⁩ עולה מ־1% ל־13%." },
        { en: "A puddle dries at 20 °C because some of its molecules are fast enough to break away. Chemical reactions run on collisions that are harder than most, which is what the [[term:arrhenius-equation|Arrhenius equation]] describes. A light gas leaks out of an atmosphere from its fast tail. The curve falls steeply there, by a [[term:boltzmann-factor|Boltzmann factor]], but it never reaches zero.", he: "שלולית מתייבשת ב־⁦20 °C⁩ כי חלק מהמולקולות שלה מהירות מספיק כדי להינתק. תגובות כימיות מתרחשות בהתנגשויות חזקות מהרגיל, וזה מה שמתארת [[term:arrhenius-equation|משוואת ארניוס]]. גז קל דולף מאטמוספרה מתוך הזנב המהיר שלו. העקומה יורדת שם בתלילות, לפי [[term:boltzmann-factor|גורם בולצמן]], אבל אף פעם לא מגיעה לאפס." },
      ],
    },
    {
      title: { en: "How it was measured", he: "איך מדדו אותה" },
      blocks: [
        { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] found the law with pen and paper. Nobody had measured the speed of a molecule. That took sixty years, and vacuum pumps good enough for atoms to fly a few centimetres without hitting anything.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מצא את החוק בעט ונייר. איש לא מדד עדיין מהירות של מולקולה. לשם כך נדרשו שישים שנה, ומשאבות ריק טובות מספיק כדי שאטומים יעופו כמה סנטימטרים בלי להתנגש בשום דבר." },
        { en: "[[person:otto-stern|Otto Stern]] did it in 1920 with silver atoms from a hot wire. Wire, slits and plate turned together, up to 45 times a second. While an atom was on its way the plate moved on, so a slow atom landed further from the middle than a fast one. The speeds were written out side by side on the plate, as a smear of silver.", he: "[[person:otto-stern|אוטו שטרן]] עשה זאת ב־1920 עם אטומי כסף מתיל לוהט. התיל, החריצים והלוח הסתובבו יחד, עד 45 פעמים בשנייה. בזמן שאטום היה בדרכו הלוח המשיך לנוע, ולכן אטום איטי נחת רחוק יותר מהאמצע מאטום מהיר. המהירויות נרשמו זו לצד זו על הלוח, כמריחה של כסף." },
        {
          scene: "SternExperimentScene",
          caption: { en: "A turning plate sorts silver atoms by speed. Atoms leave a hot wire, pass two slits and land on a plate that has moved on in the meantime. Slow atoms land furthest off. The bars are the silver on the plate, and the curves are what the law predicts for a beam and for a gas.", he: "לוח מסתובב ממיין אטומי כסף לפי מהירות. האטומים יוצאים מתיל לוהט, עוברים שני חריצים ונוחתים על לוח שבינתיים המשיך לנוע. האיטיים נוחתים רחוק יותר מכולם. העמודות הן הכסף שעל הלוח, והעקומות הן מה שהחוק צופה לאלומה ולגז." },
        },
        { en: "One detail in the figure matters. The atoms in a beam are not a fair sample of the gas. Fast ones pass the opening more often, so a beam follows a slightly different curve, with $v^3$ in place of $v^2$. Later experiments let caesium atoms fly two metres and measured how far each speed had fallen. The points lie on the calculated curve.", he: "פרט אחד באיור חשוב. האטומים באלומה אינם מדגם הוגן של הגז. המהירים עוברים בפתח לעיתים קרובות יותר, ולכן האלומה הולכת לפי עקומה מעט שונה, עם $v^3$ במקום $v^2$. ניסויים מאוחרים יותר נתנו לאטומי צזיום לעוף שני מטרים, ומדדו כמה נפל כל אטום לפי מהירותו. הנקודות נמצאות על העקומה המחושבת." },
      ],
    },
    {
      title: { en: "Easily mixed up", he: "קל להתבלבל" },
      blocks: [
        { en: "There are really two curves. The spread of *one component* of the velocity, say $v_x$, is a bell curve centred on zero. The spread of the *speed* starts at zero and leans. The second follows from the first, and the [[/thermodynamics/the-maxwell-boltzmann-distribution|topic page]] shows how.", he: "יש בעצם שתי עקומות. הפיזור של *רכיב אחד* של המהירות, למשל $v_x$, הוא עקומת פעמון שמרכזה באפס. הפיזור של *גודל המהירות* מתחיל באפס ונוטה. השנייה נובעת מהראשונה, ו[[/thermodynamics/the-maxwell-boltzmann-distribution|עמוד הנושא]] מראה איך." },
        { en: "The [[term:boltzmann-distribution|Boltzmann distribution]] is a wider rule. It gives the probability of any state of any system from its energy. Apply it to molecules in free flight, and you get Maxwell's curve.", he: "[[term:boltzmann-distribution|התפלגות בולצמן]] היא כלל רחב יותר. היא נותנת את ההסתברות של כל מצב בכל מערכת מתוך האנרגיה שלו. הפעילו אותה על מולקולות במעוף חופשי, ותקבלו את העקומה של מקסוול." },
        { en: "The law needs a gas that has settled down, and molecules far enough apart not to compete for the same quantum states. In air both hold extremely well. For the electrons in a metal the second fails, and the [[term:fermi-dirac-distribution|Fermi–Dirac distribution]] takes over.", he: "החוק דורש גז שהתייצב, ומולקולות רחוקות מספיק זו מזו כדי שלא יתחרו על אותם מצבים קוונטיים. באוויר שני התנאים מתקיימים היטב מאוד. אצל האלקטרונים במתכת השני נכשל, ו[[term:fermi-dirac-distribution|התפלגות פרמי–דיראק]] תופסת את המקום." },
      ],
    },
  ],
  formulas: [
    { tex: "f(v) = 4\\pi\\left(\\frac{m}{2\\pi k_BT}\\right)^{3/2} v^2\\, e^{-mv^2/2k_BT}", text: { en: "The distribution of speeds. The factor v² says that there are more ways to be fast. The exponential says that each of them is rarer. The factor in front makes the whole area 1.", he: "התפלגות המהירויות. הגורם ⁦v²⁩ אומר שיש יותר דרכים להיות מהיר. האקספוננט אומר שכל אחת מהן נדירה יותר. הגורם שלפניהם עושה את השטח כולו ל־1." }, topic: SPEEDS },
    { tex: "\\frac{\\Delta N}{N} = \\int_{v_1}^{v_2} f(v)\\,dv", text: { en: "The share of molecules with speeds from v₁ to v₂ is the area under the curve between them.", he: "חלקן של המולקולות שמהירותן בין ⁦v₁⁩ ל־⁦v₂⁩ הוא השטח שמתחת לעקומה ביניהן." }, topic: SPEEDS },
    { tex: "g(v_x) = \\sqrt{\\frac{m}{2\\pi k_BT}}\\; e^{-mv_x^2/2k_BT}", text: { en: "The bell curve of one component of the velocity. Its width is √(k_BT/m), 298 m/s for nitrogen at 300 K.", he: "עקומת הפעמון של רכיב אחד של המהירות. הרוחב שלה הוא ⁦√(k_BT/m)⁩, ‏⁦298 m/s⁩ בחנקן ב־⁦300 K⁩." }, topic: SPEEDS },
  ],
  table: {
    title: { en: "Nitrogen, sorted by speed", he: "חנקן, ממוין לפי מהירות" },
    intro: { en: "The share of the molecules in each range, calculated from the distribution.", he: "חלקן של המולקולות בכל תחום, מחושב מתוך ההתפלגות." },
    header: [
      { en: "Speed", he: "מהירות" },
      { en: "At 300 K", he: "ב־⁦300 K⁩" },
      { en: "At 600 K", he: "ב־⁦600 K⁩" },
    ],
    rows: [
      ["0–200 m/s", "7.0%", "2.7%"],
      ["200–400 m/s", "31.4%", "14.8%"],
      ["400–600 m/s", "35.9%", "25.8%"],
      ["600–800 m/s", "19.1%", "25.9%"],
      ["800–1000 m/s", "5.6%", "17.7%"],
      ["1000–1200 m/s", "0.95%", "8.8%"],
      [{ en: "Above 1200 m/s", he: "מעל ⁦1200 m/s⁩" }, "0.10%", "4.4%"],
    ],
  },
  timeline: [
    { year: "1857", title: { en: "Clausius says they differ", he: "קלאוזיוס אומר שהן שונות" }, text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] writes that the speeds of single molecules must have the greatest possible variety, and goes on with an average.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] כותב שהמהירויות של מולקולות יחידות חייבות להיות מגוונות ככל האפשר, וממשיך עם ממוצע." } },
    { year: "1860", title: { en: "The law in print", he: "החוק בדפוס" }, text: { en: "[[person:james-clerk-maxwell|Maxwell]], who had read his paper in Aberdeen the year before, publishes it. He notes that the velocities are spread by the same law as the errors of observations.", he: "[[person:james-clerk-maxwell|מקסוול]], שהרצה את מאמרו באברדין שנה קודם לכן, מפרסם אותו. הוא מעיר שהמהירויות מתפזרות לפי אותו חוק כמו השגיאות של תצפיות." } },
    { year: "1867", title: { en: "A better argument", he: "נימוק טוב יותר" }, text: { en: "Maxwell derives the law again. This time he asks which spread the collisions themselves leave unchanged.", he: "מקסוול גוזר את החוק שוב. הפעם הוא שואל איזה פיזור ההתנגשויות עצמן משאירות בלי שינוי." } },
    { year: "1868", title: { en: "Boltzmann adds forces", he: "בולצמן מוסיף כוחות" }, text: { en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] extends the law to a gas on which forces act. The energy of position joins the energy of motion in the exponent.", he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] מרחיב את החוק לגז שפועלים עליו כוחות. אנרגיית המקום מצטרפת במעריך לאנרגיית התנועה." } },
    { year: "1920", title: { en: "Silver on a turning plate", he: "כסף על לוח מסתובב" }, text: { en: "[[person:otto-stern|Otto Stern]] measures about 600 m/s for silver atoms, close to what the law asks for.", he: "[[person:otto-stern|אוטו שטרן]] מודד בערך ⁦600 m/s⁩ לאטומי כסף, קרוב למה שהחוק דורש." } },
    { year: "1947", title: { en: "The whole curve", he: "העקומה כולה" }, text: { en: "Immanuel Estermann, Oliver Simpson and Stern publish how caesium atoms fall on a flight of two metres. In his Nobel lecture two months earlier Stern had called the agreement with Maxwell's law “very good”.", he: "עמנואל אסטרמן, אוליבר סימפסון ושטרן מפרסמים איך אטומי צזיום נופלים במעוף של שני מטרים. בהרצאת הנובל שלו, חודשיים קודם לכן, כינה שטרן את ההתאמה לחוק מקסוול ״טובה מאוד״." } },
  ],
  questions: [
    { question: { en: "What is the Maxwell–Boltzmann distribution in simple words?", he: "מהי התפלגות מקסוול–בולצמן במילים פשוטות?" }, answer: { en: "A list of shares: how many per cent of the molecules in a gas have each range of speeds. Drawn as a graph it is a lopsided hump with a long tail on the fast side.", he: "רשימה של חלקים: כמה אחוזים מהמולקולות בגז נעים בכל תחום של מהירויות. כשמציירים אותה כגרף היא גבעה לא סימטרית, עם זנב ארוך בצד המהיר." } },
    { question: { en: "What happens to the curve when the temperature rises?", he: "מה קורה לעקומה כשהטמפרטורה עולה?" }, answer: { en: "It moves to higher speeds, gets wider and gets lower. The area under it stays 1, because the number of molecules is the same.", he: "היא עוברת למהירויות גבוהות יותר, נעשית רחבה יותר ונמוכה יותר. השטח שמתחתיה נשאר 1, כי מספר המולקולות לא השתנה." } },
    { question: { en: "Why does the curve start at zero?", he: "למה העקומה מתחילה באפס?" }, answer: { en: "To be at rest a molecule must stand still in all three directions at once. There is only one such velocity, while a high speed can point in countless directions.", he: "כדי להיות במנוחה, מולקולה צריכה לעמוד במקום בכל שלושת הכיוונים בבת אחת. יש רק מהירות אחת כזאת, ואילו מהירות גבוהה יכולה לפנות לאינספור כיוונים." } },
    { question: { en: "Does the curve depend on pressure?", he: "האם העקומה תלויה בלחץ?" }, answer: { en: "No. For an ideal gas only the temperature and the mass of the molecules count. Pressure changes how often molecules collide, and so how quickly a disturbed gas returns to the curve.", he: "לא. בגז אידאלי קובעות רק הטמפרטורה והמסה של המולקולות. הלחץ משנה כמה פעמים המולקולות מתנגשות, ולכן כמה מהר גז שהופרע חוזר אל העקומה." } },
    { question: { en: "Who discovered it, Maxwell or Boltzmann?", he: "מי גילה אותה, מקסוול או בולצמן?" }, answer: { en: "Maxwell found the law of speeds, printed in 1860. Boltzmann extended it to molecules under forces in 1868, and worked for years on why a gas must end up in it.", he: "מקסוול מצא את חוק המהירויות, שנדפס ב־1860. בולצמן הרחיב אותו ב־1868 למולקולות שפועלים עליהן כוחות, ועבד שנים על השאלה למה גז חייב להגיע אליו בסוף." } },
  ],
  related: ["most-probable-speed", "rms-speed", "boltzmann-distribution", "boltzmann-factor", "kinetic-theory", "h-theorem", "arrhenius-equation"],
  links: [
    { url: "https://sites.pitt.edu/~jdnorton/teaching/2559_Therm_Stat_Mech/docs/Maxwell_1860.pdf", label: { en: "Maxwell, Illustrations of the Dynamical Theory of Gases, 1860", he: "מקסוול, הדגמות של התאוריה הדינמית של הגזים (1860), באנגלית" }, publisher: "University of Pittsburgh" },
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Jos Uffink, Boltzmann's Work in Statistical Physics", he: "יוס אופינק, עבודתו של בולצמן בפיזיקה סטטיסטית, באנגלית" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://library.oapen.org/bitstream/20.500.12657/50021/1/978-3-030-63963-1.pdf", label: { en: "Gruppe and others, Reproduction of Otto Stern's atomic beam experiment, chapter 9", he: "גרופה ואחרים, שחזור ניסוי האלומה האטומית של אוטו שטרן, פרק 9, באנגלית" }, publisher: "Springer, 2021" },
    { url: "https://www.nobelprize.org/uploads/2018/06/stern-lecture.pdf", label: { en: "Stern, The method of molecular rays, Nobel lecture", he: "שטרן, שיטת הקרניים המולקולריות, הרצאת הנובל, באנגלית" }, publisher: "Nobel Foundation" },
    { url: "https://web.lemoyne.edu/GIUNTA/CLAUSIUS57.html", label: { en: "Clausius, The Nature of the Motion Which We Call Heat, 1857, in English", he: "קלאוזיוס, על סוג התנועה שאנו קוראים לו חום (1857), באנגלית" }, publisher: "Le Moyne College" },
    { url: "https://en.wikipedia.org/wiki/Maxwell%E2%80%93Boltzmann_distribution", label: { en: "The Maxwell–Boltzmann distribution", he: "התפלגות מקסוול–בולצמן, באנגלית" }, publisher: "Wikipedia" },
  ],
};
