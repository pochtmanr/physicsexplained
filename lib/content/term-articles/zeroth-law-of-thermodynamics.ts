import type { TermArticle } from "./types";

export const zerothLawOfThermodynamics: TermArticle = {
  seo: {
    title: {
      en: "Zeroth Law of Thermodynamics: Statement and Meaning",
      he: "החוק האפס של התרמודינמיקה: ניסוח ומשמעות",
    },
    description: {
      en: "The zeroth law: two bodies in thermal equilibrium with a third are in equilibrium with each other. Why thermometers need it and how it got its name.",
      he: "החוק האפס: שני גופים בשיווי משקל תרמי עם גוף שלישי נמצאים בשיווי משקל זה עם זה. מדוע מדי־חום זקוקים לו, ואיך קיבל את שמו.",
    },
  },
  definition: [
    {
      en: "The zeroth law of thermodynamics says: if two bodies are each in [[term:thermal-equilibrium|thermal equilibrium]] with a third body, they are in thermal equilibrium with each other. In plain words, if A is as warm as C, and B is as warm as C, then A is as warm as B, and no heat will flow between A and B when they touch.",
      he: "החוק האפס של התרמודינמיקה אומר: אם כל אחד משני גופים נמצא ב[[term:thermal-equilibrium|שיווי משקל תרמי]] עם גוף שלישי, הם נמצאים בשיווי משקל תרמי זה עם זה. במילים פשוטות, אם A חם כמו C, ו־B חם כמו C, אז A חם כמו B, ולא יזרום חום בין A ל־B כשהם נוגעים זה בזה.",
    },
    {
      en: "The third body can be a [[term:thermometer|thermometer]]. The law is then what lets a thermometer compare two things that never meet: a patient today and the same patient tomorrow, or a laboratory in Paris and one in Tokyo. It is also what makes [[term:temperature|temperature]] a property that a body has, a single number that all bodies in equilibrium with one another share.",
      he: "הגוף השלישי יכול להיות [[term:thermometer|מד־חום]]. אז החוק הוא מה שמאפשר למד־חום להשוות בין שני דברים שאינם נפגשים לעולם: חולה היום ואותו חולה מחר, או מעבדה בפריז ומעבדה בטוקיו. הוא גם מה שעושה את ה[[term:temperature|טמפרטורה]] לתכונה שיש לגוף, מספר אחד שמשותף לכל הגופים שנמצאים בשיווי משקל זה עם זה.",
    },
    {
      en: "The law makes a prediction that can be checked. Let a thermometer C rest on a body A until its reading settles, then on a body B, while a wall keeps A and B from exchanging heat. Then take the wall away. The law says that if the two readings were the same, nothing will happen.",
      he: "החוק נותן תחזית שאפשר לבדוק. הניחו מד־חום C על גוף A עד שהקריאה שלו מתייצבת, ואחר כך על גוף B, בזמן שמחיצה מונעת מ־A ומ־B להחליף חום. אחר כך הסירו את המחיצה. החוק אומר שאם שתי הקריאות היו שוות, לא יקרה דבר.",
    },
    {
      scene: "ZerothLawScene",
      caption: {
        en: "The zeroth law as a prediction. A thermometer C comes to equilibrium with body A, then with body B, while a wall keeps A and B apart. When the wall is removed, heat flows only if the two readings differed. Time runs twenty times faster than real.",
        he: "החוק האפס כתחזית. מד־חום C מגיע לשיווי משקל עם גוף A ואחר כך עם גוף B, בזמן שמחיצה מפרידה בין A ל־B. כשמסירים אותה חום זורם רק אם שתי הקריאות היו שונות. הזמן רץ פי עשרים מהר יותר מבמציאות.",
      },
    },
    {
      en: "With both bodies at 60 °C the thermometer reads 59.9 °C and 60.0 °C, and under one watt flows when the wall comes out. With A at 70 °C and B at 30 °C the readings differ by 40 degrees, and 318 watts flow from A to B. The tenth of a degree in the first case is the thermometer's fault, not the law's: it began at 20 °C and cooled A slightly in warming itself. Make the thermometer heavier and the fault grows, which is why real ones are small.",
      he: "כששני הגופים ב־⁦60 °C⁩ מד־החום קורא ⁦59.9 °C⁩ ו־⁦60.0 °C⁩, ופחות מוואט אחד זורם כשמוציאים את המחיצה. כש־A ב־⁦70 °C⁩ ו־B ב־⁦30 °C⁩ הקריאות נבדלות ב־40 מעלות, ו־318 ואט זורמים מ־A ל־B. עשירית המעלה במקרה הראשון היא באשמת מד־החום ולא באשמת החוק: הוא התחיל ב־⁦20 °C⁩ וקירר מעט את A כשהתחמם ממנו. עשו את מד־החום כבד יותר, והשגיאה גדלה, ולכן מדי־חום אמיתיים קטנים.",
    },
  ],
  sections: [
    {
      title: { en: "Why something so obvious is a law", he: "למה משהו מובן מאליו כל כך הוא חוק" },
      blocks: [
        {
          en: "It sounds like logic: things equal to the same thing are equal to each other. But that begs the question. Before the law there is no \"temperature\" for bodies to have equal amounts of. There is only an observation about pairs of bodies: put these two in contact and nothing changes. The law states that this relation between pairs carries over through a third body, and that is a fact about nature, found by experience.",
          he: "זה נשמע כמו לוגיקה: דברים ששווים לאותו דבר שווים זה לזה. אבל הטיעון הזה מניח את המבוקש. לפני החוק אין ״טמפרטורה״ שיכולה להיות לגופים באותה כמות. יש רק תצפית על זוגות של גופים: הצמידו את השניים האלה, ושום דבר אינו משתנה. החוק קובע שהיחס הזה בין זוגות עובר הלאה דרך גוף שלישי, וזו עובדה על הטבע, שנמצאה בניסיון.",
        },
        {
          en: "Many relations do not carry over. Two iron nails are each attracted by a magnet and are not attracted by each other. Rock beats scissors and scissors beat paper, yet rock does not beat paper. Thermal equilibrium could have been like that. In such a world a thermometer that agreed with two bodies would tell nothing about what happens when they touch, and no single number could describe how hot a thing is.",
          he: "הרבה יחסים אינם עוברים הלאה. שני מסמרי ברזל נמשכים כל אחד למגנט, ואינם נמשכים זה לזה. אבן מנצחת מספריים ומספריים מנצחים נייר, ובכל זאת אבן אינה מנצחת נייר. גם שיווי משקל תרמי יכול היה להיות כזה. בעולם כזה מד־חום שמסכים עם שני גופים לא היה מלמד דבר על מה שקורה כשהם נוגעים זה בזה, ושום מספר יחיד לא היה יכול לתאר כמה דבר חם.",
        },
        {
          en: "Because the relation does carry over, all bodies fall into groups. Within a group every body is in equilibrium with every other; between groups, never. A temperature is a label for a group. This is the whole content of the law, and it is why some textbooks call it the postulate of the *existence of temperature*.",
          he: "מפני שהיחס כן עובר הלאה, כל הגופים נחלקים לקבוצות. בתוך קבוצה כל גוף נמצא בשיווי משקל עם כל גוף אחר; בין קבוצות, לעולם לא. טמפרטורה היא תווית של קבוצה. זה כל התוכן של החוק, ולכן יש ספרי לימוד שקוראים לו ההנחה של *קיום הטמפרטורה*.",
        },
      ],
    },
    {
      title: { en: "What the law leaves open", he: "מה החוק משאיר פתוח" },
      blocks: [
        {
          en: "The zeroth law says when two temperatures are equal. It does not say what number to write on the label, nor even which of two unequal temperatures is the higher. Any property that changes steadily with warmth will serve as a thermometer, and each one numbers the groups in its own way.",
          he: "החוק האפס אומר מתי שתי טמפרטורות שוות. הוא אינו אומר איזה מספר לכתוב על התווית, ואפילו לא איזו משתי טמפרטורות שונות היא הגבוהה. כל תכונה שמשתנה בהתמדה כשמתחממים יכולה לשמש מד־חום, וכל אחת ממספרת את הקבוצות בדרכה.",
        },
        {
          scene: "SensorScalesScene",
          caption: {
            en: "Three thermometers that all obey the zeroth law and still disagree. Each was marked 0 in melting ice and 100 in boiling water and divided into equal steps of its own property. In any one bath all three settle, as the law requires, but they show different numbers.",
            he: "שלושה מדי־חום שכולם מצייתים לחוק האפס ובכל זאת אינם מסכימים. כל אחד סומן ב־0 בקרח נמס וב־100 במים רותחים, וחולק לצעדים שווים של התכונה שלו. בכל אמבט שלושתם מתייצבים, כמו שהחוק דורש, אבל הם מראים מספרים שונים.",
          },
        },
        {
          en: "At a true 50 °C the platinum wire reads 50.4, the thermocouple 49.4 and the thermistor 91.2. None breaks the zeroth law. Put any one of them in two baths and equal readings still mean equal temperatures. They differ only in how they number the temperatures in between. Choosing among them takes more physics than the zeroth law contains. The [[term:second-law-of-thermodynamics|second law]] supplies it: it fixes a scale that depends on no material, the [[term:kelvin-scale|kelvin scale]], and says that [[term:heat|heat]] flows by itself from the higher temperature to the lower.",
          he: "ב־⁦50 °C⁩ אמיתיים תיל הפלטינה קורא 50.4, הצמד התרמי 49.4 והתרמיסטור 91.2. אף אחד אינו מפר את החוק האפס. הכניסו כל אחד מהם לשני אמבטים, וקריאות שוות עדיין פירושן טמפרטורות שוות. הם נבדלים רק בדרך שבה הם ממספרים את הטמפרטורות שביניהן. כדי לבחור ביניהם צריך יותר פיזיקה ממה שיש בחוק האפס. [[term:second-law-of-thermodynamics|החוק השני]] מספק אותה: הוא קובע סולם שאינו תלוי בשום חומר, [[term:kelvin-scale|סולם קלווין]], ואומר ש[[term:heat|חום]] זורם מעצמו מהטמפרטורה הגבוהה אל הנמוכה.",
        },
        {
          en: "The law also speaks only of bodies that have settled. A body that is hot at one end and cold at the other is not in equilibrium with itself and has no single temperature to compare. And \"contact\" means contact that lets heat through and nothing else: no matter exchanged, no pushing on a piston.",
          he: "החוק גם מדבר רק על גופים שהתייצבו. גוף שקצה אחד שלו חם והאחר קר אינו נמצא בשיווי משקל עם עצמו, ואין לו טמפרטורה אחת שאפשר להשוות. ו״מגע״ פירושו מגע שמעביר חום ותו לא: בלי חילופי חומר ובלי דחיפה של בוכנה.",
        },
      ],
    },
    {
      title: { en: "Why it is called the zeroth law", he: "למה קוראים לו החוק האפס" },
      blocks: [
        {
          en: "By the early twentieth century thermodynamics had three numbered laws. The [[term:first-law-of-thermodynamics|first]] says that energy is conserved, the second that [[term:entropy|entropy]] never falls in an isolated system, and the [[term:third-law-of-thermodynamics|third]] that entropy differences vanish towards absolute zero. All three use the word temperature, and all three take for granted that it means something.",
          he: "בתחילת המאה העשרים היו לתרמודינמיקה שלושה חוקים ממוספרים. [[term:first-law-of-thermodynamics|הראשון]] אומר שהאנרגיה נשמרת, השני שה[[term:entropy|אנטרופיה]] אינה יורדת לעולם במערכת מבודדת, ו[[term:third-law-of-thermodynamics|השלישי]] שהפרשי אנטרופיה נעלמים ליד האפס המוחלט. שלושתם משתמשים במילה טמפרטורה, ושלושתם מניחים כמובן מאליו שיש לה משמעות.",
        },
        {
          en: "The assumption had been written down before. [[person:james-clerk-maxwell|James Clerk Maxwell]] discussed it in his *Theory of Heat* of 1871. Constantin Carathéodory made it a postulate of his reworking of thermodynamics in 1909. In 1935 the textbook *A Treatise on Heat* by Meghnad Saha and B. N. Srivastava stated: \"If a body A is in temperature equilibrium with two bodies B and C, then B and C themselves are in temperature equilibrium with each other.\"",
          he: "את ההנחה הזאת כבר כתבו קודם. [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] דן בה בספרו *Theory of Heat* מ־1871. קונסטנטין קרתאודורי עשה אותה להנחת יסוד כשבנה מחדש את התרמודינמיקה ב־1909. ב־1935 קבע ספר הלימוד *A Treatise on Heat* של מגנאד סאהא וב״נ סריווסטווה: ״אם גוף A נמצא בשיווי משקל של טמפרטורה עם שני גופים B ו־C, אז B ו־C עצמם נמצאים בשיווי משקל של טמפרטורה זה עם זה״.",
        },
        {
          en: "According to Arnold Sommerfeld, it was the Cambridge physicist Ralph Fowler who coined the name while discussing that book. Since the statement comes before the other laws in logic and their numbers were long settled, it could only go in front. In *Statistical Thermodynamics* (1939) Fowler and Edward Guggenheim wrote that the postulate \"could with advantage be known as the zeroth law of thermodynamics\". The name stayed.",
          he: "לפי ארנולד זומרפלד, מי שטבע את השם היה הפיזיקאי ראלף פאולר מקיימברידג׳, כשדן בספר הזה. הטענה קודמת לחוקים האחרים מבחינה לוגית, והמספרים שלהם כבר נקבעו מזמן, ולכן היא יכלה להיכנס רק לפניהם. ב־*Statistical Thermodynamics* ‏(1939) כתבו פאולר ואדוארד גוגנהיים שההנחה ״יכולה, ויש בכך יתרון, להיקרא החוק האפס של התרמודינמיקה״. השם נשאר.",
        },
        {
          en: "The topic page [[/thermodynamics/what-is-temperature|What is temperature?]] shows where the law sits in the story of thermometers and scales.",
          he: "עמוד הנושא [[/thermodynamics/what-is-temperature|מהי טמפרטורה?]] מראה את מקומו של החוק בסיפור של מדי־החום והסולמות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T_A = T_C \\ \\ \\text{and}\\ \\ T_B = T_C \\;\\Longrightarrow\\; T_A = T_B",
      text: {
        en: "The law in symbols. It looks like a rule of arithmetic, but the equals signs stand for an experiment: no heat flows between the two bodies when they are put in contact.",
        he: "החוק בסימנים. הוא נראה כמו כלל בחשבון, אבל סימני השוויון מייצגים ניסוי: לא זורם חום בין שני הגופים כשמצמידים אותם זה לזה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "\\dot{Q} = G\\,(T_A - T_B)",
      text: {
        en: "Heat flowing each second from A to B through a contact of conductance G. Equal temperatures give zero, and the sign of the difference gives the direction. The direction is the second law's contribution, not the zeroth's.",
        he: "החום שזורם בכל שנייה מ־A ל־B דרך מגע שמוליכותו G. טמפרטורות שוות נותנות אפס, והסימן של ההפרש נותן את הכיוון. הכיוון הוא תרומתו של החוק השני ולא של החוק האפס.",
      },
    },
    {
      tex: "T_{\\text{read}} = \\frac{C_A\\,T_A + C_C\\,T_C}{C_A + C_C}",
      text: {
        en: "What a real thermometer C shows on body A. C_A and C_C are the heat capacities of the body and of the thermometer, T_C the thermometer's temperature before contact. The reading equals T_A only in the limit of a thermometer with no heat capacity.",
        he: "מה מראה מד־חום אמיתי C על גוף A. ‏C_A ו־C_C הם קיבולי החום של הגוף ושל מד־החום, ו־T_C היא הטמפרטורה של מד־החום לפני המגע. הקריאה שווה ל־T_A רק בגבול של מד־חום בלי קיבול חום.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    },
    {
      tex: "\\theta_X = 100\\,\\frac{X - X_0}{X_{100} - X_0}",
      text: {
        en: "A temperature label made from any property X of any thermometer, marked 0 and 100 at two fixed points. The zeroth law guarantees that every such label is consistent; it does not make two of them agree.",
        he: "תווית טמפרטורה שנוצרת מכל תכונה X של כל מד־חום, שסומן ב־0 וב־100 בשתי נקודות קבועות. החוק האפס מבטיח שכל תווית כזאת עקבית; הוא אינו גורם לשתיים מהן להסכים.",
      },
    },
  ],
  table: {
    title: { en: "The four laws of thermodynamics", he: "ארבעת החוקים של התרמודינמיקה" },
    intro: {
      en: "Each law brings a quantity into the subject. The years are those of the first clear statements; the zeroth law was the last to be named.",
      he: "כל חוק מכניס לתחום גודל אחד. השנים הן של הניסוחים הברורים הראשונים; החוק האפס היה האחרון שקיבל שם.",
    },
    header: [
      { en: "Law", he: "חוק" },
      { en: "What it says", he: "מה הוא אומר" },
      { en: "Quantity it introduces", he: "הגודל שהוא מכניס" },
      { en: "Stated", he: "נוסח" },
    ],
    rows: [
      [
        { en: "Zeroth", he: "האפס" },
        { en: "Two bodies in thermal equilibrium with a third are in equilibrium with each other", he: "שני גופים בשיווי משקל תרמי עם גוף שלישי נמצאים בשיווי משקל זה עם זה" },
        { en: "Temperature", he: "טמפרטורה" },
        { en: "Named in the 1930s", he: "קיבל את שמו בשנות ה־30 של המאה ה־20" },
      ],
      [
        { en: "First", he: "הראשון" },
        { en: "Energy is conserved; heat and work are two ways of moving it", he: "האנרגיה נשמרת; חום ועבודה הם שתי דרכים להעביר אותה" },
        { en: "Internal energy", he: "אנרגיה פנימית" },
        { en: "Established by 1860", he: "מבוסס עד 1860" },
      ],
      [
        { en: "Second", he: "השני" },
        { en: "Heat does not flow by itself from cold to hot; entropy never falls in an isolated system", he: "חום אינו זורם מעצמו מקר לחם; האנטרופיה אינה יורדת לעולם במערכת מבודדת" },
        { en: "Entropy, and the kelvin scale", he: "אנטרופיה, וסולם קלווין" },
        { en: "First form 1824, established by 1860", he: "צורה ראשונה 1824, מבוסס עד 1860" },
      ],
      [
        { en: "Third", he: "השלישי" },
        { en: "Entropy differences vanish towards absolute zero, which cannot be reached in a finite number of steps", he: "הפרשי אנטרופיה נעלמים ליד האפס המוחלט, שאי אפשר להגיע אליו במספר סופי של צעדים" },
        { en: "The zero of entropy", he: "האפס של האנטרופיה" },
        { en: "1906–1912", he: "1906–1912" },
      ],
    ],
  },
  timeline: [
    {
      year: "1724",
      title: { en: "The law at work, unnamed", he: "החוק בפעולה, בלי שם" },
      text: {
        en: "[[person:daniel-fahrenheit|Daniel Fahrenheit]]'s thermometers agree with one another, so that readings taken in different places can be compared. Every such comparison relies on the zeroth law.",
        he: "מדי־החום של [[person:daniel-fahrenheit|דניאל פרנהייט]] מסכימים זה עם זה, ולכן אפשר להשוות קריאות שנעשו במקומות שונים. כל השוואה כזאת נשענת על החוק האפס.",
      },
    },
    {
      year: "1871",
      title: { en: "Maxwell spells it out", he: "מקסוול אומר זאת במפורש" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]]'s *Theory of Heat* discusses what equal temperatures mean and sums it up in the words \"All heat is of the same kind\".",
        he: "*Theory of Heat* של [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] דן במשמעות של טמפרטורות שוות, ומסכם אותה במילים ״כל חום הוא מאותו סוג״.",
      },
    },
    {
      year: "1909",
      title: { en: "A postulate", he: "הנחת יסוד" },
      text: {
        en: "Constantin Carathéodory writes that whenever two systems are each made to reach equilibrium with a third, they are in equilibrium with each other.",
        he: "קונסטנטין קרתאודורי כותב שבכל פעם שמביאים כל אחת משתי מערכות לשיווי משקל עם שלישית, הן נמצאות בשיווי משקל זו עם זו.",
      },
    },
    {
      year: "1935",
      title: { en: "In a textbook", he: "בספר לימוד" },
      text: {
        en: "Meghnad Saha and B. N. Srivastava deduce the statement in *A Treatise on Heat*. Ralph Fowler, discussing the book, is said to have coined the name \"zeroth law\".",
        he: "מגנאד סאהא וב״נ סריווסטווה מסיקים את הטענה ב־*A Treatise on Heat*. מספרים שראלף פאולר טבע את השם ״החוק האפס״ כשדן בספר.",
      },
    },
    {
      year: "1939",
      title: { en: "The name in print", he: "השם בדפוס" },
      text: {
        en: "Fowler and Edward Guggenheim's *Statistical Thermodynamics* calls the postulate of the existence of temperature the zeroth law of thermodynamics.",
        he: "*Statistical Thermodynamics* של פאולר ואדוארד גוגנהיים קורא להנחה של קיום הטמפרטורה החוק האפס של התרמודינמיקה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the zeroth law of thermodynamics in simple terms?", he: "מהו החוק האפס של התרמודינמיקה במילים פשוטות?" },
      answer: {
        en: "If two things are each at the same temperature as a third thing, they are at the same temperature as each other. It is the reason one thermometer can be used to compare many bodies.",
        he: "אם כל אחד משני דברים נמצא באותה טמפרטורה כמו דבר שלישי, הם באותה טמפרטורה זה כמו זה. לכן אפשר להשוות גופים רבים בעזרת מד־חום אחד.",
      },
    },
    {
      question: { en: "Why is it called the zeroth law?", he: "מדוע קוראים לו החוק האפס?" },
      answer: {
        en: "It was named in the 1930s, when the first, second and third laws had long had their numbers. Since it is more basic than they are, it was put before the first and given the number zero.",
        he: "הוא קיבל את שמו בשנות ה־30 של המאה ה־20, כשלחוק הראשון, לשני ולשלישי כבר היו מזמן מספרים. הוא בסיסי מהם, ולכן הציבו אותו לפני הראשון ונתנו לו את המספר אפס.",
      },
    },
    {
      question: { en: "What is an everyday example of the zeroth law?", he: "מהי דוגמה מחיי היום־יום לחוק האפס?" },
      answer: {
        en: "Taking a child's temperature. The thermometer comes to equilibrium with the child and reads 38.5 °C; yesterday it read 36.8 °C. Comparing the two numbers assumes that equal readings would have meant equal temperatures.",
        he: "מדידת חום לילד. מד־החום מגיע לשיווי משקל עם הילד וקורא ⁦38.5 °C⁩; אתמול הוא קרא ⁦36.8 °C⁩. מי שמשווה בין שני המספרים מניח שקריאות שוות היו מעידות על טמפרטורות שוות.",
      },
    },
    {
      question: { en: "Who discovered the zeroth law?", he: "מי גילה את החוק האפס?" },
      answer: {
        en: "Nobody in particular. Thermometer makers had relied on it since the seventeenth century. Maxwell discussed it in 1871 and Carathéodory stated it as a postulate in 1909. Ralph Fowler gave it its name in the 1930s.",
        he: "אף אחד מסוים. בוני מדי־חום הסתמכו עליו מאז המאה ה־17. מקסוול דן בו ב־1871, וקרתאודורי קבע אותו כהנחת יסוד ב־1909. ראלף פאולר נתן לו את שמו בשנות ה־30 של המאה ה־20.",
      },
    },
    {
      question: { en: "Does the zeroth law define temperature?", he: "האם החוק האפס מגדיר טמפרטורה?" },
      answer: {
        en: "It shows that temperature exists: a label shared by all bodies in mutual equilibrium. It does not fix a scale. That takes fixed points and, in the end, the second law.",
        he: "הוא מראה שטמפרטורה קיימת: תווית שמשותפת לכל הגופים בשיווי משקל הדדי. הוא אינו קובע סולם. לשם כך צריך נקודות קבועות, ובסופו של דבר את החוק השני.",
      },
    },
  ],
  related: [
    "thermal-equilibrium",
    "temperature",
    "thermometer",
    "kelvin-scale",
    "heat",
    "first-law-of-thermodynamics",
    "second-law-of-thermodynamics",
    "third-law-of-thermodynamics",
    "entropy",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Zeroth_law_of_thermodynamics",
      label: {
        en: "The zeroth law: Maxwell, Carathéodory, Saha and Srivastava, Fowler and Guggenheim, with their words",
        he: "החוק האפס: מקסוול, קרתאודורי, סאהא וסריווסטווה, פאולר וגוגנהיים, עם דבריהם",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermal_equilibrium",
      label: { en: "Thermal equilibrium between two bodies and within one", he: "שיווי משקל תרמי בין שני גופים ובתוך גוף אחד" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermometer",
      label: { en: "Thermometers, and why different kinds disagree between their fixed points", he: "מדי־חום, ומדוע סוגים שונים אינם מסכימים בין הנקודות הקבועות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Resistance_thermometer",
      label: { en: "The standard equation of the platinum thermometer", he: "המשוואה התקנית של מד־חום הפלטינה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://web.archive.org/web/2020/https://srdata.nist.gov/its90/download/type_k.tab",
      label: { en: "Reference table and function of the type K thermocouple (ITS-90)", he: "טבלת ייחוס ופונקציה של הצמד התרמי מסוג K ‏(ITS-90)" },
      publisher: "NIST, via the Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/Laws_of_thermodynamics",
      label: { en: "The four laws of thermodynamics and when each was established", he: "ארבעת החוקים של התרמודינמיקה ומתי בוסס כל אחד מהם" },
      publisher: "Wikipedia",
    },
  ],
};
