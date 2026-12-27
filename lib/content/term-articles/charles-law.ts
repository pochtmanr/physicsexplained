import type { TermArticle } from "./types";

export const charlesLaw: TermArticle = {
  seo: {
    title: { en: "Charles's Law: Definition, Formula and Examples", he: "חוק שארל: הגדרה, נוסחה ודוגמאות" },
    description: { en: "Charles's law: at constant pressure the volume of a gas grows in proportion to its temperature in kelvin. Formula, examples, and why hot-air balloons fly.", he: "חוק שארל: בלחץ קבוע הנפח של גז גדל ביחס ישר לטמפרטורה בקלווין. הנוסחה, דוגמאות, ולמה כדור פורח עולה." },
  },
  definition: [
    { en: "Charles's law says that a gas kept at constant pressure takes up a volume proportional to its temperature, when the temperature is counted from [[term:absolute-zero|absolute zero]]. Heat a gas from 300 K to 600 K and it needs twice the room. In a formula, $V/T$ stays the same.", he: "חוק שארל אומר שגז שמוחזק בלחץ קבוע תופס נפח פרופורציונלי לטמפרטורה שלו, כשסופרים את הטמפרטורה מ[[term:absolute-zero|האפס המוחלט]]. חממו גז מ־⁦300 K⁩ ל־⁦600 K⁩, והוא צריך פי שניים מקום. בנוסחה, $V/T$ נשאר אותו דבר." },
    { en: "The kelvin matters. From 20 °C to 40 °C the number on the thermometer doubles, but the gas has gone from 293 K to 313 K and grows by only 7%. A handy way to say it: at 0 °C a gas has a certain volume, and every degree of warming adds 1/273 of that volume, whatever the gas.", he: "הקלווין חשוב כאן. מ־⁦20 °C⁩ ל־⁦40 °C⁩ המספר על מד־החום מוכפל, אבל הגז עבר מ־⁦293 K⁩ ל־⁦313 K⁩ וגדל רק ב־7%. דרך נוחה לומר זאת: ב־⁦0 °C⁩ יש לגז נפח מסוים, וכל מעלה של חימום מוסיפה ⁦1/273⁩ מהנפח הזה, יהיה הגז אשר יהיה." },
    { en: "Volume and temperature are proportional only while the pressure stays the same, so the gas must be free to push something aside. That may be a sliding piston, the skin of a slack balloon, or simply the open air. In a closed bottle the gas cannot spread, and its pressure rises instead.", he: "הנפח והטמפרטורה פרופורציונליים רק כל עוד הלחץ נשאר קבוע, ולכן הגז חייב להיות חופשי לדחוף משהו הצידה. זו יכולה להיות בוכנה שנעה, דופן של בלון רפוי, או פשוט האוויר הפתוח. בבקבוק סגור הגז לא יכול להתפשט, ובמקום זה הלחץ שלו עולה." },
    {
      scene: "GasLawLinesScene",
      caption: { en: "Four gases grow along almost the same line. They are helium, hydrogen, nitrogen and carbon dioxide. The points are reference data for one mole. The dashed line runs through the volumes at 0 °C and 100 °C and is carried on down to zero volume. The ring marks where the data for the gas begin. Thinner gases aim closer to −273.15 °C.", he: "ארבעה גזים גדלים לאורך כמעט אותו קו. אלה הליום, מימן, חנקן ופחמן דו־חמצני. הנקודות הן נתוני ייחוס למול אחד. הקו המקווקו עובר דרך הנפחים ב־⁦0 °C⁩ וב־⁦100 °C⁩ וממשיך למטה עד נפח אפס. הטבעת מסמנת היכן מתחילים הנתונים של הגז. גזים דלילים יותר מכוונים קרוב יותר ל־⁦−273.15 °C⁩." },
    },
    { en: "No gas follows its line to the end. Each turns liquid first, and the line only points at zero. What the point means is told under [[term:absolute-zero|absolute zero]].", he: "אף גז לא הולך לאורך הקו שלו עד הסוף. כל אחד הופך קודם לנוזל, והקו רק מצביע על האפס. מה פירוש הנקודה הזאת, על כך מספר הערך [[term:absolute-zero|האפס המוחלט]]." },
  ],
  sections: [
    {
      title: { en: "Why a hot-air balloon rises", he: "למה כדור פורח עולה" },
      blocks: [
        { en: "The mouth of a hot-air balloon is open, so the air inside has the pressure of the air outside. Light the burner and that air follows Charles's law. Warmed from 15 °C to 100 °C, each cubic metre needs 1.295 cubic metres. The bag cannot grow, so the surplus spills out of the mouth, and the balloon now holds less air than the cool air it pushes aside. The difference is what it can carry.", he: "הפתח של כדור פורח באוויר חם אינו סגור, ולכן לאוויר שבפנים יש הלחץ של האוויר שבחוץ. הדליקו את המבער, והאוויר הזה מציית לחוק שארל. בחימום מ־⁦15 °C⁩ ל־⁦100 °C⁩ כל מטר מעוקב צריך 1.295 מטרים מעוקבים. המעטפת לא יכולה לגדול, ולכן העודף נשפך החוצה דרך הפתח, ועכשיו יש בכדור פחות אוויר מהאוויר הקריר שהוא דוחק הצידה. ההפרש הוא מה שהוא יכול לשאת." },
        {
          scene: "HotAirLiftScene",
          caption: { en: "The balloon lifts as much as the air it has pushed out. The bag holds 2800 cubic metres. Heat the air inside, and dots leave it as the gas spreads. The graph shows the lift for the chosen morning. On a warm day there is less difference between inside and outside, and the same flame lifts fewer people.", he: "הכדור הפורח מרים מסה ששווה לאוויר שהוא דחף החוצה. המעטפת מכילה 2800 מטרים מעוקבים. חממו את האוויר שבפנים, ונקודות עוזבות אותה ככל שהגז מתפשט. הגרף מראה את העילוי בבוקר שנבחר. ביום חם ההבדל בין הפנים לחוץ קטן יותר, ואותה להבה מרימה פחות אנשים." },
        },
        { en: "On a morning of 15 °C with the air inside at 100 °C, a common sport balloon can hold up 781 kilograms, with fabric, burner, basket and passengers included. At 30 °C outside only 611 kilograms are left. A cool morning is good for flying.", he: "בבוקר של ⁦15 °C⁩, כשהאוויר בפנים ב־⁦100 °C⁩, כדור פורח ספורטיבי נפוץ יכול לשאת 781 קילוגרם, כולל הבד, המבער, הסל והנוסעים. כשבחוץ ⁦30 °C⁩ נשארים רק 611 קילוגרם. בוקר קריר טוב לטיסה." },
      ],
    },
    {
      title: { en: "Around the house", he: "בבית" },
      blocks: [
        { en: "Close an empty plastic bottle in a warm room and put it into a freezer at −18 °C. The air inside shrinks by 13%, and the walls are drawn in. A slack balloon in the sun fills out. In an oven at 180 °C the air trapped in dough takes 1.5 times the room it had at 20 °C, although steam does more of the work in a rising loaf.", he: "סגרו בקבוק פלסטיק ריק בחדר חם והכניסו אותו למקפיא ב־⁦−18 °C⁩. האוויר שבפנים מתכווץ ב־13%, והדפנות נמשכות פנימה. בלון רפוי מתמלא בשמש. בתנור של ⁦180 °C⁩ האוויר הכלוא בבצק תופס פי 1.5 מהמקום שתפס ב־⁦20 °C⁩, אם כי את רוב העבודה בכיכר שתופחת עושים אדי המים." },
        { en: "To double the volume of a gas that starts at 20 °C you must heat it to 313 °C. Solids and liquids expand far less, and each at its own rate. Gases are the exception: they all expand alike. That is why a gas can serve as a thermometer for all the others.", he: "כדי להכפיל את הנפח של גז שמתחיל ב־⁦20 °C⁩ צריך לחמם אותו ל־⁦313 °C⁩. מוצקים ונוזלים מתפשטים הרבה פחות, וכל אחד בקצב משלו. הגזים הם היוצאים מן הכלל: כולם מתפשטים באותה מידה. לכן גז יכול לשמש מד־חום לכל האחרים." },
      ],
    },
    {
      title: { en: "Whose law is it?", he: "של מי החוק?" },
      blocks: [
        { en: "[[person:jacques-charles|Jacques Charles]] is remembered for a flight. On 1 December 1783 he rose over Paris in a balloon filled with hydrogen, ten days after the first people had flown on hot air. An earlier balloon of his, sent up without passengers that August, had shown the law at work before anyone wrote it down: the hydrogen came out of the generator hot and shrank as it cooled, so the balloon was hard to fill.", he: "את [[person:jacques-charles|ז׳אק שארל]] זוכרים בזכות טיסה. ב־1 בדצמבר 1783 הוא עלה מעל פריז בכדור פורח מלא מימן, עשרה ימים אחרי שבני האדם הראשונים טסו באוויר חם. כדור קודם שלו, שנשלח בלי נוסעים באוגוסט של אותה שנה, הראה את החוק בפעולה עוד לפני שמישהו כתב אותו: המימן יצא מהמחולל חם והתכווץ כשהתקרר, ולכן היה קשה למלא את הכדור." },
        { en: "Charles never published his measurements. [[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] read his own to the Institute in Paris on 31 January 1802 and mentioned that Charles had noticed the same thing 15 years before. In England John Dalton had reported in October 1801 that all gases expand equally. So the law has three possible owners, and some books call it Gay-Lussac's law. Others keep that name for the pressure of a gas in a closed vessel, so it is best to look at the formula.", he: "שארל מעולם לא פרסם את המדידות שלו. [[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] הציג את שלו בפני המכון בפריז ב־31 בינואר 1802, וציין ששארל הבחין באותו דבר 15 שנה קודם. באנגליה דיווח ג׳ון דלטון באוקטובר 1801 שכל הגזים מתפשטים במידה שווה. כך שלחוק יש שלושה בעלים אפשריים, ויש ספרים שקוראים לו חוק גה־ליסאק. אחרים שומרים את השם הזה ללחץ של גז בכלי סגור, ולכן כדאי להסתכל על הנוסחה." },
        { en: "Neither man measured what we now call the law. Gay-Lussac compared the volumes at 0 °C and at 100 °C and found the same growth in every gas, one part in 266.66 for each degree. That the growth is proportional to the temperature in between depends on how temperature is defined, and that was settled only later, with the [[term:kelvin-scale|Kelvin scale]].", he: "אף אחד מהשניים לא מדד את מה שאנחנו קוראים לו היום החוק. גה־ליסאק השווה את הנפחים ב־⁦0 °C⁩ וב־⁦100 °C⁩ ומצא בכל גז אותו גידול, חלק אחד מ־266.66 לכל מעלה. השאלה אם הגידול פרופורציונלי לטמפרטורה גם באמצע תלויה בהגדרה של הטמפרטורה, וזו נקבעה רק מאוחר יותר, עם [[term:kelvin-scale|סולם קלווין]]." },
      ],
    },
    {
      title: { en: "Why it is true, and when it fails", he: "למה זה נכון, ומתי זה נכשל" },
      blocks: [
        { en: "Hotter molecules are faster. They strike the walls harder and more often. If the pressure is to stay the same, there must be fewer of them near each piece of wall, so the gas has to spread out. The proportion is exact when the molecules are points that do not attract one another, as in an [[term:ideal-gas-law|ideal gas]].", he: "מולקולות חמות יותר הן מהירות יותר. הן פוגעות בקירות חזק יותר ולעיתים קרובות יותר. כדי שהלחץ יישאר קבוע, צריכות להיות פחות מהן ליד כל פיסת קיר, ולכן הגז חייב להתפשט. היחס מדויק כשהמולקולות הן נקודות שאינן מושכות זו את זו, כמו ב[[term:ideal-gas-law|גז אידאלי]]." },
        { en: "Real gases come close. Close to the temperature where a gas condenses, its molecules hold together and the volume falls below the line. Push a balloon full of air into liquid nitrogen and it collapses almost flat, further than Charles's law allows, because part of the air inside turns liquid.", he: "גזים אמיתיים מתקרבים לזה. קרוב לטמפרטורה שבה גז מתעבה, המולקולות שלו נצמדות זו לזו והנפח יורד מתחת לקו. טבלו בלון מלא אוויר בחנקן נוזלי, והוא קורס עד שהוא כמעט שטוח, יותר ממה שחוק שארל מרשה, כי חלק מהאוויר שבפנים הופך לנוזל." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
      text: { en: "Charles's law for two states of the same gas at the same pressure. T must be in kelvin. One litre at 293 K becomes 1.27 litres at 373 K.", he: "חוק שארל לשני מצבים של אותו גז באותו לחץ. T חייבת להיות בקלווין. ליטר אחד ב־⁦293 K⁩ נעשה 1.27 ליטר ב־⁦373 K⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "V = V_0\\left(1 + \\frac{t}{273.15}\\right)",
      text: { en: "The same with the temperature t in degrees Celsius. V₀ is the volume at 0 °C.", he: "אותו דבר כשהטמפרטורה t במעלות צלזיוס. ⁦V₀⁩ הוא הנפח ב־⁦0 °C⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "V = \\frac{nR}{P}\\,T",
      text: { en: "From the ideal gas law. The slope of the line depends on the amount and the pressure and not on the kind of gas.", he: "מתוך חוק הגז האידאלי. השיפוע של הקו תלוי בכמות ובלחץ ולא בסוג הגז." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "m = \\rho_0 V\\left(1 - \\frac{T_0}{T}\\right)",
      text: { en: "Mass that a hot-air balloon of volume V can hold up. T₀ and ρ₀ are the temperature and density of the air outside, T is the temperature inside.", he: "המסה שכדור פורח בנפח V יכול לשאת. ⁦T₀⁩ ו־⁦ρ₀⁩ הן הטמפרטורה והצפיפות של האוויר שבחוץ, ו־T היא הטמפרטורה שבפנים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "\\frac{P_1}{T_1} = \\frac{P_2}{T_2}",
      text: { en: "The companion law for a closed vessel, where the volume is fixed. It is named after Gay-Lussac or Amontons.", he: "החוק הנלווה לכלי סגור, שבו הנפח קבוע. הוא נקרא על שם גה־ליסאק או על שם אמונטון." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
  ],
  table: {
    title: { en: "One litre of air at 20 °C, moved somewhere else", he: "ליטר אחד של אוויר ב־⁦20 °C⁩ שהועבר למקום אחר" },
    intro: { en: "Volume at the same pressure, worked out from Charles's law. The change is small for the differences we live with.", he: "הנפח באותו לחץ, מחושב לפי חוק שארל. בהפרשים שאנחנו חיים איתם השינוי קטן." },
    header: [{ en: "Where", he: "איפה" }, { en: "Temperature", he: "טמפרטורה" }, { en: "In kelvin", he: "בקלווין" }, { en: "Volume", he: "נפח" }],
    rows: [
      [{ en: "Freezer", he: "מקפיא" }, "−18 °C", "255 K", "0.87 L"],
      [{ en: "Melting ice", he: "קרח נמס" }, "0 °C", "273 K", "0.93 L"],
      [{ en: "Room", he: "חדר" }, "20 °C", "293 K", "1.00 L"],
      [{ en: "Human body", he: "גוף האדם" }, "37 °C", "310 K", "1.06 L"],
      [{ en: "Hot bath for a jar", he: "אמבט חם לצנצנת" }, "60 °C", "333 K", "1.14 L"],
      [{ en: "Boiling water", he: "מים רותחים" }, "100 °C", "373 K", "1.27 L"],
      [{ en: "Oven", he: "תנור" }, "180 °C", "453 K", "1.55 L"],
      [{ en: "Twice the volume", he: "פי שניים נפח" }, "313 °C", "586 K", "2.00 L"],
    ],
  },
  timeline: [
    {
      year: "1702",
      title: { en: "Amontons heats air", he: "אמונטון מחמם אוויר" },
      text: { en: "[[person:guillaume-amontons|Guillaume Amontons]] studies how the pressure of trapped air grows with warmth, a century before the law of volumes.", he: "[[person:guillaume-amontons|גיום אמונטון]] חוקר איך הלחץ של אוויר כלוא גדל עם החום, מאה שנה לפני חוק הנפחים." },
    },
    {
      year: "1783",
      title: { en: "Two kinds of balloon", he: "שני סוגים של כדור פורח" },
      text: { en: "People fly on hot air on 21 November, in a balloon of the Montgolfier brothers. On 1 December [[person:jacques-charles|Jacques Charles]] and Nicolas-Louis Robert fly on hydrogen.", he: "ב־21 בנובמבר אנשים טסים באוויר חם, בכדור פורח של האחים מונגולפייה. ב־1 בדצמבר [[person:jacques-charles|ז׳אק שארל]] וניקולא־לואי רובר טסים במימן." },
    },
    {
      year: { en: "About 1787", he: "סביב 1787" },
      title: { en: "Charles notices, and says little", he: "שארל מבחין, ואומר מעט" },
      text: { en: "By Gay-Lussac's account, Charles finds that several gases expand equally. He does not publish it.", he: "לפי עדותו של גה־ליסאק, שארל מוצא שכמה גזים מתפשטים במידה שווה. הוא לא מפרסם זאת." },
    },
    {
      year: "1801",
      title: { en: "Dalton", he: "דלטון" },
      text: { en: "In October John Dalton reports in Manchester that all the gases and vapours he tried expand by the same amount.", he: "באוקטובר מדווח ג׳ון דלטון במנצ׳סטר שכל הגזים והאדים שניסה מתפשטים באותה מידה." },
    },
    {
      year: "1802",
      title: { en: "Gay-Lussac", he: "גה־ליסאק" },
      text: { en: "[[person:joseph-louis-gay-lussac|Joseph Louis Gay-Lussac]] dries his gases with care, finds the same expansion in all of them, and names Charles.", he: "[[person:joseph-louis-gay-lussac|ז׳וזף לואי גה־ליסאק]] מייבש את הגזים שלו בקפידה, מוצא בכולם אותה התפשטות, ומזכיר את שארל בשמו." },
    },
    {
      year: "1834",
      title: { en: "Joined with Boyle's law", he: "מתחבר לחוק בויל" },
      text: { en: "[[person:benoit-clapeyron|Benoît Clapeyron]] writes both laws as one equation. It still has 267 in place of 273.", he: "[[person:benoit-clapeyron|בנואה קלפרון]] כותב את שני החוקים כמשוואה אחת. עדיין מופיע בה 267 במקום 273." },
    },
    {
      year: "1848",
      title: { en: "The line becomes a scale", he: "הקו נעשה סולם" },
      text: { en: "[[person:lord-kelvin|William Thomson]], later Lord Kelvin, discusses the point at which the volume of air would come to nothing, −273 °C, in his paper on an absolute scale.", he: "[[person:lord-kelvin|ויליאם תומסון]], לימים לורד קלווין, דן בנקודה שבה הנפח של אוויר היה מגיע לאפס, ⁦−273 °C⁩, במאמר שלו על סולם מוחלט." },
    },
  ],
  questions: [
    {
      question: { en: "What is Charles's law in simple terms?", he: "מהו חוק שארל במילים פשוטות?" },
      answer: { en: "A gas that is free to spread grows when it is heated and shrinks when it is cooled. The volume follows the temperature in kelvin in exact proportion.", he: "גז שחופשי להתפשט גדל כשמחממים אותו ומתכווץ כשמקררים אותו. הנפח הולך אחרי הטמפרטורה בקלווין ביחס מדויק." },
    },
    {
      question: { en: "Why must the temperature be in kelvin?", he: "למה הטמפרטורה חייבת להיות בקלווין?" },
      answer: { en: "Because the volume is proportional to the distance from absolute zero, and 0 °C is 273.15 degrees above it. With Celsius the formula would give nonsense: a gas at 0 °C would have no volume.", he: "כי הנפח פרופורציונלי למרחק מהאפס המוחלט, ו־⁦0 °C⁩ נמצא 273.15 מעלות מעליו. עם צלזיוס הנוסחה הייתה נותנת שטויות: לגז ב־⁦0 °C⁩ לא היה נפח." },
    },
    {
      question: { en: "What stays constant in Charles's law?", he: "מה נשאר קבוע בחוק שארל?" },
      answer: { en: "The pressure and the amount of gas. Such a change is called an [[term:isobaric-process|isobaric process]].", he: "הלחץ וכמות הגז. שינוי כזה נקרא [[term:isobaric-process|תהליך איזובארי]]." },
    },
    {
      question: { en: "Is Charles's law the same as Gay-Lussac's law?", he: "האם חוק שארל הוא אותו דבר כמו חוק גה־ליסאק?" },
      answer: { en: "It depends on the book. Gay-Lussac published the law of volumes in 1802, so some give it his name. In many schoolbooks Gay-Lussac's law is the one for pressure and temperature in a closed vessel.", he: "תלוי בספר. גה־ליסאק פרסם את חוק הנפחים ב־1802, ולכן יש שקוראים לו על שמו. בהרבה ספרי לימוד חוק גה־ליסאק הוא זה של לחץ וטמפרטורה בכלי סגור." },
    },
    {
      question: { en: "Does the air in a tyre follow Charles's law?", he: "האם האוויר בצמיג מציית לחוק שארל?" },
      answer: { en: "Not quite, since a tyre hardly changes its volume. When it gets warm on the road, its pressure rises instead.", he: "לא ממש, כי הנפח של צמיג כמעט לא משתנה. כשהוא מתחמם בנסיעה, במקום זה הלחץ שלו עולה." },
    },
  ],
  related: ["boyles-law", "ideal-gas-law", "absolute-zero", "kelvin-scale", "isobaric-process", "buoyancy", "thermal-expansion"],
  links: [
    {
      url: "https://web.lemoyne.edu/~giunta/gaygas.html",
      label: { en: "Gay-Lussac, The Expansion of Gases by Heat (1802), in English", he: "גה־ליסאק, ״התפשטות הגזים בחום״ (1802), באנגלית" },
      publisher: "Le Moyne College",
    },
    {
      url: "https://en.wikipedia.org/wiki/Charles%27s_law",
      label: { en: "Charles's law: Dalton, Gay-Lussac, Charles and the name", he: "חוק שארל: דלטון, גה־ליסאק, שארל והשם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Jacques_Charles",
      label: { en: "Jacques Charles and his hydrogen balloons", he: "ז׳אק שארל והכדורים הפורחים שלו במימן" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Hot_air_balloon",
      label: { en: "Hot-air balloons: temperatures and lift", he: "כדורים פורחים באוויר חם: טמפרטורות ועילוי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gay-Lussac%27s_law",
      label: { en: "The names of the gas laws, and Amontons", he: "השמות של חוקי הגזים, ואמונטון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/chemistry-2e/pages/9-2-relating-pressure-volume-amount-and-temperature-the-ideal-gas-law",
      label: { en: "Volume and temperature: Charles's law", he: "נפח וטמפרטורה: חוק שארל" },
      publisher: "OpenStax",
    },
    {
      url: "https://webbook.nist.gov/chemistry/fluid/",
      label: { en: "Volumes of the four gases in the first figure", he: "הנפחים של ארבעת הגזים באיור הראשון" },
      publisher: "NIST Chemistry WebBook",
    },
  ],
};
