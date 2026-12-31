import type { TermArticle } from "./types";

export const spin: TermArticle = {
  seo: {
    title: { en: "What Is Spin in Physics? Meaning, Spin ½ and Examples", he: "מהו ספין בפיזיקה? משמעות, ספין ½ ודוגמאות" },
    description: { en: "Spin is angular momentum that a particle has by nature, without turning. What spin ½ means, how it was found, and what it does in atoms and magnets.", he: "ספין הוא תנע זוויתי שיש לחלקיק מטבעו, בלי שהוא מסתובב. מה פירושו של ספין ½, איך גילו אותו, ומה הוא עושה באטומים ובמגנטים." },
  },
  definition: [
    { en: "Spin is an [[term:angular-momentum|angular momentum]] that a particle has by its nature, as it has a mass and a charge. An electron has it even when it stands still. It never speeds up or runs down, and every electron has exactly the same amount.", he: "ספין הוא [[term:angular-momentum|תנע זוויתי]] שיש לחלקיק מטבעו, כמו שיש לו מסה ומטען. לאלקטרון יש ספין גם כשהוא עומד במקום. הספין אף פעם לא מתגבר ולא נחלש, ולכל האלקטרונים יש בדיוק אותה כמות." },
    { en: "The name suggests a small turning ball, but nothing is known to turn. If the electron were a charged ball as small as experiments allow, its surface would have to move faster than light. The angular momentum is real all the same. Reverse the magnetism of an iron rod that hangs on a thread, and the rod begins to rotate, because the spins inside have changed direction.", he: "השם מעלה על הדעת כדור קטן שמסתובב, אבל לא ידוע על שום דבר שמסתובב. אילו היה האלקטרון כדור טעון, קטן כמו שהניסויים מחייבים, פני השטח שלו היו צריכים לנוע מהר יותר מהאור. ובכל זאת התנע הזוויתי אמיתי. הפכו את המגנטיות של מוט ברזל שתלוי על חוט, והמוט מתחיל להסתובב, כי הספינים שבתוכו שינו כיוון." },
    { en: "The strangest property is what a measurement gives. A spinning top can be tilted at any angle. The spin of an electron, measured along any direction you choose, comes out in only two ways: fully along it or fully against it. One says *up* and *down*.", he: "התכונה המוזרה ביותר היא מה שמקבלים במדידה. סביבון אפשר להטות בכל זווית. הספין של אלקטרון, כשמודדים אותו לאורך כיוון כלשהו שבחרתם, יוצא רק בשתי דרכים: כולו בכיוון הזה או כולו נגדו. אומרים *למעלה* ו*למטה*." },
    {
      scene: "SilverBeamScene",
      caption: { en: "A beam of silver atoms splits in two between the poles of a magnet. Each atom is a small magnet because of the spin of one electron. Little magnets pointing in all directions would leave one broad trace on the plate. Real atoms leave two, with almost nothing between them. Switch between the two cases and compare.", he: "אלומה של אטומי כסף מתפצלת לשתיים בין הקטבים של מגנט. כל אטום הוא מגנט קטן בזכות הספין של אלקטרון אחד. מגנטים קטנים שפונים לכל הכיוונים היו משאירים על הלוח פס רחב אחד. אטומים אמיתיים משאירים שניים, וכמעט שום דבר ביניהם. עברו בין שני המקרים והשוו." },
    },
    { en: "[[person:otto-stern|Otto Stern]] and Walther Gerlach made this experiment in Frankfurt in 1922, three years before anyone had thought of spin.", he: "[[person:otto-stern|אוטו שטרן]] ווולטר גרלך עשו את הניסוי הזה בפרנקפורט ב־1922, שלוש שנים לפני שמישהו חשב על ספין." },
  ],
  sections: [
    {
      title: { en: "What spin one half means", he: "מה פירושו של ספין חצי" },
      blocks: [
        { en: "Angular momentum in quantum physics comes in steps of $\\hbar$, the [[term:planck-constant|Planck constant]] divided by $2\\pi$. The spin of an electron along any direction is $+\\hbar/2$ or $-\\hbar/2$. The largest value is half a step, hence the name *spin one half*.", he: "בפיזיקה הקוונטית תנע זוויתי בא בצעדים של $\\hbar$, שהוא [[term:planck-constant|קבוע פלאנק]] חלקי $2\\pi$. הספין של אלקטרון לאורך כל כיוון הוא $+\\hbar/2$ או $-\\hbar/2$. הערך הגדול ביותר הוא חצי צעד, ומכאן השם *ספין חצי*." },
        { en: "A particle of spin $s$ gives $2s+1$ different results, spaced one step apart. For $s = \\tfrac12$ that makes two, and for $s = 1$ three. The number $s$ is a [[term:quantum-number|quantum number]]. It can be 0, ½, 1, 1½ and so on, and it never changes for a given kind of particle.", he: "חלקיק בעל ספין $s$ נותן $2s+1$ תוצאות שונות, במרווחים של צעד אחד. ל־$s = \\tfrac12$ אלה שתיים, ול־$s = 1$ שלוש. המספר $s$ הוא [[term:quantum-number|מספר קוונטי]]. הוא יכול להיות 0, ½, 1, 1½ וכן הלאה, והוא לא משתנה אף פעם לסוג נתון של חלקיק." },
        { en: "The result up does not mean that the spin points exactly up. The whole angular momentum is $\\hbar\\sqrt{s(s+1)}$, which is $0.87\\,\\hbar$ for an electron. The part along the chosen direction is only $0.5\\,\\hbar$. The rest lies across it, and its direction is undecided.", he: "התוצאה למעלה לא אומרת שהספין פונה בדיוק למעלה. התנע הזוויתי השלם הוא $\\hbar\\sqrt{s(s+1)}$, כלומר $0.87\\,\\hbar$ לאלקטרון. החלק שלאורך הכיוון שנבחר הוא רק $0.5\\,\\hbar$. השאר ניצב לכיוון הזה, והכיוון שלו לא מוכרע." },
      ],
    },
    {
      title: { en: "Asking twice", he: "לשאול פעמיים" },
      blocks: [
        { en: "Take the atoms that came out up, and send them through a second magnet. If it stands like the first, all of them come out up again. The answer is repeatable. Now turn the second magnet by an angle $\\theta$. Each atom still gives a full up or a full down, now along the new direction. Only the shares change: $\\cos^2(\\theta/2)$ of them come out up.", he: "קחו את האטומים שיצאו למעלה, ושלחו אותם דרך מגנט שני. אם הוא עומד כמו הראשון, כולם יוצאים שוב למעלה. התשובה חוזרת על עצמה. עכשיו סובבו את המגנט השני בזווית $\\theta$. כל אטום עדיין נותן למעלה שלם או למטה שלם, והפעם לאורך הכיוון החדש. רק החלקים משתנים: $\\cos^2(\\theta/2)$ מהאטומים יוצאים למעלה." },
        {
          scene: "TurnedMagnetScene",
          caption: { en: "One hundred atoms, already found up, pass a magnet that is turned. Every arrow lies along the new magnet, one way or the other, and never between. The angle decides only how many of each there are. The curve gives the chance, and the dot shows this group of atoms.", he: "מאה אטומים, שכבר נמצאו למעלה, עוברים במגנט מסובב. כל חץ מונח לאורך המגנט החדש, לכיוון אחד או לאחר, ואף פעם לא באמצע. הזווית קובעת רק כמה יהיו מכל סוג. העקומה נותנת את ההסתברות, והנקודה מראה את קבוצת האטומים הזאת." },
        },
        { en: "At 90° it is an even chance. Nothing about the atom tells in advance which way it will go. The second magnet also erases the first answer: atoms that have passed a magnet at 90° come out of a third one, placed like the first, half up and half down.", he: "ב־90° ההסתברויות שוות. שום דבר באטום לא מגלה מראש לאן הוא ילך. המגנט השני גם מוחק את התשובה הראשונה: אטומים שעברו במגנט של 90° יוצאים ממגנט שלישי, שמוצב כמו הראשון, חצי למעלה וחצי למטה." },
        { en: "On average nature hides the oddity. The mean of many results is $\\tfrac{\\hbar}{2}\\cos\\theta$, exactly what an ordinary tilted arrow would show. In a large object, with countless spins, one sees only the mean.", he: "בממוצע הטבע מסתיר את המוזרות. הממוצע של תוצאות רבות הוא $\\tfrac{\\hbar}{2}\\cos\\theta$, בדיוק מה שהיה מראה חץ רגיל ומוטה. בגוף גדול, עם אינספור ספינים, רואים רק את הממוצע." },
      ],
    },
    {
      title: { en: "Two families of particles", he: "שתי משפחות של חלקיקים" },
      blocks: [
        { en: "Spin sorts all particles into two families. Those with a half, such as electrons, protons and neutrons, are called *fermions*. Two of them can never be in the same state. That is the exclusion principle of Wolfgang Pauli. It keeps the electrons of an atom from all dropping into the lowest level, and so gives atoms their size and the elements their variety.", he: "הספין ממיין את כל החלקיקים לשתי משפחות. אלה שיש להם חצי, כמו אלקטרונים, פרוטונים ונייטרונים, נקראים *פרמיונים*. שניים מהם לא יכולים להיות אף פעם באותו מצב. זהו עקרון האיסור של וולפגנג פאולי. הוא מונע מכל האלקטרונים של אטום ליפול לרמה הנמוכה ביותר, וכך נותן לאטומים את גודלם וליסודות את המגוון שלהם." },
        { en: "Particles with a whole number, such as the [[term:photon|photon]], are *bosons*. Any number of them may share one state. A laser beam is made of photons that do, and so are the atoms of a [[term:bose-einstein-condensate|Bose–Einstein condensate]].", he: "חלקיקים שהמספר שלהם שלם, כמו ה[[term:photon|פוטון]], הם *בוזונים*. כל מספר מהם יכול לחלוק מצב אחד. אלומת לייזר עשויה מפוטונים כאלה, וכך גם האטומים של [[term:bose-einstein-condensate|עיבוי בוז–איינשטיין]]." },
        { en: "For something composed of parts the total counts. Helium-4 has six particles of spin one half, which add up to a whole number, and it is a boson. Helium-3 has five and is a fermion. The page on [[/thermodynamics/bose-and-fermi-statistics|Bose and Fermi statistics]] shows what follows for heat, metals and stars.", he: "בדבר שמורכב מחלקים, הסכום קובע. בהליום־4 יש שישה חלקיקים בעלי ספין חצי, שמסתכמים למספר שלם, ולכן הוא בוזון. בהליום־3 יש חמישה, והוא פרמיון. העמוד על [[/thermodynamics/bose-and-fermi-statistics|סטטיסטיקת בוז ופרמי]] מראה מה נובע מזה לגבי חום, מתכות וכוכבים." },
      ],
    },
    {
      title: { en: "Spin and magnets", he: "ספין ומגנטים" },
      blocks: [
        { en: "A charged particle with spin is a small magnet. The [[term:magnetic-moment|magnetic moment]] of the electron is one Bohr magneton, $9.27\\times10^{-24}$ J/T, larger by 0.1% than the simple theory of its spin gives. That small excess is the [[term:anomalous-magnetic-moment|anomalous magnetic moment]].", he: "חלקיק טעון בעל ספין הוא מגנט קטן. [[term:magnetic-moment|המומנט המגנטי]] של האלקטרון הוא מגנטון בור אחד, ⁦$9.27\\times10^{-24}$ J/T⁩, ועוד 0.1% מעבר למה שנותנת התאוריה הפשוטה של הספין שלו. התוספת הקטנה הזאת היא [[term:anomalous-magnetic-moment|המומנט המגנטי האנומלי]]." },
        { en: "In most materials electrons sit in pairs with opposite spins, and their magnetism cancels. Where some are left unpaired, a field can line them up, and the material is a [[term:paramagnetism|paramagnet]]. In a [[term:ferromagnet|ferromagnet]] such as iron they line one another up. The nuclei of hydrogen have a spin too, with a magnet more than 600 times weaker. Medical scanners make their pictures from it.", he: "ברוב החומרים האלקטרונים נמצאים בזוגות בעלי ספינים מנוגדים, והמגנטיות שלהם מתקזזת. במקום שנשארים בו אלקטרונים בלי בן זוג, שדה יכול לסדר אותם, והחומר הוא [[term:paramagnetism|פאראמגנט]]. ב[[term:ferromagnet|פרומגנט]] כמו ברזל הם מסדרים זה את זה. גם לגרעיני מימן יש ספין, עם מגנט חלש פי 600 ויותר. סורקים רפואיים יוצרים ממנו את התמונות שלהם." },
        { en: "In thermal physics the word often means something simpler: a variable on a grid that is either $+1$ or $-1$. The [[term:ising-model|Ising model]] is made of such spins. They keep one feature of the real thing, the two values, and drop the rest. The page on [[/thermodynamics/the-ising-model|the Ising model]] shows how far that is enough.", he: "בפיזיקה של החום המילה מציינת לעיתים קרובות משהו פשוט יותר: משתנה על סריג, שהוא $+1$ או $-1$. [[term:ising-model|מודל איזינג]] עשוי מספינים כאלה. הם שומרים תכונה אחת של הדבר האמיתי, שני הערכים, ומוותרים על השאר. העמוד על [[/thermodynamics/the-ising-model|מודל איזינג]] מראה עד כמה זה מספיק." },
      ],
    },
    {
      title: { en: "How it was found", he: "איך גילו אותו" },
      blocks: [
        { en: "Stern and Gerlach believed that they were testing Niels Bohr's model of the atom, in which the path of an electron could tilt in only two ways. They saw two traces, 0.2 mm apart, and Gerlach sent Bohr a postcard with a photograph and his congratulations. The agreement was a coincidence. In a silver atom the motion of the electrons round the nucleus adds up to nothing. What split the beam was spin.", he: "שטרן וגרלך האמינו שהם בוחנים את מודל האטום של נילס בור, שבו המסלול של אלקטרון יכול לנטות רק בשתי דרכים. הם ראו שני פסים במרחק ⁦0.2 mm⁩ זה מזה, וגרלך שלח לבור גלויה עם תצלום ועם ברכותיו. ההתאמה הייתה מקרית. באטום כסף, התנועה של האלקטרונים סביב הגרעין מסתכמת לאפס. מה שפיצל את האלומה היה הספין." },
        { en: "In 1925 two young physicists in Leiden, George Uhlenbeck and Samuel Goudsmit, proposed that the electron turns about itself, in order to explain fine details of the light of atoms. As Goudsmit told it later, their teacher Paul Ehrenfest said that the idea was nice though it might be wrong, but that they had no reputation yet and so nothing to lose. Three years later [[person:paul-dirac|Paul Dirac]] found an equation for the electron that obeys both quantum physics and relativity. Spin one half came out of it unasked.", he: "ב־1925 הציעו שני פיזיקאים צעירים בליידן, ג׳ורג׳ אוהלנבק וסמואל גאודסמיט, שהאלקטרון מסתובב סביב עצמו, כדי להסביר פרטים עדינים באור של אטומים. לפי מה שסיפר גאודסמיט אחר כך, המורה שלהם פאול ארנפסט אמר שהרעיון יפה, אף שאולי הוא שגוי, אבל שעדיין אין להם שם, ולכן אין להם מה להפסיד. שלוש שנים אחר כך מצא [[person:paul-dirac|פול דיראק]] משוואה לאלקטרון שמצייתת גם לפיזיקה הקוונטית וגם ליחסות. ספין חצי יצא ממנה בלי שאיש ביקש." },
      ],
    },
  ],
  formulas: [
    {
      tex: "S_z = m_s\\hbar,\\quad m_s = -s,\\,-s+1,\\,\\dots,\\,s",
      text: { en: "The values that a measurement along any axis can give. For an electron, s = ½ and there are two.", he: "הערכים שמדידה לאורך ציר כלשהו יכולה לתת. לאלקטרון ⁦s = ½⁩, ויש שניים." },
    },
    {
      tex: "|\\vec S| = \\hbar\\sqrt{s(s+1)}",
      text: { en: "The size of the whole spin. It is larger than any single result.", he: "הגודל של הספין השלם. הוא גדול מכל תוצאה בודדת." },
    },
    {
      tex: "P(\\uparrow) = \\cos^2\\frac{\\theta}{2}",
      text: { en: "The chance that a spin one half, found up along one axis, is found up along an axis turned by θ.", he: "ההסתברות שספין חצי, שנמצא למעלה לאורך ציר אחד, יימצא למעלה לאורך ציר שמסובב בזווית θ." },
    },
    {
      tex: "\\mu_B = \\frac{e\\hbar}{2m_e} = 9.274\\times10^{-24}\\ \\text{J/T}",
      text: { en: "The Bohr magneton, very nearly the magnetic moment of an electron along any axis.", he: "מגנטון בור, קרוב מאוד למומנט המגנטי של אלקטרון לאורך כל ציר." },
      topic: { branchSlug: "electromagnetism", topicSlug: "magnetic-dipoles" },
    },
  ],
  table: {
    title: { en: "The spin of some particles", he: "הספין של כמה חלקיקים" },
    intro: { en: "The number of results is what a measurement along one axis can give. A photon has no state at rest, and for it only the results along and against its motion occur.", he: "מספר התוצאות הוא מה שמדידה לאורך ציר אחד יכולה לתת. לפוטון אין מצב מנוחה, ואצלו מופיעות רק התוצאות שבכיוון התנועה ונגדו." },
    header: [{ en: "Particle", he: "חלקיק" }, { en: "Spin s", he: "ספין s" }, { en: "Family", he: "משפחה" }, { en: "Results along an axis", he: "תוצאות לאורך ציר" }],
    rows: [
      [{ en: "Higgs particle", he: "חלקיק היגס" }, { en: "0", he: "0" }, { en: "boson", he: "בוזון" }, { en: "1", he: "1" }],
      [{ en: "Electron", he: "אלקטרון" }, { en: "½", he: "½" }, { en: "fermion", he: "פרמיון" }, { en: "2", he: "2" }],
      [{ en: "Proton", he: "פרוטון" }, { en: "½", he: "½" }, { en: "fermion", he: "פרמיון" }, { en: "2", he: "2" }],
      [{ en: "Neutron", he: "נייטרון" }, { en: "½", he: "½" }, { en: "fermion", he: "פרמיון" }, { en: "2", he: "2" }],
      [{ en: "Neutrino", he: "נייטרינו" }, { en: "½", he: "½" }, { en: "fermion", he: "פרמיון" }, { en: "2", he: "2" }],
      [{ en: "Photon", he: "פוטון" }, { en: "1", he: "1" }, { en: "boson", he: "בוזון" }, { en: "2", he: "2" }],
      [{ en: "W and Z particles", he: "חלקיקי W ו־Z" }, { en: "1", he: "1" }, { en: "boson", he: "בוזון" }, { en: "3", he: "3" }],
      [{ en: "Helium-4 atom", he: "אטום הליום־4" }, { en: "0", he: "0" }, { en: "boson", he: "בוזון" }, { en: "1", he: "1" }],
      [{ en: "Helium-3 atom", he: "אטום הליום־3" }, { en: "½", he: "½" }, { en: "fermion", he: "פרמיון" }, { en: "2", he: "2" }],
    ],
  },
  timeline: [
    { year: "1915", title: { en: "A rod that turns", he: "מוט שמסתובב" }, text: { en: "[[person:albert-einstein|Albert Einstein]] and Wander de Haas make an iron rod rotate by reversing its magnetism.", he: "[[person:albert-einstein|אלברט איינשטיין]] וונדר דה האז גורמים למוט ברזל להסתובב כשהם הופכים את המגנטיות שלו." } },
    { year: "1922", title: { en: "Two traces of silver", he: "שני פסים של כסף" }, text: { en: "[[person:otto-stern|Otto Stern]] and Walther Gerlach split a beam of silver atoms in a magnet.", he: "[[person:otto-stern|אוטו שטרן]] ווולטר גרלך מפצלים אלומה של אטומי כסף במגנט." } },
    { year: "1925", title: { en: "Pauli's rule", he: "הכלל של פאולי" }, text: { en: "Wolfgang Pauli states that no two electrons of an atom share a state. He needs a fourth quantum number with two values.", he: "וולפגנג פאולי קובע ששני אלקטרונים באטום לא יכולים לחלוק מצב. הוא זקוק למספר קוונטי רביעי, בעל שני ערכים." } },
    { year: "1925", title: { en: "The spinning electron", he: "האלקטרון המסתובב" }, text: { en: "George Uhlenbeck and Samuel Goudsmit identify that number with an angular momentum of the electron.", he: "ג׳ורג׳ אוהלנבק וסמואל גאודסמיט מזהים את המספר הזה עם תנע זוויתי של האלקטרון." } },
    { year: "1927", title: { en: "Hydrogen", he: "מימן" }, text: { en: "Thomas Phipps and John Taylor repeat the splitting with hydrogen atoms, where there is only one electron.", he: "תומס פיפס וג׳ון טיילור חוזרים על הפיצול באטומי מימן, שיש בהם רק אלקטרון אחד." } },
    { year: "1928", title: { en: "Dirac's equation", he: "משוואת דיראק" }, text: { en: "[[person:paul-dirac|Paul Dirac]] finds an equation in which the spin of the electron appears by itself.", he: "[[person:paul-dirac|פול דיראק]] מוצא משוואה שבה הספין של האלקטרון מופיע מעצמו." } },
    { year: "1940", title: { en: "Spin and family", he: "ספין ומשפחה" }, text: { en: "Wolfgang Pauli, following Markus Fierz, proves why half spins make fermions and whole spins bosons.", he: "וולפגנג פאולי, בעקבות מרקוס פירץ, מוכיח למה חצאי ספין יוצרים פרמיונים וספינים שלמים בוזונים." } },
  ],
  questions: [
    { question: { en: "Is the electron really spinning?", he: "האם האלקטרון באמת מסתובב?" }, answer: { en: "Not like a ball. It has an angular momentum and a magnetic moment, as a turning charged ball would. But no size and no moving surface have ever been found, and a ball small enough would have to turn faster than light.", he: "לא כמו כדור. יש לו תנע זוויתי ומומנט מגנטי, כמו שהיו לכדור טעון שמסתובב. אבל מעולם לא נמצאו לו גודל או פני שטח נעים, וכדור קטן מספיק היה צריך להסתובב מהר יותר מהאור." } },
    { question: { en: "What does spin ½ mean?", he: "מה פירושו של ספין ½?" }, answer: { en: "That the angular momentum along any direction is half of $\\hbar$, one way or the other. There are two possible results and nothing between.", he: "שהתנע הזוויתי לאורך כל כיוון הוא חצי של $\\hbar$, לכאן או לכאן. יש שתי תוצאות אפשריות ושום דבר ביניהן." } },
    { question: { en: "Can spin be changed?", he: "האם אפשר לשנות את הספין?" }, answer: { en: "Its direction can. A magnetic field, light of the right frequency or a collision can turn an up into a down. The size cannot: an electron always has spin one half.", he: "את הכיוון שלו כן. שדה מגנטי, אור בתדירות המתאימה או התנגשות יכולים להפוך למעלה ללמטה. את הגודל לא: לאלקטרון יש תמיד ספין חצי." } },
    { question: { en: "What is the difference between spin and orbital angular momentum?", he: "מה ההבדל בין ספין לתנע זוויתי מסלולי?" }, answer: { en: "The orbital part belongs to motion through space, such as that of an electron round a nucleus, and can be zero. It takes only whole steps of $\\hbar$. Spin belongs to the particle itself and can be a half.", he: "החלק המסלולי שייך לתנועה במרחב, כמו זו של אלקטרון סביב גרעין, והוא יכול להיות אפס. הוא מקבל רק צעדים שלמים של $\\hbar$. הספין שייך לחלקיק עצמו ויכול להיות חצי." } },
    { question: { en: "Why did silver atoms show the spin of an electron?", he: "למה אטומי כסף הראו את הספין של אלקטרון?" }, answer: { en: "A silver atom has 47 electrons. In 46 of them all spins and motions cancel. The last one has no orbital angular momentum, so its spin alone decides how the atom behaves in the magnet.", he: "באטום כסף יש 47 אלקטרונים. ב־46 מהם כל הספינים והתנועות מתקזזים. לאחרון אין תנע זוויתי מסלולי, ולכן הספין שלו לבדו קובע איך האטום מתנהג במגנט." } },
  ],
  related: ["angular-momentum", "quantum-number", "magnetic-moment", "anomalous-magnetic-moment", "ferromagnet", "ising-model", "fermi-dirac-distribution", "bose-einstein-distribution", "paramagnetism"],
  links: [
    { url: "https://faculty.cst.temple.edu/~tuf43817/PHYS2796/SternGerlachCigar.pdf", label: { en: "B. Friedrich and D. Herschbach, Stern and Gerlach: how a bad cigar helped reorient atomic physics (Physics Today, 2003)", he: "ב׳ פרידריך וד׳ הרשבך, שטרן וגרלך: איך סיגר גרוע עזר לפיזיקה האטומית לשנות כיוון (Physics Today, 2003)" }, publisher: "Temple University" },
    { url: "https://www.lorentz.leidenuniv.nl/history/spin/goudsmit.html", label: { en: "S. A. Goudsmit, The discovery of the electron spin (1971)", he: "ס׳ א׳ גאודסמיט, גילוי הספין של האלקטרון (1971)" }, publisher: "Leiden University" },
    { url: "https://en.wikipedia.org/wiki/Spin_(physics)", label: { en: "Spin (physics)", he: "ספין (פיזיקה)" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Stern%E2%80%93Gerlach_experiment", label: { en: "Stern–Gerlach experiment", he: "ניסוי שטרן–גרלך" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Einstein%E2%80%93de_Haas_effect", label: { en: "Einstein–de Haas effect", he: "אפקט איינשטיין–דה האז" }, publisher: "Wikipedia" },
    { url: "https://physics.nist.gov/cgi-bin/cuu/Value?mub", label: { en: "Bohr magneton, CODATA 2022", he: "מגנטון בור, CODATA 2022" }, publisher: "NIST" },
  ],
};
