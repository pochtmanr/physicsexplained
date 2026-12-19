import type { TermArticle } from "./types";

export const comptonWavelength: TermArticle = {
  seo: {
    title: {
      en: "Compton Wavelength: Value, Formula and Meaning",
      he: "אורך גל קומפטון: ערך, נוסחה ומשמעות",
    },
    description: {
      en: "The Compton wavelength h/mc is 2.426 pm for the electron. What it measures, why it sets the size of the Compton shift, and its values for other particles.",
      he: "אורך גל קומפטון ⁦h/mc⁩ הוא ⁦2.426 pm⁩ לאלקטרון. מה הוא מודד, מדוע הוא קובע את גודל הסטת קומפטון, והערכים שלו לחלקיקים אחרים.",
    },
  },
  definition: [
    {
      en: "The Compton wavelength of a particle of mass $m$ is the length $\\lambda_C = h/(mc)$, built from the [[term:planck-constant|Planck constant]], the mass and the speed of light. For the electron it is $2.42631023867 \\times 10^{-12}$ m, about 2.43 picometres.",
      he: "אורך גל קומפטון של חלקיק בעל מסה $m$ הוא האורך $\\lambda_C = h/(mc)$, הבנוי מ[[term:planck-constant|קבוע פלאנק]], מהמסה וממהירות האור. לאלקטרון הוא $2.42631023867 \\times 10^{-12}$ m, כ־2.43 פיקומטר.",
    },
    {
      en: "It has a simple meaning: a [[term:photon|photon]] whose wavelength equals $\\lambda_C$ carries an energy equal to the particle's [[term:rest-energy|rest energy]] $mc^2$. For the electron that photon is a gamma ray of 511 keV. Heavier particles have shorter Compton wavelengths: the proton's is about 1.32 femtometres, some 1836 times shorter than the electron's.",
      he: "יש לו משמעות פשוטה: [[term:photon|פוטון]] שאורך הגל שלו שווה ל־$\\lambda_C$ נושא אנרגיה השווה ל[[term:rest-energy|אנרגיית המנוחה]] $mc^2$ של החלקיק. לאלקטרון הפוטון הזה הוא קרן גמא של ⁦511 keV⁩. לחלקיקים כבדים יותר אורכי גל קומפטון קצרים יותר: של הפרוטון כ־1.32 פמטומטר, קצר בערך פי 1836 מזה של האלקטרון.",
    },
    {
      en: "The name comes from [[person:arthur-compton|Arthur Compton]], in whose 1923 formula for scattered X-rays $h/(m_e c)$ appears as the size of the wavelength shift.",
      he: "השם בא מ[[person:arthur-compton|ארתור קומפטון]], שבנוסחה שלו מ־1923 לקרני רנטגן מפוזרות $h/(m_e c)$ מופיע כגודל הסטת אורך הגל.",
    },
    {
      scene: "ComptonShiftGraphScene",
      caption: {
        en: "The Compton wavelength is the shift at a right angle. The curve Δλ = λ_C(1 − cos θ) passes through exactly 2.426 pm at 90° and reaches 2λ_C at 180°. Switch the axis to 1 − cos θ and λ_C becomes the slope of a straight line. Computed values.",
        he: "אורך גל קומפטון הוא ההסטה בזווית ישרה. העקומה ⁦Δλ = λ_C(1 − cos θ)⁩ עוברת בדיוק דרך ⁦2.426 pm⁩ ב־⁦90°⁩ ומגיעה ל־⁦2λ_C⁩ ב־⁦180°⁩. העבירו את הציר ל־⁦1 − cos θ⁩ ו־⁦λ_C⁩ הופך לשיפוע של קו ישר. ערכים מחושבים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "The yardstick of the Compton shift", he: "קנה המידה של הסטת קומפטון" },
      blocks: [
        {
          en: "When a photon scatters off a free electron at rest through an angle $\\theta$, its wavelength grows by $\\Delta\\lambda = \\lambda_C (1 - \\cos\\theta)$. The incident wavelength does not appear in that formula. Whatever comes in, the shift is zero straight ahead, one Compton wavelength at 90°, and two, about 4.85 pm, for a photon sent straight back.",
          he: "כשפוטון מתפזר מאלקטרון חופשי במנוחה בזווית $\\theta$, אורך הגל שלו גדל ב־$\\Delta\\lambda = \\lambda_C (1 - \\cos\\theta)$. אורך הגל הנכנס אינו מופיע בנוסחה הזאת. מה שלא ייכנס, ההסטה אפס קדימה ישר, אורך גל קומפטון אחד ב־⁦90°⁩, ושניים, כ־⁦4.85 pm⁩, לפוטון שנשלח ישר לאחור.",
        },
        {
          en: "A fixed shift of a few picometres matters only when the wavelength is comparable. For X-rays of 71.1 pm, the molybdenum line Compton used, 2.43 pm is 3.4% of the wavelength and easy to resolve. For green light at 500 nm it is five parts in a million. That is why the [[term:compton-shift|Compton shift]] was found with X-rays, and why the Compton wavelength is the natural boundary between photons that barely notice an electron and photons that knock it about.",
          he: "הסטה קבועה של כמה פיקומטרים חשובה רק כשאורך הגל דומה לה. לקרני רנטגן של ⁦71.1 pm⁩, קו המוליבדן שקומפטון השתמש בו, ⁦2.43 pm⁩ הם 3.4% מאורך הגל וקל להבחין בהם. לאור ירוק ב־⁦500 nm⁩ זה חמישה חלקים למיליון. לכן [[term:compton-shift|הסטת קומפטון]] התגלתה בקרני רנטגן, ולכן אורך גל קומפטון הוא הגבול הטבעי בין פוטונים שכמעט אינם מרגישים באלקטרון לפוטונים שמטלטלים אותו.",
        },
        {
          scene: "ComptonCollisionScene",
          caption: {
            en: "A photon near the Compton wavelength hands over a large share of energy. Drag the wavelength down towards 5 pm and the electron's arrow grows to rival the photon's. At 71 pm the scattered photon keeps almost all of it.",
            he: "פוטון קרוב לאורך גל קומפטון מוסר חלק גדול מהאנרגיה. גררו את אורך הגל למטה לעבר ⁦5 pm⁩ והחץ של האלקטרון גדל עד שהוא מתחרה בזה של הפוטון. ב־⁦71 pm⁩ הפוטון המפוזר שומר כמעט את כולה.",
          },
        },
        {
          en: "The ratio $\\lambda_C/\\lambda$ is the same as $E/(m_e c^2)$, the photon's energy measured in electron rest energies. When it is small the electron hardly recoils and scattering looks classical. When it is near 1 or above, as for gamma rays, the electron takes a large part of the energy and relativity can no longer be left out.",
          he: "היחס $\\lambda_C/\\lambda$ זהה ל־$E/(m_e c^2)$, אנרגיית הפוטון הנמדדת באנרגיות מנוחה של אלקטרון. כשהוא קטן האלקטרון כמעט אינו נרתע והפיזור נראה קלאסי. כשהוא קרוב ל־1 או מעליו, כמו בקרני גמא, האלקטרון לוקח חלק גדול מהאנרגיה ואי אפשר עוד להשאיר את היחסות בחוץ.",
        },
      ],
    },
    {
      title: { en: "Where quantum mechanics meets relativity", he: "היכן מכניקת הקוונטים פוגשת את היחסות" },
      blocks: [
        {
          en: "Physicists often use the *reduced* Compton wavelength, $\\bar\\lambda_C = \\hbar/(mc) = \\lambda_C/2\\pi$, which for the electron is about 386 femtometres. It marks the smallest region in which a single particle can sensibly be pinned down.",
          he: "פיזיקאים משתמשים לעתים קרובות באורך גל קומפטון *המצומצם*, $\\bar\\lambda_C = \\hbar/(mc) = \\lambda_C/2\\pi$, שלאלקטרון הוא כ־386 פמטומטר. הוא מסמן את האזור הקטן ביותר שבו אפשר באופן סביר לקבע חלקיק יחיד.",
        },
        {
          en: "The reason is the uncertainty in momentum. Squeezing a particle into a region of size $\\Delta x$ gives it momenta of order $\\hbar/\\Delta x$. When $\\Delta x$ falls to $\\hbar/(mc)$ those momenta reach $mc$, and the energies involved reach $mc^2$, enough to create a particle and its antiparticle. Below that size the picture of one particle in one place breaks down and [[term:pair-production|pair production]] has to be taken into account. This is the territory of quantum field theory.",
          he: "הסיבה היא אי־הוודאות בתנע. דחיסת חלקיק לאזור בגודל $\\Delta x$ נותנת לו תנעים מסדר $\\hbar/\\Delta x$. כש־$\\Delta x$ יורד ל־$\\hbar/(mc)$ התנעים האלה מגיעים ל־$mc$, והאנרגיות המעורבות מגיעות ל־$mc^2$, מספיק ליצור חלקיק ואנטי־חלקיק. מתחת לגודל הזה התמונה של חלקיק אחד במקום אחד מתפרקת, ויש להביא בחשבון [[term:pair-production|יצירת זוגות]]. זה התחום של תורת השדות הקוונטית.",
        },
        {
          en: "The Compton wavelength is also not the [[term:wavelength|wavelength]] of the particle's own matter wave. That is the de Broglie wavelength $h/p$, which depends on how fast the particle moves. The two are equal only when the momentum $p$ equals $mc$.",
          he: "אורך גל קומפטון גם אינו [[term:wavelength|אורך הגל]] של גל החומר של החלקיק עצמו. זה אורך הגל של דה ברויי $h/p$, שתלוי במהירות החלקיק. השניים שווים רק כשהתנע $p$ שווה ל־$mc$.",
        },
      ],
    },
    {
      title: { en: "A ladder of atomic lengths", he: "סולם של אורכים אטומיים" },
      blocks: [
        {
          en: "The electron's reduced Compton wavelength sits between two other famous lengths, separated by the fine-structure constant $\\alpha \\approx 1/137$. Divide it by $\\alpha$ and you get the radius of the [[term:bohr-model|Bohr model]] of hydrogen, $a_0 \\approx 52.9$ pm. Multiply it by $\\alpha$ and you get the classical electron radius, about 2.82 fm, the size at which an electron's electric energy would equal its rest energy.",
          he: "אורך גל קומפטון המצומצם של האלקטרון יושב בין שני אורכים מפורסמים אחרים, המופרדים בקבוע המבנה הדק $\\alpha \\approx 1/137$. חלקו אותו ב־$\\alpha$ ותקבלו את הרדיוס של [[term:bohr-model|מודל בור]] למימן, $a_0 \\approx 52.9$ pm. הכפילו אותו ב־$\\alpha$ ותקבלו את רדיוס האלקטרון הקלאסי, כ־⁦2.82 fm⁩, הגודל שבו האנרגיה החשמלית של אלקטרון הייתה שווה לאנרגיית המנוחה שלו.",
        },
        {
          en: "So the three lengths stand in the ratio $1 : \\alpha : \\alpha^2$, from atom to electron. The pattern is a reminder that $\\alpha$, a pure number, measures how weakly light and electrons are coupled.",
          he: "כך שלושת האורכים עומדים ביחס $1 : \\alpha : \\alpha^2$, מהאטום אל האלקטרון. הדפוס מזכיר ש־$\\alpha$, מספר טהור, מודד עד כמה חלש הצימוד בין אור לאלקטרונים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda_C = \\frac{h}{mc}",
      text: {
        en: "The Compton wavelength of a particle of mass m. For the electron it is 2.42631023867 × 10⁻¹² m.",
        he: "אורך גל קומפטון של חלקיק בעל מסה ⁦m⁩. לאלקטרון הוא ⁦2.42631023867 × 10⁻¹² m⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    },
    {
      tex: "\\frac{hc}{\\lambda_C} = mc^2",
      text: {
        en: "A photon whose wavelength is the Compton wavelength carries the particle's rest energy: 511 keV for the electron.",
        he: "פוטון שאורך הגל שלו הוא אורך גל קומפטון נושא את אנרגיית המנוחה של החלקיק: ⁦511 keV⁩ לאלקטרון.",
      },
      topic: { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
    },
    {
      tex: "\\Delta\\lambda = \\lambda_C\\,(1 - \\cos\\theta)",
      text: {
        en: "The Compton shift for a photon scattered off a free electron through angle θ. λ_C is the shift at 90°.",
        he: "הסטת קומפטון לפוטון המתפזר מאלקטרון חופשי בזווית ⁦θ⁩. ⁦λ_C⁩ היא ההסטה ב־⁦90°⁩.",
      },
      topic: { branchSlug: "relativity", topicSlug: "compton-scattering" },
    },
    {
      tex: "a_0 = \\frac{\\bar\\lambda_C}{\\alpha},\\qquad r_e = \\alpha\\,\\bar\\lambda_C,\\qquad \\bar\\lambda_C = \\frac{\\hbar}{m_e c}",
      text: {
        en: "The Bohr radius and the classical electron radius, both one factor of the fine-structure constant away from the reduced Compton wavelength.",
        he: "רדיוס בור ורדיוס האלקטרון הקלאסי, כל אחד במרחק גורם אחד של קבוע המבנה הדק מאורך גל קומפטון המצומצם.",
      },
    },
  ],
  table: {
    title: { en: "Compton wavelengths of particles", he: "אורכי גל קומפטון של חלקיקים" },
    intro: {
      en: "Calculated from CODATA 2018 masses and the exact SI values of h and c. The carbon-12 row uses the mass of the whole atom, 12 u: it is why X-rays scattered off a tightly bound electron, where the atom takes the recoil, look unshifted.",
      he: "מחושבים ממסות CODATA 2018 ומהערכים המדויקים ב־SI של ⁦h⁩ ו־⁦c⁩. שורת הפחמן־12 משתמשת במסה של האטום כולו, ⁦12 u⁩: לכן קרני רנטגן שמתפזרות מאלקטרון קשור היטב, שבו האטום לוקח את הרתיעה, נראות בלתי מוסטות.",
    },
    header: [
      { en: "Particle", he: "חלקיק" },
      { en: "Rest energy", he: "אנרגיית מנוחה" },
      { en: "Compton wavelength h/mc", he: "אורך גל קומפטון ⁦h/mc⁩" },
      { en: "Reduced ħ/mc", he: "מצומצם ⁦ħ/mc⁩" },
    ],
    rows: [
      [{ en: "Electron", he: "אלקטרון" }, "0.511 MeV", "2.426 pm", "386.2 fm"],
      [{ en: "Muon", he: "מיואון" }, "105.7 MeV", "11.73 fm", "1.868 fm"],
      [{ en: "Proton", he: "פרוטון" }, "938.3 MeV", "1.321 fm", "0.2103 fm"],
      [{ en: "Neutron", he: "נייטרון" }, "939.6 MeV", "1.320 fm", "0.2100 fm"],
      [{ en: "Carbon-12 atom", he: "אטום פחמן־12" }, "11 178 MeV", "0.1109 fm", "0.01765 fm"],
    ],
  },
  timeline: [
    {
      year: "1923",
      title: { en: "A length appears in Compton's formula", he: "אורך מופיע בנוסחה של קומפטון" },
      text: {
        en: "[[person:arthur-compton|Compton]]'s paper on X-ray scattering (*Phys. Rev.* 21, 483) predicts a shift of h/(mc) times (1 − cos θ). He gives h/(mc) as 0.0242 ångström, 2.42 pm, and his graphite data agree.",
        he: "המאמר של [[person:arthur-compton|קומפטון]] על פיזור קרני רנטגן (*Phys. Rev.* 21, 483) חוזה הסטה של ⁦h/(mc)⁩ כפול ⁦(1 − cos θ)⁩. הוא נותן את ⁦h/(mc)⁩ כ־⁦0.0242⁩ אנגסטרום, ⁦2.42 pm⁩, ונתוני הגרפיט שלו מתאימים.",
      },
    },
    {
      year: "1923",
      title: { en: "Debye's independent derivation", he: "הגזירה העצמאית של דבאי" },
      text: {
        en: "[[person:peter-debye|Peter Debye]] in Zürich reaches the same formula from the same photon-collision picture, in *Physikalische Zeitschrift* 24, 161.",
        he: "[[person:peter-debye|פטר דבאי]] בציריך מגיע לאותה נוסחה מאותה תמונה של התנגשות פוטון, ב־*Physikalische Zeitschrift* 24, 161.",
      },
    },
    {
      year: "1927",
      title: { en: "Nobel Prize", he: "פרס נובל" },
      text: {
        en: "Compton shares the Nobel Prize in Physics with C. T. R. Wilson, whose cloud chamber made the recoil electrons visible.",
        he: "קומפטון חולק את פרס נובל לפיזיקה עם צ׳ ת׳ ר׳ וילסון, שתא הערפל שלו הפך את אלקטרוני הרתיעה לגלויים.",
      },
    },
    {
      year: "1928–1929",
      title: { en: "Klein and Nishina", he: "קליין ונישינה" },
      text: {
        en: "Oskar Klein and Yoshio Nishina use [[person:paul-dirac|Dirac]]'s relativistic electron theory to compute how often photons scatter at each angle. The Compton wavelength sets where their result departs from the classical Thomson value.",
        he: "אוסקר קליין ויושיו נישינה משתמשים בתורת האלקטרון היחסותית של [[person:paul-dirac|דיראק]] כדי לחשב באיזו תכיפות פוטונים מתפזרים בכל זווית. אורך גל קומפטון קובע היכן התוצאה שלהם סוטה מהערך הקלאסי של תומסון.",
      },
    },
    {
      year: "2019",
      title: { en: "Exact constants", he: "קבועים מדויקים" },
      text: {
        en: "With the SI redefinition h and c become exact, so the electron's Compton wavelength is limited only by its mass. CODATA 2018 gives it to about 3 parts in 10 billion.",
        he: "עם ההגדרה מחדש של ה־SI ‏⁦h⁩ ו־⁦c⁩ הופכים למדויקים, כך שאורך גל קומפטון של האלקטרון מוגבל רק על ידי המסה שלו. CODATA 2018 נותן אותו בדיוק של כ־3 חלקים ל־10 מיליארד.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Compton wavelength of the electron?", he: "מהו אורך גל קומפטון של האלקטרון?" },
      answer: {
        en: "λ_C = h/(m_e c) = 2.42631023867 × 10⁻¹² m, about 2.43 pm. Its reduced form ħ/(m_e c) is about 386 fm.",
        he: "⁦λ_C = h/(m_e c) = 2.42631023867 × 10⁻¹² m⁩, כ־⁦2.43 pm⁩. הצורה המצומצמת שלו ⁦ħ/(m_e c)⁩ היא כ־⁦386 fm⁩.",
      },
    },
    {
      question: { en: "What is the difference between the Compton and de Broglie wavelengths?", he: "מה ההבדל בין אורך גל קומפטון לאורך גל דה ברויי?" },
      answer: {
        en: "The Compton wavelength h/(mc) depends only on the mass and is fixed for each kind of particle. The de Broglie wavelength h/p depends on the particle's momentum and shrinks as it speeds up. They are equal when p = mc.",
        he: "אורך גל קומפטון ⁦h/(mc)⁩ תלוי רק במסה וקבוע לכל סוג חלקיק. אורך גל דה ברויי ⁦h/p⁩ תלוי בתנע של החלקיק ומתקצר ככל שהוא מאיץ. הם שווים כש־⁦p = mc⁩.",
      },
    },
    {
      question: { en: "Is the Compton wavelength the size of the electron?", he: "האם אורך גל קומפטון הוא הגודל של האלקטרון?" },
      answer: {
        en: "No. As far as experiments can tell the electron has no size at all. The Compton wavelength is the scale below which locating it would take enough energy to create new particles.",
        he: "לא. ככל שניסויים יכולים לומר, לאלקטרון אין גודל כלל. אורך גל קומפטון הוא הסקלה שמתחתיה איתור שלו ידרוש מספיק אנרגיה ליצירת חלקיקים חדשים.",
      },
    },
    {
      question: { en: "Why is the Compton shift not seen with visible light?", he: "מדוע הסטת קומפטון אינה נראית באור נראה?" },
      answer: {
        en: "The shift is at most twice the Compton wavelength, under 5 pm, which is a millionth of a visible wavelength. And electrons in matter are bound by more than a visible photon's few electronvolts, so they do not recoil freely.",
        he: "ההסטה היא לכל היותר פעמיים אורך גל קומפטון, פחות מ־⁦5 pm⁩, שהם מיליונית של אורך גל נראה. ואלקטרונים בחומר קשורים ביותר מכמה האלקטרון־וולט של פוטון נראה, ולכן אינם נרתעים בחופשיות.",
      },
    },
  ],
  related: [
    "compton-shift",
    "photon-momentum",
    "photon",
    "planck-constant",
    "rest-energy",
    "pair-production",
    "bohr-model",
    "wavelength",
  ],
  links: [
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?ecomwl",
      label: { en: "CODATA value of the electron Compton wavelength", he: "ערך CODATA של אורך גל קומפטון של האלקטרון" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?ecomwlbar",
      label: { en: "CODATA value of the reduced electron Compton wavelength", he: "ערך CODATA של אורך גל קומפטון המצומצם של האלקטרון" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?pcomwl",
      label: { en: "CODATA value of the proton Compton wavelength", he: "ערך CODATA של אורך גל קומפטון של הפרוטון" },
      publisher: "NIST",
    },
    {
      url: "https://doi.org/10.1103/PhysRev.21.483",
      label: { en: "A. H. Compton, A Quantum Theory of the Scattering of X-rays by Light Elements (1923)", he: "א׳ ה׳ קומפטון, תאוריה קוונטית של פיזור קרני רנטגן על ידי יסודות קלים (1923)" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1927/compton/facts/",
      label: { en: "Arthur H. Compton, Nobel Prize in Physics 1927", he: "ארתור ה׳ קומפטון, פרס נובל לפיזיקה 1927" },
      publisher: "Nobel Prize Outreach",
    },
  ],
};
