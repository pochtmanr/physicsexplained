import type { TermArticle } from "./types";

const SPEEDS = { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" } as const;

export const mostProbableSpeed: TermArticle = {
  seo: {
    title: { en: "Most Probable Speed of Gas Molecules: Formula and Meaning", he: "המהירות הסבירה ביותר של מולקולות גז: נוסחה ומשמעות" },
    description: { en: "The most probable speed is the one more gas molecules have than any other: 422 m/s for nitrogen at 300 K. Why it is not zero and not the average speed.", he: "המהירות הסבירה ביותר היא זו שסביבה נמצאות הכי הרבה מולקולות גז: ⁦422 m/s⁩ בחנקן ב־⁦300 K⁩. למה היא לא אפס, ולמה היא לא המהירות הממוצעת." },
  },
  definition: [
    { en: "The most probable speed of a gas is the speed at which you find more molecules than near any other. On the graph of speeds it is the top of the hump. For nitrogen at 300 K it is 422 m/s. It is written $v_{\\text{mp}}$, and it is lower than both the mean speed, 476 m/s, and the [[term:rms-speed|rms speed]], 517 m/s.", he: "המהירות הסבירה ביותר של גז היא המהירות שלידה מוצאים יותר מולקולות מאשר ליד כל מהירות אחרת. בגרף של המהירויות זו פסגת הגבעה. בחנקן ב־⁦300 K⁩ היא ⁦422 m/s⁩. מסמנים אותה ב־$v_{\\text{mp}}$, והיא נמוכה גם מהמהירות הממוצעת, ⁦476 m/s⁩, וגם מ[[term:rms-speed|מהירות rms]], ⁦517 m/s⁩." },
    { en: "“Most probable” does not mean “most molecules have it”. Only about one molecule in six is within a tenth of it, above or below. It is a peak in a broad spread, like the most common height in a crowd.", he: "״הסבירה ביותר״ אין פירושו ״זו שיש לרוב המולקולות״. רק בערך מולקולה אחת משש נמצאת במרחק של עשירית ממנה, למעלה או למטה. זה שיא של פיזור רחב, כמו הגובה הנפוץ ביותר בקהל של אנשים." },
    { en: "Why is there a peak at all? Two things compete as you look at higher speeds. There is more room: a faster molecule can have its velocity in more ways. And the room is more thinly filled, because high energies are rarer. The figure draws both, and the number of molecules that results.", he: "למה בכלל יש שיא? שני דברים מתחרים כשמסתכלים על מהירויות גבוהות יותר. יש יותר מקום: למולקולה מהירה יותר יש יותר דרכים לכוון את המהירות שלה. אבל המקום מלא בצפיפות נמוכה יותר, כי אנרגיות גבוהות נדירות יותר. האיור מצייר את שניהם, ואת מספר המולקולות שמתקבל." },
    {
      scene: "PeakBalanceScene",
      caption: { en: "The peak is where more room and thinner crowds cancel. One curve is the room for velocities, which grows as the square of the speed. Another is how densely the molecules fill it. The solid curve is their product. Move the speed and compare what one per cent more does to each of them.", he: "בשיא, תוספת המקום והירידה בצפיפות מבטלות זו את זו. עקומה אחת היא המקום למהירויות, שגדל כמו ריבוע המהירות. אחרת מראה באיזו צפיפות המולקולות ממלאות אותו. העקומה הרציפה היא המכפלה שלהן. הזיזו את המהירות והשוו מה עושה לכל אחת מהן תוספת של אחוז אחד." },
    },
    { en: "Below the peak a step up in speed gains more than it loses. Above it the loss wins. At the peak the two are equal: 1% more speed means 2% more room and a crowd 2% thinner.", he: "מתחת לשיא, צעד למהירות גבוהה יותר מרוויח יותר משהוא מפסיד. מעליו ההפסד מנצח. בשיא השניים שווים: מהירות גבוהה ב־1% פירושה 2% יותר מקום וצפיפות נמוכה ב־2%." },
  ],
  sections: [
    {
      title: { en: "Why not zero?", he: "למה לא אפס?" },
      blocks: [
        { en: "In any one direction the most common velocity *is* zero. The spread of $v_x$ alone is a bell curve with its top in the middle. It seems to follow that most molecules nearly stand still.", he: "בכל כיוון לבדו, המהירות הנפוצה ביותר היא *באמת* אפס. הפיזור של $v_x$ לבדו הוא עקומת פעמון שהפסגה שלה באמצע. נדמה שנובע מכך שרוב המולקולות כמעט עומדות במקום." },
        { en: "But speed takes in all three directions. To have a speed near zero, a molecule must be slow along $x$, along $y$ and along $z$ at the same time. That is rare. Only 0.07% of the molecules in a gas are slower than a tenth of $v_{\\text{mp}}$.", he: "אבל גודל המהירות כולל את שלושת הכיוונים. כדי שהמהירות תהיה קרובה לאפס, המולקולה צריכה להיות איטית לאורך $x$, לאורך $y$ ולאורך $z$ בבת אחת. זה נדיר. רק 0.07% מהמולקולות בגז איטיות מעשירית של $v_{\\text{mp}}$." },
        { en: "Think of darts thrown at a point on a wall. The densest spot of holes is around that point, yet few darts hit the smallest ring, because the ring is so small. The most common *distance* from the centre is some way out. A gas has one more dimension, and shells in place of rings.", he: "חשבו על חצים שזורקים אל נקודה על קיר. החורים צפופים יותר מכול סביב הנקודה, ובכל זאת מעט חצים פוגעים בטבעת הקטנה ביותר, כי היא קטנה כל כך. ה*מרחק* הנפוץ ביותר מהמרכז נמצא קצת בחוץ. בגז יש ממד אחד נוסף, וקליפות במקום טבעות." },
      ],
    },
    {
      title: { en: "One curve, three speeds", he: "עקומה אחת, שלוש מהירויות" },
      blocks: [
        { en: "The curve in the next figure is the [[term:maxwell-boltzmann-distribution|Maxwell–Boltzmann distribution]]. It is not symmetric. It stops at zero on one side and has a long tail on the other, and the tail pulls the averages up past the peak.", he: "העקומה באיור הבא היא [[term:maxwell-boltzmann-distribution|התפלגות מקסוול–בולצמן]]. היא לא סימטרית. בצד אחד היא נעצרת באפס, ובצד האחר יש לה זנב ארוך, והזנב מושך את הממוצעים אל מעבר לשיא." },
        { en: "This is why the peak comes first of the three marked speeds, then the mean, then the rms speed. Only 43% of the molecules are slower than the most probable speed, and 57% are faster. Half are slower than $1.088\\,v_{\\text{mp}}$, which is 459 m/s in nitrogen at 300 K.", he: "לכן השיא הוא הראשון משלוש המהירויות המסומנות, אחריו הממוצעת ואחריה מהירות rms. רק 43% מהמולקולות איטיות מהמהירות הסבירה ביותר, ו־57% מהירות ממנה. מחציתן איטיות מ־$1.088\\,v_{\\text{mp}}$, שהם ⁦459 m/s⁩ בחנקן ב־⁦300 K⁩." },
        {
          scene: "MaxwellBoltzmannScene",
          caption: { en: "The peak marks the most probable speed, the first of three. Heat the gas and the peak moves out as the square root of the temperature. It also drops, because the same molecules are spread over more speeds. The mean and rms speeds stay ahead of it in fixed proportion.", he: "השיא מסמן את המהירות הסבירה ביותר, הראשונה מבין שלוש. חממו את הגז, והשיא מתקדם כמו השורש הריבועי של הטמפרטורה. הוא גם יורד, כי אותן מולקולות מפוזרות על פני יותר מהירויות. המהירות הממוצעת ומהירות rms נשארות לפניו, ביחס קבוע." },
        },
        { en: "Heat nitrogen from 300 to 600 K, and the peak goes from 422 to 597 m/s. Change to a gas four times as heavy, and it halves. The order of the three speeds never changes.", he: "חממו חנקן מ־300 ל־⁦600 K⁩, והשיא עובר מ־422 ל־⁦597 m/s⁩. עברו לגז כבד פי ארבעה, והוא קטן בחצי. הסדר של שלוש המהירויות לא משתנה אף פעם." },
      ],
    },
    {
      title: { en: "The most probable speed is not the most probable energy", he: "המהירות הסבירה ביותר אינה האנרגיה הסבירה ביותר" },
      blocks: [
        { en: "A molecule at the most probable speed has the energy $\\tfrac12 m v_{\\text{mp}}^2 = k_BT$. You might expect this to be the most common energy. It is not. That is $\\tfrac12 k_BT$, half as much.", he: "למולקולה במהירות הסבירה ביותר יש אנרגיה $\\tfrac12 m v_{\\text{mp}}^2 = k_BT$. אפשר היה לצפות שזו האנרגיה הנפוצה ביותר. היא לא. הנפוצה ביותר היא $\\tfrac12 k_BT$, מחצית מזה." },
        { en: "Nothing is wrong. A peak depends on how you sort. If you count molecules in equal steps of speed, you get one hump. Equal steps of energy are wide in speed for slow molecules and narrow for fast ones, so slow molecules are gathered into fuller bins and the top shifts down. An average has no such trouble: the mean energy is $\\tfrac32k_BT$ however you sort.", he: "אין כאן שום טעות. מקומו של שיא תלוי באופן המיון. אם סופרים מולקולות בצעדים שווים של מהירות, מקבלים גבעה אחת. צעדים שווים של אנרגיה רחבים במהירות אצל המולקולות האיטיות וצרים אצל המהירות, ולכן האיטיות נאספות לתאים מלאים יותר והפסגה זזה למטה. לממוצע אין צרות כאלה: האנרגיה הממוצעת היא $\\tfrac32k_BT$, תמיינו איך שתמיינו." },
        { en: "A beam shifts the peak the other way. When atoms stream out of a small hole, the fast ones reach it more often. The most common speed in the beam is $\\sqrt{3k_BT/m}$, which is the rms speed of the gas inside.", he: "אלומה מזיזה את השיא לכיוון ההפוך. כשאטומים יוצאים מחור קטן, המהירים מגיעים אליו לעיתים קרובות יותר. המהירות הנפוצה ביותר באלומה היא $\\sqrt{3k_BT/m}$, שהיא מהירות rms של הגז שבפנים." },
      ],
    },
    {
      title: { en: "Where it is used", he: "היכן משתמשים בה" },
      blocks: [
        { en: "Formulas about gases become short when speeds are counted in units of $v_{\\text{mp}}$. The share of molecules above $2v_{\\text{mp}}$ is 4.6%, and above $3v_{\\text{mp}}$ it is 0.044%, for any gas at any temperature.", he: "נוסחאות על גזים מתקצרות כשסופרים מהירויות ביחידות של $v_{\\text{mp}}$. חלקן של המולקולות שמעל $2v_{\\text{mp}}$ הוא 4.6%, ומעל $3v_{\\text{mp}}$ הוא 0.044%, בכל גז ובכל טמפרטורה." },
        { en: "Nuclear physics uses it as a standard. In a reactor the neutrons are slowed until they share the temperature of the material around them, and then they behave as a thin gas. At 293.6 K their most probable speed is 2200 m/s, with an energy of 0.0253 eV. Tables quote how strongly a nucleus captures neutrons at just this speed.", he: "בפיזיקה גרעינית היא משמשת תקן. בכור גרעיני מאטים את הנייטרונים עד שהטמפרטורה שלהם שווה לזו של החומר שסביבם, ואז הם מתנהגים כמו גז דליל. ב־⁦293.6 K⁩ המהירות הסבירה ביותר שלהם היא ⁦2200 m/s⁩, והאנרגיה ⁦0.0253 eV⁩. טבלאות מציינות באיזו עוצמה גרעין לוכד נייטרונים בדיוק במהירות הזאת." },
      ],
    },
  ],
  formulas: [
    { tex: "v_{\\text{mp}} = \\sqrt{\\frac{2k_BT}{m}} = \\sqrt{\\frac{2RT}{M}}", text: { en: "T in kelvin; m is the mass of one molecule and M that of a mole, in kilograms.", he: "‏T בקלווין; m היא המסה של מולקולה אחת ו־M המסה של מול, בקילוגרמים." }, topic: SPEEDS },
    { tex: "\\frac{df}{dv} = 0 \\;\\Rightarrow\\; \\frac{2}{v} = \\frac{mv}{k_BT}", text: { en: "At the peak the curve is flat. The gain in room, 2/v, equals the loss in crowding, mv/k_BT.", he: "בשיא העקומה אופקית. הרווח במקום, ⁦2/v⁩, שווה להפסד בצפיפות, ⁦mv/k_BT⁩." }, topic: SPEEDS },
    { tex: "\\langle v\\rangle = 1.128\\,v_{\\text{mp}}, \\qquad v_{\\text{rms}} = 1.225\\,v_{\\text{mp}}", text: { en: "The two averages, for every gas at every temperature. The numbers are 2/√π and √(3/2).", he: "שני הממוצעים, בכל גז ובכל טמפרטורה. המספרים הם ⁦2/√π⁩ ו־⁦√(3/2)⁩." }, topic: SPEEDS },
    { tex: "\\tfrac12 m v_{\\text{mp}}^2 = k_BT", text: { en: "The energy of a molecule at the most probable speed. The mean energy is one and a half times this.", he: "האנרגיה של מולקולה במהירות הסבירה ביותר. האנרגיה הממוצעת גדולה ממנה פי אחד וחצי." }, topic: SPEEDS },
  ],
  table: {
    title: { en: "Three speeds, side by side", he: "שלוש מהירויות, זו לצד זו" },
    intro: { en: "Calculated, in metres per second, at 300 K. The last row is for 293.6 K, the usual reference for neutrons.", he: "מחושבות, במטרים לשנייה, ב־⁦300 K⁩. השורה האחרונה היא ל־⁦293.6 K⁩, טמפרטורת הייחוס המקובלת לנייטרונים." },
    header: [
      { en: "Gas", he: "גז" },
      { en: "Most probable", he: "הסבירה ביותר" },
      { en: "Mean", he: "ממוצעת" },
      { en: "rms", he: "rms" },
    ],
    rows: [
      [{ en: "Hydrogen, H₂", he: "מימן, ⁦H₂⁩" }, "1573", "1775", "1927"],
      [{ en: "Helium, He", he: "הליום, ⁦He⁩" }, "1116", "1260", "1367"],
      [{ en: "Water vapour, H₂O", he: "אדי מים, ⁦H₂O⁩" }, "526", "594", "644"],
      [{ en: "Neon, Ne", he: "ניאון, ⁦Ne⁩" }, "497", "561", "609"],
      [{ en: "Nitrogen, N₂", he: "חנקן, ⁦N₂⁩" }, "422", "476", "517"],
      [{ en: "Oxygen, O₂", he: "חמצן, ⁦O₂⁩" }, "395", "446", "484"],
      [{ en: "Argon, Ar", he: "ארגון, ⁦Ar⁩" }, "353", "399", "433"],
      [{ en: "Carbon dioxide, CO₂", he: "פחמן דו־חמצני, ⁦CO₂⁩" }, "337", "380", "412"],
      [{ en: "Xenon, Xe", he: "קסנון, ⁦Xe⁩" }, "195", "220", "239"],
      [{ en: "Slow neutrons", he: "נייטרונים איטיים" }, "2200", "2482", "2695"],
    ],
  },
  timeline: [
    { year: "1857", title: { en: "One speed stands for all", he: "מהירות אחת מייצגת את כולן" }, text: { en: "[[person:rudolf-clausius|Clausius]] works with a single average speed and remarks that the real ones must be of the greatest possible variety.", he: "[[person:rudolf-clausius|קלאוזיוס]] עובד עם מהירות ממוצעת אחת, ומעיר שהמהירויות האמיתיות חייבות להיות מגוונות ככל האפשר." } },
    { year: "1860", title: { en: "The peak appears", he: "השיא מופיע" }, text: { en: "[[person:james-clerk-maxwell|Maxwell]] prints the law of that variety. The constant α in his formula, a speed, is what we now call the most probable speed. He uses it to write the mean, $2\\alpha/\\sqrt\\pi$, and the mean square, $\\tfrac32\\alpha^2$.", he: "[[person:james-clerk-maxwell|מקסוול]] מדפיס את החוק של המגוון הזה. הקבוע ⁦α⁩ בנוסחה שלו, שהוא מהירות, הוא מה שאנחנו קוראים לו היום המהירות הסבירה ביותר. בעזרתו הוא כותב את הממוצע, $2\\alpha/\\sqrt\\pi$, ואת ממוצע הריבועים, $\\tfrac32\\alpha^2$." } },
    { year: "1920", title: { en: "A beam is not a gas", he: "אלומה אינה גז" }, text: { en: "[[person:otto-stern|Otto Stern]] times silver atoms in a beam. [[person:albert-einstein|Einstein]] explains at a seminar in Berlin that the speeds in a beam are shifted upwards, so its peak lies higher than in the gas.", he: "[[person:otto-stern|אוטו שטרן]] מודד את זמן המעוף של אטומי כסף באלומה. [[person:albert-einstein|איינשטיין]] מסביר בסמינר בברלין שהמהירויות באלומה מוסטות כלפי מעלה, ולכן השיא שלה גבוה מזה שבגז." } },
    { year: "1946", title: { en: "Speeds sorted out by wheels", he: "גלגלים ממיינים מהירויות" }, text: { en: "In his Nobel lecture Stern describes two turning toothed wheels that let only one narrow range of speeds through. With them he could see how many atoms there are at each speed, peak and all.", he: "בהרצאת הנובל שלו מתאר שטרן שני גלגלי שיניים מסתובבים, שנותנים רק לתחום צר אחד של מהירויות לעבור. בעזרתם יכול היה לראות כמה אטומים יש בכל מהירות, כולל השיא." } },
  ],
  questions: [
    { question: { en: "Why is the most probable speed lower than the average speed?", he: "למה המהירות הסבירה ביותר נמוכה מהמהירות הממוצעת?" }, answer: { en: "Because the curve of speeds has a long tail on the fast side and none on the slow side, where it ends at zero. A few very fast molecules raise the average and leave the peak where it is.", he: "כי לעקומת המהירויות יש זנב ארוך בצד המהיר ואין לה זנב בצד האיטי, שם היא נגמרת באפס. מעט מולקולות מהירות מאוד מעלות את הממוצע ומשאירות את השיא במקומו." } },
    { question: { en: "How do you find the most probable speed?", he: "איך מוצאים את המהירות הסבירה ביותר?" }, answer: { en: "Use $\\sqrt{2k_BT/m}$. For argon at 300 K, $m = 6.63\\times10^{-26}$ kg, so $\\sqrt{2\\times1.38\\times10^{-23}\\times300/6.63\\times10^{-26}} = 353$ m/s. To derive it, set the slope of the distribution to zero.", he: "השתמשו ב־$\\sqrt{2k_BT/m}$. בארגון ב־⁦300 K⁩, $m = 6.63\\times10^{-26}$ ⁦kg⁩, ולכן $\\sqrt{2\\times1.38\\times10^{-23}\\times300/6.63\\times10^{-26}} = 353$ ⁦m/s⁩. כדי לפתח אותה, השוו את שיפוע ההתפלגות לאפס." } },
    { question: { en: "Do most molecules move at the most probable speed?", he: "האם רוב המולקולות נעות במהירות הסבירה ביותר?" }, answer: { en: "No. No molecule has exactly that speed, and only about one in six is within 10% of it. It is the speed near which they are packed most closely.", he: "לא. לאף מולקולה אין בדיוק המהירות הזאת, ורק בערך אחת משש נמצאת במרחק של עד 10% ממנה. זו המהירות שלידה הן צפופות יותר מכול." } },
    { question: { en: "What happens to it when a gas is heated?", he: "מה קורה לה כשמחממים גז?" }, answer: { en: "It grows as the square root of the temperature in kelvin. Four times the temperature gives twice the most probable speed. The peak also gets lower and wider.", he: "היא גדלה כמו השורש הריבועי של הטמפרטורה בקלווין. טמפרטורה גבוהה פי ארבעה נותנת מהירות סבירה ביותר גבוהה פי שניים. השיא גם נעשה נמוך יותר ורחב יותר." } },
  ],
  related: ["maxwell-boltzmann-distribution", "rms-speed", "boltzmann-factor", "kinetic-theory", "temperature"],
  links: [
    { url: "https://sites.pitt.edu/~jdnorton/teaching/2559_Therm_Stat_Mech/docs/Maxwell_1860.pdf", label: { en: "Maxwell, Illustrations of the Dynamical Theory of Gases, 1860", he: "מקסוול, הדגמות של התאוריה הדינמית של הגזים (1860), באנגלית" }, publisher: "University of Pittsburgh" },
    { url: "https://web.lemoyne.edu/GIUNTA/CLAUSIUS57.html", label: { en: "Clausius, The Nature of the Motion Which We Call Heat, 1857, in English", he: "קלאוזיוס, על סוג התנועה שאנו קוראים לו חום (1857), באנגלית" }, publisher: "Le Moyne College" },
    { url: "https://library.oapen.org/bitstream/20.500.12657/50021/1/978-3-030-63963-1.pdf", label: { en: "Gruppe and others, Reproduction of Otto Stern's atomic beam experiment, chapter 9", he: "גרופה ואחרים, שחזור ניסוי האלומה האטומית של אוטו שטרן, פרק 9, באנגלית" }, publisher: "Springer, 2021" },
    { url: "https://www.nobelprize.org/uploads/2018/06/stern-lecture.pdf", label: { en: "Stern, The method of molecular rays, Nobel lecture", he: "שטרן, שיטת הקרניים המולקולריות, הרצאת הנובל, באנגלית" }, publisher: "Nobel Foundation" },
    { url: "https://www.euronuclear.org/glossary/neutrons-thermal/", label: { en: "Thermal neutrons: 2200 m/s at 293.6 K", he: "נייטרונים תרמיים: ⁦2200 m/s⁩ ב־⁦293.6 K⁩, באנגלית" }, publisher: "European Nuclear Society" },
  ],
};
