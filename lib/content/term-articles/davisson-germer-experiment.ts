import type { TermArticle } from "./types";

export const davissonGermerExperiment: TermArticle = {
  seo: {
    title: { en: "Davisson–Germer Experiment: Set-up, Result, Meaning", he: "ניסוי דייוויסון–גרמר: המערך, התוצאה והמשמעות" },
    description: {
      en: "In 1927 Davisson and Germer fired slow electrons at a nickel crystal and found the beams a wave would make. The set-up, the 54-volt result and the data.",
      he: "ב־1927 ירו דייוויסון וגרמר אלקטרונים איטיים על גביש ניקל ומצאו את האלומות שגל היה יוצר. המערך, התוצאה ב־54 וולט והנתונים.",
    },
  },
  definition: [
    {
      en: "The Davisson–Germer experiment was the first measurement of the wavelength of electrons. In 1927 [[person:clinton-davisson|Clinton Davisson]] and [[person:lester-germer|Lester Germer]], at Bell Telephone Laboratories in New York, fired slow electrons straight at a nickel crystal. They bounced off strongly in a few directions only, as a wave does from a grating.",
      he: "ניסוי דייוויסון–גרמר היה המדידה הראשונה של אורך הגל של אלקטרונים. ב־1927 ירו [[person:clinton-davisson|קלינטון דייוויסון]] ו[[person:lester-germer|לסטר גרמר]], במעבדות הטלפון של בל בניו יורק, אלקטרונים איטיים היישר על גביש ניקל. הם ניתזו בחוזקה רק בכמה כיוונים, כמו גל מסריג.",
    },
    {
      en: "The best-known beam appears at 54 volts and 50° from the incoming beam. From the angle and the spacing of the atoms, the wave is 0.165 nm long. [[person:louis-de-broglie|De Broglie's]] formula $\\lambda = h/p$ gives 0.167 nm for electrons of 54 [[term:electron-volt|electronvolts]]. That agreement showed that matter has waves.",
      he: "האלומה הידועה ביותר מופיעה ב־54 וולט ובזווית ⁦50°⁩ מהאלומה הנכנסת. מהזווית ומהמרחק בין האטומים יוצא שאורך הגל הוא ⁦0.165 nm⁩. הנוסחה של [[person:louis-de-broglie|דה ברויי]], $\\lambda = h/p$, נותנת ⁦0.167 nm⁩ לאלקטרונים של 54 [[term:electron-volt|אלקטרון־וולט]]. ההתאמה הזאת הראתה שלחומר יש גלים.",
    },
    {
      scene: "DavissonGermerScene",
      caption: {
        en: "Electrons strike a nickel crystal while a detector swings round it. The curve shows the current in every direction. Set 54 volts and a spur stands out near 50°, where the extra path between two rows of atoms equals the wavelength h/p. The direction is computed; the height of the spur is schematic.",
        he: "אלקטרונים פוגעים בגביש ניקל בזמן שגלאי סובב סביבו. העקומה מראה את הזרם בכל כיוון. קבעו 54 וולט, וזיז בולט ליד ⁦50°⁩, במקום שבו הדרך הנוספת בין שתי שורות אטומים שווה לאורך הגל ⁦h/p⁩. הכיוון מחושב; גובה הזיז סכמטי.",
      },
    },
  ],
  sections: [
    {
      title: { en: "The apparatus", he: "המערכת" },
      blocks: [
        {
          en: "Everything sat inside an evacuated glass bulb. A hot tungsten ribbon gave off electrons. A voltage between the ribbon and a set of plates with holes 1 mm wide turned them into a narrow beam of known speed. Seven millimetres farther on was the target, a block of nickel 8 by 5 by 3 mm, cut so that the beam met a face on which the atoms form triangles.",
          he: "הכול ישב בתוך נורת זכוכית מרוקנת מאוויר. סרט טונגסטן לוהט פלט אלקטרונים. מתח בין הסרט לסדרת לוחיות עם חורים ברוחב ⁦1 mm⁩ הפך אותם לאלומה צרה במהירות ידועה. שבעה מילימטרים הלאה עמדה המטרה, גוש ניקל של ⁦8 × 5 × 3 mm⁩, חתוך כך שהאלומה פגשה פאה שבה האטומים מסודרים במשולשים.",
        },
        {
          en: "A small metal box with a 1 mm opening, 11 mm from the target, collected the electrons that came back. An opposing voltage kept out those that had lost much energy. The box could be placed at any angle from 20° to 90° to the beam, and the crystal could be turned about the beam. So the experimenters could change three things: the voltage, the angle of the detector and the direction in which the crystal faced.",
          he: "קופסת מתכת קטנה עם פתח של ⁦1 mm⁩, במרחק ⁦11 mm⁩ מהמטרה, אספה את האלקטרונים שחזרו. מתח מנוגד עצר את אלה שאיבדו הרבה אנרגיה. את הקופסה אפשר היה להציב בכל זווית מ־⁦20°⁩ עד ⁦90°⁩ ביחס לאלומה, ואת הגביש אפשר היה לסובב סביב האלומה. כך יכלו הנסיינים לשנות שלושה דברים: את המתח, את זווית הגלאי ואת הכיוון שאליו פונה הגביש.",
        },
      ],
    },
    {
      title: { en: "What they saw at 54 volts", he: "מה הם ראו ב־54 וולט" },
      blocks: [
        {
          en: "At 40 volts the curve of current against angle has only a slight hump, near 60°. As the voltage goes up the hump becomes a spur. It is strongest at 54 volts, at 50°, and near 66 volts it has gone. Turn the crystal through a full circle at 54 volts and 50°, and the current climbs to a high peak three times, every 120°. That is the symmetry of the atoms on the nickel face.",
          he: "ב־40 וולט יש בעקומת הזרם כתלות בזווית רק בליטה קלה, ליד ⁦60°⁩. כשהמתח עולה הבליטה הופכת לזיז. הוא חזק ביותר ב־54 וולט, ב־⁦50°⁩, וליד 66 וולט הוא כבר איננו. סובבו את הגביש סיבוב שלם ב־54 וולט וב־⁦50°⁩, והזרם מטפס לשיא גבוה שלוש פעמים, כל ⁦120°⁩. זו הסימטרייה של האטומים על פאת הניקל.",
        },
        {
          en: "A stream of small balls would not behave like this. Raising the voltage a little might make the balls bounce harder, but it would not switch a beam on and off again. A wave does so. Raising the voltage shortens the wave, and the waves from the rows of atoms come into step and go out of step again.",
          he: "זרם של כדורים קטנים לא היה מתנהג כך. העלאה קלה של המתח אולי הייתה גורמת לכדורים להינתז חזק יותר, אבל לא הייתה מדליקה אלומה ומכבה אותה שוב. גל עושה זאת. העלאת המתח מקצרת את הגל, והגלים משורות האטומים נכנסים לקצב אחד ויוצאים ממנו שוב.",
        },
        {
          en: "The rows are $D = 0.215$ nm apart, a distance known from X-rays. A wave leaving at angle $\\varphi$ from the incoming beam travels $D\\sin\\varphi$ farther from one row than from the next. The beam is strong when this is one wavelength: $0.215 \\times \\sin 50° = 0.165$ nm.",
          he: "המרחק בין השורות הוא $D = 0.215$ nm, וידוע מקרני רנטגן. גל שיוצא בזווית $\\varphi$ מהאלומה הנכנסת עובר משורה אחת דרך ארוכה יותר ב־$D\\sin\\varphi$ מאשר מהשורה הסמוכה. האלומה חזקה כשההפרש הזה הוא אורך גל אחד: $0.215 \\times \\sin 50° = 0.165$ nm.",
        },
        {
          scene: "WavelengthEnergyScene",
          caption: {
            en: "At tens of electronvolts an electron's wave is as long as atomic gaps. Set the energy to 54 eV and read the electron's wavelength, 0.167 nm. It lies inside the shaded band, the distance between atoms in solids. Light needs thousands of electronvolts to reach the band.",
            he: "בעשרות אלקטרון־וולט גל האלקטרון ארוך כמו המרווחים בין אטומים. קבעו את האנרגיה ל־⁦54 eV⁩ וקראו את אורך הגל של האלקטרון, ⁦0.167 nm⁩. הוא נמצא בתוך הרצועה המוצללת, המרחק בין אטומים במוצקים. אור צריך אלפי אלקטרון־וולט כדי להגיע לרצועה.",
          },
        },
        {
          en: "Many textbooks quote other numbers for the same beam: planes 0.091 nm apart and an angle of 65°. That is [[term:braggs-law|Bragg's]] way of describing it, with the beam reflected by tilted planes of atoms and the angle measured from the planes. It gives 0.165 nm again because it is the same geometry in other words. It is not a second test.",
          he: "ספרי לימוד רבים מביאים מספרים אחרים לאותה אלומה: מישורים במרחק ⁦0.091 nm⁩ וזווית של ⁦65°⁩. זו הדרך של [[term:braggs-law|בראג]] לתאר אותה: האלומה מוחזרת ממישורי אטומים נטויים, והזווית נמדדת מהמישורים. גם היא נותנת ⁦0.165 nm⁩, כי זו אותה גאומטריה במילים אחרות. זה אינו מבחן שני.",
        },
      ],
    },
    {
      title: { en: "An accident and a journey", he: "תאונה ומסע" },
      blocks: [
        {
          en: "The experiment was not planned as a test of de Broglie. Davisson had been scattering electrons from metals since 1919 to learn how atoms are built. Early in 1925 a bottle of liquid air exploded in the laboratory, the tube broke, and air rushed in and oxidised the hot nickel. To save the target they heated it for a long time in hydrogen and in vacuum. Afterwards the electrons scattered in a completely new way: the heating had turned many tiny crystals into a few large ones.",
          he: "הניסוי לא תוכנן כמבחן לדה ברויי. דייוויסון פיזר אלקטרונים ממתכות מאז 1919 כדי ללמוד איך בנויים אטומים. בתחילת 1925 התפוצץ במעבדה בקבוק של אוויר נוזלי, השפופרת נשברה, ואוויר פרץ פנימה וחמצן את הניקל הלוהט. כדי להציל את המטרה חיממו אותה זמן רב במימן ובריק. אחר כך האלקטרונים התפזרו באופן חדש לגמרי: החימום הפך גבישים זעירים רבים לכמה גבישים גדולים.",
        },
        {
          en: "Even then they looked for the explanation in the crystal, not in the electron. In the summer of 1926 Davisson went on holiday to England and attended a meeting in Oxford, where Max Born mentioned his older results as possible evidence for electron waves. He came home with a new question. On 6 January 1927 the expected kind of beam appeared, at 65 volts, and Germer wrote across the page of the notebook: \"First Appearance of Electron Beam.\"",
          he: "גם אז הם חיפשו את ההסבר בגביש, לא באלקטרון. בקיץ 1926 נסע דייוויסון לחופשה באנגליה והשתתף בכינוס באוקספורד, שבו הזכיר מקס בורן את תוצאותיו הישנות כראייה אפשרית לגלי אלקטרונים. הוא חזר הביתה עם שאלה חדשה. ב־6 בינואר 1927 הופיעה אלומה מהסוג הצפוי, ב־65 וולט, וגרמר כתב לרוחב העמוד במחברת: ״הופעה ראשונה של אלומת אלקטרונים״.",
        },
      ],
    },
    {
      title: { en: "How good was the agreement?", he: "כמה טובה הייתה ההתאמה?" },
      blocks: [
        {
          en: "The 54-volt beam is the showpiece, but the case rested on many. The paper of December 1927 reports thirty sets of beams below 370 volts. Six came from gas on the surface of the nickel. Of the other twenty-four all but one could be explained as waves. The table below repeats the check for thirteen of them.",
          he: "האלומה של 54 וולט היא חלון הראווה, אבל הטיעון נשען על רבות. המאמר מדצמבר 1927 מדווח על שלושים קבוצות של אלומות מתחת ל־370 וולט. שש באו מגז על פני הניקל. מבין עשרים וארבע האחרות, את כולן חוץ מאחת אפשר היה להסביר כגלים. הטבלה שלמטה חוזרת על הבדיקה לשלוש עשרה מהן.",
        },
        {
          en: "Notice that the measured wavelengths are always a little shorter than $h/p$, mostly by 3 to 8 percent. The authors called the agreement acceptable. They also pointed out a second mismatch. The voltages at which the beams were strong did not suit a crystal with nickel's true spacing, but one squeezed along the beam. That one has a known cause: electrons speed up as they enter the metal, so their wave is shorter inside than outside. The crystal refracts them.",
          he: "שימו לב שאורכי הגל שנמדדו תמיד קצרים מעט מ־$h/p$, רובם ב־3 עד 8 אחוזים. המחברים כינו את ההתאמה סבירה. הם הצביעו גם על אי־התאמה שנייה. המתחים שבהם האלומות היו חזקות לא התאימו לגביש עם המרווח האמיתי של ניקל, אלא לגביש דחוס לאורך האלומה. לזה יש סיבה ידועה: אלקטרונים מאיצים כשהם נכנסים למתכת, ולכן הגל שלהם קצר יותר בפנים מאשר בחוץ. הגביש שובר אותם.",
        },
        {
          en: "Neither flaw put the wave in doubt, because the wavelength followed $1/\\sqrt{V}$ over the whole range. The [[/quantum/electron-diffraction|topic page]] works out the refraction with real numbers and tells of [[person:george-paget-thomson|G. P. Thomson]]'s rings, found the same year with fast electrons. Slow electrons on crystals are now a standard tool for studying surfaces.",
          he: "אף אחד מהפגמים לא הטיל ספק בגל, כי אורך הגל הלך אחרי $1/\\sqrt{V}$ בכל התחום. [[/quantum/electron-diffraction|הפרק על עקיפת אלקטרונים]] מחשב את השבירה במספרים אמיתיים ומספר על הטבעות של [[person:george-paget-thomson|ג׳ פ׳ תומסון]], שנמצאו באותה שנה עם אלקטרונים מהירים. אלקטרונים איטיים על גבישים הם היום כלי מקובל לחקר משטחים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "D\\sin\\varphi = n\\lambda",
      text: {
        en: "Condition for a strong beam from rows of atoms D apart, with the electrons coming in straight. φ is measured from the line of the incoming beam, and n is the order.",
        he: "התנאי לאלומה חזקה משורות אטומים במרחק ⁦D⁩ זו מזו, כשהאלקטרונים נכנסים ישר. ⁦φ⁩ נמדדת מהקו של האלומה הנכנסת, ו־⁦n⁩ הוא הסדר.",
      },
      topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    },
    {
      tex: "\\lambda_{\\text{measured}} = 0.215\\ \\text{nm} \\times \\sin 50^\\circ = 0.165\\ \\text{nm}",
      text: {
        en: "The wavelength from the crystal and the angle alone.",
        he: "אורך הגל מתוך הגביש והזווית בלבד.",
      },
    },
    {
      tex: "\\lambda_{\\text{de Broglie}} = \\frac{h}{\\sqrt{2 m_e e V}} = \\frac{1.226\\ \\text{nm}}{\\sqrt{54}} = 0.167\\ \\text{nm}",
      text: {
        en: "The wavelength from the voltage and the Planck constant alone. The two results differ by about one percent.",
        he: "אורך הגל מתוך המתח וקבוע פלאנק בלבד. שתי התוצאות נבדלות בכאחוז אחד.",
      },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
    {
      tex: "2d\\sin\\theta = n\\lambda, \\qquad d = D\\sin 25^\\circ = 0.091\\ \\text{nm}, \\quad \\theta = 65^\\circ",
      text: {
        en: "The same beam in Bragg's description. Use 0.215 nm with 50°, or 0.091 nm with 65°, and never mix them.",
        he: "אותה אלומה בתיאור של בראג. השתמשו ב־⁦0.215 nm⁩ עם ⁦50°⁩, או ב־⁦0.091 nm⁩ עם ⁦65°⁩, ולעולם אל תערבבו ביניהם.",
      },
    },
  ],
  table: {
    title: { en: "Thirteen beams from the 1927 paper", he: "שלוש עשרה אלומות מהמאמר של 1927" },
    intro: {
      en: "Voltages and angles from Table I of the paper, for the two directions in which the rows are 0.215 nm apart. The order n is ours: the whole number that fits. Measured λ is D sin φ / n; the last column is h/p for the voltage. Four more beams in these directions are left out. They lie close to 20 degrees, the edge of the detector's range, and fit less well, by as much as 17 percent.",
      he: "המתחים והזוויות מטבלה ⁦I⁩ של המאמר, לשני הכיוונים שבהם המרחק בין השורות הוא ⁦0.215 nm⁩. הסדר ⁦n⁩ הוא שלנו: המספר השלם שמתאים. ⁦λ⁩ הנמדד הוא ⁦D sin φ / n⁩; העמודה האחרונה היא ⁦h/p⁩ עבור המתח. ארבע אלומות נוספות בכיוונים האלה הושמטו. הן קרובות ל־20 מעלות, קצה התחום של הגלאי, ומתאימות פחות, עד הפרש של 17 אחוז.",
    },
    header: [
      { en: "Voltage", he: "מתח" },
      { en: "Angle φ", he: "זווית ⁦φ⁩" },
      { en: "Order n", he: "סדר ⁦n⁩" },
      { en: "Measured λ", he: "⁦λ⁩ נמדד" },
      { en: "λ = h/p", he: "⁦λ = h/p⁩" },
    ],
    rows: [
      ["54 V", "50°", "1", "0.165 nm", "0.167 nm"],
      ["65 V", "44°", "1", "0.149 nm", "0.152 nm"],
      ["106 V", "28°", "1", "0.101 nm", "0.119 nm"],
      ["126 V", "28°", "1", "0.101 nm", "0.109 nm"],
      ["160 V", "60°", "2", "0.093 nm", "0.097 nm"],
      ["181 V", "55°", "2", "0.088 nm", "0.091 nm"],
      ["230 V", "46°", "2", "0.077 nm", "0.081 nm"],
      ["248 V", "44°", "2", "0.075 nm", "0.078 nm"],
      ["310 V", "70°", "3", "0.067 nm", "0.070 nm"],
      ["312 V", "37°", "2", "0.065 nm", "0.069 nm"],
      ["343 V", "34°", "2", "0.060 nm", "0.066 nm"],
      ["347 V", "62°", "3", "0.063 nm", "0.066 nm"],
      ["370 V", "57°", "3", "0.060 nm", "0.064 nm"],
    ],
  },
  timeline: [
    {
      year: "1921",
      title: { en: "Electrons that bounce", he: "אלקטרונים שניתזים" },
      text: {
        en: "Davisson and Charles Kunsman report that some electrons come back from a metal with their full energy, and more strongly at some angles than at others.",
        he: "דייוויסון וצ׳רלס קונסמן מדווחים שחלק מהאלקטרונים חוזרים ממתכת עם מלוא האנרגיה שלהם, ובכמה זוויות חזק יותר מאשר באחרות.",
      },
    },
    {
      year: "1925",
      title: { en: "The accident", he: "התאונה" },
      text: {
        en: "The tube breaks and the nickel oxidises. Germer's notebook has the entry on 5 February; the published paper says April. After the repair the scattering has sharp peaks.",
        he: "השפופרת נשברת והניקל מתחמצן. במחברת של גרמר הדבר רשום ב־5 בפברואר; במאמר שפורסם כתוב אפריל. אחרי התיקון יש לפיזור שיאים חדים.",
      },
    },
    {
      year: "1926",
      title: { en: "Oxford", he: "אוקספורד" },
      text: {
        en: "Davisson hears at the meeting of the British Association that his data may show de Broglie's waves.",
        he: "דייוויסון שומע בכינוס של האגודה הבריטית שאולי הנתונים שלו מראים את הגלים של דה ברויי.",
      },
    },
    {
      year: { en: "January 1927", he: "ינואר 1927" },
      title: { en: "The first beam", he: "האלומה הראשונה" },
      text: {
        en: "A clear beam appears at 65 volts on 6 January. The three-fold symmetry of the crystal shows within days.",
        he: "אלומה ברורה מופיעה ב־65 וולט ב־6 בינואר. הסימטרייה המשולשת של הגביש מתגלה בתוך ימים.",
      },
    },
    {
      year: { en: "April 1927", he: "אפריל 1927" },
      title: { en: "A cautious note", he: "הודעה זהירה" },
      text: {
        en: "*Nature* prints the first report on 16 April. The full paper follows in the *Physical Review* in December.",
        he: "*Nature* מדפיס את הדיווח הראשון ב־16 באפריל. המאמר המלא בא ב־*Physical Review* בדצמבר.",
      },
    },
    {
      year: "1937",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: {
        en: "Davisson shares the physics prize with G. P. Thomson. Germer is not included. In his lecture Davisson says that a great part of the success is due to Germer's skill and perseverance.",
        he: "דייוויסון חולק את הפרס לפיזיקה עם ג׳ פ׳ תומסון. גרמר אינו נכלל. בהרצאתו אומר דייוויסון שחלק גדול מההצלחה הוא בזכות המיומנות וההתמדה של גרמר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What did the Davisson–Germer experiment prove?", he: "מה הוכיח ניסוי דייוויסון–גרמר?" },
      answer: {
        en: "That electrons are diffracted like waves, and that their wavelength is h/p, as de Broglie had proposed. It was the first direct evidence that matter has wave properties.",
        he: "שאלקטרונים עוברים עקיפה כמו גלים, ושאורך הגל שלהם הוא ⁦h/p⁩, כפי שהציע דה ברויי. זו הייתה הראיה הישירה הראשונה לכך שלחומר יש תכונות של גל.",
      },
    },
    {
      question: { en: "Why was nickel used?", he: "מדוע השתמשו בניקל?" },
      answer: {
        en: "It was the metal they were already studying. What mattered in the end was that the target was one large crystal: its atoms stand in regular rows about as far apart as a slow electron's wave is long.",
        he: "זו הייתה המתכת שכבר חקרו. מה שקבע בסופו של דבר היה שהמטרה הייתה גביש אחד גדול: האטומים שלו עומדים בשורות סדורות, שהמרחק ביניהן קרוב לאורך הגל של אלקטרון איטי.",
      },
    },
    {
      question: { en: "Why is 54 V so important?", he: "מדוע ⁦54 V⁩ חשוב כל כך?" },
      answer: {
        en: "At 54 volts one of the beams is at its strongest, 50° from the incoming beam. At 40 volts it is only a slight hump, and near 66 volts it has gone. It is the example everyone quotes, but the paper lists more than twenty others.",
        he: "ב־54 וולט אחת האלומות חזקה ביותר, בזווית ⁦50°⁩ מהאלומה הנכנסת. ב־40 וולט היא רק בליטה קלה, וליד 66 וולט היא כבר איננה. זו הדוגמה שכולם מביאים, אבל במאמר רשומות יותר מעשרים אחרות.",
      },
    },
    {
      question: { en: "Is the angle 50° or 65°?", he: "האם הזווית היא ⁦50°⁩ או ⁦65°⁩?" },
      answer: {
        en: "Both are right. 50° is measured from the line of the incoming beam, and goes with rows 0.215 nm apart. 65° is the angle between the beam and tilted planes of atoms, and goes with planes 0.091 nm apart.",
        he: "שתיהן נכונות. ⁦50°⁩ נמדדת מהקו של האלומה הנכנסת, ושייכת לשורות במרחק ⁦0.215 nm⁩. ⁦65°⁩ היא הזווית בין האלומה למישורי אטומים נטויים, ושייכת למישורים במרחק ⁦0.091 nm⁩.",
      },
    },
    {
      question: { en: "Was the discovery an accident?", he: "האם התגלית הייתה מקרית?" },
      answer: {
        en: "Partly. An explosion led to the large crystals that made the effect visible. But the beams of 1927 came from a deliberate search with a specially cut crystal, after Davisson had learned of de Broglie's idea.",
        he: "בחלקה. פיצוץ הוביל לגבישים הגדולים שהפכו את התופעה לנראית. אבל האלומות של 1927 באו מחיפוש מכוון עם גביש שנחתך במיוחד, אחרי שדייוויסון למד על הרעיון של דה ברויי.",
      },
    },
  ],
  related: [
    "electron-diffraction",
    "de-broglie-wavelength",
    "braggs-law",
    "crystal-lattice",
    "matter-wave",
    "wave-particle-duality",
    "electron-volt",
    "electron-microscope",
  ],
  links: [
    {
      url: "https://doi.org/10.1103/PhysRev.30.705",
      label: { en: "C. Davisson and L. H. Germer, Diffraction of Electrons by a Crystal of Nickel (1927)", he: "ק׳ דייוויסון ול׳ ה׳ גרמר, עקיפת אלקטרונים בגביש של ניקל (1927)" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/davisson-lecture.pdf",
      label: { en: "C. J. Davisson, The discovery of electron waves, Nobel lecture (1937)", he: "ק׳ ג׳ דייוויסון, גילוי גלי האלקטרון, הרצאת הנובל (1937)" },
      publisher: "Nobel Foundation",
    },
    {
      url: "https://aip.brightspotcdn.com/PTO.v31.i1.34_1.online.pdf",
      label: { en: "R. K. Gehrenbeck, Electron diffraction: fifty years ago (1978)", he: "ר׳ ק׳ גרנבק, עקיפת אלקטרונים: לפני חמישים שנה (1978)" },
      publisher: "Physics Today",
    },
    {
      url: "https://archive.org/details/bstj7-1-90",
      label: { en: "C. J. Davisson, The Diffraction of Electrons by a Crystal of Nickel (1928)", he: "ק׳ ג׳ דייוויסון, העקיפה של אלקטרונים בגביש של ניקל (1928)" },
      publisher: "Bell System Technical Journal",
    },
  ],
};
