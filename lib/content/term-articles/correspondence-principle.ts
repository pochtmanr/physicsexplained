import type { TermArticle } from "./types";

export const correspondencePrinciple: TermArticle = {
  seo: {
    title: {
      en: "Correspondence Principle: Quantum Meets Classical",
      he: "עקרון ההתאמה: הקוונטי פוגש את הקלאסי",
    },
    description: {
      en: "What Bohr's correspondence principle says, how hydrogen's quantum jumps turn into classical radiation at large n, and how it led to matrix mechanics.",
      he: "מה אומר עקרון ההתאמה של בור, איך הקפיצות הקוונטיות של המימן הופכות לקרינה קלאסית ב־⁦n⁩ גדול, ואיך הוא הוביל למכניקת המטריצות.",
    },
  },
  definition: [
    {
      en: "The correspondence principle says that quantum theory must agree with classical physics wherever classical physics is known to work, usually in the limit of large quantum numbers. Niels Bohr made it the guide for building the early quantum theory of atoms.",
      he: "עקרון ההתאמה אומר שתורת הקוונטים חייבת להסכים עם הפיזיקה הקלאסית בכל מקום שבו ידוע שהפיזיקה הקלאסית עובדת, בדרך כלל בגבול של מספרים קוונטיים גדולים. נילס בור הפך אותו למצפן לבניית תורת הקוונטים המוקדמת של האטומים.",
    },
    {
      en: "In Bohr's model of hydrogen the frequency of light from the jump $n \\to n - 1$ is, for large $n$, almost exactly the frequency at which the electron goes round orbit $n$. That is the frequency at which a classical charge on that orbit would radiate. Between high orbits, quantum jumps imitate a classical antenna; between low ones they do not resemble it at all.",
      he: "במודל בור של המימן התדירות של האור מהקפיצה $n \\to n - 1$ היא, ל־$n$ גדול, כמעט בדיוק התדירות שבה האלקטרון מקיף את מסלול $n$. זו התדירות שבה מטען קלאסי במסלול הזה היה קורן. בין מסלולים גבוהים, קפיצות קוונטיות מחקות אנטנה קלאסית; בין נמוכים הן אינן דומות לה כלל.",
    },
    {
      scene: "BohrCorrespondenceScene",
      caption: {
        en: "Photon frequency over the classical orbital frequency, against n. The ratio is 3 for the jump 2 → 1 and falls towards 1 as n grows. Choose Δn = 2 or 3: those jumps match the second and third harmonics of the orbit.",
        he: "תדירות הפוטון חלקי תדירות הסיבוב הקלאסית, כפונקציה של ⁦n⁩. היחס הוא 3 לקפיצה ⁦2 → 1⁩ ויורד לעבר 1 ככל ש־⁦n⁩ גדל. בחרו ⁦Δn = 2⁩ או 3: הקפיצות האלה מתאימות להרמוניה השנייה והשלישית של המסלול.",
      },
    },
  ],
  sections: [
    {
      title: { en: "The matching in hydrogen", he: "ההתאמה במימן" },
      blocks: [
        {
          en: "A classical electron on a circle of radius $r$ at speed $v$ radiates at its orbital frequency $f = v/2\\pi r$, and on an elliptical orbit also at the whole multiples $2f, 3f, \\dots$, the harmonics. In Bohr's model the orbital frequency of level $n$ is $f_n = 2R_\\infty c/n^3$, about $6.58 \\times 10^{15}$ Hz on the innermost orbit.",
          he: "אלקטרון קלאסי על מעגל ברדיוס $r$ במהירות $v$ קורן בתדירות הסיבוב שלו $f = v/2\\pi r$, ובמסלול אליפטי גם בכפולות השלמות $2f, 3f, \\dots$, ההרמוניות. במודל בור תדירות הסיבוב של רמה $n$ היא $f_n = 2R_\\infty c/n^3$, כ־$6.58 \\times 10^{15}$ Hz במסלול הפנימי ביותר.",
        },
        {
          en: "The photon from $n$ to $n - 1$ has $\\nu = R_\\infty c\\,[1/(n-1)^2 - 1/n^2]$. For large $n$ the bracket is close to $2/n^3$, and $\\nu$ approaches $f_n$; the difference shrinks as $3/(2n)$. In fact $\\nu$ always lies between the orbital frequencies of the two orbits, the one the electron leaves and the one it reaches. A jump of $\\Delta n$ levels gives, in the same limit, the harmonic $\\Delta n \\cdot f_n$. The figure shows all three.",
          he: "לפוטון מ־$n$ ל־$n - 1$ יש $\\nu = R_\\infty c\\,[1/(n-1)^2 - 1/n^2]$. ל־$n$ גדול הסוגריים קרובים ל־$2/n^3$, ו־$\\nu$ מתקרב ל־$f_n$; ההפרש מצטמק כמו $3/(2n)$. למעשה $\\nu$ נמצא תמיד בין תדירויות הסיבוב של שני המסלולים, זה שהאלקטרון עוזב וזה שאליו הוא מגיע. קפיצה של $\\Delta n$ רמות נותנת, באותו גבול, את ההרמוניה $\\Delta n \\cdot f_n$. האיור מראה את שלושתם.",
        },
        {
          en: "[[person:niels-bohr|Bohr]] turned this around in 1913. Not yet knowing the energy levels, he required that at large $n$ the light from neighbouring orbits should have the classical frequency. That fixed the constant in his energy formula and gave the [[term:rydberg-formula|Rydberg constant]] from $e$, $m_e$, $h$ and $c$. The rule $L = n\\hbar$ that textbooks start from was, in his first paper, one consequence among several.",
          he: "[[person:niels-bohr|בור]] הפך זאת ב־1913. כשעוד לא ידע את רמות האנרגיה, הוא דרש שב־$n$ גדול לאור ממסלולים שכנים תהיה התדירות הקלאסית. זה קבע את הקבוע בנוסחת האנרגיה שלו ונתן את [[term:rydberg-formula|קבוע רידברג]] מ־$e$, $m_e$, $h$ ו־$c$. הכלל $L = n\\hbar$ שספרי לימוד מתחילים ממנו היה, במאמר הראשון שלו, תוצאה אחת מבין כמה.",
        },
        {
          scene: "BohrTransitionsScene",
          caption: {
            en: "Bohr's orbits with the electron going round, slowed down. On n = 1 it turns once every 1.5 × 10⁻¹⁶ s, and the period grows as n³. Click the outer orbit and compare how slowly it turns there with the photon it sends out.",
            he: "המסלולים של בור עם האלקטרון מקיף, מואט. ב־⁦n = 1⁩ הוא מסתובב פעם אחת בכל ⁦1.5 × 10⁻¹⁶ s⁩, והמחזור גדל כמו ⁦n³⁩. לחצו על המסלול החיצוני והשוו כמה לאט הוא מסתובב שם עם הפוטון שהוא שולח.",
          },
        },
      ],
    },
    {
      title: { en: "A tool for guessing", he: "כלי לניחוש" },
      blocks: [
        {
          en: "From 1918 Bohr used the principle less as a check than as a way to find rules nobody knew. In *On the Quantum Theory of Line-Spectra* he matched each quantum jump to one harmonic in the classical motion. If a harmonic is missing from the classical orbit, the matching jump should not happen: that gave selection rules. If a harmonic is strong, the matching line should be bright: Hendrik Kramers used this in 1919 to estimate the intensities of hydrogen lines.",
          he: "מ־1918 השתמש בור בעיקרון פחות כבדיקה ויותר כדרך למצוא כללים שאיש לא ידע. ב־*On the Quantum Theory of Line-Spectra* הוא התאים כל קפיצה קוונטית להרמוניה אחת בתנועה הקלאסית. אם הרמוניה חסרה במסלול הקלאסי, הקפיצה המתאימה לא אמורה לקרות: זה נתן כללי בחירה. אם הרמוניה חזקה, הקו המתאים אמור להיות בהיר: הנדריק קרמרס השתמש בזה ב־1919 כדי להעריך את העוצמות של קווי המימן.",
        },
        {
          en: "Bohr gave the principle its name in 1920, in an address to the Physical Society in Berlin. Arnold Sommerfeld called it Bohr's magic wand. It worked, but only roughly, and only by borrowing orbits that were known to be wrong.",
          he: "בור נתן לעיקרון את שמו ב־1920, בהרצאה בפני החברה הפיזיקלית בברלין. ארנולד זומרפלד קרא לו מטה הקסמים של בור. הוא עבד, אבל רק בקירוב, ורק בהשאלת מסלולים שהיה ידוע שהם שגויים.",
        },
        {
          en: "Werner Heisenberg's paper of July 1925, which founded matrix mechanics, came straight out of this programme. He kept the link between each jump and one Fourier component of the motion and dropped the orbits altogether, writing the theory in terms of the arrays of jump frequencies and amplitudes that can be observed. Those arrays became matrices.",
          he: "המאמר של ורנר הייזנברג מיולי 1925, שייסד את מכניקת המטריצות, יצא ישירות מהתוכנית הזאת. הוא שמר על הקשר בין כל קפיצה לרכיב פורייה אחד של התנועה וזנח את המסלולים לגמרי, וכתב את התורה במונחים של מערכי תדירויות הקפיצה והמשרעות שאפשר לצפות בהם. המערכים האלה הפכו למטריצות.",
        },
      ],
    },
    {
      title: { en: "The principle today", he: "העיקרון היום" },
      blocks: [
        {
          en: "In its modern, broader sense the principle says that classical mechanics is a limit of quantum mechanics: of large quantum numbers, of actions large compared with $h$, of many quanta in one state. Paul Ehrenfest showed in 1927 that the average position and momentum of a quantum particle obey Newton's equations when the forces change little over the size of its [[term:wave-packet|wave packet]]. A wave packet made of many neighbouring high levels of hydrogen does go round the nucleus at the classical frequency, as experiments with highly excited atoms have shown.",
          he: "במובן המודרני והרחב יותר העיקרון אומר שהמכניקה הקלאסית היא גבול של מכניקת הקוונטים: של מספרים קוונטיים גדולים, של פעולות גדולות לעומת $h$, של קוונטים רבים במצב אחד. פאול ארנפסט הראה ב־1927 שהמיקום והתנע הממוצעים של חלקיק קוונטי מצייתים למשוואות ניוטון כשהכוחות משתנים מעט לאורך הגודל של [[term:wave-packet|חבילת הגלים]] שלו. חבילת גלים העשויה מרמות שכנות גבוהות רבות של מימן אכן מקיפה את הגרעין בתדירות הקלאסית, כפי שהראו ניסויים באטומים מעוררים מאוד.",
        },
        {
          en: "Nature runs the test every day. Clouds of ionised gas in the Milky Way are full of hydrogen atoms recombining into levels around $n = 100$, each a micrometre across. Their jumps give radio lines. The line from $n = 110$ to 109, called H109α, arrives at 5008.9 MHz, and the electron on Bohr's orbit 110 would go round 4943 million times a second: quantum and classical agree to 1.4%.",
          he: "הטבע מריץ את המבחן בכל יום. ענני גז מיונן בשביל החלב מלאים באטומי מימן שמתאחדים מחדש לרמות סביב $n = 100$, כל אחד ברוחב של מיקרומטר. הקפיצות שלהם נותנות קווי רדיו. הקו מ־⁦n = 110⁩ ל־109, הנקרא ⁦H109α⁩, מגיע ב־⁦5008.9 MHz⁩, והאלקטרון במסלול 110 של בור היה מקיף 4943 מיליון פעמים בשנייה: הקוונטי והקלאסי מסכימים עד כדי 1.4%.",
        },
        {
          en: "The limit is subtle. Large systems do not lose interference automatically, and entanglement does not fade with size. Why everyday objects look classical is now explained mostly by decoherence, the leaking of quantum phase into the environment. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] shows the principle where it began.",
          he: "הגבול עדין. מערכות גדולות אינן מאבדות התאבכות אוטומטית, ושזירה אינה דועכת עם הגודל. מדוע עצמים יומיומיים נראים קלאסיים מוסבר היום בעיקר בדקוהרנטיות, דליפת הפאזה הקוונטית לסביבה. [[/quantum/the-bohr-atom|הפרק על אטום בור]] מראה את העיקרון היכן שהתחיל.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f_n = \\frac{v_n}{2\\pi r_n} = \\frac{2R_\\infty c}{n^3}",
      text: {
        en: "Orbital frequency of the electron on Bohr orbit n, the frequency a classical charge on that orbit would radiate at.",
        he: "תדירות הסיבוב של האלקטרון במסלול בור ⁦n⁩, התדירות שבה מטען קלאסי במסלול הזה היה קורן.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\nu_{n \\to n-1} = R_\\infty c\\left(\\frac{1}{(n-1)^2} - \\frac{1}{n^2}\\right) = R_\\infty c\\,\\frac{2n-1}{n^2(n-1)^2}",
      text: {
        en: "Frequency of the photon from a jump of one level, from Bohr's energy levels.",
        he: "תדירות הפוטון מקפיצה של רמה אחת, מרמות האנרגיה של בור.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\frac{\\nu_{n \\to n-1}}{f_n} = \\frac{n(2n-1)}{2(n-1)^2} = 1 + \\frac{3}{2n} + \\dots \\;\\to\\; 1",
      text: {
        en: "How fast quantum and classical agree: 3 for n = 2, 1.17 for n = 10, 1.015 for n = 100.",
        he: "כמה מהר הקוונטי והקלאסי מסכימים: 3 עבור ⁦n = 2⁩, ⁦1.17⁩ עבור ⁦n = 10⁩, ⁦1.015⁩ עבור ⁦n = 100⁩.",
      },
    },
    {
      tex: "\\frac{d}{dt}\\langle x\\rangle = \\frac{\\langle p\\rangle}{m}, \\qquad \\frac{d}{dt}\\langle p\\rangle = \\left\\langle -\\frac{\\partial V}{\\partial x} \\right\\rangle",
      text: {
        en: "Ehrenfest's theorem: quantum averages follow Newton's laws, exactly when the force is the same across the wave packet and nearly when it changes little.",
        he: "משפט ארנפסט: ממוצעים קוונטיים עוקבים אחרי חוקי ניוטון, בדיוק כשהכוח זהה לאורך חבילת הגלים ובקירוב כשהוא משתנה מעט.",
      },
    },
  ],
  table: {
    title: { en: "Quantum jump against classical orbit in hydrogen", he: "קפיצה קוונטית מול מסלול קלאסי במימן" },
    intro: {
      en: "Computed from the Bohr model with R∞ (CODATA 2018). The ratio is the same for any nuclear mass. With the proton's mass, the jump 110 → 109 gives 5008.9 MHz, the observed frequency of the radio line H109α.",
      he: "מחושב ממודל בור עם ⁦R∞⁩ (CODATA 2018). היחס זהה לכל מסה גרעינית. עם מסת הפרוטון, הקפיצה ⁦110 → 109⁩ נותנת ⁦5008.9 MHz⁩, התדירות הנצפית של קו הרדיו ⁦H109α⁩.",
    },
    header: [
      { en: "Upper level n", he: "רמה עליונה ⁦n⁩" },
      { en: "Orbital frequency fₙ", he: "תדירות סיבוב ⁦fₙ⁩" },
      { en: "Photon frequency, n → n − 1", he: "תדירות פוטון, ⁦n → n − 1⁩" },
      { en: "Ratio", he: "יחס" },
    ],
    rows: [
      ["2", "822.5 THz", "2467 THz", "3.000"],
      ["3", "243.7 THz", "456.9 THz", "1.875"],
      ["5", "52.64 THz", "74.02 THz", "1.406"],
      ["10", "6.580 THz", "7.717 THz", "1.173"],
      ["20", "822.5 GHz", "888.5 GHz", "1.080"],
      ["50", "52.64 GHz", "54.26 GHz", "1.031"],
      ["100", "6.580 GHz", "6.680 GHz", "1.015"],
      ["110", "4.943 GHz", "5.012 GHz", "1.014"],
      ["1000", "6.580 MHz", "6.590 MHz", "1.0015"],
    ],
  },
  timeline: [
    {
      year: "1913",
      title: { en: "Fixing hydrogen's levels", he: "קביעת רמות המימן" },
      text: {
        en: "[[person:niels-bohr|Bohr]] requires agreement with classical radiation at large n and obtains the Rydberg constant.",
        he: "[[person:niels-bohr|בור]] דורש הסכמה עם קרינה קלאסית ב־⁦n⁩ גדול ומקבל את קבוע רידברג.",
      },
    },
    {
      year: "1918",
      title: { en: "On the Quantum Theory of Line-Spectra", he: "על תורת הקוונטים של ספקטרומי קווים" },
      text: {
        en: "Bohr matches each quantum jump to a harmonic of the classical motion and derives selection rules.",
        he: "בור מתאים כל קפיצה קוונטית להרמוניה של התנועה הקלאסית וגוזר כללי בחירה.",
      },
    },
    {
      year: "1919",
      title: { en: "Intensities", he: "עוצמות" },
      text: {
        en: "Hendrik Kramers, in his doctoral thesis, uses the matching to estimate how bright hydrogen's lines are.",
        he: "הנדריק קרמרס, בעבודת הדוקטורט שלו, משתמש בהתאמה כדי להעריך כמה בהירים קווי המימן.",
      },
    },
    {
      year: "1920",
      title: { en: "The name", he: "השם" },
      text: {
        en: "In an address to the Physical Society in Berlin on 27 April, Bohr calls it the correspondence principle.",
        he: "בהרצאה בפני החברה הפיזיקלית בברלין ב־27 באפריל, בור קורא לו עקרון ההתאמה.",
      },
    },
    {
      year: "1925",
      title: { en: "Matrix mechanics", he: "מכניקת המטריצות" },
      text: {
        en: "Werner Heisenberg keeps the correspondence between jumps and Fourier components and drops the orbits.",
        he: "ורנר הייזנברג שומר על ההתאמה בין קפיצות לרכיבי פורייה וזונח את המסלולים.",
      },
    },
    {
      year: "1927",
      title: { en: "Ehrenfest's theorem", he: "משפט ארנפסט" },
      text: {
        en: "Paul Ehrenfest shows that quantum averages obey Newton's equations.",
        he: "פאול ארנפסט מראה שממוצעים קוונטיים מצייתים למשוואות ניוטון.",
      },
    },
    {
      year: "1965",
      title: { en: "Radio lines from big atoms", he: "קווי רדיו מאטומים גדולים" },
      text: {
        en: "Bertil Höglund and Peter Mezger detect H109α at 5009 MHz in nebulae, a jump between levels where quantum and classical frequencies nearly agree.",
        he: "ברטיל הוגלונד ופטר מצגר מגלים את ⁦H109α⁩ ב־⁦5009 MHz⁩ בערפיליות, קפיצה בין רמות שבהן התדירויות הקוונטית והקלאסית כמעט מסכימות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the correspondence principle in simple terms?", he: "מהו עקרון ההתאמה במילים פשוטות?" },
      answer: {
        en: "The rule that quantum physics must give the same answers as classical physics for large, everyday systems. In an atom that means very high energy levels, where the steps between levels are tiny.",
        he: "הכלל שהפיזיקה הקוונטית חייבת לתת את אותן תשובות כמו הפיזיקה הקלאסית למערכות גדולות ויומיומיות. באטום זה אומר רמות אנרגיה גבוהות מאוד, שבהן הצעדים בין הרמות זעירים.",
      },
    },
    {
      question: { en: "Who came up with the correspondence principle?", he: "מי הגה את עקרון ההתאמה?" },
      answer: {
        en: "Niels Bohr. He used the idea in his 1913 papers on the hydrogen atom, developed it from 1918 and named it in 1920.",
        he: "נילס בור. הוא השתמש ברעיון במאמריו מ־1913 על אטום המימן, פיתח אותו מ־1918 ונתן לו שם ב־1920.",
      },
    },
    {
      question: { en: "Does classical physics emerge from quantum physics at large n?", he: "האם הפיזיקה הקלאסית צומחת מהפיזיקה הקוונטית ב־⁦n⁩ גדול?" },
      answer: {
        en: "For frequencies, yes: in hydrogen the jump n → n − 1 gives almost the orbital frequency when n is large. For the full classical picture the electron must be in a wave packet of many levels; a single high stationary state is still spread around the nucleus and does not move.",
        he: "לגבי תדירויות, כן: במימן הקפיצה ⁦n → n − 1⁩ נותנת כמעט את תדירות הסיבוב כש־⁦n⁩ גדול. לתמונה הקלאסית המלאה האלקטרון חייב להיות בחבילת גלים של רמות רבות; מצב עומד גבוה יחיד עדיין פרוש סביב הגרעין ואינו נע.",
      },
    },
    {
      question: { en: "How is the correspondence principle used today?", he: "איך משתמשים בעקרון ההתאמה היום?" },
      answer: {
        en: "As a check on any new theory, which must reduce to the old one where the old one works, and through semiclassical methods that build approximate quantum answers from classical orbits, as in highly excited atoms and molecules.",
        he: "כבדיקה לכל תורה חדשה, שחייבת להצטמצם לישנה היכן שהישנה עובדת, ודרך שיטות חצי־קלאסיות שבונות תשובות קוונטיות מקורבות ממסלולים קלאסיים, כמו באטומים ובמולקולות מעוררים מאוד.",
      },
    },
  ],
  related: [
    "bohr-model",
    "quantum-number",
    "stationary-state",
    "energy-level",
    "wave-packet",
    "harmonic-series",
    "larmor-formula",
  ],
  links: [
    {
      url: "https://plato.stanford.edu/entries/bohr-correspondence/",
      label: { en: "Bohr's correspondence principle", he: "עקרון ההתאמה של בור" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://www.gutenberg.org/ebooks/47464",
      label: { en: "N. Bohr, The Theory of Spectra and Atomic Constitution: Three Essays (1922)", he: "נ׳ בור, תורת הספקטרומים ומבנה האטום: שלוש מסות (1922)" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1007/BF01328377",
      label: { en: "W. Heisenberg, Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen (1925)", he: "ו׳ הייזנברג, על פירוש קוונטי־תאורטי מחדש של יחסים קינמטיים ומכניים (1925)" },
      publisher: "Zeitschrift für Physik",
    },
    {
      url: "https://doi.org/10.1126/science.150.3694.339",
      label: { en: "B. Höglund and P. G. Mezger, Hydrogen emission line n₁₁₀ → n₁₀₉ (1965)", he: "ב׳ הוגלונד ופ׳ ג׳ מצגר, קו הפליטה של המימן ⁦n₁₁₀ → n₁₀₉⁩ (1965)" },
      publisher: "Science",
    },
  ],
};
