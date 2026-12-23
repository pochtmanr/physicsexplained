import type { TermArticle } from "./types";

export const aharonovBohmEffect: TermArticle = {
  seo: {
    title: {
      en: "Aharonov-Bohm Effect Explained: Experiment and Meaning",
      he: "אפקט אהרונוב–בוהם: הניסוי ומה הוא אומר",
    },
    description: {
      en: "Electrons that never touch a magnetic field still respond to it. See the fringes move, the 1986 experiment that settled it, and what it says about nature.",
      he: "אלקטרונים שלא נוגעים בשדה מגנטי עדיין מגיבים אליו. ראו את הפסים זזים, את הניסוי מ־1986 שהכריע, ומה זה אומר על הטבע.",
    },
  },
  definition: [
    {
      en: "The Aharonov–Bohm effect is the influence of a magnetic field on electrons that never pass through it. A beam of electrons is split so that it goes round both sides of a thin magnetic coil. When the two halves meet again, the pattern they make depends on the field locked inside the coil, although no force ever acted on them.",
      he: "אפקט אהרונוב–בוהם הוא ההשפעה של שדה מגנטי על אלקטרונים שאף פעם לא עוברים דרכו. מפצלים אלומת אלקטרונים כך שהיא עוקפת סליל מגנטי דק משני צדיו. כששני החצאים נפגשים שוב, הדפוס שהם יוצרים תלוי בשדה הכלוא בתוך הסליל, אף ששום כוח לא פעל עליהם.",
    },
    {
      en: "Classical physics has no room for this. There a charge responds to the field at the place where it is, and the field outside a long [[term:solenoid|solenoid]] is zero. Quantum physics gives the electron a wave, and what changes is the timing of that wave. [[person:yakir-aharonov|Yakir Aharonov]] and [[person:david-bohm|David Bohm]] described the experiment in 1959 at the University of Bristol.",
      he: "בפיזיקה הקלאסית אין לזה מקום. שם מטען מגיב לשדה במקום שבו הוא נמצא, והשדה מחוץ ל[[term:solenoid|סליל]] ארוך הוא אפס. הפיזיקה הקוונטית נותנת לאלקטרון גל, ומה שמשתנה הוא התזמון של הגל הזה. [[person:yakir-aharonov|יקיר אהרונוב]] ו[[person:david-bohm|דייוויד בוהם]] תיארו את הניסוי ב־1959 באוניברסיטת בריסטול.",
    },
    {
      scene: "TwoSlitWithSolenoidScene",
      caption: {
        en: "Electrons pass a shut-in magnetic field and their fringes move. Change the flux in the coil: the fringes slide, while the broad envelope over them stays where it is. Then put the same field on the paths, and the whole pattern is pushed aside.",
        he: "אלקטרונים עוברים ליד שדה מגנטי כלוא, והפסים שלהם זזים. שנו את השטף בסליל: הפסים מחליקים, והמעטפת הרחבה שמעליהם נשארת במקומה. אחר כך שימו את אותו שדה על המסלולים, והדפוס כולו נדחק הצידה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What moves and what does not", he: "מה זז ומה לא" },
      blocks: [
        {
          en: "Start with the [[term:double-slit-diffraction|double-slit experiment]]. Electrons sent one at a time land as single dots, and thousands of dots build up bright and dark bands. The bands are bright where the waves from the two sides arrive in step. Anything that delays one wave relative to the other makes the bands slide.",
          he: "נתחיל מ[[term:double-slit-diffraction|ניסוי שני הסדקים]]. אלקטרונים שנשלחים אחד אחד פוגעים במסך כנקודות בודדות, ואלפי נקודות בונות פסים בהירים וכהים. הפסים בהירים במקום שבו הגלים משני הצדדים מגיעים באותו קצב. כל דבר שמעכב גל אחד ביחס לשני גורם לפסים להחליק.",
        },
        {
          en: "The bands sit under a broad shape, the envelope, which shows where the beam as a whole goes. A magnet held beside the beam pushes the electrons through the [[term:lorentz-force|Lorentz force]], and then bands and envelope move together. With the field shut in the coil only the bands move. The average place where electrons land stays the same, so nothing has pushed them.",
          he: "הפסים נמצאים מתחת לצורה רחבה, המעטפת, שמראה לאן הולכת האלומה כולה. מגנט שמחזיקים ליד האלומה דוחף את האלקטרונים ב[[term:lorentz-force|כוח לורנץ]], ואז הפסים והמעטפת זזים יחד. כשהשדה סגור בסליל, רק הפסים זזים. המקום הממוצע שבו אלקטרונים פוגעים לא משתנה, כלומר שום דבר לא דחף אותם.",
        },
        {
          en: "The effect also repeats. Raise the flux steadily and the bands slide by one full spacing, then by another, and each time the picture is the old one again. How much flux one step takes, and why, is the subject of the [[term:aharonov-bohm-phase|Aharonov–Bohm phase]].",
          he: "האפקט גם חוזר על עצמו. כשמגדילים את השטף בהדרגה, הפסים מחליקים במרווח שלם, ואחר כך בעוד אחד, ובכל פעם התמונה חוזרת להיות הקודמת. כמה שטף דרוש לכל צעד, ולמה, הוא הנושא של [[term:aharonov-bohm-phase|מופע אהרונוב–בוהם]].",
        },
      ],
    },
    {
      title: { en: "The experiment that settled it", he: "הניסוי שהכריע" },
      blocks: [
        {
          en: "Robert Chambers, also at Bristol, saw the shift in 1960 with a magnetic whisker, a very thin needle of magnetised metal, in place of the coil. But a needle has ends, and some of its field leaks out of them. For the next quarter of a century critics could say that the electrons had touched the leaked field after all.",
          he: "רוברט צ׳יימברס, גם הוא מבריסטול, ראה את התזוזה ב־1960 בעזרת מחט דקה מאוד של מתכת ממוגנטת, שבאה במקום הסליל. אבל למחט יש קצוות, וחלק מהשדה דולף מהם. במשך רבע המאה הבאה יכלו המבקרים לטעון שהאלקטרונים בכל זאת נגעו בשדה שדלף.",
        },
        {
          en: "Akira Tonomura and his group at Hitachi removed the ends. They bent the magnet into a ring a few thousandths of a millimetre across, so that the field runs round inside it like a train on a circular track. They covered the ring with niobium and cooled it to 5 K, where niobium is a superconductor and lets no magnetic field through, because of the [[term:meissner-effect|Meissner effect]]. A layer of copper kept the electrons themselves out of the magnet.",
          he: "אקירה טונומורה והקבוצה שלו בהיטאצ׳י נפטרו מהקצוות. הם כופפו את המגנט לטבעת שרוחבה כמה אלפיות המילימטר, כך שהשדה מסתובב בתוכה כמו רכבת על מסילה מעגלית. הם ציפו את הטבעת בניוביום וקיררו אותה ל־⁦5 K⁩, טמפרטורה שבה הניוביום הוא מוליך־על ולא נותן לשדה מגנטי לעבור, בגלל [[term:meissner-effect|אפקט מייסנר]]. שכבת נחושת מנעה מהאלקטרונים עצמם להיכנס למגנט.",
        },
        {
          scene: "TonomuraRingScene",
          caption: {
            en: "Fringes through the hole of a magnetised ring, and around it. In a superconducting shell the flux comes in whole units, so the fringes in the hole are either in line with the rest or exactly half a fringe out. Turn the superconductor off and any offset is possible.",
            he: "פסים דרך החור של טבעת ממוגנטת, ומסביב לה. בתוך מעטה מוליך־על השטף בא ביחידות שלמות, ולכן הפסים שבחור מיושרים עם השאר או מוסטים בדיוק בחצי פס. בטלו את מוליכות־העל, וכל היסט אפשרי.",
          },
        },
        {
          en: "Electrons went through the hole and around the outside, and a second beam turned their phase into visible fringes. In some rings the fringes in the hole lined up with those outside. In others they were half a fringe out, and no ring gave anything in between. Superconductivity explains why only these two results occur: it allows flux only in whole units. The half-fringe offset, with no field outside the ring to blame, was the Aharonov–Bohm effect.",
          he: "אלקטרונים עברו דרך החור ומסביב לטבעת, ואלומה שנייה הפכה את המופע שלהם לפסים שאפשר לראות. בחלק מהטבעות הפסים שבחור התיישרו עם הפסים שבחוץ. באחרות הם היו מוסטים בחצי פס, ושום טבעת לא נתנה משהו באמצע. מוליכות־העל מסבירה למה רק שתי התוצאות האלה מופיעות: היא מתירה שטף רק ביחידות שלמות. ההיסט של חצי פס, בלי שום שדה מחוץ לטבעת שאפשר להאשים, היה אפקט אהרונוב–בוהם.",
        },
      ],
    },
    {
      title: { en: "What it means, and what is still argued", he: "מה זה אומר, ועל מה עדיין מתווכחים" },
      blocks: [
        {
          en: "Outside the coil the field is zero, but the [[term:vector-potential|vector potential]] is not. Before 1959 most physicists saw the potential as a tool for calculation. The effect shows that the field at the electron's own position is not the full story. Either the electron responds to the potential where it is, or it responds to a field somewhere it has never been.",
          he: "מחוץ לסליל השדה הוא אפס, אבל [[term:vector-potential|הפוטנציאל הווקטורי]] אינו אפס. לפני 1959 רוב הפיזיקאים ראו בפוטנציאל כלי חישוב. האפקט מראה שהשדה במקום של האלקטרון עצמו אינו הסיפור המלא. או שהאלקטרון מגיב לפוטנציאל במקום שבו הוא נמצא, או שהוא מגיב לשדה במקום שהוא מעולם לא היה בו.",
        },
        {
          en: "It does not follow that the potential at a point can be measured. It can be rewritten in endless ways that change no experiment, a freedom called [[term:gauge-invariance|gauge invariance]]. What the electrons reveal belongs to the whole loop around the coil. The [[/electromagnetism/aharonov-bohm-effect|topic page]] works through this argument with the equations.",
          he: "מכאן לא נובע שאפשר למדוד את הפוטנציאל בנקודה. אפשר לכתוב אותו מחדש באינסוף דרכים שלא משנות אף ניסוי, חופש שנקרא [[term:gauge-invariance|אינווריאנטיות כיול]]. מה שהאלקטרונים חושפים שייך ללולאה השלמה סביב הסליל. [[/electromagnetism/aharonov-bohm-effect|עמוד הנושא]] מפתח את הטיעון הזה עם המשוואות.",
        },
        {
          en: "The prediction itself is no longer in doubt, but its reading is. In 2012 Lev Vaidman argued that if the coil is also treated by quantum rules, the effect can be explained by the electron's own field acting on the coil, without potentials. Others disagree. Both sides expect exactly the same fringes.",
          he: "החיזוי עצמו כבר לא מוטל בספק, אבל הפירוש שלו כן. ב־2012 טען לב ויידמן שאם מתארים גם את הסליל לפי כללי הקוונטים, אפשר להסביר את האפקט בעזרת השדה של האלקטרון עצמו שפועל על הסליל, בלי פוטנציאלים. אחרים חולקים עליו. שני הצדדים מצפים לאותם פסים בדיוק.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathbf{B} = 0 \\;\\Rightarrow\\; \\mathbf{F} = q\\,\\mathbf{v}\\times\\mathbf{B} = 0",
      text: {
        en: "What classical physics says along both paths: no field, no force, no change.",
        he: "מה שהפיזיקה הקלאסית אומרת לאורך שני המסלולים: אין שדה, אין כוח, אין שינוי.",
      },
    },
    {
      tex: "\\Delta y = \\frac{\\lambda L}{d}\\,\\frac{\\Phi}{h/e}",
      text: {
        en: "How far the fringes move on the screen. λL/d is the spacing of the fringes for electrons of wavelength λ, slits d apart and a screen at distance L. Φ is the magnetic flux in the coil, and h/e is the flux that moves them by one spacing.",
        he: "כמה זזים הפסים על המסך. ⁦λL/d⁩ הוא המרווח בין הפסים לאלקטרונים באורך גל λ, סדקים במרחק d זה מזה ומסך במרחק L. ‏Φ הוא השטף המגנטי בסליל, ו־⁦h/e⁩ הוא השטף שמזיז אותם במרווח אחד.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
    },
    {
      tex: "I(y) = I_{\\text{envelope}}(y)\\,\\cos^2\\!\\left[\\frac{\\pi d}{\\lambda L}\\,(y - \\Delta y)\\right]",
      text: {
        en: "The pattern on the screen. The shift Δy is only in the cosine, the fringes. The envelope does not contain it.",
        he: "הדפוס על המסך. התזוזה Δy מופיעה רק בקוסינוס, כלומר בפסים. במעטפת היא לא מופיעה.",
      },
    },
  ],
  table: {
    title: { en: "The experiments, one by one", he: "הניסויים, אחד אחד" },
    intro: {
      en: "Each one closed a way out that the one before had left open, or carried the idea to something new.",
      he: "כל אחד מהם סגר פתח מילוט שהקודם השאיר, או לקח את הרעיון למקום חדש.",
    },
    header: [
      { en: "Year", he: "שנה" },
      { en: "Who", he: "מי" },
      { en: "What held the field", he: "מה הכיל את השדה" },
      { en: "What it showed", he: "מה הניסוי הראה" },
    ],
    rows: [
      [
        "1960",
        { en: "Chambers, Bristol", he: "צ׳יימברס, בריסטול" },
        { en: "A magnetic whisker", he: "מחט מגנטית דקה" },
        { en: "The fringes shift; some field leaks", he: "הפסים זזים; מעט שדה דולף" },
      ],
      [
        "1962",
        { en: "Möllenstedt and Bayh", he: "מלנשטט ובאיה" },
        { en: "A very thin solenoid", he: "סליל דק מאוד" },
        { en: "The fringes follow the current in the coil", he: "הפסים עוקבים אחרי הזרם בסליל" },
      ],
      [
        "1982",
        { en: "Tonomura and others, Hitachi", he: "טונומורה ואחרים, היטאצ׳י" },
        { en: "A magnetic ring with no ends", he: "טבעת מגנטית בלי קצוות" },
        { en: "The phase agrees with theory", he: "המופע מתאים לתאוריה" },
      ],
      [
        "1985",
        { en: "Webb and others, IBM", he: "ווב ואחרים, IBM" },
        { en: "The hole of a tiny gold ring", he: "החור של טבעת זהב זעירה" },
        { en: "The resistance of the ring rises and falls with the flux", he: "ההתנגדות של הטבעת עולה ויורדת עם השטף" },
      ],
      [
        "1986",
        { en: "Tonomura and others, Hitachi", he: "טונומורה ואחרים, היטאצ׳י" },
        { en: "A ring sealed in a superconductor", he: "טבעת אטומה במוליך־על" },
        { en: "The effect remains when no field can leak", he: "האפקט נשאר גם כששום שדה לא יכול לדלוף" },
      ],
      [
        "2007",
        { en: "Caprez, Barwick and Batelaan", he: "קפרז, ברוויק ובטלאן" },
        { en: "Large solenoids beside the beam", he: "סלילים גדולים לצד האלומה" },
        { en: "The electrons are not delayed, so no force acts", he: "האלקטרונים לא מתעכבים, כלומר לא פועל כוח" },
      ],
    ],
  },
  timeline: [
    {
      year: "1939",
      title: { en: "A hint in Danzig", he: "רמז בדנציג" },
      text: {
        en: "Walter Franz tells a meeting that electron interference depends on the magnetic flux between the paths. Whether he saw that the electrons need not touch the field is an open question.",
        he: "ולטר פרנץ מספר בכנס שהתאבכות של אלקטרונים תלויה בשטף המגנטי שבין המסלולים. לא ברור אם הבין שהאלקטרונים לא צריכים לגעת בשדה.",
      },
    },
    {
      year: "1949",
      title: { en: "Ehrenberg and Siday", he: "ארנברג וסידיי" },
      text: {
        en: "In a paper on electron optics, Werner Ehrenberg and Raymond Siday show that a field shut between the paths should shift the fringes. Bohm hears of it only after his own paper is out.",
        he: "במאמר על אופטיקה של אלקטרונים מראים ורנר ארנברג וריימונד סידיי ששדה סגור בין המסלולים אמור להזיז את הפסים. בוהם לומד עליו רק אחרי שהמאמר שלו עצמו מתפרסם.",
      },
    },
    {
      year: "1959",
      title: { en: "Aharonov and Bohm", he: "אהרונוב ובוהם" },
      text: {
        en: "[[person:yakir-aharonov|Aharonov]] and [[person:david-bohm|Bohm]] derive the effect from the quantum theory, propose the test and spell out what it means for potentials. Their second paper, in 1961, credits the work of 1949.",
        he: "[[person:yakir-aharonov|אהרונוב]] ו[[person:david-bohm|בוהם]] גוזרים את האפקט מתורת הקוונטים, מציעים את הניסוי ומסבירים מה משמעותו לפוטנציאלים. המאמר השני שלהם, ב־1961, מזכיר את העבודה מ־1949.",
      },
    },
    {
      year: "1960",
      title: { en: "First sighting", he: "התצפית הראשונה" },
      text: {
        en: "Chambers sees the fringes shift around a magnetic whisker, and mentions himself that leaking field could be blamed.",
        he: "צ׳יימברס רואה את הפסים זזים סביב מחט מגנטית דקה, ומציין בעצמו שאפשר להאשים בכך שדה שדולף.",
      },
    },
    {
      year: "1986",
      title: { en: "No field left to blame", he: "לא נשאר שדה להאשים" },
      text: {
        en: "Tonomura's group seals a magnetic ring in a superconductor and finds the shift still there. For most physicists this ends the dispute about whether the effect is real.",
        he: "הקבוצה של טונומורה אוטמת טבעת מגנטית במוליך־על ומוצאת שהתזוזה עדיין קיימת. בעיני רוב הפיזיקאים זה מסיים את הוויכוח אם האפקט אמיתי.",
      },
    },
    {
      year: "2022",
      title: { en: "The same idea with gravity", he: "אותו רעיון עם כבידה" },
      text: {
        en: "Chris Overstreet and colleagues split a cloud of cold rubidium atoms into two parts 25 cm apart, with a heavy mass near one of them. They report a phase shift that fits a gravitational Aharonov–Bohm effect.",
        he: "כריס אוברסטריט ועמיתיו מפצלים ענן של אטומי רובידיום קרים לשני חלקים במרחק ⁦25 cm⁩ זה מזה, כשליד אחד מהם מסה כבדה. הם מדווחים על הפרש מופע שמתאים לאפקט אהרונוב–בוהם כבידתי.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the Aharonov-Bohm effect in simple terms?",
        he: "מהו אפקט אהרונוב–בוהם במילים פשוטות?",
      },
      answer: {
        en: "Electrons travel around a sealed box with a magnetic field inside. They never enter the box and feel no force, yet the pattern they make on a screen changes when the field in the box changes. The field shifts the rhythm of their waves, and two waves that went round different sides show the shift when they meet.",
        he: "אלקטרונים עוברים מסביב לקופסה אטומה שיש בתוכה שדה מגנטי. הם לא נכנסים לקופסה ולא מרגישים כוח, ובכל זאת הדפוס שהם יוצרים על מסך משתנה כשהשדה שבקופסה משתנה. השדה מזיז את הקצב של הגלים שלהם, ושני גלים שעברו מצדדים שונים מגלים את ההזזה כשהם נפגשים.",
      },
    },
    {
      question: {
        en: "Has the Aharonov-Bohm effect been proven?",
        he: "האם אפקט אהרונוב–בוהם הוכח בניסוי?",
      },
      answer: {
        en: "Yes. It was first seen in 1960, and the 1986 experiment at Hitachi, with the magnet sealed in a superconductor, answered the objection about leaking fields. An electric version, with voltages in place of magnets, was predicted in the same 1959 paper. By the 2009 review of Batelaan and Tonomura it had not been shown free of forces.",
        he: "כן. הוא נצפה לראשונה ב־1960, והניסוי מ־1986 בהיטאצ׳י, עם מגנט אטום במוליך־על, ענה על הטענה לגבי שדות שדולפים. גרסה חשמלית, עם מתחים במקום מגנטים, נחזתה באותו מאמר מ־1959. עד הסקירה של בטלאן וטונומורה מ־2009 היא לא הודגמה בלי כוחות.",
      },
    },
    {
      question: {
        en: "Does the effect let you send signals faster than light?",
        he: "האם האפקט מאפשר לשלוח אותות מהר מהאור?",
      },
      answer: {
        en: "No. To change the pattern you must change the field in the coil. While it is changing, an electric field spreads outward from the coil at the speed of light at most and does push the electrons. The pure effect concerns a steady field, and a single electron shows nothing: the shift is visible only after many have landed.",
        he: "לא. כדי לשנות את הדפוס צריך לשנות את השדה בסליל. בזמן השינוי מתפשט מהסליל שדה חשמלי, לכל היותר במהירות האור, והוא כן דוחף את האלקטרונים. האפקט הטהור עוסק בשדה קבוע, ואלקטרון בודד לא מראה דבר: התזוזה נראית רק אחרי שרבים פגעו במסך.",
      },
    },
    {
      question: {
        en: "Why is it not called the Ehrenberg-Siday effect?",
        he: "למה לא קוראים לו אפקט ארנברג–סידיי?",
      },
      answer: {
        en: "Some people do use all four names, because the 1949 paper has the main result. Michael Berry and Murray Peshkin have argued that Aharonov and Bohm still deserve the name, since they were the first to understand the effect properly and to see how much depends on it.",
        he: "יש מי שמשתמשים בכל ארבעת השמות, כי התוצאה העיקרית כבר נמצאת במאמר מ־1949. מייקל ברי ומארי פשקין טענו שאהרונוב ובוהם בכל זאת ראויים לשם, כי הם היו הראשונים שהבינו את האפקט כראוי וראו כמה תלוי בו.",
      },
    },
  ],
  related: [
    "aharonov-bohm-phase",
    "vector-potential",
    "double-slit-diffraction",
    "solenoid",
    "gauge-invariance",
    "meissner-effect",
    "lorentz-force",
  ],
  links: [
    {
      url: "https://link.aps.org/doi/10.1103/PhysRev.115.485",
      label: {
        en: "Aharonov and Bohm, Significance of Electromagnetic Potentials in the Quantum Theory (1959)",
        he: "אהרונוב ובוהם, משמעות הפוטנציאלים האלקטרומגנטיים בתורת הקוונטים (1959)",
      },
      publisher: "Physical Review",
    },
    {
      url: "https://physics.aps.org/articles/pdf/10.1103/Physics.18.48",
      label: {
        en: "Quantum Milestones, 1959: Ghostly Influence of Magnetic Field",
        he: "אבני דרך קוונטיות, 1959: ההשפעה הרפאית של שדה מגנטי",
      },
      publisher: "Physics Magazine, APS",
    },
    {
      url: "https://physicstoday.aip.org/features/the-aharonov-bohm-effects-variations-on-a-subtle-theme",
      label: {
        en: "Batelaan and Tonomura, The Aharonov–Bohm effects: Variations on a subtle theme (2009)",
        he: "בטלאן וטונומורה, אפקטי אהרונוב–בוהם: וריאציות על נושא עדין (2009)",
      },
      publisher: "Physics Today",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRevA.34.815",
      label: {
        en: "Osakabe and others, the test with a superconducting shell (1986)",
        he: "אוסקאבה ואחרים, הניסוי עם מעטה מוליך־על (1986)",
      },
      publisher: "Physical Review A",
    },
    {
      url: "https://www.hitachi.com/rd/research/materials/quantum/aharonov-bohm/index.html",
      label: {
        en: "Verification of the Aharonov-Bohm effect, with the 1986 picture",
        he: "אימות אפקט אהרונוב–בוהם, עם התמונה מ־1986",
      },
      publisher: "Hitachi",
    },
    {
      url: "https://arxiv.org/pdf/1304.4736",
      label: {
        en: "Hiley, The Early History of the Aharonov-Bohm Effect",
        he: "היילי, ההיסטוריה המוקדמת של אפקט אהרונוב–בוהם",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/pdf/2508.08105",
      label: {
        en: "An oral history interview with Yakir Aharonov",
        he: "ריאיון היסטורי עם יקיר אהרונוב",
      },
      publisher: "arXiv",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRevLett.99.210401",
      label: {
        en: "Caprez, Barwick and Batelaan, no time delay for passing electrons (2007)",
        he: "קפרז, ברוויק ובטלאן, אין עיכוב לאלקטרונים שעוברים (2007)",
      },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://link.aps.org/doi/10.1103/PhysRevA.86.040101",
      label: {
        en: "Vaidman, Role of potentials in the Aharonov-Bohm effect (2012)",
        he: "ויידמן, תפקיד הפוטנציאלים באפקט אהרונוב–בוהם (2012)",
      },
      publisher: "Physical Review A",
    },
  ],
};
