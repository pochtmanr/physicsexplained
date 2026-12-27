import type { TermArticle } from "./types";

export const thermometer: TermArticle = {
  seo: {
    title: {
      en: "Thermometer: How It Works, Types, Scales and History",
      he: "מד־חום: איך הוא עובד, סוגים, סולמות והיסטוריה",
    },
    description: {
      en: "A thermometer shows its own temperature once it matches the thing it touches. How mercury, platinum, thermocouple and infrared types work, with ranges.",
      he: "מד־חום מראה את הטמפרטורה של עצמו אחרי שהשתווה למה שהוא נוגע בו. איך עובדים מדי־חום של כספית, פלטינה, צמד תרמי ותת־אדום, ובאילו טווחים.",
    },
  },
  definition: [
    {
      en: "A thermometer is an instrument that measures [[term:temperature|temperature]]. Inside it is something that changes in a known way as it warms, such as the length of a thread of liquid, the resistance of a wire or the voltage of a junction, and a scale that turns the change into a number.",
      he: "מד־חום הוא מכשיר שמודד [[term:temperature|טמפרטורה]]. יש בו משהו שמשתנה בדרך ידועה כשהוא מתחמם, למשל אורך של חוט נוזל, התנגדות של תיל או מתח של צומת, וסולם שהופך את השינוי למספר.",
    },
    {
      en: "Every contact thermometer works by [[term:thermal-equilibrium|thermal equilibrium]]. Put it against a body and heat flows between the two until their temperatures agree. What the instrument then shows is its own temperature, which is now also the body's. This is why a thermometer has to be small beside the thing it measures, and why a reading takes time.",
      he: "כל מד־חום שפועל במגע מתבסס על [[term:thermal-equilibrium|שיווי משקל תרמי]]. הצמידו אותו לגוף, וחום זורם ביניהם עד שהטמפרטורות משתוות. מה שהמכשיר מראה אז הוא הטמפרטורה של עצמו, שהיא עכשיו גם הטמפרטורה של הגוף. לכן מד־חום צריך להיות קטן לעומת הדבר שהוא מודד, ולכן המדידה אורכת זמן.",
    },
    {
      en: "The first instrument of the kind had no numbers at all. Santorio Santorio of Padua described it in print in 1612: a glass bulb of air on a long neck whose open end stands in water. Warm the bulb and the water in the neck goes down; cool it and the water climbs. Such a device is a *thermoscope*: it shows a change and gives no measure of it.",
      he: "במכשיר הראשון מהסוג הזה לא היו מספרים כלל. סנטוריו סנטוריו מפדובה תיאר אותו בדפוס ב־1612: גולת זכוכית מלאה אוויר על צוואר ארוך, שהקצה הפתוח שלו עומד במים. חממו את הגולה, והמים בצוואר יורדים; קררו אותה, והם מטפסים. מכשיר כזה נקרא *תרמוסקופ*: הוא מראה שינוי ואינו נותן לו מידה.",
    },
    {
      scene: "ThermoscopeScene",
      caption: {
        en: "An air thermoscope, the thermometer's ancestor. Trapped air in the bulb holds a water column in the neck. The height is computed from the gas law and the weight of the column, for dry air.",
        he: "תרמוסקופ אוויר, האב הקדמון של מד־החום. אוויר כלוא בגולה מחזיק עמוד מים בצוואר. הגובה מחושב מחוק הגזים וממשקל העמוד, לאוויר יבש.",
      },
    },
    {
      en: "In the figure the column falls about 4 mm for each degree of warming. It also climbs 12 mm when the pressure of the atmosphere rises by 10 hPa, as much as if the air had cooled by 3 degrees. The thermoscope is a thermometer and a barometer in one and cannot say which of the two has moved. The cure was to seal a liquid inside the glass, where the weather cannot push on it.",
      he: "באיור העמוד יורד בערך ⁦4 mm⁩ לכל מעלה של חימום. הוא גם מטפס ⁦12 mm⁩ כשלחץ האטמוספרה עולה ב־⁦10 hPa⁩, כאילו האוויר התקרר ב־3 מעלות. התרמוסקופ הוא מד־חום וברומטר במכשיר אחד, והוא אינו יכול לומר מי מהשניים זז. הפתרון היה לאטום נוזל בתוך הזכוכית, במקום שמזג האוויר אינו יכול לדחוף אותו.",
    },
  ],
  sections: [
    {
      title: { en: "How a liquid thermometer works", he: "איך עובד מד־חום של נוזל" },
      blocks: [
        {
          en: "Almost everything swells when it is warmed, and liquids swell more than glass. That difference is the whole instrument. A bulb full of liquid opens into a bore as fine as a hair. When the bulb warms, the liquid outgrows it, and the surplus has nowhere to go but up the bore. Because the bore is so narrow, a swelling far too small to see becomes a movement of millimetres. This is [[term:thermal-expansion|thermal expansion]] put to work.",
          he: "כמעט כל דבר תופח כשמחממים אותו, ונוזלים תופחים יותר מזכוכית. ההפרש הזה הוא כל המכשיר. גולה מלאה נוזל נפתחת אל נים דק כשערה. כשהגולה מתחממת הנוזל גדל יותר ממנה, ולעודף אין לאן ללכת אלא במעלה הנים. הנים צר כל כך, שתפיחה קטנה מכדי לראותה נעשית תנועה של מילימטרים. זוהי [[term:thermal-expansion|התפשטות תרמית]] שרתמו לעבודה.",
        },
        {
          scene: "LiquidThermometerScene",
          caption: {
            en: "A liquid-in-glass thermometer. A large bulb feeds a fine bore, so a small swelling of the liquid becomes a long movement of the thread. Lengths along the stem are to scale; the bulb and the width of the bore are not.",
            he: "מד־חום של נוזל בזכוכית. גולה גדולה מזינה נים דק, ולכן תפיחה קטנה של הנוזל נעשית תנועה ארוכה של החוט. האורכים לאורך הקנה בקנה מידה; הגולה ורוחב הנים אינם.",
          },
        },
        {
          en: "With a bulb of 200 mm³ on a bore 0.2 mm wide, a mercury thread moves 0.99 mm for each degree. Ethanol swells about six times as much as mercury does. The glass swells too and takes the same small share from both, so the ethanol thread moves about seven times as far. The figure also shows the price: a finer bore spreads the degrees apart, and the same stem then holds fewer of them.",
          he: "עם גולה של ⁦200 mm³⁩ ונים ברוחב ⁦0.2 mm⁩, חוט כספית זז ⁦0.99 mm⁩ לכל מעלה. אתנול תופח בערך פי שישה מכספית. גם הזכוכית תופחת, ומפחיתה משניהם אותו חלק קטן, ולכן חוט האתנול זז בערך פי שבעה. האיור מראה גם את המחיר: נים דק יותר מרחיק את המעלות זו מזו, ואז אותו קנה מכיל פחות מהן.",
        },
        {
          en: "The choice of liquid sets the range. Mercury freezes at −38.8 °C and boils at 356.7 °C; ethanol stays liquid down to −114 °C but boils at 78 °C. So polar expeditions carried spirit thermometers and laboratories used mercury. Water is useless: between 0 °C and 4 °C it shrinks as it warms. A fever thermometer adds a narrowing just above the bulb. The thread passes it on the way up and breaks there on the way down, so the reading stays until the thermometer is shaken.",
          he: "בחירת הנוזל קובעת את הטווח. כספית קופאת ב־⁦−38.8 °C⁩ ורותחת ב־⁦356.7 °C⁩; אתנול נשאר נוזל עד ⁦−114 °C⁩ אבל רותח ב־⁦78 °C⁩. לכן משלחות לקטבים נשאו מדי־חום של כוהל, ומעבדות השתמשו בכספית. מים אינם מתאימים כלל: בין ⁦0 °C⁩ ל־⁦4 °C⁩ הם מתכווצים כשהם מתחממים. במד־חום רפואי יש היצרות ממש מעל הגולה. החוט עובר אותה בדרך למעלה ונקטע בה בדרך למטה, ולכן הקריאה נשארת עד שמנערים את מד־החום.",
        },
      ],
    },
    {
      title: { en: "From a length to a number", he: "מאורך למספר" },
      blocks: [
        {
          en: "A thread in a tube is still not a number that two people can share. For that the stem needs marks made at temperatures anyone can reproduce, called *fixed points*. [[person:daniel-fahrenheit|Daniel Fahrenheit]] described his in 1724: a freezing mixture of ice, water and sal ammoniac at 0, ice and water at 32, and the human body at 96. On his thermometers water boiled at 212. In 1742 [[person:anders-celsius|Anders Celsius]] took melting ice and boiling water with 100 steps between them, at first numbered downwards, with 0 at boiling. The scale was turned over within a few years.",
          he: "חוט בצינור עדיין אינו מספר ששני אנשים יכולים לחלוק. בשביל זה הקנה צריך סימנים שנעשו בטמפרטורות שכל אחד יכול לשחזר, והן נקראות *נקודות קבועות*. [[person:daniel-fahrenheit|דניאל פרנהייט]] תיאר את שלו ב־1724: תערובת קירור של קרח, מים ומלח אמוניאק ב־0, קרח ומים ב־32, וגוף האדם ב־96. במדי־החום שלו רתחו המים ב־212. ב־1742 בחר [[person:anders-celsius|אנדרס צלזיוס]] בקרח נמס ובמים רותחים עם 100 צעדים ביניהם, ובתחילה מספר אותם כלפי מטה, עם 0 ברתיחה. הסולם נהפך בתוך שנים אחדות.",
        },
        {
          en: "Two marks and equal steps between them seem to settle the matter, but equal steps of what? Take three electrical thermometers. Mark each at 0 in melting ice and at 100 in boiling water, and divide the change in its resistance or voltage into 100 equal parts. Then put all three in the same bath.",
          he: "שני סימנים וצעדים שווים ביניהם: נראה שהעניין סגור. אבל צעדים שווים של מה? קחו שלושה מדי־חום חשמליים. סמנו בכל אחד 0 בקרח נמס ו־100 במים רותחים, וחלקו את השינוי בהתנגדות או במתח שלו ל־100 חלקים שווים. אחר כך הכניסו את שלושתם לאותו אמבט.",
        },
        {
          scene: "SensorScalesScene",
          caption: {
            en: "Three thermometers, each with equal steps of its own. The upper graph shows what each reads against the true temperature. The lower one magnifies the difference for the platinum wire and the thermocouple. All three agree at the two marks and nowhere between.",
            he: "שלושה מדי־חום, ולכל אחד צעדים שווים משלו. הגרף העליון מראה מה כל אחד מהם קורא לעומת הטמפרטורה האמיתית. התחתון מגדיל את ההפרש בשביל תיל הפלטינה והצמד התרמי. שלושתם מסכימים בשני הסימנים ובשום מקום ביניהם.",
          },
        },
        {
          en: "In water at 50 °C the platinum wire reads 50.4, the thermocouple 49.4 and the thermistor 91.2. None of them is broken. Each has simply assumed that its own property grows evenly with temperature, and no material does that exactly. The eighteenth century met the same trouble with mercury, spirit and air. The way out was a scale that belongs to no substance, the [[term:kelvin-scale|kelvin scale]]. A modern instrument does not divide its property into equal steps. It stores a measured curve that converts resistance or voltage to that scale.",
          he: "במים ב־⁦50 °C⁩ תיל הפלטינה קורא 50.4, הצמד התרמי 49.4 והתרמיסטור 91.2. אף אחד מהם אינו מקולקל. כל אחד פשוט הניח שהתכונה שלו גדלה בקצב אחיד עם הטמפרטורה, ושום חומר אינו עושה זאת בדיוק. במאה ה־18 נתקלו באותה בעיה עם כספית, כוהל ואוויר. המוצא היה סולם שאינו שייך לשום חומר, [[term:kelvin-scale|סולם קלווין]]. מכשיר מודרני אינו מחלק את התכונה שלו לצעדים שווים. הוא שומר עקומה מדודה, שממירה התנגדות או מתח לסולם הזה.",
        },
      ],
    },
    {
      title: { en: "Kinds of thermometer", he: "סוגי מדי־חום" },
      blocks: [
        { heading: { en: "Resistance: platinum wires and thermistors", he: "התנגדות: תילי פלטינה ותרמיסטורים" } },
        {
          en: "The [[term:resistance|resistance]] of a metal rises as it warms. A standard platinum sensor has 100 Ω at 0 °C and 138.5 Ω at 100 °C, and platinum is stable enough to be the laboratory standard from 13.8 K to 962 °C. William Siemens proposed platinum for the purpose in 1871, and Hugh Callendar made the method reliable from 1885. A *thermistor* is a bead of semiconductor whose resistance falls steeply as it warms: 33.6 kΩ at 0 °C and 3.6 kΩ at 50 °C for a common type. It is cheap and very sensitive over a narrow range, which suits a digital fever thermometer.",
          he: "ה[[term:resistance|התנגדות]] של מתכת עולה כשהיא מתחממת. לחיישן פלטינה תקני יש ⁦100 Ω⁩ ב־⁦0 °C⁩ ו־⁦138.5 Ω⁩ ב־⁦100 °C⁩, והפלטינה יציבה מספיק כדי לשמש תקן מעבדה מ־⁦13.8 K⁩ עד ⁦962 °C⁩. ויליאם סימנס הציע להשתמש בה למטרה הזאת ב־1871, ויו קלנדר עשה את השיטה אמינה החל ב־1885. *תרמיסטור* הוא חרוז של מוליך למחצה שההתנגדות שלו יורדת בתלילות כשהוא מתחמם: ⁦33.6 kΩ⁩ ב־⁦0 °C⁩ ו־⁦3.6 kΩ⁩ ב־⁦50 °C⁩ בסוג נפוץ. הוא זול ורגיש מאוד בטווח צר, וזה מתאים למד־חום רפואי דיגיטלי.",
        },
        { heading: { en: "Voltage: the thermocouple", he: "מתח: הצמד התרמי" } },
        {
          en: "Join two wires of different metals at both ends, keep the two joints at different temperatures, and a small voltage appears. Thomas Seebeck found the effect in 1821. The common type K pair gives about 41 millionths of a volt per degree and works from −200 °C to about 1350 °C. A thermocouple is only two wires, so it survives furnaces and engines, and its tip can be made very small.",
          he: "חברו שני תילים ממתכות שונות בשני הקצוות, החזיקו את שני החיבורים בטמפרטורות שונות, ומופיע מתח קטן. תומס זבק גילה את האפקט ב־1821. הצמד הנפוץ מסוג K נותן בערך 41 מיליוניות הוולט לכל מעלה ופועל מ־⁦−200 °C⁩ עד ⁦1350 °C⁩ בערך. צמד תרמי הוא רק שני תילים, ולכן הוא שורד בכבשנים ובמנועים, ואת הקצה שלו אפשר לעשות קטן מאוד.",
        },
        { heading: { en: "Radiation: no contact at all", he: "קרינה: בלי מגע כלל" } },
        {
          en: "Every body sends out [[term:thermal-radiation|thermal radiation]], more of it and at shorter wavelengths the hotter it is. An infrared thermometer collects some of that radiation and works out the temperature of the surface it came from. It needs no contact and no waiting, so it can read molten steel, a moving part or an eardrum. The ear thermometer was invented by Theodor Benzinger in 1964. Above 962 °C the standard thermometer is itself a radiation instrument.",
          he: "כל גוף פולט [[term:thermal-radiation|קרינת חום]], וככל שהוא חם יותר היא חזקה יותר ואורכי הגל שלה קצרים יותר. מד־חום תת־אדום אוסף חלק מהקרינה הזאת ומחשב ממנה את הטמפרטורה של המשטח שממנו באה. הוא אינו צריך מגע ואינו צריך לחכות, ולכן הוא יכול למדוד פלדה מותכת, חלק נע או עור תוף. את מד־החום לאוזן המציא תאודור בנצינגר ב־1964. מעל ⁦962 °C⁩ גם מד־החום התקני הוא מכשיר קרינה.",
        },
        { heading: { en: "Gas: the thermometer behind the others", he: "גז: מד־החום שמאחורי האחרים" } },
        {
          en: "Hold a fixed amount of gas in a rigid bulb and its pressure rises in step with the temperature. A gas thermometer is slow and awkward, but with a thin enough filling its reading does not depend on which gas is used. That makes it a *primary* thermometer, one whose reading follows from physical law and needs no calibration against another. The [[term:kelvin-scale|kelvin scale]] was built on it.",
          he: "החזיקו כמות קבועה של גז בגולה קשיחה, והלחץ שלו עולה יחד עם הטמפרטורה. מד־חום גז הוא איטי ומסורבל, אבל כשהמילוי דליל מספיק הקריאה שלו אינה תלויה בסוג הגז. לכן הוא מד־חום *ראשוני*: הקריאה שלו נובעת מחוק פיזיקלי, ואין צורך לכייל אותו מול מד־חום אחר. עליו נבנה [[term:kelvin-scale|סולם קלווין]].",
        },
      ],
    },
    {
      title: { en: "What a reading really is", he: "מה באמת אומרת הקריאה" },
      blocks: [
        {
          en: "A thermometer never measures anything but itself. Three things follow. First, it needs time. A mercury fever thermometer wants about five minutes under the tongue; a thermistor tip, with far less to warm, needs seconds. Second, it changes what it measures. A cold thermometer dipped into a thimble of warm water cools the water, and then reports the cooled value. The effect is in proportion to the [[term:specific-heat-capacity|heat capacity]] of the thermometer compared with that of the body, so sensors are made small.",
          he: "מד־חום אינו מודד לעולם דבר מלבד את עצמו. מזה נובעים שלושה דברים. ראשית, הוא צריך זמן. מד־חום רפואי של כספית צריך בערך חמש דקות מתחת ללשון; קצה של תרמיסטור, שיש בו הרבה פחות חומר לחמם, צריך שניות. שנית, הוא משנה את מה שהוא מודד. מד־חום קר שטובלים באצבעון של מים חמים מקרר את המים, ואז מדווח על הערך המקורר. גודל ההשפעה תלוי ביחס בין [[term:specific-heat-capacity|קיבול החום]] של מד־החום לזה של הגוף, ולכן עושים חיישנים קטנים.",
        },
        {
          en: "Third, it must exchange heat with the right thing. A thermometer hung in sunshine is warmed by the light as well as by the air and shows neither's temperature, which is why air temperature is measured in the shade. The step from \"the thermometer agrees with the body\" to \"two bodies that agree with the thermometer agree with each other\" is the [[term:zeroth-law-of-thermodynamics|zeroth law of thermodynamics]]. Without it a thermometer could not compare two things that never touch.",
          he: "שלישית, הוא חייב להחליף חום עם הדבר הנכון. מד־חום שתלוי בשמש מתחמם גם מהאור וגם מהאוויר, ואינו מראה את הטמפרטורה של אף אחד מהם; לכן מודדים את טמפרטורת האוויר בצל. הצעד מ״מד־החום מסכים עם הגוף״ אל ״שני גופים שמסכימים עם מד־החום מסכימים זה עם זה״ הוא [[term:zeroth-law-of-thermodynamics|החוק האפס של התרמודינמיקה]]. בלעדיו לא יכול היה מד־חום להשוות בין שני דברים שאינם נוגעים זה בזה לעולם.",
        },
        {
          en: "The topic page [[/thermodynamics/what-is-temperature|What is temperature?]] follows the whole road from the thermoscope to the kelvin and works out the formulas used here.",
          he: "עמוד הנושא [[/thermodynamics/what-is-temperature|מהי טמפרטורה?]] הולך בכל הדרך מהתרמוסקופ אל הקלווין ומפתח את הנוסחאות שמופיעות כאן.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta h = \\frac{V\\,(\\beta_{\\text{liquid}} - \\beta_{\\text{glass}})}{A}\\,\\Delta T",
      text: {
        en: "How far the thread of a liquid thermometer moves when it warms by ΔT. V is the volume of the bulb, A the cross-section of the bore, and the two β are the fractions by which the liquid and the glass swell per degree: 1.81 × 10⁻⁴ for mercury, about 2.6 × 10⁻⁵ for ordinary glass.",
        he: "כמה זז החוט של מד־חום נוזלי כשהוא מתחמם ב־ΔT. ‏V הוא נפח הגולה, A הוא שטח החתך של הנים, ושני ה־β הם החלק מהנפח שבו הנוזל והזכוכית תופחים לכל מעלה: ⁦1.81 × 10⁻⁴⁩ בכספית, ⁦2.6 × 10⁻⁵⁩ בערך בזכוכית רגילה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "t_X = 100\\,\\frac{X - X_0}{X_{100} - X_0}",
      text: {
        en: "A scale made from two fixed points. X is whatever the thermometer shows (a length, a resistance, a voltage), X₀ its value in melting ice and X₁₀₀ in boiling water. Different properties give different numbers between the marks.",
        he: "סולם שבנוי משתי נקודות קבועות. X הוא מה שמד־החום מראה (אורך, התנגדות, מתח), ‏X₀ הוא ערכו בקרח נמס ו־X₁₀₀ ערכו במים רותחים. תכונות שונות נותנות מספרים שונים בין הסימנים.",
      },
    },
    {
      tex: "R = R_0\\,\\bigl(1 + A\\,t + B\\,t^2\\bigr)",
      text: {
        en: "Resistance of a platinum thermometer at t degrees Celsius, from 0 °C to 850 °C. For standard platinum A = 3.9083 × 10⁻³ per degree and B = −5.775 × 10⁻⁷ per degree squared. The small second term is why equal steps of resistance are not quite equal steps of temperature.",
        he: "ההתנגדות של מד־חום פלטינה ב־t מעלות צלזיוס, מ־⁦0 °C⁩ עד ⁦850 °C⁩. בפלטינה תקנית ⁦A = 3.9083 × 10⁻³⁩ למעלה ו־⁦B = −5.775 × 10⁻⁷⁩ למעלה בריבוע. האיבר השני הקטן הוא הסיבה לכך שצעדים שווים של התנגדות אינם בדיוק צעדים שווים של טמפרטורה.",
      },
    },
    {
      tex: "T_f = \\frac{C_{\\text{body}}\\,T_{\\text{body}} + C_{\\text{th}}\\,T_{\\text{th}}}{C_{\\text{body}} + C_{\\text{th}}}",
      text: {
        en: "What a thermometer of heat capacity C_th, starting at T_th, ends up showing on a body of heat capacity C_body. The smaller the thermometer, the closer the reading is to the temperature the body had before.",
        he: "מה מראה בסוף מד־חום שקיבול החום שלו C_th והטמפרטורה ההתחלתית שלו T_th, על גוף שקיבול החום שלו C_body. ככל שמד־החום קטן יותר, הקריאה קרובה יותר לטמפרטורה שהייתה לגוף קודם.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "T_{\\mathrm{F}} = \\tfrac{9}{5}\\,T_{\\mathrm{C}} + 32, \\qquad T_{\\mathrm{K}} = T_{\\mathrm{C}} + 273.15",
      text: {
        en: "From a Celsius reading to Fahrenheit and to kelvin. Both are exact.",
        he: "מקריאה בצלזיוס לפרנהייט ולקלווין. שתי ההמרות מדויקות.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
  ],
  table: {
    title: { en: "Kinds of thermometer and where each works", he: "סוגי מדי־חום והיכן כל אחד עובד" },
    intro: {
      en: "Ranges are those of the working substance or of common instruments; special designs go further. The last three rows are the standard instruments of the International Temperature Scale of 1990.",
      he: "הטווחים הם של החומר הפעיל או של מכשירים נפוצים; תכנונים מיוחדים מגיעים רחוק יותר. שלוש השורות האחרונות הן מכשירי התקן של סולם הטמפרטורה הבין־לאומי של 1990.",
    },
    header: [
      { en: "Thermometer", he: "מד־חום" },
      { en: "What changes", he: "מה משתנה" },
      { en: "Range", he: "טווח" },
    ],
    rows: [
      [
        { en: "Mercury in glass", he: "כספית בזכוכית" },
        { en: "Length of a liquid thread", he: "אורך של חוט נוזל" },
        { en: "−38.8 °C to 356.7 °C (mercury is liquid)", he: "⁦−38.8 °C⁩ עד ⁦356.7 °C⁩ (הכספית נוזלית)" },
      ],
      [
        { en: "Spirit (ethanol) in glass", he: "כוהל (אתנול) בזכוכית" },
        { en: "Length of a liquid thread", he: "אורך של חוט נוזל" },
        { en: "−114 °C to 78 °C (ethanol is liquid)", he: "⁦−114 °C⁩ עד ⁦78 °C⁩ (האתנול נוזלי)" },
      ],
      [
        { en: "Thermistor", he: "תרמיסטור" },
        { en: "Resistance of a semiconductor bead", he: "התנגדות של חרוז מוליך למחצה" },
        { en: "Typically −90 °C to 130 °C", he: "בדרך כלל ⁦−90 °C⁩ עד ⁦130 °C⁩" },
      ],
      [
        { en: "Silicon sensor on a chip", he: "חיישן צורן על שבב" },
        { en: "Voltage across a junction", he: "מתח על צומת" },
        { en: "About −50 °C to 150 °C", he: "בערך ⁦−50 °C⁩ עד ⁦150 °C⁩" },
      ],
      [
        { en: "Type K thermocouple", he: "צמד תרמי מסוג K" },
        { en: "Voltage between two metals, about 41 µV per degree", he: "מתח בין שתי מתכות, בערך ⁦41 µV⁩ למעלה" },
        { en: "−200 °C to about 1350 °C", he: "⁦−200 °C⁩ עד ⁦1350 °C⁩ בערך" },
      ],
      [
        { en: "Helium gas thermometer", he: "מד־חום גז הליום" },
        { en: "Pressure of a gas at constant volume", he: "לחץ של גז בנפח קבוע" },
        { en: "3 K to 24.6 K as a standard", he: "⁦3 K⁩ עד ⁦24.6 K⁩ כתקן" },
      ],
      [
        { en: "Platinum resistance thermometer", he: "מד־חום התנגדות פלטינה" },
        { en: "Resistance of a platinum wire", he: "התנגדות של תיל פלטינה" },
        { en: "13.8 K to 961.8 °C as a standard", he: "⁦13.8 K⁩ עד ⁦961.8 °C⁩ כתקן" },
      ],
      [
        { en: "Radiation thermometer", he: "מד־חום קרינה" },
        { en: "Brightness of the radiation a body emits", he: "עוצמת הקרינה שגוף פולט" },
        { en: "Above 961.8 °C as a standard; no upper limit", he: "מעל ⁦961.8 °C⁩ כתקן; אין גבול עליון" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "3rd century BC", he: "המאה ה־3 לפנה״ס" },
      title: { en: "Air that moves water", he: "אוויר שמזיז מים" },
      text: {
        en: "Philo of Byzantium describes a hollow sphere joined by a tube to a vessel of water. Warmed by the Sun, the air bubbles out; cooled, it draws water up the tube.",
        he: "פילון מביזנטיון מתאר כדור חלול שצינור מחבר אותו לכלי מים. כשהשמש מחממת אותו האוויר מבעבע החוצה; כשהוא מתקרר הוא שואב מים במעלה הצינור.",
      },
    },
    {
      year: "1612",
      title: { en: "The thermoscope in print", he: "התרמוסקופ בדפוס" },
      text: {
        en: "Santorio Santorio describes an air thermoscope for use on patients. [[person:galileo-galilei|Galileo]] is often named as the inventor, but no document shows that he built one, and who was first is not known.",
        he: "סנטוריו סנטוריו מתאר תרמוסקופ אוויר לשימוש אצל חולים. את [[person:galileo-galilei|גלילאו]] מזכירים לעתים קרובות כממציא, אבל שום מסמך אינו מראה שבנה מכשיר כזה, ולא ידוע מי היה הראשון.",
      },
    },
    {
      year: "1629",
      title: { en: "A sealed tube", he: "צינור אטום" },
      text: {
        en: "Joseph Solomon Delmedigo, a student of Galileo and Santorio, publishes the first known description of a sealed liquid-in-glass thermometer, filled with brandy. About 1654 Ferdinando II de' Medici has such instruments made in Florence.",
        he: "יוסף שלמה דלמדיגו, תלמידם של גלילאו ושל סנטוריו, מפרסם את התיאור הראשון הידוע של מד־חום אטום של נוזל בזכוכית, מלא בברנדי. בסביבות 1654 מייצרים בפירנצה מכשירים כאלה בשביל פרדיננדו השני דה מדיצ׳י.",
      },
    },
    {
      year: "1714–1724",
      title: { en: "Mercury and three fixed points", he: "כספית ושלוש נקודות קבועות" },
      text: {
        en: "[[person:daniel-fahrenheit|Daniel Fahrenheit]] makes reliable mercury thermometers from 1714 and publishes his scale in 1724: 0, 32 and 96, with water boiling at 212.",
        he: "[[person:daniel-fahrenheit|דניאל פרנהייט]] בונה מדי־חום כספית אמינים החל ב־1714 ומפרסם את הסולם שלו ב־1724: 0, 32 ו־96, והמים רותחים ב־212.",
      },
    },
    {
      year: "1742",
      title: { en: "A hundred steps", he: "מאה צעדים" },
      text: {
        en: "[[person:anders-celsius|Anders Celsius]] proposes 100 degrees between boiling water, which he calls 0, and melting ice, 100. The numbering is reversed within a few years.",
        he: "[[person:anders-celsius|אנדרס צלזיוס]] מציע 100 מעלות בין מים רותחים, שלהם הוא קורא 0, לבין קרח נמס, 100. המספור נהפך בתוך שנים אחדות.",
      },
    },
    {
      year: "1821",
      title: { en: "Heat makes a voltage", he: "חום יוצר מתח" },
      text: {
        en: "Thomas Seebeck finds that a circuit of two metals deflects a compass needle when one joint is heated: the principle of the thermocouple.",
        he: "תומס זבק מגלה שמעגל של שתי מתכות מסיט מחט מצפן כשמחממים את אחד החיבורים: העיקרון של הצמד התרמי.",
      },
    },
    {
      year: "1866–1867",
      title: { en: "A thermometer for the pocket", he: "מד־חום לכיס" },
      text: {
        en: "Thomas Clifford Allbutt designs a clinical thermometer six inches long that reads in five minutes. Earlier ones were a foot long and took twenty.",
        he: "תומס קליפורד אולבט מתכנן מד־חום רפואי באורך שישה אינצ׳ים, שנותן קריאה בחמש דקות. אורכם של הקודמים היה רגל אחת, והם נזקקו לעשרים דקות.",
      },
    },
    {
      year: "1871",
      title: { en: "Platinum", he: "פלטינה" },
      text: {
        en: "William Siemens proposes a thermometer based on the resistance of platinum. Hugh Callendar makes it reliable from 1885.",
        he: "ויליאם סימנס מציע מד־חום שמבוסס על ההתנגדות של פלטינה. יו קלנדר עושה אותו אמין החל ב־1885.",
      },
    },
    {
      year: "1964",
      title: { en: "Reading the eardrum", he: "קריאה מעור התוף" },
      text: {
        en: "Theodor Benzinger invents the infrared ear thermometer, which reads in about a second.",
        he: "תאודור בנצינגר ממציא את מד־החום התת־אדום לאוזן, שנותן קריאה בשנייה אחת בערך.",
      },
    },
    {
      year: "1990",
      title: { en: "One practical scale", he: "סולם מעשי אחד" },
      text: {
        en: "The International Temperature Scale of 1990 sets the fixed points and standard instruments by which thermometers are calibrated, from 0.65 K upwards.",
        he: "סולם הטמפרטורה הבין־לאומי של 1990 קובע את הנקודות הקבועות ואת מכשירי התקן שלפיהם מכיילים מדי־חום, מ־⁦0.65 K⁩ ומעלה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How does a thermometer work?", he: "איך עובד מד־חום?" },
      answer: {
        en: "It comes to the temperature of what it touches and then shows its own temperature through something that changes with it: a liquid that swells, a resistance, a voltage. An infrared thermometer instead measures the radiation the body sends out.",
        he: "הוא מגיע לטמפרטורה של מה שהוא נוגע בו, ואז מראה את הטמפרטורה של עצמו דרך משהו שמשתנה איתה: נוזל שתופח, התנגדות, מתח. מד־חום תת־אדום מודד במקום זה את הקרינה שהגוף פולט.",
      },
    },
    {
      question: { en: "Who invented the thermometer?", he: "מי המציא את מד־החום?" },
      answer: {
        en: "No single person. Santorio Santorio published an air thermoscope in 1612 and a version with a scale in 1625; Galileo, Cornelis Drebbel and Robert Fludd are also named. The sealed liquid thermometer was described in 1629, and [[person:daniel-fahrenheit|Fahrenheit]] made the first reliable mercury ones from 1714.",
        he: "אף אדם אחד לבדו. סנטוריו סנטוריו פרסם תרמוסקופ אוויר ב־1612 וגרסה עם סולם ב־1625; מזכירים גם את גלילאו, את קורנליס דרבל ואת רוברט פלאד. מד־החום הנוזלי האטום תואר ב־1629, ו[[person:daniel-fahrenheit|פרנהייט]] בנה את מדי־החום האמינים הראשונים של כספית החל ב־1714.",
      },
    },
    {
      question: { en: "Why is mercury no longer used in thermometers?", he: "מדוע כבר לא משתמשים בכספית במדי־חום?" },
      answer: {
        en: "Mercury vapour is poisonous, and a broken fever thermometer releases it. A European Union directive of 2007 restricted the sale of mercury thermometers, and many states of the USA have done the same. Digital thermometers with a thermistor, or glass ones with another liquid, have replaced them.",
        he: "אדי כספית רעילים, ומד־חום רפואי שנשבר משחרר אותם. דירקטיבה של האיחוד האירופי מ־2007 הגבילה את המכירה של מדי־חום כספית, וכך עשו גם מדינות רבות בארצות הברית. את מקומם תפסו מדי־חום דיגיטליים עם תרמיסטור, או מדי־חום מזכוכית עם נוזל אחר.",
      },
    },
    {
      question: { en: "Why does a thermometer take time to read?", he: "מדוע מד־חום צריך זמן כדי לתת קריאה?" },
      answer: {
        en: "Heat has to flow into it until its temperature matches the body's. The gap shrinks by the same fraction every second, quickly at first and then slowly. A sensor with less material to warm gets there sooner.",
        he: "חום צריך לזרום אליו עד שהטמפרטורה שלו משתווה לזו של הגוף. הפער קטן באותו חלק בכל שנייה, מהר בהתחלה ואחר כך לאט. חיישן שיש בו פחות חומר לחמם מגיע לשם מוקדם יותר.",
      },
    },
    {
      question: { en: "What is the difference between a thermometer and a thermoscope?", he: "מה ההבדל בין מד־חום לתרמוסקופ?" },
      answer: {
        en: "A thermoscope shows that something has become warmer or colder. A thermometer has a scale fixed at reproducible points, so its readings are numbers that can be compared from place to place.",
        he: "תרמוסקופ מראה שמשהו נעשה חם יותר או קר יותר. למד־חום יש סולם שנקבע בנקודות שאפשר לשחזר, ולכן הקריאות שלו הן מספרים שאפשר להשוות ממקום למקום.",
      },
    },
  ],
  related: [
    "temperature",
    "thermal-equilibrium",
    "zeroth-law-of-thermodynamics",
    "thermal-expansion",
    "kelvin-scale",
    "absolute-zero",
    "thermal-radiation",
    "specific-heat-capacity",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Thermometer",
      label: { en: "Thermometer: Philo, Santorio, Delmedigo, Fahrenheit, Celsius and Allbutt", he: "מד־חום: פילון, סנטוריו, דלמדיגו, פרנהייט, צלזיוס ואולבט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermoscope",
      label: { en: "The thermoscope and the question of who made it first", he: "התרמוסקופ והשאלה מי בנה אותו ראשון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Medical_thermometer",
      label: { en: "Clinical thermometers: Allbutt, the ear thermometer and the retreat of mercury", he: "מדי־חום רפואיים: אולבט, מד־החום לאוזן ונסיגת הכספית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mercury-in-glass_thermometer",
      label: { en: "Mercury thermometers and the rules that restrict them", he: "מדי־חום כספית והתקנות שמגבילות אותם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Resistance_thermometer",
      label: { en: "Platinum resistance thermometers: Siemens, Callendar and the standard equation", he: "מדי־חום התנגדות פלטינה: סימנס, קלנדר והמשוואה התקנית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermocouple",
      label: { en: "Thermocouples: Seebeck's discovery and the type K pair", he: "צמדים תרמיים: התגלית של זבק והצמד מסוג K" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermistor",
      label: { en: "Thermistors and the B-parameter equation", he: "תרמיסטורים ומשוואת הפרמטר B" },
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://srdata.nist.gov/its90/download/type_k.tab",
      label: { en: "Reference table and function of the type K thermocouple (ITS-90)", he: "טבלת ייחוס ופונקציה של הצמד התרמי מסוג K ‏(ITS-90)" },
      publisher: "NIST, via the Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/International_Temperature_Scale_of_1990",
      label: { en: "The International Temperature Scale of 1990 and its standard instruments", he: "סולם הטמפרטורה הבין־לאומי של 1990 ומכשירי התקן שלו" },
      publisher: "Wikipedia",
    },
  ],
};
