import type { TermArticle } from "./types";

export const probabilityAmplitude: TermArticle = {
  seo: {
    title: { en: "Probability Amplitude: Meaning, Formula and Examples", he: "משרעת הסתברות: משמעות, נוסחה ודוגמאות" },
    description: {
      en: "A probability amplitude is a complex number whose squared size is a chance. How amplitudes add, why they cancel, and how they differ from chances.",
      he: "משרעת הסתברות היא מספר מרוכב שריבוע הגודל שלו הוא הסתברות. איך משרעות מתחברות, מדוע הן מתבטלות, ובמה הן שונות מהסתברויות.",
    },
  },
  definition: [
    {
      en: "A probability amplitude is a complex number that quantum theory attaches to a possible outcome. The square of its size is the probability of that outcome: $P = |\\psi|^2$.",
      he: "משרעת הסתברות היא מספר מרוכב שתורת הקוונטים מצמידה לתוצאה אפשרית. ריבוע הגודל שלו הוא ההסתברות לתוצאה הזאת: $P = |\\psi|^2$.",
    },
    {
      en: "It can be pictured as an arrow with a length and a direction. The length squared gives the chance. The direction, called the *phase*, does not show in the chance of a single way, but it decides what happens when several ways lead to the same outcome. Then the arrows are added first and the sum is squared. Two arrows that point the same way give four times the chance of one. Two that point in opposite ways give none at all.",
      he: "אפשר לדמיין אותה כחץ, עם אורך וכיוון. ריבוע האורך נותן את ההסתברות. הכיוון, שנקרא *מופע*, אינו ניכר בהסתברות של דרך יחידה, אבל הוא קובע מה קורה כשכמה דרכים מובילות לאותה תוצאה. אז קודם מחברים את החיצים, ואחר כך מעלים את הסכום בריבוע. שני חיצים שמצביעים לאותו כיוון נותנים הסתברות גדולה פי ארבעה משל אחד. שניים שמצביעים בכיוונים מנוגדים אינם נותנים דבר.",
    },
    {
      en: "Ordinary probabilities are never negative, so adding them can only raise the total. Amplitudes can cancel. That difference is the source of [[term:destructive-interference|interference]] in quantum physics, and it is why a screen behind two slits has places where no electron lands. In the figure you can turn the arrows yourself.",
      he: "הסתברויות רגילות לעולם אינן שליליות, ולכן חיבור שלהן יכול רק להגדיל את הסכום. משרעות יכולות להתבטל. ההבדל הזה הוא המקור של [[term:destructive-interference|ההתאבכות]] בפיזיקה הקוונטית, ובגללו יש על מסך שמאחורי שני סדקים מקומות שאף אלקטרון אינו נוחת בהם. באיור תוכלו לסובב את החיצים בעצמכם.",
    },
    {
      scene: "TwoPathPhasorScene",
      caption: {
        en: "Add the two arrows, then square: that is the chance of a hit. Each arrow is the amplitude for one slit. Move the point along the screen and one arrow turns against the other. The dashed curve shows the wrong answer, found by squaring before adding.",
        he: "חברו את שני החיצים והעלו בריבוע: זו ההסתברות לפגיעה. כל חץ הוא המשרעת של סדק אחד. הזיזו את הנקודה לאורך המסך, וחץ אחד מסתובב ביחס לאחר. העקומה המקווקוות מראה את התשובה השגויה, זו שמתקבלת כשמעלים בריבוע לפני שמחברים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "The three rules", he: "שלושת הכללים" },
      blocks: [
        {
          en: "[[person:richard-feynman|Richard Feynman]] opened the quantum volume of his lectures with three rules for working with amplitudes. They cover a surprising amount of the theory.",
          he: "[[person:richard-feynman|ריצ׳רד פיינמן]] פתח את הכרך הקוונטי של ההרצאות שלו בשלושה כללים לעבודה עם משרעות. הם מכסים חלק גדול להפתיע מהתאוריה.",
        },
        {
          en: "**Square to get a chance.** The probability of an event is the square of the absolute value of its amplitude.",
          he: "**מעלים בריבוע כדי לקבל הסתברות.** ההסתברות של אירוע היא ריבוע הערך המוחלט של המשרעת שלו.",
        },
        {
          en: "**Add the amplitudes of ways that cannot be told apart.** If an event can happen in several ways, and nothing records which, add their amplitudes and square the sum. This is where interference comes from.",
          he: "**מחברים את המשרעות של דרכים שאי אפשר להבחין ביניהן.** אם אירוע יכול לקרות בכמה דרכים, ושום דבר אינו רושם באיזו מהן, חברו את המשרעות והעלו את הסכום בריבוע. מכאן באה ההתאבכות.",
        },
        {
          en: "**Add the chances of ways that can be told apart.** If anything could tell which way was taken, square each amplitude alone and add the results. The interference is lost. [[term:which-path-information|Which-path information]] is about this third rule.",
          he: "**מחברים את ההסתברויות של דרכים שאפשר להבחין ביניהן.** אם משהו יכול לגלות באיזו דרך זה קרה, העלו כל משרעת בריבוע לבדה וחברו את התוצאות. ההתאבכות אובדת. [[term:which-path-information|מידע על המסלול]] עוסק בכלל השלישי הזה.",
        },
        {
          en: "One more rule is used all the time. When something happens in steps, the amplitudes of the steps are multiplied. To reach the screen by the first slit, an electron must get from the source to the slit and from the slit to the screen, and the amplitude for that way is the product of the two.",
          he: "עוד כלל אחד משמש כל הזמן. כשמשהו קורה בשלבים, מכפילים את המשרעות של השלבים. כדי להגיע למסך דרך הסדק הראשון, אלקטרון צריך להגיע מהמקור לסדק ומהסדק למסך, והמשרעת של הדרך הזאת היא המכפלה של השתיים.",
        },
      ],
    },
    {
      title: { en: "Why complex numbers", he: "מדוע מספרים מרוכבים" },
      blocks: [
        {
          en: "A plus or minus sign would be enough to make two ways cancel or agree. It would not give the smooth change from bright to dark across a fringe. For that, the amplitude has to be able to turn gradually, and a complex number does so: $\\psi = |\\psi|\\,e^{i\\varphi}$ has a size $|\\psi|$ and an angle $\\varphi$. For a [[term:matter-wave|matter wave]] the angle makes a full turn for every wavelength travelled.",
          he: "סימן של פלוס או מינוס היה מספיק כדי ששתי דרכים יתבטלו או יסכימו. הוא לא היה נותן את המעבר החלק מבהיר לכהה לרוחב פס. לשם כך המשרעת צריכה להיות מסוגלת להסתובב בהדרגה, ומספר מרוכב עושה זאת: ל־$\\psi = |\\psi|\\,e^{i\\varphi}$ יש גודל $|\\psi|$ וזווית $\\varphi$. ב[[term:matter-wave|גל חומר]] הזווית משלימה סיבוב בכל אורך גל של הדרך.",
        },
        {
          en: "Turn every amplitude in a problem by the same angle and no chance changes. Only differences of phase can be observed. A single amplitude therefore has no direction that could be measured, and the arrow does not point anywhere in space.",
          he: "סובבו את כל המשרעות בבעיה באותה זווית, ושום הסתברות לא תשתנה. אפשר למדוד רק הפרשי מופע. לכן למשרעת יחידה אין כיוון שאפשר למדוד, והחץ אינו מצביע לשום מקום במרחב.",
        },
      ],
    },
    {
      title: { en: "Amplitude, wavefunction and probability density", he: "משרעת, פונקציית הגל וצפיפות ההסתברות" },
      blocks: [
        {
          en: "If there are only a few outcomes, each has an amplitude without units, and the squares add up to 1. A position can take any value, so there is an amplitude for every point: a whole function, the *wavefunction* $\\psi(x)$. Its square is then a *probability density*. Multiplied by a short length it gives the chance of finding the particle there, so along a line $|\\psi|^2$ is measured in 1/m and $\\psi$ itself in $1/\\sqrt{\\mathrm{m}}$.",
          he: "אם יש רק כמה תוצאות, לכל אחת מהן יש משרעת בלי יחידות, והריבועים מסתכמים ל־1. מקום יכול לקבל כל ערך, ולכן יש משרעת לכל נקודה: פונקציה שלמה, *פונקציית הגל* $\\psi(x)$. הריבוע שלה הוא אז *צפיפות הסתברות*. כשמכפילים אותה באורך קצר מקבלים את ההסתברות למצוא שם את החלקיק, ולכן לאורך קו מודדים את $|\\psi|^2$ ב־⁦1/m⁩ ואת $\\psi$ עצמה ב־$1/\\sqrt{\\mathrm{m}}$.",
        },
        {
          en: "The amplitude can be calculated exactly, and it changes in time by a definite law. Only the outcome of a single trial is left to chance. The figure shows how the two fit together: the smooth curve comes from the amplitudes, and the dots, each unpredictable, fill it in.",
          he: "את המשרעת אפשר לחשב במדויק, והיא משתנה בזמן לפי חוק מוגדר. רק התוצאה של ניסיון יחיד נתונה למקרה. האיור מראה איך השניים משתלבים: העקומה החלקה באה מהמשרעות, והנקודות, שאת אף אחת מהן אי אפשר לחזות, ממלאות אותה.",
        },
        {
          scene: "ElectronBuildupScene",
          caption: {
            en: "Amplitudes fix the pattern, chance places each dot. The solid curve is the squared sum of two amplitudes; the bars count electrons as they land. Cover one slit and only one amplitude is left. The fringes go, and dots appear where there were none.",
            he: "המשרעות קובעות את התבנית, המקרה מציב כל נקודה. העקומה הרציפה היא ריבוע הסכום של שתי משרעות; העמודות סופרות את האלקטרונים כשהם נוחתים. כסו סדק אחד, ותישאר רק משרעת אחת. הפסים נעלמים, ונקודות מופיעות במקומות שלא היו בהם.",
          },
        },
        {
          en: "An amplitude is never seen directly. What is counted is always how often something happens, and the amplitude is worked out from many of them. Whether it describes something real or only what can be predicted is a question on which interpretations of quantum mechanics differ. They agree on how to use it.",
          he: "משרעת לעולם אינה נראית ישירות. מה שסופרים הוא תמיד כמה פעמים קורה משהו, ואת המשרעת מחשבים מהרבה ספירות כאלה. האם היא מתארת דבר ממשי, או רק את מה שאפשר לחזות? על השאלה הזאת חלוקות הפרשנויות של מכניקת הקוונטים. על אופן השימוש בה הן מסכימות.",
        },
      ],
    },
    {
      title: { en: "Where the idea came from", he: "מאין בא הרעיון" },
      blocks: [
        {
          en: "In June 1926 Max Born was working out what happens when an electron hits an atom, using the new wave equation of Erwin Schrödinger. The solution was a wave spreading in all directions, but an electron is always found in one. He concluded that the wave gives the *probability* of each direction. The first note says that the probability is given by the amplitude; a footnote corrects this to its square. In 1954 the reading of the wave as a probability brought Born a Nobel Prize.",
          he: "ביוני 1926 חישב מקס בורן מה קורה כשאלקטרון פוגע באטום, בעזרת משוואת הגל החדשה של ארווין שרדינגר. הפתרון היה גל שמתפשט לכל הכיוונים, אבל אלקטרון נמצא תמיד בכיוון אחד. הוא הסיק שהגל נותן את ה*הסתברות* של כל כיוון. הרשימה הראשונה אומרת שההסתברות נתונה על ידי המשרעת; הערת שוליים מתקנת זאת לריבוע שלה. ב־1954 זיכתה קריאת הגל כהסתברות את בורן בפרס נובל.",
        },
        {
          en: "In his Nobel lecture he credited [[person:albert-einstein|Einstein]] with the lead: Einstein had tried to read the squared amplitude of a light wave as the density of photons. The term *probability amplitude* came soon afterwards. Pascual Jordan built his 1927 version of quantum mechanics on it, and credited Wolfgang Pauli with suggesting it.",
          he: "בהרצאת הנובל שלו זקף את הרמז לזכותו של [[person:albert-einstein|איינשטיין]]: איינשטיין ניסה לקרוא את ריבוע המשרעת של גל אור כצפיפות של פוטונים. המונח *משרעת הסתברות* הגיע מעט אחר כך. פסקואל יורדן בנה עליו את הגרסה שלו למכניקת הקוונטים מ־1927, וציין שוולפגנג פאולי הוא שהציע אותו.",
        },
        {
          en: "[[person:richard-feynman|Feynman]] later turned the rule for adding ways into a full formulation of the theory: every path that a particle could take, however odd, contributes an amplitude of the same size with its own phase, and all of them are added.",
          he: "מאוחר יותר הפך [[person:richard-feynman|פיינמן]] את הכלל לחיבור דרכים לניסוח שלם של התאוריה: כל מסלול שחלקיק יכול לעבור, מוזר ככל שיהיה, תורם משרעת באותו גודל ועם מופע משלו, ואת כולן מחברים.",
        },
      ],
    },
    {
      title: { en: "How well is the rule tested?", he: "עד כמה הכלל נבדק?" },
      blocks: [
        {
          en: "Because amplitudes are squared, ways interfere only in pairs. With three slits there are cross terms for slits 1 and 2, for 2 and 3 and for 1 and 3, but no extra term for all three together. In 2010 a group in Waterloo and Innsbruck looked for such a term with photons and three slits. Anything of the kind was smaller than one hundredth of the usual two-slit interference.",
          he: "כיוון שמעלים את המשרעות בריבוע, דרכים מתאבכות רק בזוגות. בשלושה סדקים יש איברים מעורבים לסדקים 1 ו־2, ‏2 ו־3 ו־1 ו־3, אבל אין איבר נוסף לשלושתם יחד. ב־2010 חיפשה קבוצה בווטרלו ובאינסברוק איבר כזה בפוטונים ובשלושה סדקים. אם היה שם משהו, הוא היה קטן ממאית של ההתאבכות הרגילה בשני סדקים.",
        },
        {
          en: "To see the rule at work in one experiment, go on to the [[/quantum/the-double-slit-one-at-a-time|topic on the double slit]], or change the numbers yourself in the [[/play/matter-wave-lab|Matter Wave Lab]].",
          he: "כדי לראות את הכלל בפעולה בניסוי אחד, המשיכו אל [[/quantum/the-double-slit-one-at-a-time|פרק הסדק הכפול]], או שנו את המספרים בעצמכם ב[[/play/matter-wave-lab|מעבדת גלי החומר]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "P = |\\psi|^2",
      text: {
        en: "The Born rule: the probability of an outcome is the squared size of its amplitude. For a complex number a + ib that is a² + b².",
        he: "כלל בורן: ההסתברות לתוצאה היא ריבוע הגודל של המשרעת שלה. למספר מרוכב ⁦a + ib⁩ זה ⁦a² + b²⁩.",
      },
    },
    {
      tex: "P = |\\psi_1 + \\psi_2|^2",
      text: {
        en: "Two ways that nothing can tell apart: add the amplitudes, then square.",
        he: "שתי דרכים ששום דבר אינו יכול להבחין ביניהן: חברו את המשרעות, ואז העלו בריבוע.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "|\\psi_1 + \\psi_2|^2 = |\\psi_1|^2 + |\\psi_2|^2 + 2|\\psi_1||\\psi_2|\\cos\\varphi",
      text: {
        en: "The same rule written out. The last term is the interference; φ is the angle between the two arrows.",
        he: "אותו כלל בכתיבה מלאה. האיבר האחרון הוא ההתאבכות; ⁦φ⁩ היא הזווית בין שני החיצים.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "\\int |\\psi(x)|^2\\,dx = 1",
      text: {
        en: "The particle is certain to be somewhere, so the probability density over all places adds up to 1.",
        he: "ודאי שהחלקיק נמצא איפשהו, ולכן צפיפות ההסתברות על פני כל המקומות מסתכמת ל־1.",
      },
    },
  ],
  table: {
    title: { en: "Two equal amplitudes at different angles", he: "שתי משרעות שוות בזוויות שונות" },
    intro: {
      en: "Each way alone has a chance of 1 unit. Adding chances would always give 2. The last column is the place on the screen behind Claus Jönsson's two slits of 1961, where neighbouring bright fringes were 0.94 µm apart before magnification.",
      he: "לכל דרך לבדה יש הסתברות של יחידה 1. חיבור הסתברויות היה נותן תמיד 2. העמודה האחרונה היא המקום על המסך מאחורי שני הסדקים של קלאוס ינסון מ־1961, שבהם המרחק בין פסים בהירים שכנים היה ⁦0.94 µm⁩ לפני ההגדלה.",
    },
    header: [
      { en: "Angle between the arrows φ", he: "הזווית בין החיצים ⁦φ⁩" },
      { en: "Length of the sum", he: "אורך הסכום" },
      { en: "Chance of a hit", he: "ההסתברות לפגיעה" },
      { en: "Distance from the middle", he: "המרחק מהאמצע" },
    ],
    rows: [
      ["0°", "2.00", "4", "0"],
      ["60°", "1.73", "3", "0.16 µm"],
      ["90°", "1.41", "2", "0.23 µm"],
      ["120°", "1.00", "1", "0.31 µm"],
      ["180°", "0", "0", "0.47 µm"],
      ["360°", "2.00", "4", "0.94 µm"],
    ],
  },
  timeline: [
    {
      year: "1926",
      title: { en: "Born's footnote", he: "הערת השוליים של בורן" },
      text: {
        en: "Max Born reads the wave of Schrödinger's equation as a source of probabilities. The square enters in a footnote.",
        he: "מקס בורן קורא את הגל של משוואת שרדינגר כמקור של הסתברויות. הריבוע נכנס בהערת שוליים.",
      },
    },
    {
      year: "1927",
      title: { en: "The name", he: "השם" },
      text: {
        en: "Pascual Jordan bases a general form of quantum mechanics on “probability amplitudes”, a term for which he credits Wolfgang Pauli.",
        he: "פסקואל יורדן מבסס צורה כללית של מכניקת הקוונטים על ״משרעות הסתברות״, מונח שאת הצעתו הוא זוקף לזכות וולפגנג פאולי.",
      },
    },
    {
      year: "1954",
      title: { en: "Nobel Prize for Born", he: "פרס נובל לבורן" },
      text: {
        en: "In his Nobel lecture Born names an idea of [[person:albert-einstein|Einstein]]'s about light as his starting point.",
        he: "בהרצאת הנובל שלו מציין בורן רעיון של [[person:albert-einstein|איינשטיין]] על האור כנקודת המוצא שלו.",
      },
    },
    {
      year: "1965",
      title: { en: "Feynman's rules", he: "הכללים של פיינמן" },
      text: {
        en: "The third volume of the *Feynman Lectures* appears. It begins with the double slit and three rules for amplitudes. In the same year [[person:richard-feynman|Feynman]] describes in his Nobel lecture how he came to give every path an amplitude.",
        he: "יוצא הכרך השלישי של *הרצאות פיינמן*. הוא נפתח בסדק הכפול ובשלושה כללים למשרעות. באותה שנה מתאר [[person:richard-feynman|פיינמן]] בהרצאת הנובל שלו איך הגיע לרעיון לתת לכל מסלול משרעת.",
      },
    },
    {
      year: "2010",
      title: { en: "Three slits", he: "שלושה סדקים" },
      text: {
        en: "Urbasi Sinha, Gregor Weihs and colleagues test the squaring rule with photons and three slits. It holds to better than one part in a hundred of the two-path interference.",
        he: "אורבסי סינהא, גרגור וייס ועמיתיהם בודקים את כלל הריבוע בפוטונים ובשלושה סדקים. הוא מתקיים בדיוק טוב מחלק אחד ממאה של ההתאבכות בין שני מסלולים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a probability amplitude in simple terms?", he: "מהי משרעת הסתברות במילים פשוטות?" },
      answer: {
        en: "A number with a size and a direction, like an arrow. Square its size and you have the chance of an outcome. If several ways lead to the outcome, put the arrows end to end first, then square the length of the total.",
        he: "מספר שיש לו גודל וכיוון, כמו חץ. העלו את הגודל בריבוע, וקיבלתם את ההסתברות לתוצאה. אם כמה דרכים מובילות לתוצאה, הניחו קודם את החיצים ראש לזנב, ואז העלו בריבוע את אורך הסכום.",
      },
    },
    {
      question: { en: "What is the difference between probability and probability amplitude?", he: "מה ההבדל בין הסתברות למשרעת הסתברות?" },
      answer: {
        en: "A probability is a real number from 0 to 1, and it can be measured by counting. An amplitude is a complex number that can cancel with others. The probability is the amplitude's squared size.",
        he: "הסתברות היא מספר ממשי מ־0 עד 1, ואפשר למדוד אותה בספירה. משרעת היא מספר מרוכב, שיכול להתבטל עם אחרים. ההסתברות היא ריבוע הגודל של המשרעת.",
      },
    },
    {
      question: { en: "Can a probability amplitude be negative?", he: "האם משרעת הסתברות יכולה להיות שלילית?" },
      answer: {
        en: "Yes, and it can be a complex number. Only its squared size must be a proper probability, so it can never come out below zero.",
        he: "כן, והיא יכולה גם להיות מספר מרוכב. רק ריבוע הגודל שלה חייב להיות הסתברות תקינה, ולכן הוא לעולם אינו יורד מתחת לאפס.",
      },
    },
    {
      question: { en: "Is the wavefunction a probability amplitude?", he: "האם פונקציית הגל היא משרעת הסתברות?" },
      answer: {
        en: "Yes. The wavefunction ψ(x) gives the amplitude for finding a particle at each place x. Its square is a probability density, a chance per unit of length.",
        he: "כן. פונקציית הגל ⁦ψ(x)⁩ נותנת את המשרעת למצוא חלקיק בכל מקום ⁦x⁩. הריבוע שלה הוא צפיפות הסתברות, הסתברות ליחידת אורך.",
      },
    },
    {
      question: { en: "Why is the amplitude squared?", he: "מדוע מעלים את המשרעת בריבוע?" },
      answer: {
        en: "It is a basic rule of the theory, first stated by Max Born in 1926 and tested ever since. In a light wave, too, the energy goes as the square of the amplitude, and that is where the idea started.",
        he: "זה כלל יסוד של התאוריה, שמקס בורן ניסח לראשונה ב־1926 ושנבדק מאז שוב ושוב. גם בגל אור האנרגיה הולכת כמו ריבוע המשרעת, ומשם התחיל הרעיון.",
      },
    },
  ],
  related: [
    "matter-wave",
    "which-path-information",
    "fringe-visibility",
    "double-slit-diffraction",
    "superposition-principle",
    "phasor",
    "destructive-interference",
    "wave-particle-duality",
  ],
  links: [
    {
      url: "https://www2.phys.uniroma1.it/doc/grilli/MGrilli/Feynman-III-ch1.pdf",
      label: { en: "The Feynman Lectures on Physics, volume III, chapter 1, with the three rules", he: "הרצאות פיינמן בפיזיקה, כרך ⁦III⁩, פרק 1, עם שלושת הכללים" },
      publisher: "Sapienza University of Rome",
    },
    {
      url: "https://www.neo-classical-physics.info/uploads/3/0/6/5/3065888/born_-_qm_for_collisions_i.pdf",
      label: { en: "Max Born, On the quantum mechanics of collision processes (1926), in English", he: "מקס בורן, על מכניקת הקוונטים של תהליכי התנגשות (1926), באנגלית" },
      publisher: "Neo-classical Physics, translated by D. H. Delphenich",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/born-lecture.pdf",
      label: { en: "Max Born's Nobel lecture (1954)", he: "הרצאת הנובל של מקס בורן (1954)" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://arxiv.org/abs/1204.6511",
      label: { en: "Duncan and Janssen, on Jordan's and von Neumann's foundations of quantum mechanics", he: "דנקן ויאנסן, על היסודות של מכניקת הקוונטים אצל יורדן ופון נוימן" },
      publisher: "arXiv",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1965/feynman/lecture/",
      label: { en: "Richard Feynman's Nobel lecture (1965)", he: "הרצאת הנובל של ריצ׳רד פיינמן (1965)" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://arxiv.org/abs/1007.4193",
      label: { en: "Ruling out multi-order interference in quantum mechanics (2010)", he: "שלילת התאבכות מסדר גבוה במכניקת הקוונטים (2010)" },
      publisher: "arXiv",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/7-1-wave-functions",
      label: { en: "Wave functions and probability density", he: "פונקציות גל וצפיפות הסתברות" },
      publisher: "OpenStax",
    },
  ],
};
