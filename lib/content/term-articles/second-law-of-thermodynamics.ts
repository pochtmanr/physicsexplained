import type { TermArticle } from "./types";

export const secondLawOfThermodynamics: TermArticle = {
  seo: {
    title: {
      en: "Second Law of Thermodynamics: Simple Meaning, Examples",
      he: "החוק השני של התרמודינמיקה: הסבר פשוט ודוגמאות",
    },
    description: {
      en: "Heat flows from hot to cold by itself, never back. What that means for engines, fridges, life and time, and whether the second law can ever be broken.",
      he: "חום זורם מעצמו מחם לקר, אף פעם לא בחזרה. מה זה אומר על מנועים, מקררים, חיים וזמן, והאם אפשר לשבור את החוק השני.",
    },
  },
  definition: [
    {
      en: "The second law of thermodynamics says which way things go. Left to itself, heat flows from hot to cold and never the other way, and no engine can turn all the heat it takes in into work.",
      he: "החוק השני של התרמודינמיקה אומר לאיזה כיוון דברים קורים. כשלא מתערבים, חום זורם מחם לקר ואף פעם לא להפך, ושום מנוע לא יכול להפוך לעבודה את כל החום שהוא קולט.",
    },
    {
      en: "The [[term:first-law-of-thermodynamics|first law]] only asks that the energy adds up. It would let a cup of lukewarm coffee heat itself by cooling the table. No energy would be missing, yet nobody has ever seen it happen. The second law is the rule that such a film breaks.",
      he: "[[term:first-law-of-thermodynamics|החוק הראשון]] דורש רק שחשבון האנרגיה יסתדר. מבחינתו כוס קפה פושרת יכולה להתחמם מעצמה בכך שתקרר את השולחן. לא הייתה חסרה שום אנרגיה, ובכל זאת איש לא ראה את זה קורה. החוק השני הוא הכלל שסרט כזה מפר.",
    },
    {
      en: "Both halves of the rule fit in one sentence with the help of [[term:entropy|entropy]]. This is a quantity, measured in joules per kelvin, that rises in a body that takes in heat and falls in one that gives it away. The same heat counts for more in a cold body than in a hot one. In any *isolated* system, one that exchanges nothing with its surroundings, the total entropy can grow or stay the same. It does not fall.",
      he: "שני חצאי הכלל נכנסים למשפט אחד בעזרת [[term:entropy|האנטרופיה]]. זה גודל שנמדד בג׳אול לקלווין, שעולה בגוף שקולט חום ויורד בגוף שמוסר אותו. אותו חום נחשב יותר בגוף קר מאשר בגוף חם. בכל מערכת *מבודדת*, שלא מחליפה דבר עם הסביבה, האנטרופיה הכוללת יכולה לגדול או להישאר כפי שהיא. היא לא יורדת.",
    },
    {
      scene: "HeatFlowBlocksScene",
      caption: {
        en: "Two copper blocks meet, forwards and backwards. At 100 °C and 0 °C to begin with, both end up near 50 °C. The hot block loses 55 J/K of entropy and the cold one gains 64 J/K, so the total rises by about 9 J/K. Run the film backwards: the energy still balances, but the total entropy falls, and that is what never happens.",
        he: "שני גושי נחושת נפגשים, קדימה ואחורה. הם מתחילים ב־⁦100 °C⁩ וב־⁦0 °C⁩ ומסיימים שניהם ליד ⁦50 °C⁩. הגוש החם מאבד ⁦55 J/K⁩ של אנטרופיה והקר מקבל ⁦64 J/K⁩, ולכן הסכום עולה ב־⁦9 J/K⁩ בערך. הריצו את הסרט אחורה: האנרגיה עדיין מאוזנת, אבל האנטרופיה הכוללת יורדת, וזה מה שלא קורה אף פעם.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why heat flows from hot to cold", he: "למה חום זורם מחם לקר" },
      blocks: [
        {
          en: "Follow a single joule across the gap between the blocks. Leaving the hot one at 100 °C, or 373 K, it takes away 1/373 of a joule per kelvin of entropy. Arriving in the cold one at 273 K it brings 1/273. The second number is larger, so the total goes up. A joule travelling the other way would push the total down. When the temperatures are equal the two numbers are equal, and the net flow stops.",
          he: "עקבו אחרי ג׳אול אחד שעובר בין הגושים. כשהוא עוזב את הגוש החם ב־⁦100 °C⁩, שהם ⁦373 K⁩, הוא לוקח ממנו ⁦1/373⁩ ג׳אול לקלווין של אנטרופיה. כשהוא מגיע לקר ב־⁦273 K⁩ הוא מביא ⁦1/273⁩. המספר השני גדול יותר, ולכן הסכום עולה. ג׳אול שהיה עובר בכיוון ההפוך היה מוריד את הסכום. כשהטמפרטורות שוות שני המספרים שווים, והזרימה נטו נפסקת.",
        },
        {
          en: "That is bookkeeping. The reason behind it lies in the atoms. The atoms of the hot block jostle harder on average, and where the blocks touch, the harder jostling mostly hands energy to the weaker. The energy ends up spread over both blocks, because there are vastly more ways to share it out evenly than to keep it on one side. The [[term:entropy|article on entropy]] shows how those ways are counted.",
          he: "זה חשבון. הסיבה שמאחוריו נמצאת באטומים. האטומים בגוש החם רוטטים חזק יותר בממוצע, ובמקום שבו הגושים נוגעים, הרטט החזק מוסר אנרגיה לחלש ברוב המקרים. בסוף האנרגיה מפוזרת על שני הגושים, כי יש הרבה הרבה יותר דרכים לחלק אותה באופן אחיד מאשר להשאיר אותה בצד אחד. [[term:entropy|המאמר על אנטרופיה]] מראה איך סופרים את הדרכים האלה.",
        },
        {
          en: "The same rule covers much more than heat. Milk mixes into tea, air leaks out of a tyre, and a sliding box is stopped by friction and warms the floor. Each of these raises the total entropy, and none of them undoes itself. A process that could be undone without leaving a trace is called [[term:reversible-process|reversible]], and it keeps the total exactly level. Real processes can come close to that and never quite reach it.",
          he: "אותו כלל חל על הרבה יותר מחום. חלב מתערבב בתה, אוויר דולף מצמיג, וארגז מחליק נעצר בגלל החיכוך ומחמם את הרצפה. כל אחד מאלה מעלה את האנטרופיה הכוללת, ואף אחד מהם לא מתבטל מעצמו. תהליך שאפשר היה לבטל בלי להשאיר עקבות נקרא [[term:reversible-process|הפיך]], והוא שומר את הסכום בדיוק באותה רמה. תהליכים אמיתיים יכולים להתקרב לזה ואף פעם לא ממש להגיע.",
        },
      ],
    },
    {
      title: { en: "Two statements, one law", he: "שני ניסוחים, חוק אחד" },
      blocks: [
        {
          en: "In textbooks the law often appears in two versions that seem to have little in common. [[person:rudolf-clausius|Rudolf Clausius]] wrote about heat. In the English translation of his paper of 1854: \"Heat can never pass from a colder to a warmer body without some other change, connected therewith, occurring at the same time.\" The condition at the end matters. A fridge moves heat from cold to warm all day long, but a motor has to run for it.",
          he: "בספרי לימוד החוק מופיע לעתים קרובות בשתי גרסאות שנראה שאין ביניהן הרבה במשותף. [[person:rudolf-clausius|רודולף קלאוזיוס]] כתב על חום. במאמרו מ־1854 הוא קבע שחום לעולם לא יכול לעבור מגוף קר לגוף חם ממנו בלי ששינוי אחר, שקשור לכך, יתרחש באותו זמן. התנאי שבסוף חשוב. מקרר מעביר חום מקר לחם כל היום, אבל מנוע צריך לעבוד בשביל זה.",
        },
        {
          en: "[[person:lord-kelvin|William Thomson]], later Lord Kelvin, wrote about work. In 1851 he took as his starting point that no machine can get work out of matter by cooling it below the temperature of the coldest things around it. A footnote adds what would follow otherwise: an engine could run by cooling the sea or the earth until all their heat was gone. The modern version, named after Kelvin and [[person:max-planck|Max Planck]], says that no engine working in a cycle can take heat from one source and turn all of it into work with no other effect. The words *in a cycle* are needed. A gas that expands once can turn all the heat it receives into work, but afterwards it is no longer in its first state.",
          he: "[[person:lord-kelvin|ויליאם תומסון]], לימים לורד קלווין, כתב על עבודה. ב־1851 הוא לקח כנקודת מוצא ששום מכונה לא יכולה להפיק עבודה מחומר בכך שתקרר אותו מתחת לטמפרטורה של הדברים הקרים ביותר סביבו. הערת שוליים מוסיפה מה היה קורה אחרת: מנוע היה יכול לפעול בקירור הים או האדמה עד שכל החום שלהם ייגמר. הגרסה המודרנית, על שם קלווין ו[[person:max-planck|מקס פלאנק]], אומרת ששום מנוע שעובד במחזור לא יכול לקחת חום ממקור אחד ולהפוך את כולו לעבודה בלי שום השפעה אחרת. המילים *במחזור* הכרחיות. גז שמתפשט פעם אחת יכול להפוך לעבודה את כל החום שהוא מקבל, אבל אחר כך הוא כבר לא במצבו הראשון.",
        },
        {
          en: "Kelvin noted at once that each statement follows from the other. The proof is a trick with two machines. Suppose someone owns a machine that breaks one of the rules. Join it to an ordinary, permitted machine, and the pair breaks the other rule.",
          he: "קלווין ציין מיד שכל ניסוח נובע מהאחר. ההוכחה היא תרגיל עם שתי מכונות. נניח שלמישהו יש מכונה ששוברת אחד מהכללים. חברו אותה למכונה רגילה ומותרת, והצמד שובר את הכלל השני.",
        },
        {
          scene: "ClausiusVsKelvinScene",
          caption: {
            en: "Break one statement and the other breaks too. At 400 K and 300 K, an impossible engine that makes 100 J of work from 100 J of heat can drive a perfect fridge. Together they move 300 J from cold to hot and use no work from outside. The second wiring goes the other way round.",
            he: "שברו ניסוח אחד וגם השני נשבר. ב־⁦400 K⁩ וב־⁦300 K⁩, מנוע בלתי אפשרי שמפיק ⁦100 J⁩ של עבודה מ־⁦100 J⁩ של חום יכול להפעיל מקרר מושלם. יחד הם מעבירים ⁦300 J⁩ מקר לחם בלי שום עבודה מבחוץ. החיבור השני פועל בכיוון ההפוך.",
          },
        },
      ],
    },
    {
      title: {
        en: "Why no engine turns all its heat into work",
        he: "למה שום מנוע לא הופך את כל החום לעבודה",
      },
      blocks: [
        {
          en: "A [[term:heat-engine|heat engine]] takes heat from something hot and turns part of it into work. Taking the heat lowers the entropy of the hot side. The work carries none. So the engine has to give some heat to something cold, enough to bring the total back to zero at least. That share can never become work, however well the machine is built.",
          he: "[[term:heat-engine|מנוע חום]] לוקח חום ממשהו חם והופך חלק ממנו לעבודה. לקיחת החום מורידה את האנטרופיה של הצד החם. העבודה לא נושאת אנטרופיה. לכן המנוע חייב למסור מעט חום למשהו קר, מספיק כדי להחזיר את הסכום לפחות לאפס. החלק הזה לא יכול להפוך לעבודה אף פעם, לא משנה כמה טוב בנויה המכונה.",
        },
        {
          en: "The smallest share that must be given up depends on the two temperatures alone. In kelvin it is the cold one divided by the hot one. What is left over is the [[term:carnot-efficiency|Carnot efficiency]], the highest that any engine between them could reach.",
          he: "החלק הקטן ביותר שחייבים לוותר עליו תלוי רק בשתי הטמפרטורות. בקלווין הוא הקרה חלקי החמה. מה שנשאר הוא [[term:carnot-efficiency|נצילות קרנו]], הגבוהה ביותר שמנוע כלשהו ביניהן יכול להגיע אליה.",
        },
        {
          scene: "HeatEngineLimitScene",
          caption: {
            en: "Ask an engine for more work and watch the total entropy. With steam at 565 °C and cooling water at 25 °C the line reaches zero at 64.4%. The real coal station worked at 36%, well inside the limit. Set 100% and the total turns negative, so the engine is refused.",
            he: "בקשו ממנוע יותר עבודה ועקבו אחרי האנטרופיה הכוללת. עם קיטור ב־⁦565 °C⁩ ומי קירור ב־⁦25 °C⁩ הקו מגיע לאפס ב־64.4%. תחנת הפחם האמיתית עבדה ב־36%, הרבה בתוך הגבול. קבעו 100% והסכום נעשה שלילי, ולכן המנוע נדחה.",
          },
        },
        {
          en: "The example is West Thurrock, a coal station on the Thames that ran from 1962 to 1993. Its steam was at about 565 °C, or 838 K, and the river can be taken as 25 °C, or 298 K. Of every 1000 J of heat, at least 298/838 of it, about 356 J, had to go into the river. The other 644 J is the ceiling. The station made about 360 J of electricity and let 640 J go. So of the heat it lost, a little over half was the price of the second law. The rest went to friction, to heat crossing temperature gaps in the boiler and condenser, and to other losses that better design can reduce.",
          he: "הדוגמה היא וסט ת׳ורוק, תחנת פחם על נהר התמזה שפעלה מ־1962 עד 1993. הקיטור שלה היה ב־⁦565 °C⁩ בערך, שהם ⁦838 K⁩, ואת הנהר אפשר לקחת כ־⁦25 °C⁩, שהם ⁦298 K⁩. מכל ⁦1000 J⁩ של חום, לפחות ⁦298/838⁩ ממנו, בערך ⁦356 J⁩, היו חייבים לעבור לנהר. ⁦644 J⁩ האחרים הם התקרה. התחנה הפיקה כ־⁦360 J⁩ של חשמל ושחררה ⁦640 J⁩. כלומר קצת יותר מחצי מהחום שאיבדה היה המחיר של החוק השני. השאר הלך לחיכוך, לחום שעובר פערי טמפרטורה בדוד ובמעבה, ולהפסדים אחרים שתכנון טוב יותר יכול להקטין.",
        },
        {
          en: "This is why power stations use the hottest steam or gas their metal can stand, and why they stand by rivers and seas. A gas-fired station at Bouchain in France, where the burning gas enters the turbine at more than 1400 °C and the exhaust then boils water for a second turbine, was certified at 62.22% in 2016. The [[/thermodynamics/heat-engines-and-carnot|topic on heat engines]] derives the limit from [[term:carnot-cycle|Carnot's cycle]].",
          he: "לכן תחנות כוח משתמשות בקיטור או בגז החמים ביותר שהמתכת שלהן עומדת בהם, ולכן הן עומדות ליד נהרות וימים. תחנת גז בבושן שבצרפת, שבה הגז הבוער נכנס לטורבינה ביותר מ־⁦1400 °C⁩ ואחר כך גז הפליטה מרתיח מים לטורבינה שנייה, קיבלה ב־2016 אישור על נצילות של 62.22%. [[/thermodynamics/heat-engines-and-carnot|הנושא על מנועי חום]] מפתח את הגבול מתוך [[term:carnot-cycle|מחזור קרנו]].",
        },
      ],
    },
    {
      title: { en: "Fridges and heat pumps", he: "מקררים ומשאבות חום" },
      blocks: [
        {
          en: "Run an engine backwards and it becomes a fridge: work goes in, and heat is carried from cold to warm. The heat that leaves the food lowers its entropy. The larger amount that comes out at the back raises the entropy of the kitchen by more. That larger amount is the heat from the food plus the electricity used.",
          he: "הפעילו מנוע הפוך והוא נעשה מקרר: עבודה נכנסת, וחום עובר מקר לחם. החום שיוצא מהאוכל מוריד את האנטרופיה שלו. הכמות הגדולה יותר שיוצאת מאחור מעלה את האנטרופיה של המטבח ביותר מזה. הכמות הזאת היא החום מהאוכל ועוד החשמל שנצרך.",
        },
        {
          en: "The second law also says how little work will do. A perfect fridge at 4 °C in a kitchen at 25 °C could move 13 J of heat for each joule of electricity. The ratio is called the *coefficient of performance*, or COP. It can be far above 1 without breaking any law, because the electricity only moves the heat and does not have to make it.",
          he: "החוק השני אומר גם כמה מעט עבודה תספיק. מקרר מושלם ב־⁦4 °C⁩ במטבח של ⁦25 °C⁩ היה יכול להעביר ⁦13 J⁩ של חום על כל ג׳אול של חשמל. היחס הזה נקרא *מקדם הביצועים*, או ⁦COP⁩. הוא יכול להיות גדול בהרבה מ־1 בלי לשבור שום חוק, כי החשמל רק מעביר את החום ולא צריך לייצר אותו.",
        },
        {
          en: "A heat pump is the same machine turned to heat a house. According to the International Energy Agency a typical one for a home has a COP of around 4: one joule of electricity brings three joules in from outside and delivers four. When it is 0 °C outside and the water in the radiators is at 35 °C, the perfect value would be 8.8. With water at 55 °C it would be 6. The smaller the climb in temperature, the less work it takes, which is why heat pumps suit floor heating and large radiators.",
          he: "משאבת חום היא אותה מכונה, שמשמשת לחימום בית. לפי סוכנות האנרגיה הבינלאומית, למשאבה ביתית אופיינית יש ⁦COP⁩ של 4 בערך: ג׳אול אחד של חשמל מביא שלושה ג׳אול מבחוץ ומספק ארבעה. כשבחוץ ⁦0 °C⁩ והמים ברדיאטורים ב־⁦35 °C⁩, הערך המושלם הוא 8.8. עם מים ב־⁦55 °C⁩ הוא 6. ככל שהעלייה בטמפרטורה קטנה יותר נדרשת פחות עבודה, ולכן משאבות חום מתאימות לחימום תת־רצפתי ולרדיאטורים גדולים.",
        },
      ],
    },
    {
      title: { en: "Does life break the second law?", he: "האם החיים שוברים את החוק השני?" },
      blocks: [
        {
          en: "No. A seed becomes a tree, and over billions of years simple cells became animals, which looks like order out of disorder. But the law is about the *total* in an isolated system, and neither a tree nor the Earth is one. Entropy may fall in one place if it rises by at least as much elsewhere. Water freezing in a freezer does the same thing.",
          he: "לא. זרע נעשה עץ, ובמשך מיליארדי שנים תאים פשוטים נעשו בעלי חיים, וזה נראה כמו סדר מתוך אי־סדר. אבל החוק עוסק *בסכום* במערכת מבודדת, ולא עץ ולא כדור הארץ הם כאלה. האנטרופיה יכולה לרדת במקום אחד אם היא עולה לפחות באותה מידה במקום אחר. מים שקופאים במקפיא עושים אותו דבר.",
        },
        {
          en: "The Earth's source of order is sunlight. It arrives from a surface at about 5800 K and leaves again as faint infrared light from a much colder planet, with about 20 infrared photons for every visible one taken in. Nearly the same energy goes out as came in, but with far more entropy. In 2009 the physicist Emory Bunn made an estimate that deliberately overstates how much entropy life had to get rid of. Sunlight makes up for all of it in less than a year. Evolution had about four billion.",
          he: "מקור הסדר של כדור הארץ הוא אור השמש. הוא מגיע ממשטח של ⁦5800 K⁩ בערך ויוצא שוב כאור תת־אדום חלש מכוכב לכת קר בהרבה, עם כ־20 פוטונים תת־אדומים על כל פוטון נראה שנקלט. יוצאת כמעט אותה אנרגיה שנכנסה, אבל עם הרבה יותר אנטרופיה. ב־2009 ערך הפיזיקאי אמורי באן הערכה שמגזימה בכוונה בכמות האנטרופיה שהחיים היו צריכים להיפטר ממנה. אור השמש מפצה על כולה בפחות משנה. לאבולוציה היו ארבעה מיליארד שנים בערך.",
        },
      ],
    },
    {
      title: { en: "Is the second law absolute?", he: "האם החוק השני מוחלט?" },
      blocks: [
        {
          en: "It is a law of probability, with odds so one-sided that it works as a certainty for anything you can see. Take two bodies at 20 °C and 21 °C and ask for one millionth of a joule to pass from the cooler to the warmer by chance. The odds against it are a number with about 365 billion digits.",
          he: "זה חוק של הסתברות, עם סיכויים כל כך חד־צדדיים שהוא ודאות לגבי כל מה שאפשר לראות. קחו שני גופים ב־⁦20 °C⁩ וב־⁦21 °C⁩ ובקשו שמיליונית הג׳אול תעבור במקרה מהקר לחם. הסיכויים נגד זה הם מספר עם כ־365 מיליארד ספרות.",
        },
        { heading: { en: "Small and brief exceptions", he: "חריגות קטנות וקצרות" } },
        {
          en: "For a few molecules, over a short time, the odds are no longer hopeless. In 2002 Denis Evans and colleagues in Australia dragged a plastic bead 6.3 micrometres wide through water with a laser beam and followed its path. Over times of about a tenth of a second the water sometimes pushed the bead along, and entropy went down. Over longer times this became rarer, and beyond about two seconds they did not see it at all. The proportions matched a formula called the fluctuation theorem.",
          he: "כשמדובר במולקולות מעטות ובזמן קצר, הסיכויים כבר לא חסרי תקווה. ב־2002 גררו דניס אוונס ועמיתיו באוסטרליה חרוז פלסטיק ברוחב 6.3 מיקרומטר דרך מים בעזרת קרן לייזר ועקבו אחרי מסלולו. בפרקי זמן של עשירית שנייה בערך המים דחפו לפעמים את החרוז קדימה, והאנטרופיה ירדה. בזמנים ארוכים יותר זה נעשה נדיר יותר, ומעבר לשתי שניות בערך הם לא ראו זאת כלל. היחסים התאימו לנוסחה שנקראת משפט התנודות.",
        },
        {
          en: "The paper spoke of \"violations of the second law\". Other physicists objected to the word. On average the bead still lost energy to the water, they pointed out, and the average is what the law is about. No one can use such moments to run an engine.",
          he: "המאמר דיבר על ״הפרות של החוק השני״. פיזיקאים אחרים התנגדו למילה. הם ציינו שבממוצע החרוז עדיין איבד אנרגיה למים, והחוק עוסק בממוצע. איש לא יכול להשתמש ברגעים כאלה כדי להפעיל מנוע.",
        },
        { heading: { en: "Maxwell's demon", he: "השד של מקסוול" } },
        {
          en: "In a letter of December 1867 [[person:james-clerk-maxwell|James Clerk Maxwell]] imagined a tiny being at a trapdoor between two halves of a gas. It lets fast molecules through one way and slow ones the other. One side grows hot and the other cold, with no work done. Kelvin later called it a [[term:maxwells-demon|demon]].",
          he: "במכתב מדצמבר 1867 דמיין [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] יצור זעיר ליד דלת קטנה בין שני חצאים של גז. הוא מעביר מולקולות מהירות לכיוון אחד ואיטיות לכיוון השני. צד אחד מתחמם והאחר מתקרר, בלי שום עבודה. קלווין קרא לו אחר כך [[term:maxwells-demon|שד]].",
        },
        {
          en: "The usual answer is about memory. The demon has to note what each molecule is doing, and sooner or later it must wipe its notes to make room. In 1961 [[person:rolf-landauer|Rolf Landauer]] argued that erasing one bit must release a least amount of heat, about 2.9 × 10⁻²¹ J at room temperature, and in 1982 Charles Bennett used this to close the demon's account. An experiment in 2012 measured heat close to [[term:landauer-principle|Landauer's limit]]. Some philosophers of physics, among them John Earman and John Norton, reply that the argument takes the second law for granted and so cannot prove it. The [[/thermodynamics/free-energies-and-maxwells-demon|topic on the demon]] works through the numbers.",
          he: "התשובה הרגילה עוסקת בזיכרון. השד צריך לרשום מה עושה כל מולקולה, ובמוקדם או במאוחר הוא חייב למחוק את הרשימות כדי לפנות מקום. ב־1961 טען [[person:rolf-landauer|רולף לנדאואר]] שמחיקת סיבית אחת חייבת לשחרר כמות מינימלית של חום, בערך ⁦2.9 × 10⁻²¹ J⁩ בטמפרטורת החדר, וב־1982 השתמש בכך צ׳ארלס בנט כדי לסגור את החשבון של השד. ניסוי מ־2012 מדד חום קרוב ל[[term:landauer-principle|גבול לנדאואר]]. כמה פילוסופים של הפיזיקה, ביניהם ג׳ון ארמן וג׳ון נורטון, משיבים שהטיעון מניח מראש את החוק השני ולכן לא יכול להוכיח אותו. [[/thermodynamics/free-energies-and-maxwells-demon|הנושא על השד]] עובר על המספרים.",
        },
      ],
    },
    {
      title: {
        en: "The arrow of time and the end of the universe",
        he: "חץ הזמן וסוף היקום",
      },
      blocks: [
        {
          en: "Film two billiard balls as they collide and it is hard to tell whether the film runs forwards. Film an egg breaking and it is obvious. The basic laws of motion work almost equally well both ways, and the second law does not. In 1927 [[person:arthur-eddington|Arthur Eddington]] gave this one-way character a name, the [[term:arrow-of-time|arrow of time]].",
          he: "צלמו שני כדורי ביליארד מתנגשים, וקשה לדעת אם הסרט רץ קדימה. צלמו ביצה נשברת, וזה ברור. חוקי התנועה הבסיסיים עובדים כמעט באותה מידה בשני הכיוונים, והחוק השני לא. ב־1927 נתן [[person:arthur-eddington|ארתור אדינגטון]] שם לאופי החד־כיווני הזה, [[term:arrow-of-time|חץ הזמן]].",
        },
        {
          en: "Counting arrangements explains why entropy rises from here on. It does not explain why it was lower yesterday. For that, most accounts add an assumption: the universe began in a state of very low entropy. Why it did so is an open question.",
          he: "ספירת הסידורים מסבירה למה האנטרופיה עולה מכאן והלאה. היא לא מסבירה למה היא הייתה נמוכה יותר אתמול. לשם כך רוב ההסברים מוסיפים הנחה: היקום התחיל במצב של אנטרופיה נמוכה מאוד. למה התחיל כך היא שאלה פתוחה.",
        },
        {
          en: "Followed to the end, the law suggests a universe in which all differences have been used up and nothing more can happen, the [[term:heat-death|heat death]]. The idea goes back to a paper by Kelvin in 1852, which spoke only of the Earth becoming unfit to live on. It is a possible future and not a settled one. [[person:max-planck|Planck]] thought that the entropy of the whole universe had no clear meaning, and gravity and the expansion of space make it hard to define. If it does happen it is [[/thermodynamics/thermodynamics-of-the-universe|unimaginably far off]]. Black holes as heavy as a galaxy would take around 10¹⁰⁰ years to evaporate.",
          he: "אם הולכים איתו עד הסוף, החוק מרמז על יקום שבו כל ההבדלים נוצלו ודבר לא יכול לקרות עוד, [[term:heat-death|מוות חום]]. הרעיון מתחיל במאמר של קלווין מ־1852, שדיבר רק על כך שכדור הארץ לא יתאים עוד למגורים. זה עתיד אפשרי ולא מוכרע. [[person:max-planck|פלאנק]] חשב שלאנטרופיה של היקום כולו אין משמעות ברורה, והכבידה והתפשטות המרחב מקשות להגדיר אותה. אם זה אכן יקרה, זה [[/thermodynamics/thermodynamics-of-the-universe|רחוק מעבר לכל דמיון]]. לחורים שחורים במסה של גלקסיה יידרשו ⁦10¹⁰⁰⁩ שנים בערך להתאדות.",
        },
      ],
    },
    {
      title: {
        en: "A law found with the wrong idea of heat",
        he: "חוק שנמצא עם רעיון שגוי על חום",
      },
      blocks: [
        {
          en: "In 1824 the French engineer [[person:sadi-carnot|Sadi Carnot]] asked how much work a steam engine could possibly give. Like most people of his time he thought of heat as a fluid, [[term:caloric-theory|caloric]], that is never used up. It did work by falling from hot to cold, as water does in a mill. The picture was wrong, because part of the heat really does turn into work. The conclusion was right: the most an engine can do depends on its temperatures, whatever substance it uses. Hardly anyone read the book while he lived.",
          he: "ב־1824 שאל המהנדס הצרפתי [[person:sadi-carnot|סאדי קרנו]] כמה עבודה מנוע קיטור יכול לתת לכל היותר. כמו רוב בני זמנו הוא חשב על חום כעל נוזל, [[term:caloric-theory|קלוריק]], שלא נגמר אף פעם. הוא עשה עבודה כשנפל מחם לקר, כמו מים בטחנה. התמונה הייתה שגויה, כי חלק מהחום באמת הופך לעבודה. המסקנה הייתה נכונה: המרב שמנוע יכול לעשות תלוי בטמפרטורות שלו, לא משנה באיזה חומר הוא משתמש. כמעט איש לא קרא את הספר בחייו.",
        },
        {
          en: "Around 1850 the new law of [[term:conservation-of-energy|energy conservation]] seemed to contradict him. Clausius saw that both could stand if a second principle was added, that heat does not pass by itself from cold to hot. Kelvin reached a similar result and, in his own paper, gave Clausius credit for being first. In 1865 Clausius turned the principle into a quantity and named it entropy. [[person:ludwig-boltzmann|Ludwig Boltzmann]] then tied it to probability in 1877, after his friend [[person:josef-loschmidt|Josef Loschmidt]] had asked how laws of motion that run both ways could ever lead to a law that runs one way.",
          he: "סביב 1850 נראה שהחוק החדש של [[term:conservation-of-energy|שימור האנרגיה]] סותר אותו. קלאוזיוס ראה ששניהם יכולים להתקיים אם מוסיפים עיקרון שני, שחום לא עובר מעצמו מקר לחם. קלווין הגיע לתוצאה דומה, ובמאמר שלו הכיר בכך שקלאוזיוס היה ראשון. ב־1865 הפך קלאוזיוס את העיקרון לגודל וקרא לו אנטרופיה. [[person:ludwig-boltzmann|לודוויג בולצמן]] קשר אותו להסתברות ב־1877, אחרי שידידו [[person:josef-loschmidt|יוזף לושמידט]] שאל איך חוקי תנועה שפועלים בשני הכיוונים יכולים להוביל לחוק שפועל בכיוון אחד.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta S_{\\text{total}} \\ge 0",
      text: {
        en: "The total entropy of an isolated system never falls. The equals sign is for an ideal process that could be undone without a trace.",
        he: "האנטרופיה הכוללת של מערכת מבודדת לא יורדת אף פעם. סימן השוויון הוא לתהליך אידאלי שאפשר לבטל בלי עקבות.",
      },
      topic: {
        branchSlug: "thermodynamics",
        topicSlug: "entropy-and-the-clausius-inequality",
      },
    },
    {
      tex: "\\Delta S_{\\text{total}} = Q\\left(\\frac{1}{T_c}-\\frac{1}{T_h}\\right)",
      text: {
        en: "Entropy made when heat Q passes from a hot body to a cold one, both large enough to keep their temperature. Subscript h means hot and c means cold, in kelvin. The result is positive as long as the heat goes from the hotter to the colder.",
        he: "האנטרופיה שנוצרת כשחום Q עובר מגוף חם לגוף קר, ששניהם גדולים מספיק כדי לשמור על הטמפרטורה שלהם. האינדקס h מסמן חם ו־c מסמן קר, בקלווין. התוצאה חיובית כל עוד החום עובר מהחם לקר.",
      },
      topic: {
        branchSlug: "thermodynamics",
        topicSlug: "entropy-and-the-clausius-inequality",
      },
    },
    {
      tex: "\\eta = \\frac{W}{Q_h} \\le 1-\\frac{T_c}{T_h}",
      text: {
        en: "The share of the heat taken from the hot side that an engine can turn into work W. To reach 100% the cold side would have to be at absolute zero.",
        he: "החלק מהחום שנלקח מהצד החם שמנוע יכול להפוך לעבודה W. כדי להגיע ל־100% הצד הקר היה צריך להיות באפס המוחלט.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\text{COP}_{\\text{fridge}} \\le \\frac{T_c}{T_h-T_c}, \\qquad \\text{COP}_{\\text{heat pump}} \\le \\frac{T_h}{T_h-T_c}",
      text: {
        en: "Joules of heat moved for each joule of work. A fridge counts the heat taken from the cold side, a heat pump the heat delivered to the warm one, so for the same two temperatures the second is always larger by 1.",
        he: "כמה ג׳אול של חום עוברים על כל ג׳אול של עבודה. במקרר (⁦fridge⁩) סופרים את החום שנלקח מהצד הקר, ובמשאבת חום (⁦heat pump⁩) את החום שנמסר לצד החם, ולכן באותן שתי טמפרטורות השני תמיד גדול ב־1.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    },
    {
      tex: "\\frac{P(-\\Delta S)}{P(+\\Delta S)} = e^{-\\Delta S/k_B}",
      text: {
        en: "The fluctuation theorem, in simple form: how likely entropy is to fall by a certain amount, compared with rising by the same amount. The constant in the exponent is Boltzmann's, 1.38 × 10⁻²³ J/K, so for everyday amounts the answer is as good as zero.",
        he: "משפט התנודות, בצורה פשוטה: כמה סביר שהאנטרופיה תרד בכמות מסוימת, ביחס לכך שתעלה באותה כמות. הקבוע במעריך הוא קבוע בולצמן, ⁦1.38 × 10⁻²³ J/K⁩, ולכן לכמויות יומיומיות התשובה היא כמעט אפס.",
      },
    },
  ],
  table: {
    title: { en: "Real power stations against the limit", he: "תחנות כוח אמיתיות מול הגבול" },
    intro: {
      en: "The limit is the Carnot efficiency for the two temperatures shown. For Bouchain only the gas temperature is published, so cooling at 25 °C is assumed. No station can pass its limit, and a hotter source does more for it than anything else.",
      he: "הגבול הוא נצילות קרנו לשתי הטמפרטורות הרשומות. לבושן פורסמה רק טמפרטורת הגז, ולכן הונח קירור ב־⁦25 °C⁩. שום תחנה לא יכולה לעבור את הגבול שלה, ומקור חם יותר תורם לה יותר מכל דבר אחר.",
    },
    header: [
      { en: "Station", he: "תחנה" },
      { en: "Hot side", he: "הצד החם" },
      { en: "Cold side", he: "הצד הקר" },
      { en: "Limit", he: "הגבול" },
      { en: "Reached", he: "בפועל" },
    ],
    rows: [
      [
        { en: "Bouchain, France (gas, two turbines)", he: "בושן, צרפת (גז, שתי טורבינות)" },
        "1430–1590 °C",
        { en: "25 °C, assumed", he: "⁦25 °C⁩, הנחה" },
        "82–84%",
        "62%",
      ],
      [
        { en: "West Thurrock, England (coal)", he: "וסט ת׳ורוק, אנגליה (פחם)" },
        "565 °C",
        "25 °C",
        "64%",
        "36%",
      ],
      [{ en: "CANDU, Canada (nuclear)", he: "⁦CANDU⁩, קנדה (גרעין)" }, "300 °C", "25 °C", "48%", "30%"],
      [
        { en: "Larderello, Italy (geothermal)", he: "לרדרלו, איטליה (גאותרמי)" },
        "250 °C",
        "80 °C",
        "32%",
        "16%",
      ],
      [
        {
          en: "Early ocean plants, warm and deep water",
          he: "תחנות ים מוקדמות, מים חמים ומי עומק",
        },
        { en: "About 25 °C", he: "בערך ⁦25 °C⁩" },
        { en: "About 5 °C", he: "בערך ⁦5 °C⁩" },
        "7%",
        "1–3%",
      ],
    ],
  },
  timeline: [
    {
      year: "1824",
      title: { en: "Carnot's one book", he: "הספר היחיד של קרנו" },
      text: {
        en: "[[person:sadi-carnot|Sadi Carnot]] shows that the work an engine can do is limited by its two temperatures. [[person:benoit-clapeyron|Clapeyron]] brings the idea back to notice in 1834.",
        he: "[[person:sadi-carnot|סאדי קרנו]] מראה ששתי הטמפרטורות של מנוע מגבילות את העבודה שהוא יכול לעשות. [[person:benoit-clapeyron|קלפרון]] מחזיר את הרעיון לתודעה ב־1834.",
      },
    },
    {
      year: "1850",
      title: { en: "Two laws instead of one", he: "שני חוקים במקום אחד" },
      text: {
        en: "[[person:rudolf-clausius|Rudolf Clausius]] reconciles Carnot with the conservation of energy, using the principle that heat does not pass by itself from cold to hot. His best-known wording is printed in 1854.",
        he: "[[person:rudolf-clausius|רודולף קלאוזיוס]] מיישב בין קרנו לשימור האנרגיה, בעזרת העיקרון שחום לא עובר מעצמו מקר לחם. הניסוח המוכר ביותר שלו נדפס ב־1854.",
      },
    },
    {
      year: "1851",
      title: { en: "Kelvin's version", he: "הגרסה של קלווין" },
      text: {
        en: "[[person:lord-kelvin|William Thomson]], later Lord Kelvin, rules out work gained by cooling something below its surroundings, and notes that this and Clausius's axiom imply each other.",
        he: "[[person:lord-kelvin|ויליאם תומסון]], לימים לורד קלווין, שולל הפקת עבודה מקירור של משהו אל מתחת לסביבתו, ומציין שהעיקרון הזה והאקסיומה של קלאוזיוס נובעים זה מזה.",
      },
    },
    {
      year: "1852",
      title: { en: "Energy runs down", he: "האנרגיה מתבזבזת" },
      text: {
        en: "Kelvin describes a universal tendency for mechanical energy to be dissipated. The idea of a heat death grows out of it.",
        he: "קלווין מתאר נטייה כללית של אנרגיה מכנית להתפזר. מכאן צומח הרעיון של מוות חום.",
      },
    },
    {
      year: "1865",
      title: { en: "Entropy gets its name", he: "האנטרופיה מקבלת שם" },
      text: {
        en: "Clausius sums up both laws: the energy of the universe is constant, and its entropy tends to a maximum.",
        he: "קלאוזיוס מסכם את שני החוקים: האנרגיה של היקום קבועה, והאנטרופיה שלו שואפת למקסימום.",
      },
    },
    {
      year: "1867",
      title: { en: "Maxwell's thought experiment", he: "ניסוי המחשבה של מקסוול" },
      text: {
        en: "[[person:james-clerk-maxwell|Maxwell]] describes a sorting being in a letter to Peter Guthrie Tait. Kelvin calls it a demon in print in 1874.",
        he: "[[person:james-clerk-maxwell|מקסוול]] מתאר יצור ממיין במכתב לפיטר גאת׳רי טייט. קלווין קורא לו שד בדפוס ב־1874.",
      },
    },
    {
      year: "1877",
      title: { en: "A law of probability", he: "חוק של הסתברות" },
      text: {
        en: "[[person:ludwig-boltzmann|Boltzmann]] describes the approach to equilibrium as a move from less probable to more probable states.",
        he: "[[person:ludwig-boltzmann|בולצמן]] מתאר את ההתקרבות לשיווי משקל כמעבר ממצבים פחות סבירים למצבים סבירים יותר.",
      },
    },
    {
      year: "1961",
      title: { en: "The price of forgetting", he: "המחיר של שכחה" },
      text: {
        en: "[[person:rolf-landauer|Rolf Landauer]], at IBM, argues that erasing information must release heat.",
        he: "[[person:rolf-landauer|רולף לנדאואר]], מחברת ⁦IBM⁩, טוען שמחיקת מידע חייבת לשחרר חום.",
      },
    },
    {
      year: "2002",
      title: { en: "Entropy seen to fall", he: "רואים אנטרופיה יורדת" },
      text: {
        en: "A bead in a laser trap shows entropy falling for a moment, as often as the fluctuation theorem predicts.",
        he: "חרוז במלכודת לייזר מראה אנטרופיה שיורדת לרגע, בשכיחות שמשפט התנודות חוזה.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the second law of thermodynamics in simple terms?",
        he: "מהו החוק השני של התרמודינמיקה במילים פשוטות?",
      },
      answer: {
        en: "Heat flows from hot to cold by itself and never the other way, and some heat is always left over when you turn heat into work. In general, the total entropy of an isolated system does not fall.",
        he: "חום זורם מעצמו מחם לקר ואף פעם לא להפך, וכשהופכים חום לעבודה תמיד נשאר מעט חום. באופן כללי, האנטרופיה הכוללת של מערכת מבודדת לא יורדת.",
      },
    },
    {
      question: {
        en: "What is an everyday example of the second law?",
        he: "מהי דוגמה יומיומית לחוק השני?",
      },
      answer: {
        en: "Hot coffee cools to the temperature of the room, ice melts in a warm drink, perfume spreads from an open bottle, and a car engine needs a radiator. None of these ever runs backwards by itself.",
        he: "קפה חם מתקרר לטמפרטורת החדר, קרח נמס במשקה חם, בושם מתפשט מבקבוק פתוח, ומנוע של מכונית צריך רדיאטור. אף אחד מאלה לא קורה מעצמו בכיוון ההפוך.",
      },
    },
    {
      question: {
        en: "Can you cool a room by leaving the fridge door open?",
        he: "האם אפשר לקרר חדר אם משאירים את דלת המקרר פתוחה?",
      },
      answer: {
        en: "No, the room gets warmer. The fridge puts all the heat it takes in back into the same room, along with the electricity it uses. An air conditioner works because its hot side is outdoors.",
        he: "לא, החדר מתחמם. המקרר מחזיר לאותו חדר את כל החום שהוא קולט, יחד עם החשמל שהוא צורך. מזגן עובד כי הצד החם שלו נמצא בחוץ.",
      },
    },
    {
      question: {
        en: "Can the second law of thermodynamics be broken?",
        he: "האם אפשר לשבור את החוק השני של התרמודינמיקה?",
      },
      answer: {
        en: "For single particles over very short times, entropy has been seen to fall. Averaged over many tries the law still holds, and no machine has ever been found that beats it. A device that would turn the heat of the air or the sea into work with nothing colder to run against is called a [[term:perpetual-motion|perpetual motion]] machine of the second kind.",
        he: "בחלקיקים בודדים ובזמנים קצרים מאוד ראו אנטרופיה יורדת. בממוצע על ניסיונות רבים החוק עדיין מתקיים, ומעולם לא נמצאה מכונה שגוברת עליו. מתקן שהיה הופך לעבודה את החום של האוויר או של הים, בלי שום דבר קר יותר לצדו, נקרא [[term:perpetual-motion|פרפטואום מובילה]] מהסוג השני.",
      },
    },
    {
      question: {
        en: "What is the difference between the first and second laws?",
        he: "מה ההבדל בין החוק הראשון לשני?",
      },
      answer: {
        en: "The first law says the amount of energy never changes. The second says that energy becomes less useful as it spreads out. The first rules out getting something for nothing, and the second tells you in which direction things can run.",
        he: "החוק הראשון אומר שכמות האנרגיה לא משתנה אף פעם. השני אומר שהאנרגיה נעשית פחות שימושית ככל שהיא מתפזרת. הראשון שולל קבלה של משהו תמורת כלום, והשני אומר באיזה כיוון דברים יכולים לקרות.",
      },
    },
  ],
  related: [
    "entropy",
    "clausius-statement",
    "kelvin-planck-statement",
    "heat-engine",
    "carnot-efficiency",
    "first-law-of-thermodynamics",
    "perpetual-motion",
    "maxwells-demon",
    "arrow-of-time",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-4-statements-of-the-second-law-of-thermodynamics",
      label: {
        en: "Statements of the second law, and why they are equivalent",
        he: "ניסוחי החוק השני, ולמה הם שקולים",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/4-3-refrigerators-and-heat-pumps",
      label: { en: "Refrigerators and heat pumps", he: "מקררים ומשאבות חום" },
      publisher: "OpenStax",
    },
    {
      url: "https://archive.org/stream/reflectionsonmot00carnrich/reflectionsonmot00carnrich_djvu.txt",
      label: {
        en: "Carnot, Reflections on the Motive Power of Heat, in English",
        he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://archive.org/stream/mechanicaltheor04claugoog/mechanicaltheor04claugoog_djvu.txt",
      label: {
        en: "Clausius, The Mechanical Theory of Heat, with the papers of 1850 and 1854 in English",
        he: "קלאוזיוס, התאוריה המכנית של החום, עם המאמרים מ־1850 ומ־1854 באנגלית",
      },
      publisher: "Internet Archive",
    },
    {
      url: "https://zapatopi.net/kelvin/papers/on_the_dynamical_theory_of_heat.html",
      label: {
        en: "Kelvin, On the Dynamical Theory of Heat (1851): his axiom and the credit to Clausius",
        he: "קלווין, על התאוריה הדינמית של החום (1851): האקסיומה שלו וההכרה בקלאוזיוס",
      },
      publisher: "Kelvin Library, zapatopi.net",
    },
    {
      url: "https://zapatopi.net/kelvin/papers/on_a_universal_tendency.html",
      label: {
        en: "Kelvin, On a Universal Tendency in Nature to the Dissipation of Mechanical Energy (1852)",
        he: "קלווין, על נטייה כללית בטבע לפיזור של אנרגיה מכנית (1852)",
      },
      publisher: "Kelvin Library, zapatopi.net",
    },
    {
      url: "https://en.wikipedia.org/wiki/Reflections_on_the_Motive_Power_of_Fire",
      label: { en: "Carnot's book and how it was received", he: "הספר של קרנו ואיך התקבל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Second_law_of_thermodynamics",
      label: {
        en: "The second law, its wordings and their history",
        he: "החוק השני, הניסוחים שלו ותולדותיהם",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Rudolf_Clausius",
      label: {
        en: "Clausius, the papers of 1850 to 1865 and the word entropy",
        he: "קלאוזיוס, המאמרים מ־1850 עד 1865 והמילה אנטרופיה",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://plato.stanford.edu/entries/statphys-Boltzmann/",
      label: {
        en: "Boltzmann, Loschmidt and the turn to probability",
        he: "בולצמן, לושמידט והמעבר להסתברות",
      },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikipedia.org/wiki/Endoreversible_thermodynamics",
      label: {
        en: "Temperatures and efficiencies of West Thurrock, CANDU and Larderello",
        he: "הטמפרטורות והנצילויות של וסט ת׳ורוק, ⁦CANDU⁩ ולרדרלו",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/West_Thurrock_Power_Station",
      label: { en: "West Thurrock power station", he: "תחנת הכוח וסט ת׳ורוק" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Combined_cycle_power_plant",
      label: {
        en: "Power stations with two turbines, and the Bouchain record",
        he: "תחנות כוח עם שתי טורבינות, והשיא של בושן",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ocean_thermal_energy_conversion",
      label: { en: "Power from warm and cold sea water", he: "חשמל ממי ים חמים וקרים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.iea.org/reports/the-future-of-heat-pumps/how-a-heat-pump-works",
      label: {
        en: "How a heat pump works, with typical performance",
        he: "איך עובדת משאבת חום, עם ביצועים אופייניים",
      },
      publisher: "International Energy Agency",
    },
    {
      url: "https://arxiv.org/pdf/0903.4603",
      label: {
        en: "Bunn, Evolution and the second law of thermodynamics (2009)",
        he: "באן, האבולוציה והחוק השני של התרמודינמיקה (2009)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://www.astronomy.com/science/entropy-redux/",
      label: {
        en: "Sunlight in, infrared out, and the entropy of life",
        he: "אור שמש נכנס, תת־אדום יוצא, והאנטרופיה של החיים",
      },
      publisher: "Astronomy",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sun",
      label: { en: "The temperature of the Sun's surface", he: "הטמפרטורה של פני השמש" },
      publisher: "Wikipedia",
    },
    {
      url: "https://digitalcollections.anu.edu.au/handle/10440/854",
      label: {
        en: "Wang, Sevick, Mittag, Searles and Evans: entropy falling for a bead in a laser trap (2002), abstract",
        he: "וואנג, סביק, מיטאג, סרלס ואוונס: אנטרופיה יורדת אצל חרוז במלכודת לייזר (2002), תקציר",
      },
      publisher: "Australian National University",
    },
    {
      url: "https://physicsworld.com/a/small-systems-defy-second-law/",
      label: { en: "The bead experiment, described", he: "ניסוי החרוז, תיאור" },
      publisher: "Physics World",
    },
    {
      url: "https://arxiv.org/pdf/cond-mat/0208154",
      label: {
        en: "Tasaki, Terasaki and Monnai: why this is no violation (2002)",
        he: "טאסאקי, טרסאקי ומונאי: למה זו לא הפרה (2002)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Maxwell%27s_demon",
      label: {
        en: "Maxwell's demon, from the letter of 1867 to the debate today",
        he: "השד של מקסוול, מהמכתב מ־1867 ועד הוויכוח היום",
      },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Landauer%27s_principle",
      label: { en: "Landauer's principle and its tests", he: "עקרון לנדאואר והבדיקות שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://plato.stanford.edu/entries/time-thermo/",
      label: { en: "The second law and the direction of time", he: "החוק השני וכיוון הזמן" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://en.wikipedia.org/wiki/Arrow_of_time",
      label: { en: "The arrow of time and Eddington", he: "חץ הזמן ואדינגטון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heat_death_of_the_universe",
      label: { en: "The heat death, its history and the doubts", he: "מוות חום, תולדותיו והספקות" },
      publisher: "Wikipedia",
    },
  ],
};
