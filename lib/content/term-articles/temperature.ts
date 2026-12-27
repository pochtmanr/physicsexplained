import type { TermArticle } from "./types";

export const temperature: TermArticle = {
  seo: {
    title: {
      en: "Temperature in Physics: Meaning, Units and Typical Values",
      he: "טמפרטורה בפיזיקה: משמעות, יחידות וערכים אופייניים",
    },
    description: {
      en: "Temperature tells which way heat will flow: from the hotter body to the colder. What it measures inside matter, its units, and how it differs from heat.",
      he: "הטמפרטורה אומרת לאיזה כיוון יזרום חום: מהגוף החם אל הקר. מה היא מודדת בתוך החומר, מהן היחידות שלה, ובמה היא שונה מחום.",
    },
  },
  definition: [
    {
      en: "Temperature is the quantity that tells how hot or cold a body is, and so which way heat will flow. Put two bodies in contact and [[term:heat|heat]] passes from the one at the higher temperature to the one at the lower, until the two temperatures are equal. Its unit in science is the kelvin (K); everyday life uses degrees Celsius (°C) or Fahrenheit (°F).",
      he: "טמפרטורה היא הגודל שאומר כמה גוף חם או קר, ולכן גם לאיזה כיוון יזרום חום. הצמידו שני גופים, ו[[term:heat|חום]] עובר מהגוף שהטמפרטורה שלו גבוהה יותר אל הגוף שהטמפרטורה שלו נמוכה יותר, עד ששתי הטמפרטורות שוות. היחידה שלה במדע היא הקלווין (K); בחיי היום־יום משתמשים במעלות צלזיוס (⁦°C⁩) או פרנהייט (⁦°F⁩).",
    },
    {
      en: "Temperature is not an amount of anything. Pour two cups of water at 40 °C together and you have twice the water and twice the energy, still at 40 °C. Quantities of this kind are called *intensive*. A [[term:thermometer|thermometer]] can read the temperature of a lake from one spoonful of it.",
      he: "טמפרטורה אינה כמות של משהו. שפכו יחד שתי כוסות מים ב־⁦40 °C⁩, ויש לכם פי שניים מים ופי שניים אנרגיה, ועדיין ⁦40 °C⁩. גדלים מהסוג הזה נקראים *אינטנסיביים*. [[term:thermometer|מד־חום]] יכול לקרוא את הטמפרטורה של אגם מכפית אחת של מימיו.",
    },
    {
      scene: "TemperatureScalesScene",
      caption: {
        en: "One temperature on three scales. The kelvin, Celsius and Fahrenheit axes are lined up so that the same temperature lies on one vertical line. All three end at absolute zero.",
        he: "טמפרטורה אחת בשלושה סולמות. הצירים של קלווין, צלזיוס ופרנהייט מיושרים כך שאותה טמפרטורה נמצאת על קו אנכי אחד. שלושתם נגמרים באפס המוחלט.",
      },
    },
    {
      en: "The three scales give the same temperature different numbers, as a length can be given in metres or in feet. Celsius and kelvin share the size of the degree and differ by a shift of 273.15. A Fahrenheit degree is 5/9 of that size, and its zero is elsewhere again. At −40 the Celsius and Fahrenheit numbers happen to agree.",
      he: "שלושת הסולמות נותנים לאותה טמפרטורה מספרים שונים, כמו שאפשר לומר אורך במטרים או ברגל. לצלזיוס ולקלווין יש מעלה באותו גודל, וההבדל ביניהם הוא הזזה של 273.15. מעלת פרנהייט היא ⁦5/9⁩ מהגודל הזה, והאפס שלה נמצא במקום אחר לגמרי. ב־⁦−40⁩ המספרים של צלזיוס ושל פרנהייט במקרה מסכימים.",
    },
    {
      en: "Of the three, only the [[term:kelvin-scale|kelvin scale]] starts where temperature itself starts, at [[term:absolute-zero|absolute zero]]. That makes ratios meaningful: 300 K is twice 150 K, and a thin gas at 300 K presses twice as hard on its vessel as at 150 K. Nothing of the kind holds for 20 °C and 10 °C. This is why formulas in physics take temperature in kelvin.",
      he: "מבין השלושה, רק [[term:kelvin-scale|סולם קלווין]] מתחיל במקום שבו הטמפרטורה עצמה מתחילה, ב[[term:absolute-zero|אפס המוחלט]]. זה נותן משמעות ליחסים: ⁦300 K⁩ הם פי שניים מ־⁦150 K⁩, וגז דליל ב־⁦300 K⁩ לוחץ על המכל שלו פי שניים מאשר ב־⁦150 K⁩. שום דבר כזה אינו נכון לגבי ⁦20 °C⁩ ו־⁦10 °C⁩. לכן נוסחאות בפיזיקה מקבלות טמפרטורה בקלווין.",
    },
  ],
  sections: [
    {
      title: { en: "What temperature measures inside matter", he: "מה הטמפרטורה מודדת בתוך החומר" },
      blocks: [
        {
          en: "In a gas the answer is simple. The molecules fly about and collide, and the temperature in kelvin is in proportion to the average [[term:kinetic-energy|kinetic energy]] of that flight. At 300 K, a warm room, the average is 6.21 × 10⁻²¹ joules per molecule, whatever the gas. Heavy molecules have this energy at a lower speed, light ones at a higher.",
          he: "בגז התשובה פשוטה. המולקולות עפות ומתנגשות, והטמפרטורה בקלווין פרופורציונית ל[[term:kinetic-energy|אנרגיה הקינטית]] הממוצעת של התעופה הזאת. ב־⁦300 K⁩, חדר חמים, הממוצע הוא ⁦6.21 × 10⁻²¹⁩ ג׳אול למולקולה, יהיה הגז אשר יהיה. למולקולות כבדות יש האנרגיה הזאת במהירות נמוכה יותר, ולקלות במהירות גבוהה יותר.",
        },
        {
          en: "An average hides a wide spread. At any moment some molecules are nearly at rest and a few move at several times the typical speed, and collisions keep trading speeds between them. What stays fixed at a given temperature is the shape of the spread, the [[term:maxwell-boltzmann-distribution|Maxwell–Boltzmann distribution]].",
          he: "ממוצע מסתיר פיזור רחב. בכל רגע יש מולקולות שכמעט עומדות במקום ומולקולות מעטות שנעות במהירות גדולה פי כמה מהאופיינית, וההתנגשויות מחליפות ביניהן מהירויות בלי הפסקה. מה שנשאר קבוע בטמפרטורה נתונה הוא צורת הפיזור, [[term:maxwell-boltzmann-distribution|התפלגות מקסוול–בולצמן]].",
        },
        {
          scene: "MaxwellBoltzmannScene",
          caption: {
            en: "The speeds of gas molecules at one temperature. The curve shows what share of the molecules moves near each speed; the dashed lines mark the most probable, mean and root-mean-square speeds. Heating shifts the curve to higher speeds and flattens it.",
            he: "המהירויות של מולקולות גז בטמפרטורה אחת. העקומה מראה איזה חלק מהמולקולות נע בקרבת כל מהירות; הקווים המקווקווים מסמנים את המהירות הסבירה ביותר, את הממוצעת ואת מהירות rms. חימום מזיז את העקומה למהירויות גבוהות יותר ומשטח אותה.",
          },
        },
        {
          en: "For nitrogen at 300 K the most probable speed is 422 m/s and the [[term:rms-speed|root-mean-square speed]] 517 m/s, faster than sound. Doubling the temperature to 600 K doubles the average energy, but the speeds rise only by the square root of two, to 597 m/s and 731 m/s.",
          he: "בחנקן ב־⁦300 K⁩ המהירות הסבירה ביותר היא ⁦422 m/s⁩ ו[[term:rms-speed|מהירות rms]] היא ⁦517 m/s⁩, מהר יותר מהקול. הכפלת הטמפרטורה ל־⁦600 K⁩ מכפילה את האנרגיה הממוצעת, אבל המהירויות עולות רק פי שורש שניים, ל־⁦597 m/s⁩ ול־⁦731 m/s⁩.",
        },
        {
          en: "\"Temperature is the average kinetic energy of the molecules\" is therefore a good first picture, and it is exact for the flight of molecules in an ordinary gas. It is not the definition. In a cold solid, quantum physics freezes much of the motion, and the energy per atom falls well below what the rule predicts. Radiation in an empty oven has a temperature and no molecules at all.",
          he: "לכן ״טמפרטורה היא האנרגיה הקינטית הממוצעת של המולקולות״ היא תמונה ראשונה טובה, והיא מדויקת לגבי התעופה של מולקולות בגז רגיל. היא אינה ההגדרה. במוצק קר פיזיקת הקוונטים מקפיאה חלק גדול מהתנועה, והאנרגיה לאטום יורדת הרבה מתחת למה שהכלל חוזה. לקרינה בתנור ריק יש טמפרטורה, ואין בה מולקולות כלל.",
        },
        { heading: { en: "The definition that always holds", he: "ההגדרה שתקפה תמיד" } },
        {
          en: "The general definition uses [[term:entropy|entropy]], a measure of the number of ways a system's energy can be arranged among its parts. Give a system one more joule and its entropy goes up. Temperature measures by how little: a cold body gains much entropy per joule, a hot one gains little. Heat flows from hot to cold because that move raises the total entropy, and it stops when both bodies gain the same entropy per joule, which is the same as saying their temperatures are equal. The page on [[/thermodynamics/microstates-and-macrostates|microstates and macrostates]] builds this up from counting.",
          he: "ההגדרה הכללית משתמשת ב[[term:entropy|אנטרופיה]], מידה למספר הדרכים שבהן אפשר לחלק את האנרגיה של מערכת בין חלקיה. תנו למערכת עוד ג׳אול אחד, והאנטרופיה שלה עולה. הטמפרטורה מודדת עד כמה העלייה קטנה: גוף קר מרוויח הרבה אנטרופיה לכל ג׳אול, וגוף חם מרוויח מעט. חום זורם מחם לקר מפני שהמעבר הזה מעלה את האנטרופיה הכוללת, והוא נפסק כששני הגופים מרוויחים אותה אנטרופיה לכל ג׳אול, כלומר כשהטמפרטורות שלהם שוות. העמוד על [[/thermodynamics/microstates-and-macrostates|מיקרו־מצבים ומאקרו־מצבים]] בונה את זה מספירה.",
        },
      ],
    },
    {
      title: { en: "Temperature is not heat", he: "טמפרטורה אינה חום" },
      blocks: [
        {
          en: "A steel spark of one milligram glowing at 1200 °C is far hotter than a bath of 150 kg of water at 40 °C. Cooling to the 35 °C of skin, the spark gives up about half a joule and the bath about three million. Temperature tells which way the energy will go; it does not tell how much there is to give. That depends also on the size of the body and on its [[term:specific-heat-capacity|specific heat capacity]].",
          he: "ניצוץ פלדה של מיליגרם אחד, לוהט ב־⁦1200 °C⁩, חם בהרבה מאמבט של ⁦150 kg⁩ מים ב־⁦40 °C⁩. כשהם מתקררים ל־⁦35 °C⁩ של העור, הניצוץ מוסר בערך חצי ג׳אול והאמבט כשלושה מיליון. הטמפרטורה אומרת לאיזה כיוון תלך האנרגיה; היא אינה אומרת כמה יש לתת. זה תלוי גם בגודל הגוף וב[[term:specific-heat-capacity|חום הסגולי]] שלו.",
        },
        {
          en: "The words are kept apart in physics. A body does not contain heat. It contains [[term:internal-energy|internal energy]], and *heat* is the name for energy on its way from one body to another because their temperatures differ. Temperature is the property that decides the direction.",
          he: "בפיזיקה מקפידים להפריד בין המילים. גוף אינו מכיל חום. יש בו [[term:internal-energy|אנרגיה פנימית]], ו*חום* הוא השם של אנרגיה בדרכה מגוף אחד לאחר בגלל הפרש הטמפרטורות ביניהם. הטמפרטורה היא התכונה שקובעת את הכיוון.",
        },
        {
          en: "Skin is a poor judge of temperature for a related reason. On a cold morning a steel railing feels much colder than a wooden bench that has stood beside it all night, although the two are at the same temperature. Skin senses how fast it is losing heat, and steel carries heat away faster, by [[term:thermal-conduction|conduction]].",
          he: "מסיבה דומה העור הוא שופט גרוע של טמפרטורה. בבוקר קר מעקה פלדה מרגיש קר בהרבה מספסל עץ שעמד לידו כל הלילה, אף ששניהם באותה טמפרטורה. העור חש באיזה קצב הוא מאבד חום, והפלדה מסלקת חום מהר יותר, ב[[term:thermal-conduction|הולכה]].",
        },
      ],
    },
    {
      title: { en: "When a temperature exists", he: "מתי בכלל יש טמפרטורה" },
      blocks: [
        {
          en: "A temperature belongs to a body that has settled down, so that its parts are in [[term:thermal-equilibrium|thermal equilibrium]] with each other. A cup of tea has one. A single molecule does not: it has a speed, and temperature is a property of the crowd. A body that is hot at one end and cold at the other has no single temperature either, though each small region of it does, and that is how one speaks of the temperature at a point in a flame or in the air.",
          he: "טמפרטורה שייכת לגוף שהתייצב, כך שחלקיו נמצאים ב[[term:thermal-equilibrium|שיווי משקל תרמי]] זה עם זה. לכוס תה יש טמפרטורה. למולקולה אחת אין: יש לה מהירות, והטמפרטורה היא תכונה של ההמון. גם לגוף שקצה אחד שלו חם והאחר קר אין טמפרטורה אחת, אבל לכל אזור קטן בו יש, וכך אפשר לדבר על הטמפרטורה בנקודה בתוך להבה או באוויר.",
        },
        {
          en: "That a number can be attached to a body at all rests on the [[term:zeroth-law-of-thermodynamics|zeroth law of thermodynamics]]: two bodies that are each in equilibrium with a third are in equilibrium with each other. The third body can then be a thermometer, and its reading is a label that all bodies in mutual equilibrium share.",
          he: "העובדה שאפשר בכלל להצמיד לגוף מספר נשענת על [[term:zeroth-law-of-thermodynamics|החוק האפס של התרמודינמיקה]]: שני גופים שכל אחד מהם נמצא בשיווי משקל עם גוף שלישי נמצאים בשיווי משקל זה עם זה. הגוף השלישי יכול אז להיות מד־חום, והקריאה שלו היא תווית משותפת לכל הגופים שנמצאים בשיווי משקל הדדי.",
        },
        {
          en: "Temperature has a lowest value, absolute zero, at which a body holds the least energy it can. No highest value is known: the core of the Sun is at about 15.7 million kelvin, and collisions of nuclei in accelerators have gone far beyond that for an instant.",
          he: "לטמפרטורה יש ערך נמוך ביותר, האפס המוחלט, שבו יש לגוף האנרגיה הקטנה ביותר האפשרית לו. ערך גבוה ביותר אינו ידוע: ליבת השמש נמצאת ב־15.7 מיליון קלווין בערך, והתנגשויות של גרעינים במאיצים הגיעו לרגע הרבה מעבר לכך.",
        },
        {
          en: "The topic page [[/thermodynamics/what-is-temperature|What is temperature?]] tells how the idea was built, from the first thermoscope to the kelvin, and derives the formulas.",
          he: "עמוד הנושא [[/thermodynamics/what-is-temperature|מהי טמפרטורה?]] מספר איך נבנה הרעיון, מהתרמוסקופ הראשון ועד הקלווין, וגוזר את הנוסחאות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T_{\\mathrm{K}} = T_{\\mathrm{C}} + 273.15, \\qquad T_{\\mathrm{F}} = \\tfrac{9}{5}\\,T_{\\mathrm{C}} + 32",
      text: {
        en: "From degrees Celsius to kelvin and to degrees Fahrenheit. Both are exact. Setting T_F equal to T_C gives −40, where the two scales show the same number.",
        he: "ממעלות צלזיוס לקלווין ולמעלות פרנהייט. שתי ההמרות מדויקות. אם מציבים T_F שווה ל־T_C מקבלים ⁦−40⁩, ושם שני הסולמות מראים אותו מספר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "\\overline{E}_{\\text{kin}} = \\tfrac{3}{2}\\,k_B\\,T",
      text: {
        en: "Average kinetic energy of flight of one molecule in a gas at temperature T, in kelvin. k_B is the Boltzmann constant, 1.380649 × 10⁻²³ J/K. At 300 K it gives 6.21 × 10⁻²¹ J.",
        he: "האנרגיה הקינטית הממוצעת של התעופה של מולקולה אחת בגז בטמפרטורה T, בקלווין. k_B הוא קבוע בולצמן, ⁦1.380649 × 10⁻²³ J/K⁩. ב־⁦300 K⁩ התוצאה היא ⁦6.21 × 10⁻²¹ J⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    },
    {
      tex: "v_{\\text{rms}} = \\sqrt{\\frac{3\\,k_B\\,T}{m}}",
      text: {
        en: "The root-mean-square speed of molecules of mass m. For nitrogen at 300 K it is 517 m/s; for hydrogen, 14 times lighter, about 1930 m/s.",
        he: "מהירות rms של מולקולות במסה m. בחנקן ב־⁦300 K⁩ היא ⁦517 m/s⁩; במימן, שקל פי 14, בערך ⁦1930 m/s⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    },
    {
      tex: "P\\,V = N\\,k_B\\,T",
      text: {
        en: "The ideal gas law: N molecules in a volume V press on the walls with a pressure P in proportion to the kelvin temperature. A gas thermometer reads temperature this way.",
        he: "חוק הגז האידאלי: N מולקולות בנפח V לוחצות על הדפנות בלחץ P שפרופורציוני לטמפרטורה בקלווין. כך קורא מד־חום גז את הטמפרטורה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\frac{1}{T} = \\frac{\\partial S}{\\partial U}",
      text: {
        en: "The general definition. S is the entropy of a system and U its internal energy, with volume and amount of matter held fixed. One over the temperature is the entropy gained per joule added.",
        he: "ההגדרה הכללית. S היא האנטרופיה של המערכת ו־U האנרגיה הפנימית שלה, כשהנפח וכמות החומר קבועים. אחד חלקי הטמפרטורה הוא האנטרופיה שמתווספת לכל ג׳אול.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
    },
  ],
  table: {
    title: { en: "Temperatures worth knowing, in K, °C and °F", he: "טמפרטורות שכדאי להכיר, ב־K, ב־⁦°C⁩ וב־⁦°F⁩" },
    intro: {
      en: "Boiling and melting points are for normal atmospheric pressure. Water boils a shade under 100 °C on the modern scale, because the kelvin is no longer defined by that point.",
      he: "נקודות הרתיחה וההתכה הן בלחץ אטמוספרי רגיל. בסולם של היום המים רותחים מעט מתחת ל־⁦100 °C⁩, מפני שהקלווין כבר אינו מוגדר לפי הנקודה הזאת.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Kelvin", he: "קלווין" },
      { en: "Celsius", he: "צלזיוס" },
      { en: "Fahrenheit", he: "פרנהייט" },
    ],
    rows: [
      [{ en: "Absolute zero", he: "האפס המוחלט" }, "0 K", "−273.15 °C", "−459.67 °F"],
      [{ en: "Cosmic microwave background", he: "קרינת הרקע הקוסמית" }, "2.725 K", "−270.42 °C", "−454.76 °F"],
      [{ en: "Helium boils", he: "הליום רותח" }, "4.22 K", "−268.93 °C", "−452.07 °F"],
      [{ en: "Nitrogen boils", he: "חנקן רותח" }, "77.36 K", "−195.8 °C", "−320.4 °F"],
      [{ en: "Coldest air at ground level, Vostok, 1983", he: "האוויר הקר ביותר בגובה הקרקע, ווסטוק, 1983" }, "184.0 K", "−89.2 °C", "−128.6 °F"],
      [{ en: "Celsius and Fahrenheit show the same number", he: "צלזיוס ופרנהייט מראים אותו מספר" }, "233.15 K", "−40 °C", "−40 °F"],
      [{ en: "Ice melts", he: "קרח נמס" }, "273.15 K", "0 °C", "32 °F"],
      [{ en: "A comfortable room", he: "חדר נעים" }, "293.15 K", "20 °C", "68 °F"],
      [{ en: "Human body, as usually quoted", he: "גוף האדם, הערך המקובל" }, "310.15 K", "37 °C", "98.6 °F"],
      [{ en: "Hottest air at ground level, Death Valley, 1913", he: "האוויר החם ביותר בגובה הקרקע, עמק המוות, 1913" }, "329.85 K", "56.7 °C", "134.1 °F"],
      [{ en: "Water boils", he: "מים רותחים" }, "373.13 K", "99.98 °C", "211.97 °F"],
      [{ en: "Iron melts", he: "ברזל ניתך" }, "1811 K", "1538 °C", "2800 °F"],
      [{ en: "Tungsten melts", he: "טונגסטן ניתך" }, "3695 K", "3422 °C", "6192 °F"],
      [{ en: "Surface of the Sun", he: "פני השמש" }, "5772 K", "5499 °C", "9930 °F"],
      [
        { en: "Core of the Sun", he: "ליבת השמש" },
        { en: "About 15.7 million K", he: "בערך 15.7 מיליון K" },
        { en: "About 15.7 million °C", he: "בערך 15.7 מיליון ⁦°C⁩" },
        { en: "About 28 million °F", he: "בערך 28 מיליון ⁦°F⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1612",
      title: { en: "Hot and cold become a length", he: "חם וקר נעשים אורך" },
      text: {
        en: "Santorio Santorio describes the air thermoscope: a column of water that moves as the air above it warms or cools.",
        he: "סנטוריו סנטוריו מתאר את תרמוסקופ האוויר: עמוד מים שזז כשהאוויר שמעליו מתחמם או מתקרר.",
      },
    },
    {
      year: "1703",
      title: { en: "A hint of a true zero", he: "רמז לאפס אמיתי" },
      text: {
        en: "[[person:guillaume-amontons|Guillaume Amontons]] measures temperature by the pressure of trapped air and argues that the greatest cold would leave the air no pressure at all.",
        he: "[[person:guillaume-amontons|גיום אמונטון]] מודד טמפרטורה לפי הלחץ של אוויר כלוא, וטוען שבקור הגדול ביותר לא יישאר לאוויר לחץ כלל.",
      },
    },
    {
      year: "1724–1742",
      title: { en: "Scales anyone can reproduce", he: "סולמות שכל אחד יכול לשחזר" },
      text: {
        en: "[[person:daniel-fahrenheit|Daniel Fahrenheit]] publishes a scale fixed at three points in 1724. [[person:anders-celsius|Anders Celsius]] proposes 100 steps between melting ice and boiling water in 1742.",
        he: "[[person:daniel-fahrenheit|דניאל פרנהייט]] מפרסם ב־1724 סולם שנקבע בשלוש נקודות. [[person:anders-celsius|אנדרס צלזיוס]] מציע ב־1742 100 צעדים בין קרח נמס למים רותחים.",
      },
    },
    {
      year: "1848–1854",
      title: { en: "A scale that depends on no substance", he: "סולם שאינו תלוי בשום חומר" },
      text: {
        en: "[[person:lord-kelvin|William Thomson]] defines temperature through the work a heat engine can deliver. The form in use today follows in 1854, from his work with [[person:james-prescott-joule|James Joule]].",
        he: "[[person:lord-kelvin|ויליאם תומסון]] מגדיר טמפרטורה דרך העבודה שמנוע חום יכול לספק. הצורה שבשימוש היום באה ב־1854, מעבודתו עם [[person:james-prescott-joule|ג׳יימס ג׳ול]].",
      },
    },
    {
      year: "1860",
      title: { en: "Temperature as molecular motion", he: "טמפרטורה כתנועה של מולקולות" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] publishes the law for the spread of molecular speeds in a gas. The temperature fixes the whole curve.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מפרסם את החוק לפיזור המהירויות של מולקולות בגז. הטמפרטורה קובעת את העקומה כולה.",
      },
    },
    {
      year: "1939",
      title: { en: "The zeroth law gets its name", he: "החוק האפס מקבל את שמו" },
      text: {
        en: "Ralph Fowler and Edward Guggenheim write that the postulate behind every thermometer \"could with advantage be known as the zeroth law of thermodynamics\".",
        he: "ראלף פאולר ואדוארד גוגנהיים כותבים שההנחה שמאחורי כל מד־חום ״יכולה, ויש בכך יתרון, להיקרא החוק האפס של התרמודינמיקה״.",
      },
    },
    {
      year: "1954",
      title: { en: "One fixed point", he: "נקודה קבועה אחת" },
      text: {
        en: "The kelvin is defined by giving the [[term:triple-point|triple point]] of water the value 273.16 K exactly.",
        he: "הקלווין מוגדר בכך של[[term:triple-point|נקודה המשולשת]] של המים ניתן הערך ⁦273.16 K⁩ בדיוק.",
      },
    },
    {
      year: "2019",
      title: { en: "Temperature tied to energy", he: "הטמפרטורה נקשרת לאנרגיה" },
      text: {
        en: "The kelvin is redefined by fixing the [[term:boltzmann-constant|Boltzmann constant]] at 1.380649 × 10⁻²³ joules per kelvin.",
        he: "הקלווין מוגדר מחדש: ל[[term:boltzmann-constant|קבוע בולצמן]] נקבע הערך ⁦1.380649 × 10⁻²³⁩ ג׳אול לקלווין.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is temperature in simple words?", he: "מהי טמפרטורה במילים פשוטות?" },
      answer: {
        en: "A measure of how hot or cold something is. Heat always flows from the body with the higher temperature to the one with the lower, and stops when they are equal.",
        he: "מידה לכמה משהו חם או קר. חום תמיד זורם מהגוף שהטמפרטורה שלו גבוהה יותר אל הגוף שהטמפרטורה שלו נמוכה יותר, ונפסק כשהן שוות.",
      },
    },
    {
      question: { en: "What is the difference between heat and temperature?", he: "מה ההבדל בין חום לטמפרטורה?" },
      answer: {
        en: "Temperature is a property a body has, measured in kelvin or degrees. [[term:heat|Heat]] is energy passing between bodies because their temperatures differ, measured in joules. A lit match is hotter than a radiator, but the radiator gives a room far more heat.",
        he: "טמפרטורה היא תכונה שיש לגוף, ומודדים אותה בקלווין או במעלות. [[term:heat|חום]] הוא אנרגיה שעוברת בין גופים בגלל הפרש הטמפרטורות ביניהם, ומודדים אותו בג׳אולים. גפרור בוער חם יותר מרדיאטור, אבל הרדיאטור נותן לחדר הרבה יותר חום.",
      },
    },
    {
      question: { en: "What is the SI unit of temperature?", he: "מהי יחידת ה־SI של טמפרטורה?" },
      answer: {
        en: "The kelvin, symbol K, written without a degree sign. One kelvin is the same step as one degree Celsius, and 0 K is absolute zero, −273.15 °C.",
        he: "הקלווין, שסימנו K, בלי סימן של מעלה. קלווין אחד הוא אותו צעד כמו מעלת צלזיוס אחת, ו־⁦0 K⁩ הוא האפס המוחלט, ⁦−273.15 °C⁩.",
      },
    },
    {
      question: { en: "Is temperature the average kinetic energy of molecules?", he: "האם טמפרטורה היא האנרגיה הקינטית הממוצעת של המולקולות?" },
      answer: {
        en: "For the flight of molecules in an ordinary gas, yes: the average is $\\tfrac{3}{2}k_BT$ per molecule. It is not true in general. Cold solids hold less energy per atom than that, and light in a hot cavity has a temperature without any molecules.",
        he: "לגבי התעופה של מולקולות בגז רגיל, כן: הממוצע הוא $\\tfrac{3}{2}k_BT$ למולקולה. באופן כללי זה לא נכון. במוצקים קרים יש פחות אנרגיה לאטום מזה, ולאור בחלל חם יש טמפרטורה בלי שום מולקולות.",
      },
    },
    {
      question: { en: "Can a single atom have a temperature?", he: "האם לאטום אחד יכולה להיות טמפרטורה?" },
      answer: {
        en: "Not by itself. Temperature describes how energy is shared among very many particles in equilibrium. One atom has an energy; a cloud of atoms has a temperature.",
        he: "לא לו לבדו. הטמפרטורה מתארת איך האנרגיה מתחלקת בין המון חלקיקים בשיווי משקל. לאטום אחד יש אנרגיה; לענן של אטומים יש טמפרטורה.",
      },
    },
  ],
  related: [
    "thermometer",
    "heat",
    "kelvin-scale",
    "absolute-zero",
    "thermal-equilibrium",
    "zeroth-law-of-thermodynamics",
    "internal-energy",
    "entropy",
    "boltzmann-constant",
    "maxwell-boltzmann-distribution",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Temperature",
      label: { en: "Temperature: definitions, scales and the kinetic and entropy views", he: "טמפרטורה: הגדרות, סולמות והמבט הקינטי והאנטרופי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermodynamic_temperature",
      label: { en: "Thermodynamic temperature and its relation to molecular motion", he: "הטמפרטורה התרמודינמית והקשר שלה לתנועת המולקולות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bipm.org/en/si-base-units/kelvin",
      label: { en: "The definition of the kelvin", he: "ההגדרה של הקלווין" },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kelvin",
      label: { en: "The kelvin: the scales of 1848 and 1854, the changes of 1954 and 2019", he: "הקלווין: הסולמות של 1848 ו־1854, השינויים של 1954 ו־2019" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Maxwell%E2%80%93Boltzmann_distribution",
      label: { en: "The Maxwell–Boltzmann distribution and Maxwell's papers of 1860", he: "התפלגות מקסוול–בולצמן והמאמרים של מקסוול מ־1860" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Zeroth_law_of_thermodynamics",
      label: { en: "The zeroth law and the words of Fowler and Guggenheim", he: "החוק האפס ודבריהם של פאולר וגוגנהיים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Orders_of_magnitude_(temperature)",
      label: { en: "Melting points and other reference temperatures", he: "נקודות התכה וטמפרטורות ייחוס אחרות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Highest_temperature_recorded_on_Earth",
      label: { en: "The highest air temperature recorded on Earth", he: "טמפרטורת האוויר הגבוהה ביותר שנרשמה על פני כדור הארץ" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sun",
      label: { en: "The Sun: temperature of the surface and of the core", he: "השמש: הטמפרטורה של פני השטח ושל הליבה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Human_body_temperature",
      label: { en: "Normal human body temperature", he: "הטמפרטורה התקינה של גוף האדם" },
      publisher: "Wikipedia",
    },
  ],
};
