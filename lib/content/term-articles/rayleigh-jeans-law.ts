import type { TermArticle } from "./types";

const BBR = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;

export const rayleighJeansLaw: TermArticle = {
  seo: {
    title: {
      en: "Rayleigh–Jeans Law: Formula, Derivation and Limits",
      he: "חוק ריילי–ג׳ינס: נוסחה, גזירה וגבולות",
    },
    description: {
      en: "The classical formula for thermal radiation: where the Rayleigh–Jeans law works, how modes and equipartition give it, and why it fails at short waves.",
      he: "הנוסחה הקלאסית לקרינה תרמית: היכן חוק ריילי–ג׳ינס עובד, איך אופנים וחלוקה שווה נותנים אותו, ומדוע הוא נכשל בגלים קצרים.",
    },
  },
  definition: [
    {
      en: "The Rayleigh–Jeans law is the formula classical physics gives for the radiation of a hot body: the energy at each frequency is proportional to the temperature and to the square of the [[term:frequency|frequency]]. It agrees with measurement at long wavelengths and fails completely at short ones, where it predicts unlimited energy.",
      he: "חוק ריילי–ג׳ינס הוא הנוסחה שהפיזיקה הקלאסית נותנת לקרינה של גוף חם: האנרגיה בכל תדירות יחסית לטמפרטורה ולריבוע ה[[term:frequency|תדירות]]. הוא מסכים עם המדידה באורכי גל ארוכים ונכשל לחלוטין בקצרים, שם הוא חוזה אנרגיה בלתי מוגבלת.",
    },
    {
      en: "Inside a cavity at temperature $T$, the energy per unit volume and unit frequency is $u(\\nu, T) = 8\\pi\\nu^2 k_{\\mathrm B}T/c^3$. For the radiance of a surface, per unit wavelength, it reads $B_\\lambda = 2ck_{\\mathrm B}T/\\lambda^4$. It contains no Planck constant: it is what physics knew before the quantum.",
      he: "בתוך חלל בטמפרטורה $T$, האנרגיה ליחידת נפח וליחידת תדירות היא $u(\\nu, T) = 8\\pi\\nu^2 k_{\\mathrm B}T/c^3$. לקרינות של משטח, ליחידת אורך גל, הוא נכתב $B_\\lambda = 2ck_{\\mathrm B}T/\\lambda^4$. אין בו קבוע פלאנק: זה מה שהפיזיקה ידעה לפני הקוונט.",
    },
    {
      en: "It is built from two classical ingredients. The first is counting the [[term:standing-wave|standing waves]] that fit in a box. The second is the [[term:equipartition-theorem|equipartition theorem]], which gives each of them the same average energy $k_{\\mathrm B}T$, where $k_{\\mathrm B}$ is the [[term:boltzmann-constant|Boltzmann constant]].",
      he: "הוא בנוי משני מרכיבים קלאסיים. הראשון הוא ספירת ה[[term:standing-wave|גלים העומדים]] שנכנסים לקופסה. השני הוא [[term:equipartition-theorem|משפט החלוקה השווה]], שנותן לכל אחד מהם את אותה אנרגיה ממוצעת $k_{\\mathrm B}T$, כאשר $k_{\\mathrm B}$ הוא [[term:boltzmann-constant|קבוע בולצמן]].",
    },
    {
      scene: "ModeEnergyScene",
      caption: {
        en: "The two ingredients: kT for every mode, and ever more modes. Above, the classical energy per mode stays flat at kT. Below, it is multiplied by the number of modes, which grows as ν², and the classical curve rises off the graph. Planck's curves, shown alongside, peak and fall.",
        he: "שני המרכיבים: ⁦kT⁩ לכל אופן, ועוד ועוד אופנים. למעלה, האנרגיה הקלאסית לאופן נשארת שטוחה על ⁦kT⁩. למטה, היא מוכפלת במספר האופנים, שגדל כמו ⁦ν²⁩, והעקומה הקלאסית מטפסת אל מחוץ לגרף. העקומות של פלאנק, המוצגות לצידה, מגיעות לשיא ויורדות.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Counting the modes", he: "ספירת האופנים" },
      blocks: [
        {
          en: "Light in a closed box with conducting walls can only vibrate in patterns that fit: standing waves, like the vibrations of a drumskin, but in three dimensions. Each pattern is a mode. Short waves can be fitted in far more ways than long ones. In a cube of side $L$, the modes are labelled by three whole numbers, one for each direction, and the number of modes up to a frequency $\\nu$ is the number of points with whole-number coordinates inside one-eighth of a sphere of radius $2L\\nu/c$.",
          he: "אור בקופסה סגורה עם דפנות מוליכות יכול לרטוט רק בתבניות שנכנסות בה: גלים עומדים, כמו התנודות של עור תוף, אבל בשלושה ממדים. כל תבנית היא אופן. גלים קצרים נכנסים בהרבה יותר דרכים מגלים ארוכים. בקובייה בצלע $L$, האופנים מסומנים בשלושה מספרים שלמים, אחד לכל כיוון, ומספר האופנים עד תדירות $\\nu$ הוא מספר הנקודות בעלות קואורדינטות שלמות בתוך שמינית של כדור ברדיוס $2L\\nu/c$.",
        },
        {
          en: "That number grows as the volume of the sphere, $\\nu^3$. Counting two polarisations for each pattern, the number of modes per unit volume between $\\nu$ and $\\nu + d\\nu$ is $8\\pi\\nu^2/c^3\\,d\\nu$, whatever the shape of the box once it is large compared with the wavelength. At 500 THz, green light, a single cubic centimetre holds about $2 \\times 10^{11}$ modes in every terahertz of frequency.",
          he: "המספר הזה גדל כמו נפח הכדור, $\\nu^3$. כשסופרים שני קיטובים לכל תבנית, מספר האופנים ליחידת נפח בין $\\nu$ ל־$\\nu + d\\nu$ הוא $8\\pi\\nu^2/c^3\\,d\\nu$, מה שלא תהיה צורת הקופסה ברגע שהיא גדולה לעומת אורך הגל. ב־⁦500 THz⁩, אור ירוק, סנטימטר מעוקב יחיד מחזיק כ־$2 \\times 10^{11}$ אופנים בכל טרה־הרץ של תדירות.",
        },
        {
          heading: { en: "Giving each mode kT", he: "לתת לכל אופן ⁦kT⁩" },
        },
        {
          en: "Each mode behaves like an oscillator, a mass on a spring with its own frequency. Classical statistical mechanics says that in equilibrium every such oscillator has on average $k_{\\mathrm B}T/2$ of kinetic energy and $k_{\\mathrm B}T/2$ of potential energy, $k_{\\mathrm B}T$ in all, whatever its frequency. Multiplying the number of modes by $k_{\\mathrm B}T$ gives the law.",
          he: "כל אופן מתנהג כמו מתנד, מסה על קפיץ עם תדירות משלה. המכניקה הסטטיסטית הקלאסית אומרת שבשיווי משקל לכל מתנד כזה יש בממוצע $k_{\\mathrm B}T/2$ של אנרגיה קינטית ו־$k_{\\mathrm B}T/2$ של אנרגיה פוטנציאלית, $k_{\\mathrm B}T$ בסך הכול, מה שלא תהיה התדירות שלו. הכפלת מספר האופנים ב־$k_{\\mathrm B}T$ נותנת את החוק.",
        },
      ],
    },
    {
      title: { en: "Where it works and where it fails", he: "היכן הוא עובד והיכן הוא נכשל" },
      blocks: [
        {
          en: "The law is the long-wavelength limit of [[term:planck-radiation-law|Planck's radiation law]]. It holds when the energy of one quantum, $h\\nu$, is much smaller than $k_{\\mathrm B}T$. At room temperature the two are equal at about $6 \\times 10^{12}$ Hz, a wavelength near 48 µm. Well beyond that, in the far infrared, microwaves and radio, the law is excellent. At 100 µm and 300 K it is 28% too high; at 1 mm, about 2%.",
          he: "החוק הוא הגבול של אורכי גל ארוכים של [[term:planck-radiation-law|חוק הקרינה של פלאנק]]. הוא תקף כשהאנרגיה של קוונט אחד, $h\\nu$, קטנה בהרבה מ־$k_{\\mathrm B}T$. בטמפרטורת החדר השתיים שוות בכ־$6 \\times 10^{12}$ Hz, אורך גל ליד ⁦48 µm⁩. הרבה מעבר לכך, בתת־אדום הרחוק, במיקרוגל וברדיו, החוק מצוין. ב־⁦100 µm⁩ וב־⁦300 K⁩ הוא גבוה מדי ב־28%; ב־⁦1 mm⁩, בכ־2%.",
        },
        {
          en: "Radio astronomers use it every day. Since intensity is proportional to temperature in this range, they quote the brightness of a source as a *brightness temperature*: the temperature of a black body that would be as bright at that frequency.",
          he: "אסטרונומי רדיו משתמשים בו כל יום. מכיוון שבתחום הזה העוצמה יחסית לטמפרטורה, הם מצטטים את הבהירות של מקור כ*טמפרטורת בהירות*: הטמפרטורה של גוף שחור שהיה בהיר באותה מידה בתדירות הזאת.",
        },
        {
          scene: "PlanckSpectrumScene",
          caption: {
            en: "The Rayleigh–Jeans law against Planck's law on a logarithmic axis. The two curves coincide at long wavelengths. Towards short wavelengths the classical curve keeps climbing while Planck's turns over; point at any wavelength to read how many times too high the classical value is.",
            he: "חוק ריילי–ג׳ינס מול חוק פלאנק בציר לוגריתמי. שתי העקומות מתלכדות באורכי גל ארוכים. לעבר אורכי גל קצרים העקומה הקלאסית ממשיכה לטפס בעוד של פלאנק מתהפכת; הצביעו על כל אורך גל כדי לקרוא פי כמה הערך הקלאסי גבוה מדי.",
          },
        },
        {
          en: "At short wavelengths the law fails without limit. Its energy grows as $\\nu^2$ forever, so the total energy in any cavity at any temperature is infinite, the [[term:ultraviolet-catastrophe|ultraviolet catastrophe]]. Since both ingredients are sound classical physics, the failure meant that classical physics itself had to change. Planck's answer was that a mode's energy changes only in steps of $h\\nu$, which starves the high-frequency modes. The comparison is worked through on the topic page [[/quantum/black-body-radiation|black-body radiation]].",
          he: "באורכי גל קצרים החוק נכשל בלי גבול. האנרגיה שלו גדלה כמו $\\nu^2$ לנצח, ולכן האנרגיה הכוללת בכל חלל בכל טמפרטורה אינסופית, [[term:ultraviolet-catastrophe|הקטסטרופה העל־סגולה]]. מכיוון ששני המרכיבים הם פיזיקה קלאסית תקינה, הכישלון פירושו שהפיזיקה הקלאסית עצמה הייתה צריכה להשתנות. התשובה של פלאנק הייתה שהאנרגיה של אופן משתנה רק בצעדים של $h\\nu$, מה שמרעיב את האופנים בתדירות גבוהה. ההשוואה מפורטת בפרק [[/quantum/black-body-radiation|קרינת גוף שחור]].",
        },
      ],
    },
    {
      title: { en: "Who found it", he: "מי מצא אותו" },
      blocks: [
        {
          en: "[[person:john-william-strutt-rayleigh|Lord Rayleigh]] published the $\\nu^2 T$ dependence in June 1900 in a two-page note in the *Philosophical Magazine*. He knew it could not hold at short wavelengths and multiplied it by an exponential factor to make it fall off. He returned to the problem in 1905, and [[person:james-jeans|James Jeans]] pointed out that Rayleigh's mode count was eight times too large. The corrected law carries both their names.",
          he: "[[person:john-william-strutt-rayleigh|לורד ריילי]] פרסם את התלות $\\nu^2 T$ ביוני 1900 ברשימה בת שני עמודים ב־*Philosophical Magazine*. הוא ידע שהיא אינה יכולה להחזיק באורכי גל קצרים והכפיל אותה בגורם מעריכי כדי שתרד. הוא חזר לבעיה ב־1905, ו[[person:james-jeans|ג׳יימס ג׳ינס]] הצביע על כך שספירת האופנים של ריילי הייתה גדולה פי שמונה. החוק המתוקן נושא את שני שמותיהם.",
        },
        {
          en: "In the same year [[person:albert-einstein|Albert Einstein]] derived the law independently and stressed that classical physics leads to it unavoidably. Jeans for some years tried to save classical physics by arguing that the radiation in a real cavity never reaches equilibrium; he accepted the quantum only around 1913. Planck's own formula of 1900 did not grow out of this law: he was fitting the Berlin measurements of [[person:otto-lummer|Lummer]], Pringsheim, Rubens and Kurlbaum.",
          he: "באותה שנה גזר [[person:albert-einstein|אלברט איינשטיין]] את החוק באופן עצמאי והדגיש שהפיזיקה הקלאסית מובילה אליו בהכרח. ג׳ינס ניסה במשך כמה שנים להציל את הפיזיקה הקלאסית בטענה שהקרינה בחלל אמיתי לעולם אינה מגיעה לשיווי משקל; הוא קיבל את הקוונט רק בסביבות 1913. הנוסחה של פלאנק עצמו מ־1900 לא צמחה מהחוק הזה: הוא התאים את המדידות בברלין של [[person:otto-lummer|לומר]], פרינגסהיים, רובנס וקורלבאום.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "u(\\nu,T) = \\frac{8\\pi\\nu^2}{c^3}\\,k_{\\mathrm B}T",
      text: {
        en: "The Rayleigh–Jeans law for the energy density inside a cavity, per unit frequency: number of modes times kT.",
        he: "חוק ריילי–ג׳ינס לצפיפות האנרגיה בתוך חלל, ליחידת תדירות: מספר האופנים כפול ⁦kT⁩.",
      },
      topic: BBR,
    },
    {
      tex: "B_\\lambda^{\\mathrm{RJ}}(T) = \\frac{2ck_{\\mathrm B}T}{\\lambda^4}",
      text: {
        en: "The same law as the radiance of a surface per unit wavelength. It rises as 1/λ⁴ at short wavelengths, without limit.",
        he: "אותו חוק כקרינות של משטח ליחידת אורך גל. הוא עולה כמו ⁦1/λ⁴⁩ באורכי גל קצרים, בלי גבול.",
      },
      topic: BBR,
    },
    {
      tex: "g(\\nu)\\,d\\nu = \\frac{8\\pi\\nu^2}{c^3}\\,d\\nu",
      text: {
        en: "The number of standing-wave modes per unit volume between ν and ν + dν, both polarisations counted. Jeans corrected Rayleigh's factor of eight in this count.",
        he: "מספר אופני הגלים העומדים ליחידת נפח בין ⁦ν⁩ ל־⁦ν + dν⁩, כששני הקיטובים נספרים. ג׳ינס תיקן את גורם השמונה של ריילי בספירה הזאת.",
      },
      topic: BBR,
    },
    {
      tex: "\\frac{B^{\\mathrm{RJ}}}{B^{\\mathrm{Planck}}} = \\frac{e^{x}-1}{x},\\qquad x = \\frac{h\\nu}{k_{\\mathrm B}T}",
      text: {
        en: "How far the classical law overshoots. It is close to 1 for x ≪ 1 and grows exponentially for x ≫ 1.",
        he: "עד כמה החוק הקלאסי חורג. הוא קרוב ל־1 עבור ⁦x ≪ 1⁩ וגדל מעריכית עבור ⁦x ≫ 1⁩.",
      },
      topic: BBR,
    },
  ],
  table: {
    title: { en: "How good is the Rayleigh–Jeans law?", he: "עד כמה טוב חוק ריילי–ג׳ינס?" },
    intro: {
      en: "The ratio of the Rayleigh–Jeans value to Planck's law at several wavelengths, for a body at room temperature (300 K) and at the Sun's surface temperature (5772 K). Computed from the formulas.",
      he: "היחס בין ערך ריילי–ג׳ינס לחוק פלאנק בכמה אורכי גל, לגוף בטמפרטורת החדר ⁦(300 K)⁩ ובטמפרטורת פני השמש ⁦(5772 K)⁩. מחושב מהנוסחאות.",
    },
    header: [
      { en: "Wavelength", he: "אורך גל" },
      { en: "Ratio at 300 K", he: "יחס ב־⁦300 K⁩" },
      { en: "Ratio at 5772 K", he: "יחס ב־⁦5772 K⁩" },
    ],
    rows: [
      ["1 mm", "1.02", "1.001"],
      ["100 µm", "1.28", "1.01"],
      ["10 µm", "25", "1.14"],
      ["1 µm", "1.4 × 10¹⁹", "4.5"],
      ["500 nm", "4.7 × 10³⁹", "29"],
      ["300 nm", "1.7 × 10⁶⁷", "490"],
      ["100 nm", "4 × 10²⁰⁵", "2.7 × 10⁹"],
    ],
  },
  timeline: [
    {
      year: "1900",
      title: { en: "Rayleigh's note", he: "הרשימה של ריילי" },
      text: {
        en: "In June [[person:john-william-strutt-rayleigh|Lord Rayleigh]] applies equipartition to the modes of radiation and obtains energy proportional to ν²T, damped by hand at high frequency.",
        he: "ביוני [[person:john-william-strutt-rayleigh|לורד ריילי]] מחיל חלוקה שווה על אופני הקרינה ומקבל אנרגיה יחסית ל־⁦ν²T⁩, מרוסנת ידנית בתדירות גבוהה.",
      },
    },
    {
      year: "1900",
      title: { en: "The long-wavelength data", he: "הנתונים באורכי גל ארוכים" },
      text: {
        en: "Heinrich Rubens and Ferdinand Kurlbaum measure cavity radiation at 51 µm and find it proportional to the temperature, as the classical law says.",
        he: "היינריך רובנס ופרדיננד קורלבאום מודדים קרינת חלל ב־⁦51 µm⁩ ומוצאים שהיא יחסית לטמפרטורה, כפי שהחוק הקלאסי אומר.",
      },
    },
    {
      year: "1905",
      title: { en: "Jeans corrects the count", he: "ג׳ינס מתקן את הספירה" },
      text: {
        en: "[[person:james-jeans|James Jeans]] finds that Rayleigh's number of modes was eight times too large, completing the law.",
        he: "[[person:james-jeans|ג׳יימס ג׳ינס]] מוצא שמספר האופנים של ריילי היה גדול פי שמונה, ומשלים את החוק.",
      },
    },
    {
      year: "1905",
      title: { en: "Einstein: classical physics cannot do better", he: "איינשטיין: הפיזיקה הקלאסית אינה יכולה לעשות טוב יותר" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] derives the same law independently and shows that classical physics leads to it unavoidably.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] גוזר את אותו חוק באופן עצמאי ומראה שהפיזיקה הקלאסית מובילה אליו בהכרח.",
      },
    },
    {
      year: "1911",
      title: { en: "The catastrophe is named", he: "הקטסטרופה מקבלת שם" },
      text: {
        en: "Paul Ehrenfest calls the law's failure at short wavelengths the Rayleigh–Jeans catastrophe in the ultraviolet.",
        he: "פאול ארנפסט קורא לכישלון החוק באורכי גל קצרים קטסטרופת ריילי–ג׳ינס בעל־סגול.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Rayleigh–Jeans law used for?", he: "לשם מה משתמשים בחוק ריילי–ג׳ינס?" },
      answer: {
        en: "For thermal radiation at long wavelengths, where it is accurate and simpler than Planck's law: microwaves and radio. Radio astronomers use it to express brightness as a temperature.",
        he: "לקרינה תרמית באורכי גל ארוכים, שם הוא מדויק ופשוט יותר מחוק פלאנק: מיקרוגל ורדיו. אסטרונומי רדיו משתמשים בו כדי לבטא בהירות כטמפרטורה.",
      },
    },
    {
      question: { en: "Why does the Rayleigh–Jeans law fail?", he: "מדוע חוק ריילי–ג׳ינס נכשל?" },
      answer: {
        en: "Because it gives every mode the same energy kT, including the endless number of high-frequency modes. In reality energy comes in steps hν, and modes with hν much larger than kT hold almost nothing.",
        he: "כי הוא נותן לכל אופן את אותה אנרגיה ⁦kT⁩, כולל המספר האינסופי של אופנים בתדירות גבוהה. במציאות אנרגיה באה בצעדים ⁦hν⁩, ואופנים עם ⁦hν⁩ גדול בהרבה מ־⁦kT⁩ מחזיקים כמעט כלום.",
      },
    },
    {
      question: { en: "What is the difference between the Rayleigh–Jeans law and Planck's law?", he: "מה ההבדל בין חוק ריילי–ג׳ינס לחוק פלאנק?" },
      answer: {
        en: "Only the average energy per mode: kT in the classical law, hν/(e^(hν/kT) − 1) in Planck's. They agree when hν is much smaller than kT and part completely when it is larger.",
        he: "רק האנרגיה הממוצעת לאופן: ⁦kT⁩ בחוק הקלאסי, ⁦hν/(e^(hν/kT) − 1)⁩ בחוק של פלאנק. הם מסכימים כש־⁦hν⁩ קטן בהרבה מ־⁦kT⁩ ונפרדים לגמרי כשהוא גדול ממנו.",
      },
    },
    {
      question: { en: "Does the Rayleigh–Jeans law contain the Planck constant?", he: "האם חוק ריילי–ג׳ינס מכיל את קבוע פלאנק?" },
      answer: {
        en: "No. It contains only the speed of light, the Boltzmann constant, the temperature and the frequency. That is why it could be derived before the quantum, and why it fails where the quantum matters.",
        he: "לא. הוא מכיל רק את מהירות האור, את קבוע בולצמן, את הטמפרטורה ואת התדירות. לכן אפשר היה לגזור אותו לפני הקוונט, ולכן הוא נכשל היכן שהקוונט חשוב.",
      },
    },
  ],
  related: [
    "ultraviolet-catastrophe",
    "planck-radiation-law",
    "equipartition-theorem",
    "black-body",
    "standing-wave",
    "boltzmann-constant",
    "wien-displacement-law",
    "planck-constant",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786440009463878",
      label: { en: "Rayleigh (1900), Remarks upon the law of complete radiation", he: "ריילי (1900), הערות על חוק הקרינה השלמה" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation",
      label: { en: "Blackbody radiation, with the classical prediction", he: "קרינת גוף שחור, עם התחזית הקלאסית" },
      publisher: "OpenStax",
    },
    {
      url: "https://einsteinpapers.press.princeton.edu/vol3-doc/22",
      label: { en: "Einstein's collected papers: editorial note on the Rayleigh–Jeans law", he: "כתבי איינשטיין: הערת העורכים על חוק ריילי–ג׳ינס" },
      publisher: "Princeton University Press",
    },
    {
      url: "https://arxiv.org/abs/2402.03405",
      label: { en: "Bomark and Renstrøm, The ultraviolet myth: the order of events in 1900–1911", he: "בומרק ורנסטרום, המיתוס העל־סגול: סדר האירועים ב־1900–1911" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rayleigh%E2%80%93Jeans_law",
      label: { en: "Rayleigh–Jeans law, with its history", he: "חוק ריילי–ג׳ינס, עם ההיסטוריה שלו" },
      publisher: "Wikipedia",
    },
  ],
};
