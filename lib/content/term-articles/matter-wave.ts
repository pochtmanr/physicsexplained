import type { TermArticle } from "./types";

export const matterWave: TermArticle = {
  seo: {
    title: { en: "What Is a Matter Wave? Meaning, Evidence and Uses", he: "מהו גל חומר? משמעות, ראיות ושימושים" },
    description: {
      en: "A matter wave is the quantum wave of a moving particle. What it is made of, how it differs from light, what has shown one, and what it is used for.",
      he: "גל חומר הוא הגל הקוונטי של חלקיק נע. ממה הוא עשוי, במה הוא שונה מאור, באילו גופים נראה גל כזה, ולמה הוא משמש.",
    },
  },
  definition: [
    {
      en: "A matter wave is the wave that quantum physics assigns to a particle of matter: an electron, an atom, a molecule. It bends round obstacles, passes through two openings at once and interferes with itself, as light does. Its wavelength is the [[term:de-broglie-wavelength|de Broglie wavelength]], $\\lambda = h/p$, where $h$ is the [[term:planck-constant|Planck constant]] and $p$ the momentum.",
      he: "גל חומר הוא הגל שהפיזיקה הקוונטית מייחסת לחלקיק של חומר: לאלקטרון, לאטום, למולקולה. הוא מתעקם סביב מכשולים, עובר בשני פתחים בבת אחת ומתאבך עם עצמו, כמו אור. אורך הגל שלו הוא [[term:de-broglie-wavelength|אורך גל דה ברויי]], $\\lambda = h/p$, כאשר $h$ הוא [[term:planck-constant|קבוע פלאנק]] ו־$p$ התנע.",
    },
    {
      en: "Nothing material moves up and down in it. The wave carries [[term:probability-amplitude|probability amplitudes]]: where it is strong the particle is likely to be found, where it cancels the particle is never found. Each single particle still arrives whole, at one place. The wave appears in the pattern that many arrivals build up.",
      he: "שום דבר חומרי אינו עולה ויורד בו. הגל נושא [[term:probability-amplitude|משרעות הסתברות]]: במקום שבו הוא חזק סביר למצוא את החלקיק, ובמקום שבו הוא מתאפס החלקיק לעולם לא נמצא. כל חלקיק יחיד עדיין מגיע שלם, למקום אחד. הגל נראה בתבנית שנבנית מפגיעות רבות.",
    },
    {
      scene: "ElectronBuildupScene",
      caption: {
        en: "Single electrons pass two slits and build a wave pattern dot by dot. Every electron makes one whole dot, at a place nobody can predict. The bars count the dots, and after thousands they follow the curve computed from h/p. Cover one slit and the fringes are gone.",
        he: "אלקטרונים בודדים עוברים בשני סדקים ובונים תבנית גל, נקודה אחר נקודה. כל אלקטרון יוצר נקודה שלמה אחת, במקום שאיש אינו יכול לחזות. העמודות סופרות את הנקודות, ואחרי אלפים הן עוקבות אחרי העקומה שחושבה מתוך ⁦h/p⁩. כסו סדק אחד והפסים נעלמים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What is waving?", he: "מה מתנודד כאן?" },
      blocks: [
        {
          en: "In a sound wave the air moves. In a light wave the electric and magnetic fields change. In a matter wave the changing thing is a complex number at each point of space, called ψ. It cannot be measured directly. What can be measured is the chance of finding the particle, and that is given by the square of the size of ψ.",
          he: "בגל קול האוויר נע. בגל אור השדה החשמלי והשדה המגנטי משתנים. בגל חומר הדבר שמשתנה הוא מספר מרוכב בכל נקודה במרחב, שנקרא ⁦ψ⁩. אי אפשר למדוד אותו ישירות. מה שאפשר למדוד הוא הסיכוי למצוא את החלקיק, והוא נתון בריבוע הגודל של ⁦ψ⁩.",
        },
        {
          en: "It is tempting to think of the electron as smeared out like a cloud of charge. The experiments say otherwise. No detector has ever caught a part of an electron. The wave tells how likely each result is, and it does so one particle at a time: the fringes also appear when the electrons pass so rarely that there is never more than one in the apparatus.",
          he: "מפתה לחשוב שהאלקטרון מרוח כמו ענן של מטען. הניסויים אומרים אחרת. שום גלאי לא תפס מעולם חלק של אלקטרון. הגל אומר כמה סבירה כל תוצאה, והוא עושה זאת לכל חלקיק בנפרד: הפסים מופיעים גם כשהאלקטרונים עוברים לעיתים כה רחוקות שלעולם אין יותר מאחד במערכת.",
        },
        {
          en: "So a matter wave is neither a disturbance of the particle nor a crowd effect. It belongs to the state of each one. What this says about nature has been argued over since the 1920s. The rule for the probabilities has not been in doubt.",
          he: "לכן גל חומר אינו הפרעה בחלקיק וגם אינו תופעה של המון. הוא שייך למצב של כל חלקיק וחלקיק. מה זה אומר על הטבע, על כך מתווכחים מאז שנות ה־20 של המאה ה־20. בכלל שנותן את ההסתברויות איש לא הטיל ספק.",
        },
      ],
    },
    {
      title: { en: "How it differs from a light wave", he: "במה הוא שונה מגל אור" },
      blocks: [
        {
          en: "The relations $E = h\\nu$ and $p = h/\\lambda$ are the same for both. The rest is not, because matter has rest mass.",
          he: "הקשרים $E = h\\nu$ ו־$p = h/\\lambda$ זהים לשניהם. כל השאר שונה, כי לחומר יש מסת מנוחה.",
        },
        {
          en: "**It spreads in empty space.** Light waves of every length travel at the same speed in a vacuum. Matter waves do not: short ones run ahead of long ones, so a bunch of them grows wider with time. See [[term:wave-packet-spreading|wave packet spreading]] and the [[term:dispersion-relation|dispersion relation]].",
          he: "**הוא מתפשט גם במרחב ריק.** גלי אור בכל אורך נעים בריק באותה מהירות. גלי חומר לא: הקצרים מקדימים את הארוכים, ולכן קבוצה שלהם מתרחבת עם הזמן. ראו [[term:wave-packet-spreading|התפשטות של חבילת גלים]] ו[[term:dispersion-relation|יחס הנפיצה]].",
        },
        {
          en: "**It has two speeds.** A particle is described by a packet of waves, and the packet moves at the [[term:group-velocity|group velocity]], which is the particle's own speed $v$. The crests inside the packet move at the [[term:phase-velocity|phase velocity]]. That is $v/2$ for a slow particle if only its kinetic energy is counted in the frequency, and $c^2/v$, more than the speed of light, if the rest energy is counted too. The choice changes nothing that can be observed, and no signal travels with the crests.",
          he: "**יש לו שתי מהירויות.** חלקיק מתואר בחבילת גלים, והחבילה נעה ב[[term:group-velocity|מהירות החבורה]], שהיא המהירות $v$ של החלקיק עצמו. הפסגות בתוך החבילה נעות ב[[term:phase-velocity|מהירות המופע]]. היא $v/2$ לחלקיק איטי, אם רק האנרגיה הקינטית שלו נספרת בתדירות, ו־$c^2/v$, יותר ממהירות האור, אם סופרים גם את אנרגיית המנוחה. הבחירה אינה משנה שום דבר שאפשר למדוד, ושום אות אינו נע עם הפסגות.",
        },
        {
          en: "**It can carry charge and be steered.** A beam of electron waves can be bent and focused by electric and magnetic fields. That is what makes the [[term:electron-microscope|electron microscope]] possible.",
          he: "**הוא יכול לשאת מטען, ואפשר לכוון אותו.** שדות חשמליים ומגנטיים יכולים לכופף ולמקד אלומה של גלי אלקטרונים. זה מה שמאפשר את [[term:electron-microscope|מיקרוסקופ האלקטרונים]].",
        },
      ],
    },
    {
      title: { en: "A wave that is shut in", he: "גל כלוא" },
      blocks: [
        {
          en: "A wave with room to run can have any wavelength. One that is confined has to fit, as on a guitar string, and only certain [[term:standing-wave|standing waves]] survive. [[person:louis-de-broglie|Louis de Broglie]] used this in 1923 to explain the rule in [[term:bohr-model|Bohr's model]] of hydrogen: an orbit is allowed if a whole number of wavelengths goes round it.",
          he: "לגל שיש לו מקום לנוע יכול להיות כל אורך גל. גל כלוא חייב להתאים למקומו, כמו על מיתר של גיטרה, ורק [[term:standing-wave|גלים עומדים]] מסוימים שורדים. [[person:louis-de-broglie|לואי דה ברויי]] השתמש בכך ב־1923 כדי להסביר את הכלל ב[[term:bohr-model|מודל בור]] של המימן: מסלול מותר אם מספר שלם של אורכי גל נכנס בהיקפו.",
        },
        {
          scene: "OrbitStandingWaveScene",
          caption: {
            en: "A wave wrapped round an orbit survives only if a whole number fits. Choose the number of waves in one lap and let the laps pile up. A whole number is left standing; any other cancels, and the graph shows how sharply. Real atoms have no such circular tracks.",
            he: "גל שנכרך סביב מסלול שורד רק אם נכנס בו מספר שלם של גלים. בחרו את מספר הגלים בהקפה אחת ותנו להקפות להצטבר. מספר שלם נשאר עומד; כל מספר אחר מתבטל, והגרף מראה באיזו חדות. באטומים אמיתיים אין מסלולים מעגליים כאלה.",
          },
        },
        {
          en: "Hydrogen does not have circular orbits, and its electron is a wave in three dimensions round the nucleus. The reason for the whole numbers has survived: a confined matter wave must fit, so an atom has separate [[term:energy-level|energy levels]] and not a continuous range.",
          he: "למימן אין מסלולים מעגליים, והאלקטרון שלו הוא גל בשלושה ממדים סביב הגרעין. הסיבה למספרים השלמים שרדה: גל חומר כלוא חייב להתאים למקומו, ולכן לאטום יש [[term:energy-level|רמות אנרגיה]] נפרדות ולא טווח רציף.",
        },
      ],
    },
    {
      title: { en: "How large can a matter wave be?", he: "כמה גדול יכול להיות גל חומר?" },
      blocks: [
        {
          en: "Quantum theory sets no limit on size. In 2026 a group in Vienna and Duisburg reported interference of clusters of sodium with more than 7000 atoms. In practice two things stand in the way. A heavy object has a very short wavelength, so its fringes are fine. And every photon it emits or gas molecule it meets can carry away a record of its path. When such a record exists the fringes fade; see [[term:which-path-information|which-path information]].",
          he: "תורת הקוונטים אינה קובעת גבול לגודל. ב־2026 דיווחה קבוצה בווינה ובדויסבורג על התאבכות של צבירי נתרן עם יותר מ־7000 אטומים. בפועל שני דברים מפריעים. לעצם כבד יש אורך גל קצר מאוד, ולכן הפסים שלו צפופים. וכל פוטון שהוא פולט, או מולקולת גז שהוא פוגש, יכולים לשאת איתם רישום של המסלול שלו. כשקיים רישום כזה הפסים דוהים; ראו [[term:which-path-information|מידע על המסלול]].",
        },
        {
          en: "This is why balls and people show no waves. Their wavelengths are around $10^{-34}$ m and shorter, and air, heat and light keep a record of them all the time.",
          he: "זו הסיבה שכדורים ובני אדם אינם מראים גלים. אורכי הגל שלהם הם סביב $10^{-34}$ m וקצרים מזה, והאוויר, החום והאור רושמים את מסלולם כל הזמן.",
        },
      ],
    },
    {
      title: { en: "Matter waves at work", he: "גלי חומר בעבודה" },
      blocks: [
        {
          en: "**Seeing small things.** Fast electrons have waves a hundred thousand times shorter than light. Electron microscopes use them to show rows of atoms.",
          he: "**לראות דברים קטנים.** לאלקטרונים מהירים יש גלים קצרים פי מאה אלף מאלה של האור. מיקרוסקופי אלקטרונים משתמשים בהם כדי להראות שורות של אטומים.",
        },
        {
          en: "**Finding where atoms are.** Electrons and neutrons are diffracted by crystals in the same way as X-rays, and the pattern gives the arrangement of the atoms. [[term:electron-diffraction|Electron diffraction]] is suited to surfaces and thin films. Neutrons carry no charge and pass deep into a sample.",
          he: "**למצוא היכן האטומים.** אלקטרונים ונייטרונים עוברים עקיפה בגבישים כמו קרני רנטגן, והתבנית מגלה את סידור האטומים. [[term:electron-diffraction|עקיפת אלקטרונים]] מתאימה למשטחים ולשכבות דקות. לנייטרונים אין מטען, והם חודרים עמוק לתוך הדגימה.",
        },
        {
          en: "**Measuring gravity and rotation.** An atom interferometer splits the wave of an atom into two paths and joins them again. A shift of the fringes shows how the paths were accelerated or turned. The best such instruments compete with other precision gravimeters and gyroscopes. See [[term:matter-wave-interferometry|matter-wave interferometry]].",
          he: "**למדוד כבידה וסיבוב.** אינטרפרומטר אטומי מפצל את הגל של אטום לשני מסלולים ומחבר אותם שוב. הסחה של הפסים מראה איך המסלולים הואצו או הסתובבו. הטובים שבמכשירים האלה מתחרים במדי כבידה ובג׳ירוסקופים מדויקים אחרים. ראו [[term:matter-wave-interferometry|אינטרפרומטריה של גלי חומר]].",
        },
        {
          en: "To try it yourself, send electrons, neutrons, helium or C₆₀ at slits and a metal foil in the [[/play/matter-wave-lab|Matter Wave Lab]]. The [[/quantum/de-broglie-matter-waves|topic page]] tells how de Broglie found the idea and derives the wavelength.",
          he: "כדי לנסות בעצמכם, שלחו אלקטרונים, נייטרונים, הליום או ⁦C₆₀⁩ אל סדקים ואל רדיד מתכת ב[[/play/matter-wave-lab|מעבדת גלי החומר]]. [[/quantum/de-broglie-matter-waves|הפרק על גלי החומר]] מספר איך דה ברויי הגיע לרעיון וגוזר את אורך הגל.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{h}{p}, \\qquad \\nu = \\frac{E}{h}",
      text: {
        en: "The two relations that tie the wave to the particle. Momentum fixes the wavelength, energy fixes the frequency.",
        he: "שני הקשרים שמחברים את הגל לחלקיק. התנע קובע את אורך הגל, האנרגיה קובעת את התדירות.",
      },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
    {
      tex: "P = |\\psi|^2",
      text: {
        en: "The chance, per unit of length or volume, of finding the particle at a place is the square of the size of the wave there. Max Born proposed this reading in 1926.",
        he: "הסיכוי, ליחידת אורך או נפח, למצוא את החלקיק במקום מסוים הוא ריבוע הגודל של הגל שם. מקס בורן הציע את הקריאה הזאת ב־1926.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "v_{\\text{group}} = \\frac{d\\omega}{dk} = v",
      text: {
        en: "A packet of matter waves moves at the speed of the particle. Here ω = 2πν and k = 2π/λ.",
        he: "חבילה של גלי חומר נעה במהירות של החלקיק. כאן ⁦ω = 2πν⁩ ו־⁦k = 2π/λ⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
    {
      tex: "\\Delta y = \\frac{\\lambda L}{d}",
      text: {
        en: "Distance between fringes on a screen at distance L behind two slits a distance d apart. It is the formula used for light, with λ = h/p.",
        he: "המרחק בין הפסים על מסך במרחק ⁦L⁩ מאחורי שני סדקים שהמרחק ביניהם ⁦d⁩. זו הנוסחה שמשמשת לאור, עם ⁦λ = h/p⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
  ],
  table: {
    title: { en: "What has been seen to behave as a wave", he: "מה כבר נראה מתנהג כגל" },
    intro: {
      en: "Masses in atomic mass units (u); the lightest atom, hydrogen, has about 1 u. The year is that of the published report.",
      he: "המסות ביחידות מסה אטומית (⁦u⁩); לאטום הקל ביותר, מימן, יש כ־⁦1 u⁩. השנה היא שנת הפרסום של הדיווח.",
    },
    header: [
      { en: "Object", he: "גוף" },
      { en: "Mass", he: "מסה" },
      { en: "Year", he: "שנה" },
      { en: "What made the pattern", he: "מה יצר את התבנית" },
    ],
    rows: [
      [{ en: "Electron", he: "אלקטרון" }, "0.00055 u", "1927", { en: "nickel crystal; thin films", he: "גביש ניקל; שכבות דקות" }],
      [{ en: "Helium atom", he: "אטום הליום" }, "4 u", "1930", { en: "surface of a lithium fluoride crystal", he: "פני השטח של גביש ליתיום פלואוריד" }],
      [{ en: "Neutron", he: "נייטרון" }, "1.009 u", "1936", { en: "crystals", he: "גבישים" }],
      [{ en: "C₆₀ molecule", he: "מולקולת ⁦C₆₀⁩" }, "720 u", "1999", { en: "grating with fine slits", he: "סריג עם סדקים דקים" }],
      [{ en: "Molecules of up to 2000 atoms", he: "מולקולות של עד 2000 אטומים" }, "> 25,000 u", "2019", { en: "three gratings, 2 m in all", he: "שלושה סריגים, ⁦2 m⁩ בסך הכול" }],
      [{ en: "Sodium clusters of over 7000 atoms", he: "צבירי נתרן של יותר מ־7000 אטומים" }, "> 170,000 u", "2026", { en: "three gratings of ultraviolet laser light", he: "שלושה סריגים מאור לייזר על־סגול" }],
    ],
  },
  timeline: [
    {
      year: "1923–1924",
      title: { en: "De Broglie's phase wave", he: "גל המופע של דה ברויי" },
      text: {
        en: "[[person:louis-de-broglie|De Broglie]] attaches a wave to every moving body and calls it the phase wave. His thesis follows in 1924.",
        he: "[[person:louis-de-broglie|דה ברויי]] מצמיד גל לכל גוף נע וקורא לו גל מופע. התזה שלו באה ב־1924.",
      },
    },
    {
      year: "1926",
      title: { en: "An equation and a meaning", he: "משוואה ומשמעות" },
      text: {
        en: "Erwin Schrödinger finds the equation that matter waves obey. Max Born reads the wave as the probability of finding the particle.",
        he: "ארווין שרדינגר מוצא את המשוואה שגלי החומר מצייתים לה. מקס בורן קורא את הגל כהסתברות למצוא את החלקיק.",
      },
    },
    {
      year: "1927",
      title: { en: "Electron waves measured", he: "גלי האלקטרון נמדדים" },
      text: {
        en: "[[person:clinton-davisson|Davisson]] and [[person:lester-germer|Germer]] diffract electrons from nickel, [[person:george-paget-thomson|G. P. Thomson]] and Alexander Reid through a film of celluloid.",
        he: "[[person:clinton-davisson|דייוויסון]] ו[[person:lester-germer|גרמר]] מקבלים עקיפה של אלקטרונים מניקל, [[person:george-paget-thomson|ג׳ פ׳ תומסון]] ואלכסנדר ריד דרך שכבה דקה של צלולואיד.",
      },
    },
    {
      year: "1930",
      title: { en: "Atoms", he: "אטומים" },
      text: {
        en: "Immanuel Estermann and Otto Stern diffract helium atoms from a crystal. Matter waves are not a peculiarity of electrons.",
        he: "עמנואל אסטרמן ואוטו שטרן מקבלים עקיפה של אטומי הליום מגביש. גלי חומר אינם ייחודיים לאלקטרונים.",
      },
    },
    {
      year: "1976–1989",
      title: { en: "One electron at a time", he: "אלקטרון אחד בכל פעם" },
      text: {
        en: "Pier Giorgio Merli, GianFranco Missiroli and Giulio Pozzi, and later [[person:akira-tonomura|Akira Tonomura]]'s group, record fringes growing from single electrons.",
        he: "פייר ג׳ורג׳ו מרלי, ג׳אנפרנקו מיסירולי וג׳וליו פוצי, ומאוחר יותר הקבוצה של [[person:akira-tonomura|אקירה טונומורה]], מתעדים פסים שנבנים מאלקטרונים בודדים.",
      },
    },
    {
      year: "1995",
      title: { en: "Many atoms, one wave", he: "אטומים רבים, גל אחד" },
      text: {
        en: "Eric Cornell and Carl Wieman make a Bose–Einstein condensate of about 2000 rubidium atoms. Wolfgang Ketterle, working with sodium, later lets two condensates overlap and sees clear interference stripes.",
        he: "אריק קורנל וקרל וימן יוצרים עיבוי בוז–איינשטיין של כ־2000 אטומי רובידיום. וולפגנג קטרלה, שעובד עם נתרן, נותן מאוחר יותר לשני עיבויים לחפוף ורואה פסי התאבכות ברורים.",
      },
    },
    {
      year: "2026",
      title: { en: "Clusters of 7000 atoms", he: "צבירים של 7000 אטומים" },
      text: {
        en: "Interference of sodium clusters heavier than 170,000 atomic mass units is reported in *Nature*. We found no heavier case as of December 2026.",
        he: "ב־*Nature* מדווחת התאבכות של צבירי נתרן כבדים מ־170,000 יחידות מסה אטומית. נכון לדצמבר 2026 לא מצאנו מקרה כבד יותר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a matter wave in simple terms?", he: "מהו גל חומר במילים פשוטות?" },
      answer: {
        en: "It is the wave that tells where a particle is likely to be found. Particles such as electrons spread and interfere like waves on their way, and arrive like particles, one whole dot at a time.",
        he: "זהו הגל שאומר היכן סביר למצוא חלקיק. חלקיקים כמו אלקטרונים מתפשטים ומתאבכים כמו גלים בדרכם, ומגיעים כמו חלקיקים, נקודה שלמה אחת בכל פעם.",
      },
    },
    {
      question: { en: "Is a matter wave a real, physical wave?", he: "האם גל חומר הוא גל פיזיקלי אמיתי?" },
      answer: {
        en: "Its effects are real: it interferes, and microscopes depend on it. But it is not a vibration of any substance, and the wave itself cannot be measured directly, only the probabilities it gives. Physicists still disagree about what more should be said.",
        he: "התופעות שלו אמיתיות: הוא מתאבך, ומיקרוסקופים נשענים עליו. אבל הוא אינו תנודה של חומר כלשהו, ואת הגל עצמו אי אפשר למדוד ישירות, רק את ההסתברויות שהוא נותן. פיזיקאים עדיין חלוקים בשאלה מה עוד יש לומר עליו.",
      },
    },
    {
      question: { en: "Are matter waves electromagnetic waves?", he: "האם גלי חומר הם גלים אלקטרומגנטיים?" },
      answer: {
        en: "No. A light wave is a changing electric and magnetic field and moves at the speed of light. A matter wave belongs to a particle with rest mass, moves more slowly, and exists for particles without charge too, such as neutrons.",
        he: "לא. גל אור הוא שדה חשמלי ומגנטי משתנה, והוא נע במהירות האור. גל חומר שייך לחלקיק עם מסת מנוחה, נע לאט יותר, וקיים גם לחלקיקים בלי מטען, כמו נייטרונים.",
      },
    },
    {
      question: { en: "Do matter waves travel faster than light?", he: "האם גלי חומר נעים מהר יותר מהאור?" },
      answer: {
        en: "The packet that carries the particle never does. The crests inside it can, if the rest energy is counted in the frequency: they move at c²/v. They carry no energy and no message.",
        he: "החבילה שנושאת את החלקיק, לעולם לא. הפסגות שבתוכה יכולות, אם אנרגיית המנוחה נספרת בתדירות: הן נעות ב־⁦c²/v⁩. הן אינן נושאות אנרגיה ואינן נושאות מסר.",
      },
    },
    {
      question: { en: "Who discovered matter waves?", he: "מי גילה את גלי החומר?" },
      answer: {
        en: "Louis de Broglie proposed them in 1923 and received the Nobel Prize in 1929. Davisson and Germer, and independently G. P. Thomson, found them in experiments with electrons in 1927; Davisson and Thomson shared the prize of 1937.",
        he: "לואי דה ברויי הציע אותם ב־1923 וקיבל את פרס נובל ב־1929. דייוויסון וגרמר, ובאופן בלתי תלוי ג׳ פ׳ תומסון, מצאו אותם בניסויים באלקטרונים ב־1927; דייוויסון ותומסון חלקו את הפרס של 1937.",
      },
    },
  ],
  related: [
    "de-broglie-wavelength",
    "wave-particle-duality",
    "probability-amplitude",
    "electron-diffraction",
    "wave-packet",
    "matter-wave-interferometry",
    "phase-velocity",
    "standing-wave",
  ],
  links: [
    {
      url: "https://fondationlouisdebroglie.org/LDB-oeuvres/LDB-oeuvres-a/TAP1923_10Sept.pdf",
      label: { en: "L. de Broglie, Ondes et quanta, 10 September 1923", he: "ל׳ דה ברויי, גלים וקוונטים, 10 בספטמבר 1923 (בצרפתית)" },
      publisher: "Fondation Louis de Broglie",
    },
    {
      url: "https://www.nobelprize.org/uploads/2016/04/broglie-lecture.pdf",
      label: { en: "L. de Broglie, The wave nature of the electron, Nobel lecture (1929)", he: "ל׳ דה ברויי, הטבע הגלי של האלקטרון, הרצאת הנובל (1929)" },
      publisher: "Nobel Foundation",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/stern-lecture.pdf",
      label: { en: "O. Stern, The method of molecular rays, Nobel lecture (1946)", he: "א׳ שטרן, שיטת הקרניים המולקולריות, הרצאת הנובל (1946)" },
      publisher: "Nobel Foundation",
    },
    {
      url: "https://arxiv.org/abs/1210.6243",
      label: { en: "R. Bach et al., Controlled double-slit electron diffraction", he: "ר׳ באך ועמיתיו, עקיפת אלקטרונים מבוקרת בשני סדקים" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/0712.3703",
      label: { en: "A. D. Cronin, J. Schmiedmayer and D. E. Pritchard, Atom interferometers", he: "א׳ ד׳ קרונין, י׳ שמידמאייר וד׳ א׳ פריצ׳רד, אינטרפרומטרים אטומיים" },
      publisher: "arXiv",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/2001/press-release/",
      label: { en: "The Nobel Prize in Physics 2001: Bose–Einstein condensation", he: "פרס נובל לפיזיקה 2001: עיבוי בוז–איינשטיין" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://www.nature.com/articles/s41586-025-09917-9",
      label: { en: "Probing quantum mechanics with nanoparticle matter-wave interferometry (2026)", he: "בחינת מכניקת הקוונטים באינטרפרומטריית גלי חומר של ננו־חלקיקים (2026)" },
      publisher: "Nature",
    },
  ],
};
