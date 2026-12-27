import type { TermArticle } from "./types";

const BOLTZMANN = { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" } as const;

export const extensiveQuantity: TermArticle = {
  seo: {
    title: { en: "Extensive Quantity: Definition, Examples and Test", he: "גודל אקסטנסיבי: הגדרה, דוגמאות ומבחן" },
    description: { en: "An extensive quantity adds up when parts are put together: mass, volume, energy, entropy. How to test for it, why entropy passes, and where the rule fails.", he: "גודל אקסטנסיבי מתחבר כשמצרפים חלקים: מסה, נפח, אנרגיה, אנטרופיה. איך בודקים זאת, למה האנטרופיה עוברת את המבחן, והיכן הכלל נכשל." },
  },
  definition: [
    { en: "An extensive quantity is one that adds up. The value for the whole is the sum of the values for its parts, so two equal amounts of the same substance have twice as much of it as one. Mass, volume, energy, [[term:entropy|entropy]] and heat capacity are extensive.", he: "גודל אקסטנסיבי הוא גודל שמתחבר. הערך של השלם הוא סכום הערכים של חלקיו, ולכן בשתי כמויות שוות של אותו חומר יש ממנו פי שניים מאשר באחת. מסה, נפח, אנרגיה, [[term:entropy|אנטרופיה]] וקיבול חום הם אקסטנסיביים." },
    { en: "Temperature, pressure and density do not add. Pour one glass of water at 20 °C into another and you have twice the mass, but the water is still at 20 °C. Such quantities are called [[term:intensive-quantity|intensive]].", he: "טמפרטורה, לחץ וצפיפות לא מתחברים. שפכו כוס מים של ⁦20 °C⁩ לתוך כוס נוספת כזאת, ותקבלו מסה כפולה, אבל המים עדיין ב־⁦20 °C⁩. גדלים כאלה נקראים [[term:intensive-quantity|אינטנסיביים]]." },
    {
      scene: "AddingUpScene",
      caption: { en: "One gas, divided by a line into two parts. For mass, volume, energy, heat capacity and entropy the bars of the two parts are laid end to end and give the whole. For temperature, pressure and density each part has the same value as the whole. Change the amounts and see which bars move.", he: "גז אחד, שקו מחלק לשני חלקים. במסה, בנפח, באנרגיה, בקיבול החום ובאנטרופיה מונחים הפסים של שני החלקים קצה אל קצה ונותנים את השלם. בטמפרטורה, בלחץ ובצפיפות יש לכל חלק אותו ערך כמו לשלם. שנו את הכמויות וראו אילו פסים זזים." },
    },
  ],
  sections: [
    {
      title: { en: "How to tell", he: "איך יודעים" },
      blocks: [
        { en: "Imagine the body doubled: a second one, in exactly the same state, placed beside the first. If the quantity doubles, it is extensive. If it stays the same, it is intensive. Tiny effects of the border between the two are left out, and for anything you can see they are far too small to matter.", he: "דמיינו שהגוף הוכפל: גוף שני, בדיוק באותו מצב, מונח ליד הראשון. אם הגודל הוכפל, הוא אקסטנסיבי. אם הוא נשאר כמו שהיה, הוא אינטנסיבי. מההשפעות הזעירות של הגבול בין השניים מתעלמים, ובכל דבר שאפשר לראות בעין הן קטנות מכדי לשנות." },
        { en: "Some quantities are neither. The radius of a ball of water grows by only 26% when the water is doubled, and its surface by 59%. The square root of the volume grows by 41%. The two words sort most of the quantities of thermodynamics, but not everything that can be written down.", he: "יש גדלים שאינם לא זה ולא זה. הרדיוס של כדור מים גדל ב־26% בלבד כשמכפילים את המים, ושטח הפנים שלו ב־59%. השורש הריבועי של הנפח גדל ב־41%. שתי המילים ממיינות את רוב הגדלים של התרמודינמיקה, אבל לא כל דבר שאפשר לכתוב." },
        { en: "Divide one extensive quantity by another and the size drops out. Mass over volume is density, heat capacity over mass is [[term:specific-heat-capacity|specific heat capacity]], volume over amount is molar volume. That is why tables of materials list ratios: a table cannot know how much of the stuff you have.", he: "חלקו גודל אקסטנסיבי אחד באחר, והכמות מצטמצמת. מסה חלקי נפח היא צפיפות, קיבול חום חלקי מסה הוא [[term:specific-heat-capacity|קיבול חום סגולי]], נפח חלקי כמות חומר הוא נפח מולרי. לכן טבלאות של חומרים נותנות יחסים: טבלה לא יכולה לדעת כמה חומר יש לכם." },
      ],
    },
    {
      title: { en: "Why entropy adds", he: "למה אנטרופיה מתחברת" },
      blocks: [
        { en: "That mass adds is plain. For entropy it takes a thought, because entropy counts arrangements, and arrangements do not add. If one body can be arranged in $\\Omega_1$ ways and another in $\\Omega_2$ ways, every way of the first can go with every way of the second. The pair has $\\Omega_1 \\times \\Omega_2$ ways.", he: "שמסה מתחברת זה ברור. באנטרופיה צריך לחשוב רגע, כי אנטרופיה סופרת סידורים, וסידורים לא מתחברים. אם גוף אחד אפשר לסדר ב־$\\Omega_1$ דרכים ואחר ב־$\\Omega_2$ דרכים, כל דרך של הראשון יכולה לבוא עם כל דרך של השני. לזוג יש $\\Omega_1 \\times \\Omega_2$ דרכים." },
        {
          scene: "MultiplyAddScene",
          caption: { en: "Counts multiply, and their logarithms add. Every square of the table pairs one arrangement of the coins in A with one of the coins in B. The number of squares is the product of the two counts. Laid end to end, the two logarithms are exactly as long as the logarithm of the product.", he: "מספרי הסידורים מוכפלים, והלוגריתמים שלהם מתחברים. כל משבצת בטבלה מצמידה סידור אחד של המטבעות ב־A לסידור אחד של המטבעות ב־B. מספר המשבצות הוא מכפלת שני המספרים. כשמניחים את שני הלוגריתמים קצה אל קצה, אורכם יחד הוא בדיוק הלוגריתם של המכפלה." },
        },
        { en: "A logarithm turns the product into a sum. This is why the formula $S = k_B\\ln\\Omega$ has a logarithm in it, as the [[/thermodynamics/boltzmanns-entropy-formula|topic on Boltzmann's formula]] shows. For a gas one more thing is needed: molecules of the same kind must not be counted as if they could be told apart. If they are, joining two halves of one gas seems to create entropy. This is the [[term:gibbs-paradox|Gibbs paradox]].", he: "לוגריתם הופך את המכפלה לסכום. לכן יש לוגריתם בנוסחה $S = k_B\\ln\\Omega$, כפי שמראה [[/thermodynamics/boltzmanns-entropy-formula|העמוד על הנוסחה של בולצמן]]. בגז צריך עוד דבר אחד: אסור לספור מולקולות מאותו סוג כאילו אפשר להבחין ביניהן. אם סופרים כך, נדמה שצירוף של שני חצאים של אותו גז יוצר אנטרופיה. זה [[term:gibbs-paradox|פרדוקס גיבס]]." },
      ],
    },
    {
      title: { en: "When it fails", he: "מתי זה נכשל" },
      blocks: [
        { en: "Extensive quantities add because the parts hardly notice each other. Molecules attract only their near neighbours, so the energy that acts across a border belongs to a thin layer. Where the layer is not thin, or the forces reach far, the rule breaks down. Water shows both cases.", he: "גדלים אקסטנסיביים מתחברים כי החלקים כמעט לא מרגישים זה את זה. מולקולות מושכות רק את שכנותיהן הקרובות, ולכן האנרגיה שפועלת מעבר לגבול שייכת לשכבה דקה. היכן שהשכבה אינה דקה, או שהכוחות מגיעים רחוק, הכלל מתמוטט. במים אפשר לראות את שני המקרים." },
        {
          scene: "ExtensiveRangeScene",
          caption: { en: "From a droplet to a planet: how nearly proportional is the energy? The falling line is the part played by the surface of a ball of water, the rising line the part played by its own gravity. Both are measured against the heat that evaporates the water. In between, over a huge range, twice the water means twice the energy.", he: "מטיפה זעירה ועד כוכב לכת: עד כמה האנרגיה יחסית לכמות? הקו היורד הוא חלקו של שטח הפנים של כדור מים, הקו העולה הוא חלקה של הכבידה שלו עצמו. שניהם נמדדים ביחס לחום שמאדה את המים. באמצע, לאורך תחום עצום, פי שניים מים פירושם פי שניים אנרגיה." },
        },
        { en: "**Small things.** In a droplet of 1 nm radius, some 140 molecules, a large part of the molecules sit at the surface, where they have fewer neighbours. The surface takes about 9% off the energy that is needed to evaporate the droplet. Two droplets that merge have less surface than before, and their energies do not simply add. For a raindrop the effect is below one part in ten million.", he: "**דברים קטנים.** בטיפה ברדיוס ⁦1 nm⁩, כ־140 מולקולות, חלק גדול מהמולקולות נמצאות על פני השטח, ושם יש להן פחות שכנות. שטח הפנים מפחית בערך 9% מהאנרגיה הדרושה לאידוי הטיפה. לשתי טיפות שמתמזגות יש פחות שטח פנים מקודם, והאנרגיות שלהן לא פשוט מתחברות. בטיפת גשם ההשפעה היא פחות מחלק אחד בעשרה מיליון." },
        { en: "**Gravity.** Every part of a planet pulls on every other. The energy that binds a ball together by gravity grows as the mass to the power 5/3, faster than the mass itself. For a ball of water about 4000 km in radius it is as large as the heat that would evaporate it. Star clusters and stars are held together in this way, and for them energy is not extensive at all.", he: "**כבידה.** כל חלק של כוכב לכת מושך כל חלק אחר. האנרגיה שבה הכבידה קושרת כדור גדלה כמו המסה בחזקת 5/3, מהר יותר מהמסה עצמה. בכדור מים ברדיוס של כ־⁦4000 km⁩ היא גדולה כמו החום שהיה מאדה אותו. כך מוחזקים יחד כוכבים וצבירי כוכבים, ואצלם האנרגיה בכלל לא אקסטנסיבית." },
        { en: "**Black holes.** Their entropy is not extensive either: it is in proportion to the area of the horizon and not to the volume inside. This is the [[term:bekenstein-hawking-entropy|Bekenstein–Hawking entropy]].", he: "**חורים שחורים.** גם האנטרופיה שלהם אינה אקסטנסיבית: היא יחסית לשטח האופק ולא לנפח שבתוכו. זו [[term:bekenstein-hawking-entropy|אנטרופיית בקנשטיין–הוקינג]]." },
        { en: "Electric forces reach as far as gravity, yet they do no such harm. In ordinary matter positive and negative charges screen each other. That matter made of nuclei and electrons does have an energy in proportion to its amount was proved only around 1970, and the proof needs quantum mechanics.", he: "כוחות חשמליים מגיעים רחוק כמו הכבידה, ובכל זאת הם לא גורמים נזק כזה. בחומר רגיל מטענים חיוביים ושליליים ממסכים אלה את אלה. שלחומר שעשוי מגרעינים ומאלקטרונים אכן יש אנרגיה יחסית לכמותו הוכח רק סביב 1970, וההוכחה זקוקה למכניקת הקוונטים." },
      ],
    },
  ],
  formulas: [
    {
      tex: "X_{A+B} = X_A + X_B",
      text: { en: "The mark of an extensive quantity X: the value for two bodies counted together is the sum. For mass, energy and entropy this holds even if the bodies are in different states.", he: "סימן ההיכר של גודל אקסטנסיבי X: הערך של שני גופים שנחשבים יחד הוא הסכום. במסה, באנרגיה ובאנטרופיה זה נכון גם כשהגופים במצבים שונים." },
      topic: BOLTZMANN,
    },
    {
      tex: "S = k_B\\ln(\\Omega_1\\,\\Omega_2) = S_1 + S_2",
      text: { en: "The numbers of arrangements multiply, so the entropies add.", he: "מספרי הסידורים מוכפלים, ולכן האנטרופיות מתחברות." },
      topic: BOLTZMANN,
    },
    {
      tex: "S(\\lambda U, \\lambda V, \\lambda N) = \\lambda\\,S(U, V, N)",
      text: { en: "A body scaled up by the factor λ, with λ times the energy, volume and particles, has λ times the entropy.", he: "לגוף שהוגדל פי λ, עם פי λ אנרגיה, נפח וחלקיקים, יש פי λ אנטרופיה." },
      topic: BOLTZMANN,
    },
    {
      tex: "\\frac{E_{\\text{surface}}}{E_{\\text{bulk}}} = \\frac{3\\gamma}{\\rho L\\,r}",
      text: { en: "How much a surface matters for a ball of radius r. γ is the surface tension, ρ the density and L the heat of evaporation per kilogram. Small balls are the least extensive.", he: "כמה חשוב שטח הפנים בכדור ברדיוס r. γ הוא מתח הפנים, ρ הצפיפות ו־L חום האידוי לקילוגרם. כדורים קטנים הם הכי פחות אקסטנסיביים." },
    },
  ],
  table: {
    title: { en: "One kilogram of water, and two", he: "קילוגרם אחד של מים, ושניים" },
    intro: { en: "At 25 °C and normal pressure. The last column is the intensive partner, found by dividing by the mass.", he: "ב־⁦25 °C⁩ ובלחץ רגיל. העמודה האחרונה היא בן הזוג האינטנסיבי, שמתקבל כשמחלקים במסה." },
    header: [{ en: "Quantity", he: "גודל" }, { en: "1 kg", he: "⁦1 kg⁩" }, { en: "2 kg", he: "⁦2 kg⁩" }, { en: "Per kilogram", he: "לקילוגרם" }],
    rows: [
      [{ en: "Volume", he: "נפח" }, "1.003 L", "2.006 L", "1.003 L/kg"],
      [{ en: "Amount of substance", he: "כמות חומר" }, "55.5 mol", "111 mol", "55.5 mol/kg"],
      [{ en: "Heat capacity", he: "קיבול חום" }, "4.18 kJ/K", "8.36 kJ/K", "4.18 kJ/(kg·K)"],
      [{ en: "Entropy", he: "אנטרופיה" }, "3.88 kJ/K", "7.77 kJ/K", "3.88 kJ/(kg·K)"],
      [{ en: "Heat to evaporate it", he: "החום הדרוש לאידוי" }, "2442 kJ", "4885 kJ", "2442 kJ/kg"],
      [{ en: "Temperature (intensive)", he: "טמפרטורה (אינטנסיבית)" }, "25 °C", "25 °C", "–"],
    ],
  },
  timeline: [
    {
      year: "1873",
      title: { en: "Gibbs adds up a body's parts", he: "גיבס מסכם את חלקי הגוף" },
      text: { en: "[[person:josiah-willard-gibbs|Gibbs]] builds his geometry of thermodynamics on it. Even a body that is not in equilibrium, he writes, has as a whole a certain volume, entropy and energy, \"equal to the sums of the volumes, etc., of its parts\".", he: "[[person:josiah-willard-gibbs|גיבס]] בונה על כך את הגאומטריה שלו לתרמודינמיקה. גם לגוף שאינו בשיווי משקל, הוא כותב, יש כשלם נפח, אנטרופיה ואנרגיה מסוימים, ״השווים לסכומי הנפחים וכו׳ של חלקיו״." },
    },
    {
      year: "1887",
      title: { en: "Two factors of energy", he: "שני גורמים של אנרגיה" },
      text: { en: "Georg Helm splits each form of energy into an intensity and a quantity, such as temperature and entropy. [[person:wilhelm-ostwald|Wilhelm Ostwald]] calls the second factor capacity, and in 1895 Helm proposes *Extensität*.", he: "גאורג הלם מפרק כל צורה של אנרגיה לעוצמה ולכמות, למשל טמפרטורה ואנטרופיה. [[person:wilhelm-ostwald|וילהלם אוסטוולד]] קורא לגורם השני קיבולת, וב־1895 הלם מציע את המילה ⁦*Extensität*⁩." },
    },
    {
      year: "1917",
      title: { en: "Tolman draws the line", he: "טולמן מותח את הקו" },
      text: { en: "The American physicist Richard Tolman sorts all quantities of physics into those with extensive and those with intensive magnitude. His test is the one still taught: put two equal systems together and see if the quantity doubles.", he: "הפיזיקאי האמריקאי ריצ׳רד טולמן ממיין את כל גודלי הפיזיקה לאלה שהם אקסטנסיביים ולאלה שהם אינטנסיביים. המבחן שלו הוא זה שמלמדים עד היום: מצרפים שתי מערכות שוות ובודקים אם הגודל הוכפל." },
    },
    {
      year: "1967–1972",
      title: { en: "Why matter is extensive", he: "למה חומר הוא אקסטנסיבי" },
      text: { en: "Freeman Dyson and Andrew Lenard prove that matter made of nuclei and electrons does not collapse. Elliott Lieb and Joel Lebowitz build on it and show that its energy grows in proportion to its amount.", he: "פרימן דייסון ואנדרו לנארד מוכיחים שחומר שעשוי מגרעינים ומאלקטרונים לא קורס. אליוט ליב וג׳ואל לבוביץ׳ ממשיכים משם ומראים שהאנרגיה שלו גדלה ביחס ישר לכמותו." },
    },
    {
      year: "1972",
      title: { en: "An entropy that goes by area", he: "אנטרופיה שהולכת לפי שטח" },
      text: { en: "[[person:jacob-bekenstein|Jacob Bekenstein]] proposes that a black hole has an entropy in proportion to the area of its horizon.", he: "[[person:jacob-bekenstein|יעקב בקנשטיין]] מציע שלחור שחור יש אנטרופיה יחסית לשטח האופק שלו." },
    },
  ],
  questions: [
    {
      question: { en: "What is an extensive quantity in simple terms?", he: "מהו גודל אקסטנסיבי, במילים פשוטות?" },
      answer: { en: "A quantity that depends on how much there is. Twice the substance, twice the quantity: mass, volume, energy.", he: "גודל שתלוי בכמה יש. פי שניים חומר, פי שניים מהגודל: מסה, נפח, אנרגיה." },
    },
    {
      question: { en: "Is entropy extensive or intensive?", he: "האם אנטרופיה אקסטנסיבית או אינטנסיבית?" },
      answer: { en: "Extensive. Two litres of water have twice the entropy of one. Entropy per mole or per kilogram is intensive.", he: "אקסטנסיבית. לשני ליטרים של מים יש פי שניים אנטרופיה מאשר לליטר אחד. אנטרופיה למול או לקילוגרם היא אינטנסיבית." },
    },
    {
      question: { en: "Is heat capacity extensive?", he: "האם קיבול חום הוא אקסטנסיבי?" },
      answer: { en: "Yes, a full pot takes more heat per degree than a cup. The *specific* heat capacity, per kilogram, is intensive.", he: "כן, סיר מלא צריך יותר חום לכל מעלה מאשר כוס. קיבול החום ה*סגולי*, לקילוגרם, הוא אינטנסיבי." },
    },
    {
      question: { en: "Is weight an extensive property?", he: "האם משקל הוא תכונה אקסטנסיבית?" },
      answer: { en: "Yes. In the same place on Earth, twice the mass has twice the weight.", he: "כן. באותו מקום על פני כדור הארץ, לפי שניים מסה יש פי שניים משקל." },
    },
    {
      question: { en: "Does an extensive quantity have to be conserved?", he: "האם גודל אקסטנסיבי חייב להישמר?" },
      answer: { en: "No. Mass and energy keep their total when two bodies are joined. Entropy adds at first too, but it grows afterwards if the bodies then exchange heat or mix.", he: "לא. מסה ואנרגיה שומרות על סכומן כשמצרפים שני גופים. גם אנטרופיה מתחברת בהתחלה, אבל אחר כך היא גדלה אם הגופים מחליפים חום או מתערבבים." },
    },
  ],
  related: ["intensive-quantity", "entropy", "state-function", "internal-energy", "specific-heat-capacity", "gibbs-paradox", "bekenstein-hawking-entropy", "boltzmann-entropy-formula"],
  links: [
    { url: "https://archive.org/stream/scientificpapers01gibbuoft/scientificpapers01gibbuoft_djvu.txt", label: { en: "Gibbs, Scientific Papers, vol. I: Geometrical Representation by Means of Surfaces (1873)", he: "גיבס, כתבים מדעיים, כרך א׳, באנגלית: הצגה גאומטרית באמצעות משטחים (1873)" }, publisher: "Internet Archive" },
    { url: "https://archive.org/stream/dieenergetiknac02helmgoog/dieenergetiknac02helmgoog_djvu.txt", label: { en: "Helm, Die Energetik (1898), on Intensität and Extensität (in German)", he: "הלם, ⁦Die Energetik⁩ (1898), בגרמנית: על ⁦Intensität⁩ ועל ⁦Extensität⁩" }, publisher: "Internet Archive" },
    { url: "https://archive.org/stream/physicalreview18univgoog/physicalreview18univgoog_djvu.txt", label: { en: "Tolman, The Measurable Quantities of Physics, Physical Review 9 (1917)", he: "טולמן, הגדלים המדידים של הפיזיקה, ⁦Physical Review 9⁩ (1917), באנגלית" }, publisher: "Internet Archive" },
    { url: "https://en.wikipedia.org/wiki/Intensive_and_extensive_properties", label: { en: "Intensive and extensive properties", he: "תכונות אינטנסיביות ואקסטנסיביות" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Stability_of_matter", label: { en: "The stability of matter", he: "היציבות של החומר" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Black_hole_thermodynamics", label: { en: "Black hole thermodynamics", he: "התרמודינמיקה של חורים שחורים" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Surface_tension", label: { en: "Surface tension of water, 71.97 mN/m at 25 °C", he: "מתח הפנים של מים, ⁦71.97 mN/m⁩ ב־⁦25 °C⁩" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Water_(data_page)", label: { en: "Data for water: entropy, heat capacity, evaporation", he: "נתונים על מים: אנטרופיה, קיבול חום, אידוי" }, publisher: "Wikipedia" },
  ],
};
