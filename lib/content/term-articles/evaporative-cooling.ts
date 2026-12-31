import type { TermArticle } from "./types";

const BEC = { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" } as const;
const LATENT = { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" } as const;

export const evaporativeCooling: TermArticle = {
  seo: {
    title: { en: "Evaporative Cooling: From Sweat to Ultracold Atoms", he: "קירור באידוי: מזיעה ועד אטומים קרים במיוחד" },
    description: { en: "Evaporative cooling takes away the fastest particles and leaves the rest colder. How it cools skin, tea and houses, and gases to billionths of a kelvin.", he: "קירור באידוי מוציא את החלקיקים המהירים ביותר ומשאיר את השאר קרים יותר. איך הוא מקרר עור, תה ובתים, וגזים עד למיליארדיות הקלווין." },
  },
  definition: [
    { en: "Evaporative cooling is cooling by letting the most energetic particles escape. What stays behind has less energy per particle, and is colder. It is how sweat cools the skin and how a cup of tea cools under your breath. It is also the last step on the way to the coldest gases ever made.", he: "קירור באידוי הוא קירור שבו נותנים לחלקיקים בעלי האנרגיה הגבוהה ביותר לברוח. למה שנשאר מאחור יש פחות אנרגיה לכל חלקיק, והוא קר יותר. כך הזיעה מקררת את העור, וכך מתקררת כוס תה כשנושפים עליה. זה גם הצעד האחרון בדרך אל הגזים הקרים ביותר שנוצרו אי פעם." },
    { en: "The energy of the particles in a liquid or a gas is not shared out evenly. A few have much more than the average (see [[term:maxwell-boltzmann-distribution|Maxwell–Boltzmann distribution]]). Only these can get away. Each one takes far more than its share with it. Then the others collide, share what is left, and a few of them are fast again. So it goes on.", he: "האנרגיה של החלקיקים בנוזל או בגז לא מחולקת ביניהם שווה בשווה. לכמה מהם יש הרבה יותר מהממוצע (ראו [[term:maxwell-boltzmann-distribution|התפלגות מקסוול–בולצמן]]). רק אלה יכולים להסתלק. כל אחד מהם לוקח איתו הרבה יותר מחלקו. אחר כך האחרים מתנגשים, מתחלקים במה שנשאר, ושוב יש כמה מהירים. וכך זה נמשך." },
    {
      scene: "EvaporationCutsScene",
      caption: { en: "Remove the fastest atoms, let the rest settle, and repeat. Each dot is an atom in a bowl-shaped trap, at the height of its energy. The curve shows the same atoms sorted by energy. Make up to ten cuts and move the line.", he: "הוציאו את האטומים המהירים ביותר, תנו לשאר להתייצב, וחזרו על זה. כל נקודה היא אטום במלכודת בצורת קערה, בגובה של האנרגיה שלו. העקומה מראה את אותם אטומים ממוינים לפי אנרגיה. בצעו עד עשרה חיתוכים והזיזו את הקו." },
    },
    { en: "Take off the atoms above 4 kT ten times. You keep only 6.6% of them, but they are at 5.2% of the temperature. That is a good bargain. In a trap colder atoms also move closer together, near the bottom, so the gas becomes more crowded in the sense that counts for quantum physics.", he: "הוציאו עשר פעמים את האטומים שמעל ⁦4 kT⁩. יישארו לכם רק 6.6% מהם, אבל ב־5.2% מהטמפרטורה. זו עסקה טובה. במלכודת, אטומים קרים יותר גם מתקרבים זה לזה, ליד הקרקעית, ולכן הגז נעשה צפוף יותר במובן שחשוב לפיזיקת הקוונטים." },
  ],
  sections: [
    {
      title: { en: "Sweat, tea and clay jars", he: "זיעה, תה וכדי חרס" },
      blocks: [
        { en: "In water the molecules hold on to one another, and one that leaves must first break free. That costs about 17 times the thermal energy $k_BT$ for each molecule. For a gram of water at skin temperature it adds up to 2.4 kJ, the [[term:latent-heat-of-vaporisation|heat of vaporisation]]. If one gram evaporates from a cup and leaves 100 g behind, and no heat comes in, these 100 g cool by almost 6 °C.", he: "במים המולקולות נאחזות זו בזו, ומולקולה שעוזבת צריכה קודם להשתחרר. זה עולה בערך פי 17 מהאנרגיה התרמית $k_BT$ לכל מולקולה. לגרם של מים בטמפרטורת העור זה מצטבר ל־⁦2.4 kJ⁩, [[term:latent-heat-of-vaporisation|חום האידוי]]. אם גרם אחד מתאדה מכוס ומשאיר אחריו ⁦100 g⁩, וחום לא נכנס, ⁦100 g⁩ האלה מתקררים בכמעט ⁦6 °C⁩." },
        { en: "Blowing helps because it carries off the vapour above the tea, from which molecules would otherwise fall back. Moist air does the opposite. When as many come back as leave, evaporation gains nothing and the cooling ends. That is why damp heat is so much harder to bear than dry heat, and why sweat that drips off is wasted.", he: "נשיפה עוזרת כי היא מסלקת את האדים שמעל התה, שאחרת היו מולקולות חוזרות מהם אל הנוזל. אוויר לח עושה את ההפך. כשחוזרות מולקולות באותו מספר שעוזבות, האידוי לא מועיל והקירור נגמר. לכן קשה הרבה יותר לשאת חום לח מחום יבש, ולכן זיעה שמטפטפת מהגוף מתבזבזת." },
        { en: "The same effect cools rooms. Fans draw dry air through wet pads. Air at 40 °C with 15% humidity comes down to about 21 °C, but at 32 °C and 50% it only reaches about 24 °C. A porous clay jar cools the water inside in the same way, by losing a little of it through its wall.", he: "אותה תופעה מקררת חדרים. מאווררים שואבים אוויר יבש דרך רפידות רטובות. אוויר ב־⁦40 °C⁩ ובלחות של 15% יורד לכ־⁦21 °C⁩, אבל ב־⁦32 °C⁩ וב־50% הוא מגיע רק לכ־⁦24 °C⁩. כד חרס נקבובי מקרר באותה דרך את המים שבתוכו, כשהוא מאבד מעט מהם דרך הדופן." },
      ],
    },
    {
      title: { en: "Atoms in a trap", he: "אטומים במלכודת" },
      blocks: [
        { en: "Liquids set a limit: as they get colder, fewer particles are fast enough to escape. Pumping on liquid helium leads to about 1 K, and then hardly any vapour is left to pump. In a trap the limit can be moved. The atoms are held by a magnetic field or by the focus of a laser beam, and the experimenter decides how high the edge is. As the cloud cools, the edge is lowered. This is called *forced* evaporation.", he: "לנוזלים יש גבול: ככל שהם מתקררים, פחות חלקיקים מהירים מספיק כדי לברוח. שאיבה מעל הליום נוזלי מביאה לכ־⁦1 K⁩, ואז כמעט לא נשארו אדים לשאוב. במלכודת אפשר להזיז את הגבול. האטומים מוחזקים בשדה מגנטי או במוקד של אלומת לייזר, והנסיין מחליט כמה גבוהה השפה. ככל שהענן מתקרר, מנמיכים את השפה. לזה קוראים אידוי *מאולץ*." },
        { en: "In a magnetic trap the edge is made with radio waves. An atom far from the middle is in a stronger field, and the waves are tuned so that they turn over the magnet of just such an atom. The trap then pushes it out instead of holding it. Only atoms with much energy get so far from the middle. Lowering the frequency brings the edge down, like a knife that skims the cloud.", he: "במלכודת מגנטית יוצרים את השפה בגלי רדיו. אטום שנמצא רחוק מהמרכז נמצא בשדה חזק יותר, ומכווננים את הגלים כך שיהפכו את המגנט של אטום כזה בדיוק. אז המלכודת דוחפת אותו החוצה במקום להחזיק בו. רק אטומים בעלי אנרגיה רבה מגיעים רחוק כל כך מהמרכז. הורדת התדירות מנמיכה את השפה, כמו סכין שמגלחת את פני הענן." },
        { en: "Harald Hess proposed the method in 1986, for hydrogen, and by 1988 his colleagues at MIT had reached 3 mK with it. In 1994 groups at MIT and in Boulder put it together with [[term:laser-cooling|laser cooling]]. A year later both had a [[term:bose-einstein-condensate|Bose–Einstein condensate]].", he: "הרלד הס הציע את השיטה ב־1986, למימן, ועד 1988 הגיעו בעזרתה עמיתיו ב־⁦MIT⁩ ל־⁦3 mK⁩. ב־1994 שילבו אותה קבוצות ב־⁦MIT⁩ ובבולדר עם [[term:laser-cooling|קירור בלייזר]]. כעבור שנה היה לשתיהן [[term:bose-einstein-condensate|עיבוי בוז–איינשטיין]]." },
      ],
    },
    {
      title: { en: "A race against loss", he: "מרוץ נגד האובדן" },
      blocks: [
        { en: "New fast atoms do not appear by themselves. They come from collisions, and those take time in a gas that is millions of times thinner than air. Meanwhile atoms are lost for nothing. The vacuum is not perfect, and now and then a stray molecule hits an atom and knocks it out of the trap, whether it was fast or slow.", he: "אטומים מהירים חדשים לא מופיעים מעצמם. הם באים מהתנגשויות, ואלה לוקחות זמן בגז שדליל פי מיליונים מהאוויר. בינתיים הולכים אטומים לאיבוד לשווא. הריק לא מושלם, ומדי פעם מולקולה תועה פוגעת באטום ומעיפה אותו מהמלכודת, בין שהיה מהיר ובין שהיה איטי." },
        { en: "So the height of the edge is a compromise. Set it high, and every atom that leaves takes a great deal of energy with it, but such atoms are rare and one waits long. Set it low, and it goes quickly but wastes atoms. What counts in the end is the number of useful collisions an atom has before it is lost.", he: "גובה השפה הוא אפוא פשרה. קבעו אותו גבוה, וכל אטום שעוזב לוקח איתו אנרגיה רבה, אבל אטומים כאלה נדירים וצריך לחכות הרבה. קבעו אותו נמוך, וזה הולך מהר אבל מבזבז אטומים. מה שקובע בסוף הוא מספר ההתנגשויות המועילות שיש לאטום לפני שהוא הולך לאיבוד." },
        {
          scene: "EvaporationRaceScene",
          caption: { en: "A cloud becomes a condensate only if its atoms collide often enough. The path starts with a billion sodium atoms at 500 µK and moves as atoms are lost. The shaded region is where they condense. The dashed path has no losses.", he: "ענן נעשה עיבוי רק אם האטומים שלו מתנגשים לעיתים קרובות מספיק. המסלול מתחיל במיליארד אטומי נתרן ב־⁦500 µK⁩ ומתקדם ככל שאטומים הולכים לאיבוד. באזור המוצלל הם מתעבים. במסלול המקווקו אין הפסדים." },
        },
        { en: "With a cut at 7 kT and 1,000 collisions in a lifetime the cloud gets there with 6.5 million atoms. With 300 it never does. If all goes well the race even gets easier, because a colder cloud is denser and its atoms collide more and more often. Physicists call this *runaway* evaporation. It is why so much effort goes into a good vacuum and a dense cloud at the start.", he: "עם חיתוך ב־⁦7 kT⁩ ו־1,000 התנגשויות בזמן חיים אחד הענן מגיע לשם עם 6.5 מיליון אטומים. עם 300 הוא לא מגיע אף פעם. אם הכול הולך כשורה, המרוץ אפילו נעשה קל יותר, כי ענן קר יותר הוא צפוף יותר והאטומים שלו מתנגשים לעיתים קרובות יותר ויותר. הפיזיקאים קוראים לזה אידוי *דוהר*. לכן משקיעים מאמץ רב כל כך בריק טוב ובענן צפוף בהתחלה." },
      ],
    },
    {
      title: { en: "Where it stops", he: "איפה זה נעצר" },
      blocks: [
        { en: "Evaporation has no fixed lowest temperature, as Doppler cooling has. It ends when there are too few atoms, or when they start to be lost faster than they collide. Dense, cold clouds lose atoms when three meet and two of them bind.", he: "לאידוי אין טמפרטורה נמוכה ביותר קבועה, כמו שיש לקירור דופלר. הוא נגמר כשיש פחות מדי אטומים, או כשהם מתחילים ללכת לאיבוד מהר יותר משהם מתנגשים. עננים צפופים וקרים מאבדים אטומים כששלושה נפגשים ושניים מהם נקשרים." },
        { en: "Another end is built into quantum physics. Atoms that are identical fermions hardly collide at all in the deep cold, so a gas of a single kind cannot settle. The way out is to mix two kinds, and let one be cooled by contact with the other. That is called *sympathetic* cooling.", he: "סוף אחר טמון בפיזיקת הקוונטים עצמה. אטומים שהם פרמיונים זהים כמעט לא מתנגשים בכלל בקור העמוק, ולכן גז מסוג אחד בלבד לא יכול להתייצב. הפתרון הוא לערבב שני סוגים, ולתת לאחד להתקרר במגע עם האחר. לזה קוראים קירור *סימפתטי*." },
      ],
    },
  ],
  formulas: [
    {
      tex: "T = \\frac{\\bar E}{3k_B}",
      text: { en: "In a bowl-shaped trap the mean energy of an atom, half motion and half height, is 3kT. Remove atoms with more than that and T falls.", he: "במלכודת בצורת קערה האנרגיה הממוצעת של אטום, חצי תנועה וחצי גובה, היא ⁦3kT⁩. הוציאו אטומים שיש להם יותר מזה, ו־T יורדת." },
    },
    {
      tex: "\\frac{d\\ln T}{d\\ln N} = \\frac{\\eta + \\kappa}{3} - 1",
      text: { en: "How steeply the temperature falls with the number of atoms in a harmonic trap, without losses. η is the height of the edge in kT, κ a little less than 1. For η = 6 it is about 1.2.", he: "באיזו תלילות יורדת הטמפרטורה עם מספר האטומים במלכודת הרמונית, בלי הפסדים. η הוא גובה השפה ביחידות ⁦kT⁩, ו־κ קצת קטן מ־1. ל־⁦η = 6⁩ זה בערך 1.2." },
      topic: BEC,
    },
    {
      tex: "D \\propto \\frac{N}{T^3}",
      text: { en: "Phase-space density in the same trap. Halving the temperature raises it eightfold, so half the atoms can be given up and it still grows four times.", he: "הצפיפות במרחב הפאזה באותה מלכודת. הורדת הטמפרטורה לחצי מגדילה אותה פי שמונה, ולכן אפשר לוותר על חצי מהאטומים והיא עדיין גדלה פי ארבעה." },
      topic: BEC,
    },
    {
      tex: "\\Delta T = \\frac{m_{\\text{vapour}}\\,L}{m\\,c}",
      text: { en: "Cooling of a liquid of mass m that loses the mass m_vapour, with no heat from outside. L is the heat of vaporisation, c the specific heat.", he: "ההתקררות של נוזל שמסתו m ושמאבד את המסה ⁦m_vapour⁩ באידוי, בלי חום מבחוץ. L הוא חום האידוי, ו־c החום הסגולי." },
      topic: LATENT,
    },
  ],
  table: {
    title: { en: "What evaporation achieves", he: "מה האידוי משיג" },
    intro: { en: "From the kitchen to the laboratory. The last four are gases of atoms or molecules in traps.", he: "מהמטבח ועד המעבדה. ארבעת האחרונים הם גזים של אטומים או מולקולות במלכודות." },
    header: [{ en: "What evaporates", he: "מה מתאדה" }, { en: "Result", he: "תוצאה" }],
    rows: [
      [{ en: "100 g of sweat in an hour", he: "⁦100 g⁩ של זיעה בשעה" }, { en: "Carries off 67 W", he: "מסלקים ⁦67 W⁩" }],
      [{ en: "1 g of water out of 101 g", he: "⁦1 g⁩ של מים מתוך ⁦101 g⁩" }, { en: "The rest cools by almost 6 °C", he: "השאר מתקרר בכמעט ⁦6 °C⁩" }],
      [{ en: "Water into air at 40 °C and 15% humidity", he: "מים לאוויר ב־⁦40 °C⁩ ובלחות של 15%" }, { en: "Air at about 21 °C", he: "אוויר בכ־⁦21 °C⁩" }],
      [{ en: "Water into air at 32 °C and 50% humidity", he: "מים לאוויר ב־⁦32 °C⁩ ובלחות של 50%" }, { en: "Air at about 24 °C", he: "אוויר בכ־⁦24 °C⁩" }],
      [{ en: "Liquid helium, pumped", he: "הליום נוזלי, בשאיבה" }, { en: "About 1 K", he: "כ־⁦1 K⁩" }],
      [{ en: "Hydrogen atoms, MIT, 1988", he: "אטומי מימן, ⁦MIT⁩, 1988" }, "3 mK"],
      [{ en: "Hydrogen atoms, MIT, 1998", he: "אטומי מימן, ⁦MIT⁩, 1998" }, "50 µK"],
      [{ en: "Sodium atoms, MIT, 1995", he: "אטומי נתרן, ⁦MIT⁩, 1995" }, { en: "2 µK, in seven seconds", he: "⁦2 µK⁩, בשבע שניות" }],
      [{ en: "Sodium–caesium molecules, New York, 2024", he: "מולקולות נתרן–צזיום, ניו יורק, 2024" }, { en: "From 700 nK to 6 nK, in three seconds", he: "מ־⁦700 nK⁩ ל־⁦6 nK⁩, בשלוש שניות" }],
    ],
  },
  timeline: [
    {
      year: "1986",
      title: { en: "The proposal", he: "ההצעה" },
      text: { en: "Harald Hess at MIT suggests holding cold hydrogen in a magnetic trap and letting the fastest atoms out.", he: "הרלד הס מ־⁦MIT⁩ מציע להחזיק מימן קר במלכודת מגנטית ולתת לאטומים המהירים ביותר לצאת." },
    },
    {
      year: "1988",
      title: { en: "It works", he: "זה עובד" },
      text: { en: "Naoto Masuhara and others at MIT report hydrogen cooled to 3 mK in this way.", he: "נאוטו מסוהארה ואחרים ב־⁦MIT⁩ מדווחים על מימן שקורר בדרך הזאת ל־⁦3 mK⁩." },
    },
    {
      year: "1994",
      title: { en: "With lasers", he: "עם לייזרים" },
      text: { en: "Groups at MIT and in Boulder report evaporation of atoms that lasers had cooled first.", he: "קבוצות ב־⁦MIT⁩ ובבולדר מדווחות על אידוי של אטומים שקוררו קודם בלייזרים." },
    },
    {
      year: "1995",
      title: { en: "The condensate", he: "העיבוי" },
      text: { en: "Rubidium in Boulder and sodium at MIT become Bose–Einstein condensates. At MIT evaporation raises the phase-space density a million times in seven seconds.", he: "רובידיום בבולדר ונתרן ב־⁦MIT⁩ נעשים עיבויי בוז–איינשטיין. ב־⁦MIT⁩ מגדיל האידוי את הצפיפות במרחב הפאזה פי מיליון בשבע שניות." },
    },
    {
      year: "1998",
      title: { en: "Hydrogen at last", he: "סוף סוף מימן" },
      text: { en: "The atom for which the method was invented condenses at MIT, at about 50 µK.", he: "האטום שבשבילו הומצאה השיטה מתעבה ב־⁦MIT⁩, בכ־⁦50 µK⁩." },
    },
    {
      year: "2024",
      title: { en: "Molecules", he: "מולקולות" },
      text: { en: "A group in New York publishes the evaporation of sodium–caesium molecules down to 6 nK, after finding a way to keep them from reacting.", he: "קבוצה בניו יורק מפרסמת אידוי של מולקולות נתרן–צזיום עד ⁦6 nK⁩, אחרי שמצאה דרך למנוע מהן להגיב זו עם זו." },
    },
  ],
  questions: [
    {
      question: { en: "How does evaporative cooling work?", he: "איך פועל קירור באידוי?" },
      answer: { en: "The fastest particles leave, and take more than their share of energy with them. The rest have less on average, which means a lower temperature. Collisions then make new fast ones, and the process goes on.", he: "החלקיקים המהירים ביותר עוזבים ולוקחים איתם יותר מחלקם באנרגיה. לשאר יש בממוצע פחות, וזה אומר טמפרטורה נמוכה יותר. אחר כך יוצרות ההתנגשויות חלקיקים מהירים חדשים, והתהליך נמשך." },
    },
    {
      question: { en: "Why does sweating not work well in humid air?", he: "למה הזעה לא עוזרת הרבה באוויר לח?" },
      answer: { en: "Moist air already holds much vapour, and molecules return to the skin almost as fast as they leave it. Then little heat is carried off, even if the skin is wet.", he: "באוויר לח כבר יש הרבה אדים, ומולקולות חוזרות אל העור כמעט באותו קצב שבו הן עוזבות אותו. אז מסתלק מעט חום, גם אם העור רטוב." },
    },
    {
      question: { en: "Does evaporative cooling need cold surroundings?", he: "האם קירור באידוי זקוק לסביבה קרה?" },
      answer: { en: "No. It works even when the air is hotter than the skin, as long as the air is dry enough. The heat goes away with the vapour.", he: "לא. הוא פועל גם כשהאוויר חם מהעור, כל עוד האוויר יבש מספיק. החום מסתלק עם האדים." },
    },
    {
      question: { en: "Why is evaporation needed after laser cooling?", he: "למה צריך אידוי אחרי קירור בלייזר?" },
      answer: { en: "Laser cooling stops at some millionths of a kelvin, because every bit of light that an atom sends out gives it a small kick. The gas is then still about a million times too thin or too warm for [[/thermodynamics/bose-einstein-condensation|a condensate]]. Evaporation uses no light and closes that gap.", he: "קירור בלייזר נעצר בכמה מיליוניות הקלווין, כי כל מנת אור שהאטום פולט נותנת לו בעיטה קטנה. הגז עדיין דליל מדי או חם מדי ל[[/thermodynamics/bose-einstein-condensation|עיבוי]], בערך פי מיליון. האידוי לא משתמש באור, והוא סוגר את הפער הזה." },
    },
    {
      question: { en: "What is a radio-frequency knife?", he: "מהי סכין של תדר רדיו?" },
      answer: { en: "A radio wave that throws out of a magnetic trap all atoms above a certain energy. Its frequency sets the energy, and turning it down lowers the edge.", he: "גל רדיו שמעיף ממלכודת מגנטית את כל האטומים שמעל אנרגיה מסוימת. התדירות שלו קובעת את האנרגיה, וכשמורידים אותה השפה יורדת." },
    },
  ],
  related: ["latent-heat-of-vaporisation", "bose-einstein-condensate", "laser-cooling", "maxwell-boltzmann-distribution", "temperature", "vapour-pressure", "cryogenics", "absolute-zero"],
  links: [
    { url: "https://arxiv.org/abs/cond-mat/9904034", label: { en: "Ketterle, Durfee and Stamper-Kurn, Making, probing and understanding Bose–Einstein condensates (1999)", he: "קטרלה, דורפי וסטמפר־קורן, ליצור, לבחון ולהבין עיבויי בוז–איינשטיין (1999)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1211.3469", label: { en: "Olson, Niffenegger and Chen, Optimizing the efficiency of evaporative cooling (2013): the model used here", he: "אולסון, ניפנגר וצ׳ן, ייעול הקירור באידוי (2013): המודל שבשימוש כאן" }, publisher: "arXiv" },
    { url: "https://www.nobelprize.org/uploads/2018/06/cornellwieman-lecture.pdf", label: { en: "Cornell and Wieman, Nobel lecture (2001): from hydrogen to rubidium", he: "קורנל ווימן, הרצאת נובל (2001): ממימן לרובידיום" }, publisher: "Nobel Foundation" },
    { url: "https://arxiv.org/abs/physics/9812038", label: { en: "Kleppner and others, Bose–Einstein condensation of atomic hydrogen (1998): Hess’s proposal and the first 3 mK", he: "קלפנר ואחרים, עיבוי בוז–איינשטיין של מימן אטומי (1998): ההצעה של הס ו־⁦3 mK⁩ הראשונים" }, publisher: "arXiv" },
    { url: "https://physics.byu.edu/docs/publication/612", label: { en: "Davis and others, Bose–Einstein condensation in a gas of sodium atoms (1995)", he: "דייוויס ואחרים, עיבוי בוז–איינשטיין בגז של אטומי נתרן (1995)" }, publisher: "Physical Review Letters" },
    { url: "https://arxiv.org/abs/physics/9809017", label: { en: "Fried and others, Bose–Einstein condensation of atomic hydrogen (1998)", he: "פריד ואחרים, עיבוי בוז–איינשטיין של מימן אטומי (1998)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/2312.10965", label: { en: "Bigagli and others: molecules evaporated from 700 nK to 6 nK", he: "ביגאלי ואחרים: מולקולות שקוררו באידוי מ־⁦700 nK⁩ ל־⁦6 nK⁩" }, publisher: "arXiv" },
    { url: "https://en.wikipedia.org/wiki/Evaporative_cooling_(atomic_physics)", label: { en: "Evaporative cooling of atoms, and the radio-frequency knife", he: "קירור אטומים באידוי, והסכין של תדר הרדיו" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Evaporative_cooler", label: { en: "Evaporative cooler: temperatures reached in dry and moist air", he: "מצנן אידוי: הטמפרטורות שמושגות באוויר יבש ולח" }, publisher: "Wikipedia" },
  ],
};
