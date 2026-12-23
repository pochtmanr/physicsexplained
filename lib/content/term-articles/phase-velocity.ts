import type { TermArticle } from "./types";

export const phaseVelocity: TermArticle = {
  seo: {
    title: { en: "Phase Velocity: Formula and Why It Can Exceed c", he: "מהירות מופע: נוסחה, ומדוע היא יכולה לעבור את ⁦c⁩" },
    description: { en: "Phase velocity is the speed of a single wave crest, ω/k. See why it can be faster than light without carrying a message, with real values for many waves.", he: "מהירות מופע היא המהירות של פסגת גל אחת, ⁦ω/k⁩. ראו מדוע היא יכולה להיות גדולה ממהירות האור בלי לשאת הודעה, עם ערכים אמיתיים לגלים רבים." },
  },
  definition: [
    { en: "Phase velocity is the speed at which a crest of a wave moves. It equals $v_p = \\omega/k$, which is the same as wavelength times frequency: in one period the wave moves forward by one wavelength.", he: "מהירות מופע היא המהירות שבה נעה פסגה של גל. היא שווה ל־$v_p = \\omega/k$, וזה אותו דבר כמו אורך הגל כפול התדירות: בזמן מחזור אחד הגל מתקדם באורך גל אחד." },
    { en: "*Phase* means the position within one cycle: crest, trough or anything between. Any point of fixed phase moves at this speed, so the phase velocity belongs to a steady wave of one wavelength. The [[term:refractive-index|refractive index]] of glass or water is a statement about it: $n = c/v_p$.", he: "*מופע* הוא המקום בתוך מחזור אחד: פסגה, שקע או כל מה שביניהם. כל נקודה בעלת מופע קבוע נעה במהירות הזאת, ולכן מהירות המופע שייכת לגל קבוע באורך גל אחד. [[term:refractive-index|מקדם השבירה]] של זכוכית או של מים הוא טענה עליה: $n = c/v_p$." },
    { en: "Real signals are not steady waves. A flash, a word or a moving particle is a group of waves, and the group travels at the [[term:group-velocity|group velocity]], which can be quite different. This is why a phase velocity above the speed of light breaks no law: nothing is delivered at that speed.", he: "אותות אמיתיים אינם גלים קבועים. הבזק, מילה או חלקיק בתנועה הם קבוצת גלים, והקבוצה נעה ב[[term:group-velocity|מהירות החבורה]], שיכולה להיות שונה לגמרי. לכן מהירות מופע מעל מהירות האור אינה מפרה שום חוק: דבר אינו נמסר במהירות הזאת." },
    {
      scene: "PhaseGroupScene",
      caption: { en: "One marked crest moves at the phase velocity, the packet at its own. For an electron the crest falls behind. The last readout gives the speed of the same crest if the electron's rest energy is counted, hundreds of times the speed of light. For light in vacuum all the speeds agree.", he: "פסגה מסומנת אחת נעה במהירות המופע, החבילה במהירות משלה. באלקטרון הפסגה מפגרת. הערך האחרון נותן את המהירות של אותה פסגה אם סופרים את אנרגיית המנוחה של האלקטרון, פי מאות ממהירות האור. לאור בריק כל המהירויות שוות." },
    },
  ],
  sections: [
    {
      title: { en: "How to measure it", he: "איך מודדים אותה" },
      blocks: [
        { en: "For slow waves, follow a crest with a stopwatch. A swell with crests 100 metres apart that pass a buoy every 8 seconds has a phase velocity of 12.5 m/s.", he: "בגלים איטיים, עוקבים אחרי פסגה עם שעון עצר. לגלי ים ארוכים שהמרחק בין הפסגות שלהם 100 מטרים, ושעוברים על פני מצוף כל 8 שניות, יש מהירות מופע של ⁦12.5 m/s⁩." },
        { en: "For light no clock can follow a crest, and nothing needs to. The wavelength shrinks in glass by the same factor as the speed, because the frequency does not change at the surface. The angle at which a ray bends gives the refractive index, and that gives the phase velocity. Timing a pulse gives something else, the group velocity. In fused silica yellow light has crests that move at 205 600 km/s and pulses that move at 202 700 km/s.", he: "באור שום שעון אינו יכול לעקוב אחרי פסגה, וגם אין צורך. בזכוכית אורך הגל מתכווץ באותו יחס כמו המהירות, כי התדירות אינה משתנה במעבר דרך פני השטח. הזווית שבה קרן נשברת נותנת את מקדם השבירה, וזה נותן את מהירות המופע. מדידת הזמן של פולס נותנת דבר אחר, את מהירות החבורה. בסיליקה מותכת יש לאור צהוב פסגות שנעות ב־⁦205,600 km/s⁩ ופולסים שנעים ב־⁦202,700 km/s⁩." },
      ],
    },
    {
      title: { en: "Crests faster than light", he: "פסגות מהירות מהאור" },
      blocks: [
        { en: "Just above the frequency of a strong absorption line, the refractive index of a material falls below 1. The crests then move faster than light does in vacuum. For X-rays this is the normal case, because their frequencies lie above those of nearly all the electrons in the material. The excess is tiny, less than one part in ten thousand, but it is enough to make X-rays reflect completely from smooth glass at a grazing angle.", he: "מעט מעל התדירות של קו בליעה חזק, מקדם השבירה של חומר יורד מתחת ל־1. הפסגות נעות אז מהר יותר מאור בריק. בקרני רנטגן זה המצב הרגיל, כי התדירויות שלהן גבוהות מאלה של כמעט כל האלקטרונים בחומר. העודף זעיר, פחות מחלק אחד לעשרת אלפים, אבל הוא מספיק כדי שקרני רנטגן יוחזרו במלואן מזכוכית חלקה בזווית החלקה קטנה." },
        {
          scene: "AnomalousDispersionScene",
          caption: { en: "Past an absorption line the index is below 1 and the crests outrun c. The upper graph shows the index and the lower one the absorption. Move the frequency through the line and compare the phase velocity with the group velocity.", he: "אחרי קו בליעה המקדם נמוך מ־1 והפסגות עוקפות את ⁦c⁩. הגרף העליון מראה את המקדם והתחתון את הבליעה. העבירו את התדירות דרך הקו והשוו בין מהירות המופע למהירות החבורה." },
        },
        { en: "Radio waves in the ionosphere and microwaves in a metal pipe behave in a similar way. In both, the phase velocity and the group velocity multiply to c²: whatever the crests gain, the group loses. In a common microwave [[term:waveguide-mode|waveguide]] at 10 GHz the crests run at 1.32 c and the energy at 0.76 c.", he: "גלי רדיו ביונוספרה וגלי מיקרו בצינור מתכת מתנהגים בצורה דומה. בשניהם מכפלת מהירות המופע ומהירות החבורה היא ⁦c²⁩: כל מה שהפסגות מרוויחות, הקבוצה מפסידה. ב[[term:waveguide-mode|מוליך גלים]] נפוץ לגלי מיקרו ב־⁦10 GHz⁩ הפסגות נעות ב־⁦1.32 c⁩ והאנרגיה ב־⁦0.76 c⁩." },
        { en: "An endless, perfectly regular wave cannot tell you anything, because it is always the same. To send a message you must change it, and the change moves with the group. In strongly absorbing material even the group velocity loses this meaning, but the front of a signal never moves faster than c.", he: "גל אינסופי וסדיר לחלוטין אינו יכול לספר לכם דבר, כי הוא תמיד אותו דבר. כדי לשלוח הודעה צריך לשנות אותו, והשינוי נע עם הקבוצה. בחומר שבולע חזק אפילו מהירות החבורה מאבדת את המשמעות הזאת, אבל החזית של אות לעולם אינה נעה מהר מ־⁦c⁩." },
      ],
    },
    {
      title: { en: "The phase velocity of a matter wave", he: "מהירות המופע של גל חומר" },
      blocks: [
        { en: "For a particle the answer depends on where its energy is counted from. Count only the kinetic energy, as is usual for slow particles, and the crests move at half the speed of the particle, $v/2$. Count the rest energy too, as [[person:louis-de-broglie|de Broglie]] did, and they move at $c^2/v$, always faster than light. For an electron at 500 km/s the second number is about 700 000 times the first.", he: "בחלקיק התשובה תלויה במקום שממנו סופרים את האנרגיה שלו. אם סופרים רק את האנרגיה הקינטית, כמקובל בחלקיקים איטיים, הפסגות נעות בחצי ממהירות החלקיק, $v/2$. אם סופרים גם את אנרגיית המנוחה, כמו שעשה [[person:louis-de-broglie|דה ברויי]], הן נעות ב־$c^2/v$, תמיד מהר מהאור. לאלקטרון ב־⁦500 km/s⁩ המספר השני גדול מהראשון פי ⁦700,000⁩ בערך." },
        { en: "No experiment can choose between them, because no experiment sees the crests of a single [[term:matter-wave|matter wave]]. Interference depends on differences of phase between two paths, and the choice of zero for the energy drops out. The group velocity is the same in both cases: the speed of the particle. [[/quantum/wave-packets-and-group-velocity|The topic page]] shows why.", he: "שום ניסוי אינו יכול להכריע ביניהן, כי שום ניסוי אינו רואה את הפסגות של [[term:matter-wave|גל חומר]] יחיד. ההתאבכות תלויה בהפרשי מופע בין שני מסלולים, והבחירה של האפס לאנרגיה מצטמצמת. מהירות החבורה זהה בשני המקרים: המהירות של החלקיק. [[/quantum/wave-packets-and-group-velocity|דף הפרק]] מראה מדוע." },
      ],
    },
  ],
  formulas: [
    {
      tex: "v_p = \\frac{\\omega}{k} = \\lambda\\nu = \\frac{\\lambda}{T}",
      text: { en: "Three ways to write it: from the angular frequency ω and the wavenumber k, from the wavelength λ and the frequency ν, or from the wavelength and the period T.", he: "שלוש דרכים לכתוב אותה: מהתדירות הזוויתית ⁦ω⁩ וממספר הגל ⁦k⁩, מאורך הגל ⁦λ⁩ ומהתדירות ⁦ν⁩, או מאורך הגל ומזמן המחזור ⁦T⁩." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
    },
    {
      tex: "v_p = \\frac{c}{n}",
      text: { en: "For light in a material with refractive index n. If n is below 1, the phase velocity is above c.", he: "לאור בחומר בעל מקדם שבירה ⁦n⁩. אם ⁦n⁩ קטן מ־1, מהירות המופע גדולה מ־⁦c⁩." },
      topic: { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" },
    },
    {
      tex: "v_p = \\sqrt{\\frac{g}{k}} = \\sqrt{\\frac{g\\lambda}{2\\pi}} = \\frac{gT}{2\\pi}",
      text: { en: "For waves on deep water, with g = 9.81 m/s². Longer waves are faster: 1.56 m/s for every second of the period.", he: "לגלים במים עמוקים, עם ⁦g = 9.81 m/s²⁩. גלים ארוכים יותר מהירים יותר: ⁦1.56 m/s⁩ לכל שנייה של זמן המחזור." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    },
    {
      tex: "v_p = \\frac{\\hbar k}{2m} = \\frac{v}{2} \\qquad\\text{or}\\qquad v_p = \\frac{E}{p} = \\frac{c^2}{v}",
      text: { en: "For a matter wave: the first when ω counts the kinetic energy of a slow particle, the second when it counts the whole energy, rest energy included.", he: "לגל חומר: הביטוי הראשון כש־⁦ω⁩ סופרת את האנרגיה הקינטית של חלקיק איטי, השני כשהיא סופרת את כל האנרגיה, כולל אנרגיית המנוחה." },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
  ],
  table: {
    title: { en: "Phase velocity of common waves", he: "מהירות המופע של גלים נפוצים" },
    intro: { en: "Computed. The index of water at 20 °C and of fused silica are for yellow light, 589 nm. The waveguide is a rectangular pipe 22.86 mm wide in its lowest mode.", he: "מחושב. מקדמי השבירה של מים ב־⁦20 °C⁩ ושל סיליקה מותכת הם לאור צהוב, ⁦589 nm⁩. מוליך הגלים הוא צינור מלבני ברוחב ⁦22.86 mm⁩, באופן התנודה הנמוך ביותר שלו." },
    header: [{ en: "Wave", he: "גל" }, { en: "Phase velocity", he: "מהירות מופע" }, { en: "Compared with c", he: "בהשוואה ל־⁦c⁩" }],
    rows: [
      [{ en: "Light in vacuum", he: "אור בריק" }, "299 792 km/s", "1"],
      [{ en: "Yellow light in water (n = 1.333)", he: "אור צהוב במים (⁦n = 1.333⁩)" }, "224 900 km/s", "0.750"],
      [{ en: "Yellow light in fused silica (n = 1.458)", he: "אור צהוב בסיליקה מותכת (⁦n = 1.458⁩)" }, "205 600 km/s", "0.686"],
      [{ en: "Microwaves of 10 GHz in a waveguide", he: "גלי מיקרו של ⁦10 GHz⁩ במוליך גלים" }, "397 100 km/s", "1.32"],
      [{ en: "Swell, period 8 s, deep water", he: "גלי גיבוע, זמן מחזור ⁦8 s⁩, מים עמוקים" }, "12.5 m/s", "–"],
      [{ en: "Slowest wave on clean water, 1.7 cm long", he: "הגל האיטי ביותר במים נקיים, אורכו ⁦1.7 cm⁩" }, "0.23 m/s", "–"],
      [{ en: "Electron of 100 eV, kinetic energy only", he: "אלקטרון של ⁦100 eV⁩, אנרגיה קינטית בלבד" }, "2970 km/s", "0.0099"],
      [{ en: "Electron of 100 eV, rest energy counted", he: "אלקטרון של ⁦100 eV⁩, כולל אנרגיית מנוחה" }, "15 160 000 km/s", "50.6"],
    ],
  },
  timeline: [
    {
      year: "1839",
      title: { en: "Phase and vibration told apart", he: "מופע ותנודה נפרדים זה מזה" },
      text: { en: "[[person:william-rowan-hamilton|William Rowan Hamilton]] gives the “velocity of transmission of phase” as s/k and the velocity at which vibration spreads as ds/dk. His s is our ω.", he: "[[person:william-rowan-hamilton|ויליאם רואן המילטון]] נותן את ״מהירות ההעברה של המופע״ כ־⁦s/k⁩, ואת המהירות שבה התנודה מתפשטת כ־⁦ds/dk⁩. ה־⁦s⁩ שלו הוא ⁦ω⁩ שלנו." },
    },
    {
      year: "1881",
      title: { en: "What light experiments measure", he: "מה מודדים ניסויים באור" },
      text: { en: "[[person:john-william-strutt-rayleigh|Lord Rayleigh]] points out that experiments with a toothed wheel, which chops the beam, find the velocity of the group of waves and not necessarily that of a single wave.", he: "[[person:john-william-strutt-rayleigh|לורד ריילי]] מצביע על כך שניסויים בגלגל שיניים, שקוטע את האלומה, מוצאים את המהירות של קבוצת הגלים ולא בהכרח את זו של גל יחיד." },
    },
    {
      year: "1914",
      title: { en: "Relativity is safe", he: "תורת היחסות בטוחה" },
      text: { en: "Arnold Sommerfeld and Léon Brillouin publish their analysis of a wave switched on suddenly in an absorbing medium. Its front moves at exactly c, even where the crests move faster.", he: "ארנולד זומרפלד ולאון ברילואן מפרסמים את הניתוח שלהם לגל שמודלק בבת אחת בתווך בולע. החזית שלו נעה בדיוק ב־⁦c⁩, גם במקום שהפסגות נעות מהר יותר." },
    },
    {
      year: "1923",
      title: { en: "A wave faster than light", he: "גל מהיר מהאור" },
      text: { en: "[[person:louis-de-broglie|Louis de Broglie]] attaches to every moving body a wave whose phase velocity c²/v is above c. In his thesis a year later he shows that its group velocity is the speed of the body.", he: "[[person:louis-de-broglie|לואי דה ברויי]] מצמיד לכל גוף בתנועה גל שמהירות המופע שלו, ⁦c²/v⁩, גדולה מ־⁦c⁩. שנה אחר כך, בעבודת הדוקטורט שלו, הוא מראה שמהירות החבורה שלו היא מהירות הגוף." },
    },
  ],
  questions: [
    {
      question: { en: "Can phase velocity be greater than the speed of light?", he: "האם מהירות מופע יכולה להיות גדולה ממהירות האור?" },
      answer: { en: "Yes, and it often is: for X-rays in glass, radio waves in the ionosphere and microwaves in a waveguide. Relativity limits signals and energy, and a steady row of crests carries neither at its phase velocity.", he: "כן, ולעיתים קרובות היא כזאת: בקרני רנטגן בזכוכית, בגלי רדיו ביונוספרה ובגלי מיקרו במוליך גלים. תורת היחסות מגבילה אותות ואנרגיה, ושורה קבועה של פסגות אינה נושאת אף אחד מהם במהירות המופע שלה." },
    },
    {
      question: { en: "What is the difference between phase velocity and group velocity?", he: "מה ההבדל בין מהירות מופע למהירות חבורה?" },
      answer: { en: "Phase velocity is $\\omega/k$, the speed of one crest. Group velocity is $d\\omega/dk$, the speed of a group of crests as a whole. They are equal when the phase velocity is the same for all wavelengths.", he: "מהירות המופע היא $\\omega/k$, המהירות של פסגה אחת. מהירות החבורה היא $d\\omega/dk$, המהירות של קבוצת פסגות כולה. הן שוות כשמהירות המופע זהה לכל אורכי הגל." },
    },
    {
      question: { en: "Is wave speed the same as phase velocity?", he: "האם מהירות הגל היא אותו דבר כמו מהירות המופע?" },
      answer: { en: "In school problems, yes: the $v$ in $v = \\lambda\\nu$ is the phase velocity. The distinction matters only when the speed depends on the wavelength.", he: "בתרגילים של בית הספר, כן: ה־$v$ שב־$v = \\lambda\\nu$ היא מהירות המופע. ההבחנה חשובה רק כשהמהירות תלויה באורך הגל." },
    },
    {
      question: { en: "Can phase velocity be negative?", he: "האם מהירות מופע יכולה להיות שלילית?" },
      answer: { en: "Compared with the flow of energy, yes. In some artificial materials the crests move towards the source while the energy moves away from it.", he: "ביחס לזרימת האנרגיה, כן. בחומרים מלאכותיים מסוימים הפסגות נעות לעבר המקור בזמן שהאנרגיה מתרחקת ממנו." },
    },
  ],
  related: ["group-velocity", "dispersion-relation", "refractive-index", "wavenumber", "wave-packet", "anomalous-dispersion", "matter-wave"],
  links: [
    {
      url: "https://www.rp-photonics.com/phase_velocity.html",
      label: { en: "Phase velocity of light", he: "מהירות המופע של אור" },
      publisher: "RP Photonics Encyclopedia",
    },
    {
      url: "https://farside.ph.utexas.edu/teaching/315/Waves/node75.html",
      label: { en: "Electromagnetic waves in plasmas (R. Fitzpatrick)", he: "גלים אלקטרומגנטיים בפלזמה (ר׳ פיצפטריק)" },
      publisher: "University of Texas at Austin",
    },
    {
      url: "https://arxiv.org/abs/1111.2402",
      label: { en: "Superluminal phase and group velocities: a tutorial on Sommerfeld's phase, group and front velocities", he: "מהירויות מופע וחבורה מעל מהירות האור: מדריך למהירויות המופע, החבורה והחזית של זומרפלד" },
      publisher: "arXiv",
    },
    {
      url: "https://ftp6.gwdg.de/pub/EMIS/classics/Hamilton/VibLight.tex",
      label: { en: "Hamilton, Researches respecting vibration (1839)", he: "המילטון, מחקרים על תנודה (1839)" },
      publisher: "EMIS Electronic Library",
    },
    {
      url: "https://www.nature.com/articles/024382a0",
      label: { en: "Rayleigh, The velocity of light (1881)", he: "ריילי, מהירות האור (1881)" },
      publisher: "Nature",
    },
    {
      url: "https://fondationlouisdebroglie.org/LDB-oeuvres/De_Broglie_Kracklauer.pdf",
      label: { en: "De Broglie's thesis in English (translated by A. F. Kracklauer)", he: "עבודת הדוקטורט של דה ברויי באנגלית (בתרגום א׳ פ׳ קרקלאואר)" },
      publisher: "Fondation Louis de Broglie",
    },
    {
      url: "https://en.wikipedia.org/wiki/Capillary_wave",
      label: { en: "Capillary waves and the slowest wave on water", he: "גלי נימיות והגל האיטי ביותר במים" },
      publisher: "Wikipedia",
    },
  ],
};
