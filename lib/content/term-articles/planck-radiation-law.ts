import type { TermArticle } from "./types";

const BBR = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;

export const planckRadiationLaw: TermArticle = {
  seo: {
    title: {
      en: "Planck's Law: The Formula for Black-Body Radiation",
      he: "חוק פלאנק: הנוסחה לקרינת גוף שחור",
    },
    description: {
      en: "Planck's radiation law gives the exact spectrum of a black body at any temperature. The formula in both forms, its limits, and why it needed the quantum.",
      he: "חוק הקרינה של פלאנק נותן את הספקטרום המדויק של גוף שחור בכל טמפרטורה. הנוסחה בשתי צורותיה, הגבולות שלה, ומדוע היא נזקקה לקוונט.",
    },
  },
  definition: [
    {
      en: "Planck's radiation law is the formula for the spectrum of a [[term:black-body|black body]]: how much light it gives off at each wavelength, at a given [[term:temperature|temperature]]. It fits measurements at every wavelength and every temperature ever tested, and it was the first formula in physics to contain the [[term:planck-constant|Planck constant]] $h$.",
      he: "חוק הקרינה של פלאנק הוא הנוסחה לספקטרום של [[term:black-body|גוף שחור]]: כמה אור הוא פולט בכל אורך גל, ב[[term:temperature|טמפרטורה]] נתונה. הוא מתאים למדידות בכל אורך גל ובכל טמפרטורה שנבדקו אי פעם, והוא הנוסחה הראשונה בפיזיקה שהכילה את [[term:planck-constant|קבוע פלאנק]] $h$.",
    },
    {
      en: "Written per unit wavelength, the spectral radiance is $B_\\lambda = \\dfrac{2hc^2}{\\lambda^5}\\,\\dfrac{1}{e^{hc/\\lambda k_{\\mathrm B} T} - 1}$: the power per square metre of surface, per metre of wavelength and per unit of solid angle. The curve is a hump, steep on the short-wavelength side and gently falling on the long side. Raise the temperature and the whole curve grows, at every wavelength, and its peak moves to shorter wavelengths.",
      he: "כשכותבים אותו ליחידת אורך גל, הקרינות הספקטרלית היא $B_\\lambda = \\dfrac{2hc^2}{\\lambda^5}\\,\\dfrac{1}{e^{hc/\\lambda k_{\\mathrm B} T} - 1}$: ההספק למטר רבוע של משטח, למטר של אורך גל וליחידת זווית מרחבית. העקומה היא גבנון, תלול בצד אורכי הגל הקצרים ויורד בעדינות בצד הארוך. העלו את הטמפרטורה וכל העקומה גדלה, בכל אורך גל, והשיא שלה זז לאורכי גל קצרים יותר.",
    },
    {
      scene: "PlanckSpectrumScene",
      caption: {
        en: "Planck's law against the two older formulas it joins together. At long wavelengths it merges with the Rayleigh–Jeans law, at short ones with Wien's 1896 law. The dot marks the peak, b/T, and the readout gives the total power σT⁴ and the share of it that is visible.",
        he: "חוק פלאנק מול שתי הנוסחאות הישנות שהוא מאחד. באורכי גל ארוכים הוא מתמזג עם חוק ריילי–ג׳ינס, בקצרים עם החוק של וין מ־1896. הנקודה מסמנת את השיא, ⁦b/T⁩, והקריאה נותנת את ההספק הכולל ⁦σT⁴⁩ ואת החלק ממנו שנראה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Two older laws as its limits", he: "שני חוקים ישנים כגבולות שלו" },
      blocks: [
        {
          en: "Everything known about black-body radiation before 1900 is contained in Planck's law as a special case. The quantity that decides which case applies is $h\\nu/k_{\\mathrm B}T$, the energy of one quantum compared with the thermal energy.",
          he: "כל מה שהיה ידוע על קרינת גוף שחור לפני 1900 כלול בחוק פלאנק כמקרה פרטי. הגודל שמכריע איזה מקרה חל הוא $h\\nu/k_{\\mathrm B}T$, האנרגיה של קוונט אחד לעומת האנרגיה התרמית.",
        },
        {
          en: "When $h\\nu$ is much smaller than $k_{\\mathrm B}T$, at long wavelengths, $e^{h\\nu/k_{\\mathrm B}T} - 1$ is close to $h\\nu/k_{\\mathrm B}T$ and the formula becomes the classical [[term:rayleigh-jeans-law|Rayleigh–Jeans law]]. When $h\\nu$ is much larger than $k_{\\mathrm B}T$, at short wavelengths, the 1 in the denominator can be dropped and the formula becomes the exponential law that [[person:wilhelm-wien|Wilhelm Wien]] proposed in 1896. Integrating over all wavelengths gives the Stefan–Boltzmann law $\\sigma T^4$, and finding the maximum gives [[term:wien-displacement-law|Wien's displacement law]]. Both constants, $\\sigma$ and $b$, come out as combinations of $h$, $c$ and $k_{\\mathrm B}$.",
          he: "כש־$h\\nu$ קטן בהרבה מ־$k_{\\mathrm B}T$, באורכי גל ארוכים, $e^{h\\nu/k_{\\mathrm B}T} - 1$ קרוב ל־$h\\nu/k_{\\mathrm B}T$ והנוסחה הופכת ל[[term:rayleigh-jeans-law|חוק ריילי–ג׳ינס]] הקלאסי. כש־$h\\nu$ גדול בהרבה מ־$k_{\\mathrm B}T$, באורכי גל קצרים, אפשר להשמיט את ה־1 במכנה והנוסחה הופכת לחוק המעריכי ש[[person:wilhelm-wien|וילהלם וין]] הציע ב־1896. אינטגרציה על כל אורכי הגל נותנת את חוק סטפן–בולצמן $\\sigma T^4$, ומציאת המקסימום נותנת את [[term:wien-displacement-law|חוק ההעתקה של וין]]. שני הקבועים, $\\sigma$ ו־$b$, יוצאים כצירופים של $h$, $c$ ו־$k_{\\mathrm B}$.",
        },
        {
          heading: { en: "Per wavelength or per frequency", he: "לאורך גל או לתדירות" },
        },
        {
          en: "The law can also be written per unit frequency, $B_\\nu = \\dfrac{2h\\nu^3}{c^2}\\,\\dfrac{1}{e^{h\\nu/k_{\\mathrm B}T} - 1}$. The two forms describe the same light but peak in different places, because an interval of one hertz near the red end covers a different stretch of wavelength than one near the violet end. For the Sun at 5772 K the wavelength form peaks at 502 nm, while the frequency form peaks at $3.39 \\times 10^{14}$ Hz, which corresponds to 883 nm. Neither peak is the true one; they answer different questions.",
          he: "אפשר לכתוב את החוק גם ליחידת תדירות, $B_\\nu = \\dfrac{2h\\nu^3}{c^2}\\,\\dfrac{1}{e^{h\\nu/k_{\\mathrm B}T} - 1}$. שתי הצורות מתארות את אותו אור אבל מגיעות לשיא במקומות שונים, כי מרווח של הרץ אחד ליד הקצה האדום מכסה קטע אחר של אורך גל מאשר מרווח ליד הקצה הסגול. לשמש ב־⁦5772 K⁩ צורת אורך הגל מגיעה לשיא ב־⁦502 nm⁩, בעוד צורת התדירות מגיעה לשיא ב־$3.39 \\times 10^{14}$ Hz, המתאים ל־⁦883 nm⁩. אף שיא אינו האמיתי; הם עונים על שאלות שונות.",
        },
      ],
    },
    {
      title: { en: "What the formula says physically", he: "מה הנוסחה אומרת פיזיקלית" },
      blocks: [
        {
          en: "The law is a product of two factors. The first counts how many ways light can vibrate in a box at each frequency, $8\\pi\\nu^2/c^3$ per unit volume and unit frequency. The second is the average energy of each of those modes. Classical physics gave every mode the same energy $k_{\\mathrm B}T$ and so predicted infinite energy at short wavelengths, the [[term:ultraviolet-catastrophe|ultraviolet catastrophe]]. Planck's average energy is $h\\nu/(e^{h\\nu/k_{\\mathrm B}T} - 1)$, which follows if the energy of a mode can only change in steps of $h\\nu$.",
          he: "החוק הוא מכפלה של שני גורמים. הראשון סופר בכמה דרכים אור יכול לרטוט בקופסה בכל תדירות, $8\\pi\\nu^2/c^3$ ליחידת נפח וליחידת תדירות. השני הוא האנרגיה הממוצעת של כל אחד מהאופנים האלה. הפיזיקה הקלאסית נתנה לכל אופן את אותה אנרגיה $k_{\\mathrm B}T$ ולכן חזתה אנרגיה אינסופית באורכי גל קצרים, [[term:ultraviolet-catastrophe|הקטסטרופה העל־סגולה]]. האנרגיה הממוצעת של פלאנק היא $h\\nu/(e^{h\\nu/k_{\\mathrm B}T} - 1)$, שנובעת אם האנרגיה של אופן יכולה להשתנות רק בצעדים של $h\\nu$.",
        },
        {
          scene: "ModeEnergyScene",
          caption: {
            en: "The two factors behind Planck's law: modes and the energy of each. Above, the average energy of one mode, kT classically and Planck's falling curve. Below, their product summed up to a movable cutoff: the classical total keeps growing, Planck's settles at aT⁴. The rungs show the energy steps hν.",
            he: "שני הגורמים מאחורי חוק פלאנק: אופנים והאנרגיה של כל אחד. למעלה, האנרגיה הממוצעת של אופן אחד, ⁦kT⁩ באופן קלאסי והעקומה היורדת של פלאנק. למטה, המכפלה שלהם מסוכמת עד קטעון שאפשר להזיז: הסך הקלאסי ממשיך לגדול, של פלאנק מתייצב על ⁦aT⁴⁩. השלבים מראים את צעדי האנרגיה ⁦hν⁩.",
          },
        },
        {
          en: "In modern language, the factor $1/(e^{h\\nu/k_{\\mathrm B}T} - 1)$ is the average number of [[term:photon|photons]] in each mode. Satyendra Nath Bose derived the law this way in 1924, treating light as a gas of identical photons, and Einstein extended the counting to atoms; it is now called Bose–Einstein statistics. In 1916 Einstein also derived the law from the rates at which atoms absorb and emit light, and found that it requires stimulated emission, the process that lasers use.",
          he: "בשפה מודרנית, הגורם $1/(e^{h\\nu/k_{\\mathrm B}T} - 1)$ הוא המספר הממוצע של [[term:photon|פוטונים]] בכל אופן. סטיינדרה נת בוז גזר את החוק כך ב־1924, כשהתייחס לאור כגז של פוטונים זהים, ואיינשטיין הרחיב את הספירה לאטומים; היום היא נקראת סטטיסטיקת בוז–איינשטיין. ב־1916 גזר איינשטיין את החוק גם מהקצבים שבהם אטומים בולעים ופולטים אור, ומצא שהוא מחייב פליטה מאולצת, התהליך שלייזרים משתמשים בו.",
        },
        {
          heading: { en: "What Planck did and did not claim", he: "מה פלאנק טען ומה לא" },
        },
        {
          en: "[[person:max-planck|Max Planck]] quantised the energy of the material oscillators in the walls of the cavity, not the light inside it. In his picture light remained a continuous wave. The idea that light itself comes in quanta of energy $h\\nu$ is [[person:albert-einstein|Einstein]]'s, from 1905, and Planck resisted it for years. In 1931 he described his step to the American physicist Robert W. Wood as an act of desperation. The derivation and its history are on the topic page [[/quantum/black-body-radiation|black-body radiation]].",
          he: "[[person:max-planck|מקס פלאנק]] קוונטט את האנרגיה של המתנדים החומריים בדפנות החלל, לא את האור שבתוכו. בתמונה שלו האור נשאר גל רציף. הרעיון שהאור עצמו מגיע בקוונטים של אנרגיה $h\\nu$ הוא של [[person:albert-einstein|איינשטיין]], מ־1905, ופלאנק התנגד לו שנים. ב־1931 תיאר את הצעד שלו לפיזיקאי האמריקאי רוברט ו׳ ווד כמעשה של ייאוש. הגזירה וההיסטוריה שלה נמצאות בפרק [[/quantum/black-body-radiation|קרינת גוף שחור]].",
        },
      ],
    },
    {
      title: { en: "Where the law is used", he: "היכן משתמשים בחוק" },
      blocks: [
        {
          en: "Wherever temperature is read from light. Pyrometers measure the temperature of furnaces and molten metal from their glow; thermal cameras read skin and buildings in the infrared; astronomers fit Planck curves to the light of stars and to the [[term:cosmic-microwave-background|cosmic microwave background]], whose spectrum follows the law at 2.72548 K more closely than any laboratory source. The colour temperature of a lamp, 2700 K for a warm bulb, is the temperature of the black body whose glow it matches.",
          he: "בכל מקום שבו קוראים טמפרטורה מאור. פירומטרים מודדים את הטמפרטורה של כבשנים ומתכת מותכת מהזוהר שלהם; מצלמות תרמיות קוראות עור ובניינים בתת־אדום; אסטרונומים מתאימים עקומות פלאנק לאור של כוכבים ול[[term:cosmic-microwave-background|קרינת הרקע הקוסמית]], שהספקטרום שלה עוקב אחרי החוק ב־⁦2.72548 K⁩ בדיוק רב יותר מכל מקור מעבדתי. טמפרטורת הצבע של מנורה, ⁦2700 K⁩ לנורה חמימה, היא הטמפרטורה של הגוף השחור שהזוהר שלו מתאים לה.",
        },
        {
          scene: "GlowColorScene",
          caption: {
            en: "The colour of Planck's spectrum as the eye sees it. The visible slice of the spectrum, weighted by the eye's three colour responses, gives one colour for each temperature. It runs from the first faint glow near 800 K, through the warm glow of a lamp filament, to the cool glow of stars hotter than about 7000 K.",
            he: "הצבע של ספקטרום פלאנק כפי שהעין רואה אותו. הפרוסה הנראית של הספקטרום, משוקללת בשלוש תגובות הצבע של העין, נותנת צבע אחד לכל טמפרטורה. הוא נע מהזוהר החלש הראשון ליד ⁦800 K⁩, דרך הזוהר החמים של חוט להט, ועד הזוהר הקריר של כוכבים חמים מכ־⁦7000 K⁩.",
          },
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "B_\\lambda(T) = \\frac{2hc^2}{\\lambda^5}\\,\\frac{1}{e^{hc/\\lambda k_{\\mathrm B} T} - 1}",
      text: {
        en: "Spectral radiance per unit wavelength, in W m⁻² sr⁻¹ per metre of wavelength. This is the form used for light measured with a spectrometer.",
        he: "קרינות ספקטרלית ליחידת אורך גל, ב־⁦W m⁻² sr⁻¹⁩ למטר של אורך גל. זו הצורה המשמשת לאור הנמדד בספקטרומטר.",
      },
      topic: BBR,
    },
    {
      tex: "u(\\nu,T) = \\frac{8\\pi h\\nu^3}{c^3}\\,\\frac{1}{e^{h\\nu/k_{\\mathrm B} T} - 1}",
      text: {
        en: "Energy density inside a cavity per unit frequency, the form Planck wrote in 1900. It equals 4π/c times the radiance per unit frequency, B_ν.",
        he: "צפיפות האנרגיה בתוך חלל ליחידת תדירות, הצורה שפלאנק כתב ב־1900. היא שווה ל־⁦4π/c⁩ כפול הקרינות ליחידת תדירות, ⁦B_ν⁩.",
      },
      topic: BBR,
    },
    {
      tex: "\\frac{h\\nu}{k_{\\mathrm B}T} \\ll 1:\\; B_\\lambda \\approx \\frac{2ck_{\\mathrm B}T}{\\lambda^4},\\qquad \\frac{h\\nu}{k_{\\mathrm B}T} \\gg 1:\\; B_\\lambda \\approx \\frac{2hc^2}{\\lambda^5}\\,e^{-hc/\\lambda k_{\\mathrm B}T}",
      text: {
        en: "The two limits: the Rayleigh–Jeans law at long wavelengths and Wien's 1896 law at short ones.",
        he: "שני הגבולות: חוק ריילי–ג׳ינס באורכי גל ארוכים והחוק של וין מ־1896 בקצרים.",
      },
      topic: BBR,
    },
    {
      tex: "\\pi\\int_0^\\infty B_\\lambda\\,d\\lambda = \\sigma T^4,\\qquad \\sigma = \\frac{2\\pi^5 k_{\\mathrm B}^4}{15c^2h^3}",
      text: {
        en: "The Stefan–Boltzmann law follows by integration: σ = 5.670374419 × 10⁻⁸ W m⁻² K⁻⁴, exact from h, c and the Boltzmann constant.",
        he: "חוק סטפן–בולצמן נובע באינטגרציה: ⁦σ = 5.670374419 × 10⁻⁸ W m⁻² K⁻⁴⁩, מדויק מ־⁦h⁩, ⁦c⁩ וקבוע בולצמן.",
      },
      topic: BBR,
    },
    {
      tex: "\\lambda_{\\max}T = \\frac{hc}{4.965\\,k_{\\mathrm B}} = 2.897771955\\times10^{-3}\\ \\mathrm{m\\,K}",
      text: {
        en: "Wien's displacement law follows from setting the slope of B_λ to zero, which gives hc/(λk_BT) = 4.965.",
        he: "חוק ההעתקה של וין נובע מהשוואת השיפוע של ⁦B_λ⁩ לאפס, מה שנותן ⁦hc/(λk_BT) = 4.965⁩.",
      },
      topic: BBR,
    },
  ],
  table: {
    title: { en: "Where a black body's power goes", he: "לאן הולך ההספק של גוף שחור" },
    intro: {
      en: "The share of the total power σT⁴ in the ultraviolet (below 380 nm), the visible band (380–750 nm) and the infrared (above 750 nm), from Planck's law integrated over each band. The visible share is largest, about 47%, near 7000 K.",
      he: "החלק מההספק הכולל ⁦σT⁴⁩ בעל־סגול (מתחת ל־⁦380 nm⁩), בפס הנראה ⁦(380–750 nm)⁩ ובתת־אדום (מעל ⁦750 nm⁩), מחוק פלאנק באינטגרציה על כל פס. החלק הנראה הגדול ביותר, כ־47%, ליד ⁦7000 K⁩.",
    },
    header: [
      { en: "Temperature", he: "טמפרטורה" },
      { en: "Example", he: "דוגמה" },
      { en: "Ultraviolet", he: "על־סגול" },
      { en: "Visible", he: "נראה" },
      { en: "Infrared", he: "תת־אדום" },
    ],
    rows: [
      ["1000 K", { en: "Red-hot iron", he: "ברזל מלובן באדום" }, "≈ 0", "0.0006%", "100%"],
      ["1900 K", { en: "Candle flame soot", he: "פיח של להבת נר" }, "0.0003%", "0.89%", "99.1%"],
      ["2800 K", { en: "Lamp filament", he: "חוט להט של נורה" }, "0.06%", "8.2%", "91.7%"],
      ["4000 K", { en: "Red giant star", he: "כוכב ענק אדום" }, "1.4%", "25.9%", "72.7%"],
      ["5772 K", { en: "Surface of the Sun", he: "פני השמש" }, "10.0%", "43.8%", "46.3%"],
      ["7000 K", { en: "White star", he: "כוכב לבן" }, "19.6%", "46.7%", "33.6%"],
      ["9940 K", { en: "Sirius A", he: "סיריוס A" }, "43.9%", "39.3%", "16.8%"],
      ["20 000 K", { en: "Hot blue star", he: "כוכב כחול חם" }, "83.9%", "13.0%", "3.1%"],
    ],
  },
  timeline: [
    {
      year: "1896",
      title: { en: "Wien's distribution law", he: "חוק ההתפלגות של וין" },
      text: {
        en: "[[person:wilhelm-wien|Wilhelm Wien]] proposes an exponential formula for the spectrum. It fits the short-wavelength data well.",
        he: "[[person:wilhelm-wien|וילהלם וין]] מציע נוסחה מעריכית לספקטרום. היא מתאימה היטב לנתונים באורכי גל קצרים.",
      },
    },
    {
      year: "1899–1900",
      title: { en: "The infrared disagrees", he: "התת־אדום אינו מסכים" },
      text: {
        en: "[[person:otto-lummer|Otto Lummer]] and Ernst Pringsheim, then Heinrich Rubens and Ferdinand Kurlbaum, find the measured radiation above Wien's formula at long wavelengths, growing in proportion to T.",
        he: "[[person:otto-lummer|אוטו לומר]] וארנסט פרינגסהיים, ואחריהם היינריך רובנס ופרדיננד קורלבאום, מוצאים את הקרינה הנמדדת מעל הנוסחה של וין באורכי גל ארוכים, גדלה ביחס ל־⁦T⁩.",
      },
    },
    {
      year: "19 Oct 1900",
      title: { en: "A formula that fits", he: "נוסחה שמתאימה" },
      text: {
        en: "Having heard Rubens's results on 7 October, [[person:max-planck|Max Planck]] presents an improvement of Wien's equation to the German Physical Society. It fits the data everywhere.",
        he: "אחרי ששמע את תוצאות רובנס ב־7 באוקטובר, [[person:max-planck|מקס פלאנק]] מציג שיפור של המשוואה של וין לחברה הגרמנית לפיזיקה. היא מתאימה לנתונים בכל מקום.",
      },
    },
    {
      year: "14 Dec 1900",
      title: { en: "The derivation", he: "הגזירה" },
      text: {
        en: "Planck derives the formula from Boltzmann's statistical entropy, dividing the energy of oscillators into elements hν. The full paper appears in *Annalen der Physik* in 1901.",
        he: "פלאנק גוזר את הנוסחה מהאנטרופיה הסטטיסטית של בולצמן, בחלוקת האנרגיה של מתנדים ליסודות ⁦hν⁩. המאמר המלא מופיע ב־*Annalen der Physik* ב־1901.",
      },
    },
    {
      year: "1916",
      title: { en: "Einstein's derivation", he: "הגזירה של איינשטיין" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] obtains the law from the absorption and emission of light by atoms, introducing stimulated emission.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] מקבל את החוק מבליעת אור ופליטתו על ידי אטומים, ומציג פליטה מאולצת.",
      },
    },
    {
      year: "1924",
      title: { en: "A gas of photons", he: "גז של פוטונים" },
      text: {
        en: "Satyendra Nath Bose derives the law by counting indistinguishable light quanta, the basis of Bose–Einstein statistics.",
        he: "סטיינדרה נת בוז גוזר את החוק בספירת קוונטי אור בלתי ניתנים להבחנה, הבסיס לסטטיסטיקת בוז–איינשטיין.",
      },
    },
    {
      year: "1990",
      title: { en: "The law across the sky", he: "החוק על פני השמיים" },
      text: {
        en: "The COBE satellite shows that the cosmic microwave background follows Planck's law to within the precision of its measurement.",
        he: "הלוויין COBE מראה שקרינת הרקע הקוסמית עוקבת אחרי חוק פלאנק בגבולות הדיוק של המדידה שלו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does Planck's law describe?", he: "מה חוק פלאנק מתאר?" },
      answer: {
        en: "The spectrum of the light given off by a perfect absorber at a given temperature: how bright it is at each wavelength or frequency. Real hot objects follow it closely, scaled down by their emissivity.",
        he: "את הספקטרום של האור שפולט בולע מושלם בטמפרטורה נתונה: כמה הוא בהיר בכל אורך גל או תדירות. עצמים חמים אמיתיים עוקבים אחריו מקרוב, מוקטנים לפי כושר הפליטה שלהם.",
      },
    },
    {
      question: { en: "Why was Planck's law important?", he: "מדוע חוק פלאנק היה חשוב?" },
      answer: {
        en: "It was the first formula that needed energy to come in steps, hν. It solved a problem classical physics could not, gave the first good values of h and of Boltzmann's constant, and started quantum theory.",
        he: "זו הייתה הנוסחה הראשונה שנזקקה לאנרגיה שתבוא בצעדים, ⁦hν⁩. היא פתרה בעיה שהפיזיקה הקלאסית לא יכלה, נתנה את הערכים הטובים הראשונים של ⁦h⁩ ושל קבוע בולצמן, והתחילה את תורת הקוונטים.",
      },
    },
    {
      question: { en: "How is Planck's law related to the Rayleigh–Jeans and Wien laws?", he: "איך חוק פלאנק קשור לחוקי ריילי–ג׳ינס ווין?" },
      answer: {
        en: "Both are approximations to it. Rayleigh–Jeans is its limit at long wavelengths, where hν is much less than kT; Wien's law is its limit at short wavelengths, where hν is much greater than kT.",
        he: "שניהם קירובים שלו. ריילי–ג׳ינס הוא הגבול שלו באורכי גל ארוכים, שם ⁦hν⁩ קטן בהרבה מ־⁦kT⁩; החוק של וין הוא הגבול שלו באורכי גל קצרים, שם ⁦hν⁩ גדול בהרבה מ־⁦kT⁩.",
      },
    },
    {
      question: { en: "Why do the wavelength and frequency forms peak in different places?", he: "מדוע צורות אורך הגל והתדירות מגיעות לשיא במקומות שונים?" },
      answer: {
        en: "Because the formula gives power per unit of wavelength in one case and per unit of frequency in the other, and equal steps in one are unequal steps in the other. The total power is the same either way.",
        he: "כי הנוסחה נותנת הספק ליחידת אורך גל במקרה אחד וליחידת תדירות במקרה השני, וצעדים שווים באחד הם צעדים לא שווים בשני. ההספק הכולל זהה בשני המקרים.",
      },
    },
    {
      question: { en: "Did Planck think light was made of photons?", he: "האם פלאנק חשב שהאור עשוי מפוטונים?" },
      answer: {
        en: "No. He assumed only that the oscillators in the walls exchange energy in steps of hν. Einstein proposed light quanta in 1905; the word photon dates from 1926.",
        he: "לא. הוא הניח רק שהמתנדים בדפנות מחליפים אנרגיה בצעדים של ⁦hν⁩. איינשטיין הציע קוונטי אור ב־1905; המילה פוטון היא מ־1926.",
      },
    },
  ],
  related: [
    "black-body",
    "planck-constant",
    "rayleigh-jeans-law",
    "wien-displacement-law",
    "ultraviolet-catastrophe",
    "photon",
    "boltzmann-constant",
    "cosmic-microwave-background",
    "em-spectrum",
  ],
  links: [
    {
      url: "https://doi.org/10.1002/andp.19013090310",
      label: { en: "Planck (1901), On the law of distribution of energy in the normal spectrum (in German)", he: "פלאנק (1901), על חוק התפלגות האנרגיה בספקטרום הנורמלי (בגרמנית)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation",
      label: { en: "Blackbody radiation and Planck's law", he: "קרינת גוף שחור וחוק פלאנק" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1918/planck/facts/",
      label: { en: "Max Planck, Nobel Prize in Physics 1918, for the discovery of energy quanta", he: "מקס פלאנק, פרס נובל לפיזיקה 1918, על גילוי קוונטי האנרגיה" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?sigma",
      label: { en: "Stefan–Boltzmann constant, CODATA value", he: "קבוע סטפן–בולצמן, ערך CODATA" },
      publisher: "NIST",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/mather_lecture.pdf",
      label: { en: "John Mather's Nobel lecture, with the COBE spectrum", he: "הרצאת הנובל של ג׳ון מאת׳ר, עם הספקטרום של COBE" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://en.wikipedia.org/wiki/Planck%27s_law",
      label: { en: "Planck's law: forms, limits and history", he: "חוק פלאנק: צורות, גבולות והיסטוריה" },
      publisher: "Wikipedia",
    },
  ],
};
