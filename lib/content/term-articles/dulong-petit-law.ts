import type { TermArticle } from "./types";

export const dulongPetitLaw: TermArticle = {
  seo: {
    title: {
      en: "Dulong–Petit Law: Why Solids Have a Heat Capacity of 3R",
      he: "חוק דולון–פטי: למה קיבול החום של מוצקים הוא 3R",
    },
    description: {
      en: "By the Dulong–Petit law a mole of atoms in a solid element takes about 3R = 24.9 J/(mol·K) to warm by 1 K. Where it holds, and why diamond breaks it.",
      he: "לפי חוק דולון–פטי, מול אטומים ביסוד מוצק צריך כ־⁦3R = 24.9 J/(mol·K)⁩ כדי להתחמם ב־⁦1 K⁩. היכן החוק מתקיים, ולמה יהלום חורג ממנו.",
    },
  },
  definition: [
    {
      en: "The Dulong–Petit law says that one [[term:mole|mole]] of atoms of any solid element needs about the same heat to warm by one kelvin: three times the [[term:gas-constant|gas constant]], $3R \\approx 24.9\\ \\text{J/(mol·K)}$. It holds near room temperature for most metals, and it fails for light, hard solids such as diamond and for every solid that is cold enough.",
      he: "חוק דולון–פטי אומר ש[[term:mole|מול]] אחד של אטומים של כל יסוד מוצק צריך בערך אותו חום כדי להתחמם בקלווין אחד: פי שלושה מ[[term:gas-constant|קבוע הגזים]], $3R \\approx 24.9\\ \\text{J/(mol·K)}$. הוא מתקיים קרוב לטמפרטורת החדר ברוב המתכות, ונכשל במוצקים קלים וקשים כמו יהלום ובכל מוצק שקר מספיק.",
    },
    {
      en: "Counted per gram, the elements look nothing alike. A gram of aluminium takes 0.897 J to warm by one kelvin, and a gram of lead takes 0.130 J, seven times less. But a gram of lead holds far fewer atoms, because each lead atom is nearly eight times as heavy. Take the same number of atoms of each, 27 grams of aluminium and 207 grams of lead, and the two need almost the same heat: 24.2 J and 26.9 J.",
      he: "כשסופרים לגרם, היסודות אינם דומים כלל. גרם אלומיניום צריך ⁦0.897 J⁩ כדי להתחמם בקלווין אחד, וגרם עופרת צריך ⁦0.130 J⁩, פי שבעה פחות. אבל בגרם עופרת יש הרבה פחות אטומים, כי כל אטום עופרת כבד כמעט פי שמונה. קחו אותו מספר אטומים מכל אחד, 27 גרם אלומיניום ו־207 גרם עופרת, והשניים צריכים כמעט אותו חום: ⁦24.2 J⁩ ו־⁦26.9 J⁩.",
    },
    {
      scene: "SpecificHeatBarScene",
      caption: {
        en: "The same nine substances, counted per gram or per mole of atoms. Per gram the bars differ thirty times over. Switch to per mole of atoms and aluminium, iron, copper and lead line up at the dashed line, which marks 3R. Diamond reaches a quarter of it.",
        he: "אותם תשעה חומרים, לגרם או למול אטומים. לגרם העמודות נבדלות פי שלושים. עברו למול אטומים, ואלומיניום, ברזל, נחושת ועופרת מסתדרים לאורך הקו המקווקו, שמסמן 3R. יהלום מגיע לרבע ממנו.",
      },
    },
    {
      en: "So the law is a statement about atoms: in a warm solid, each atom takes the same amount of heat per kelvin, whatever element it belongs to. The quantity that is the same is the [[term:molar-heat-capacity|molar heat capacity]], the [[term:specific-heat-capacity|specific heat]] times the mass of a mole.",
      he: "החוק הוא אפוא אמירה על אטומים: במוצק חם מספיק, כל אטום צריך אותה כמות חום לכל קלווין, יהיה היסוד אשר יהיה. הגודל שנשאר זהה הוא [[term:molar-heat-capacity|קיבול החום המולרי]], כלומר [[term:specific-heat-capacity|החום הסגולי]] כפול המסה של מול.",
    },
  ],
  sections: [
    {
      title: { en: "How Petit and Dulong found it", he: "איך מצאו אותו פטי ודולון" },
      blocks: [
        {
          en: "In 1819 two professors in Paris, [[person:alexis-petit|Alexis Petit]] and [[person:pierre-louis-dulong|Pierre Louis Dulong]], published the specific heats of thirteen solid elements: bismuth, lead, gold, platinum, tin, silver, zinc, tellurium, copper, nickel, iron, cobalt and sulphur. They did not use the method of mixtures. Their method, they wrote, \"is founded upon the laws of cooling\": a small sample with a larger heat capacity takes longer to cool through the same few degrees, so the ratio of two heat capacities can be found from the ratio of two times.",
          he: "ב־1819 פרסמו שני פרופסורים בפריז, [[person:alexis-petit|אלכסיס פטי]] ו[[person:pierre-louis-dulong|פייר לואי דולון]], את החום הסגולי של שלושה־עשר יסודות מוצקים: ביסמוט, עופרת, זהב, פלטינה, בדיל, כסף, אבץ, טלוריום, נחושת, ניקל, ברזל, קובלט וגופרית. הם לא השתמשו בשיטת התערובות. השיטה שלהם, כתבו, ״מבוססת על חוקי ההתקררות״: דגימה קטנה שקיבול החום שלה גדול יותר מתקררת לאט יותר לאורך אותן מעלות ספורות, ולכן אפשר למצוא את היחס בין שני קיבולי חום מהיחס בין שני זמנים.",
        },
        {
          en: "Then they multiplied each specific heat by the relative weight of the element's atom, on the scale of the day, where oxygen counted as 1. The specific heats ran from 0.0288 for bismuth to 0.1880 for sulphur, with water as 1. The thirteen products all lay between 0.3675 and 0.3830. Their conclusion: \"The atoms of all simple bodies have exactly the same capacity for heat.\" Turned into modern units, their average product is 25.1 J/(mol·K).",
          he: "אחר כך הכפילו כל חום סגולי במשקל היחסי של אטום היסוד, לפי הסולם של ימיהם, שבו החמצן נחשב 1. ערכי החום הסגולי נעו מ־0.0288 בביסמוט עד 0.1880 בגופרית, כשהערך של מים הוא 1. כל שלוש־עשרה המכפלות היו בין 0.3675 ל־0.3830. מסקנתם: ״לאטומים של כל הגופים הפשוטים יש בדיוק אותו קיבול לחום״. ביחידות של היום המכפלה הממוצעת שלהם היא ⁦25.1 J/(mol·K)⁩.",
        },
        {
          en: "The paper is by Petit and Dulong, in that order; the law has carried the names the other way round ever since. Petit died of tuberculosis the following year, aged 28.",
          he: "על המאמר חתומים פטי ודולון, בסדר הזה; החוק נושא מאז את השמות בסדר ההפוך. פטי מת משחפת בשנה שלאחר מכן, בן 28.",
        },
        { heading: { en: "A tool for weighing atoms", he: "כלי לשקילת אטומים" } },
        {
          en: "In 1819 nobody could weigh an atom, and chemists often could not tell whether an element's atom weighed some number or twice that number. The authors admitted that \"there must always be something arbitrary\" in such a choice, and offered the law as a way to settle it \"in a certain and uniform manner\". Measure the specific heat $c$ of a new metal, and the mass of a mole of its atoms is close to $3R/c$. A specific heat of 0.13 J/(g·K), for example, points to about 190 g/mol. If the chemistry of the metal allowed either 104 or 207, the law picks 207.",
          he: "ב־1819 איש לא יכול היה לשקול אטום, ולעתים קרובות לא יכלו הכימאים לומר אם אטום של יסוד שוקל מספר מסוים או כפליים מזה. המחברים הודו ש״תמיד חייב להיות משהו שרירותי״ בבחירה כזאת, והציעו את החוק כדרך להכריע בה ״באופן ודאי ואחיד״. מדדו את החום הסגולי $c$ של מתכת חדשה, והמסה של מול מהאטומים שלה קרובה ל־$3R/c$. חום סגולי של ⁦0.13 J/(g·K)⁩, למשל, מצביע על ⁦190 g/mol⁩ בערך. אם הכימיה של המתכת מתירה גם 104 וגם 207, החוק בוחר ב־207.",
        },
      ],
    },
    {
      title: { en: "Why the value is 3R", he: "למה הערך הוא 3R" },
      blocks: [
        {
          en: "An atom in a solid is held in place by its neighbours and vibrates about its position. It can vibrate in three directions. Each of the three vibrations holds energy in two forms, energy of motion and energy of position, like a mass on a spring. That makes six shares of energy per atom.",
          he: "אטום במוצק מוחזק במקומו בידי שכניו ומתנודד סביב מקומו. הוא יכול להתנודד בשלושה כיוונים. כל אחת משלוש התנודות מחזיקה אנרגיה בשתי צורות, אנרגיית תנועה ואנרגיית מיקום, כמו מסה על קפיץ. ביחד אלה שישה חלקים של אנרגיה לכל אטום.",
        },
        {
          en: "The [[term:equipartition-theorem|equipartition theorem]] of classical physics says that at temperature $T$ every such share holds $\\tfrac12 k_B T$ on average, where $k_B$ is the [[term:boltzmann-constant|Boltzmann constant]]. Six shares make $3k_BT$ per atom, and a mole of atoms holds $3RT$. Warming it by one kelvin therefore takes $3R$, which is $3 \\times 8.314 = 24.9$ joules. The mass of the atom and the stiffness of the bonds do not appear in the result, which is why the law does not care which element it is. Ludwig Boltzmann gave this explanation in the 1870s. The argument is worked through on the page about [[/thermodynamics/equipartition-and-degrees-of-freedom|equipartition]].",
          he: "[[term:equipartition-theorem|משפט החלוקה השווה]] של הפיזיקה הקלאסית אומר שבטמפרטורה $T$ כל חלק כזה מחזיק בממוצע $\\tfrac12 k_B T$, כאשר $k_B$ הוא [[term:boltzmann-constant|קבוע בולצמן]]. שישה חלקים הם $3k_BT$ לאטום, ומול אטומים מחזיק $3RT$. לכן כדי לחמם אותו בקלווין אחד דרוש $3R$, שהם $3 \\times 8.314 = 24.9$ ג׳אול. מסת האטום וקשיחות הקשרים אינן מופיעות בתוצאה, ולכן לחוק לא אכפת באיזה יסוד מדובר. לודוויג בולצמן נתן את ההסבר הזה בשנות ה־70 של המאה ה־19. הטיעון מפותח בעמוד על [[/thermodynamics/equipartition-and-degrees-of-freedom|החלוקה השווה]].",
        },
      ],
    },
    {
      title: { en: "Where the law fails", he: "היכן החוק נכשל" },
      blocks: [
        {
          en: "The law has two kinds of exception, and classical physics could explain neither. Carbon was the first: Amedeo Avogadro remarked in 1833 that it did not fit. Diamond at room temperature has 6.1 J/(mol·K), a quarter of $3R$, and beryllium and boron are also far short. In papers of 1872 and 1875 Heinrich Weber measured carbon, boron and silicon over a range of temperatures. Their specific heats rose steeply as they were warmed and reached the Dulong–Petit value only above 1000 °C. The second exception is cold: every solid falls below $3R$ when it is cooled far enough, and heads for zero at [[term:absolute-zero|absolute zero]].",
          he: "לחוק יש שני סוגים של חריגים, והפיזיקה הקלאסית לא יכלה להסביר אף אחד מהם. הפחמן היה הראשון: אמדאו אבוגדרו העיר ב־1833 שהוא אינו מתאים. ליהלום בטמפרטורת החדר יש ⁦6.1 J/(mol·K)⁩, רבע מ־$3R$, וגם בריליום ובור רחוקים מהערך. במאמרים מ־1872 ומ־1875 מדד היינריך ובר פחמן, בור וצורן בטווח של טמפרטורות. החום הסגולי שלהם עלה בתלילות כשחיממו אותם, והגיע לערך של דולון–פטי רק מעל ⁦1000 °C⁩. החריג השני הוא הקור: כל מוצק יורד מתחת ל־$3R$ כשמקררים אותו מספיק, ופונה לעבר אפס ב[[term:absolute-zero|אפס המוחלט]].",
        },
        {
          en: "[[person:albert-einstein|Albert Einstein]], who had been Weber's student in Zurich, explained both in 1907. He supposed that the energy of an atom's vibration comes only in whole quanta of size $hf$, where $f$ is the frequency of the vibration and $h$ the Planck constant. If the typical thermal energy $k_BT$ is much larger than one quantum, the steps do not matter and the classical $3R$ comes out. If it is much smaller, most atoms cannot take up even one quantum, and the solid takes almost no heat to warm. Each solid has a temperature $\\theta = hf/k_B$ that marks the change.",
          he: "[[person:albert-einstein|אלברט איינשטיין]], שהיה תלמידו של ובר בציריך, הסביר את שניהם ב־1907. הוא הניח שהאנרגיה של תנודת אטום באה רק בקוונטים שלמים בגודל $hf$, כאשר $f$ היא תדירות התנודה ו־$h$ הוא קבוע פלאנק. אם האנרגיה התרמית האופיינית $k_BT$ גדולה בהרבה מקוונט אחד, המדרגות אינן חשובות ומתקבל $3R$ הקלאסי. אם היא קטנה בהרבה, רוב האטומים אינם יכולים לקבל אפילו קוונט אחד, והמוצק כמעט אינו צריך חום כדי להתחמם. לכל מוצק יש טמפרטורה $\\theta = hf/k_B$ שמסמנת את המעבר.",
        },
        {
          scene: "EinsteinSolidScene",
          caption: {
            en: "Heat capacity of four solids against temperature, in Einstein's model. Every curve starts at zero and climbs to 3R, the dashed line. Lead is there well below room temperature. Diamond, with light atoms on stiff bonds, is still climbing at 1000 K. Rings are measured values at 25 °C.",
            he: "קיבול החום של ארבעה מוצקים לעומת הטמפרטורה, במודל של איינשטיין. כל עקומה מתחילה באפס ומטפסת אל 3R, הקו המקווקו. עופרת מגיעה לשם הרבה מתחת לטמפרטורת החדר. יהלום, שבו אטומים קלים וקשרים קשיחים, עדיין מטפס ב־⁦1000 K⁩. הטבעות הן ערכים מדודים ב־⁦25 °C⁩.",
          },
        },
        {
          en: "Light atoms on stiff bonds vibrate fast, so their quanta are large and their $\\theta$ is high. For lead $\\theta$ is about 85 K and room temperature is hot. For diamond it is about 1320 K, a value fitted to its measured heat capacity, and room temperature is cold. In this picture diamond does not break the law. It reaches $3R$ like every other solid, but only at a temperature far above room temperature.",
          he: "אטומים קלים על קשרים קשיחים מתנודדים מהר, ולכן הקוונטים שלהם גדולים וה־$\\theta$ שלהם גבוהה. בעופרת $\\theta$ היא בערך ⁦85 K⁩, וטמפרטורת החדר חמה. ביהלום היא בערך ⁦1320 K⁩, ערך שהותאם לקיבול החום המדוד שלו, וטמפרטורת החדר קרה. בתמונה הזאת היהלום אינו מפר את החוק. הוא מגיע ל־$3R$ כמו כל מוצק אחר, אבל רק בטמפרטורה גבוהה בהרבה מטמפרטורת החדר.",
        },
        {
          en: "Einstein's model gives every atom the same frequency, and that makes it fall too quickly at low temperature. [[person:peter-debye|Peter Debye]] corrected this in 1912 by treating the vibrations as waves that run through the whole crystal, with many frequencies. His model gives a heat capacity proportional to $T^3$ near absolute zero, as measured. Both models return the Dulong–Petit value at high temperature.",
          he: "המודל של איינשטיין נותן לכל האטומים אותה תדירות, ולכן הוא יורד מהר מדי בטמפרטורה נמוכה. [[person:peter-debye|פטר דביי]] תיקן זאת ב־1912, כשהתייחס לתנודות כאל גלים שרצים בכל הגביש, בתדירויות רבות. המודל שלו נותן קיבול חום פרופורציוני ל־$T^3$ ליד האפס המוחלט, כפי שנמדד. שני המודלים מחזירים את הערך של דולון–פטי בטמפרטורה גבוהה.",
        },
        { heading: { en: "Small departures upwards", he: "חריגות קטנות כלפי מעלה" } },
        {
          en: "Some metals lie a little above $3R$: lead has 26.9 J/(mol·K) and tin 27.1. Part of the reason is how the measurement is made. The law is about a solid kept at a fixed volume, but a sample on the bench is free to expand, and that takes a little more heat. In a soft metal near its melting point the vibrations are also no longer those of a perfect spring. The electrons that carry current in a metal add very little: quantum physics allows only a small share of them to take up heat, which Arnold Sommerfeld showed in 1927.",
          he: "כמה מתכות נמצאות מעט מעל $3R$: לעופרת יש ⁦26.9 J/(mol·K)⁩ ולבדיל 27.1. חלק מהסיבה הוא דרך המדידה. החוק מדבר על מוצק שמוחזק בנפח קבוע, אבל דגימה על השולחן חופשית להתפשט, וזה דורש מעט יותר חום. במתכת רכה שקרובה לנקודת ההתכה שלה התנודות גם כבר אינן כמו של קפיץ מושלם. האלקטרונים שנושאים זרם במתכת מוסיפים מעט מאוד: הפיזיקה הקוונטית מתירה רק לחלק קטן מהם לקבל חום, כפי שהראה ארנולד זומרפלד ב־1927.",
        },
      ],
    },
    {
      title: { en: "Compounds and liquids", he: "תרכובות ונוזלים" },
      blocks: [
        {
          en: "The law is about solid elements. In 1865 Hermann Kopp extended it to solid compounds: the heat capacity of a mole of a compound is roughly the sum of the values of its atoms, and elements that fall short of $3R$ on their own, such as carbon, keep their low values inside a compound.",
          he: "החוק עוסק ביסודות מוצקים. ב־1865 הרחיב אותו הרמן קופ לתרכובות מוצקות: קיבול החום של מול של תרכובת הוא בערך סכום הערכים של האטומים שלה, ויסודות שאינם מגיעים ל־$3R$ בעצמם, כמו פחמן, שומרים על הערך הנמוך שלהם גם בתוך תרכובת.",
        },
        {
          en: "Ice is an example. Per mole of atoms it has 12.6 J/(mol·K), half of $3R$, because the vibrations of hydrogen against oxygen inside each molecule are too stiff to be excited near 0 °C. Liquid water has 25.1 J/(mol·K) per mole of atoms, close to $3R$, but that is a coincidence of a different mechanism and not the law at work. The page on [[/thermodynamics/heat-capacity-and-calorimetry|heat capacity and calorimetry]] explains it.",
          he: "קרח הוא דוגמה. למול אטומים יש לו ⁦12.6 J/(mol·K)⁩, חצי מ־$3R$, כי התנודות של המימן מול החמצן בתוך כל מולקולה קשיחות מכדי להתעורר קרוב ל־⁦0 °C⁩. למים נוזליים יש ⁦25.1 J/(mol·K)⁩ למול אטומים, קרוב ל־$3R$, אבל זה צירוף מקרים שבא ממנגנון אחר, ולא החוק בפעולה. העמוד על [[/thermodynamics/heat-capacity-and-calorimetry|קיבול חום וקלורימטריה]] מסביר זאת.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "C \\approx 3R \\approx 24.9\\ \\text{J/(mol·K)}",
      text: {
        en: "The law. C is the heat capacity of one mole of atoms of a solid element and R = 8.314 J/(mol·K) is the gas constant.",
        he: "החוק. C הוא קיבול החום של מול אחד של אטומים ביסוד מוצק, ו־⁦R = 8.314 J/(mol·K)⁩ הוא קבוע הגזים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "C = M\\,c \\qquad\\Longrightarrow\\qquad c \\approx \\frac{3R}{M}",
      text: {
        en: "Molar heat capacity is molar mass M times specific heat c, so the law predicts a specific heat from the molar mass alone. For copper, 24.9 ÷ 63.5 gives 0.39 J/(g·K); the measured value is 0.385.",
        he: "קיבול החום המולרי הוא המסה המולרית M כפול החום הסגולי c, ולכן החוק חוזה חום סגולי מהמסה המולרית לבדה. בנחושת, ⁦24.9 ÷ 63.5⁩ נותן ⁦0.39 J/(g·K)⁩; הערך המדוד הוא 0.385.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "U = 3N\\,k_B T = 3nRT",
      text: {
        en: "Energy of vibration of N atoms, or n moles of atoms, in a classical solid: six shares of ½k_BT per atom. Its rate of change with temperature is the heat capacity, 3R per mole.",
        he: "אנרגיית התנודה של N אטומים, או n מולים של אטומים, במוצק קלאסי: שישה חלקים של ⁦½k_BT⁩ לכל אטום. קצב השינוי שלה עם הטמפרטורה הוא קיבול החום, 3R למול.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "C = 3R\\left(\\frac{\\theta}{T}\\right)^{2}\\frac{e^{\\theta/T}}{\\left(e^{\\theta/T}-1\\right)^{2}}, \\qquad \\theta = \\frac{hf}{k_B}",
      text: {
        en: "Einstein's formula of 1907 for a solid whose atoms all vibrate at the frequency f. Far above the temperature θ it gives 3R; far below, almost nothing.",
        he: "הנוסחה של איינשטיין מ־1907 למוצק שכל האטומים שלו מתנודדים בתדירות f. הרבה מעל הטמפרטורה θ היא נותנת 3R; הרבה מתחתיה, כמעט כלום.",
      },
    },
    {
      tex: "C \\approx \\frac{12\\pi^{4}}{5}\\,R\\left(\\frac{T}{\\theta_D}\\right)^{3} \\qquad (T \\ll \\theta_D)",
      text: {
        en: "Debye's law for a solid near absolute zero: the heat capacity falls as the cube of the temperature. θ_D is the Debye temperature of the solid, 105 K for lead and 2230 K for diamond.",
        he: "חוק דביי למוצק ליד האפס המוחלט: קיבול החום יורד כמו הטמפרטורה בחזקת שלוש. θ_D היא טמפרטורת דביי של המוצק, ⁦105 K⁩ בעופרת ו־⁦2230 K⁩ ביהלום.",
      },
    },
  ],
  table: {
    title: {
      en: "Molar heat capacity of solid elements at 25 °C, against 3R",
      he: "קיבול החום המולרי של יסודות מוצקים ב־⁦25 °C⁩, לעומת 3R",
    },
    intro: {
      en: "At atmospheric pressure. The specific heats differ thirty times over, from lithium to uranium; the molar values of the metals stay within about a tenth of 3R = 24.9 J/(mol·K). The last four rows are the exceptions.",
      he: "בלחץ אטמוספרי. ערכי החום הסגולי נבדלים פי שלושים, מליתיום עד אורניום; הערכים המולריים של המתכות נשארים בטווח של כעשירית מ־⁦3R = 24.9 J/(mol·K)⁩. ארבע השורות האחרונות הן החריגים.",
    },
    header: [
      { en: "Element", he: "יסוד" },
      { en: "Specific heat, J/(g·K)", he: "חום סגולי, ⁦J/(g·K)⁩" },
      { en: "Molar heat capacity, J/(mol·K)", he: "קיבול חום מולרי, ⁦J/(mol·K)⁩" },
      { en: "Share of 3R", he: "חלק מ־3R" },
    ],
    rows: [
      [{ en: "Lithium", he: "ליתיום" }, "3.58", "24.8", "0.99"],
      [{ en: "Magnesium", he: "מגנזיום" }, "1.02", "24.9", "1.00"],
      [{ en: "Aluminium", he: "אלומיניום" }, "0.897", "24.2", "0.97"],
      [{ en: "Iron", he: "ברזל" }, "0.449", "25.1", "1.01"],
      [{ en: "Copper", he: "נחושת" }, "0.385", "24.5", "0.98"],
      [{ en: "Zinc", he: "אבץ" }, "0.387", "25.2", "1.01"],
      [{ en: "Silver", he: "כסף" }, "0.233", "24.9", "1.00"],
      [{ en: "Tin", he: "בדיל" }, "0.227", "27.1", "1.09"],
      [{ en: "Tungsten", he: "טונגסטן" }, "0.134", "24.8", "0.99"],
      [{ en: "Gold", he: "זהב" }, "0.129", "25.4", "1.02"],
      [{ en: "Lead", he: "עופרת" }, "0.130", "26.9", "1.08"],
      [{ en: "Uranium", he: "אורניום" }, "0.116", "27.7", "1.11"],
      [{ en: "Beryllium", he: "בריליום" }, "1.82", "16.4", "0.66"],
      [{ en: "Carbon, graphite", he: "פחמן, גרפיט" }, "0.710", "8.5", "0.34"],
      [{ en: "Carbon, diamond", he: "פחמן, יהלום" }, "0.509", "6.1", "0.25"],
      [{ en: "Mercury (a liquid, for comparison)", he: "כספית (נוזל, להשוואה)" }, "0.140", "28.1", "1.13"],
    ],
  },
  timeline: [
    {
      year: "1819",
      title: { en: "Thirteen elements, one product", he: "שלושה־עשר יסודות, מכפלה אחת" },
      text: {
        en: "[[person:alexis-petit|Alexis Petit]] and [[person:pierre-louis-dulong|Pierre Louis Dulong]] publish the specific heats of thirteen solid elements in the *Annales de Chimie et de Physique* and find that specific heat times atomic weight is the same for all.",
        he: "[[person:alexis-petit|אלכסיס פטי]] ו[[person:pierre-louis-dulong|פייר לואי דולון]] מפרסמים ב־*Annales de Chimie et de Physique* את החום הסגולי של שלושה־עשר יסודות מוצקים, ומוצאים שהחום הסגולי כפול המשקל האטומי זהה בכולם.",
      },
    },
    {
      year: "1833",
      title: { en: "Carbon does not fit", he: "הפחמן אינו מתאים" },
      text: {
        en: "Amedeo Avogadro points out that measurements on carbon disagree with the law.",
        he: "אמדאו אבוגדרו מצביע על כך שמדידות בפחמן אינן מסכימות עם החוק.",
      },
    },
    {
      year: "1865",
      title: { en: "Compounds", he: "תרכובות" },
      text: {
        en: "Hermann Kopp extends the law to solid compounds: their heat capacity is the sum of the values of their atoms.",
        he: "הרמן קופ מרחיב את החוק לתרכובות מוצקות: קיבול החום שלהן הוא סכום הערכים של האטומים שלהן.",
      },
    },
    {
      year: "1872–1875",
      title: { en: "The exceptions depend on temperature", he: "החריגים תלויים בטמפרטורה" },
      text: {
        en: "Heinrich Weber finds that the specific heats of carbon, boron and silicon rise steeply with temperature and reach the Dulong–Petit value only above 1000 °C.",
        he: "היינריך ובר מוצא שהחום הסגולי של פחמן, בור וצורן עולה בתלילות עם הטמפרטורה ומגיע לערך של דולון–פטי רק מעל ⁦1000 °C⁩.",
      },
    },
    {
      year: "1870s",
      title: { en: "An explanation from atoms", he: "הסבר מתוך האטומים" },
      text: {
        en: "Ludwig Boltzmann derives the value $3R$ from atoms that vibrate like classical oscillators. The exceptions remain unexplained.",
        he: "לודוויג בולצמן מפתח את הערך $3R$ מאטומים שמתנודדים כמו מתנדים קלאסיים. החריגים נשארים בלי הסבר.",
      },
    },
    {
      year: "1907",
      title: { en: "Quanta of vibration", he: "קוונטים של תנודה" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] applies Planck's quanta to the vibrations of atoms and explains why diamond falls short and why heat capacities vanish in the cold.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] מחיל את הקוונטים של פלאנק על התנודות של אטומים, ומסביר למה היהלום אינו מגיע לערך ולמה קיבולי החום נעלמים בקור.",
      },
    },
    {
      year: "1912",
      title: { en: "The cube law", he: "חוק החזקה השלישית" },
      text: {
        en: "[[person:peter-debye|Peter Debye]] treats the vibrations as waves in the whole crystal and obtains the $T^3$ law for low temperatures.",
        he: "[[person:peter-debye|פטר דביי]] מתייחס לתנודות כאל גלים בכל הגביש ומקבל את חוק $T^3$ לטמפרטורות נמוכות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does the Dulong–Petit law state?", he: "מה אומר חוק דולון–פטי?" },
      answer: {
        en: "That the molar heat capacity of a solid element is about $3R$, or 24.9 J/(mol·K), whatever the element. Put another way, every atom in a warm solid takes the same heat to warm by one degree.",
        he: "שקיבול החום המולרי של יסוד מוצק הוא בערך $3R$, או ⁦24.9 J/(mol·K)⁩, יהיה היסוד אשר יהיה. במילים אחרות, כל אטום במוצק חם מספיק צריך אותו חום כדי להתחמם במעלה אחת.",
      },
    },
    {
      question: { en: "Why is the heat capacity of a solid 3R?", he: "למה קיבול החום של מוצק הוא 3R?" },
      answer: {
        en: "Each atom vibrates in three directions, and each vibration has energy of motion and energy of position. Classical physics gives each of these six shares $\\tfrac12 k_BT$, which makes $3k_BT$ per atom and $3RT$ per mole. One more kelvin costs $3R$.",
        he: "כל אטום מתנודד בשלושה כיוונים, ולכל תנודה יש אנרגיית תנועה ואנרגיית מיקום. הפיזיקה הקלאסית נותנת לכל אחד מששת החלקים האלה $\\tfrac12 k_BT$, ובסך הכול $3k_BT$ לאטום ו־$3RT$ למול. עוד קלווין אחד עולה $3R$.",
      },
    },
    {
      question: { en: "Why does diamond not obey the Dulong–Petit law?", he: "למה יהלום אינו מציית לחוק דולון–פטי?" },
      answer: {
        en: "Its atoms are light and its bonds very stiff, so they vibrate at high frequency and each quantum of vibration is large. At room temperature few atoms have enough energy to take one up, and diamond reaches only a quarter of $3R$. Above about 1000 °C it comes close to the law.",
        he: "האטומים שלו קלים והקשרים שלו קשיחים מאוד, ולכן הם מתנודדים בתדירות גבוהה וכל קוונט של תנודה גדול. בטמפרטורת החדר יש רק למעט אטומים די אנרגיה כדי לקבל קוונט, והיהלום מגיע רק לרבע מ־$3R$. מעל ⁦1000 °C⁩ בערך הוא מתקרב לחוק.",
      },
    },
    {
      question: { en: "How do you use the law to estimate a specific heat?", he: "איך משתמשים בחוק כדי להעריך חום סגולי?" },
      answer: {
        en: "Divide 24.9 J/(mol·K) by the molar mass in grams per mole. For gold, 24.9 ÷ 197 gives 0.126 J/(g·K), and the measured value is 0.129. The estimate works for metals near room temperature and should not be used for light, hard elements or for compounds.",
        he: "מחלקים ⁦24.9 J/(mol·K)⁩ במסה המולרית בגרמים למול. בזהב, ⁦24.9 ÷ 197⁩ נותן ⁦0.126 J/(g·K)⁩, והערך המדוד הוא 0.129. ההערכה פועלת במתכות קרוב לטמפרטורת החדר, ואין להשתמש בה ביסודות קלים וקשים או בתרכובות.",
      },
    },
    {
      question: { en: "Does the law hold at low temperatures?", he: "האם החוק מתקיים בטמפרטורות נמוכות?" },
      answer: {
        en: "No. Below a temperature that depends on the solid, the heat capacity drops, and near [[term:absolute-zero|absolute zero]] it falls as the cube of the temperature. Copper at 100 K is already well short of $3R$.",
        he: "לא. מתחת לטמפרטורה שתלויה במוצק קיבול החום יורד, וליד [[term:absolute-zero|האפס המוחלט]] הוא יורד כמו הטמפרטורה בחזקת שלוש. נחושת ב־⁦100 K⁩ כבר רחוקה למדי מ־$3R$.",
      },
    },
  ],
  related: [
    "molar-heat-capacity",
    "specific-heat-capacity",
    "equipartition-theorem",
    "gas-constant",
    "mole",
    "boltzmann-constant",
    "calorimetry",
    "absolute-zero",
  ],
  links: [
    {
      url: "https://web.lemoyne.edu/~giunta/PETIT.html",
      label: {
        en: "Petit and Dulong, Research on some important points of the theory of heat (1819), in English, with the table of thirteen elements",
        he: "פטי ודולון, מחקר על כמה נקודות חשובות בתאוריה של החום (1819), באנגלית, עם הטבלה של שלושה־עשר היסודות",
      },
      publisher: "Le Moyne College, Classic Chemistry",
    },
    {
      url: "https://en.wikipedia.org/wiki/Dulong%E2%80%93Petit_law",
      label: {
        en: "Dulong–Petit law: history from Avogadro to Debye, and its limits",
        he: "חוק דולון–פטי: היסטוריה מאבוגדרו עד דביי, והגבולות שלו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Einstein_solid",
      label: { en: "The Einstein solid and its heat capacity", he: "מוצק איינשטיין וקיבול החום שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Debye_model",
      label: {
        en: "The Debye model, with a table of Debye temperatures and their relation to Einstein's",
        he: "מודל דביי, עם טבלה של טמפרטורות דביי והקשר שלהן לאלה של איינשטיין",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heinrich_Friedrich_Weber",
      label: {
        en: "Heinrich Weber's measurements on carbon, boron and silicon, 1872 and 1875",
        he: "המדידות של היינריך ובר בפחמן, בור וצורן, 1872 ו־1875",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kopp%27s_law",
      label: { en: "Kopp's law for the heat capacity of solid compounds", he: "חוק קופ לקיבול החום של תרכובות מוצקות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Table_of_specific_heat_capacities",
      label: {
        en: "Specific and molar heat capacities of elements at 25 °C",
        he: "קיבולי חום סגוליים ומולריים של יסודות ב־⁦25 °C⁩",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Alexis_Th%C3%A9r%C3%A8se_Petit",
      label: { en: "Alexis Thérèse Petit, 1791–1820", he: "אלכסיס תרז פטי, 1791–1820" },
      publisher: "Wikipedia",
    },
  ],
};
