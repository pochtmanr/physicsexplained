import type { TermArticle } from "./types";

const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;
const CLAUSIUS = {
  branchSlug: "thermodynamics",
  topicSlug: "entropy-and-the-clausius-inequality",
} as const;

export const entropy: TermArticle = {
  seo: {
    title: {
      en: "What Is Entropy? Why It Grows and Is Not Just Disorder",
      he: "מהי אנטרופיה? למה היא גדלה ולמה זה לא רק אי־סדר",
    },
    description: {
      en: "Entropy counts the ways the atoms of a thing can be arranged. How it is measured in J/K, when it can fall, and why disorder is a misleading word.",
      he: "אנטרופיה סופרת בכמה דרכים אפשר לסדר את האטומים של דבר. איך מודדים אותה, מתי היא יכולה לרדת, ולמה המילה אי־סדר מטעה.",
    },
  },
  definition: [
    {
      en: "Entropy is a measure of how many ways the atoms of a thing can be arranged, and share out their energy, while the thing as a whole looks the same. The more ways there are, the higher the entropy. It is measured in joules per kelvin.",
      he: "אנטרופיה היא מדד לכמה דרכים יש לסדר את האטומים של דבר, ולחלק ביניהם את האנרגיה, בזמן שהדבר כולו נראה אותו דבר. ככל שיש יותר דרכים, האנטרופיה גבוהה יותר. היא נמדדת בג׳אול לקלווין.",
    },
    {
      en: "Think of a gas let out into an empty box. There is one way for every particle to be in the left half. There are a great many ways for them to be split about evenly. Nothing pushes the gas towards an even split. The particles only fly about, and nearly every arrangement they can stumble into is a spread-out one. That is why entropy tends to grow.",
      he: "חשבו על גז שמשחררים לתוך תיבה ריקה. יש דרך אחת שבה כל החלקיקים נמצאים בחצי השמאלי. יש המון דרכים שבהן הם מתחלקים בערך שווה בשווה. שום דבר לא דוחף את הגז לחלוקה שווה. החלקיקים רק מתעופפים, וכמעט כל סידור שהם עשויים להיקלע אליו הוא סידור מפוזר. לכן האנטרופיה נוטה לגדול.",
    },
    {
      en: "The numbers decide how strict this is. With 4 particles, all of them are on the left one time in 16, so the gas does go back now and then. With 100 it is one time in $2^{100}$, a number with 31 digits. If you could look once a second, you would wait on average about three million million times the age of the universe. A litre of air holds about 25,000 million million million molecules.",
      he: "המספרים קובעים כמה הכלל הזה קשיח. עם 4 חלקיקים, כולם נמצאים משמאל פעם אחת מתוך 16, ולכן הגז אכן חוזר מדי פעם. עם 100 זו פעם אחת מתוך $2^{100}$, מספר בן 31 ספרות. אילו יכולתם להציץ פעם בשנייה, הייתם מחכים בממוצע פי שלושה מיליון מיליון מגיל היקום בערך. בליטר אוויר יש בערך 25,000 מיליון מיליון מיליון מולקולות.",
    },
    {
      scene: "GasSpreadingScene",
      caption: {
        en: "A gas spreads through a box, and its entropy climbs. With 100 particles it rises within seconds and then only trembles just below its highest value. Choose 4 particles and the amber bands mark three times in this minute when all of them are back on the left and the entropy is zero again.",
        he: "גז מתפשט בתיבה, והאנטרופיה שלו עולה. עם 100 חלקיקים היא עולה בתוך שניות ואחר כך רק רועדת מעט מתחת לערך הגבוה ביותר. בחרו 4 חלקיקים, והפסים הענבריים יסמנו שלוש פעמים בדקה הזאת שבהן כולם חזרו שמאלה והאנטרופיה שוב אפס.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Measuring it: heat divided by temperature", he: "איך מודדים: חום חלקי טמפרטורה" },
      blocks: [
        {
          en: "Nobody counts atoms to find the entropy of a kettle. There is a second definition, older than the first, that needs only a heat measurement and a thermometer. When a body takes in [[term:heat|heat]] at a steady temperature, its entropy rises by the heat divided by the temperature, counted in kelvins from [[term:absolute-zero|absolute zero]]. When it gives off heat, its entropy falls by the same rule.",
          he: "איש לא סופר אטומים כדי למצוא את האנטרופיה של קומקום. יש הגדרה שנייה, ותיקה מהראשונה, שדורשת רק מדידת חום ומד טמפרטורה. כשגוף קולט [[term:heat|חום]] בטמפרטורה קבועה, האנטרופיה שלו עולה בכמות החום חלקי הטמפרטורה, שנספרת בקלווין מ[[term:absolute-zero|האפס המוחלט]]. כשהוא פולט חום, האנטרופיה שלו יורדת לפי אותו כלל.",
        },
        {
          en: "Take a 30 g ice cube melting in a room at 20 °C. Melting it takes 10,050 J, all at 0 °C, which is 273 K. The ice gains 10,050 ÷ 273 = 36.8 J/K. The same heat came out of the room at 293 K, so the room lost 10,050 ÷ 293 = 34.3 J/K. The energy balances exactly, but the entropy does not: 2.5 J/K exists now that did not exist before.",
          he: "קחו קוביית קרח של ⁦30 g⁩ שנמסה בחדר של ⁦20 °C⁩. ההמסה דורשת ⁦10,050 J⁩, כולם ב־⁦0 °C⁩, שהם ⁦273 K⁩. הקרח מקבל ⁦10,050 ÷ 273 = 36.8 J/K⁩. אותו חום יצא מהחדר ב־⁦293 K⁩, ולכן החדר איבד ⁦10,050 ÷ 293 = 34.3 J/K⁩. האנרגיה מאוזנת בדיוק, אבל האנטרופיה לא: קיימים עכשיו ⁦2.5 J/K⁩ שלא היו קודם.",
        },
        {
          en: "The cause is the division. A joule counts for more where it is cold. So whenever heat flows from hot to cold, the cold side gains more entropy than the hot side loses. Heat flowing the other way by itself would make the total shrink, and that is never seen. This is the [[term:second-law-of-thermodynamics|second law of thermodynamics]].",
          he: "הסיבה היא החילוק. ג׳אול נחשב יותר במקום קר. לכן בכל פעם שחום זורם מחם לקר, הצד הקר מקבל יותר אנטרופיה ממה שהחם מאבד. חום שהיה זורם מעצמו בכיוון ההפוך היה מקטין את הסכום, ואת זה לא רואים אף פעם. זהו [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]].",
        },
        {
          en: "If the temperature changes on the way, the heat is added up in small steps, each divided by the temperature at that moment. Starting near absolute zero and warming a substance step by step gives its whole entropy. That is where the numbers in the table below come from. The [[/thermodynamics/entropy-and-the-clausius-inequality|topic page on heat over temperature]] shows why the result depends only on the state a thing is in, and not on how it got there.",
          he: "אם הטמפרטורה משתנה בדרך, מחברים את החום במנות קטנות, כל אחת חלקי הטמפרטורה באותו רגע. כשמתחילים ליד האפס המוחלט ומחממים חומר צעד אחר צעד, מקבלים את כל האנטרופיה שלו. משם באים המספרים בטבלה שלמטה. [[/thermodynamics/entropy-and-the-clausius-inequality|דף הנושא על חום חלקי טמפרטורה]] מראה למה התוצאה תלויה רק במצב שבו הדבר נמצא, ולא בדרך שבה הגיע אליו.",
        },
        {
          scene: "IceToSteamEntropyScene",
          caption: {
            en: "The entropy of an ice cube on its way to steam. A heater warms 30 g of ice from −50 °C to 150 °C. While it melts and while it boils, the thermometer stands still and the entropy jumps: by 36.8 J/K at 0 °C and by 181.4 J/K at 100 °C, where the molecules come free.",
            he: "האנטרופיה של קוביית קרח בדרך לקיטור. גוף חימום מחמם ⁦30 g⁩ של קרח מ־⁦−50 °C⁩ עד ⁦150 °C⁩. בזמן ההמסה ובזמן הרתיחה מד הטמפרטורה עומד במקום והאנטרופיה קופצת: ב־⁦36.8 J/K⁩ ב־⁦0 °C⁩ וב־⁦181.4 J/K⁩ ב־⁦100 °C⁩, שם המולקולות משתחררות.",
          },
        },
      ],
    },
    {
      title: { en: "Why both definitions agree", he: "למה שתי ההגדרות מסכימות" },
      blocks: [
        {
          en: "Counting arrangements and dividing heat by temperature look like two different things. The link is that heat is energy, and extra energy can be shared among the atoms in more ways. In a cold body there is little energy to go round, so a bit more opens up many new ways in proportion. In a hot body the same bit makes less of a difference. That is the division by temperature.",
          he: "ספירת סידורים וחלוקת חום בטמפרטורה נראות כשני דברים שונים. הקשר הוא שחום הוא אנרגיה, ואנרגיה נוספת אפשר לחלק בין האטומים ביותר דרכים. בגוף קר יש מעט אנרגיה לחלק, ולכן קצת יותר ממנה פותח באופן יחסי הרבה דרכים חדשות. בגוף חם אותה תוספת משנה פחות. זה החילוק בטמפרטורה.",
        },
        {
          en: "It can be put in numbers. In a body at 0 °C, every $3.8 \\times 10^{-21}$ J of heat multiplies the number of arrangements by 2.7. At 20 °C that takes $4.0 \\times 10^{-21}$ J. The 2.5 J/K from the ice cube means that the number of arrangements of ice and room together was multiplied by a 1 followed by about $8 \\times 10^{22}$ zeros. To go back by chance, the atoms would have to hit on one of the old arrangements among all the new ones.",
          he: "אפשר לומר את זה במספרים. בגוף ב־⁦0 °C⁩, כל $3.8 \\times 10^{-21}$ ג׳אול של חום מכפילים את מספר הסידורים פי 2.7. ב־⁦20 °C⁩ נדרשים לכך $4.0 \\times 10^{-21}$ ג׳אול. ⁦2.5 J/K⁩ מקוביית הקרח פירושם שמספר הסידורים של הקרח והחדר יחד הוכפל ב־1 שאחריו $8 \\times 10^{22}$ אפסים בערך. כדי לחזור אחורה במקרה, האטומים היו צריכים להיקלע לאחד הסידורים הישנים מבין כל החדשים.",
        },
        {
          en: "Numbers of this size are why the formula uses a logarithm. It also makes entropy add up: for two separate boxes the numbers of arrangements multiply, while their logarithms add. Each detailed arrangement is called a [[term:microstate|microstate]], and what you see from outside is the [[term:macrostate|macrostate]]. The rule that joins them is the [[term:boltzmann-entropy-formula|Boltzmann entropy formula]].",
          he: "בגלל מספרים בגודל כזה הנוסחה משתמשת בלוגריתם. הוא גם גורם לאנטרופיות להתחבר: בשתי תיבות נפרדות מספרי הסידורים מוכפלים, והלוגריתמים שלהם מתחברים. כל סידור מפורט נקרא [[term:microstate|מיקרו־מצב]], ומה שרואים מבחוץ הוא [[term:macrostate|המאקרו־מצב]]. הכלל שמקשר ביניהם הוא [[term:boltzmann-entropy-formula|נוסחת האנטרופיה של בולצמן]].",
        },
      ],
    },
    {
      title: { en: "Is entropy disorder?", he: "האם אנטרופיה היא אי־סדר?" },
      blocks: [
        {
          en: "Sometimes the word fits. Steam is messier than water, and water is messier than ice, and their entropies fall in the same order. The picture is old: [[person:hermann-von-helmholtz|Helmholtz]] spoke of *Unordnung*, disorder, in 1882. But disorder is a judgement made by the eye, and entropy is a count. The chemist Frank Lambert called the word \"a cracked crutch\" in 2002, and many chemistry textbooks have since dropped it.",
          he: "לפעמים המילה מתאימה. קיטור מבולגן יותר ממים, ומים מבולגנים יותר מקרח, והאנטרופיות שלהם יורדות באותו סדר. התמונה ותיקה: [[person:hermann-von-helmholtz|הלמהולץ]] דיבר ב־1882 על ⁦*Unordnung*⁩, אי־סדר. אבל אי־סדר הוא שיפוט של העין, ואנטרופיה היא ספירה. הכימאי פרנק למברט קרא למילה ב־2002 ״קב סדוק״, ומאז ספרי לימוד רבים בכימיה ויתרו עליה.",
        },
        {
          en: "There are cases where the eye is simply wrong. Pack equal hard balls tightly enough in a liquid and they settle into a neat crystal, because that raises their entropy. In the regular pattern each ball has more free room to rattle than it would in a jumble. Here the orderly state is the one with more arrangements.",
          he: "יש מקרים שבהם העין פשוט טועה. דחסו כדורים קשים ושווים צפוף מספיק בתוך נוזל, והם יתייצבו בגביש מסודר, כי זה מעלה את האנטרופיה שלהם. בדפוס הסדיר יש לכל כדור יותר מקום פנוי לנוע מאשר בערבוביה. כאן המצב המסודר הוא זה שיש לו יותר סידורים.",
        },
        {
          en: "A tidy room is a poor example too. Put 1000 books in one exact order instead of any order at all, and the entropy falls by $8 \\times 10^{-20}$ J/K. The melting ice cube gained more than a hundred million million million times as much. What matters for entropy is the atoms, and the warmth of the person doing the tidying outweighs the books beyond comparison.",
          he: "גם חדר מסודר הוא דוגמה גרועה. סדרו 1000 ספרים בסדר מדויק אחד במקום בסדר כלשהו, והאנטרופיה תרד ב־$8 \\times 10^{-20}$ ג׳אול לקלווין. קוביית הקרח הנמסה קיבלה יותר מפי מאה מיליון מיליון מיליון מזה. מה שחשוב לאנטרופיה הוא האטומים, והחום של מי שמסדר גדול לאין שיעור מהתרומה של הספרים.",
        },
        {
          heading: { en: "Can entropy go down?", he: "האם אנטרופיה יכולה לרדת?" },
        },
        {
          en: "Yes, in one place, as long as it goes up by at least as much somewhere else. The room that melts the ice cube loses entropy all the while. Water loses some too when it freezes. In a freezer at −18 °C, 30 g of water at 0 °C loses 36.8 J/K as it turns to ice, and the heat it gives off adds 39.4 J/K to the colder air around it. The crystal forms, and the total still grows.",
          he: "כן, במקום אחד, כל עוד היא עולה לפחות באותה מידה במקום אחר. החדר שממיס את קוביית הקרח מאבד אנטרופיה כל הזמן. גם מים מאבדים ממנה כשהם קופאים. במקפיא של ⁦−18 °C⁩, ⁦30 g⁩ של מים ב־⁦0 °C⁩ מאבדים ⁦36.8 J/K⁩ כשהם הופכים לקרח, והחום שהם פולטים מוסיף ⁦39.4 J/K⁩ לאוויר הקר יותר סביבם. הגביש נוצר, והסכום עדיין גדל.",
        },
        {
          en: "What does not shrink is the total for everything that takes part. Even that is a matter of odds, as the four particles show. In an experiment of 2002, a tiny plastic bead was pulled through a liquid with a laser beam, and it ran the \"wrong\" way for moments at a time. The larger the system and the longer you watch, the rarer this gets.",
          he: "מה שלא קטן הוא הסכום של כל מה שמשתתף. גם זה עניין של סיכויים, כפי שמראים ארבעת החלקיקים. בניסוי מ־2002 משכו חרוז פלסטיק זעיר דרך נוזל בעזרת קרן לייזר, ולרגעים הוא רץ בכיוון ״הלא נכון״. ככל שהמערכת גדולה יותר והצפייה ארוכה יותר, זה נעשה נדיר יותר.",
        },
        {
          heading: { en: "How can life exist, then?", he: "אז איך ייתכנו חיים?" },
        },
        {
          en: "A living body is not closed off. It takes in food and air and gives off heat and waste, and these carry away more entropy than the body saves by building itself. In *What Is Life?* of 1944 Erwin Schrödinger wrote that an organism feeds on \"negative entropy\". After criticism he added that *free energy*, energy still able to do work, would have been the better term.",
          he: "גוף חי איננו סגור. הוא קולט מזון ואוויר ופולט חום ופסולת, ואלה נושאים איתם יותר אנטרופיה ממה שהגוף חוסך כשהוא בונה את עצמו. בספר *מהם החיים?* מ־1944 כתב ארווין שרדינגר שאורגניזם ניזון מ״אנטרופיה שלילית״. אחרי ביקורת הוא הוסיף ש*אנרגיה חופשית*, אנרגיה שעדיין יכולה לעשות עבודה, הייתה מונח טוב יותר.",
        },
        {
          en: "The whole Earth works like this. It sends out as much energy as it gets from the Sun, but for every particle of sunlight that arrives, about 20 particles of infrared light leave. The same energy, split among more carriers, has about 20 times the entropy. There is plenty of room in that budget for forests and people.",
          he: "כל כדור הארץ עובד כך. הוא שולח החוצה אותה כמות אנרגיה שהוא מקבל מהשמש, אבל על כל חלקיק אור שמגיע ממנה יוצאים כ־20 חלקיקי אור תת־אדום. לאותה אנרגיה, שמחולקת בין יותר נשאים, יש אנטרופיה גדולה פי 20 בערך. בתקציב הזה יש די והותר מקום ליערות ולאנשים.",
        },
      ],
    },
    {
      title: { en: "Entropy beyond heat", he: "אנטרופיה מעבר לחום" },
      blocks: [
        {
          heading: { en: "Does information have entropy?", he: "האם למידע יש אנטרופיה?" },
        },
        {
          en: "It has a quantity of the same name and the same form. In 1948 Claude Shannon published a measure of how uncertain a message is before you read it. A fair coin toss has 1 bit of entropy, and a coin that always lands heads has none. It is a pure number, with no heat in it, and applies to text and images as well as to atoms.",
          he: "יש לו גודל עם אותו שם ואותה צורה. ב־1948 פרסם קלוד שאנון מדד לכמה הודעה לא ודאית לפני שקוראים אותה. להטלת מטבע הוגן יש אנטרופיה של סיבית אחת, ולמטבע שתמיד נופל על אותו צד אין בכלל. זה מספר טהור, בלי שום חום, והוא חל על טקסט ותמונות בדיוק כמו על אטומים.",
        },
        {
          en: "The two meet when information is stored in real matter. In 1961 [[person:rolf-landauer|Rolf Landauer]] argued that erasing one bit must give off a minimum of heat, about $3 \\times 10^{-21}$ J at room temperature. Experiments since 2012 support this. Seen this way, the entropy of a gas measures what you do not know about its atoms when all you know is its temperature and pressure.",
          he: "השתיים נפגשות כשמידע נשמר בחומר ממשי. ב־1961 טען [[person:rolf-landauer|רולף לנדאואר]] שמחיקת סיבית אחת חייבת לפלוט כמות מינימלית של חום, בערך $3 \\times 10^{-21}$ ג׳אול בטמפרטורת החדר. ניסויים מאז 2012 תומכים בכך. במבט כזה, האנטרופיה של גז מודדת את מה שלא יודעים על האטומים שלו כשיודעים רק את הטמפרטורה והלחץ.",
        },
        {
          en: "A well-known story says that John von Neumann told Shannon to use the word because \"nobody knows what entropy really is, so in a debate you will always have the advantage\". Myron Tribus printed it in 1971, from a talk with Shannon ten years earlier. Asked about it in 1982, Shannon laughed and said he was quite sure it had not happened. He had already used the word in a report of 1945.",
          he: "סיפור ידוע אומר שג׳ון פון נוימן יעץ לשאנון להשתמש במילה, כי ״איש לא יודע מה היא אנטרופיה באמת, ולכן בוויכוח תמיד יהיה לך יתרון״. מיירון טריבוס הדפיס אותו ב־1971, לפי שיחה עם שאנון עשר שנים קודם. כששאלו את שאנון על כך ב־1982, הוא צחק ואמר שהוא די בטוח שזה לא קרה. במילה עצמה הוא השתמש כבר בדוח מ־1945.",
        },
        {
          heading: { en: "Do black holes have entropy?", he: "האם לחורים שחורים יש אנטרופיה?" },
        },
        {
          en: "According to theory, yes, and an enormous amount. It is proportional to the area of the [[term:event-horizon|horizon]], not to the volume. A black hole as heavy as the Sun has an entropy of roughly $10^{77}$ in units of the Boltzmann constant, far above that of the Sun itself. See [[term:bekenstein-hawking-entropy|Bekenstein–Hawking entropy]].",
          he: "לפי התאוריה כן, והרבה מאוד. היא יחסית לשטח של [[term:event-horizon|האופק]], לא לנפח. לחור שחור במסה של השמש יש אנטרופיה של $10^{77}$ בערך ביחידות של קבוע בולצמן, הרבה מעל זו של השמש עצמה. ראו [[term:bekenstein-hawking-entropy|אנטרופיית בקנשטיין–הוקינג]].",
        },
      ],
    },
    {
      title: { en: "Where the word comes from", he: "מאיפה באה המילה" },
      blocks: [
        {
          en: "[[person:rudolf-clausius|Rudolf Clausius]] used the quantity for eleven years before he named it. In 1854 he gave every exchange of heat an \"equivalence value\", the heat divided by the temperature. In 1865 he chose a name. He considered \"transformation content\", but wanted a word from an ancient language that could be used unchanged in all modern ones. He took the Greek *tropē*, transformation, and made *entropy*, on purpose as close as possible to *energy*, since he felt that the two ideas belonged together.",
          he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] השתמש בגודל הזה אחת־עשרה שנים לפני שנתן לו שם. ב־1854 הוא ייחס לכל העברת חום ״ערך שקילות״, החום חלקי הטמפרטורה. ב־1865 בחר שם. הוא שקל את ״תכולת השינוי״, אבל רצה מילה משפה עתיקה שאפשר להשתמש בה בלי שינוי בכל השפות המודרניות. הוא לקח את המילה היוונית ⁦*tropē*⁩, שינוי צורה, ויצר ממנה *אנטרופיה*, בכוונה קרוב ככל האפשר ל*אנרגיה*, כי הרגיש ששני הרעיונות שייכים זה לזה.",
        },
        {
          en: "Clausius gave no picture of what entropy was made of. In 1877 [[person:ludwig-boltzmann|Ludwig Boltzmann]] supplied one: a system moves from less probable states to more probable ones, and entropy can be identified with that probability, found by counting. The formula *S* = *k* log *W* stands on his grave in Vienna, yet he never wrote it down in that form. [[person:max-planck|Max Planck]] did, in his work on heat radiation, and Planck also said that Boltzmann had never introduced the constant *k* that bears his name.",
          he: "קלאוזיוס לא נתן תמונה של מה שממנו עשויה האנטרופיה. ב־1877 סיפק אותה [[person:ludwig-boltzmann|לודוויג בולצמן]]: מערכת עוברת ממצבים פחות סבירים לסבירים יותר, ואפשר לזהות את האנטרופיה עם ההסתברות הזאת, שמוצאים בספירה. הנוסחה ⁦*S* = *k* log *W*⁩ חרוטה על קברו בווינה, אבל הוא מעולם לא כתב אותה בצורה הזאת. [[person:max-planck|מקס פלאנק]] כתב, בעבודתו על קרינת חום, ופלאנק גם אמר שבולצמן מעולם לא הציג את הקבוע ⁦*k*⁩ שנקרא על שמו.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "S = k_{\\mathrm B}\\,\\ln W",
      text: {
        en: "Entropy from counting. W is the number of arrangements that look the same from outside, ln is the natural logarithm, and the Boltzmann constant k is 1.380649 × 10⁻²³ J/K.",
        he: "אנטרופיה מתוך ספירה. W הוא מספר הסידורים שנראים אותו דבר מבחוץ, ⁦ln⁩ הוא הלוגריתם הטבעי, וקבוע בולצמן k הוא ⁦1.380649 × 10⁻²³ J/K⁩.",
      },
      topic: BOLTZMANN,
    },
    {
      tex: "\\Delta S = \\frac{Q}{T}",
      text: {
        en: "Entropy change of a body that takes in heat Q at a steady temperature T, in kelvins. Q is negative when the heat leaves. Melting and boiling are the usual examples.",
        he: "שינוי האנטרופיה של גוף שקולט חום Q בטמפרטורה קבועה T, בקלווין. Q שלילי כשהחום יוצא. המסה ורתיחה הן הדוגמאות הרגילות.",
      },
      topic: CLAUSIUS,
    },
    {
      tex: "\\Delta S = m c\\,\\ln\\frac{T_2}{T_1}",
      text: {
        en: "Entropy change of a mass m with specific heat c when it goes from T₁ to T₂ without melting or boiling. Both temperatures are in kelvins. It is negative for cooling.",
        he: "שינוי האנטרופיה של מסה m עם חום סגולי c כשהיא עוברת מ־⁦T₁⁩ ל־⁦T₂⁩ בלי להימס או לרתוח. שתי הטמפרטורות בקלווין. בקירור הוא שלילי.",
      },
      topic: CLAUSIUS,
    },
    {
      tex: "\\Delta S_{\\text{total}} = Q\\left(\\frac{1}{T_{\\text{cold}}}-\\frac{1}{T_{\\text{hot}}}\\right) > 0",
      text: {
        en: "New entropy when heat Q passes straight from something hot to something cold, both large enough to keep their temperatures.",
        he: "האנטרופיה החדשה שנוצרת כשחום Q עובר ישירות ממשהו חם (⁦hot⁩) למשהו קר (⁦cold⁩), ששניהם גדולים מספיק כדי לשמור על הטמפרטורות שלהם.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    },
    {
      tex: "\\Delta S = n R\\,\\ln\\frac{V_2}{V_1}",
      text: {
        en: "Entropy gained when n moles of a thin gas spread from volume V₁ to V₂ at the same temperature. R is 8.314 J/(mol·K). Doubling the space adds 5.76 J/K per mole, with no heat at all.",
        he: "האנטרופיה שנוספת כש־n מולים של גז דליל מתפשטים מנפח ⁦V₁⁩ לנפח ⁦V₂⁩ באותה טמפרטורה. R הוא ⁦8.314 J/(mol·K)⁩. הכפלת המקום מוסיפה ⁦5.76 J/K⁩ לכל מול, בלי שום חום.",
      },
      topic: CLAUSIUS,
    },
    {
      tex: "W = \\frac{N!}{k!\\,(N-k)!}",
      text: {
        en: "The count used in the first figure: the number of ways to have k of N particles in the left half. For 2 of 4 it is 6, for 50 of 100 it is about 10²⁹. This k is a number of particles, not the Boltzmann constant.",
        he: "הספירה שבאיור הראשון: מספר הדרכים שבהן k מתוך N חלקיקים נמצאים בחצי השמאלי. עבור 2 מתוך 4 הוא 6, ועבור 50 מתוך 100 הוא ⁦10²⁹⁩ בערך. כאן k הוא מספר חלקיקים, לא קבוע בולצמן.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
    },
  ],
  table: {
    title: { en: "The entropy of everyday substances", he: "האנטרופיה של חומרים מוכרים" },
    intro: {
      en: "Standard molar entropies at 25 °C: the entropy of one mole, the same number of particles each time. Hard, stiff solids have little. Gases have the most, because their molecules can be in so many more places.",
      he: "אנטרופיות מולריות תקניות ב־⁦25 °C⁩: האנטרופיה של מול אחד, אותו מספר חלקיקים בכל פעם. למוצקים קשים ונוקשים יש מעט. לגזים יש הכי הרבה, כי המולקולות שלהם יכולות להיות בהרבה יותר מקומות.",
    },
    header: [
      { en: "Substance", he: "חומר" },
      { en: "State", he: "מצב צבירה" },
      { en: "Entropy, J/(mol·K)", he: "אנטרופיה, ⁦J/(mol·K)⁩" },
    ],
    rows: [
      [{ en: "Diamond", he: "יהלום" }, { en: "Solid", he: "מוצק" }, "2.4"],
      [{ en: "Graphite", he: "גרפיט" }, { en: "Solid", he: "מוצק" }, "5.7"],
      [{ en: "Iron", he: "ברזל" }, { en: "Solid", he: "מוצק" }, "27.3"],
      [{ en: "Copper", he: "נחושת" }, { en: "Solid", he: "מוצק" }, "33.2"],
      [{ en: "Lead", he: "עופרת" }, { en: "Solid", he: "מוצק" }, "64.8"],
      [{ en: "Water", he: "מים" }, { en: "Liquid", he: "נוזל" }, "70.0"],
      [{ en: "Table salt", he: "מלח שולחן" }, { en: "Solid", he: "מוצק" }, "72.1"],
      [{ en: "Mercury", he: "כספית" }, { en: "Liquid", he: "נוזל" }, "75.9"],
      [{ en: "Alcohol (ethanol)", he: "אלכוהול (אתנול)" }, { en: "Liquid", he: "נוזל" }, "160.7"],
      [{ en: "Water vapour", he: "אדי מים" }, { en: "Gas", he: "גז" }, "188.8"],
      [{ en: "Nitrogen", he: "חנקן" }, { en: "Gas", he: "גז" }, "191.6"],
      [{ en: "Oxygen", he: "חמצן" }, { en: "Gas", he: "גז" }, "205.2"],
      [{ en: "Carbon dioxide", he: "פחמן דו־חמצני" }, { en: "Gas", he: "גז" }, "213.8"],
    ],
  },
  timeline: [
    {
      year: "1850",
      title: { en: "Clausius sorts out heat and work", he: "קלאוזיוס עושה סדר בחום ובעבודה" },
      text: {
        en: "[[person:rudolf-clausius|Rudolf Clausius]] shows how [[person:sadi-carnot|Sadi Carnot]]'s theory of engines can be squared with the conservation of energy.",
        he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מראה איך אפשר ליישב את תורת המנועים של [[person:sadi-carnot|סאדי קרנו]] עם שימור האנרגיה.",
      },
    },
    {
      year: "1854",
      title: { en: "Heat over temperature", he: "חום חלקי טמפרטורה" },
      text: {
        en: "Clausius gives each exchange of heat an equivalence value, the heat divided by the temperature. This is entropy before it has a name.",
        he: "קלאוזיוס נותן לכל העברת חום ערך שקילות, החום חלקי הטמפרטורה. זו האנטרופיה לפני שהיה לה שם.",
      },
    },
    {
      year: "1865",
      title: { en: "The word entropy", he: "המילה אנטרופיה" },
      text: {
        en: "Clausius names the quantity. He sums up the two laws of heat: the energy of the universe is constant, and [[/thermodynamics/thermodynamics-of-the-universe|its entropy]] tends to a maximum.",
        he: "קלאוזיוס נותן לגודל שם. הוא מסכם את שני חוקי החום: האנרגיה של היקום קבועה, ו[[/thermodynamics/thermodynamics-of-the-universe|האנטרופיה שלו]] שואפת למקסימום.",
      },
    },
    {
      year: "1877",
      title: { en: "Boltzmann counts", he: "בולצמן סופר" },
      text: {
        en: "[[person:ludwig-boltzmann|Ludwig Boltzmann]] links entropy to the number of ways the molecules of a gas can share their energy.",
        he: "[[person:ludwig-boltzmann|לודוויג בולצמן]] קושר את האנטרופיה למספר הדרכים שבהן המולקולות של גז יכולות לחלק ביניהן את האנרגיה.",
      },
    },
    {
      year: "1901",
      title: { en: "Planck's short formula", he: "הנוסחה הקצרה של פלאנק" },
      text: {
        en: "In a paper on heat radiation [[person:max-planck|Max Planck]] prints entropy as *k* log *W* plus a constant, and credits Boltzmann with the idea.",
        he: "במאמר על קרינת חום [[person:max-planck|מקס פלאנק]] מדפיס את האנטרופיה כ־⁦*k* log *W*⁩ ועוד קבוע, ומייחס את הרעיון לבולצמן.",
      },
    },
    {
      year: "1906–1912",
      title: { en: "A zero for entropy", he: "אפס לאנטרופיה" },
      text: {
        en: "Walther Nernst develops what becomes the third law. In Planck's version, the entropy of a perfect crystal goes to zero at absolute zero, so entropies can be given as whole amounts and not only as differences.",
        he: "ולטר נרנסט מפתח את מה שנעשה החוק השלישי. בגרסה של פלאנק, האנטרופיה של גביש מושלם יורדת לאפס באפס המוחלט, ולכן אפשר לתת אנטרופיות ככמויות שלמות ולא רק כהפרשים.",
      },
    },
    {
      year: "1948",
      title: { en: "Entropy of a message", he: "האנטרופיה של הודעה" },
      text: {
        en: "Claude Shannon publishes *A Mathematical Theory of Communication*, with a formula for uncertainty in the same form.",
        he: "קלוד שאנון מפרסם את *תאוריה מתמטית של תקשורת*, עם נוסחה לאי־ודאות באותה צורה.",
      },
    },
    {
      year: "1974",
      title: { en: "Black holes join in", he: "החורים השחורים מצטרפים" },
      text: {
        en: "[[person:stephen-hawking|Stephen Hawking]] finds that black holes give off heat radiation. This confirms [[person:jacob-bekenstein|Jacob Bekenstein]]'s proposal of 1972 that they have entropy in proportion to their surface.",
        he: "[[person:stephen-hawking|סטיבן הוקינג]] מוצא בחישוב שחורים שחורים פולטים קרינת חום. זה מחזק את ההצעה של [[person:jacob-bekenstein|יעקב בקנשטיין]] מ־1972, שיש להם אנטרופיה יחסית לשטח הפנים שלהם.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is entropy in simple terms?", he: "מהי אנטרופיה במילים פשוטות?" },
      answer: {
        en: "A number that says in how many ways the atoms of something could be arranged without you noticing a difference. Things drift towards what can happen in the most ways, so entropy tends to grow.",
        he: "מספר שאומר בכמה דרכים אפשר היה לסדר את האטומים של משהו בלי שתבחינו בהבדל. דברים נסחפים אל מה שיכול לקרות בהכי הרבה דרכים, ולכן האנטרופיה נוטה לגדול.",
      },
    },
    {
      question: {
        en: "What is an example of entropy in everyday life?",
        he: "מהי דוגמה לאנטרופיה בחיי היום־יום?",
      },
      answer: {
        en: "Milk spreads through coffee, perfume fills a room, ice melts in a warm drink and hot soup cools. In each case the total entropy rises, and none of them runs backwards by itself.",
        he: "חלב מתפשט בקפה, בושם ממלא חדר, קרח נמס במשקה חם ומרק חם מתקרר. בכל מקרה האנטרופיה הכוללת עולה, ואף אחד מהם לא קורה מעצמו בכיוון ההפוך.",
      },
    },
    {
      question: { en: "What is the unit of entropy?", he: "מהי היחידה של אנטרופיה?" },
      answer: {
        en: "The joule per kelvin, J/K: an amount of heat divided by an absolute temperature. Tables give it per mole or per kilogram. In information theory the unit is the bit.",
        he: "ג׳אול לקלווין, ⁦J/K⁩: כמות חום חלקי טמפרטורה מוחלטת. טבלאות נותנות אותה למול או לקילוגרם. בתורת המידע היחידה היא סיבית.",
      },
    },
    {
      question: {
        en: "Does evolution break the law of entropy?",
        he: "האם האבולוציה שוברת את חוק האנטרופיה?",
      },
      answer: {
        en: "No. The law that entropy cannot fall is about isolated systems. The Earth receives sunlight and sends heat into space, and that flow carries off far more entropy than living things save.",
        he: "לא. החוק שלפיו האנטרופיה לא יכולה לרדת עוסק במערכות מבודדות. כדור הארץ מקבל אור שמש ושולח חום לחלל, והזרימה הזאת נושאת איתה הרבה יותר אנטרופיה ממה שיצורים חיים חוסכים.",
      },
    },
    {
      question: {
        en: "What is the difference between entropy and energy?",
        he: "מה ההבדל בין אנטרופיה לאנרגיה?",
      },
      answer: {
        en: "Energy is conserved: its total never changes. Entropy is not. It can be created but not destroyed. When heat spreads out, all the energy is still there, but less of it can be turned into work.",
        he: "האנרגיה נשמרת: הסכום שלה לא משתנה אף פעם. האנטרופיה לא. אפשר ליצור אותה אבל לא להשמיד. כשחום מתפזר, כל האנרגיה עדיין שם, אבל פחות ממנה אפשר להפוך לעבודה.",
      },
    },
    {
      question: { en: "Is entropy ever zero?", he: "האם אנטרופיה יכולה להיות אפס?" },
      answer: {
        en: "For a perfect crystal at absolute zero it is taken as zero, since only one arrangement is left. Absolute zero itself cannot be reached. Some solids, such as glass and ordinary ice, keep a little entropy however cold they get.",
        he: "לגביש מושלם באפס המוחלט היא נחשבת אפס, כי נשאר רק סידור אחד. לאפס המוחלט עצמו אי אפשר להגיע. יש מוצקים, כמו זכוכית וקרח רגיל, ששומרים מעט אנטרופיה כמה שלא יקררו אותם.",
      },
    },
  ],
  related: [
    "second-law-of-thermodynamics",
    "boltzmann-entropy-formula",
    "entropy-of-mixing",
    "microstate",
    "macrostate",
    "arrow-of-time",
    "clausius-inequality",
    "absolute-zero",
    "bekenstein-hawking-entropy",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy",
      label: {
        en: "Entropy from heat and temperature, with melting ice worked out",
        he: "אנטרופיה מחום ומטמפרטורה, עם חישוב של קרח נמס",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-7-entropy-on-a-microscopic-scale",
      label: {
        en: "Entropy on a microscopic scale, with a gas let into an empty space",
        he: "אנטרופיה בקנה מידה מיקרוסקופי, עם גז שמשתחרר לחלל ריק",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry",
      label: { en: "Specific heats of ice, water and steam", he: "החום הסגולי של קרח, מים וקיטור" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes",
      label: {
        en: "Melting and boiling, with the latent heats of water",
        he: "המסה ורתיחה, עם החום הכמוס של מים",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/chemistry-2e/pages/g-standard-thermodynamic-properties-for-selected-substances",
      label: { en: "Standard entropies of many substances", he: "אנטרופיות תקניות של חומרים רבים" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Standard_molar_entropy",
      label: { en: "How standard entropies are measured", he: "איך מודדים אנטרופיות תקניות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://web.lemoyne.edu/GIUNTA/Clausius1865.pdf",
      label: {
        en: "Clausius names entropy (1865), excerpts in English",
        he: "קלאוזיוס נותן שם לאנטרופיה (1865), קטעים באנגלית",
      },
      publisher: "Le Moyne College",
    },
    {
      url: "https://www3.nd.edu/~powers/ame.20231/clausius1879.pdf",
      label: {
        en: "Clausius, The Mechanical Theory of Heat (1879), with the equivalence values",
        he: "קלאוזיוס, התאוריה המכנית של החום (1879), עם ערכי השקילות",
      },
      publisher: "University of Notre Dame",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rudolf_Clausius",
      label: {
        en: "Rudolf Clausius and his papers of 1850 to 1865",
        he: "רודולף קלאוזיוס ומאמריו מ־1850 עד 1865",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/History_of_entropy",
      label: { en: "History of entropy", he: "תולדות האנטרופיה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://plato.stanford.edu/entries/statphys-boltzmann/",
      label: {
        en: "Boltzmann's work in statistical physics, the 1877 paper and the formula on his tombstone",
        he: "עבודתו של בולצמן בפיזיקה סטטיסטית, המאמר מ־1877 והנוסחה שעל המצבה",
      },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://www.geschichtewiki.wien.gv.at/Ludwig_Boltzmann",
      label: {
        en: "Ludwig Boltzmann and his grave in Vienna (in German)",
        he: "לודוויג בולצמן וקברו בווינה (בגרמנית)",
      },
      publisher: "Wien Geschichte Wiki",
    },
    {
      url: "https://www.ifpan.edu.pl/images/Seminaria/2023/planck1901.pdf",
      label: {
        en: "Planck's paper of 1901 in English, with the entropy formula as equation 3",
        he: "המאמר של פלאנק מ־1901 באנגלית, עם נוסחת האנטרופיה כמשוואה 3",
      },
      publisher: "Institute of Physics, Polish Academy of Sciences",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1918/planck/lecture/",
      label: {
        en: "Planck's Nobel lecture, on Boltzmann and the constant k",
        he: "הרצאת הנובל של פלאנק, על בולצמן והקבוע k",
      },
      publisher: "NobelPrize.org",
    },
    {
      url: "https://en.wikipedia.org/wiki/Third_law_of_thermodynamics",
      label: {
        en: "The third law, from Nernst to Planck, and entropy left at absolute zero",
        he: "החוק השלישי, מנרנסט עד פלאנק, והאנטרופיה שנשארת באפס המוחלט",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Entropy_(order_and_disorder)",
      label: {
        en: "Entropy, order and disorder, with the criticism of the word",
        he: "אנטרופיה, סדר ואי־סדר, עם הביקורת על המילה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Frank_L._Lambert",
      label: {
        en: "Frank Lambert, his 2002 article and the textbooks that changed",
        he: "פרנק למברט, המאמר שלו מ־2002 וספרי הלימוד שהשתנו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/pdf/0908.1663",
      label: { en: "Why equal hard spheres form crystals", he: "למה כדורים קשים ושווים יוצרים גבישים" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Fluctuation_theorem",
      label: {
        en: "The fluctuation theorem and the bead experiment of 2002",
        he: "משפט התנודות וניסוי החרוז מ־2002",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Entropy_and_life",
      label: {
        en: "Entropy and life, with Schrödinger's remark and his correction",
        he: "אנטרופיה וחיים, עם ההערה של שרדינגר והתיקון שלו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.mso.anu.edu.au/~charley/papers/LineweaverEgan2008v2.pdf",
      label: {
        en: "Life, gravity and the second law: one solar photon in, twenty infrared photons out",
        he: "חיים, כבידה והחוק השני: פוטון שמש אחד נכנס, עשרים פוטונים תת־אדומים יוצאים",
      },
      publisher: "Charles Lineweaver and Chas Egan",
    },
    {
      url: "https://en.wikipedia.org/wiki/Entropy_(information_theory)",
      label: { en: "Shannon's entropy of information", he: "אנטרופיית המידע של שאנון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://ethw.org/Oral-History:Claude_E._Shannon",
      label: {
        en: "Claude Shannon interviewed in 1982, on von Neumann and the word entropy",
        he: "ריאיון עם קלוד שאנון מ־1982, על פון נוימן והמילה אנטרופיה",
      },
      publisher: "IEEE History Center",
    },
    {
      url: "https://en.wikipedia.org/wiki/Landauer%27s_principle",
      label: { en: "Landauer's principle and the tests of it", he: "עקרון לנדאואר והבדיקות שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Black_hole_thermodynamics",
      label: {
        en: "Black hole entropy, from Bekenstein to Hawking",
        he: "האנטרופיה של חורים שחורים, מבקנשטיין עד הוקינג",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/pdf/2306.11139",
      label: {
        en: "Black holes in the classical and quantum world, with the size of their entropy",
        he: "חורים שחורים בעולם הקלאסי והקוונטי, עם גודל האנטרופיה שלהם",
      },
      publisher: "Roberto Emparan, via arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Age_of_the_universe",
      label: { en: "The age of the universe", he: "גיל היקום" },
      publisher: "Wikipedia",
    },
  ],
};
