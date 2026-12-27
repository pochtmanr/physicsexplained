import type { TermArticle } from "./types";

export const compressibilityFactor: TermArticle = {
  seo: {
    title: { en: "Compressibility Factor Z: Meaning, Formula and Values", he: "גורם הדחיסות Z: משמעות, נוסחה וערכים" },
    description: { en: "The compressibility factor Z tells how far a real gas departs from the ideal gas law. See what Z above and below 1 means, with values for common gases.", he: "גורם הדחיסות Z אומר עד כמה גז אמיתי סוטה מחוק הגז האידאלי. ראו מה פירוש Z מתחת ל־1 ומעליו, עם ערכים לגזים נפוצים." },
  },
  definition: [
    { en: "The compressibility factor $Z$ tells how much room a real gas takes up compared with an ideal one. Divide the volume of the gas by the volume that the [[term:ideal-gas-law|ideal gas law]] gives for the same amount at the same temperature and pressure, and you have $Z$. If it is 1, the gas behaves ideally. If it is 0.8, the gas fills only 80% of the expected space.", he: "גורם הדחיסות $Z$ אומר כמה מקום תופס גז אמיתי לעומת גז אידאלי. חלקו את נפח הגז בנפח ש[[term:ideal-gas-law|חוק הגז האידאלי]] נותן לאותה כמות באותה טמפרטורה ובאותו לחץ, וקיבלתם את $Z$. אם הוא 1, הגז מתנהג כמו גז אידאלי. אם הוא 0.8, הגז ממלא רק 80% מהמקום הצפוי." },
    {
      scene: "VolumeRatioCylindersScene",
      caption: { en: "The same amount of gas, ideal and real, under the same pressure. The ratio of the two heights is Z. Below 1 the real gas has drawn itself together; above 1 its molecules are in each other's way.", he: "אותה כמות של גז, אידאלי ואמיתי, תחת אותו לחץ. היחס בין שני הגבהים הוא Z. מתחת ל־1 הגז האמיתי התכנס; מעל 1 המולקולות שלו מפריעות זו לזו." },
    },
    { en: "So $Z$ is a correction in one number. Work out a volume with the ideal gas law, multiply by $Z$, and you have the real volume. It has no unit, and it changes with the gas, the temperature and the pressure. For the air in a room it differs from 1 by less than 0.1%.", he: "לכן $Z$ הוא תיקון במספר אחד. חשבו נפח לפי חוק הגז האידאלי, הכפילו ב־$Z$, ויש לכם הנפח האמיתי. אין לו יחידות, והוא משתנה עם הגז, עם הטמפרטורה ועם הלחץ. באוויר שבחדר הוא נבדל מ־1 בפחות מ־0.1%." },
  ],
  sections: [
    {
      title: { en: "Why Z is below or above 1", he: "למה Z קטן מ־1 או גדול ממנו" },
      blocks: [
        { en: "Two things that the ideal gas law ignores pull $Z$ in opposite directions. Molecules attract one another when they are close. That draws the gas together and makes $Z$ smaller. They also have a size, so they cannot be packed without limit. That holds the gas apart and makes $Z$ larger.", he: "שני דברים שחוק הגז האידאלי מתעלם מהם מושכים את $Z$ לכיוונים מנוגדים. מולקולות קרובות מושכות זו את זו. זה מכנס את הגז ומקטין את $Z$. יש להן גם גודל, ולכן אי אפשר לדחוס אותן בלי גבול. זה מרחיק אותן זו מזו ומגדיל את $Z$." },
        { en: "In a thin gas neither matters much, because the molecules are far apart. As the [[term:pressure|pressure]] rises, attraction usually shows first and $Z$ dips below 1. At high pressure size always wins, and $Z$ climbs above 1.", he: "בגז דליל אף אחד מהשניים לא חשוב במיוחד, כי המולקולות רחוקות זו מזו. כש[[term:pressure|הלחץ]] עולה, בדרך כלל המשיכה מורגשת ראשונה ו־$Z$ יורד מתחת ל־1. בלחץ גבוה הגודל תמיד מנצח, ו־$Z$ מטפס אל מעל 1." },
        {
          scene: "IdealVsRealGasScene",
          caption: { en: "Z against pressure for four real gases, from reference data. The level line at 1 is the ideal gas. Cold gases dip below it before they rise. Warm hydrogen and helium only rise. Where a gas turns liquid, Z falls in one step.", he: "Z מול הלחץ בארבעה גזים אמיתיים, מנתוני ייחוס. הקו האופקי ב־1 הוא הגז האידאלי. גזים קרים יורדים מתחתיו לפני שהם עולים. מימן והליום חמים רק עולים. במקום שבו גז הופך לנוזל, Z יורד בצעד אחד." },
        },
        { en: "The [[/thermodynamics/the-ideal-gas-law|page on the ideal gas law]] shows how these curves follow from the behaviour of the molecules.", he: "[[/thermodynamics/the-ideal-gas-law|העמוד על חוק הגז האידאלי]] מראה איך העקומות האלה נובעות מההתנהגות של המולקולות." },
      ],
    },
    {
      title: { en: "The Boyle temperature", he: "טמפרטורת בויל" },
      blocks: [
        { en: "Whether a gas dips depends on how warm it is. Fast molecules hardly notice the pull of their neighbours. Above a certain temperature, called the Boyle temperature, the dip is gone and $Z$ rises from the start. At that temperature the two effects cancel in a thin gas, and it follows [[term:boyles-law|Boyle's law]] over an unusually wide range of pressures.", he: "אם גז יורד מתחת ל־1 או לא, זה תלוי בכמה הוא חם. מולקולות מהירות כמעט לא מרגישות את המשיכה של השכנות שלהן. מעל טמפרטורה מסוימת, שנקראת טמפרטורת בויל, הירידה נעלמת ו־$Z$ עולה מההתחלה. בטמפרטורה הזאת שתי ההשפעות מתבטלות בגז דליל, והוא מציית ל[[term:boyles-law|חוק בויל]] בתחום לחצים רחב במיוחד." },
        { en: "Measurements put it near 23 K for helium, 110 K for hydrogen and 325 K for nitrogen. A room at 300 K is therefore hot for hydrogen and helium, but slightly cool for nitrogen. The popular rule that every gas first dips and then rises is not true for hydrogen and helium at room temperature.", he: "לפי המדידות היא קרובה ל־⁦23 K⁩ בהליום, ל־⁦110 K⁩ במימן ול־⁦325 K⁩ בחנקן. חדר ב־⁦300 K⁩ הוא אפוא חם בשביל מימן והליום, אבל מעט קריר בשביל חנקן. הכלל הנפוץ, שכל גז קודם יורד ואחר כך עולה, לא נכון למימן ולהליום בטמפרטורת החדר." },
      ],
    },
    {
      title: { en: "What engineers do with it", he: "מה מהנדסים עושים איתו" },
      blocks: [
        { en: "A gas bottle is sold by what is in it, and the gauge shows only the pressure. Since $n = PV/(ZRT)$, a bottle holds more than the ideal law says when $Z$ is below 1, and less when it is above. Hydrogen at 700 bar and 300 K has $Z = 1.45$, so the tank of a hydrogen car holds 31% less than the ideal gas law promises.", he: "בלון גז נמכר לפי מה שיש בו, ומד הלחץ מראה רק את הלחץ. מכיוון ש־$n = PV/(ZRT)$, בלון מחזיק יותר ממה שאומר החוק האידאלי כש־$Z$ קטן מ־1, ופחות כשהוא גדול ממנו. למימן ב־⁦700 bar⁩ וב־⁦300 K⁩ יש $Z = 1.45$, ולכן המכל של מכונית מימן מחזיק 31% פחות ממה שחוק הגז האידאלי מבטיח." },
        { en: "Gases can also be compared by a common yardstick. If pressure and temperature are counted in units of their values at the [[term:critical-point|critical point]], many gases have nearly the same $Z$. This is the law of corresponding states, which [[person:johannes-van-der-waals|Johannes van der Waals]] published in 1880. It allows an estimate for a gas nobody has measured at the pressure in question. It is an approximation, and it works best for molecules that are simple and similar in shape.", he: "אפשר גם להשוות בין גזים לפי אמת מידה משותפת. אם סופרים את הלחץ ואת הטמפרטורה ביחידות של ערכיהם ב[[term:critical-point|נקודה הקריטית]], להרבה גזים יש כמעט אותו $Z$. זהו חוק המצבים המתאימים, ש[[person:johannes-van-der-waals|יוהנס דידריק ואן דר ואלס]] פרסם ב־1880. הוא מאפשר להעריך גז שאיש לא מדד בלחץ המבוקש. זהו קירוב, והוא עובד הכי טוב במולקולות פשוטות ודומות בצורתן." },
      ],
    },
    {
      title: { en: "Z in an equation of state", he: "‏Z במשוואת מצב" },
      blocks: [
        { en: "An [[term:equation-of-state|equation of state]] predicts $Z$. For a thin gas the [[term:van-der-waals-equation|van der Waals equation]] gives $Z \\approx 1 + (b - a/RT)/v$, where $v$ is the volume of one mole. The constant $b$ stands for the size of the molecules and $a$ for their attraction, and here you see them pull in opposite directions.", he: "[[term:equation-of-state|משוואת מצב]] חוזה את $Z$. לגז דליל [[term:van-der-waals-equation|משוואת ואן דר ואלס]] נותנת $Z \\approx 1 + (b - a/RT)/v$, כש־$v$ הוא הנפח של מול אחד. הקבוע $b$ מייצג את גודל המולקולות ו־$a$ את המשיכה ביניהן, וכאן רואים שהם מושכים לכיוונים מנוגדים." },
        { en: "[[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] went further in 1901 and wrote the deviation as a series in $1/v$. Its coefficients are found by measurement, and there can be as many of them as the data demand. The first one describes what happens when molecules meet in pairs.", he: "[[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] הלך רחוק יותר ב־1901 וכתב את הסטייה כטור ב־$1/v$. את המקדמים של הטור מוצאים במדידה, ומספרם יכול להיות גדול ככל שהנתונים דורשים. הראשון מתאר מה קורה כשמולקולות נפגשות בזוגות." },
      ],
    },
  ],
  formulas: [
    {
      tex: "Z = \\frac{PV}{nRT}",
      text: { en: "The definition. P is the pressure, V the volume, n the number of moles, T the temperature in kelvin and R the gas constant. For an ideal gas Z is 1.", he: "ההגדרה. P הוא הלחץ, V הנפח, n מספר המולים, T הטמפרטורה בקלווין ו־R קבוע הגזים. בגז אידאלי Z הוא 1." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "Z = \\frac{V_{\\text{real}}}{V_{\\text{ideal}}}",
      text: { en: "The same as a ratio of volumes, at one temperature and pressure.", he: "אותו דבר כיחס של נפחים, בטמפרטורה אחת ובלחץ אחד." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "m = \\frac{PVM}{ZRT}",
      text: { en: "The mass of gas in a vessel of volume V. M is the mass of one mole. The pressure must be the absolute one, not the reading of a gauge that starts at zero in open air.", he: "מסת הגז בכלי בנפח V. ‏M היא המסה של מול אחד. הלחץ צריך להיות המוחלט, ולא מה שמראה מד לחץ שמתחיל מאפס באוויר הפתוח." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "T_B = \\frac{a}{Rb}",
      text: { en: "The Boyle temperature by the van der Waals equation. It gives 426 K for nitrogen, where measurements give about 325 K, so take it as a rough guide.", he: "טמפרטורת בויל לפי משוואת ואן דר ואלס. לחנקן היא נותנת ⁦426 K⁩, והמדידות נותנות בערך ⁦325 K⁩, ולכן קחו אותה כהערכה גסה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
  ],
  table: {
    title: { en: "Z of common gases at 300 K", he: "‏Z של גזים נפוצים ב־⁦300 K⁩" },
    intro: { en: "Reference values from the NIST Chemistry WebBook. Pressures are absolute.", he: "ערכי ייחוס מ־⁦NIST Chemistry WebBook⁩. הלחצים מוחלטים." },
    header: [{ en: "Gas", he: "גז" }, { en: "1 bar", he: "⁦1 bar⁩" }, { en: "100 bar", he: "⁦100 bar⁩" }, { en: "300 bar", he: "⁦300 bar⁩" }, { en: "1000 bar", he: "⁦1000 bar⁩" }],
    rows: [
      [{ en: "Helium", he: "הליום" }, { en: "1.00", he: "1.00" }, { en: "1.05", he: "1.05" }, { en: "1.14", he: "1.14" }, { en: "1.43", he: "1.43" }],
      [{ en: "Hydrogen", he: "מימן" }, { en: "1.00", he: "1.00" }, { en: "1.06", he: "1.06" }, { en: "1.19", he: "1.19" }, { en: "1.64", he: "1.64" }],
      [{ en: "Nitrogen", he: "חנקן" }, { en: "1.00", he: "1.00" }, { en: "1.01", he: "1.01" }, { en: "1.14", he: "1.14" }, { en: "1.97", he: "1.97" }],
      [{ en: "Carbon dioxide", he: "פחמן דו־חמצני" }, { en: "1.00", he: "1.00" }, { en: "0.22 (liquid)", he: "0.22 (נוזל)" }, { en: "0.55 (liquid)", he: "0.55 (נוזל)" }, { en: "1.56 (liquid)", he: "1.56 (נוזל)" }],
    ],
  },
  timeline: [
    {
      year: "1662",
      title: { en: "Boyle sets a limit to his law", he: "בויל קובע גבול לחוק שלו" },
      text: { en: "[[person:robert-boyle|Robert Boyle]] publishes his table of pressures and volumes. He will not venture to say whether the rule holds universally and precisely.", he: "[[person:robert-boyle|רוברט בויל]] מפרסם את טבלת הלחצים והנפחים שלו. הוא לא מעז לקבוע אם הכלל תקף בכל מקום ובמדויק." },
    },
    {
      year: "1869",
      title: { en: "A gas that is hardly a gas", he: "גז שכמעט אינו גז" },
      text: { en: "[[person:thomas-andrews|Thomas Andrews]] publishes his curves for carbon dioxide. Near 31 °C they are far from the ideal law, and gas and liquid pass into each other.", he: "[[person:thomas-andrews|תומס אנדרוז]] מפרסם את העקומות שלו לפחמן דו־חמצני. ליד ⁦31 °C⁩ הן רחוקות מהחוק האידאלי, וגז ונוזל עוברים זה לזה." },
    },
    {
      year: "1873",
      title: { en: "Two reasons", he: "שתי סיבות" },
      text: { en: "Van der Waals explains the deviations by the size of the molecules and their attraction, in his thesis at Leiden.", he: "ואן דר ואלס מסביר את הסטיות בגודל המולקולות ובמשיכה ביניהן, בעבודת הדוקטור שלו בליידן." },
    },
    {
      year: "1880",
      title: { en: "One yardstick for all gases", he: "אמת מידה אחת לכל הגזים" },
      text: { en: "Van der Waals finds that gases behave alike when measured against their critical points.", he: "ואן דר ואלס מוצא שגזים מתנהגים באותה צורה כשמודדים אותם ביחס לנקודה הקריטית שלהם." },
    },
    {
      year: "1901",
      title: { en: "A series", he: "טור" },
      text: { en: "Kamerlingh Onnes writes the equation of state as a series, with coefficients to be found by experiment.", he: "קמרלינג אונס כותב את משוואת המצב כטור, ואת המקדמים שלו מוצאים בניסוי." },
    },
    {
      year: "1948",
      title: { en: "Charts for gas bottles", he: "גרפים לבלוני גז" },
      text: { en: "The National Bureau of Standards in Washington prints charts of Z for hydrogen, nitrogen and oxygen, together with charts of how much gas a bottle will deliver.", he: "הלשכה הלאומית לתקנים בוושינגטון מדפיסה גרפים של Z למימן, לחנקן ולחמצן, ולצידם גרפים של כמות הגז שבלון יספק." },
    },
  ],
  questions: [
    {
      question: { en: "What does a compressibility factor of 1 mean?", he: "מה פירוש גורם דחיסות של 1?" },
      answer: { en: "The gas takes up exactly the volume that the ideal gas law gives. That holds for any gas that is thin enough. It can also happen at one higher pressure, where attraction and size cancel, and that does not make the gas ideal.", he: "הגז תופס בדיוק את הנפח שחוק הגז האידאלי נותן. זה נכון לכל גז דליל מספיק. זה יכול לקרות גם בלחץ אחד גבוה יותר, שבו המשיכה והגודל מתבטלים, וזה לא הופך את הגז לאידאלי." },
    },
    {
      question: { en: "What does it mean if Z is less than 1?", he: "מה זה אומר ש־Z קטן מ־1?" },
      answer: { en: "The gas fills less space than an ideal gas would, because its molecules attract one another. A vessel then holds more gas than the ideal gas law predicts.", he: "הגז ממלא פחות מקום מגז אידאלי, כי המולקולות שלו מושכות זו את זו. כלי מחזיק אז יותר גז ממה שחוק הגז האידאלי חוזה." },
    },
    {
      question: { en: "Can Z be greater than 1?", he: "האם Z יכול להיות גדול מ־1?" },
      answer: { en: "Yes. At high pressure the molecules take up a good part of the space themselves, and the gas is harder to squeeze than an ideal one. For hydrogen and helium at room temperature Z is above 1 at every pressure.", he: "כן. בלחץ גבוה המולקולות עצמן תופסות חלק ניכר מהמקום, וקשה יותר לדחוס את הגז מאשר גז אידאלי. במימן ובהליום בטמפרטורת החדר Z גדול מ־1 בכל לחץ." },
    },
    {
      question: { en: "Is it the same as compressibility?", he: "האם זה אותו דבר כמו דחיסות?" },
      answer: { en: "No. Compressibility without *factor* is the share by which the volume shrinks for each unit of added pressure, and it has the unit of one over pressure. The compressibility factor is a pure number.", he: "לא. דחיסות, בלי המילה *גורם*, היא החלק שבו הנפח מתכווץ על כל יחידה של לחץ נוסף, והיחידה שלה היא אחד חלקי לחץ. גורם הדחיסות הוא מספר טהור." },
    },
    {
      question: { en: "Does Z have a value for liquids?", he: "האם יש ל־Z ערך בנוזלים?" },
      answer: { en: "It can be calculated, and it is small at moderate pressures because a liquid fills so little space. For carbon dioxide at 300 K it drops from 0.44 to 0.17 as the gas turns liquid at 67 bar.", he: "אפשר לחשב אותו, והוא קטן בלחצים מתונים כי נוזל תופס כל כך מעט מקום. בפחמן דו־חמצני ב־⁦300 K⁩ הוא צונח מ־0.44 ל־0.17 כשהגז הופך לנוזל ב־⁦67 bar⁩." },
    },
  ],
  related: ["ideal-gas-law", "van-der-waals-equation", "equation-of-state", "boyles-law", "critical-point", "gas-constant", "mole", "joule-thomson-effect"],
  links: [
    { url: "https://webbook.nist.gov/chemistry/fluid/", label: { en: "Thermophysical properties of fluid systems: volumes and viscosities of real gases", he: "תכונות תרמופיזיקליות של זורמים: נפחים וצמיגויות של גזים אמיתיים" }, publisher: "NIST Chemistry WebBook" },
    { url: "https://nvlpubs.nist.gov/nistpubs/Legacy/MP/nbsmiscellaneouspub191.pdf", label: { en: "Hoge, Meyers and McCoskey, Charts of compressibility factors and of the quantities delivered by commercial cylinders (1948)", he: "הוג׳, מאיירס ומקוסקי, גרפים של גורמי דחיסות ושל הכמויות שמספקים בלוני גז מסחריים (1948)" }, publisher: "National Bureau of Standards" },
    { url: "https://en.wikipedia.org/wiki/Compressibility_factor", label: { en: "Compressibility factor", he: "גורם הדחיסות" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Boyle_temperature", label: { en: "Boyle temperature", he: "טמפרטורת בויל" }, publisher: "Wikipedia" },
    { url: "https://www.nobelprize.org/prizes/physics/1910/waals/biographical/", label: { en: "Johannes Diderik van der Waals: biography, with Maxwell's remark in Nature", he: "יוהנס דידריק ואן דר ואלס: ביוגרפיה, עם דברי מקסוול ב־Nature" }, publisher: "The Nobel Prize" },
    { url: "https://en.wikipedia.org/wiki/Virial_expansion", label: { en: "Virial expansion: the series of Kamerlingh Onnes", he: "הפיתוח הוויריאלי: הטור של קמרלינג אונס" }, publisher: "Wikipedia" },
  ],
};
