import type { TermArticle } from "./types";

const UNIVERSE = { branchSlug: "thermodynamics", topicSlug: "thermodynamics-of-the-universe" } as const;
const ENTROPY = { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" } as const;
const ENGINES = { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" } as const;
const HAWKING = { branchSlug: "relativity", topicSlug: "hawking-radiation" } as const;

export const heatDeath: TermArticle = {
  seo: {
    title: { en: "Heat Death of the Universe: Meaning, Timescale and Doubts", he: "מוות החום של היקום: מה זה, מתי הוא יבוא והספקות" },
    description: { en: "Heat death is a possible end of the universe, with no differences left to drive anything. What it means, when it would come, and the doubts.", he: "מוות החום הוא סוף אפשרי של היקום, שבו לא נשארו הפרשים שיניעו משהו. מה פירוש המושג, מתי זה יקרה אם בכלל, ולמה הכבידה וההתפשטות מעוררות ספק." },
  },
  definition: [
    { en: "The heat death of the universe is a possible far future in which nothing more happens on a large scale, because every difference that could drive something has been used up. All the energy is still there. None of it can do work any more.", he: "מוות החום של היקום הוא עתיד רחוק אפשרי שבו שום דבר כבר לא קורה בקנה מידה גדול, כי כל הפרש שיכול היה להניע משהו כבר נוצל. כל האנרגיה עדיין שם, אבל היא כבר לא יכולה לעשות עבודה." },
    { en: "The name misleads. It does not mean death by heat, and the universe in this picture would be extremely cold. *Heat* stands for the form in which the energy ends up: spread out evenly, with no place warmer than another.", he: "השם מטעה. הוא לא מתכוון למוות מחום, והיקום בתמונה הזאת יהיה קר מאוד. *חום* הוא הצורה שבה האנרגיה גומרת: מפוזרת באופן אחיד, בלי שום מקום חם יותר מאחר." },
    { en: "The idea is an extrapolation. The [[term:second-law-of-thermodynamics|second law of thermodynamics]] says that the [[term:entropy|entropy]] of an isolated system never falls. If that holds for the universe as a whole and for all time, entropy climbs until it can climb no further. No observation shows that this will happen, and gravity and the expansion of space make it hard to say what a highest entropy would be.", he: "הרעיון הוא השלכה מהידוע לנו אל הרחוק. [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]] אומר שה[[term:entropy|אנטרופיה]] של מערכת מבודדת אף פעם לא יורדת. אם זה נכון ליקום כולו ולכל הזמנים, האנטרופיה עולה עד שאין לה לאן לעלות. שום תצפית לא מראה שכך יקרה, ובגלל הכבידה והתפשטות המרחב קשה לומר מהי בכלל האנטרופיה הגבוהה ביותר." },
    {
      scene: "LastDifferencesScene",
      caption: { en: "Energy stays, but the work that could be drawn from it runs out. Six bodies in an isolated box start at different temperatures. The graph shows their energy, the work that engines could still get from them, and the entropy gained.", he: "האנרגיה נשארת, אבל העבודה שאפשר להפיק ממנה אוזלת. שישה גופים בקופסה מבודדת מתחילים בטמפרטורות שונות. הגרף מראה את האנרגיה שלהם, את העבודה שמנועים עוד יכולים להפיק מהם ואת האנטרופיה שנוספה." },
    },
  ],
  sections: [
    {
      title: { en: "Why energy is not enough", he: "למה אנרגיה לא מספיקה" },
      blocks: [
        { en: "An engine needs a difference. A [[term:heat-engine|heat engine]] takes heat from something hot and passes part of it to something cold. A mill needs water that stands higher on one side. A battery needs two chemicals that have not yet reacted. When both sides are equal the machine stops, however much energy they hold.", he: "מנוע צריך הפרש. [[term:heat-engine|מנוע חום]] לוקח חום ממשהו חם ומעביר חלק ממנו למשהו קר. טחנת מים צריכה מים שעומדים גבוה יותר בצד אחד. סוללה צריכה שני חומרים שעוד לא הגיבו זה עם זה. כששני הצדדים שווים המכונה נעצרת, לא משנה כמה אנרגיה יש בהם." },
        { en: "The six bodies in the figure show it in small. With three of them at 600 K and three at 300 K, perfect engines could draw 154 kJ of work from the differences. If heat simply flows from one to the next, all end at 450 K. Not one joule is lost, and not one can be used. That is a heat death in a box.", he: "ששת הגופים שבאיור מראים את זה בקטן. כששלושה מהם ב־⁦600 K⁩ ושלושה ב־⁦300 K⁩, מנועים מושלמים יכולים להפיק מההפרשים ⁦154 kJ⁩ של עבודה. אם החום פשוט זורם מגוף לגוף, כולם מסיימים ב־⁦450 K⁩. אף ג׳אול לא הלך לאיבוד, ובאף ג׳אול אי אפשר להשתמש. זה מוות חום בקופסה." },
        { en: "The stars are the great difference of our time. The Sun’s surface is at 5,772 K and the sky around it at 2.725 K. Weather, plants and nearly all our machines run on what flows from one to the other. The question of the heat death is what is left when such differences are gone.", he: "הכוכבים הם ההפרש הגדול של זמננו. פני השמש נמצאים ב־⁦5,772 K⁩, והשמיים שסביבה ב־⁦2.725 K⁩. מזג האוויר, הצמחים וכמעט כל המכונות שלנו פועלים על מה שזורם מהאחת אל האחרים. השאלה של מוות החום היא מה נשאר כשהפרשים כאלה נעלמים." },
      ],
    },
    {
      title: { en: "What Clausius and Kelvin said", he: "מה אמרו קלאוזיוס וקלווין" },
      blocks: [
        { en: "In 1852 William Thomson, later [[person:lord-kelvin|Lord Kelvin]], described a universal tendency for mechanical energy to be dissipated. He drew a conclusion for the Earth only: one day it must become unfit for people to live on. [[person:hermann-von-helmholtz|Hermann von Helmholtz]] took the step to the whole universe in a popular lecture of 1854. In the end, he said, all force passes into heat and all heat comes into equilibrium. From then on the universe “would be condemned to a state of eternal rest”.", he: "ב־1852 תיאר ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], נטייה כללית של אנרגיה מכנית להתפזר. את המסקנה הוא הסיק רק לכדור הארץ: יום אחד הוא ייעשה בלתי ראוי למגורי אדם. [[person:hermann-von-helmholtz|הרמן פון הלמהולץ]] עשה את הצעד אל היקום כולו, בהרצאה לקהל הרחב ב־1854. בסוף, הוא אמר, כל הכוח הופך לחום וכל החום מגיע לשיווי משקל. מאותו רגע היקום ״יהיה נידון למצב של מנוחה נצחית״." },
        { en: "[[person:rudolf-clausius|Rudolf Clausius]] put it into one line in 1865, at the close of the paper that gave entropy its name: the entropy of the universe strives toward a maximum. Kelvin himself had doubts. In 1862 he wrote that a state of universal rest and death would follow only “if the universe were finite and left to obey existing laws”, and he could not conceive of a limit to its matter.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] ניסח זאת בשורה אחת ב־1865, בסוף המאמר שנתן לאנטרופיה את שמה: האנטרופיה של היקום שואפת למקסימום. קלווין עצמו פקפק. ב־1862 הוא כתב שמצב של מנוחה ומוות כלליים ינבע מכך רק ״אילו היה היקום סופי ונתון לחוקים הקיימים״, והוא לא הצליח להעלות על דעתו גבול לחומר שבו." },
        { en: "The idea also worked backwards. If the universe runs down, and it has not yet run down, it cannot have been running for ever.", he: "הרעיון פעל גם לאחור. אם היקום הולך ונגמר, ועדיין לא נגמר, הוא לא יכול היה לפעול מאז ומתמיד." },
      ],
    },
    {
      title: { en: "What expansion changes", he: "מה ההתפשטות משנה" },
      blocks: [
        { en: "None of them knew that space expands. The [[term:cosmic-microwave-background|radiation left over from the early universe]] is at 2.725 K today and cools as distances grow. An expanding universe therefore never settles at one temperature. In that strict sense the classical heat death does not come.", he: "אף אחד מהם לא ידע שהמרחב מתפשט. [[term:cosmic-microwave-background|הקרינה שנשארה מהיקום המוקדם]] נמצאת היום ב־⁦2.725 K⁩, ומתקררת כשהמרחקים גדלים. לכן יקום מתפשט אף פעם לא מתייצב בטמפרטורה אחת. במובן המדויק הזה מוות החום הקלאסי לא מגיע." },
        { en: "Its entropy may never reach a maximum either, because the highest possible value grows too. A milder form may come instead. Entropy keeps growing, but by less and less, because things are too far apart to act on one another. Fred Adams and Gregory Laughlin called this *cosmological heat death*.", he: "ייתכן שגם האנטרופיה שלו לא תגיע אף פעם למקסימום, כי גם הערך הגבוה ביותר האפשרי גדל. במקום זאת עשויה לבוא צורה מתונה יותר. האנטרופיה ממשיכה לגדול, אבל פחות ופחות, כי הדברים רחוקים מכדי להשפיע זה על זה. פרד אדמס וגרגורי לפלין קראו לזה *מוות חום קוסמולוגי*." },
        { en: "Since 1998 we know that the expansion is speeding up. If the [[term:dark-energy|dark energy]] behind this stays constant, distances double every 12 billion years in the end. Theory then gives the sky a lowest temperature, about 2 × 10⁻³⁰ K, that belongs to the horizon beyond which nothing can reach us. The background radiation would be as cold as that after some 1.2 million million years.", he: "מאז 1998 אנחנו יודעים שההתפשטות מאיצה. אם [[term:dark-energy|האנרגיה האפלה]] שמאחוריה נשארת קבועה, בסופו של דבר המרחקים מכפילים את עצמם כל 12 מיליארד שנים. התאוריה נותנת אז לשמיים טמפרטורה נמוכה ביותר, כ־⁦2 × 10⁻³⁰ K⁩, ששייכת לאופק שמעבר לו שום דבר לא יכול להגיע אלינו. קרינת הרקע תהיה קרה כמוהו בעוד 1.2 מיליון מיליוני שנים בערך." },
        {
          scene: "CoolingSkyScene",
          caption: { en: "The sky cools towards the temperature of its own horizon. The graph follows the background radiation for two thousand billion years, with constant dark energy and without any. Move through time and compare the two.", he: "השמיים מתקררים לקראת הטמפרטורה של האופק שלהם. הגרף עוקב אחרי קרינת הרקע במשך אלפיים מיליארד שנים, עם אנרגיה אפלה קבועה ובלעדיה. נועו לאורך הזמן והשוו בין השתיים." },
        },
      ],
    },
    {
      title: { en: "When it would come", he: "מתי זה יקרה" },
      blocks: [
        { en: "The first great step is the end of the stars. The smallest ones burn their hydrogen for more than ten million million years, and by about 10¹⁴ years no new ones form. After that a few collisions of dead stars still give light now and then.", he: "הצעד הגדול הראשון הוא סופם של הכוכבים. הקטנים ביותר שורפים את המימן שלהם במשך יותר מעשרה מיליון מיליוני שנים, ובערך בעוד ⁦10¹⁴⁩ שנים כבר לא נוצרים כוכבים חדשים. אחרי זה עוד יש אור מדי פעם, מהתנגשויות מעטות של כוכבים מתים." },
        { en: "Black holes last much longer. They lose mass by [[term:hawking-radiation|Hawking radiation]], and one as heavy as a large galaxy needs about 10¹⁰⁰ years to vanish. Until then there is still something that produces entropy. If there is a heat death, it comes after that. The page [[/thermodynamics/thermodynamics-of-the-universe|Thermodynamics of the universe]] goes through these ages and says which steps are secure.", he: "חורים שחורים מחזיקים מעמד הרבה יותר. הם מאבדים מסה ב[[term:hawking-radiation|קרינת הוקינג]], וחור שחור כבד כמו גלקסיה גדולה צריך בערך ⁦10¹⁰⁰⁩ שנים כדי להיעלם. עד אז עוד יש משהו שמייצר אנטרופיה. אם יש מוות חום, הוא בא אחרי זה. העמוד [[/thermodynamics/thermodynamics-of-the-universe|התרמודינמיקה של היקום]] עובר על התקופות האלה ואומר אילו צעדים בטוחים." },
        { en: "All these figures rest on assumptions. Hawking radiation has not been observed from a black hole. Whether protons decay is unknown. And nobody can check that dark energy will stay the same for a time so much longer than the universe has existed.", he: "כל המספרים האלה נשענים על הנחות. קרינת הוקינג לא נצפתה מחור שחור. לא ידוע אם פרוטונים מתפרקים. ואיש לא יכול לבדוק אם האנרגיה האפלה תישאר כמו שהיא לאורך זמן ארוך כל כך לעומת גיל היקום." },
      ],
    },
    {
      title: { en: "What speaks against it", he: "מה מדבר נגד זה" },
      blocks: [
        { en: "The strongest objection is gravity. A gas in a box spreads out evenly and stays so. A large cloud held by its own gravity does the opposite: it gathers into clumps and grows hotter as it loses energy. For it an even spread is not the end but the beginning. So the picture of a universe that levels out like a warm room is wrong. In terms of entropy the end of clumping is a black hole.", he: "הטיעון החזק ביותר נגד הוא הכבידה. גז בקופסה מתפזר באופן אחיד ונשאר כך. ענן גדול שהכבידה שלו עצמו מחזיקה עושה את ההפך: הוא מתאסף לגושים, ומתחמם כשהוא מאבד אנרגיה. בשבילו פיזור אחיד הוא לא הסוף אלא ההתחלה. לכן התמונה של יקום שמתיישר כמו חדר חמים שגויה. במונחים של אנטרופיה, הסוף של ההתגבשות לגושים הוא חור שחור." },
        { en: "Nobody has a complete formula for the entropy of gravity. [[person:max-planck|Max Planck]] thought that the entropy of the whole universe had no clear meaning. A careful modern count adds up only what lies within the part of the universe that we can observe, and it finds 3.1 × 10¹⁰⁴ k, where k is Boltzmann’s constant. Black holes hold nearly all of it.", he: "לאיש אין נוסחה מלאה לאנטרופיה של הכבידה. [[person:max-planck|מקס פלאנק]] חשב שלאנטרופיה של היקום כולו אין משמעות ברורה. ספירה מודרנית וזהירה מסכמת רק את מה שנמצא בחלק של היקום שאנחנו יכולים לצפות בו, ומוצאת ⁦3.1 × 10¹⁰⁴ k⁩, כאשר k הוא קבוע בולצמן. כמעט הכול נמצא בחורים שחורים." },
        { en: "In a finite system that cannot expand, every state comes round again if one waits long enough. This is [[term:poincare-recurrence|Poincaré’s recurrence]]. It needs a closed, bounded world, and ours does not look like one. The way back from a heat death by pure chance is therefore a thought and not a forecast.", he: "במערכת סופית שלא יכולה להתפשט כל מצב חוזר שוב, אם מחכים מספיק זמן. זו [[term:poincare-recurrence|הישנות פואנקרה]]. היא דורשת עולם סגור ומוגבל, ושלנו לא נראה כזה. לכן הדרך בחזרה ממוות החום במקרה בלבד היא תרגיל מחשבתי ולא תחזית." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S_{\\text{isolated}} \\ge 0",
      text: { en: "The second law. The entropy of an isolated system does not fall. The heat death applies this line to the universe as a whole.", he: "החוק השני. האנטרופיה של מערכת מבודדת לא יורדת. מוות החום מחיל את השורה הזאת על היקום כולו." },
      topic: ENTROPY,
    },
    {
      tex: "W = Q_h\\left(1 - \\frac{T_c}{T_h}\\right)",
      text: { en: "The most work that heat Q_h from a temperature T_h can give when the rest goes to T_c. When the two are equal, the work is zero.", he: "העבודה הגדולה ביותר שחום ⁦Q_h⁩ מטמפרטורה ⁦T_h⁩ יכול לתת כשהשאר עובר ל־⁦T_c⁩. כשהשתיים שוות, העבודה היא אפס." },
      topic: ENGINES,
    },
    {
      tex: "T \\propto \\frac{1}{a}",
      text: { en: "The background radiation cools as distances a in the universe grow. When they have doubled, it is half as warm.", he: "קרינת הרקע מתקררת כשהמרחקים a ביקום גדלים. כשהם גדלים פי שניים, הטמפרטורה שלה יורדת לחצי." },
      topic: UNIVERSE,
    },
    {
      tex: "T_{\\text{horizon}} = \\frac{\\hbar H}{2\\pi k_B}",
      text: { en: "Temperature of the horizon of an empty universe that expands at the constant rate H. With today’s values for dark energy it is 2.2 × 10⁻³⁰ K.", he: "הטמפרטורה של האופק ביקום ריק שמתפשט בקצב קבוע H. עם הערכים של היום לאנרגיה האפלה היא ⁦2.2 × 10⁻³⁰ K⁩." },
      topic: UNIVERSE,
    },
  ],
  table: {
    title: { en: "Milestones on the way", he: "ציוני דרך" },
    intro: { en: "Rough times from now, if the laws and the dark energy we know stay as they are. The further down the table, the less certain.", he: "זמנים גסים מהיום, אם החוקים והאנרגיה האפלה שאנחנו מכירים נשארים כפי שהם. ככל שיורדים בטבלה, הוודאות קטנה." },
    header: [{ en: "Time", he: "זמן" }, { en: "What happens", he: "מה קורה" }, { en: "What it rests on", he: "על מה זה נשען" }],
    rows: [
      [{ en: "5 billion years", he: "5 מיליארד שנים" }, { en: "The Sun runs out of hydrogen in its core", he: "לשמש נגמר המימן בליבה" }, { en: "Well-tested theory of stars", he: "תאוריה בדוקה היטב של כוכבים" }],
      [{ en: "100 billion years", he: "100 מיליארד שנים" }, { en: "Background radiation at 0.0085 K", he: "קרינת הרקע ב־⁦0.0085 K⁩" }, { en: "Constant dark energy", he: "אנרגיה אפלה קבועה" }],
      [{ en: "1.2 × 10¹² years", he: "⁦1.2 × 10¹²⁩ שנים" }, { en: "Background as cold as the horizon, 2 × 10⁻³⁰ K", he: "קרינת הרקע קרה כמו האופק, ⁦2 × 10⁻³⁰ K⁩" }, { en: "Constant dark energy and a theory not yet tested", he: "אנרגיה אפלה קבועה ותאוריה שעוד לא נבדקה" }],
      [{ en: "10¹⁴ years", he: "⁦10¹⁴⁩ שנים" }, { en: "The last stars go out", he: "הכוכבים האחרונים כבים" }, { en: "Theory of stars and of gas in galaxies", he: "תאוריה של כוכבים ושל גז בגלקסיות" }],
      [{ en: "10³⁷ years", he: "⁦10³⁷⁩ שנים" }, { en: "Dead stars have dissolved", he: "הכוכבים המתים התפוררו" }, { en: "Decay of protons, never observed", he: "התפרקות של פרוטונים, שלא נצפתה אף פעם" }],
      [{ en: "2 × 10⁶⁷ years", he: "⁦2 × 10⁶⁷⁩ שנים" }, { en: "A black hole of one solar mass has evaporated", he: "חור שחור במסה של שמש אחת התאדה" }, { en: "Hawking radiation, not yet observed", he: "קרינת הוקינג, שעוד לא נצפתה" }],
      [{ en: "about 10¹⁰⁰ years", he: "בערך ⁦10¹⁰⁰⁩ שנים" }, { en: "The black holes of galaxy size are gone", he: "החורים השחורים בגודל של גלקסיות נעלמו" }, { en: "The same", he: "אותו דבר" }],
      [{ en: "after that", he: "אחרי זה" }, { en: "Heat death, if there is one", he: "מוות החום, אם יש כזה" }, { en: "Open", he: "שאלה פתוחה" }],
    ],
  },
  timeline: [
    {
      year: "1852",
      title: { en: "The tendency to dissipation", he: "הנטייה להתפזרות" },
      text: { en: "Kelvin publishes his paper on the dissipation of mechanical energy, and expects an Earth unfit for people.", he: "קלווין מפרסם את מאמרו על הפיזור של אנרגיה מכנית, וצופה כדור ארץ שלא יתאים לבני אדם." },
    },
    {
      year: "1854",
      title: { en: "The whole universe", he: "היקום כולו" },
      text: { en: "Helmholtz tells a general audience that the universe is heading for eternal rest.", he: "הלמהולץ אומר לקהל הרחב שהיקום מתקדם אל מנוחה נצחית." },
    },
    {
      year: "1862",
      title: { en: "A doubt", he: "ספק" },
      text: { en: "Kelvin writes that this would follow only for a finite universe.", he: "קלווין כותב שזה ינבע רק אם היקום סופי." },
    },
    {
      year: "1865",
      title: { en: "One sentence", he: "משפט אחד" },
      text: { en: "Clausius names entropy and states that the entropy of the universe strives toward a maximum.", he: "קלאוזיוס נותן לאנטרופיה את שמה, וקובע שהאנטרופיה של היקום שואפת למקסימום." },
    },
    {
      year: "1977",
      title: { en: "A temperature for the horizon", he: "טמפרטורה לאופק" },
      text: { en: "Gary Gibbons and [[person:stephen-hawking|Stephen Hawking]] show that the horizon of an expanding universe has a temperature.", he: "גארי גיבונס ו[[person:stephen-hawking|סטיבן הוקינג]] מראים שלאופק של יקום מתפשט יש טמפרטורה." },
    },
    {
      year: "1982",
      title: { en: "Entropy that never catches up", he: "אנטרופיה שאף פעם לא מדביקה את הפער" },
      text: { en: "Steven Frautschi finds that in an expanding universe entropy grows but falls further and further behind its highest possible value.", he: "סטיבן פראוטשי מוצא שביקום מתפשט האנטרופיה גדלה, אבל מפגרת יותר ויותר אחרי הערך הגבוה ביותר האפשרי שלה." },
    },
    {
      year: "1997",
      title: { en: "The dying universe", he: "היקום הגווע" },
      text: { en: "Adams and Laughlin work out the fate of stars, galaxies and black holes over 10¹⁰⁰ years.", he: "אדמס ולפלין מחשבים מה יקרה לכוכבים, לגלקסיות ולחורים השחורים במשך ⁦10¹⁰⁰⁩ שנים." },
    },
    {
      year: "1998",
      title: { en: "The expansion speeds up", he: "ההתפשטות מאיצה" },
      text: { en: "Two groups that observe distant supernovae find that the expansion is accelerating.", he: "שתי קבוצות שצופות בסופרנובות רחוקות מוצאות שההתפשטות מאיצה." },
    },
  ],
  questions: [
    {
      question: { en: "What is the heat death of the universe, in simple words?", he: "מהו מוות החום של היקום, במילים פשוטות?" },
      answer: { en: "A state in which everything has evened out. There would be no hot stars and no cold sky, only thin remains at nearly the same temperature. The energy would still exist, but nothing could make use of it.", he: "מצב שבו הכול התיישר. לא יהיו כוכבים חמים ושמיים קרים, רק שרידים דלילים בטמפרטורה כמעט אחידה. האנרגיה עדיין תהיה קיימת, אבל שום דבר לא יוכל לנצל אותה." },
    },
    {
      question: { en: "When will the heat death happen?", he: "מתי יקרה מוות החום?" },
      answer: { en: "If at all, after the largest black holes have evaporated, which takes about 10¹⁰⁰ years. The universe is now 1.4 × 10¹⁰ years old. Nobody can give a date, because it depends on dark energy and on physics that has not been tested.", he: "אם בכלל, אחרי שהחורים השחורים הגדולים ביותר יתאדו, וזה לוקח בערך ⁦10¹⁰⁰⁩ שנים. היקום היום בן ⁦1.4 × 10¹⁰⁩ שנים. איש לא יכול לתת תאריך, כי זה תלוי באנרגיה האפלה ובפיזיקה שלא נבדקה." },
    },
    {
      question: { en: "Is heat death the same as the Big Freeze?", he: "האם מוות החום הוא אותו דבר כמו הקיפאון הגדול?" },
      answer: { en: "The two names are often used for the same future. Big Freeze stresses the cold of an endlessly expanding universe, heat death the lack of usable energy. The Big Crunch and the Big Rip are different ends, in which the universe collapses or is torn apart.", he: "בשני השמות משתמשים לעיתים קרובות לאותו עתיד. ״הקיפאון הגדול״ מדגיש את הקור של יקום שמתפשט בלי סוף, ו״מוות החום״ את החוסר באנרגיה שימושית. ״הקריסה הגדולה״ ו״הקרע הגדול״ הם סופים אחרים, שבהם היקום קורס או נקרע לגזרים." },
    },
    {
      question: { en: "Is the heat death certain?", he: "האם מוות החום ודאי?" },
      answer: { en: "No. It carries a law tested on engines, gases and chemical reactions over to everything there is, for all time. Gravity, the expansion of space and the unknown nature of dark energy all leave room for another end.", he: "לא. הוא מחיל על כל מה שקיים, לכל הזמנים, חוק שנבחן במנועים, בגזים ובתגובות כימיות. הכבידה, התפשטות המרחב והטבע הלא ידוע של האנרגיה האפלה משאירים כולם מקום לסוף אחר." },
    },
    {
      question: { en: "Will life end with the heat death?", he: "האם החיים ייגמרו עם מוות החום?" },
      answer: { en: "Life as we know it would end long before. It needs a flow of energy from something hot to something cold, and on Earth that is sunlight. The Sun will leave the Earth uninhabitable within a few billion years.", he: "החיים כפי שאנחנו מכירים אותם ייגמרו הרבה קודם. הם צריכים זרימה של אנרגיה ממשהו חם למשהו קר, ועל כדור הארץ זה אור השמש. בתוך כמה מיליארדי שנים השמש תהפוך את כדור הארץ לבלתי ראוי לחיים." },
    },
  ],
  related: ["second-law-of-thermodynamics", "entropy", "arrow-of-time", "past-hypothesis", "poincare-recurrence", "dark-energy", "cosmic-microwave-background", "hawking-radiation", "thermal-equilibrium"],
  links: [
    { url: "https://web.lemoyne.edu/GIUNTA/Clausius1865.pdf", label: { en: "Clausius (1865), in English: the two closing sentences", he: "קלאוזיוס (1865), בתרגום לאנגלית: שני המשפטים האחרונים" }, publisher: "Le Moyne College" },
    { url: "https://zapatopi.net/kelvin/papers/on_a_universal_tendency.html", label: { en: "Thomson (1852), On a universal tendency in nature to the dissipation of mechanical energy", he: "תומסון (1852), על נטייה כללית בטבע לפיזור של אנרגיה מכנית, באנגלית" }, publisher: "Kelvin Library" },
    { url: "https://zapatopi.net/kelvin/papers/on_the_age_of_the_suns_heat.html", label: { en: "Thomson (1862), On the age of the Sun’s heat", he: "תומסון (1862), על גיל החום של השמש, באנגלית" }, publisher: "Kelvin Library" },
    { url: "https://erenow.org/common/history-philosophy-science-reader/77.php", label: { en: "Helmholtz (1854), On the interaction of natural forces, in English", he: "הלמהולץ (1854), על יחסי הגומלין בין כוחות הטבע, בתרגום לאנגלית" }, publisher: "History and philosophy of science reader" },
    { url: "https://arxiv.org/abs/astro-ph/9701131", label: { en: "Adams and Laughlin (1997), A dying universe", he: "אדמס ולפלין (1997), יקום גווע, באנגלית" }, publisher: "arXiv" },
    { url: "https://informationphilosopher.com/solutions/scientists/layzer/Frautschi_Science_1982.pdf", label: { en: "Frautschi (1982), Entropy in an expanding universe", he: "פראוטשי (1982), אנטרופיה ביקום מתפשט, באנגלית" }, publisher: "Science" },
    { url: "https://arxiv.org/abs/0909.3983", label: { en: "Egan and Lineweaver (2010), A larger estimate of the entropy of the universe", he: "איגן וליינוויבר (2010), אומדן גדול יותר לאנטרופיה של היקום, באנגלית" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1807.06209", label: { en: "Planck 2018 results: the expansion rate and the share of dark energy", he: "תוצאות פלאנק 2018, באנגלית: קצב ההתפשטות והחלק של האנרגיה האפלה" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Heat_death_of_the_universe", label: { en: "Heat death of the universe: history and opposing views", he: "מוות החום של היקום, באנגלית: תולדות הרעיון ודעות מנוגדות" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Future_of_an_expanding_universe", label: { en: "The last stars, black holes and what may follow", he: "הכוכבים האחרונים, חורים שחורים ומה שעשוי לבוא אחריהם, באנגלית" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Sun", label: { en: "The Sun: how long its hydrogen lasts, and the future of the Earth", he: "השמש, באנגלית: כמה זמן יספיק המימן שלה, ומה יעלה בגורל כדור הארץ" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Gibbons%E2%80%93Hawking_effect", label: { en: "The temperature of a cosmic horizon", he: "הטמפרטורה של אופק קוסמי, באנגלית" }, publisher: "Wikipedia" },
  ],
};
