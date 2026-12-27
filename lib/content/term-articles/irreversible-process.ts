import type { TermArticle } from "./types";

export const irreversibleProcess: TermArticle = {
  seo: {
    title: { en: "Irreversible Process: Meaning, Causes and Examples", he: "תהליך בלתי הפיך: הסבר, סיבות ודוגמאות" },
    description: { en: "An irreversible process cannot be undone without leaving a change somewhere else. See the four usual causes, how entropy measures it, and real examples.", he: "תהליך בלתי הפיך הוא תהליך שאי אפשר לבטל בלי להשאיר שינוי במקום אחר. ראו את ארבע הסיבות הנפוצות, איך האנטרופיה מודדת זאת, ודוגמאות מהחיים." },
  },
  definition: [
    { en: "An irreversible process is a change that cannot be completely undone. You may bring the thing itself back to its first state, but only by leaving a lasting change somewhere else. Every process in nature is irreversible to some degree: tea cools, a rolling ball stops, a drop of ink spreads.", he: "תהליך בלתי הפיך הוא שינוי שאי אפשר לבטל עד הסוף. אפשר אולי להחזיר את הדבר עצמו למצבו הראשון, אבל רק במחיר של שינוי שנשאר במקום אחר. כל תהליך בטבע הוא בלתי הפיך במידה מסוימת: תה מתקרר, כדור מתגלגל נעצר, טיפת דיו מתפשטת." },
    { en: "The word does not mean that the thing can never return. Cold tea can be heated again. It means that the tea *and everything around it* can never both be back where they were: the kettle has turned some electrical energy into heat, and that energy is not to be had again in full.", he: "המילה אינה אומרת שהדבר לעולם לא יחזור. תה קר אפשר לחמם שוב. היא אומרת שהתה *וכל מה שסביבו* לא יוכלו לחזור שניהם למקום שבו היו: הקומקום הפך אנרגיה חשמלית לחום, ואת האנרגיה הזאת כבר אי אפשר לקבל בחזרה במלואה." },
    {
      scene: "HeatFlowBlocksScene",
      caption: { en: "Heat passing from a hot block to a cold one, played both ways. Forwards, the temperatures meet and the total entropy climbs. Backwards, no energy is lost or gained, yet the total entropy falls, and that never happens.", he: "חום עובר מגוש חם לגוש קר, והסרט מוקרן בשני הכיוונים. קדימה, הטמפרטורות נפגשות והאנטרופיה הכוללת עולה. אחורה, שום אנרגיה אינה אובדת או נוספת, ובכל זאת האנטרופיה הכוללת יורדת, וזה לא קורה לעולם." },
    },
    { en: "Nothing in the film run backwards breaks the [[term:conservation-of-energy|conservation of energy]]. What forbids it is the [[term:second-law-of-thermodynamics|second law of thermodynamics]]: the [[term:entropy|entropy]] of everything taken together never falls. In an irreversible process it rises. In the limiting case of a [[term:reversible-process|reversible process]] it stays the same.", he: "שום דבר בסרט ההפוך אינו מפר את [[term:conservation-of-energy|שימור האנרגיה]]. מי שאוסר עליו הוא [[term:second-law-of-thermodynamics|החוק השני של התרמודינמיקה]]: [[term:entropy|האנטרופיה]] של כל הדברים יחד לעולם אינה יורדת. בתהליך בלתי הפיך היא עולה. במקרה הגבולי של [[term:reversible-process|תהליך הפיך]] היא נשארת כפי שהייתה." },
  ],
  sections: [
    {
      title: { en: "What makes a process irreversible", he: "מה הופך תהליך לבלתי הפיך" },
      blocks: [
        { en: "There are a few causes, and most real changes have several of them at once. The first is *friction*, with its relatives: viscosity in a liquid, the resistance of a wire, metal bent out of shape. Ordered motion becomes [[term:internal-energy|internal energy]], and no engine can turn all of it back.", he: "יש סיבות אחדות, וברוב השינויים האמיתיים פועלות כמה מהן בבת אחת. הראשונה היא *חיכוך* וקרוביו: צמיגות בנוזל, התנגדות של תיל, מתכת שמתעקמת. תנועה מסודרת נעשית [[term:internal-energy|אנרגיה פנימית]], ושום מנוע אינו יכול להפוך את כולה בחזרה." },
        { en: "The second is *heat crossing a difference in temperature*. The third is *a pressure that is not balanced*, as when a gas bursts into an empty vessel in a [[term:free-expansion|free expansion]] or a piston is released all at once. The fourth is *mixing*: salt dissolves, perfume fills a room. Fire and most other chemical reactions that run by themselves belong here too.", he: "השנייה היא *חום שחוצה הפרש טמפרטורות*. השלישית היא *לחץ לא מאוזן*, למשל כשגז פורץ אל כלי ריק ב[[term:free-expansion|התפשטות חופשית]] או כשמשחררים בוכנה בבת אחת. הרביעית היא *ערבוב*: מלח מתמוסס, בושם ממלא חדר. לכאן שייכות גם אש ורוב התגובות הכימיות האחרות שמתרחשות מעצמן." },
        { en: "All four have one thing in common. Something is out of balance by a finite amount, and the imbalance disappears without being used. A hot body beside a cold one could have driven a [[term:heat-engine|heat engine]]. If the heat simply flows across, that chance is gone.", he: "לכל הארבע יש דבר אחד משותף. משהו יצא מאיזון במידה ממשית, וחוסר האיזון נעלם בלי שנוצל. גוף חם ליד גוף קר היה יכול להפעיל [[term:heat-engine|מנוע חום]]. אם החום פשוט זורם מאחד לשני, ההזדמנות הזאת אבדה." },
      ],
    },
    {
      title: { en: "Smaller steps, less loss", he: "צעדים קטנים יותר, פחות הפסד" },
      blocks: [
        { en: "Warm a kilogram of water from 20 °C to 100 °C by standing it in one large bath at 100 °C. The water gains 1010 J/K of entropy. The bath loses less, 897 J/K, because it gives the same heat at a higher temperature. The difference, 113 J/K, did not exist before.", he: "חממו קילוגרם של מים מ־⁦20 °C⁩ ל־⁦100 °C⁩ בתוך אמבט אחד גדול של ⁦100 °C⁩. המים מקבלים ⁦1010 J/K⁩ של אנטרופיה. האמבט מאבד פחות, ⁦897 J/K⁩, כי הוא נותן את אותו חום בטמפרטורה גבוהה יותר. ההפרש, ⁦113 J/K⁩, לא היה קיים קודם." },
        {
          scene: "HeatingInStepsScene",
          caption: { en: "Warming water in one bath, or in many. Each bath is a little hotter than the one before. With one bath 113 J/K of entropy is made, with ten only 12, with twenty 6. The more even the match between water and bath, the less is made.", he: "חימום מים באמבט אחד או בהרבה אמבטים. כל אמבט חם במעט מקודמו. באמבט אחד נוצרים ⁦113 J/K⁩ של אנטרופיה, בעשרה רק 12, בעשרים 6. ככל שהמים והאמבט קרובים יותר בטמפרטורה, נוצרת פחות." },
        },
        { en: "Doubling the number of baths roughly halves the entropy made. It reaches zero only with an endless row of baths, each a hair warmer than the last, and that would take for ever. This is why a reversible process is an ideal: speed needs an imbalance, and an imbalance costs entropy. The same holds for a gas let out in steps, which our page on [[/thermodynamics/work-and-pv-diagrams|work and PV diagrams]] works out in joules.", he: "הכפלה של מספר האמבטים מקטינה את האנטרופיה שנוצרת בערך לחצי. היא מגיעה לאפס רק בשורה אינסופית של אמבטים, שכל אחד מהם חם כחוט השערה מקודמו, וזה היה נמשך לנצח. לכן תהליך הפיך הוא אידאל: מהירות דורשת חוסר איזון, וחוסר איזון עולה באנטרופיה. כך גם בגז שמתפשט בצעדים, והעמוד שלנו על [[/thermodynamics/work-and-pv-diagrams|עבודה ודיאגרמות PV]] מחשב זאת בג׳אולים." },
        { en: "Slowness by itself is not enough. Heat leaking through the wall of a vacuum flask is very slow, and still crosses the whole difference between the tea and the room. A [[term:quasi-static-process|quasi-static]] change with friction is irreversible too.", he: "איטיות לבדה אינה מספיקה. חום שדולף דרך הדופן של תרמוס עובר לאט מאוד, ובכל זאת הוא חוצה את כל ההפרש שבין התה לחדר. גם שינוי [[term:quasi-static-process|קוואזי־סטטי]] שיש בו חיכוך הוא בלתי הפיך." },
      ],
    },
    {
      title: { en: "What is lost is work", he: "מה שאובד הוא עבודה" },
      blocks: [
        { en: "Energy is not used up in an irreversible process. What shrinks is the part of it that can still do work. If the surroundings are at temperature $T_0$, the work lost is $T_0$ times the entropy made, $W_{\\text{lost}} = T_0\\,\\Delta S_{\\text{total}}$.", he: "אנרגיה אינה מתכלה בתהליך בלתי הפיך. מה שמצטמצם הוא החלק שלה שעוד יכול לעשות עבודה. אם הסביבה נמצאת בטמפרטורה $T_0$, העבודה שאבדה היא $T_0$ כפול האנטרופיה שנוצרה, $W_{\\text{lost}} = T_0\\,\\Delta S_{\\text{total}}$." },
        { en: "Take one mole of gas at 300 K that spreads from 10 to 25 litres. Pushing a piston slowly, it could do 2286 J of work. Let into an empty vessel, it does none, and the entropy of the world grows by 7.62 J/K. Multiply by 300 K and the 2286 J come back. The [[/play/gas-lab|Gas Lab]] lets you try both kinds of expansion.", he: "קחו מול אחד של גז ב־⁦300 K⁩ שמתפשט מ־10 ל־25 ליטר. אילו דחף בוכנה לאט, היה יכול לעשות ⁦2286 J⁩ של עבודה. כשהוא משתחרר אל כלי ריק הוא אינו עושה עבודה כלל, והאנטרופיה של העולם גדלה ב־⁦7.62 J/K⁩. כפלו ב־⁦300 K⁩, ו־⁦2286 J⁩ חוזרים. ב[[/play/gas-lab|מעבדת הגז]] אפשר לנסות את שני סוגי ההתפשטות." },
      ],
    },
    {
      title: { en: "Why the film never runs backwards", he: "למה הסרט אף פעם לא רץ לאחור" },
      blocks: [
        { en: "The molecules themselves have no preferred direction. Film two of them colliding, run the film backwards, and it shows another possible collision. The one-way character appears only with great numbers. Spread-out arrangements of energy and matter outnumber the tidy ones beyond all measure, so a system that wanders among them blindly ends up spread out.", he: "למולקולות עצמן אין כיוון מועדף. צלמו שתיים מהן מתנגשות, הקרינו את הסרט לאחור, ותראו התנגשות אפשרית אחרת. החד־כיווניות מופיעה רק במספרים גדולים. הסידורים שבהם האנרגיה והחומר מפוזרים רבים לאין שיעור מהמסודרים, ולכן מערכת שמשוטטת ביניהם באקראי מגיעה בסוף לפיזור." },
        { en: "A return is therefore not forbidden for a handful of molecules, only unlikely, and for the number in a cup of tea it is unlikely beyond any waiting time. This is the root of the [[term:arrow-of-time|arrow of time]], which has [[/thermodynamics/the-arrow-of-time|a page of its own]].", he: "לכן אצל קומץ מולקולות חזרה לאחור אינה אסורה, רק לא סבירה, ובמספר המולקולות שבכוס תה היא לא סבירה גם בכל זמן המתנה שתעלו על הדעת. זה השורש של [[term:arrow-of-time|חץ הזמן]], שיש לו [[/thermodynamics/the-arrow-of-time|עמוד משלו]]." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S_{\\text{total}} = \\Delta S_{\\text{system}} + \\Delta S_{\\text{surroundings}} > 0",
      text: { en: "The mark of an irreversible process. The entropy of one part may fall, but the sum over everything involved rises. For a reversible process the sum is zero.", he: "הסימן של תהליך בלתי הפיך. האנטרופיה של חלק אחד יכולה לרדת, אבל הסכום של כל המעורבים עולה. בתהליך הפיך הסכום הוא אפס." },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
    {
      tex: "\\Delta S_{\\text{total}} = Q\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right)",
      text: { en: "Entropy made when heat Q passes straight from a body at T_h to one at T_c. For 1000 J between 600 K and 300 K it is 1.67 J/K. It vanishes when the temperatures are equal.", he: "האנטרופיה שנוצרת כשחום Q עובר ישירות מגוף בטמפרטורה ⁦T_h⁩ לגוף בטמפרטורה ⁦T_c⁩. עבור ⁦1000 J⁩ בין ⁦600 K⁩ ל־⁦300 K⁩ היא ⁦1.67 J/K⁩. היא מתאפסת כשהטמפרטורות שוות." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    },
    {
      tex: "W_{\\text{lost}} = T_0\\,\\Delta S_{\\text{total}}",
      text: { en: "Work that could have been had and was not, when the surroundings are at the temperature T₀. Engineers call it the Gouy–Stodola theorem.", he: "עבודה שאפשר היה לקבל ולא התקבלה, כשהסביבה בטמפרטורה T₀. מהנדסים קוראים לזה משפט גואי–סטודולה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
    {
      tex: "\\oint \\frac{\\delta Q}{T} < 0",
      text: { en: "The Clausius inequality for a cycle with an irreversible part. T is the temperature of the reservoir that gives or takes the heat.", he: "אי־שוויון קלאוזיוס למחזור שיש בו חלק בלתי הפיך. T היא הטמפרטורה של המאגר שנותן את החום או קולט אותו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
  ],
  table: {
    title: { en: "How irreversible are everyday changes?", he: "עד כמה שינויים יומיומיים הם בלתי הפיכים?" },
    intro: { en: "Worked out for simple cases. The last column is the lost work if the surroundings are at 300 K, about 27 °C.", he: "מחושב למקרים פשוטים. העמודה האחרונה היא העבודה שאבדה אם הסביבה ב־⁦300 K⁩, בערך ⁦27 °C⁩." },
    header: [{ en: "Change", he: "השינוי" }, { en: "Entropy made", he: "האנטרופיה שנוצרה" }, { en: "Work lost", he: "העבודה שאבדה" }],
    rows: [
      [
        { en: "A 1 kg block sliding at 10 m/s is stopped by friction", he: "גוש של ⁦1 kg⁩ שמחליק ב־⁦10 m/s⁩ נעצר בגלל חיכוך" },
        { en: "0.17 J/K", he: "⁦0.17 J/K⁩" },
        { en: "50 J", he: "⁦50 J⁩" },
      ],
      [
        { en: "1000 J of heat passes from 600 K to 300 K", he: "⁦1000 J⁩ של חום עוברים מ־⁦600 K⁩ ל־⁦300 K⁩" },
        { en: "1.67 J/K", he: "⁦1.67 J/K⁩" },
        { en: "500 J", he: "⁦500 J⁩" },
      ],
      [
        { en: "1 mole of gas spreads from 10 to 25 L into a vacuum", he: "⁦1 mol⁩ של גז מתפשט מ־10 ל־⁦25 L⁩ אל תוך ריק" },
        { en: "7.62 J/K", he: "⁦7.62 J/K⁩" },
        { en: "2.29 kJ", he: "⁦2.29 kJ⁩" },
      ],
      [
        { en: "Two 1 kg copper blocks, at 0 °C and 100 °C, are put together", he: "מצמידים שני גושי נחושת של ⁦1 kg⁩, ב־⁦0 °C⁩ וב־⁦100 °C⁩" },
        { en: "9.3 J/K", he: "⁦9.3 J/K⁩" },
        { en: "2.8 kJ", he: "⁦2.8 kJ⁩" },
      ],
      [
        { en: "1 mole each of two different gases mix, starting at equal pressure", he: "⁦1 mol⁩ מכל אחד משני גזים שונים מתערבבים, מלחץ התחלתי שווה" },
        { en: "11.5 J/K", he: "⁦11.5 J/K⁩" },
        { en: "3.5 kJ", he: "⁦3.5 kJ⁩" },
      ],
      [
        { en: "A 250 g cup of coffee cools from 80 °C to 27 °C", he: "כוס קפה של ⁦250 g⁩ מתקררת מ־⁦80 °C⁩ ל־⁦27 °C⁩" },
        { en: "14.7 J/K", he: "⁦14.7 J/K⁩" },
        { en: "4.4 kJ", he: "⁦4.4 kJ⁩" },
      ],
      [
        { en: "1 kg of water is warmed from 20 °C to 100 °C in a bath at 100 °C", he: "⁦1 kg⁩ של מים מתחמם מ־⁦20 °C⁩ ל־⁦100 °C⁩ באמבט של ⁦100 °C⁩" },
        { en: "113 J/K", he: "⁦113 J/K⁩" },
        { en: "34 kJ", he: "⁦34 kJ⁩" },
      ],
      [
        { en: "A 1500 kg car brakes from 100 km/h to rest", he: "מכונית של ⁦1500 kg⁩ בולמת מ־⁦100 km/h⁩ לעצירה" },
        { en: "1930 J/K", he: "⁦1930 J/K⁩" },
        { en: "579 kJ", he: "⁦579 kJ⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "A loss that need not be", he: "הפסד שאפשר היה למנוע" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] writes that when heat passes directly from a warm body to a cold one, the chance to produce motive power is an actual loss. In his engine, bodies that touch should differ as little as possible in temperature.", he: "[[person:sadi-carnot|סאדי קרנו]] כותב שכאשר חום עובר ישירות מגוף חם לגוף קר, ההזדמנות להפיק כוח מניע היא הפסד ממשי. במנוע שלו, גופים שנוגעים זה בזה צריכים להיות קרובים ככל האפשר בטמפרטורה." },
    },
    {
      year: "1852",
      title: { en: "Energy dissipated", he: "אנרגיה מתפזרת" },
      text: { en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], uses the word *unreversible*. When heat is made by friction or spreads by conduction, he says, mechanical energy is dissipated and perfect restoration is impossible.", he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], משתמש במילה *unreversible*, בלתי הפיך. כשחום נוצר בחיכוך או מתפשט בהולכה, הוא אומר, אנרגיה מכנית מתפזרת, ושיקום מושלם אינו אפשרי." },
    },
    {
      year: "1854",
      title: { en: "A sum that cannot be positive", he: "סכום שאינו יכול להיות חיובי" },
      text: { en: "[[person:rudolf-clausius|Rudolf Clausius]] adds up the heat taken in, divided by its temperature, over a closed cycle. For a reversible cycle he finds zero. At the end of the paper he turns briefly to irreversible ones, where the sum can only be negative.", he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] סוכם לאורך מחזור סגור את החום שנקלט, חלקי הטמפרטורה שלו. במחזור הפיך הוא מוצא אפס. בסוף המאמר הוא פונה בקצרה למחזורים הבלתי הפיכים, שבהם הסכום יכול להיות רק שלילי." },
    },
    {
      year: "1865",
      title: { en: "Entropy", he: "אנטרופיה" },
      text: { en: "Clausius gives the quantity behind that sum a name, *entropy*, from a Greek word for transformation.", he: "קלאוזיוס נותן שם לגודל שמאחורי הסכום הזה, *אנטרופיה*, לפי מילה יוונית שפירושה שינוי צורה." },
    },
    {
      year: "1876",
      title: { en: "The objection", he: "ההתנגדות" },
      text: { en: "[[person:josef-loschmidt|Josef Loschmidt]] points out that the laws of motion allow every motion of the molecules to run backwards. If so, how can their crowd have a direction? The answer lies in probability.", he: "[[person:josef-loschmidt|יוזף לושמידט]] מצביע על כך שחוקי התנועה מתירים לכל תנועה של המולקולות להתרחש גם לאחור. אם כך, איך יכול להיות כיוון להמון שלהן? התשובה טמונה בהסתברות." },
    },
    {
      year: "1897",
      title: { en: "A strict definition", he: "הגדרה קפדנית" },
      text: { en: "[[person:max-planck|Max Planck]] calls a process irreversible if no means in nature can restore the complete initial state everywhere. That a process does not reverse by itself, he adds, is not enough.", he: "[[person:max-planck|מקס פלאנק]] קורא לתהליך בלתי הפיך אם שום אמצעי בטבע אינו יכול להשיב בכל מקום את מצב ההתחלה במלואו. לא די בכך שהתהליך אינו מתהפך מעצמו, הוא מוסיף." },
    },
  ],
  questions: [
    {
      question: { en: "What is an irreversible process in simple terms?", he: "מהו תהליך בלתי הפיך במילים פשוטות?" },
      answer: { en: "A change you cannot take back without leaving a trace somewhere. You can sweep up a broken cup or reheat cold tea, but the world as a whole is not as it was before.", he: "שינוי שאי אפשר לחזור ממנו בלי להשאיר עקבות באיזשהו מקום. אפשר לטאטא ספל שבור או לחמם שוב תה קר, אבל העולם כולו אינו כפי שהיה קודם." },
    },
    {
      question: { en: "What is the difference between a reversible and an irreversible process?", he: "מה ההבדל בין תהליך הפיך לתהליך בלתי הפיך?" },
      answer: { en: "A [[term:reversible-process|reversible process]] stays in balance all the way, so a tiny push the other way runs it back and nothing is left changed. An irreversible one runs because something is out of balance. The first makes no entropy, the second does. Real processes are all of the second kind; some come close to the first.", he: "[[term:reversible-process|תהליך הפיך]] נשאר באיזון לכל אורך הדרך, ולכן דחיפה זעירה לכיוון השני מחזירה אותו לאחור ושום דבר לא נשאר שונה. תהליך בלתי הפיך מתרחש מפני שמשהו אינו מאוזן. הראשון אינו יוצר אנטרופיה, והשני כן. כל התהליכים האמיתיים הם מהסוג השני; חלקם מתקרבים לראשון." },
    },
    {
      question: { en: "Can the entropy of a system decrease in an irreversible process?", he: "האם האנטרופיה של מערכת יכולה לרדת בתהליך בלתי הפיך?" },
      answer: { en: "Yes. Coffee loses entropy as it cools. The room gains more than the coffee loses, so the total still goes up. Only the total is bound by the law.", he: "כן. קפה מאבד אנטרופיה כשהוא מתקרר. החדר מקבל יותר ממה שהקפה מאבד, ולכן הסכום עדיין עולה. החוק מחייב רק את הסכום." },
    },
    {
      question: { en: "Is every slow process reversible?", he: "האם כל תהליך איטי הוא הפיך?" },
      answer: { en: "No. A process must be slow and also free of friction, and no heat may cross a real difference in temperature. A leak through good insulation can take days and is irreversible all the same.", he: "לא. התהליך צריך להיות איטי וגם נטול חיכוך, ואסור שחום יחצה הפרש טמפרטורות ממשי. דליפה דרך בידוד טוב יכולה להימשך ימים, והיא בכל זאת בלתי הפיכה." },
    },
    {
      question: { en: "Is free expansion irreversible?", he: "האם התפשטות חופשית היא בלתי הפיכה?" },
      answer: { en: "Yes, and it is one of the clearest cases. No heat flows and the energy stays the same, yet the gas never gathers again in one vessel by itself. To put it back you must squeeze it, which takes work and gives off heat.", he: "כן, וזה אחד המקרים הברורים ביותר. שום חום אינו זורם והאנרגיה אינה משתנה, ובכל זאת הגז לעולם אינו נאסף שוב מעצמו בכלי אחד. כדי להחזיר אותו צריך לדחוס אותו, וזה דורש עבודה ופולט חום." },
    },
  ],
  related: [
    "reversible-process",
    "entropy",
    "second-law-of-thermodynamics",
    "free-expansion",
    "quasi-static-process",
    "heat-reservoir",
    "clausius-inequality",
    "arrow-of-time",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-1-reversible-and-irreversible-processes",
      label: { en: "Reversible and irreversible processes", he: "תהליכים הפיכים ובלתי הפיכים" },
      publisher: "OpenStax",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0005327",
      label: { en: "Uffink, Bluff your way in the second law of thermodynamics", he: "אופינק, איך לבלף בחוק השני של התרמודינמיקה, באנגלית" },
      publisher: "arXiv",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/78610/pg78610.txt",
      label: { en: "Carnot, Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://informationphilosopher.com/solutions/scientists/thomson/universal_tendency.html",
      label: { en: "Thomson's paper of 1852 on the dissipation of energy", he: "המאמר של תומסון מ־1852 על פיזור האנרגיה" },
      publisher: "Information Philosopher",
    },
    {
      url: "https://en.wikipedia.org/wiki/Gouy%E2%80%93Stodola_theorem",
      label: { en: "The Gouy–Stodola theorem on lost work", he: "משפט גואי–סטודולה על העבודה שאבדה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Loschmidt%27s_paradox",
      label: { en: "Loschmidt's objection", he: "ההתנגדות של לושמידט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Entropy",
      label: { en: "Entropy: the history of the word", he: "אנטרופיה: תולדות המילה" },
      publisher: "Wikipedia",
    },
  ],
};
