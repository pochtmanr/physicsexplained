import type { TermArticle } from "./types";

const COLD = { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" } as const;

export const dilutionRefrigerator: TermArticle = {
  seo: {
    title: { en: "Dilution Refrigerator: How It Works and How Cold It Gets", he: "מקרר מיהול: איך הוא פועל ולאיזה קור הוא מגיע" },
    description: { en: "A dilution refrigerator cools to a few thousandths of a kelvin by letting helium-3 dissolve in helium-4. The mixing chamber, the still and the limits.", he: "מקרר מיהול מגיע לכמה אלפיות הקלווין בכך שהוא נותן להליום־3 להתמוסס בהליום־4. תא הערבוב, תא הזיקוק והגבולות." },
  },
  definition: [
    { en: "A dilution refrigerator is a machine that holds things at a few thousandths of a kelvin for as long as it runs. It cools by letting one kind of liquid helium dissolve in another. It is the usual machine for work below 0.3 K, and quantum computers with superconducting circuits run inside one.", he: "מקרר מיהול הוא מכונה שמחזיקה דברים בכמה אלפיות הקלווין כל זמן שהיא פועלת. היא מקררת בכך שהיא נותנת לסוג אחד של הליום נוזלי להתמוסס בסוג אחר. זו המכונה הרגילה לעבודה מתחת ל־⁦0.3 K⁩, ומחשבים קוונטיים עם מעגלים מוליכי־על פועלים בתוך מכונה כזאת." },
    { en: "The two liquids are the two stable isotopes of helium. Helium-4 is the ordinary kind. Helium-3 has one neutron less, is lighter and is very rare. Below 0.87 K a mixture of them parts into two layers, like oil and water. The upper one is rich in helium-3. The lower one is mostly helium-4, with a little helium-3 dissolved in it.", he: "שני הנוזלים הם שני האיזוטופים היציבים של ההליום. הליום־4 הוא הסוג הרגיל. להליום־3 יש נייטרון אחד פחות, הוא קל יותר והוא נדיר מאוד. מתחת ל־⁦0.87 K⁩ תערובת שלהם נפרדת לשתי שכבות, כמו שמן ומים. העליונה עשירה בהליום־3. התחתונה היא בעיקר הליום־4, ומומס בה מעט הליום־3." },
    { en: "An atom of helium-3 that goes down from the rich layer into the poor one takes heat from its surroundings, much as water does when it evaporates. The machine keeps such atoms moving across the boundary, takes them out of the lower layer farther up, and sends them round again.", he: "אטום של הליום־3 שיורד מהשכבה העשירה לענייה לוקח חום מהסביבה שלו, בדומה למים כשהם מתאדים. המכונה דואגת שאטומים כאלה ימשיכו לעבור את הגבול, מוציאה אותם מהשכבה התחתונה במקום גבוה יותר, ושולחת אותם לסיבוב נוסף." },
    {
      scene: "DilutionLoopScene",
      caption: { en: "Helium-3 goes round, and cools each time it crosses the boundary. The dots are helium-3. They come down as a liquid, cross from the upper layer into the lower one in the mixing chamber, and return through the still to the pump. Change the temperature and the flow.", he: "ההליום־3 נע במעגל, ומקרר בכל פעם שהוא חוצה את הגבול. הנקודות הן הליום־3. הן יורדות כנוזל, עוברות בתא הערבוב מהשכבה העליונה לתחתונה, וחוזרות דרך תא הזיקוק אל המשאבה. שנו את הטמפרטורה ואת הזרימה." },
    },
  ],
  sections: [
    {
      title: { en: "Why it goes on working where others stop", he: "למה הוא ממשיך לפעול היכן שאחרים נעצרים" },
      blocks: [
        { en: "The older way to cool a liquid is to pump away its vapour. It fails in the deep cold, because the vapour runs out. For helium-4 this happens near 1 K, for helium-3 near 0.3 K. The [[term:vapour-pressure|vapour pressure]] falls so steeply that a pump finds almost nothing to carry off.", he: "הדרך הישנה יותר לקרר נוזל היא לשאוב את האדים שלו. בקור העמוק היא נכשלת, כי האדים נגמרים. בהליום־4 זה קורה ליד ⁦1 K⁩, ובהליום־3 ליד ⁦0.3 K⁩. [[term:vapour-pressure|לחץ האדים]] יורד בתלילות כזאת שהמשאבה כמעט לא מוצאת מה להוציא." },
        { en: "In the mixture the lower layer plays the part of the vapour, and it never runs out. Even at absolute zero about 6.6% of its atoms are helium-3. This comes from quantum physics. A helium-3 atom is held a little more firmly among helium-4 atoms, which sit closer together, than among atoms of its own kind. So the first ones to dissolve lose energy. But two helium-3 atoms with the same spin cannot share a state, and each new one has to take a higher energy. At 6.6% nothing more is won.", he: "בתערובת השכבה התחתונה ממלאת את תפקיד האדים, והיא לא נגמרת אף פעם. גם באפס המוחלט בערך 6.6% מהאטומים שלה הם הליום־3. זה בא מפיזיקת הקוונטים. אטום של הליום־3 מוחזק מעט חזק יותר בין אטומי הליום־4, שיושבים צפוף יותר, מאשר בין אטומים מהסוג שלו. לכן הראשונים שמתמוססים מאבדים אנרגיה. אבל שני אטומי הליום־3 עם אותו ספין לא יכולים לחלוק מצב, וכל אטום חדש חייב לקבל אנרגיה גבוהה יותר. ב־6.6% כבר אין מה להרוויח." },
        {
          scene: "HeliumMixtureScene",
          caption: { en: "The mixture parts, but the lower layer keeps some helium-3. The graph shows which mixtures can exist at each temperature. In the shaded region, below 0.87 K, the liquid splits into the two at the rings. The vessel shows the layers.", he: "התערובת נפרדת, אבל בשכבה התחתונה נשאר מעט הליום־3. הגרף מראה אילו תערובות יכולות להתקיים בכל טמפרטורה. באזור המוצלל, מתחת ל־⁦0.87 K⁩, הנוזל מתחלק לשני הנוזלים שבטבעות. הכלי מראה את השכבות." },
        },
        { en: "The cooling power still falls, with the square of the temperature. At 10 mK the machine takes up a hundred times less heat than at 100 mK. For a pumped liquid the loss would be enormously greater.", he: "הספק הקירור עדיין יורד, עם ריבוע הטמפרטורה. ב־⁦10 mK⁩ המכונה קולטת פי מאה פחות חום מאשר ב־⁦100 mK⁩. בנוזל ששואבים את אדיו הירידה הייתה גדולה לאין שיעור." },
      ],
    },
    {
      title: { en: "The parts, from warm to cold", he: "החלקים, מהחם אל הקר" },
      blocks: [
        { en: "The pump stands in the warm room. It moves nothing but helium-3 gas. On its way down the gas is cooled in stages and becomes liquid. In a *wet* machine the first stages are baths of liquid nitrogen and liquid helium. A *dry* one has a cryocooler in their place, and needs no liquid from outside. Then a heat exchanger cools the liquid further, with the cold stream that is coming up.", he: "המשאבה עומדת בחדר החם. היא לא מזיזה שום דבר חוץ מגז הליום־3. בדרכו למטה הגז מתקרר בשלבים ונעשה נוזל. במכונה *רטובה* השלבים הראשונים הם אמבטים של חנקן נוזלי ושל הליום נוזלי. במכונה *יבשה* יש במקומם מקרר קריוגני, והיא לא צריכה נוזל מבחוץ. אחר כך מחליף חום מקרר את הנוזל עוד, בעזרת הזרם הקר שעולה." },
        { en: "At the bottom is the *mixing chamber* with the two layers. Whatever is to be cooled is bolted to it. A column of the lower layer leads up from there to the *still*, which is kept at about 0.7 K with a small heater. At that temperature helium-3 evaporates and helium-4 hardly does. The pump therefore draws nearly pure helium-3 out of the still. Its place is taken by atoms from below, and that pulls new ones across the boundary.", he: "בתחתית נמצא *תא הערבוב* עם שתי השכבות. אליו מבריגים את מה שרוצים לקרר. עמודה של השכבה התחתונה עולה משם אל *תא הזיקוק*, שגוף חימום קטן מחזיק ב־⁦0.7 K⁩ בערך. בטמפרטורה הזאת הליום־3 מתאדה, והליום־4 כמעט לא. לכן המשאבה שואבת מתא הזיקוק הליום־3 כמעט טהור. את מקומו תופסים אטומים מלמטה, וזה מושך אטומים חדשים דרך הגבול." },
        { en: "The heat exchanger is the hardest part to build. In the deep cold, heat passes from liquid helium to metal only with great difficulty. The remedy is a large surface, and the channels are filled with fine silver powder.", he: "מחליף החום הוא החלק שהכי קשה לבנות. בקור העמוק חום עובר מהליום נוזלי למתכת רק בקושי גדול. הפתרון הוא שטח פנים גדול, ולכן ממלאים את התעלות באבקת כסף דקה." },
      ],
    },
    {
      title: { en: "How cold it can get", he: "עד כמה קר אפשר להגיע" },
      blocks: [
        { en: "The lowest temperature reported is 1.75 mK, in 1999. No law sets this limit. Near 2 mK the liquid becomes so viscous and conducts heat so well that a machine for half the temperature would need more than ten thousand times the volume. For anything colder, physicists let the dilution refrigerator cool a block of copper in a strong field and then use [[term:adiabatic-demagnetisation|the magnets of its nuclei]].", he: "הטמפרטורה הנמוכה ביותר שדווחה היא ⁦1.75 mK⁩, ב־1999. שום חוק לא קובע את הגבול הזה. ליד ⁦2 mK⁩ הנוזל נעשה כל כך צמיג ומוליך חום כל כך טוב, שמכונה לחצי הטמפרטורה הייתה צריכה נפח גדול יותר מפי עשרת אלפים. כדי להגיע לקור גדול מזה, הפיזיקאים נותנים למקרר המיהול לקרר גוש נחושת בשדה חזק, ואז משתמשים ב[[term:adiabatic-demagnetisation|מגנטים של הגרעינים שלו]]." },
        { en: "Reaching zero is another matter. That is forbidden to every machine by the [[term:third-law-of-thermodynamics|third law of thermodynamics]].", he: "להגיע לאפס זה עניין אחר. את זה אוסר על כל מכונה [[term:third-law-of-thermodynamics|החוק השלישי של התרמודינמיקה]]." },
      ],
    },
    {
      title: { en: "What it is used for", he: "למה הוא משמש" },
      blocks: [
        { en: "A superconducting quantum computer stores its numbers in circuits with two energy levels that lie very close together. At 1 K the heat of the surroundings would knock them from one level to the other all the time. At some 15 mK they mostly stay where they are put. The hanging tiers of gold-coloured plates in photographs of such computers are the inside of the refrigerator. The chip sits at the coldest end.", he: "מחשב קוונטי מוליך־על שומר את המספרים שלו במעגלים עם שתי רמות אנרגיה קרובות מאוד זו לזו. ב־⁦1 K⁩ החום של הסביבה היה מעיף אותם כל הזמן מרמה לרמה. ב־⁦15 mK⁩ בערך הם נשארים ברוב הזמן היכן ששמו אותם. הקומות התלויות של לוחות מצופי זהב, שרואים בתצלומים של מחשבים כאלה, הן הפנים של המקרר. השבב נמצא בקצה הקר ביותר." },
        { en: "Particle physics uses the method on a larger scale. The CUORE experiment, in the Gran Sasso laboratory in Italy, was designed to keep a cubic metre of detectors at about 10 mK while it waits for a very rare radioactive decay.", he: "פיזיקת החלקיקים משתמשת בשיטה בקנה מידה גדול יותר. ניסוי ⁦CUORE⁩, במעבדת גראן סאסו באיטליה, תוכנן להחזיק מטר מעוקב של גלאים ב־⁦10 mK⁩ בערך, בזמן שהוא מחכה להתפרקות רדיואקטיבית נדירה מאוד." },
        { en: "The working fluid is a problem of its own. Almost all the helium-3 used today comes from the decay of tritium, a radioactive form of hydrogen, so there is little of it and it is expensive. The machine keeps it sealed in and uses the same gas again and again.", he: "חומר העבודה הוא בעיה בפני עצמה. כמעט כל ההליום־3 שמשתמשים בו היום בא מהתפרקות של טריטיום, צורה רדיואקטיבית של מימן, ולכן יש ממנו מעט והוא יקר. המכונה שומרת אותו אטום בתוכה, ומשתמשת באותו גז שוב ושוב." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\dot Q = 84\\,\\dot n\\,T^2",
      text: { en: "Cooling power in watts of a machine with perfect heat exchangers. ṅ is the flow of helium-3 in moles per second and T the temperature of the mixing chamber in kelvin. With 500 µmol/s at 100 mK it gives 420 µW.", he: "הספק הקירור בוואט של מכונה עם מחליפי חום מושלמים. ⁦ṅ⁩ היא הזרימה של הליום־3 במולים לשנייה, ו־T הטמפרטורה של תא הערבוב בקלווין. עם ⁦500 µmol/s⁩ ב־⁦100 mK⁩ מתקבלים ⁦420 µW⁩." },
      topic: COLD,
    },
    {
      tex: "\\dot Q = \\dot n\\left(95\\,T^2 - 11\\,T_i^2\\right)",
      text: { en: "The same when the liquid arrives at a temperature Tᵢ above that of the chamber. If it is about three times as warm, the machine only cools its own helium and nothing else.", he: "אותו דבר כשהנוזל מגיע בטמפרטורה ⁦Tᵢ⁩ שגבוהה מזו של התא. אם הוא חם בערך פי שלושה, המכונה מקררת רק את ההליום של עצמה ושום דבר אחר." },
      topic: COLD,
    },
    {
      tex: "f_{\\text{upper}} = \\frac{x - x_{\\text{lower}}}{x_{\\text{upper}} - x_{\\text{lower}}}",
      text: { en: "Fraction of the atoms in the upper layer, when the whole mixture has the share x of helium-3. Near absolute zero x_lower is 0.066 and x_upper is 1.", he: "חלק האטומים שנמצא בשכבה העליונה, כשבתערובת כולה חלקו של ההליום־3 הוא x. ליד האפס המוחלט ⁦x_lower⁩ הוא 0.066 ו־⁦x_upper⁩ הוא 1." },
    },
  ],
  table: {
    title: { en: "Down the steps of a classic machine", he: "במורד המדרגות של מכונה קלאסית" },
    intro: { en: "Typical temperatures of a wet dilution refrigerator. In a dry one a cryocooler replaces the first three baths.", he: "טמפרטורות אופייניות של מקרר מיהול רטוב. במקרר יבש מקרר קריוגני בא במקום שלושת האמבטים הראשונים." },
    header: [{ en: "Step", he: "שלב" }, { en: "Temperature", he: "טמפרטורה" }, { en: "What happens there", he: "מה קורה שם" }],
    rows: [
      [{ en: "Liquid nitrogen", he: "חנקן נוזלי" }, "77 K", { en: "Takes most of the heat out of the gas", he: "מוציא מהגז את רוב החום" }],
      [{ en: "Liquid helium-4", he: "הליום־4 נוזלי" }, "4.2 K", { en: "Cools the gas further", he: "מקרר את הגז עוד" }],
      [{ en: "Pumped helium-4", he: "הליום־4 בשאיבה" }, "1.2–1.5 K", { en: "The helium-3 becomes liquid", he: "ההליום־3 נעשה נוזל" }],
      [{ en: "Still", he: "תא הזיקוק" }, "0.5–0.7 K", { en: "Helium-3 evaporates from the mixture", he: "הליום־3 מתאדה מהתערובת" }],
      [{ en: "Heat exchangers", he: "מחליפי חום" }, { en: "between the two", he: "בין השניים" }, { en: "The rising stream cools the falling one", he: "הזרם העולה מקרר את היורד" }],
      [{ en: "Mixing chamber", he: "תא הערבוב" }, "0.002–0.1 K", { en: "Helium-3 crosses the boundary and takes up heat", he: "הליום־3 חוצה את הגבול וקולט חום" }],
    ],
  },
  timeline: [
    {
      year: "1951",
      title: { en: "The first idea", he: "הרעיון הראשון" },
      text: { en: "Heinz London suggests that dissolving helium-3 in helium-4 could be used to cool.", he: "היינץ לונדון מציע שאפשר לקרר בעזרת המסה של הליום־3 בהליום־4." },
    },
    {
      year: "1956",
      title: { en: "Two layers", he: "שתי שכבות" },
      text: { en: "G. K. Walters and W. M. Fairbank find that cold mixtures of the two liquids part into layers.", he: "ג. ק. וולטרס וו. מ. פיירבנק מגלים שתערובות קרות של שני הנוזלים נפרדות לשכבות." },
    },
    {
      year: "1962",
      title: { en: "A plan for a machine", he: "תוכנית למכונה" },
      text: { en: "London, with G. R. Clarke and E. Mendoza, works out how the cooling could be made to run without a break.", he: "לונדון, עם ג. ר. קלארק וא. מנדוזה, מוצא איך אפשר לגרום לקירור לפעול בלי הפסקה." },
    },
    {
      year: "1965",
      title: { en: "The first one", he: "הראשונה" },
      text: { en: "P. Das, Rudolf de Bruyn Ouboter and K. W. Taconis in Leiden publish a machine and report 0.22 K. They had presented it at a conference the year before, so some accounts say 1964.", he: "פ. דאס, רודולף דה ברוין אובוטר וק. ו. טקוניס בליידן מפרסמים מכונה ומדווחים על ⁦0.22 K⁩. הם הציגו אותה בכנס שנה קודם לכן, ולכן יש מקורות שכותבים 1964." },
    },
    {
      year: "1966",
      title: { en: "A second machine", he: "מכונה שנייה" },
      text: { en: "Henry Hall, P. J. Ford and K. Thomson publish a dilution refrigerator that runs continuously, built in Manchester.", he: "הנרי הול, פ. ג׳. פורד וק. תומסון מפרסמים מקרר מיהול שפועל ברציפות, שנבנה במנצ׳סטר." },
    },
    {
      year: "1999",
      title: { en: "1.75 mK", he: "⁦1.75 mK⁩" },
      text: { en: "D. J. Cousins and colleagues report the lowest temperature reached by dilution.", he: "ד. ג׳. קאזינס ועמיתיו מדווחים על הטמפרטורה הנמוכה ביותר שהושגה במיהול." },
    },
  ],
  questions: [
    {
      question: { en: "How does a dilution refrigerator work, in simple words?", he: "איך פועל מקרר מיהול, במילים פשוטות?" },
      answer: { en: "Liquid helium-3 is made to dissolve in liquid helium-4. Dissolving takes up heat, as evaporating does. A pump draws the dissolved helium-3 out again and sends it back, so the cooling never stops.", he: "גורמים להליום־3 נוזלי להתמוסס בהליום־4 נוזלי. ההתמוססות קולטת חום, כמו אידוי. משאבה מוציאה שוב את ההליום־3 המומס ושולחת אותו חזרה, ולכן הקירור לא נפסק." },
    },
    {
      question: { en: "How cold does a dilution refrigerator get?", he: "לאיזה קור מגיע מקרר מיהול?" },
      answer: { en: "Many machines work near 10 mK, and the best reach about 2 mK. That is a thousand times colder than empty space, which is at 2.725 K.", he: "מכונות רבות פועלות ליד ⁦10 mK⁩, והטובות ביותר מגיעות ל־⁦2 mK⁩ בערך. זה קר פי אלף מהחלל הריק, שנמצא ב־⁦2.725 K⁩." },
    },
    {
      question: { en: "Why do quantum computers need dilution refrigerators?", he: "למה מחשבים קוונטיים צריכים מקררי מיהול?" },
      answer: { en: "Those made of superconducting circuits do. Their two energy levels are so close that heat would mix them at the temperatures simpler refrigerators reach. Quantum computers made of trapped ions or atoms are built differently.", he: "אלה שבנויים ממעגלים מוליכי־על צריכים. שתי רמות האנרגיה שלהם קרובות כל כך, שבטמפרטורות שמקררים פשוטים יותר מגיעים אליהן החום היה מערבב אותן. מחשבים קוונטיים מיונים לכודים או מאטומים בנויים אחרת." },
    },
    {
      question: { en: "Why is helium-3 needed?", he: "למה צריך הליום־3?" },
      answer: { en: "It stays dissolved in liquid helium-4 even near absolute zero, when everything else has frozen out. Its atoms are the ones that move and carry the heat. The helium-4 stays almost at rest.", he: "הוא נשאר מומס בהליום־4 נוזלי גם ליד האפס המוחלט, כשכל דבר אחר כבר קפא. האטומים שלו הם אלה שנעים ונושאים את החום. ההליום־4 נשאר כמעט במנוחה." },
    },
    {
      question: { en: "Does a dilution refrigerator work in space?", he: "האם מקרר מיהול פועל בחלל?" },
      answer: { en: "Not the usual kind. It needs gravity to keep the light layer above the heavy one. X-ray telescopes in orbit use magnetic coolers instead.", he: "לא מהסוג הרגיל. הוא צריך כבידה כדי שהשכבה הקלה תישאר מעל הכבדה. טלסקופים לקרני רנטגן במסלול משתמשים במקומו במקררים מגנטיים." },
    },
  ],
  related: ["cryogenics", "adiabatic-demagnetisation", "absolute-zero", "superfluidity", "vapour-pressure", "phase-diagram", "third-law-of-thermodynamics", "refrigerator"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Dilution_refrigerator", label: { en: "Dilution refrigerator: parts, cooling power, limits", he: "מקרר מיהול: החלקים, הספק הקירור, הגבולות" }, publisher: "Wikipedia" },
    { url: "https://twist.phys.virginia.edu/work/Matt/Dilution%20Fridge%20Technology.pdf", label: { en: "Radebaugh and Siegwarth, Dilution refrigerator technology (1971): the history from London to the first machine", he: "רדבו וסיגוורת׳, הטכנולוגיה של מקררי מיהול (1971), באנגלית: ההיסטוריה מלונדון ועד המכונה הראשונה" }, publisher: "Cryogenics" },
    { url: "https://uebungen.physik.uni-heidelberg.de/c/image/d/vorlesung/20221/1528/material/LT2022_25.pdf", label: { en: "Lecture on dilution refrigerators: 0.22 K in 1965, 1.75 mK in 1999", he: "הרצאה על מקררי מיהול: ⁦0.22 K⁩ ב־1965, ⁦1.75 mK⁩ ב־1999" }, publisher: "Heidelberg University" },
    { url: "https://dspace.mit.edu/server/api/core/bitstreams/c9a0094f-844a-45ef-ac6c-d3b51a1b55a6/content", label: { en: "Gunaranjan Chaudhry, Thermodynamic properties of liquid ³He–⁴He mixtures (2009): the phase diagram used here", he: "גונארנג׳אן צ׳ודרי, תכונות תרמודינמיות של תערובות נוזליות ⁦³He–⁴He⁩ (2009), באנגלית: דיאגרמת הפאזות שבה השתמשנו כאן" }, publisher: "MIT" },
    { url: "https://en.wikipedia.org/wiki/Timeline_of_low-temperature_technology", label: { en: "Timeline of low-temperature technology", he: "ציר הזמן של טכנולוגיית הטמפרטורות הנמוכות" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Helium-3", label: { en: "Helium-3: sources and uses", he: "הליום־3: מקורות ושימושים" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/abs/1410.1560", label: { en: "The CUORE cryostat and detector", he: "הקריוסטט והגלאי של ⁦CUORE⁩" }, publisher: "arXiv" },
    { url: "https://www.ibm.com/think/podcasts/the-coherence-times/ibm-quantum-computers-superconducting-quantum-computing", label: { en: "Refrigerators for quantum computers, below 15 mK", he: "מקררים למחשבים קוונטיים, מתחת ל־⁦15 mK⁩" }, publisher: "IBM" },
  ],
};
