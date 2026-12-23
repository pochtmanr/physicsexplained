import type { TermArticle } from "./types";

export const abrahamLorentzEquation: TermArticle = {
  seo: {
    title: {
      en: "Abraham–Lorentz Equation: The Recoil of Radiation",
      he: "משוואת אברהם–לורנץ: הרתע של הקרינה",
    },
    description: {
      en: "The Abraham–Lorentz equation gives the force a charge feels from its own radiation. See why it runs away, what τ₀ means and how it is used today.",
      he: "משוואת אברהם–לורנץ נותנת את הכוח שמטען מרגיש מהקרינה של עצמו. ראו למה הפתרונות שלה בורחים, מה המשמעות של ⁦τ₀⁩ ואיך משתמשים בה היום.",
    },
  },
  definition: [
    {
      en: "The Abraham–Lorentz equation is the equation of motion of a charged particle that feels the recoil of the light it sends out. It is Newton's second law with one extra force, which is proportional to how fast the [[term:acceleration|acceleration]] changes: $ma = F + m\\tau_0\\,\\dot a$.",
      he: "משוואת אברהם–לורנץ היא משוואת התנועה של חלקיק טעון שמרגיש את הרתע של האור שהוא עצמו פולט. זהו החוק השני של ניוטון עם כוח אחד נוסף, שפרופורציוני לקצב שבו [[term:acceleration|התאוצה]] משתנה: $ma = F + m\\tau_0\\,\\dot a$.",
    },
    {
      en: "The extra force has to exist. A charge that accelerates radiates, at a rate given by the [[term:larmor-formula|Larmor formula]], and that energy must come from somewhere. The time $\\tau_0$ says how strong the recoil is. For an electron it is 6.27 × 10⁻²⁴ seconds, in which light crosses less than two millionths of a nanometre.",
      he: "הכוח הנוסף חייב להתקיים. מטען מאיץ קורן בהספק שנתון ב[[term:larmor-formula|נוסחת לרמור]], והאנרגיה הזאת צריכה לבוא ממקום כלשהו. הזמן $\\tau_0$ אומר כמה חזק הרתע. לאלקטרון הוא ⁦6.27 × 10⁻²⁴⁩ שניות, זמן שבו האור עובר פחות משתי מיליוניות של ננומטר.",
    },
    {
      en: "The clearest case is a charge on a spring. No friction acts on it, and still it comes to rest, because every swing sends out light and each bit of light pushes back.",
      he: "המקרה הברור ביותר הוא מטען על קפיץ. שום חיכוך לא פועל עליו, ובכל זאת הוא נעצר, כי כל תנודה פולטת אור וכל מנת אור דוחפת אותו בחזרה.",
    },
    {
      scene: "RecoilRingDownScene",
      caption: {
        en: "A charge on a spring is stopped by the recoil of its own light. The recoil force points against the velocity, so the swings die away while the light carries off the energy. For visible light the real effect is a million times weaker than drawn.",
        he: "מטען על קפיץ נעצר בגלל הרתע של האור שהוא עצמו פולט. כוח הרתע מנוגד למהירות, ולכן התנודות דועכות והאור נושא את האנרגיה. באור נראה ההשפעה האמיתית חלשה פי מיליון מזו שבציור.",
      },
    },
    {
      en: "Real numbers bear this out. An electron that swings at the frequency of yellow sodium light should lose about two thirds of its energy in 15.6 nanoseconds. The glow of excited sodium atoms fades with a lifetime of 16.2 nanoseconds. Such close agreement is partly luck, since the exact value needs quantum mechanics, but the scale is right.",
      he: "המספרים האמיתיים תומכים בכך. אלקטרון שמתנודד בתדירות של האור הצהוב של נתרן אמור לאבד כשני שלישים מהאנרגיה שלו תוך 15.6 ננו־שניות. הזוהר של אטומי נתרן מעוררים דועך עם זמן חיים של 16.2 ננו־שניות. התאמה כל כך טובה היא חלקית מזל, כי הערך המדויק דורש מכניקת קוונטים, אבל סדר הגודל נכון.",
    },
  ],
  sections: [
    {
      title: { en: "Where the formula comes from", he: "מאיפה באה הנוסחה" },
      blocks: [
        {
          en: "Energy alone nearly settles it. Ask for a force whose work, averaged over a full cycle of a repeating motion, removes exactly the energy that Larmor's formula says is radiated. The answer is a force proportional to the rate of change of the acceleration, a quantity called the *jerk*. [[person:max-planck|Max Planck]] found it this way.",
          he: "האנרגיה לבדה כמעט קובעת את התשובה. מחפשים כוח שהעבודה שלו, בממוצע על מחזור שלם של תנועה שחוזרת על עצמה, גורעת בדיוק את האנרגיה שנקרנת לפי נוסחת לרמור. התשובה היא כוח שפרופורציוני לקצב השינוי של התאוצה, גודל שנקרא *ג׳רק* (jerk). כך מצא אותו [[person:max-planck|מקס פלאנק]].",
        },
        {
          en: "There is also a mechanical route. Picture the charge as a tiny ball. Each part of it pushes on every other part, and the pushes arrive late because fields travel at the speed of light. In a ball at rest they cancel. In a ball whose acceleration changes they do not, and what is left over is the same force. [[person:hendrik-antoon-lorentz|Hendrik Lorentz]] found it this way, without linking it to radiation.",
          he: "יש גם דרך מכנית. דמיינו את המטען ככדור זעיר. כל חלק שלו דוחף את כל החלקים האחרים, והדחיפות מגיעות באיחור כי שדות נעים במהירות האור. בכדור נייח הן מתקזזות. בכדור שהתאוצה שלו משתנה הן לא מתקזזות, ומה שנשאר הוא אותו כוח. כך מצא אותו [[person:hendrik-antoon-lorentz|הנדריק לורנץ]], בלי לקשור אותו לקרינה.",
        },
        {
          en: "The two routes give different glimpses of the same thing, and one more result comes with the second. The pushes inside the ball also act like extra mass, and that mass grows without limit as the ball shrinks to a point. This is the [[term:self-energy-divergence|self-energy divergence]], and it is why the point charge is where the trouble starts.",
          he: "שתי הדרכים מראות צדדים שונים של אותו דבר, ולשנייה מצטרפת עוד תוצאה. הדחיפות שבתוך הכדור פועלות גם כמו מסה נוספת, והמסה הזאת גדלה בלי גבול כשהכדור מתכווץ לנקודה. זו [[term:self-energy-divergence|התבדרות האנרגיה העצמית]], ולכן הצרות מתחילות במטען הנקודתי.",
        },
      ],
    },
    {
      title: { en: "Two impossible answers", he: "שתי תשובות בלתי אפשריות" },
      blocks: [
        {
          en: "Newton's law needs a position and a velocity to start from. This equation also needs a starting acceleration, and almost every choice ends badly. With no force at all it allows $a = a_0\\,e^{t/\\tau_0}$: the acceleration of a free electron would grow 2.7 times every $\\tau_0$, for ever, with no source of energy. This is the [[term:runaway-solution|runaway solution]].",
          he: "לחוק של ניוטון מספיקים מיקום ומהירות התחלתיים. המשוואה הזאת דורשת גם תאוצה התחלתית, וכמעט כל בחירה נגמרת רע. בלי שום כוח היא מתירה $a = a_0\\,e^{t/\\tau_0}$: התאוצה של אלקטרון חופשי הייתה גדלה פי 2.7 בכל $\\tau_0$, לנצח, בלי שום מקור אנרגיה. זה [[term:runaway-solution|הפתרון הבורח]].",
        },
        {
          en: "One starting value escapes this fate, and it brings a different problem. The charge then begins to accelerate *before* the push arrives, by a time of about $\\tau_0$. An effect would come ahead of its cause.",
          he: "ערך התחלתי אחד ניצל מהגורל הזה, והוא מביא בעיה אחרת. המטען מתחיל אז להאיץ *לפני* שהדחיפה מגיעה, בערך $\\tau_0$ מוקדם יותר. התוצאה הייתה מקדימה את הסיבה.",
        },
        {
          scene: "RecoilPushScene",
          caption: {
            en: "One push on a free charge, and three answers. From rest the charge runs away, and against the push at that. The only finite solution moves before the push begins. The Landau–Lifshitz form does neither.",
            he: "דחיפה אחת על מטען חופשי, ושלוש תשובות. ממנוחה המטען בורח, ועוד נגד כיוון הדחיפה. הפתרון הסופי היחיד זז לפני שהדחיפה מתחילה. בצורה של לנדאו–ליפשיץ לא קורה אף אחד מהשניים.",
          },
        },
        {
          en: "No experiment can catch either effect. A photon whose angular frequency is $1/\\tau_0$ has an energy of 105 MeV, and quantum effects take over long before that. For an electron they matter below about 10⁻²¹ seconds, some two hundred times longer than $\\tau_0$. The equation fails only where it was never meant to be used.",
          he: "אף ניסוי לא יכול לתפוס את התופעות האלה. לפוטון שהתדירות הזוויתית שלו היא $1/\\tau_0$ יש אנרגיה של ⁦105 MeV⁩, ותופעות קוונטיות משתלטות הרבה לפני כן. לאלקטרון הן חשובות מתחת ל־⁦10⁻²¹⁩ שניות בערך, זמן ארוך מ־$\\tau_0$ פי מאתיים בקירוב. המשוואה נכשלת רק במקום שלא נועדה לו.",
        },
      ],
    },
    {
      title: { en: "The way out used today", he: "הדרך שבה משתמשים היום" },
      blocks: [
        {
          en: "In every ordinary case the recoil is tiny, so the acceleration is almost $F/m$. Put that estimate into the small term, and the jerk is replaced by the rate of change of the force: $ma = F + \\tau_0\\,\\dot F$. The result is an ordinary equation again, with no runaways and no early start. C. J. Eliezer and [[person:lev-landau|Lev Landau]] each proposed this in 1948, and it is known by the names of Landau and Lifshitz.",
          he: "בכל מקרה רגיל הרתע זעיר, ולכן התאוצה היא כמעט $F/m$. מציבים את האומדן הזה באיבר הקטן, ואת הג׳רק מחליף קצב השינוי של הכוח: $ma = F + \\tau_0\\,\\dot F$. מתקבלת שוב משוואה רגילה, בלי פתרונות בורחים ובלי התחלה מוקדמת. ק״ג אליעזר ו[[person:lev-landau|לב לנדאו]] הציעו זאת ב־1948, כל אחד בנפרד, והיא נקראת על שם לנדאו וליפשיץ.",
        },
        {
          en: "Set $F$ to zero and the extra term vanishes with it, so a free charge simply coasts. The price is that the new form is an approximation. It holds when the force changes little during $\\tau_0$ and the recoil is small beside the force.",
          he: "אם $F$ שווה לאפס, גם האיבר הנוסף נעלם, ומטען חופשי פשוט ממשיך בתנועתו. המחיר הוא שהצורה החדשה היא קירוב. היא תקפה כשהכוח כמעט לא משתנה במשך $\\tau_0$ וכשהרתע קטן ביחס לכוח.",
        },
        { heading: { en: "Settled, and still argued", he: "מה הוכרע ועל מה עדיין מתווכחים" } },
        {
          en: "**Settled:** a radiating charge loses energy at the Larmor rate, the recoil is real, and the Landau–Lifshitz form describes it well wherever classical physics applies. In extreme fields the light leaves as separate photons and quantum theory is needed.",
          he: "**הוכרע:** מטען קורן מאבד אנרגיה בקצב של לרמור, הרתע אמיתי, והצורה של לנדאו–ליפשיץ מתארת אותו היטב בכל מקום שבו הפיזיקה הקלאסית תקפה. בשדות קיצוניים האור יוצא כפוטונים נפרדים, ונדרשת תורה קוונטית.",
        },
        {
          en: "**Argued:** what the runaways mean. One view is that a point charge with a finite mass simply cannot exist in classical physics, so no exact equation for it should be expected. Others look for a better equation, and new versions are still published. In 1969 Vitaly Ginzburg called the whole subject something of a “perpetual problem”.",
          he: "**עדיין מתווכחים:** מה המשמעות של הפתרונות הבורחים. לפי גישה אחת, מטען נקודתי בעל מסה סופית פשוט לא יכול להתקיים בפיזיקה הקלאסית, ולכן אין מה לצפות למשוואה מדויקת בשבילו. אחרים מחפשים משוואה טובה יותר, וגרסאות חדשות עדיין מתפרסמות. ב־1969 כינה ויטלי גינצבורג את הנושא כולו מעין ״בעיה נצחית״.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "ma = F + \\frac{\\mu_0 q^2}{6\\pi c}\\,\\dot a",
      text: {
        en: "The Abraham–Lorentz equation for a charge q that moves much slower than light. F is the force from outside, and the dot means the rate of change in time.",
        he: "משוואת אברהם–לורנץ למטען q שנע לאט בהרבה מהאור. F הוא הכוח החיצוני, והנקודה מציינת קצב שינוי בזמן.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "radiation-reaction" },
    },
    {
      tex: "\\tau_0 = \\frac{q^2}{6\\pi\\varepsilon_0 m c^3} = 6.27\\times10^{-24}\\ \\mathrm{s}",
      text: {
        en: "The recoil time, with its value for the electron. It is two thirds of the time light takes to cross the classical electron radius. For a proton it is 1836 times shorter, because the proton is that much heavier.",
        he: "זמן הרתע, והערך שלו לאלקטרון. הוא שני שלישים מהזמן שלוקח לאור לעבור את הרדיוס הקלאסי של האלקטרון. לפרוטון הוא קצר פי 1836, כי הפרוטון כבד פי 1836.",
      },
    },
    {
      tex: "ma = F + \\tau_0\\,\\frac{dF}{dt}",
      text: {
        en: "The Landau–Lifshitz form for slow motion, when the force depends on time alone. It is accurate as long as the second term is small.",
        he: "הצורה של לנדאו–ליפשיץ לתנועה איטית, כשהכוח תלוי בזמן בלבד. היא מדויקת כל עוד האיבר השני קטן.",
      },
    },
    {
      tex: "\\frac{F_{\\text{rad}}}{F} = \\omega\\,\\tau_0",
      text: {
        en: "How large the recoil is beside the force that shakes the charge at angular frequency ω. The table below uses it.",
        he: "כמה גדול הרתע ביחס לכוח שמטלטל את המטען בתדירות זוויתית ω. הטבלה שלמטה מבוססת על הנוסחה הזאת.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "larmor-formula" },
    },
  ],
  table: {
    title: { en: "How strong is the recoil on an electron?", he: "כמה חזק הרתע שפועל על אלקטרון?" },
    intro: {
      en: "The recoil as a share of the force, for a free electron shaken by each kind of wave. Calculated from ωτ₀.",
      he: "הרתע כחלק מהכוח, לאלקטרון חופשי שכל אחד מהגלים מטלטל. מחושב לפי ⁦ωτ₀⁩.",
    },
    header: [
      { en: "Wave", he: "גל" },
      { en: "Frequency", he: "תדירות" },
      { en: "Recoil / force", he: "רתע חלקי כוח" },
    ],
    rows: [
      [{ en: "FM radio", he: "רדיו FM" }, "100 MHz", "4 × 10⁻¹⁵"],
      [{ en: "Microwave oven", he: "תנור מיקרוגל" }, "2.45 GHz", "1 × 10⁻¹³"],
      [{ en: "Yellow sodium light", he: "אור צהוב של נתרן" }, "5.1 × 10¹⁴ Hz", "2 × 10⁻⁸"],
      [{ en: "X-ray, 10 keV", he: "קרן רנטגן, ⁦10 keV⁩" }, "2.4 × 10¹⁸ Hz", "1 × 10⁻⁴"],
      [
        { en: "Gamma ray, 511 keV (quantum theory needed)", he: "קרן גמא, ⁦511 keV⁩ (נדרשת תורה קוונטית)" },
        "1.2 × 10²⁰ Hz",
        "0.005",
      ],
      [
        { en: "Gamma ray, 105 MeV (formula not valid)", he: "קרן גמא, ⁦105 MeV⁩ (הנוסחה לא תקפה)" },
        "2.5 × 10²² Hz",
        "1",
      ],
    ],
  },
  timeline: [
    {
      year: "1892",
      title: { en: "A force without a name", he: "כוח בלי שם" },
      text: {
        en: "[[person:hendrik-antoon-lorentz|Lorentz]] works out the force that a small charged body exerts on itself, and finds the term that depends on the jerk. He does not connect it with radiation.",
        he: "[[person:hendrik-antoon-lorentz|לורנץ]] מחשב את הכוח שגוף טעון קטן מפעיל על עצמו, ומוצא את האיבר שתלוי בג׳רק. הוא לא קושר אותו לקרינה.",
      },
    },
    {
      year: "1896",
      title: { en: "Radiation damping", he: "ריסון על ידי קרינה" },
      text: {
        en: "[[person:max-planck|Planck]], studying electric oscillators like those of [[person:heinrich-hertz|Hertz]], reaches the same force from the energy they radiate. He sees that the equation allows a runaway and dismisses it as having no physical meaning.",
        he: "[[person:max-planck|פלאנק]] חוקר מתנדים חשמליים כמו אלה של [[person:heinrich-hertz|הרץ]] ומגיע לאותו כוח מתוך האנרגיה שהם קורנים. הוא מבחין שהמשוואה מתירה פתרון בורח, ודוחה אותו כחסר משמעות פיזיקלית.",
      },
    },
    {
      year: { en: "1898 to 1905", he: "1898 עד 1905" },
      title: { en: "Abraham", he: "אברהם" },
      text: {
        en: "Max Abraham applies Planck's argument to antennas, where the recoil shows up as *radiation resistance*. In 1905 he extends the force to charges moving at any speed.",
        he: "מקס אברהם מיישם את הטיעון של פלאנק באנטנות, ושם הרתע מופיע כ*התנגדות קרינה*. ב־1905 הוא מרחיב את הכוח למטענים שנעים בכל מהירות.",
      },
    },
    {
      year: "1938",
      title: { en: "Dirac's electron", he: "האלקטרון של דיראק" },
      text: {
        en: "[[person:paul-dirac|Paul Dirac]] derives the relativistic equation with no assumption about what the electron is made of. The runaways are still there.",
        he: "[[person:paul-dirac|פול דיראק]] מפתח את המשוואה היחסותית בלי שום הנחה על המבנה של האלקטרון. הפתרונות הבורחים עדיין שם.",
      },
    },
    {
      year: "1948",
      title: { en: "The usable form", he: "הצורה השימושית" },
      text: {
        en: "Eliezer, and independently [[person:lev-landau|Landau]], treat the recoil as a small correction to the outside force. The runaways are gone.",
        he: "אליעזר, ובנפרד ממנו [[person:lev-landau|לנדאו]], מטפלים ברתע כתיקון קטן לכוח החיצוני. הפתרונות הבורחים נעלמים.",
      },
    },
    {
      year: "2018",
      title: { en: "Seen in laser light", he: "נצפה באור לייזר" },
      text: {
        en: "Two teams fire electron beams into very intense pulses of the Gemini laser in Britain and measure the energy they lose, up to 30%. In the experiment with the higher energies, the purely classical equation predicts too much loss, a sign of quantum effects.",
        he: "שני צוותים יורים אלומות אלקטרונים לתוך הבזקים חזקים מאוד של הלייזר ⁦Gemini⁩ בבריטניה, ומודדים את האנרגיה שהן מאבדות, עד 30%. בניסוי שבו האנרגיות היו גבוהות יותר המשוואה הקלאסית לבדה חוזה הפסד גדול מדי, סימן לתופעות קוונטיות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is the Abraham–Lorentz force real?", he: "האם כוח אברהם–לורנץ אמיתי?" },
      answer: {
        en: "Yes. It is the reason an antenna draws power even when its wires have no resistance, and the reason light from an excited atom fades. In 2018 its relativistic form was measured on electrons in intense laser pulses. Only the runaway and the early start have never been seen, and they are not expected to be.",
        he: "כן. בגללו אנטנה צורכת הספק גם אם אין לחוטים שלה התנגדות, ובגללו האור של אטום מעורר דועך. ב־2018 הצורה היחסותית שלו נמדדה באלקטרונים בתוך הבזקי לייזר חזקים. רק הבריחה וההתחלה המוקדמת מעולם לא נצפו, וגם לא צפוי שייצפו.",
      },
    },
    {
      question: { en: "Why does the force depend on the jerk?", he: "למה הכוח תלוי בקצב השינוי של התאוצה?" },
      answer: {
        en: "Because of how the energy is counted. The power radiated goes as the acceleration squared, but the work of a force goes as force times velocity. For a repeating motion the two agree over a cycle only if the force follows the rate of change of the acceleration.",
        he: "בגלל האופן שבו סופרים את האנרגיה. ההספק הנקרן פרופורציוני לריבוע התאוצה, אבל ההספק של כוח הוא הכוח כפול המהירות. בתנועה שחוזרת על עצמה השניים מסכימים לאורך מחזור רק אם הכוח הולך אחרי קצב השינוי של התאוצה.",
      },
    },
    {
      question: {
        en: "Does a charge with constant acceleration feel a recoil?",
        he: "האם מטען בתאוצה קבועה מרגיש רתע?",
      },
      answer: {
        en: "No, although it does radiate. With a steady acceleration the jerk is zero and so is the force. The energy for the light comes from the field close to the charge, and the account is balanced when the acceleration starts and stops. Fulton and Rohrlich set this out in 1960.",
        he: "לא, למרות שהוא קורן. כשהתאוצה קבועה הג׳רק הוא אפס, וגם הכוח. האנרגיה של האור באה מהשדה שקרוב למטען, והחשבון מתאזן כשהתאוצה מתחילה ונגמרת. פולטון ורוהרליך הסבירו זאת ב־1960.",
      },
    },
    {
      question: {
        en: "What is the difference between Abraham–Lorentz and Landau–Lifshitz?",
        he: "מה ההבדל בין אברהם–לורנץ ללנדאו–ליפשיץ?",
      },
      answer: {
        en: "Abraham–Lorentz contains the change of the acceleration, so the unknown appears on both sides, and runaways follow. Landau–Lifshitz replaces it with the change of the known outside force. When the recoil is small, both give the same motion.",
        he: "באברהם–לורנץ מופיע השינוי של התאוצה, ולכן הנעלם נמצא בשני האגפים ומכאן הפתרונות הבורחים. בלנדאו–ליפשיץ מחליפים אותו בשינוי של הכוח החיצוני הידוע. כשהרתע קטן, שתיהן נותנות אותה תנועה.",
      },
    },
  ],
  related: [
    "larmor-formula",
    "runaway-solution",
    "self-energy-divergence",
    "synchrotron-radiation",
    "bremsstrahlung",
    "hertzian-dipole",
    "damping",
  ],
  links: [
    {
      url: "https://kirkmcd.princeton.edu/examples/selfforce.pdf",
      label: { en: "On the History of the Radiation Reaction (K. T. McDonald)", he: "על ההיסטוריה של תגובת הקרינה (ק״ט מקדונלד)" },
      publisher: "Princeton University",
    },
    {
      url: "https://arxiv.org/abs/1402.1106",
      label: {
        en: "Reduced-order Abraham–Lorentz–Dirac equation and the consistency of classical electromagnetism (A. M. Steane)",
        he: "משוואת אברהם–לורנץ–דיראק המצומצמת והעקביות של האלקטרומגנטיות הקלאסית (א״מ סטין)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1707.06821",
      label: {
        en: "Evidence of radiation reaction in a laser and electron beam collision (Cole et al., 2018)",
        he: "עדות לתגובת הקרינה בהתנגשות של לייזר ואלומת אלקטרונים (קול ואחרים, 2018)",
      },
      publisher: "Physical Review X",
    },
    {
      url: "https://arxiv.org/abs/1709.01861",
      label: {
        en: "Signatures of the quantum nature of radiation reaction (Poder et al., 2018)",
        he: "סימנים לאופי הקוונטי של תגובת הקרינה (פודר ואחרים, 2018)",
      },
      publisher: "Physical Review X",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?re",
      label: { en: "Classical electron radius", he: "הרדיוס הקלאסי של האלקטרון" },
      publisher: "NIST",
    },
    {
      url: "https://steck.us/alkalidata/sodiumnumbers.pdf",
      label: { en: "Sodium D line data: the lifetime of the excited state", he: "נתוני קו ⁦D⁩ של נתרן: זמן החיים של המצב המעורר" },
      publisher: "Daniel A. Steck",
    },
  ],
};
