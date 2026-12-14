import type { TermArticle } from "./types";

export const ohmsLaw: TermArticle = {
  seo: {
    title: {
      en: "Ohm's Law Explained: V = IR, Examples and Limits",
      he: "חוק אוהם בפשטות: ⁦V = IR⁩, דוגמאות ומגבלות",
    },
    description: {
      en: "Ohm's law says current grows in step with voltage: V = IR. What volts, amps and ohms mean, worked examples, and why a bulb, an LED and skin break it.",
      he: "חוק אוהם אומר שהזרם גדל יחד עם המתח: ⁦V = IR⁩. מה פירוש וולט, אמפר ואוהם, דוגמאות פתורות, ולמה נורה, לד ועור לא מצייתים לו.",
    },
  },
  definition: [
    {
      en: "Ohm's law says that the current through a conductor grows in step with the voltage across it. Double the voltage and twice the current flows. As a formula it is $V = IR$: voltage equals current times [[term:resistance|resistance]].",
      he: "חוק אוהם אומר שהזרם דרך מוליך גדל ביחס ישר למתח שעליו. הכפילו את המתח, ויזרום זרם כפול. כנוסחה הוא $V = IR$: המתח שווה לזרם כפול [[term:resistance|ההתנגדות]].",
    },
    {
      en: "Voltage, measured in volts, is what drives the current. Current, in amperes, is how much electric charge passes each second. Resistance, in ohms, says how hard the thing is to drive a current through. A resistor of 100 ohms with 6 volts across it carries 6 ÷ 100 = 0.06 amperes.",
      he: "המתח, שנמדד בוולט, הוא מה שמניע את הזרם. הזרם, באמפר, הוא כמה מטען חשמלי עובר בכל שנייה. ההתנגדות, באוהם, אומרת כמה קשה להעביר זרם דרך הדבר. בנגד של 100 אוהם שעליו 6 וולט זורמים ⁦6 ÷ 100 = 0.06⁩ אמפר.",
    },
    {
      en: "The law describes some materials and not others. A metal wire at a steady temperature follows it very closely, and then the graph of current against voltage is a straight line through zero. A lamp filament heats up and bends the line. An LED hardly conducts at all until the voltage is high enough, and then the current shoots up.",
      he: "החוק מתאר חומרים מסוימים ואחרים לא. תיל מתכת בטמפרטורה קבועה מציית לו בדיוק רב, ואז הגרף של הזרם מול המתח הוא קו ישר דרך האפס. חוט להט של נורה מתחמם ומעקם את הקו. לד כמעט לא מוליך עד שהמתח גבוה מספיק, ואז הזרם מזנק.",
    },
    {
      scene: "OhmsLawCurvesScene",
      caption: {
        en: "Three parts in the same circuit, and only one obeys Ohm's law. At 3 V the 100 Ω resistor carries 30 mA, and its graph is a straight line. Put in the lamp or the LED, move the voltage, and watch the dashed line swing: its slope shows V ÷ I, which no longer stays the same. The supply stops at 2.05 V for the LED, because much more would soon burn it out.",
        he: "שלושה רכיבים באותו מעגל, ורק אחד מציית לחוק אוהם. ב־⁦3 V⁩ זורמים בנגד של ⁦100 Ω⁩ ⁦30 mA⁩, והגרף שלו הוא קו ישר. הכניסו את הנורה או את הלד, שנו את המתח, וראו איך הקו המקווקו מסתובב: השיפוע שלו מראה את ⁦V ÷ I⁩, שכבר לא נשאר קבוע. עם הלד הספק נעצר ב־⁦2.05 V⁩, כי הרבה יותר מזה היה שורף אותו מהר.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What volts, amperes and ohms mean", he: "מה פירוש וולט, אמפר ואוהם" },
      blocks: [
        {
          en: "Water in a pipe is the usual picture. Voltage is like the difference in pressure between the two ends, current is like the litres that pass each second, and resistance is like the narrowness of the pipe. Push harder and more water flows. Make the pipe longer or thinner and less does.",
          he: "התמונה הרגילה היא מים בצינור. המתח דומה להפרש הלחצים בין שני הקצוות, הזרם דומה לליטרים שעוברים בכל שנייה, וההתנגדות דומה לצרות של הצינור. דחפו חזק יותר, ויזרמו יותר מים. עשו את הצינור ארוך או דק יותר, ויזרמו פחות.",
        },
        {
          en: "The units fit together. One [[term:ampere-unit|ampere]] is one coulomb of charge per second. One [[term:volt|volt]] gives each coulomb one [[term:joule|joule]] of energy. One ohm is the resistance that needs one volt to drive one ampere. Voltage is always measured *between* two points, so a single point has no voltage by itself, just as a pipe needs two ends to have a pressure difference.",
          he: "היחידות מתאימות זו לזו. [[term:ampere-unit|אמפר]] אחד הוא קולון אחד של מטען בשנייה. [[term:volt|וולט]] אחד נותן לכל קולון [[term:joule|ג׳אול]] אחד של אנרגיה. אוהם אחד היא ההתנגדות שדורשת וולט אחד כדי להניע אמפר אחד. מתח נמדד תמיד *בין* שתי נקודות, ולכן לנקודה אחת לבדה אין מתח, בדיוק כמו שצינור צריך שני קצוות כדי שיהיה הפרש לחצים.",
        },
        {
          heading: { en: "Where the water picture fails", he: "איפה תמונת המים נכשלת" },
        },
        {
          en: "Cut a pipe and water pours out. Cut a wire and the current stops everywhere in the loop. Water drags mainly on the walls of the pipe, while electrons are held back all through the metal, more like water in a pipe packed with sand. And doubling the width of a pipe lets about sixteen times as much smooth flow through, while a wire of twice the width carries only four times the current.",
          he: "חתכו צינור, והמים נשפכים החוצה. חתכו תיל, והזרם נפסק בכל המעגל. מים נגררים בעיקר על דופנות הצינור, ואילו אלקטרונים מעוכבים בכל נפח המתכת, יותר כמו מים בצינור מלא חול. והכפלת רוחב הצינור מעבירה פי 16 בערך מים בזרימה חלקה, אבל תיל ברוחב כפול מעביר רק פי ארבעה זרם.",
        },
      ],
    },
    {
      title: { en: "Using V = IR: kettle, charger and LED", he: "שימוש ב־⁦V = IR⁩: קומקום, מטען ולד" },
      blocks: [
        {
          en: "The formula has three forms, and the *Ohm's law triangle* is a way to remember them. Write V at the top and I and R side by side below. Cover the one you want: V is I × R, I is V ÷ R, and R is V ÷ I. It helps memory only. The physics is in the claim that R stays the same when V changes.",
          he: "לנוסחה שלוש צורות, ו*משולש אוהם* הוא דרך לזכור אותן. כתבו V למעלה, ומתחתיו I ו־R זה ליד זה. כסו את מה שאתם מחפשים: V הוא ⁦I × R⁩, I הוא ⁦V ÷ R⁩, ו־R הוא ⁦V ÷ I⁩. זה עוזר רק לזיכרון. הפיזיקה נמצאת בטענה ש־R לא משתנה כש־V משתנה.",
        },
        {
          en: "To find the energy used, add one more formula. [[term:power|Power]] is voltage times current, $P = VI$, in watts. It holds for every part, whether or not it obeys Ohm's law.",
          he: "כדי למצוא כמה אנרגיה נצרכת, הוסיפו נוסחה אחת. [[term:power|הספק]] הוא מתח כפול זרם, $P = VI$, בוואט. זה נכון לכל רכיב, בין שהוא מציית לחוק אוהם ובין שלא.",
        },
        {
          en: "**A kettle.** A 3,000 W kettle on a 230 V supply draws 3,000 ÷ 230 = 13 A. Its element therefore has a resistance of 230 ÷ 13 = 17.6 Ω. On 120 V the same element would draw only 6.8 A and give about 820 W, a little over a quarter of the heat. Halving the voltage halves the current too, so the power falls twice over.",
          he: "**קומקום.** קומקום של ⁦3,000 W⁩ ברשת של ⁦230 V⁩ צורך ⁦3,000 ÷ 230 = 13 A⁩. לכן התנגדות גוף החימום שלו היא ⁦230 ÷ 13 = 17.6 Ω⁩. ב־⁦120 V⁩ אותו גוף חימום היה צורך רק ⁦6.8 A⁩ ונותן ⁦820 W⁩ בערך, קצת יותר מרבע מהחום. כשחוצים את המתח נחצה גם הזרם, ולכן ההספק קטן פעמיים.",
        },
        {
          en: "**A phone charger.** A charger marked 5 V, 2 A keeps its output at 5 V and can supply *up to* 2 A. The phone decides how much it takes. A charger marked 3 A is therefore no danger to a phone that asks for 1 A, as long as the voltage is right.",
          he: "**מטען לטלפון.** מטען שרשום עליו ⁦5 V, 2 A⁩ שומר על ⁦5 V⁩ ביציאה ויכול לספק *עד* ⁦2 A⁩. הטלפון מחליט כמה הוא לוקח. לכן מטען שרשום עליו ⁦3 A⁩ לא מסכן טלפון שמבקש ⁦1 A⁩, כל עוד המתח נכון.",
        },
        {
          en: "**A resistor for an LED.** A red LED runs at about 2 V and 20 mA. To light it from a 9 V battery, a [[term:resistor|resistor]] in line with it has to take up the other 7 V. At 20 mA that calls for 7 ÷ 0.02 = 350 Ω, or a little more. Notice that the law is used on the resistor, not on the LED.",
          he: "**נגד ללד.** לד אדום עובד ב־⁦2 V⁩ וב־⁦20 mA⁩ בערך. כדי להדליק אותו מסוללה של ⁦9 V⁩, [[term:resistor|נגד]] שמחובר איתו בטור צריך לקחת על עצמו את ⁦7 V⁩ הנותרים. ב־⁦20 mA⁩ זה דורש ⁦7 ÷ 0.02 = 350 Ω⁩, או קצת יותר. שימו לב שמפעילים את החוק על הנגד, לא על הלד.",
        },
      ],
    },
    {
      title: { en: "Why it is not a law for everything", he: "למה זה לא חוק לכל דבר" },
      blocks: [
        {
          en: "Resistance can be defined for anything as voltage divided by current. That is only a ratio. Ohm's law is the stronger statement that the ratio does not depend on the voltage. It was found by experiment, and it fails for many useful things.",
          he: "אפשר להגדיר התנגדות לכל דבר כמתח חלקי זרם. זה רק יחס. חוק אוהם הוא הטענה החזקה יותר, שהיחס לא תלוי במתח. הוא נמצא בניסוי, והוא לא מתקיים בהרבה דברים שימושיים.",
        },
        {
          heading: { en: "A light bulb", he: "נורת להט" },
        },
        {
          en: "A tungsten filament has to glow at well over 2,000 °C to give useful light, and hot tungsten resists much more than cold. A 100 W bulb made for 120 V has about 144 Ω when lit and only about 9.5 Ω when cold. So at the moment you switch it on it draws far more current than a second later. The lamp in the figure is a small one, but it behaves the same way. At 1 V it has 44 Ω and at 6 V it has 100 Ω.",
          he: "חוט להט מטונגסטן צריך לזהור הרבה מעל ⁦2,000 °C⁩ כדי לתת אור שימושי, וטונגסטן חם מתנגד הרבה יותר מקר. לנורה של ⁦100 W⁩ שמיועדת ל־⁦120 V⁩ יש ⁦144 Ω⁩ בערך כשהיא דולקת ורק ⁦9.5 Ω⁩ בערך כשהיא קרה. לכן ברגע ההדלקה היא צורכת הרבה יותר זרם משנייה אחר כך. הנורה באיור קטנה, אבל מתנהגת באותה דרך. ב־⁦1 V⁩ יש לה ⁦44 Ω⁩ וב־⁦6 V⁩ יש לה ⁦100 Ω⁩.",
        },
        {
          heading: { en: "Diodes and LEDs", he: "דיודות ולדים" },
        },
        {
          en: "A diode lets current through in one direction only, and even there it needs a certain voltage first. For a red LED that is 1.7 to 2 V. In the figure, going from 1.80 V to 2.00 V, a rise of one ninth, multiplies the current by nine. This is why an LED needs a resistor or a circuit that limits the current.",
          he: "דיודה מעבירה זרם בכיוון אחד בלבד, וגם שם היא צריכה קודם מתח מסוים. ללד אדום הוא 1.7 עד ⁦2 V⁩. באיור, מעבר מ־⁦1.80 V⁩ ל־⁦2.00 V⁩, עלייה של תשיעית, מכפיל את הזרם פי תשעה. לכן לד צריך נגד או מעגל שמגביל את הזרם.",
        },
        {
          heading: { en: "Skin", he: "עור" },
        },
        {
          en: "Nearly all of the body's resistance is in the dry outer layer of the skin, and it is not a fixed number. It falls when the skin is wet, and it also falls as the voltage rises. So nobody can work out a safe voltage from one reading with a meter.",
          he: "כמעט כל ההתנגדות של הגוף נמצאת בשכבה החיצונית היבשה של העור, והיא לא מספר קבוע. היא יורדת כשהעור רטוב, ויורדת גם כשהמתח עולה. לכן איש לא יכול לחשב מתח בטוח מקריאה אחת של מד.",
        },
      ],
    },
    {
      title: { en: "What sets the resistance of a wire", he: "מה קובע את ההתנגדות של תיל" },
      blocks: [
        {
          en: "Three things: length, thickness and material. A wire twice as long has twice the resistance. A wire twice as thick has four times the cross-section and a quarter of the resistance. The material enters through its *resistivity*, written ρ, which lets us compare metals fairly. Nichrome, the alloy in toasters and hair dryers, has about 60 times the resistivity of copper. That is why the heating wire glows while the copper cord that feeds it stays cool, though both carry the same current.",
          he: "שלושה דברים: אורך, עובי וחומר. לתיל ארוך פי שניים יש התנגדות כפולה. לתיל עבה פי שניים יש שטח חתך גדול פי ארבעה ורבע מההתנגדות. החומר נכנס דרך *ההתנגדות הסגולית* שלו, שמסומנת ρ ומאפשרת להשוות מתכות באופן הוגן. לניכרום, הסגסוגת שבמצנמים ובמייבשי שיער, יש התנגדות סגולית גדולה פי 60 בערך משל נחושת. לכן תיל החימום לוהט וכבל הנחושת שמזין אותו נשאר קר, אף שבשניהם זורם אותו זרם.",
        },
        {
          scene: "WireResistanceScene",
          caption: {
            en: "Resistance of a wire against its length and its thickness. Five metres of copper, half a millimetre thick, have 0.43 Ω. Against length the graph is a straight line. Against thickness it falls steeply, because the cross-section grows with the square of the diameter. Change the material and look at the numbers on the axis.",
            he: "ההתנגדות של תיל מול האורך והעובי שלו. לחמישה מטרים של נחושת בעובי חצי מילימטר יש ⁦0.43 Ω⁩. מול האורך הגרף הוא קו ישר. מול העובי הוא צונח בתלילות, כי שטח החתך גדל עם ריבוע הקוטר. החליפו חומר והסתכלו על המספרים שעל הציר.",
          },
        },
        {
          heading: { en: "How temperature changes it", he: "איך הטמפרטורה משנה אותה" },
        },
        {
          en: "Near room temperature, copper gains about 0.4% for every degree. A copper coil that warms from 20 °C to 70 °C has a fifth more resistance. Thermometers made from platinum wire use the same effect. Silicon and other semiconductors go the other way, because warmth sets more charge free to move. Alloys such as constantan barely change, which makes them good for precise resistors. Some materials lose their resistance completely when they are cold enough. [[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] first saw this in 1911, in mercury at about 4 K.",
          he: "ליד טמפרטורת החדר ההתנגדות של נחושת גדלה ב־0.4% בערך לכל מעלה. לסליל נחושת שמתחמם מ־⁦20 °C⁩ ל־⁦70 °C⁩ יש התנגדות גדולה בחמישית. מדי טמפרטורה מתיל פלטינה משתמשים באותה תופעה. צורן ומוליכים למחצה אחרים הולכים בכיוון ההפוך, כי החום משחרר יותר מטען לתנועה. סגסוגות כמו קונסטנטן כמעט לא משתנות, ולכן הן טובות לנגדים מדויקים. יש חומרים שמאבדים את ההתנגדות לגמרי כשהם קרים מספיק. [[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] ראה זאת לראשונה ב־1911, בכספית ב־⁦4 K⁩ בערך.",
        },
      ],
    },
    {
      title: { en: "Why metals obey it", he: "למה מתכות מצייתות לו" },
      blocks: [
        {
          en: "In a metal some electrons are free to move. They dart about in all directions, in copper at about 1,570 km/s, and go nowhere on average. A voltage adds a slight push one way. Electrons speed up, hit something, lose the extra motion and start again. What remains is a slow *drift* along the wire. A voltage twice as high pushes twice as hard, the drift is twice as fast, and twice the current flows.",
          he: "במתכת יש אלקטרונים שחופשיים לנוע. הם מתרוצצים בכל הכיוונים, בנחושת ב־⁦1,570 km/s⁩ בערך, ובממוצע לא מגיעים לשום מקום. מתח מוסיף דחיפה קלה לכיוון אחד. אלקטרונים מאיצים, פוגעים במשהו, מאבדים את התוספת ומתחילים מחדש. מה שנשאר הוא *סחיפה* איטית לאורך התיל. מתח כפול דוחף חזק פי שניים, הסחיפה מהירה פי שניים, וזורם זרם כפול.",
        },
        {
          en: "That argument needs one more thing: the time between collisions must not depend on the push. In a metal it does not, because the drift is so tiny beside the speed the electrons already have. In a copper wire 2 mm thick carrying 1 A, they drift at 0.023 mm per second, or about 8 cm in an hour. A lamp still lights at once, because the push travels along the wire at a good part of the speed of light and sets electrons moving everywhere in the circuit.",
          he: "הטיעון הזה צריך עוד דבר אחד: הזמן בין התנגשויות לא יכול להיות תלוי בדחיפה. במתכת הוא לא תלוי בה, כי הסחיפה זעירה כל כך לעומת המהירות שכבר יש לאלקטרונים. בתיל נחושת בעובי ⁦2 mm⁩ שנושא ⁦1 A⁩ הם נסחפים ב־⁦0.023 mm⁩ בשנייה, ⁦8 cm⁩ בשעה בערך. נורה בכל זאת נדלקת מיד, כי הדחיפה עוברת לאורך התיל בחלק ניכר ממהירות האור ומזיזה אלקטרונים בכל המעגל.",
        },
        {
          en: "Paul Drude proposed this picture in 1900, with electrons bouncing off the atoms. Quantum physics later corrected it. A perfectly regular row of atoms would not stop electrons at all. They are scattered by flaws and by the trembling of the atoms, and that trembling grows with heat. Hence the rise of resistance with temperature. The law itself holds down to very small sizes. In 2012 it was confirmed in silicon wires four atoms wide and one atom high.",
          he: "פאול דרודה הציע את התמונה הזאת ב־1900, עם אלקטרונים שמתנגשים באטומים. פיזיקת הקוונטים תיקנה אותה אחר כך. שורה סדירה לגמרי של אטומים לא הייתה עוצרת אלקטרונים כלל. הם מתפזרים בגלל פגמים ובגלל הרעידות של האטומים, והרעידות האלה גדלות עם החום. מכאן עליית ההתנגדות עם הטמפרטורה. החוק עצמו מתקיים עד גדלים קטנים מאוד. ב־2012 הוא אושר בתילי צורן ברוחב ארבעה אטומים ובגובה אטום אחד.",
        },
      ],
    },
    {
      title: { en: "Is it the volts or the amps that hurt?", he: "מה פוגע, הוולט או האמפר?" },
      blocks: [
        {
          en: "Both matter, because one drives the other. The harm is done by current through the body, above all through the heart, and by how long it lasts. But it is the voltage that pushes the current through. The saying that *only the amps kill* makes people careless about voltage, and that is dangerous.",
          he: "שניהם חשובים, כי אחד מניע את השני. הנזק נגרם מזרם שעובר בגוף, מעל הכול דרך הלב, ומהזמן שהוא נמשך. אבל המתח הוא שדוחף את הזרם. האמירה *רק האמפרים הורגים* גורמת לאנשים לזלזל במתח, וזה מסוכן.",
        },
        {
          en: "About 1 mA can be felt. From roughly 5 to 30 mA muscles can cramp, so that a person cannot let go. Alternating current of as little as 30 mA through the chest for more than a second can stop the heart from beating properly. A kettle uses over 400 times that. Dry skin may offer 100,000 Ω and wet or broken skin only 1,000 Ω, so the same socket can give a tingle one day and kill on another.",
          he: "⁦1 mA⁩ בערך כבר מורגש. בין 5 ל־⁦30 mA⁩ בערך השרירים עלולים להתכווץ כך שאי אפשר להרפות. זרם חילופין של ⁦30 mA⁩ בלבד דרך בית החזה במשך יותר משנייה עלול לשבש את פעימות הלב. קומקום צורך יותר מפי 400 מזה. לעור יבש יכולה להיות התנגדות של ⁦100,000 Ω⁩ ולעור רטוב או פצוע רק ⁦1,000 Ω⁩, ולכן אותו שקע יכול לתת עקצוץ ביום אחד ולהרוג ביום אחר.",
        },
        {
          en: "Treat mains electricity as deadly, always. Keep it away from water, and leave repairs to an electrician. If someone is being shocked, do not touch them. Switch off the power first and call the emergency services.",
          he: "התייחסו לחשמל הביתי כאל דבר קטלני, תמיד. הרחיקו אותו ממים, והשאירו תיקונים לחשמלאי. אם מישהו מתחשמל, אל תיגעו בו. נתקו קודם את החשמל והזעיקו את שירותי החירום.",
        },
      ],
    },
    {
      title: { en: "How Ohm found it", he: "איך אוהם מצא אותו" },
      blocks: [
        {
          en: "[[person:georg-ohm|Georg Ohm]] was a schoolteacher in Cologne with a good physics laboratory. He hung a magnet over a wire and used its twist to measure the current. At first he used a chemical battery, whose strength would not stay steady, and his first paper, in 1825, gave a wrong formula. He then switched to a *thermocouple*: bismuth joined to copper, with one joint in boiling water and the other in ice. The steady temperatures gave a steady voltage.",
          he: "[[person:georg-ohm|גאורג אוהם]] היה מורה בבית ספר בקלן, עם מעבדת פיזיקה טובה. הוא תלה מגנט מעל תיל ומדד את הזרם לפי הסיבוב שלו. בהתחלה השתמש בסוללה כימית, שעוצמתה לא נשארה יציבה, והמאמר הראשון שלו, מ־1825, נתן נוסחה שגויה. אז עבר ל*צמד תרמי*: ביסמוט מחובר לנחושת, כשחיבור אחד במים רותחים והשני בקרח. הטמפרטורות הקבועות נתנו מתח קבוע.",
        },
        {
          en: "With test wires of different lengths he found in 1826 that the current follows a ÷ (b + x). Here x is the length of the wire, a depends on the source, and b stands for the rest of the circuit, the source included. That last term was the key. In 1825 Peter Barlow had measured carefully and concluded that current falls with the *square root* of the length. He had left out the resistance of his battery.",
          he: "עם תילים באורכים שונים הוא מצא ב־1826 שהזרם הוא ⁦a ÷ (b + x)⁩. כאן x הוא אורך התיל, a תלוי במקור, ו־b מייצג את שאר המעגל, כולל המקור. האיבר האחרון היה המפתח. ב־1825 מדד פיטר ברלו בקפידה והסיק שהזרם יורד עם *השורש הריבועי* של האורך. הוא השמיט את ההתנגדות של הסוללה שלו.",
        },
        {
          en: "In 1827 Ohm put everything into a book, *The Galvanic Circuit Investigated Mathematically*. It leaned on theory and said little about his experiments, which did not help. One German review called it “a web of naked fancies”. He had hoped for a university post, none came, and in 1828 he resigned from his school. Recognition came slowly, and from abroad as well. The Royal Society in London gave him its Copley Medal in 1841.",
          he: "ב־1827 הכניס אוהם הכול לספר, *המעגל הגלווני בעיבוד מתמטי*. הספר נשען על תאוריה ואמר מעט על הניסויים, וזה לא עזר. ביקורת גרמנית אחת קראה לו ״מארג של דמיונות עירומים״. הוא קיווה למשרה באוניברסיטה, שום משרה לא הגיעה, וב־1828 התפטר מבית הספר. ההכרה באה לאט, וגם מחוץ לארצו. החברה המלכותית בלונדון נתנה לו את מדליית קופלי ב־1841.",
        },
        {
          en: "Someone had been there before him. In 1781 [[person:henry-cavendish|Henry Cavendish]] sent the charge of Leyden jars through tubes of salt water and then through his own body, and compared the shocks he felt. He concluded that the current grew in step with the voltage, but told no one. [[person:james-clerk-maxwell|James Clerk Maxwell]] published the notes in 1879 and called them the first experimental proof of Ohm's law. Historians are more careful. The readings were few, and Cavendish made slips in working them out.",
          he: "מישהו היה שם לפניו. ב־1781 העביר [[person:henry-cavendish|הנרי קוונדיש]] את המטען של צנצנות ליידן דרך צינורות של מי מלח ואחר כך דרך גופו שלו, והשווה בין המכות שהרגיש. הוא הסיק שהזרם גדל יחד עם המתח, אבל לא סיפר לאיש. [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] פרסם את הרשימות ב־1879 וקרא להן ההוכחה הניסויית הראשונה של חוק אוהם. היסטוריונים זהירים יותר. הקריאות היו מעטות, וקוונדיש טעה פה ושם בחישוב.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "V = I R, \\qquad I = \\frac{V}{R}, \\qquad R = \\frac{V}{I}",
      text: {
        en: "Ohm's law in its three forms. V is the voltage across the part in volts, I the current through it in amperes, R its resistance in ohms. Use it only where R stays fixed.",
        he: "חוק אוהם בשלוש צורותיו. V הוא המתח על הרכיב בוולט, I הזרם דרכו באמפר, ו־R ההתנגדות שלו באוהם. השתמשו בו רק במקום ש־R נשאר קבוע.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    },
    {
      tex: "P = V I = I^2 R = \\frac{V^2}{R}",
      text: {
        en: "Power in watts. The first form holds for any part. The other two put Ohm's law into it: at twice the voltage, a resistor gives four times the heat.",
        he: "הספק בוואט. הצורה הראשונה נכונה לכל רכיב. שתי האחרות מכניסות אליה את חוק אוהם: במתח כפול, נגד נותן פי ארבעה חום.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    },
    {
      tex: "R = \\frac{\\rho L}{A}",
      text: {
        en: "Resistance of a wire of length L and cross-section A. The resistivity ρ belongs to the material. Ten metres of copper wire 1 mm thick have 0.21 Ω.",
        he: "ההתנגדות של תיל באורך L ובשטח חתך A. ההתנגדות הסגולית ρ שייכת לחומר. לעשרה מטרים של תיל נחושת בעובי ⁦1 mm⁩ יש ⁦0.21 Ω⁩.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    },
    {
      tex: "R = R_0\\,\\bigl(1 + \\alpha\\,(T - T_0)\\bigr)",
      text: {
        en: "How resistance changes with temperature, for changes that are not too large. For copper α is 0.0039 per degree.",
        he: "איך ההתנגדות משתנה עם הטמפרטורה, לשינויים לא גדולים מדי. לנחושת α הוא 0.0039 למעלה.",
      },
    },
    {
      tex: "J = \\sigma E, \\qquad \\sigma = \\frac{n e^2 \\tau}{m}",
      text: {
        en: "The law at a single point of a material: current per area follows the electric field. Drude's formula gives the conductivity σ = 1/ρ from the number n of free electrons per volume, their charge e, their mass m and the mean time τ between collisions.",
        he: "החוק בנקודה אחת של חומר: הזרם ליחידת שטח הולך לפי השדה החשמלי. הנוסחה של דרודה נותנת את המוליכות ⁦σ = 1/ρ⁩ ממספר האלקטרונים החופשיים ליחידת נפח n, המטען שלהם e, המסה שלהם m והזמן הממוצע τ בין התנגשויות.",
      },
    },
  ],
  table: {
    title: { en: "Resistivity of common materials", he: "ההתנגדות הסגולית של חומרים נפוצים" },
    intro: {
      en: "At 20 °C. The third column is calculated: the resistance of a piece 1 m long with a cross-section of 1 mm². The last column gives the change near room temperature. Values for alloys, glass and rubber vary with the exact make.",
      he: "ב־⁦20 °C⁩. העמודה השלישית מחושבת: ההתנגדות של חתיכה באורך ⁦1 m⁩ ובשטח חתך ⁦1 mm²⁩. העמודה האחרונה נותנת את השינוי ליד טמפרטורת החדר. הערכים לסגסוגות, לזכוכית ולגומי משתנים לפי ההרכב המדויק.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "Resistivity (Ω·m)", he: "התנגדות סגולית (⁦Ω·m⁩)" },
      { en: "1 m of 1 mm²", he: "⁦1 m⁩ של ⁦1 mm²⁩" },
      { en: "Change per °C", he: "שינוי לכל ⁦°C⁩" },
    ],
    rows: [
      [{ en: "Silver", he: "כסף" }, "1.59 × 10⁻⁸", "0.016 Ω", "+0.38%"],
      [{ en: "Copper", he: "נחושת" }, "1.68 × 10⁻⁸", "0.017 Ω", "+0.39%"],
      [{ en: "Gold", he: "זהב" }, "2.44 × 10⁻⁸", "0.024 Ω", "+0.34%"],
      [{ en: "Aluminium", he: "אלומיניום" }, "2.65 × 10⁻⁸", "0.027 Ω", "+0.39%"],
      [{ en: "Tungsten", he: "טונגסטן" }, "5.60 × 10⁻⁸", "0.056 Ω", "+0.45%"],
      [{ en: "Iron", he: "ברזל" }, "9.71 × 10⁻⁸", "0.097 Ω", "+0.65%"],
      [{ en: "Platinum", he: "פלטינה" }, "1.06 × 10⁻⁷", "0.11 Ω", "+0.39%"],
      [
        { en: "Constantan (copper and nickel)", he: "קונסטנטן (נחושת וניקל)" },
        "4.9 × 10⁻⁷",
        "0.49 Ω",
        { en: "almost none", he: "כמעט אין" },
      ],
      [{ en: "Mercury", he: "כספית" }, "9.8 × 10⁻⁷", "0.98 Ω", "+0.09%"],
      [
        { en: "Nichrome (heating wire)", he: "ניכרום (תיל חימום)" },
        "1.0 × 10⁻⁶",
        "1.0 Ω",
        "+0.04%",
      ],
      [{ en: "Sea water", he: "מי ים" }, "0.21", "210 kΩ", "—"],
      [
        { en: "Silicon, pure", he: "צורן טהור" },
        "2,300",
        "2.3 GΩ",
        { en: "falls fast", he: "יורדת מהר" },
      ],
      [
        { en: "Glass", he: "זכוכית" },
        "10⁹–10¹⁴",
        { en: "over 10¹⁵ Ω", he: "מעל ⁦10¹⁵ Ω⁩" },
        "—",
      ],
      [
        { en: "Hard rubber", he: "גומי קשה" },
        "10¹³–10¹⁶",
        { en: "over 10¹⁹ Ω", he: "מעל ⁦10¹⁹ Ω⁩" },
        "—",
      ],
    ],
  },
  timeline: [
    {
      year: "1781",
      title: { en: "Cavendish compares shocks", he: "קוונדיש משווה מכות חשמל" },
      text: {
        en: "[[person:henry-cavendish|Henry Cavendish]] finds that current keeps step with voltage in salt water, using his own body as the meter. He does not publish it.",
        he: "[[person:henry-cavendish|הנרי קוונדיש]] מוצא שבמי מלח הזרם גדל יחד עם המתח, כשגופו שלו משמש מד. הוא לא מפרסם זאת.",
      },
    },
    {
      year: "1825",
      title: { en: "Barlow's wrong law", he: "החוק השגוי של ברלו" },
      text: {
        en: "Peter Barlow proposes that current falls with the square root of the length of the wire, and decides that a long-distance telegraph is hopeless.",
        he: "פיטר ברלו מציע שהזרם יורד עם השורש הריבועי של אורך התיל, ומסיק שטלגרף למרחקים ארוכים הוא חסר סיכוי.",
      },
    },
    {
      year: "1826",
      title: { en: "Ohm's experiments", he: "הניסויים של אוהם" },
      text: {
        en: "[[person:georg-ohm|Georg Ohm]], using a thermocouple as a steady source, publishes the right relation between current, source and length of wire.",
        he: "[[person:georg-ohm|גאורג אוהם]], עם צמד תרמי כמקור יציב, מפרסם את הקשר הנכון בין הזרם, המקור ואורך התיל.",
      },
    },
    {
      year: "1827",
      title: { en: "The book", he: "הספר" },
      text: {
        en: "*Die galvanische Kette, mathematisch bearbeitet* sets out the full theory. German physicists receive it with little enthusiasm.",
        he: "הספר ⁦*Die galvanische Kette, mathematisch bearbeitet*⁩ מציג את התאוריה המלאה. הפיזיקאים בגרמניה מקבלים אותו בלי התלהבות.",
      },
    },
    {
      year: "1841",
      title: { en: "The Copley Medal", he: "מדליית קופלי" },
      text: {
        en: "The Royal Society in London honours Ohm for his researches into the laws of electric currents. The University of Munich gives him a chair of physics only in 1852, two years before his death.",
        he: "החברה המלכותית בלונדון מכבדת את אוהם על מחקריו בחוקי הזרמים החשמליים. אוניברסיטת מינכן נותנת לו קתדרה לפיזיקה רק ב־1852, שנתיים לפני מותו.",
      },
    },
    {
      year: "1845",
      title: { en: "From one wire to whole networks", he: "מתיל אחד לרשתות שלמות" },
      text: {
        en: "[[person:gustav-kirchhoff|Gustav Kirchhoff]] states the two rules that extend Ohm's law to circuits with many branches.",
        he: "[[person:gustav-kirchhoff|גוסטב קירכהוף]] מנסח את שני הכללים שמרחיבים את חוק אוהם למעגלים עם ענפים רבים.",
      },
    },
    {
      year: "1861",
      title: { en: "Units named after scientists", he: "יחידות על שם מדענים" },
      text: {
        en: "Latimer Clark and Charles Bright suggest names such as *ohma*, *volt* and *farad*. The British Association sets up a committee on a standard of resistance, which Maxwell later joins. In 1881 an international congress defines the ohm by a column of mercury.",
        he: "לטימר קלארק וצ׳ארלס ברייט מציעים שמות כמו *אוהמה*, *וולט* ו*פאראד*. האגודה הבריטית מקימה ועדה לתקן של התנגדות, שמקסוול מצטרף אליה אחר כך. ב־1881 קונגרס בינלאומי מגדיר את האוהם לפי עמודת כספית.",
      },
    },
    {
      year: "1900",
      title: { en: "Drude explains it with electrons", he: "דרודה מסביר אותו באלקטרונים" },
      text: {
        en: "Three years after the discovery of the electron, Paul Drude treats the free electrons of a metal as a gas and derives its conductivity.",
        he: "שלוש שנים אחרי גילוי האלקטרון, פאול דרודה מתייחס לאלקטרונים החופשיים במתכת כאל גז ומחשב את המוליכות שלה.",
      },
    },
    {
      year: "1911",
      title: { en: "Resistance vanishes", he: "ההתנגדות נעלמת" },
      text: {
        en: "[[person:heike-kamerlingh-onnes|Heike Kamerlingh Onnes]] cools mercury with liquid helium and sees its resistance drop suddenly to nothing. It is the discovery of superconductivity.",
        he: "[[person:heike-kamerlingh-onnes|הייקה קמרלינג אונס]] מקרר כספית בהליום נוזלי ורואה את ההתנגדות שלה צונחת בבת אחת לאפס. זה גילוי מוליכות־העל.",
      },
    },
    {
      year: "1980",
      title: { en: "A resistance set by nature", he: "התנגדות שהטבע קובע" },
      text: {
        en: "Klaus von Klitzing finds that the Hall resistance of a thin layer in a strong magnetic field takes exact values, set only by Planck's constant and the charge of the electron.",
        he: "קלאוס פון קליצינג מוצא שהתנגדות הול של שכבה דקה בשדה מגנטי חזק מקבלת ערכים מדויקים, שנקבעים רק לפי קבוע פלאנק ומטען האלקטרון.",
      },
    },
    {
      year: "2019",
      title: { en: "The ohm rests on constants", he: "האוהם נשען על קבועים" },
      text: {
        en: "On 20 May the SI units are redefined. Planck's constant and the electron's charge get exact values, which fixes von Klitzing's resistance at 25,812.807… Ω. Laboratories can make an exact ohm from it.",
        he: "ב־20 במאי מוגדרות מחדש יחידות ⁦SI⁩. קבוע פלאנק ומטען האלקטרון מקבלים ערכים מדויקים, וזה קובע את ההתנגדות של פון קליצינג ל־⁦25,812.807… Ω⁩. מעבדות יכולות ליצור ממנה אוהם מדויק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is Ohm's law in simple terms?", he: "מהו חוק אוהם במילים פשוטות?" },
      answer: {
        en: "More push, more flow. The current through a wire grows in proportion to the voltage across it, and the resistance says how much voltage each ampere needs.",
        he: "יותר דחיפה, יותר זרימה. הזרם דרך תיל גדל ביחס ישר למתח שעליו, וההתנגדות אומרת כמה מתח צריך לכל אמפר.",
      },
    },
    {
      question: {
        en: "How do I calculate current from voltage and resistance?",
        he: "איך מחשבים זרם ממתח ומהתנגדות?",
      },
      answer: {
        en: "Divide: current = voltage ÷ resistance. With 12 V across 240 Ω the current is 12 ÷ 240 = 0.05 A, or 50 mA. Use volts and ohms, and the answer comes out in amperes.",
        he: "מחלקים: זרם = מתח חלקי התנגדות. עם ⁦12 V⁩ על ⁦240 Ω⁩ הזרם הוא ⁦12 ÷ 240 = 0.05 A⁩, שהם ⁦50 mA⁩. השתמשו בוולט ובאוהם, והתשובה תצא באמפר.",
      },
    },
    {
      question: { en: "Why is current written as I?", he: "למה מסמנים זרם באות I?" },
      answer: {
        en: "From the French *intensité du courant*, the strength of the current, a term used by [[person:andre-marie-ampere|Ampère]].",
        he: "מהביטוי הצרפתי ⁦*intensité du courant*⁩, עוצמת הזרם, שבו השתמש [[person:andre-marie-ampere|אמפר]].",
      },
    },
    {
      question: {
        en: "What does it mean if a material is ohmic?",
        he: "מה זה אומר שחומר הוא אוהמי?",
      },
      answer: {
        en: "Its resistance is the same at every voltage, so its graph of current against voltage is a straight line through zero. Metals at a steady temperature are ohmic. Lamps, diodes and LEDs are not.",
        he: "ההתנגדות שלו זהה בכל מתח, ולכן הגרף של הזרם מול המתח הוא קו ישר דרך האפס. מתכות בטמפרטורה קבועה הן אוהמיות. נורות להט, דיודות ולדים לא.",
      },
    },
    {
      question: { en: "Does Ohm's law work for AC?", he: "האם חוק אוהם עובד בזרם חילופין?" },
      answer: {
        en: "For a heater or a resistor, yes, at every instant. Coils and capacitors also shift the current in time, so there the resistance is replaced by [[term:impedance|impedance]], which depends on the frequency.",
        he: "לגוף חימום או לנגד כן, בכל רגע. סלילים וקבלים גם מזיזים את הזרם בזמן, ולכן שם במקום ההתנגדות באה [[term:impedance|עכבה]], שתלויה בתדירות.",
      },
    },
    {
      question: {
        en: "What happens when the resistance is almost zero?",
        he: "מה קורה כשההתנגדות כמעט אפס?",
      },
      answer: {
        en: "The law then predicts a huge current. That is a short circuit. The wires heat up fast, and a fuse or circuit breaker has to cut the supply. In practice the source and its wires have some resistance too, and that limits the current.",
        he: "אז החוק חוזה זרם עצום. זה קצר חשמלי. התילים מתחממים מהר, ונתיך או מפסק צריכים לנתק את האספקה. בפועל גם למקור ולתילים שלו יש התנגדות מסוימת, והיא מגבילה את הזרם.",
      },
    },
    {
      question: {
        en: "Does a higher resistance always mean less heat?",
        he: "האם התנגדות גבוהה יותר תמיד נותנת פחות חום?",
      },
      answer: {
        en: "It depends on what is held fixed. At a fixed voltage, yes: the heat is V²/R, so a kettle that boils faster has a *lower* resistance. At a fixed current it is the other way round, I²R, so in a chain of parts the one with the most resistance gets hottest.",
        he: "תלוי מה נשאר קבוע. במתח קבוע כן: החום הוא ⁦V²/R⁩, ולכן לקומקום שמרתיח מהר יותר יש התנגדות *נמוכה* יותר. בזרם קבוע זה הפוך, ⁦I²R⁩, ולכן בשרשרת של רכיבים נוצר הכי הרבה חום ברכיב עם ההתנגדות הגדולה ביותר.",
      },
    },
  ],
  related: [
    "resistance",
    "resistor",
    "volt",
    "ampere-unit",
    "kirchhoff-voltage-law",
    "voltage-divider",
    "power",
    "current-density",
    "impedance",
  ],
  links: [
    {
      url: "https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_83/December_1913/The_History_of_Ohm's_Law",
      label: {
        en: "The History of Ohm's Law, 1913: Cavendish, Barlow, and Ohm's papers one by one",
        he: "תולדות חוק אוהם, 1913: קוונדיש, ברלו ומאמריו של אוהם אחד אחד",
      },
      publisher: "Popular Science Monthly, via Wikisource",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Ohm/",
      label: {
        en: "Georg Ohm, his life and how his work was received",
        he: "גאורג אוהם, חייו ואיך התקבלה עבודתו",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://www.uni-flensburg.de/en/working-group-physics/histolab/thematical-subsections/electricity/ohms-torsion-balance",
      label: {
        en: "Ohm's torsion balance and thermocouple, rebuilt",
        he: "מאזני הפיתול והצמד התרמי של אוהם, בשחזור",
      },
      publisher: "Europa-Universität Flensburg",
    },
    {
      url: "https://arxiv.org/pdf/1504.07437",
      label: {
        en: "Isobel Falconer on how Maxwell edited Cavendish",
        he: "איזובל פלקונר על איך מקסוול ערך את קוונדיש",
      },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ohm%27s_law",
      label: {
        en: "Ohm's law, its history and its test at atomic size",
        he: "חוק אוהם, תולדותיו והבדיקה שלו בגודל אטומי",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Barlow%27s_law",
      label: { en: "Barlow's law, and why it came out wrong", he: "חוק ברלו, ולמה יצא שגוי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Copley_Medal",
      label: {
        en: "The Copley Medal, with the citation for Ohm",
        he: "מדליית קופלי, עם הנימוק לאוהם",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kirchhoff%27s_circuit_laws",
      label: { en: "Kirchhoff's circuit laws", he: "חוקי המעגלים של קירכהוף" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance",
      label: {
        en: "Resistivity and resistance, with the table of materials",
        he: "התנגדות סגולית והתנגדות, עם טבלת החומרים",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law",
      label: {
        en: "Ohm's law, and parts that do not follow it",
        he: "חוק אוהם, ורכיבים שלא מצייתים לו",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/10-6-household-wiring-and-electrical-safety",
      label: { en: "Household wiring and electrical safety", he: "חיווט ביתי ובטיחות בחשמל" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrical_resistivity_and_conductivity",
      label: {
        en: "Electrical resistivity, with sea water, and what causes it",
        he: "התנגדות סגולית, כולל מי ים, ומה גורם לה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://hypertextbook.com/facts/2004/DeannaStewart.shtml",
      label: {
        en: "Resistivity of tungsten from 300 to 3,400 K",
        he: "ההתנגדות הסגולית של טונגסטן מ־300 עד ⁦3,400 K⁩",
      },
      publisher: "The Physics Factbook",
    },
    {
      url: "https://en.wikipedia.org/wiki/Incandescent_light_bulb",
      label: {
        en: "Light bulbs, and their resistance hot and cold",
        he: "נורות להט, וההתנגדות שלהן בחום ובקור",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/LED_circuit",
      label: { en: "LED circuits and the series resistor", he: "מעגלי לד והנגד הטורי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hydraulic_analogy",
      label: { en: "The water comparison and its limits", he: "ההשוואה למים והגבולות שלה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kettle",
      label: {
        en: "Electric kettles, their power and current",
        he: "קומקומים חשמליים, ההספק והזרם שלהם",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electric_current",
      label: { en: "Electric current, and why its symbol is I", he: "זרם חשמלי, ולמה הסימן שלו הוא I" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Speed_of_electricity",
      label: { en: "How fast a signal travels along a wire", he: "כמה מהר עובר אות לאורך תיל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Nichrome",
      label: { en: "Nichrome and its uses", he: "ניכרום והשימושים שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Drift_velocity",
      label: {
        en: "Drift velocity, with the copper wire worked out",
        he: "מהירות הסחיפה, עם חישוב לתיל נחושת",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Drude_model",
      label: { en: "The Drude model of 1900", he: "מודל דרודה מ־1900" },
      publisher: "Wikipedia",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2763825",
      label: {
        en: "Conduction of current to and through the human body",
        he: "הולכת זרם אל גוף האדם ודרכו",
      },
      publisher: "Eplasty, via PubMed Central",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrical_injury",
      label: {
        en: "Electrical injury, and the resistance of skin",
        he: "פגיעה מחשמל, וההתנגדות של העור",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heike_Kamerlingh_Onnes",
      label: {
        en: "Heike Kamerlingh Onnes and superconductivity",
        he: "הייקה קמרלינג אונס ומוליכות־העל",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Quantum_Hall_effect",
      label: { en: "The quantum Hall effect", he: "אפקט הול הקוונטי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ohm",
      label: { en: "The ohm and its earlier definitions", he: "האוהם וההגדרות הקודמות שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bipm.org/utils/en/pdf/si-mep/SI-App2-ampere.pdf",
      label: {
        en: "Realizing the ampere, the volt and the ohm in the SI since 2019",
        he: "מימוש האמפר, הוולט והאוהם ב־⁦SI⁩ מאז 2019",
      },
      publisher: "BIPM",
    },
  ],
};
