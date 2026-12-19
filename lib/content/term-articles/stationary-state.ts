import type { TermArticle } from "./types";

export const stationaryState: TermArticle = {
  seo: {
    title: {
      en: "Stationary State: Why an Atom Does Not Radiate",
      he: "מצב עומד: מדוע אטום אינו קורן",
    },
    description: {
      en: "What a stationary state is, why an atom in one gives out no light, how Bohr's postulate became a theorem, and how long excited states really last.",
      he: "מהו מצב עומד, מדוע אטום שנמצא בו אינו פולט אור, איך ההנחה של בור הפכה למשפט, וכמה זמן מצבים מעוררים באמת נמשכים.",
    },
  },
  definition: [
    {
      en: "A stationary state is a state of an atom, or any quantum system, with one definite energy, in which nothing you can measure changes in time. An atom in a stationary state gives out no light; it radiates only when it passes from one stationary state to another.",
      he: "מצב עומד הוא מצב של אטום, או של כל מערכת קוונטית, עם אנרגיה מוגדרת אחת, שבו שום דבר שאפשר למדוד אינו משתנה בזמן. אטום במצב עומד אינו פולט אור; הוא קורן רק כשהוא עובר ממצב עומד אחד לאחר.",
    },
    {
      en: "The photon that leaves carries the difference between the two energies, $h\\nu = E_{\\text{upper}} - E_{\\text{lower}}$. The allowed energies of a bound system are the [[term:energy-level|energy levels]] of the system; for an atom they form a discrete ladder, which is why atoms give out light only at sharp [[term:spectral-line|spectral lines]]. The lowest stationary state is the [[term:ground-state|ground state]] and the rest are [[term:excited-state|excited states]].",
      he: "הפוטון שיוצא נושא את ההפרש בין שתי האנרגיות, $h\\nu = E_{\\text{upper}} - E_{\\text{lower}}$. האנרגיות המותרות של מערכת קשורה הן [[term:energy-level|רמות האנרגיה]] שלה; באטום הן יוצרות סולם בדיד, ולכן אטומים פולטים אור רק ב[[term:spectral-line|קווים ספקטרליים]] חדים. המצב העומד הנמוך ביותר הוא [[term:ground-state|מצב היסוד]] והשאר הם [[term:excited-state|מצבים מעוררים]].",
    },
    {
      scene: "BohrTransitionsScene",
      caption: {
        en: "Stationary states of hydrogen, drawn as Bohr's orbits. On any orbit the electron does not radiate; a photon leaves only in the jump. Pick the two levels and read the photon's energy and wavelength.",
        he: "מצבים עומדים של מימן, מצוירים כמסלולי בור. בשום מסלול האלקטרון אינו קורן; פוטון יוצא רק בקפיצה. בחרו את שתי הרמות וקראו את האנרגיה ואת אורך הגל של הפוטון.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Bohr's postulate", he: "ההנחה של בור" },
      blocks: [
        {
          en: "[[person:niels-bohr|Niels Bohr]] introduced stationary states in 1913, in the first paper of his trilogy on the constitution of atoms. They broke the rules of classical electrodynamics outright. An electron circling a nucleus is accelerating, and by the [[term:larmor-formula|Larmor formula]] it should radiate and spiral inwards in about $10^{-11}$ s. Bohr simply declared that in certain orbits it does not.",
          he: "[[person:niels-bohr|נילס בור]] הציג מצבים עומדים ב־1913, במאמר הראשון של הטרילוגיה שלו על המבנה של אטומים. הם שברו את כללי האלקטרודינמיקה הקלאסית במפורש. אלקטרון שמקיף גרעין מאיץ, ולפי [[term:larmor-formula|נוסחת לרמור]] הוא אמור לקרון ולהסתחרר פנימה בתוך כ־$10^{-11}$ s. בור פשוט הכריז שבמסלולים מסוימים הוא אינו עושה זאת.",
        },
        {
          en: "He offered no mechanism. What he had was success: with the stationary states fixed by one rule, $L = nh/2\\pi$, and light emitted only in jumps between them, his [[term:bohr-model|model]] gave the wavelengths of every hydrogen line and the [[term:rydberg-formula|Rydberg constant]] from the charge and mass of the electron, Planck's constant and the speed of light.",
          he: "הוא לא הציע מנגנון. מה שהיה לו הוא הצלחה: כשהמצבים העומדים נקבעים בכלל אחד, $L = nh/2\\pi$, ואור נפלט רק בקפיצות ביניהם, ה[[term:bohr-model|מודל]] שלו נתן את אורכי הגל של כל קו מימן ואת [[term:rydberg-formula|קבוע רידברג]] מהמטען ומהמסה של האלקטרון, מקבוע פלאנק וממהירות האור.",
        },
        {
          en: "The name is apt. In a stationary state the atom does not change. Light comes from a change, the jump, and the frequency of that light has nothing to do with how fast anything goes round; it is set by the energy drop alone. That was what puzzled [[person:ernest-rutherford|Rutherford]], who wrote to Bohr in March 1913 that the electron seemed to have to know beforehand where it was going to stop.",
          he: "השם הולם. במצב עומד האטום אינו משתנה. אור בא משינוי, הקפיצה, והתדירות של האור הזה אינה קשורה לשום מהירות סיבוב; היא נקבעת רק לפי ירידת האנרגיה. זה מה שהטריד את [[person:ernest-rutherford|רתרפורד]], שכתב לבור במרץ 1913 שנראה כאילו האלקטרון צריך לדעת מראש היכן הוא עומד לעצור.",
        },
      ],
    },
    {
      title: { en: "Seen with electrons", he: "נראה באלקטרונים" },
      blocks: [
        {
          en: "If an atom can hold energy only in fixed amounts, it should also take energy only in fixed amounts, whatever brings it. In 1914 [[person:james-franck|James Franck]] and [[person:gustav-hertz|Gustav Hertz]] in Berlin sent electrons through mercury vapour. Below about 4.9 eV the electrons bounced off the atoms with no loss; above it they lost almost exactly 4.9 eV in a collision, and the vapour gave out ultraviolet light at 253.7 nm, the wavelength that $hc/4.9\\ \\mathrm{eV}$ predicts.",
          he: "אם אטום יכול להחזיק אנרגיה רק בכמויות קבועות, הוא אמור גם לקבל אנרגיה רק בכמויות קבועות, מה שלא יביא אותה. ב־1914 שלחו [[person:james-franck|ג׳יימס פרנק]] ו[[person:gustav-hertz|גוסטב הרץ]] בברלין אלקטרונים דרך אדי כספית. מתחת לכ־⁦4.9 eV⁩ האלקטרונים ניתזו מהאטומים בלי איבוד; מעליו הם איבדו כמעט בדיוק ⁦4.9 eV⁩ בהתנגשות, והאדים פלטו אור על־סגול ב־⁦253.7 nm⁩, אורך הגל ש־⁦hc/4.9 eV⁩ חוזה.",
        },
        {
          scene: "MercuryLevelsScene",
          caption: {
            en: "The lowest stationary states of mercury, on an energy axis. Raise the electron's energy: nothing can be excited below 4.67 eV, and each level comes within reach only when the electron has at least its energy.",
            he: "המצבים העומדים הנמוכים ביותר של הכספית, על ציר אנרגיה. העלו את האנרגיה של האלקטרון: שום דבר אינו יכול להתעורר מתחת ל־⁦4.67 eV⁩, וכל רמה נכנסת לטווח רק כשלאלקטרון יש לפחות את האנרגיה שלה.",
          },
        },
        {
          en: "Franck and Hertz at first took 4.9 eV for the energy needed to ionise mercury. Bohr argued in 1915 that it was the step to mercury's first radiating excited state, and the reading that won was his. Their current curve, with a dip every 4.9 V or so, is the most direct evidence that atoms have stationary states at all. The details, the offset of the first dip and the slowly widening gaps, are in the [[/quantum/the-franck-hertz-experiment|topic on the Franck–Hertz experiment]].",
          he: "פרנק והרץ חשבו בהתחלה ש־⁦4.9 eV⁩ היא האנרגיה הדרושה ליינון כספית. בור טען ב־1915 שזה הצעד למצב המעורר הקורן הראשון של הכספית, והפרשנות שלו היא שניצחה. עקומת הזרם שלהם, עם צניחה בערך כל ⁦4.9 V⁩, היא הראיה הישירה ביותר לכך שלאטומים יש מצבים עומדים בכלל. הפרטים, ההיסט של הצניחה הראשונה והפערים שמתרחבים לאט, נמצאים ב[[/quantum/the-franck-hertz-experiment|פרק על ניסוי פרנק–הרץ]].",
        },
        {
          scene: "FranckHertzCurveScene",
          caption: {
            en: "Collector current of a mercury tube against accelerating voltage. Each dip is the voltage at which electrons can give up one more 4.9 eV step to the atoms. Change the contact potential and the dips move together; their spacing stays.",
            he: "זרם האספן של שפופרת כספית כפונקציה של מתח ההאצה. כל צניחה היא המתח שבו אלקטרונים יכולים למסור עוד צעד של ⁦4.9 eV⁩ לאטומים. שנו את פוטנציאל המגע והצניחות זזות יחד; המרווח ביניהן נשאר.",
          },
        },
      ],
    },
    {
      title: { en: "From postulate to theorem", he: "מהנחה למשפט" },
      blocks: [
        {
          en: "In wave mechanics, from 1926, Bohr's postulate became something that can be proved. The electron is described by a wavefunction, and its states of definite energy are the solutions of the time-independent Schrödinger equation, $\\hat H\\psi = E\\psi$. Such a state changes in time only by a turning phase, $e^{-iEt/\\hbar}$, that is the same everywhere.",
          he: "במכניקת הגלים, מ־1926, ההנחה של בור הפכה למשהו שאפשר להוכיח. האלקטרון מתואר על ידי פונקציית גל, ומצבי האנרגיה המוגדרת שלו הם הפתרונות של משוואת שרדינגר הבלתי תלויה בזמן, $\\hat H\\psi = E\\psi$. מצב כזה משתנה בזמן רק בפאזה מסתובבת, $e^{-iEt/\\hbar}$, שזהה בכל מקום.",
        },
        {
          en: "Every measurable quantity depends on $|\\psi|^2$ or on products of $\\psi$ with its complex conjugate, and the phase cancels from all of them. The charge cloud of the electron therefore sits still, and a still charge does not radiate. In a superposition of two stationary states the two phases turn at different rates, the cloud sloshes at the frequency $(E_2 - E_1)/h$, and that is exactly the frequency of the light. The classical antenna is back, but only in the transition.",
          he: "כל גודל מדיד תלוי ב־$|\\psi|^2$ או במכפלות של $\\psi$ בצמוד המרוכב שלה, והפאזה מתבטלת מכולם. לכן ענן המטען של האלקטרון נח, ומטען נח אינו קורן. בסופרפוזיציה של שני מצבים עומדים שתי הפאזות מסתובבות בקצבים שונים, הענן מתנדנד בתדירות $(E_2 - E_1)/h$, וזו בדיוק התדירות של האור. האנטנה הקלאסית חוזרת, אבל רק במעבר.",
        },
        {
          en: "The labels of the stationary states are [[term:quantum-number|quantum numbers]]: for hydrogen $n$, $\\ell$, $m_\\ell$ and $m_s$. Bohr's orbits did not survive, but the energies of his stationary states did. Schrödinger's equation gives hydrogen exactly the levels $-13.6\\ \\mathrm{eV}/n^2$ of the 1913 model.",
          he: "התוויות של המצבים העומדים הן [[term:quantum-number|מספרים קוונטיים]]: במימן $n$, $\\ell$, $m_\\ell$ ו־$m_s$. המסלולים של בור לא שרדו, אבל האנרגיות של המצבים העומדים שלו כן. משוואת שרדינגר נותנת למימן בדיוק את הרמות ⁦−13.6 eV/n²⁩ של המודל מ־1913.",
        },
      ],
    },
    {
      title: { en: "How long is stationary?", he: "כמה זמן זה ״עומד״?" },
      blocks: [
        {
          en: "Strictly, only the ground state of an isolated atom lasts for ever. An excited state would be stationary if the atom were alone in the universe; in fact it is coupled to the electromagnetic field, and the field's own quantum fluctuations make it decay. The 2p state of hydrogen lasts on average 1.6 ns before it gives out a Lyman-α photon at 121.6 nm.",
          he: "למען הדיוק, רק מצב היסוד של אטום מבודד נמשך לנצח. מצב מעורר היה עומד אילו האטום היה לבדו ביקום; בפועל הוא מצומד לשדה האלקטרומגנטי, והתנודות הקוונטיות של השדה עצמו גורמות לו לדעוך. מצב ⁦2p⁩ של המימן נמשך בממוצע ⁦1.6 ns⁩ לפני שהוא פולט פוטון ⁦Lyman-α⁩ ב־⁦121.6 nm⁩.",
        },
        {
          en: "A finite life means a slightly uncertain energy, about $\\hbar/\\tau$, and so a line of finite width: the natural width, $\\Delta\\nu = 1/(2\\pi\\tau)$. For the 2p state that is about 100 MHz, a millionth of the line's frequency. Some states have no fast way down. The 2s state of hydrogen cannot give out a single photon and reach 1s, so it lives about a tenth of a second and decays by giving out two. Such long-lived states are called metastable; mercury's 6³P₀ and 6³P₂ levels are examples.",
          he: "חיים סופיים פירושם אנרגיה מעט לא ודאית, כ־$\\hbar/\\tau$, ולכן קו ברוחב סופי: הרוחב הטבעי, $\\Delta\\nu = 1/(2\\pi\\tau)$. למצב ⁦2p⁩ זה כ־⁦100 MHz⁩, מיליונית מתדירות הקו. לכמה מצבים אין דרך מהירה למטה. מצב ⁦2s⁩ של המימן אינו יכול לפלוט פוטון יחיד ולהגיע ל־⁦1s⁩, ולכן הוא חי כעשירית שנייה ודועך בפליטת שניים. מצבים ארוכי חיים כאלה נקראים מטא־יציבים; הרמות ⁦6³P₀⁩ ו־⁦6³P₂⁩ של הכספית הן דוגמאות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "h\\nu = E_{\\text{upper}} - E_{\\text{lower}}",
      text: {
        en: "Bohr's frequency condition: light is given out or taken in only in a jump between two stationary states, and its frequency is set by their energy difference.",
        he: "תנאי התדירות של בור: אור נפלט או נבלע רק בקפיצה בין שני מצבים עומדים, והתדירות שלו נקבעת לפי הפרש האנרגיה ביניהם.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\hat H\\,\\psi_n = E_n\\,\\psi_n",
      text: {
        en: "The time-independent Schrödinger equation. Its solutions are the stationary states and its allowed values E_n are the energy levels.",
        he: "משוואת שרדינגר הבלתי תלויה בזמן. הפתרונות שלה הם המצבים העומדים והערכים המותרים שלה ⁦E_n⁩ הם רמות האנרגיה.",
      },
    },
    {
      tex: "\\Psi_n(\\mathbf r, t) = \\psi_n(\\mathbf r)\\,e^{-iE_n t/\\hbar} \\;\\Rightarrow\\; |\\Psi_n|^2 = |\\psi_n|^2",
      text: {
        en: "Why nothing changes: the time dependence of a stationary state is a phase factor, and every probability depends on the squared magnitude, from which the phase cancels.",
        he: "מדוע שום דבר אינו משתנה: התלות בזמן של מצב עומד היא גורם פאזה, וכל הסתברות תלויה בריבוע הערך המוחלט, שממנו הפאזה מתבטלת.",
      },
    },
    {
      tex: "\\Delta\\nu = \\frac{1}{2\\pi\\tau}",
      text: {
        en: "The natural width of a line, in frequency, from the mean life τ of the upper state. A state that lives longer gives a sharper line.",
        he: "הרוחב הטבעי של קו, בתדירות, מתוך זמן החיים הממוצע ⁦τ⁩ של המצב העליון. מצב שחי יותר זמן נותן קו חד יותר.",
      },
    },
  ],
  table: {
    title: { en: "How long states last", he: "כמה זמן מצבים נמשכים" },
    intro: {
      en: "Mean lives of some well-known states of free atoms, with the natural width they give their line, Δν = 1/(2πτ). Values are rounded from the NIST Atomic Spectra Database and standard measurements. In a gas, collisions and the Doppler effect usually make lines far wider than this.",
      he: "זמני חיים ממוצעים של כמה מצבים ידועים של אטומים חופשיים, עם הרוחב הטבעי שהם נותנים לקו שלהם, ⁦Δν = 1/(2πτ)⁩. הערכים מעוגלים ממאגר הספקטרום האטומי של NIST וממדידות תקניות. בגז, התנגשויות ואפקט דופלר הופכים בדרך כלל קווים לרחבים בהרבה מזה.",
    },
    header: [
      { en: "State", he: "מצב" },
      { en: "Mean life", he: "זמן חיים ממוצע" },
      { en: "Natural width", he: "רוחב טבעי" },
      { en: "Light given out", he: "אור נפלט" },
    ],
    rows: [
      [{ en: "Hydrogen 1s (ground state)", he: "מימן ⁦1s⁩ (מצב יסוד)" }, { en: "stable", he: "יציב" }, "0", { en: "none", he: "אין" }],
      [{ en: "Hydrogen 2p", he: "מימן ⁦2p⁩" }, "1.6 ns", "100 MHz", { en: "Lyman-α, 121.6 nm", he: "⁦Lyman-α⁩, ⁦121.6 nm⁩" }],
      [{ en: "Hydrogen 3p", he: "מימן ⁦3p⁩" }, "5.3 ns", "30 MHz", { en: "Lyman-β 102.6 nm, Hα 656.3 nm", he: "⁦Lyman-β⁩ ⁦102.6 nm⁩, ⁦Hα⁩ ⁦656.3 nm⁩" }],
      [{ en: "Sodium 3p", he: "נתרן ⁦3p⁩" }, "16 ns", "10 MHz", { en: "D lines, 589.0 and 589.6 nm", he: "קווי D, ⁦589.0⁩ ו־⁦589.6 nm⁩" }],
      [{ en: "Mercury 6³P₁", he: "כספית ⁦6³P₁⁩" }, { en: "about 120 ns", he: "כ־⁦120 ns⁩" }, "1.3 MHz", { en: "253.65 nm (air)", he: "⁦253.65 nm⁩ (באוויר)" }],
      [{ en: "Hydrogen 2s (metastable)", he: "מימן ⁦2s⁩ (מטא־יציב)" }, "0.12 s", "1.3 Hz", { en: "two photons together", he: "שני פוטונים יחד" }],
    ],
  },
  timeline: [
    {
      year: "1913",
      title: { en: "Bohr's stationary states", he: "המצבים העומדים של בור" },
      text: {
        en: "[[person:niels-bohr|Bohr]] postulates orbits in which the electron does not radiate, and light only in jumps between them.",
        he: "[[person:niels-bohr|בור]] מניח מסלולים שבהם האלקטרון אינו קורן, ואור רק בקפיצות ביניהם.",
      },
    },
    {
      year: "1914",
      title: { en: "Energy taken in steps", he: "אנרגיה שנקלטת בצעדים" },
      text: {
        en: "[[person:james-franck|Franck]] and [[person:gustav-hertz|Hertz]] find that electrons lose energy to mercury atoms only in steps of about 4.9 eV, and that the vapour then emits at 253.7 nm.",
        he: "[[person:james-franck|פרנק]] ו[[person:gustav-hertz|הרץ]] מוצאים שאלקטרונים מאבדים אנרגיה לאטומי כספית רק בצעדים של כ־⁦4.9 eV⁩, ושהאדים פולטים אז ב־⁦253.7 nm⁩.",
      },
    },
    {
      year: "1915",
      title: { en: "Bohr's reading", he: "הפרשנות של בור" },
      text: {
        en: "Bohr argues that the 4.9 eV step excites mercury to a stationary state and does not ionise it, as Franck and Hertz had first thought.",
        he: "בור טוען שהצעד של ⁦4.9 eV⁩ מעורר את הכספית למצב עומד ואינו מיינן אותה, כפי שפרנק והרץ חשבו בהתחלה.",
      },
    },
    {
      year: "1925",
      title: { en: "Nobel Prize for Franck and Hertz", he: "פרס נובל לפרנק ולהרץ" },
      text: {
        en: "They receive the physics prize for discovering the laws that govern the impact of an electron upon an atom.",
        he: "הם מקבלים את פרס הפיזיקה על גילוי החוקים השולטים בפגיעת אלקטרון באטום.",
      },
    },
    {
      year: "1926",
      title: { en: "Schrödinger's equation", he: "משוואת שרדינגר" },
      text: {
        en: "Erwin Schrödinger finds stationary states as the solutions of a wave equation. Their energies for hydrogen are Bohr's.",
        he: "ארווין שרדינגר מוצא מצבים עומדים כפתרונות של משוואת גלים. האנרגיות שלהם במימן הן של בור.",
      },
    },
    {
      year: "1927",
      title: { en: "Why excited states decay", he: "מדוע מצבים מעוררים דועכים" },
      text: {
        en: "[[person:paul-dirac|Paul Dirac]]'s quantum theory of radiation treats the light field itself as quantised and explains spontaneous emission: excited states have finite lives.",
        he: "תורת הקרינה הקוונטית של [[person:paul-dirac|פול דיראק]] מתייחסת לשדה האור עצמו כמקוונטט ומסבירה פליטה ספונטנית: למצבים מעוררים יש חיים סופיים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a stationary state in simple terms?", he: "מהו מצב עומד במילים פשוטות?" },
      answer: {
        en: "A state of an atom with one fixed energy, in which the atom does not change and does not give out light. Light comes out only when the atom jumps from one such state to a lower one.",
        he: "מצב של אטום עם אנרגיה קבועה אחת, שבו האטום אינו משתנה ואינו פולט אור. אור יוצא רק כשהאטום קופץ ממצב כזה לנמוך ממנו.",
      },
    },
    {
      question: { en: "Does the electron stand still in a stationary state?", he: "האם האלקטרון עומד במקום במצב עומד?" },
      answer: {
        en: "No. It has kinetic energy and, in most states, angular momentum. What is still is the probability cloud: the chance of finding the electron at each place does not change in time, so its charge does not slosh about and does not radiate.",
        he: "לא. יש לו אנרגיה קינטית, וברוב המצבים גם תנע זוויתי. מה שעומד הוא ענן ההסתברות: הסיכוי למצוא את האלקטרון בכל מקום אינו משתנה בזמן, ולכן המטען שלו אינו מתנדנד ואינו קורן.",
      },
    },
    {
      question: { en: "Why don't electrons radiate in stationary states?", he: "מדוע אלקטרונים אינם קורנים במצבים עומדים?" },
      answer: {
        en: "In quantum mechanics a state of definite energy changes only by a phase, and the phase drops out of the charge distribution, which therefore stays still. Radiation needs an oscillating charge, which appears only in a mixture of two states, at the frequency of their energy difference over h.",
        he: "במכניקת הקוונטים מצב של אנרגיה מוגדרת משתנה רק בפאזה, והפאזה נושרת מהתפלגות המטען, שלכן נשארת נחה. קרינה צריכה מטען מתנודד, שמופיע רק בתערובת של שני מצבים, בתדירות של הפרש האנרגיה שלהם חלקי ⁦h⁩.",
      },
    },
    {
      question: { en: "Is a stationary state the same as an energy level?", he: "האם מצב עומד זהה לרמת אנרגיה?" },
      answer: {
        en: "Nearly. The energy level is the energy; the stationary state is the state that has it. Several states can share one level, as the 2s and 2p states of hydrogen do in Bohr's and Schrödinger's theory.",
        he: "כמעט. רמת האנרגיה היא האנרגיה; המצב העומד הוא המצב שיש לו אותה. כמה מצבים יכולים לחלוק רמה אחת, כמו שמצבי ⁦2s⁩ ו־⁦2p⁩ של המימן עושים בתורה של בור ושל שרדינגר.",
      },
    },
  ],
  related: [
    "energy-level",
    "bohr-model",
    "ground-state",
    "excited-state",
    "quantum-number",
    "spectral-line",
    "photon",
    "correspondence-principle",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1925/summary/",
      label: { en: "The Nobel Prize in Physics 1925: James Franck and Gustav Hertz", he: "פרס נובל לפיזיקה 1925: ג׳יימס פרנק וגוסטב הרץ" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://doi.org/10.1002/andp.19263840404",
      label: { en: "E. Schrödinger, Quantisierung als Eigenwertproblem, part I (1926)", he: "א׳ שרדינגר, קוונטיזציה כבעיית ערכים עצמיים, חלק א׳ (1926)" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/ASD/lines_form.html",
      label: { en: "NIST Atomic Spectra Database: lines and transition probabilities", he: "מאגר הספקטרום האטומי של NIST: קווים והסתברויות מעבר" },
      publisher: "NIST",
    },
  ],
};
