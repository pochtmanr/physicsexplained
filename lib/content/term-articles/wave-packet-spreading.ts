import type { TermArticle } from "./types";

export const wavePacketSpreading: TermArticle = {
  seo: {
    title: { en: "Wave-Packet Spreading: Formula and Doubling Times", he: "התפשטות של חבילת גלים: נוסחה וזמני הכפלה" },
    description: { en: "Why a wave packet widens as it travels, how fast, and what it means. Doubling times from an electron to a baseball, and the same effect in laser pulses.", he: "מדוע חבילת גלים מתרחבת תוך כדי תנועה, באיזה קצב, ומה זה אומר. זמני הכפלה מאלקטרון ועד כדור בייסבול, ואותה תופעה בפולסי לייזר." },
  },
  definition: [
    { en: "Wave-packet spreading is the growth in length of a [[term:wave-packet|wave packet]] as it travels, because the waves it is made of move at different speeds. The fast ones run ahead, the slow ones fall behind, and the packet becomes longer and lower.", he: "התפשטות של חבילת גלים היא הגידול באורך של [[term:wave-packet|חבילת גלים]] תוך כדי תנועה, כי הגלים שמהם היא עשויה נעים במהירויות שונות. המהירים רצים קדימה, האיטיים מפגרים, והחבילה נעשית ארוכה ונמוכה יותר." },
    { en: "It happens to any wave with [[term:dispersion|dispersion]]: a flash of light in glass, a group of waves on deep water, and the [[term:matter-wave|matter wave]] of every free particle, even in empty space. Light in vacuum is the exception. All its wavelengths move at c, and a pulse stays as short as it was.", he: "זה קורה לכל גל שיש לו [[term:dispersion|נפיצה]]: הבזק אור בזכוכית, קבוצת גלים במים עמוקים, ו[[term:matter-wave|גל החומר]] של כל חלקיק חופשי, גם במרחב ריק. אור בריק הוא היוצא מן הכלל. כל אורכי הגל שלו נעים ב־⁦c⁩, ופולס נשאר קצר כפי שהיה." },
    { en: "For a particle the effect depends enormously on size. An electron held in a space as small as an atom and then set free doubles its width in 0.3 femtoseconds. A dust grain of a millionth of a gram, placed to within a micrometre, would need a million years.", he: "בחלקיק התופעה תלויה מאוד בגודל. אלקטרון שהוחזק בתחום קטן כמו אטום ואז שוחרר מכפיל את הרוחב שלו בתוך ⁦0.3⁩ פמטושניות. לגרגר אבק של מיליונית הגרם, שמקומו נקבע בדיוק של מיקרומטר, יידרשו מיליון שנה." },
    {
      scene: "PacketSpreadingScene",
      caption: { en: "The width of three free bodies against time, on logarithmic axes. Each curve is flat at first and then rises in proportion to the time. Choose a body, move the time, or change the starting width: a narrower start spreads sooner.", he: "הרוחב של שלושה גופים חופשיים מול הזמן, בצירים לוגריתמיים. כל עקומה שטוחה בהתחלה ואחר כך עולה ביחס ישר לזמן. בחרו גוף, הזיזו את הזמן, או שנו את הרוחב ההתחלתי: התחלה צרה יותר מתפשטת מוקדם יותר." },
    },
  ],
  sections: [
    {
      title: { en: "Why the narrowest packets spread fastest", he: "מדוע החבילות הצרות ביותר מתפשטות הכי מהר" },
      blocks: [
        { en: "A short packet needs a wide range of [[term:wavenumber|wavenumbers]]. For a particle a range of wavenumbers is a range of momenta, and so of speeds: at least $\\Delta v = \\hbar/2m\\sigma_0$ for a starting width $\\sigma_0$. Halve the starting width, and the spread of speeds doubles.", he: "חבילה קצרה דורשת טווח רחב של [[term:wavenumber|מספרי גל]]. בחלקיק, טווח של מספרי גל הוא טווח של תנעים, ולכן של מהירויות: לפחות $\\Delta v = \\hbar/2m\\sigma_0$ לרוחב התחלתי $\\sigma_0$. הקטינו בחצי את הרוחב ההתחלתי, ופיזור המהירויות מוכפל." },
        {
          scene: "PacketBuilderScene",
          caption: { en: "A shorter packet uses a wider range of wavenumbers. Raise the spread of the waves and the packet below them shrinks. Each wavenumber is a different speed for a particle, so the shorter packet is also the one that falls apart sooner.", he: "חבילה קצרה יותר משתמשת בטווח רחב יותר של מספרי גל. הגדילו את הפיזור של הגלים והחבילה שמתחתם מתכווצת. בחלקיק כל מספר גל הוא מהירות אחרת, ולכן החבילה הקצרה יותר היא גם זו שמתפרקת מוקדם יותר." },
        },
        { en: "At first nothing much happens. The packet has to spread by about its own width before the change shows, and the time for that grows with the mass and with the square of the starting width. Afterwards the width grows steadily, at the rate $\\Delta v$.", he: "בהתחלה לא קורה הרבה. החבילה צריכה להתפשט בערך ברוחב של עצמה לפני שרואים את השינוי, והזמן לכך גדל עם המסה ועם ריבוע הרוחב ההתחלתי. אחר כך הרוחב גדל בקצב קבוע, $\\Delta v$." },
      ],
    },
    {
      title: { en: "What spreads, and what does not", he: "מה מתפשט, ומה לא" },
      blocks: [
        { en: "The particle does not swell. The packet gives the chance of finding the particle at each place, and it is this range of places that widens. However wide the wave has become, a detector finds a whole electron at one spot.", he: "החלקיק אינו תופח. החבילה נותנת את ההסתברות למצוא את החלקיק בכל מקום, וטווח המקומות הזה הוא שמתרחב. כמה שהגל לא יתרחב, גלאי מוצא אלקטרון שלם בנקודה אחת." },
        { en: "The spread of momentum does not change either. The packet is made of the same waves from beginning to end, each with the same strength. They only drift out of step. Run the motion backwards and the packet would get shorter, so a packet can also be prepared to shrink first and spread later.", he: "גם פיזור התנע אינו משתנה. החבילה עשויה מאותם גלים מההתחלה ועד הסוף, כל אחד באותה עוצמה. הם רק יוצאים מהקצב. אילו הרצנו את התנועה לאחור החבילה הייתה מתקצרת, ולכן אפשר גם להכין חבילה שמתכווצת קודם ומתפשטת אחר כך." },
        { en: "Forces can stop the spreading. A particle on a spring has a packet that swings to and fro for ever with a constant width, the example Schrödinger found in 1926. An electron in an atom does not fly apart either: its [[term:stationary-state|stationary states]] are [[term:standing-wave|standing waves]], held by the attraction of the nucleus.", he: "כוחות יכולים לעצור את ההתפשטות. לחלקיק על קפיץ יש חבילה שמתנדנדת הלוך ושוב לנצח ברוחב קבוע, הדוגמה ששרדינגר מצא ב־1926. גם אלקטרון באטום אינו מתפזר: ה[[term:stationary-state|מצבים העומדים]] שלו הם [[term:standing-wave|גלים עומדים]], שהמשיכה של הגרעין מחזיקה." },
      ],
    },
    {
      title: { en: "Where it matters", he: "היכן זה חשוב" },
      blocks: [
        { en: "In a matter-wave experiment spreading is useful. In Vienna, C₆₀ molecules flew at about 200 m/s through a grating with openings about 55 nm wide and on to a detector 1.2 m away. In those 6 milliseconds the wave from one opening grows to about 17 micrometres, so the waves from many openings overlap and [[term:matter-wave-interferometry|interfere]].", he: "בניסוי של גלי חומר ההתפשטות מועילה. בווינה עפו מולקולות ⁦C₆₀⁩ במהירות של כ־⁦200 m/s⁩ דרך סריג עם פתחים ברוחב של כ־⁦55 nm⁩, אל גלאי במרחק ⁦1.2 m⁩. ב־6 אלפיות השנייה האלה הגל מפתח אחד גדל לכ־17 מיקרומטרים, ולכן הגלים מפתחים רבים חופפים ו[[term:matter-wave-interferometry|מתאבכים]]." },
        { en: "Cold-atom experiments fight it. Atoms with less spread in speed stay together longer and can be watched longer. At Stanford a lens made of laser light brought the sideways motion of a cloud of rubidium atoms down to an effective temperature of less than 50 trillionths of a kelvin.", he: "ניסויים באטומים קרים נלחמים בה. אטומים שפיזור המהירויות שלהם קטן יותר נשארים יחד זמן רב יותר, ואפשר לצפות בהם יותר זמן. בסטנפורד הורידה עדשה מאור לייזר את התנועה הצידית של ענן אטומי רובידיום לטמפרטורה אפקטיבית של פחות מ־50 טריליוניות הקלווין." },
        { en: "In optics the same law stretches laser pulses. A flash of 10 femtoseconds at 800 nm that passes through one centimetre of fused silica comes out about 100 femtoseconds long. A flash that starts at 100 femtoseconds hardly changes. [[term:optical-dispersion-term|Dispersion in optics]] explains the glass.", he: "באופטיקה אותו חוק מותח פולסי לייזר. הבזק של 10 פמטושניות ב־⁦800 nm⁩ שעובר סנטימטר אחד של סיליקה מותכת יוצא באורך של כ־100 פמטושניות. הבזק שמתחיל ב־100 פמטושניות כמעט אינו משתנה. [[term:optical-dispersion-term|נפיצה באופטיקה]] מסבירה מה קורה בזכוכית." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\sigma(t) = \\sigma_0\\sqrt{1 + \\left(\\frac{\\hbar t}{2m\\sigma_0^2}\\right)^2}",
      text: { en: "The width of a free Gaussian packet of mass m that starts at its narrowest, σ₀. The width is the standard deviation of the probability.", he: "הרוחב של חבילה גאוסית חופשית במסה ⁦m⁩ שמתחילה במצב הצר ביותר שלה, ⁦σ₀⁩. הרוחב הוא סטיית התקן של ההסתברות." },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
    {
      tex: "t_2 = \\frac{2\\sqrt{3}\\,m\\sigma_0^2}{\\hbar}",
      text: { en: "The time in which the width doubles. Ten times wider at the start means a hundred times longer.", he: "הזמן שבו הרוחב מוכפל. התחלה רחבה פי עשרה פירושה זמן ארוך פי מאה." },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
    {
      tex: "\\sigma(t) \\approx \\Delta v\\,t, \\qquad \\Delta v = \\frac{\\hbar}{2m\\sigma_0}",
      text: { en: "Long after the doubling time only the spread of speeds counts.", he: "הרבה אחרי זמן ההכפלה קובע רק פיזור המהירויות." },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
    {
      tex: "\\sigma(t) = \\sigma_0\\sqrt{1 + \\left(\\frac{\\beta t}{2\\sigma_0^2}\\right)^2}, \\qquad \\beta = \\frac{d^2\\omega}{dk^2}",
      text: { en: "The same law for any wave. β is the bend of the dispersion relation. It is zero for light in vacuum and ħ/m for a slow particle.", he: "אותו חוק לכל גל. ⁦β⁩ הוא העיקול של יחס הנפיצה. הוא אפס לאור בריק ו־⁦ħ/m⁩ לחלקיק איטי." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    },
  ],
  table: {
    title: { en: "How fast free bodies spread", he: "באיזה קצב מתפשטים גופים חופשיים" },
    intro: { en: "Computed from the first formula for the motion of the whole body, alone in empty space. In practice air, light and heat disturb a large body long before it spreads.", he: "מחושב מהנוסחה הראשונה לתנועה של הגוף כולו, לבדו במרחב ריק. במציאות אוויר, אור וחום מפריעים לגוף גדול הרבה לפני שהוא מתפשט." },
    header: [{ en: "Body", he: "גוף" }, { en: "Starting width σ₀", he: "רוחב התחלתי ⁦σ₀⁩" }, { en: "Doubles in", he: "מוכפל בתוך" }, { en: "Width after 1 s", he: "הרוחב אחרי ⁦1 s⁩" }],
    rows: [
      [{ en: "Electron, size of an atom", he: "אלקטרון, בגודל של אטום" }, "0.1 nm", { en: "0.3 fs", he: "⁦0.3 fs⁩" }, "580 km"],
      [{ en: "Electron", he: "אלקטרון" }, "1 µm", "30 ns", "58 m"],
      [{ en: "Neutron", he: "נייטרון" }, "1 nm", "55 ps", "31 m"],
      [{ en: "Rubidium atom", he: "אטום רובידיום" }, "1 µm", "4.7 ms", "0.37 mm"],
      [{ en: "C₆₀ molecule behind a 55 nm slit", he: "מולקולת ⁦C₆₀⁩ מאחורי סדק של ⁦55 nm⁩" }, "16 nm", "9.9 µs", "2.8 mm"],
      [{ en: "Dust grain, 1 µg", he: "גרגר אבק, ⁦1 µg⁩" }, "1 µm", { en: "1 million years", he: "מיליון שנה" }, { en: "unchanged", he: "ללא שינוי" }],
      [{ en: "Baseball, 145 g", he: "כדור בייסבול, ⁦145 g⁩" }, "1 µm", { en: "150 trillion years", he: "150 טריליון שנה" }, { en: "unchanged", he: "ללא שינוי" }],
    ],
  },
  timeline: [
    {
      year: "1924",
      title: { en: "Waves for matter", he: "גלים לחומר" },
      text: { en: "[[person:louis-de-broglie|Louis de Broglie's]] thesis gives every moving body a wave, and a group of such waves the speed of the body. Whether the group stays together is the next question.", he: "עבודת הדוקטורט של [[person:louis-de-broglie|לואי דה ברויי]] נותנת לכל גוף בתנועה גל, ולקבוצה של גלים כאלה את מהירות הגוף. אם הקבוצה נשארת יחד, זו השאלה הבאה." },
    },
    {
      year: { en: "May 1926", he: "מאי 1926" },
      title: { en: "Lorentz objects", he: "לורנץ מתנגד" },
      text: { en: "[[person:hendrik-antoon-lorentz|Hendrik Lorentz]] writes to Erwin Schrödinger that the slightest dispersion will pull a packet apart, and that this “unavoidable blurring” makes it a poor picture of an electron.", he: "[[person:hendrik-antoon-lorentz|הנדריק לורנץ]] כותב לארווין שרדינגר שהנפיצה הקלה ביותר תפרק חבילה, ושה״טשטוש הבלתי נמנע״ הזה הופך אותה לתמונה גרועה של אלקטרון." },
    },
    {
      year: { en: "June 1926", he: "יוני 1926" },
      title: { en: "One packet that holds", he: "חבילה אחת שמחזיקה" },
      text: { en: "Schrödinger replies that he shares the concern and encloses a paper on a particle on a spring, whose packet does stay together. Lorentz answers that an electron in a hydrogen atom would not be so lucky.", he: "שרדינגר משיב שגם אותו זה מטריד, ומצרף מאמר על חלקיק על קפיץ, שהחבילה שלו כן נשארת יחד. לורנץ עונה שלאלקטרון באטום מימן לא יהיה מזל כזה." },
    },
    {
      year: "1927",
      title: { en: "Free packets always spread", he: "חבילות חופשיות תמיד מתפשטות" },
      text: { en: "Werner Heisenberg shows that a free Gaussian packet widens as it moves, so it cannot be the particle itself. Earle Kennard compares it with a charge of shot, whose pellets start with different speeds. His packets describe probabilities.", he: "ורנר הייזנברג מראה שחבילה גאוסית חופשית מתרחבת תוך כדי תנועה, ולכן אינה יכולה להיות החלקיק עצמו. ארל קנרד משווה אותה למטען של כדוריות ציד, שיוצאות במהירויות שונות. החבילות שלו מתארות הסתברויות." },
    },
    {
      year: "1999",
      title: { en: "Spreading put to use", he: "ההתפשטות מועילה" },
      text: { en: "In Vienna, C₆₀ molecules interfere behind a grating. The wave of each molecule has spread over many of its openings by the time it reaches the detector.", he: "בווינה מתאבכות מולקולות ⁦C₆₀⁩ מאחורי סריג. עד שהגל של כל מולקולה מגיע לגלאי, הוא כבר התפשט על פני רבים מפתחי הסריג." },
    },
    {
      year: "2015",
      title: { en: "Spreading held back", he: "בולמים את ההתפשטות" },
      text: { en: "A group at Stanford publishes its lens for matter waves, which slows the growth of a cloud of rubidium atoms to that of a gas below 50 picokelvin.", he: "קבוצה בסטנפורד מפרסמת את העדשה שלה לגלי חומר, שמאטה את הגידול של ענן אטומי רובידיום לזה של גז מתחת ל־50 פיקוקלווין." },
    },
  ],
  questions: [
    {
      question: { en: "Why does a wave packet spread?", he: "מדוע חבילת גלים מתפשטת?" },
      answer: { en: "It contains waves of many wavelengths, and in most media, and for all matter waves, different wavelengths travel at different speeds. What starts in step does not stay in step.", he: "היא מכילה גלים באורכי גל רבים, וברוב התווכים, ובכל גלי החומר, אורכי גל שונים נעים במהירויות שונות. מה שמתחיל בקצב אחד אינו נשאר בקצב אחד." },
    },
    {
      question: { en: "Does the electron itself get bigger?", he: "האם האלקטרון עצמו גדל?" },
      answer: { en: "No. The region in which it may be found gets bigger. Each detection finds one whole electron in one place, with all of its mass and charge.", he: "לא. האזור שבו אפשר למצוא אותו גדל. כל גילוי מוצא אלקטרון שלם אחד במקום אחד, עם כל המסה והמטען שלו." },
    },
    {
      question: { en: "Does a photon's wave packet spread in vacuum?", he: "האם חבילת הגלים של פוטון מתפשטת בריק?" },
      answer: { en: "Not along its path, because light of every wavelength moves at the same speed there. Sideways it does spread: every beam of light widens with distance, which is diffraction.", he: "לא לאורך הדרך שלה, כי שם אור בכל אורך גל נע באותה מהירות. לצדדים היא כן מתפשטת: כל אלומת אור מתרחבת עם המרחק, וזו עקיפה." },
    },
    {
      question: { en: "Why do everyday objects not spread?", he: "מדוע עצמים של יום־יום אינם מתפשטים?" },
      answer: { en: "They do, by the formula, but the time is proportional to the mass and to the square of the size. For a ball it is far longer than the age of the universe.", he: "הם כן מתפשטים, לפי הנוסחה, אבל הזמן פרופורציוני למסה ולריבוע הגודל. לכדור הוא ארוך בהרבה מגיל היקום." },
    },
    {
      question: { en: "Does spreading lose energy?", he: "האם בהתפשטות אובדת אנרגיה?" },
      answer: { en: "No. A free packet keeps its energy, its momentum and its spread of momentum. Only its shape in space changes.", he: "לא. חבילה חופשית שומרת על האנרגיה שלה, על התנע שלה ועל פיזור התנע שלה. רק הצורה שלה במרחב משתנה." },
    },
  ],
  related: ["wave-packet", "dispersion-relation", "group-velocity", "matter-wave", "dispersion", "matter-wave-interferometry", "probability-amplitude"],
  links: [
    {
      url: "https://erenow.org/common/letters-on-wave-mechanics/20.php",
      label: { en: "Lorentz to Schrödinger, 27 May 1926, in Letters on Wave Mechanics", he: "לורנץ אל שרדינגר, 27 במאי 1926, מתוך ⁦Letters on Wave Mechanics⁩" },
      publisher: "Erenow",
    },
    {
      url: "https://erenow.org/common/letters-on-wave-mechanics/21.php",
      label: { en: "Schrödinger to Lorentz, 6 June 1926, in Letters on Wave Mechanics", he: "שרדינגר אל לורנץ, 6 ביוני 1926, מתוך ⁦Letters on Wave Mechanics⁩" },
      publisher: "Erenow",
    },
    {
      url: "https://arxiv.org/abs/1707.05006",
      label: { en: "Quantum or classical perception: on Heisenberg's and Kennard's 1927 papers", he: "תפיסה קוונטית או קלאסית: על המאמרים של הייזנברג וקנרד מ־1927" },
      publisher: "arXiv",
    },
    {
      url: "https://academics.hamilton.edu/physics/smajor/Courses/290Guides/AJP000319bucky_ball_int.pdf",
      label: { en: "Nairz, Arndt and Zeilinger, Quantum interference experiments with large molecules (2003)", he: "ניירץ, ארנדט וציילינגר, ניסויי התאבכות קוונטית במולקולות גדולות (2003)" },
      publisher: "American Journal of Physics",
    },
    {
      url: "https://arxiv.org/abs/1407.6995",
      label: { en: "Kovachy and others, Matter wave lensing to picokelvin temperatures (2015)", he: "קובאצ׳י ואחרים, עדשה לגלי חומר עד טמפרטורות של פיקוקלווין (2015)" },
      publisher: "arXiv",
    },
    {
      url: "https://farside.ph.utexas.edu/teaching/qmech/Quantum/node26.html",
      label: { en: "Evolution of wave packets (R. Fitzpatrick)", he: "ההתפתחות של חבילות גלים (ר׳ פיצפטריק)" },
      publisher: "University of Texas at Austin",
    },
    {
      url: "https://www.rp-photonics.com/group_velocity_dispersion.html",
      label: { en: "Group velocity dispersion of light pulses", he: "נפיצת מהירות החבורה של פולסי אור" },
      publisher: "RP Photonics Encyclopedia",
    },
  ],
};
