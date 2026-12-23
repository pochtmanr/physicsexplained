import type { TermArticle } from "./types";

export const adiabaticDemagnetisation: TermArticle = {
  seo: {
    title: {
      en: "Adiabatic Demagnetisation: How a Magnet Cools to 0.05 K",
      he: "דה־מגנטיזציה אדיאבטית: איך מגנט מקרר עד ⁦0.05 K⁩",
    },
    description: {
      en: "Line up the spins of a salt in a magnet, cut off the heat, lower the field, and the salt goes cold. See the entropy graph, the steps and the records.",
      he: "מיישרים את הספינים של מלח במגנט, מנתקים אותו מהחום ומורידים את השדה, והמלח מתקרר. ראו את גרף האנטרופיה, את הצעדים ואת השיאים.",
    },
  },
  definition: [
    {
      en: "Adiabatic demagnetisation, also called *magnetic cooling*, is a way to reach temperatures far below 1 kelvin by switching off a magnet. A material full of tiny atomic magnets is magnetised while something cold carries its heat away, then cut off from its surroundings, and as the field is lowered its temperature falls with it.",
      he: "דה־מגנטיזציה אדיאבטית, או *קירור מגנטי*, היא דרך להגיע לטמפרטורות הרבה מתחת לקלווין אחד באמצעות כיבוי של מגנט. ממגנטים חומר מלא במגנטים אטומיים זעירים בזמן שמשהו קר מרחיק ממנו את החום, מנתקים אותו מהסביבה, וכשמורידים את השדה הטמפרטורה שלו יורדת יחד איתו.",
    },
    {
      en: "What moves is disorder, measured by [[term:entropy|entropy]]. Each atomic magnet, or *spin*, can point in several directions. With no field the directions are random and the entropy is high. A strong field lines the spins up and the entropy drops. The word *adiabatic* means that in the second half no heat gets in or out, as in any [[term:adiabatic-process|adiabatic process]], so the total entropy has to stay as low as the magnet left it. Without the field, only a much colder material has an entropy that low.",
      he: "מה שעובר ממקום למקום הוא אי־סדר, והמידה שלו היא ה[[term:entropy|אנטרופיה]]. כל מגנט אטומי, או *ספין*, יכול לפנות בכמה כיוונים. בלי שדה הכיוונים אקראיים והאנטרופיה גבוהה. שדה חזק מיישר את הספינים והאנטרופיה יורדת. המילה *אדיאבטית* אומרת שבחצי השני שום חום לא נכנס ולא יוצא, כמו בכל [[term:adiabatic-process|תהליך אדיאבטי]], ולכן האנטרופיה הכוללת חייבת להישאר נמוכה כמו שהמגנט השאיר אותה. בלי השדה, רק לחומר קר הרבה יותר יש אנטרופיה נמוכה כל כך.",
    },
    {
      scene: "MagneticCoolingEntropyScene",
      caption: {
        en: "Two steps between two curves. Step 1 raises the field at a steady temperature, and the entropy of the spins drops. Step 2 lowers the field with the salt isolated: the entropy cannot change, so the salt moves across to the curve for no field, which it meets at a far lower temperature.",
        he: "שני צעדים בין שתי עקומות. צעד 1 מעלה את השדה בטמפרטורה קבועה, ואנטרופיית הספינים יורדת. צעד 2 מוריד את השדה כשהמלח מבודד: האנטרופיה לא יכולה להשתנות, ולכן המלח עובר לרוחב אל העקומה בלי שדה ופוגש אותה בטמפרטורה נמוכה בהרבה.",
      },
    },
    {
      en: "From liquid helium at 1.3 K and a field of 2 tesla, an ordinary salt of chromium can get to a few hundredths of a kelvin this way, with no moving parts in the cold.",
      he: "מהליום נוזלי ב־⁦1.3 K⁩ ומשדה של 2 טסלה, מלח רגיל של כרום יכול להגיע כך לכמה מאיות הקלווין, בלי שום חלק נע באזור הקר.",
    },
  ],
  sections: [
    {
      title: { en: "How a magnetic refrigerator runs", he: "איך פועל מקרר מגנטי" },
      blocks: [
        {
          en: "The working part is a *salt pill*, a block of [[term:paramagnetism|paramagnetic]] crystal inside a superconducting magnet. A *heat switch* joins it to a bath of liquid helium or to a mechanical cooler, and on its cold side it holds the thing to be cooled, often a detector.",
          he: "החלק הפעיל הוא *גלולת מלח*, גוש של גביש [[term:paramagnetism|פאראמגנטי]] בתוך מגנט מוליך־על. *מתג חום* מחבר אותה לאמבט של הליום נוזלי או למקרר מכני, ובצד הקר שלה נמצא מה שרוצים לקרר, לעיתים קרובות גלאי.",
        },
        {
          en: "First the switch is closed and the field goes up. Lining up the spins releases heat, just as squeezing a gas does, and the bath takes it. Then the switch opens. Now the field comes down and the salt cools. In the figure, notice that the spins hardly turn over in this step. The pattern they were given in the magnet stays, while the field that holds it shrinks and the temperature shrinks in proportion.",
          he: "קודם המתג סגור והשדה עולה. יישור הספינים משחרר חום, כמו דחיסה של גז, והאמבט קולט אותו. אחר כך המתג נפתח. עכשיו השדה יורד והמלח מתקרר. שימו לב באיור שבצעד הזה הספינים כמעט לא מתהפכים. התבנית שהם קיבלו במגנט נשמרת, בזמן שהשדה שמחזיק אותה קטן, והטמפרטורה קטנה באותו יחס.",
        },
        {
          scene: "MagneticCoolingStepsScene",
          caption: {
            en: "One run of a magnetic refrigerator. The bath takes the heat of the spins, the switch opens, and the falling field brings the salt down to the temperature the detector needs. The rest of the field is then spent slowly on holding it there.",
            he: "מחזור אחד של מקרר מגנטי. האמבט לוקח את החום של הספינים, המתג נפתח, והשדה היורד מביא את המלח לטמפרטורה שהגלאי צריך. שאר השדה מתבזבז אחר כך לאט, כדי לשמור עליה.",
          },
        },
        {
          en: "A refrigerator rarely takes the field all the way down at once. It stops at the temperature it needs and lets the last part of the field down slowly, just enough to soak up the heat that leaks in. When the field reaches zero the cold is used up, and the cycle starts again. Several stages working in turn can hide the pause: a four-stage machine built at NASA Goddard holds 50 millikelvin without a break.",
          he: "מקרר כמעט אף פעם לא מוריד את השדה עד הסוף בבת אחת. הוא עוצר בטמפרטורה הדרושה ומוריד את החלק האחרון של השדה לאט, בדיוק כדי לקלוט את החום שדולף פנימה. כשהשדה מגיע לאפס הקור נגמר, והמחזור מתחיל מחדש. כמה דרגות שעובדות לפי תור יכולות להסתיר את ההפסקה: מכונה בת ארבע דרגות שנבנתה במרכז גודארד של נאס״א מחזיקה 50 מיליקלווין ברציפות.",
        },
      ],
    },
    {
      title: { en: "How cold it can get", he: "עד כמה אפשר להתקרר" },
      blocks: [
        {
          en: "If each spin felt only the magnet, taking the field to zero would take the temperature to zero as well. It does not, because every spin also sits in the weak field of its neighbours. That field stays on when the magnet goes off, and it sets the floor. At about the temperature where the neighbours can line one another up without help, the salt orders by itself, its entropy collapses, and there is nothing left to cool with. [[term:absolute-zero|Absolute zero]] stays out of reach.",
          he: "אילו כל ספין היה מרגיש רק את המגנט, הורדת השדה לאפס הייתה מורידה גם את הטמפרטורה לאפס. זה לא קורה, כי כל ספין נמצא גם בשדה החלש של השכנים שלו. השדה הזה נשאר כשהמגנט נכבה, והוא קובע את הרצפה. בערך בטמפרטורה שבה השכנים יכולים ליישר זה את זה בלי עזרה, המלח מסתדר מעצמו, האנטרופיה שלו צונחת, ואין יותר במה לקרר. [[term:absolute-zero|האפס המוחלט]] נשאר מחוץ להישג יד.",
        },
        {
          en: "So the choice of salt is a trade. Magnets packed closely soak up more heat but order sooner. To go colder, the magnetic atoms are spread out: in chrome alum each chromium ion is wrapped in water molecules, and the crystal is useful down to about 15 millikelvin.",
          he: "לכן בחירת המלח היא פשרה. מגנטים צפופים קולטים יותר חום אבל מסתדרים מוקדם יותר. כדי לרדת עוד, מרחיקים את האטומים המגנטיים זה מזה: באלום כרום כל יון כרום עטוף במולקולות מים, והגביש שימושי עד 15 מיליקלווין בערך.",
        },
        {
          en: "The next step down uses atomic *nuclei*. Their [[term:magnetic-moment|magnetic moments]] are roughly a thousand times weaker than those of electrons, so they stay disordered down to microkelvin and below. The price is that they need several tesla and a start near a hundredth of a kelvin, which means another refrigerator has to go first.",
          he: "המדרגה הבאה משתמשת ב*גרעינים* של אטומים. [[term:magnetic-moment|המומנטים המגנטיים]] שלהם חלשים בערך פי אלף מאלה של אלקטרונים, ולכן הם נשארים לא מסודרים עד מיקרו־קלווין ומטה. המחיר הוא שצריך כמה טסלות והתחלה ליד מאית הקלווין, כלומר מקרר אחר צריך לעבוד קודם.",
        },
        {
          en: "The picokelvin records from this method are temperatures of the nuclear spins alone. The electrons and the crystal around them pass heat to the nuclei only slowly, and in those experiments they stay near 50 microkelvin, hundreds of thousands of times warmer.",
          he: "שיאי הפיקו־קלווין בשיטה הזאת הם טמפרטורות של הספינים הגרעיניים לבדם. האלקטרונים והגביש שסביבם מעבירים להם חום רק לאט, ובניסויים האלה הם נשארים ליד 50 מיקרו־קלווין, חמים פי מאות אלפים.",
        },
      ],
    },
    {
      title: { en: "In space and in the laboratory", he: "בחלל ובמעבדה" },
      blocks: [
        {
          en: "Some X-ray telescopes measure the energy of a single photon by how much it warms a tiny absorber. The absorber has to be extremely cold for so little heat to show. The Resolve instrument on the XRISM satellite, launched in September 2023, keeps its 36 pixels at 50 millikelvin with a magnetic refrigerator, and holds them there for almost two days between recharges of about an hour.",
          he: "יש טלסקופי רנטגן שמודדים את האנרגיה של פוטון בודד לפי מידת החימום של בולע זעיר. הבולע צריך להיות קר מאוד כדי שכל כך מעט חום יורגש. המכשיר Resolve בלוויין XRISM, ששוגר בספטמבר 2023, מחזיק את 36 הפיקסלים שלו ב־50 מיליקלווין בעזרת מקרר מגנטי, במשך כמעט יומיים בין טעינות של כשעה.",
        },
        {
          picture: 0,
          size: [702, 987],
          works: "MagneticCoolingStepsScene",
          caption: {
            en: "The magnetic refrigerator built at NASA Goddard for XRISM. It hangs above a test chamber. The two steel cylinders are magnets with a salt pill in each, and the detectors sit in the gold-coloured part on top. Photo: NASA.",
            he: "המקרר המגנטי שנבנה במרכז גודארד של נאס״א עבור XRISM. הוא תלוי מעל תא בדיקה. שני גלילי הפלדה הם מגנטים שבכל אחד מהם גלולת מלח, והגלאים נמצאים בחלק המוזהב שמעליהם. צילום: NASA.",
          },
        },
        {
          en: "The method suits a spacecraft because it is solid and silent. The usual laboratory machine for these temperatures, the dilution refrigerator, depends on gravity to keep two liquids apart. On the ground, magnetic coolers are used where people want to do without rare helium-3, and nuclear stages of copper serve laboratories that work below a millikelvin.",
          he: "השיטה מתאימה לחללית כי היא מוצקה ושקטה. המכונה הרגילה במעבדות לטמפרטורות האלה, מקרר המיהול, תלויה בכבידה שתפריד בין שני נוזלים. על הקרקע משתמשים בקירור מגנטי כשרוצים לוותר על הליום־3 הנדיר, ודרגות גרעיניות מנחושת משרתות מעבדות שעובדות מתחת למיליקלווין.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "T_f = T_i\\,\\frac{\\sqrt{B_f^2 + b^2}}{\\sqrt{B_i^2 + b^2}}",
      text: {
        en: "The temperature after the field goes from B_i to B_f with no heat exchanged. b is the field the spins make on one another. While B is much larger than b, the temperature simply follows the field.",
        he: "הטמפרטורה אחרי שהשדה עובר מ־B_i ל־B_f בלי חילופי חום. b הוא השדה שהספינים יוצרים זה על זה. כל עוד B גדול בהרבה מ־b, הטמפרטורה פשוט עוקבת אחרי השדה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
    },
    {
      tex: "S_{\\max} = R\\,\\ln(2J+1)",
      text: {
        en: "The entropy of one mole of spins that point at random. J is the size of the spin and 2J + 1 the number of directions it can take: 4 for chromium with J = 3/2. This is all the disorder there is to remove.",
        he: "האנטרופיה של מול אחד של ספינים בכיוונים אקראיים. J הוא גודל הספין, ו־⁦2J + 1⁩ הוא מספר הכיוונים שהוא יכול לקבל: 4 בכרום, שבו ⁦J = 3/2⁩. זה כל האי־סדר שאפשר להוציא.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    },
    {
      tex: "Q_{\\text{bath}} = T_i\\,\\big[S(0,T_i) - S(B,T_i)\\big]",
      text: {
        en: "The heat the bath has to take away while the field rises. For one mole of chrome alum at 1.3 K and 2 tesla it is about 10 joules.",
        he: "החום שהאמבט צריך להרחיק בזמן שהשדה עולה. למול אחד של אלום כרום ב־⁦1.3 K⁩ וב־2 טסלה זה בערך 10 ג׳אול.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    },
  ],
  table: {
    title: { en: "What is demagnetised, and how cold it gets", he: "את מה ממגנטים, ולאיזה קור מגיעים" },
    intro: {
      en: "The first four use the magnets of electrons and the last three those of nuclei. For nuclei the temperature is that of the spins.",
      he: "בארבע השורות הראשונות פועלים המגנטים של האלקטרונים, ובשלוש האחרונות אלה של הגרעינים. בגרעינים הטמפרטורה היא של הספינים.",
    },
    header: [
      { en: "Material", he: "חומר" },
      { en: "Its magnets", he: "המגנטים שבו" },
      { en: "Temperature", he: "טמפרטורה" },
      { en: "Note", he: "הערה" },
    ],
    rows: [
      [
        { en: "Gadolinium sulfate", he: "גדוליניום גופרתי" },
        { en: "Gadolinium ions", he: "יוני גדוליניום" },
        { en: "0.53 K", he: "⁦0.53 K⁩" },
        { en: "The first success, 1933", he: "ההצלחה הראשונה, 1933" },
      ],
      [
        { en: "Iron ammonium alum", he: "אלום ברזל־אמוניום" },
        { en: "Iron ions, spin 5/2", he: "יוני ברזל, ספין 5/2" },
        { en: "about 30 mK", he: "בערך ⁦30 mK⁩" },
        { en: "Orders by itself at 26 mK", he: "מסתדר מעצמו ב־⁦26 mK⁩" },
      ],
      [
        { en: "Chrome alum", he: "אלום כרום" },
        { en: "Chromium ions, spin 3/2", he: "יוני כרום, ספין 3/2" },
        { en: "about 15 mK", he: "בערך ⁦15 mK⁩" },
        { en: "Used on XRISM at 50 mK; orders at 9 mK", he: "פועל ב־XRISM ב־⁦50 mK⁩; מסתדר ב־⁦9 mK⁩" },
      ],
      [
        { en: "Cerium magnesium nitrate", he: "צריום מגנזיום חנקתי" },
        { en: "Cerium ions, like spin 1/2", he: "יוני צריום, כמו ספין 1/2" },
        { en: "below 5 mK", he: "מתחת ל־⁦5 mK⁩" },
        { en: "Holds little heat; orders at about 2 mK", he: "קולט מעט חום; מסתדר ב־⁦2 mK⁩ בערך" },
      ],
      [
        { en: "Copper", he: "נחושת" },
        { en: "Nuclei", he: "גרעינים" },
        { en: "20 µK, later 25 nK", he: "⁦20 µK⁩, ובהמשך ⁦25 nK⁩" },
        { en: "Oxford 1956, Helsinki in the 1980s", he: "אוקספורד 1956, הלסינקי בשנות ה־80" },
      ],
      [
        { en: "Silver", he: "כסף" },
        { en: "Nuclei", he: "גרעינים" },
        { en: "2 nK", he: "⁦2 nK⁩" },
        { en: "Reported in 1989", he: "דווח ב־1989" },
      ],
      [
        { en: "Rhodium", he: "רודיום" },
        { en: "Nuclei", he: "גרעינים" },
        { en: "100 pK", he: "⁦100 pK⁩" },
        { en: "Helsinki, 1999", he: "הלסינקי, 1999" },
      ],
    ],
  },
  timeline: [
    {
      year: "1924–1926",
      title: { en: "The idea, twice", he: "הרעיון, פעמיים" },
      text: {
        en: "In a seminar in Berkeley in the autumn of 1924, [[person:william-giauque|William Giauque]] works out how a field changes the entropy of gadolinium sulfate and is surprised at how much disorder is left near absolute zero. By 1926 he and [[person:peter-debye|Peter Debye]] have each proposed cooling with it.",
        he: "בסמינר בברקלי בסתיו 1924 [[person:william-giauque|ויליאם ג׳יוק]] מחשב איך שדה משנה את האנטרופיה של גדוליניום גופרתי, ומופתע לגלות כמה אי־סדר נשאר ליד האפס המוחלט. עד 1926 הוא ו[[person:peter-debye|פטר דביי]], כל אחד לבדו, מציעים לקרר בעזרתו.",
      },
    },
    {
      year: "1933",
      title: { en: "It works", he: "זה עובד" },
      text: {
        en: "Giauque and D. P. MacDougall demagnetise gadolinium sulfate and reach 0.53 K. Giauque pulls the switches while MacDougall sits at the measuring bridge and announces the cooling. In Leiden, de Haas, Wiersma and Kramers soon get to 0.27 K.",
        he: "ג׳יוק וד. פ. מקדוגל מבצעים דה־מגנטיזציה של גדוליניום גופרתי ומגיעים ל־⁦0.53 K⁩. ג׳יוק מושך במתגים, ומקדוגל, שיושב ליד גשר המדידה, מודיע על הקירור. בליידן מגיעים דה האס, וירסמה וקרמרס זמן קצר אחר כך ל־⁦0.27 K⁩.",
      },
    },
    {
      year: "1949",
      title: { en: "A Nobel Prize", he: "פרס נובל" },
      text: {
        en: "Giauque receives the chemistry prize for his work on matter near absolute zero. The presentation speech singles out the magnetic method.",
        he: "ג׳יוק מקבל את פרס נובל בכימיה על עבודתו על חומר ליד האפס המוחלט. נאום ההענקה מציין במיוחד את השיטה המגנטית.",
      },
    },
    {
      year: "1956",
      title: { en: "Nuclei take over", he: "תור הגרעינים" },
      text: {
        en: "In Oxford, Nicholas Kurti, Francis Simon and two colleagues demagnetise the nuclei of copper from 0.012 K and measure about 20 microkelvin. Kurti says the idea had been mentioned as early as 1933.",
        he: "באוקספורד ניקולס קורטי, פרנסיס סימון ושני עמיתים מבצעים דה־מגנטיזציה של גרעיני נחושת מ־⁦0.012 K⁩ ומודדים בערך 20 מיקרו־קלווין. לדברי קורטי, הרעיון הוזכר כבר ב־1933.",
      },
    },
    {
      year: "1999",
      title: { en: "A tenth of a billionth of a kelvin", he: "עשירית של מיליארדית הקלווין" },
      text: {
        en: "The low-temperature laboratory near Helsinki brings the nuclear spins of a two-gram piece of rhodium to 100 picokelvin, with one nuclear stage cooling the next. The result is reported in 2000.",
        he: "המעבדה לטמפרטורות נמוכות ליד הלסינקי מביאה את הספינים הגרעיניים של חתיכת רודיום במשקל שני גרם ל־100 פיקו־קלווין, כשדרגה גרעינית אחת מקררת את הבאה אחריה. התוצאה מתפרסמת ב־2000.",
      },
    },
    {
      year: "2005",
      title: { en: "Into orbit", he: "אל המסלול" },
      text: {
        en: "The Japanese satellite Astro-E2 carries the first magnetic refrigerator in space, built by NASA. It takes its detectors from 1.2 K down to 0.06 K.",
        he: "הלוויין היפני Astro-E2 נושא את המקרר המגנטי הראשון בחלל, שנבנה בנאס״א. הוא מוריד את הגלאים שלו מ־⁦1.2 K⁩ ל־⁦0.06 K⁩.",
      },
    },
    {
      year: "2023",
      title: { en: "XRISM", he: "XRISM" },
      text: {
        en: "The satellite is launched on 7 September. A month later its three-stage magnetic refrigerator brings the detectors to 50 millikelvin.",
        he: "הלוויין משוגר ב־7 בספטמבר. חודש אחר כך המקרר המגנטי בן שלוש הדרגות שלו מביא את הגלאים ל־50 מיליקלווין.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Why does demagnetisation cause cooling?", he: "למה דה־מגנטיזציה גורמת לקירור?" },
      answer: {
        en: "In the field, a spin that points the wrong way costs energy. When the field drops, that cost drops with it, so the energy held by the spins falls. No heat can come in to make up for it because the material is isolated. The spins are colder, and they cool the crystal they sit in.",
        he: "בתוך שדה, ספין שפונה לכיוון הלא נכון עולה באנרגיה. כשהשדה יורד המחיר הזה יורד איתו, ולכן האנרגיה שהספינים מחזיקים קטנה. החומר מבודד, ולכן חום לא יכול להיכנס ולפצות על כך. הספינים קרים יותר, והם מקררים את הגביש שבו הם יושבים.",
      },
    },
    {
      question: { en: "Why must the material be cold to begin with?", he: "למה החומר צריך להיות קר מההתחלה?" },
      answer: {
        en: "The magnet competes with thermal motion. At room temperature even a very strong field hardly lines up the spins of a salt, so there is almost no entropy to remove. At 1 K a field of 2 tesla can remove most of it. At those temperatures the crystal itself also stores very little heat, so the spins can cool it.",
        he: "המגנט מתחרה בתנועה התרמית. בטמפרטורת החדר גם שדה חזק מאוד כמעט לא מיישר את הספינים של מלח, ולכן כמעט אין אנטרופיה להוציא. ב־⁦1 K⁩ שדה של 2 טסלה יכול להוציא את רובה. בטמפרטורות האלה גם הגביש עצמו אוגר מעט מאוד חום, ולכן הספינים מצליחים לקרר אותו.",
      },
    },
    {
      question: {
        en: "Can adiabatic demagnetisation reach absolute zero?",
        he: "האם דה־מגנטיזציה אדיאבטית יכולה להגיע לאפס המוחלט?",
      },
      answer: {
        en: "No. The curves with and without a field meet as the temperature goes to zero, so each round of cooling gains less than the one before. That is the third law of thermodynamics, and it holds for every method of cooling.",
        he: "לא. העקומות עם שדה ובלי שדה נפגשות כשהטמפרטורה שואפת לאפס, ולכן כל סיבוב של קירור משיג פחות מהקודם. זהו החוק השלישי של התרמודינמיקה, והוא נכון לכל שיטת קירור.",
      },
    },
    {
      question: { en: "What is an ADR?", he: "מה זה ADR?" },
      answer: {
        en: "An *adiabatic demagnetisation refrigerator*, the machine built on this effect: a salt pill, a superconducting magnet and a heat switch. A single-shot ADR works for hours or days and then recharges. A continuous one has several stages that take turns.",
        he: "ראשי תיבות של *adiabatic demagnetisation refrigerator*, המכונה שבנויה על התופעה: גלולת מלח, מגנט מוליך־על ומתג חום. ADR חד־פעמי עובד שעות או ימים ואז נטען מחדש. ב־ADR רציף יש כמה דרגות שמתחלפות.",
      },
    },
  ],
  related: [
    "entropy",
    "paramagnetism",
    "adiabatic-process",
    "absolute-zero",
    "magnetic-moment",
    "isentropic-process",
    "curie-temperature",
  ],
  links: [
    {
      url: "https://www.nobelprize.org/uploads/2018/06/giauque-lecture.pdf",
      label: { en: "Giauque's Nobel lecture, 1949", he: "הרצאת הנובל של ג׳יוק, 1949" },
      publisher: "The Nobel Foundation",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRev.43.768",
      label: { en: "Giauque and MacDougall: the first result, 1933", he: "ג׳יוק ומקדוגל: התוצאה הראשונה, 1933" },
      publisher: "Physical Review",
    },
    {
      url: "https://rd.springer.com/chapter/10.1007/978-3-662-08578-3_9",
      label: {
        en: "Refrigeration by adiabatic demagnetization of a paramagnetic salt (Pobell)",
        he: "קירור בדה־מגנטיזציה אדיאבטית של מלח פאראמגנטי (פובל)",
      },
      publisher: "Springer",
    },
    {
      url: "https://ntrs.nasa.gov/api/citations/20150005779/downloads/20150005779.pdf",
      label: {
        en: "The entropy model and the design of magnetic refrigerators (Shirron)",
        he: "מודל האנטרופיה ותכנון של מקררים מגנטיים (שירון)",
      },
      publisher: "NASA / Cryogenics",
    },
    {
      url: "https://arxiv.org/pdf/1601.05092",
      label: { en: "Cooling salts compared (Wolf and others)", he: "השוואה בין מלחי קירור (וולף ואחרים)" },
      publisher: "arXiv",
    },
    {
      url: "https://aip.brightspotcdn.com/PTO.v11.i3.19_1.online.pdf",
      label: { en: "Kurti on nuclear cooling, 1958", he: "קורטי על קירור גרעיני, 1958" },
      publisher: "Physics Today",
    },
    {
      url: "https://aip.brightspotcdn.com/PTO.v42.i10.26_1.online.pdf",
      label: { en: "Copper and silver at nanokelvin temperatures, 1989", he: "נחושת וכסף בטמפרטורות של ננו־קלווין, 1989" },
      publisher: "Physics Today",
    },
    {
      url: "https://www.aalto.fi/en/otanano/record-low-temperatures",
      label: { en: "Record low temperatures", he: "שיאי הטמפרטורות הנמוכות" },
      publisher: "Aalto University",
    },
    {
      url: "https://science.nasa.gov/?p=37053",
      label: { en: "Magnetic cooling for instruments in space", he: "קירור מגנטי למכשירים בחלל" },
      publisher: "NASA",
    },
    {
      url: "https://ntrs.nasa.gov/api/citations/20240007423/downloads/2024SPIE_Sneiderman_FINAL.pdf",
      label: { en: "The Resolve instrument in orbit", he: "המכשיר Resolve במסלול" },
      publisher: "NASA",
    },
  ],
};
