import type { TermArticle } from "./types";

export const kineticTheory: TermArticle = {
  seo: {
    title: { en: "What Is Kinetic Theory? Assumptions, Formulas and Tests", he: "מהי התאוריה הקינטית? הנחות, נוסחאות ומבחנים" },
    description: { en: "Kinetic theory explains a gas by the motion of its molecules. Its assumptions, what it says about temperature, and the test that won it trust.", he: "התאוריה הקינטית מסבירה גז בתנועה של המולקולות שלו. ההנחות שלה, מה היא אומרת על הטמפרטורה, והמבחן שזיכה אותה באמון." },
  },
  definition: [
    { en: "The kinetic theory of gases explains how a gas behaves by the motion of its molecules. A gas, it says, is mostly empty space, in which a huge number of tiny molecules fly about, bounce off the walls and off each other, and never stop. What we feel as [[term:pressure|pressure]] and [[term:temperature|temperature]] is the average effect of that motion.", he: "התאוריה הקינטית של הגזים מסבירה איך גז מתנהג בעזרת התנועה של המולקולות שלו. גז, היא אומרת, הוא ברובו חלל ריק, שבו מספר עצום של מולקולות זעירות מתעופפות, נהדפות מהקירות וזו מזו ולא נעצרות אף פעם. מה שאנחנו מרגישים כ[[term:pressure|לחץ]] וכ[[term:temperature|טמפרטורה]] הוא ההשפעה הממוצעת של התנועה הזאת." },
    { en: "Pressure is the drumming of molecules on a surface. Each hit is far too small to notice, but a square centimetre of skin receives about $3\\times10^{23}$ of them a second. Temperature tells how energetic the flight is: at 300 K a molecule of nitrogen moves at around 500 metres a second.", he: "לחץ הוא תיפוף של מולקולות על משטח. כל פגיעה חלשה הרבה מכדי שנרגיש בה, אבל סנטימטר רבוע של עור סופג בערך $3\\times10^{23}$ פגיעות בשנייה. הטמפרטורה אומרת כמה אנרגיה יש במעוף: ב־⁦300 K⁩ מולקולה של חנקן נעה בערך ב־500 מטרים בשנייה." },
    {
      scene: "MolecularPressureScene",
      caption: { en: "Pressure made of single blows. Molecules fly about in a flat box, and every push they give its walls is counted. The bars show the pressure measured in short stretches of time. Their mean settles on the value that kinetic theory predicts.", he: "לחץ שעשוי ממכות בודדות. מולקולות מתעופפות בקופסה שטוחה, וכל דחיפה שהן נותנות לקירות נספרת. העמודות מראות את הלחץ שנמדד בפרקי זמן קצרים. הממוצע שלהן מתייצב על הערך שהתאוריה הקינטית חוזה." },
    },
  ],
  sections: [
    {
      title: { en: "What it assumes", he: "מה היא מניחה" },
      blocks: [
        { en: "The simplest version makes a few assumptions. A gas contains very many molecules. They are tiny compared with the distances between them. Between collisions they fly straight, without pulling on each other. They bounce without losing energy, as in an [[term:elastic-collision|elastic collision]]. And no direction is special.", he: "הגרסה הפשוטה ביותר מניחה הנחות אחדות. בגז יש מולקולות רבות מאוד. הן זעירות לעומת המרחקים ביניהן. בין התנגשות להתנגשות הן עפות ישר, בלי למשוך זו את זו. הן נהדפות בלי לאבד אנרגיה, כמו ב[[term:elastic-collision|התנגשות אלסטית]]. ואין כיוון מיוחד." },
        { en: "From these and Newton's laws one can calculate. A faster molecule strikes the wall harder and also returns to it sooner, so the pressure grows with the square of the speed. The result has the same form as the [[term:ideal-gas-law|ideal gas law]]. The page on [[/thermodynamics/pressure-from-molecular-collisions|pressure from molecular collisions]] takes you through it step by step, and in the [[/play/gas-lab|Gas Lab]] you can try it on a flat gas of your own.", he: "מההנחות האלה ומחוקי ניוטון אפשר לחשב. מולקולה מהירה יותר מכה בקיר חזק יותר וגם חוזרת אליו מהר יותר, ולכן הלחץ גדל עם ריבוע המהירות. לתוצאה יש אותה צורה כמו ל[[term:ideal-gas-law|חוק הגז האידאלי]]. העמוד על [[/thermodynamics/pressure-from-molecular-collisions|לחץ מהתנגשויות של מולקולות]] עובר על זה צעד אחר צעד, וב[[/play/gas-lab|מעבדת הגז]] אפשר לנסות את זה על גז שטוח משלכם." },
      ],
    },
    {
      title: { en: "What temperature is, seen from inside", he: "מהי טמפרטורה, במבט מבפנים" },
      blocks: [
        { en: "Set the two laws side by side and temperature gets a meaning. In a gas it measures the average [[term:kinetic-energy|kinetic energy]] of flight: $6.2\\times10^{-21}$ joules for each molecule at 300 K, whatever the gas. Light molecules make up for their small mass with speed. Hydrogen is almost four times as fast as nitrogen at the same temperature.", he: "הניחו את שני החוקים זה ליד זה, והטמפרטורה מקבלת משמעות. בגז היא מודדת את [[term:kinetic-energy|האנרגיה הקינטית]] הממוצעת של המעוף: $6.2\\times10^{-21}$ ג׳אול לכל מולקולה ב־⁦300 K⁩, יהיה הגז אשר יהיה. מולקולות קלות מפצות במהירות על המסה הקטנה שלהן. מימן מהיר כמעט פי ארבעה מחנקן באותה טמפרטורה." },
        { en: "The molecules do not all have the same speed. Collisions keep reshuffling it, and yet the shares of slow and fast molecules stay fixed. The [[term:maxwell-boltzmann-distribution|Maxwell–Boltzmann distribution]] describes them.", he: "לא לכל המולקולות יש אותה מהירות. ההתנגשויות מערבבות את המהירויות שוב ושוב, ובכל זאת חלקן של המולקולות האיטיות ושל המהירות נשאר קבוע. [[term:maxwell-boltzmann-distribution|התפלגות מקסוול–בולצמן]] מתארת אותו." },
        { en: "Temperature is not the energy of one molecule, though. A single molecule has a speed but no temperature. Nor is mean kinetic energy a definition that covers everything: it fails for electrons in a metal and for light.", he: "עם זאת, טמפרטורה איננה האנרגיה של מולקולה אחת. למולקולה בודדת יש מהירות אבל אין טמפרטורה. וגם האנרגיה הקינטית הממוצעת איננה הגדרה שמכסה הכול: היא נכשלת באלקטרונים שבמתכת ובאור." },
      ],
    },
    {
      title: { en: "The prediction nobody expected", he: "התחזית שאיש לא ציפה לה" },
      blocks: [
        { en: "A theory is worth most when it says something surprising. In 1860 [[person:james-clerk-maxwell|James Clerk Maxwell]] used it to calculate the [[term:viscosity|viscosity]] of a gas, the drag it puts between surfaces that slide past each other. Common sense says that a thinner gas drags less. The theory says that it makes no difference.", he: "תאוריה שווה יותר מכול כשהיא אומרת משהו מפתיע. ב־1860 השתמש בה [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] כדי לחשב את [[term:viscosity|הצמיגות]] של גז, הגרר שהוא יוצר בין משטחים שמחליקים זה על פני זה. השכל הישר אומר שגז דליל יותר גורר פחות. התאוריה אומרת שזה לא משנה." },
        { en: "The reason is that molecules carry the drag from one layer to the next. With half as many of them there are half as many carriers, but each one flies twice as far before it is stopped. The two effects cancel. Maxwell called the result \"very startling\", and the only experiment he knew spoke against it. So he built one of his own, and in 1866 reported that the drag of air stayed the same over a wide range of pressures.", he: "הסיבה היא שהמולקולות מעבירות את הגרר משכבה לשכבה. כשיש חצי מהן יש חצי מהנושאות, אבל כל אחת עפה למרחק כפול לפני שהיא נעצרת. שתי ההשפעות מתבטלות. מקסוול קרא לתוצאה ״מפתיעה מאוד״, והניסוי היחיד שהכיר דיבר נגדה. לכן בנה ניסוי משלו, וב־1866 דיווח שהגרר של האוויר נשאר אותו דבר בתחום רחב של לחצים." },
        {
          scene: "GasDragPressureScene",
          caption: { en: "The drag of nitrogen between two plates, against its pressure. It runs from near vacuum to 250 times the atmosphere. Over a wide middle range the curve is level: thin air rubs as hard as thick. It falls only when molecules fly from plate to plate without meeting.", he: "הגרר של חנקן בין שני לוחות, מול הלחץ שלו. הגרף עובר מכמעט ריק ועד פי 250 מלחץ האטמוספרה. בתחום אמצעי רחב העקומה אופקית: אוויר דליל מחכך חזק כמו אוויר צפוף. היא יורדת רק כשמולקולות עפות מלוח ללוח בלי להיפגש." },
        },
        { en: "The level stretch ends on both sides, and the theory tells us where. In a good vacuum the [[term:mean-free-path|mean free path]] becomes longer than the gap, and then the drag does fall. In a strongly compressed gas the molecules are never alone, and the assumptions fail.", he: "הקטע האופקי נגמר בשני הצדדים, והתאוריה אומרת לנו היכן. בריק טוב [[term:mean-free-path|המהלך החופשי הממוצע]] נעשה ארוך מהרווח, ואז הגרר כן יורד. בגז דחוס מאוד המולקולות אף פעם לא לבד, וההנחות נכשלות." },
      ],
    },
    {
      title: { en: "Where the simple theory stops", he: "היכן התאוריה הפשוטה נעצרת" },
      blocks: [
        { en: "Real molecules have a size and attract one another. [[person:johannes-van-der-waals|Johannes van der Waals]] built both into his [[term:van-der-waals-equation|equation for real gases]]. Molecules made of several atoms can also turn and vibrate, and this stores energy that does not show in the pressure. How much they store is governed by quantum mechanics, so hydrogen at 100 K takes up less heat than the classical theory says.", he: "למולקולות אמיתיות יש גודל, והן מושכות זו את זו. [[person:johannes-van-der-waals|יוהנס דידריק ואן דר ואלס]] הכניס את שני הדברים ל[[term:van-der-waals-equation|משוואה שלו לגזים אמיתיים]]. מולקולות שבנויות מכמה אטומים יכולות גם להסתובב ולרטוט, וזה אוגר אנרגיה שלא מופיעה בלחץ. כמה הן אוגרות, קובעת מכניקת הקוונטים, ולכן מימן ב־⁦100 K⁩ קולט פחות חום ממה שהתאוריה הקלאסית אומרת." },
        { en: "The strongest evidence came from a drop of liquid. In 1905 [[person:albert-einstein|Albert Einstein]] calculated how far a grain in water must wander if molecules strike it from all sides. [[person:jean-baptiste-perrin|Jean Perrin]] measured it under the microscope and counted molecules in this way. After that, few people doubted that they exist. The article on [[term:brownian-motion|Brownian motion]] tells the story.", he: "הראיה החזקה ביותר באה מטיפה של נוזל. ב־1905 חישב [[person:albert-einstein|אלברט איינשטיין]] כמה רחוק גרגיר במים חייב לנדוד אם מולקולות מכות בו מכל צד. [[person:jean-baptiste-perrin|ז׳אן בטיסט פרן]] מדד את זה במיקרוסקופ, וכך ספר מולקולות. אחרי זה מעטים פקפקו בקיומן. הערך על [[term:brownian-motion|תנועה בראונית]] מספר את הסיפור." },
      ],
    },
  ],
  formulas: [
    {
      tex: "PV = \\tfrac13 N m \\langle v^2 \\rangle",
      text: { en: "The central result. N molecules of mass m in a volume V press on its walls with pressure P. The angle brackets mean the average of the squared speed.", he: "התוצאה המרכזית. ‏N מולקולות במסה m בנפח V לוחצות על הקירות שלו בלחץ P. הסוגריים המשולשים מסמנים את הממוצע של ריבועי המהירות." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "\\tfrac12 m \\langle v^2 \\rangle = \\tfrac32 k_B T",
      text: { en: "What temperature means in a gas: the average energy of flight of one molecule. The constant k_B is Boltzmann's.", he: "משמעות הטמפרטורה בגז: האנרגיה הממוצעת של המעוף של מולקולה אחת. הקבוע ⁦k_B⁩ הוא קבוע בולצמן." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "v_{\\text{rms}} = \\sqrt{\\frac{3 k_B T}{m}}",
      text: { en: "The typical speed that follows from it, called the root-mean-square speed. For nitrogen at 300 K it is 517 m/s.", he: "המהירות האופיינית שנובעת מזה, שורש ממוצע ריבועי המהירות, ובקיצור מהירות rms. בחנקן ב־⁦300 K⁩ היא ⁦517 m/s⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "\\lambda = \\frac{1}{\\sqrt2\\,\\pi d^2 n}",
      text: { en: "The mean free path: how far a molecule of diameter d flies between collisions when there are n molecules in a cubic metre.", he: "המהלך החופשי הממוצע: כמה רחוק עפה מולקולה בקוטר d בין התנגשויות, כשיש n מולקולות במטר מעוקב." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "\\eta \\approx \\tfrac13\\,\\rho\\,\\bar v\\,\\lambda",
      text: { en: "The viscosity of a gas, from its density, the mean speed and the free path. If the density is halved the free path doubles, and nothing changes. The factor is rough: for hard balls the exact theory gives 0.499.", he: "הצמיגות של גז, מתוך הצפיפות שלו, המהירות הממוצעת והמהלך החופשי. אם הצפיפות קטנה לחצי, המהלך החופשי מוכפל, ושום דבר לא משתנה. הגורם גס: לכדורים קשים התאוריה המדויקת נותנת 0.499." },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
  ],
  table: {
    title: { en: "Inside a cubic centimetre of nitrogen", he: "בתוך סנטימטר מעוקב של חנקן" },
    intro: { en: "Pure nitrogen at 300 K and one atmosphere, calculated with the formulas of kinetic theory and a molecular diameter of 0.37 nm. Air is very similar.", he: "חנקן טהור ב־⁦300 K⁩ ובאטמוספרה אחת, מחושב לפי הנוסחאות של התאוריה הקינטית ועם קוטר מולקולה של ⁦0.37 nm⁩. האוויר דומה מאוד." },
    header: [{ en: "Quantity", he: "גודל" }, { en: "Value", he: "ערך" }],
    rows: [
      [{ en: "Molecules in 1 cm³", he: "מולקולות ב־⁦1 cm³⁩" }, { en: "2.4 × 10¹⁹", he: "2.4 × 10¹⁹" }],
      [{ en: "Diameter of a molecule", he: "קוטר של מולקולה" }, { en: "0.37 nm", he: "⁦0.37 nm⁩" }],
      [{ en: "Distance between neighbours", he: "המרחק בין שכנות" }, { en: "about 3.4 nm", he: "בערך ⁦3.4 nm⁩" }],
      [{ en: "Mean speed", he: "המהירות הממוצעת" }, { en: "476 m/s", he: "⁦476 m/s⁩" }],
      [{ en: "Root-mean-square speed", he: "מהירות rms" }, { en: "517 m/s", he: "⁦517 m/s⁩" }],
      [{ en: "Mean energy of flight", he: "האנרגיה הממוצעת של המעוף" }, { en: "6.2 × 10⁻²¹ J", he: "⁦6.2 × 10⁻²¹ J⁩" }],
      [{ en: "Mean free path", he: "המהלך החופשי הממוצע" }, { en: "67 nm", he: "⁦67 nm⁩" }],
      [{ en: "Collisions of one molecule", he: "התנגשויות של מולקולה אחת" }, { en: "7 billion a second", he: "7 מיליארד בשנייה" }],
      [{ en: "Hits on 1 cm² of wall", he: "פגיעות ב־⁦1 cm²⁩ של קיר" }, { en: "2.9 × 10²³ a second", he: "⁦2.9 × 10²³⁩ בשנייה" }],
    ],
  },
  timeline: [
    {
      year: "1738",
      title: { en: "Bernoulli's piston", he: "הבוכנה של ברנולי" },
      text: { en: "[[person:daniel-bernoulli|Daniel Bernoulli]] describes air as tiny bodies in rapid motion that hold up a piston by their blows. He finds that the pressure grows with the square of their speed.", he: "[[person:daniel-bernoulli|דניאל ברנולי]] מתאר את האוויר כגופים זעירים בתנועה מהירה, שמחזיקים בוכנה במכות שלהם. הוא מוצא שהלחץ גדל עם ריבוע המהירות שלהם." },
    },
    {
      year: "1845",
      title: { en: "A paper called nonsense", he: "מאמר שנקרא שטויות" },
      text: { en: "The Royal Society turns down the kinetic theory of John James Waterston. It is found in the archives and printed in 1892, after his death.", he: "החברה המלכותית דוחה את התאוריה הקינטית של ג׳ון ג׳יימס ווטרסטון. היא נמצאת בארכיון ונדפסת ב־1892, אחרי מותו." },
    },
    {
      year: { en: "1856 and 1857", he: "1856 ו־1857" },
      title: { en: "A fresh start", he: "התחלה חדשה" },
      text: { en: "[[person:august-kronig|August Krönig]] publishes a short theory of moving molecules. [[person:rudolf-clausius|Rudolf Clausius]] follows with a fuller one and works out speeds: 461 m/s for oxygen at 0 °C.", he: "[[person:august-kronig|אוגוסט קרניג]] מפרסם תאוריה קצרה של מולקולות נעות. [[person:rudolf-clausius|רודולף קלאוזיוס]] בא אחריו עם תאוריה מלאה יותר ומחשב מהירויות: ⁦461 m/s⁩ לחמצן ב־⁦0 °C⁩." },
    },
    {
      year: "1858",
      title: { en: "The free path", he: "המהלך החופשי" },
      text: { en: "The meteorologist Buys Ballot asks why, with such speeds, smoke hangs in a room. Clausius answers that molecules collide too often to get far.", he: "המטאורולוג בויס בלוט שואל למה, במהירויות כאלה, עשן נשאר תלוי בחדר. קלאוזיוס עונה שמולקולות מתנגשות לעיתים קרובות מכדי להגיע רחוק." },
    },
    {
      year: "1860",
      title: { en: "Not one speed but many", he: "לא מהירות אחת אלא הרבה" },
      text: { en: "Maxwell describes how the speeds are spread, and finds that the viscosity of a gas should not depend on its density.", he: "מקסוול מתאר איך המהירויות מתפלגות, ומוצא שהצמיגות של גז לא אמורה להיות תלויה בצפיפות שלו." },
    },
    {
      year: "1866",
      title: { en: "The test", he: "המבחן" },
      text: { en: "Maxwell's own experiment confirms it. This did much to win acceptance for the theory.", he: "הניסוי של מקסוול עצמו מאשר את זה. זה תרם הרבה לקבלת התאוריה." },
    },
    {
      year: "1867",
      title: { en: "The name", he: "השם" },
      text: { en: "William Thomson and Peter Tait use the name kinetic theory in their *Treatise on Natural Philosophy*. Maxwell had called his subject the dynamical theory of gases.", he: "ויליאם תומסון ופיטר טייט משתמשים בשם תאוריה קינטית בספרם *Treatise on Natural Philosophy*. מקסוול קרא לתחום שלו התאוריה הדינמית של הגזים." },
    },
    {
      year: "1926",
      title: { en: "Nobel Prize for Perrin", he: "פרס נובל לפרן" },
      text: { en: "Jean Perrin receives the prize for his work on the discontinuous structure of matter.", he: "ז׳אן בטיסט פרן מקבל את הפרס על עבודתו על המבנה הלא רציף של החומר." },
    },
  ],
  questions: [
    {
      question: { en: "What are the main assumptions of kinetic theory?", he: "מהן ההנחות העיקריות של התאוריה הקינטית?" },
      answer: { en: "Very many molecules, tiny compared with their distances; straight flight between collisions; no forces except on contact; bounces without loss of energy; and no preferred direction.", he: "מולקולות רבות מאוד, זעירות לעומת המרחקים ביניהן; מעוף ישר בין התנגשויות; שום כוח חוץ מאשר במגע; היהדפות בלי אובדן אנרגיה; ואין כיוון מועדף." },
    },
    {
      question: { en: "Does kinetic theory apply to liquids and solids?", he: "האם התאוריה הקינטית חלה על נוזלים ומוצקים?" },
      answer: { en: "The central idea does: in all matter the particles move, and more strongly when it is hot. But the simple formulas are for gases. In a liquid the molecules are always in touch, and in a solid they swing around fixed places.", he: "הרעיון המרכזי כן: בכל חומר החלקיקים נעים, ונעים חזק יותר כשהוא חם. אבל הנוסחאות הפשוטות הן לגזים. בנוזל המולקולות נוגעות זו בזו תמיד, ובמוצק הן מתנדנדות סביב מקומות קבועים." },
    },
    {
      question: { en: "Do molecules stop at absolute zero?", he: "האם מולקולות נעצרות באפס המוחלט?" },
      answer: { en: "The classical formula says so, but it no longer holds there. Quantum mechanics leaves every particle a smallest motion that cannot be taken away. See [[term:absolute-zero|absolute zero]].", he: "כך אומרת הנוסחה הקלאסית, אבל שם היא כבר לא תקפה. מכניקת הקוונטים משאירה לכל חלקיק תנועה מינימלית שאי אפשר לקחת ממנו. ראו [[term:absolute-zero|האפס המוחלט]]." },
    },
    {
      question: { en: "Why don't the molecules slow down?", he: "למה המולקולות לא מאיטות?" },
      answer: { en: "There is nothing for them to lose energy to. In a collision one molecule may lose energy, but the other gains it. A gas cools only if its walls or surroundings are colder, or if it does work.", he: "אין גוף שהן יכולות לאבד לו אנרגיה. בהתנגשות מולקולה אחת יכולה לאבד אנרגיה, אבל האחרת מרוויחה אותה. גז מתקרר רק אם הקירות או הסביבה שלו קרים יותר, או אם הוא עושה עבודה." },
    },
    {
      question: { en: "Is kinetic theory the same as statistical mechanics?", he: "האם התאוריה הקינטית היא אותו דבר כמו מכניקה סטטיסטית?" },
      answer: { en: "No. Kinetic theory follows molecules and their collisions, so it can also deal with flow, drag and diffusion. Statistical mechanics counts the possible states of a system and works for all kinds of matter. For a gas at rest they agree.", he: "לא. התאוריה הקינטית עוקבת אחרי מולקולות והתנגשויות, ולכן היא יכולה לעסוק גם בזרימה, בגרר ובדיפוזיה. המכניקה הסטטיסטית סופרת את המצבים האפשריים של מערכת, והיא מתאימה לכל סוגי החומר. בגז במנוחה הן מסכימות." },
    },
  ],
  related: ["ideal-gas-law", "mean-free-path", "maxwell-boltzmann-distribution", "temperature", "pressure", "brownian-motion", "rms-speed", "viscosity", "h-theorem"],
  links: [
    { url: "https://terpconnect.umd.edu/~lvrmr/History/Revival.html", label: { en: "Revival of kinetic theory by Clausius (1857–1858)", he: "התחייה של התאוריה הקינטית אצל קלאוזיוס (1857–1858)" }, publisher: "University of Maryland" },
    { url: "https://galileo.phys.virginia.edu/classes/152.mf1i.spring02/MolecularCollisions.pdf", label: { en: "Michael Fowler, Molecular collisions: the objection, the free path and Maxwell's viscosity", he: "מייקל פאולר, התנגשויות של מולקולות: ההתנגדות, המהלך החופשי והצמיגות של מקסוול" }, publisher: "University of Virginia" },
    { url: "https://arxiv.org/pdf/cond-mat/0601210", label: { en: "Viscosity from Newton to modern non-equilibrium statistical mechanics: Maxwell's papers of 1860 and 1866, and the name of the theory", he: "צמיגות מניוטון ועד המכניקה הסטטיסטית המודרנית מחוץ לשיווי משקל: המאמרים של מקסוול מ־1860 ומ־1866, והשם של התאוריה" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Kinetic_theory_of_gases", label: { en: "Kinetic theory of gases", he: "התאוריה הקינטית של הגזים" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Hydrodynamica", label: { en: "Hydrodynamica: Bernoulli's chapter on gases", he: "⁦Hydrodynamica⁩: הפרק של ברנולי על גזים" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/John_James_Waterston", label: { en: "John James Waterston", he: "ג׳ון ג׳יימס ווטרסטון" }, publisher: "Wikipedia" },
    { url: "https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed", label: { en: "University Physics 2: pressure, temperature and rms speed", he: "פיזיקה לאוניברסיטה 2: לחץ, טמפרטורה ומהירות rms" }, publisher: "OpenStax" },
    { url: "https://www.nobelprize.org/prizes/physics/1926/perrin/facts/", label: { en: "Jean Baptiste Perrin: facts", he: "ז׳אן בטיסט פרן: עובדות" }, publisher: "The Nobel Prize" },
    { url: "https://webbook.nist.gov/chemistry/fluid/", label: { en: "Thermophysical properties of fluid systems: volumes and viscosities of real gases", he: "תכונות תרמופיזיקליות של זורמים: נפחים וצמיגויות של גזים אמיתיים" }, publisher: "NIST Chemistry WebBook" },
  ],
};
