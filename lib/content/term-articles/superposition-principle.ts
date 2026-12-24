import type { TermArticle } from "./types";

export const superpositionPrinciple: TermArticle = {
  seo: {
    title: { en: "Superposition Principle: Waves, Forces and Its Limits", he: "עקרון הסופרפוזיציה: גלים, כוחות והגבולות שלו" },
    description: {
      en: "The superposition principle says that effects simply add. See two pulses pass through each other, electric forces sum as arrows, and where the rule fails.",
      he: "לפי עקרון הסופרפוזיציה, השפעות פשוט מתחברות. ראו שני פולסים עוברים זה דרך זה, כוחות חשמליים מתחברים כמו חצים, ואיפה הכלל נשבר.",
    },
  },
  definition: [
    {
      en: "The superposition principle says that when several causes act at once, the result is the sum of what each would do alone. Two waves that meet add their heights. Several electric charges that act on one charge add their forces. None of them changes what the others do.",
      he: "עקרון הסופרפוזיציה אומר שכאשר כמה גורמים פועלים בבת אחת, התוצאה היא הסכום של מה שכל אחד היה עושה לבדו. שני גלים שנפגשים מחברים את הגבהים שלהם. כמה מטענים חשמליים שפועלים על מטען אחד מחברים את הכוחות שלהם. אף אחד מהם לא משנה את מה שהאחרים עושים.",
    },
    {
      en: "A system that obeys the principle is called *linear*. Doubling the cause doubles the effect, and two causes together give the two effects added. Sound at ordinary loudness and low waves on a string behave like this very nearly. Electric and magnetic fields in empty space, light among them, do so as exactly as anyone can measure with ordinary fields.",
      he: "מערכת שמצייתת לעיקרון נקראת *לינארית*. גורם כפול נותן תוצאה כפולה, ושני גורמים יחד נותנים את סכום שתי התוצאות. קול בעוצמה רגילה וגלים נמוכים על מיתר מתנהגים כך בקירוב טוב מאוד. שדות חשמליים ומגנטיים במרחב ריק, ובהם האור, עושים זאת בדיוק הטוב ביותר שאפשר למדוד בשדות רגילים.",
    },
    {
      en: "With waves the principle can be watched. In the figure two pulses run towards each other along a string.",
      he: "בגלים אפשר לראות את העיקרון בעיניים. באיור רצים שני פולסים זה לקראת זה לאורך מיתר.",
    },
    {
      scene: "CrossingPulsesScene",
      caption: {
        en: "Two pulses add where they meet and then pass on unchanged. The upper graph shows each pulse by itself and the lower one the real string, which is their sum. Turn one pulse over and the string is flat for a moment.",
        he: "שני פולסים מתחברים כשהם נפגשים, וממשיכים בלי להשתנות. הגרף העליון מראה כל פולס לבדו, והתחתון את המיתר האמיתי, שהוא הסכום שלהם. הפכו פולס אחד, והמיתר יהיה שטוח לרגע.",
      },
    },
    {
      en: "Each pulse travels as if the other were not there. That is why you can follow one voice among many, and why the beams of two torches cross without disturbing each other.",
      he: "כל פולס נע כאילו השני לא היה שם. לכן אפשר לעקוב אחרי קול אחד בין רבים, ולכן אלומות של שני פנסים חוצות זו את זו בלי להפריע.",
    },
  ],
  sections: [
    {
      title: { en: "Adding electric forces", he: "חיבור של כוחות חשמליים" },
      blocks: [
        {
          en: "For forces the sum has directions in it. Each charge pushes or pulls a test charge along the line between them, with the strength given by [[/electromagnetism/coulombs-law|Coulomb's law]], as if it were alone. The total force is the [[term:vector|vector]] sum of these pushes and pulls.",
          he: "בכוחות יש לסכום גם כיוון. כל מטען דוחף או מושך את מטען הבוחן לאורך הקו שביניהם, בעוצמה שנותן [[/electromagnetism/coulombs-law|חוק קולון]], כאילו היה לבדו. הכוח הכולל הוא הסכום ה[[term:vector|וקטורי]] של כל הדחיפות והמשיכות האלה.",
        },
        {
          scene: "ChargeSuperpositionScene",
          caption: {
            en: "Every charge adds its own force to the total. Add, move and remove charges around the test charge in the middle. The strong arrow is the sum of the thin ones, laid head to tail.",
            he: "כל מטען מוסיף לסכום את הכוח שלו. הוסיפו מטענים סביב מטען הבוחן שבאמצע, הזיזו והסירו אותם. החץ העבה הוא הסכום של הדקים, כשמניחים אותם ראש לזנב.",
          },
        },
        {
          en: "This is a result of experiments and does not follow from logic. One could imagine a world in which a third charge weakened the force between two others. In ours it does not. Because of superposition the [[term:electric-field|electric field]] of any body can be found by cutting the body into small pieces and adding up their fields, and the whole of electrostatics rests on this.",
          he: "זו תוצאה של ניסויים, והיא לא נובעת מההיגיון לבדו. אפשר לדמיין עולם שבו מטען שלישי מחליש את הכוח בין שני האחרים. בעולם שלנו זה לא קורה. בזכות הסופרפוזיציה אפשר למצוא את [[term:electric-field|השדה החשמלי]] של כל גוף: חותכים את הגוף לחתיכות קטנות ומחברים את השדות שלהן. כל האלקטרוסטטיקה נשענת על זה.",
        },
        {
          en: "A piece of metal nearby seems to break the rule, because the force between two charges changes when the metal is brought in. In fact the charges inside the metal have moved and now act as well. When they are included the sum is right again.",
          he: "חתיכת מתכת בסביבה נראית כאילו היא שוברת את הכלל, כי הכוח בין שני מטענים משתנה כשמקרבים אותה. למעשה המטענים שבתוך המתכת זזו, ועכשיו גם הם פועלים. כשמביאים אותם בחשבון, הסכום שוב נכון.",
        },
      ],
    },
    {
      title: { en: "What adding waves leads to", he: "מה יוצא מחיבור של גלים" },
      blocks: [
        {
          en: "Where two waves of the same length arrive in step, they build a higher one. Where they arrive out of step, crest on trough, they cancel. This is *interference*. Two waves with slightly different frequencies drift in and out of step and give [[term:beats|beats]]. Two equal waves that run in opposite directions make a [[term:standing-wave|standing wave]].",
          he: "כששני גלים באותו אורך גל מגיעים מתואמים, הם בונים גל גבוה יותר. כשהם מגיעים הפוכים, פסגה על שקע, הם מבטלים זה את זה. זוהי *התאבכות*. שני גלים בתדירויות מעט שונות נכנסים לתיאום ויוצאים ממנו לסירוגין, ונותנים [[term:beats|פעימות]]. שני גלים שווים שרצים בכיוונים הפוכים יוצרים [[term:standing-wave|גל עומד]].",
        },
        {
          en: "The principle also works backwards. A complicated vibration can be taken apart into simple ones, each of which moves independently of the rest. The [[term:mode|modes]] of a string and the [[term:fourier-series|Fourier series]] are built on this, and so is every program that shows the frequencies in a sound.",
          he: "העיקרון עובד גם לאחור. אפשר לפרק תנודה מסובכת לתנודות פשוטות, וכל אחת מהן נעה בלי תלות באחרות. על זה בנויים [[term:mode|אופני התנודה]] של מיתר ו[[term:fourier-series|טור פורייה]], וגם כל תוכנה שמראה אילו תדירויות יש בצליל.",
        },
        {
          en: "Energy does not add in the same way. It goes with the square of the height. Two equal waves in step give twice the height and four times the energy at that spot. Where the waves cancel there is less, and over the whole region the total comes out right.",
          he: "האנרגיה לא מתחברת באותה דרך. היא פרופורציונית לריבוע הגובה. שני גלים שווים ומתואמים נותנים גובה כפול, ופי ארבעה אנרגיה באותו מקום. היכן שהגלים מבטלים זה את זה יש פחות, ובכל האזור יחד החשבון יוצא נכון.",
        },
      ],
    },
    {
      title: { en: "Where it fails", he: "איפה הוא נכשל" },
      blocks: [
        {
          en: "The principle holds only as far as the equations are linear. A breaking wave on a beach, the shock wave of an aircraft and an intense laser pulse in a glass fibre all change the medium they travel in, so two of them do not simply add. General relativity is not linear either: the gravity of two black holes close together is not the sum of the gravity of each.",
          he: "העיקרון נכון רק כל עוד המשוואות לינאריות. גל שנשבר על החוף, גל ההלם של מטוס ופולס לייזר חזק בסיב זכוכית משנים את התווך שהם נעים בו, ולכן שניים כאלה לא פשוט מתחברים. גם תורת היחסות הכללית אינה לינארית: הכבידה של שני חורים שחורים קרובים אינה סכום הכבידה של כל אחד מהם.",
        },
        {
          en: "Most rules of superposition are the first approximation for small disturbances. The [[/classical-mechanics/the-wave-equation|wave equation]] of a string, for example, assumes that the slopes stay small. For electric and magnetic fields in empty space the rule is far better than that. Quantum theory predicts a very weak exception, in which light scatters off light, and the ATLAS experiment at CERN reported in 2019 that it had been observed, in collisions of lead nuclei with extremely strong fields.",
          he: "רוב כללי הסופרפוזיציה הם קירוב ראשון להפרעות קטנות. [[/classical-mechanics/the-wave-equation|משוואת הגלים]] של מיתר, למשל, מניחה שהשיפועים נשארים קטנים. בשדות חשמליים ומגנטיים במרחב ריק הכלל טוב בהרבה. תורת הקוונטים חוזה חריגה חלשה מאוד, שבה אור מתפזר מאור, וניסוי ATLAS ב־CERN דיווח ב־2019 שראה אותה, בהתנגשויות של גרעיני עופרת עם שדות חזקים במיוחד.",
        },
        {
          en: "In quantum physics the word has a related meaning. The states of a particle can be added like waves, so an electron can be in a combination of two states. What adds there is the wave that gives the probabilities, and not the probabilities themselves.",
          he: "בפיזיקה הקוונטית יש למילה משמעות קרובה. את המצבים של חלקיק אפשר לחבר כמו גלים, ולכן אלקטרון יכול להיות בצירוף של שני מצבים. מה שמתחבר שם הוא הגל שנותן את ההסתברויות, ולא ההסתברויות עצמן.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "y(x, t) = y_1(x, t) + y_2(x, t)",
      text: {
        en: "Two waves in the same medium. If y₁ and y₂ each obey the wave equation, so does their sum.",
        he: "שני גלים באותו תווך. אם y₁ ו־y₂ מצייתים כל אחד למשוואת הגלים, גם הסכום שלהם מציית לה.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
    },
    {
      tex: "\\mathbf F = \\sum_i \\mathbf F_i = \\sum_i k\\,\\frac{q_i\\,q}{r_i^{2}}\\,\\hat{\\mathbf r}_i",
      text: {
        en: "The force on a charge q from many charges. Each term is Coulomb's law for one of them, and the sum is a vector sum.",
        he: "הכוח על מטען q ממטענים רבים. כל איבר הוא חוק קולון לאחד מהם, והסכום הוא סכום וקטורי.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    },
    {
      tex: "\\mathbf E = \\sum_i \\mathbf E_i",
      text: {
        en: "The same for the electric field, with the test charge divided out.",
        he: "אותו דבר לשדה החשמלי, אחרי שמחלקים במטען הבוחן.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
    {
      tex: "f(a\\,x + b\\,y) = a\\,f(x) + b\\,f(y)",
      text: {
        en: "What linear means. The response to a combination is the same combination of the responses.",
        he: "מה פירוש לינארי. התגובה לצירוף היא אותו צירוף של התגובות.",
      },
    },
    {
      tex: "2A\\sin(kx)\\cos(\\omega t) = A\\sin(kx - \\omega t) + A\\sin(kx + \\omega t)",
      text: {
        en: "Two equal waves in opposite directions add up to a standing wave.",
        he: "שני גלים שווים בכיוונים הפוכים מתחברים לגל עומד.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    },
  ],
  table: {
    title: { en: "Where effects add, and where they do not", he: "איפה השפעות מתחברות ואיפה לא" },
    intro: {
      en: "The rule is exact, good for small disturbances, or broken, depending on the system.",
      he: "הכלל מדויק, טוב להפרעות קטנות או שבור, לפי המערכת.",
    },
    header: [
      { en: "System", he: "מערכת" },
      { en: "Do they add?", he: "האם הן מתחברות?" },
      { en: "Why", he: "למה" },
    ],
    rows: [
      [{ en: "Electric forces between charges at rest", he: "כוחות חשמליים בין מטענים במנוחה" }, { en: "Yes", he: "כן" }, { en: "No deviation is known in ordinary fields", he: "לא ידועה שום סטייה בשדות רגילים" }],
      [{ en: "Light crossing light in empty space", he: "אור שחוצה אור במרחב ריק" }, { en: "Yes, to extreme accuracy", he: "כן, בדיוק עצום" }, { en: "The quantum effect that breaks it is very weak", he: "האפקט הקוונטי ששובר את הכלל חלש מאוד" }],
      [{ en: "Newton's gravity", he: "הכבידה של ניוטון" }, { en: "Yes", he: "כן" }, { en: "The pull of a planet is the sum over its parts", he: "המשיכה של כוכב לכת היא הסכום על כל חלקיו" }],
      [{ en: "Speech and music in air", he: "דיבור ומוזיקה באוויר" }, { en: "Very nearly", he: "כמעט לגמרי" }, { en: "The changes of pressure are tiny compared with the air pressure", he: "השינויים בלחץ זעירים לעומת לחץ האוויר" }],
      [{ en: "Waves on a string", he: "גלים על מיתר" }, { en: "Nearly, if they are low", he: "כמעט, אם הם נמוכים" }, { en: "The equation assumes small slopes", he: "המשוואה מניחה שיפועים קטנים" }],
      [{ en: "Steep waves on water", he: "גלים תלולים במים" }, { en: "No", he: "לא" }, { en: "High waves travel differently and break", he: "גלים גבוהים נעים אחרת ונשברים" }],
      [{ en: "Shock waves", he: "גלי הלם" }, { en: "No", he: "לא" }, { en: "The wave changes the air it runs through", he: "הגל משנה את האוויר שהוא עובר בו" }],
      [{ en: "Intense light in glass", he: "אור חזק בזכוכית" }, { en: "No", he: "לא" }, { en: "The light alters the refractive index", he: "האור משנה את מקדם השבירה" }],
      [{ en: "Gravity of black holes", he: "הכבידה של חורים שחורים" }, { en: "No", he: "לא" }, { en: "Einstein's equations are not linear", he: "משוואות איינשטיין אינן לינאריות" }],
    ],
  },
  timeline: [
    {
      year: "1747",
      title: { en: "Waves both ways", he: "גלים לשני הכיוונים" },
      text: {
        en: "[[person:jean-d-alembert|Jean d'Alembert]] shows that the motion of a string is a wave running one way added to a wave running the other way.",
        he: "[[person:jean-d-alembert|ז׳אן ד׳אלמבר]] מראה שהתנועה של מיתר היא גל שרץ לכיוון אחד ועוד גל שרץ לכיוון ההפוך.",
      },
    },
    {
      year: "1753",
      title: { en: "A sum of simple tones", he: "סכום של צלילים פשוטים" },
      text: {
        en: "[[person:daniel-bernoulli|Daniel Bernoulli]] argues that every motion of a string is a sum of its simple vibrations. D'Alembert and [[person:leonhard-euler|Euler]] do not believe that such a sum can give every shape.",
        he: "[[person:daniel-bernoulli|דניאל ברנולי]] טוען שכל תנועה של מיתר היא סכום של התנודות הפשוטות שלו. ד׳אלמבר ו[[person:leonhard-euler|אוילר]] לא מאמינים שסכום כזה יכול לתת כל צורה.",
      },
    },
    {
      year: "1788",
      title: { en: "Forces from a whole globe", he: "כוחות מכדור שלם" },
      text: {
        en: "In his second memoir on electricity, printed in this year, [[person:charles-augustin-de-coulomb|Coulomb]] treats the pull of a charged globe as the joint action of all points of its surface, and uses the known result that it acts as if it came from the centre.",
        he: "בחיבור השני שלו על חשמל, שנדפס בשנה הזאת, [[person:charles-augustin-de-coulomb|קולון]] מתייחס למשיכה של כדור טעון כאל פעולה משותפת של כל הנקודות על פניו, ומשתמש בתוצאה הידועה שהיא פועלת כאילו באה מהמרכז.",
      },
    },
    {
      year: "1801",
      title: { en: "Interference of light", he: "התאבכות של אור" },
      text: {
        en: "[[person:thomas-young|Thomas Young]] tells the Royal Society that when two undulations from different origins coincide, “their joint effect is a combination of the motions belonging to each”.",
        he: "[[person:thomas-young|תומס יאנג]] אומר לחברה המלכותית שכאשר שני גלים ממקורות שונים נפגשים, ״ההשפעה המשותפת שלהם היא צירוף של התנועות השייכות לכל אחד מהם״.",
      },
    },
    {
      year: "1822",
      title: { en: "Every shape from sines", he: "כל צורה מסינוסים" },
      text: {
        en: "[[person:joseph-fourier|Joseph Fourier]]'s book on heat builds functions from sines and cosines. It begins to settle the old dispute about strings in Bernoulli's favour.",
        he: "ספרו של [[person:joseph-fourier|ז׳וזף פורייה]] על החום בונה פונקציות מסינוסים ומקוסינוסים. הוא מתחיל להכריע את הוויכוח הישן על המיתר לטובת ברנולי.",
      },
    },
    {
      year: "2019",
      title: { en: "Light scatters off light", he: "אור מתפזר מאור" },
      text: {
        en: "The ATLAS experiment reports 59 candidate events in collisions of lead nuclei, where about 12 would be expected without the effect.",
        he: "ניסוי ATLAS מדווח על 59 אירועים מועמדים בהתנגשויות של גרעיני עופרת, במקום כ־12 שהיו צפויים בלי האפקט.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the superposition principle in simple terms?", he: "מהו עקרון הסופרפוזיציה במילים פשוטות?" },
      answer: {
        en: "When several things act at once, add up what each would do by itself. Two waves add their heights, and several forces add as arrows.",
        he: "כאשר כמה דברים פועלים בבת אחת, חברו את מה שכל אחד היה עושה לבדו. שני גלים מחברים גבהים, וכמה כוחות מתחברים כמו חצים.",
      },
    },
    {
      question: { en: "Do waves collide?", he: "האם גלים מתנגשים?" },
      answer: {
        en: "No. In a linear medium they pass through each other. While they overlap the medium shows their sum, and afterwards each goes on with its old shape and speed.",
        he: "לא. בתווך לינארי הם עוברים זה דרך זה. כל עוד הם חופפים, התווך מראה את הסכום שלהם, ואחר כך כל אחד ממשיך בצורה ובמהירות שהיו לו.",
      },
    },
    {
      question: { en: "When two waves cancel, where does the energy go?", he: "כששני גלים מבטלים זה את זה, לאן הולכת האנרגיה?" },
      answer: {
        en: "Nowhere. In a string that is flat for a moment the energy is in its motion. In a steady interference pattern the energy missing from the dark places is found in the bright ones.",
        he: "לשום מקום. במיתר ששטוח לרגע האנרגיה נמצאת בתנועה שלו. בתבנית התאבכות קבועה האנרגיה שחסרה במקומות החשוכים נמצאת במקומות המוארים.",
      },
    },
    {
      question: { en: "Is interference the same as superposition?", he: "האם התאבכות וסופרפוזיציה הן אותו דבר?" },
      answer: {
        en: "Superposition is the rule that waves add. Interference is the pattern that comes out when waves of the same frequency are added.",
        he: "סופרפוזיציה היא הכלל שגלים מתחברים. התאבכות היא התבנית שמתקבלת כשמחברים גלים באותה תדירות.",
      },
    },
    {
      question: { en: "Does superposition hold for the electric potential and for the energy?", he: "האם הסופרפוזיציה נכונה גם לפוטנציאל החשמלי ולאנרגיה?" },
      answer: {
        en: "The potential adds, as plain numbers without direction. The energy does not, because it depends on the square of the field.",
        he: "הפוטנציאל מתחבר, כמספרים רגילים בלי כיוון. האנרגיה לא, כי היא תלויה בריבוע השדה.",
      },
    },
  ],
  related: ["wave-equation", "standing-wave", "mode", "beats", "fourier-series", "electric-charge", "electric-field", "vector", "torsion-balance"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves",
      label: { en: "Superposition and interference of waves", he: "סופרפוזיציה והתאבכות של גלים" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law",
      label: { en: "Superposition of electric forces", he: "סופרפוזיציה של כוחות חשמליים" },
      publisher: "OpenStax",
    },
    {
      url: "https://ccrma.stanford.edu/~jos/sasp/Daniel_Bernoulli_s_Modal_Decomposition.html",
      label: { en: "Daniel Bernoulli's sum of simple vibrations", he: "הסכום של תנודות פשוטות אצל דניאל ברנולי" },
      publisher: "Stanford University",
    },
    {
      url: "https://arxiv.org/abs/1803.05287",
      label: { en: "The dispute about the vibrating string", he: "הוויכוח על המיתר הרוטט" },
      publisher: "arXiv",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Fourier/",
      label: { en: "Joseph Fourier and his book of 1822", he: "ז׳וזף פורייה וספרו מ־1822" },
      publisher: "MacTutor",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/79490/pg79490-images.html",
      label: { en: "Thomas Young, On the Theory of Light and Colours (read 1801)", he: "תומס יאנג, על תורת האור והצבעים (נקרא ב־1801)" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://www.ifi.unicamp.br/~assis/Coulomb-in-English.pdf",
      label: { en: "Coulomb's memoirs in English (Assis and Bucciarelli)", he: "החיבורים של קולון באנגלית (אסיס ובוצ׳ארלי)" },
      publisher: "University of Campinas",
    },
    {
      url: "https://arxiv.org/abs/1904.03536",
      label: { en: "Observation of light-by-light scattering", he: "תצפית על פיזור של אור מאור" },
      publisher: "arXiv, ATLAS Collaboration",
    },
  ],
};
