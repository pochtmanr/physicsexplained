import type { TermArticle } from "./types";

const BOHR = { branchSlug: "quantum", topicSlug: "the-bohr-atom" } as const;
const FRANCK_HERTZ = { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" } as const;

export const excitedState: TermArticle = {
  seo: {
    title: {
      en: "Excited State: How Atoms Store Energy and Emit Light",
      he: "מצב מעורר: איך אטומים אוגרים אנרגיה ופולטים אור",
    },
    description: {
      en: "An excited state is any state of an atom above its ground state. How atoms get there, how long they stay, and why metastable states make lasers work.",
      he: "מצב מעורר הוא כל מצב של אטום מעל מצב היסוד שלו. איך אטומים מגיעים אליו, כמה זמן הם נשארים בו, ומדוע מצבים מטא־יציבים מאפשרים לייזרים.",
    },
  },
  definition: [
    {
      en: "An excited state is any [[term:stationary-state|stationary state]] of a bound quantum system with more energy than its [[term:ground-state|ground state]]. An atom in an excited state is holding extra energy, and sooner or later it gives that energy back, usually by emitting a [[term:photon|photon]] as it drops to a lower [[term:energy-level|level]].",
      he: "מצב מעורר הוא כל [[term:stationary-state|מצב עומד]] של מערכת קוונטית קשורה שיש בו יותר אנרגיה מב[[term:ground-state|מצב היסוד]] שלה. אטום במצב מעורר מחזיק אנרגיה עודפת, ובמוקדם או במאוחר הוא מחזיר אותה, בדרך כלל בפליטת [[term:photon|פוטון]] כשהוא יורד ל[[term:energy-level|רמה]] נמוכה יותר.",
    },
    {
      en: "There are three ordinary ways in. An atom can absorb a photon whose energy matches the gap to a higher level exactly. It can be struck by an electron or another atom with at least that much energy to spare. Or it can be heated until collisions do the same job at random. In hydrogen the first excited state, $n = 2$, lies 10.2 eV above the ground state; in mercury the lowest ones lie between 4.67 and 5.46 eV up.",
      he: "יש שלוש דרכים רגילות פנימה. אטום יכול לבלוע פוטון שהאנרגיה שלו מתאימה בדיוק לפער לרמה גבוהה יותר. אפשר להכות בו באלקטרון או באטום אחר שיש להם לפחות כמות כזו של אנרגיה פנויה. או אפשר לחמם אותו עד שהתנגשויות עושות את אותה עבודה באקראי. במימן המצב המעורר הראשון, $n = 2$, נמצא ⁦10.2 eV⁩ מעל מצב היסוד; בכספית הנמוכים ביותר נמצאים בין ⁦4.67⁩ ל־⁦5.46 eV⁩ למעלה.",
    },
    {
      scene: "FranckHertzTubeScene",
      caption: {
        en: "Electrons exciting mercury atoms by collision in a Franck–Hertz tube. Each electron gains energy in the field until it has 4.89 eV, then hands it to one atom, which is lifted to an excited state and soon emits an ultraviolet photon, drawn as a ring. Raise the voltage and a second, then a third band of excitations appears.",
        he: "אלקטרונים שמעוררים אטומי כספית בהתנגשות בשפופרת פרנק–הרץ. כל אלקטרון צובר אנרגיה בשדה עד שיש לו ⁦4.89 eV⁩, ואז מוסר אותה לאטום אחד, שמורם למצב מעורר ובקרוב פולט פוטון על־סגול, המצויר כטבעת. העלו את המתח ומופיעה רצועה שנייה, ואחר כך שלישית, של עירורים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Falling back", he: "נפילה חזרה" },
      blocks: [
        {
          en: "An isolated atom in an excited state does not stay there. Even with nothing around it, the electromagnetic field it sits in prompts it to decay, a process called *spontaneous emission*. Each jump down emits one photon carrying the energy difference, $h\\nu = E_{\\text{upper}} - E_{\\text{lower}}$, so the light an excited gas gives off is its line spectrum.",
          he: "אטום מבודד במצב מעורר אינו נשאר שם. אפילו בלי שום דבר סביבו, השדה האלקטרומגנטי שהוא נמצא בו דוחף אותו לדעוך, תהליך שנקרא *פליטה ספונטנית*. כל קפיצה כלפי מטה פולטת פוטון אחד הנושא את הפרש האנרגיה, $h\\nu = E_{\\text{upper}} - E_{\\text{lower}}$, ולכן האור שגז מעורר פולט הוא ספקטרום הקווים שלו.",
        },
        {
          en: "The atom need not go straight to the ground state. From hydrogen's level 3 it can jump to level 1 in one step, emitting ultraviolet Lyman-β at 102.6 nm, or go via level 2, emitting first the red Balmer line Hα at 656 nm and then Lyman-α at 121.6 nm. Such cascades are why a gas excited to one high level emits a whole family of lines.",
          he: "האטום אינו חייב ללכת ישר למצב היסוד. מרמה 3 של המימן הוא יכול לקפוץ לרמה 1 בצעד אחד, ולפלוט ⁦Lyman-β⁩ על־סגול ב־⁦102.6 nm⁩, או לעבור דרך רמה 2, ולפלוט קודם את קו באלמר האדום ⁦Hα⁩ ב־⁦656 nm⁩ ואחר כך ⁦Lyman-α⁩ ב־⁦121.6 nm⁩. מפלים כאלה הם הסיבה שגז שעורר לרמה גבוהה אחת פולט משפחה שלמה של קווים.",
        },
        {
          scene: "HydrogenSeriesScene",
          caption: {
            en: "The routes down from hydrogen's excited states. Each arrow is one possible jump, and its length is the photon's energy. Select Hα and then Lyman-α: together they carry the atom from level 3 to the ground state, with the same total energy as the single Lyman-β jump.",
            he: "הדרכים למטה מהמצבים המעוררים של המימן. כל חץ הוא קפיצה אפשרית אחת, והאורך שלו הוא אנרגיית הפוטון. בחרו ב־⁦Hα⁩ ואחר כך ב־⁦Lyman-α⁩: יחד הם מובילים את האטום מרמה 3 למצב היסוד, עם אותה אנרגיה כוללת כמו קפיצת ⁦Lyman-β⁩ הבודדת.",
          },
        },
        {
          heading: { en: "How long it lasts", he: "כמה זמן זה נמשך" },
        },
        {
          en: "Decay is random, like radioactive decay: an atom has no memory of how long it has been excited, and a population of them dies away exponentially with a *lifetime* $\\tau$. For a strongly allowed jump in the visible or ultraviolet, τ is a few nanoseconds: 1.6 ns for hydrogen's 2p state, 16 ns for the sodium state that emits the yellow streetlight line. In that time light travels between half a metre and five metres.",
          he: "הדעיכה אקראית, כמו דעיכה רדיואקטיבית: לאטום אין זיכרון של כמה זמן הוא מעורר, ואוכלוסייה שלהם דועכת באופן מעריכי עם *זמן חיים* $\\tau$. לקפיצה מותרת בחוזקה בנראה או בעל־סגול, ‏τ הוא כמה ננו־שניות: ⁦1.6 ns⁩ למצב ⁦2p⁩ של המימן, ⁦16 ns⁩ למצב הנתרן שפולט את הקו הצהוב של פנסי הרחוב. בזמן הזה אור עובר בין חצי מטר לחמישה מטרים.",
        },
        {
          en: "A finite lifetime blurs the level. An excited state that lasts a time τ has an energy uncertain by about $\\hbar/\\tau$, so the line it emits has a *natural width*. For hydrogen's 2p state that is $4 \\times 10^{-7}$ eV, a spread of about 100 MHz in the frequency of Lyman-α. The ground state, which lasts for ever, is perfectly sharp.",
          he: "זמן חיים סופי מטשטש את הרמה. למצב מעורר שנמשך זמן τ יש אנרגיה לא ודאית בכ־$\\hbar/\\tau$, ולכן לקו שהוא פולט יש *רוחב טבעי*. למצב ⁦2p⁩ של המימן זה $4 \\times 10^{-7}$ eV, פיזור של כ־⁦100 MHz⁩ בתדירות של ⁦Lyman-α⁩. מצב היסוד, שנמשך לנצח, חד לחלוטין.",
        },
      ],
    },
    {
      title: { en: "Metastable states", he: "מצבים מטא־יציבים" },
      blocks: [
        {
          en: "Not every downward jump is allowed. A photon carries one unit of angular momentum, and certain changes, such as a flip of the electron's spin, can hardly be paid for by a single photon. If every route down from a state is blocked in this way, the state is *metastable*: it can live for milliseconds, seconds or longer, and usually loses its energy in a collision before it has a chance to radiate.",
          he: "לא כל קפיצה כלפי מטה מותרת. פוטון נושא יחידה אחת של תנע זוויתי, ושינויים מסוימים, כמו היפוך של ספין האלקטרון, בקושי יכולים להיות משולמים על ידי פוטון יחיד. אם כל הדרכים למטה ממצב חסומות כך, המצב *מטא־יציב*: הוא יכול לחיות מילישניות, שניות או יותר, ובדרך כלל מאבד את האנרגיה שלו בהתנגשות לפני שיש לו הזדמנות לקרון.",
        },
        {
          scene: "MercuryLevelsScene",
          caption: {
            en: "Mercury's lowest excited levels, two of them metastable. The level at 4.886 eV radiates the strong 253.65 nm line; those at 4.667 and 5.461 eV, drawn dashed, have no allowed route to the ground state and wait for a collision. Raise the electron energy above 4.67 eV to bring them within reach.",
            he: "הרמות המעוררות הנמוכות ביותר של הכספית, שתיים מהן מטא־יציבות. הרמה ב־⁦4.886 eV⁩ קורנת את הקו החזק ב־⁦253.65 nm⁩; אלה ב־⁦4.667⁩ וב־⁦5.461 eV⁩, המצוירות במקווקו, אין להן דרך מותרת למצב היסוד והן מחכות להתנגשות. העלו את אנרגיית האלקטרון מעל ⁦4.67 eV⁩ כדי להביא אותן לטווח.",
          },
        },
        {
          en: "Mercury shows the whole range. Its 6³P₁ level should also be forbidden, since its decay changes the spin, but in so heavy an atom the rule is weak and the level radiates with a lifetime of 125 ns. The 6³P₀ and 6³P₂ levels beside it are metastable. Electrons in a [[/quantum/the-franck-hertz-experiment|Franck–Hertz tube]] excite all three, but only 6³P₁ sends out the ultraviolet line the experiment detects.",
          he: "הכספית מראה את כל הטווח. הרמה ⁦6³P₁⁩ שלה הייתה אמורה להיות אסורה גם היא, כי הדעיכה שלה משנה את הספין, אבל באטום כבד כל כך הכלל חלש והרמה קורנת עם זמן חיים של ⁦125 ns⁩. הרמות ⁦6³P₀⁩ ו־⁦6³P₂⁩ שלצידה מטא־יציבות. אלקטרונים ב[[/quantum/the-franck-hertz-experiment|שפופרת פרנק–הרץ]] מעוררים את שלושתן, אבל רק ⁦6³P₁⁩ שולחת את הקו העל־סגול שהניסוי מגלה.",
        },
        {
          en: "Metastable states are what make lasers possible. A laser needs more atoms in an upper level than in the one below, so that passing light is amplified by *stimulated emission* faster than it is absorbed. That population can only be built up in a level that does not empty itself in nanoseconds. In the ruby laser of 1960 it was a level of chromium ions in the crystal that lives about 3 ms.",
          he: "מצבים מטא־יציבים הם מה שמאפשר לייזרים. לייזר צריך יותר אטומים ברמה עליונה מאשר בזו שמתחתיה, כך שאור עובר יוגבר ב*פליטה מאולצת* מהר יותר משהוא נבלע. אפשר לבנות אוכלוסייה כזו רק ברמה שאינה מתרוקנת בתוך ננו־שניות. בלייזר האודם של 1960 זו הייתה רמה של יוני כרום בגביש שחיה כ־⁦3 ms⁩.",
        },
      ],
    },
    {
      title: { en: "High up the ladder", he: "גבוה בסולם" },
      blocks: [
        {
          en: "Excited states continue right up to the [[term:ionization-energy|ionisation limit]], where the electron breaks free. Close to it the levels crowd together and the atom swells as $n^2$: hydrogen at $n = 100$ is about half a micrometre across, ten thousand times its ground-state size. Atoms in such states, called Rydberg atoms, are fragile, react strongly to fields and behave almost like little classical planetary systems, as the [[term:correspondence-principle|correspondence principle]] requires.",
          he: "מצבים מעוררים ממשיכים עד [[term:ionization-energy|גבול היינון]], שם האלקטרון משתחרר. קרוב אליו הרמות מצטופפות והאטום מתנפח כמו $n^2$: מימן ב־$n = 100$ הוא ברוחב של כחצי מיקרומטר, פי עשרת אלפים מגודלו במצב היסוד. אטומים במצבים כאלה, הנקראים אטומי רידברג, שבירים, מגיבים חזק לשדות ומתנהגים כמעט כמו מערכות שמש קלאסיות קטנות, כפי ש[[term:correspondence-principle|עקרון ההתאמה]] דורש.",
        },
        {
          en: "They are not only laboratory curiosities. In the thin gas of nebulae, electrons recapturing onto hydrogen ions drop through levels with $n$ in the hundreds, and the jumps between neighbouring levels emit radio waves that astronomers use to measure the gas. In a fluorescent lamp, the opposite end of the ladder does the work: mercury atoms excited by the discharge emit 253.7 nm ultraviolet, and a coating on the glass turns it into visible light.",
          he: "הם אינם רק קוריוזים של מעבדה. בגז הדליל של ערפיליות, אלקטרונים שנלכדים מחדש על יוני מימן יורדים דרך רמות עם $n$ במאות, והקפיצות בין רמות שכנות פולטות גלי רדיו שאסטרונומים משתמשים בהם כדי למדוד את הגז. במנורה פלואורסצנטית הקצה השני של הסולם עושה את העבודה: אטומי כספית שעוררו בפריקה פולטים על־סגול של ⁦253.7 nm⁩, וציפוי על הזכוכית הופך אותו לאור נראה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "h\\nu = E_{\\text{upper}} - E_{\\text{lower}}",
      text: {
        en: "Each jump from an excited state down to a lower level emits one photon carrying exactly the energy difference. Absorption is the same jump upwards.",
        he: "כל קפיצה ממצב מעורר לרמה נמוכה יותר פולטת פוטון אחד הנושא בדיוק את הפרש האנרגיה. בליעה היא אותה קפיצה כלפי מעלה.",
      },
      topic: BOHR,
    },
    {
      tex: "\\Delta E_{1\\to n} = 13.6\\ \\mathrm{eV}\\left(1 - \\frac{1}{n^2}\\right)",
      text: {
        en: "The energy needed to lift hydrogen from its ground state to the excited level n: 10.2 eV for n = 2, 12.1 eV for n = 3, approaching 13.6 eV.",
        he: "האנרגיה הדרושה כדי להרים מימן ממצב היסוד שלו לרמה המעוררת ⁦n⁩: ⁦10.2 eV⁩ ל־⁦n = 2⁩, ⁦12.1 eV⁩ ל־⁦n = 3⁩, ומתקרבת ל־⁦13.6 eV⁩.",
      },
      topic: BOHR,
    },
    {
      tex: "N(t) = N_0\\,e^{-t/\\tau}",
      text: {
        en: "How a population of excited atoms decays. τ is the lifetime: after one τ, about 37 % of the atoms are still excited.",
        he: "איך אוכלוסייה של אטומים מעוררים דועכת. ⁦τ⁩ הוא זמן החיים: אחרי ⁦τ⁩ אחד, כ־37% מהאטומים עדיין מעוררים.",
      },
    },
    {
      tex: "\\Delta E \\approx \\frac{\\hbar}{\\tau}",
      text: {
        en: "The natural width of a level that lives a time τ. ℏ is Planck's constant divided by 2π, 6.58 × 10⁻¹⁶ eV·s. Shorter-lived states give broader lines.",
        he: "הרוחב הטבעי של רמה שחיה זמן ⁦τ⁩. ⁦ℏ⁩ הוא קבוע פלאנק חלקי ⁦2π⁩, ⁦6.58 × 10⁻¹⁶ eV·s⁩. מצבים קצרי חיים יותר נותנים קווים רחבים יותר.",
      },
    },
    {
      tex: "K_{\\text{before}} - K_{\\text{after}} = E_{\\text{exc}}",
      text: {
        en: "Excitation by collision: an electron that excites an atom loses exactly the excitation energy, 4.9 eV for mercury in the Franck–Hertz experiment.",
        he: "עירור בהתנגשות: אלקטרון שמעורר אטום מאבד בדיוק את אנרגיית העירור, ⁦4.9 eV⁩ לכספית בניסוי פרנק–הרץ.",
      },
      topic: FRANCK_HERTZ,
    },
  ],
  table: {
    title: { en: "How long excited states last", he: "כמה זמן מצבים מעוררים נמשכים" },
    intro: {
      en: "Measured lifetimes of some well-known excited states, with the line each one emits. Allowed jumps take nanoseconds; metastable states last from milliseconds to hours.",
      he: "זמני חיים מדודים של כמה מצבים מעוררים ידועים, עם הקו שכל אחד פולט. קפיצות מותרות לוקחות ננו־שניות; מצבים מטא־יציבים נמשכים ממילישניות ועד שעות.",
    },
    header: [
      { en: "Excited state", he: "מצב מעורר" },
      { en: "Line emitted", he: "קו נפלט" },
      { en: "Lifetime", he: "זמן חיים" },
      { en: "Kind", he: "סוג" },
    ],
    rows: [
      [{ en: "Hydrogen 2p", he: "מימן ⁦2p⁩" }, "121.6 nm", "1.6 ns", { en: "Allowed", he: "מותר" }],
      [{ en: "Hydrogen 3p", he: "מימן ⁦3p⁩" }, "102.6 nm", "5.3 ns", { en: "Allowed", he: "מותר" }],
      [{ en: "Sodium 3p", he: "נתרן ⁦3p⁩" }, "589.0 nm", "16 ns", { en: "Allowed", he: "מותר" }],
      [{ en: "Mercury 6³P₁", he: "כספית ⁦6³P₁⁩" }, "253.7 nm", "125 ns", { en: "Weakly forbidden", he: "אסור בחולשה" }],
      [{ en: "Neodymium ion in a YAG laser crystal", he: "יון נאודימיום בגביש לייזר YAG" }, "1064 nm", "0.23 ms", { en: "Metastable", he: "מטא־יציב" }],
      [{ en: "Chromium ion in ruby", he: "יון כרום באודם" }, "694.3 nm", "3 ms", { en: "Metastable", he: "מטא־יציב" }],
      [{ en: "Hydrogen 2s", he: "מימן ⁦2s⁩" }, { en: "two photons", he: "שני פוטונים" }, "0.12 s", { en: "Metastable", he: "מטא־יציב" }],
      [{ en: "Helium 2³S₁", he: "הליום ⁦2³S₁⁩" }, "62.6 nm", { en: "about 2 hours", he: "כשעתיים" }, { en: "Metastable", he: "מטא־יציב" }],
    ],
  },
  timeline: [
    {
      year: "1913",
      title: { en: "Higher stationary states", he: "מצבים עומדים גבוהים יותר" },
      text: {
        en: "[[person:niels-bohr|Niels Bohr]] explains hydrogen's lines as the electron falling from higher stationary states to lower ones, one photon per jump.",
        he: "[[person:niels-bohr|נילס בור]] מסביר את קווי המימן כאלקטרון שנופל ממצבים עומדים גבוהים יותר לנמוכים יותר, פוטון אחד לכל קפיצה.",
      },
    },
    {
      year: "1914",
      title: { en: "Excitation by electrons", he: "עירור באלקטרונים" },
      text: {
        en: "[[person:james-franck|Franck]] and [[person:gustav-hertz|Hertz]] excite mercury atoms with electrons of 4.9 eV and see them emit the 253.7 nm line, and no other.",
        he: "[[person:james-franck|פרנק]] ו[[person:gustav-hertz|הרץ]] מעוררים אטומי כספית באלקטרונים של ⁦4.9 eV⁩ ורואים אותם פולטים את הקו של ⁦253.7 nm⁩, ולא שום קו אחר.",
      },
    },
    {
      year: "1916–1917",
      title: { en: "Spontaneous and stimulated emission", he: "פליטה ספונטנית ומאולצת" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] describes how excited atoms decay on their own and how light of the right frequency can trigger them to emit, the idea behind every laser.",
        he: "[[person:albert-einstein|אלברט איינשטיין]] מתאר איך אטומים מעוררים דועכים מעצמם ואיך אור בתדירות הנכונה יכול לגרום להם לפלוט, הרעיון שמאחורי כל לייזר.",
      },
    },
    {
      year: "1930",
      title: { en: "The width of a line", he: "הרוחב של קו" },
      text: {
        en: "Victor Weisskopf and Eugene Wigner derive the exponential decay of an excited state and the natural width of the line it emits.",
        he: "ויקטור ויסקופף ויוג׳ין ויגנר גוזרים את הדעיכה המעריכית של מצב מעורר ואת הרוחב הטבעי של הקו שהוא פולט.",
      },
    },
    {
      year: "1954",
      title: { en: "The maser", he: "המייזר" },
      text: {
        en: "Charles Townes and his group at Columbia amplify microwaves by stimulated emission from excited ammonia molecules.",
        he: "צ׳רלס טאונס והקבוצה שלו בקולומביה מגבירים מיקרוגל בפליטה מאולצת ממולקולות אמוניה מעוררות.",
      },
    },
    {
      year: "1960",
      title: { en: "The first laser", he: "הלייזר הראשון" },
      text: {
        en: "Theodore Maiman at Hughes Research Laboratories makes a ruby crystal emit a laser pulse at 694.3 nm, using a metastable level of its chromium ions.",
        he: "תאודור מיימן במעבדות המחקר של יוז גורם לגביש אודם לפלוט פולס לייזר ב־⁦694.3 nm⁩, בעזרת רמה מטא־יציבה של יוני הכרום שלו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an excited state in simple terms?", he: "מהו מצב מעורר במילים פשוטות?" },
      answer: {
        en: "An atom that has taken in extra energy and is holding it for a while. Its electron sits on a higher energy level than usual. When it drops back, the energy comes out, usually as a flash of light of one exact colour.",
        he: "אטום שקלט אנרגיה עודפת ומחזיק בה זמן מה. האלקטרון שלו יושב ברמת אנרגיה גבוהה מהרגיל. כשהוא יורד חזרה, האנרגיה יוצאת, בדרך כלל כהבזק אור בצבע מדויק אחד.",
      },
    },
    {
      question: { en: "How long does an atom stay in an excited state?", he: "כמה זמן אטום נשאר במצב מעורר?" },
      answer: {
        en: "Usually a few billionths of a second: 1.6 ns for hydrogen's 2p state, 16 ns for sodium's yellow-emitting state. Metastable states, which have no easy way down, can last milliseconds, seconds, or in helium about two hours.",
        he: "בדרך כלל כמה מיליארדיות שנייה: ⁦1.6 ns⁩ למצב ⁦2p⁩ של המימן, ⁦16 ns⁩ למצב הנתרן שפולט צהוב. מצבים מטא־יציבים, שאין להם דרך קלה למטה, יכולים להימשך מילישניות, שניות, או בהליום כשעתיים.",
      },
    },
    {
      question: { en: "What is the difference between a ground state and an excited state?", he: "מה ההבדל בין מצב יסוד למצב מעורר?" },
      answer: {
        en: "The ground state is the lowest energy the atom can have, and it is stable. Every state above it is an excited state, and every excited state can lose energy, usually by emitting light, until the atom is back in the ground state.",
        he: "מצב היסוד הוא האנרגיה הנמוכה ביותר שהאטום יכול להחזיק, והוא יציב. כל מצב מעליו הוא מצב מעורר, וכל מצב מעורר יכול לאבד אנרגיה, בדרך כלל בפליטת אור, עד שהאטום חוזר למצב היסוד.",
      },
    },
    {
      question: { en: "Can an atom absorb any amount of energy?", he: "האם אטום יכול לבלוע כל כמות של אנרגיה?" },
      answer: {
        en: "From light, no: a photon is absorbed only if its energy matches a gap between levels, or exceeds the ionisation energy. From a colliding electron the atom takes exactly a gap's worth and the electron keeps the rest, so any electron with enough energy can excite it.",
        he: "מאור, לא: פוטון נבלע רק אם האנרגיה שלו מתאימה לפער בין רמות, או עולה על אנרגיית היינון. מאלקטרון מתנגש האטום לוקח בדיוק שווי של פער והאלקטרון שומר את השאר, ולכן כל אלקטרון עם מספיק אנרגיה יכול לעורר אותו.",
      },
    },
    {
      question: { en: "What is a metastable state?", he: "מהו מצב מטא־יציב?" },
      answer: {
        en: "An excited state from which every downward jump is forbidden or very unlikely, so it lives thousands to billions of times longer than an ordinary excited state. Lasers rely on them to store a large population of excited atoms.",
        he: "מצב מעורר שכל קפיצה ממנו כלפי מטה אסורה או בלתי סבירה מאוד, ולכן הוא חי פי אלפים עד מיליארדים יותר ממצב מעורר רגיל. לייזרים נשענים עליהם כדי לאגור אוכלוסייה גדולה של אטומים מעוררים.",
      },
    },
  ],
  related: [
    "ground-state",
    "energy-level",
    "stationary-state",
    "spectral-line",
    "photon",
    "ionization-energy",
    "inelastic-collision",
    "bohr-model",
    "correspondence-principle",
  ],
  links: [
    {
      url: "https://physics.nist.gov/PhysRefData/ASD/lines_form.html",
      label: { en: "NIST Atomic Spectra Database: lines and transition rates", he: "מאגר הספקטרום האטומי של NIST: קווים וקצבי מעבר" },
      publisher: "NIST",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/8-5-atomic-spectra-and-x-rays",
      label: { en: "Atomic spectra: excitation, emission and absorption", he: "ספקטרום אטומי: עירור, פליטה ובליעה" },
      publisher: "OpenStax",
    },
    {
      url: "https://doi.org/10.1007/BF01336768",
      label: { en: "Weisskopf and Wigner, on the natural line width (1930)", he: "ויסקופף וויגנר, על הרוחב הטבעי של קו (1930)" },
      publisher: "Zeitschrift für Physik",
    },
    {
      url: "https://doi.org/10.1038/187493a0",
      label: { en: "T. H. Maiman, Stimulated optical radiation in ruby (1960)", he: "ת׳ ה׳ מיימן, קרינה אופטית מאולצת באודם (1960)" },
      publisher: "Nature",
    },
    {
      url: "https://doi.org/10.1103/PhysRevLett.103.053002",
      label: { en: "Hodgman et al., the lifetime of metastable 2³S₁ helium (2009)", he: "הודגמן ועמיתיו, זמן החיים של הליום ⁦2³S₁⁩ מטא־יציב (2009)" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1925/summary/",
      label: { en: "The Nobel Prize in Physics 1925: James Franck and Gustav Hertz", he: "פרס נובל לפיזיקה 1925: ג׳יימס פרנק וגוסטב הרץ" },
      publisher: "Nobel Prize Outreach",
    },
  ],
};
