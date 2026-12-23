import type { TermArticle } from "./types";

export const waveParticleDuality: TermArticle = {
  seo: {
    title: { en: "What Is Wave–Particle Duality? Meaning and Evidence", he: "מהי דואליות גל–חלקיק? המשמעות והראיות" },
    description: { en: "Light and matter spread and interfere like waves, yet are always detected as whole particles. What wave–particle duality means, the evidence and the myths.", he: "אור וחומר מתפשטים ומתאבכים כמו גלים, ובכל זאת מתגלים תמיד כחלקיקים שלמים. מהי דואליות גל–חלקיק, מהן הראיות ואילו מיתוסים נקשרו בה." },
  },
  definition: [
    {
      en: "Wave–particle duality is the fact that light and matter show wave behaviour and particle behaviour. They spread out, bend and interfere as waves do. But whenever they are detected, they give up their energy in whole portions, one at a time, as particles do. It is true of light, electrons, neutrons, atoms and large molecules.",
      he: "דואליות גל–חלקיק היא העובדה שאור וחומר מתנהגים גם כגלים וגם כחלקיקים. הם מתפשטים, מתעקמים סביב מכשולים ומתאבכים, כמו גלים. אבל בכל פעם שמגלים אותם, הם מוסרים את האנרגיה שלהם במנות שלמות, אחת בכל פעם, כמו חלקיקים. זה נכון לאור, לאלקטרונים, לנייטרונים, לאטומים ולמולקולות גדולות.",
    },
    {
      en: "Two short formulas join the two sides: $E = h\\nu$ and $p = h/\\lambda$. Energy $E$ and momentum $p$ belong to the particle, frequency $\\nu$ and [[term:wavelength|wavelength]] $\\lambda$ to the wave. The [[term:planck-constant|Planck constant]] $h$ converts one into the other, and it is the same for everything.",
      he: "שתי נוסחאות קצרות מחברות בין שני הצדדים: $E = h\\nu$ ו־$p = h/\\lambda$. האנרגיה $E$ והתנע $p$ שייכים לחלקיק, התדירות $\\nu$ ו[[term:wavelength|אורך הגל]] $\\lambda$ שייכים לגל. [[term:planck-constant|קבוע פלאנק]] $h$ מתרגם מצד אחד לאחר, והוא זהה לכול.",
    },
    {
      en: "The word *duality* is older than the theory that explains it. Quantum mechanics does not switch between two pictures. It has one kind of object and one rule: a wave gives the probabilities, and each detection is a single whole event.",
      he: "המילה *דואליות* ותיקה מהתאוריה שמסבירה אותה. מכניקת הקוונטים אינה מדלגת בין שתי תמונות. יש בה סוג אחד של עצמים וכלל אחד: גל נותן את ההסתברויות, וכל גילוי הוא אירוע אחד ושלם.",
    },
    {
      scene: "ElectronBuildupScene",
      caption: {
        en: "Both sides of duality in one experiment. Each electron lands as one dot at a place nobody can predict: that is the particle. Thousands of dots gather into fringes: that is the wave. Cover one slit, and the fringes go.",
        he: "שני הצדדים של הדואליות בניסוי אחד. כל אלקטרון נוחת כנקודה אחת, במקום שאיש אינו יכול לחזות: זה החלקיק. אלפי נקודות מצטברות לפסים: זה הגל. כסו סדק אחד, והפסים נעלמים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Light: a wave that arrives in pieces", he: "אור: גל שמגיע במנות" },
      blocks: [
        {
          en: "In 1801 [[person:thomas-young|Thomas Young]] showed that light interferes. Two beams can meet and leave darkness, which waves can do and streams of pellets cannot. A century of optics confirmed it, and nothing found since has taken it back.",
          he: "ב־1801 הראה [[person:thomas-young|תומאס יאנג]] שאור מתאבך. שתי אלומות יכולות להיפגש ולהשאיר חושך. גלים מסוגלים לכך, זרמים של כדוריות לא. מאה שנות אופטיקה אישרו זאת, ושום דבר שהתגלה מאז לא ביטל את המסקנה.",
        },
        {
          en: "Then light was caught doing something else. When it knocks electrons out of a metal, the energy of each electron depends on the colour of the light and not on its brightness. Below a certain frequency no electrons come out, however strong the lamp. [[person:albert-einstein|Albert Einstein]] explained this in 1905: light hands over its energy in portions of $h\\nu$. They are now called [[term:photon|photons]].",
          he: "ואז נתפס האור בהתנהגות אחרת. כשאור עוקר אלקטרונים ממתכת, האנרגיה של כל אלקטרון תלויה בצבע האור ולא בבהירותו. מתחת לתדירות מסוימת לא יוצא אף אלקטרון, חזקה ככל שתהיה המנורה. [[person:albert-einstein|אלברט איינשטיין]] הסביר זאת ב־1905: האור מוסר את האנרגיה שלו במנות של $h\\nu$. היום קוראים להן [[term:photon|פוטונים]].",
        },
        {
          scene: "PhotoelectricBenchScene",
          caption: {
            en: "Light gives its energy to electrons in portions of hν. Choose a metal and a frequency. Below the metal's limit even full intensity frees no electron. Above it, more light means more electrons, not faster ones.",
            he: "אור מוסר לאלקטרונים אנרגיה במנות של ⁦hν⁩. בחרו מתכת ותדירות. מתחת לסף של המתכת, גם עוצמה מלאה אינה משחררת אף אלקטרון. מעליו, יותר אור פירושו יותר אלקטרונים, לא אלקטרונים מהירים יותר.",
          },
        },
        {
          en: "The portions also carry momentum. In 1923 [[person:arthur-compton|Arthur Compton]] explained the change in the wavelength of X-rays scattered by electrons as a collision, in which a photon with momentum $h/\\lambda$ strikes one electron. This is the [[term:compton-shift|Compton shift]].",
          he: "המנות נושאות גם תנע. ב־1923 הסביר [[person:arthur-compton|ארתור קומפטון]] את השינוי באורך הגל של קרני רנטגן המתפזרות מאלקטרונים כהתנגשות: פוטון בעל תנע $h/\\lambda$ פוגע באלקטרון אחד. זוהי [[term:compton-shift|הסטת קומפטון]].",
        },
        {
          en: "Can one photon do both? In 1986 Philippe Grangier, Gérard Roger and Alain Aspect at Orsay tested it with a source that gave photons one at a time. At a half-silvered mirror a photon was found on one side or on the other, far more rarely on both than any wave that splits would allow. The same photons, sent along two paths that were joined again, made fringes with a visibility above 98 %.",
          he: "האם פוטון אחד יכול לעשות את שני הדברים? ב־1986 בדקו זאת פיליפ גרנז׳יה, ז׳רר רוז׳ה ואלן אספה באורסה, עם מקור שנתן פוטונים אחד־אחד. במראה חצי־מחזירה נמצא הפוטון בצד אחד או בצד האחר. בשני הצדדים יחד הוא נמצא לעיתים נדירות בהרבה ממה שהיה מתיר גל שמתפצל. אותם פוטונים, כשנשלחו בשני מסלולים שחוברו מחדש, יצרו פסים בנראות של יותר מ־98 אחוז.",
        },
      ],
    },
    {
      title: { en: "Matter: particles that interfere", he: "חומר: חלקיקים שמתאבכים" },
      blocks: [
        {
          en: "With electrons the story ran the other way. They were known as particles, with a mass and a charge. In 1923 and 1924 [[person:louis-de-broglie|Louis de Broglie]] proposed that they too have a wavelength, $\\lambda = h/p$, by the same formula as light. In 1927 [[person:clinton-davisson|Clinton Davisson]] and [[person:lester-germer|Lester Germer]], and independently [[person:george-paget-thomson|G. P. Thomson]], found [[term:electron-diffraction|electrons diffracted by crystals]] just as he had said.",
          he: "באלקטרונים הסיפור התנהל בכיוון ההפוך. הם היו מוכרים כחלקיקים, בעלי מסה ומטען. ב־1923 וב־1924 הציע [[person:louis-de-broglie|לואי דה ברויי]] שגם להם יש אורך גל, $\\lambda = h/p$, לפי אותה נוסחה כמו לאור. ב־1927 מצאו [[person:clinton-davisson|קלינטון דייוויסון]] ו[[person:lester-germer|לסטר גרמר]], ובאופן בלתי תלוי [[person:george-paget-thomson|ג׳ורג׳ פאג׳ט תומסון]], [[term:electron-diffraction|עקיפה של אלקטרונים בגבישים]], בדיוק כפי שאמר.",
        },
        {
          en: "Electrons are not a special case. Neutrons, atoms and molecules have been made to interfere, and in 2026 so were clusters of more than 7000 sodium atoms. [[term:matter-wave-interferometry|Matter-wave interferometry]] tells how.",
          he: "האלקטרונים אינם מקרה מיוחד. גם נייטרונים, אטומים ומולקולות הובאו להתאבכות, וב־2026 גם צבירים של יותר מ־7000 אטומי נתרן. איך עושים זאת מסופר בערך [[term:matter-wave-interferometry|אינטרפרומטריה של גלי חומר]].",
        },
        {
          scene: "WavelengthEnergyScene",
          caption: {
            en: "One formula, λ = h/p, for light and for matter. The graph shows the wavelength of an electron, a neutron, a C₆₀ molecule and light at the same energy. At high energy the electron's line bends to join the line of light.",
            he: "נוסחה אחת, ⁦λ = h/p⁩, לאור ולחומר. הגרף מראה את אורך הגל של אלקטרון, של נייטרון, של מולקולת ⁦C₆₀⁩ ושל אור באותה אנרגיה. באנרגיה גבוהה הקו של האלקטרון מתכופף ומתחבר לקו של האור.",
          },
        },
        { heading: { en: "Why we do not see it in daily life", he: "מדוע איננו רואים זאת בחיי היום־יום" } },
        {
          en: "Planck's constant is tiny, so anything heavy has a very short wavelength. A ball of 145 grams at 40 metres a second has $10^{-34}$ m, far less than an atomic nucleus. No slit is fine enough to show its fringes. Large things are also struck all the time by air and light, and each hit leaves a trace of where they are. That alone is enough to destroy interference.",
          he: "קבוע פלאנק זעיר, ולכן לכל דבר כבד יש אורך גל קצר מאוד. לכדור של 145 גרם במהירות 40 מטרים בשנייה יש אורך גל של $10^{-34}$ m, הרבה פחות מגרעין של אטום. שום סדק אינו צר מספיק כדי להראות את הפסים שלו. ועוד: אוויר ואור פוגעים בגופים גדולים כל הזמן, וכל פגיעה משאירה עקבות של המקום שבו הם נמצאים. די בכך כדי להרוס את ההתאבכות.",
        },
      ],
    },
    {
      title: { en: "What quantum mechanics says", he: "מה אומרת מכניקת הקוונטים" },
      blocks: [
        {
          en: "The theory of the 1920s settled how the two sides fit. For every way in which something can happen there is a complex number, the [[term:probability-amplitude|probability amplitude]]. Amplitudes spread, add and cancel as waves do. The square of the total is the chance of a detection. What is detected is always the whole thing: one electron with all its mass and charge, one photon with all its energy.",
          he: "התאוריה של שנות העשרים יישבה את שני הצדדים. לכל דרך שבה דבר יכול לקרות מתאים מספר מרוכב, [[term:probability-amplitude|משרעת ההסתברות]]. המשרעות מתפשטות, מתחברות ומתבטלות כמו גלים. ריבוע הגודל של הסכום הוא ההסתברות לגילוי. ומה שמתגלה הוא תמיד הדבר השלם: אלקטרון אחד עם כל המסה והמטען שלו, פוטון אחד עם כל האנרגיה שלו.",
        },
        {
          en: "So the wave is not a thin cloud of electron, and the particle does not ride along a hidden track that the formulas mention. The wave describes the chances, and it describes them for a single particle. The fringes appear even when the particles pass so rarely that there is only one in the apparatus.",
          he: "לכן הגל אינו ענן דליל של אלקטרון, והחלקיק אינו נוסע במסלול נסתר שמופיע בנוסחאות. הגל מתאר את ההסתברויות, והוא מתאר אותן עבור חלקיק יחיד. הפסים מופיעים גם כשהחלקיקים עוברים לעיתים כה רחוקות, שיש רק אחד מהם במערכת.",
        },
        {
          en: "Wave and particle behaviour can be traded against each other. If a trace exists that could tell which slit was used, the fringes fade, and with a perfect trace they are gone. The cause is that the two ways have left different traces, and different outcomes do not interfere; see [[term:which-path-information|which-path information]]. Partial traces give partial fringes, so the change is gradual.",
          he: "התנהגות של גל והתנהגות של חלקיק באות זו על חשבון זו. אם קיימים עקבות שיכולים לגלות באיזה סדק עבר החלקיק, הפסים דוהים, ואם העקבות חד־משמעיים, הפסים נעלמים. הסיבה היא ששתי הדרכים השאירו עקבות שונים, ותוצאות שונות אינן מתאבכות; ראו [[term:which-path-information|מידע על המסלול]]. עקבות חלקיים משאירים פסים חלקיים, ולכן המעבר הדרגתי.",
        },
        {
          en: "[[person:niels-bohr|Niels Bohr]] made this the heart of his idea of [[term:complementarity|complementarity]] in 1927. Within ten years he had quietly stopped setting wave against particle, historians note, and spoke of other pairs. One reason is plain from the first figure: single dots and fringes turn up in the same experiment.",
          he: "ב־1927 הציב [[person:niels-bohr|נילס בור]] את הרעיון הזה בלב ה[[term:complementarity|קומפלמנטריות]] שלו. היסטוריונים מציינים שבתוך עשר שנים הוא חדל בשקט להעמיד גל מול חלקיק, ודיבר על זוגות אחרים. סיבה אחת נראית כבר באיור הראשון: נקודות בודדות ופסים מופיעים באותו ניסוי עצמו.",
        },
      ],
    },
    {
      title: { en: "What duality does not mean", he: "מה הדואליות אינה אומרת" },
      blocks: [
        {
          en: "**It does not mean that a mind decides.** The fringes vanish if the path is recorded, whether or not anybody reads the record. A detector, a stray gas molecule or an emitted photon will do.",
          he: "**היא אינה אומרת שתודעה מכריעה.** הפסים נעלמים אם המסלול נרשם, בין שמישהו קורא את הרישום ובין שלא. די בגלאי, במולקולת גז תועה או בפוטון שנפלט.",
        },
        {
          en: "**It does not mean that an electron turns from one thing into another.** Nothing changes its nature on the way. The same rules apply before the slits, at the slits and on the screen.",
          he: "**היא אינה אומרת שאלקטרון הופך מדבר אחד לדבר אחר.** שום דבר אינו משנה את טבעו בדרך. אותם כללים חלים לפני הסדקים, בסדקים ועל המסך.",
        },
        {
          en: "**It does not mean that everything is possible.** The place of one dot cannot be predicted, but the pattern of many can, and with great precision.",
          he: "**היא אינה אומרת שהכול אפשרי.** את מקומה של נקודה אחת אי אפשר לחזות, אבל את התבנית של נקודות רבות אפשר, ובדיוק רב.",
        },
        {
          en: "**It does not settle what is real.** Is the wave a thing in the world, or a tool for working out chances? Does the particle have a path that we cannot know? Physicists give different answers, and the interpretations they defend agree on every result described here. Duality is a summary of experiments. It is not evidence for one of these views.",
          he: "**היא אינה מכריעה מהו הדבר הממשי.** האם הגל הוא דבר שקיים בעולם, או כלי לחישוב הסתברויות? האם לחלקיק יש מסלול שאיננו יכולים לדעת? פיזיקאים עונים על כך תשובות שונות, והפרשנויות שהם מגינים עליהן מסכימות על כל תוצאה שתוארה כאן. הדואליות היא סיכום של ניסויים. היא אינה ראיה לטובת אחת הפרשנויות.",
        },
        {
          en: "To see it for yourself, send electrons, neutrons, helium or C₆₀ through two slits in the [[/play/matter-wave-lab|Matter Wave Lab]]. The [[/quantum/the-double-slit-one-at-a-time|topic on the double slit]] works through the rule for the probabilities.",
          he: "כדי לראות זאת בעצמכם, שלחו אלקטרונים, נייטרונים, הליום או ⁦C₆₀⁩ דרך שני סדקים ב[[/play/matter-wave-lab|מעבדת גלי החומר]]. [[/quantum/the-double-slit-one-at-a-time|הפרק על שני הסדקים]] מפתח צעד אחר צעד את הכלל שנותן את ההסתברויות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E = h\\nu",
      text: { en: "Energy of the particle and frequency of the wave. h is 6.626 × 10⁻³⁴ joule-seconds.", he: "האנרגיה של החלקיק והתדירות של הגל. ⁦h⁩ הוא ⁦6.626 × 10⁻³⁴⁩ ג׳אול־שנייה." },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "p = \\frac{h}{\\lambda} \\quad\\Longleftrightarrow\\quad \\lambda = \\frac{h}{p}",
      text: { en: "Momentum of the particle and wavelength of the wave. The same relation holds for light and matter.", he: "התנע של החלקיק ואורך הגל של הגל. אותו קשר נכון לאור ולחומר." },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
    {
      tex: "P = |\\psi_1 + \\psi_2|^2",
      text: { en: "The chance of a detection when two ways are open and leave no trace: add the amplitudes, then square. The square makes the chance, the sum makes the fringes.", he: "ההסתברות לגילוי כששתי דרכים פתוחות ואינן משאירות עקבות: מחברים את המשרעות, ואז מעלים בריבוע. הריבוע נותן את ההסתברות, הסכום נותן את הפסים." },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "D^2 + V^2 \\le 1",
      text: { en: "How far the two sides exclude each other. D says how well the path can be known, V how strong the fringes are; both run from 0 to 1.", he: "עד כמה שני הצדדים מוציאים זה את זה. ⁦D⁩ אומר באיזו ודאות אפשר לדעת את המסלול, ⁦V⁩ כמה חזקים הפסים; שניהם נעים מ־0 עד 1." },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
  ],
  table: {
    title: { en: "Which side shows in which experiment", he: "איזה צד מתגלה באיזה ניסוי" },
    intro: { en: "The last row but one shows both at once, and it is no exception: look closely at any interference pattern made by weak light or matter, and it consists of single detections.", he: "השורה שלפני האחרונה מראה את שני הצדדים בבת אחת, והיא אינה יוצאת דופן: הביטו מקרוב בכל תבנית התאבכות שנוצרה באור חלש או באלומת חומר חלשה, ותראו שהיא עשויה מגילויים בודדים." },
    header: [
      { en: "Experiment", he: "ניסוי" },
      { en: "With", he: "במה" },
      { en: "What is seen", he: "מה רואים" },
      { en: "Side", he: "הצד" },
    ],
    rows: [
      [{ en: "Young's interference, 1801", he: "ההתאבכות של יאנג, 1801" }, { en: "light", he: "אור" }, { en: "bright and dark fringes", he: "פסים בהירים וכהים" }, { en: "wave", he: "גל" }],
      [{ en: "Photoelectric effect, explained 1905", he: "האפקט הפוטואלקטרי, הוסבר ב־1905" }, { en: "light", he: "אור" }, { en: "energy taken up in portions hν", he: "אנרגיה שנקלטת במנות של ⁦hν⁩" }, { en: "particle", he: "חלקיק" }],
      [{ en: "Compton scattering, 1923", he: "פיזור קומפטון, 1923" }, { en: "X-rays", he: "קרני רנטגן" }, { en: "a collision with one electron", he: "התנגשות עם אלקטרון אחד" }, { en: "particle", he: "חלקיק" }],
      [{ en: "Crystal diffraction, 1927", he: "עקיפה בגביש, 1927" }, { en: "electrons", he: "אלקטרונים" }, { en: "strong beams at angles set by h/p", he: "אלומות חזקות בזוויות שקובע ⁦h/p⁩" }, { en: "wave", he: "גל" }],
      [{ en: "Beam splitter, 1986", he: "מפצל אלומה, 1986" }, { en: "single photons", he: "פוטונים בודדים" }, { en: "found on one side or the other", he: "נמצאים בצד אחד או בצד האחר" }, { en: "particle", he: "חלקיק" }],
      [{ en: "Build-up of a pattern, 1989", he: "תבנית שנבנית בהדרגה, 1989" }, { en: "single electrons", he: "אלקטרונים בודדים" }, { en: "whole dots that form fringes", he: "נקודות שלמות שיוצרות פסים" }, { en: "both", he: "שניהם" }],
      [{ en: "Three laser gratings, 2026", he: "שלושה סריגי לייזר, 2026" }, { en: "clusters of over 7000 atoms", he: "צבירים של יותר מ־7000 אטומים" }, { en: "fringes in the count of clusters", he: "פסים בספירת הצבירים" }, { en: "wave", he: "גל" }],
    ],
  },
  timeline: [
    {
      year: "1801",
      title: { en: "Light interferes", he: "אור מתאבך" },
      text: { en: "[[person:thomas-young|Thomas Young]] revives the wave theory of light. [[person:isaac-newton|Newton]] had favoured particles, [[person:christiaan-huygens|Huygens]] waves.", he: "[[person:thomas-young|תומאס יאנג]] מחזיר לחיים את תורת הגלים של האור. [[person:isaac-newton|ניוטון]] העדיף חלקיקים, [[person:christiaan-huygens|הויגנס]] גלים." },
    },
    {
      year: "1905",
      title: { en: "Portions of light", he: "מנות של אור" },
      text: { en: "[[person:albert-einstein|Einstein]] explains the photoelectric effect by energy quanta of size hν.", he: "[[person:albert-einstein|איינשטיין]] מסביר את האפקט הפוטואלקטרי בקוונטי אנרגיה בגודל ⁦hν⁩." },
    },
    {
      year: "1909",
      title: { en: "A fusion is foretold", he: "מיזוג שנחזה מראש" },
      text: { en: "In Salzburg Einstein says that the next stage of physics will bring “a theory of light that can be understood as a kind of fusion of the wave and emission theories of light”.", he: "בזלצבורג אומר איינשטיין שהשלב הבא של הפיזיקה יביא ״תאוריה של האור שאפשר להבין אותה כמעין מיזוג של תורת הגלים ותורת הפליטה של האור״." },
    },
    {
      year: "1923–1924",
      title: { en: "Matter joins in", he: "גם החומר מצטרף" },
      text: { en: "[[person:louis-de-broglie|Louis de Broglie]] gives every particle a wavelength, first in short notes and then in his thesis.", he: "[[person:louis-de-broglie|לואי דה ברויי]] נותן לכל חלקיק אורך גל, תחילה במאמרים קצרים ואחר כך בתזה שלו." },
    },
    {
      year: "1927",
      title: { en: "Electron waves, and complementarity", he: "גלי אלקטרונים וקומפלמנטריות" },
      text: { en: "Crystals diffract electrons in New York and Aberdeen. In September [[person:niels-bohr|Bohr]] presents complementarity at Como.", he: "בניו יורק ובאברדין מתגלה עקיפה של אלקטרונים בגבישים. בספטמבר מציג [[person:niels-bohr|בור]] בקומו את הקומפלמנטריות." },
    },
    {
      year: "1986",
      title: { en: "One photon, both tests", he: "פוטון אחד, שני המבחנים" },
      text: { en: "Grangier, Roger and Aspect show with the same source that single photons do not divide at a beam splitter and do interfere.", he: "גרנז׳יה, רוז׳ה ואספה מראים, עם אותו מקור, שפוטונים בודדים אינם מתחלקים במפצל אלומה, ושהם כן מתאבכים." },
    },
    {
      year: "1989",
      title: { en: "Dot by dot", he: "נקודה אחר נקודה" },
      text: { en: "[[person:akira-tonomura|Akira Tonomura]]'s group at Hitachi publishes pictures of fringes growing from 10 to 70,000 single electrons. A group in Bologna had filmed single electrons behind a biprism in the 1970s.", he: "הקבוצה של [[person:akira-tonomura|אקירה טונומורה]] בהיטאצ׳י מפרסמת תמונות של פסים שנבנים מ־10 ועד 70,000 אלקטרונים בודדים. קבוצה בבולוניה הסריטה אלקטרונים בודדים מאחורי דו־מנסרה כבר בשנות ה־70." },
    },
  ],
  questions: [
    {
      question: { en: "What is wave–particle duality in simple words?", he: "מהי דואליות גל–חלקיק במילים פשוטות?" },
      answer: { en: "Light and matter travel like waves and arrive like particles. They can take several ways at once and interfere, but every detection finds one whole photon or electron at one spot.", he: "אור וחומר נעים כמו גלים ומגיעים כמו חלקיקים. הם יכולים לעבור בכמה דרכים בבת אחת ולהתאבך, אבל כל גילוי מוצא פוטון שלם אחד או אלקטרון שלם אחד, בנקודה אחת." },
    },
    {
      question: { en: "Is an electron a wave or a particle?", he: "האם אלקטרון הוא גל או חלקיק?" },
      answer: { en: "Neither, in the everyday sense. It is a quantum object: its chances spread as a wave, and it is always found whole. Water waves and grains of sand each share only a part of this.", he: "לא זה ולא זה, במובן היומיומי של המילים. הוא עצם קוונטי: ההסתברויות שלו מתפשטות כגל, והוא נמצא תמיד שלם. לגלי מים ולגרגירי חול יש רק חלק מהתכונות האלה." },
    },
    {
      question: { en: "Does looking at a particle turn it from a wave into a particle?", he: "האם עצם ההסתכלות הופכת חלקיק מגל לחלקיק?" },
      answer: { en: "Looking has nothing to do with it. Any physical record of the path, read or unread, removes the interference between the paths. After that the particle still has a wavelength and can interfere again elsewhere.", he: "להסתכלות אין קשר לזה. כל רישום פיזיקלי של המסלול, בין שנקרא ובין שלא, מבטל את ההתאבכות בין המסלולים. גם אחרי כן יש לחלקיק אורך גל, והוא יכול להתאבך שוב במקום אחר." },
    },
    {
      question: { en: "Who discovered wave–particle duality?", he: "מי גילה את דואליות גל–חלקיק?" },
      answer: { en: "No single person. Einstein introduced light quanta in 1905 and called for a fusion of the two theories in 1909, and de Broglie extended the idea to matter in 1923. Davisson, Germer and G. P. Thomson confirmed it for electrons in 1927.", he: "לא אדם אחד. איינשטיין הציג את קוונטי האור ב־1905 וקרא ב־1909 למזג את שתי התורות, ודה ברויי הרחיב את הרעיון אל החומר ב־1923. דייוויסון, גרמר וג׳ורג׳ פאג׳ט תומסון אישרו אותו לאלקטרונים ב־1927." },
    },
    {
      question: { en: "Do people have a wavelength?", he: "האם לבני אדם יש אורך גל?" },
      answer: { en: "The formula gives one for any moving mass. For a person of 70 kg walking at 1.4 m/s it is about 7 × 10⁻³⁶ m, and no experiment could show it.", he: "הנוסחה נותנת אורך גל לכל מסה שנעה. לאדם של ⁦70 kg⁩ שהולך במהירות ⁦1.4 m/s⁩ הוא כ־⁦7 × 10⁻³⁶ m⁩, ושום ניסוי לא יוכל להראות אותו." },
    },
    {
      question: { en: "Is wave–particle duality still accepted?", he: "האם דואליות גל–חלקיק עדיין מקובלת?" },
      answer: { en: "The experiments are beyond doubt. The phrase is less used in research, because quantum mechanics describes both sides with one set of rules and needs no switch between pictures.", he: "הניסויים אינם מוטלים בספק. הביטוי עצמו נפוץ פחות במחקר, כי מכניקת הקוונטים מתארת את שני הצדדים בקבוצה אחת של כללים ואינה צריכה לעבור מתמונה לתמונה." },
    },
  ],
  related: [
    "matter-wave",
    "photon",
    "de-broglie-wavelength",
    "complementarity",
    "which-path-information",
    "probability-amplitude",
    "photoelectric-effect",
    "double-slit-diffraction",
  ],
  links: [
    {
      url: "https://plato.stanford.edu/entries/qm-copenhagen/",
      label: { en: "Copenhagen interpretation: how Bohr's view of waves and particles changed", he: "פרשנות קופנהגן: איך השתנתה תפיסתו של בור על גלים וחלקיקים" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week1/GrangierSinglePhoton1986.pdf",
      label: { en: "P. Grangier, G. Roger and A. Aspect, single photons on a beam splitter (1986)", he: "פ׳ גרנז׳יה, ז׳ רוז׳ה וא׳ אספה, פוטונים בודדים במפצל אלומה (1986)" },
      publisher: "Europhysics Letters",
    },
    {
      url: "https://doi.org/10.1119/1.16104",
      label: { en: "A. Tonomura et al., Demonstration of single-electron buildup of an interference pattern (1989)", he: "א׳ טונומורה ועמיתיו, הדגמה של תבנית התאבכות שנבנית מאלקטרונים בודדים (1989)" },
      publisher: "American Journal of Physics",
    },
    {
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4617474/",
      label: { en: "R. Rosa, The Merli–Missiroli–Pozzi two-slit electron-interference experiment", he: "ר׳ רוזה, ניסוי התאבכות האלקטרונים של מרלי, מיסירולי ופוצי בשני סדקים" },
      publisher: "Physics in Perspective",
    },
    {
      url: "https://www.informationphilosopher.com/books/einstein/Wave-Particle.pdf",
      label: { en: "Einstein's Salzburg lecture of 1909, quoted with commentary", he: "הרצאת זלצבורג של איינשטיין מ־1909, ציטוטים ופירוש" },
      publisher: "The Information Philosopher",
    },
    {
      url: "https://www.nature.com/articles/s41586-025-09917-9",
      label: { en: "Probing quantum mechanics with nanoparticle matter-wave interferometry (2026)", he: "בחינת מכניקת הקוונטים באינטרפרומטריית גלי חומר של ננו־חלקיקים (2026)" },
      publisher: "Nature",
    },
    {
      url: "https://en.wikipedia.org/wiki/Wave%E2%80%93particle_duality",
      label: { en: "Wave–particle duality", he: "דואליות גל–חלקיק" },
      publisher: "Wikipedia",
    },
  ],
};
