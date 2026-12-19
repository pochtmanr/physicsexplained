import type { TermArticle } from "./types";

const BBR = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;

export const blackBody: TermArticle = {
  seo: {
    title: {
      en: "What Is a Black Body? The Perfect Absorber and Emitter",
      he: "מהו גוף שחור? הבולע והפולט המושלם",
    },
    description: {
      en: "A black body absorbs all light that falls on it and glows with a spectrum set by temperature alone. Why a hole in an oven is one, and how close stars come.",
      he: "גוף שחור בולע את כל האור שנופל עליו וזוהר בספקטרום שנקבע רק לפי הטמפרטורה. מדוע חור בתנור הוא גוף שחור, וכמה קרוב כוכבים מגיעים לכך.",
    },
  },
  definition: [
    {
      en: "A black body is an object that absorbs all the light and other electromagnetic radiation that falls on it, at every wavelength and from every direction. It reflects nothing and lets nothing through. Because a perfect absorber is also a perfect emitter, a black body at a given [[term:temperature|temperature]] glows with a spectrum that depends on that temperature and on nothing else.",
      he: "גוף שחור הוא עצם שבולע את כל האור ושאר הקרינה האלקטרומגנטית שנופלים עליו, בכל אורך גל ומכל כיוון. הוא אינו מחזיר דבר ואינו מעביר דבר. מכיוון שבולע מושלם הוא גם פולט מושלם, גוף שחור ב[[term:temperature|טמפרטורה]] נתונה זוהר בספקטרום שתלוי בטמפרטורה הזאת ובשום דבר אחר.",
    },
    {
      en: "The name is misleading in one way. A black body is black only when it is cold. Heat one to 800 K and it starts to glow a dull red; at 5800 K, the temperature of the Sun's surface, it glows nearly white. What makes it black is that none of its light is reflected light: everything it sends out it makes itself, from its own heat.",
      he: "השם מטעה בדבר אחד. גוף שחור שחור רק כשהוא קר. חממו אחד ל־⁦800 K⁩ והוא מתחיל לזהור באדום עמום; ב־⁦5800 K⁩, הטמפרטורה של פני השמש, הוא זוהר כמעט בלבן. מה שהופך אותו לשחור הוא שאף חלק מהאור שלו אינו אור מוחזר: כל מה שהוא שולח הוא מייצר בעצמו, מהחום שלו.",
    },
    {
      en: "The idea comes from [[person:gustav-kirchhoff|Gustav Kirchhoff]]. In 1859 he proved from thermodynamics that, at a given wavelength and temperature, the ratio of how well a body emits to how well it absorbs is the same for every body. Take two bodies in an enclosure at one temperature: if one emitted more than it absorbed, it would cool while the other warmed, and heat would flow by itself between bodies at the same temperature. So a body that absorbs everything must emit the most that any body can, and that maximum is a single universal function of wavelength and temperature. In 1860 Kirchhoff called such a body *perfectly black*.",
      he: "הרעיון בא מ[[person:gustav-kirchhoff|גוסטב קירכהוף]]. ב־1859 הוכיח מתרמודינמיקה שבאורך גל ובטמפרטורה נתונים, היחס בין מידת הפליטה של גוף למידת הבליעה שלו זהה לכל גוף. קחו שני גופים בתוך מתחם בטמפרטורה אחת: אם אחד היה פולט יותר משהוא בולע, הוא היה מתקרר בעוד השני מתחמם, וחום היה זורם מעצמו בין גופים באותה טמפרטורה. לכן גוף שבולע הכול חייב לפלוט את המרב שגוף כלשהו יכול, והמרב הזה הוא פונקציה אוניברסלית אחת של אורך הגל והטמפרטורה. ב־1860 כינה קירכהוף גוף כזה *שחור לחלוטין*.",
    },
    {
      scene: "GlowColorScene",
      caption: {
        en: "The colour of a black body at each temperature, from 500 K to 12 000 K. The ball shows the glow at fixed brightness, the inset the visible slice of the spectrum. Below about 800 K nothing is visible although the body still radiates, almost all of it in the infrared.",
        he: "הצבע של גוף שחור בכל טמפרטורה, מ־⁦500 K⁩ עד ⁦12 000 K⁩. הכדור מראה את הזוהר בבהירות קבועה, התרשים הקטן את הפרוסה הנראית של הספקטרום. מתחת לכ־⁦800 K⁩ שום דבר אינו נראה אף שהגוף עדיין קורן, כמעט כולו בתת־אדום.",
      },
    },
  ],
  sections: [
    {
      title: { en: "A hole in an oven", he: "חור בתנור" },
      blocks: [
        {
          en: "No real surface is perfectly black. Soot absorbs about 95% of visible light, black paint a little less, polished silver only a few per cent. The best black body is not a surface at all but a hole. Make a closed box, keep its walls at one temperature, and drill a small opening. Light that enters the opening bounces around inside, losing part of itself at every reflection, and almost none of it finds the way out again. The opening absorbs nearly everything: it is black.",
          he: "שום משטח אמיתי אינו שחור לחלוטין. פיח בולע כ־95% מהאור הנראה, צבע שחור מעט פחות, כסף מלוטש רק כמה אחוזים. הגוף השחור הטוב ביותר אינו משטח כלל אלא חור. בנו קופסה סגורה, שמרו על הדפנות שלה בטמפרטורה אחת, וקדחו פתח קטן. אור שנכנס לפתח מוחזר שוב ושוב בפנים, מאבד חלק ממנו בכל החזרה, וכמעט אף חלק ממנו אינו מוצא את הדרך החוצה. הפתח בולע כמעט הכול: הוא שחור.",
        },
        {
          en: "Heat the box, and the light that leaks out of the hole is the radiation that fills the inside in equilibrium with the walls. It does not matter whether the walls are iron, clay or porcelain. This is why physicists also call black-body radiation *cavity radiation*. [[person:wilhelm-wien|Wilhelm Wien]] and [[person:otto-lummer|Otto Lummer]] proposed such a cavity as a laboratory standard in 1895, and the measurements made on heated cavities at the Physikalisch-Technische Reichsanstalt in Berlin up to 1900 are the data that [[person:max-planck|Max Planck]]'s formula was built to fit. The story is told in full on the topic page [[/quantum/black-body-radiation|black-body radiation]].",
          he: "חממו את הקופסה, והאור שדולף מהחור הוא הקרינה שממלאת את הפנים בשיווי משקל עם הדפנות. אין זה משנה אם הדפנות מברזל, מחימר או מחרסינה. לכן פיזיקאים קוראים לקרינת גוף שחור גם *קרינת חלל*. [[person:wilhelm-wien|וילהלם וין]] ו[[person:otto-lummer|אוטו לומר]] הציעו חלל כזה כתקן מעבדתי ב־1895, והמדידות שנעשו על חללים מחוממים במכון הפיזיקלי־טכני הקיסרי בברלין עד 1900 הן הנתונים שהנוסחה של [[person:max-planck|מקס פלאנק]] נבנתה להתאים להם. הסיפור מסופר במלואו בפרק [[/quantum/black-body-radiation|קרינת גוף שחור]].",
        },
        {
          en: "Potters had known the result for centuries: everything inside a kiln glows the same colour, whatever it is made of. In 1847 John William Draper put the temperature at which all bodies begin to glow visibly near 525 °C, about 800 K, now called the Draper point.",
          he: "קדרים הכירו את התוצאה מאות שנים: כל מה שבתוך כבשן זוהר באותו צבע, ממה שלא יהיה עשוי. ב־1847 קבע ג׳ון ויליאם דרייפר את הטמפרטורה שבה כל הגופים מתחילים לזהור באופן נראה ליד ⁦525 °C⁩, כ־⁦800 K⁩, הנקראת היום נקודת דרייפר.",
        },
      ],
    },
    {
      title: { en: "The spectrum of a black body", he: "הספקטרום של גוף שחור" },
      blocks: [
        {
          en: "Plot the radiation of a black body against wavelength and you get a smooth hump. It rises steeply on the short-wavelength side, reaches a peak, and falls off slowly on the long side. Three rules describe how the hump changes with temperature.",
          he: "שרטטו את הקרינה של גוף שחור כפונקציה של אורך הגל ותקבלו גבנון חלק. הוא עולה בתלילות בצד אורכי הגל הקצרים, מגיע לשיא, ויורד לאט בצד הארוך. שלושה כללים מתארים איך הגבנון משתנה עם הטמפרטורה.",
        },
        {
          en: "First, the total power grows as the fourth power of the absolute temperature: each square metre radiates $\\sigma T^4$, with $\\sigma = 5.670374419 \\times 10^{-8}$ W m⁻² K⁻⁴. This is the Stefan–Boltzmann law, found in measurements by Josef Stefan in 1879 and derived from thermodynamics by [[person:ludwig-boltzmann|Ludwig Boltzmann]] in 1884. Double the temperature and the power rises sixteenfold. Second, the peak moves to shorter wavelengths in proportion to $1/T$, [[term:wien-displacement-law|Wien's displacement law]]: about 10 µm at room temperature, 1 µm for a lamp filament, 500 nm for the Sun. Third, the exact shape at every temperature is [[term:planck-radiation-law|Planck's radiation law]].",
          he: "ראשית, ההספק הכולל גדל כחזקה הרביעית של הטמפרטורה המוחלטת: כל מטר רבוע קורן $\\sigma T^4$, עם $\\sigma = 5.670374419 \\times 10^{-8}$ W m⁻² K⁻⁴. זה חוק סטפן–בולצמן, שנמצא במדידות של יוזף סטפן ב־1879 ונגזר מתרמודינמיקה על ידי [[person:ludwig-boltzmann|לודוויג בולצמן]] ב־1884. הכפילו את הטמפרטורה וההספק עולה פי שש־עשרה. שנית, השיא זז לאורכי גל קצרים יותר ביחס ל־$1/T$, [[term:wien-displacement-law|חוק ההעתקה של וין]]: כ־⁦10 µm⁩ בטמפרטורת החדר, ⁦1 µm⁩ לחוט להט של נורה, ⁦500 nm⁩ לשמש. שלישית, הצורה המדויקת בכל טמפרטורה היא [[term:planck-radiation-law|חוק הקרינה של פלאנק]].",
        },
        {
          scene: "PlanckSpectrumScene",
          caption: {
            en: "The black-body spectrum against wavelength, with two classical formulas. Planck's law is the spectrum a black body actually has. The Rayleigh–Jeans law fits it only at long wavelengths and Wien's 1896 law only at short ones; the dot marks the peak, which moves in proportion to 1/T.",
            he: "ספקטרום הגוף השחור כפונקציה של אורך הגל, עם שתי נוסחאות קלאסיות. חוק פלאנק הוא הספקטרום שיש לגוף שחור באמת. חוק ריילי–ג׳ינס מתאים לו רק באורכי גל ארוכים והחוק של וין מ־1896 רק בקצרים; הנקודה מסמנת את השיא, שזז ביחס ל־⁦1/T⁩.",
          },
        },
        {
          en: "Classical physics could not produce this curve. Counting the ways light can vibrate in a box and giving each one the same share of thermal energy leads to the [[term:rayleigh-jeans-law|Rayleigh–Jeans law]], which grows without limit at short wavelengths, the [[term:ultraviolet-catastrophe|ultraviolet catastrophe]]. Planck's formula of 1900 fits the measurements only because it assumes that energy is exchanged in steps of $h\\nu$, and this is where the [[term:planck-constant|Planck constant]] and quantum physics began.",
          he: "הפיזיקה הקלאסית לא יכלה ליצור את העקומה הזאת. ספירת הדרכים שבהן אור יכול לרטוט בקופסה ומתן אותו חלק של אנרגיה תרמית לכל אחת מובילות ל[[term:rayleigh-jeans-law|חוק ריילי–ג׳ינס]], שגדל בלי גבול באורכי גל קצרים, [[term:ultraviolet-catastrophe|הקטסטרופה העל־סגולה]]. הנוסחה של פלאנק מ־1900 מתאימה למדידות רק כי היא מניחה שאנרגיה מוחלפת בצעדים של $h\\nu$, וכאן התחילו [[term:planck-constant|קבוע פלאנק]] והפיזיקה הקוונטית.",
        },
      ],
    },
    {
      title: { en: "Black bodies in nature", he: "גופים שחורים בטבע" },
      blocks: [
        {
          en: "Many things come close. The filament of an incandescent lamp, the glowing coals of a fire, molten steel and the surfaces of stars all have spectra near the black-body curve, which is why their temperature can be read from their colour. Human skin absorbs about 98% of the infrared that falls on it, so in the thermal infrared, where it radiates most, it is nearly black; thermal cameras rely on this.",
          he: "דברים רבים מתקרבים לכך. חוט הלהט של נורת ליבון, הגחלים הלוחשות של מדורה, פלדה מותכת ופני השטח של כוכבים, לכולם ספקטרום קרוב לעקומת הגוף השחור, ולכן אפשר לקרוא את הטמפרטורה שלהם מהצבע שלהם. עור האדם בולע כ־98% מהתת־אדום שנופל עליו, ולכן בתת־אדום התרמי, שבו הוא קורן הכי הרבה, הוא כמעט שחור; מצלמות תרמיות נשענות על כך.",
        },
        {
          en: "The best black body ever measured is the [[term:cosmic-microwave-background|cosmic microwave background]], the light left over from the hot early universe. The FIRAS instrument on NASA's COBE satellite found that its spectrum matches a black body at 2.72548 K, with deviations smaller than 50 parts in a million of the peak. It is described on the topic page [[/relativity/the-cmb-and-nucleosynthesis|the CMB and Big Bang nucleosynthesis]]. According to [[person:stephen-hawking|Stephen Hawking]]'s theory, even a black hole radiates with a nearly black-body spectrum ([[/relativity/hawking-radiation|Hawking radiation]]).",
          he: "הגוף השחור הטוב ביותר שנמדד אי פעם הוא [[term:cosmic-microwave-background|קרינת הרקע הקוסמית]], האור שנשאר מהיקום המוקדם והחם. המכשיר FIRAS בלוויין COBE של נאס״א מצא שהספקטרום שלה מתאים לגוף שחור ב־⁦2.72548 K⁩, עם סטיות קטנות מ־50 חלקים במיליון מהשיא. היא מתוארת בפרק [[/relativity/the-cmb-and-nucleosynthesis|קרינת הרקע ונוקלאוסינתזה של המפץ הגדול]]. לפי התאוריה של [[person:stephen-hawking|סטיבן הוקינג]], אפילו חור שחור קורן בספקטרום כמעט של גוף שחור ([[/relativity/hawking-radiation|קרינת הוקינג]]).",
        },
        {
          heading: { en: "Grey bodies and emissivity", he: "גופים אפורים וכושר פליטה" },
        },
        {
          en: "A real surface radiates a fraction of what a black body at the same temperature would. That fraction is its emissivity, a number between 0 and 1 that can change with wavelength. A surface with the same emissivity at every wavelength is called a grey body: its spectrum has the black-body shape, scaled down. By Kirchhoff's law a good absorber at some wavelength is a good emitter at the same wavelength, so shiny metals, which reflect most of the light, also radiate little. That is why the inside of a vacuum flask is silvered.",
          he: "משטח אמיתי קורן חלק ממה שגוף שחור באותה טמפרטורה היה קורן. החלק הזה הוא כושר הפליטה שלו, מספר בין 0 ל־1 שיכול להשתנות עם אורך הגל. משטח עם אותו כושר פליטה בכל אורך גל נקרא גוף אפור: לספקטרום שלו צורת הגוף השחור, מוקטנת. לפי חוק קירכהוף בולע טוב באורך גל מסוים הוא פולט טוב באותו אורך גל, ולכן מתכות מבריקות, שמחזירות את רוב האור, גם קורנות מעט. לכן פנים התרמוס מצופה כסף.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "M = \\sigma T^4,\\qquad \\sigma = \\frac{2\\pi^5 k_{\\mathrm B}^4}{15c^2h^3} = 5.670374419\\times10^{-8}\\ \\mathrm{W\\,m^{-2}\\,K^{-4}}",
      text: {
        en: "The Stefan–Boltzmann law: the power M radiated by each square metre of a black body at absolute temperature T, all wavelengths together. σ is fixed exactly by h, c and the Boltzmann constant.",
        he: "חוק סטפן–בולצמן: ההספק ⁦M⁩ שקורן כל מטר רבוע של גוף שחור בטמפרטורה מוחלטת ⁦T⁩, כל אורכי הגל יחד. ⁦σ⁩ נקבע בדיוק על ידי ⁦h⁩, ⁦c⁩ וקבוע בולצמן.",
      },
      topic: BBR,
    },
    {
      tex: "\\lambda_{\\max} = \\frac{b}{T},\\qquad b = 2.897771955\\times10^{-3}\\ \\mathrm{m\\,K}",
      text: {
        en: "Wien's displacement law: the wavelength at which the spectrum per unit wavelength is brightest. At 5772 K, the Sun's surface, it is 502 nm.",
        he: "חוק ההעתקה של וין: אורך הגל שבו הספקטרום ליחידת אורך גל בהיר ביותר. ב־⁦5772 K⁩, פני השמש, הוא ⁦502 nm⁩.",
      },
      topic: BBR,
    },
    {
      tex: "B_\\lambda(T) = \\frac{2hc^2}{\\lambda^5}\\,\\frac{1}{e^{hc/\\lambda k_{\\mathrm B} T} - 1}",
      text: {
        en: "Planck's radiation law: the spectral radiance of a black body, the power per unit area, per unit wavelength and per unit solid angle. It depends on the wavelength λ and the temperature T only.",
        he: "חוק הקרינה של פלאנק: הקרינות הספקטרלית של גוף שחור, ההספק ליחידת שטח, ליחידת אורך גל וליחידת זווית מרחבית. היא תלויה רק באורך הגל ⁦λ⁩ ובטמפרטורה ⁦T⁩.",
      },
      topic: BBR,
    },
    {
      tex: "M_{\\text{real}} = \\varepsilon\\,\\sigma T^4,\\qquad 0 \\le \\varepsilon \\le 1",
      text: {
        en: "The power radiated by a real surface with emissivity ε. A black body has ε = 1; polished silver has ε of a few hundredths.",
        he: "ההספק שקורן משטח אמיתי עם כושר פליטה ⁦ε⁩. לגוף שחור ⁦ε = 1⁩; לכסף מלוטש ⁦ε⁩ של כמה מאיות.",
      },
      topic: BBR,
    },
  ],
  table: {
    title: { en: "Black bodies at different temperatures", he: "גופים שחורים בטמפרטורות שונות" },
    intro: {
      en: "Values for an ideal black body, computed from the Stefan–Boltzmann law and Wien's displacement law with the exact SI constants. Real objects radiate somewhat less, by their emissivity.",
      he: "ערכים לגוף שחור אידאלי, מחושבים מחוק סטפן–בולצמן ומחוק ההעתקה של וין עם הקבועים המדויקים של ה־SI. עצמים אמיתיים קורנים מעט פחות, לפי כושר הפליטה שלהם.",
    },
    header: [
      { en: "Body", he: "גוף" },
      { en: "Temperature", he: "טמפרטורה" },
      { en: "Peak wavelength", he: "אורך גל השיא" },
      { en: "Power per m²", he: "הספק ל־⁦m²⁩" },
    ],
    rows: [
      [{ en: "Cosmic microwave background", he: "קרינת הרקע הקוסמית" }, "2.725 K", "1.06 mm", "3.1 µW"],
      [{ en: "Liquid nitrogen", he: "חנקן נוזלי" }, "77 K", "37.6 µm", "2.0 W"],
      [{ en: "Earth's surface, on average", he: "פני כדור הארץ, בממוצע" }, "288 K", "10.1 µm", "390 W"],
      [{ en: "Human skin", he: "עור האדם" }, "306 K", "9.5 µm", "497 W"],
      [{ en: "Oven at 250 °C", he: "תנור ב־⁦250 °C⁩" }, "523 K", "5.5 µm", "4.2 kW"],
      [{ en: "Draper point, first visible glow", he: "נקודת דרייפר, הזוהר הנראה הראשון" }, "798 K", "3.6 µm", "23 kW"],
      [{ en: "Candle flame soot", he: "פיח של להבת נר" }, "1900 K", "1.5 µm", "0.74 MW"],
      [{ en: "Lamp filament", he: "חוט להט של נורה" }, "2800 K", "1.03 µm", "3.5 MW"],
      [{ en: "Surface of the Sun", he: "פני השמש" }, "5772 K", "502 nm", "63 MW"],
      [{ en: "Sirius A", he: "סיריוס A" }, "9940 K", "292 nm", "554 MW"],
    ],
  },
  timeline: [
    {
      year: "1847",
      title: { en: "The Draper point", he: "נקודת דרייפר" },
      text: {
        en: "John William Draper finds that all the solids he heats begin to glow at about the same temperature, near 525 °C.",
        he: "ג׳ון ויליאם דרייפר מוצא שכל המוצקים שהוא מחמם מתחילים לזהור בערך באותה טמפרטורה, ליד ⁦525 °C⁩.",
      },
    },
    {
      year: "1859–1860",
      title: { en: "Kirchhoff's law and the perfectly black body", he: "חוק קירכהוף והגוף השחור לחלוטין" },
      text: {
        en: "[[person:gustav-kirchhoff|Gustav Kirchhoff]] proves that the ratio of emission to absorption is a universal function of wavelength and temperature, and names the body that absorbs everything *perfectly black*.",
        he: "[[person:gustav-kirchhoff|גוסטב קירכהוף]] מוכיח שהיחס בין פליטה לבליעה הוא פונקציה אוניברסלית של אורך הגל והטמפרטורה, ומכנה את הגוף שבולע הכול *שחור לחלוטין*.",
      },
    },
    {
      year: "1879–1884",
      title: { en: "The fourth power of temperature", he: "החזקה הרביעית של הטמפרטורה" },
      text: {
        en: "Josef Stefan finds that radiated power grows as T⁴; [[person:ludwig-boltzmann|Ludwig Boltzmann]] derives it from thermodynamics and the pressure of light.",
        he: "יוזף סטפן מוצא שההספק הנקרן גדל כמו ⁦T⁴⁩; [[person:ludwig-boltzmann|לודוויג בולצמן]] גוזר זאת מתרמודינמיקה ומלחץ האור.",
      },
    },
    {
      year: "1895",
      title: { en: "The cavity radiator", he: "קורן החלל" },
      text: {
        en: "[[person:wilhelm-wien|Wilhelm Wien]] and [[person:otto-lummer|Otto Lummer]] propose a hole in a heated enclosure as a practical black body. Measurements at the Reichsanstalt in Berlin follow.",
        he: "[[person:wilhelm-wien|וילהלם וין]] ו[[person:otto-lummer|אוטו לומר]] מציעים חור במתחם מחומם כגוף שחור מעשי. מדידות במכון הקיסרי בברלין באות בעקבות זאת.",
      },
    },
    {
      year: "1900",
      title: { en: "Planck's formula", he: "הנוסחה של פלאנק" },
      text: {
        en: "[[person:max-planck|Max Planck]] finds the spectrum of a black body and, on 14 December, derives it with energy elements hν: the start of quantum theory.",
        he: "[[person:max-planck|מקס פלאנק]] מוצא את הספקטרום של גוף שחור, וב־14 בדצמבר גוזר אותו עם יסודות אנרגיה ⁦hν⁩: תחילת תורת הקוונטים.",
      },
    },
    {
      year: "1965",
      title: { en: "A black body that fills the sky", he: "גוף שחור שממלא את השמיים" },
      text: {
        en: "[[person:arno-penzias|Arno Penzias]] and Robert Wilson detect a faint microwave glow from every direction, the cosmic microwave background.",
        he: "[[person:arno-penzias|ארנו פנזיאס]] ורוברט וילסון מגלים זוהר מיקרוגל חלש מכל כיוון, קרינת הרקע הקוסמית.",
      },
    },
    {
      year: "1990",
      title: { en: "The most perfect spectrum", he: "הספקטרום המושלם ביותר" },
      text: {
        en: "On 13 January John Mather presents the first COBE spectrum of the microwave background: it lies on a black-body curve. Mather and George Smoot share the 2006 Nobel Prize.",
        he: "ב־13 בינואר מציג ג׳ון מאת׳ר את הספקטרום הראשון של COBE לקרינת הרקע: הוא שוכב על עקומת גוף שחור. מאת׳ר וג׳ורג׳ סמוט חולקים את פרס נובל לשנת 2006.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Why is it called a black body if it glows?", he: "מדוע קוראים לו גוף שחור אם הוא זוהר?" },
      answer: {
        en: "Because it reflects nothing. At room temperature its own glow is entirely infrared, so to the eye it looks black. Heated, it glows red, then white, but all of that light is its own thermal radiation, not reflected light.",
        he: "כי הוא אינו מחזיר דבר. בטמפרטורת החדר הזוהר שלו עצמו כולו תת־אדום, ולכן לעין הוא נראה שחור. כשמחממים אותו הוא זוהר באדום, אחר כך בלבן, אבל כל האור הזה הוא הקרינה התרמית שלו עצמו, לא אור מוחזר.",
      },
    },
    {
      question: { en: "Is the Sun a black body?", he: "האם השמש היא גוף שחור?" },
      answer: {
        en: "Approximately. Its spectrum is close to that of a black body at about 5800 K. Its effective temperature, 5772 K, is defined as the temperature of a black body that would radiate the same power per square metre. Absorption lines and the layered atmosphere make the spectrum differ in detail.",
        he: "בקירוב. הספקטרום שלה קרוב לזה של גוף שחור בכ־⁦5800 K⁩. הטמפרטורה האפקטיבית שלה, ⁦5772 K⁩, מוגדרת כטמפרטורה של גוף שחור שהיה קורן אותו הספק למטר רבוע. קווי בליעה והאטמוספרה השכבתית גורמים לספקטרום להיות שונה בפרטים.",
      },
    },
    {
      question: { en: "What is the best real black body?", he: "מהו הגוף השחור האמיתי הטוב ביותר?" },
      answer: {
        en: "In the laboratory, a small hole in a cavity held at a uniform temperature. In nature, the cosmic microwave background, which matches a black body at 2.725 K to better than one part in ten thousand.",
        he: "במעבדה, חור קטן בחלל המוחזק בטמפרטורה אחידה. בטבע, קרינת הרקע הקוסמית, שמתאימה לגוף שחור ב־⁦2.725 K⁩ בדיוק של יותר מחלק אחד לעשרת אלפים.",
      },
    },
    {
      question: { en: "Does a black body absorb all colours of light?", he: "האם גוף שחור בולע את כל צבעי האור?" },
      answer: {
        en: "Yes, and all invisible radiation as well: radio, infrared, ultraviolet, X-rays. That is the definition. Real black materials such as soot or special nanotube coatings come close only over a limited range of wavelengths.",
        he: "כן, וגם את כל הקרינה הבלתי נראית: רדיו, תת־אדום, על־סגול, קרני רנטגן. זו ההגדרה. חומרים שחורים אמיתיים כמו פיח או ציפויים מיוחדים של ננו־צינוריות מתקרבים לכך רק בטווח מוגבל של אורכי גל.",
      },
    },
    {
      question: { en: "Why did black-body radiation lead to quantum physics?", he: "מדוע קרינת גוף שחור הובילה לפיזיקה הקוונטית?" },
      answer: {
        en: "Classical physics predicted infinite radiation at short wavelengths. Planck's formula, which matched the measurements, worked only if energy was exchanged in steps of hν. That assumption was the first appearance of the quantum.",
        he: "הפיזיקה הקלאסית חזתה קרינה אינסופית באורכי גל קצרים. הנוסחה של פלאנק, שהתאימה למדידות, עבדה רק אם אנרגיה הוחלפה בצעדים של ⁦hν⁩. ההנחה הזאת הייתה ההופעה הראשונה של הקוונט.",
      },
    },
  ],
  related: [
    "planck-radiation-law",
    "wien-displacement-law",
    "ultraviolet-catastrophe",
    "rayleigh-jeans-law",
    "planck-constant",
    "cosmic-microwave-background",
    "temperature",
    "thermal-equilibrium",
    "em-spectrum",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation",
      label: { en: "Blackbody radiation, with the Stefan–Boltzmann and Wien laws", he: "קרינת גוף שחור, עם חוקי סטפן–בולצמן ווין" },
      publisher: "OpenStax",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?sigma",
      label: { en: "Stefan–Boltzmann constant, CODATA value", he: "קבוע סטפן–בולצמן, ערך CODATA" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?bwien",
      label: { en: "Wien wavelength displacement constant, CODATA value", he: "קבוע ההעתקה של וין לאורך גל, ערך CODATA" },
      publisher: "NIST",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/mather_lecture.pdf",
      label: { en: "John Mather's Nobel lecture on the COBE black-body spectrum", he: "הרצאת הנובל של ג׳ון מאת׳ר על ספקטרום הגוף השחור של COBE" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://doi.org/10.1088/0004-637X/707/2/916",
      label: { en: "Fixsen (2009), the temperature of the microwave background, 2.72548 K", he: "פיקסן (2009), הטמפרטורה של קרינת הרקע, ⁦2.72548 K⁩" },
      publisher: "The Astrophysical Journal",
    },
    {
      url: "https://en.wikipedia.org/wiki/Black_body",
      label: { en: "Black body: history, Kirchhoff's law and cavity radiation", he: "גוף שחור: היסטוריה, חוק קירכהוף וקרינת חלל" },
      publisher: "Wikipedia",
    },
  ],
};
