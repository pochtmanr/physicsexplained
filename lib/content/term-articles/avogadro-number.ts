import type { TermArticle } from "./types";

export const avogadroNumber: TermArticle = {
  seo: {
    title: {
      en: "Avogadro's Number: What It Is and How It Was Measured",
      he: "מספר אבוגדרו: מה הוא ואיך מדדו אותו",
    },
    description: {
      en: "Avogadro's number, 6.02214076 × 10²³, is the number of particles in a mole. See how Perrin and a silicon sphere counted atoms, with two figures.",
      he: "מספר אבוגדרו, ⁦6.02214076 × 10²³⁩, הוא מספר החלקיקים במול. ראו איך פרן וכדור צורן ספרו אטומים, עם שני איורים אינטראקטיביים.",
    },
  },
  definition: [
    {
      en: "Avogadro's number is the number of particles in one mole of anything: exactly 6.02214076 × 10²³. It is a counting word, like a dozen, for things as small as atoms and molecules. With the unit “per mole” it is called the *Avogadro constant*, $N_A$.",
      he: "מספר אבוגדרו הוא מספר החלקיקים במול אחד של כל דבר: בדיוק ⁦6.02214076 × 10²³⁩. זו מילת ספירה, כמו תריסר, לדברים קטנים כמו אטומים ומולקולות. עם היחידה ״למול״ קוראים לו *קבוע אבוגדרו*, $N_A$.",
    },
    {
      en: "The number was chosen for convenience at the balance. An atom of carbon-12 has a mass of 12 atomic mass units, and a mole of them has a mass of 12 grams. A water molecule has a mass of 18 units, and a mole of water is 18 grams, about a tablespoonful. Avogadro's number is how many atomic mass units make a gram, so it carries you from single molecules to amounts you can pour.",
      he: "המספר נבחר כדי שיהיה נוח לשקול. לאטום פחמן־12 יש מסה של 12 יחידות מסה אטומית, ולמול של אטומים כאלה יש מסה של 12 גרם. למולקולת מים יש מסה של 18 יחידות, ומול מים הוא 18 גרם, בערך כף אחת. מספר אבוגדרו הוא מספר יחידות המסה האטומית שיש בגרם אחד, ולכן הוא מעביר אתכם ממולקולות בודדות לכמויות שאפשר למזוג.",
    },
    {
      en: "It is hard to feel how large it is. If you counted one molecule of that tablespoon of water every second, you would need about 19 million billion years, more than a million times the age of the universe.",
      he: "קשה להרגיש כמה הוא גדול. אילו ספרתם מולקולה אחת מאותה כף מים בכל שנייה, הייתם צריכים כ־19 מיליון מיליארד שנים, יותר מפי מיליון מגיל היקום.",
    },
    {
      en: "Nobody counts them one by one. A crystal makes it possible to count them all at once, because its atoms are stacked in identical cells. X-rays give the size of a cell and a balance gives the density. Try it with four crystals.",
      he: "אף אחד לא סופר אותן אחת אחת. גביש מאפשר לספור את כולן בבת אחת, כי האטומים שלו מסודרים בתאים זהים. קרני רנטגן נותנות את גודל התא, ומאזניים נותנים את הצפיפות. נסו עם ארבעה גבישים.",
    },
    {
      scene: "CrystalCountScene",
      caption: {
        en: "Counting the atoms of a mole with a crystal. The cube is the smallest part that repeats, and the tally shows how many atoms belong to it. Its volume and the density give its mass, and so the mass of one atom. Divide a mole by that. The crystals differ in everything, yet the last number is the same.",
        he: "ספירת האטומים במול בעזרת גביש. הקובייה היא החלק הקטן ביותר שחוזר על עצמו, והחישוב מראה כמה אטומים שייכים לה. הנפח שלה והצפיפות נותנים את המסה שלה, ומכאן את המסה של אטום אחד. חלקו בה את המסה של מול. הגבישים שונים זה מזה בכול, ובכל זאת המספר האחרון זהה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How Perrin made atoms count", he: "איך פרן גרם לאטומים להיספר" },
      blocks: [
        {
          en: "[[person:amedeo-avogadro|Amedeo Avogadro]] never knew the number that carries his name. In 1811 he proposed that equal volumes of gas, at the same temperature and pressure, hold equal numbers of molecules. That is why one number can serve for every gas, but it does not say what the number is. The first estimate came in 1865, nine years after his death, from [[person:josef-loschmidt|Josef Loschmidt]].",
          he: "[[person:amedeo-avogadro|אמדאו אבוגדרו]] מעולם לא ידע את המספר שנקרא על שמו. ב־1811 הוא הציע שבנפחים שווים של גז, באותה טמפרטורה ובאותו לחץ, יש מספר שווה של מולקולות. לכן מספר אחד יכול לשמש לכל הגזים, אבל זה לא אומר מהו המספר. האומדן הראשון הגיע ב־1865, תשע שנים אחרי מותו, מ[[person:josef-loschmidt|יוזף לושמידט]].",
        },
        {
          en: "At the start of the twentieth century some serious scientists still doubted that atoms existed. [[person:jean-baptiste-perrin|Jean Perrin]] found a way to see their effect. The air gets thinner with height because gravity pulls its molecules down while their thermal motion spreads them out. Perrin argued that tiny grains floating in water must do the same. They are far heavier than a molecule, so their “atmosphere” would be not kilometres deep but a fraction of a millimetre, and he could count them.",
          he: "בתחילת המאה העשרים עוד היו מדענים רציניים שפקפקו בקיומם של אטומים. [[person:jean-baptiste-perrin|ז׳אן פרן]] מצא דרך לראות את ההשפעה שלהם. האוויר נעשה דליל עם הגובה כי הכבידה מושכת את המולקולות שלו למטה, והתנועה התרמית מפזרת אותן. פרן טען שגרגירים זעירים שמרחפים במים חייבים להתנהג כך גם הם. הם כבדים בהרבה ממולקולה, ולכן עומק ה״אטמוספרה״ שלהם לא יהיה קילומטרים אלא שבריר של מילימטר, ואותם הוא יכול לספור.",
        },
        {
          scene: "PerrinHeightScene",
          caption: {
            en: "Perrin's grains thin out with height, like the air. The dots are his counts of 13,000 grains of resin, each 0.42 µm across, at four levels in water. The curve is what your choice of Avogadro's number predicts. If molecules were much smaller, the grains would all lie at the bottom.",
            he: "הגרגירים של פרן מתדללים עם הגובה, כמו האוויר. הנקודות הן הספירות שלו: 13,000 גרגירי שרף בקוטר ⁦0.42 µm⁩, בארבעה מפלסים במים. העקומה היא מה שמנבא מספר אבוגדרו שבחרתם. אילו המולקולות היו קטנות בהרבה, כל הגרגירים היו שוכבים בתחתית.",
          },
        },
        {
          en: "The number of grains halved about every 30 µm. From the grain's weight in water, that gives the thermal energy kT of a single particle. Large amounts of gas give the same thing for a whole mole, RT. The ratio of the two is Avogadro's number, and this series gave 7.05 × 10²³. The true value is 15% lower.",
          he: "מספר הגרגירים ירד בחצי בכל ⁦30 µm⁩ בערך. ממשקל הגרגיר במים מתקבלת האנרגיה התרמית ⁦kT⁩ של חלקיק אחד. כמויות גדולות של גז נותנות את אותו דבר למול שלם, ⁦RT⁩. היחס בין השתיים הוא מספר אבוגדרו, והסדרה הזאת נתנה ⁦7.05 × 10²³⁩. הערך הנכון נמוך ב־15%.",
        },
        {
          en: "One such result could be luck. Perrin's strength was that he had many. The jitter of the grains, the [[term:brownian-motion|Brownian motion]] that [[person:albert-einstein|Einstein]] had explained in 1905, gave the same number. So did the blue of the sky, the glow of hot bodies and the charge of the electron. The [[/thermodynamics/brownian-motion|topic on Brownian motion]] follows the jitter itself. In 1926 Perrin received the Nobel Prize in Physics, and the doubts about atoms were over.",
          he: "תוצאה אחת כזו יכולה להיות מזל. הכוח של פרן היה שהיו לו הרבה. הריצוד של הגרגירים, [[term:brownian-motion|התנועה הבראונית]] ש[[person:albert-einstein|איינשטיין]] הסביר ב־1905, נתן את אותו מספר. כך גם הכחול של השמיים, הזוהר של גופים חמים והמטען של האלקטרון. [[/thermodynamics/brownian-motion|הנושא על תנועה בראונית]] עוקב אחרי הריצוד עצמו. ב־1926 קיבל פרן את פרס נובל בפיזיקה, והספקות לגבי האטומים נגמרו.",
        },
      ],
    },
    {
      title: { en: "Perhaps the roundest objects ever made", he: "אולי העצמים העגולים ביותר שנוצרו" },
      blocks: [
        {
          en: "The most exact count used the crystal method on a grand scale. An international team grew a crystal in which 99.995% or more of the atoms were one isotope, silicon-28, and cut it into spheres of one kilogram. A sphere has no edges to chip, and its volume follows from its diameter alone.",
          he: "הספירה המדויקת ביותר השתמשה בשיטת הגביש בקנה מידה גדול. צוות בינלאומי גידל גביש ש־99.995% או יותר מהאטומים בו היו איזוטופ אחד, צורן־28, וחתך ממנו כדורים של קילוגרם אחד. לכדור אין פינות שיכולות להישבר, והנפח שלו נקבע לפי הקוטר בלבד.",
        },
        {
          picture: 0,
          size: [1600, 1245],
          works: "CrystalCountScene",
          caption: {
            en: "A one-kilogram silicon sphere of the Avogadro project. Master optician Achim Leistner inspects it at the Australian Centre for Precision Optics. The spheres are about 94 mm across. If one were as large as the Earth, its highest mountain would stand only 3 to 5 metres above its deepest valley. Photo: CSIRO, CC BY 3.0.",
            he: "כדור צורן של קילוגרם אחד מפרויקט אבוגדרו. האופטיקאי אכים לייסטנר בודק אותו במרכז האוסטרלי לאופטיקה מדויקת. קוטר הכדורים הוא ⁦94 mm⁩ בערך. אילו כדור כזה היה בגודל כדור הארץ, ההר הגבוה ביותר בו היה מתנשא רק 3 עד 5 מטרים מעל העמק העמוק ביותר. צילום: ⁦CSIRO, CC BY 3.0⁩.",
          },
        },
        {
          en: "Each sphere holds about 2.15 × 10²⁵ atoms. By 2015 the team knew the number to 2 parts in 100 million, as if they had counted the people on Earth and been wrong by no more than about 160.",
          he: "בכל כדור יש בערך ⁦2.15 × 10²⁵⁩ אטומים. ב־2015 ידע הצוות את המספר עד 2 חלקים ל־100 מיליון, כאילו ספרו את כל בני האדם בעולם וטעו ב־160 לכל היותר, בערך.",
        },
        {
          heading: { en: "Why it is exact now", he: "למה הוא מדויק עכשיו" },
        },
        {
          en: "Until 2019 a mole was the number of atoms in 12 grams of carbon-12, so its size had to be measured and always carried an error. On 20 May 2019 the definition was turned around. The number is fixed at 6.02214076 × 10²³, and a mole is that many particles. The digits were chosen to match the best measurements, so nothing in a laboratory changed. The uncertainty moved to the carbon: a mole of carbon-12 is now 12 grams to within less than one part in a billion, but no longer by definition.",
          he: "עד 2019 מול היה מספר האטומים ב־12 גרם של פחמן־12, ולכן היה צריך למדוד את גודלו, ותמיד הייתה בו שגיאה. ב־20 במאי 2019 ההגדרה התהפכה. המספר נקבע ל־⁦6.02214076 × 10²³⁩, ומול הוא מספר כזה של חלקיקים. הספרות נבחרו כך שיתאימו למדידות הטובות ביותר, ולכן במעבדה לא השתנה דבר. אי־הוודאות עברה לפחמן: מול של פחמן־12 הוא עדיין 12 גרם, עד פחות מחלק אחד למיליארד, אבל כבר לא לפי ההגדרה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "N = n\\,N_A",
      text: {
        en: "The number of particles N in n moles. Half a mole of water, 9 grams, holds 3.01 × 10²³ molecules.",
        he: "מספר החלקיקים N ב־n מולים. בחצי מול מים, 9 גרם, יש ⁦3.01 × 10²³⁩ מולקולות.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "m = \\frac{M}{N_A}",
      text: {
        en: "The mass of one particle, from the mass M of a mole. For water, 18.0 g divided by N_A is 2.99 × 10⁻²³ g.",
        he: "המסה של חלקיק אחד, מתוך המסה M של מול. למים, ⁦18.0 g⁩ חלקי ⁦N_A⁩ הם ⁦2.99 × 10⁻²³ g⁩.",
      },
    },
    {
      tex: "R = N_A\\,k",
      text: {
        en: "The gas constant belongs to a mole and the Boltzmann constant to one molecule. Avogadro's number is the step between them. Perrin measured k with his grains and divided.",
        he: "קבוע הגזים שייך למול, וקבוע בולצמן למולקולה אחת. מספר אבוגדרו הוא הצעד ביניהם. פרן מדד את k בעזרת הגרגירים שלו וחילק.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    },
    {
      tex: "N_A = \\frac{n\\,M}{\\rho\\,a^3}",
      text: {
        en: "The crystal count. Here n is the number of atoms in a cell of edge a, and ρ is the density. For silicon n = 8, a = 543.10 pm and ρ = 2.329 g/cm³.",
        he: "הספירה בגביש. כאן n הוא מספר האטומים בתא שצלעו a, ו־ρ היא הצפיפות. לצורן ⁦n = 8⁩, ⁦a = 543.10 pm⁩ ו־⁦ρ = 2.329 g/cm³⁩.",
      },
    },
    {
      tex: "F = N_A\\,e",
      text: {
        en: "The charge of a mole of electrons, 96,485 coulombs. It was known from electrolysis long before the charge e of one electron, so measuring e gave Avogadro's number too.",
        he: "המטען של מול אלקטרונים, 96,485 קולון. הוא היה ידוע מאלקטרוליזה הרבה לפני המטען e של אלקטרון אחד, ולכן מדידת e נתנה גם את מספר אבוגדרו.",
      },
    },
  ],
  table: {
    title: { en: "One number by many roads", he: "מספר אחד בדרכים רבות" },
    intro: {
      en: "The first seven rows are the values Perrin listed in his Nobel lecture in 1926. They come from quite different kinds of physics, and that agreement was the argument for atoms.",
      he: "שבע השורות הראשונות הן הערכים שפרן מנה בהרצאת הנובל שלו ב־1926. הם באים מתחומים שונים מאוד בפיזיקה, וההתאמה ביניהם הייתה הטיעון בעד אטומים.",
    },
    header: [
      { en: "What was measured", he: "מה נמדד" },
      { en: "Who", he: "מי" },
      { en: "N (10²³ per mole)", he: "N (⁦10²³⁩ למול)" },
    ],
    rows: [
      [{ en: "Grains thinning with height", he: "דילול גרגירים עם הגובה" }, { en: "Perrin", he: "פרן" }, "6.8"],
      [{ en: "Wandering of grains", he: "נדידת גרגירים" }, { en: "Perrin", he: "פרן" }, "6.4"],
      [{ en: "Turning of grains", he: "סיבוב גרגירים" }, { en: "Perrin", he: "פרן" }, "6.5"],
      [{ en: "Blue of the sky", he: "הכחול של השמיים" }, { en: "Bauer and Brillouin, Fowler", he: "באואר ובריואן, פאולר" }, "6.5"],
      [{ en: "Radiation of a black body", he: "קרינת גוף שחור" }, { en: "Theory of radiation", he: "תורת הקרינה" }, "6.4"],
      [{ en: "Charge of the electron", he: "מטען האלקטרון" }, { en: "Millikan", he: "מיליקן" }, "6.1"],
      [{ en: "Helium from radioactive decay", he: "הליום מהתפרקות רדיואקטיבית" }, { en: "Several", he: "כמה חוקרים" }, { en: "6.2 to 7.0", he: "6.2 עד 7.0" }],
      [{ en: "Silicon-28 sphere, 2015", he: "כדור צורן־28, 2015" }, { en: "Avogadro project", he: "פרויקט אבוגדרו" }, "6.02214076(12)"],
      [{ en: "Fixed by definition, 2019", he: "נקבע בהגדרה, 2019" }, { en: "The SI", he: "מערכת היחידות SI" }, "6.02214076"],
    ],
  },
  timeline: [
    {
      year: "1811",
      title: { en: "Equal volumes, equal numbers", he: "נפחים שווים, מספרים שווים" },
      text: {
        en: "Amedeo Avogadro proposes that equal volumes of any gases hold equal numbers of molecules.",
        he: "אמדאו אבוגדרו מציע שבנפחים שווים של גזים כלשהם יש מספר שווה של מולקולות.",
      },
    },
    {
      year: "1860",
      title: { en: "The idea is heard", he: "הרעיון נשמע" },
      text: {
        en: "Stanislao Cannizzaro argues for Avogadro's hypothesis at a congress of chemists in Karlsruhe, four years after Avogadro's death.",
        he: "סטניסלאו קניצארו מגן על השערת אבוגדרו בכינוס כימאים בקרלסרוהה, ארבע שנים אחרי מותו של אבוגדרו.",
      },
    },
    {
      year: "1865",
      title: { en: "The first estimate", he: "האומדן הראשון" },
      text: {
        en: "Josef Loschmidt uses the kinetic theory to estimate how many molecules there are in a cubic centimetre of gas.",
        he: "יוזף לושמידט משתמש בתאוריה הקינטית כדי לאמוד כמה מולקולות יש בסנטימטר מעוקב של גז.",
      },
    },
    {
      year: "1909",
      title: { en: "The name", he: "השם" },
      text: {
        en: "Jean Perrin publishes his counts of grains and proposes to call the number after Avogadro.",
        he: "ז׳אן פרן מפרסם את ספירות הגרגירים שלו ומציע לקרוא למספר על שם אבוגדרו.",
      },
    },
    {
      year: "1910",
      title: { en: "By way of the electron", he: "דרך האלקטרון" },
      text: {
        en: "[[person:robert-millikan|Robert Millikan]], with Harvey Fletcher, measures the charge of one electron. Divided into the charge of a mole of electrons, it gives a better value.",
        he: "[[person:robert-millikan|רוברט מיליקן]], עם הארווי פלטשר, מודד את המטען של אלקטרון אחד. כשמחלקים בו את המטען של מול אלקטרונים מתקבל ערך טוב יותר.",
      },
    },
    {
      year: "2015",
      title: { en: "The silicon spheres", he: "כדורי הצורן" },
      text: {
        en: "The Avogadro project reports 6.02214076 × 10²³ with an uncertainty of 2 parts in 100 million.",
        he: "פרויקט אבוגדרו מדווח על ⁦6.02214076 × 10²³⁩ עם אי־ודאות של 2 חלקים ל־100 מיליון.",
      },
    },
    {
      year: "2019",
      title: { en: "Fixed for good", he: "נקבע סופית" },
      text: {
        en: "From 20 May a mole is defined as exactly 6.02214076 × 10²³ particles.",
        he: "מ־20 במאי מול מוגדר כ־⁦6.02214076 × 10²³⁩ חלקיקים בדיוק.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the difference between Avogadro's number and the Avogadro constant?",
        he: "מה ההבדל בין מספר אבוגדרו לקבוע אבוגדרו?",
      },
      answer: {
        en: "The unit. The number is a plain count, 6.02214076 × 10²³. The constant is the same count per mole, 6.02214076 × 10²³ mol⁻¹, and it is the one that belongs in formulas where the amount is given in moles.",
        he: "היחידה. המספר הוא ספירה פשוטה, ⁦6.02214076 × 10²³⁩. הקבוע הוא אותה ספירה לכל מול, ⁦6.02214076 × 10²³ mol⁻¹⁩, והוא זה ששייך לנוסחאות שבהן הכמות נתונה במולים.",
      },
    },
    {
      question: { en: "Why this number and not a round one?", he: "למה דווקא המספר הזה ולא מספר עגול?" },
      answer: {
        en: "Because it was tied to the gram. Chemists wanted the mass of a mole in grams to equal the mass of one particle in atomic units, and the ratio between the two units happens to be 6.022 × 10²³. With pounds in place of grams the number would have been about 454 times larger.",
        he: "כי הוא נקשר לגרם. הכימאים רצו שהמסה של מול בגרמים תהיה שווה במספר למסה של חלקיק אחד ביחידות אטומיות, והיחס בין שתי היחידות הוא במקרה ⁦6.022 × 10²³⁩. עם ליברות במקום גרמים המספר היה גדול פי 454 בערך.",
      },
    },
    {
      question: { en: "How many molecules are there in a glass of water?", he: "כמה מולקולות יש בכוס מים?" },
      answer: {
        en: "A glass of 200 grams is 200 / 18.0 = 11.1 moles. Multiply by Avogadro's number and you get 6.7 × 10²⁴ molecules.",
        he: "כוס של 200 גרם היא ⁦200 / 18.0 = 11.1⁩ מולים. כפול מספר אבוגדרו מתקבלות ⁦6.7 × 10²⁴⁩ מולקולות.",
      },
    },
    {
      question: { en: "Can Avogadro's number still change?", he: "האם מספר אבוגדרו עוד יכול להשתנות?" },
      answer: {
        en: "Not by measurement. Since 2019 it is part of the definition of the mole. Better experiments now improve what we know about the masses of atoms instead.",
        he: "לא בעקבות מדידה. מאז 2019 הוא חלק מהגדרת המול. ניסויים טובים יותר משפרים עכשיו את מה שידוע על המסות של האטומים.",
      },
    },
  ],
  related: ["gas-constant", "boltzmann-constant", "ideal-gas-law", "brownian-motion", "kinetic-theory", "boltzmann-factor"],
  links: [
    {
      url: "https://www.bipm.org/en/si-base-units/mole",
      label: { en: "The mole", he: "המול" },
      publisher: "BIPM",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?na",
      label: { en: "Avogadro constant, CODATA value", he: "קבוע אבוגדרו, ערך ⁦CODATA⁩" },
      publisher: "NIST",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1926/perrin/lecture/",
      label: { en: "Jean Perrin, Discontinuous structure of matter, Nobel lecture", he: "ז׳אן פרן, המבנה הלא רציף של החומר, הרצאת נובל" },
      publisher: "NobelPrize.org",
    },
    {
      url: "https://fr.wikisource.org/wiki/Mouvement_brownien_et_r%C3%A9alit%C3%A9_mol%C3%A9culaire",
      label: { en: "Perrin, Mouvement brownien et réalité moléculaire, 1909, in French", he: "פרן, תנועה בראונית וממשות מולקולרית, 1909, בצרפתית" },
      publisher: "Wikisource",
    },
    {
      url: "https://www.nist.gov/si-redefinition/kilogram/kilogram-silicon-spheres-and-international-avogadro-project",
      label: { en: "Silicon spheres and the International Avogadro Project", he: "כדורי צורן ופרויקט אבוגדרו הבינלאומי" },
      publisher: "NIST",
    },
    {
      url: "https://arxiv.org/abs/1512.05642",
      label: { en: "Improved measurement results for the Avogadro constant using a silicon-28 crystal", he: "מדידה משופרת של קבוע אבוגדרו בעזרת גביש צורן־28" },
      publisher: "Metrologia, 2015",
    },
    {
      url: "https://arxiv.org/abs/1010.2317",
      label: { en: "Counting the atoms in a silicon-28 crystal", he: "ספירת האטומים בגביש צורן־28" },
      publisher: "Andreas et al., 2011",
    },
    {
      url: "https://www.scientificamerican.com/article/how-was-avogadros-number/",
      label: { en: "How was Avogadro's number determined?", he: "איך נקבע מספר אבוגדרו?" },
      publisher: "Scientific American",
    },
  ],
};
