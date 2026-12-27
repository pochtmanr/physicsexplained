import type { TermArticle } from "./types";

export const heatReservoir: TermArticle = {
  seo: {
    title: { en: "Heat Reservoir: Meaning, Examples and Entropy", he: "מאגר חום: הסבר, דוגמאות ואנטרופיה" },
    description: { en: "A heat reservoir is a body so large that it gives or takes heat and keeps its temperature. See how large is large enough, with numbers and examples.", he: "מאגר חום הוא גוף גדול כל כך שהוא נותן או קולט חום ושומר על הטמפרטורה שלו. ראו כמה גדול זה מספיק גדול, עם מספרים ודוגמאות." },
  },
  definition: [
    { en: "A heat reservoir is a body so large that it can give or take heat without its own temperature changing. The sea is one for a ship's engine, and the air of a room is one for a cup of tea. It is also called a thermal reservoir or a heat bath.", he: "מאגר חום הוא גוף גדול כל כך שהוא יכול לתת או לקלוט חום בלי שהטמפרטורה שלו תשתנה. הים הוא מאגר למנוע של אונייה, והאוויר בחדר הוא מאגר לכוס תה. קוראים לו גם מאגר תרמי או אמבט חום." },
    { en: "No body is a perfect reservoir. What matters is its [[term:specific-heat-capacity|heat capacity]] next to the heat that passes. A bucket of water is a reservoir for a warm coin and no reservoir at all for a red-hot anvil.", he: "שום גוף אינו מאגר מושלם. מה שקובע הוא [[term:specific-heat-capacity|קיבול החום]] שלו לעומת החום שעובר. דלי מים הוא מאגר למטבע חמים, ובכלל לא מאגר לסדן מלובן." },
    {
      scene: "ReservoirSizeScene",
      caption: { en: "A gas expands and draws heat from a copper block of any size. With 10 g of copper both cool by more than 100 K. With 100 kg the temperature stays within a tenth of a kelvin, and the block is a reservoir for this job.", he: "גז מתפשט ושואב חום מגוש נחושת בגודל שתבחרו. עם ⁦10 g⁩ של נחושת שניהם מתקררים ביותר מ־⁦100 K⁩. עם ⁦100 kg⁩ הטמפרטורה זזה בפחות מעשירית הקלווין, והגוש הוא מאגר למשימה הזאת." },
    },
    { en: "In physics the word stands for the ideal case, a temperature that nothing you do can move. It makes problems simple: one number, $T$, says all that has to be known about the surroundings.", he: "בפיזיקה המילה מציינת את המקרה האידאלי, טמפרטורה ששום דבר שתעשו לא יזיז. זה מפשט בעיות: מספר אחד, $T$, אומר את כל מה שצריך לדעת על הסביבה." },
  ],
  sections: [
    {
      title: { en: "How large is large enough?", he: "כמה גדול זה מספיק גדול?" },
      blocks: [
        { en: "The change is the heat divided by the heat capacity, $\\Delta T = Q/C$. In the figure one mole of gas expands from 10 to 25 litres. A kilogram of copper has a heat capacity of 385 J/K, gives the gas about 2200 J and cools by 5.7 K. A hundred times as much copper cools by 0.06 K.", he: "השינוי הוא החום חלקי קיבול החום, $\\Delta T = Q/C$. באיור מול אחד של גז מתפשט מ־10 ל־25 ליטר. לקילוגרם נחושת יש קיבול חום של ⁦385 J/K⁩; הוא נותן לגז בערך ⁦2200 J⁩ ומתקרר ב־⁦5.7 K⁩. כמות נחושת גדולה פי מאה מתקררת ב־⁦0.06 K⁩." },
        { en: "Follow the path on the diagram as the block grows. With no block at all the gas follows the steep curve of an [[term:adiabatic-process|adiabatic process]]. With a block of unlimited size it follows the flatter curve of an [[term:isothermal-process|isothermal process]]. Every real expansion in contact with a real body lies between the two.", he: "עקבו אחרי המסלול בדיאגרמה כשהגוש גדל. בלי גוש בכלל הגז הולך לאורך העקומה התלולה של [[term:adiabatic-process|תהליך אדיאבטי]]. עם גוש בגודל בלתי מוגבל הוא הולך לאורך העקומה המתונה יותר של [[term:isothermal-process|תהליך איזותרמי]]. כל התפשטות אמיתית במגע עם גוף אמיתי נמצאת בין השתיים." },
        { en: "Size is not the only condition. The heat must also reach the gas in time, so the contact has to be good and the change slow. Water in a large tank should be stirred, or the layer next to the vessel warms while the rest knows nothing of it.", he: "גודל אינו התנאי היחיד. החום צריך גם להגיע לגז בזמן, ולכן המגע צריך להיות טוב והשינוי איטי. מים במכל גדול צריך לבחוש, אחרת השכבה שליד הכלי מתחממת והשאר אינם יודעים על כך דבר." },
      ],
    },
    {
      title: { en: "A reservoir that melts", he: "מאגר שנמס" },
      blocks: [
        { en: "A small body can hold its temperature as firmly as a large one if it is changing its [[term:phase|phase]]. A mixture of ice and water at normal pressure stays at 0 °C while heat comes in, because the heat melts ice instead of warming anything. Each gram that melts takes up 334 J, its [[term:latent-heat|latent heat]].", he: "גוף קטן יכול לשמור על הטמפרטורה שלו באותה יציבות כמו גוף גדול, אם הוא משנה [[term:phase|פאזה]]. תערובת של קרח ומים בלחץ רגיל נשארת ב־⁦0 °C⁩ בזמן שחום נכנס, כי החום ממיס קרח ואינו מחמם דבר. כל גרם שנמס קולט ⁦334 J⁩, [[term:latent-heat|החום הכמוס]] שלו." },
        { en: "This is why an ice bath was one of the first fixed points of the [[term:thermometer|thermometer]], and why a glass of iced water stays cold until the last piece is gone. The same trick works at other temperatures with other substances, boiling nitrogen at −196 °C among them.", he: "לכן אמבט קרח היה אחת הנקודות הקבועות הראשונות של [[term:thermometer|מד־החום]], ולכן כוס מי קרח נשארת קרה עד שהחתיכה האחרונה נעלמת. אותו תעלול עובד בטמפרטורות אחרות עם חומרים אחרים, ובהם חנקן רותח ב־⁦−196 °C⁩." },
      ],
    },
    {
      title: { en: "Hot and cold reservoirs", he: "מאגר חם ומאגר קר" },
      blocks: [
        { en: "A [[term:heat-engine|heat engine]] needs two reservoirs. It takes heat from the hot one, turns part of it into work and passes the rest to the cold one. In a power station the hot side is the furnace or the reactor and the cold side a river, the sea or the air. A refrigerator uses the same pair the other way round.", he: "[[term:heat-engine|מנוע חום]] צריך שני מאגרים. הוא קולט חום מהחם, הופך חלק ממנו לעבודה ומעביר את השאר לקר. בתחנת כוח הצד החם הוא התנור או הכור, והצד הקר הוא נהר, הים או האוויר. מקרר משתמש באותו זוג בכיוון ההפוך." },
        {
          scene: "HeatEngineLimitScene",
          caption: { en: "The work an engine can give between a hot and a cold reservoir. The hot side loses entropy and the cold side gains it. Ask for too large a share of work and the total would fall, which rules the engine out.", he: "העבודה שמנוע יכול לתת בין מאגר חם למאגר קר. הצד החם מאבד אנטרופיה והקר מקבל. בקשו חלק גדול מדי כעבודה, והסכום היה יורד, ולכן מנוע כזה אינו אפשרי." },
        },
        { en: "With a single reservoir there is no engine. The sea holds a vast amount of [[term:internal-energy|internal energy]], but a ship cannot run on it by cooling the water and doing nothing else. That is the [[term:kelvin-planck-statement|Kelvin–Planck statement]] of the second law. The two temperatures also set the limit on the share of heat that becomes work, which our page on [[/thermodynamics/heat-engines-and-carnot|heat engines and Carnot]] derives.", he: "עם מאגר יחיד אין מנוע. בים יש כמות עצומה של [[term:internal-energy|אנרגיה פנימית]], אבל אונייה אינה יכולה לנוע בכך שתקרר את המים ולא תעשה שום דבר אחר. זה [[term:kelvin-planck-statement|ניסוח קלווין–פלאנק]] של החוק השני. שתי הטמפרטורות גם קובעות את הגבול לחלק מהחום שנעשה עבודה, והעמוד שלנו על [[/thermodynamics/heat-engines-and-carnot|מנועי חום וקרנו]] גוזר אותו." },
      ],
    },
    {
      title: { en: "The entropy of a reservoir", he: "האנטרופיה של מאגר" },
      blocks: [
        { en: "A reservoir makes [[term:entropy|entropy]] easy to count. Because its temperature does not change, a reservoir that takes in heat $Q$ gains exactly $Q/T$, however fast or slowly the heat arrives. 1000 J taken in at 300 K is 3.33 J/K. The same heat given up at 600 K is a loss of only 1.67 J/K, so letting it flow straight from the one to the other makes 1.67 J/K.", he: "בעזרת מאגר קל לחשב [[term:entropy|אנטרופיה]]. הטמפרטורה שלו אינה משתנה, ולכן מאגר שקולט חום $Q$ מקבל בדיוק $Q/T$, בין שהחום מגיע מהר ובין שלאט. ⁦1000 J⁩ שנקלטים ב־⁦300 K⁩ הם ⁦3.33 J/K⁩. אותו חום שנמסר ב־⁦600 K⁩ הוא הפסד של ⁦1.67 J/K⁩ בלבד, ולכן אם נותנים לו לזרום ישר מהאחד לאחר נוצרים ⁦1.67 J/K⁩." },
        { en: "In statistical physics the reservoir has a second task. A small system that can trade energy with a reservoir does not have one fixed energy. It may be found in any of its states, each with a probability given by the [[term:boltzmann-factor|Boltzmann factor]], and the only thing about the reservoir that enters is its temperature.", he: "בפיזיקה סטטיסטית יש למאגר תפקיד נוסף. למערכת קטנה שיכולה להחליף אנרגיה עם מאגר אין אנרגיה קבועה אחת. אפשר למצוא אותה בכל אחד מהמצבים שלה, כל אחד בהסתברות שנותן [[term:boltzmann-factor|גורם בולצמן]], והדבר היחיד מהמאגר שנכנס לחישוב הוא הטמפרטורה שלו." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta T = \\frac{Q}{C} \\to 0 \\quad \\text{as} \\quad C \\to \\infty",
      text: { en: "What makes a reservoir. The larger the heat capacity C, the smaller the change of temperature for the same heat Q.", he: "מה הופך גוף למאגר. ככל שקיבול החום C גדול יותר, שינוי הטמפרטורה קטן יותר עבור אותו חום Q." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "\\Delta S = \\frac{Q}{T}",
      text: { en: "Entropy gained by a reservoir at temperature T that takes in heat Q. If it gives heat, Q is negative and its entropy falls.", he: "האנטרופיה שמקבל מאגר בטמפרטורה T שקולט חום Q. אם הוא מוסר חום, Q שלילי והאנטרופיה שלו יורדת." },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
    {
      tex: "Q = W = nRT\\ln\\frac{V_2}{V_1}",
      text: { en: "Heat an ideal gas takes from a reservoir in a slow isothermal expansion. All of it leaves again as work.", he: "החום שגז אידאלי קולט ממאגר בהתפשטות איזותרמית איטית. כולו יוצא שוב כעבודה." },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "\\eta_{\\max} = 1 - \\frac{T_c}{T_h}",
      text: { en: "The largest share of heat that an engine between two reservoirs can turn into work. Between 600 K and 300 K it is 50 %.", he: "החלק הגדול ביותר מהחום שמנוע בין שני מאגרים יכול להפוך לעבודה. בין ⁦600 K⁩ ל־⁦300 K⁩ הוא ⁦50 %⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    },
  ],
  table: {
    title: { en: "What counts as a reservoir?", he: "מה נחשב מאגר?" },
    intro: { en: "Each body gives up 2286 J, the heat one mole of gas at 300 K needs to grow from 10 to 25 litres at constant temperature. The sizes are typical round values.", he: "כל גוף מוסר ⁦2286 J⁩, החום שמול אחד של גז ב־⁦300 K⁩ צריך כדי לגדול מ־10 ל־25 ליטר בטמפרטורה קבועה. הגדלים הם ערכים אופייניים מעוגלים." },
    header: [{ en: "Body", he: "גוף" }, { en: "How far it cools", he: "בכמה הוא מתקרר" }],
    rows: [
      [
        { en: "Cup of water, 250 g", he: "כוס מים, ⁦250 g⁩" },
        { en: "2.2 K", he: "⁦2.2 K⁩" },
      ],
      [
        { en: "Bucket of water, 10 L", he: "דלי מים, ⁦10 L⁩" },
        { en: "0.055 K", he: "⁦0.055 K⁩" },
      ],
      [
        { en: "Air of a room, 60 kg", he: "האוויר בחדר, ⁦60 kg⁩" },
        { en: "0.038 K", he: "⁦0.038 K⁩" },
      ],
      [
        { en: "Bathtub, 150 L", he: "אמבטיה, ⁦150 L⁩" },
        { en: "0.0036 K", he: "⁦0.0036 K⁩" },
      ],
      [
        { en: "Large swimming pool, 2500 m³", he: "בריכת שחייה גדולה, ⁦2500 m³⁩" },
        { en: "0.2 millionths of a kelvin", he: "0.2 מיליוניות הקלווין" },
      ],
      [
        { en: "The ocean, 1.4 × 10²¹ kg", he: "האוקיינוס, ⁦1.4 × 10²¹ kg⁩" },
        { en: "4 × 10⁻²² K", he: "⁦4 × 10⁻²² K⁩" },
      ],
      [
        { en: "Water with ice in it, at 0 °C", he: "מים עם קרח בתוכם, ב־⁦0 °C⁩" },
        { en: "not at all: 6.8 g more ice forms", he: "בכלל לא: נוצרים עוד ⁦6.8 g⁩ של קרח" },
      ],
    ],
  },
  timeline: [
    {
      year: "1761",
      title: { en: "Heat without warming", he: "חום בלי התחממות" },
      text: { en: "[[person:joseph-black|Joseph Black]] finds that ice at its melting point takes in heat without getting warmer. A melting mixture keeps its temperature, whatever heat reaches it.", he: "[[person:joseph-black|ג׳וזף בלק]] מגלה שקרח בנקודת ההתכה שלו קולט חום בלי להתחמם. תערובת נמסה שומרת על הטמפרטורה שלה, כל חום שלא יגיע אליה." },
    },
    {
      year: "1824",
      title: { en: "Two unlimited reservoirs", he: "שני מאגרים בלתי מוגבלים" },
      text: { en: "[[person:sadi-carnot|Sadi Carnot]] imagines two bodies that can give or take heat without a change of temperature. They have, he writes, the functions of “two unlimited reservoirs of caloric”. He calls them the furnace and the refrigerator.", he: "[[person:sadi-carnot|סאדי קרנו]] מדמיין שני גופים שיכולים לתת או לקלוט חום בלי שינוי בטמפרטורה. הם ממלאים, הוא כותב, תפקיד של ״שני מאגרים בלתי מוגבלים של קלוריק״. הוא קורא להם התנור והמקרר." },
    },
    {
      year: "1852",
      title: { en: "No work from the coldest body", he: "אין עבודה מהגוף הקר ביותר" },
      text: { en: "William Thomson, later [[person:lord-kelvin|Lord Kelvin]], repeats his axiom that no lifeless machine can get work by cooling matter below the temperature of the coldest of its surroundings. One reservoir is not enough.", he: "ויליאם תומסון, לימים [[person:lord-kelvin|לורד קלווין]], חוזר על האקסיומה שלו: שום מכונה דוממת אינה יכולה להפיק עבודה מקירור של חומר אל מתחת לטמפרטורה של הגוף הקר ביותר שסביבו. מאגר אחד אינו מספיק." },
    },
    {
      year: "1854",
      title: { en: "Temperature from reservoirs", he: "טמפרטורה מתוך מאגרים" },
      text: { en: "Thomson fixes the absolute scale so that a perfect engine exchanges heat with its two reservoirs in proportion to their temperatures. The scale does not depend on any substance.", he: "תומסון קובע את הסולם המוחלט כך שמנוע מושלם מחליף חום עם שני המאגרים שלו ביחס ישר לטמפרטורות שלהם. הסולם אינו תלוי בשום חומר." },
    },
    {
      year: "1902",
      title: { en: "The bath of statistical physics", he: "האמבט של הפיזיקה הסטטיסטית" },
      text: { en: "[[person:josiah-willard-gibbs|Josiah Willard Gibbs]] develops the canonical ensemble, the description of a system in balance with a heat bath. [[person:ludwig-boltzmann|Boltzmann]] had described it in 1884 in a paper that few noticed.", he: "[[person:josiah-willard-gibbs|ג׳וסיה וילארד גיבס]] מפתח את הצבר הקנוני, התיאור של מערכת בשיווי משקל עם אמבט חום. [[person:ludwig-boltzmann|בולצמן]] תיאר אותו כבר ב־1884, במאמר שמעטים שמו לב אליו." },
    },
  ],
  questions: [
    {
      question: { en: "What is a heat reservoir in simple terms?", he: "מהו מאגר חום במילים פשוטות?" },
      answer: { en: "Something so big that heating or cooling it makes no difference you could notice. Pour a kettle of hot water into the sea, and the sea is as warm as before.", he: "משהו גדול כל כך שחימום או קירור שלו אינם יוצרים הבדל שאפשר להבחין בו. שפכו קומקום של מים חמים לים, והים חם בדיוק כמו קודם." },
    },
    {
      question: { en: "What are examples of heat reservoirs?", he: "מהן דוגמאות למאגרי חום?" },
      answer: { en: "The ocean, a large lake or river, the atmosphere and the ground are the usual ones. In a laboratory it is a stirred water bath, or a mixture of ice and water. In a power station a furnace that is kept burning plays the part of the hot reservoir.", he: "הדוגמאות הרגילות הן האוקיינוס, אגם או נהר גדולים, האטמוספרה והקרקע. במעבדה זה אמבט מים שבוחשים אותו, או תערובת של קרח ומים. בתחנת כוח תנור שממשיכים להבעיר ממלא את תפקיד המאגר החם." },
    },
    {
      question: { en: "What is the difference between a heat source and a heat sink?", he: "מה ההבדל בין מקור חום למבלע חום?" },
      answer: { en: "Both are reservoirs. The source is the one that gives heat, the sink the one that takes it. For an engine the hot reservoir is the source and the cold one the sink.", he: "שניהם מאגרים. המקור הוא זה שנותן חום, והמבלע הוא זה שקולט אותו. עבור מנוע, המאגר החם הוא המקור והמאגר הקר הוא המבלע." },
    },
    {
      question: { en: "Does the entropy of a heat reservoir change?", he: "האם האנטרופיה של מאגר חום משתנה?" },
      answer: { en: "Yes, although its temperature does not. It changes by $Q/T$, where $Q$ is the heat it takes in. It is the ratio that counts: an endless body with an unmeasurable change of temperature still gains a definite entropy.", he: "כן, אף שהטמפרטורה שלו אינה משתנה. היא משתנה ב־$Q/T$, כאשר $Q$ הוא החום שהוא קולט. היחס הוא שקובע: גם גוף אינסופי, ששינוי הטמפרטורה שלו אינו מדיד, מקבל אנטרופיה בכמות מוגדרת." },
    },
    {
      question: { en: "Can a river really be treated as a reservoir?", he: "האם באמת אפשר להתייחס לנהר כאל מאגר?" },
      answer: { en: "For the engine, yes; for the fish, not always. A station that puts 1500 MW of heat into a river carrying 500 cubic metres a second warms it by about 0.7 K. That hardly changes the efficiency, but in a small river the same heat would do harm.", he: "מבחינת המנוע כן; מבחינת הדגים לא תמיד. תחנה שמזרימה ⁦1500 MW⁩ של חום לנהר שעוברים בו 500 מטרים מעוקבים בשנייה מחממת אותו בכ־⁦0.7 K⁩. הנצילות כמעט אינה משתנה מכך, אבל בנהר קטן אותו חום היה גורם נזק." },
    },
  ],
  related: [
    "isothermal-process",
    "heat-engine",
    "heat",
    "specific-heat-capacity",
    "carnot-cycle",
    "entropy",
    "thermal-equilibrium",
    "boltzmann-factor",
  ],
  links: [
    {
      url: "https://www.gutenberg.org/cache/epub/78610/pg78610.txt",
      label: { en: "Carnot, Reflections on the Motive Power of Heat, in English", he: "קרנו, הרהורים על הכוח המניע של החום, באנגלית" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes",
      label: { en: "Isothermal processes and the heat bath", he: "תהליכים איזותרמיים ואמבט החום" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Thermal_reservoir",
      label: { en: "Thermal reservoir", he: "מאגר תרמי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/cond-mat/0005327",
      label: { en: "Uffink on Kelvin and Clausius: heat exchanged with reservoirs", he: "אופינק על קלווין וקלאוזיוס: חום שמחליפים עם מאגרים" },
      publisher: "arXiv",
    },
    {
      url: "https://informationphilosopher.com/solutions/scientists/thomson/universal_tendency.html",
      label: { en: "Thomson's paper of 1852 with his axiom", he: "המאמר של תומסון מ־1852 עם האקסיומה שלו" },
      publisher: "Information Philosopher",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joseph_Black",
      label: { en: "Joseph Black and latent heat", he: "ג׳וזף בלק והחום הכמוס" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Canonical_ensemble",
      label: { en: "The canonical ensemble: a system and its heat bath", he: "הצבר הקנוני: מערכת ואמבט החום שלה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://hypertextbook.com/facts/1998/AvijeetDut.shtml",
      label: { en: "Mass of the oceans", he: "המסה של האוקיינוסים" },
      publisher: "The Physics Factbook",
    },
  ],
};
