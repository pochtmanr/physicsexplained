import type { TermArticle } from "./types";

const STATES = { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" } as const;
const CALORIMETRY = { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" } as const;

export const intensiveQuantity: TermArticle = {
  seo: {
    title: { en: "Intensive Quantity: Meaning, Examples and Averages", he: "גודל אינטנסיבי: משמעות, דוגמאות וממוצעים" },
    description: { en: "An intensive quantity does not depend on the size of a body: temperature, pressure, density. What happens to it when two different bodies are joined.", he: "גודל אינטנסיבי לא תלוי בגודל הגוף: טמפרטורה, לחץ, צפיפות. מה קורה לו כשמצרפים שני גופים שונים." },
  },
  definition: [
    { en: "An intensive quantity does not depend on how much there is. Cut a uniform body in two, and each half has the same value as the whole. Temperature, pressure and density are intensive. So are the boiling point, the colour and the refractive index of a substance.", he: "גודל אינטנסיבי לא תלוי בכמה יש. חתכו גוף אחיד לשניים, ולכל חצי יש אותו ערך כמו לשלם. טמפרטורה, לחץ וצפיפות הם אינטנסיביים. כך גם נקודת הרתיחה, הצבע ומקדם השבירה של חומר." },
    { en: "A drop from the sea and the sea around it have the same temperature and the same density. They differ in mass, volume and energy, which are [[term:extensive-quantity|extensive quantities]] and add up from part to part.", he: "לטיפה מהים ולים שסביבה יש אותה טמפרטורה ואותה צפיפות. הם שונים במסה, בנפח ובאנרגיה, שהם [[term:extensive-quantity|גדלים אקסטנסיביים]] ומתחברים מחלק לחלק." },
    {
      scene: "AddingUpScene",
      caption: { en: "Three quantities that do not care where the gas is divided. Move the border, or add gas, and the bars of mass, volume, energy, heat capacity and entropy change. Those of temperature, pressure and density stay at 300 K, 1 bar and 1.60 g/L in part A, in part B and in the whole.", he: "שלושה גדלים שלא אכפת להם היכן הגז מחולק. הזיזו את הגבול או הוסיפו גז, והפסים של המסה, הנפח, האנרגיה, קיבול החום והאנטרופיה משתנים. אלה של הטמפרטורה, הלחץ והצפיפות נשארים ⁦300 K⁩, ⁦1 bar⁩ ו־⁦1.60 g/L⁩ בחלק A, בחלק B ובשלם." },
    },
    { en: "An intensive quantity can still vary from place to place. The air is colder on a mountain than in the valley. The value belongs to a point, or to a region small enough to be uniform.", he: "גודל אינטנסיבי יכול בכל זאת להשתנות ממקום למקום. האוויר על ההר קר יותר מאשר בעמק. הערך שייך לנקודה, או לאזור קטן מספיק כדי להיות אחיד." },
  ],
  sections: [
    {
      title: { en: "Joining two different bodies", he: "מצרפים שני גופים שונים" },
      blocks: [
        { en: "Put two bodies of 20 °C together and the pair is at 20 °C. Put one of 20 °C against one of 80 °C, and the result is not 100 °C. In general it is not 50 °C either. Temperatures do not add, and they do not simply average.", he: "הצמידו שני גופים של ⁦20 °C⁩, והזוג נמצא ב־⁦20 °C⁩. הצמידו גוף של ⁦20 °C⁩ לגוף של ⁦80 °C⁩, והתוצאה אינה ⁦100 °C⁩. בדרך כלל היא גם לא ⁦50 °C⁩. טמפרטורות לא מתחברות, והן גם לא פשוט מתמצעות." },
        { en: "What does add is energy. The warm body gives heat and the cold one takes it, until both have the same temperature. If their heat capacities do not change on the way and no heat is lost, the end is a *weighted* mean: each temperature counts in proportion to the heat capacity of its body. One kilogram of copper at 80 °C against one kilogram of water at 20 °C ends at 25.1 °C, because the water needs eleven times as much heat per degree. The plain mean is right only for equal heat capacities, such as two equal amounts of water.", he: "מה שכן מתחבר הוא האנרגיה. הגוף החם נותן חום והקר קולט אותו, עד שלשניהם אותה טמפרטורה. אם קיבולי החום שלהם לא משתנים בדרך וחום לא הולך לאיבוד, התוצאה היא ממוצע *משוקלל*: כל טמפרטורה נחשבת לפי קיבול החום של הגוף שלה. קילוגרם של נחושת ב־⁦80 °C⁩ שמוצמד לקילוגרם של מים ב־⁦20 °C⁩ מסיים ב־⁦25.1 °C⁩, כי המים צריכים פי אחד־עשר יותר חום לכל מעלה. הממוצע הפשוט נכון רק כשקיבולי החום שווים, למשל בשתי כמויות שוות של מים." },
        {
          scene: "WeightedMeanScene",
          caption: { en: "Two different bodies counted as one. The value of the pair lies on the straight line between the two values, never outside them. Where it lies is set by the share each body has: of the heat capacity for temperature, of the volume for density and pressure. The plain mean is the dotted line.", he: "שני גופים שונים שנחשבים לאחד. הערך של הזוג נמצא על הקו הישר בין שני הערכים, אף פעם לא מחוץ להם. היכן בדיוק קובע החלק של כל גוף: בקיבול החום כשמדובר בטמפרטורה, בנפח כשמדובר בצפיפות ובלחץ. הממוצע הפשוט הוא הקו המנוקד." },
        },
        { en: "Other things can change the end. Take 100 g of ice at 0 °C and 100 g of water at 80 °C: nearly all the heat goes into melting, and the mixture ends at about 0 °C. And if an ideal engine ran between two equal bodies of water at 20 °C and 80 °C, it would carry off part of the energy as work, and they would end at 48.6 °C instead of 50 °C.", he: "דברים אחרים יכולים לשנות את הסוף. קחו ⁦100 g⁩ של קרח ב־⁦0 °C⁩ ו־⁦100 g⁩ של מים ב־⁦80 °C⁩: כמעט כל החום הולך להתכה, והתערובת מסיימת בערך ב־⁦0 °C⁩. ואילו פעל מנוע אידאלי בין שתי כמויות שוות של מים, ב־⁦20 °C⁩ וב־⁦80 °C⁩, הוא היה מוציא חלק מהאנרגיה כעבודה, והן היו מסיימות ב־⁦48.6 °C⁩ במקום ב־⁦50 °C⁩." },
      ],
    },
    {
      title: { en: "A ratio of two extensive quantities", he: "יחס בין שני גדלים אקסטנסיביים" },
      blocks: [
        { en: "The weights are no accident. Density is mass divided by volume. For two blocks glued together, add the masses, add the volumes, and only then divide. The result is the mean of the two densities with the volumes as weights. A litre of cork and a litre of iron together have 4.06 kg per litre. With ten litres of cork it is 0.93, and the iron floats.", he: "המשקלות אינם מקריים. צפיפות היא מסה חלקי נפח. בשני גושים מודבקים מחברים את המסות, מחברים את הנפחים, ורק אז מחלקים. התוצאה היא הממוצע של שתי הצפיפויות, עם הנפחים כמשקלות. לליטר שעם וליטר ברזל יחד יש ⁦4.06⁩ קילוגרם לליטר. עם עשרה ליטרים של שעם זה ⁦0.93⁩, והברזל צף." },
        { en: "Every ratio of this kind is intensive, because the size cancels: energy per kilogram, entropy per mole, charge per litre. The word *specific* usually means per unit of mass, as in [[term:specific-heat-capacity|specific heat capacity]], and *molar* means per mole. To average such a ratio over several bodies, use its denominator as the weight.", he: "כל יחס מהסוג הזה הוא אינטנסיבי, כי הכמות מצטמצמת: אנרגיה לקילוגרם, אנטרופיה למול, מטען לליטר. המילה *סגולי* פירושה בדרך כלל ליחידת מסה, כמו ב[[term:specific-heat-capacity|קיבול חום סגולי]], ו*מולרי* פירושה למול. כדי למצע יחס כזה על כמה גופים, השתמשו במכנה שלו כמשקל." },
      ],
    },
    {
      title: { en: "The ones that level out", he: "אלה שמשתווים" },
      blocks: [
        { en: "Temperature and pressure are more than ratios. They decide which way things go. Heat passes between two bodies until their temperatures are equal. A movable wall shifts until the [[term:pressure|pressures]] are equal. Matter spreads until the [[term:chemical-potential|chemical potential]] of each substance is the same everywhere. These three are slopes: they tell how the energy or the entropy of a body changes when it gains a little heat, volume or matter.", he: "טמפרטורה ולחץ הם יותר מיחסים. הם קובעים לאן הדברים הולכים. חום עובר בין שני גופים עד שהטמפרטורות שלהם שוות. קיר נייד זז עד שה[[term:pressure|לחצים]] שווים. חומר מתפשט עד שה[[term:chemical-potential|פוטנציאל הכימי]] של כל חומר זהה בכל מקום. שלושת אלה הם שיפועים: הם אומרים איך משתנה האנרגיה או האנטרופיה של גוף כשהוא מקבל עוד קצת חום, נפח או חומר." },
        { en: "Density does not level out. Ice floating in water at 0 °C has reached equilibrium, with the same temperature and pressure as the water, and it is still about 8% less dense.", he: "צפיפות לא משתווה. קרח שצף במים ב־⁦0 °C⁩ הגיע לשיווי משקל, עם אותה טמפרטורה ואותו לחץ כמו המים, ובכל זאת צפיפותו קטנה משלהם בכ־8%." },
        { en: "In the equations each of the three has an extensive partner: temperature goes with entropy, pressure with volume, chemical potential with the number of particles. The product of the two partners is an energy. A small amount of heat, taken in reversibly, is $T\\,dS$, and a small amount of work done by a gas is $P\\,dV$.", he: "במשוואות יש לכל אחד מהשלושה בן זוג אקסטנסיבי: טמפרטורה הולכת עם אנטרופיה, לחץ עם נפח, פוטנציאל כימי עם מספר החלקיקים. המכפלה של שני בני הזוג היא אנרגיה. כמות קטנה של חום שנקלטת באופן הפיך היא $T\\,dS$, וכמות קטנה של עבודה שגז עושה היא $P\\,dV$." },
      ],
    },
  ],
  formulas: [
    {
      tex: "T = \\frac{C_A T_A + C_B T_B}{C_A + C_B}",
      text: { en: "Final temperature of two bodies in contact, with constant heat capacities C, no loss of heat and no melting or boiling.", he: "הטמפרטורה הסופית של שני גופים במגע, כשקיבולי החום C קבועים, חום לא הולך לאיבוד ושום דבר לא ניתך ולא רותח." },
      topic: CALORIMETRY,
    },
    {
      tex: "\\rho = \\frac{m_A + m_B}{V_A + V_B}",
      text: { en: "Density of two bodies counted together. First add what is extensive, then divide.", he: "הצפיפות של שני גופים שנחשבים יחד. קודם מחברים את מה שאקסטנסיבי, ואז מחלקים." },
    },
    {
      tex: "\\frac{1}{T} = \\frac{\\partial S}{\\partial U}, \\qquad \\frac{P}{T} = \\frac{\\partial S}{\\partial V}",
      text: { en: "Temperature and pressure as slopes of the entropy. A change of one extensive quantity divided by a change of another does not depend on the size of the body.", he: "טמפרטורה ולחץ כשיפועים של האנטרופיה. שינוי של גודל אקסטנסיבי אחד חלקי שינוי של אחר אינו תלוי בגודל הגוף." },
      topic: STATES,
    },
  ],
  table: {
    title: { en: "Intensive quantities and what they are made of", he: "גדלים אינטנסיביים וממה הם עשויים" },
    intro: { en: "Water at 25 °C and normal pressure, argon at 300 K and 1 bar.", he: "מים ב־⁦25 °C⁩ ובלחץ רגיל, ארגון ב־⁦300 K⁩ וב־⁦1 bar⁩." },
    header: [{ en: "Quantity", he: "גודל" }, { en: "How it arises", he: "איך הוא נוצר" }, { en: "Example", he: "דוגמה" }, { en: "Weight when two bodies are joined", he: "המשקל כשמצרפים שני גופים" }],
    rows: [
      [{ en: "Density", he: "צפיפות" }, { en: "mass / volume", he: "מסה / נפח" }, { en: "water: 0.997 kg/L", he: "מים: ⁦0.997 kg/L⁩" }, { en: "volume", he: "נפח" }],
      [{ en: "Specific heat capacity", he: "קיבול חום סגולי" }, { en: "heat capacity / mass", he: "קיבול חום / מסה" }, { en: "water: 4.18 kJ/(kg·K)", he: "מים: ⁦4.18 kJ/(kg·K)⁩" }, { en: "mass", he: "מסה" }],
      [{ en: "Molar volume", he: "נפח מולרי" }, { en: "volume / amount", he: "נפח / כמות חומר" }, { en: "argon: 24.9 L/mol", he: "ארגון: ⁦24.9 L/mol⁩" }, { en: "amount", he: "כמות חומר" }],
      [{ en: "Molar entropy", he: "אנטרופיה מולרית" }, { en: "entropy / amount", he: "אנטרופיה / כמות חומר" }, { en: "argon: 155 J/(mol·K)", he: "ארגון: ⁦155 J/(mol·K)⁩" }, { en: "amount, before any mixing", he: "כמות חומר, לפני ערבוב" }],
      [{ en: "Temperature", he: "טמפרטורה" }, { en: "slope of energy against entropy", he: "השיפוע של האנרגיה מול האנטרופיה" }, { en: "argon: 300 K", he: "ארגון: ⁦300 K⁩" }, { en: "heat capacity, if constant", he: "קיבול חום, אם הוא קבוע" }],
      [{ en: "Pressure", he: "לחץ" }, { en: "slope of energy against volume, with the sign changed", he: "השיפוע של האנרגיה מול הנפח, בסימן הפוך" }, { en: "argon: 1 bar", he: "ארגון: ⁦1 bar⁩" }, { en: "volume, for ideal gases at one temperature", he: "נפח, בגזים אידאליים באותה טמפרטורה" }],
    ],
  },
  timeline: [
    {
      year: "1873",
      title: { en: "Two sorts of variables", he: "שני סוגים של משתנים" },
      text: { en: "[[person:josiah-willard-gibbs|Gibbs]] describes a body by volume, entropy and energy, which are summed over its parts, and by the one pressure and the one temperature that all parts share.", he: "[[person:josiah-willard-gibbs|גיבס]] מתאר גוף לפי הנפח, האנטרופיה והאנרגיה, שמסכמים על חלקיו, ולפי הלחץ האחד והטמפרטורה האחת שמשותפים לכל החלקים." },
    },
    {
      year: "1876",
      title: { en: "Three that must be equal", he: "שלושה שחייבים להיות שווים" },
      text: { en: "[[person:james-clerk-maxwell|Maxwell]] explains Gibbs's new work in Cambridge. Volume, entropy and the masses of the substances are summed over the parts of a body. Temperature, pressure and the potential of each substance \"represent the intensity\" of its properties, and in equilibrium they \"must have the same values in all parts of the mass\".", he: "[[person:james-clerk-maxwell|מקסוול]] מסביר בקיימברידג׳ את עבודתו החדשה של גיבס. את הנפח, האנטרופיה והמסות של החומרים מסכמים על חלקי הגוף. הטמפרטורה, הלחץ והפוטנציאל של כל חומר ״מייצגים את העוצמה״ של תכונותיו, ובשיווי משקל ״חייבים להיות להם אותם ערכים בכל חלקי המסה״." },
    },
    {
      year: "1887",
      title: { en: "Intensity", he: "עוצמה" },
      text: { en: "Georg Helm calls the driving factor of each form of energy its *intensity*. For heat it is the temperature, and the other factor is the entropy.", he: "גאורג הלם קורא לגורם המניע של כל צורת אנרגיה ה*עוצמה* שלה. בחום זו הטמפרטורה, והגורם השני הוא האנטרופיה." },
    },
    {
      year: "1917",
      title: { en: "Tolman's two pieces of platinum", he: "שתי חתיכות הפלטינה של טולמן" },
      text: { en: "Richard Tolman explains the difference with two pieces of platinum, each at 100 degrees absolute: \"we should not say that the temperature of the total system was 200°\". Quantities that do not add have, in his words, intensive magnitude.", he: "ריצ׳רד טולמן מסביר את ההבדל בשתי חתיכות פלטינה, כל אחת ב־100 מעלות מוחלטות: ״לא היינו אומרים שהטמפרטורה של המערכת כולה הייתה ⁦200°⁩״. לגדלים שלא מתחברים יש, בלשונו, גודל אינטנסיבי." },
    },
  ],
  questions: [
    {
      question: { en: "What is an intensive quantity in simple terms?", he: "מהו גודל אינטנסיבי, במילים פשוטות?" },
      answer: { en: "One that is the same for a small sample and for a large one: temperature, pressure, density, boiling point.", he: "גודל שזהה בדגימה קטנה ובגדולה: טמפרטורה, לחץ, צפיפות, נקודת רתיחה." },
    },
    {
      question: { en: "What is the difference between intensive and extensive?", he: "מה ההבדל בין אינטנסיבי לאקסטנסיבי?" },
      answer: { en: "Double the amount of a substance. What doubles is extensive, such as mass. What stays the same is intensive, such as temperature.", he: "הכפילו את כמות החומר. מה שמוכפל הוא אקסטנסיבי, כמו מסה. מה שנשאר כמו שהיה הוא אינטנסיבי, כמו טמפרטורה." },
    },
    {
      question: { en: "Is density intensive or extensive?", he: "האם צפיפות אינטנסיבית או אקסטנסיבית?" },
      answer: { en: "Intensive. Mass and volume are both extensive and grow together, so their ratio stays the same.", he: "אינטנסיבית. מסה ונפח הם שניהם אקסטנסיביים וגדלים יחד, ולכן היחס ביניהם נשאר קבוע." },
    },
    {
      question: { en: "What is the temperature when hot and cold water are mixed?", he: "מה הטמפרטורה כשמערבבים מים חמים ומים קרים?" },
      answer: { en: "For equal amounts, the mean of the two. Otherwise each temperature counts in proportion to its amount of water: 1 kg at 80 °C and 3 kg at 20 °C give $(80 + 3 \\times 20)/4 = 35$ °C.", he: "בכמויות שוות, הממוצע של השתיים. אחרת כל טמפרטורה נחשבת לפי כמות המים שלה: ⁦1 kg⁩ ב־⁦80 °C⁩ ו־⁦3 kg⁩ ב־⁦20 °C⁩ נותנים $(80 + 3 \\times 20)/4 = 35$ ⁦°C⁩." },
    },
    {
      question: { en: "Is energy per kilogram extensive?", he: "האם אנרגיה לקילוגרם היא אקסטנסיבית?" },
      answer: { en: "No. Energy is extensive, but divided by the mass it becomes intensive, like every ratio of two extensive quantities.", he: "לא. אנרגיה היא אקסטנסיבית, אבל כשמחלקים אותה במסה היא נעשית אינטנסיבית, כמו כל יחס בין שני גדלים אקסטנסיביים." },
    },
  ],
  related: ["extensive-quantity", "temperature", "pressure", "specific-heat-capacity", "chemical-potential", "thermal-equilibrium", "state-function", "calorimetry"],
  links: [
    { url: "https://archive.org/stream/scientificpapers01gibbuoft/scientificpapers01gibbuoft_djvu.txt", label: { en: "Gibbs, Scientific Papers, vol. I: Geometrical Representation by Means of Surfaces (1873)", he: "גיבס, כתבים מדעיים, כרך א׳, באנגלית: הצגה גאומטרית באמצעות משטחים (1873)" }, publisher: "Internet Archive" },
    { url: "https://archive.org/stream/scientificpapers02maxwuoft/scientificpapers02maxwuoft_djvu.txt", label: { en: "Maxwell, On the Equilibrium of Heterogeneous Substances, in Scientific Papers, vol. II", he: "מקסוול, על שיווי המשקל של חומרים הטרוגניים, בתוך כתבים מדעיים, כרך ב׳, באנגלית" }, publisher: "Internet Archive" },
    { url: "https://archive.org/stream/dieenergetiknac02helmgoog/dieenergetiknac02helmgoog_djvu.txt", label: { en: "Helm, Die Energetik (1898), on Intensität and Extensität (in German)", he: "הלם, ⁦Die Energetik⁩ (1898), בגרמנית: על ⁦Intensität⁩ ועל ⁦Extensität⁩" }, publisher: "Internet Archive" },
    { url: "https://archive.org/stream/physicalreview18univgoog/physicalreview18univgoog_djvu.txt", label: { en: "Tolman, The Measurable Quantities of Physics, Physical Review 9 (1917)", he: "טולמן, הגדלים המדידים של הפיזיקה, ⁦Physical Review 9⁩ (1917), באנגלית" }, publisher: "Internet Archive" },
    { url: "https://en.wikipedia.org/wiki/Intensive_and_extensive_properties", label: { en: "Intensive and extensive properties", he: "תכונות אינטנסיביות ואקסטנסיביות" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Density", label: { en: "Densities of cork and iron", he: "הצפיפויות של שעם וברזל" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Water_(data_page)", label: { en: "Data for water", he: "נתונים על מים" }, publisher: "Wikipedia" },
  ],
};
