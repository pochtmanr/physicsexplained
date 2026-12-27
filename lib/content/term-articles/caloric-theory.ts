import type { TermArticle } from "./types";

export const caloricTheory: TermArticle = {
  seo: {
    title: { en: "Caloric Theory: Heat as a Fluid, and Why It Failed", he: "תאוריית הקלוריק: חום כנוזל, ולמה היא נכשלה" },
    description: {
      en: "The caloric theory said heat is a weightless fluid that is never made or destroyed. What it explained, how friction broke it, and what is left of it.",
      he: "תאוריית הקלוריק אמרה שחום הוא נוזל חסר משקל שאינו נוצר ואינו נעלם. מה היא הסבירה, איך החיכוך שבר אותה, ומה נשאר ממנה.",
    },
  },
  definition: [
    {
      en: "The caloric theory is the old idea that heat is a substance: an invisible, weightless fluid called *caloric* that soaks into bodies and makes them hot. It was the accepted science of heat from the 1780s to about 1850, and it is wrong.",
      he: "תאוריית הקלוריק היא הרעיון הישן שחום הוא חומר: נוזל בלתי נראה וחסר משקל בשם *קלוריק*, שנספג בגופים ועושה אותם חמים. זה היה המדע המקובל של החום משנות ה־80 של המאה ה־18 ועד 1850 בערך, והוא שגוי.",
    },
    {
      en: "The theory made three claims. Caloric flows by itself from hot bodies to cold ones. Its particles repel one another, which is why bodies swell when they are warmed. And it is conserved: it can move from place to place, but none is ever made and none is ever lost. Antoine Lavoisier, who gave the fluid its place in chemistry, admitted that its existence was a hypothesis.",
      he: "התאוריה טענה שלוש טענות. הקלוריק זורם מעצמו מגופים חמים לקרים. החלקיקים שלו דוחים זה את זה, ולכן גופים תופחים כשמחממים אותם. והוא נשמר: הוא יכול לעבור ממקום למקום, אבל לעולם אינו נוצר ולעולם אינו אובד. אנטואן לבואזיה, שנתן לנוזל את מקומו בכימיה, הודה שקיומו הוא השערה.",
    },
    {
      en: "The third claim is the one that failed. Rubbing two bodies together warms both, with no hot body near to supply the fluid. In 1798 [[person:count-rumford|Count Rumford]] turned that everyday fact into an experiment: a blunt steel borer pressed against a brass cylinder that two horses kept turning in a box of water.",
      he: "הטענה השלישית היא זו שנכשלה. שפשוף של שני גופים מחמם את שניהם, בלי שום גוף חם בסביבה שיספק את הנוזל. ב־1798 הפך [[person:count-rumford|הרוזן רמפורד]] את העובדה היומיומית הזאת לניסוי: מקדח פלדה קהה נלחץ אל גליל פליז, ששני סוסים סובבו בלי הפסק בתוך תיבת מים.",
    },
    {
      scene: "RumfordCannonScene",
      caption: {
        en: "Rumford's water, brought to the boil by friction alone. The open circles are the thermometer readings he printed in 1798. The line is steady frictional power warming the water and the metal with no heat lost; it stops rising at the boiling point. Four hours pass in 24 seconds.",
        he: "המים של רמפורד מגיעים לרתיחה בחיכוך בלבד. העיגולים הריקים הם קריאות מד־החום שהדפיס ב־1798. הקו הוא הספק חיכוך קבוע שמחמם את המים ואת המתכת בלי איבוד חום; הוא מפסיק לעלות בנקודת הרתיחה. ארבע שעות עוברות ב־24 שניות.",
      },
    },
    {
      en: "The water began at 60 °F and boiled after two and a half hours. By Rumford's own count the friction had supplied enough heat to bring 26.58 pounds of ice-cold water to the boil, about 5 million joules, and it could have gone on for as long as the horses walked. A fluid that a body gives out without ever running short of it, he argued, cannot be a fluid.",
      he: "המים התחילו ב־⁦60 °F⁩ ורתחו אחרי שעתיים וחצי. לפי החשבון של רמפורד עצמו סיפק החיכוך די חום כדי להביא 26.58 ליברות של מים קרים כקרח לרתיחה, בערך 5 מיליון ג׳אול, והוא היה יכול להימשך כל עוד הסוסים הולכים. נוזל שגוף פולט בלי שייגמר לו לעולם, טען, אינו יכול להיות נוזל.",
    },
  ],
  sections: [
    {
      title: { en: "What the theory explained", he: "מה הסבירה התאוריה" },
      blocks: [
        {
          en: "It was a good theory, and for most of what was then measured it gave the right numbers. Its best ground was the mixing of hot and cold bodies. Drop a hot piece of metal into cool water, keep the room out, and the heat the metal loses is exactly the heat the water gains. That is just what a fluid poured from one vessel into another would do.",
          he: "זו הייתה תאוריה טובה, וברוב מה שמדדו אז היא נתנה את המספרים הנכונים. הכי חזקה היא הייתה בערבוב של גופים חמים וקרים. הפילו פיסת מתכת חמה למים קרים, הרחיקו את השפעת החדר, והחום שהמתכת מאבדת הוא בדיוק החום שהמים מקבלים. בדיוק כך היה מתנהג נוזל שמוזגים מכלי לכלי.",
        },
        {
          scene: "CalorimeterMixtureScene",
          caption: {
            en: "A hot block in cool water: what one loses, the other gains. The block's temperature falls and the water's rises until they meet. In an insulated cup, where nothing does any work, heat really is conserved, and this is the case the caloric theory was built on.",
            he: "גוש חם במים קרים: מה שהאחד מאבד, השני מקבל. הטמפרטורה של הגוש יורדת ושל המים עולה עד שהן נפגשות. בכוס מבודדת, שבה שום דבר אינו עושה עבודה, החום באמת נשמר, וזה המקרה שעליו נבנתה תאוריית הקלוריק.",
          },
        },
        {
          en: "With 150 g of copper at 100 °C the figure ends at 25.2 °C. About 4320 J have left the copper and the same 4320 J have entered the water. [[person:joseph-black|Joseph Black]]'s two discoveries fitted the picture too. Different substances hold different amounts of the fluid for each degree, which is [[term:specific-heat-capacity|specific heat]]. And melting ice soaks up caloric without growing warmer, which is [[term:latent-heat|latent heat]]: the fluid was said to combine with the ice and become hidden.",
          he: "עם ⁦150 g⁩ של נחושת ב־⁦100 °C⁩ האיור מסתיים ב־⁦25.2 °C⁩. בערך ⁦4320 J⁩ יצאו מהנחושת, ואותם ⁦4320 J⁩ נכנסו למים. גם שתי התגליות של [[person:joseph-black|ג׳וזף בלק]] התאימו לתמונה. חומרים שונים מחזיקים כמויות שונות של הנוזל לכל מעלה, וזה [[term:specific-heat-capacity|חום סגולי]]. וקרח נמס סופג קלוריק בלי להתחמם, וזה [[term:latent-heat|חום כמוס]]: אמרו שהנוזל מתרכב עם הקרח ונעשה נסתר.",
        },
        {
          en: "The theory reached further. Bodies expand on heating because the self-repelling fluid pushes their particles apart. A cup of tea cools because caloric spreads from where it is dense to where it is thin. Pierre-Simon Laplace, a calorist, corrected Newton's formula for the speed of sound by allowing for the heat squeezed out of air as a sound wave compresses it, which raised the prediction from about 290 m/s to the measured 340 m/s. And in 1824 [[person:sadi-carnot|Sadi Carnot]] reasoned from the fall of caloric between a hot and a cold body to the greatest work a [[term:heat-engine|heat engine]] can give, a result that still stands.",
          he: "התאוריה הגיעה רחוק יותר. גופים מתפשטים בחימום כי הנוזל, שדוחה את עצמו, דוחף את החלקיקים שלהם זה מזה. כוס תה מתקררת כי הקלוריק מתפשט ממקום צפוף למקום דליל. פייר־סימון לפלס, שהחזיק בתאוריה, תיקן את הנוסחה של ניוטון למהירות הקול. הוא הביא בחשבון את החום שנסחט מהאוויר כשגל קול דוחס אותו, והחיזוי עלה מכ־⁦290 m/s⁩ לערך המדוד, ⁦340 m/s⁩. וב־1824 הסיק [[person:sadi-carnot|סאדי קרנו]] מהנפילה של קלוריק מגוף חם לגוף קר מהי העבודה הגדולה ביותר ש[[term:heat-engine|מנוע חום]] יכול לתת, תוצאה שעומדת עד היום.",
        },
      ],
    },
    {
      title: { en: "Where it failed: friction", he: "היכן היא נכשלה: חיכוך" },
      blocks: [
        {
          en: "Calorists had an answer to friction. Rubbing or cutting a body, they said, lowers its capacity for heat, so that caloric it already held is pressed out, like water from a sponge. The answer can be tested, and Rumford tested it. He took the chips his borer had cut from a gun and equal weights of thin slips sawn from the same block, heated both in boiling water and dropped them into cold water. The two portions of water were warmed alike. The chips had lost none of their capacity for heat.",
          he: "לתומכי הקלוריק הייתה תשובה לחיכוך. שפשוף או חיתוך של גוף, אמרו, מקטינים את קיבול החום שלו, וקלוריק שכבר היה בו נסחט החוצה, כמו מים מספוג. את התשובה הזאת אפשר לבדוק, ורמפורד בדק. הוא לקח את השבבים שהמקדח שלו חתך מתותח, ומשקל שווה של פסים דקים שנוסרו מאותו גוש, חימם את שניהם במים רותחים והפיל אותם למים קרים. שתי מנות המים התחממו במידה שווה. השבבים לא איבדו דבר מקיבול החום שלהם.",
        },
        {
          en: "That left the supply itself. His borer gave off heat faster than nine large wax candles burning together, and nothing in the metal, the water or the air was being used up. His conclusion: anything which an insulated body, or system of bodies, can continue to furnish without limitation cannot possibly be a material substance, and it is hard to form any idea of what was excited in these experiments, *except it be motion*.",
          he: "נשארה האספקה עצמה. המקדח שלו פלט חום מהר יותר מתשעה נרות שעווה גדולים שבוערים יחד, ושום דבר במתכת, במים או באוויר לא התכלה. מסקנתו: דבר שגוף מבודד, או מערכת של גופים, יכולים להמשיך ולספק בלי גבול אינו יכול להיות חומר, וקשה להעלות על הדעת מה התעורר בניסויים האלה, *אלא אם כן זו תנועה*.",
        },
        {
          en: "A year later the young [[person:humphry-davy|Humphry Davy]] reported that he had melted two pieces of ice by rubbing them together. The experiment is in every textbook, but it proves little. Melting that much ice in a few minutes needs far more power than two slippery surfaces can supply by friction, and most of the heat must have leaked in from the surroundings. Davy's conclusion was right and his evidence was weak.",
          he: "שנה אחר כך דיווח [[person:humphry-davy|האמפרי דייווי]] הצעיר שהתיך שתי חתיכות קרח בכך ששפשף אותן זו בזו. הניסוי מופיע בכל ספר לימוד, אבל הוא מוכיח מעט. כדי להתיך כל כך הרבה קרח בדקות ספורות צריך הספק גדול בהרבה ממה ששני משטחים חלקלקים יכולים לספק בחיכוך, ורוב החום דלף כנראה מהסביבה. המסקנה של דייווי הייתה נכונה והראיות שלו חלשות.",
        },
      ],
    },
    {
      title: { en: "Why it lasted another fifty years", he: "למה היא החזיקה עוד חמישים שנה" },
      blocks: [
        {
          en: "Rumford did not finish the theory. Two and a half hours is not *without limitation*, his critics replied, and he had no number that tied the work of the horses to the heat in the water. He had not measured the work at all, and he said himself that he had not allowed for the heat that escaped. Meanwhile caloric went on giving correct answers, as in Laplace's and Carnot's work. A theory is not dropped while it works and nothing better is on offer.",
          he: "רמפורד לא חיסל את התאוריה. שעתיים וחצי אינן *בלי גבול*, השיבו מבקריו, ולא היה לו מספר שקושר את עבודת הסוסים לחום שבמים. הוא לא מדד את העבודה כלל, והוא עצמו אמר שלא הביא בחשבון את החום שברח. בינתיים המשיך הקלוריק לתת תשובות נכונות, כמו בעבודות של לפלס ושל קרנו. לא זונחים תאוריה כשהיא עובדת ואין טובה ממנה.",
        },
        {
          en: "What was missing came in the 1840s. [[person:james-prescott-joule|James Joule]] measured how much work it takes to make a given amount of heat, by one method after another: an electromagnetic engine, water forced through narrow tubes, air compressed, paddle wheels in water, oil and mercury, iron discs rubbed together. The answer was always close to the same figure, 772 foot-pounds for the heat that warms a pound of water by 1 °F. This is the [[term:mechanical-equivalent-of-heat|mechanical equivalent of heat]]. A fluid squeezed out of matter has no reason to appear in a fixed proportion to the work, whatever is rubbed or stirred. A conversion does.",
          he: "מה שהיה חסר הגיע בשנות ה־40 של המאה ה־19. [[person:james-prescott-joule|ג׳יימס ג׳ול]] מדד כמה עבודה דרושה כדי ליצור כמות נתונה של חום, בשיטה אחר שיטה: מנוע אלקטרומגנטי, מים שנדחפים דרך צינורות צרים, אוויר שנדחס, גלגלי כפות במים, בשמן ובכספית, דסקות ברזל שמשתפשפות זו בזו. התשובה הייתה תמיד קרובה לאותו מספר, 772 רגל־ליברה לחום שמחמם ליברה של מים ב־⁦1 °F⁩. זהו [[term:mechanical-equivalent-of-heat|השקול המכני של החום]]. לנוזל שנסחט מחומר אין סיבה להופיע ביחס קבוע לעבודה, יהיה אשר יהיה הדבר שמשפשפים או בוחשים. להמרה יש.",
        },
        {
          en: "In 1850 [[person:rudolf-clausius|Rudolf Clausius]] drew the consequence. He kept what the calorists had worked out and replaced one principle: not heat but energy is conserved, and heat and work are two ways of handing it over. Carnot's result survived the change, on a new foundation. Popular books went on speaking of caloric for decades.",
          he: "ב־1850 הסיק [[person:rudolf-clausius|רודולף קלאוזיוס]] את המסקנה. הוא שמר את מה שתומכי הקלוריק חישבו והחליף עיקרון אחד: לא החום נשמר אלא האנרגיה, וחום ועבודה הם שתי דרכים להעביר אותה. התוצאה של קרנו שרדה את השינוי, על יסוד חדש. ספרים עממיים המשיכו לדבר על קלוריק עוד עשרות שנים.",
        },
      ],
    },
    {
      title: { en: "What is left of caloric", he: "מה נשאר מהקלוריק" },
      blocks: [
        {
          en: "The fluid is gone, but its language is everywhere. Heat still *flows*. Bodies still have a heat *capacity*, as if they were vessels. The [[term:calorie|calorie]] is named after caloric. And people still say that a body contains heat, which modern physics denies: a body has [[term:internal-energy|internal energy]], and [[term:heat|heat]] is only the name for energy passing to a colder body.",
          he: "הנוזל איננו, אבל השפה שלו בכל מקום. חום עדיין *זורם*. לגופים עדיין יש *קיבול* חום, כאילו היו כלים. [[term:calorie|הקלוריה]] קרויה על שם הקלוריק. ואנשים עדיין אומרים שגוף מכיל חום, והפיזיקה המודרנית שוללת זאת: לגוף יש [[term:internal-energy|אנרגיה פנימית]], ו[[term:heat|חום]] הוא רק השם לאנרגיה שעוברת לגוף קר יותר.",
        },
        {
          en: "The theory also survives as a working rule with a known limit. Whenever no work is done, heat alone is conserved, and every calculation of mixing, of [[term:calorimetry|calorimetry]] and of heat conduction may treat it as an indestructible fluid without error. The rule fails only where work comes in: at a borer, in a steam engine, in a gas that is compressed. The full story is on the topic page [[/thermodynamics/heat-and-the-caloric-theory|heat and the caloric theory]].",
          he: "התאוריה שרדה גם ככלל עבודה שגבולו ידוע. כל עוד לא נעשית עבודה, החום לבדו נשמר, וכל חישוב של ערבוב, של [[term:calorimetry|קלורימטריה]] ושל הולכת חום יכול להתייחס אליו כאל נוזל שאינו נעלם, בלי לטעות. הכלל נכשל רק היכן שנכנסת עבודה: במקדח, במנוע קיטור, בגז שנדחס. הסיפור המלא נמצא בעמוד הנושא [[/thermodynamics/heat-and-the-caloric-theory|חום ותאוריית הקלוריק]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "m_1 c_1\\,(T_1 - T_f) = m_2 c_2\\,(T_f - T_2)",
      text: {
        en: "The rule the caloric theory was built on: in an insulated mixture the heat lost by the hot body equals the heat gained by the cold one. It is still correct whenever no work is done.",
        he: "הכלל שעליו נבנתה תאוריית הקלוריק: בתערובת מבודדת החום שהגוף החם מאבד שווה לחום שהגוף הקר מקבל. הוא עדיין נכון כל עוד לא נעשית עבודה.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "\\Delta T = \\frac{W}{m\\,c}",
      text: {
        en: "What the theory forbids: work W warming a mass m with nothing else cooling. Rumford's borer and Joule's paddle wheel both do it.",
        he: "מה שהתאוריה אוסרת: עבודה W שמחממת מסה m בלי ששום דבר אחר מתקרר. גם המקדח של רמפורד וגם גלגל הכפות של ג׳ול עושים זאת.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
    {
      tex: "J = \\frac{W}{Q}",
      text: {
        en: "The mechanical equivalent of heat: work spent, divided by heat produced. It is the same number for every method, which a fluid cannot explain.",
        he: "השקול המכני של החום: העבודה שהושקעה חלקי החום שנוצר. זהו אותו מספר בכל שיטה, ונוזל אינו יכול להסביר זאת.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    },
    {
      tex: "\\Delta U = Q - W",
      text: {
        en: "What replaced the conservation of caloric. The internal energy U of a body changes by the heat Q it receives less the work W it does. With W = 0 it says what the calorists said.",
        he: "מה שהחליף את שימור הקלוריק. האנרגיה הפנימית U של גוף משתנה בחום Q שהוא מקבל פחות העבודה W שהוא עושה. כאשר W = 0 המשוואה אומרת את מה שאמרו תומכי הקלוריק.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
    {
      tex: "v = \\sqrt{\\gamma\\,\\frac{P}{\\rho}}",
      text: {
        en: "The speed of sound in a gas of pressure P and density ρ, with Laplace's factor γ = 1.4 for air. Newton's formula lacked γ and came out about 16% too low.",
        he: "מהירות הקול בגז שלחצו P וצפיפותו ρ, עם הגורם של לפלס, γ = 1.4 באוויר. בנוסחה של ניוטון חסר γ, והיא נתנה ערך נמוך מדי בכ־16%.",
      },
    },
  ],
  table: {
    title: { en: "What the caloric theory explained, and how it is explained now", he: "מה הסבירה תאוריית הקלוריק, ואיך מסבירים זאת היום" },
    intro: {
      en: "For most observations the two accounts give the same numbers. They part in the last two rows.",
      he: "ברוב התצפיות שני ההסברים נותנים אותם מספרים. הם נפרדים בשתי השורות האחרונות.",
    },
    header: [
      { en: "Observation", he: "תצפית" },
      { en: "Caloric theory", he: "תאוריית הקלוריק" },
      { en: "Today", he: "היום" },
    ],
    rows: [
      [
        { en: "A hot body warms a cold one", he: "גוף חם מחמם גוף קר" },
        { en: "Caloric flows from where it is dense to where it is thin", he: "קלוריק זורם ממקום צפוף למקום דליל" },
        { en: "Energy passes as heat from the higher temperature to the lower", he: "אנרגיה עוברת כחום מהטמפרטורה הגבוהה לנמוכה" },
      ],
      [
        { en: "Heat lost equals heat gained in a mixture", he: "בתערובת, החום שאבד שווה לחום שהתקבל" },
        { en: "Caloric is conserved", he: "הקלוריק נשמר" },
        { en: "Energy is conserved, and no work is done", he: "האנרגיה נשמרת, ולא נעשית עבודה" },
      ],
      [
        { en: "Substances differ in specific heat", he: "לחומרים שונים חום סגולי שונה" },
        { en: "They hold different amounts of caloric for each degree", he: "הם מחזיקים כמויות שונות של קלוריק לכל מעלה" },
        { en: "Their molecules store energy in different numbers of ways", he: "המולקולות שלהם אוגרות אנרגיה במספר שונה של דרכים" },
      ],
      [
        { en: "Melting ice takes heat without warming", he: "קרח נמס מקבל חום בלי להתחמם" },
        { en: "Caloric combines with the ice and becomes latent", he: "הקלוריק מתרכב עם הקרח ונעשה כמוס" },
        { en: "The energy goes into loosening the bonds between molecules", he: "האנרגיה הולכת להרפיית הקשרים בין המולקולות" },
      ],
      [
        { en: "Bodies expand when heated", he: "גופים מתפשטים בחימום" },
        { en: "Self-repelling caloric pushes the particles apart", he: "הקלוריק דוחה את עצמו ודוחף את החלקיקים זה מזה" },
        { en: "Faster-moving molecules keep a greater average distance", he: "מולקולות מהירות יותר שומרות על מרחק ממוצע גדול יותר" },
      ],
      [
        { en: "Friction warms both bodies, without end", he: "חיכוך מחמם את שני הגופים, בלי סוף" },
        { en: "Caloric is squeezed out as the capacity for heat falls (refuted by Rumford's chips)", he: "קלוריק נסחט החוצה כשקיבול החום יורד (השבבים של רמפורד הפריכו זאת)" },
        { en: "Work is turned into internal energy", he: "עבודה הופכת לאנרגיה פנימית" },
      ],
      [
        { en: "A fixed amount of work always gives the same heat", he: "כמות קבועה של עבודה נותנת תמיד אותו חום" },
        { en: "No explanation", he: "אין הסבר" },
        { en: "Heat and work are both transfers of energy: 4.186 J for each calorie", he: "חום ועבודה הם שניהם העברות של אנרגיה: ⁦4.186 J⁩ לכל קלוריה" },
      ],
    ],
  },
  timeline: [
    {
      year: { en: "About 1760", he: "בסביבות 1760" },
      title: { en: "Heat becomes a measured quantity", he: "החום נעשה גודל מדיד" },
      text: {
        en: "[[person:joseph-black|Joseph Black]] separates quantity of heat from temperature and finds specific and latent heat. His results suit the picture of a conserved fluid.",
        he: "[[person:joseph-black|ג׳וזף בלק]] מפריד בין כמות החום לטמפרטורה ומגלה את החום הסגולי ואת החום הכמוס. התוצאות שלו מתאימות לתמונה של נוזל שנשמר.",
      },
    },
    {
      year: "1783",
      title: { en: "An igneous fluid", he: "נוזל אש" },
      text: {
        en: "On 28 June and 13 July Antoine Lavoisier reads his *Reflections on Phlogiston* to the Paris Academy of Sciences and proposes a subtle fluid as the cause of heat.",
        he: "ב־28 ביוני וב־13 ביולי קורא אנטואן לבואזיה את *הרהורים על הפלוגיסטון* לפני האקדמיה למדעים בפריז, ומציע נוזל דק כסיבת החום.",
      },
    },
    {
      year: "1787",
      title: { en: "The word caloric", he: "המילה קלוריק" },
      text: {
        en: "Louis-Bernard Guyton de Morveau uses *calorique* in the new chemical nomenclature that he edits with Lavoisier. The English word follows in a translation of 1788.",
        he: "לואי־ברנאר גיטון דה מורבו משתמש במילה *calorique* במינוח הכימי החדש שהוא עורך עם לבואזיה. המילה האנגלית באה בתרגום מ־1788.",
      },
    },
    {
      year: "1798",
      title: { en: "Rumford's cannon", he: "התותח של רמפורד" },
      text: {
        en: "On 25 January the Royal Society hears [[person:count-rumford|Count Rumford]]'s paper on the heat excited by friction: water boiled with no fire, and no end to the supply.",
        he: "ב־25 בינואר שומעת החברה המלכותית את המאמר של [[person:count-rumford|הרוזן רמפורד]] על החום שהחיכוך מעורר: מים רתחו בלי אש, ולאספקה אין סוף.",
      },
    },
    {
      year: "1799",
      title: { en: "Davy rubs ice", he: "דייווי משפשף קרח" },
      text: {
        en: "[[person:humphry-davy|Humphry Davy]], aged 20, publishes his melting of ice by friction. It became famous and is now judged to prove little.",
        he: "[[person:humphry-davy|האמפרי דייווי]], בן 20, מפרסם את התכת הקרח בחיכוך. הניסוי התפרסם מאוד, והיום סבורים שהוא מוכיח מעט.",
      },
    },
    {
      year: "1824",
      title: { en: "Carnot's engine", he: "המנוע של קרנו" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] finds the limit of every heat engine by reasoning with caloric that falls from a hot body to a cold one.",
        he: "[[person:sadi-carnot|סאדי קרנו]] מוצא את הגבול של כל מנוע חום, מתוך מחשבה על קלוריק שנופל מגוף חם לגוף קר.",
      },
    },
    {
      year: "1842–1850",
      title: { en: "Work has a price in heat", he: "לעבודה יש מחיר בחום" },
      text: {
        en: "[[person:julius-von-mayer|Julius von Mayer]] publishes a value for the mechanical equivalent of heat in May 1842. [[person:james-prescott-joule|Joule]] measures it by many methods and settles on 772 foot-pounds in 1850.",
        he: "[[person:julius-von-mayer|יוליוס פון מאייר]] מפרסם ערך לשקול המכני של החום במאי 1842. [[person:james-prescott-joule|ג׳ול]] מודד אותו בשיטות רבות ומגיע ב־1850 ל־772 רגל־ליברה.",
      },
    },
    {
      year: "1850",
      title: { en: "Energy takes over", he: "האנרגיה תופסת את המקום" },
      text: {
        en: "[[person:rudolf-clausius|Rudolf Clausius]] shows that the results of the calorists stand if the conservation of heat is replaced by the conservation of energy.",
        he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מראה שהתוצאות של תומכי הקלוריק עומדות אם מחליפים את שימור החום בשימור האנרגיה.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the caloric theory in simple terms?", he: "מהי תאוריית הקלוריק במילים פשוטות?" },
      answer: {
        en: "The belief that heat is an invisible fluid with no weight. Hot things were thought to be full of it, and it was thought to flow into colder things without ever being created or used up.",
        he: "האמונה שחום הוא נוזל בלתי נראה וחסר משקל. חשבו שדברים חמים מלאים בו, ושהוא זורם לדברים קרים יותר בלי שהוא נוצר או מתכלה לעולם.",
      },
    },
    {
      question: { en: "Who disproved the caloric theory?", he: "מי הפריך את תאוריית הקלוריק?" },
      answer: {
        en: "No single person. [[person:count-rumford|Rumford]] gave the strongest argument against it in 1798, but the theory stayed in use. It was given up after [[person:james-prescott-joule|Joule]] had measured the mechanical equivalent of heat in the 1840s and [[person:rudolf-clausius|Clausius]] had rebuilt the theory of heat on energy in 1850.",
        he: "לא אדם אחד. [[person:count-rumford|רמפורד]] נתן את הטיעון החזק ביותר נגדה ב־1798, אבל התאוריה נשארה בשימוש. זנחו אותה אחרי ש[[person:james-prescott-joule|ג׳ול]] מדד את השקול המכני של החום בשנות ה־40 של המאה ה־19 ו[[person:rudolf-clausius|קלאוזיוס]] בנה מחדש את תורת החום על האנרגיה ב־1850.",
      },
    },
    {
      question: { en: "Why was the caloric theory accepted for so long?", he: "למה תאוריית הקלוריק הייתה מקובלת זמן רב כל כך?" },
      answer: {
        en: "Because it worked. As long as no work is done, heat really is conserved, so the theory gave correct numbers for mixing, melting and the conduction of heat. It also led to true results about the speed of sound and about engines.",
        he: "כי היא עבדה. כל עוד לא נעשית עבודה החום באמת נשמר, ולכן התאוריה נתנה מספרים נכונים לערבוב, להתכה ולהולכת חום. היא גם הובילה לתוצאות נכונות על מהירות הקול ועל מנועים.",
      },
    },
    {
      question: { en: "Is the calorie connected with caloric?", he: "האם הקלוריה קשורה לקלוריק?" },
      answer: {
        en: "Yes, in name. Both come from the Latin *calor*, heat, and the [[term:calorie|calorie]] was introduced in France around 1820, while heat was still held to be a fluid. The unit outlived the theory.",
        he: "כן, בשם. שתי המילים באות מ־*calor*, חום בלטינית, ו[[term:calorie|הקלוריה]] הוצגה בצרפת בסביבות 1820, כשעוד חשבו שחום הוא נוזל. היחידה האריכה ימים יותר מהתאוריה.",
      },
    },
  ],
  related: [
    "heat",
    "mechanical-equivalent-of-heat",
    "calorie",
    "specific-heat-capacity",
    "latent-heat",
    "calorimetry",
    "internal-energy",
    "first-law-of-thermodynamics",
    "conservation-of-energy",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Caloric_theory",
      label: {
        en: "Caloric theory: Lavoisier's igneous fluid, the word caloric, its successes and Clausius's paper of 1850",
        he: "תאוריית הקלוריק: נוזל האש של לבואזיה, המילה קלוריק, הצלחות התאוריה והמאמר של קלאוזיוס מ־1850",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.av8n.com/physics/refs/rumford-1798.html",
      label: {
        en: "Count Rumford, An Inquiry concerning the Source of the Heat which is excited by Friction (1798), full text",
        he: "הרוזן רמפורד, An Inquiry concerning the Source of the Heat which is excited by Friction ‏(1798), הטקסט המלא",
      },
      publisher: "av8n.com",
    },
    {
      url: "https://www.jstor.org/stable/108427",
      label: {
        en: "James Prescott Joule, On the Mechanical Equivalent of Heat (1850), with his account of Rumford and Davy",
        he: "ג׳יימס פרסקוט ג׳ול, On the Mechanical Equivalent of Heat ‏(1850), עם תיאורו את רמפורד ואת דייווי",
      },
      publisher: "Royal Society, via JSTOR",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heat",
      label: { en: "Heat: from Black's measurements to the modern definition", he: "חום: מהמדידות של בלק ועד ההגדרה המודרנית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Julius_von_Mayer",
      label: { en: "Julius von Mayer and his paper of May 1842", he: "יוליוס פון מאייר והמאמר שלו ממאי 1842" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Calorie",
      label: { en: "The calorie and the origin of its name", he: "הקלוריה ומקור שמה" },
      publisher: "Wikipedia",
    },
  ],
};
