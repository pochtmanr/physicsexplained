import type { TermArticle } from "./types";

export const volt: TermArticle = {
  seo: {
    title: { en: "Volt (V): What One Volt Is, with Everyday Examples", he: "וולט (V): מהו וולט אחד, עם דוגמאות מהיום־יום" },
    description: {
      en: "The volt is the SI unit of voltage: one joule for each coulomb of charge. What it means, how it was fixed, and voltages from nerves to power lines.",
      he: "הוולט הוא יחידת המתח במערכת SI: ג׳אול אחד לכל קולון של מטען. מה זה אומר, איך נקבעה היחידה, ומתחים מתאי עצב ועד קווי מתח גבוה.",
    },
  },
  definition: [
    {
      en: "The volt, symbol V, is the unit of voltage, which is a difference of [[term:electric-potential-term|electric potential]]. There is one volt between two points if each [[term:coulomb-unit|coulomb]] of charge that goes from one to the other takes up or gives out one [[term:joule|joule]] of energy.",
      he: "הוולט, שסימנו ⁦V⁩, הוא היחידה של מתח, כלומר של הפרש [[term:electric-potential-term|פוטנציאל חשמלי]]. בין שתי נקודות יש וולט אחד אם כל [[term:coulomb-unit|קולון]] של מטען שעובר מאחת לשנייה מקבל או מוסר [[term:joule|ג׳אול]] אחד של אנרגיה.",
    },
    {
      en: "So a volt is a joule per coulomb. A 1.5 V cell gives 1.5 joules to every coulomb that passes through it, and a 12 V car battery gives 12. One joule is about the energy needed to lift a mass of 1 kg by 10 cm.",
      he: "וולט הוא אם כן ג׳אול לקולון. סוללה של ⁦1.5 V⁩ נותנת 1.5 ג׳אול לכל קולון שעובר בה, ומצבר של מכונית, ⁦12 V⁩, נותן 12. ג׳אול אחד הוא בערך האנרגיה שצריך כדי להרים מסה של ⁦1 kg⁩ בגובה ⁦10 cm⁩.",
    },
    {
      scene: "VoltEnergyScene",
      caption: {
        en: "The voltage is the energy each coulomb carries. Choose a source and let some charge flow. The energy is the voltage times the charge, and the figure uses it to lift a mass of 1 kg. On the graph the voltage is the slope: eight times the volts, a line eight times as steep.",
        he: "המתח הוא האנרגיה שנושא כל קולון. בחרו מקור ותנו למטען לזרום. האנרגיה היא המתח כפול המטען, והאיור משתמש בה כדי להרים מסה של ⁦1 kg⁩. בגרף המתח הוא השיפוע: מתח גדול פי שמונה, קו תלול פי שמונה.",
      },
    },
    {
      en: "The unit is named after [[person:alessandro-volta|Alessandro Volta]], who built the first battery. The name of the unit is written with a small letter and its symbol with a capital: 5 volts, 5 V.",
      he: "היחידה קרויה על שם [[person:alessandro-volta|אלסנדרו וולטה]], שבנה את הסוללה הראשונה. באנגלית כותבים את שם היחידה באות קטנה, volt, ואת הסימן באות גדולה: ⁦5 V⁩.",
    },
  ],
  sections: [
    {
      title: { en: "What is the difference between volts, amperes and watts?", he: "מה ההבדל בין וולט, אמפר וואט?" },
      blocks: [
        {
          en: "The volt tells how much energy each coulomb carries. The [[term:ampere-unit|ampere]] tells how many coulombs pass each second. Multiply them and you have joules per second, which are watts, the unit of [[term:power|power]].",
          he: "הוולט אומר כמה אנרגיה נושא כל קולון. ה[[term:ampere-unit|אמפר]] אומר כמה קולונים עוברים בכל שנייה. כפלו אותם ותקבלו ג׳אולים לשנייה, כלומר ואטים, היחידה של [[term:power|הספק]].",
        },
        {
          en: "A phone that charges at 5 V and 2 A takes 10 watts. A kettle of 2,300 watts on 230 V takes 10 A. The spark from a door handle needs hundreds of volts at least, yet so little charge passes that its energy is tiny.",
          he: "טלפון שנטען ב־⁦5 V⁩ וב־⁦2 A⁩ צורך 10 ואט. קומקום של 2,300 ואט במתח ⁦230 V⁩ צורך ⁦10 A⁩. ניצוץ מידית של דלת דורש מאות וולטים לפחות, אבל עובר בו כל כך מעט מטען שהאנרגיה שלו זעירה.",
        },
        {
          en: "Voltage alone therefore does not say how much energy a source holds. A car battery and a small motorcycle battery both have 12 V. The car battery can move far more charge at that voltage, so it stores more.",
          he: "לכן המתח לבדו לא אומר כמה אנרגיה יש במקור. למצבר של מכונית ולמצבר קטן של אופנוע יש ⁦12 V⁩. המצבר של המכונית יכול להעביר הרבה יותר מטען במתח הזה, ולכן הוא אוגר יותר.",
        },
      ],
    },
    {
      title: { en: "How many volts are dangerous?", he: "כמה וולטים מסוכנים?" },
      blocks: [
        {
          en: "There is no single number. What harms the body is the current through it, how long it lasts and the way it takes. The voltage drives that current. The [[term:resistance|resistance]] of the body holds it back: it can be as high as 100,000 ohms when the skin is dry and fall to about 1,000 ohms when the skin is wet or broken. The mains is dangerous in every country.",
          he: "אין מספר אחד. מה שפוגע בגוף הוא הזרם שעובר בו, משך הזמן והמסלול שלו. המתח מניע את הזרם. [[term:resistance|ההתנגדות]] של הגוף בולמת אותו: היא יכולה להגיע ל־100,000 אוהם כשהעור יבש, ולרדת לכ־1,000 אוהם כשהעור רטוב או פצוע. רשת החשמל מסוכנת בכל מדינה.",
        },
        {
          en: "A high voltage with very little charge behind it can be harmless, as with the spark from a door handle. A power line is another matter: it can keep up its voltage while a large current flows.",
          he: "מתח גבוה שמאחוריו מעט מאוד מטען יכול להיות לא מזיק, כמו בניצוץ מידית הדלת. קו מתח גבוה הוא עניין אחר: הוא מסוגל לשמור על המתח שלו גם כשזורם זרם גדול.",
        },
      ],
    },
    {
      title: { en: "How is one volt fixed today?", he: "איך קובעים היום וולט אחד?" },
      blocks: [
        {
          en: "In the SI the volt is not a base unit. It is defined as one watt per ampere, which is the same as a joule per coulomb. Since 2019 the joule and the coulomb both rest on fixed constants of nature, the [[term:planck-constant|Planck constant]] $h$ and the [[term:elementary-charge|elementary charge]] $e$.",
          he: "במערכת ⁦SI⁩ הוולט אינו יחידת בסיס. הוא מוגדר כוואט לאמפר, וזה אותו דבר כמו ג׳אול לקולון. מאז 2019 הג׳אול והקולון נשענים שניהם על קבועי טבע שערכם נקבע, [[term:planck-constant|קבוע פלאנק]] $h$ ו[[term:elementary-charge|המטען היסודי]] $e$.",
        },
        {
          en: "In the laboratory those two constants also make volts directly. In a Josephson junction two superconductors are separated by a very thin barrier. Shine microwaves on it, and the voltage across it can only wait at certain values: whole multiples of $hf/2e$, where $f$ is the frequency of the microwaves. Frequency can be measured extremely well, and so the voltage is known extremely well.",
          he: "במעבדה שני הקבועים האלה גם יוצרים וולטים ישירות. בצומת ג׳וזפסון מחסום דק מאוד מפריד בין שני מוליכי־על. הקרינו עליו גלי מיקרו, והמתח עליו יוכל להתייצב רק בערכים מסוימים: כפולות שלמות של $hf/2e$, כש־$f$ היא התדירות של גלי המיקרו. תדירות אפשר למדוד בדיוק עצום, ולכן גם המתח ידוע בדיוק עצום.",
        },
        {
          scene: "JosephsonStepsScene",
          caption: {
            en: "A junction turns a frequency into an exact voltage. Move the current and watch the voltage wait on a step while the current goes on rising. The height of a step depends only on the frequency of the microwaves. One step is tiny, so more than a thousand junctions in a row are needed for one volt.",
            he: "הצומת הופך תדירות למתח מדויק. הזיזו את הזרם וראו איך המתח ממתין על מדרגה בזמן שהזרם ממשיך לעלות. הגובה של מדרגה תלוי רק בתדירות של גלי המיקרו. מדרגה אחת זעירה, ולכן צריך יותר מאלף צמתים בטור כדי להגיע לוולט אחד.",
          },
        },
        {
          en: "One step at $75\\ \\text{GHz}$ is only $155\\ \\mu\\text{V}$. The first practical one-volt standard, in 1985, used 1,484 junctions, each of them on a higher step. A chip for ten volts followed in 1989 with 14,184.",
          he: "מדרגה אחת ב־$75\\ \\text{GHz}$ היא רק $155\\ \\mu\\text{V}$. בתקן השימושי הראשון לוולט אחד, מ־1985, היו 1,484 צמתים, וכל אחד מהם עמד על מדרגה גבוהה יותר. ב־1989 הגיע שבב לעשרה וולטים, ובו 14,184 צמתים.",
        },
        {
          en: "The page on [[/electromagnetism/electric-potential|electric potential and voltage]] shows how voltage is worked out from the charges around.",
          he: "הנושא על [[/electromagnetism/electric-potential|פוטנציאל חשמלי ומתח]] מראה איך מחשבים מתח מתוך המטענים שבסביבה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "1\\ \\text{V} = 1\\ \\frac{\\text{J}}{\\text{C}} = 1\\ \\frac{\\text{W}}{\\text{A}} = 1\\ \\frac{\\text{kg}\\cdot\\text{m}^2}{\\text{s}^3\\cdot\\text{A}}",
      text: {
        en: "The volt in other units. The SI defines it as the watt per ampere; the joule per coulomb is the same thing, and the last form uses base units only.",
        he: "הוולט ביחידות אחרות. מערכת ⁦SI⁩ מגדירה אותו כוואט לאמפר. ג׳אול לקולון הוא אותו דבר, ובצורה האחרונה יש רק יחידות בסיס.",
      },
    },
    {
      tex: "W = Q\\,V",
      text: {
        en: "The energy $W$ in joules that a charge $Q$ takes up when it crosses a voltage $V$. For example, 4 C across 12 V is 48 J.",
        he: "האנרגיה $W$, בג׳אולים, שמקבל מטען $Q$ כשהוא עובר מתח $V$. למשל, ⁦4 C⁩ במתח של ⁦12 V⁩ הם ⁦48 J⁩.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "P = V\\,I",
      text: {
        en: "The power in watts of a current $I$ that flows across a voltage $V$.",
        he: "ההספק, בוואטים, של זרם $I$ שזורם במתח $V$.",
      },
    },
    {
      tex: "V_n = n\\,\\frac{h f}{2e} = \\frac{n f}{483\\,597.8484\\ \\text{GHz/V}}",
      text: {
        en: "The steps of a Josephson junction under microwaves of frequency $f$, with $n$ a whole number. The number in the last form is $2e/h$, exact since 2019 and cut off here after ten digits.",
        he: "המדרגות של צומת ג׳וזפסון תחת גלי מיקרו בתדירות $f$, כש־$n$ הוא מספר שלם. המספר בצורה האחרונה הוא $2e/h$. הוא מדויק מאז 2019, וכאן הוא נקטע אחרי עשר ספרות.",
      },
    },
  ],
  table: {
    title: { en: "Common voltages", he: "מתחים נפוצים" },
    intro: {
      en: "Usual values. The mains is alternating, and the number given for it is the effective value: the steady voltage that would heat a wire as much.",
      he: "ערכים רגילים. ברשת החשמל המתח מתחלף, והמספר שנותנים לו הוא הערך האפקטיבי: המתח הקבוע שהיה מחמם תיל באותה מידה.",
    },
    header: [
      { en: "Source", he: "מקור" },
      { en: "Voltage", he: "מתח" },
    ],
    rows: [
      [{ en: "Across the wall of a resting nerve cell", he: "על הדופן של תא עצב במנוחה" }, { en: "about 0.07 V", he: "כ־⁦0.07 V⁩" }],
      [{ en: "Rechargeable cell (nickel–metal hydride)", he: "סוללה נטענת (ניקל–מתכת הידריד)" }, "1.2 V"],
      [{ en: "Alkaline cell, such as an AA", he: "סוללה אלקלית, למשל ⁦AA⁩" }, "1.5 V"],
      [{ en: "USB port", he: "שקע ⁦USB⁩" }, "5 V"],
      [{ en: "Car battery", he: "מצבר של מכונית" }, "12 V"],
      [{ en: "Mains in North America", he: "רשת החשמל בצפון אמריקה" }, "120 V"],
      [{ en: "Mains in much of the world", he: "רשת החשמל בחלק גדול מהעולם" }, "230 V"],
      [{ en: "Overhead wire of many electric railways", he: "התיל העילי של מסילות חשמליות רבות" }, "25,000 V"],
      [{ en: "Changji–Guquan power line, China", he: "קו החשמל צ׳אנג־ג׳י–גוצ׳ואן, סין" }, "1,100,000 V"],
      [{ en: "Across a thundercloud, December 2014", he: "בין שני קצות ענן סערה, דצמבר 2014" }, { en: "about 1,300,000,000 V", he: "כ־⁦1,300,000,000 V⁩" }],
    ],
  },
  timeline: [
    {
      year: "1800",
      title: { en: "Volta's pile", he: "העמודה של וולטה" },
      text: {
        en: "[[person:alessandro-volta|Volta]] writes to the Royal Society from Como on 20 March about a stack of silver and zinc discs with wet card between them. It keeps up a voltage without being charged first.",
        he: "[[person:alessandro-volta|וולטה]] כותב מקומו לחברה המלכותית ב־20 במרץ על ערימה של דיסקיות כסף ואבץ עם קרטון רטוב ביניהן. היא שומרת על מתח בלי שטענו אותה קודם.",
      },
    },
    {
      year: "1861",
      title: { en: "The first proposal", he: "ההצעה הראשונה" },
      text: {
        en: "Latimer Clark and Charles Bright suggest naming electrical units after scientists. The British Association sets up a committee, which works on the units for most of the decade.",
        he: "לטימר קלארק וצ׳ארלס ברייט מציעים לקרוא ליחידות החשמל על שם מדענים. האגודה הבריטית מקימה ועדה, והיא עובדת על היחידות רוב העשור.",
      },
    },
    {
      year: "1881",
      title: { en: "The congress in Paris", he: "הקונגרס בפריז" },
      text: {
        en: "The first International Electrical Congress adopts the volt. By one count 12 different units of voltage were in use at the time.",
        he: "הקונגרס הבינלאומי הראשון לחשמל מאמץ את הוולט. לפי ספירה אחת היו אז בשימוש 12 יחידות מתח שונות.",
      },
    },
    {
      year: "1893",
      title: { en: "A volt in a glass cell", he: "וולט בתא זכוכית" },
      text: {
        en: "The volt is tied to a chemical battery, the Clark cell, whose voltage is set at 1.434 volts. Laboratories everywhere can build one and compare.",
        he: "הוולט נקשר לסוללה כימית, תא קלארק, שהמתח שלה נקבע ל־1.434 וולט. מעבדות בכל מקום יכולות לבנות תא כזה ולהשוות.",
      },
    },
    {
      year: "1948",
      title: { en: "One watt per ampere", he: "ואט אחד לאמפר" },
      text: {
        en: "The definition by power and current, drawn up in 1946, comes into force on 1 January and replaces the \"international\" volt.",
        he: "ההגדרה לפי הספק וזרם, שנוסחה ב־1946, נכנסת לתוקף ב־1 בינואר ומחליפה את הוולט ״הבינלאומי״.",
      },
    },
    {
      year: "1962",
      title: { en: "Josephson's prediction", he: "התחזית של ג׳וזפסון" },
      text: {
        en: "Brian Josephson works out how a pair of superconductors with a thin barrier should behave. From July 1972 the United States keeps its volt with such junctions.",
        he: "בריאן ג׳וזפסון מחשב איך יתנהג זוג מוליכי־על עם מחסום דק ביניהם. מיולי 1972 ארצות הברית שומרת את הוולט שלה בעזרת צמתים כאלה.",
      },
    },
    {
      year: "1985",
      title: { en: "One volt on a chip", he: "וולט אחד על שבב" },
      text: {
        en: "After a first array built together with a German laboratory in 1984, the US National Bureau of Standards makes a practical standard for a whole volt, with 1,484 junctions in a row.",
        he: "אחרי מערך ראשון שנבנה ב־1984 יחד עם מעבדה גרמנית, הלשכה הלאומית לתקנים של ארצות הברית מייצרת תקן שימושי לוולט שלם, עם 1,484 צמתים בטור.",
      },
    },
    {
      year: "2019",
      title: { en: "Fixed constants", he: "קבועים שערכם נקבע" },
      text: {
        en: "The new SI fixes the values of $h$ and $e$. The link between frequency and voltage becomes exact.",
        he: "מערכת ⁦SI⁩ החדשה קובעת את הערכים של $h$ ושל $e$. הקשר בין תדירות למתח נעשה מדויק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is a volt a unit of force or of energy?", he: "האם וולט הוא יחידה של כוח או של אנרגיה?" },
      answer: {
        en: "Neither. It is energy per charge. Voltage is sometimes called electrical pressure, which helps to picture a circuit, but it has the units of neither force nor pressure.",
        he: "לא זה ולא זה. הוא אנרגיה ליחידת מטען. לפעמים מדמים מתח ללחץ, וזה עוזר לדמיין מעגל חשמלי, אבל היחידות שלו אינן של כוח ואינן של לחץ.",
      },
    },
    {
      question: { en: "What is the difference between a volt and an electronvolt?", he: "מה ההבדל בין וולט לאלקטרון־וולט?" },
      answer: {
        en: "A volt is a unit of voltage and an [[term:electron-volt|electronvolt]] is a unit of energy. One electronvolt is the energy an electron gains when it crosses one volt, about $1.602\\times10^{-19}$ joules.",
        he: "וולט הוא יחידה של מתח, ו[[term:electron-volt|אלקטרון־וולט]] הוא יחידה של אנרגיה. אלקטרון־וולט אחד הוא האנרגיה שאלקטרון צובר כשהוא עובר מתח של וולט אחד, בערך $1.602\\times10^{-19}$ ג׳אול.",
      },
    },
    {
      question: { en: "Can there be a voltage without a current?", he: "יכול להיות מתח בלי זרם?" },
      answer: {
        en: "Yes. A battery on a shelf has its full voltage and drives nothing. A current flows only when a conducting path joins the two ends, and its size also depends on the [[term:resistance|resistance]] of that path.",
        he: "כן. לסוללה על המדף יש המתח המלא שלה, והיא לא מניעה דבר. זרם זורם רק כשמסלול מוליך מחבר בין שני הקצוות, וגודלו תלוי גם ב[[term:resistance|התנגדות]] של המסלול.",
      },
    },
    {
      question: { en: "How many millivolts are there in a volt?", he: "כמה מיליוולט יש בוולט?" },
      answer: {
        en: "1,000. A microvolt (µV) is a millionth of a volt, and a kilovolt (kV) is 1,000 volts.",
        he: "1,000. מיקרוולט (⁦µV⁩) הוא מיליונית הוולט, וקילוולט (⁦kV⁩) הוא 1,000 וולט.",
      },
    },
  ],
  related: [
    "electric-potential-term",
    "joule",
    "coulomb-unit",
    "electron-volt",
    "ampere-unit",
    "resistance",
    "power",
    "emf",
    "planck-constant",
  ],
  links: [
    {
      url: "https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf",
      label: { en: "The SI Brochure, 9th edition, with the volt and its history", he: "חוברת ⁦SI⁩, מהדורה 9, עם הוולט וההיסטוריה שלו" },
      publisher: "International Bureau of Weights and Measures",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/sp958-lide/315-318.pdf",
      label: { en: "Josephson voltage standards, and the Clark cell before them", he: "תקני מתח של ג׳וזפסון, ותא קלארק שקדם להם" },
      publisher: "US National Institute of Standards and Technology",
    },
    {
      url: "https://nist.gov/pml/history-nist-quantum-voltage-standards/1980s-history-nist-quantum-voltage-standards",
      label: { en: "The first one-volt and ten-volt chips", he: "השבבים הראשונים לוולט אחד ולעשרה וולטים" },
      publisher: "US National Institute of Standards and Technology",
    },
    {
      url: "https://physics.nist.gov/cuu/Constants/Table/allascii.txt",
      label: { en: "The Josephson constant and other CODATA values", he: "קבוע ג׳וזפסון וערכים נוספים של ⁦CODATA⁩" },
      publisher: "US National Institute of Standards and Technology",
    },
    {
      url: "https://arxiv.org/pdf/1512.07306",
      label: { en: "The history of the electrical units, from 1861 to the congress of 1881", he: "ההיסטוריה של יחידות החשמל, מ־1861 ועד הקונגרס של 1881" },
      publisher: "arXiv",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/7-2-electric-potential-and-potential-difference",
      label: { en: "Voltage as energy per charge, with two 12-volt batteries compared", he: "מתח כאנרגיה ליחידת מטען, עם השוואה בין שני מצברים של 12 וולט" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Volt",
      label: { en: "The volt, its history and common voltages", he: "הוולט, ההיסטוריה שלו ומתחים נפוצים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mains_electricity",
      label: { en: "Mains voltages around the world", he: "המתח ברשתות החשמל בעולם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Josephson_voltage_standard",
      label: { en: "The Josephson voltage standard", he: "תקן המתח של ג׳וזפסון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrical_injury",
      label: { en: "Electric shock, and the resistance of dry and wet skin", he: "התחשמלות, וההתנגדות של עור יבש ורטוב" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrostatic_discharge",
      label: { en: "Sparks from charged objects", he: "ניצוצות מגופים טעונים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Railway_electrification",
      label: { en: "Voltages used on railways", he: "המתחים ברכבות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.hitachienergy.com/about-us/case-studies/changji-guquan-uhvdc-link",
      label: { en: "The Changji–Guquan line", he: "קו צ׳אנג־ג׳י–גוצ׳ואן" },
      publisher: "Hitachi Energy",
    },
    {
      url: "https://physicsworld.com/a/billion-volt-thunderstorm-studied-using-muons/",
      label: { en: "The billion-volt thunderstorm", he: "סופת הרעמים של מיליארד הוולט" },
      publisher: "Physics World",
    },
  ],
};
