import type { TermArticle } from "./types";

export const workingSubstance: TermArticle = {
  seo: {
    title: { en: "Working Substance (Working Fluid): Meaning and Examples", he: "חומר העבודה של מנוע: הסבר ודוגמאות" },
    description: { en: "The working substance is what an engine heats, cools and lets push: steam, air, a refrigerant. What it decides, and what it cannot change.", he: "חומר העבודה הוא מה שהמנוע מחמם ומקרר ונותן לו לדחוף: קיטור, אוויר, חומר קירור. מה הוא קובע, ומה הוא לא יכול לשנות." },
  },
  definition: [
    { en: "The working substance is the body inside an engine that takes in the heat, expands, pushes and is cooled again. In a steam turbine it is water and steam, in a petrol engine air and burnt gas, in a refrigerator the refrigerant. When it is a gas or a liquid, engineers call it the working fluid.", he: "חומר העבודה הוא הגוף שבתוך המנוע שקולט את החום, מתפשט, דוחף ומתקרר שוב. בטורבינת קיטור אלה מים וקיטור, במנוע בנזין אוויר וגזי שרפה, במקרר חומר הקירור. כשזה גז או נוזל, מהנדסים קוראים לו גם זורם העבודה." },
    { en: "It carries heat from the hot side to the cold side and gives off work on the way. After each cycle it is back in its first state, so it is not used up. The fuel is: it supplies the heat. In a car engine the two are mixed, in a power station they never meet.", he: "הוא נושא חום מהצד החם לצד הקר ומוציא עבודה בדרך. אחרי כל מחזור הוא חוזר למצבו הראשון, ולכן הוא אינו נצרך. הדלק כן נצרך: הוא מספק את החום. במנוע של מכונית השניים מעורבבים, ובתחנת כוח הם לא נפגשים אף פעם." },
    {
      scene: "ThreeFillingsScene",
      caption: { en: "One cylinder with three fillings: the same efficiency every time. Helium, air and water go round a Carnot cycle between the same two temperatures. The loops look quite different, and water gives sixteen times the work of a gas. The share of the heat that becomes work is equal for all three.", he: "גליל אחד ושלושה מילויים: אותה נצילות בכל פעם. הליום, אוויר ומים עוברים מחזור קרנו בין אותן שתי טמפרטורות. הלולאות נראות שונות מאוד, ומים נותנים פי שישה־עשר עבודה מגז. החלק מהחום שנעשה עבודה שווה בשלושתם." },
    },
    { en: "The choice decides how large and how strong an engine has to be. It does not decide how efficient the engine could be at best. That surprising fact is [[term:carnots-theorem|Carnot's theorem]].", he: "הבחירה קובעת כמה גדול וכמה חזק המנוע צריך להיות. היא אינה קובעת כמה גבוהה יכולה להיות הנצילות שלו לכל היותר. העובדה המפתיעה הזאת היא [[term:carnots-theorem|משפט קרנו]]." },
  ],
  sections: [
    {
      title: { en: "What the filling decides", he: "מה המילוי קובע" },
      blocks: [
        { en: "In the figure a cylinder of one litre works between 450 K and 373 K. Filled with air it takes in 85 J in each lap and gives 14.5 J of work. Filled with water it takes in 1382 J and gives 236 J. For the same power, the cylinder with air would have to be sixteen times as large, or run sixteen times as fast.", he: "באיור גליל של ליטר אחד עובד בין ⁦450 K⁩ ל־⁦373 K⁩. כשהוא מלא באוויר הוא קולט ⁦85 J⁩ בכל סיבוב ונותן ⁦14.5 J⁩ של עבודה. כשהוא מלא במים הוא קולט ⁦1382 J⁩ ונותן ⁦236 J⁩. כדי לתת אותו הספק, הגליל עם האוויר היה צריך להיות גדול פי שישה־עשר, או לרוץ מהר פי שישה־עשר." },
        { en: "The reason is boiling. A gas on the hot leg takes in only as much heat as it gives out again by pushing. Water also needs energy to pull its molecules apart, the [[term:latent-heat-of-vaporisation|latent heat]], and it brings all of it along to the next steps.", he: "הסיבה היא הרתיחה. גז בקטע החם קולט רק את כמות החום שהוא מוציא שוב כשהוא דוחף. מים צריכים גם אנרגיה כדי להפריד את המולקולות שלהם זו מזו, [[term:latent-heat-of-vaporisation|החום הכמוס]], ואת כולה הם מביאים איתם לשלבים הבאים." },
        {
          scene: "VaporisationHeatScene",
          caption: { en: "The heat that water takes in when it boils, at each temperature. At 100 °C it is about 2260 kJ for each kilogram. The curve falls as the temperature rises and reaches zero at the critical point, where boiling ends.", he: "החום שמים קולטים כשהם רותחים, בכל טמפרטורה. ב־⁦100 °C⁩ הוא בערך ⁦2260 kJ⁩ לכל קילוגרם. העקומה יורדת כשהטמפרטורה עולה, ומגיעה לאפס בנקודה הקריטית, שבה הרתיחה נגמרת." },
        },
        { en: "Water has its price. Its boiling pressure climbs steeply with temperature: 1 bar at 373 K, 2.5 bar at 400 K, 9.3 bar at 450 K. Carnot called this excessive tension the principal defect of steam. A gas has no such rule, and its pressure can be chosen.", he: "למים יש מחיר. לחץ הרתיחה שלהם עולה בתלילות עם הטמפרטורה: ⁦1 bar⁩ ב־⁦373 K⁩, ⁦2.5 bar⁩ ב־⁦400 K⁩, ⁦9.3 bar⁩ ב־⁦450 K⁩. קרנו ראה בלחץ המופרז הזה את הפגם העיקרי של הקיטור. לגז אין כלל כזה, ואת הלחץ שלו אפשר לבחור." },
      ],
    },
    {
      title: { en: "Why it does not change the best efficiency", he: "למה הוא אינו משנה את הנצילות הטובה ביותר" },
      blocks: [
        { en: "Suppose steam could do better than air between the same two temperatures. Then a steam engine could drive an air engine backwards, and the pair would carry heat from cold to hot with nothing else changed. That does not happen in nature. So all perfect engines between two given temperatures have the same efficiency, $1 - T_c/T_h$, whatever is in them. Our page on [[/thermodynamics/heat-engines-and-carnot|heat engines and Carnot]] goes through the proof.", he: "נניח שקיטור היה מצליח יותר מאוויר בין אותן שתי טמפרטורות. אז מנוע קיטור היה יכול להניע מנוע אוויר לאחור, והזוג היה מעביר חום מקר לחם בלי ששום דבר אחר ישתנה. זה לא קורה בטבע. לכן לכל המנועים המושלמים בין שתי טמפרטורות נתונות יש אותה נצילות, $1 - T_c/T_h$, ולא משנה מה יש בתוכם. העמוד שלנו על [[/thermodynamics/heat-engines-and-carnot|מנועי חום וקרנו]] עובר על ההוכחה." },
        { en: "Around 1820 this was good news and bad news. People hoped that the vapour of alcohol would beat steam, because it pushes harder at the same temperature. Carnot answered that the advantage in motive power was “imaginary”.", he: "בסביבות 1820 אלה היו חדשות טובות וגם רעות. אנשים קיוו שאדי אלכוהול ינצחו את הקיטור, כי הם לוחצים חזק יותר באותה טמפרטורה. קרנו ענה שהיתרון בכוח המניע הוא ״דמיוני״." },
      ],
    },
    {
      title: { en: "How engineers choose", he: "איך מהנדסים בוחרים" },
      blocks: [
        { en: "In practice the filling still matters for efficiency, in an indirect way. It decides how hot the engine can be run, how much is lost to friction and how fast heat gets in and out. What is wanted is a high working temperature without a high pressure, plenty of heat for each litre, and a substance that is cheap, safe and does not attack the metal.", he: "במעשה המילוי בכל זאת משפיע על הנצילות, בדרך עקיפה. הוא קובע כמה חם יכול המנוע לפעול, כמה הולך לאיבוד בחיכוך וכמה מהר חום נכנס ויוצא. מה שרוצים הוא טמפרטורת עבודה גבוהה בלי לחץ גבוה, הרבה חום לכל ליטר, וחומר זול ובטוח שאינו פוגע במתכת." },
        { en: "No substance has it all. Steam is cheap and takes up much heat, but its pressure is hard to contain. Burnt gas can be far hotter than steam, since the fire is inside it. Helium and hydrogen let heat in quickly and are used in Stirling engines. Where the source is only warm, as in many geothermal wells, a liquid that boils more easily than water does better, such as a hydrocarbon or a refrigerant.", he: "אין חומר שיש לו הכול. קיטור הוא זול וקולט הרבה חום, אבל קשה לעמוד בלחץ שלו. גזי שרפה יכולים להיות חמים בהרבה מקיטור, כי האש נמצאת בתוכם. הליום ומימן מכניסים חום במהירות, ומשתמשים בהם במנועי סטירלינג. כשהמקור רק פושר, כמו בבארות גאותרמיות רבות, עדיף נוזל שרותח בקלות רבה יותר ממים, למשל פחמימן או חומר קירור." },
        { en: "Two substances can share the work. Carnot already proposed to use hot air first and then let it heat a steam boiler. Today's most efficient power stations [[/thermodynamics/engine-cycles|do this]], with a gas turbine in front of a steam turbine. The first part takes in heat at a temperature steam could not stand, and the second gives it out at one the gas turbine could not use.", he: "שני חומרים יכולים להתחלק בעבודה. כבר קרנו הציע להשתמש קודם באוויר חם, ואחר כך לתת לו לחמם דוד קיטור. תחנות הכוח בעלות הנצילות הגבוהה ביותר היום [[/thermodynamics/engine-cycles|עושות זאת]], עם טורבינת גז לפני טורבינת קיטור. החלק הראשון קולט חום בטמפרטורה שקיטור לא היה עומד בה, והשני פולט אותו בטמפרטורה שטורבינת הגז לא הייתה יכולה לנצל." },
      ],
    },
    {
      title: { en: "It need not be a fluid", he: "זה לא חייב להיות זורם" },
      blocks: [
        { en: "Carnot saw that any body will do whose volume or form changes with heat. He considered a solid metal bar that is heated and cooled in turn, and found it unsuitable, because a solid hardly changes its temperature when it is squeezed or stretched.", he: "קרנו ראה שמתאים כל גוף שהנפח או הצורה שלו משתנים עם החום. הוא בדק מוט מתכת מוצק שמחממים ומקררים לסירוגין, ומצא שאינו מתאים, כי הטמפרטורה של מוצק כמעט אינה משתנה כשלוחצים או מותחים אותו." },
        { en: "In a thermoelectric generator the working substance is the cloud of mobile electrons in a solid. Hot electrons spread towards the cold end and drive a current. The best efficiency for given temperatures is again Carnot's, though real devices stay far below it, at about 5 to 8 %.", he: "בגנרטור תרמואלקטרי חומר העבודה הוא ענן האלקטרונים הניידים במוצק. אלקטרונים חמים מתפשטים אל הקצה הקר ומניעים זרם. הנצילות הטובה ביותר לטמפרטורות נתונות היא שוב זו של קרנו, אבל התקנים אמיתיים נשארים הרחק מתחתיה, בערך ב־5 עד ⁦8 %⁩." },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q_h = nRT_h \\ln\\frac{V_2}{V_1}",
      text: { en: "Heat an ideal gas takes in while it expands at the temperature of the hot side. It all leaves as work on that leg.", he: "החום שגז אידאלי קולט כשהוא מתפשט בטמפרטורה של הצד החם. כולו יוצא כעבודה באותו קטע." },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "Q_h = m\\,L_v",
      text: { en: "Heat a mass m of liquid takes in while it boils. For water at 100 °C it is about 2260 kJ per kilogram.", he: "החום שמסה m של נוזל קולטת כשהיא רותחת. במים ב־⁦100 °C⁩ הוא בערך ⁦2260 kJ⁩ לקילוגרם." },
      topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    },
    {
      tex: "\\eta_{\\text{Carnot}} = 1 - \\frac{T_c}{T_h}",
      text: { en: "Best efficiency between two temperatures. No property of the working substance appears in it.", he: "הנצילות הטובה ביותר בין שתי טמפרטורות. שום תכונה של חומר העבודה אינה מופיעה בה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
    {
      tex: "\\Delta U_{\\text{cycle}} = 0 \\;\\Longrightarrow\\; W = Q_h - Q_c",
      text: { en: "After a cycle the working substance holds the same internal energy as before, so the work comes from the heat alone.", he: "אחרי מחזור יש לחומר העבודה אותה אנרגיה פנימית כמו קודם, ולכן העבודה באה מהחום לבדו." },
      topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    },
  ],
  table: {
    title: { en: "What is inside the engine?", he: "מה יש בתוך המנוע?" },
    intro: { en: "Common working substances and the reason for the choice.", he: "חומרי עבודה נפוצים והסיבה לבחירה." },
    header: [{ en: "Machine", he: "המכונה" }, { en: "Working substance", he: "חומר העבודה" }, { en: "Why", he: "למה" }],
    rows: [
      [
        { en: "Coal or nuclear power station", he: "תחנת כוח פחמית או גרעינית" },
        { en: "water and steam", he: "מים וקיטור" },
        { en: "cheap, takes up much heat when it boils", he: "זולים, קולטים הרבה חום ברתיחה" },
      ],
      [
        { en: "Petrol and diesel engines", he: "מנועי בנזין ודיזל" },
        { en: "air and burnt gas", he: "אוויר וגזי שרפה" },
        { en: "the fire can burn inside it", he: "האש יכולה לבעור בתוכם" },
      ],
      [
        { en: "Gas turbine, jet engine", he: "טורבינת גז, מנוע סילון" },
        { en: "air and burnt gas", he: "אוויר וגזי שרפה" },
        { en: "can be used far hotter than steam", he: "אפשר להשתמש בהם כשהם חמים בהרבה מקיטור" },
      ],
      [
        { en: "Stirling engine", he: "מנוע סטירלינג" },
        { en: "helium, hydrogen or air", he: "הליום, מימן או אוויר" },
        { en: "sealed in, takes heat quickly", he: "סגור בפנים, קולט חום מהר" },
      ],
      [
        { en: "Geothermal plant with a warm source", he: "תחנה גאותרמית עם מקור פושר" },
        { en: "hydrocarbon or refrigerant", he: "פחמימן או חומר קירור" },
        { en: "boils below the boiling point of water", he: "רותח מתחת לנקודת הרתיחה של מים" },
      ],
      [
        { en: "Mercury and steam plants, from the 1920s", he: "תחנות כספית וקיטור, משנות ה־20 של המאה ה־20" },
        { en: "mercury vapour, then steam", he: "אדי כספית, ואחריהם קיטור" },
        { en: "high temperature at moderate pressure", he: "טמפרטורה גבוהה בלחץ מתון" },
      ],
      [
        { en: "Refrigerator, heat pump", he: "מקרר, משאבת חום" },
        { en: "isobutane, propane, R-134a, ammonia, CO₂", he: "איזובוטאן, פרופאן, ⁦R-134a⁩, אמוניה, ⁦CO₂⁩" },
        { en: "boils in the cold part, condenses in the warm part", he: "רותח בחלק הקר, מתעבה בחלק החם" },
      ],
      [
        { en: "Thermoelectric generator", he: "גנרטור תרמואלקטרי" },
        { en: "electrons in a semiconductor", he: "אלקטרונים במוליך למחצה" },
        { en: "no moving parts", he: "אין חלקים נעים" },
      ],
    ],
  },
  timeline: [
    {
      year: "1712",
      title: { en: "Steam, to make a vacuum", he: "קיטור, כדי ליצור ריק" },
      text: { en: "Thomas Newcomen fills a cylinder with steam and condenses it with cold water. The outside air does the pushing.", he: "תומס ניוקומן ממלא גליל בקיטור ומעבה אותו במים קרים. את הדחיפה עושה האוויר שבחוץ." },
    },
    {
      year: "1816",
      title: { en: "Air instead of steam", he: "אוויר במקום קיטור" },
      text: { en: "Robert Stirling patents an engine in which a sealed amount of air is heated and cooled in turn.", he: "רוברט סטירלינג רושם פטנט על מנוע שבו מחממים ומקררים לסירוגין כמות סגורה של אוויר." },
    },
    {
      year: "1824",
      title: { en: "The filling does not matter", he: "המילוי אינו משנה" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]]: “The motive power of heat is independent of the agents employed to realize it.” For high temperatures he prefers air to steam.", he: "[[person:sadi-carnot|סאדי קרנו]]: ״הכוח המניע של החום אינו תלוי בגורמים שמשתמשים בהם כדי להפיק אותו.״ לטמפרטורות גבוהות הוא מעדיף אוויר על קיטור." },
    },
    {
      year: "1922–1950",
      title: { en: "The liquid Carnot missed", he: "הנוזל שחסר לקרנו" },
      text: { en: "Carnot wished for a liquid that boils hotter than water, and wrote that nature provides no such body. From 1922 William Emmet and General Electric build power plants that run on mercury vapour, with steam behind it. Its poison and its price end the experiment.", he: "קרנו ייחל לנוזל שרותח בטמפרטורה גבוהה מזו של מים, וכתב שהטבע אינו מספק גוף כזה. החל ב־1922 בונים ויליאם אמט וחברת ג׳נרל אלקטריק תחנות כוח שפועלות על אדי כספית, וקיטור אחריהם. הרעל שבכספית והמחיר שלה שמים קץ לניסוי." },
    },
    {
      year: "1931",
      title: { en: "A refrigerant that is safe in the kitchen", he: "חומר קירור שבטוח במטבח" },
      text: { en: "CFC-12, found by a team under [[person:thomas-midgley|Thomas Midgley]], comes into use. It is neither poisonous nor flammable. Decades later it proves to attack the ozone layer and is banned.", he: "⁦CFC-12⁩, שמצא צוות בראשות [[person:thomas-midgley|תומס מידג׳לי]], נכנס לשימוש. הוא אינו רעיל ואינו דליק. כעבור עשרות שנים מתברר שהוא פוגע בשכבת האוזון, והוא נאסר." },
    },
    {
      year: { en: "Late 1950s", he: "סוף שנות ה־50 של המאה ה־20" },
      title: { en: "Turbines for lukewarm heat", he: "טורבינות לחום פושר" },
      text: { en: "Lucien Bronicki and Harry Tabor develop small steam plants without water: an organic liquid boils in them at low temperature.", he: "לוסיאן ברוניצקי והארי תבור מפתחים תחנות קיטור קטנות בלי מים: נוזל אורגני רותח בהן בטמפרטורה נמוכה." },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between working substance and working fluid?", he: "מה ההבדל בין חומר העבודה לזורם העבודה?" },
      answer: { en: "Usually none. Working fluid is the engineer's word for a working substance that flows, a gas or a liquid. Physics uses the wider word, because the substance may also be a solid or the electrons in one.", he: "בדרך כלל אין הבדל. זורם העבודה הוא המונח של מהנדסים לחומר עבודה שזורם, גז או נוזל. הפיזיקה משתמשת במונח הרחב יותר, כי החומר יכול להיות גם מוצק, או האלקטרונים שבתוכו." },
    },
    {
      question: { en: "Is fuel the working substance?", he: "האם הדלק הוא חומר העבודה?" },
      answer: { en: "No. The fuel supplies heat and is used up. In a petrol engine the working substance is the hot gas, mostly nitrogen from the air. The nitrogen takes no part in burning to speak of, but it is heated and pushes.", he: "לא. הדלק מספק חום ונצרך. במנוע בנזין חומר העבודה הוא הגז החם, ורובו חנקן מהאוויר. החנקן כמעט אינו משתתף בבעירה, אבל הוא מתחמם ודוחף." },
    },
    {
      question: { en: "Why is water used in power stations?", he: "למה משתמשים במים בתחנות כוח?" },
      answer: { en: "It is cheap, plentiful and harmless, and it takes up much heat when it boils. As a liquid it also needs very little work to be pumped back to high pressure.", he: "הם זולים, מצויים בשפע ואינם מזיקים, והם קולטים הרבה חום כשהם רותחים. כנוזל הם גם צריכים מעט מאוד עבודה כדי שהמשאבה תחזיר אותם ללחץ גבוה." },
    },
    {
      question: { en: "Does a better working fluid make an engine more efficient?", he: "האם זורם עבודה טוב יותר מעלה את הנצילות של מנוע?" },
      answer: { en: "It can bring a real engine closer to its limit, or allow a higher temperature, which raises the limit. It cannot lift an engine above the limit set by its two temperatures.", he: "הוא יכול לקרב מנוע אמיתי לגבול שלו, או לאפשר טמפרטורה גבוהה יותר, וזו מעלה את הגבול. הוא לא יכול להעלות מנוע מעל הגבול שקובעות שתי הטמפרטורות שלו." },
    },
    {
      question: { en: "Which filling gives the most work?", he: "איזה מילוי נותן הכי הרבה עבודה?" },
      answer: { en: "For a cylinder of a given size, one that takes in much heat in each lap: a dense gas under high pressure, or a liquid that boils. That is why gas-filled engines are run at high pressure.", he: "בגליל בגודל נתון, מילוי שקולט הרבה חום בכל סיבוב: גז צפוף בלחץ גבוה, או נוזל שרותח. לכן מנועים שמלאים בגז פועלים בלחץ גבוה." },
    },
  ],
  related: [
    "heat-engine",
    "carnots-theorem",
    "carnot-cycle",
    "latent-heat-of-vaporisation",
    "efficiency",
    "rankine-cycle",
    "refrigerator",
    "vapour-pressure",
  ],
  links: [
    {
      url: "https://www.gutenberg.org/cache/epub/78610/pg78610.txt",
      label: { en: "Carnot, Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Working_fluid",
      label: { en: "Working fluid", he: "זורם העבודה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mercury_vapour_turbine",
      label: { en: "Mercury vapour turbines", he: "טורבינות של אדי כספית" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Organic_Rankine_cycle",
      label: { en: "The organic Rankine cycle", he: "מחזור רנקין האורגני" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Stirling_engine",
      label: { en: "The Stirling engine and its gases", he: "מנוע סטירלינג והגזים שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Refrigerant",
      label: { en: "Refrigerants and their history", he: "חומרי קירור ותולדותיהם" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermoelectric_generator",
      label: { en: "Thermoelectric generators", he: "גנרטורים תרמואלקטריים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Newcomen_atmospheric_engine",
      label: { en: "Newcomen's engine", he: "המנוע של ניוקומן" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Combined-cycle_power_plant",
      label: { en: "Combined-cycle plants", he: "תחנות במחזור משולב" },
      publisher: "Wikipedia",
    },
    {
      url: "https://iapws.org/technical-guidance/release/Supp-sat",
      label: { en: "Properties of water and steam at saturation", he: "תכונות של מים וקיטור ברוויה" },
      publisher: "IAPWS",
    },
  ],
};
