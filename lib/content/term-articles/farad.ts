import type { TermArticle } from "./types";

export const farad: TermArticle = {
  seo: {
    title: { en: "Farad: Definition, Symbol and How Big One Farad Is", he: "פאראד: הגדרה, סימון וכמה גדול פאראד אחד" },
    description: { en: "The farad (F) is the SI unit of capacitance: one coulomb per volt. Why one farad is so large, how to convert µF, nF and pF, and where the name comes from.", he: "פאראד (⁦F⁩) הוא יחידת הקיבול ב־⁦SI⁩: קולון אחד לוולט. למה פאראד אחד גדול כל כך, איך ממירים בין ⁦µF⁩, ‏⁦nF⁩ ו־⁦pF⁩, ומאיפה בא השם." },
  },
  definition: [
    { en: "The farad, symbol F, is the unit of [[term:capacitance-term|capacitance]] in the International System of Units. A capacitor has a capacitance of one farad if a charge of one [[term:coulomb-unit|coulomb]] raises the voltage between its plates by one [[term:volt|volt]].", he: "פאראד, שסימנו ⁦F⁩, הוא יחידת [[term:capacitance-term|הקיבול]] במערכת היחידות הבין־לאומית. הקיבול של קבל הוא פאראד אחד אם מטען של [[term:coulomb-unit|קולון]] אחד מעלה את המתח בין לוחותיו [[term:volt|בוולט]] אחד." },
    { en: "In symbols, $1\\ \\text{F} = 1\\ \\text{C/V}$. Since a coulomb is one ampere flowing for one second, there is also a way to see a farad with a clock: feed it one ampere, and its voltage rises by one volt every second.", he: "בסימנים: $1\\ \\text{F} = 1\\ \\text{C/V}$. קולון הוא זרם של אמפר אחד במשך שנייה אחת, ולכן אפשר לראות פאראד גם בעזרת שעון: הזרימו לתוכו אמפר אחד, והמתח שלו יעלה בוולט אחד בכל שנייה." },
    { en: "The figure draws a capacitor as a tank. The number of farads is its *width*. A wider tank needs more charge to reach the same level.", he: "האיור מצייר קבל כמכל. מספר הפאראדים הוא *הרוחב* שלו. מכל רחב יותר צריך יותר מטען כדי להגיע לאותו מפלס." },
    {
      scene: "FaradTankScene",
      caption: { en: "One farad, one ampere, one volt every second. The width of the tank is the capacitance, the level is the voltage and the filled area is the charge. Change C and I and compare the slope on the graph with the dashed line for one farad and one ampere.", he: "פאראד אחד, אמפר אחד, וולט אחד בכל שנייה. רוחב המכל הוא הקיבול, המפלס הוא המתח והשטח המלא הוא המטען. שנו את C ואת I, והשוו את השיפוע בגרף לקו המקווקו של פאראד אחד ואמפר אחד." },
    },
  ],
  sections: [
    {
      title: { en: "How large is one farad?", he: "כמה גדול פאראד אחד?" },
      blocks: [
        { en: "Very large, for everyday conductors. Two flat plates with a millimetre of air between them would have to be 10.6 kilometres on a side to reach it. The reason is the small number in the formula $C = \\varepsilon_0 A/d$: the [[term:permittivity|permittivity]] of empty space is only $8.85\\times10^{-12}$ farads per metre.", he: "גדול מאוד, יחסית למוליכים של יום־יום. שני לוחות שטוחים עם מילימטר אוויר ביניהם היו צריכים צלע של 10.6 קילומטרים כדי להגיע אליו. הסיבה היא המספר הקטן שבנוסחה $C = \\varepsilon_0 A/d$: [[term:permittivity|הפרמיטיביות]] של הריק היא רק $8.85\\times10^{-12}$ פאראד למטר." },
        {
          scene: "FaradPlatesScene",
          caption: { en: "How large plates would have to be for one farad. The square is one of two plates, drawn to scale beside something you know. Step the capacitance down and watch it shrink. Then change the filling: an oxide film 14 nanometres thick makes each side more than 800 times shorter.", he: "כמה גדולים צריכים להיות לוחות של פאראד אחד. הריבוע הוא אחד משני הלוחות, בקנה מידה, לצד משהו שאתם מכירים. הקטינו את הקיבול צעד אחר צעד וראו איך הוא מתכווץ. אחר כך החליפו את המילוי: שכבת תחמוצת בעובי 14 ננומטר מקצרת כל צלע ביותר מפי 800." },
        },
        { en: "The way to a farad is therefore a very thin gap. In an electrolytic capacitor the insulator is a film of oxide some tens of nanometres thick. In a supercapacitor the two layers of charge are less than a nanometre apart, on the walls of pores in carbon. Cells of 3000 farads are sold in cans six centimetres wide. They stand less than three volts.", he: "לכן הדרך לפאראד היא מרווח דק מאוד. בקבל אלקטרוליטי המבודד הוא שכבת תחמוצת בעובי של כמה עשרות ננומטרים. בסופר־קבל שתי שכבות המטען נמצאות במרחק של פחות מננומטר זו מזו, על דפנות הנקבוביות של פחמן. תאים של 3000 פאראד נמכרים בפחיות ברוחב שישה סנטימטרים. הם עומדים בפחות משלושה וולט." },
        { en: "The size of a farad was not chosen with capacitors in mind. It follows from the coulomb and the volt, and both of these are of a convenient size for currents and batteries.", he: "גודלו של הפאראד לא נבחר מתוך מחשבה על קבלים. הוא נובע מהקולון ומהוולט, ושניהם בגודל נוח לזרמים ולסוללות." },
      ],
    },
    {
      title: { en: "Microfarads, nanofarads and picofarads", he: "מיקרו־פאראד, ננו־פאראד ופיקו־פאראד" },
      blocks: [
        { en: "Electronics uses the small steps. One microfarad is a millionth of a farad, one nanofarad a thousandth of that, and one picofarad a thousandth again. So $1\\ \\mu\\text{F} = 1000\\ \\text{nF} = 1\\,000\\,000\\ \\text{pF}$.", he: "באלקטרוניקה משתמשים ביחידות הקטנות. מיקרו־פאראד הוא מיליונית הפאראד, ננו־פאראד הוא אלפית ממנו, ופיקו־פאראד הוא שוב אלפית. לכן $1\\ \\mu\\text{F} = 1000\\ \\text{nF} = 1\\,000\\,000\\ \\text{pF}$." },
        { en: "Small capacitors are often marked with three digits that count picofarads: two figures and the number of zeros. The code 473 means 47,000 pF, which is 47 nF. The millifarad exists too, but makers usually write 4700 µF and not 4.7 mF. On old parts *mF* or *mfd* means microfarad, and *mmf* means picofarad.", he: "על קבלים קטנים מסומנות לעיתים קרובות שלוש ספרות שסופרות פיקו־פאראד: שתי ספרות ומספר האפסים. הקוד 473 פירושו ⁦47,000 pF⁩, שהם ⁦47 nF⁩. יש גם מילי־פאראד, אבל היצרנים כותבים בדרך כלל ⁦4700 µF⁩ ולא ⁦4.7 mF⁩. על רכיבים ישנים *mF* או *mfd* פירושם מיקרו־פאראד, ו־*mmf* פירושו פיקו־פאראד." },
        { en: "Chips go lower still. The unwanted capacitance of their wiring is measured in femtofarads, thousandths of a picofarad.", he: "בשבבים יורדים עוד יותר. את הקיבול הלא רצוי של החיווט שלהם מודדים בפמטו־פאראד, אלפית של פיקו־פאראד." },
      ],
    },
    {
      title: { en: "Where does the name come from?", he: "מאיפה בא השם?" },
      blocks: [
        { en: "It honours [[person:michael-faraday|Michael Faraday]], who showed in 1837 that the insulator between two conductors changes how much charge they hold. The name was first used for something else. In 1861 the cable engineers Latimer Clark and Charles Bright proposed a set of names for electrical units: *ohma* for tension, *volt* for resistance, *galvat* for current and *farad* for the quantity of charge.", he: "הוא ניתן לכבוד [[person:michael-faraday|מייקל פאראדיי]], שהראה ב־1837 שהמבודד בין שני מוליכים משנה את כמות המטען שהם מחזיקים. בתחילה השם נועד למשהו אחר. ב־1861 הציעו מהנדסי הכבלים לטימר קלארק וצ׳ארלס ברייט שמות ליחידות חשמל: *ohma* למתח, *volt* להתנגדות, *galvat* לזרם ו־*farad* לכמות המטען." },
        { en: "The names were reshuffled over the next years, and by 1873 the farad was a unit of capacitance. The first international electrical congress, held in Paris in 1881, made this official. It defined the farad by the condition that a coulomb in a farad raises the potential by one volt. In substance this is still the definition.", he: "בשנים הבאות השמות חולקו מחדש, וב־1873 כבר היה הפאראד יחידה של קיבול. קונגרס החשמל הבין־לאומי הראשון, שהתכנס בפריז ב־1881, נתן לכך תוקף רשמי. הוא הגדיר את הפאראד לפי התנאי שקולון אחד בפאראד אחד מעלה את הפוטנציאל בוולט אחד. בעיקרה זו ההגדרה עד היום." },
      ],
    },
  ],
  formulas: [
    {
      tex: "1\\ \\text{F} = 1\\ \\frac{\\text{C}}{\\text{V}}",
      text: { en: "The definition: one coulomb for each volt.", he: "ההגדרה: קולון אחד לכל וולט." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "1\\ \\text{F} = 1\\ \\frac{\\text{A}\\cdot\\text{s}}{\\text{V}} = 1\\ \\frac{\\text{s}}{\\Omega}",
      text: { en: "The same in other units. The second form says that farads times ohms are seconds, which is why RC is a time.", he: "אותו דבר ביחידות אחרות. מהצורה השנייה רואים שפאראד כפול אוהם הוא שנייה, ולכן ⁦RC⁩ הוא זמן." },
      topic: { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    },
    {
      tex: "1\\ \\text{F} = 1\\ \\frac{\\text{J}}{\\text{V}^2} = 1\\ \\frac{\\text{A}^2\\,\\text{s}^4}{\\text{kg}\\,\\text{m}^2}",
      text: { en: "From the energy, and in the base units of the SI.", he: "לפי האנרגיה, וביחידות הבסיס של ⁦SI⁩." },
    },
    {
      tex: "\\varepsilon_0 = 8.854\\times10^{-12}\\ \\text{F/m}",
      text: { en: "The permittivity of empty space is given in farads per metre. It fixes how large a conductor must be for a given capacitance.", he: "הפרמיטיביות של הריק נתונה בפאראד למטר. היא קובעת כמה גדול צריך להיות מוליך כדי להגיע לקיבול נתון." },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
  ],
  table: {
    title: { en: "From femtofarads to kilofarads", he: "מפמטו־פאראד עד קילו־פאראד" },
    intro: { en: "Typical sizes, and what 1 volt puts on such a capacitor.", he: "גדלים אופייניים, והמטען שוולט אחד מעביר לקבל כזה." },
    header: [{ en: "Unit", he: "יחידה" }, { en: "In farads", he: "בפאראד" }, { en: "Charge at 1 V", he: "מטען ב־⁦1 V⁩" }, { en: "Where you meet it", he: "איפה פוגשים אותה" }],
    rows: [
      [{ en: "1 femtofarad (fF)", he: "פמטו־פאראד אחד (⁦fF⁩)" }, "10⁻¹⁵ F", { en: "about 6200 electrons", he: "בערך 6200 אלקטרונים" }, { en: "Wiring inside chips", he: "חיווט בתוך שבבים" }],
      [{ en: "1 picofarad (pF)", he: "פיקו־פאראד אחד (⁦pF⁩)" }, "10⁻¹² F", { en: "about 6.2 million electrons", he: "בערך 6.2 מיליון אלקטרונים" }, { en: "Radio circuits, a ball of 1 cm radius", he: "מעגלי רדיו, כדור ברדיוס ⁦1 cm⁩" }],
      [{ en: "1 nanofarad (nF)", he: "ננו־פאראד אחד (⁦nF⁩)" }, "10⁻⁹ F", "1 nC", { en: "A pint-sized Leyden jar, 10 m of cable", he: "צנצנת ליידן של חצי ליטר בערך, ⁦10 m⁩ של כבל" }],
      [{ en: "1 microfarad (µF)", he: "מיקרו־פאראד אחד (⁦µF⁩)" }, "10⁻⁶ F", "1 µC", { en: "Coupling and filters in audio circuits", he: "צימוד ומסננים במעגלי שמע" }],
      [{ en: "1 millifarad (mF)", he: "מילי־פאראד אחד (⁦mF⁩)" }, "10⁻³ F", "1 mC", { en: "Smoothing in power supplies, written 1000 µF", he: "החלקת המתח בספקי כוח, נכתב ⁦1000 µF⁩" }],
      ["1 F", "1 F", "1 C", { en: "Small supercapacitors that keep a memory alive", he: "סופר־קבלים קטנים ששומרים על זיכרון פעיל" }],
      [{ en: "1 kilofarad (kF)", he: "קילו־פאראד אחד (⁦kF⁩)" }, "10³ F", "1000 C", { en: "Large supercapacitor cells", he: "תאים גדולים של סופר־קבלים" }],
    ],
  },
  timeline: [
    {
      year: "1837",
      title: { en: "Faraday and the insulator", he: "פאראדיי והמבודד" },
      text: { en: "[[person:michael-faraday|Michael Faraday]] shows that shellac and glass between two conductors raise the charge they hold, compared with air.", he: "[[person:michael-faraday|מייקל פאראדיי]] מראה ששלק וזכוכית בין שני מוליכים מגדילים את המטען שהם מחזיקים, בהשוואה לאוויר." },
    },
    {
      year: "1861",
      title: { en: "A name for charge", he: "שם למטען" },
      text: { en: "Latimer Clark and Charles Bright propose *farad* as the name of a unit of charge. A committee of the British Association begins to work out a full system of units the same year.", he: "לטימר קלארק וצ׳ארלס ברייט מציעים את *farad* כשם ליחידת מטען. באותה שנה מתחילה ועדה של האגודה הבריטית לבנות מערכת יחידות שלמה." },
    },
    {
      year: "1873",
      title: { en: "A unit of capacitance", he: "יחידה של קיבול" },
      text: { en: "By this year the meaning has moved from charge to capacitance. The practical units are fitted to the metric system, which [[person:james-clerk-maxwell|Maxwell]] and his colleagues on the British committee had worked on in the 1860s.", he: "עד השנה הזאת כבר עברה המשמעות ממטען לקיבול. היחידות המעשיות מותאמות למערכת המטרית, [[person:james-clerk-maxwell|שמקסוול]] ועמיתיו בוועדה הבריטית עבדו עליה בשנות ה־60 של המאה ה־19." },
    },
    {
      year: "1881",
      title: { en: "Paris", he: "פריז" },
      text: { en: "The electrical congress adopts the farad together with the ohm, volt, ampere and coulomb.", he: "קונגרס החשמל מאמץ את הפאראד יחד עם האוהם, הוולט, האמפר והקולון." },
    },
    {
      year: "1946",
      title: { en: "Today's wording", he: "הניסוח של היום" },
      text: { en: "The international committee for weights and measures defines the farad as the capacitance of a capacitor whose plates differ by 1 volt when charged by 1 coulomb. The present brochure of the SI still quotes this text.", he: "הוועדה הבין־לאומית למשקלות ולמידות מגדירה את הפאראד כקיבול של קבל שההפרש בין לוחותיו הוא וולט אחד כשהוא טעון בקולון אחד. חוברת ה־⁦SI⁩ הנוכחית עדיין מצטטת את הנוסח הזה." },
    },
  ],
  questions: [
    {
      question: { en: "How many microfarads are in a farad?", he: "כמה מיקרו־פאראד יש בפאראד?" },
      answer: { en: "One million. A farad is also a thousand million nanofarads and a million million picofarads.", he: "מיליון. בפאראד יש גם מיליארד ננו־פאראד, וגם מיליון מיליוני פיקו־פאראד." },
    },
    {
      question: { en: "Is 1 farad a lot?", he: "האם פאראד אחד הוא הרבה?" },
      answer: { en: "For most circuits, yes: it is thousands or millions of times more than they use. For a supercapacitor it is small. At 1 volt it holds half a joule, about enough to lift an apple by half a metre.", he: "לרוב המעגלים כן: הוא גדול פי אלפים או פי מיליונים ממה שהם צריכים. לסופר־קבל זה מעט. בוולט אחד הוא אוגר חצי ג׳אול, בערך מה שצריך כדי להרים תפוח בחצי מטר." },
    },
    {
      question: { en: "How long can a 1 farad capacitor power something?", he: "כמה זמן קבל של פאראד אחד יכול להפעיל משהו?" },
      answer: { en: "At a steady 10 milliamperes its voltage falls by 1 volt every 100 seconds. It could keep a small LED going for a few minutes, or a clock chip that draws a microampere for days.", he: "בזרם קבוע של 10 מילי־אמפר המתח שלו יורד בוולט אחד בכל 100 שניות. הוא יכול להאיר נורית ⁦LED⁩ קטנה במשך כמה דקות, או להפעיל במשך ימים שבב שעון שצורך מיקרו־אמפר." },
    },
    {
      question: { en: "What is the difference between a farad and a faraday?", he: "מה ההבדל בין ⁦farad⁩ ל־⁦faraday⁩?" },
      answer: { en: "The farad is a unit of capacitance. The faraday is an old unit of charge used in chemistry, the charge of one mole of electrons, about 96,485 coulombs. Both are named after the same man.", he: "פאראד הוא יחידה של קיבול. *faraday* הוא יחידת מטען ישנה מהכימיה: המטען של מול אחד של אלקטרונים, בערך 96,485 קולון. שתיהן קרויות על שם אותו אדם." },
    },
    {
      question: { en: "What does F/m mean?", he: "מה פירוש ⁦F/m⁩?" },
      answer: { en: "Farads per metre, the unit of [[term:permittivity|permittivity]]. Multiply it by an area and divide by a gap, and you have a capacitance.", he: "פאראד למטר, היחידה של [[term:permittivity|הפרמיטיביות]]. כפלו אותה בשטח, חלקו במרווח, וקיבלתם קיבול." },
    },
  ],
  related: ["capacitance-term", "capacitor", "coulomb-unit", "volt", "permittivity", "rc-time-constant", "ampere-unit", "dielectric-constant"],
  links: [
    {
      url: "https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf",
      label: { en: "The International System of Units, 9th edition, with the definition of 1946", he: "מערכת היחידות הבין־לאומית, מהדורה 9, עם ההגדרה מ־1946" },
      publisher: "BIPM",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/Legacy/circ/nbscircular60.pdf",
      label: { en: "Electric Units and Standards, with the resolutions of the congress of 1881", he: "יחידות חשמל ותקנים, עם ההחלטות של קונגרס 1881" },
      publisher: "US National Bureau of Standards",
    },
    {
      url: "https://museufaraday.tecnico.ulisboa.pt/~museufaraday.daemon/HistTecnology/History%20of%20the%20electrical%20units.pdf",
      label: { en: "History of the electrical units, with Clark's names and the 1881 congress", he: "תולדות יחידות החשמל, עם השמות של קלארק וקונגרס 1881" },
      publisher: "Museu Faraday, Técnico Lisboa",
    },
    {
      url: "https://en.wikipedia.org/wiki/Farad",
      label: { en: "The farad, its fractions and its history", he: "הפאראד, חלקיו ותולדותיו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.vocabulary.com/articles/dictionary/history-in-the-toolbox-the-vocabulary-of-electrical-units/",
      label: { en: "The names proposed by Clark and Bright", he: "השמות שהציעו קלארק וברייט" },
      publisher: "Vocabulary.com",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/14986/pg14986.txt",
      label: { en: "Faraday, Experimental Researches in Electricity, volume 1 (paragraphs 1252 to 1274)", he: "פאראדיי, מחקרים ניסויים בחשמל, כרך 1 (סעיפים 1252 עד 1274)" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Capacitor_types",
      label: { en: "Markings on capacitors", he: "סימונים על קבלים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electrolytic_capacitor",
      label: { en: "The thickness of the oxide film", he: "העובי של שכבת התחמוצת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Supercapacitor",
      label: { en: "Supercapacitors and the double layer", he: "סופר־קבלים והשכבה הכפולה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://maxwell.com/wp-content/uploads/2021/09/3003279.2_Final-DS_New-2.7V-3000F-Cell_20210406.pdf",
      label: { en: "Data sheet of a 3000 F, 2.7 V cell", he: "דף נתונים של תא של ⁦3000 F⁩ ו־⁦2.7 V⁩" },
      publisher: "Maxwell Technologies",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance",
      label: { en: "Capacitors and capacitance: plates, spheres, cables and the cell membrane", he: "קבלים וקיבול: לוחות, כדורים, כבלים וקרום התא" },
      publisher: "OpenStax",
    },
  ],
};
