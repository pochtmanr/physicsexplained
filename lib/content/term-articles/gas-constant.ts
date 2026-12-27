import type { TermArticle } from "./types";

export const gasConstant: TermArticle = {
  seo: {
    title: { en: "Gas Constant R: Value, Units and What It Means", he: "קבוע הגזים R: ערך, יחידות ומה הוא אומר" },
    description: { en: "The gas constant R is 8.314 J/(mol·K), the same for every gas. What it means, its value in other units, how it was measured, and why it is now exact.", he: "קבוע הגזים R הוא ⁦8.314 J/(mol·K)⁩, זהה לכל הגזים. מה הוא אומר, הערך שלו ביחידות אחרות, איך מדדו אותו ולמה הוא מדויק היום." },
  },
  definition: [
    { en: "The gas constant $R$ is the number that links the pressure, volume and temperature of one mole of any thin gas: $R = PV/nT = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K})$. It is the $R$ in the [[term:ideal-gas-law|ideal gas law]], $PV = nRT$.", he: "קבוע הגזים $R$ הוא המספר שמקשר בין הלחץ, הנפח והטמפרטורה של מול אחד של כל גז דליל: $R = PV/nT = 8.314\\ \\text{J}/(\\text{mol}\\cdot\\text{K})$. זה ה־$R$ שב[[term:ideal-gas-law|חוק הגז האידאלי]], $PV = nRT$." },
    { en: "What is remarkable about it is that there is only one. Hydrogen, nitrogen and carbon dioxide have molecules of quite different mass and shape. Yet one [[term:mole|mole]] of each, at the same temperature and pressure, takes nearly the same room, so $PV/nT$ comes out nearly the same. For this reason it is also called the *universal* or *molar* gas constant.", he: "מה שמיוחד בו הוא שיש רק אחד. למימן, לחנקן ולפחמן דו־חמצני יש מולקולות שונות מאוד במסה ובצורה. ובכל זאת [[term:mole|מול]] אחד של כל אחד מהם, באותה טמפרטורה ובאותו לחץ, תופס כמעט אותו מקום, ולכן $PV/nT$ יוצא כמעט אותו דבר. בגלל זה קוראים לו גם קבוע הגזים *האוניברסלי* או *המולרי*." },
    { en: "The word “nearly” disappears when the gas gets thinner. The figure does what careful laboratories did: measure at some pressure, measure again at half of it, and draw a line back to no pressure at all.", he: "המילה ״כמעט״ נעלמת ככל שהגז נעשה דליל יותר. האיור עושה מה שעשו מעבדות קפדניות: מודד בלחץ מסוים, מודד שוב בחצי ממנו, ומותח קו לאחור עד לחץ אפס." },
    {
      scene: "GasConstantLimitScene",
      caption: { en: "Four gases, four sets of readings, one constant. At 300 K none of them gives exactly R at a real pressure. Follow any of them towards zero pressure and it arrives at 8.314. The dashed line shows how two readings are enough to get close.", he: "ארבעה גזים, ארבע סדרות של קריאות, קבוע אחד. ב־⁦300 K⁩ אף אחד מהם לא נותן בדיוק R בלחץ אמיתי. עקבו אחרי כל אחד מהם אל לחץ אפס, והוא מגיע ל־8.314. הקו המקווקו מראה איך שתי קריאות מספיקות כדי להתקרב." },
    },
    { en: "Since 20 May 2019 the value needs no measuring. $R$ is the product of two constants whose values are fixed by definition, so it is exact: 8.31446261815324 J/(mol·K). In most calculations 8.314 will do.", he: "מאז 20 במאי 2019 אין צורך למדוד את הערך. $R$ הוא המכפלה של שני קבועים שהערכים שלהם נקבעו בהגדרה, ולכן הוא מדויק: ⁦8.31446261815324 J/(mol·K)⁩. ברוב החישובים 8.314 מספיק." },
  ],
  sections: [
    {
      title: { en: "What a joule per mole and kelvin means", he: "מה פירוש ג׳אול למול ולקלווין" },
      blocks: [
        { en: "The units say what $R$ is. Pressure times volume is an energy, so $R$ is an energy for each mole and each kelvin. Warm one mole of gas by one kelvin at constant pressure, and it swells and pushes the air around it aside. The work it does is 8.314 joules, for every gas that is thin enough, whatever the pressure.", he: "היחידות אומרות מהו $R$. לחץ כפול נפח הוא אנרגיה, ולכן $R$ הוא אנרגיה לכל מול ולכל קלווין. חממו מול אחד של גז בקלווין אחד בלחץ קבוע, והוא מתנפח ודוחק הצידה את האוויר שסביבו. העבודה שהוא עושה היא 8.314 ג׳אול, לכל גז דליל מספיק, ויהיה הלחץ אשר יהיה." },
        { en: "That is why $R$ shows up in heat capacities. A gas heated at constant pressure must be paid for twice, once for its own warming and once for this work. So its molar heat capacity $C_P$ is larger than $C_V$, the one at constant volume, by exactly $R$. This is Mayer's relation, and it holds for any ideal gas, however complicated its molecules are.", he: "לכן $R$ מופיע בקיבולי חום. על גז שמתחמם בלחץ קבוע משלמים פעמיים, פעם על החימום שלו עצמו ופעם על העבודה הזאת. לכן קיבול החום המולרי שלו $C_P$ גדול מ־$C_V$, זה שבנפח קבוע, בדיוק ב־$R$. זהו יחס מאייר, והוא מתקיים בכל גז אידאלי, מסובכות ככל שיהיו המולקולות שלו." },
        {
          scene: "HeatCapacityPairScene",
          caption: { en: "The gap between the two heat capacities is always R. Both curves climb as the molecules begin to turn and to vibrate, and each gas has its own pair. The band between them keeps the same height, 8.31 joules per mole and kelvin, in every gas and at every temperature.", he: "הפער בין שני קיבולי החום הוא תמיד R. שתי העקומות עולות כשהמולקולות מתחילות להסתובב ולרטוט, ולכל גז יש זוג משלו. הרצועה שביניהן שומרת על אותו גובה, 8.31 ג׳אול למול ולקלווין, בכל גז ובכל טמפרטורה." },
        },
        { en: "The heat capacities themselves are built from $R$ too. Helium has $C_V = \\tfrac32 R$, or 12.5 J/(mol·K), and many solids at room temperature come near $3R$, or 24.9, the [[term:dulong-petit-law|law of Dulong and Petit]].", he: "גם קיבולי החום עצמם בנויים מ־$R$. להליום יש $C_V = \\tfrac32 R$, כלומר ⁦12.5 J/(mol·K)⁩, ומוצקים רבים בטמפרטורת החדר מתקרבים ל־$3R$, כלומר 24.9, לפי [[term:dulong-petit-law|חוק דולון–פטי]]." },
      ],
    },
    {
      title: { en: "R and the Boltzmann constant", he: "R וקבוע בולצמן" },
      blocks: [
        { en: "$R$ belongs to a mole. Divide it by the number of particles in a mole, [[term:avogadro-number|Avogadro's number]], and you get the constant that belongs to a single molecule, the [[term:boltzmann-constant|Boltzmann constant]]: $k_B = R/N_A = 1.380649 \\times 10^{-23}$ J/K. They are one constant on two scales. Chemists, who weigh out moles, mostly use $R$. Physicists, who think of single molecules, mostly use $k_B$.", he: "$R$ שייך למול. חלקו אותו במספר החלקיקים שבמול, [[term:avogadro-number|מספר אבוגדרו]], ותקבלו את הקבוע ששייך למולקולה אחת, [[term:boltzmann-constant|קבוע בולצמן]]: $k_B = R/N_A = 1.380649 \\times 10^{-23}$ ג׳אול לקלווין. זה קבוע אחד בשני קני מידה. כימאים, ששוקלים מולים, משתמשים בדרך כלל ב־$R$. פיזיקאים, שחושבים על מולקולות בודדות, משתמשים בדרך כלל ב־$k_B$." },
        { en: "So $R$ is about warmth and amount more than about gases. $RT$ is the typical thermal energy of a mole: 2494 joules at 300 K. That is why $R$ appears in the [[term:arrhenius-equation|Arrhenius equation]] for the speed of chemical reactions, in the voltage of a battery and in the osmotic pressure of a solution, where there may be no gas at all.", he: "לכן $R$ נוגע לחום ולכמות יותר משהוא נוגע לגזים. $RT$ הוא האנרגיה התרמית האופיינית של מול: 2494 ג׳אול ב־⁦300 K⁩. בגלל זה $R$ מופיע ב[[term:arrhenius-equation|משוואת ארניוס]] למהירות של תגובות כימיות, במתח של סוללה ובלחץ האוסמוטי של תמיסה, גם במקומות שאולי אין בהם גז בכלל." },
      ],
    },
    {
      title: { en: "Choosing the right value", he: "איך בוחרים את הערך הנכון" },
      blocks: [
        { en: "The number depends on the units. Use 8.314 with pascals and cubic metres, or with kilopascals and litres. Use 0.08206 with atmospheres and litres, and 0.08314 with bars and litres. The temperature is always in kelvin.", he: "המספר תלוי ביחידות. השתמשו ב־8.314 עם פסקל ומטר מעוקב, או עם קילו־פסקל וליטר. השתמשו ב־0.08206 עם אטמוספרה וליטר, וב־0.08314 עם ⁦bar⁩ וליטר. הטמפרטורה תמיד בקלווין." },
        { en: "Engineers often use a different constant with the same letter: the *specific* gas constant, $R$ divided by the molar mass of the gas. It belongs to a kilogram instead of a mole and is different for each gas. For dry air it is 287 J/(kg·K). If a formula has mass or density in it and no moles, this is probably the one that is meant.", he: "מהנדסים משתמשים לעיתים קרובות בקבוע אחר עם אותה אות: קבוע הגזים *הסגולי*, $R$ חלקי המסה המולרית של הגז. הוא שייך לקילוגרם ולא למול, ושונה בכל גז. באוויר יבש הוא ⁦287 J/(kg·K)⁩. אם בנוסחה יש מסה או צפיפות ואין מולים, כנראה שאליו מתכוונים." },
      ],
    },
    {
      title: { en: "From R for each gas to R for all", he: "מ־R לכל גז ל־R לכולם" },
      blocks: [
        { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] wrote the first form of the gas law in 1834, with the letter $R$ in it. He never said why he chose that letter. It may stand for a French word for ratio, or for nothing. It is sometimes said to honour Henri Victor Regnault, whose careful measurements were used later to work out its value, but in 1834 those measurements did not exist.", he: "[[person:benoit-clapeyron|בנואה קלפרון]] כתב את הצורה הראשונה של חוק הגזים ב־1834, ובה האות $R$. הוא מעולם לא אמר למה בחר באות הזאת. אולי היא מייצגת מילה צרפתית ליחס, ואולי אינה מייצגת דבר. לפעמים אומרים שהיא לכבודו של אנרי ויקטור רניו, שמהמדידות הקפדניות שלו חישבו אחר כך את הערך, אבל ב־1834 המדידות האלה עוד לא היו קיימות." },
        { en: "Clapeyron counted gas by mass, so his $R$ was a different number for each gas. August Horstmann rewrote the law in 1873 for the amount that chemists call a mole, and the many constants became one. Dmitri Mendeleev arrived at the same idea in 1874 and worked out a value within 0.3% of today's.", he: "קלפרון ספר גז לפי מסה, ולכן ה־$R$ שלו היה מספר אחר לכל גז. אוגוסט הורסטמן כתב את החוק מחדש ב־1873 לכמות שכימאים קוראים לה מול, והקבועים הרבים נעשו אחד. דמיטרי מנדלייב הגיע לאותו רעיון ב־1874 וחישב ערך שקרוב לערך של היום עד כדי 0.3%." },
        { en: "The last great measurement did not use pressure and volume. In a gas the speed of sound depends on $R$, the temperature and the molar mass. In 1988 a group at the National Bureau of Standards in the United States let argon ring inside a metal sphere of three litres, found the notes it answered to, and got $R$ to within 1.7 parts in a million. They had been spurred on by a British result of 1976 that was too high by 159 parts in a million and was corrected two years later. In 2019 the matter was closed: $k_B$ and $N_A$ were given fixed values, and $R$ with them.", he: "המדידה הגדולה האחרונה לא השתמשה בלחץ ובנפח. בגז מהירות הקול תלויה ב־$R$, בטמפרטורה ובמסה המולרית. ב־1988 גרמה קבוצה בלשכה הלאומית לתקנים של ארצות הברית לארגון להדהד בתוך כדור מתכת של שלושה ליטרים, מצאה את הצלילים שהוא נענה להם, וקיבלה את $R$ בדיוק של 1.7 חלקים למיליון. דרבנה אותה תוצאה בריטית מ־1976, שהייתה גבוהה מדי ב־159 חלקים למיליון ותוקנה שנתיים אחר כך. ב־2019 העניין נסגר: ל־$k_B$ ול־$N_A$ נקבעו ערכים קבועים, ואיתם גם ל־$R$." },
      ],
    },
  ],
  formulas: [
    {
      tex: "PV = nRT",
      text: { en: "The ideal gas law, where R is the constant for n moles. One mole at 300 K and 101,325 Pa fills 8.314 × 300 / 101,325 = 0.0246 m³.", he: "חוק הגז האידאלי, שבו R הוא הקבוע ל־n מולים. מול אחד ב־⁦300 K⁩ וב־⁦101,325 Pa⁩ ממלא ⁦8.314 × 300 / 101,325 = 0.0246 m³⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "R = N_A\\,k_B",
      text: { en: "The constant of a mole is the constant of one molecule times the number of molecules in a mole. Both factors are exact.", he: "הקבוע של מול הוא הקבוע של מולקולה אחת כפול מספר המולקולות במול. שני הגורמים מדויקים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "R = \\lim_{P\\to 0}\\frac{PV}{nT}",
      text: { en: "How R is found from a real gas: measure at lower and lower pressures and see where the result is heading.", he: "כך מוצאים את R מגז אמיתי: מודדים בלחצים נמוכים יותר ויותר ורואים לאן התוצאה הולכת." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "C_P - C_V = R",
      text: { en: "Mayer's relation for one mole of an ideal gas. The extra heat at constant pressure is the work of expansion.", he: "יחס מאייר למול אחד של גז אידאלי. החום הנוסף בלחץ קבוע הוא עבודת ההתפשטות." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "R_{\\text{s}} = \\frac{R}{M}",
      text: { en: "The specific gas constant of a gas of molar mass M, for calculations by mass: the pressure is the density times this constant times T. For air 8.314 / 0.02896 = 287 J/(kg·K).", he: "קבוע הגזים הסגולי של גז בעל מסה מולרית M, לחישובים לפי מסה: הלחץ הוא הצפיפות כפול הקבוע הזה כפול T. לאוויר ⁦8.314 / 0.02896 = 287 J/(kg·K)⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
  ],
  table: {
    title: { en: "The gas constant in different units", he: "קבוע הגזים ביחידות שונות" },
    intro: { en: "The first five rows are one constant in different clothes. The others are specific gas constants, worked out as R divided by the molar mass; they differ from gas to gas.", he: "חמש השורות הראשונות הן קבוע אחד בלבוש שונה. האחרות הן קבועי גזים סגוליים, שחושבו כ־R חלקי המסה המולרית; הם שונים מגז לגז." },
    header: [{ en: "Used with", he: "משמש עם" }, { en: "Value", he: "ערך" }, { en: "Unit", he: "יחידה" }],
    rows: [
      [{ en: "Joules; pascals and cubic metres", he: "ג׳אול; פסקל ומטר מעוקב" }, "8.314463", "J/(mol·K)"],
      [{ en: "Bars and litres", he: "⁦bar⁩ וליטר" }, "0.08314463", "L·bar/(mol·K)"],
      [{ en: "Atmospheres and litres", he: "אטמוספרה וליטר" }, "0.08205737", "L·atm/(mol·K)"],
      [{ en: "Millimetres of mercury and litres", he: "מילימטר כספית וליטר" }, "62.3636", "L·mmHg/(mol·K)"],
      [{ en: "Thermochemical calories", he: "קלוריה תרמוכימית" }, "1.987204", "cal/(mol·K)"],
      [{ en: "Dry air, by mass", he: "אוויר יבש, לפי מסה" }, "287.1", "J/(kg·K)"],
      [{ en: "Water vapour, by mass", he: "אדי מים, לפי מסה" }, "461.5", "J/(kg·K)"],
      [{ en: "Carbon dioxide, by mass", he: "פחמן דו־חמצני, לפי מסה" }, "188.9", "J/(kg·K)"],
      [{ en: "Helium, by mass", he: "הליום, לפי מסה" }, "2077", "J/(kg·K)"],
      [{ en: "Hydrogen, by mass", he: "מימן, לפי מסה" }, "4124", "J/(kg·K)"],
    ],
  },
  timeline: [
    {
      year: "1834",
      title: { en: "The letter appears", he: "האות מופיעה" },
      text: { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] writes pv = R(267 + t). His R has a different value for each gas.", he: "[[person:benoit-clapeyron|בנואה קלפרון]] כותב ⁦pv = R(267 + t)⁩. ל־R שלו יש ערך אחר לכל גז." },
    },
    {
      year: "1850",
      title: { en: "Better numbers", he: "מספרים טובים יותר" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] uses the measurements of Henri Victor Regnault and replaces 267 by 273.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] משתמש במדידות של אנרי ויקטור רניו ומחליף את 267 ב־273." },
    },
    {
      year: "1873",
      title: { en: "One R for all gases", he: "R אחד לכל הגזים" },
      text: { en: "August Horstmann writes the law for one molecular weight of gas, so that R no longer depends on the kind.", he: "אוגוסט הורסטמן כותב את החוק למשקל מולקולרי אחד של גז, ולכן R כבר לא תלוי בסוג הגז." },
    },
    {
      year: "1874",
      title: { en: "Mendeleev", he: "מנדלייב" },
      text: { en: "Dmitri Mendeleev reports the same step independently in Russia, and works out the value to within 0.3%.", he: "דמיטרי מנדלייב מדווח על אותו צעד ברוסיה, באופן בלתי תלוי, ומחשב את הערך בדיוק של 0.3%." },
    },
    {
      year: "1976",
      title: { en: "A wrong turn", he: "פנייה לא נכונה" },
      text: { en: "A British group reports an R that is 159 parts in a million too high. It is corrected in 1978.", he: "קבוצה בריטית מדווחת על R שגבוה מדי ב־159 חלקים למיליון. הוא מתוקן ב־1978." },
    },
    {
      year: "1988",
      title: { en: "Argon in a sphere", he: "ארגון בכדור" },
      text: { en: "A group at the National Bureau of Standards measures R by the speed of sound in argon, to 1.7 parts in a million.", he: "קבוצה בלשכה הלאומית לתקנים של ארצות הברית מודדת את R לפי מהירות הקול בארגון, בדיוק של 1.7 חלקים למיליון." },
    },
    {
      year: "2019",
      title: { en: "Exact", he: "מדויק" },
      text: { en: "From 20 May the Boltzmann and Avogadro constants have fixed values. Their product is R.", he: "מ־20 במאי יש לקבוע בולצמן ולקבוע אבוגדרו ערכים קבועים. המכפלה שלהם היא R." },
    },
  ],
  questions: [
    {
      question: { en: "What is the value of the gas constant R?", he: "מה הערך של קבוע הגזים R?" },
      answer: { en: "8.314 J/(mol·K), or in full 8.31446261815324. With litres and atmospheres it is 0.08206 L·atm/(mol·K).", he: "⁦8.314 J/(mol·K)⁩, ובמלואו 8.31446261815324. עם ליטר ואטמוספרה הוא ⁦0.08206 L·atm/(mol·K)⁩." },
    },
    {
      question: { en: "Why is the gas constant the same for all gases?", he: "למה קבוע הגזים זהה לכל הגזים?" },
      answer: { en: "In a thin gas the molecules are too far apart to notice one another, so their kind does not matter, only their number and the temperature. A mole always holds the same number.", he: "בגז דליל המולקולות רחוקות מכדי להשפיע זו על זו, ולכן הסוג שלהן לא משנה, רק המספר שלהן והטמפרטורה. במול יש תמיד אותו מספר." },
    },
    {
      question: { en: "What is the difference between R and k?", he: "מה ההבדל בין R ל־k?" },
      answer: { en: "The scale. R is for one mole and k, the Boltzmann constant, for one molecule. R is 6.02214076 × 10²³ times k.", he: "קנה המידה. R הוא למול אחד, ו־k, קבוע בולצמן, למולקולה אחת. R הוא ⁦6.02214076 × 10²³⁩ כפול k." },
    },
    {
      question: { en: "Which value of R should I use?", he: "באיזה ערך של R להשתמש?" },
      answer: { en: "Match the units of your pressure and volume: 8.314 for pascals and cubic metres or for energy in joules, 0.08206 for atmospheres and litres, 0.08314 for bars and litres.", he: "התאימו ליחידות של הלחץ והנפח שלכם: 8.314 לפסקל ומטר מעוקב או לאנרגיה בג׳אול, 0.08206 לאטמוספרה וליטר, 0.08314 ל־⁦bar⁩ וליטר." },
    },
    {
      question: { en: "Is the gas constant exact?", he: "האם קבוע הגזים מדויק?" },
      answer: { en: "Yes, since 2019. It is the product of the Avogadro constant and the Boltzmann constant, and both have been given fixed values in the SI.", he: "כן, מאז 2019. הוא המכפלה של קבוע אבוגדרו בקבוע בולצמן, ולשניהם נקבעו ערכים קבועים במערכת היחידות ⁦SI⁩." },
    },
  ],
  related: ["ideal-gas-law", "boltzmann-constant", "mole", "avogadro-number", "cv-cp", "molar-heat-capacity", "compressibility-factor", "arrhenius-equation"],
  links: [
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?r",
      label: { en: "Molar gas constant, CODATA value", he: "קבוע הגזים המולרי, ערך ⁦CODATA⁩" },
      publisher: "NIST",
    },
    {
      url: "https://homepages.uc.edu/~jensenwb/reprints/100.%20Gas%20Constant.pdf",
      label: { en: "Jensen, The Universal Gas Constant R: Clapeyron, Clausius, Regnault and Horstmann", he: "ינסן, קבוע הגזים האוניברסלי R: קלפרון, קלאוזיוס, רניו והורסטמן" },
      publisher: "Journal of Chemical Education, 2003",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/sp958-lide/339-343.pdf",
      label: { en: "Measurement of the universal gas constant using an acoustic resonator", he: "מדידה של קבוע הגזים האוניברסלי בעזרת מהוד אקוסטי" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gas_constant",
      label: { en: "The gas constant: units, specific gas constants, Mendeleev", he: "קבוע הגזים: יחידות, קבועי גזים סגוליים, מנדלייב" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nist.gov/pml/special-publication-330/sp-330-section-2",
      label: { en: "The constants fixed in 2019 (SP 330)", he: "הקבועים שנקבעו ב־2019 (⁦SP 330⁩)" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Nernst_equation",
      label: { en: "R in the voltage of an electrochemical cell", he: "R במתח של תא אלקטרוכימי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Osmotic_pressure",
      label: { en: "R in the osmotic pressure of a solution", he: "R בלחץ האוסמוטי של תמיסה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Volumes of the four gases at 300 K in the first figure", he: "הנפחים של ארבעת הגזים ב־⁦300 K⁩ באיור הראשון" },
      publisher: "NIST Chemistry WebBook",
    },
  ],
};
