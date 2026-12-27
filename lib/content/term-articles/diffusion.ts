import type { TermArticle } from "./types";

const TOPIC = { branchSlug: "thermodynamics", topicSlug: "brownian-motion" } as const;

export const diffusion: TermArticle = {
  seo: {
    title: { en: "What Is Diffusion? Fick's Law, Speed and Real Examples", he: "מהי דיפוזיה? חוק פיק, מהירות ודוגמאות מהחיים" },
    description: { en: "Diffusion is the spreading of a substance by the random motion of its molecules. Fick's law, how long it takes, a table of coefficients and examples.", he: "דיפוזיה היא התפשטות של חומר בזכות התנועה האקראית של המולקולות שלו. חוק פיק, כמה זמן היא נמשכת, טבלת מקדמים ודוגמאות." },
  },
  definition: [
    { en: "Diffusion is the spreading of a substance through another by the random motion of its molecules. Drop a crystal of dye into still water and leave it alone. The colour creeps outward, day after day, from where there is much of it to where there is little, until it is the same everywhere.", he: "דיפוזיה היא התפשטות של חומר אחד בתוך אחר בזכות התנועה האקראית של המולקולות שלו. הפילו גביש של צבע למים עומדים והניחו לו. הצבע זוחל החוצה, יום אחרי יום, מהמקום שבו יש ממנו הרבה למקום שבו יש מעט, עד שהוא שווה בכל מקום." },
    { en: "Nothing pushes the dye that way. Each molecule wanders without aim, back as often as forth. But more of them set out from the crowded side, simply because more are there. So more cross over than come back, until both sides are equally crowded.", he: "שום דבר לא דוחף את הצבע לשם. כל מולקולה נודדת בלי מטרה, אחורה בתדירות שבה היא נודדת קדימה. אבל מהצד הצפוף יוצאות יותר מולקולות, פשוט כי יש שם יותר. לכן יותר עוברות מאשר חוזרות, עד ששני הצדדים צפופים באותה מידה." },
    {
      scene: "SpreadingDyeScene",
      caption: { en: "Molecules wander over to the clear half, and some wander back. All start in one half of a tank 1 mm long. The bars count how crowded each slice is, and the smooth curve is Fick's law. The crossings never stop. When as many cross one way as the other, the spreading is over.", he: "מולקולות נודדות אל החצי הצלול, וחלקן נודדות בחזרה. כולן מתחילות בחצי אחד של מכל באורך ⁦1 mm⁩. העמודות סופרות כמה צפופה כל פרוסה, והעקומה החלקה היא חוק פיק. המעברים לא נפסקים אף פעם. כשמספר העוברות בכיוון אחד שווה למספר העוברות בכיוון האחר, ההתפשטות נגמרה." },
    },
    { en: "Diffusion happens in gases, liquids and even solids. It is quick over the width of a cell and terribly slow over the width of a cup. How quick or slow is told by a single number, the diffusion coefficient $D$.", he: "דיפוזיה מתרחשת בגזים, בנוזלים ואפילו במוצקים. היא מהירה לרוחב של תא ואיטית להחריד לרוחב של כוס. כמה מהירה או איטית, את זה אומר מספר אחד, מקדם הדיפוזיה $D$." },
  ],
  sections: [
    {
      title: { en: "Fick's law", he: "חוק פיק" },
      blocks: [
        { en: "Think of a layer of still water 1 mm thick, with syrup on one side and clean water on the other. How much sugar passes through? Twice the difference in concentration sends twice the sugar. A layer twice as thick lets half as much through. So the stream follows the *slope* of the concentration. In 1855 Adolf Fick, a young anatomist in Zurich, wrote this down as a law.", he: "חשבו על שכבה של מים עומדים בעובי ⁦1 mm⁩, עם סירופ בצד אחד ומים נקיים בצד השני. כמה סוכר עובר? הפרש ריכוז כפול שולח פי שניים סוכר. שכבה עבה פי שניים מעבירה חצי. לכן הזרם הולך לפי ה*שיפוע* של הריכוז. ב־1855 כתב זאת כחוק אדולף פיק, אנטום צעיר בציריך." },
        { en: "In symbols $J = -D\\,\\Delta c/\\Delta x$. Here $J$ is the amount that passes through one square metre in a second, and $\\Delta c/\\Delta x$ is the change of the concentration per metre. The minus sign says that the stream runs downhill. For sugar in water $D = 5.2 \\times 10^{-10}\\ \\text{m}^2/\\text{s}$. With 1 mol per litre on one side of the millimetre and none on the other, about 0.6 kg of sugar passes through a square metre in an hour.", he: "בסמלים, $J = -D\\,\\Delta c/\\Delta x$. כאן $J$ הוא הכמות שעוברת דרך מטר רבוע אחד בשנייה, ו־$\\Delta c/\\Delta x$ הוא השינוי של הריכוז לכל מטר. סימן המינוס אומר שהזרם יורד במדרון. לסוכר במים $D = 5.2 \\times 10^{-10}\\ \\text{m}^2/\\text{s}$. כשיש ⁦1 mol⁩ לליטר בצד אחד של המילימטר ואפס בצד השני, עוברים דרך מטר רבוע בערך ⁦0.6 kg⁩ של סוכר בשעה." },
        { en: "Fick had a model. Heat flows down a slope of temperature in the same way, as [[person:joseph-fourier|Joseph Fourier]] had found, and current down a slope of voltage. The mathematics is the same, and so are the pictures: [[term:thermal-conduction|heat conduction]] is the diffusion of heat. The page on [[/thermodynamics/how-heat-travels|how heat travels]] follows that side of the story.", he: "לפיק היה דגם לחיקוי. חום זורם במורד שיפוע של טמפרטורה באותה דרך, כפי שמצא [[person:joseph-fourier|ז׳וזף פורייה]], וזרם חשמלי במורד שיפוע של מתח. המתמטיקה זהה, וכך גם התמונות: [[term:thermal-conduction|הולכת חום]] היא דיפוזיה של חום. העמוד על [[/thermodynamics/how-heat-travels|איך חום עובר ממקום למקום]] עוקב אחרי הצד הזה של הסיפור." },
      ],
    },
    {
      title: { en: "How long it takes", he: "כמה זמן זה לוקח" },
      blocks: [
        { en: "Every molecule makes a [[term:random-walk|random walk]], so the typical distance grows with the square root of the time: $L = \\sqrt{2Dt}$ along one line. Turn it around and you have the time, $t = L^2/2D$. The square is what matters. Ten times the distance takes a hundred times as long.", he: "כל מולקולה מבצעת [[term:random-walk|הילוך אקראי]], ולכן המרחק האופייני גדל עם השורש של הזמן: $L = \\sqrt{2Dt}$ לאורך קו אחד. הפכו את הנוסחה ויש לכם הזמן, $t = L^2/2D$. הריבוע הוא מה שחשוב. מרחק גדול פי עשרה דורש פי מאה זמן." },
        { en: "Oxygen in water covers 10 µm in 24 milliseconds, 1 mm in 4 minutes, 1 cm in more than 6 hours and 1 m in 7.5 years. A current, however weak, needs only ten times as long for ten times the distance. Over long ways a current always wins.", he: "חמצן במים עובר ⁦10 µm⁩ ב־24 אלפיות השנייה, ⁦1 mm⁩ ב־4 דקות, ⁦1 cm⁩ ביותר מ־6 שעות ו־⁦1 m⁩ ב־7.5 שנים. זרם, חלש ככל שיהיה, צריך רק פי עשרה זמן בשביל מרחק גדול פי עשרה. בדרכים ארוכות זרם תמיד מנצח." },
        {
          scene: "DiffusionClockScene",
          caption: { en: "Diffusion is quick across a cell and hopeless across a room. The steep lines give the time to spread over a distance, for five cases. The dashed line is the time a steady current needs. Where the two cross, both are equally quick. Set the distance, the substance and the speed of the current.", he: "דיפוזיה מהירה לרוחב תא וחסרת תקווה לרוחב חדר. הקווים התלולים נותנים את הזמן שדרוש כדי להתפשט למרחק נתון, בחמישה מקרים. הקו המקווקו הוא הזמן שזרם קבוע צריך. במקום שבו השניים נחתכים, שניהם מהירים באותה מידה. קבעו את המרחק, את החומר ואת מהירות הזרם." },
        },
        { en: "So we stir our tea. Sugar at the bottom of a still cup would need weeks to reach the top. The scent of coffee does not diffuse across the kitchen in a minute either: over 5 m that would take about two weeks. Moving air brings it. The usual classroom example of diffusion, perfume from an opened bottle, is mostly [[term:convection|convection]].", he: "לכן אנחנו בוחשים את התה. סוכר בתחתית של כוס עומדת היה צריך שבועות כדי להגיע למעלה. גם ריח הקפה לא חוצה את המטבח בדיפוזיה בתוך דקה: למרחק של ⁦5 m⁩ זה היה לוקח בערך שבועיים. אוויר בתנועה מביא אותו. הדוגמה הרגילה לדיפוזיה בכיתה, בושם מבקבוק שנפתח, היא בעיקר [[term:convection|הסעה]]." },
        { en: "$D$ depends on what moves and through what. In gases molecules fly freely between collisions, and $D$ is about ten thousand times larger than in water. Small molecules are quicker than large ones, and warmth helps everywhere. For balls in a liquid the [[term:einstein-relation|Einstein relation]] gives the number.", he: "‏$D$ תלוי במה שנע ובמה שהוא נע בתוכו. בגזים מולקולות עפות בחופשיות בין התנגשויות, ו־$D$ גדול בערך פי עשרת אלפים מאשר במים. מולקולות קטנות מהירות מגדולות, וחום עוזר בכל מקום. לכדורים בנוזל נותן את המספר [[term:einstein-relation|יחס איינשטיין]]." },
      ],
    },
    {
      title: { en: "How living things use it", he: "איך יצורים חיים משתמשים בה" },
      blocks: [
        { en: "A bacterium about 1 µm wide needs no heart. Even through its crowded inside a protein crosses it in a few tenths of a second at most, and oxygen in about a millisecond. We are too big for that. Over a metre we use pumps, the lungs and the heart, and leave only the last short stretch to diffusion.", he: "חיידק ברוחב של בערך ⁦1 µm⁩ לא צריך לב. אפילו דרך הפנים הצפוף שלו חלבון חוצה אותו בכמה עשיריות השנייה לכל היותר, וחמצן בערך באלפית השנייה. אנחנו גדולים מדי בשביל זה. למרחק של מטר אנחנו משתמשים במשאבות, הריאות והלב, ומשאירים לדיפוזיה רק את הקטע הקצר האחרון." },
        { en: "In the lungs the wall between air and blood is only 0.2 to 0.6 µm thick, and its area is some 70 square metres. Thin and wide is what Fick's law asks for. Oxygen needs less than a tenth of a millisecond to pass.", he: "בריאות עובי הדופן בין האוויר לדם הוא רק 0.2 עד ⁦0.6 µm⁩, והשטח שלה הוא כ־70 מטרים רבועים. דקה ורחבה, זה מה שחוק פיק מבקש. חמצן צריך פחות מעשירית של אלפית השנייה כדי לעבור." },
      ],
    },
    {
      title: { en: "Even solids mix", he: "גם מוצקים מתערבבים" },
      blocks: [
        { en: "For a long time chemists thought that solids could not diffuse. In 1896 William Roberts-Austen, the head of the Mint in London, showed that they can. He fused thin gold to one end of lead rods, kept them at 100 to 250 °C, where lead is still solid, and then cut them into slices and weighed the gold in each. It had wandered in, just as Fick's law says.", he: "זמן רב חשבו הכימאים שבמוצקים לא יכולה להיות דיפוזיה. ב־1896 הראה ויליאם רוברטס־אוסטן, ראש המטבעה בלונדון, שיכולה להיות. הוא התיך זהב דק לקצה אחד של מוטות עופרת, החזיק אותם ב־100 עד ⁦250 °C⁩, שבהם העופרת עדיין מוצקה, ואחר כך חתך אותם לפרוסות ושקל את הזהב בכל אחת. הזהב נדד פנימה, בדיוק כפי שאומר חוק פיק." },
        { en: "Today steel is hardened by letting carbon diffuse into its surface, and chips are made by letting other atoms into silicon. All this takes heat, since an atom in a crystal has to squeeze past its neighbours. At room temperature most solids are safe. Aluminium in copper would need more than a hundred million years for one nanometre.", he: "היום מקשים פלדה בכך שנותנים לפחמן להיכנס בדיפוזיה אל פני השטח שלה, ומייצרים שבבים בהכנסה של אטומים אחרים לתוך צורן. כל זה דורש חום, כי אטום בגביש צריך להידחק בין שכניו. בטמפרטורת החדר רוב המוצקים בטוחים. אלומיניום בנחושת היה צריך יותר ממאה מיליון שנה בשביל ננומטר אחד." },
      ],
    },
    {
      title: { en: "Why it never runs backwards", he: "למה היא אף פעם לא רצה לאחור" },
      blocks: [
        { en: "Spread-out dye never gathers into a crystal again, although every single molecule could go back the way it came. There are simply far more ways to be spread than to be gathered. The [[term:entropy|entropy]] grows as the substance spreads, and diffusion is a standard example of an [[term:irreversible-process|irreversible process]]. How much entropy is gained when two gases have mixed is told under [[term:entropy-of-mixing|entropy of mixing]].", he: "צבע שהתפשט לא מתאסף שוב לגביש, אף שכל מולקולה בודדת יכולה הייתה לחזור בדרך שבה באה. פשוט יש הרבה יותר דרכים להיות מפוזרים מאשר מרוכזים. [[term:entropy|האנטרופיה]] גדלה כשהחומר מתפשט, ודיפוזיה היא דוגמה מקובלת ל[[term:irreversible-process|תהליך בלתי הפיך]]. כמה אנטרופיה נוספת כששני גזים מתערבבים, על זה מספר הערך [[term:entropy-of-mixing|אנטרופיית הערבוב]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "J = -D\\,\\frac{\\partial c}{\\partial x}",
      text: { en: "Fick's first law: the amount J that passes through a unit of area per second is proportional to the slope of the concentration c, and runs down it.", he: "החוק הראשון של פיק: הכמות J שעוברת דרך יחידת שטח בשנייה פרופורציונלית לשיפוע של הריכוז c, ויורדת לאורכו." },
      topic: TOPIC,
    },
    {
      tex: "\\frac{\\partial c}{\\partial t} = D\\,\\frac{\\partial^2 c}{\\partial x^2}",
      text: { en: "Fick's second law, the diffusion equation: where the concentration curve sags it rises, and where it bulges it falls.", he: "החוק השני של פיק, משוואת הדיפוזיה: במקום שבו עקומת הריכוז שוקעת היא עולה, ובמקום שבו היא מתבלטת היא יורדת." },
      topic: TOPIC,
    },
    {
      tex: "t = \\frac{L^2}{2D}",
      text: { en: "The time in which the typical distance along one line grows to L.", he: "הזמן שבו המרחק האופייני לאורך קו אחד גדל ל־L." },
      topic: TOPIC,
    },
  ],
  table: {
    title: { en: "Diffusion coefficients and what they mean", he: "מקדמי דיפוזיה ומה הם אומרים" },
    intro: { en: "Measured values, except the grain, which is calculated. Near 25 °C unless stated. The last column is the time to spread over 1 mm.", he: "ערכים שנמדדו, חוץ מהגרגיר, שמחושב. ליד ⁦25 °C⁩, אלא אם צוין אחרת. הטור האחרון הוא הזמן שדרוש כדי להתפשט למרחק ⁦1 mm⁩." },
    header: [{ en: "What diffuses", he: "מה מתפשט" }, { en: "Coefficient D, m²/s", he: "המקדם D, ⁦m²/s⁩" }, { en: "Time for 1 mm", he: "הזמן ל־⁦1 mm⁩" }],
    rows: [
      [{ en: "Water vapour in air", he: "אדי מים באוויר" }, "2.6 × 10⁻⁵", { en: "19 ms", he: "⁦19 ms⁩" }],
      [{ en: "Oxygen in air", he: "חמצן באוויר" }, "2.1 × 10⁻⁵", { en: "24 ms", he: "⁦24 ms⁩" }],
      [{ en: "Oxygen in water", he: "חמצן במים" }, "2.1 × 10⁻⁹", { en: "4 minutes", he: "4 דקות" }],
      [{ en: "Glucose in water", he: "גלוקוז במים" }, "6.7 × 10⁻¹⁰", { en: "12 minutes", he: "12 דקות" }],
      [{ en: "Table sugar in water", he: "סוכר שולחן במים" }, "5.2 × 10⁻¹⁰", { en: "16 minutes", he: "16 דקות" }],
      [{ en: "Green fluorescent protein in water", he: "החלבון הפלואורסצנטי הירוק במים" }, "8.7 × 10⁻¹¹", { en: "1.6 hours", he: "1.6 שעות" }],
      [{ en: "Grain 1 µm across in water, 20 °C", he: "גרגיר בקוטר ⁦1 µm⁩ במים, ⁦20 °C⁩" }, "4.3 × 10⁻¹³", { en: "13 days", he: "13 ימים" }],
      [{ en: "Hydrogen in iron, 10 °C", he: "מימן בברזל, ⁦10 °C⁩" }, "1.7 × 10⁻¹³", { en: "35 days", he: "35 ימים" }],
      [{ en: "Aluminium in copper, 20 °C", he: "אלומיניום בנחושת, ⁦20 °C⁩" }, "1.3 × 10⁻³⁴", { en: "10²⁰ years", he: "⁦10²⁰⁩ שנים" }],
    ],
  },
  timeline: [
    {
      year: "1831",
      title: { en: "Graham measures gases", he: "גרהאם מודד גזים" },
      text: { en: "Thomas Graham reports to the Royal Society of Edinburgh how gases \"spontaneously diffuse, mutually and equally, through each other\". It is the first careful study. Later he turns to salts in water and finds them about a thousand times slower.", he: "תומס גרהאם מדווח לחברה המלכותית של אדינבורו איך גזים ״מתפשטים מעצמם, הדדית ובמידה שווה, זה דרך זה״. זה המחקר הקפדני הראשון. אחר כך הוא פונה למלחים במים, ומוצא שהם איטיים בערך פי אלף." },
    },
    {
      year: "1855",
      title: { en: "Fick's law", he: "חוק פיק" },
      text: { en: "Adolf Fick, 26 years old, regrets that Graham has not looked for the law behind his numbers, and supplies it. He tests it with salt that diffuses through tubes between a vessel of brine and one of fresh water.", he: "אדולף פיק, בן 26, מצטער שגרהאם לא חיפש את החוק שמאחורי המספרים שלו, ומספק אותו. הוא בודק אותו במלח שעובר בדיפוזיה דרך צינורות, בין כלי של תמלחת לכלי של מים מתוקים." },
    },
    {
      year: "1867",
      title: { en: "A number from old data", he: "מספר מנתונים ישנים" },
      text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] works out the coefficient of carbon dioxide in air from Graham's measurements. It is within 5% of today's.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מחשב את המקדם של פחמן דו־חמצני באוויר מהמדידות של גרהאם. הוא במרחק של 5% לכל היותר מזה של היום." },
    },
    {
      year: "1896",
      title: { en: "Gold in lead", he: "זהב בעופרת" },
      text: { en: "William Roberts-Austen measures diffusion in a solid metal. He had begun as Graham's assistant.", he: "ויליאם רוברטס־אוסטן מודד דיפוזיה במתכת מוצקה. הוא התחיל את דרכו כעוזר של גרהאם." },
    },
    {
      year: "1905",
      title: { en: "The molecules behind it", he: "המולקולות שמאחוריה" },
      text: { en: "[[person:albert-einstein|Albert Einstein]] ties $D$ to the random steps of single particles, and to the drag they feel.", he: "[[person:albert-einstein|אלברט איינשטיין]] קושר את $D$ לצעדים האקראיים של חלקיקים בודדים, ולגרר שפועל עליהם." },
    },
  ],
  questions: [
    {
      question: { en: "What is diffusion in simple words?", he: "מהי דיפוזיה במילים פשוטות?" },
      answer: { en: "Spreading by chance. Molecules move about at random, and so a substance that is crowded in one place ends up everywhere.", he: "התפשטות במקרה. מולקולות נעות באקראי, ולכן חומר שצפוף במקום אחד מגיע בסוף לכל מקום." },
    },
    {
      question: { en: "What is the difference between diffusion and osmosis?", he: "מה ההבדל בין דיפוזיה לאוסמוזה?" },
      answer: { en: "Osmosis is the passage of water, or another solvent, through a membrane that holds the dissolved substance back. The water moves towards the side with more of the dissolved substance. In plain diffusion the substance itself spreads.", he: "אוסמוזה היא מעבר של מים, או של ממס אחר, דרך קרום שעוצר את החומר המומס. המים נעים אל הצד שבו יש יותר מהחומר המומס. בדיפוזיה רגילה החומר עצמו מתפשט." },
    },
    {
      question: { en: "What makes diffusion faster?", he: "מה מזרז דיפוזיה?" },
      answer: { en: "A higher temperature, smaller molecules, a thinner medium, a steeper difference in concentration, and above all a shorter distance: half the distance takes a quarter of the time.", he: "טמפרטורה גבוהה יותר, מולקולות קטנות יותר, תווך דליל יותר, הפרש ריכוז תלול יותר, ומעל הכול מרחק קצר יותר: חצי מהמרחק דורש רבע מהזמן." },
    },
    {
      question: { en: "Is the smell of perfume crossing a room diffusion?", he: "האם ריח של בושם שחוצה חדר הוא דיפוזיה?" },
      answer: { en: "Only in the smallest part. By diffusion alone the scent would need days or weeks for a few metres. Currents of air, which are always there, carry it in seconds or minutes.", he: "רק בחלק הקטן ביותר. בדיפוזיה לבדה הריח היה צריך ימים או שבועות למטרים אחדים. זרמי אוויר, שתמיד נמצאים שם, נושאים אותו בתוך שניות או דקות." },
    },
    {
      question: { en: "Does diffusion stop when everything is mixed?", he: "האם הדיפוזיה נעצרת כשהכול מעורבב?" },
      answer: { en: "The molecules go on wandering as before. But now as many go one way as the other, so nothing changes that we could see.", he: "המולקולות ממשיכות לנדוד כמו קודם. אבל עכשיו מספר הנעות בכיוון אחד שווה למספר הנעות בכיוון האחר, ולכן לא משתנה שום דבר שאפשר לראות." },
    },
  ],
  related: ["random-walk", "brownian-motion", "einstein-relation", "entropy-of-mixing", "thermal-conduction", "convection", "irreversible-process", "mean-free-path"],
  links: [
    { url: "https://diffusion.journals.qucosa.de/diffusion/article/view/187", label: { en: "Philibert, One and a Half Century of Diffusion: Fick, Einstein, before and beyond: Graham, Fick, Roberts-Austen", he: "פיליבר, מאה וחמישים שנה של דיפוזיה: פיק, איינשטיין, לפניהם ואחריהם: גרהאם, פיק, רוברטס־אוסטן" }, publisher: "Diffusion Fundamentals" },
    { url: "https://en.wikipedia.org/wiki/Diffusion", label: { en: "Diffusion: history, Maxwell's calculation", he: "דיפוזיה: היסטוריה, החישוב של מקסוול" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Fick%27s_laws_of_diffusion", label: { en: "Fick's laws", he: "חוקי פיק" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Mass_diffusivity", label: { en: "Diffusion coefficients of gases, liquids and solids", he: "מקדמי דיפוזיה של גזים, נוזלים ומוצקים" }, publisher: "Wikipedia" },
    { url: "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=109504", label: { en: "Diffusion coefficient of glucose in water", he: "מקדם הדיפוזיה של גלוקוז במים" }, publisher: "BioNumbers, Harvard" },
    { url: "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100614", label: { en: "Diffusion coefficient of sucrose in water", he: "מקדם הדיפוזיה של סוכרוז במים" }, publisher: "BioNumbers, Harvard" },
    { url: "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=100301", label: { en: "Diffusion coefficient of the green fluorescent protein in water", he: "מקדם הדיפוזיה של החלבון הפלואורסצנטי הירוק במים" }, publisher: "BioNumbers, Harvard" },
    { url: "https://en.wikipedia.org/wiki/Pulmonary_alveolus", label: { en: "The wall between air and blood", he: "הדופן בין האוויר לדם" }, publisher: "Wikipedia" },
  ],
};
