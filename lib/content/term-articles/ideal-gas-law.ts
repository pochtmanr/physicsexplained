import type { TermArticle } from "./types";

export const idealGasLaw: TermArticle = {
  seo: {
    title: { en: "What Is an Ideal Gas? Its Law, Units and Limits", he: "מהו גז אידאלי? החוק שלו, יחידות וגבולות" },
    description: { en: "An ideal gas is one whose molecules ignore one another. Its law, PV = nRT, gives pressure, volume, temperature or amount from the other three.", he: "גז אידאלי הוא גז שהמולקולות שלו מתעלמות זו מזו. החוק שלו, ⁦PV = nRT⁩, נותן לחץ, נפח, טמפרטורה או כמות מתוך שלושת האחרים." },
  },
  definition: [
    { en: "The ideal gas law says how the pressure $P$, volume $V$, temperature $T$ and amount $n$ of a gas hang together: $PV = nRT$. Know three of them, and the fourth follows. $R$ is the [[term:gas-constant|gas constant]], 8.314 J/(mol·K), the same for every gas.", he: "חוק הגז האידאלי אומר איך הלחץ $P$, הנפח $V$, הטמפרטורה $T$ והכמות $n$ של גז קשורים זה בזה: $PV = nRT$. דעו שלושה מהם, והרביעי נובע מהם. $R$ הוא [[term:gas-constant|קבוע הגזים]], ⁦8.314 J/(mol·K)⁩, זהה לכל הגזים." },
    { en: "An *ideal gas* is a gas that obeys this law exactly. No real gas does. It is a picture of molecules that take up no room and feel nothing of one another except when they collide. Real gases come close when they are thin and warm, and the air in a room is so close that the difference is less than a tenth of one per cent.", he: "*גז אידאלי* הוא גז שמציית לחוק הזה בדיוק. שום גז אמיתי אינו כזה. זו תמונה של מולקולות שלא תופסות מקום ולא מרגישות דבר זו מזו, חוץ מרגעי ההתנגשות. גזים אמיתיים מתקרבים לכך כשהם דלילים וחמים, והאוויר בחדר קרוב כל כך שההבדל קטן מעשירית האחוז." },
    { en: "The law needs $T$ in kelvin and the pressure above vacuum, not above the atmosphere. In the figure you can set three of the quantities and watch the gas answer with the last one.", he: "בחוק הזה $T$ חייבת להיות בקלווין, והלחץ נמדד מהריק ולא מהאטמוספרה. באיור אפשר לקבוע שלושה מהגדלים ולראות את הגז עונה באחרון." },
    {
      scene: "GasLawRectangleScene",
      caption: { en: "Three quantities are yours, and the gas decides the fourth. The dot is the state of the gas, and the shaded rectangle between it and the axes has the area PV, an energy. Change pressure and volume at constant temperature and the rectangle changes its shape but not its area. A hotter gas, or more of it, makes it larger.", he: "שלושה גדלים בידיכם, ואת הרביעי קובע הגז. הנקודה היא המצב של הגז, והשטח של המלבן המוצלל שבינה לבין הצירים הוא ⁦PV⁩, אנרגיה. שנו את הלחץ ואת הנפח בטמפרטורה קבועה, והמלבן משנה את צורתו אבל לא את שטחו. גז חם יותר, או יותר גז, מגדילים אותו." },
    },
    { en: "The rectangle shows the law in one picture. Pressure times volume is the shaded area. The area equals $nRT$, so it grows only if the gas gets hotter or if there is more of it. For one mole at 300 K it is 2494 joules, about the energy that lifts a litre of water 254 metres.", he: "המלבן מראה את החוק בתמונה אחת. לחץ כפול נפח הוא השטח המוצלל. השטח שווה ל־$nRT$, ולכן הוא גדל רק אם הגז מתחמם או אם יש ממנו יותר. למול אחד ב־⁦300 K⁩ הוא 2494 ג׳אול, בערך האנרגיה שמרימה ליטר של מים לגובה 254 מטרים." },
  ],
  sections: [
    {
      title: { en: "Three older laws inside it", he: "שלושה חוקים ישנים יותר בתוכו" },
      blocks: [
        { en: "Hold two of the four quantities fixed, and the ideal gas law turns into a law that was known before it. At constant temperature and amount, $PV$ is constant: [[term:boyles-law|Boyle's law]]. At constant pressure and amount, $V$ is proportional to $T$: [[term:charles-law|Charles's law]]. At constant pressure and temperature, $V$ is proportional to $n$: [[person:amedeo-avogadro|Avogadro's]] law, equal volumes for equal numbers of molecules.", he: "החזיקו שניים מארבעת הגדלים קבועים, וחוק הגז האידאלי הופך לחוק שהיה ידוע לפניו. בטמפרטורה ובכמות קבועות $PV$ קבוע: [[term:boyles-law|חוק בויל]]. בלחץ ובכמות קבועים $V$ פרופורציונלי ל־$T$: [[term:charles-law|חוק שארל]]. בלחץ ובטמפרטורה קבועים $V$ פרופורציונלי ל־$n$: החוק של [[person:amedeo-avogadro|אבוגדרו]], נפחים שווים למספרים שווים של מולקולות." },
        { en: "Our page on [[/thermodynamics/the-ideal-gas-law|the ideal gas law]] tells how the three were found and puts them together step by step. [[person:benoit-clapeyron|Benoît Clapeyron]] wrote the first two as one equation in 1834. The name came later: [[person:rudolf-clausius|Rudolf Clausius]] used the term ideal gas by 1857 and credited Regnault with it.", he: "העמוד שלנו על [[/thermodynamics/the-ideal-gas-law|חוק הגז האידאלי]] מספר איך מצאו את השלושה ומחבר אותם צעד אחר צעד. [[person:benoit-clapeyron|בנואה קלפרון]] כתב את שני הראשונים כמשוואה אחת ב־1834. השם בא מאוחר יותר: [[person:rudolf-clausius|רודולף קלאוזיוס]] השתמש במונח גז אידאלי כבר ב־1857 וייחס אותו לרניו." },
      ],
    },
    {
      title: { en: "How to use it", he: "איך משתמשים בו" },
      blocks: [
        { en: "Decide which quantity you want and solve for it. How much air is in an empty two-litre bottle at 300 K? The pressure is 101,325 Pa and the volume 0.002 m³, so $n = PV/RT = 101325 \\times 0.002 / (8.314 \\times 300) = 0.081$ moles. With 29 grams per mole that is 2.4 grams of air.", he: "החליטו איזה גודל אתם מחפשים ובודדו אותו. כמה אוויר יש בבקבוק ריק של שני ליטרים ב־⁦300 K⁩? הלחץ הוא ⁦101,325 Pa⁩ והנפח ⁦0.002 m³⁩, ולכן $n = PV/RT = 101325 \\times 0.002 / (8.314 \\times 300) = 0.081$ מולים. עם 29 גרם למול אלה 2.4 גרם של אוויר." },
        { en: "If the gas is the same before and after, the constant drops out, and it is enough to compare: $P_1V_1/T_1 = P_2V_2/T_2$. A spray can at 20 °C with 4 bar inside, left in a car at 60 °C, would reach $4 \\times 333/293 = 4.5$ bar if it held only gas. Many cans hold a liquid that evaporates as well, and then the pressure climbs faster.", he: "אם הגז הוא אותו גז לפני ואחרי, הקבוע מצטמצם, ומספיק להשוות: $P_1V_1/T_1 = P_2V_2/T_2$. תרסיס ב־⁦20 °C⁩ עם ⁦4 bar⁩ בפנים, שנשאר במכונית ב־⁦60 °C⁩, היה מגיע ל־$4 \\times 333/293 = 4.5$ ⁦bar⁩ אילו היה בו רק גז. בתרסיסים רבים יש גם נוזל שמתאדה, ואז הלחץ עולה מהר יותר." },
        { en: "Two slips cause most wrong answers: a temperature in degrees Celsius, and a pressure read from a gauge without adding the atmosphere.", he: "שתי טעויות גורמות לרוב התשובות הלא נכונות: טמפרטורה במעלות צלזיוס, ולחץ שנקרא ממד לחץ בלי להוסיף את האטמוספרה." },
      ],
    },
    {
      title: { en: "How far real gases stray", he: "כמה סוטים גזים אמיתיים" },
      blocks: [
        { en: "Molecules do attract each other a little, which draws a real gas together, and they do take up room, which keeps it apart. The first effect makes the volume smaller than the law says and the second makes it larger. The ratio of the true $PV$ to $nRT$ is the [[term:compressibility-factor|compressibility factor]] $Z$, and for an ideal gas it is 1.", he: "מולקולות בכל זאת מושכות זו את זו קצת, וזה מכנס גז אמיתי; והן בכל זאת תופסות מקום, וזה מרחיק אותן זו מזו. ההשפעה הראשונה מקטינה את הנפח לעומת מה שהחוק אומר, והשנייה מגדילה אותו. היחס בין ה־$PV$ האמיתי ל־$nRT$ הוא [[term:compressibility-factor|גורם הדחיסות]] $Z$, ובגז אידאלי הוא 1." },
        {
          scene: "IdealVsRealGasScene",
          caption: { en: "The ideal gas is the level line, and real gases leave it. They do so as the pressure rises. Below the line attraction wins, above it the size of the molecules. Every gas starts on the line at low pressure. How soon it leaves depends on the gas and on how cold it is.", he: "הגז האידאלי הוא הקו האופקי, וגזים אמיתיים עוזבים אותו. הם עושים זאת כשהלחץ עולה. מתחת לקו המשיכה מנצחת, מעליו גודל המולקולות. כל גז מתחיל על הקו בלחץ נמוך. כמה מהר הוא עוזב אותו, זה תלוי בגז ובמידת הקור שלו." },
        },
        { en: "At 300 K and 10 bar nitrogen is off by 0.2% and carbon dioxide by 5%. At 1000 bar both take more than one and a half times the room the law allows. And an ideal gas would stay a gas at any pressure and any temperature, while real ones turn liquid. The [[term:van-der-waals-equation|van der Waals equation]] was the first to describe both the deviations and the liquid.", he: "ב־⁦300 K⁩ וב־⁦10 bar⁩ חנקן סוטה ב־0.2% ופחמן דו־חמצני ב־5%. ב־⁦1000 bar⁩ שניהם תופסים יותר מפי אחד וחצי מהמקום שהחוק נותן להם. וגז אידאלי היה נשאר גז בכל לחץ ובכל טמפרטורה, ואילו גזים אמיתיים הופכים לנוזל. [[term:van-der-waals-equation|משוואת ואן דר ואלס]] הייתה הראשונה שתיארה גם את הסטיות וגם את הנוזל." },
      ],
    },
    {
      title: { en: "Why such a simple law works", he: "למה חוק פשוט כל כך עובד" },
      blocks: [
        { en: "In the air around you a molecule has a cube of space about 3.4 nanometres wide to itself, and is itself about a tenth as wide. Most of the time it flies alone, so it makes no difference what kind of molecule it is. All that counts is how many there are and how fast they move. From this picture [[/thermodynamics/pressure-from-molecular-collisions|the pressure can be worked out]], and the result has the form of $PV = Nk_BT$, the same law counted in single molecules.", he: "באוויר שסביבכם יש לכל מולקולה קובייה משלה ברוחב של כ־3.4 ננומטר, והיא עצמה רחבה בערך עשירית מזה. רוב הזמן היא עפה לבדה, ולכן לא משנה איזו מולקולה היא. כל מה שקובע הוא כמה מולקולות יש וכמה מהר הן נעות. מהתמונה הזאת [[/thermodynamics/pressure-from-molecular-collisions|אפשר לחשב את הלחץ]], ולתוצאה יש הצורה של $PV = Nk_BT$, אותו חוק שנספר במולקולות בודדות." },
        { en: "The picture reaches further than air. The hydrogen and helium deep inside the Sun are squeezed to more than the density of lead. Yet they follow the ideal gas law fairly well, because the atoms there have lost their electrons, and what is left is tiny and very fast.", he: "התמונה מגיעה רחוק יותר מהאוויר. המימן וההליום בעומק השמש דחוסים לצפיפות גדולה מזו של עופרת. ובכל זאת הם מצייתים לחוק הגז האידאלי לא רע, כי האטומים שם איבדו את האלקטרונים שלהם, ומה שנשאר זעיר ומהיר מאוד." },
      ],
    },
  ],
  formulas: [
    {
      tex: "PV = nRT",
      text: { en: "The law for n moles. In SI units P is in pascals, V in cubic metres and T in kelvin.", he: "החוק ל־n מולים. ביחידות ⁦SI⁩, P בפסקל, V במטרים מעוקבים ו־T בקלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "PV = N k_B T",
      text: { en: "The same law for N molecules, with the Boltzmann constant in place of R.", he: "אותו חוק ל־N מולקולות, עם קבוע בולצמן במקום R." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}",
      text: { en: "For a sealed sample of gas before and after a change. Any units will do for pressure and volume, but T must be in kelvin.", he: "לדגימה סגורה של גז לפני שינוי ואחריו. ללחץ ולנפח מתאימה כל יחידה, אבל T חייבת להיות בקלווין." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\rho = \\frac{PM}{RT}",
      text: { en: "The density of a gas of molar mass M. For air at 300 K and one atmosphere it is 1.18 kg/m³.", he: "הצפיפות של גז בעל מסה מולרית M. לאוויר ב־⁦300 K⁩ ובאטמוספרה אחת היא ⁦1.18 kg/m³⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "Z = \\frac{PV}{nRT}",
      text: { en: "The test for a real gas: 1 if it is ideal, less if attraction wins, more if the size of the molecules does.", he: "המבחן לגז אמיתי: 1 אם הוא אידאלי, פחות אם המשיכה מנצחת, יותר אם גודל המולקולות מנצח." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
  ],
  table: {
    title: { en: "How good is the law? Four gases at 300 K", he: "כמה טוב החוק? ארבעה גזים ב־⁦300 K⁩" },
    intro: { en: "The true volume compared with the volume from PV = nRT, from reference data of NIST. A minus sign means that the gas takes less room than the law says.", he: "הנפח האמיתי לעומת הנפח לפי ⁦PV = nRT⁩, מנתוני ייחוס של ⁦NIST⁩. סימן מינוס פירושו שהגז תופס פחות מקום ממה שהחוק אומר." },
    header: [{ en: "Gas", he: "גז" }, { en: "1 bar", he: "⁦1 bar⁩" }, { en: "10 bar", he: "⁦10 bar⁩" }, { en: "40 bar", he: "⁦40 bar⁩" }, { en: "1000 bar", he: "⁦1000 bar⁩" }],
    rows: [
      [{ en: "Helium", he: "הליום" }, "+0.05%", "+0.5%", "+1.9%", "+43%"],
      [{ en: "Hydrogen", he: "מימן" }, "+0.06%", "+0.6%", "+2.4%", "+64%"],
      [{ en: "Nitrogen", he: "חנקן" }, "−0.02%", "−0.2%", "−0.4%", "+97%"],
      [{ en: "Carbon dioxide", he: "פחמן דו־חמצני" }, "−0.5%", "−5.0%", "−23%", { en: "+56%, no longer a gas", he: "⁦+56%⁩, כבר לא גז" }],
    ],
  },
  timeline: [
    {
      year: "1662",
      title: { en: "Pressure and volume", he: "לחץ ונפח" },
      text: { en: "[[person:robert-boyle|Robert Boyle]] prints his measurements on squeezed air.", he: "[[person:robert-boyle|רוברט בויל]] מדפיס את המדידות שלו באוויר דחוס." },
    },
    {
      year: "1802",
      title: { en: "Volume and temperature", he: "נפח וטמפרטורה" },
      text: { en: "[[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] shows that all gases expand alike when they are heated, and credits [[person:jacques-charles|Jacques Charles]].", he: "[[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] מראה שכל הגזים מתפשטים באותה מידה כשמחממים אותם, ומייחס את הגילוי ל[[person:jacques-charles|ז׳אק שארל]]." },
    },
    {
      year: "1811",
      title: { en: "Volume and number", he: "נפח ומספר" },
      text: { en: "[[person:amedeo-avogadro|Amedeo Avogadro]] proposes that equal volumes of gases hold equal numbers of molecules.", he: "[[person:amedeo-avogadro|אמדאו אבוגדרו]] מציע שבנפחים שווים של גזים יש מספר שווה של מולקולות." },
    },
    {
      year: "1834",
      title: { en: "One equation", he: "משוואה אחת" },
      text: { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] joins the laws of pressure and temperature as pv = R(267 + t).", he: "[[person:benoit-clapeyron|בנואה קלפרון]] מחבר את חוקי הלחץ והטמפרטורה בצורה ⁦pv = R(267 + t)⁩." },
    },
    {
      year: "1856–1857",
      title: { en: "From moving molecules", he: "מתוך מולקולות בתנועה" },
      text: { en: "[[person:august-kronig|August Krönig]] and then [[person:rudolf-clausius|Rudolf Clausius]] derive the law from molecules in motion. Clausius uses the words ideal gas.", he: "[[person:august-kronig|אוגוסט קרניג]] ואחריו [[person:rudolf-clausius|רודולף קלאוזיוס]] גוזרים את החוק ממולקולות בתנועה. קלאוזיוס משתמש במילים גז אידאלי." },
    },
    {
      year: "1873",
      title: { en: "Its limits, and its modern constant", he: "הגבולות שלו, והקבוע המודרני" },
      text: { en: "[[person:johannes-van-der-waals|Johannes van der Waals]] extends the law to dense gases and liquids. In the same year August Horstmann writes it for one mole, with one R for every gas.", he: "[[person:johannes-van-der-waals|יוהנס ואן דר ואלס]] מרחיב את החוק לגזים צפופים ולנוזלים. באותה שנה אוגוסט הורסטמן כותב אותו למול אחד, עם R אחד לכל הגזים." },
    },
  ],
  questions: [
    {
      question: { en: "What is an ideal gas?", he: "מהו גז אידאלי?" },
      answer: { en: "An imagined gas whose molecules have no size and do not attract or repel one another. It obeys PV = nRT exactly. Real gases behave almost like it when they are thin and well above the temperature at which they turn liquid.", he: "גז מדומיין שלמולקולות שלו אין גודל, והן לא מושכות ולא דוחות זו את זו. הוא מציית ל־⁦PV = nRT⁩ בדיוק. גזים אמיתיים מתנהגים כמעט כמוהו כשהם דלילים והרבה מעל הטמפרטורה שבה הם הופכים לנוזל." },
    },
    {
      question: { en: "What do P, V, n, R and T stand for?", he: "מה מייצגות האותיות ⁦P⁩, ⁦V⁩, ⁦n⁩, ⁦R⁩ ו־⁦T⁩?" },
      answer: { en: "P is the pressure, V the volume, n the amount in moles, R the gas constant, 8.314 J/(mol·K), and T the temperature in kelvin.", he: "P הוא הלחץ, V הנפח, n הכמות במולים, R קבוע הגזים, ⁦8.314 J/(mol·K)⁩, ו־T הטמפרטורה בקלווין." },
    },
    {
      question: { en: "When does the ideal gas law not work?", he: "מתי חוק הגז האידאלי לא עובד?" },
      answer: { en: "When the molecules are close together or slow: at high pressure, or near the point where the gas turns liquid. Steam close to 100 °C and carbon dioxide in a gas bottle are common examples.", he: "כשהמולקולות קרובות זו לזו או איטיות: בלחץ גבוה, או קרוב לנקודה שבה הגז הופך לנוזל. קיטור קרוב ל־⁦100 °C⁩ ופחמן דו־חמצני במכל גז הם דוגמאות נפוצות." },
    },
    {
      question: { en: "Is air an ideal gas?", he: "האם אוויר הוא גז אידאלי?" },
      answer: { en: "For nearly every everyday purpose, yes. At room temperature and pressure the law is right to better than 0.1%.", he: "כמעט לכל צורך יומיומי, כן. בטמפרטורת החדר ובלחץ החדר הסטייה מהחוק קטנה מ־0.1%." },
    },
    {
      question: { en: "How much room does one mole of gas take?", he: "כמה מקום תופס מול אחד של גז?" },
      answer: { en: "24.6 litres at 300 K and one atmosphere, 22.4 litres at 0 °C and one atmosphere. Schoolbooks that use 1 bar in place of one atmosphere give 22.7 litres at 0 °C.", he: "24.6 ליטר ב־⁦300 K⁩ ובאטמוספרה אחת, 22.4 ליטר ב־⁦0 °C⁩ ובאטמוספרה אחת. ספרי לימוד שמשתמשים ב־⁦1 bar⁩ במקום אטמוספרה אחת נותנים 22.7 ליטר ב־⁦0 °C⁩." },
    },
  ],
  related: ["gas-constant", "boyles-law", "charles-law", "equation-of-state", "mole", "compressibility-factor", "van-der-waals-equation", "kinetic-theory"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Ideal_gas_law",
      label: { en: "The ideal gas law: Clapeyron, Krönig, Clausius", he: "חוק הגז האידאלי: קלפרון, קרניג, קלאוזיוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas",
      label: { en: "Molecular model of an ideal gas", he: "המודל המולקולרי של גז אידאלי" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law",
      label: { en: "Relating pressure, volume, amount and temperature", he: "הקשר בין לחץ, נפח, כמות וטמפרטורה" },
      publisher: "OpenStax",
    },
    {
      url: "https://homepages.uc.edu/~jensenwb/reprints/100.%20Gas%20Constant.pdf",
      label: { en: "Jensen on Clapeyron's equation, Horstmann and the words ideal gas", he: "ינסן על המשוואה של קלפרון, הורסטמן והמילים גז אידאלי" },
      publisher: "Journal of Chemical Education, 2003",
    },
    {
      url: "https://en.wikipedia.org/wiki/Avogadro%27s_law",
      label: { en: "Avogadro's law and the volume of a mole of gas", he: "חוק אבוגדרו והנפח של מול גז" },
      publisher: "Wikipedia",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Volumes of helium, hydrogen, nitrogen and carbon dioxide", he: "נפחים של הליום, מימן, חנקן ופחמן דו־חמצני" },
      publisher: "NIST Chemistry WebBook",
    },
    {
      url: "https://en.wikipedia.org/wiki/Solar_core",
      label: { en: "The density of the Sun's core", he: "הצפיפות של ליבת השמש" },
      publisher: "Wikipedia",
    },
  ],
};
