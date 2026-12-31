import type { TermArticle } from "./types";

const BEC = { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" } as const;
const STATS = { branchSlug: "thermodynamics", topicSlug: "bose-and-fermi-statistics" } as const;

export const boseEinsteinCondensate: TermArticle = {
  seo: {
    title: { en: "What Is a Bose–Einstein Condensate? Meaning and Examples", he: "מהו עיבוי בוז–איינשטיין? הסבר פשוט ודוגמאות" },
    description: { en: "A Bose–Einstein condensate is a cloud of atoms that share one quantum state and move as one wave. What it looks like, what it is made of, how cold it is.", he: "עיבוי בוז–איינשטיין הוא ענן של אטומים שחולקים מצב קוונטי אחד ונעים כגל אחד. איך הוא נראה, ממה הוא עשוי וכמה הוא קר." },
  },
  definition: [
    { en: "A Bose–Einstein condensate is matter in which a large part of all the particles share one and the same quantum state, the one with the lowest energy. They no longer move each in its own way. Together they behave like a single wave. The best known condensates are clouds of atoms, cooled to about a millionth of a degree above absolute zero.", he: "עיבוי בוז–איינשטיין הוא חומר שבו חלק גדול מכל החלקיקים חולקים אותו מצב קוונטי עצמו, זה שהאנרגיה שלו היא הנמוכה ביותר. הם כבר לא נעים כל אחד בדרכו. יחד הם מתנהגים כמו גל אחד. העיבויים הידועים ביותר הם ענני אטומים, שקוררו למיליונית המעלה בערך מעל האפס המוחלט." },
    { en: "In any gas each atom is on one of many energy levels. Only [[term:spin|bosons]], particles with whole-number spin, may crowd onto the same one. In the figure 2,000 atoms sit in a trap whose levels are evenly spaced like the rungs of a ladder. At 30 nK there is enough thermal energy to climb about six rungs, and yet 80% of the atoms are on the lowest.", he: "בכל גז נמצא כל אטום באחת מרמות אנרגיה רבות. רק [[term:spin|בוזונים]], חלקיקים שהספין שלהם שלם, יכולים להצטופף באותה רמה. באיור יושבים 2,000 אטומים במלכודת שהרמות שלה מסודרות במרווחים שווים, כמו שלבים של סולם. ב־⁦30 nK⁩ יש די אנרגיה תרמית כדי לטפס בערך שישה שלבים, ובכל זאת 80% מהאטומים נמצאים בשלב הנמוך ביותר." },
    {
      scene: "TrapLevelsScene",
      caption: { en: "Most of the atoms on one level, although it is warm enough to climb. Each bar shows how many of 2,000 atoms are on one level of a trap. Change the temperature, then count the same atoms as if each had a name.", he: "רוב האטומים ברמה אחת, אף שחם מספיק כדי לטפס. כל עמודה מראה כמה מתוך 2,000 אטומים נמצאים ברמה אחת של המלכודת. שנו את הטמפרטורה, ואז ספרו את אותם אטומים כאילו לכל אחד יש שם." },
    },
    { en: "So a condensate is not simply a gas that has frozen into its lowest state. If the atoms could be told apart, only six or seven of the 2,000 would be there at the same temperature. The pile comes from the way identical bosons are counted. It appears suddenly, at a critical temperature, as water vapour begins to condense at its dew point. That is where the name comes from.", he: "עיבוי הוא אפוא לא סתם גז שקפא במצב הנמוך ביותר שלו. אילו היה אפשר להבחין בין האטומים, רק שישה או שבעה מתוך ה־2,000 היו שם באותה טמפרטורה. הערמה נוצרת מהדרך שבה סופרים בוזונים זהים. היא מופיעה בבת אחת, בטמפרטורה קריטית, כמו שאדי מים מתחילים להתעבות בנקודת הטל. מכאן השם." },
  ],
  sections: [
    {
      title: { en: "What it looks like", he: "איך הוא נראה" },
      blocks: [
        { en: "Through a camera a condensate is a small dense spot in a thinner cloud. The first one, made in Boulder, Colorado, on 5 June 1995, had about 2,000 atoms of rubidium-87 and was some 20 µm across. Everything in it is still a gas, and an extremely thin one: more than a hundred thousand times thinner than air. There is no liquid and nothing solid. What has condensed is the motion, not the density.", he: "במצלמה עיבוי נראה ככתם קטן וצפוף בתוך ענן דליל יותר. הראשון, שנוצר בבולדר שבקולורדו ב־5 ביוני 1995, הכיל כ־2,000 אטומים של רובידיום־87, ורוחבו היה כ־⁦20 µm⁩. כל מה שיש בו הוא עדיין גז, ודליל ביותר: פי יותר ממאה אלף דליל מהאוויר. אין שם נוזל ואין שום דבר מוצק. מה שהתעבה הוא התנועה, לא הצפיפות." },
        { en: "One sees the condensate best when the trap is switched off. The warm atoms fly apart in all directions, while the condensed ones, which had hardly any speed, stay together much longer. How the pictures are made and read is shown in [[/thermodynamics/bose-einstein-condensation|the topic on Bose–Einstein condensation]].", he: "הכי טוב רואים את העיבוי כשמכבים את המלכודת. האטומים החמים מתפזרים לכל הכיוונים, והאטומים שבעיבוי, שכמעט לא הייתה להם מהירות, נשארים יחד זמן רב יותר. איך מצלמים את התמונות ואיך קוראים אותן מוסבר ב[[/thermodynamics/bose-einstein-condensation|עמוד על עיבוי בוז–איינשטיין]]." },
      ],
    },
    {
      title: { en: "Atoms that act as one wave", he: "אטומים שפועלים כגל אחד" },
      blocks: [
        { en: "Every moving atom has a wave, as [[person:louis-de-broglie|Louis de Broglie]] proposed (see [[term:matter-wave|matter wave]]). In an ordinary gas these waves are all out of step. In a condensate they are in step from one end of the cloud to the other, as the light in a laser beam is.", he: "לכל אטום שנע יש גל, כפי שהציע [[person:louis-de-broglie|לואי דה ברויי]] (ראו [[term:matter-wave|גל חומר]]). בגז רגיל הגלים האלה לא מתואמים זה עם זה. בעיבוי הם צועדים יחד מקצה אחד של הענן ועד הקצה האחר, כמו האור באלומת לייזר." },
        { en: "This can be seen directly. In 1997 [[person:wolfgang-ketterle|Wolfgang Ketterle]] and his group at MIT made two sodium condensates some 40 to 50 µm apart, switched off the trap and let them run into each other. Where they overlapped, stripes appeared, about 15 µm from one to the next. In the dark stripes there were far fewer atoms than either cloud alone would have put there. Two warm clouds would just have added up.", he: "אפשר לראות את זה ישירות. ב־1997 יצרו [[person:wolfgang-ketterle|וולפגנג קטרלה]] והקבוצה שלו ב־⁦MIT⁩ שני עיבויי נתרן במרחק של 40 עד ⁦50 µm⁩ זה מזה, כיבו את המלכודת ונתנו להם להיכנס זה לתוך זה. במקום שבו חפפו הופיעו פסים, במרחק של כ־⁦15 µm⁩ מאחד לבא אחריו. בפסים הכהים היו הרבה פחות אטומים ממה שכל אחד מהעננים לבדו היה שם בהם. שני עננים חמים היו פשוט מצטברים." },
        {
          scene: "CondensateFringesScene",
          caption: { en: "Two condensates that meet make stripes; two warm clouds do not. The picture shows the density of sodium atoms after the trap is switched off. Change the distance and the time, and repeat the experiment to see what stays the same.", he: "שני עיבויים שנפגשים יוצרים פסים; שני עננים חמים לא. התמונה מראה את הצפיפות של אטומי נתרן אחרי כיבוי המלכודת. שנו את המרחק ואת הזמן, וחזרו על הניסוי כדי לראות מה לא משתנה." },
        },
        { en: "The stripes are $ht/(md)$ apart, where $d$ is the distance at the start and $t$ the time since then. Their position is another matter. Each run puts them somewhere else, because two condensates that were made separately have no agreed phase. It is only settled when they are looked at.", he: "המרחק בין הפסים הוא $ht/(md)$, כאשר $d$ הוא המרחק בהתחלה ו־$t$ הזמן שעבר מאז. המקום שלהם הוא עניין אחר. בכל ניסוי הם מופיעים במקום אחר, כי לשני עיבויים שנוצרו בנפרד אין הפרש מופע מוסכם. הוא נקבע רק כשמסתכלים עליהם." },
      ],
    },
    {
      title: { en: "What can condense", he: "מה יכול להתעבות" },
      blocks: [
        { en: "The particles must be bosons. An atom counts as one particle, and it is a boson if its protons, neutrons and electrons are even in number together. Fermions cannot share a state, but two of them can join, and the pair is a boson. In 2003 three groups made condensates of such molecules from fermionic atoms.", he: "החלקיקים חייבים להיות בוזונים. אטום נחשב לחלקיק אחד, והוא בוזון אם מספר הפרוטונים, הנייטרונים והאלקטרונים שלו יחד הוא זוגי. פרמיונים לא יכולים לחלוק מצב, אבל שניים מהם יכולים להתחבר, והזוג הוא בוזון. ב־2003 יצרו שלוש קבוצות עיבויים של מולקולות כאלה מאטומים פרמיוניים." },
        { en: "Light can do it too. A laser beam is not a condensate in this sense, because its photons are not in thermal balance. In 2010 a group in Bonn trapped photons between two curved mirrors with a dye, which gave and took them until they had the temperature of the room. From about 77,000 photons on, the extra ones all went into the lowest state, at 300 K. The effective mass of a photon there is tiny, and light particles condense at high temperatures.", he: "גם אור יכול. אלומת לייזר אינה עיבוי במובן הזה, כי הפוטונים שלה לא נמצאים בשיווי משקל תרמי. ב־2010 לכדה קבוצה בבון פוטונים בין שתי מראות מעוקלות יחד עם צבען, שבלע ופלט אותם עד שהייתה להם טמפרטורת החדר. מ־77,000 פוטונים בערך והלאה נכנסו כל הנוספים למצב הנמוך ביותר, ב־⁦300 K⁩. המסה האפקטיבית של פוטון שם זעירה, וחלקיקים קלים מתעבים בטמפרטורות גבוהות." },
        { en: "Below 2.17 K liquid helium-4 also contains a condensate, but a small one. Near absolute zero, where the whole liquid flows without friction, only about 7% of the atoms are in the lowest state. The atoms push on one another so strongly that the rest are knocked out of it. Being [[term:superfluidity|superfluid]] and being condensed are therefore two different things.", he: "מתחת ל־⁦2.17 K⁩ יש עיבוי גם בהליום־4 נוזלי, אבל קטן. ליד האפס המוחלט, כשכל הנוזל זורם בלי חיכוך, רק כ־7% מהאטומים נמצאים במצב הנמוך ביותר. האטומים דוחפים זה את זה בחוזקה כזאת שהשאר נזרקים ממנו. להיות [[term:superfluidity|נוזל־על]] ולהיות מעובה הם אפוא שני דברים שונים." },
      ],
    },
    {
      title: { en: "How it is made, and what for", he: "איך יוצרים אותו, ולשם מה" },
      blocks: [
        { en: "A vapour is caught and precooled with lasers (see [[term:laser-cooling|laser cooling]]), held by magnets or by a beam of light, and then cooled by [[term:evaporative-cooling|evaporation]]: the fastest atoms are let go. The gas has to stay thin throughout. In a dense gas at such temperatures atoms would meet three at a time, form molecules and end up as a solid. The condensate is not the final state of the matter, only a state that lasts long enough, usually from seconds to minutes.", he: "לוכדים אדים ומקררים אותם תחילה בלייזרים (ראו [[term:laser-cooling|קירור בלייזר]]), מחזיקים אותם במגנטים או באלומת אור, ואז מקררים ב[[term:evaporative-cooling|אידוי]]: נותנים לאטומים המהירים ביותר לצאת. הגז חייב להישאר דליל לאורך כל הדרך. בגז צפוף בטמפרטורות כאלה היו אטומים נפגשים בשלשות, יוצרים מולקולות ונעשים בסוף למוצק. העיבוי אינו המצב הסופי של החומר, אלא רק מצב שנמשך די זמן, בדרך כלל משניות ועד דקות." },
        { en: "A condensate is a model one can adjust. Its atoms can be made to attract or repel each other, and light can hold them in a pattern like that of a crystal. Physicists use it to study superfluid flow, whirls and problems of solids that are too hard to calculate. Its waves can also measure acceleration and gravity. For this, condensates have been made on a rocket in space and aboard the International Space Station, where they can float for longer than on the ground.", he: "עיבוי הוא מודל שאפשר לכוון. אפשר לגרום לאטומים שלו למשוך או לדחות זה את זה, ואור יכול להחזיק אותם בתבנית כמו של גביש. הפיזיקאים חוקרים בעזרתו זרימה של נוזל־על, מערבולות ובעיות של מוצקים שקשה מדי לחשב. הגלים שלו יכולים גם למדוד תאוצה וכבידה. לשם כך יצרו עיבויים על רקטה בחלל ובתחנת החלל הבין־לאומית, שבה הם יכולים לרחף זמן רב יותר מאשר על הקרקע." },
      ],
    },
  ],
  formulas: [
    {
      tex: "n\\,\\lambda^3 = 2.612",
      text: { en: "A uniform gas begins to condense when this many atoms share a cube with sides of one thermal wavelength λ. n is the number of atoms in a unit of volume.", he: "גז אחיד מתחיל להתעבות כשמספר כזה של אטומים חולקים קובייה שהצלע שלה היא אורך גל תרמי אחד, λ. ‏n הוא מספר האטומים ביחידת נפח." },
      topic: BEC,
    },
    {
      tex: "k_BT_c = 0.94\\,h f\\,N^{1/3}",
      text: { en: "Critical temperature of N atoms in a trap in which they swing f times a second, if they do not push on one another. For the trap in the figure, with 2,000 atoms and 100 Hz, it is 57 nK. The trap of 1995 was a different one.", he: "הטמפרטורה הקריטית של N אטומים במלכודת שבה הם מתנדנדים f פעמים בשנייה, אם הם לא דוחפים זה את זה. למלכודת שבאיור, עם 2,000 אטומים ו־⁦100 Hz⁩, היא ⁦57 nK⁩. המלכודת של 1995 הייתה אחרת." },
      topic: BEC,
    },
    {
      tex: "N_0 = \\frac{1}{e^{(E_0-\\mu)/k_BT} - 1}",
      text: { en: "Number of bosons in the lowest state, with energy E₀. It becomes huge when the chemical potential μ comes up close below E₀.", he: "מספר הבוזונים במצב הנמוך ביותר, שהאנרגיה שלו ⁦E₀⁩. הוא נעשה עצום כשהפוטנציאל הכימי μ מתקרב מלמטה אל ⁦E₀⁩." },
      topic: STATS,
    },
    {
      tex: "\\Lambda = \\frac{h\\,t}{m\\,d}",
      text: { en: "Distance between the stripes where two condensates overlap. With sodium, 46 µm and 40 ms it is 15 µm.", he: "המרחק בין הפסים במקום שבו שני עיבויים חופפים. לנתרן, ל־⁦46 µm⁩ ול־⁦40 ms⁩ הוא ⁦15 µm⁩." },
    },
  ],
  table: {
    title: { en: "Condensates of different kinds", he: "עיבויים מסוגים שונים" },
    intro: { en: "Approximate temperature and size, as reported by the groups that made them.", he: "טמפרטורה וגודל בקירוב, כפי שדיווחו הקבוצות שיצרו אותם." },
    header: [{ en: "Made of", he: "ממה הוא עשוי" }, { en: "Year", he: "שנה" }, { en: "Temperature", he: "טמפרטורה" }, { en: "Particles", he: "חלקיקים" }],
    rows: [
      [{ en: "Rubidium-87 atoms, Boulder", he: "אטומי רובידיום־87, בולדר" }, "1995", "170 nK", { en: "about 2,000", he: "כ־2,000" }],
      [{ en: "Sodium-23 atoms, MIT", he: "אטומי נתרן־23, ⁦MIT⁩" }, "1995", "2 µK", { en: "up to 500,000", he: "עד 500,000" }],
      [{ en: "Hydrogen atoms, MIT", he: "אטומי מימן, ⁦MIT⁩" }, "1998", "50 µK", "10⁹"],
      [{ en: "Photons in a dye, Bonn", he: "פוטונים בצבען, בון" }, "2010", "300 K", { en: "from 77,000", he: "מ־77,000" }],
      [{ en: "Rubidium-87 atoms, on a rocket in space", he: "אטומי רובידיום־87, על רקטה בחלל" }, "2017", { en: "about 100 nK", he: "כ־⁦100 nK⁩" }, "–"],
      [{ en: "Sodium–caesium molecules, New York", he: "מולקולות נתרן–צזיום, ניו יורק" }, "2024", "6 nK", { en: "about 200", he: "כ־200" }],
    ],
  },
  timeline: [
    {
      year: "1924",
      title: { en: "A new way of counting", he: "דרך חדשה לספור" },
      text: { en: "[[person:satyendra-nath-bose|Satyendra Nath Bose]] derives the law of thermal radiation by counting photons as identical. [[person:albert-einstein|Albert Einstein]] has the paper published and applies the idea to atoms.", he: "[[person:satyendra-nath-bose|סאטינדרה נאת בוז]] גוזר את חוק קרינת החום מספירה של פוטונים כחלקיקים זהים. [[person:albert-einstein|אלברט איינשטיין]] דואג לפרסום המאמר ומחיל את הרעיון על אטומים." },
    },
    {
      year: "1925",
      title: { en: "The prediction", he: "התחזית" },
      text: { en: "Einstein finds that below a certain temperature a growing part of the atoms must gather in the lowest state.", he: "איינשטיין מוצא שמתחת לטמפרטורה מסוימת חלק הולך וגדל מהאטומים חייב להתאסף במצב הנמוך ביותר." },
    },
    {
      year: "1938",
      title: { en: "A first example", he: "דוגמה ראשונה" },
      text: { en: "Fritz London proposes that superfluid helium has to do with this condensation. Until then it had, as he put it, “the reputation of having only a purely imaginary existence”.", he: "פריץ לונדון מציע שהליום נוזלי־על קשור לעיבוי הזה. עד אז היה לעיבוי, כדבריו, ״שם של דבר שקיומו דמיוני בלבד״." },
    },
    {
      year: "1995",
      title: { en: "The first gases", he: "הגזים הראשונים" },
      text: { en: "On 5 June [[person:eric-cornell|Eric Cornell]] and [[person:carl-wieman|Carl Wieman]] see a condensate of rubidium in Boulder. Ketterle’s group follows with sodium in late September.", he: "ב־5 ביוני רואים [[person:eric-cornell|אריק קורנל]] ו[[person:carl-wieman|קרל וימן]] עיבוי של רובידיום בבולדר. הקבוצה של קטרלה מצליחה אחריהם עם נתרן בסוף ספטמבר." },
    },
    {
      year: "1997",
      title: { en: "Two waves cross", he: "שני גלים נפגשים" },
      text: { en: "The MIT group publishes the stripes of two overlapping condensates.", he: "הקבוצה מ־⁦MIT⁩ מפרסמת את הפסים של שני עיבויים חופפים." },
    },
    {
      year: "2001",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: { en: "Cornell, Ketterle and Wieman share the prize in physics.", he: "קורנל, קטרלה ווימן חולקים את הפרס בפיזיקה." },
    },
    {
      year: "2017",
      title: { en: "In space", he: "בחלל" },
      text: { en: "On 23 January a German rocket carries an experiment up from northern Sweden, and it makes the first condensate in space.", he: "ב־23 בינואר נושאת רקטה גרמנית ניסוי מצפון שוודיה, והוא יוצר את העיבוי הראשון בחלל." },
    },
    {
      year: "2024",
      title: { en: "Molecules with two ends", he: "מולקולות עם שני קצוות" },
      text: { en: "Sebastian Will’s group in New York publishes a condensate of sodium–caesium molecules, which act on each other over long distances.", he: "הקבוצה של סבסטיאן ויל בניו יורק מפרסמת עיבוי של מולקולות נתרן–צזיום, שפועלות זו על זו ממרחק רב." },
    },
  ],
  questions: [
    {
      question: { en: "What is a Bose–Einstein condensate in simple words?", he: "מהו עיבוי בוז–איינשטיין במילים פשוטות?" },
      answer: { en: "A cloud of atoms so cold that most of them do exactly the same thing. They share one quantum state and act like one wave, not like many small balls.", he: "ענן של אטומים קר כל כך שרובם עושים בדיוק אותו דבר. הם חולקים מצב קוונטי אחד ומתנהגים כמו גל אחד, לא כמו הרבה כדורים קטנים." },
    },
    {
      question: { en: "Is a Bose–Einstein condensate a state of matter?", he: "האם עיבוי בוז–איינשטיין הוא מצב צבירה?" },
      answer: { en: "It is often called the fifth one, after solid, liquid, gas and plasma. The number should not be taken seriously, since many other states are known, but the change into it is a true [[term:phase-transition|phase transition]].", he: "לעיתים קרובות קוראים לו מצב הצבירה החמישי, אחרי מוצק, נוזל, גז ופלזמה. את המספר לא כדאי לקחת ברצינות, כי מוכרים עוד מצבים רבים, אבל המעבר אליו הוא [[term:phase-transition|מעבר פאזה]] אמיתי." },
    },
    {
      question: { en: "How cold is a Bose–Einstein condensate?", he: "כמה קר עיבוי בוז–איינשטיין?" },
      answer: { en: "Clouds of atoms condense between some tens of nanokelvin and a few microkelvin. The first was at about 170 nK, far colder than empty space at 2.725 K. Lighter particles condense at higher temperatures, and photons between mirrors do so at room temperature.", he: "ענני אטומים מתעבים בין כמה עשרות ננו־קלווינים לכמה מיקרו־קלווינים. הראשון היה בטמפרטורה של כ־⁦170 nK⁩, קר בהרבה מהחלל הריק, שנמצא ב־⁦2.725 K⁩. חלקיקים קלים יותר מתעבים בטמפרטורות גבוהות יותר, ופוטונים בין מראות מתעבים בטמפרטורת החדר." },
    },
    {
      question: { en: "Is a Bose–Einstein condensate the same as a superfluid?", he: "האם עיבוי בוז–איינשטיין הוא אותו דבר כמו נוזל־על?" },
      answer: { en: "No. The first word says that many particles share a state, the second that a fluid flows without friction. Superfluid helium has only about 7% of its atoms in the shared state. And a condensate of atoms that did not act on each other at all would not be a superfluid.", he: "לא. המונח הראשון אומר שחלקיקים רבים חולקים מצב, והשני שזורם נע בלי חיכוך. בהליום נוזלי־על רק כ־7% מהאטומים נמצאים במצב המשותף. ועיבוי של אטומים שלא פועלים זה על זה כלל לא היה נוזל־על." },
    },
    {
      question: { en: "Does a Bose–Einstein condensate occur in nature?", he: "האם עיבוי בוז–איינשטיין קיים בטבע?" },
      answer: { en: "Not as a cloud of atoms, as far as anyone knows. No natural place that we know is as cold as that. Condensates may exist inside neutron stars, but nobody has observed one directly.", he: "לא כענן של אטומים, ככל שידוע. שום מקום טבעי שאנחנו מכירים אינו קר כל כך. ייתכן שיש עיבויים בתוך כוכבי נייטרונים, אבל איש לא ראה אחד כזה ישירות." },
    },
  ],
  related: ["bose-einstein-distribution", "thermal-de-broglie-wavelength", "superfluidity", "evaporative-cooling", "laser-cooling", "absolute-zero", "matter-wave", "ground-state"],
  links: [
    { url: "https://www.aps.org/apsnews/2004/06/june-5-1995-first-bose-einstein-condensate", label: { en: "June 5, 1995: the first Bose–Einstein condensate", he: "5 ביוני 1995: עיבוי בוז–איינשטיין הראשון" }, publisher: "American Physical Society" },
    { url: "https://www.nobelprize.org/uploads/2018/06/cornellwieman-lecture.pdf", label: { en: "Cornell and Wieman, Nobel lecture (2001)", he: "קורנל ווימן, הרצאת נובל (2001)" }, publisher: "Nobel Foundation" },
    { url: "https://www.nobelprize.org/uploads/2018/06/ketterle-lecture.pdf", label: { en: "Ketterle, Nobel lecture (2001): the sodium condensate and its waves", he: "קטרלה, הרצאת נובל (2001): עיבוי הנתרן והגלים שלו" }, publisher: "Nobel Foundation" },
    { url: "https://physics.byu.edu/docs/publication/612", label: { en: "Davis and others, Bose–Einstein condensation in a gas of sodium atoms (1995)", he: "דייוויס ואחרים, עיבוי בוז–איינשטיין בגז של אטומי נתרן (1995)" }, publisher: "Physical Review Letters" },
    { url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week4/InterferingBECs.pdf", label: { en: "Andrews and others, Observation of interference between two Bose condensates (1997)", he: "אנדרוז ואחרים, תצפית בהתאבכות בין שני עיבויי בוז (1997)" }, publisher: "Science" },
    { url: "https://arxiv.org/abs/physics/9809017", label: { en: "Fried and others, Bose–Einstein condensation of atomic hydrogen (1998)", he: "פריד ואחרים, עיבוי בוז–איינשטיין של מימן אטומי (1998)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1007.4088", label: { en: "Klaers and others, Bose–Einstein condensation of photons (2010)", he: "קלרס ואחרים, עיבוי בוז–איינשטיין של פוטונים (2010)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/1806.06679", label: { en: "Becker and others, Bose–Einstein condensation in space (2018)", he: "בקר ואחרים, עיבוי בוז–איינשטיין בחלל (2018)" }, publisher: "arXiv" },
    { url: "https://arxiv.org/abs/2312.10965", label: { en: "Bigagli and others, a condensate of dipolar molecules (published 2024)", he: "ביגאלי ואחרים, עיבוי של מולקולות דיפוליות (פורסם ב־2024)" }, publisher: "arXiv" },
    { url: "https://physicstoday.aip.org/news/a-bose-einstein-condensate-of-dipolar-molecules", label: { en: "About 200 molecules in the first molecular condensate of this kind", he: "כ־200 מולקולות בעיבוי המולקולרי הראשון מהסוג הזה" }, publisher: "Physics Today" },
    { url: "https://en.wikipedia.org/wiki/Bose%E2%80%93Einstein_condensate", label: { en: "Bose–Einstein condensate: history and kinds", he: "עיבוי בוז–איינשטיין: היסטוריה וסוגים" }, publisher: "Wikipedia" },
  ],
};
