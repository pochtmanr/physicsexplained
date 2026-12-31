import type { TermArticle } from "./types";

const BLACK_BODY = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;

export const boseEinsteinDistribution: TermArticle = {
  seo: {
    title: { en: "Bose–Einstein Distribution: Formula and Meaning", he: "התפלגות בוז–איינשטיין: הנוסחה והמשמעות" },
    description: { en: "The Bose–Einstein distribution gives the average number of bosons, such as photons, in one quantum state. The formula in plain words, with worked numbers.", he: "התפלגות בוז–איינשטיין נותנת את המספר הממוצע של בוזונים, למשל פוטונים, במצב קוונטי אחד. הנוסחה במילים פשוטות, עם דוגמאות מחושבות." },
  },
  definition: [
    { en: "The Bose–Einstein distribution says how many particles are found, on average, in one state, when the particles are of the kind that may share it. Such particles are called bosons. The particles of light, [[term:photon|photons]], are bosons, and so are helium atoms of the common kind. A *state* here is one complete way for a particle to exist in a box: one pattern of its wave, with one direction of its [[term:spin|spin]].", he: "התפלגות בוז–איינשטיין אומרת כמה חלקיקים נמצאים בממוצע במצב אחד, כשהחלקיקים הם מהסוג שיכול לחלוק אותו. חלקיקים כאלה נקראים בוזונים. חלקיקי האור, ה[[term:photon|פוטונים]], הם בוזונים, וכך גם אטומי הליום מהסוג הנפוץ. *מצב* הוא כאן דרך שלמה אחת שבה חלקיק יכול להתקיים בתיבה: תבנית אחת של הגל שלו, עם כיוון אחד של ה[[term:spin|ספין]] שלו." },
    { en: "For a state of energy $\\varepsilon$ the average number is $\\langle n\\rangle = 1/(e^{(\\varepsilon-\\mu)/k_BT}-1)$. Here $T$ is the temperature, and $\\mu$, the [[term:chemical-potential|chemical potential]], is adjusted until the numbers of all states add up to the number of particles. The $-1$ is what separates bosons from ordinary counting. It makes the average grow without limit when $\\varepsilon$ comes close to $\\mu$.", he: "למצב שהאנרגיה שלו $\\varepsilon$ המספר הממוצע הוא $\\langle n\\rangle = 1/(e^{(\\varepsilon-\\mu)/k_BT}-1)$. כאן $T$ היא הטמפרטורה, ואת $\\mu$, [[term:chemical-potential|הפוטנציאל הכימי]], מכווננים עד שהמספרים של כל המצבים מסתכמים למספר החלקיקים. ה־$-1$ הוא שמבדיל בין בוזונים לספירה הרגילה. בגללו הממוצע גדל בלי גבול כש־$\\varepsilon$ מתקרב ל־$\\mu$." },
    {
      scene: "QuantumDistributionsScene",
      caption: { en: "Three ways to fill a state, against its energy above μ. The curve for bosons climbs without limit at the low end, the one for fermions stops at one, and the classical curve runs between them. Where a state is almost empty, all three agree.", he: "שלוש דרכים למלא מצב, מול האנרגיה שלו מעל μ. העקומה של הבוזונים מטפסת בלי גבול בקצה הנמוך, זו של הפרמיונים נעצרת באחת, והעקומה הקלאסית עוברת ביניהן. כשמצב כמעט ריק, שלושתן מסכימות." },
    },
    { en: "An average can be larger than one, and it can be a fraction. A value of 0.3 means that the state is usually empty, sometimes holds one particle, and now and then holds more.", he: "ממוצע יכול להיות גדול מאחת, והוא יכול להיות שבר. ערך של 0.3 פירושו שהמצב ריק בדרך כלל, לפעמים יש בו חלקיק אחד, ומדי פעם יש בו יותר." },
  ],
  sections: [
    {
      title: { en: "One wave of light", he: "גל אחד של אור" },
      blocks: [
        { en: "Light gives the simplest case. Take one wave of frequency $\\nu$ inside a hot box. It can hold no photon, one, two, or any number, and each photon adds the energy $h\\nu$. By the [[term:boltzmann-distribution|Boltzmann distribution]] each further photon multiplies the chance by the same factor, $x = e^{-h\\nu/k_BT}$. If two photons are a quarter as likely as one, three are a quarter as likely as two.", he: "האור נותן את המקרה הפשוט ביותר. קחו גל אחד בתדירות $\\nu$ בתוך תיבה חמה. הוא יכול להחזיק אפס פוטונים, אחד, שניים או כל מספר, וכל פוטון מוסיף את האנרגיה $h\\nu$. לפי [[term:boltzmann-distribution|התפלגות בולצמן]], כל פוטון נוסף מכפיל את ההסתברות באותו גורם, $x = e^{-h\\nu/k_BT}$. אם ההסתברות לשני פוטונים היא רבע מההסתברות לאחד, ההסתברות לשלושה היא רבע מההסתברות לשניים." },
        { en: "Adding up such a shrinking series gives the mean number, $x/(1-x)$. That is $1/(e^{h\\nu/k_BT}-1)$, the Bose–Einstein distribution with $\\mu = 0$. The chemical potential is zero because photons are not a fixed supply. The walls make and swallow them as needed.", he: "סכום של טור מתכווץ כזה נותן את המספר הממוצע, $x/(1-x)$. זה $1/(e^{h\\nu/k_BT}-1)$, התפלגות בוז–איינשטיין עם $\\mu = 0$. הפוטנציאל הכימי הוא אפס כי הפוטונים אינם מלאי קבוע. הקירות יוצרים ובולעים אותם לפי הצורך." },
        {
          scene: "PhotonsInAWaveScene",
          caption: { en: "The number of photons in one wave, and how likely it is. The bars give the chance of each number, and every bar is smaller than the one before by the same factor. The dashed line shows particles that ignore one another. Make the wave longer or the box hotter to fill it.", he: "מספר הפוטונים בגל אחד, וכמה הוא סביר. העמודות נותנות את ההסתברות של כל מספר, וכל עמודה קטנה מזו שלפניה באותו גורם. הקו המקווקו מראה חלקיקים שמתעלמים זה מזה. האריכו את הגל או חממו את התיבה כדי למלא אותו." },
        },
        { en: "The numbers can surprise. Sunlight looks dense, yet a wave of green light at the Sun's surface holds only 0.007 photons on average. A radio wave of 12 cm in a warm room holds about 2500.", he: "המספרים יכולים להפתיע. אור השמש נראה צפוף, ובכל זאת גל של אור ירוק על פני השמש מחזיק בממוצע רק 0.007 פוטונים. גל רדיו של ⁦12 cm⁩ בחדר חמים מחזיק כ־2500." },
        { en: "Multiply the mean by $h\\nu$ and by the number of waves at each frequency, and you have the [[term:planck-radiation-law|Planck radiation law]]. The page on [[/quantum/black-body-radiation|black-body radiation]] takes it from there.", he: "הכפילו את הממוצע ב־$h\\nu$ ובמספר הגלים בכל תדירות, וקיבלתם את [[term:planck-radiation-law|חוק הקרינה של פלאנק]]. העמוד על [[/quantum/black-body-radiation|קרינת גוף שחור]] ממשיך משם." },
      ],
    },
    {
      title: { en: "Why sharing changes the count", he: "למה החלוקה במצב משנה את הספירה" },
      blocks: [
        { en: "Where do the bosons get their preference for company? From counting. Put two particles into two states of equal energy. If the particles can be told apart, there are four arrangements, and in two of them the particles are together. Two identical bosons cannot be told apart even in principle. \"This one here, that one there\" and the reverse are one arrangement, not two. Three are left, and in two of them the particles are together.", he: "מאיפה באה ההעדפה של הבוזונים להיות בחברה? מהספירה. שימו שני חלקיקים בשני מצבים בעלי אנרגיה שווה. אם אפשר להבחין בין החלקיקים, יש ארבעה סידורים, ובשניים מהם החלקיקים נמצאים יחד. בין שני בוזונים זהים אי אפשר להבחין אפילו באופן עקרוני. ״זה כאן וזה שם״ וההפך הם סידור אחד, לא שניים. נשארים שלושה, ובשניים מהם החלקיקים יחד." },
        { en: "The chance of being together has gone from one half to two thirds. No force pulls the bosons towards one another. There are simply fewer different ways to be apart.", he: "ההסתברות להיות יחד עלתה מחצי לשני שלישים. שום כוח לא מושך את הבוזונים זה לזה. פשוט יש פחות דרכים שונות להיות בנפרד." },
        { en: "The effect shows up in fluctuations. The number of photons in a wave strays from its mean $\\langle n\\rangle$ by $\\sqrt{\\langle n\\rangle(\\langle n\\rangle+1)}$, more than the $\\sqrt{\\langle n\\rangle}$ of independent particles. Atoms do it too. In 2007 a group let clouds of ultracold helium fall on a detector. Atoms of helium-4, which are bosons, tended to arrive in pairs. Atoms of helium-3, which are not, tended to avoid each other.", he: "האפקט מתגלה בתנודות. מספר הפוטונים בגל סוטה מהממוצע שלו $\\langle n\\rangle$ ב־$\\sqrt{\\langle n\\rangle(\\langle n\\rangle+1)}$, יותר מה־$\\sqrt{\\langle n\\rangle}$ של חלקיקים בלתי תלויים. גם אטומים עושים את זה. ב־2007 הניחה קבוצת חוקרים לעננים של הליום קר במיוחד ליפול על גלאי. אטומים של הליום־4, שהם בוזונים, נטו להגיע בזוגות. אטומים של הליום־3, שאינם בוזונים, נטו להתרחק זה מזה." },
      ],
    },
    {
      title: { en: "When the lowest state overflows", he: "כשהמצב הנמוך ביותר עולה על גדותיו" },
      blocks: [
        { en: "Atoms, unlike photons, cannot appear or vanish. Their number is fixed, and $\\mu$ has to follow. In a warm thin gas $\\mu$ lies far below every state, $e^{(\\varepsilon-\\mu)/k_BT}$ is huge, and the $-1$ makes no difference. The gas obeys the ordinary Boltzmann rule.", he: "אטומים, בניגוד לפוטונים, לא יכולים להופיע או להיעלם. המספר שלהם קבוע, ו־$\\mu$ צריך להתאים את עצמו. בגז חם ודליל $\\mu$ נמצא הרבה מתחת לכל מצב, $e^{(\\varepsilon-\\mu)/k_BT}$ עצום, וה־$-1$ לא משנה דבר. הגז מציית לכלל הרגיל של בולצמן." },
        { en: "Cool the gas or squeeze it, and $\\mu$ rises. It can never pass the lowest state, or the formula would give a negative number of particles there. When $\\mu$ has come up close beneath that state, the higher states cannot take any more atoms. All the rest must go into the lowest one, in huge numbers. This is a [[term:bose-einstein-condensate|Bose–Einstein condensate]].", he: "קררו את הגז או דחסו אותו, ו־$\\mu$ עולה. הוא לא יכול לעבור את המצב הנמוך ביותר, כי אז הייתה הנוסחה נותנת שם מספר שלילי של חלקיקים. כש־$\\mu$ מגיע קרוב מאוד אל המצב הזה מלמטה, המצבים הגבוהים יותר לא יכולים לקלוט עוד אטומים. כל השאר חייבים להיכנס למצב הנמוך ביותר, במספרים עצומים. זהו [[term:bose-einstein-condensate|עיבוי בוז–איינשטיין]]." },
        { en: "It begins when the [[term:thermal-de-broglie-wavelength|thermal wavelength]] of the atoms is about as large as the distance between them. Einstein predicted it in 1924 and 1925. The [[/thermodynamics/bose-einstein-condensation|first condensate]] of a thin gas was made in 1995, less than a millionth of a degree above absolute zero.", he: "זה מתחיל כש[[term:thermal-de-broglie-wavelength|אורך הגל התרמי]] של האטומים גדול בערך כמו המרחק ביניהם. איינשטיין חזה את זה ב־1924 וב־1925. [[/thermodynamics/bose-einstein-condensation|העיבוי הראשון]] של גז דליל נוצר ב־1995, בטמפרטורה של פחות ממיליונית המעלה מעל האפס המוחלט." },
      ],
    },
    {
      title: { en: "A letter from Dacca", he: "מכתב מדאקה" },
      blocks: [
        { en: "On 4 June 1924 [[person:satyendra-nath-bose|Satyendra Nath Bose]], who taught at Dacca, sent a short paper to [[person:albert-einstein|Albert Einstein]]. A British journal had turned it down. It derived Planck's law by treating light as a gas of identical particles and counting how many sit in each cell. No earlier derivation had managed without a piece of the old wave theory.", he: "ב־4 ביוני 1924 שלח [[person:satyendra-nath-bose|סאטינדרה נאת בוז]], שלימד בדאקה, מאמר קצר אל [[person:albert-einstein|אלברט איינשטיין]]. כתב עת בריטי דחה אותו קודם לכן. המאמר גזר את חוק פלאנק בכך שהתייחס לאור כאל גז של חלקיקים זהים, וספר כמה מהם יושבים בכל תא. אף גזירה קודמת לא הסתדרה בלי חלק מתורת הגלים הישנה." },
        { en: "Einstein answered with a postcard, translated the paper into German himself and had it printed. Within days he applied the same count to atoms. The name *boson* was coined later by [[person:paul-dirac|Paul Dirac]]. The page on [[/thermodynamics/bose-and-fermi-statistics|Bose and Fermi statistics]] goes through the counting step by step.", he: "איינשטיין ענה בגלויה, תרגם בעצמו את המאמר לגרמנית ודאג להדפסתו. בתוך ימים החיל את אותה ספירה על אטומים. את השם *בוזון* טבע אחר כך [[person:paul-dirac|פול דיראק]]. העמוד על [[/thermodynamics/bose-and-fermi-statistics|סטטיסטיקת בוז ופרמי]] עובר על הספירה צעד אחר צעד." },
        { en: "Which particles are bosons is decided by their spin. A whole number, 0, 1 or 2 in units of $\\hbar$, makes a boson. A half, or one and a half, makes a fermion, and fermions follow the [[term:fermi-dirac-distribution|Fermi–Dirac distribution]]. For an atom the total counts, so helium-4 is a boson, although all its parts are fermions.", he: "הספין של חלקיק קובע אם הוא בוזון. מספר שלם, 0, 1 או 2 ביחידות של $\\hbar$, עושה אותו בוזון. חצי, או אחד וחצי, עושה אותו פרמיון, ופרמיונים מצייתים ל[[term:fermi-dirac-distribution|התפלגות פרמי–דיראק]]. באטום קובע הסכום, ולכן הליום־4 הוא בוזון, אף שכל חלקיו פרמיונים." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\langle n\\rangle = \\frac{1}{e^{(\\varepsilon-\\mu)/k_BT} - 1}",
      text: { en: "The mean number of bosons in one state of energy ε. The chemical potential μ lies below every state.", he: "המספר הממוצע של בוזונים במצב אחד בעל אנרגיה ε. הפוטנציאל הכימי μ נמצא מתחת לכל המצבים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "bose-and-fermi-statistics" },
    },
    {
      tex: "\\langle n\\rangle = \\frac{1}{e^{h\\nu/k_BT} - 1}",
      text: { en: "The case of photons in a wave of frequency ν, where μ = 0.", he: "המקרה של פוטונים בגל בתדירות ν, שבו ⁦μ = 0⁩." },
      topic: BLACK_BODY,
    },
    {
      tex: "(\\Delta n)^2 = \\langle n\\rangle\\left(\\langle n\\rangle + 1\\right)",
      text: { en: "The mean square fluctuation of the number in one state.", he: "ממוצע הריבוע של התנודה במספר החלקיקים במצב אחד." },
    },
  ],
  table: {
    title: { en: "Photons in one wave", he: "פוטונים בגל אחד" },
    intro: { en: "The mean number from the formula with μ = 0.", he: "המספר הממוצע לפי הנוסחה, עם ⁦μ = 0⁩." },
    header: [{ en: "Wave", he: "גל" }, { en: "Temperature", he: "טמפרטורה" }, { en: "hν ÷ k_BT", he: "⁦hν ÷ k_BT⁩" }, { en: "Mean number of photons", he: "מספר ממוצע של פוטונים" }],
    rows: [
      [{ en: "Green light, 0.5 µm", he: "אור ירוק, ⁦0.5 µm⁩" }, { en: "5772 K, surface of the Sun", he: "⁦5772 K⁩, פני השמש" }, { en: "4.99", he: "4.99" }, { en: "0.0069", he: "0.0069" }],
      [{ en: "Infrared, 10 µm", he: "תת־אדום, ⁦10 µm⁩" }, { en: "500 K, hot oven", he: "⁦500 K⁩, תנור חם" }, { en: "2.88", he: "2.88" }, { en: "0.060", he: "0.060" }],
      [{ en: "Infrared, 10 µm", he: "תת־אדום, ⁦10 µm⁩" }, { en: "300 K, room", he: "⁦300 K⁩, חדר" }, { en: "4.80", he: "4.80" }, { en: "0.0083", he: "0.0083" }],
      [{ en: "Cosmic background, 1.87 mm", he: "קרינת הרקע הקוסמית, ⁦1.87 mm⁩" }, { en: "2.725 K, space", he: "⁦2.725 K⁩, החלל" }, { en: "2.82", he: "2.82" }, { en: "0.063", he: "0.063" }],
      [{ en: "Microwave, 12.2 cm", he: "מיקרוגל, ⁦12.2 cm⁩" }, { en: "300 K, room", he: "⁦300 K⁩, חדר" }, { en: "0.00039", he: "0.00039" }, { en: "2540", he: "2540" }],
    ],
  },
  timeline: [
    { year: "1900", title: { en: "Planck's formula", he: "הנוסחה של פלאנק" }, text: { en: "[[person:max-planck|Max Planck]] finds the law of heat radiation. The Bose–Einstein factor is hidden in it.", he: "[[person:max-planck|מקס פלאנק]] מוצא את החוק של קרינת החום. הגורם של בוז–איינשטיין חבוי בתוכו." } },
    { year: "1924", title: { en: "Bose counts photons", he: "בוז סופר פוטונים" }, text: { en: "[[person:satyendra-nath-bose|Bose]] derives Planck's law from the counting of identical particles. In July [[person:albert-einstein|Einstein]] extends it to a gas of atoms.", he: "[[person:satyendra-nath-bose|בוז]] גוזר את חוק פלאנק מספירה של חלקיקים זהים. ביולי מרחיב אותה [[person:albert-einstein|איינשטיין]] לגז של אטומים." } },
    { year: "1925", title: { en: "A strange prediction", he: "תחזית מוזרה" }, text: { en: "Einstein finds that a cold enough gas must drop part of its atoms into the lowest state.", he: "איינשטיין מוצא שגז קר מספיק חייב להפיל חלק מהאטומים שלו למצב הנמוך ביותר." } },
    { year: "1945", title: { en: "The name", he: "השם" }, text: { en: "[[person:paul-dirac|Dirac]] uses the word boson in a lecture in December.", he: "[[person:paul-dirac|דיראק]] משתמש במילה בוזון בהרצאה בדצמבר." } },
    { year: "1995", title: { en: "The condensate", he: "העיבוי" }, text: { en: "The first [[term:bose-einstein-condensate|Bose–Einstein condensate]] is made in a thin gas of cold atoms.", he: "[[term:bose-einstein-condensate|עיבוי בוז–איינשטיין]] הראשון נוצר בגז דליל של אטומים קרים." } },
    { year: "2007", title: { en: "Side by side", he: "זה לצד זה" }, text: { en: "One apparatus shows that helium-4 atoms bunch and helium-3 atoms keep apart.", he: "מכשיר אחד מראה שאטומי הליום־4 מתקבצים ושאטומי הליום־3 שומרים מרחק." } },
  ],
  questions: [
    { question: { en: "Do bosons attract each other?", he: "האם בוזונים מושכים זה את זה?" }, answer: { en: "Not because of this law. It holds for particles that exert no force at all. They are found together more often because there are fewer distinct arrangements in which they are apart.", he: "לא בגלל החוק הזה. הוא נכון לחלקיקים שלא מפעילים שום כוח. הם נמצאים יחד לעיתים קרובות יותר כי יש פחות סידורים שונים שבהם הם נפרדים." } },
    { question: { en: "What does the −1 do?", he: "מה עושה ה־⁦−1⁩?" }, answer: { en: "It matters only where a state is well filled. At an energy 5 $k_BT$ above $\\mu$ it changes the mean by less than 1%. At 0.1 $k_BT$ the mean is 9.5 instead of 0.9.", he: "הוא חשוב רק כשהמצב מאוכלס היטב. באנרגיה של 5 $k_BT$ מעל $\\mu$ הוא משנה את הממוצע בפחות מ־1%. ב־0.1 $k_BT$ הממוצע הוא 9.5 במקום 0.9." } },
    { question: { en: "Does a laser obey it?", he: "האם לייזר מציית לה?" }, answer: { en: "No. The distribution describes light in balance with walls of one temperature. A laser is pumped from outside, and its photon numbers are close to those of independent particles.", he: "לא. ההתפלגות מתארת אור בשיווי משקל עם קירות בטמפרטורה אחת. לייזר נשאב מבחוץ, ומספרי הפוטונים שלו קרובים לאלה של חלקיקים בלתי תלויים." } },
    { question: { en: "How many photons are in empty space?", he: "כמה פוטונים יש בחלל הריק?" }, answer: { en: "The [[term:cosmic-microwave-background|cosmic microwave background]] fills it with 411 photons in every cubic centimetre. The number follows from this distribution and one temperature, 2.7255 K.", he: "[[term:cosmic-microwave-background|קרינת הרקע הקוסמית]] ממלאת אותו ב־411 פוטונים בכל סנטימטר מעוקב. המספר נובע מההתפלגות הזאת ומטמפרטורה אחת, ⁦2.7255 K⁩." } },
  ],
  related: ["fermi-dirac-distribution", "bose-einstein-condensate", "planck-radiation-law", "photon", "chemical-potential", "grand-canonical-ensemble", "boltzmann-distribution", "superfluidity"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_statistics", label: { en: "Bose–Einstein statistics", he: "סטטיסטיקת בוז–איינשטיין" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/abs/cond-mat/0612278", label: { en: "T. Jeltes and others, Comparison of the Hanbury Brown–Twiss effect for bosons and fermions (2007)", he: "ט׳ ילטס ואחרים, השוואה של אפקט הנברי בראון–טוויס לבוזונים ולפרמיונים (2007)" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Satyendra_Nath_Bose", label: { en: "Satyendra Nath Bose", he: "סאטינדרה נאת בוז" }, publisher: "Wikipedia" },
  ],
};
