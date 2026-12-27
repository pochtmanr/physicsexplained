import type { TermArticle } from "./types";

export const mole: TermArticle = {
  seo: {
    title: { en: "What Is a Mole? The Unit of Amount, with Examples", he: "מהו מול? היחידה של כמות החומר, עם דוגמאות" },
    description: { en: "A mole is 6.02214076 × 10²³ particles, the unit chemists count in. How to get from grams to moles, how much a mole of things is, and why it is useful.", he: "מול הוא ⁦6.02214076 × 10²³⁩ חלקיקים, היחידה שבה כימאים סופרים. איך עוברים מגרמים למולים, כמה זה מול של דברים מוכרים, ולמה זה שימושי." },
  },
  definition: [
    { en: "A mole is the unit for an amount of matter, counted in particles. One mole of anything is $6.02214076 \\times 10^{23}$ of it, a number called [[term:avogadro-number|Avogadro's number]]. A mole of iron is that many iron atoms, and a mole of water that many water molecules. The symbol is mol.", he: "מול הוא היחידה של כמות חומר, שנספרת בחלקיקים. מול אחד של כל דבר הוא $6.02214076 \\times 10^{23}$ ממנו, מספר שנקרא [[term:avogadro-number|מספר אבוגדרו]]. מול של ברזל הוא מספר כזה של אטומי ברזל, ומול של מים מספר כזה של מולקולות מים. הסמל הוא ⁦mol⁩." },
    { en: "Think of eggs by the dozen, or paper by the ream. Things that are handled in large numbers are counted in batches. Atoms are so small that their batch has to be enormous before you can see it. A mole of water is 18 grams, one large sip.", he: "חשבו על ביצים לפי תריסר, או על נייר לפי חבילה. דברים שמטפלים בהם במספרים גדולים סופרים במנות. האטומים קטנים כל כך שהמנה שלהם חייבת להיות עצומה לפני שאפשר לראות אותה. מול של מים הוא 18 גרם, לגימה אחת גדולה." },
    { en: "The size of the batch makes weighing into counting. A molecule of water has a mass of 18 atomic mass units, and a mole of water has a mass of 18 grams. An atom of iron has 55.8 units, and a mole of iron 55.8 grams. Look up the mass of the particle, read it in grams, and you have the mass of a mole, the *molar mass*.", he: "הגודל של המנה הופך שקילה לספירה. למולקולת מים יש מסה של 18 יחידות מסה אטומית, ולמול של מים יש מסה של 18 גרם. לאטום ברזל יש 55.8 יחידות, ולמול של ברזל 55.8 גרם. מצאו את המסה של החלקיק, קראו אותה בגרמים, ויש לכם המסה של מול, *המסה המולרית*." },
    {
      scene: "MoleCubesScene",
      caption: { en: "One mole of different things, as cubes on one scale. The number of particles is always the same. The mass follows from how heavy each one is and the size from how closely they are packed. As a gas, the same number would fill the dashed cube, whatever the substance.", he: "מול אחד של חומרים שונים, כקוביות באותו קנה מידה. מספר החלקיקים תמיד זהה. המסה נקבעת לפי כמה כבד כל חלקיק, והגודל לפי כמה צפוף הם ארוזים. כגז, אותו מספר היה ממלא את הקובייה המקווקוות, יהיה החומר אשר יהיה." },
    },
    { en: "Solids and liquids differ, but a mole of any of them can be held in one hand. Gases are all alike: at the same temperature and pressure a mole takes the same room whatever the gas, 24.6 litres at 300 K and one atmosphere. This is [[person:amedeo-avogadro|Avogadro's]] law.", he: "מוצקים ונוזלים נבדלים זה מזה, אבל מול של כל אחד מהם אפשר להחזיק ביד אחת. הגזים כולם דומים: באותה טמפרטורה ובאותו לחץ מול תופס אותו מקום בכל גז, 24.6 ליטר ב־⁦300 K⁩ ובאטמוספרה אחת. זה החוק של [[person:amedeo-avogadro|אבוגדרו]]." },
  ],
  sections: [
    {
      title: { en: "From grams to moles", he: "מגרמים למולים" },
      blocks: [
        { en: "Divide the mass by the molar mass. A glass with 200 grams of water holds $200/18.0 = 11.1$ moles. A teaspoon of sugar, 4 grams, holds $4/342 = 0.012$ moles. The sugar has a much smaller number of molecules than its share of the mass would suggest, because each of them is 19 times heavier than one of water.", he: "חלקו את המסה במסה המולרית. בכוס עם 200 גרם מים יש $200/18.0 = 11.1$ מולים. בכפית סוכר, 4 גרם, יש $4/342 = 0.012$ מולים. מספר המולקולות בסוכר קטן בהרבה ממה שהחלק שלו במסה היה מרמז, כי כל אחת מהן כבדה פי 19 ממולקולה של מים." },
        { en: "The other way round, multiply. A quarter of a mole of salt is $0.25 \\times 58.4 = 14.6$ grams. The molar mass of a compound is the sum over its atoms: for water twice 1.008 for hydrogen and once 15.999 for oxygen, 18.015 in all.", he: "בכיוון ההפוך, כפלו. רבע מול של מלח הוא $0.25 \\times 58.4 = 14.6$ גרם. המסה המולרית של תרכובת היא הסכום על האטומים שלה: במים פעמיים 1.008 למימן ופעם אחת 15.999 לחמצן, 18.015 בסך הכול." },
        { en: "Always say what is being counted. A mole of oxygen *molecules* has a mass of 32 grams and a mole of oxygen *atoms* 16. In salt there are no molecules at all, so one counts pairs of a sodium and a chlorine ion.", he: "אמרו תמיד מה סופרים. למול של *מולקולות* חמצן יש מסה של 32 גרם, ולמול של *אטומי* חמצן 16. במלח אין מולקולות בכלל, ולכן סופרים זוגות של יון נתרן ויון כלור." },
      ],
    },
    {
      title: { en: "Why chemists cannot do without it", he: "למה כימאים לא יכולים בלעדיו" },
      blocks: [
        { en: "Chemical reactions are recipes, and the recipes count particles, not grams. To make water, two molecules of hydrogen join one molecule of oxygen. Two dozen would join one dozen, and two moles join one mole. In grams the same recipe is 4.0 to 32, and nobody would guess it from the scales alone.", he: "תגובות כימיות הן מתכונים, והמתכונים סופרים חלקיקים, לא גרמים. כדי ליצור מים, שתי מולקולות של מימן מתחברות למולקולה אחת של חמצן. שני תריסרים היו מתחברים לתריסר אחד, ושני מולים מתחברים למול אחד. בגרמים אותו מתכון הוא 4.0 ל־32, ואיש לא היה מנחש אותו מהמאזניים בלבד." },
        {
          scene: "HydrogenRecipeScene",
          caption: { en: "Hydrogen burns until one of the two gases runs out. The water made grows with the hydrogen, then stops at two moles for every mole of oxygen. The two bars show that the mass before and after is the same. What is left over is the gas there was too much of.", he: "מימן בוער עד שאחד משני הגזים נגמר. כמות המים שנוצרת גדלה עם המימן, ואז נעצרת בשני מולים לכל מול של חמצן. שתי העמודות מראות שהמסה לפני ואחרי זהה. מה שנשאר הוא הגז שהיה ממנו יותר מדי." },
        },
        { en: "Six grams of hydrogen and 32 grams of oxygen make 36 grams of water, and 2 grams of hydrogen are left over. By mass there was far less hydrogen than oxygen, and still there was too much of it. Counted in moles it is plain: 3 of hydrogen against 1 of oxygen, where 2 to 1 would do.", he: "שישה גרם של מימן ו־32 גרם של חמצן יוצרים 36 גרם של מים, ונשארים 2 גרם של מימן. לפי המסה היה הרבה פחות מימן מחמצן, ובכל זאת היה ממנו יותר מדי. כשסופרים במולים זה ברור: 3 של מימן מול 1 של חמצן, כש־2 ל־1 היו מספיקים." },
        { en: "The same habit runs through the rest of chemistry. The strength of a solution is given in moles per litre. A saline drip with 9 grams of salt in a litre holds $9/58.44 = 0.154$ mol/L.", he: "אותו הרגל עובר בכל שאר הכימיה. את הריכוז של תמיסה נותנים במולים לליטר. בעירוי של תמיסת מלח, עם 9 גרם מלח בליטר, יש $9/58.44 = 0.154$ מול לליטר." },
      ],
    },
    {
      title: { en: "In physics", he: "בפיזיקה" },
      blocks: [
        { en: "The mole is the $n$ in the [[term:ideal-gas-law|ideal gas law]], $PV = nRT$. The same amount of any thin gas gives the same pressure in the same vessel at the same temperature, so a pressure gauge counts moles without knowing what the gas is. The [[term:gas-constant|gas constant]] $R$ and the [[term:molar-heat-capacity|molar heat capacity]] are both quantities for one mole.", he: "המול הוא ה־$n$ שב[[term:ideal-gas-law|חוק הגז האידאלי]], $PV = nRT$. אותה כמות של כל גז דליל נותנת אותו לחץ באותו כלי ובאותה טמפרטורה, ולכן מד לחץ סופר מולים בלי לדעת מהו הגז. [[term:gas-constant|קבוע הגזים]] $R$ ו[[term:molar-heat-capacity|קיבול החום המולרי]] הם שניהם גדלים של מול אחד." },
        { en: "Counting by moles also brings order into heat. A gram of lead takes far less heat to warm by a degree than a gram of aluminium. A mole of lead and a mole of aluminium take nearly the same, because they have the same number of atoms. This is the [[term:dulong-petit-law|law of Dulong and Petit]].", he: "הספירה במולים עושה סדר גם בחום. גרם של עופרת צריך הרבה פחות חום כדי להתחמם במעלה מגרם של אלומיניום. מול של עופרת ומול של אלומיניום צריכים כמעט אותה כמות, כי יש בהם אותו מספר אטומים. זה [[term:dulong-petit-law|חוק דולון–פטי]]." },
      ],
    },
    {
      title: { en: "How the unit came about", he: "איך נולדה היחידה" },
      blocks: [
        { en: "Chemists counted in this way before they had a word for it. They spoke of a *gram-molecule*, the mass in grams equal to the molecular weight. [[person:wilhelm-ostwald|Wilhelm Ostwald]] shortened it to *Mol* in a laboratory handbook of 1893, from the German word for molecule. Nobody knew at the time how many molecules a mole holds, and for the recipes it does not matter.", he: "כימאים ספרו כך עוד לפני שהייתה להם מילה לזה. הם דיברו על *גרם־מולקולה*, המסה בגרמים ששווה למשקל המולקולרי. [[person:wilhelm-ostwald|וילהלם אוסטוולד]] קיצר את זה ל־*Mol* בספר הדרכה למעבדה מ־1893, מהמילה הגרמנית למולקולה. איש לא ידע אז כמה מולקולות יש במול, ובשביל המתכונים זה לא משנה." },
        { en: "In 1971 the mole became one of the base units of the SI, defined as the number of atoms in 12 grams of carbon-12. Since 20 May 2019 it is defined by the number itself. The mass of a mole of carbon-12 is still 12 grams for every practical purpose, but it is now a measured value.", he: "ב־1971 נעשה המול אחת מיחידות הבסיס של ⁦SI⁩, והוגדר כמספר האטומים ב־12 גרם של פחמן־12. מאז 20 במאי 2019 הוא מוגדר לפי המספר עצמו. המסה של מול פחמן־12 היא עדיין 12 גרם לכל צורך מעשי, אבל עכשיו היא ערך שנמדד." },
      ],
    },
  ],
  formulas: [
    {
      tex: "n = \\frac{m}{M}",
      text: { en: "Amount in moles from the mass m and the molar mass M. For 200 g of water, 200 / 18.0 = 11.1 mol.", he: "כמות במולים מתוך המסה m והמסה המולרית M. ל־⁦200 g⁩ של מים, ⁦200 / 18.0 = 11.1 mol⁩." },
    },
    {
      tex: "N = n\\,N_A",
      text: { en: "Number of particles from the amount. The Avogadro constant is 6.02214076 × 10²³ per mole, exactly.", he: "מספר החלקיקים מתוך הכמות. קבוע אבוגדרו הוא ⁦6.02214076 × 10²³⁩ למול, בדיוק." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "n = \\frac{PV}{RT}",
      text: { en: "Amount of a gas from its pressure, volume and temperature. No scales are needed.", he: "כמות של גז מתוך הלחץ, הנפח והטמפרטורה שלו. לא צריך מאזניים." },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "c = \\frac{n}{V}",
      text: { en: "Concentration of a solution, in moles per litre. V is the volume of the whole solution.", he: "ריכוז של תמיסה, במולים לליטר. V הוא הנפח של התמיסה כולה." },
    },
    {
      tex: "V_{\\text{m}} = \\frac{M}{\\rho}",
      text: { en: "Room taken by one mole of a solid or liquid of density ρ. For iron 55.8 / 7.87 = 7.1 cm³.", he: "המקום שתופס מול אחד של מוצק או נוזל בצפיפות ρ. לברזל ⁦55.8 / 7.87 = 7.1 cm³⁩." },
    },
  ],
  table: {
    title: { en: "One mole of things you know", he: "מול אחד של דברים מוכרים" },
    intro: { en: "Volumes of solids and liquids at about 20 °C, worked out from the density. Gases at 300 K and one atmosphere. Every row holds the same number of particles.", he: "נפחים של מוצקים ונוזלים ב־⁦20 °C⁩ בערך, מחושבים מהצפיפות. גזים ב־⁦300 K⁩ ובאטמוספרה אחת. בכל שורה יש אותו מספר של חלקיקים." },
    header: [{ en: "Substance", he: "חומר" }, { en: "Particles counted", he: "מה סופרים" }, { en: "Mass", he: "מסה" }, { en: "Volume", he: "נפח" }],
    rows: [
      [{ en: "Water", he: "מים" }, { en: "molecules", he: "מולקולות" }, "18.0 g", "18 cm³"],
      [{ en: "Alcohol (ethanol)", he: "אלכוהול (אתנול)" }, { en: "molecules", he: "מולקולות" }, "46.1 g", "58 cm³"],
      [{ en: "Table salt", he: "מלח שולחן" }, { en: "ion pairs", he: "זוגות יונים" }, "58.4 g", "27 cm³"],
      [{ en: "Sugar", he: "סוכר" }, { en: "molecules", he: "מולקולות" }, "342 g", "216 cm³"],
      [{ en: "Aluminium", he: "אלומיניום" }, { en: "atoms", he: "אטומים" }, "27.0 g", "10 cm³"],
      [{ en: "Iron", he: "ברזל" }, { en: "atoms", he: "אטומים" }, "55.8 g", "7.1 cm³"],
      [{ en: "Copper", he: "נחושת" }, { en: "atoms", he: "אטומים" }, "63.5 g", "7.1 cm³"],
      [{ en: "Gold", he: "זהב" }, { en: "atoms", he: "אטומים" }, "197 g", "10.2 cm³"],
      [{ en: "Mercury", he: "כספית" }, { en: "atoms", he: "אטומים" }, "201 g", "14.8 cm³"],
      [{ en: "Hydrogen gas", he: "גז מימן" }, { en: "molecules", he: "מולקולות" }, "2.02 g", "24.6 L"],
      [{ en: "Nitrogen gas", he: "גז חנקן" }, { en: "molecules", he: "מולקולות" }, "28.0 g", "24.6 L"],
      [{ en: "Carbon dioxide gas", he: "גז פחמן דו־חמצני" }, { en: "molecules", he: "מולקולות" }, "44.0 g", { en: "24.6 L, as an ideal gas", he: "⁦24.6 L⁩, כגז אידאלי" }],
    ],
  },
  timeline: [
    {
      year: "1811",
      title: { en: "Equal volumes, equal numbers", he: "נפחים שווים, מספרים שווים" },
      text: { en: "[[person:amedeo-avogadro|Amedeo Avogadro]] proposes that equal volumes of all gases hold equal numbers of molecules. Later this makes it possible to compare the masses of molecules by weighing gases.", he: "[[person:amedeo-avogadro|אמדאו אבוגדרו]] מציע שבנפחים שווים של כל הגזים יש מספר שווה של מולקולות. מאוחר יותר זה מאפשר להשוות מסות של מולקולות בשקילה של גזים." },
    },
    {
      year: "1860",
      title: { en: "Agreement on weights", he: "הסכמה על המשקלים" },
      text: { en: "At a congress in Karlsruhe Stanislao Cannizzaro's paper shows how Avogadro's idea brings order into the table of atomic weights.", he: "בכינוס בקרלסרוהה מראה המאמר של סטניסלאו קניצארו איך הרעיון של אבוגדרו עושה סדר בטבלת המשקלים האטומיים." },
    },
    {
      year: "1893",
      title: { en: "The word", he: "המילה" },
      text: { en: "[[person:wilhelm-ostwald|Wilhelm Ostwald]] calls the molecular weight in grams a *Mol*. English takes over the word as *mole* in 1897.", he: "[[person:wilhelm-ostwald|וילהלם אוסטוולד]] קורא למשקל המולקולרי בגרמים *Mol*. האנגלית מאמצת את המילה בצורה *mole* ב־1897." },
    },
    {
      year: "1971",
      title: { en: "A base unit", he: "יחידת בסיס" },
      text: { en: "The General Conference on Weights and Measures makes the mole the seventh base unit of the SI: as many particles as there are atoms in 12 grams of carbon-12.", he: "הוועידה הכללית למידות ולמשקלות עושה את המול ליחידת הבסיס השביעית של ⁦SI⁩: מספר חלקיקים כמספר האטומים ב־12 גרם של פחמן־12." },
    },
    {
      year: "2019",
      title: { en: "A fixed number", he: "מספר קבוע" },
      text: { en: "From 20 May a mole is exactly 6.02214076 × 10²³ particles.", he: "מ־20 במאי מול הוא בדיוק ⁦6.02214076 × 10²³⁩ חלקיקים." },
    },
  ],
  questions: [
    {
      question: { en: "What is a mole in simple terms?", he: "מהו מול במילים פשוטות?" },
      answer: { en: "A counting word like dozen, for atoms and molecules. A dozen is 12, and a mole is 6.02214076 × 10²³.", he: "מילת ספירה כמו תריסר, לאטומים ולמולקולות. תריסר הוא 12, ומול הוא ⁦6.02214076 × 10²³⁩." },
    },
    {
      question: { en: "How do I convert grams to moles?", he: "איך ממירים גרמים למולים?" },
      answer: { en: "Divide by the molar mass. It is the mass of one particle in atomic mass units, read as grams per mole. For 36 grams of water: 36 / 18 = 2 moles.", he: "מחלקים במסה המולרית. זו המסה של חלקיק אחד ביחידות מסה אטומית, כשקוראים אותה כגרמים למול. ל־36 גרם של מים: ⁦36 / 18 = 2⁩ מולים." },
    },
    {
      question: { en: "What is the difference between a mole and a molecule?", he: "מה ההבדל בין מול למולקולה?" },
      answer: { en: "A molecule is one particle. A mole is a fixed, very large number of them. The words are related, because Mol was made from Molekül, the German word for molecule.", he: "מולקולה היא חלקיק אחד. מול הוא מספר קבוע וגדול מאוד של מולקולות. המילים קרובות, כי ⁦Mol⁩ נוצרה מ־⁦Molekül⁩, המילה הגרמנית למולקולה." },
    },
    {
      question: { en: "Is a mole of any substance the same mass?", he: "האם למול של כל חומר יש אותה מסה?" },
      answer: { en: "No. It is the same number of particles, and their masses differ. A mole of hydrogen gas is 2 grams and a mole of gold 197 grams.", he: "לא. זה אותו מספר של חלקיקים, והמסות שלהם שונות. מול של גז מימן הוא 2 גרם, ומול של זהב 197 גרם." },
    },
    {
      question: { en: "Why is there a Mole Day?", he: "למה יש יום המול?" },
      answer: { en: "Chemists with a sense of humour celebrate it on 23 October, written 10/23 in the United States, from 6:02 in the morning, after 6.02 × 10²³.", he: "כימאים עם חוש הומור חוגגים אותו ב־23 באוקטובר, שנכתב בארצות הברית ⁦10/23⁩, החל מ־⁦6:02⁩ בבוקר, על שם ⁦6.02 × 10²³⁩." },
    },
  ],
  related: ["avogadro-number", "gas-constant", "ideal-gas-law", "molar-heat-capacity", "dulong-petit-law"],
  links: [
    {
      url: "https://www.nist.gov/pml/special-publication-330/sp-330-section-2",
      label: { en: "The definition of the mole since 2019 (SP 330)", he: "הגדרת המול מאז 2019 (⁦SP 330⁩)" },
      publisher: "NIST",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/14-1971/resolution-3",
      label: { en: "The decision of 1971: the mole becomes a base unit", he: "ההחלטה מ־1971: המול נעשה יחידת בסיס" },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mole_(unit)",
      label: { en: "The mole: Ostwald, gram-molecule, Mole Day", he: "המול: אוסטוולד, גרם־מולקולה, יום המול" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept",
      label: { en: "Formula mass and the mole concept", he: "מסת הנוסחה ומושג המול" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields",
      label: { en: "Which ingredient runs out first", he: "איזה מרכיב נגמר ראשון" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Avogadro%27s_law",
      label: { en: "Avogadro's law", he: "חוק אבוגדרו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sucrose",
      label: { en: "Sugar: molar mass and density", he: "סוכר: מסה מולרית וצפיפות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Sodium_chloride",
      label: { en: "Salt: molar mass and density", he: "מלח: מסה מולרית וצפיפות" },
      publisher: "Wikipedia",
    },
  ],
};
