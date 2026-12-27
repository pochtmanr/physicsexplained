import type { TermArticle } from "./types";

export const meanFreePath: TermArticle = {
  seo: {
    title: { en: "Mean Free Path: Definition, Formula and Values in Air", he: "מהלך חופשי ממוצע: הגדרה, נוסחה וערכים באוויר" },
    description: { en: "The mean free path is how far a molecule flies between two collisions: 67 nm in the air around us, metres in a good vacuum. Formula, table and figures.", he: "המהלך החופשי הממוצע הוא המרחק שמולקולה עפה בין שתי התנגשויות: ⁦67 nm⁩ באוויר שסביבנו, מטרים בריק טוב. נוסחה, טבלה ואיורים." },
  },
  definition: [
    { en: "The mean free path is the average distance a particle travels between two collisions. For a molecule in the air around us it is about 67 nanometres, some 180 times the size of the molecule itself. It covers that in about a seventh of a billionth of a second, and then it is hit and flies off in a new direction.", he: "המהלך החופשי הממוצע הוא המרחק הממוצע שחלקיק עובר בין שתי התנגשויות. למולקולה באוויר שסביבנו הוא בערך 67 ננומטר, פי 180 בערך מהגודל של המולקולה עצמה. היא עוברת אותו בערך בשביעית של מיליארדית השנייה, ואז פוגעים בה והיא עפה לכיוון חדש." },
    {
      scene: "MeanFreePathScene",
      caption: { en: "One molecule followed from hit to hit. Below the window its path is pulled straight, with a mark at every collision. Single flights are short or long by chance; only their average settles down. Make the molecules larger or more numerous, and it shrinks.", he: "מולקולה אחת, מפגיעה לפגיעה. מתחת לחלון המסלול שלה מתוח לקו ישר, עם סימן בכל התנגשות. קטעים בודדים קצרים או ארוכים במקרה; רק הממוצע שלהם מתייצב. הגדילו את המולקולות או את מספרן, והוא מתקצר." },
    },
    { en: "The word *mean* matters. No single flight has to be that long. If collisions come purely by chance, about 37% of the flights are longer than the mean, 14% longer than twice the mean, and fewer than one in a hundred longer than five times.", he: "המילה *ממוצע* חשובה. אף קטע בודד לא חייב להיות באורך הזה. אם ההתנגשויות באות במקרה לגמרי, בערך 37% מהקטעים ארוכים מהממוצע, 14% ארוכים מפעמיים הממוצע, ופחות מאחד ממאה ארוך מפי חמישה." },
  ],
  sections: [
    {
      title: { en: "What it depends on", he: "במה הוא תלוי" },
      blocks: [
        { en: "Two things decide how soon a molecule is hit: how large the others are, and how many of them there are. Think of molecules as balls of diameter $d$. A moving one hits every other whose centre comes within $d$ of its own. So it sweeps out a tube with a cross-section of $\\pi d^2$, and the more centres lie in that tube, the shorter the flight.", he: "שני דברים קובעים כמה מהר יפגעו במולקולה: כמה גדולות האחרות, וכמה מהן יש. חשבו על המולקולות ככדורים בקוטר $d$. מולקולה נעה פוגעת בכל מולקולה שהמרכז שלה מגיע למרחק $d$ מהמרכז שלה. היא מטאטאת אפוא צינור ששטח החתך שלו $\\pi d^2$, וככל שיש יותר מרכזים בצינור הזה, המעוף קצר יותר." },
        { en: "Twice as many molecules in the same space make the path half as long. Molecules twice as wide make it four times shorter, because the target is an area. If the others stood still, the path would be $1/(\\pi d^2 n)$, where $n$ is the number of molecules per cubic metre. But they move too, and that makes collisions $\\sqrt2$ times as frequent. The page on [[/thermodynamics/pressure-from-molecular-collisions|pressure from molecular collisions]] derives the formula.", he: "פי שניים יותר מולקולות באותו מקום מקצרות את המהלך לחצי. מולקולות רחבות פי שניים מקצרות אותו פי ארבעה, כי המטרה היא שטח. אילו עמדו האחרות במקום, המהלך היה $1/(\\pi d^2 n)$, כש־$n$ הוא מספר המולקולות במטר מעוקב. אבל גם הן נעות, וזה עושה את ההתנגשויות תכופות פי $\\sqrt2$. העמוד על [[/thermodynamics/pressure-from-molecular-collisions|לחץ מהתנגשויות של מולקולות]] גוזר את הנוסחה." },
        { en: "Speed does not appear in it. A faster molecule is hit more often, but it also gets further in the same time. If you heat a gas in a sealed vessel, the free path of hard balls stays as it is.", he: "המהירות לא מופיעה בה. במולקולה מהירה יותר פוגעים לעיתים קרובות יותר, אבל היא גם מגיעה רחוק יותר באותו זמן. אם מחממים גז בכלי אטום, המהלך החופשי של כדורים קשים נשאר כמו שהוא." },
      ],
    },
    {
      title: { en: "From a room to a vacuum", he: "מהחדר אל הריק" },
      blocks: [
        { en: "The number of molecules follows the [[term:pressure|pressure]], so the free path is inversely proportional to it. Pump a vessel down to a thousandth of an atmosphere, and the path grows a thousand times. In a good vacuum it reaches metres and kilometres.", he: "מספר המולקולות הולך לפי [[term:pressure|הלחץ]], ולכן המהלך החופשי נמצא ביחס הפוך אליו. שאבו כלי עד לאלפית האטמוספרה, והמהלך גדל פי אלף. בריק טוב הוא מגיע למטרים ולקילומטרים." },
        {
          scene: "FreePathScaleScene",
          caption: { en: "The free path against pressure. It runs from a very good vacuum to compressed gas. Both axes move in equal ratios. In the shaded range the path is longer than the vessel, and molecules fly from wall to wall without meeting.", he: "המהלך החופשי מול הלחץ. הגרף עובר מריק טוב מאוד ועד גז דחוס. שני הצירים נעים ביחסים שווים. בתחום המוצל המהלך ארוך מהכלי, ומולקולות עפות מקיר לקיר בלי להיפגש." },
        },
        { en: "Do not confuse it with the distance between neighbours. In air each molecule has a cube of space 3.4 nanometres wide to itself, 20 times less than the free path. A molecule passes many others before it happens to hit one.", he: "אל תבלבלו אותו עם המרחק בין שכנות. באוויר לכל מולקולה יש קובייה משלה ברוחב 3.4 ננומטר, פי 20 פחות מהמהלך החופשי. מולקולה חולפת על פני רבות אחרות לפני שהיא במקרה פוגעת באחת." },
      ],
    },
    {
      title: { en: "When the path is longer than the vessel", he: "כשהמהלך ארוך מהכלי" },
      blocks: [
        { en: "What counts in practice is the free path compared with the size of the vessel. This ratio is called the Knudsen number. If it is far below 1, molecules collide with each other all the time and the gas flows like a fluid. If it is far above 1, they meet only the walls.", he: "מה שחשוב בפועל הוא המהלך החופשי לעומת הגודל של הכלי. היחס הזה נקרא מספר קנודסן. אם הוא קטן בהרבה מ־1, המולקולות מתנגשות זו בזו כל הזמן והגז זורם כמו זורם רגיל. אם הוא גדול בהרבה מ־1, הן פוגשות רק את הקירות." },
        { en: "A vacuum flask uses this. As long as molecules collide between its walls, pumping out half the air changes almost nothing: fewer molecules carry the heat, but each carries it further. Only when the free path is longer than the gap does less gas mean less heat. The same holds for the drag of a gas, as the article on [[term:kinetic-theory|kinetic theory]] shows. A gap of a few nanometres is in this range even in ordinary air.", he: "תרמוס מנצל את זה. כל עוד המולקולות מתנגשות בין הדפנות שלו, שאיבה של חצי מהאוויר לא משנה כמעט כלום: פחות מולקולות נושאות את החום, אבל כל אחת נושאת אותו רחוק יותר. רק כשהמהלך החופשי ארוך מהרווח, פחות גז פירושו פחות חום. אותו דבר נכון לגרר של גז, כפי שמראה הערך על [[term:kinetic-theory|התאוריה הקינטית]]. רווח של ננומטרים אחדים נמצא בתחום הזה אפילו באוויר רגיל." },
      ],
    },
    {
      title: { en: "Fast molecules, slow smells", he: "מולקולות מהירות, ריחות איטיים" },
      blocks: [
        { en: "Molecules move at hundreds of metres a second, and yet a smell takes its time to cross a still room. The free path explains why. After every few dozen nanometres a molecule is thrown in another direction, seven billion times a second. It staggers about in a [[term:random-walk|random walk]] and hardly gets anywhere. By this [[term:diffusion|diffusion]] alone a scent would need about 13 hours to spread over one metre. Moving air is what brings it to you sooner.", he: "מולקולות נעות במאות מטרים בשנייה, ובכל זאת לריח לוקח זמן לחצות חדר שהאוויר בו עומד. המהלך החופשי מסביר למה. אחרי כל כמה עשרות ננומטרים המולקולה נזרקת לכיוון אחר, שבעה מיליארד פעמים בשנייה. היא מתנודדת ב[[term:random-walk|הילוך אקראי]] וכמעט לא מגיעה לשום מקום. ב[[term:diffusion|דיפוזיה]] כזאת לבדה ריח היה צריך בערך 13 שעות כדי להתפשט למרחק של מטר אחד. אוויר בתנועה הוא שמביא אותו אליכם מהר יותר." },
      ],
    },
    {
      title: { en: "Not only molecules", he: "לא רק מולקולות" },
      blocks: [
        { en: "Anything that flies and collides has a mean free path. Electrons in copper at room temperature go about 39 nanometres before they are scattered, which is why wires in microchips resist more when they are made thinner than that. The free path of a gamma ray tells how thick a shield must be. In every case the formula has the same core: one over the number of targets times the area of each.", he: "לכל דבר שעף ומתנגש יש מהלך חופשי ממוצע. אלקטרונים בנחושת בטמפרטורת החדר עוברים בערך 39 ננומטר לפני שהם מתפזרים, ולכן ההתנגדות של חוטים בשבבים גדלה כשעושים אותם דקים מזה. המהלך החופשי של קרן גמא אומר כמה עבה צריך להיות מגן. בכל המקרים לנוסחה יש אותו לב: אחד חלקי מספר המטרות כפול השטח של כל אחת." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{1}{\\sqrt2\\,\\pi d^2 n}",
      text: { en: "The mean free path in a gas of hard balls. d is their diameter and n the number in a cubic metre.", he: "המהלך החופשי הממוצע בגז של כדורים קשים. d הוא הקוטר שלהם ו־n המספר שלהם במטר מעוקב." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "\\lambda = \\frac{k_B T}{\\sqrt2\\,\\pi d^2 P}",
      text: { en: "The same from temperature and pressure. For nitrogen, d = 0.37 nm, at 300 K and one atmosphere it gives 67 nm.", he: "אותו דבר מתוך הטמפרטורה והלחץ. לחנקן, עם ⁦d = 0.37 nm⁩, ב־⁦300 K⁩ ובאטמוספרה אחת, הוא נותן ⁦67 nm⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "\\lambda = \\frac{1}{n\\sigma}",
      text: { en: "For a fast particle among targets that stand still. σ is the target area, or cross-section, of each. The factor √2 is missing because the targets do not move.", he: "לחלקיק מהיר בין מטרות שעומדות במקום. σ הוא שטח המטרה, או חתך הפעולה, של כל אחת. הגורם ⁦√2⁩ חסר כי המטרות לא נעות." },
    },
    {
      tex: "\\tau = \\frac{\\lambda}{\\bar v}",
      text: { en: "The mean time between collisions, with the mean speed. For nitrogen in a room it is 1.4 × 10⁻¹⁰ s.", he: "הזמן הממוצע בין התנגשויות, עם המהירות הממוצעת. לחנקן בחדר הוא ⁦1.4 × 10⁻¹⁰ s⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "e^{-x/\\lambda}",
      text: { en: "The share of particles that fly at least a distance x without a collision, if collisions come at random. At x = λ it is 37%.", he: "חלקם של החלקיקים שעפים מרחק x לפחות בלי התנגשות, אם ההתנגשויות באות באקראי. ב־⁦x = λ⁩ הוא 37%." },
    },
  ],
  table: {
    title: { en: "Mean free path at different pressures", he: "המהלך החופשי הממוצע בלחצים שונים" },
    intro: { en: "Calculated for molecules of 0.37 nm at 300 K, except where another temperature is given.", he: "מחושב למולקולות של ⁦0.37 nm⁩ ב־⁦300 K⁩, חוץ ממקומות שבהם צוינה טמפרטורה אחרת." },
    header: [{ en: "Where", he: "היכן" }, { en: "Pressure", he: "לחץ" }, { en: "Mean free path", he: "המהלך החופשי הממוצע" }],
    rows: [
      [{ en: "Compressed gas, 10 atmospheres", he: "גז דחוס, 10 אטמוספרות" }, { en: "1.0 MPa", he: "⁦1.0 MPa⁩" }, { en: "6.7 nm", he: "⁦6.7 nm⁩" }],
      [{ en: "Air at sea level", he: "אוויר בגובה פני הים" }, { en: "101 kPa", he: "⁦101 kPa⁩" }, { en: "67 nm", he: "⁦67 nm⁩" }],
      [{ en: "Air at 11 km, where airliners fly (217 K)", he: "אוויר בגובה ⁦11 km⁩, שם טסים מטוסי נוסעים (⁦217 K⁩)" }, { en: "22.6 kPa", he: "⁦22.6 kPa⁩" }, { en: "0.22 µm", he: "⁦0.22 µm⁩" }],
      [{ en: "Light bulb with a vacuum", he: "נורה עם ריק" }, { en: "10 to 1 Pa", he: "⁦10⁩ עד ⁦1 Pa⁩" }, { en: "0.7 to 7 mm", he: "⁦0.7⁩ עד ⁦7 mm⁩" }],
      [{ en: "Vacuum flask", he: "תרמוס" }, { en: "1 to 0.01 Pa", he: "⁦1⁩ עד ⁦0.01 Pa⁩" }, { en: "7 mm to 0.7 m", he: "⁦7 mm⁩ עד ⁦0.7 m⁩" }],
      [{ en: "100 km up, the edge of space (about 190 K)", he: "גובה ⁦100 km⁩, שפת החלל (בערך ⁦190 K⁩)" }, { en: "0.032 Pa", he: "⁦0.032 Pa⁩" }, { en: "about 13 cm", he: "בערך ⁦13 cm⁩" }],
      [{ en: "Vacuum tube", he: "שפופרת ריק" }, { en: "10⁻⁵ to 10⁻⁸ Pa", he: "⁦10⁻⁵⁩ עד ⁦10⁻⁸ Pa⁩" }, { en: "0.7 to 700 km", he: "⁦0.7⁩ עד ⁦700 km⁩" }],
    ],
  },
  timeline: [
    {
      year: "1857",
      title: { en: "Speeds that seem too high", he: "מהירויות שנראות גבוהות מדי" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] calculates the speeds of gas molecules: 492 m/s for nitrogen at 0 °C. He still treats them as almost without size.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מחשב את המהירויות של מולקולות גז: ⁦492 m/s⁩ לחנקן ב־⁦0 °C⁩. הוא עדיין מתייחס אליהן כאילו אין להן כמעט גודל." },
    },
    {
      year: "1858",
      title: { en: "An objection and an answer", he: "התנגדות ותשובה" },
      text: { en: "The Dutch meteorologist Buys Ballot asks why, at such speeds, smoke hangs in a room and gases take so long to mix. Clausius gives the molecules a size and introduces the mean free path.", he: "המטאורולוג ההולנדי בויס בלוט שואל למה, במהירויות כאלה, עשן נשאר תלוי בחדר וגזים מתערבבים לאט כל כך. קלאוזיוס נותן למולקולות גודל ומציג את המהלך החופשי הממוצע." },
    },
    {
      year: "1860",
      title: { en: "Maxwell puts it to use", he: "מקסוול משתמש בו" },
      text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] connects the free path with the viscosity of a gas. A length that nobody could see can now be worked out from a measurement.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] קושר בין המהלך החופשי לצמיגות של גז. אורך שאיש לא יכול היה לראות אפשר עכשיו לחשב ממדידה." },
    },
    {
      year: "1865",
      title: { en: "The size of molecules", he: "הגודל של מולקולות" },
      text: { en: "[[person:josef-loschmidt|Josef Loschmidt]] combines the free path with the volume of the same matter as a liquid, and gets the first convincing estimate of the size of molecules, still a few times too large.", he: "[[person:josef-loschmidt|יוזף לושמידט]] מצרף את המהלך החופשי לנפח של אותו חומר כנוזל, ומקבל את ההערכה המשכנעת הראשונה לגודל המולקולות, שעדיין גדולה מדי פי כמה." },
    },
    {
      year: "1892",
      title: { en: "The vacuum flask", he: "התרמוס" },
      text: { en: "[[person:james-dewar|James Dewar]] stores cold liquids between walls with a vacuum. It works because the free path is longer than the gap.", he: "[[person:james-dewar|ג׳יימס דיואר]] שומר נוזלים קרים בין דפנות שיש ביניהן ריק. זה עובד כי המהלך החופשי ארוך מהרווח." },
    },
    {
      year: "1909",
      title: { en: "Between two worlds", he: "בין שני עולמות" },
      text: { en: "Martin Knudsen publishes his measurements on gases so thin that molecules meet the walls more often than each other. The ratio of path to vessel bears his name.", he: "מרטין קנודסן מפרסם את המדידות שלו בגזים דלילים כל כך, שהמולקולות פוגשות את הקירות לעיתים קרובות יותר משהן פוגשות זו את זו. היחס בין המהלך לכלי נושא את שמו." },
    },
  ],
  questions: [
    {
      question: { en: "What is the mean free path of air?", he: "מהו המהלך החופשי הממוצע באוויר?" },
      answer: { en: "About 67 nanometres at room temperature and normal pressure. Published values lie between about 64 and 68, depending on the temperature and on the size taken for the molecules.", he: "בערך 67 ננומטר בטמפרטורת החדר ובלחץ רגיל. הערכים שמתפרסמים נעים בין 64 ל־68 בערך, לפי הטמפרטורה ולפי הגודל שמייחסים למולקולות." },
    },
    {
      question: { en: "How does the mean free path depend on pressure?", he: "איך המהלך החופשי הממוצע תלוי בלחץ?" },
      answer: { en: "It is inversely proportional to it, at constant temperature. Half the pressure means twice the path.", he: "הוא נמצא ביחס הפוך אליו, בטמפרטורה קבועה. חצי מהלחץ פירושו מהלך כפול." },
    },
    {
      question: { en: "How does it depend on temperature?", he: "איך הוא תלוי בטמפרטורה?" },
      answer: { en: "At constant pressure it grows with the temperature, because the gas expands and the molecules are further apart. At constant volume it stays the same for hard balls. In real gases it grows slightly, because fast molecules come closer to each other before they turn away.", he: "בלחץ קבוע הוא גדל עם הטמפרטורה, כי הגז מתפשט והמולקולות רחוקות יותר זו מזו. בנפח קבוע הוא לא משתנה בכדורים קשים. בגזים אמיתיים הוא גדל מעט, כי מולקולות מהירות מתקרבות יותר זו לזו לפני שהן סוטות." },
    },
    {
      question: { en: "Is it the same as the distance between molecules?", he: "האם זה אותו דבר כמו המרחק בין מולקולות?" },
      answer: { en: "No. In air it is about 20 times longer. The distance between neighbours depends only on how many molecules there are, the free path also on how large they are.", he: "לא. באוויר הוא ארוך ממנו בערך פי 20. המרחק בין שכנות תלוי רק במספר המולקולות, והמהלך החופשי תלוי גם בגודלן." },
    },
    {
      question: { en: "Why is there a √2 in the formula?", he: "למה יש ⁦√2⁩ בנוסחה?" },
      answer: { en: "Because the other molecules move as well. The average speed of one molecule relative to another is √2 times its own average speed, so collisions come that much more often than among molecules at rest.", he: "כי גם המולקולות האחרות נעות. המהירות הממוצעת של מולקולה אחת ביחס לאחרת היא ⁦√2⁩ פעמים המהירות הממוצעת שלה עצמה, ולכן ההתנגשויות תכופות יותר באותו יחס, לעומת מולקולות במנוחה." },
    },
  ],
  related: ["kinetic-theory", "random-walk", "diffusion", "viscosity", "brownian-motion", "pressure", "rms-speed", "ideal-gas-law"],
  links: [
    { url: "https://terpconnect.umd.edu/~lvrmr/History/Revival.html", label: { en: "Revival of kinetic theory by Clausius (1857–1858)", he: "התחייה של התאוריה הקינטית אצל קלאוזיוס (1857–1858)" }, publisher: "University of Maryland" },
    { url: "https://galileo.phys.virginia.edu/classes/152.mf1i.spring02/MolecularCollisions.pdf", label: { en: "Michael Fowler, Molecular collisions: the objection, the free path and Maxwell's viscosity", he: "מייקל פאולר, התנגשויות של מולקולות: ההתנגדות, המהלך החופשי והצמיגות של מקסוול" }, publisher: "University of Virginia" },
    { url: "https://en.wikipedia.org/wiki/Mean_free_path", label: { en: "Mean free path, with values for air in different vacuums", he: "מהלך חופשי ממוצע, עם ערכים לאוויר ברמות שונות של ריק" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Knudsen_number", label: { en: "Knudsen number", he: "מספר קנודסן" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Knudsen_paradox", label: { en: "Knudsen paradox, with Knudsen's paper of 1909", he: "פרדוקס קנודסן, עם המאמר של קנודסן מ־1909" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Vacuum", label: { en: "Vacuum: pressures in lamps, flasks and vacuum tubes, and 100 km up", he: "ריק: לחצים בנורות, בתרמוסים ובשפופרות ריק, ובגובה ⁦100 km⁩" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/U.S._Standard_Atmosphere", label: { en: "U.S. Standard Atmosphere: pressure and temperature at 11 km", he: "האטמוספרה התקנית של ארצות הברית: לחץ וטמפרטורה ב־⁦11 km⁩" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Vacuum_flask", label: { en: "Vacuum flask", he: "תרמוס" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/pdf/cond-mat/0601210", label: { en: "Viscosity from Newton to modern non-equilibrium statistical mechanics: Maxwell's papers of 1860 and 1866, and the name of the theory", he: "צמיגות מניוטון ועד המכניקה הסטטיסטית המודרנית מחוץ לשיווי משקל: המאמרים של מקסוול מ־1860 ומ־1866, והשם של התאוריה" }, publisher: "arXiv" },
    { url: "https://par.nsf.gov/servlets/purl/10100609", label: { en: "Milosevic and Gall: resistivity of thin copper, with an electron mean free path of 39 nm", he: "מילושביץ׳ וגאל: ההתנגדות הסגולית של נחושת דקה, עם מהלך חופשי של ⁦39 nm⁩ לאלקטרונים" }, publisher: "NSF Public Access Repository" },
    { url: "https://webbook.nist.gov/chemistry/fluid/", label: { en: "Thermophysical properties of fluid systems: volumes and viscosities of real gases", he: "תכונות תרמופיזיקליות של זורמים: נפחים וצמיגויות של גזים אמיתיים" }, publisher: "NIST Chemistry WebBook" },
  ],
};
