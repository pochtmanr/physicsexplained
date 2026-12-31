import type { TermArticle } from "./types";

const PARTITION = { branchSlug: "thermodynamics", topicSlug: "the-partition-function" } as const;

export const thermalDeBroglieWavelength: TermArticle = {
  seo: {
    title: { en: "Thermal de Broglie Wavelength: Formula and Examples", he: "אורך גל דה ברויי התרמי: נוסחה ודוגמאות" },
    description: { en: "The typical quantum wavelength of the particles in a gas at a given temperature. The formula, values from electrons to xenon, and when a gas turns quantum.", he: "אורך הגל הקוונטי האופייני של החלקיקים בגז בטמפרטורה נתונה. הנוסחה, ערכים מאלקטרונים עד קסנון, ומתי גז נעשה קוונטי." },
  },
  definition: [
    { en: "The thermal de Broglie wavelength is the typical quantum wavelength of the particles in a gas at a given temperature. It says how far each particle is smeared out. The symbol is $\\lambda$, and for a particle of mass $m$ it is $h/\\sqrt{2\\pi mk_BT}$, with Planck's constant $h$.", he: "אורך גל דה ברויי התרמי הוא אורך הגל הקוונטי האופייני של החלקיקים בגז בטמפרטורה נתונה. הוא אומר עד כמה כל חלקיק מרוח במרחב. הסימן שלו הוא $\\lambda$, ולחלקיק שהמסה שלו $m$ הוא $h/\\sqrt{2\\pi mk_BT}$, כאשר $h$ הוא קבוע פלאנק." },
    { en: "In quantum physics everything that moves has a [[term:de-broglie-wavelength|wavelength]], $h$ divided by its momentum. In a gas the particles move at many speeds, so there are many wavelengths. The thermal one stands for them all. Cold and light means slow and long: heat a gas to four times the temperature and the wavelength halves.", he: "בפיזיקה הקוונטית לכל דבר שנע יש [[term:de-broglie-wavelength|אורך גל]], $h$ חלקי התנע שלו. בגז החלקיקים נעים במהירויות רבות, ולכן יש אורכי גל רבים. אורך הגל התרמי מייצג את כולם. קר וקל פירושו איטי וארוך: חממו גז לטמפרטורה גבוהה פי ארבעה, ואורך הגל קטן לחצי." },
    {
      scene: "WaveOverlapScene",
      caption: { en: "Four gases, each with its atoms at their true mean distance. Every blurred disc is as wide as the thermal wavelength, on the same scale as the gaps between the particles. In argon at room temperature the discs are points. In liquid helium they touch, and for the electrons in copper they cover one another many times over.", he: "ארבעה גזים, כל אחד עם האטומים שלו במרחק הממוצע האמיתי. כל עיגול מטושטש רחב כמו אורך הגל התרמי, באותו קנה מידה כמו הרווחים בין החלקיקים. בארגון בטמפרטורת החדר העיגולים הם נקודות. בהליום נוזלי הם נוגעים זה בזה, ובאלקטרונים שבנחושת הם מכסים זה את זה פעמים רבות." },
    },
    { en: "For argon at 298 K the wavelength is 16.0 pm, about a tenth of the size of the atom, while the atoms are 3.45 nm apart. That is why ordinary gases can be described as if their atoms were small hard balls. It stops being true when the wavelength reaches the distance between the particles.", he: "בארגון ב־⁦298 K⁩ אורך הגל הוא ⁦16.0 pm⁩, בערך עשירית מהגודל של האטום, והמרחק בין האטומים הוא ⁦3.45 nm⁩. לכן אפשר לתאר גזים רגילים כאילו האטומים שלהם הם כדורים קטנים וקשים. זה מפסיק להיות נכון כשאורך הגל מגיע למרחק שבין החלקיקים." },
  ],
  sections: [
    {
      title: { en: "How long is it?", he: "כמה הוא ארוך?" },
      blocks: [
        { en: "Two things count, mass and temperature, and both enter as a square root. Helium has a tenth of the mass of argon and about three times its wavelength. An electron is some 73,000 times lighter than an argon atom, and at room temperature its wavelength is 4.3 nm instead of 16 pm.", he: "שני דברים קובעים, המסה והטמפרטורה, ושניהם נכנסים כשורש ריבועי. להליום יש עשירית מהמסה של ארגון, ואורך גל גדול בערך פי שלושה. אלקטרון קל מאטום ארגון בערך פי 73,000, ובטמפרטורת החדר אורך הגל שלו הוא ⁦4.3 nm⁩ במקום ⁦16 pm⁩." },
        {
          scene: "WavelengthRangeScene",
          caption: { en: "Thermal wavelength against temperature for five particles. The lines are parallel, since temperature acts on all of them alike, and the lighter the particle, the higher its line. The dashed line marks the width of an atom. A rubidium atom gets there only close to absolute zero; an electron is above it in every ordinary piece of metal.", he: "אורך הגל התרמי מול הטמפרטורה לחמישה חלקיקים. הקווים מקבילים, כי הטמפרטורה פועלת על כולם באותה מידה, וככל שהחלקיק קל יותר, הקו שלו גבוה יותר. הקו המקווקו מסמן רוחב של אטום. אטום רובידיום מגיע לשם רק קרוב לאפס המוחלט; אלקטרון נמצא מעליו בכל חתיכת מתכת רגילה." },
        },
        { en: "At the ultracold end the numbers become surprising. A rubidium atom at 100 billionths of a kelvin has a thermal wavelength of 592 nm, as long as a wave of visible light and thousands of times the size of the atom.", he: "בקצה הקר ביותר המספרים נעשים מפתיעים. לאטום רובידיום ב־100 מיליארדיות הקלווין יש אורך גל תרמי של ⁦592 nm⁩, ארוך כמו גל של אור נראה וגדול פי אלפים מהאטום עצמו." },
        {
          heading: { en: "Why the factor of 2π?", he: "למה מופיע הגורם 2π?" },
        },
        { en: "One could also take the ordinary de Broglie wavelength of an atom that moves at the [[term:rms-speed|rms speed]]. That gives a value 1.45 times as large. The definition with $2\\pi$ is used because it is exactly what comes out when one counts the quantum states of a gas. It keeps the formulas free of odd factors.", he: "אפשר היה לקחת גם את אורך גל דה ברויי הרגיל של אטום שנע ב[[term:rms-speed|מהירות rms]]. זה נותן ערך גדול פי 1.45. משתמשים בהגדרה עם $2\\pi$ כי זה בדיוק מה שמתקבל כשסופרים את המצבים הקוונטיים של גז. היא שומרת על הנוסחאות נקיות מגורמים מיותרים." },
      ],
    },
    {
      title: { en: "When a gas turns quantum", he: "מתי גז נעשה קוונטי" },
      blocks: [
        { en: "Think of a cube with the side $\\lambda$, the space that one particle blurs over. Multiply its volume by the number of particles per unit volume, $n$. The result, $n\\lambda^3$, is the number of particles that share such a cube.", he: "חשבו על קובייה שהצלע שלה $\\lambda$, המרחב שחלקיק אחד מרוח בו. כפלו את הנפח שלה במספר החלקיקים ליחידת נפח, $n$. התוצאה, $n\\lambda^3$, היא מספר החלקיקים שחולקים קובייה כזאת." },
        { en: "In argon gas at room temperature it is $10^{-7}$: ten million cubes for every atom. The atoms hardly ever come near each other's waves, and it makes no difference that they are identical. When $n\\lambda^3$ gets close to 1, the waves overlap. It is then no longer possible to say which particle is which, and what counts is the kind of particle. The page on [[/thermodynamics/bose-and-fermi-statistics|Bose and Fermi statistics]] tells the two kinds apart.", he: "בגז ארגון בטמפרטורת החדר היא $10^{-7}$: עשרה מיליון קוביות לכל אטום. האטומים כמעט לעולם לא מתקרבים לגלים זה של זה, ואין שום חשיבות לכך שהם זהים. כש־$n\\lambda^3$ מתקרב ל־1, הגלים חופפים. אז כבר אי אפשר לומר מי הוא מי, ומה שקובע הוא סוג החלקיק. העמוד על [[/thermodynamics/bose-and-fermi-statistics|סטטיסטיקת בוז ופרמי]] מבחין בין שני הסוגים." },
        { en: "Particles such as electrons never share a state (see [[term:fermi-dirac-distribution|Fermi–Dirac distribution]]), so they fill up states of higher and higher energy. In copper $n\\lambda^3$ is about 7,000 at room temperature, and its free electrons are a quantum gas through and through. Others, such as rubidium-87 atoms, like to share (see [[term:bose-einstein-distribution|Bose–Einstein distribution]]). In a uniform gas of these, once $n\\lambda^3$ passes 2.6, a part of all the particles gathers in the lowest state: a [[term:bose-einstein-condensate|Bose–Einstein condensate]].", he: "חלקיקים כמו אלקטרונים לעולם לא חולקים מצב (ראו [[term:fermi-dirac-distribution|התפלגות פרמי–דיראק]]), ולכן הם ממלאים מצבים של אנרגיה גבוהה יותר ויותר. בנחושת $n\\lambda^3$ הוא בערך 7,000 בטמפרטורת החדר, והאלקטרונים החופשיים שלה הם גז קוונטי לכל דבר. אחרים, כמו אטומי רובידיום־87, אוהבים לחלוק (ראו [[term:bose-einstein-distribution|התפלגות בוז–איינשטיין]]). בגז אחיד של חלקיקים כאלה, כש־$n\\lambda^3$ עובר את 2.6, חלק מכל החלקיקים מתאסף במצב הנמוך ביותר: [[term:bose-einstein-condensate|עיבוי בוז–איינשטיין]]." },
        { en: "There are two ways to get there, cooling and squeezing. Squeezing an ordinary gas makes it liquid or solid long before. So the way to [[/thermodynamics/bose-einstein-condensation|a condensate of atoms]] was to keep the gas extremely thin and to make it extremely cold. The first one, in 1995, was a cloud of rubidium at 170 nK.", he: "יש שתי דרכים להגיע לשם, קירור ודחיסה. דחיסה הופכת גז רגיל לנוזל או למוצק הרבה לפני כן. לכן הדרך ל[[/thermodynamics/bose-einstein-condensation|עיבוי של אטומים]] הייתה לשמור על גז דליל מאוד ולקרר אותו מאוד. העיבוי הראשון, ב־1995, היה ענן של רובידיום ב־⁦170 nK⁩." },
      ],
    },
    {
      title: { en: "The size of a cell in the count of states", he: "הגודל של תא בספירת המצבים" },
      blocks: [
        { en: "How many states can one atom have in a box? Without quantum physics the question has no answer, because an atom could be at endlessly many places. With it, the answer is simple. The [[term:partition-function|partition function]] of one atom is $V/\\lambda^3$, the number of cubes of side $\\lambda$ that fit into the box. An atom of argon in one cubic centimetre has about $2.4 \\times 10^{26}$ of them.", he: "כמה מצבים יכולים להיות לאטום אחד בתיבה? בלי פיזיקה קוונטית אין לשאלה תשובה, כי אטום יכול להיות באינסוף מקומות. איתה התשובה פשוטה. [[term:partition-function|פונקציית החלוקה]] של אטום אחד היא $V/\\lambda^3$, מספר הקוביות עם הצלע $\\lambda$ שנכנסות בתיבה. לאטום ארגון בסנטימטר מעוקב אחד יש בערך $2.4 \\times 10^{26}$ כאלה." },
        { en: "From this number follow the pressure, the energy and the [[term:entropy|entropy]] of the gas. The entropy comes out as an absolute value, with no unknown constant. For argon at 298 K and 1 bar it is 154.8 J/(mol·K), and the value found by measuring heat agrees. The steps are in [[/thermodynamics/the-partition-function|the topic on the partition function]].", he: "מהמספר הזה נובעים הלחץ, האנרגיה וה[[term:entropy|אנטרופיה]] של הגז. האנטרופיה מתקבלת כערך מוחלט, בלי קבוע לא ידוע. בארגון ב־⁦298 K⁩ וב־⁦1 bar⁩ היא ⁦154.8 J/(mol·K)⁩, והערך שנמצא במדידות חום מסכים איתה. הצעדים נמצאים ב[[/thermodynamics/the-partition-function|עמוד על פונקציית החלוקה]]." },
        { en: "The same count gives the [[term:chemical-potential|chemical potential]] of a gas, $k_BT\\ln(n\\lambda^3)$. A thin gas has a negative one because its $n\\lambda^3$ is below 1.", he: "אותה ספירה נותנת את [[term:chemical-potential|הפוטנציאל הכימי]] של גז, $k_BT\\ln(n\\lambda^3)$. לגז דליל יש פוטנציאל כימי שלילי כי $n\\lambda^3$ שלו קטן מ־1." },
      ],
    },
    {
      title: { en: "Is it the wavelength of a real wave?", he: "האם זה אורך הגל של גל אמיתי?" },
      blocks: [
        { en: "Not of one wave. The particles of a warm gas are mixtures of waves of many lengths, travelling in all directions. If one adds them up, they agree only over a short distance and then lose step. The thermal wavelength is a measure of that distance. Two points closer together than $\\lambda$ are in step; two points further apart are not.", he: "לא של גל אחד. החלקיקים של גז חם הם תערובות של גלים באורכים רבים, שנעים לכל הכיוונים. כשמחברים אותם הם מתואמים רק לאורך מרחק קצר, ואחר כך יוצאים מהקצב. אורך הגל התרמי הוא מידה של המרחק הזה. שתי נקודות שקרובות זו לזו יותר מ־$\\lambda$ מתואמות; שתי נקודות רחוקות יותר לא." },
        { en: "This has been measured. In 2000 Immanuel Bloch, Theodor Hänsch and Tilman Esslinger let atom waves from two places in a trapped rubidium cloud interfere. Above the critical temperature the agreement died away quickly with distance, as expected for a warm gas. Below it, part of the cloud stayed in step over its whole length. That part was the condensate.", he: "את זה מדדו. בשנת 2000 נתנו עמנואל בלוך, תאודור הנש וטילמן אסלינגר לגלי אטומים משני מקומות בענן רובידיום לכוד להתאבך. מעל הטמפרטורה הקריטית התיאום דעך מהר עם המרחק, כמצופה מגז חם. מתחתיה חלק מהענן נשאר מתואם לכל אורכו. החלק הזה היה העיבוי." },
        { en: "The formula given here is for particles much slower than light in three dimensions. For light itself, which has no mass, there is another one, with $h c/(k_BT)$ in place of the square root. And in a liquid or a solid, where particles push on each other all the time, $\\lambda$ is only a guide to whether quantum effects matter.", he: "הנוסחה שניתנה כאן מתאימה לחלקיקים איטיים בהרבה מהאור, בשלושה ממדים. לאור עצמו, שאין לו מסה, יש נוסחה אחרת, עם $h c/(k_BT)$ במקום השורש. ובנוזל או במוצק, שבהם החלקיקים דוחפים זה את זה כל הזמן, $\\lambda$ הוא רק רמז לשאלה אם תופעות קוונטיות חשובות." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{h}{\\sqrt{2\\pi mk_BT}}",
      text: { en: "The thermal wavelength of a particle of mass m at the temperature T. h is Planck's constant.", he: "אורך הגל התרמי של חלקיק שהמסה שלו ⁦m⁩ בטמפרטורה T. ‏⁦h⁩ הוא קבוע פלאנק." },
      topic: PARTITION,
    },
    {
      tex: "Z_1 = \\frac{V}{\\lambda^3}",
      text: { en: "The partition function of one atom in a box of volume V: how many cubes of side λ fit into it.", he: "פונקציית החלוקה של אטום אחד בתיבה שהנפח שלה V: כמה קוביות עם הצלע λ נכנסות בה." },
      topic: PARTITION,
    },
    {
      tex: "n\\lambda^3 \\ll 1",
      text: { en: "The condition for a classical gas. n is the number of particles per unit volume.", he: "התנאי לגז קלאסי. ⁦n⁩ הוא מספר החלקיקים ליחידת נפח." },
      topic: PARTITION,
    },
    {
      tex: "S = Nk_B\\left[\\frac{5}{2} - \\ln(n\\lambda^3)\\right]",
      text: { en: "The entropy of a classical gas of N single atoms, known as the Sackur–Tetrode formula.", he: "האנטרופיה של גז קלאסי של N אטומים בודדים, הידועה כנוסחת סאקור–טטרודה." },
      topic: PARTITION,
    },
  ],
  table: {
    title: { en: "Thermal wavelengths and distances", he: "אורכי גל תרמיים ומרחקים" },
    intro: { en: "Calculated from the formula. The distance is the cube root of the volume for each particle.", he: "מחושב מהנוסחה. המרחק הוא השורש השלישי של הנפח לחלקיק." },
    header: [{ en: "Particles", he: "חלקיקים" }, { en: "Temperature", he: "טמפרטורה" }, { en: "Wavelength", he: "אורך גל" }, { en: "Distance", he: "מרחק" }, { en: "nλ³", he: "⁦nλ³⁩" }],
    rows: [
      [{ en: "Argon gas at 1 bar", he: "גז ארגון ב־⁦1 bar⁩" }, { en: "298 K", he: "⁦298 K⁩" }, { en: "16.0 pm", he: "⁦16.0 pm⁩" }, { en: "3.45 nm", he: "⁦3.45 nm⁩" }, { en: "1.0 × 10⁻⁷", he: "⁦1.0 × 10⁻⁷⁩" }],
      [{ en: "Helium gas at 1 bar", he: "גז הליום ב־⁦1 bar⁩" }, { en: "300 K", he: "⁦300 K⁩" }, { en: "50.4 pm", he: "⁦50.4 pm⁩" }, { en: "3.46 nm", he: "⁦3.46 nm⁩" }, { en: "3.1 × 10⁻⁶", he: "⁦3.1 × 10⁻⁶⁩" }],
      [{ en: "Rubidium cloud at the start of condensation", he: "ענן רובידיום בתחילת העיבוי" }, { en: "170 nK", he: "⁦170 nK⁩" }, { en: "454 nm", he: "⁦454 nm⁩" }, { en: "727 nm", he: "⁦727 nm⁩" }, { en: "0.24", he: "0.24" }],
      [{ en: "Liquid helium", he: "הליום נוזלי" }, { en: "4.22 K", he: "⁦4.22 K⁩" }, { en: "425 pm", he: "⁦425 pm⁩" }, { en: "376 pm", he: "⁦376 pm⁩" }, { en: "1.4", he: "1.4" }],
      [{ en: "Free electrons in copper", he: "אלקטרונים חופשיים בנחושת" }, { en: "300 K", he: "⁦300 K⁩" }, { en: "4.30 nm", he: "⁦4.30 nm⁩" }, { en: "0.23 nm", he: "⁦0.23 nm⁩" }, { en: "6,800", he: "6,800" }],
    ],
  },
  timeline: [
    {
      year: "1911",
      title: { en: "A cell of unknown size", he: "תא שהגודל שלו לא ידוע" },
      text: { en: "Otto Sackur writes the entropy of a gas in terms of the size of the smallest cell of its states. The size itself he leaves open.", he: "אוטו סאקור כותב את האנטרופיה של גז באמצעות הגודל של התא הקטן ביותר של המצבים שלו. את הגודל עצמו הוא משאיר פתוח." },
    },
    {
      year: "1912",
      title: { en: "Planck's constant sets the cell", he: "קבוע פלאנק קובע את התא" },
      text: { en: "Sackur and, independently, Hugo Tetrode tie the cell to Planck's constant and test it on the vapour of mercury. The length that is now called thermal wavelength is hidden in their formula.", he: "סאקור, ובלי תלות בו הוגו טטרודה, קושרים את התא לקבוע פלאנק ובודקים זאת על אדי כספית. האורך שנקרא היום אורך הגל התרמי מסתתר בנוסחה שלהם." },
    },
    {
      year: "1924",
      title: { en: "Matter gets a wavelength", he: "גם לחומר יש אורך גל" },
      text: { en: "[[person:louis-de-broglie|Louis de Broglie]] proposes in his doctoral thesis that particles have a wavelength, Planck's constant divided by the momentum. Three years later electrons are seen to diffract.", he: "[[person:louis-de-broglie|לואי דה ברויי]] מציע בעבודת הדוקטור שלו שלחלקיקים יש אורך גל, קבוע פלאנק חלקי התנע. שלוש שנים אחר כך רואים אלקטרונים עוברים עקיפה." },
    },
    {
      year: "1925",
      title: { en: "Overlap has consequences", he: "לחפיפה יש תוצאות" },
      text: { en: "Building on work by [[person:satyendra-nath-bose|Satyendra Nath Bose]], [[person:albert-einstein|Albert Einstein]] predicts that a gas of identical atoms, if cold and dense enough, drops part of its atoms into the lowest state.", he: "[[person:albert-einstein|אלברט איינשטיין]], שממשיך עבודה של [[person:satyendra-nath-bose|סאטינדרה נאת בוז]], חוזה שגז של אטומים זהים, אם הוא קר וצפוף מספיק, מפיל חלק מהאטומים שלו למצב הנמוך ביותר." },
    },
    {
      year: "1995",
      title: { en: "The first condensate of a gas", he: "העיבוי הראשון של גז" },
      text: { en: "[[person:eric-cornell|Eric Cornell]], [[person:carl-wieman|Carl Wieman]] and their team cool rubidium until the waves of its atoms overlap and a condensate forms.", he: "[[person:eric-cornell|אריק קורנל]], [[person:carl-wieman|קרל וימן]] והצוות שלהם מקררים רובידיום עד שהגלים של האטומים שלו חופפים ונוצר עיבוי." },
    },
    {
      year: "2000",
      title: { en: "The waves lose step", he: "הגלים יוצאים מהקצב" },
      text: { en: "Bloch, Hänsch and Esslinger measure over what distance the atoms of a trapped cloud stay in step, above and below the critical temperature.", he: "בלוך, הנש ואסלינגר מודדים לאורך איזה מרחק נשארים מתואמים האטומים של ענן לכוד, מעל הטמפרטורה הקריטית ומתחתיה." },
    },
  ],
  questions: [
    {
      question: { en: "What is the thermal de Broglie wavelength in simple terms?", he: "מהו אורך גל דה ברויי התרמי, במילים פשוטות?" },
      answer: { en: "The typical size of the quantum blur of a particle in a gas at a given temperature. The lighter and colder the particle, the larger it is.", he: "הגודל האופייני של הטשטוש הקוונטי של חלקיק בגז בטמפרטורה נתונה. ככל שהחלקיק קל וקר יותר, הטשטוש גדול יותר." },
    },
    {
      question: { en: "What is the difference between the de Broglie wavelength and the thermal one?", he: "מה ההבדל בין אורך גל דה ברויי לאורך הגל התרמי?" },
      answer: { en: "The [[term:de-broglie-wavelength|de Broglie wavelength]] belongs to one particle with a known momentum. The thermal one belongs to a temperature and stands for the whole spread of momenta in a gas.", he: "[[term:de-broglie-wavelength|אורך גל דה ברויי]] שייך לחלקיק אחד שהתנע שלו ידוע. אורך הגל התרמי שייך לטמפרטורה, ומייצג את כל הפיזור של התנעים בגז." },
    },
    {
      question: { en: "When does a gas have to be treated with quantum physics?", he: "מתי צריך לטפל בגז בעזרת פיזיקה קוונטית?" },
      answer: { en: "When the thermal wavelength is about as long as the distance between the particles or longer. For air in a room it is more than a hundred times shorter.", he: "כשאורך הגל התרמי דומה למרחק שבין החלקיקים, או ארוך ממנו. באוויר בחדר הוא קצר מהמרחק ביותר מפי מאה." },
    },
    {
      question: { en: "How does it change with temperature?", he: "איך הוא משתנה עם הטמפרטורה?" },
      answer: { en: "It falls as one over the square root of the temperature. Four times the temperature means half the wavelength.", he: "הוא יורד כמו אחד חלקי השורש של הטמפרטורה. טמפרטורה גבוהה פי ארבעה פירושה חצי מאורך הגל." },
    },
    {
      question: { en: "Why are the electrons in a metal a quantum gas at room temperature?", he: "למה האלקטרונים במתכת הם גז קוונטי כבר בטמפרטורת החדר?" },
      answer: { en: "Because they are so light. At 300 K their wavelength is 4.3 nm, about 19 times the distance between them in copper.", he: "כי הם קלים כל כך. ב־⁦300 K⁩ אורך הגל שלהם הוא ⁦4.3 nm⁩, בערך פי 19 מהמרחק ביניהם בנחושת." },
    },
  ],
  related: ["de-broglie-wavelength", "matter-wave", "partition-function", "chemical-potential", "bose-einstein-condensate", "fermi-dirac-distribution", "bose-einstein-distribution", "rms-speed"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Thermal_de_Broglie_wavelength", label: { en: "Thermal de Broglie wavelength", he: "אורך גל דה ברויי התרמי, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/pdf/1112.3748", label: { en: "Grimus, On the 100th anniversary of the Sackur–Tetrode equation (2011)", he: "גרימוס, למלאת 100 שנה למשוואת סאקור–טטרודה (2011), באנגלית" }, publisher: "arXiv" },
    { url: "https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2001-1.pdf", label: { en: "Bose–Einstein condensation in alkali gases: background to the 2001 Nobel Prize", he: "עיבוי בוז–איינשטיין בגזים אלקליים: רקע לפרס נובל לשנת 2001, באנגלית" }, publisher: "The Nobel Prize" },
    { url: "https://www.nobelprize.org/prizes/physics/2001/popular-information/", label: { en: "The same for general readers", he: "אותו נושא לקהל הרחב, באנגלית" }, publisher: "The Nobel Prize" },
    { url: "https://doi.org/10.1038/35003132", label: { en: "Bloch, Hänsch and Esslinger, Spatial coherence of a trapped Bose gas (2000)", he: "בלוך, הנש ואסלינגר, קוהרנטיות מרחבית של גז בוז לכוד (2000), באנגלית" }, publisher: "Nature" },
    { url: "https://en.wikipedia.org/wiki/Matter_wave", label: { en: "Matter waves, from de Broglie to electron diffraction", he: "גלי חומר, מדה ברויי ועד עקיפת אלקטרונים, באנגלית" }, publisher: "Wikipedia" },
  ],
};
