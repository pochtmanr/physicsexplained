import type { TermArticle } from "./types";

export const electricCharge: TermArticle = {
  seo: {
    title: { en: "What Is Electric Charge? Definition, Signs and Units", he: "מהו מטען חשמלי? הגדרה, סימנים ויחידות" },
    description: {
      en: "Electric charge is what makes matter feel electric and magnetic forces. See the two signs, why the total never changes, and how large real charges are.",
      he: "מטען חשמלי הוא מה שגורם לחומר להרגיש כוחות חשמליים ומגנטיים. ראו את שני הסימנים, למה הסכום לא משתנה, וכמה גדולים מטענים אמיתיים.",
    },
  },
  definition: [
    {
      en: "Electric charge is the property of matter that makes it exert and feel electric and magnetic forces. It comes in two kinds, called positive and negative. Charges of the same kind repel each other, and charges of different kinds attract.",
      he: "מטען חשמלי הוא התכונה של החומר שבזכותה הוא מפעיל כוחות חשמליים ומגנטיים ומרגיש אותם. יש שני סוגים של מטען, חיובי ושלילי. מטענים מאותו סוג דוחים זה את זה, ומטענים מסוגים שונים מושכים זה את זה.",
    },
    {
      en: "Charge is measured in [[term:coulomb-unit|coulombs]] (C). In ordinary matter it sits on two particles: every proton carries $+e$ and every electron $-e$, where $e = 1.602 \\times 10^{-19}\\ \\text{C}$ is the [[term:elementary-charge|elementary charge]]. A body with as many electrons as protons is *neutral*. A body is called charged when one of the two is in excess, and the excess is usually tiny.",
      he: "את המטען מודדים ב[[term:coulomb-unit|קולון]] (C). בחומר רגיל נושאים אותו שני חלקיקים: לכל פרוטון יש $+e$ ולכל אלקטרון $-e$, כאשר $e = 1.602 \\times 10^{-19}\\ \\text{C}$ הוא [[term:elementary-charge|המטען היסודי]]. גוף שמספר האלקטרונים בו שווה למספר הפרוטונים הוא *ניטרלי*. אומרים שגוף טעון כשיש בו עודף מאחד השניים, והעודף הזה בדרך כלל זעיר.",
    },
    {
      en: "Rubbing or touching does not make charge. It moves electrons from one body to another, so what one gains the other loses. The figure keeps the account for two bodies.",
      he: "שפשוף או מגע לא יוצרים מטען. הם מעבירים אלקטרונים מגוף לגוף, ולכן מה שגוף אחד מקבל, השני מאבד. האיור מנהל את החשבון של שני גופים.",
    },
    {
      scene: "ChargeTransferScene",
      caption: {
        en: "Charge moves from body to body, and the sum stays the same. Rub glass with silk, or let two metal balls touch, and compare the two charges with their sum on the graph.",
        he: "המטען עובר מגוף לגוף, והסכום נשאר אותו סכום. שפשפו זכוכית במשי, או הניחו לשני כדורי מתכת לגעת זה בזה, והשוו בגרף בין שני המטענים לסכום שלהם.",
      },
    },
    {
      en: "The glass and the silk end with equal and opposite charges. If you could not see the silk, you would think that charge had appeared from nowhere.",
      he: "הזכוכית והמשי מסיימים עם מטענים שווים והפוכים. אילו לא ראיתם את המשי, הייתם חושבים שהמטען הופיע משום מקום.",
    },
  ],
  sections: [
    {
      title: { en: "How charges act on each other", he: "איך מטענים פועלים זה על זה" },
      blocks: [
        {
          en: "Two small charges at rest act on each other along the line between them. The force grows with each charge and falls with the square of the distance. This is [[/electromagnetism/coulombs-law|Coulomb's law]], and the topic page works through it.",
          he: "שני מטענים קטנים במנוחה פועלים זה על זה לאורך הקו שמחבר ביניהם. הכוח גדל עם כל אחד מהמטענים וקטן עם ריבוע המרחק. זהו [[/electromagnetism/coulombs-law|חוק קולון]], ודף הנושא עובר עליו צעד אחר צעד.",
        },
        {
          scene: "TwoChargeForceScene",
          caption: {
            en: "The force between two charges depends on both signs. Change the sign of one charge and repulsion becomes attraction. Change the distance and watch how quickly the force grows when the charges are close.",
            he: "הכוח בין שני מטענים תלוי בסימנים של שניהם. הפכו את הסימן של מטען אחד, והדחייה תהפוך למשיכה. שנו את המרחק, וראו כמה מהר הכוח גדל כשהמטענים קרובים.",
          },
        },
        {
          en: "A charged body also attracts neutral ones. A rubbed balloon sticks to a wall because the charges inside the wall shift a little: the opposite kind moves closer, the same kind moves away, and the closer one is pulled harder. Attraction alone therefore does not prove that a body is charged. Repulsion does.",
          he: "גוף טעון מושך גם גופים ניטרליים. בלון ששפשפתם נצמד לקיר, כי המטענים שבתוך הקיר זזים מעט: הסוג ההפוך מתקרב, הסוג הזהה מתרחק, והקרוב יותר נמשך חזק יותר. לכן משיכה לבדה לא מוכיחה שגוף טעון. דחייה מוכיחה.",
        },
        {
          en: "A charge that moves also has magnetic effects. A steady stream of charge is an electric current, and one [[term:ampere-unit|ampere]] is one coulomb per second.",
          he: "למטען שנע יש גם השפעות מגנטיות. זרימה קבועה של מטען היא זרם חשמלי, ו[[term:ampere-unit|אמפר]] אחד הוא קולון אחד בשנייה.",
        },
      ],
    },
    {
      title: { en: "Three facts about charge", he: "שלוש עובדות על המטען" },
      blocks: [
        {
          en: "**Charge is conserved.** The total charge of a system that nothing enters or leaves never changes, whatever happens inside. Particles can appear and disappear, but only in combinations whose charges add up as before: near a nucleus a photon can turn into an electron and a positron, $-e$ and $+e$, and never into an electron alone. The Borexino detector in Italy looked for electrons that vanish into a neutrino and a photon. It saw none, which means that an electron lasts at least $6.6 \\times 10^{28}$ years on average.",
          he: "**המטען נשמר.** המטען הכולל של מערכת ששום דבר לא נכנס אליה ולא יוצא ממנה אינו משתנה לעולם, לא משנה מה קורה בתוכה. חלקיקים יכולים להופיע ולהיעלם, אבל רק בצירופים שסכום המטענים שלהם נשאר כפי שהיה: ליד גרעין יכול פוטון להפוך לאלקטרון ולפוזיטרון, $-e$ ו־$+e$, אבל אף פעם לא לאלקטרון לבדו. הגלאי בורקסינו באיטליה חיפש אלקטרונים שנעלמים והופכים לנייטרינו ולפוטון. הוא לא ראה אף אחד, ומכאן שאלקטרון חי בממוצע לפחות $6.6 \\times 10^{28}$ שנים.",
        },
        {
          en: "**Charge is quantised.** Every charge that has been measured on a free body is a whole number of elementary charges. Large charges hide the steps, because each step is so small.",
          he: "**המטען מקוונטט.** כל מטען שנמדד אי פעם על גוף חופשי הוא מספר שלם של מטענים יסודיים. במטענים גדולים לא רואים את המדרגות, כי כל מדרגה קטנה כל כך.",
        },
        {
          en: "**Charge does not depend on motion.** The energy of an electron grows with its speed, but its charge stays the same for every observer. This is [[term:charge-invariance|charge invariance]]. It is why atoms are neutral although their electrons and protons move at very different speeds.",
          he: "**המטען לא תלוי בתנועה.** האנרגיה של אלקטרון גדלה עם המהירות שלו, אבל המטען שלו זהה בעיני כל צופה. זוהי [[term:charge-invariance|אינווריאנטיות המטען]]. בזכותה אטומים ניטרליים, אף שהאלקטרונים והפרוטונים שבהם נעים במהירויות שונות מאוד.",
        },
      ],
    },
    {
      title: { en: "Why you rarely notice it", he: "למה כמעט לא מרגישים אותו" },
      blocks: [
        {
          en: "The charge in ordinary things is enormous and almost perfectly balanced. Three grams of copper contain about $8 \\times 10^{23}$ electrons, with a total charge of about −130,000 C, and exactly as much positive charge in the nuclei. When you walk over a carpet and get a shock, you carried an excess of about half a millionth of a coulomb.",
          he: "המטען שבדברים רגילים הוא עצום, ומאוזן כמעט לגמרי. בשלושה גרם של נחושת יש בערך $8 \\times 10^{23}$ אלקטרונים, שהמטען הכולל שלהם הוא ⁦−130,000 C⁩ בערך, ובגרעינים יש בדיוק אותה כמות של מטען חיובי. כשאתם הולכים על שטיח וחוטפים מכה קטנה מידית הדלת, העודף שנשאתם היה בערך חצי מיליונית הקולון.",
        },
        {
          en: "The balance is needed because the electric force is so strong. Between the electron and the proton of a hydrogen atom it is $2.27 \\times 10^{39}$ times the gravitational pull. Gravity rules the planets only because their positive and negative charges cancel.",
          he: "האיזון הזה נחוץ, כי הכוח החשמלי חזק מאוד. בין האלקטרון לפרוטון באטום מימן הוא חזק פי $2.27 \\times 10^{39}$ ממשיכת הכבידה. הכבידה שולטת בכוכבי הלכת רק מפני שהמטענים החיוביים והשליליים שלהם מקזזים זה את זה.",
        },
      ],
    },
    {
      title: { en: "Where the plus sign comes from", he: "מאיפה בא סימן הפלוס" },
      blocks: [
        {
          en: "The names are a choice. In 1733 Charles Du Fay found that there are two kinds of electricity and called them *vitreous*, for glass, and *resinous*, for amber. In 1747 [[person:benjamin-franklin|Benjamin Franklin]] and his friends in Philadelphia described the same thing with a single electric fluid. A body with too much of it was *plus* and a body with too little was *minus*, and glass that had been rubbed counted as plus.",
          he: "השמות הם עניין של בחירה. ב־1733 מצא שארל דו פאי שיש שני סוגים של חשמל, וקרא להם *זכוכיתי*, על שם הזכוכית, ו*שרפי*, על שם הענבר. ב־1747 תיארו [[person:benjamin-franklin|בנג׳מין פרנקלין]] וחבריו בפילדלפיה את אותו דבר בעזרת נוזל חשמלי אחד. גוף שיש בו יותר מדי מהנוזל היה *פלוס*, גוף שיש בו פחות מדי היה *מינוס*, וזכוכית משופשפת נחשבה לפלוס.",
        },
        {
          en: "Nobody could then see which way anything moved. When the electron was found in 1897, its charge turned out to be negative by that rule. So the glass has lost electrons, and in a metal wire the electrons drift against the direction we call the direction of the current. This makes no difference to any calculation: negative charge moving one way and positive charge moving the other way carry the same current.",
          he: "איש לא יכול היה לראות אז מה זז ולאן. כשהתגלה האלקטרון ב־1897, התברר שלפי הכלל הזה המטען שלו שלילי. כלומר, הזכוכית איבדה אלקטרונים, ובתיל מתכת האלקטרונים נסחפים נגד הכיוון שאנחנו קוראים לו כיוון הזרם. לשום חישוב זה לא משנה: מטען שלילי שנע לכיוון אחד ומטען חיובי שנע לכיוון ההפוך הם אותו זרם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "q = (N_p - N_e)\\,e",
      text: {
        en: "The charge of a body, from the number of its protons and the number of its electrons. e is the elementary charge.",
        he: "המטען של גוף, לפי מספר הפרוטונים ומספר האלקטרונים שבו. ‏e הוא המטען היסודי.",
      },
    },
    {
      tex: "\\sum q = \\text{constant}",
      text: {
        en: "Conservation of charge. The sum is taken with signs, over everything in a system that no charge enters or leaves.",
        he: "שימור המטען. מחברים עם הסימנים את כל המטענים במערכת ששום מטען לא נכנס אליה ולא יוצא ממנה.",
      },
    },
    {
      tex: "F = k\\,\\frac{|q_1 q_2|}{r^2}",
      text: {
        en: "Coulomb's law: the size of the force between two point charges at rest, a distance r apart. k is 8.99 × 10⁹ N·m²/C².",
        he: "חוק קולון: גודל הכוח בין שני מטענים נקודתיים במנוחה, במרחק r זה מזה. ‏k הוא ⁦8.99 × 10⁹ N·m²/C²⁩.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    },
    {
      tex: "I = \\frac{\\Delta q}{\\Delta t}",
      text: {
        en: "Current is the charge that passes a point each second.",
        he: "זרם הוא המטען שעובר בנקודה מסוימת בכל שנייה.",
      },
    },
  ],
  table: {
    title: { en: "Charges from quarks to a copper coin", he: "מטענים, מקווארקים ועד מטבע נחושת" },
    intro: {
      en: "The second column counts elementary charges, the third gives coulombs. Values for whole bodies are calculated from the numbers of particles.",
      he: "העמודה השנייה סופרת מטענים יסודיים, והשלישית נותנת קולונים. הערכים של גופים שלמים חושבו ממספר החלקיקים שבהם.",
    },
    header: [
      { en: "Body", he: "גוף" },
      { en: "In elementary charges", he: "במטענים יסודיים" },
      { en: "In coulombs", he: "בקולונים" },
    ],
    rows: [
      [{ en: "Electron", he: "אלקטרון" }, "−1", "−1.602 × 10⁻¹⁹"],
      [{ en: "Proton", he: "פרוטון" }, "+1", "+1.602 × 10⁻¹⁹"],
      [{ en: "Neutron, photon, neutrino", he: "נייטרון, פוטון, נייטרינו" }, "0", "0"],
      [{ en: "Up quark, never seen alone", he: "קווארק למעלה, מעולם לא נראה לבדו" }, "+2/3", "+1.07 × 10⁻¹⁹"],
      [{ en: "Down quark, never seen alone", he: "קווארק למטה, מעולם לא נראה לבדו" }, "−1/3", "−5.34 × 10⁻²⁰"],
      [{ en: "Iron nucleus", he: "גרעין ברזל" }, "+26", "+4.17 × 10⁻¹⁸"],
      [{ en: "Uranium nucleus", he: "גרעין אורניום" }, "+92", "+1.47 × 10⁻¹⁷"],
      [{ en: "Person before a static shock at 5000 V", he: "אדם לפני מכה מחשמל סטטי, ב־⁦5000 V⁩" }, { en: "about 3 × 10¹²", he: "בערך ⁦3 × 10¹²⁩" }, { en: "about 5 × 10⁻⁷", he: "בערך ⁦5 × 10⁻⁷⁩" }],
      [{ en: "All the electrons in 3 g of copper", he: "כל האלקטרונים ב־⁦3 g⁩ של נחושת" }, "−8.2 × 10²³", "−1.3 × 10⁵"],
    ],
  },
  timeline: [
    {
      year: "1733",
      title: { en: "Two kinds of electricity", he: "שני סוגים של חשמל" },
      text: {
        en: "Charles Du Fay reports that bodies electrified like glass repel each other and attract those electrified like amber. His letter is printed in the *Philosophical Transactions*.",
        he: "שארל דו פאי מדווח שגופים שהתחשמלו כמו זכוכית דוחים זה את זה ומושכים גופים שהתחשמלו כמו ענבר. מכתבו נדפס ב־*Philosophical Transactions*.",
      },
    },
    {
      year: "1747",
      title: { en: "Plus and minus", he: "פלוס ומינוס" },
      text: {
        en: "[[person:benjamin-franklin|Franklin]] writes to Peter Collinson in London that rubbing does not create the “electrical fire” but collects it. He calls bodies with too much of it positive and bodies with too little negative.",
        he: "[[person:benjamin-franklin|פרנקלין]] כותב לפיטר קולינסון בלונדון שהשפשוף לא יוצר את ״האש החשמלית״ אלא אוסף אותה. לגוף שיש בו יותר מדי ממנה הוא קורא חיובי, ולגוף שיש בו פחות מדי, שלילי.",
      },
    },
    {
      year: "1785",
      title: { en: "The law of the force", he: "חוק הכוח" },
      text: {
        en: "[[person:charles-augustin-de-coulomb|Coulomb]] measures the repulsion of two charged balls with a [[term:torsion-balance|torsion balance]] and finds that it falls with the square of the distance.",
        he: "[[person:charles-augustin-de-coulomb|קולון]] מודד ב[[term:torsion-balance|מאזני פיתול]] את הדחייה בין שני כדורים טעונים, ומוצא שהיא קטנה עם ריבוע המרחק.",
      },
    },
    {
      year: "1897",
      title: { en: "The electron", he: "האלקטרון" },
      text: {
        en: "J. J. Thomson concludes that cathode rays are streams of negatively charged particles much lighter than atoms.",
        he: "ג׳ ג׳ תומסון מסיק שקרני קתודה הן זרם של חלקיקים בעלי מטען שלילי, קלים בהרבה מאטומים.",
      },
    },
    {
      year: "1913",
      title: { en: "Charge comes in steps", he: "המטען בא במדרגות" },
      text: {
        en: "[[person:robert-millikan|Robert Millikan]] publishes measurements on 58 oil drops. The charge on each is a whole number of units of the same size.",
        he: "[[person:robert-millikan|רוברט מיליקן]] מפרסם מדידות של 58 טיפות שמן. המטען על כל אחת הוא מספר שלם של יחידות באותו גודל.",
      },
    },
    {
      year: "2011",
      title: { en: "Matter is neutral", he: "החומר ניטרלי" },
      text: {
        en: "An Italian group finds that the charges of the proton and the electron are equal in size to about one part in 10²¹, if charge is conserved when a neutron decays.",
        he: "קבוצה איטלקית מוצאת שהמטענים של הפרוטון והאלקטרון שווים בגודלם עד כדי חלק אחד ב־⁦10²¹⁩ בערך, אם המטען נשמר כשנייטרון מתפרק.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Can electric charge be created or destroyed?", he: "האם אפשר ליצור מטען חשמלי או להשמיד אותו?" },
      answer: {
        en: "Not the total. A positive and a negative charge can appear together or cancel each other, as when an electron and a positron are made from a photon, but the sum with signs has never been seen to change.",
        he: "לא את הסכום. מטען חיובי ומטען שלילי יכולים להופיע יחד או לבטל זה את זה, כמו כשאלקטרון ופוזיטרון נוצרים מפוטון, אבל אף פעם לא ראו את הסכום עם הסימנים משתנה.",
      },
    },
    {
      question: { en: "What is the difference between charge and current?", he: "מה ההבדל בין מטען לזרם?" },
      answer: {
        en: "Charge is an amount and is measured in coulombs. Current is the rate at which charge flows past a point and is measured in amperes. A current of 2 A for 5 seconds moves 10 C.",
        he: "מטען הוא כמות, ומודדים אותו בקולון. זרם הוא הקצב שבו מטען עובר בנקודה מסוימת, ומודדים אותו באמפר. זרם של ⁦2 A⁩ במשך 5 שניות מעביר ⁦10 C⁩.",
      },
    },
    {
      question: { en: "Is an electron negative because it lacks something?", he: "האם האלקטרון שלילי כי חסר לו משהו?" },
      answer: {
        en: "No. The sign is a label. Franklin's guess about which body had more of the electric fluid fixed the names long before the electron was known, and the electron came out on the side called negative.",
        he: "לא. הסימן הוא תווית. הניחוש של פרנקלין, באיזה גוף יש יותר מהנוזל החשמלי, קבע את השמות הרבה לפני שהכירו את האלקטרון, והאלקטרון נפל בצד שנקרא שלילי.",
      },
    },
    {
      question: { en: "Why does a charged balloon stick to a neutral wall?", he: "למה בלון טעון נצמד לקיר ניטרלי?" },
      answer: {
        en: "Its charge pulls the opposite charges in the wall slightly closer and pushes the like ones slightly away. The attraction acts over the shorter distance and wins. The wall as a whole stays neutral.",
        he: "המטען שלו מקרב מעט את המטענים ההפוכים שבקיר ומרחיק מעט את הזהים. המשיכה פועלת ממרחק קצר יותר, ולכן היא מנצחת. הקיר כולו נשאר ניטרלי.",
      },
    },
    {
      question: { en: "Is a neutral object free of charge?", he: "האם בגוף ניטרלי אין מטען?" },
      answer: {
        en: "No. It is full of charge, with positive and negative in equal amounts. Neutral means that the sum is zero.",
        he: "יש, והרבה. הוא מלא במטען חיובי ובמטען שלילי בכמויות שוות. ניטרלי פירושו שהסכום הוא אפס.",
      },
    },
  ],
  related: ["elementary-charge", "coulomb-unit", "electric-field", "superposition-principle", "torsion-balance", "charge-density", "charge-invariance", "electric-dipole", "ampere-unit"],
  links: [
    {
      url: "https://openstax.org/books/college-physics-2e/pages/18-1-static-electricity-and-charge-conservation-of-charge",
      label: { en: "Static electricity and conservation of charge", he: "חשמל סטטי ושימור המטען" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/5-1-electric-charge",
      label: { en: "Electric charge", he: "מטען חשמלי" },
      publisher: "OpenStax",
    },
    {
      url: "https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-103851/",
      label: { en: "Du Fay's letter on two electricities, December 1733", he: "המכתב של דו פאי על שני סוגי החשמל, דצמבר 1733" },
      publisher: "Philosophical Transactions, transcribed by Jim Clifford",
    },
    {
      url: "https://www.gutenberg.org/files/45515/45515-h/45515-h.htm",
      label: { en: "Franklin's letters to Peter Collinson: Experiments and Observations on Electricity", he: "המכתבים של פרנקלין לפיטר קולינסון: ניסויים ותצפיות על חשמל" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://history.aip.org/exhibits/electron/jjelectr.htm",
      label: { en: "The discovery of the electron", he: "גילוי האלקטרון" },
      publisher: "American Institute of Physics",
    },
    {
      url: "https://www.aps.org/apsnews/2006/08/robert-millikan-oil-drop-results",
      label: { en: "Millikan reports his oil drop results", he: "מיליקן מדווח על תוצאות טיפות השמן" },
      publisher: "American Physical Society",
    },
    {
      url: "https://arxiv.org/abs/1509.01223",
      label: { en: "A test of electric charge conservation with Borexino", he: "מבחן של שימור המטען החשמלי בגלאי בורקסינו" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1102.2766",
      label: { en: "Testing the neutrality of matter by acoustic means", he: "בדיקת הניטרליות של החומר בשיטה אקוסטית" },
      publisher: "arXiv",
    },
  ],
};
