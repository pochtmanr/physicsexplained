import type { TermArticle } from "./types";

const FLUCTUATIONS = { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" } as const;
const BROWNIAN = { branchSlug: "thermodynamics", topicSlug: "brownian-motion" } as const;

export const fluctuationDissipationTheorem: TermArticle = {
  seo: {
    title: { en: "Fluctuation–Dissipation Theorem: Meaning in Plain Words", he: "משפט התנודות והדיסיפציה: המשמעות במילים פשוטות" },
    description: { en: "The fluctuation–dissipation theorem says that whatever resists a push also jitters by itself, by an amount set by the temperature. Forms and limits.", he: "משפט התנודות והדיסיפציה אומר שכל מה שמתנגד לדחיפה גם מרצד מעצמו, במידה שהטמפרטורה קובעת. הצורות של המשפט והגבולות שלו." },
  },
  definition: [
    { en: "The fluctuation–dissipation theorem links two things that look unrelated. One is friction: how a system resists when you push it, and turns your work into heat. The other is noise: how the same system jitters when you leave it alone. The theorem says that in [[term:thermal-equilibrium|thermal equilibrium]] each fixes the other, and that only the temperature stands between them.", he: "משפט התנודות והדיסיפציה קושר בין שני דברים שנראים זרים זה לזה. האחד הוא חיכוך: איך מערכת מתנגדת כשדוחפים אותה, והופכת את העבודה שלכם לחום. האחר הוא רעש: איך אותה מערכת מרצדת כשמניחים לה. לפי המשפט, ב[[term:thermal-equilibrium|שיווי משקל תרמי]] כל אחד מהם קובע את האחר, ורק הטמפרטורה עומדת ביניהם." },
    { en: "A grain in water shows why. The molecules that brake a moving grain are the same ones that shake a resting grain. Say the liquid could only brake. Then every grain would come to a complete stop. If it could only shake, the grain would get hotter and hotter. A grain that stays at the temperature of the water needs both, and in one exact proportion.", he: "גרגיר במים מראה למה. המולקולות שבולמות גרגיר נע הן אותן מולקולות שמנערות גרגיר נח. נניח שהנוזל היה יכול רק לבלום. אז היה כל גרגיר נעצר לגמרי. אילו היה יכול רק לנער, היה הגרגיר מתחמם עוד ועוד. גרגיר שנשאר בטמפרטורה של המים צריך את שניהם, וביחס אחד מדויק." },
    {
      scene: "KicksAndDragScene",
      caption: { en: "Only one strength of kicks belongs to each drag. Every grain gets a shove, and then the drag and the random kicks of the liquid act on it. Change one without the other, and the grains end up colder or hotter than the liquid. Change both alike, and they return to its 300 K.", he: "לכל גרר מתאימה עוצמה אחת בלבד של בעיטות. כל גרגיר מקבל דחיפה, ואז פועלים עליו הגרר והבעיטות האקראיות של הנוזל. שנו אחד מהם בלי האחר, והגרגירים יהיו בסוף קרים או חמים מהנוזל. שנו את שניהם באותה מידה, והם חוזרים ל־⁦300 K⁩ שלו." },
    },
    { en: "In symbols, a grain of mobility $\\mu$ feels a random force whose mean square is $S_F = 4k_BT/\\mu$ for each hertz of bandwidth. The drag is $1/\\mu$. Nothing about the molecules appears, neither their size nor their number.", he: "בסמלים: על גרגיר שהניידות שלו $\\mu$ פועל כוח אקראי שממוצע הריבוע שלו הוא $S_F = 4k_BT/\\mu$ לכל הרץ של רוחב פס. הגרר הוא $1/\\mu$. שום דבר על המולקולות לא מופיע כאן, לא הגודל שלהן ולא המספר שלהן." },
    { en: "For a grain $1\\ \\mu\\text{m}$ across in water at 20 °C this gives about 12 femtonewtons for a band of one hertz. The grain's own weight in water, if it is made of quartz, is 8.5 femtonewtons.", he: "לגרגיר בקוטר $1\\ \\mu\\text{m}$ במים ב־⁦20 °C⁩ זה נותן כ־12 פמטו־ניוטון בפס של הרץ אחד. המשקל של הגרגיר עצמו במים, אם הוא עשוי קוורץ, הוא 8.5 פמטו־ניוטון." },
  ],
  sections: [
    {
      title: { en: "Two experiments with one answer", he: "שני ניסויים ותשובה אחת" },
      blocks: [
        { en: "The theorem can also be told without any force. Hold a grain in the middle of a light trap, which pulls it back like a weak spring. In the first experiment, do nothing and film the jitter. Multiply the position at one moment by the position a time $t$ later, and average. The product fades as the grain forgets where it was.", he: "אפשר לספר את המשפט גם בלי שום כוח. החזיקו גרגיר באמצע של מלכודת אור, שמושכת אותו בחזרה כמו קפיץ חלש. בניסוי הראשון אל תעשו דבר, וצלמו את הריצוד. הכפילו את המקום ברגע אחד במקום כעבור זמן $t$, וקחו ממוצע. המכפלה דועכת ככל שהגרגיר שוכח איפה היה." },
        { en: "In the second experiment push the grain aside with a small steady force $F$, let go, and watch it come back. It returns at the pace at which the jitter forgets. In fact the two curves are one and the same, once the first is divided by $k_BT$ and the second by the push.", he: "בניסוי השני דחפו את הגרגיר הצידה בכוח קטן וקבוע $F$, עזבו, וראו איך הוא חוזר. הוא חוזר בקצב שבו הריצוד שוכח. למעשה שתי העקומות הן אותה עקומה, אחרי שמחלקים את הראשונה ב־$k_BT$ ואת השנייה בכוח הדחיפה." },
        {
          scene: "RestAndReleaseScene",
          caption: { en: "The memory of the jitter and the return after a push. The rings come from a grain that nobody touched. The squares come from 400 releases. Both fall on one curve. Stiffen the trap, thicken the liquid or heat it, and they move together.", he: "הזיכרון של הריצוד והחזרה אחרי דחיפה. הטבעות באות מגרגיר שאיש לא נגע בו. הריבועים באים מ־400 שחרורים. אלה ואלה נופלים על עקומה אחת. הקשיחו את המלכודת, הסמיכו את הנוזל או חממו אותו, והם נעים יחד." },
        },
        { en: "So a system tells you how it will react to a small push before you have pushed it. You only have to watch it long enough. An engineer can read the stiffness of the trap from the film alone.", he: "כך מערכת מגלה לכם איך תגיב לדחיפה קטנה עוד לפני שדחפתם אותה. צריך רק להתבונן בה מספיק זמן. מהנדס יכול לקרוא את הקשיחות של המלכודת מהסרט לבדו." },
        { en: "The rule holds at every frequency. A system that loses energy strongly when it is driven at some frequency is noisy at that frequency. One that loses little is quiet there.", he: "הכלל נכון בכל תדירות. מערכת שמאבדת הרבה אנרגיה כשמניעים אותה בתדירות מסוימת רועשת בתדירות הזאת. מערכת שמאבדת שם מעט שקטה שם." },
      ],
    },
    {
      title: { en: "The same law in different clothes", he: "אותו חוק בלבוש אחר" },
      blocks: [
        { en: "The first form was found in 1905. The [[term:einstein-relation|Einstein relation]] $D = \\mu\\,k_BT$ connects the spreading of grains with their drag. The second came from telephone engineering in 1928: a resistor makes [[term:johnson-noise|Johnson noise]] in proportion to its resistance. The derivation is on the page about [[/thermodynamics/fluctuations-and-dissipation|fluctuations and dissipation]].", he: "הצורה הראשונה נמצאה ב־1905. [[term:einstein-relation|יחס איינשטיין]] $D = \\mu\\,k_BT$ קושר את ההתפשטות של גרגירים לגרר שלהם. השנייה באה מהנדסת הטלפונים ב־1928: נגד יוצר [[term:johnson-noise|רעש ג׳ונסון]] שפרופורציונלי להתנגדות שלו. הגזירה נמצאת בעמוד על [[/thermodynamics/fluctuations-and-dissipation|תנודות ודיסיפציה]]." },
        { en: "Light has its own form. A surface that absorbs well also glows well when it is hot, and a perfect absorber is a [[term:black-body|black body]]. In each case the thing that takes energy in is the thing that gives noise out.", he: "גם לאור יש צורה משלו. משטח שבולע היטב גם זוהר היטב כשהוא חם, ובולע מושלם הוא [[term:black-body|גוף שחור]]. בכל אחד מהמקרים, מה שקולט אנרגיה הוא גם מה שפולט רעש." },
        { en: "The theorem is a warning for builders of fine instruments. A mirror hung from a wire trembles with heat, and the friction inside the wire decides at which frequencies. Low loss means low noise. So the search for a quiet mirror is a search for materials that ring for a long time.", he: "המשפט הוא אזהרה לבוני מכשירים עדינים. מראה שתלויה על תיל רועדת מחום, והחיכוך שבתוך התיל קובע באילו תדירויות. הפסד קטן פירושו רעש קטן. לכן חיפוש אחרי מראה שקטה הוא חיפוש אחרי חומרים שמצלצלים זמן רב." },
      ],
    },
    {
      title: { en: "Where it stops", he: "איפה הוא נפסק" },
      blocks: [
        { en: "Two conditions are built in. The push must be weak, so that twice the push gives twice the response. And the system must be in equilibrium. Glass that is still settling breaks the theorem, and so does everything that burns fuel.", he: "שני תנאים מובנים בו. הדחיפה חייבת להיות חלשה, כך שדחיפה כפולה נותנת תגובה כפולה. והמערכת חייבת להיות בשיווי משקל. זכוכית שעדיין מתייצבת מפרה את המשפט, וכך גם כל דבר ששורף דלק." },
        { en: "Biologists turned the failure into a tool. In 2001 Pascal Martin, James Hudspeth and Frank Jülicher watched a bundle of tiny hairs from the inner ear of a bullfrog. They measured its jitter and its response to a glass fibre. The two did not match at any frequency they tried. Near 8 hertz the bundle moved far more than heat could explain. It was moving by its own power.", he: "ביולוגים הפכו את הכישלון לכלי. ב־2001 צפו פסקל מרטין, ג׳יימס הדספת׳ ופרנק יוליכר בצרור של שערות זעירות מהאוזן הפנימית של צפרדע שור. הם מדדו את הריצוד שלו ואת התגובה שלו לסיב זכוכית. השניים לא התאימו זה לזה באף תדירות שניסו. ליד 8 הרץ זז הצרור הרבה יותר ממה שהחום יכול להסביר. הוא נע בכוחות עצמו." },
        { en: "There is a quantum side too. The simple form assumes that a quantum of the frequency in question is small compared with $k_BT$. At room temperature that is true up to several terahertz. For higher frequencies or a very cold system, $k_BT$ is replaced by $\\tfrac12 hf\\coth(hf/2k_BT)$, which does not vanish at absolute zero.", he: "יש גם צד קוונטי. הצורה הפשוטה מניחה שהקוונטום של התדירות שבה מדובר קטן לעומת $k_BT$. בטמפרטורת החדר זה נכון עד כמה טרה־הרץ. בתדירויות גבוהות יותר, או במערכת קרה מאוד, במקום $k_BT$ בא $\\tfrac12 hf\\coth(hf/2k_BT)$, שלא מתאפס באפס המוחלט." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{\\langle x(t)\\rangle}{F} = \\frac{\\langle x(0)\\,x(t)\\rangle}{k_BT}",
      text: { en: "On one side the return after a small push F has ended, on the other the memory of the undisturbed jitter about the mean position 0.", he: "בצד אחד החזרה אחרי שדחיפה קטנה F נפסקה, ובצד האחר הזיכרון של הריצוד שאיש לא הפריע לו, סביב מקום ממוצע 0." },
      topic: FLUCTUATIONS,
    },
    {
      tex: "S_F = \\frac{4k_BT}{\\mu}",
      text: { en: "The mean square random force per hertz on a grain of mobility μ. Its drag is 1/μ.", he: "ממוצע הריבוע של הכוח האקראי לכל הרץ, על גרגיר שהניידות שלו μ. הגרר שלו הוא ⁦1/μ⁩." },
      topic: FLUCTUATIONS,
    },
    {
      tex: "S_x(f) = \\frac{4k_BT}{2\\pi f}\\,\\chi''(f)",
      text: { en: "The general form. S_x is the mean square jitter per hertz, and χ″ the part of the response that takes up energy at the frequency f.", he: "הצורה הכללית. ⁦S_x⁩ הוא ממוצע הריבוע של הריצוד לכל הרץ, ו־⁦χ″⁩ הוא החלק של התגובה שקולט אנרגיה בתדירות f." },
      topic: FLUCTUATIONS,
    },
    {
      tex: "D = \\mu\\,k_BT",
      text: { en: "The oldest case, the Einstein relation: D is the diffusion coefficient.", he: "המקרה הוותיק ביותר, יחס איינשטיין: D הוא מקדם הדיפוזיה." },
      topic: BROWNIAN,
    },
  ],
  table: {
    title: { en: "One law, many cases", he: "חוק אחד, מקרים רבים" },
    intro: { en: "Each row pairs a resistance with the noise that belongs to it.", he: "בכל שורה יש התנגדות והרעש ששייך לה." },
    header: [{ en: "System", he: "מערכת" }, { en: "What takes up energy", he: "מה קולט אנרגיה" }, { en: "What jitters", he: "מה מרצד" }, { en: "Name of the case", he: "שם המקרה" }],
    rows: [
      [{ en: "Grain in water", he: "גרגיר במים" }, { en: "Drag of the liquid", he: "הגרר של הנוזל" }, { en: "Position of the grain", he: "המקום של הגרגיר" }, { en: "Einstein relation, 1905", he: "יחס איינשטיין, 1905" }],
      [{ en: "Resistor", he: "נגד" }, { en: "Electrical resistance", he: "ההתנגדות החשמלית" }, { en: "Voltage across it", he: "המתח על הנגד" }, { en: "Johnson noise, 1928", he: "רעש ג׳ונסון, 1928" }],
      [{ en: "Hot surface", he: "משטח חם" }, { en: "Absorption of light", he: "הבליעה של אור" }, { en: "Light it gives off", he: "האור שהוא פולט" }, { en: "Thermal radiation", he: "קרינת חום" }],
      [{ en: "Hanging mirror", he: "מראה תלויה" }, { en: "Friction inside the wire and the glass", he: "החיכוך בתוך התיל והזכוכית" }, { en: "Position of the mirror", he: "המקום של המראה" }, { en: "Thermal noise of the mirror", he: "הרעש התרמי של המראה" }],
    ],
  },
  timeline: [
    { year: "1905", title: { en: "Drag and wandering", he: "גרר ונדידה" }, text: { en: "[[person:albert-einstein|Albert Einstein]] ties the diffusion of grains to their mobility, the first case of the theorem.", he: "[[person:albert-einstein|אלברט איינשטיין]] קושר את הדיפוזיה של גרגירים לניידות שלהם, המקרה הראשון של המשפט." } },
    { year: "1928", title: { en: "Resistance and hiss", he: "התנגדות ורחש" }, text: { en: "[[person:harry-nyquist|Harry Nyquist]] derives the noise of a resistor from the second law and equipartition.", he: "[[person:harry-nyquist|הארי נייקוויסט]] גוזר את הרעש של נגד מהחוק השני ומהחלוקה השווה." } },
    { year: "1951", title: { en: "The general proof", he: "ההוכחה הכללית" }, text: { en: "Herbert Callen and Theodore Welton prove the connection for any system with a weak response, with quantum mechanics included.", he: "הרברט קאלן ותאודור ולטון מוכיחים את הקשר לכל מערכת שהתגובה שלה חלשה, כולל מכניקת הקוונטים." } },
    { year: "1957", title: { en: "Kubo's formulas", he: "הנוסחאות של קובו" }, text: { en: "[[person:ryogo-kubo|Ryogo Kubo]] writes the response of a system directly as a memory of its fluctuations. Melville Green had found formulas of this kind in 1954.", he: "[[person:ryogo-kubo|ריוגו קובו]] כותב את התגובה של מערכת ישירות כזיכרון של התנודות שלה. מלוויל גרין מצא נוסחאות מהסוג הזה ב־1954." } },
    { year: "2001", title: { en: "A test for life", he: "מבחן לחיים" }, text: { en: "A hair bundle from a frog's ear violates the theorem, which shows that it is driven from inside.", he: "צרור שערות מאוזן של צפרדע מפר את המשפט, ומכאן שמשהו מבפנים מניע אותו." } },
  ],
  questions: [
    { question: { en: "What does dissipation mean?", he: "מה פירוש דיסיפציה?" }, answer: { en: "Ordered energy turning into heat. Friction, drag and electrical resistance do it. A pendulum in air loses its swing to the air in this way.", he: "אנרגיה מסודרת שנעשית חום. חיכוך, גרר והתנגדות חשמלית עושים את זה. כך מטוטלת באוויר מוסרת לאוויר את התנופה שלה." } },
    { question: { en: "Does more friction mean more jitter?", he: "האם יותר חיכוך פירושו יותר ריצוד?" }, answer: { en: "More *random force*, yes. A grain in syrup is hit harder than a grain in water, yet it wanders less, because the drag holds it back even more. In a trap the width of the jitter does not depend on the friction at all, only its pace does.", he: "יותר *כוח אקראי*, כן. גרגיר בסירופ סופג מכות חזקות יותר מגרגיר במים, ובכל זאת הוא נודד פחות, כי הגרר מעכב אותו עוד יותר. במלכודת, רוחב הריצוד לא תלוי בחיכוך בכלל, רק הקצב שלו." } },
    { question: { en: "Can noise be removed without cooling?", he: "האם אפשר להיפטר מרעש בלי לקרר?" }, answer: { en: "It can be moved. In a system with little friction the jitter is gathered in a narrow range around its natural frequency, and is weak elsewhere. Detectors of [[term:gravitational-wave|gravitational waves]] use this: their mirrors hang so that the strong jitter lies outside the band in which they listen.", he: "אפשר להעביר אותו למקום אחר. במערכת שהחיכוך בה קטן, הריצוד מתרכז בתחום צר סביב התדירות העצמית שלה, וחלש בשאר המקומות. גלאים של [[term:gravitational-wave|גלי כבידה]] משתמשים בזה: המראות שלהם תלויות כך שהריצוד החזק נמצא מחוץ לתחום שבו הם מאזינים." } },
    { question: { en: "Is it a theorem or a law of nature?", he: "זה משפט או חוק טבע?" }, answer: { en: "A theorem. It follows from the [[term:boltzmann-distribution|Boltzmann distribution]] and the laws of motion, for any system in equilibrium that is only weakly disturbed.", he: "משפט. הוא נובע מ[[term:boltzmann-distribution|התפלגות בולצמן]] ומחוקי התנועה, לכל מערכת בשיווי משקל שמפריעים לה רק מעט." } },
  ],
  related: ["fluctuation", "einstein-relation", "johnson-noise", "brownian-motion", "thermal-equilibrium", "drag", "equipartition-theorem", "black-body"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Fluctuation%E2%80%93dissipation_theorem", label: { en: "Fluctuation–dissipation theorem", he: "משפט התנודות והדיסיפציה" }, publisher: "Wikipedia" },
    { url: "https://www.pks.mpg.de/fileadmin/user_upload/MPIPKS/group_pages/BiologicalPhysics/juelicher/publications/2000-2003/mhj_pnas_2001.pdf", label: { en: "P. Martin, A. J. Hudspeth and F. Jülicher, Comparison of a hair bundle's spontaneous oscillations with its response to mechanical stimulation (2001)", he: "פ׳ מרטין, א׳ ג׳ הדספת׳ ופ׳ יוליכר, השוואה בין התנודות הספונטניות של צרור שערות לתגובה שלו לגירוי מכני (2001)" }, publisher: "Max Planck Institute for the Physics of Complex Systems" },
    { url: "https://www.physik.uni-augsburg.de/theo1/hanggi/History/Nyquist.pdf", label: { en: "H. Nyquist, Thermal Agitation of Electric Charge in Conductors (1928)", he: "ה׳ נייקוויסט, התנועה התרמית של מטען חשמלי במוליכים (1928)" }, publisher: "University of Augsburg" },
    { url: "https://en.wikipedia.org/wiki/Green%E2%80%93Kubo_relations", label: { en: "Green–Kubo relations", he: "יחסי גרין–קובו" }, publisher: "Wikipedia" },
  ],
};
