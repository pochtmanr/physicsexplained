import type { TermArticle } from "./types";

export const dewarFlask: TermArticle = {
  seo: {
    title: { en: "Dewar Flask: How a Vacuum Flask Keeps Cold and Heat", he: "כלי דיואר: איך תרמוס שומר על קור ועל חום" },
    description: { en: "A Dewar flask has two walls, a vacuum between them and silver on both. How it stops heat, how good the vacuum must be, and how the Thermos came of it.", he: "לכלי דיואר יש שתי דפנות, ריק ביניהן וציפוי כסף על שתיהן. איך הוא עוצר חום, כמה טוב צריך להיות הריק, ואיך נולד ממנו התרמוס." },
  },
  definition: [
    { en: "A Dewar flask is a vessel with two walls and a vacuum between them. The walls are usually coated with silver. It slows the passage of heat, so a cold liquid inside stays cold and a hot one stays hot. The vacuum flask for tea and coffee is the same thing.", he: "כלי דיואר הוא כלי עם שתי דפנות וריק ביניהן. בדרך כלל הדפנות מצופות בכסף. הוא מאט את מעבר החום, ולכן נוזל קר שבתוכו נשאר קר ונוזל חם נשאר חם. התרמוס שבו שומרים תה וקפה הוא אותו דבר." },
    { en: "[[person:james-dewar|James Dewar]] made it in 1892 to keep liquid air from boiling away. Heat has three ways to cross a gap: through the matter in it, with moving matter, and as radiation. A vacuum closes the first two, and silver closes most of the third. What remains is the neck, where the two walls must meet.", he: "[[person:james-dewar|ג׳יימס דיואר]] בנה אותו ב־1892 כדי שאוויר נוזלי לא ירתח וייעלם. לחום יש שלוש דרכים לחצות רווח: דרך החומר שבו, יחד עם חומר שנע, וכקרינה. ריק חוסם את שתי הראשונות, וכסף חוסם את רוב השלישית. מה שנשאר הוא הצוואר, שבו שתי הדפנות חייבות להיפגש." },
    {
      scene: "FlaskLeakScene",
      caption: { en: "How each part of the flask cuts the heat that gets in. Build the flask up from plain glass: a second wall, a vacuum, silver. The scale beside it shows the heat in watts, by powers of ten. Then fill in helium, and stand the flask in liquid nitrogen.", he: "איך כל חלק של הכלי מקטין את החום שנכנס. בנו את הכלי צעד אחר צעד מזכוכית פשוטה: דופן שנייה, ריק, כסף. הסקלה שלידו מראה את החום בוואטים, בחזקות של עשר. אחר כך מלאו הליום, והעמידו את הכלי בתוך חנקן נוזלי." },
    },
    { en: "In the simple flask of the figure a litre of liquid nitrogen would be gone in 20 minutes with one wall of glass. With both walls, the vacuum and the silver it lasts more than three days. Such vessels made it possible to save up one liquid gas and use it to make a colder one.", he: "בכלי הפשוט שבאיור ליטר של חנקן נוזלי היה נעלם בתוך 20 דקות עם דופן זכוכית אחת. עם שתי הדפנות, הריק והכסף הוא מחזיק יותר משלושה ימים. כלים כאלה אפשרו לאגור גז נוזלי אחד ולהשתמש בו כדי להפיק גז נוזלי קר ממנו." },
  ],
  sections: [
    {
      title: { en: "Three ways for heat, three obstacles", he: "שלוש דרכים לחום, שלושה מכשולים" },
      blocks: [
        { en: "**Through the gas.** Air in the gap takes heat from the warm wall to the cold one by [[term:thermal-conduction|conduction]] and, if there is room, by [[term:convection|convection]]. Pump the air out, and nothing is left to carry it.", he: "**דרך הגז.** האוויר שברווח מעביר חום מהדופן החמה לקרה ב[[term:thermal-conduction|הולכה]], ואם יש מספיק מקום גם ב[[term:convection|הסעה]]. שאבו את האוויר, ולא נשאר מה שיישא את החום." },
        { en: "**As radiation.** Every surface sends out [[term:thermal-radiation|heat rays]], and those cross empty space. A wall at 300 K sends out about 460 W from each square metre if it is a perfect radiator, and glass comes close to that. Silver gives off and takes in only about 2 % as much. With silver on both walls the exchange falls about eighty times.", he: "**כקרינה.** כל משטח פולט [[term:thermal-radiation|קרינת חום]], והיא חוצה גם מקום ריק. דופן ב־⁦300 K⁩ פולטת בערך ⁦460 W⁩ מכל מטר רבוע אם היא פולטת מושלמת, וזכוכית קרובה לזה. כסף פולט ובולע רק בערך ⁦2 %⁩ מזה. כששתי הדפנות מצופות בכסף, חילופי הקרינה קטנים בערך פי שמונים." },
        { en: "**Down the neck.** The inner vessel has to be held somewhere. In a glass flask the walls join at the rim, and heat creeps down the glass. A long, thin neck keeps this small. In the silvered flask of the figure it is as large a leak as the walls. The cold vapour that rises past the neck helps, since it carries part of that heat out again.", he: "**דרך הצוואר.** את הכלי הפנימי צריך להחזיק במקום כלשהו. בכלי זכוכית הדפנות מתחברות בשפה, וחום זוחל לאורך הזכוכית. צוואר ארוך ודק שומר על הדליפה הזאת קטנה. בכלי המוכסף שבאיור היא גדולה כמו הדליפה דרך הדפנות. האדים הקרים שעולים לאורך הצוואר עוזרים, כי הם מוציאים בחזרה חלק מהחום הזה." },
      ],
    },
    {
      title: { en: "How empty is empty enough?", he: "כמה ריק הוא ריק מספיק?" },
      blocks: [
        { en: "One would think that half a vacuum gives half the protection. It does not. Pump out 99.9 % of the air, and what is left still carries almost as much heat across a narrow gap as before.", he: "אפשר לחשוב שחצי ריק נותן חצי הגנה. זה לא כך. שאבו ⁦99.9 %⁩ מהאוויר, ומה שנשאר עדיין מעביר דרך רווח צר כמעט אותו חום כמו קודם." },
        { en: "The reason is the [[term:mean-free-path|mean free path]], the distance a molecule flies between two collisions. In thinner air fewer molecules carry heat, but each flies further before it hands its energy on. The two changes cancel. Only when the path is as long as the gap is wide does this end. Then molecules fly straight from wall to wall, and fewer molecules mean less heat.", he: "הסיבה היא [[term:mean-free-path|המהלך החופשי הממוצע]], המרחק שמולקולה עוברת בין שתי התנגשויות. באוויר דליל יותר פחות מולקולות נושאות חום, אבל כל אחת עפה רחוק יותר לפני שהיא מוסרת את האנרגיה שלה. שני השינויים מתקזזים. זה נגמר רק כשהמהלך ארוך כמו רוחב הרווח. אז המולקולות עפות ישר מדופן לדופן, ופחות מולקולות פירושן פחות חום." },
        {
          scene: "EmptyingGapScene",
          caption: { en: "Thinner air insulates no better, until it is nearly gone. Heat through the gap against the pressure of the air left in it, both on scales of powers of ten. Lower the pressure slowly, and watch the free path of a molecule grow to the width of the gap.", he: "אוויר דליל יותר לא מבודד טוב יותר, עד שכמעט לא נשאר ממנו. החום שעובר ברווח מול הלחץ של האוויר שנשאר בו, שניהם בסקלות של חזקות עשר. הורידו את הלחץ לאט, וראו איך המהלך החופשי של מולקולה גדל עד לרוחב הרווח." },
        },
        { en: "For a gap of 5 mm that happens near 1 Pa, a hundred-thousandth of the pressure of the air. The leak through the air drops below the radiation of silvered walls only near a hundredth of a pascal. So the vacuum has to be very good, and it has to stay good for years. In a cold flask charcoal helps: when cold it soaks up stray gas, as Dewar found.", he: "ברווח של ⁦5 mm⁩ זה קורה ליד ⁦1 Pa⁩, חלק אחד מ־100,000 של לחץ האוויר. הדליפה דרך האוויר יורדת מתחת לקרינה של דפנות מוכספות רק ליד מאית הפסקל. לכן הריק צריך להיות טוב מאוד, ולהישאר טוב במשך שנים. בכלי קר עוזר פחם: כשהוא קר הוא סופג שאריות של גז, כפי שגילה דיואר." },
      ],
    },
    {
      title: { en: "From the laboratory to the picnic", he: "מהמעבדה אל הפיקניק" },
      blocks: [
        { en: "Dewar took no patent. In 1903 the German glassblower Reinhold Burger patented a flask for daily use, and in 1904 he registered a name for it, Thermos. Dewar went to court over the invention and lost.", he: "דיואר לא רשם פטנט. ב־1903 רשם מנפח הזכוכית הגרמני ריינהולד בורגר פטנט על כלי לשימוש יומיומי, וב־1904 רשם לו שם, תרמוס. דיואר הלך לבית המשפט בעניין ההמצאה והפסיד." },
        { en: "Laboratories still say *dewar*. Large ones are tanks of metal. Those for liquid helium often put more obstacles in the way of radiation: many thin reflecting sheets in the vacuum, or a jacket of liquid nitrogen round the inner vessel. The radiation of a wall grows as $T^4$, so a wall at 77 K instead of 300 K sends out over 200 times less.", he: "במעבדות אומרים עד היום *דיואר*. כלי דיואר גדולים הם מכלי מתכת. באלה שמיועדים להליום נוזלי מוסיפים לעיתים קרובות עוד מכשולים בדרכה של הקרינה: הרבה יריעות דקות ומחזירות בתוך הריק, או מעטפת של חנקן נוזלי סביב הכלי הפנימי. הקרינה של דופן גדלה כמו $T^4$, ולכן הקרינה של דופן ב־⁦77 K⁩ חלשה יותר מפי 200 מזו של דופן ב־⁦300 K⁩." },
        { en: "One rule goes with all of them: never close a flask of liquefied gas tightly. No insulation is perfect, the liquid goes on boiling, and a litre of liquid nitrogen becomes almost 700 litres of gas. A sealed vessel can burst. How the cold liquids were won is told in our topic on [[/thermodynamics/the-approach-to-absolute-zero|the approach to absolute zero]].", he: "כלל אחד נכון לכולם: לעולם לא אוטמים כלי שיש בו גז נוזלי. אין בידוד מושלם, הנוזל ממשיך לרתוח, וליטר של חנקן נוזלי נעשה כמעט 700 ליטרים של גז. כלי אטום יכול להתפוצץ. איך הפיקו את הנוזלים הקרים מסופר בעמוד [[/thermodynamics/the-approach-to-absolute-zero|הדרך אל האפס המוחלט]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "q = \\frac{\\sigma\\left(T_h^4 - T_c^4\\right)}{2/\\varepsilon - 1}",
      text: { en: "Radiation between two close walls, for each square metre. The emissivity ε is the share of heat rays that a surface gives off and takes in: about 0.02 for silver, 0.9 for glass. σ is the Stefan–Boltzmann constant.", he: "קרינה בין שתי דפנות קרובות, לכל מטר רבוע. האמיסיביות ⁦ε⁩ היא החלק מקרינת החום שמשטח פולט ובולע: בערך 0.02 בכסף, 0.9 בזכוכית. ⁦σ⁩ הוא קבוע סטפן–בולצמן." },
      topic: { branchSlug: "thermodynamics", topicSlug: "how-heat-travels" },
    },
    {
      tex: "\\dot Q = \\frac{k\\,A\\,(T_h - T_c)}{L}",
      text: { en: "Heat per second along the neck, for a material of conductivity k, cross-section A and length L. Long, thin and badly conducting is best.", he: "החום שעובר בשנייה לאורך הצוואר, לחומר עם מוליכות ⁦k⁩, שטח חתך ⁦A⁩ ואורך ⁦L⁩. הטוב ביותר הוא צוואר ארוך, דק ומוליך גרוע." },
      topic: { branchSlug: "thermodynamics", topicSlug: "how-heat-travels" },
    },
    {
      tex: "t = \\frac{m\\,L_v}{\\dot Q}",
      text: { en: "How long a liquid of mass m lasts, when heat comes in at a steady rate. L_v is the latent heat of boiling per kilogram.", he: "כמה זמן מחזיק נוזל במסה ⁦m⁩, כשחום נכנס בקצב קבוע. ⁦L_v⁩ הוא החום הכמוס של הרתיחה לקילוגרם." },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
  ],
  table: {
    title: { en: "How long a litre lasts", he: "כמה זמן מחזיק ליטר" },
    intro: { en: "Calculated for the silvered one-litre flask of the first figure, standing in a room at 300 K: walls of 0.05 m² and a glass neck 10 cm long. Real flasks differ.", he: "חושב לכלי המוכסף של ליטר אחד מהאיור הראשון, שעומד בחדר ב־⁦300 K⁩: דפנות בשטח ⁦0.05 m²⁩ וצוואר זכוכית באורך ⁦10 cm⁩. כלים אמיתיים שונים מזה." },
    header: [
      { en: "Liquid", he: "הנוזל" },
      { en: "Boils at", he: "רותח ב־" },
      { en: "Heat to boil a litre away", he: "החום שמרתיח ליטר שלם" },
      { en: "A litre lasts", he: "ליטר מחזיק" },
    ],
    rows: [
      [
        { en: "Oxygen", he: "חמצן" },
        { en: "90.2 K", he: "⁦90.2 K⁩" },
        { en: "243 kJ", he: "⁦243 kJ⁩" },
        { en: "5.7 days", he: "5.7 ימים" },
      ],
      [
        { en: "Nitrogen", he: "חנקן" },
        { en: "77.4 K", he: "⁦77.4 K⁩" },
        { en: "161 kJ", he: "⁦161 kJ⁩" },
        { en: "3.6 days", he: "3.6 ימים" },
      ],
      [
        { en: "Hydrogen", he: "מימן" },
        { en: "20.4 K", he: "⁦20.4 K⁩" },
        { en: "31.8 kJ", he: "⁦31.8 kJ⁩" },
        { en: "15 hours", he: "15 שעות" },
      ],
      [
        { en: "Helium", he: "הליום" },
        { en: "4.22 K", he: "⁦4.22 K⁩" },
        { en: "2.56 kJ", he: "⁦2.56 kJ⁩" },
        { en: "70 minutes", he: "70 דקות" },
      ],
      [
        { en: "Helium, in a bath of liquid nitrogen", he: "הליום, באמבט של חנקן נוזלי" },
        { en: "4.22 K", he: "⁦4.22 K⁩" },
        { en: "2.56 kJ", he: "⁦2.56 kJ⁩" },
        { en: "7.6 hours", he: "7.6 שעות" },
      ],
    ],
  },
  timeline: [
    {
      year: "1872",
      title: { en: "A vacuum jacket", he: "מעטפת ריק" },
      text: { en: "At Edinburgh Dewar and Peter Tait use a goblet with an empty space around it to keep things warm.", he: "באדינבורו משתמשים דיואר ופיטר טייט בגביע שסביבו חלל ריק כדי לשמור על חום." },
    },
    {
      year: "1881",
      title: { en: "A teacher's book", he: "ספר של מורה" },
      text: { en: "Adolf Weinhold in Chemnitz describes a flask with a vacuum jacket in his book of physics demonstrations.", he: "אדולף ויינהולד מקמניץ מתאר בספר שלו על הדגמות בפיזיקה כלי עם מעטפת ריק." },
    },
    {
      year: "1892",
      title: { en: "The flask", he: "הכלי" },
      text: { en: "[[person:james-dewar|Dewar]] surrounds liquid air with a vacuum and finds that it boils away at a fifth of the rate. Silver, he finds, cuts what is left to a sixth, so that only a thirtieth of the heat gets in. The flask is shown at the Royal Institution on Christmas Day.", he: "[[person:james-dewar|דיואר]] מקיף אוויר נוזלי בריק ומוצא שהוא מתאדה בחמישית מהקצב. ציפוי כסף, הוא מוצא, מקטין את מה שנשאר לשישית, כך שנכנס רק חלק אחד מ־30 של החום. הכלי מוצג במכון המלכותי ביום חג המולד." },
    },
    {
      year: "1898",
      title: { en: "Liquid hydrogen", he: "מימן נוזלי" },
      text: { en: "Dewar collects liquid hydrogen at 20 K. To keep it he needs his own flask.", he: "דיואר אוסף מימן נוזלי ב־⁦20 K⁩. כדי לשמור עליו הוא צריך את הכלי שלו." },
    },
    {
      year: { en: "1903 to 1904", he: "1903 עד 1904" },
      title: { en: "Thermos", he: "תרמוס" },
      text: { en: "Reinhold Burger patents a flask for everyday use in Germany and registers the name Thermos the year after.", he: "ריינהולד בורגר רושם בגרמניה פטנט על כלי לשימוש יומיומי, ובשנה שאחריה רושם את השם תרמוס." },
    },
    {
      year: "1908",
      title: { en: "Helium", he: "הליום" },
      text: { en: "[[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] makes helium liquid in Leiden, after his technicians have saved up liquid air and liquid hydrogen for it.", he: "[[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] הופך הליום לנוזל בליידן, אחרי שהטכנאים שלו אגרו לשם כך אוויר נוזלי ומימן נוזלי." },
    },
  ],
  questions: [
    {
      question: { en: "What is a Dewar flask used for?", he: "למה משמש כלי דיואר?" },
      answer: { en: "To store and carry very cold liquids such as liquid nitrogen, oxygen and helium. In the household the same vessel keeps drinks hot or cold.", he: "לאגירה ולהובלה של נוזלים קרים מאוד, כמו חנקן, חמצן והליום נוזליים. בבית אותו כלי שומר על משקאות חמים או קרים." },
    },
    {
      question: { en: "How does a vacuum flask know whether to keep things hot or cold?", he: "איך תרמוס יודע אם לשמור על חום או על קור?" },
      answer: { en: "It does not need to. It slows the flow of heat in either direction. Hot tea loses heat slowly to the room, and a cold drink gains heat slowly from it.", he: "הוא לא צריך לדעת. הוא מאט את זרימת החום בשני הכיוונים. תה חם מאבד חום לאט אל החדר, ומשקה קר מקבל ממנו חום לאט." },
    },
    {
      question: { en: "What is the difference between a Dewar flask and a Thermos?", he: "מה ההבדל בין כלי דיואר לתרמוס?" },
      answer: { en: "None in principle. Dewar's flask was made for the laboratory and is often left open at the top. Thermos is a brand of vacuum flasks for daily use, with a stopper and a tough case.", he: "באופן עקרוני אין הבדל. הכלי של דיואר נועד למעבדה, ולעיתים קרובות הוא פתוח למעלה. תרמוס (⁦Thermos⁩) הוא מותג של כלי ריק לשימוש יומיומי, עם פקק ומעטפת חזקה." },
    },
    {
      question: { en: "Why is the inside silvered?", he: "למה הצד הפנימי מוכסף?" },
      answer: { en: "A vacuum does not stop heat rays. A silver surface reflects them and gives off few of its own. In the flask of the figure, bare glass walls in a vacuum let in about 19 W, silvered ones about a quarter of a watt.", he: "ריק לא עוצר קרינת חום. משטח של כסף מחזיר אותה ופולט מעט משלו. בכלי שבאיור דפנות זכוכית חשופות בריק מכניסות בערך ⁦19 W⁩, ומוכספות בערך רבע ואט." },
    },
    {
      question: { en: "Why does a vacuum flask still lose heat?", he: "למה תרמוס בכל זאת מאבד חום?" },
      answer: { en: "Through the neck and the stopper, where there is no vacuum, and by the little radiation that silver lets pass. If a flask suddenly keeps nothing warm, air has probably got into the gap.", he: "דרך הצוואר והפקק, שבהם אין ריק, ובגלל מעט הקרינה שהכסף נותן לה לעבור. אם תרמוס מפסיק פתאום לשמור על חום, כנראה נכנס אוויר לרווח שבין הדפנות." },
    },
  ],
  related: ["cryogenics", "thermal-radiation", "thermal-conduction", "convection", "mean-free-path", "latent-heat", "joule-thomson-effect", "absolute-zero"],
  links: [
    {
      url: "https://www.rigb.org/explore-science/explore/collection/james-dewars-vacuum-flask",
      label: { en: "James Dewar's vacuum flask", he: "כלי הריק של ג׳יימס דיואר" },
      publisher: "Royal Institution",
    },
    {
      url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Liquid_Gases",
      label: { en: "Dewar's vessels and what they save, 1911", he: "הכלים של דיואר וכמה הם חוסכים, 1911" },
      publisher: "Encyclopædia Britannica",
    },
    {
      url: "https://en.wikipedia.org/wiki/Vacuum_flask",
      label: { en: "Vacuum flask", he: "תרמוס (כלי ריק)" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/James_Dewar",
      label: { en: "Dewar and the court case against Thermos", he: "דיואר והמשפט נגד תרמוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://de.wikipedia.org/wiki/Adolf_Ferdinand_Weinhold",
      label: { en: "Weinhold's flask of 1881 (in German)", he: "הכלי של ויינהולד מ־1881 (בגרמנית)" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermos_LLC",
      label: { en: "Burger's patent and the name Thermos", he: "הפטנט של בורגר והשם תרמוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Cryogenic_storage_dewar",
      label: { en: "Storing liquefied gases safely", he: "אחסון בטוח של גזים נוזליים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Multi-layer_insulation",
      label: { en: "Reflecting layers in a vacuum", he: "שכבות מחזירות בתוך ריק" },
      publisher: "Wikipedia",
    },
    {
      url: "https://coolprop.org/",
      label: { en: "Tables of measured fluid properties", he: "טבלאות של תכונות מדודות של זורמים" },
      publisher: "CoolProp",
    },
  ],
};
