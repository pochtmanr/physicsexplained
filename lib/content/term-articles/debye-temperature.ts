import type { TermArticle } from "./types";

export const debyeTemperature: TermArticle = {
  seo: {
    title: { en: "Debye Temperature: Meaning, Formula and Table of Values", he: "טמפרטורת דביי: משמעות, נוסחה וטבלת ערכים" },
    description: { en: "The Debye temperature tells when a solid counts as cold: 105 K for lead, 343 K for copper, 2230 K for diamond. What it means and how it is found.", he: "טמפרטורת דביי אומרת מתי מוצק נחשב קר: ⁦105 K⁩ לעופרת, ⁦343 K⁩ לנחושת, ⁦2230 K⁩ ליהלום. מה היא אומרת ואיך מוצאים אותה." },
  },
  definition: [
    { en: "The Debye temperature of a solid is the temperature that marks the border between warm and cold for the vibrations of its atoms. Well above it all the vibrations are awake, and every solid takes the same heat to warm, about 24.9 J per mole and kelvin. Well below it most of them are frozen, and the solid takes far less. It is written $\\theta_D$.", he: "טמפרטורת דביי של מוצק היא הטמפרטורה שמסמנת את הגבול בין חם לקר בשביל התנודות של האטומים שלו. הרבה מעליה כל התנודות ערות, וכל מוצק צריך אותו חום כדי להתחמם, בערך ⁦24.9 J⁩ למול ולקלווין. הרבה מתחתיה רובן קפואות, והמוצק צריך הרבה פחות. מסמנים אותה ב־$\\theta_D$." },
    { en: "Each solid has its own. Lead has 105 K, copper 343 K and diamond 2230 K. A room at 300 K is hot for lead and cold for diamond, which is why a mole of atoms in diamond takes only a quarter as much heat to warm as a mole of atoms in lead. Nothing happens to the solid at its Debye temperature. It is not a melting point or any other sudden change, only the scale on which a gradual change takes place.", he: "לכל מוצק יש אחת משלו. לעופרת ⁦105 K⁩, לנחושת ⁦343 K⁩ וליהלום ⁦2230 K⁩. חדר ב־⁦300 K⁩ חם בשביל עופרת וקר בשביל יהלום, ולכן מול אטומים ביהלום צריך רק רבע מהחום שמול אטומים בעופרת צריך כדי להתחמם. שום דבר לא קורה למוצק בטמפרטורת דביי שלו. היא לא נקודת התכה ולא שינוי פתאומי אחר, רק קנה המידה שבו מתרחש שינוי הדרגתי." },
    {
      scene: "DebyeFitScene",
      caption: { en: "Find the Debye temperature of a solid yourself. The rings are measured heat capacities. Move θ_D until the curve of Debye's theory meets them. Then change the view: with each temperature divided by its own θ_D, four very different solids lie along one curve.", he: "מצאו בעצמכם את טמפרטורת דביי של מוצק. הטבעות הן קיבולי חום מדודים. הזיזו את ⁦θ_D⁩ עד שהעקומה של התאוריה של דביי פוגשת אותן. אחר כך החליפו תצוגה: כשמחלקים כל טמפרטורה ב־⁦θ_D⁩ של אותו מוצק, ארבעה מוצקים שונים מאוד מונחים על עקומה אחת." },
    },
  ],
  sections: [
    {
      title: { en: "What the number means", he: "מה אומר המספר" },
      blocks: [
        { en: "The atoms of a solid do not vibrate one by one. They are bound to each other and move together in waves, like sound. In quantum physics the energy of a wave of frequency $\\nu$ grows in steps $h\\nu$, and each step is a [[term:phonon|phonon]]. A wave takes up heat only if its step is not much larger than the thermal energy $k_BT$.", he: "האטומים של מוצק לא מתנודדים אחד אחד. הם קשורים זה לזה ונעים יחד בגלים, כמו קול. בפיזיקה הקוונטית האנרגיה של גל בתדירות $\\nu$ גדלה במדרגות של $h\\nu$, וכל מדרגה היא [[term:phonon|פונון]]. גל קולט חום רק אם המדרגה שלו לא גדולה בהרבה מהאנרגיה התרמית $k_BT$." },
        { en: "A crystal cannot have waves of every frequency. A wave shorter than two spacings between atoms has no meaning, so there is a highest frequency, $\\nu_D$. The Debye temperature is that frequency expressed as a temperature: $k_B\\theta_D = h\\nu_D$. At $T = \\theta_D$ the thermal energy just equals the largest step, and practically every wave is awake. The heat capacity is then already 95 percent of its full value.", he: "בגביש לא יכולים להיות גלים בכל תדירות. לגל קצר משני מרווחים בין אטומים אין משמעות, ולכן יש תדירות גבוהה ביותר, $\\nu_D$. טמפרטורת דביי היא התדירות הזאת כשמבטאים אותה כטמפרטורה: $k_B\\theta_D = h\\nu_D$. ב־$T = \\theta_D$ האנרגיה התרמית בדיוק שווה למדרגה הגדולה ביותר, וכמעט כל גל ער. קיבול החום הוא אז כבר 95 אחוז מהערך המלא שלו." },
        {
          scene: "DebyeModesScene",
          caption: { en: "Which vibrations of a solid are awake at a given temperature. The outline counts all vibrations by frequency, up to the cut-off. The shaded part is awake. The thermal line moves with the temperature, and when it reaches the cut-off the solid is at its Debye temperature.", he: "אילו תנודות של מוצק ערות בטמפרטורה נתונה. קו המתאר סופר את כל התנודות לפי תדירות, עד הגבול העליון. החלק המוצלל ער. הקו התרמי זז עם הטמפרטורה, וכשהוא מגיע לגבול העליון המוצק נמצא בטמפרטורת דביי שלו." },
        },
      ],
    },
    {
      title: { en: "The cube law of the cold", he: "חוק החזקה השלישית של הקור" },
      blocks: [
        { en: "Far below the Debye temperature only the waves with frequencies up to about $k_BT/h$ are awake. In a block of matter the number of waves with frequencies below a given one grows as its cube, because a wave can differ in three directions. Halve the temperature, and an eighth of the waves is left. So the heat capacity falls as $T^3$: from 20 K to 10 K the vibrations of copper lose seven eighths of theirs. In the figure above, on logarithmic scales, this is the straight part of the curve.", he: "הרבה מתחת לטמפרטורת דביי ערים רק הגלים שתדירותם עד $k_BT/h$ בערך. בגוש חומר, מספר הגלים שתדירותם נמוכה מתדירות נתונה גדל כמו החזקה השלישית שלה, כי גל יכול להשתנות בשלושה כיוונים. הורידו את הטמפרטורה לחצי, ונשארת שמינית מהגלים. לכן קיבול החום יורד כמו $T^3$: מ־⁦20 K⁩ ל־⁦10 K⁩ התנודות של נחושת מאבדות שבע שמיניות משלהן. באיור שלמעלה, בסולמות לוגריתמיים, זהו החלק הישר של העקומה." },
        { en: "This was the great success of the theory. [[person:albert-einstein|Einstein's]] earlier model of 1907 gave all the atoms one frequency. When it is too cold for one of them it is too cold for all, and the heat capacity collapses far faster than it does in real solids. Debye's low-frequency waves have small steps and stay awake.", he: "זו הייתה ההצלחה הגדולה של התאוריה. המודל הקודם של [[person:albert-einstein|איינשטיין]], מ־1907, נתן לכל האטומים תדירות אחת. כשקר מדי בשביל אחד מהם קר מדי בשביל כולם, וקיבול החום צונח הרבה יותר מהר מאשר במוצקים אמיתיים. לגלים של דביי בתדירות נמוכה יש מדרגות קטנות, והם נשארים ערים." },
        { en: "In metals the free electrons also take up a little heat, in proportion to $T$. It does not matter at room temperature, but within a few kelvin of absolute zero it outweighs the cube of the vibrations.", he: "במתכות גם האלקטרונים החופשיים קולטים מעט חום, ביחס ישר ל־$T$. זה לא חשוב בטמפרטורת החדר, אבל בקלווינים הספורים שליד האפס המוחלט זה גדול מהחזקה השלישית של התנודות." },
      ],
    },
    {
      title: { en: "Why diamond is high and lead is low", he: "למה ביהלום היא גבוהה ובעופרת נמוכה" },
      blocks: [
        { en: "Stiff bonds and light atoms vibrate fast. Diamond has both, so its highest frequency is large and so is its Debye temperature. Lead has heavy atoms and soft bonds. For the same reason the Debye temperature goes with the speed of sound: Debye found $\\nu_D$ from the speed of sound and the number of atoms in a cubic metre, with no measurement of heat. For copper, 343 K corresponds to an average speed of its sound waves of 2.6 km/s.", he: "קשרים קשיחים ואטומים קלים מתנודדים מהר. ליהלום יש את שניהם, ולכן התדירות הגבוהה ביותר שלו גדולה וכך גם טמפרטורת דביי שלו. לעופרת יש אטומים כבדים וקשרים רכים. מאותה סיבה טמפרטורת דביי הולכת יחד עם מהירות הקול: דביי מצא את $\\nu_D$ ממהירות הקול וממספר האטומים במטר מעוקב, בלי שום מדידה של חום. בנחושת, ⁦343 K⁩ מתאים למהירות ממוצעת של גלי הקול שלה של ⁦2.6 km/s⁩." },
        { en: "A Debye temperature is therefore a short description of how firmly a solid is held together. Among elements with atoms of similar mass, a higher one means stiffer bonds.", he: "טמפרטורת דביי היא אפוא תיאור קצר של החוזק שבו מוצק מוחזק יחד. בין יסודות שהאטומים שלהם במסה דומה, טמפרטורה גבוהה יותר פירושה קשרים קשיחים יותר." },
      ],
    },
    {
      title: { en: "One solid, several values", he: "מוצק אחד, כמה ערכים" },
      blocks: [
        { en: "Tables disagree, and not from carelessness. Debye treated a crystal as an even block in which all waves travel at the speed of sound. Real crystals are not so simple, and the number you find depends on the temperatures you fit. Tables usually give the value found close to absolute zero, where the theory is exact. For diamond that is 2230 K. A curve fitted to its heat capacity up to 300 K needs 1856 K. For copper the two values are 343 K and 306 K.", he: "הטבלאות לא מסכימות, ולא מחוסר זהירות. דביי התייחס לגביש כאל גוש אחיד שבו כל הגלים נעים במהירות הקול. גבישים אמיתיים אינם פשוטים כל כך, והמספר שמוצאים תלוי בטמפרטורות שמתאימים אליהן את העקומה. בטבלאות מופיע בדרך כלל הערך שנמצא קרוב לאפס המוחלט, ושם התאוריה מדויקת. ביהלום זה ⁦2230 K⁩. עקומה שמותאמת לקיבול החום שלו עד ⁦300 K⁩ צריכה ⁦1856 K⁩. בנחושת שני הערכים הם ⁦343 K⁩ ו־⁦306 K⁩." },
        { en: "So use the value from the table for the deep cold, and expect errors of a tenth or more at intermediate temperatures. The older model and the wider story are on the page about [[/thermodynamics/equipartition-and-degrees-of-freedom|equipartition]], and measured values at room temperature on the page about [[/thermodynamics/heat-capacity-and-calorimetry|heat capacity]].", he: "השתמשו אפוא בערך מהטבלה לקור העמוק, וצפו לשגיאות של עשירית ויותר בטמפרטורות ביניים. המודל הישן והסיפור הרחב נמצאים בעמוד על [[/thermodynamics/equipartition-and-degrees-of-freedom|החלוקה השווה]], וערכים מדודים בטמפרטורת החדר בעמוד על [[/thermodynamics/heat-capacity-and-calorimetry|קיבול חום]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "k_B\\theta_D = h\\nu_D",
      text: { en: "Definition. ν_D is the highest frequency of the vibrations, k_B the Boltzmann constant and h the Planck constant. 100 K corresponds to 2.08 THz.", he: "ההגדרה. ⁦ν_D⁩ היא התדירות הגבוהה ביותר של התנודות, ⁦k_B⁩ קבוע בולצמן ו־h קבוע פלאנק. ⁦100 K⁩ מתאימים ל־⁦2.08 THz⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "\\frac{C}{3R} = 3\\left(\\frac{T}{\\theta_D}\\right)^{3}\\int_0^{\\theta_D/T}\\frac{x^4 e^x}{(e^x-1)^2}\\,dx",
      text: { en: "Debye's formula for the molar heat capacity C. It depends on T/θ_D alone: 0.50 at a quarter of the Debye temperature, 0.83 at half of it, 0.95 at θ_D itself.", he: "הנוסחה של דביי לקיבול החום המולרי C. הוא תלוי ב־⁦T/θ_D⁩ בלבד: 0.50 ברבע מטמפרטורת דביי, 0.83 בחצי ממנה, 0.95 ב־⁦θ_D⁩ עצמה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "C \\approx \\frac{12\\pi^{4}}{5}\\,R\\left(\\frac{T}{\\theta_D}\\right)^{3} \\qquad (T \\ll \\theta_D)",
      text: { en: "The cube law, good to about 3 percent below a tenth of the Debye temperature. For copper at 10 K it gives 0.048 J/(mol·K).", he: "חוק החזקה השלישית, מדויק עד 3 אחוזים בערך מתחת לעשירית מטמפרטורת דביי. לנחושת ב־⁦10 K⁩ הוא נותן ⁦0.048 J/(mol·K)⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "\\theta_D = \\frac{h}{k_B}\\left(\\frac{3n}{4\\pi}\\right)^{1/3} v",
      text: { en: "The Debye temperature from the average speed of sound v and the number n of atoms per cubic metre. Copper has 8.5 × 10²⁸ atoms in a cubic metre.", he: "טמפרטורת דביי מתוך מהירות הקול הממוצעת v ומספר האטומים n במטר מעוקב. בנחושת יש ⁦8.5 × 10²⁸⁩ אטומים במטר מעוקב." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
  ],
  table: {
    title: { en: "Debye temperatures of solids", he: "טמפרטורות דביי של מוצקים" },
    intro: { en: "Values found close to absolute zero. Other tables differ by a few percent, and for lead by nearly a tenth. The other columns are computed from them with Debye's theory: the highest frequency, the temperature at which the heat capacity is half of 3R, and its share of 3R at 300 K.", he: "ערכים שנמצאו קרוב לאפס המוחלט. טבלאות אחרות נבדלות מהם בכמה אחוזים, ובעופרת כמעט בעשירית. העמודות האחרות מחושבות מהם לפי התאוריה של דביי: התדירות הגבוהה ביותר, הטמפרטורה שבה קיבול החום הוא חצי מ־3R, והחלק שלו מ־3R ב־⁦300 K⁩." },
    header: [
      { en: "Solid", he: "מוצק" },
      { en: "θ_D", he: "⁦θ_D⁩" },
      { en: "Highest frequency", he: "התדירות הגבוהה ביותר" },
      { en: "Half of 3R at", he: "חצי מ־3R בטמפרטורה" },
      { en: "Share of 3R at 300 K", he: "חלק מ־3R ב־⁦300 K⁩" },
    ],
    rows: [
      [{ en: "Caesium", he: "צזיום" }, "38 K", "0.79 THz", "9 K", "1.00"],
      [{ en: "Lead", he: "עופרת" }, "105 K", "2.2 THz", "26 K", "0.99"],
      [{ en: "Gold", he: "זהב" }, "170 K", "3.5 THz", "42 K", "0.98"],
      [{ en: "Silver", he: "כסף" }, "215 K", "4.5 THz", "53 K", "0.97"],
      [{ en: "Copper", he: "נחושת" }, "343 K", "7.1 THz", "85 K", "0.94"],
      [{ en: "Tungsten", he: "טונגסטן" }, "400 K", "8.3 THz", "99 K", "0.92"],
      [{ en: "Aluminium", he: "אלומיניום" }, "428 K", "8.9 THz", "106 K", "0.91"],
      [{ en: "Iron", he: "ברזל" }, "470 K", "9.8 THz", "117 K", "0.89"],
      [{ en: "Silicon", he: "צורן" }, "645 K", "13.4 THz", "160 K", "0.80"],
      [{ en: "Beryllium", he: "בריליום" }, "1440 K", "30.0 THz", "358 K", "0.39"],
      [{ en: "Diamond", he: "יהלום" }, "2230 K", "46.5 THz", "555 K", "0.17"],
    ],
  },
  timeline: [
    {
      year: "1872–1875",
      title: { en: "Solids that disobey", he: "מוצקים שלא מצייתים" },
      text: { en: "Heinrich Weber finds that the heat capacities of carbon, boron and silicon climb steeply when they are heated, and reach the usual value only above 1000 °C.", he: "היינריך ובר מוצא שקיבולי החום של פחמן, בור וצורן עולים בתלילות כשמחממים אותם, ומגיעים לערך הרגיל רק מעל ⁦1000 °C⁩." },
    },
    {
      year: "1907",
      title: { en: "One frequency for all atoms", he: "תדירות אחת לכל האטומים" },
      text: { en: "[[person:albert-einstein|Albert Einstein]] explains the fall of heat capacities in the cold by quanta of vibration. His model has one characteristic temperature for each solid.", he: "[[person:albert-einstein|אלברט איינשטיין]] מסביר את ירידת קיבולי החום בקור בקוונטים של תנודה. במודל שלו יש לכל מוצק טמפרטורה אופיינית אחת." },
    },
    {
      year: "1912",
      title: { en: "A spectrum with an end", he: "ספקטרום עם סוף" },
      text: { en: "[[person:peter-debye|Peter Debye]], professor in Zurich and from that year in Utrecht, publishes “Zur Theorie der spezifischen Wärmen” in the *Annalen der Physik*. He counts the waves of the whole solid, cuts them off at a highest frequency and finds the $T^3$ law.", he: "[[person:peter-debye|פטר דביי]], פרופסור בציריך ומאותה שנה באוטרכט, מפרסם את ״⁦Zur Theorie der spezifischen Wärmen⁩״ ב־*Annalen der Physik*. הוא סופר את הגלים של המוצק כולו, קוטע אותם בתדירות גבוהה ביותר ומוצא את חוק $T^3$." },
    },
    {
      year: "1912",
      title: { en: "The real lattice", he: "הסריג האמיתי" },
      text: { en: "Max Born and Theodore von Kármán work out the vibrations of a lattice of separate atoms, the more exact theory that Debye's even block approximates.", he: "מקס בורן ותיאודור פון קרמן מפתחים את התנודות של סריג של אטומים נפרדים, התאוריה המדויקת יותר שהגוש האחיד של דביי הוא קירוב שלה." },
    },
    {
      year: "1960",
      title: { en: "The numbers in the figure", he: "המספרים שבאיור" },
      text: { en: "Robert Corruccini and John Gniewek of the US National Bureau of Standards publish tables of the heat capacities of technical solids from 1 K to 300 K. The rings in the figure come from them.", he: "רוברט קורוצ׳יני וג׳ון גנייבק מהלשכה הלאומית לתקנים של ארצות הברית מפרסמים טבלאות של קיבולי החום של מוצקים טכניים מ־⁦1 K⁩ עד ⁦300 K⁩. הטבעות שבאיור באות מהן." },
    },
  ],
  questions: [
    {
      question: { en: "What is the Debye temperature in simple words?", he: "מהי טמפרטורת דביי במילים פשוטות?" },
      answer: { en: "The temperature above which all the vibrations of a solid's atoms take part in storing heat. Below it, more and more of them drop out. It is a measure of how stiffly the atoms are held and how light they are.", he: "הטמפרטורה שמעליה כל התנודות של האטומים במוצק משתתפות באגירת החום. מתחתיה עוד ועוד מהן נושרות. היא מודדת כמה קשיחה האחיזה באטומים וכמה הם קלים." },
    },
    {
      question: { en: "What does a high Debye temperature mean?", he: "מה פירושה של טמפרטורת דביי גבוהה?" },
      answer: { en: "Stiff bonds, light atoms and fast sound. Such a solid still counts as cold in a warm room, and its heat capacity per mole there is well below $3R$. Diamond is the extreme case.", he: "קשרים קשיחים, אטומים קלים וקול מהיר. מוצק כזה עדיין נחשב קר בחדר חם, וקיבול החום שלו למול נמוך שם בהרבה מ־$3R$. יהלום הוא המקרה הקיצוני." },
    },
    {
      question: { en: "What is the difference between the Einstein and the Debye temperature?", he: "מה ההבדל בין טמפרטורת איינשטיין לטמפרטורת דביי?" },
      answer: { en: "Both turn a frequency into a temperature. Einstein's is the single frequency he gave to all atoms. Debye's is the highest of a whole range. For the same solid the Einstein temperature is about 0.8 of the Debye temperature, and Einstein's model falls too fast in the cold.", he: "שתיהן הופכות תדירות לטמפרטורה. זו של איינשטיין היא התדירות היחידה שהוא נתן לכל האטומים. זו של דביי היא הגבוהה ביותר מתוך תחום שלם. באותו מוצק טמפרטורת איינשטיין היא בערך 0.8 מטמפרטורת דביי, והמודל של איינשטיין יורד מהר מדי בקור." },
    },
    {
      question: { en: "Does anything happen to a solid at its Debye temperature?", he: "האם קורה משהו למוצק בטמפרטורת דביי שלו?" },
      answer: { en: "No. The heat capacity grows smoothly through it. At a quarter of the Debye temperature it has reached half of $3R$, and at the Debye temperature 95 percent.", he: "לא. קיבול החום עובר דרכה בעלייה חלקה. ברבע מטמפרטורת דביי הוא מגיע לחצי מ־$3R$, ובטמפרטורת דביי ל־95 אחוז." },
    },
    {
      question: { en: "How is the Debye temperature measured?", he: "איך מודדים את טמפרטורת דביי?" },
      answer: { en: "Usually from the heat capacity within a few kelvin of absolute zero, where the $T^3$ law contains no other unknown. It can also be found from the speed of sound and the density.", he: "בדרך כלל מקיבול החום בקלווינים הספורים שליד האפס המוחלט, שם אין בחוק $T^3$ שום נעלם אחר. אפשר למצוא אותה גם ממהירות הקול ומהצפיפות." },
    },
  ],
  related: [
    "phonon",
    "dulong-petit-law",
    "molar-heat-capacity",
    "equipartition-theorem",
    "degrees-of-freedom",
    "absolute-zero",
    "specific-heat-capacity",
    "thermal-conduction",
  ],
  links: [
    {
      url: "https://zenodo.org/records/1424256",
      label: { en: "P. Debye, Zur Theorie der spezifischen Wärmen (1912), in German", he: "פ׳ דביי, Zur Theorie der spezifischen Wärmen ‏(1912), בגרמנית" },
      publisher: "Annalen der Physik, on Zenodo",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph21.pdf",
      label: { en: "Corruccini and Gniewek, Specific heats and enthalpies of technical solids at low temperatures (1960), tables 3 and 4", he: "קורוצ׳יני וגנייבק, חום סגולי ואנתלפיה של מוצקים טכניים בטמפרטורות נמוכות (1960), טבלאות 3 ו־4" },
      publisher: "National Bureau of Standards",
    },
    {
      url: "https://en.wikipedia.org/wiki/Debye_model",
      label: { en: "The Debye model, with the table of Debye temperatures used here", he: "מודל דביי, עם הטבלה של טמפרטורות דביי ששימשה כאן" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.physik.uzh.ch/en/department/Nobel_Prizes/PeterDebye0.html",
      label: { en: "Peter Debye in Zurich, 1911 to 1912", he: "פטר דביי בציריך, 1911 עד 1912" },
      publisher: "University of Zurich",
    },
    {
      url: "https://condensedconcepts.blogspot.com/2019/05/fun-facts-about-phonons.html",
      label: { en: "Born and von Kármán's paper of 1912 on the dynamics of a lattice", he: "המאמר של בורן ופון קרמן מ־1912 על הדינמיקה של סריג" },
      publisher: "Condensed Concepts",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heinrich_Friedrich_Weber",
      label: { en: "Heinrich Weber's measurements on carbon, boron and silicon", he: "המדידות של היינריך ובר בפחמן, בור וצורן" },
      publisher: "Wikipedia",
    },
  ],
};
