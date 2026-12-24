import type { TermArticle } from "./types";

export const elementaryCharge: TermArticle = {
  seo: {
    title: { en: "Elementary Charge e: Exact Value, Meaning, Measurement", he: "המטען היסודי e: הערך המדויק, המשמעות והמדידה" },
    description: {
      en: "The elementary charge e is the charge of one proton, exactly 1.602176634 × 10⁻¹⁹ C. Find it yourself in Millikan's data and see what quarks change.",
      he: "המטען היסודי e הוא המטען של פרוטון אחד, בדיוק ⁦1.602176634 × 10⁻¹⁹ C⁩. מצאו אותו בעצמכם בנתונים של מיליקן, וראו מה הקווארקים משנים.",
    },
  },
  definition: [
    {
      en: "The elementary charge, written $e$, is the size of the charge on one proton or one electron. The proton has $+e$ and the electron $-e$. Its value is exactly $1.602176634 \\times 10^{-19}$ coulomb.",
      he: "המטען היסודי, שסימנו $e$, הוא גודל המטען של פרוטון אחד או של אלקטרון אחד. לפרוטון יש $+e$ ולאלקטרון $-e$. הערך שלו הוא בדיוק $1.602176634 \\times 10^{-19}$ קולון.",
    },
    {
      en: "It is the step in which [[term:electric-charge|electric charge]] comes. Every free body ever measured has a charge of a whole number of these steps: $0, \\pm e, \\pm 2e$ and so on. A charge of $1.5\\,e$ on an oil drop or an ion has never been confirmed.",
      he: "[[term:electric-charge|המטען החשמלי]] בא במנות, וזו המנה. לכל גוף חופשי שנמדד אי פעם היה מטען של מספר שלם של מנות כאלה: $0, \\pm e, \\pm 2e$ וכן הלאה. מטען של $1.5\\,e$ על טיפת שמן או על יון לא אושר מעולם.",
    },
    {
      en: "The step was found by measuring many charges and asking what they have in common. The figure does this with eight charges that [[person:robert-millikan|Robert Millikan]] measured on one and the same oil drop. Try to find the unit they are multiples of.",
      he: "את המנה מצאו כשמדדו הרבה מטענים ושאלו מה משותף להם. האיור עושה את זה עם שמונה מטענים ש[[person:robert-millikan|רוברט מיליקן]] מדד על אותה טיפת שמן. נסו למצוא את היחידה שכולם כפולות שלה.",
    },
    {
      scene: "ChargeUnitScene",
      caption: {
        en: "Find the unit that eight measured charges share. The dots are Millikan's charges and the upright lines are the multiples of your trial unit. The graph shows how badly every unit fits.",
        he: "מצאו את היחידה שמשותפת לשמונה מטענים שנמדדו. הנקודות הן המטענים של מיליקן, והקווים הזקופים הם הכפולות של יחידת הניסיון שלכם. הגרף מראה כמה גרועה ההתאמה של כל יחידה.",
      },
    },
    {
      en: "There is a deep dip near $1.6 \\times 10^{-19}$ C and another at half of that. Half the unit fits because every whole number of units is also a whole number of halves. The true step is the *largest* one that fits all the data.",
      he: "יש שקע עמוק ליד $1.6 \\times 10^{-19}$ C, ועוד אחד בחצי מהערך הזה. חצי יחידה מתאימה כי כל מספר שלם של יחידות הוא גם מספר שלם של חצאים. המנה האמיתית היא היחידה *הגדולה ביותר* שמתאימה לכל הנתונים.",
    },
  ],
  sections: [
    {
      title: { en: "How a drop of oil is weighed and counted", he: "איך שוקלים טיפת שמן וסופרים את המטענים שלה" },
      blocks: [
        {
          en: "Millikan sprayed fine oil between two level metal plates and followed a single drop through a small telescope. With no voltage the drop sinks at a steady speed, because the drag of the air balances its weight. [[term:stokes-law|Stokes' law]] turns that speed into the size and the weight of the drop.",
          he: "מיליקן ריסס שמן דק בין שני לוחות מתכת אופקיים ועקב אחרי טיפה אחת בטלסקופ קטן. בלי מתח הטיפה שוקעת במהירות קבועה, כי הגרר של האוויר מאזן את המשקל שלה. [[term:stokes-law|חוק סטוקס]] הופך את המהירות הזאת לגודל ולמשקל של הטיפה.",
        },
        {
          en: "Then the voltage is switched on, and the field pulls the charged drop up. The speed of its climb shows the pull, and the pull divided by the field is the charge. Now and then the drop caught an ion from the air. Its speed jumped, and the jumps were always whole multiples of one smallest jump.",
          he: "אחר כך מפעילים את המתח, והשדה מושך את הטיפה הטעונה למעלה. מהירות העלייה מגלה את כוח המשיכה, והכוח חלקי השדה הוא המטען. מדי פעם תפסה הטיפה יון מהאוויר. המהירות שלה קפצה, והקפיצות היו תמיד כפולות שלמות של קפיצה אחת, הקטנה ביותר.",
        },
        {
          scene: "OilDropScene",
          caption: {
            en: "The climb of one oil drop counts the charges on it. The drop sinks with the field off and climbs with it on. Add one charge at a time: each adds the same speed, and Millikan's points fall on whole numbers.",
            he: "העלייה של טיפת שמן אחת סופרת את המטענים שעליה. הטיפה שוקעת כשהשדה כבוי ועולה כשהוא פועל. הוסיפו מטען אחד בכל פעם: כל אחד מוסיף אותה מהירות, והנקודות של מיליקן נופלות על מספרים שלמים.",
          },
        },
        {
          en: "The result published in 1913 was $4.774 \\times 10^{-10}$ in the old electrostatic units, which is $1.592 \\times 10^{-19}$ C. That is 0.6% below today's value. The main cause was the figure he used for the viscosity of air, found to be wrong in the 1930s.",
          he: "התוצאה שפורסמה ב־1913 הייתה $4.774 \\times 10^{-10}$ ביחידות האלקטרוסטטיות הישנות, שהם $1.592 \\times 10^{-19}$ C. זה נמוך ב־⁦0.6%⁩ מהערך של היום. הסיבה העיקרית היא הערך שהשתמש בו לצמיגות האוויר. בשנות ה־30 התברר שהוא שגוי.",
        },
      ],
    },
    {
      title: { en: "Which drops he left out", he: "אילו טיפות הוא השמיט" },
      blocks: [
        {
          en: "The paper says that its 58 drops are not a selected group but all the drops studied on sixty consecutive days. His notebooks show that he measured more drops than he published, with remarks such as “beauty publish” beside some of them. Many of the others were too large or too small to be measured well, or their runs were broken off. Later calculations suggest that including them would hardly have changed the value, although the scatter would have been larger. The sentence in the paper was still not true, and the case is often used to teach how data should be reported.",
          he: "במאמר כתוב ש־58 הטיפות אינן קבוצה נבחרת אלא כל הטיפות שנחקרו בשישים ימים רצופים. המחברות שלו מראות שהוא מדד יותר טיפות משפרסם, וליד כמה מהן יש הערות כמו ״יופי, לפרסם״. רבות מהאחרות היו גדולות מדי או קטנות מדי למדידה טובה, או שהמדידה שלהן נקטעה. מחישובים מאוחרים יותר עולה שאילו נכללו, הערך כמעט לא היה משתנה, אבל הפיזור היה גדול יותר. ובכל זאת המשפט שבמאמר לא היה נכון, והמקרה משמש לעיתים קרובות כדי ללמד איך צריך לדווח על נתונים.",
        },
      ],
    },
    {
      title: { en: "Is there anything smaller?", he: "האם יש משהו קטן יותר?" },
      blocks: [
        {
          en: "Quarks have charges of $+\\tfrac{2}{3}e$ and $-\\tfrac{1}{3}e$. They have never been found alone. They are bound in groups whose charges add up to whole numbers: two up quarks and one down quark make a proton, $\\tfrac{2}{3} + \\tfrac{2}{3} - \\tfrac{1}{3} = 1$.",
          he: "לקווארקים יש מטענים של $+\\tfrac{2}{3}e$ ושל $-\\tfrac{1}{3}e$. מעולם לא מצאו אותם לבדם. הם קשורים בקבוצות שסכום המטענים שלהן הוא מספר שלם: שני קווארקים למעלה וקווארק אחד למטה יוצרים פרוטון, $\\tfrac{2}{3} + \\tfrac{2}{3} - \\tfrac{1}{3} = 1$.",
        },
        {
          en: "In thin layers of electrons, very cold and in a strong magnetic field, the electrons can move together in such a way that a disturbance carries a third of $e$. The 1998 Nobel Prize in Physics was given for the discovery and explanation of this. The disturbance is a joint motion of many electrons, and each of them keeps its full charge.",
          he: "בשכבות דקות של אלקטרונים, קרות מאוד ובשדה מגנטי חזק, האלקטרונים יכולים לנוע יחד כך שהפרעה בשכבה נושאת שליש של $e$. על הגילוי ועל ההסבר ניתן פרס נובל לפיזיקה של 1998. ההפרעה היא תנועה משותפת של אלקטרונים רבים, וכל אחד מהם שומר על המטען המלא שלו.",
        },
        {
          en: "Why the proton and the electron have charges of exactly the same size is not explained by the measurements. Experiments show that any difference is smaller than about $10^{-21}\\,e$, provided that charge is conserved when a neutron decays.",
          he: "המדידות לא מסבירות למה לפרוטון ולאלקטרון יש מטענים שווים בדיוק בגודלם. ניסויים מראים שאם יש הבדל, הוא קטן מ־$10^{-21}\\,e$ בערך, בתנאי שהמטען נשמר כשנייטרון מתפרק.",
        },
      ],
    },
    {
      title: { en: "Why the value is exact", he: "למה הערך מדויק" },
      blocks: [
        {
          en: "Until 2019 the ampere was defined by the force between two wires, and $e$ had to be measured. On 20 May 2019 this was turned round. The value of $e$ was fixed by agreement, and the [[term:coulomb-unit|coulomb]] and the [[term:ampere-unit|ampere]] follow from it. Better experiments can no longer change $e$. They improve how well we can realise an ampere.",
          he: "עד 2019 הוגדר האמפר לפי הכוח בין שני תילים, ואת $e$ היה צריך למדוד. ב־20 במאי 2019 התהפך הסדר. הערך של $e$ נקבע בהסכמה, ו[[term:coulomb-unit|הקולון]] ו[[term:ampere-unit|האמפר]] נובעים ממנו. ניסויים טובים יותר כבר לא יכולים לשנות את $e$. הם משפרים את הדיוק שבו אנחנו יכולים ליצור אמפר.",
        },
        {
          en: "The same number appears in the [[term:electron-volt|electronvolt]]. One electronvolt is the energy that a charge of $e$ gains in crossing one volt, so it is $1.602176634 \\times 10^{-19}$ joule.",
          he: "אותו מספר מופיע ב[[term:electron-volt|אלקטרון־וולט]]. אלקטרון־וולט אחד הוא האנרגיה שמטען של $e$ מקבל כשהוא עובר מתח של וולט אחד, כלומר $1.602176634 \\times 10^{-19}$ ג׳אול.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "e = 1.602176634 \\times 10^{-19}\\ \\text{C}",
      text: {
        en: "The value, exact since 20 May 2019.",
        he: "הערך, מדויק מאז 20 במאי 2019.",
      },
    },
    {
      tex: "q = n\\,e,\\qquad n = 0, \\pm 1, \\pm 2, \\dots",
      text: {
        en: "Quantisation of charge. The charge q of any free body is a whole number n of elementary charges.",
        he: "קוונטיזציה של המטען. המטען q של כל גוף חופשי הוא מספר שלם n של מטענים יסודיים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    },
    {
      tex: "n\\,e\\,\\frac{V}{d} = m' g",
      text: {
        en: "A drop with n elementary charges, held still between two plates a distance d apart with a voltage V: the electric pull equals the weight, less the buoyancy of the air. m′ is the mass less that of the displaced air.",
        he: "טיפה עם n מטענים יסודיים, שמוחזקת במקומה בין שני לוחות במרחק d ובמתח V: הכוח החשמלי שווה למשקל פחות כוח העילוי של האוויר. ‏⁦m′⁩ היא המסה פחות מסת האוויר שהטיפה דוחקת.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "e = \\frac{F}{N_A}",
      text: {
        en: "The elementary charge from chemistry. The charge F of one mole of electrons, 96,485 C, is divided by the Avogadro constant.",
        he: "המטען היסודי מתוך הכימיה. המטען F של מול אחד של אלקטרונים, ⁦96,485 C⁩, מחולק בקבוע אבוגדרו.",
      },
    },
  ],
  table: {
    title: { en: "How the value of e became known", he: "איך נודע הערך של e" },
    intro: {
      en: "Older values are converted to coulombs. The last column compares them with the exact value.",
      he: "הערכים הישנים הומרו לקולונים. העמודה האחרונה משווה אותם לערך המדויק.",
    },
    header: [
      { en: "When", he: "מתי" },
      { en: "Who and how", he: "מי ואיך" },
      { en: "Value (10⁻¹⁹ C)", he: "הערך ⁦(10⁻¹⁹ C)⁩" },
      { en: "Difference", he: "ההפרש" },
    ],
    rows: [
      ["1874", { en: "George Johnstone Stoney, from electrolysis and an estimate of the number of molecules", he: "ג׳ורג׳ ג׳ונסטון סטוני, מאלקטרוליזה ומאומדן של מספר המולקולות" }, { en: "about 0.1", he: "בערך 0.1" }, { en: "one sixteenth of the true value", he: "חלק אחד מ־16 של הערך האמיתי" }],
      ["1913", { en: "Robert Millikan, oil drops", he: "רוברט מיליקן, טיפות שמן" }, "1.592", { en: "0.6% low", he: "נמוך ב־⁦0.6%⁩" }],
      [{ en: "1930s", he: "שנות ה־30" }, { en: "From electrolysis and the Avogadro constant", he: "מאלקטרוליזה ומקבוע אבוגדרו" }, "1.6018", { en: "0.02% low", he: "נמוך ב־⁦0.02%⁩" }],
      ["2014", { en: "Recommended value before the change", he: "הערך המומלץ לפני השינוי" }, "1.6021766208", { en: "8 parts per billion low", he: "נמוך ב־8 חלקים למיליארד" }],
      [{ en: "Since 2019", he: "מאז 2019" }, { en: "Fixed by definition", he: "נקבע בהגדרה" }, "1.602176634", { en: "exact", he: "מדויק" }],
    ],
  },
  timeline: [
    {
      year: "1874",
      title: { en: "A unit of electricity", he: "יחידה של חשמל" },
      text: {
        en: "At a meeting in Belfast George Johnstone Stoney argues that electrolysis points to a smallest charge and estimates its size. His figure is about sixteen times too low.",
        he: "בכינוס בבלפסט טוען ג׳ורג׳ ג׳ונסטון סטוני שהאלקטרוליזה מצביעה על מטען קטן ביותר, ואומד את גודלו. המספר שלו קטן מדי, בערך פי שישה־עשר.",
      },
    },
    {
      year: "1891",
      title: { en: "The word electron", he: "המילה אלקטרון" },
      text: {
        en: "Stoney proposes the name *electron* for this unit of charge. The particle that now has the name is found six years later.",
        he: "סטוני מציע את השם *אלקטרון* ליחידת המטען הזאת. החלקיק שנושא היום את השם מתגלה שש שנים אחר כך.",
      },
    },
    {
      year: "1897",
      title: { en: "The particle", he: "החלקיק" },
      text: {
        en: "J. J. Thomson concludes that cathode rays consist of light, negatively charged particles, which he calls corpuscles.",
        he: "ג׳ ג׳ תומסון מסיק שקרני קתודה מורכבות מחלקיקים קלים בעלי מטען שלילי, והוא קורא להם corpuscles, גופיפים.",
      },
    },
    {
      year: "1909",
      title: { en: "From water to oil", he: "ממים לשמן" },
      text: {
        en: "Millikan's water drops evaporate too fast. With his graduate student Harvey Fletcher he turns to oil, sprayed from a perfume atomiser.",
        he: "טיפות המים של מיליקן מתאדות מהר מדי. יחד עם תלמיד המחקר שלו הארווי פלטשר הוא עובר לשמן, שמרוסס ממרסס של בושם.",
      },
    },
    {
      year: "1913",
      title: { en: "The oil-drop value", he: "הערך מטיפות השמן" },
      text: {
        en: "[[person:robert-millikan|Millikan]] publishes 58 drops and a value for e with a stated uncertainty of 0.2%. He receives the Nobel Prize for 1923.",
        he: "[[person:robert-millikan|מיליקן]] מפרסם 58 טיפות וערך של e, ומצהיר על אי־ודאות של ⁦0.2%⁩. הוא מקבל את פרס נובל לשנת 1923.",
      },
    },
    {
      year: "1998",
      title: { en: "Fractions in a quantum fluid", he: "שברים בנוזל קוונטי" },
      text: {
        en: "Robert Laughlin, Horst Störmer and Daniel Tsui share the Nobel Prize for a state of matter whose excitations carry a fraction of e.",
        he: "רוברט לפלין, הורסט שטרמר ודניאל צוי חולקים את פרס נובל על מצב של חומר שהעירורים בו נושאים שבר של e.",
      },
    },
    {
      year: "2019",
      title: { en: "An exact number", he: "מספר מדויק" },
      text: {
        en: "From 20 May the value of e is fixed in the International System of Units.",
        he: "מ־20 במאי הערך של e קבוע במערכת היחידות הבינלאומית.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the charge of an electron?", he: "מהו המטען של אלקטרון?" },
      answer: {
        en: "It is −1.602176634 × 10⁻¹⁹ C, or −e. The symbol e stands for the positive size of the charge, so the minus sign has to be written separately.",
        he: "⁦−1.602176634 × 10⁻¹⁹ C⁩, כלומר ⁦−e⁩. האות e מציינת את גודל המטען, מספר חיובי, ולכן את סימן המינוס צריך לכתוב בנפרד.",
      },
    },
    {
      question: { en: "How many electrons make one coulomb?", he: "כמה אלקטרונים יש בקולון אחד?" },
      answer: {
        en: "About 6.24 × 10¹⁸. It is one divided by 1.602176634 × 10⁻¹⁹.",
        he: "בערך ⁦6.24 × 10¹⁸⁩. זה אחד חלקי ⁦1.602176634 × 10⁻¹⁹⁩.",
      },
    },
    {
      question: { en: "Do quarks break the rule that e is the smallest charge?", he: "האם הקווארקים שוברים את הכלל ש־e הוא המטען הקטן ביותר?" },
      answer: {
        en: "They have charges of one third and two thirds of e, but they are never found alone. Every particle that can be separated and measured has a whole number of elementary charges, so the rule holds for free particles.",
        he: "המטענים שלהם הם שליש ושני שלישים של e, אבל אף פעם לא מוצאים אותם לבדם. לכל חלקיק שאפשר להפריד ולמדוד יש מספר שלם של מטענים יסודיים, ולכן הכלל נכון לחלקיקים חופשיים.",
      },
    },
    {
      question: { en: "Did Millikan cheat?", he: "האם מיליקן רימה?" },
      answer: {
        en: "He wrote that he had published all his drops, and the notebooks show that this was not so. The drops he left out were mostly incomplete or hard to measure, and they would have changed the value very little. The claim was wrong; the result was sound.",
        he: "הוא כתב שפרסם את כל הטיפות שלו, והמחברות מראות שזה לא היה נכון. הטיפות שהשמיט היו ברובן מדידות שנקטעו או טיפות שקשה למדוד, והן היו משנות את הערך מעט מאוד. ההצהרה הייתה שגויה, והתוצאה הייתה טובה.",
      },
    },
    {
      question: { en: "Is the elementary charge the same as the number 2.718…?", he: "האם המטען היסודי הוא אותו דבר כמו המספר ⁦2.718…⁩?" },
      answer: {
        en: "No. The letter e is used for both. The base of natural logarithms is a pure number, and the elementary charge is a quantity with a unit.",
        he: "לא. האות e משמשת לשניהם. הבסיס של הלוגריתמים הטבעיים הוא מספר טהור, והמטען היסודי הוא גודל עם יחידה.",
      },
    },
  ],
  related: ["electric-charge", "coulomb-unit", "electron-volt", "ampere-unit", "stokes-law", "avogadro-number", "torsion-balance"],
  links: [
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/26-2018/resolution-1",
      label: { en: "The revision of the SI, with the value of e", he: "השינוי במערכת היחידות הבינלאומית, עם הערך של e" },
      publisher: "BIPM",
    },
    {
      url: "https://ifsc.usp.br/lavfis/wp-content/uploads/2024/04/On-the-Elementary-Electrical-Charge-and-the-Avogadro-Constant.pdf",
      label: { en: "Millikan's paper of 1913: On the Elementary Electrical Charge and the Avogadro Constant", he: "המאמר של מיליקן מ־1913: על המטען החשמלי היסודי ועל קבוע אבוגדרו" },
      publisher: "Physical Review, copy at the University of São Paulo",
    },
    {
      url: "https://www.aps.org/apsnews/2006/08/robert-millikan-oil-drop-results",
      label: { en: "Millikan's results, Fletcher's part and the notebooks", he: "התוצאות של מיליקן, חלקו של פלטשר והמחברות" },
      publisher: "American Physical Society",
    },
    {
      url: "https://pml.nist.gov/cuu/Constants/historical1.html",
      label: { en: "Why Millikan's value was too low", he: "למה הערך של מיליקן היה נמוך מדי" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/cuu/Constants/ArchiveASCII/allascii_2014.txt",
      label: { en: "Recommended values of the constants, 2014", he: "הערכים המומלצים של הקבועים, 2014" },
      publisher: "NIST",
    },
    {
      url: "https://www.tcd.ie/physics/300/history/exhibition-gallery/george-stoney/",
      label: { en: "George Johnstone Stoney and the charge of the electron", he: "ג׳ורג׳ ג׳ונסטון סטוני והמטען של האלקטרון" },
      publisher: "Trinity College Dublin",
    },
    {
      url: "https://history.aip.org/exhibits/electron/jjelectr.htm",
      label: { en: "Thomson's corpuscles", he: "הגופיפים של תומסון" },
      publisher: "American Institute of Physics",
    },
    {
      url: "https://openstax.org/books/college-physics-2e/pages/18-1-static-electricity-and-charge-conservation-of-charge",
      label: { en: "Charges of electrons, protons and quarks", he: "המטענים של אלקטרונים, פרוטונים וקווארקים" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1998/press-release/",
      label: { en: "Fractionally charged excitations: the Nobel Prize of 1998", he: "עירורים עם שבר של מטען: פרס נובל של 1998" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://arxiv.org/abs/1102.2766",
      label: { en: "Limits on the difference between proton and electron charge", he: "הגבול על ההבדל בין מטען הפרוטון למטען האלקטרון" },
      publisher: "arXiv",
    },
  ],
};
