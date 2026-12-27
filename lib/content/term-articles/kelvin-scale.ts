import type { TermArticle } from "./types";

export const kelvinScale: TermArticle = {
  seo: {
    title: {
      en: "Kelvin Scale: Definition, Conversion and Why It Starts at 0",
      he: "סולם קלווין: הגדרה, המרה ולמה הוא מתחיל באפס",
    },
    description: {
      en: "The kelvin scale counts temperature from absolute zero in steps of one Celsius degree: K = °C + 273.15. How it is defined, converted and measured.",
      he: "סולם קלווין סופר טמפרטורה מהאפס המוחלט בצעדים של מעלת צלזיוס אחת: ⁦K = °C + 273.15⁩. איך מגדירים אותו, איך ממירים ואיך מודדים בו.",
    },
  },
  definition: [
    {
      en: "The kelvin scale is the temperature scale of science. It counts upwards from [[term:absolute-zero|absolute zero]], the lowest temperature there is, in steps the same size as a degree Celsius. Its unit is the kelvin, symbol K, written without a degree sign.",
      he: "סולם קלווין הוא סולם הטמפרטורה של המדע. הוא סופר כלפי מעלה מ[[term:absolute-zero|האפס המוחלט]], הטמפרטורה הנמוכה ביותר שיש, בצעדים שגודלם כמעלת צלזיוס. היחידה שלו היא הקלווין, שסימנו K, והיא נכתבת בלי סימן של מעלה.",
    },
    {
      en: "To change a Celsius temperature to kelvin, add 273.15. Ice melts at 273.15 K, a room at 20 °C is at 293.15 K, and the body at 310.15 K. There are no negative numbers on the scale for ordinary matter, because nothing can be colder than 0 K.",
      he: "כדי להפוך טמפרטורה בצלזיוס לקלווין, הוסיפו 273.15. קרח נמס ב־⁦273.15 K⁩, חדר ב־⁦20 °C⁩ נמצא ב־⁦293.15 K⁩, והגוף ב־⁦310.15 K⁩. לחומר רגיל אין בסולם מספרים שליליים, כי שום דבר אינו יכול להיות קר מ־⁦0 K⁩.",
    },
    {
      scene: "TemperatureScalesScene",
      caption: {
        en: "The kelvin scale beside Celsius and Fahrenheit. The three axes are lined up so that the same temperature lies on one vertical line. The kelvin axis is the only one whose zero is the true lower end.",
        he: "סולם קלווין לצד צלזיוס ופרנהייט. שלושת הצירים מיושרים כך שאותה טמפרטורה נמצאת על קו אנכי אחד. ציר הקלווין הוא היחיד שהאפס שלו הוא הקצה התחתון האמיתי.",
      },
    },
    {
      en: "The Celsius zero is the melting of ice and the Fahrenheit zero a freezing mixture of salt and ice, both chosen for convenience. The kelvin zero was not chosen. It is the point at which a body has given up all the energy it can.",
      he: "האפס של צלזיוס הוא התכת הקרח, והאפס של פרנהייט הוא תערובת קירור של מלח וקרח. שניהם נבחרו מטעמי נוחות. את האפס של קלווין איש לא בחר. זו הנקודה שבה גוף כבר מסר את כל האנרגיה שהוא יכול למסור.",
    },
    {
      en: "A scale that starts at a true zero allows ratios. 300 K is twice 150 K, and a thin gas at 300 K has twice the pressure it has at 150 K in the same vessel. To say that 20 °C is twice as hot as 10 °C means nothing: in kelvin the two are 293.15 and 283.15, less than 4% apart. This is why the laws of gases, of heat engines and of radiation are all written with [[term:temperature|temperature]] in kelvin.",
      he: "סולם שמתחיל באפס אמיתי מאפשר יחסים. ⁦300 K⁩ הם פי שניים מ־⁦150 K⁩, ולגז דליל ב־⁦300 K⁩ יש לחץ כפול מזה שיש לו ב־⁦150 K⁩ באותו מכל. לומר ש־⁦20 °C⁩ חם פי שניים מ־⁦10 °C⁩ הוא חסר משמעות: בקלווין השניים הם 293.15 ו־283.15, הבדל של פחות מ־4%. לכן החוקים של גזים, של מנועי חום ושל קרינה נכתבים כולם עם [[term:temperature|טמפרטורה]] בקלווין.",
    },
  ],
  sections: [
    {
      title: { en: "Why the zero is where it is", he: "למה האפס נמצא איפה שהוא נמצא" },
      blocks: [
        {
          en: "A gas shows the zero without going there. Keep a fixed amount of gas in a closed vessel and its pressure falls along a straight line as it cools, losing about 1/273 of its value at 0 °C for every degree. Carry the line on and it reaches zero pressure near −273 °C. [[person:guillaume-amontons|Guillaume Amontons]] drew the conclusion in 1703: the greatest possible cold is the one that leaves the air no pressure. The modern value is −273.15 °C, exactly, and the article on [[term:absolute-zero|absolute zero]] tells why it is exact and why it cannot be reached.",
          he: "גז מראה את האפס בלי להגיע אליו. החזיקו כמות קבועה של גז בכלי סגור, והלחץ שלו יורד לאורך קו ישר כשהוא מתקרר: על כל מעלה הוא מאבד בערך ⁦1/273⁩ מערכו ב־⁦0 °C⁩. המשיכו את הקו, והוא מגיע ללחץ אפס ליד ⁦−273 °C⁩. [[person:guillaume-amontons|גיום אמונטון]] הסיק את המסקנה ב־1703: הקור הגדול ביותר האפשרי הוא זה שלא משאיר לאוויר שום לחץ. הערך של היום הוא ⁦−273.15 °C⁩ בדיוק, והערך על [[term:absolute-zero|האפס המוחלט]] מספר למה הוא מדויק ולמה אי אפשר להגיע אליו.",
        },
        {
          en: "A gas also gives a way to measure on this scale. Close some gas in a rigid bulb and put the bulb where ice, water and vapour exist together, the [[term:triple-point|triple point]] of water at 273.16 K. Note the pressure. Then put the bulb in whatever is to be measured and note the pressure again. The temperature is 273.16 K times the ratio of the two pressures. The trouble is that no real gas follows the straight line perfectly, so different gases give slightly different answers.",
          he: "גז נותן גם דרך למדוד בסולם הזה. סגרו מעט גז בגולה קשיחה, והניחו את הגולה במקום שבו קרח, מים ואדים קיימים יחד, ב[[term:triple-point|נקודה המשולשת]] של המים, ⁦273.16 K⁩. רשמו את הלחץ. אחר כך הניחו את הגולה במה שרוצים למדוד, ורשמו שוב את הלחץ. הטמפרטורה היא ⁦273.16 K⁩ כפול היחס בין שני הלחצים. הקושי הוא ששום גז אמיתי אינו הולך בדיוק לפי הקו הישר, ולכן גזים שונים נותנים תשובות שונות במקצת.",
        },
        {
          scene: "GasThermometerLimitScene",
          caption: {
            en: "Four gases measure boiling water and agree only in the limit. Each line shows what a gas thermometer reads against the pressure its bulb was filled to at the triple point of water. The less gas in the bulb, the closer the readings, and all four lines meet at 373.134 K.",
            he: "ארבעה גזים מודדים מים רותחים ומסכימים רק בגבול. כל קו מראה מה קורא מד־חום גז, כנגד הלחץ שאליו מילאו את הגולה בנקודה המשולשת של המים. ככל שיש פחות גז בגולה הקריאות קרובות יותר, וכל ארבעת הקווים נפגשים ב־⁦373.134 K⁩.",
          },
        },
        {
          en: "Filled with nitrogen to 100 kPa, the instrument reads 373.41 K for boiling water, 0.27 K too high. Helium at the same filling is 0.007 K low. Halve the filling and each error halves. Follow any line down to an empty bulb and it arrives at the same point, 373.134 K. That limit no longer depends on the gas, and this is what makes it a measure of temperature and not of nitrogen.",
          he: "כשממלאים אותו בחנקן ב־⁦100 kPa⁩, המכשיר קורא ⁦373.41 K⁩ למים רותחים, ⁦0.27 K⁩ יותר מדי. הליום באותו מילוי נמוך ב־⁦0.007 K⁩. הקטינו את המילוי פי שניים, וכל שגיאה קטנה פי שניים. לכו לאורך כל אחד מהקווים עד גולה ריקה, ותגיעו לאותה נקודה, ⁦373.134 K⁩. הגבול הזה כבר אינו תלוי בגז, וזה מה שעושה אותו מידה של טמפרטורה ולא של חנקן.",
        },
      ],
    },
    {
      title: { en: "A scale that belongs to no substance", he: "סולם שאינו שייך לשום חומר" },
      blocks: [
        {
          en: "Mercury, alcohol and air thermometers disagree between their fixed points, and before 1848 there was no saying which was right. [[person:lord-kelvin|William Thomson]], later Lord Kelvin, looked for a definition that used no material at all. He found it in [[person:sadi-carnot|Sadi Carnot]]'s result that the work an ideal [[term:heat-engine|heat engine]] can deliver depends only on the two temperatures it runs between, not on what it is made of or filled with.",
          he: "מדי־חום של כספית, כוהל ואוויר אינם מסכימים בין הנקודות הקבועות שלהם, ולפני 1848 לא היה אפשר לומר מי מהם צודק. [[person:lord-kelvin|ויליאם תומסון]], לימים לורד קלווין, חיפש הגדרה שאינה משתמשת בשום חומר. הוא מצא אותה בתוצאה של [[person:sadi-carnot|סאדי קרנו]]: העבודה ש[[term:heat-engine|מנוע חום]] אידאלי יכול לספק תלויה רק בשתי הטמפרטורות שהוא פועל ביניהן, ולא במה שהוא עשוי ממנו או מלא בו.",
        },
        {
          en: "His first scale, of 1848, made every degree worth the same amount of work from such an engine. It was not the scale used today. On it the steps crowd together differently: the 1848 number is in proportion to the logarithm of the modern one, so absolute zero lies infinitely many degrees down. In a footnote Thomson worked out where the gas thermometer's zero falls, one divided by the expansion coefficient 0.00366, or −273 °C.",
          he: "בסולם הראשון שלו, מ־1848, כל מעלה הייתה שווה אותה כמות של עבודה ממנוע כזה. זה לא היה הסולם שבשימוש היום. הצעדים בו מצטופפים אחרת: המספר של 1848 גדל כמו הלוגריתם של המספר המודרני, ולכן האפס המוחלט נמצא בו אינסוף מעלות למטה. בהערת שוליים חישב תומסון היכן נופל האפס של מד־החום הגזי: אחד חלקי מקדם ההתפשטות 0.00366, כלומר ⁦−273 °C⁩.",
        },
        {
          en: "In 1854 Thomson and [[person:james-prescott-joule|James Joule]] gave a second definition. An ideal engine takes heat $Q_h$ from a hot body and gives up $Q_c$ to a cold one, and the two temperatures are defined to be in the same ratio as the two heats. This scale has its zero at the bottom, agrees with the gas thermometer in the limit of thin gas, and is the kelvin scale. An engine between 600 K and 300 K must give up at least half of its heat, so its efficiency can never pass 50%: see [[/thermodynamics/heat-engines-and-carnot|heat engines and Carnot]].",
          he: "ב־1854 נתנו תומסון ו[[person:james-prescott-joule|ג׳יימס ג׳ול]] הגדרה שנייה. מנוע אידאלי לוקח חום $Q_h$ מגוף חם ומוסר $Q_c$ לגוף קר, ושתי הטמפרטורות מוגדרות כך שהיחס ביניהן שווה ליחס בין שתי כמויות החום. האפס של הסולם הזה נמצא בתחתית, הוא מסכים עם מד־החום הגזי בגבול של גז דליל, והוא סולם קלווין. מנוע שפועל בין ⁦600 K⁩ ל־⁦300 K⁩ חייב למסור לפחות חצי מהחום שלקח, ולכן הנצילות שלו לא תוכל לעבור 50% לעולם: ראו [[/thermodynamics/heat-engines-and-carnot|מנועי חום וקרנו]].",
        },
      ],
    },
    {
      title: { en: "How the kelvin is defined today", he: "איך מוגדר הקלווין היום" },
      blocks: [
        {
          en: "A scale needs its zero and the size of its step. The zero is given by nature, so one more number is enough. In 1954 the General Conference on Weights and Measures chose it: the triple point of water is 273.16 K exactly. The odd figure kept the new unit equal to the old Celsius degree, and put ice at 273.15 K.",
          he: "סולם צריך אפס וגודל של צעד. את האפס נותן הטבע, ולכן מספיק עוד מספר אחד. ב־1954 בחרה אותו הוועידה הכללית למשקלות ולמידות: הנקודה המשולשת של המים היא ⁦273.16 K⁩ בדיוק. המספר הלא עגול שמר על היחידה החדשה שווה למעלת צלזיוס הישנה, והציב את הקרח ב־⁦273.15 K⁩.",
        },
        {
          en: "Since 20 May 2019 the number that is fixed is the [[term:boltzmann-constant|Boltzmann constant]], $k_B = 1.380649 \\times 10^{-23}$ joules per kelvin. It converts a temperature into the energy of molecular motion that goes with it, so the kelvin is now tied to the joule and to no particular substance. One kelvin corresponds to 1.380649 × 10⁻²³ J. Nothing changed for users. The triple point of water is still 273.16 K, but now as a measured value, good to about 0.0001 K.",
          he: "מאז 20 במאי 2019 המספר שנקבע הוא [[term:boltzmann-constant|קבוע בולצמן]], $k_B = 1.380649 \\times 10^{-23}$ ג׳אול לקלווין. הוא ממיר טמפרטורה לאנרגיה של תנועת המולקולות שמתאימה לה, ולכן הקלווין קשור עכשיו לג׳אול ולא לשום חומר מסוים. קלווין אחד מתאים ל־⁦1.380649 × 10⁻²³ J⁩. למשתמשים לא השתנה דבר. הנקודה המשולשת של המים היא עדיין ⁦273.16 K⁩, אבל עכשיו זה ערך מדוד, בדיוק של ⁦0.0001 K⁩ בערך.",
        },
        {
          en: "Gas thermometers are too slow for daily work. Laboratories calibrate against the International Temperature Scale of 1990, a list of melting, freezing and triple points with agreed kelvin values, and platinum resistance [[term:thermometer|thermometers]] to fill the gaps between them.",
          he: "מדי־חום גז איטיים מדי לעבודה יומיומית. מעבדות מכיילות לפי סולם הטמפרטורה הבין־לאומי של 1990: רשימה של נקודות התכה, קיפאון ונקודות משולשות עם ערכים מוסכמים בקלווין, ו[[term:thermometer|מדי־חום]] של התנגדות פלטינה שממלאים את הרווחים ביניהן.",
        },
      ],
    },
    {
      title: { en: "Writing and using kelvins", he: "איך כותבים קלווין ואיך משתמשים בו" },
      blocks: [
        {
          en: "The unit is written kelvin, with a small k, and its symbol is a capital K with no degree sign: 300 K, not 300 °K. Until 1967 it was the \"degree Kelvin\". A difference of temperature is the same number in kelvin and in degrees Celsius, so a rise of 5 °C is a rise of 5 K.",
          he: "באנגלית שם היחידה הוא kelvin, עם k קטנה, והסימן שלה הוא K גדולה בלי סימן של מעלה: ⁦300 K⁩, לא ⁦300 °K⁩. עד 1967 היא נקראה ״מעלת קלווין״. הפרש טמפרטורות הוא אותו מספר בקלווין ובמעלות צלזיוס, ולכן עלייה של ⁦5 °C⁩ היא עלייה של ⁦5 K⁩.",
        },
        {
          en: "Kelvins also turn up far from the laboratory. A lamp sold as 2700 K gives light of the colour a glowing body has at that temperature. Light of a low colour temperature, below about 4000 K, looks reddish; above about 7500 K it looks bluish. Engineers in the United States sometimes use the Rankine scale, proposed by William Rankine in 1859. It also starts at absolute zero but counts in Fahrenheit degrees, so ice melts at 491.67 °R.",
          he: "קלווינים מופיעים גם הרחק מהמעבדה. נורה שנמכרת כ־⁦2700 K⁩ נותנת אור בצבע שיש לגוף לוהט בטמפרטורה הזאת. אור בטמפרטורת צבע נמוכה, מתחת ל־⁦4000 K⁩ בערך, נראה אדמדם; מעל ⁦7500 K⁩ בערך הוא נראה כחלחל. מהנדסים בארצות הברית משתמשים לפעמים בסולם רנקין, שהציע ויליאם רנקין ב־1859. גם הוא מתחיל באפס המוחלט, אבל סופר במעלות פרנהייט, ולכן קרח נמס ב־⁦491.67 °R⁩.",
        },
        {
          en: "The story of thermometers and scales is told on the topic page [[/thermodynamics/what-is-temperature|What is temperature?]].",
          he: "הסיפור של מדי־החום והסולמות נמצא בעמוד הנושא [[/thermodynamics/what-is-temperature|מהי טמפרטורה?]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T_{\\mathrm{K}} = T_{\\mathrm{C}} + 273.15, \\qquad T_{\\mathrm{K}} = \\tfrac{5}{9}\\,\\bigl(T_{\\mathrm{F}} + 459.67\\bigr)",
      text: {
        en: "From degrees Celsius and from degrees Fahrenheit to kelvin. Both are exact by definition.",
        he: "ממעלות צלזיוס וממעלות פרנהייט לקלווין. שתי ההמרות מדויקות לפי ההגדרה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "T = 273.16\\ \\text{K} \\times \\lim_{P_{\\text{fill}} \\to 0} \\frac{P}{P_{\\text{fill}}}",
      text: {
        en: "The rule of the constant-volume gas thermometer. P_fill is the pressure in the bulb at the triple point of water and P its pressure at the temperature being measured. Taking the limit of an ever thinner filling removes the differences between gases.",
        he: "הכלל של מד־חום גז בנפח קבוע. P_fill הוא הלחץ בגולה בנקודה המשולשת של המים, ו־P הוא הלחץ בה בטמפרטורה שמודדים. הגבול של מילוי דליל יותר ויותר מסלק את ההבדלים בין הגזים.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\frac{T_c}{T_h} = \\frac{Q_c}{Q_h}",
      text: {
        en: "The definition of 1854. An ideal heat engine takes heat Q_h at temperature T_h and gives up Q_c at T_c. The ratio of the heats defines the ratio of the temperatures, whatever the engine is made of.",
        he: "ההגדרה של 1854. מנוע חום אידאלי לוקח חום Q_h בטמפרטורה T_h ומוסר Q_c ב־T_c. היחס בין כמויות החום מגדיר את היחס בין הטמפרטורות, יהיה המנוע עשוי ממה שיהיה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "t_{1848} = 100\\,\\frac{\\ln\\,(T / 273\\ \\text{K})}{\\ln\\,(373 / 273)}",
      text: {
        en: "Thomson's first scale of 1848 in terms of the modern kelvin temperature T. It reads 0 at melting ice and 100 at boiling water, and falls without limit as T goes to zero.",
        he: "הסולם הראשון של תומסון, מ־1848, לפי הטמפרטורה המודרנית T בקלווין. הוא מראה 0 בקרח נמס ו־100 במים רותחים, ויורד בלי גבול כש־T שואף לאפס.",
      },
    },
    {
      tex: "E = k_B\\,T, \\qquad k_B = 1.380649 \\times 10^{-23}\\ \\text{J/K}",
      text: {
        en: "The link between temperature and energy that defines the kelvin since 2019. The value of k_B is exact. At 300 K, k_B T is 4.14 × 10⁻²¹ J.",
        he: "הקשר בין טמפרטורה לאנרגיה שמגדיר את הקלווין מאז 2019. הערך של k_B מדויק. ב־⁦300 K⁩, ‏k_B T הוא ⁦4.14 × 10⁻²¹ J⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
  ],
  table: {
    title: { en: "Converting to and from kelvin", he: "המרה אל קלווין וממנו" },
    intro: {
      en: "All four conversions are exact. The last row is not a temperature scale but the energy that goes with a temperature, which physicists often quote in electronvolts.",
      he: "כל ארבע ההמרות מדויקות. השורה האחרונה אינה סולם טמפרטורה אלא האנרגיה שמתאימה לטמפרטורה, ופיזיקאים מציינים אותה לעתים קרובות באלקטרון־וולט.",
    },
    header: [
      { en: "Scale", he: "סולם" },
      { en: "To kelvin", he: "אל קלווין" },
      { en: "From kelvin", he: "מקלווין" },
      { en: "Example", he: "דוגמה" },
    ],
    rows: [
      [{ en: "Celsius", he: "צלזיוס" }, "K = °C + 273.15", "°C = K − 273.15", "20 °C = 293.15 K"],
      [{ en: "Fahrenheit", he: "פרנהייט" }, "K = (°F + 459.67) × 5/9", "°F = K × 9/5 − 459.67", "68 °F = 293.15 K"],
      [{ en: "Rankine", he: "רנקין" }, "K = °R × 5/9", "°R = K × 9/5", "527.67 °R = 293.15 K"],
      [
        { en: "Energy per particle, k_B T", he: "אנרגיה לחלקיק, k_B T" },
        "K = J ÷ 1.380649 × 10⁻²³",
        "J = K × 1.380649 × 10⁻²³",
        "300 K = 4.14 × 10⁻²¹ J = 0.0259 eV",
      ],
    ],
  },
  timeline: [
    {
      year: "1703",
      title: { en: "The air's pressure points to a zero", he: "לחץ האוויר מצביע על אפס" },
      text: {
        en: "[[person:guillaume-amontons|Guillaume Amontons]] argues that the greatest cold is the one at which trapped air would have no pressure left.",
        he: "[[person:guillaume-amontons|גיום אמונטון]] טוען שהקור הגדול ביותר הוא זה שבו לא יישאר לאוויר כלוא שום לחץ.",
      },
    },
    {
      year: "1802",
      title: { en: "All gases expand alike", he: "כל הגזים מתפשטים באותה מידה" },
      text: {
        en: "[[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] shows that different gases swell by the same fraction per degree, crediting earlier unpublished work by [[person:jacques-charles|Jacques Charles]]. One zero fits them all.",
        he: "[[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] מראה שגזים שונים תופחים באותו חלק לכל מעלה, ומזכיר עבודה קודמת של [[person:jacques-charles|ז׳אק שארל]] שלא פורסמה. אפס אחד מתאים לכולם.",
      },
    },
    {
      year: "1848",
      title: { en: "An absolute scale", he: "סולם מוחלט" },
      text: {
        en: "[[person:lord-kelvin|William Thomson]] publishes \"On an Absolute Thermometric Scale\", defining temperature by the work of an ideal engine. A footnote puts the gas thermometer's zero at −273 °C.",
        he: "[[person:lord-kelvin|ויליאם תומסון]] מפרסם את ״על סולם תרמומטרי מוחלט״ ומגדיר בו טמפרטורה לפי העבודה של מנוע אידאלי. הערת שוליים מציבה את האפס של מד־החום הגזי ב־⁦−273 °C⁩.",
      },
    },
    {
      year: "1854",
      title: { en: "The scale in use today", he: "הסולם שבשימוש היום" },
      text: {
        en: "Thomson and [[person:james-prescott-joule|James Joule]] give a second definition that agrees with the gas thermometer and has its zero at the bottom.",
        he: "תומסון ו[[person:james-prescott-joule|ג׳יימס ג׳ול]] נותנים הגדרה שנייה, שמסכימה עם מד־החום הגזי והאפס שלה נמצא בתחתית.",
      },
    },
    {
      year: "1892",
      title: { en: "Thomson becomes Kelvin", he: "תומסון נעשה קלווין" },
      text: {
        en: "Thomson is made Baron Kelvin. The title comes from the River Kelvin, which flows past the University of Glasgow where he worked.",
        he: "תומסון מקבל את התואר ברון קלווין. השם בא מנהר קלווין, שזורם ליד אוניברסיטת גלזגו, שבה עבד.",
      },
    },
    {
      year: "1954",
      title: { en: "273.16 by agreement", he: "273.16 לפי הסכם" },
      text: {
        en: "The General Conference on Weights and Measures fixes the triple point of water at exactly 273.16 degrees Kelvin.",
        he: "הוועידה הכללית למשקלות ולמידות קובעת את הנקודה המשולשת של המים ב־273.16 מעלות קלווין בדיוק.",
      },
    },
    {
      year: "1967",
      title: { en: "The degree is dropped", he: "המעלה נעלמת" },
      text: {
        en: "The unit is renamed from \"degree Kelvin\", °K, to \"kelvin\", K.",
        he: "שם היחידה משתנה מ״מעלת קלווין״, ⁦°K⁩, ל״קלווין״, K.",
      },
    },
    {
      year: "2019",
      title: { en: "Defined by the Boltzmann constant", he: "מוגדר לפי קבוע בולצמן" },
      text: {
        en: "From 20 May the kelvin is set by an exact value of the Boltzmann constant and no longer by water.",
        he: "החל ב־20 במאי נקבע הקלווין לפי ערך מדויק של קבוע בולצמן, וכבר לא לפי המים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How do you convert Celsius to kelvin?", he: "איך ממירים צלזיוס לקלווין?" },
      answer: {
        en: "Add 273.15. So 0 °C is 273.15 K, 25 °C is 298.15 K and 100 °C is 373.15 K. To go back, subtract 273.15.",
        he: "הוסיפו 273.15. לכן ⁦0 °C⁩ הם ⁦273.15 K⁩, ⁦25 °C⁩ הם ⁦298.15 K⁩ ו־⁦100 °C⁩ הם ⁦373.15 K⁩. כדי לחזור, החסירו 273.15.",
      },
    },
    {
      question: { en: "Why does kelvin have no degree sign?", he: "מדוע לקלווין אין סימן של מעלה?" },
      answer: {
        en: "Since 1967 the kelvin is a unit like the metre or the second, and not a mark on someone's thermometer. Celsius and Fahrenheit temperatures are positions on a scale with a chosen zero, so they keep the word degree.",
        he: "מאז 1967 הקלווין הוא יחידה כמו המטר או השנייה, ולא סימן על מד־חום של מישהו. טמפרטורות בצלזיוס ובפרנהייט הן מקומות בסולם שהאפס שלו נבחר, ולכן נשארה בהן המילה מעלה.",
      },
    },
    {
      question: { en: "Can a temperature in kelvin be negative?", he: "האם טמפרטורה בקלווין יכולה להיות שלילית?" },
      answer: {
        en: "Not for ordinary matter: nothing is colder than 0 K. Physicists do assign negative kelvin temperatures to a few special systems whose energy has an upper limit, but such a system is hotter than any positive temperature, not colder than zero.",
        he: "בחומר רגיל לא: שום דבר אינו קר מ־⁦0 K⁩. פיזיקאים כן מייחסים טמפרטורות שליליות בקלווין לכמה מערכות מיוחדות, שלאנרגיה שלהן יש גבול עליון. אבל מערכת כזאת חמה יותר מכל טמפרטורה חיובית, ולא קרה יותר מאפס.",
      },
    },
    {
      question: { en: "Why is it 273.15 and not a round number?", he: "מדוע 273.15 ולא מספר עגול?" },
      answer: {
        en: "Because the kelvin was made the same size as the Celsius degree, which already existed. With that step, measurements put absolute zero about 273.15 steps below melting ice, and in 1954 the figure was made exact by definition.",
        he: "מפני שהקלווין נעשה באותו גודל כמו מעלת צלזיוס, שכבר הייתה קיימת. בצעד כזה הציבו המדידות את האפס המוחלט בערך 273.15 צעדים מתחת לקרח נמס, וב־1954 נעשה המספר מדויק לפי ההגדרה.",
      },
    },
    {
      question: { en: "Who was Kelvin?", he: "מי היה קלווין?" },
      answer: {
        en: "[[person:lord-kelvin|William Thomson]] (1824–1907), professor at Glasgow, who proposed an absolute temperature scale in 1848. He became Lord Kelvin in 1892, and the unit was named after him.",
        he: "[[person:lord-kelvin|ויליאם תומסון]] (1824–1907), פרופסור בגלזגו, שהציע סולם טמפרטורה מוחלט ב־1848. הוא נעשה לורד קלווין ב־1892, והיחידה נקראה על שמו.",
      },
    },
  ],
  related: [
    "absolute-zero",
    "temperature",
    "thermometer",
    "triple-point",
    "boltzmann-constant",
    "ideal-gas-law",
    "charles-law",
    "carnot-efficiency",
    "heat-engine",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Kelvin",
      label: { en: "The kelvin: the scales of 1848 and 1854, the changes of 1954, 1967 and 2019", he: "הקלווין: הסולמות של 1848 ו־1854, השינויים של 1954, 1967 ו־2019" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bipm.org/en/si-base-units/kelvin",
      label: { en: "The definition of the kelvin", he: "ההגדרה של הקלווין" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/13-1967/resolution-3",
      label: { en: "The decision of 1967: the name kelvin and the symbol K", he: "ההחלטה של 1967: השם קלווין והסימן K" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/10-1954/resolution-3",
      label: { en: "The decision of 1954: 273.16 degrees for the triple point", he: "ההחלטה של 1954: 273.16 מעלות לנקודה המשולשת" },
      publisher: "BIPM",
    },
    {
      url: "https://zapatopi.net/kelvin/papers/on_an_absolute_thermometric_scale.html",
      label: { en: "William Thomson, On an Absolute Thermometric Scale (1848)", he: "ויליאם תומסון, ״על סולם תרמומטרי מוחלט״ (1848)" },
      publisher: "zapatopi.net",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Densities of helium, hydrogen, nitrogen and oxygen, used for the gas thermometer figure", he: "צפיפויות של הליום, מימן, חנקן וחמצן, ששימשו לאיור של מד־חום הגז" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Celsius",
      label: { en: "The Celsius scale and the boiling point of water on the modern scale", he: "סולם צלזיוס ונקודת הרתיחה של המים בסולם של היום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/International_Temperature_Scale_of_1990",
      label: { en: "The International Temperature Scale of 1990", he: "סולם הטמפרטורה הבין־לאומי של 1990" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rankine_scale",
      label: { en: "The Rankine scale", he: "סולם רנקין" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lord_Kelvin",
      label: { en: "William Thomson, Lord Kelvin, and the origin of his title", he: "ויליאם תומסון, לורד קלווין, ומקור התואר שלו" },
      publisher: "Wikipedia",
    },
  ],
};
