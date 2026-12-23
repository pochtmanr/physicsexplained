import type { TermArticle } from "./types";

export const photon: TermArticle = {
  seo: {
    title: {
      en: "What Is a Photon? Energy, Momentum and Spin of Light",
      he: "מהו פוטון? אנרגיה, תנע וספין של האור",
    },
    description: {
      en: "What a photon is, how much energy and momentum it carries, why it has no mass, and which experiments showed that light really comes in quanta.",
      he: "מהו פוטון, כמה אנרגיה ותנע הוא נושא, מדוע אין לו מסה, ואילו ניסויים הראו שהאור באמת מגיע בקוונטים.",
    },
  },
  definition: [
    {
      en: "A photon is the smallest amount of light: one quantum of the electromagnetic field. Light of frequency $\\nu$ is absorbed and emitted only in whole photons, each carrying the energy $E = h\\nu$ and a momentum $p = h/\\lambda$ along its direction of travel.",
      he: "פוטון הוא הכמות הקטנה ביותר של אור: קוונט אחד של השדה האלקטרומגנטי. אור בתדירות $\\nu$ נבלע ונפלט רק בפוטונים שלמים, שכל אחד מהם נושא את האנרגיה $E = h\\nu$ ותנע $p = h/\\lambda$ לאורך כיוון התנועה שלו.",
    },
    {
      en: "Here $h$ is the [[term:planck-constant|Planck constant]]. A photon of red light at 650 nm carries 1.91 [[term:electron-volt|electron volts]], a violet one at 405 nm carries 3.06 eV, and visible light as a whole spans about 1.65 to 3.26 eV. A photon has no rest mass, travels at the [[term:speed-of-light|speed of light]] in vacuum and is never found in pieces: a detector either registers a whole photon or nothing.",
      he: "כאן $h$ הוא [[term:planck-constant|קבוע פלאנק]]. פוטון של אור אדום ב־⁦650 nm⁩ נושא ⁦1.91⁩ [[term:electron-volt|אלקטרון־וולט]], סגול ב־⁦405 nm⁩ נושא ⁦3.06 eV⁩, והאור הנראה כולו משתרע בערך על ⁦1.65⁩ עד ⁦3.26 eV⁩. לפוטון אין מסת מנוחה, הוא נע ב[[term:speed-of-light|מהירות האור]] בריק ולעולם אינו נמצא בחתיכות: גלאי רושם פוטון שלם או כלום.",
    },
    {
      scene: "PhotoelectricBenchScene",
      caption: {
        en: "Photons free electrons one at a time, each with its own energy hν. Raise the intensity and more photons arrive, so more electrons leave, but the largest kinetic energy stays put. Change the frequency and every photon changes, so the electrons do too. Below the threshold of the chosen metal no single photon is enough, however many arrive.",
        he: "פוטונים משחררים אלקטרונים אחד אחד, כל אחד עם האנרגיה שלו ⁦hν⁩. העלו את העוצמה ומגיעים יותר פוטונים, ולכן יוצאים יותר אלקטרונים, אבל האנרגיה הקינטית הגדולה ביותר נשארת במקומה. שנו את התדירות וכל פוטון משתנה, ולכן גם האלקטרונים. מתחת לסף של המתכת שנבחרה אף פוטון בודד אינו מספיק, כמה שלא יגיעו.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Energy in fixed portions", he: "אנרגיה במנות קבועות" },
      blocks: [
        {
          en: "The energy of one photon depends only on its frequency. The brightness of a beam tells you how many photons pass each second, not how big each one is. A 1 mW red laser pointer sends out about $3.3 \\times 10^{15}$ photons every second. With so many, the steps are far too fine to notice, and the beam behaves like the smooth wave of classical [[term:em-spectrum|electromagnetism]].",
          he: "האנרגיה של פוטון אחד תלויה רק בתדירות שלו. הבהירות של אלומה אומרת כמה פוטונים עוברים בכל שנייה, לא כמה גדול כל אחד. מצביע לייזר אדום של ⁦1 mW⁩ שולח כ־$3.3 \\times 10^{15}$ פוטונים בכל שנייה. עם כל כך הרבה, הצעדים עדינים מכדי שיורגשו, והאלומה מתנהגת כמו הגל החלק של [[term:em-spectrum|האלקטרומגנטיות]] הקלאסית.",
        },
        {
          en: "The portions show up when light meets single electrons or atoms. In the [[term:photoelectric-effect|photoelectric effect]] the fastest electrons leave a metal with $h\\nu - \\varphi$, where $\\varphi$ is the [[term:work-function|work function]], whatever the intensity. An atom emits a [[term:spectral-line|spectral line]] at one sharp frequency because each photon carries away the energy difference between two of its [[term:energy-level|energy levels]].",
          he: "המנות מתגלות כשאור פוגש אלקטרונים או אטומים בודדים. ב[[term:photoelectric-effect|אפקט הפוטואלקטרי]] האלקטרונים המהירים ביותר עוזבים מתכת עם $h\\nu - \\varphi$, כאשר $\\varphi$ היא [[term:work-function|פונקציית העבודה]], מה שלא תהיה העוצמה. אטום פולט [[term:spectral-line|קו ספקטרלי]] בתדירות חדה אחת כי כל פוטון נושא את הפרש האנרגיה בין שתיים מ[[term:energy-level|רמות האנרגיה]] שלו.",
        },
        {
          en: "In atomic physics photon energies are given in electron volts. With $hc = 1239.84$ eV·nm, a wavelength in nanometres turns into an energy at once: $E = 1239.84/\\lambda$. The [[/quantum/the-photoelectric-effect|photoelectric effect topic]] works through Einstein's 1905 argument and Millikan's test of it.",
          he: "בפיזיקה אטומית אנרגיות של פוטונים ניתנות באלקטרון־וולט. עם $hc = 1239.84$ eV·nm, אורך גל בננומטרים הופך לאנרגיה מיד: $E = 1239.84/\\lambda$. [[/quantum/the-photoelectric-effect|פרק האפקט הפוטואלקטרי]] עובר על הטיעון של איינשטיין מ־1905 ועל הבדיקה של מיליקן.",
        },
      ],
    },
    {
      title: { en: "Momentum without mass", he: "תנע בלי מסה" },
      blocks: [
        {
          en: "Anything that carries energy at the speed of light also carries momentum. For a photon $p = E/c = h/\\lambda$. [[person:albert-einstein|Einstein]] argued in 1916 that each emission and absorption must hand over this momentum in one direction, and in 1923 [[person:arthur-compton|Arthur Compton]] saw it happen: X-rays bounced off electrons like billiard balls and came out with a longer wavelength.",
          he: "כל דבר שנושא אנרגיה במהירות האור נושא גם תנע. לפוטון $p = E/c = h/\\lambda$. [[person:albert-einstein|איינשטיין]] טען ב־1916 שכל פליטה ובליעה חייבות למסור את התנע הזה בכיוון אחד, וב־1923 [[person:arthur-compton|ארתור קומפטון]] ראה את זה קורה: קרני רנטגן ניתזו מאלקטרונים כמו כדורי ביליארד ויצאו עם אורך גל ארוך יותר.",
        },
        {
          scene: "ComptonCollisionScene",
          caption: {
            en: "One X-ray photon hits one electron, and momentum is shared as vectors. The triangle shows the momenta to scale: the incoming photon's equals the scattered photon's plus the electron's. Set θ to 180° and the photon comes straight back, handing over the most momentum and the longest wavelength shift.",
            he: "פוטון רנטגן אחד פוגע באלקטרון אחד, והתנע מתחלק כווקטורים. המשולש מראה את התנעים בקנה מידה: של הפוטון הנכנס שווה לזה של הפוטון המפוזר ועוד זה של האלקטרון. כוונו את ⁦θ⁩ ל־⁦180°⁩ והפוטון חוזר ישר לאחור, מוסר הכי הרבה תנע ומקבל את הסטת אורך הגל הגדולה ביותר.",
          },
        },
        {
          en: "A photon has no mass, but it still has energy and momentum, linked by $E = pc$. For a particle with mass the full relation is $E^2 = (pc)^2 + (mc^2)^2$; set $m = 0$ and the photon's rule is left. Measurements agree: the [[term:rest-energy|rest energy]] of the photon, if it has any, is below $10^{-18}$ eV.",
          he: "לפוטון אין מסה, אבל עדיין יש לו אנרגיה ותנע, הקשורים ב־$E = pc$. לחלקיק עם מסה הקשר המלא הוא $E^2 = (pc)^2 + (mc^2)^2$; הציבו $m = 0$ ונשאר הכלל של הפוטון. המדידות מסכימות: [[term:rest-energy|אנרגיית המנוחה]] של הפוטון, אם יש לו כזו, קטנה מ־$10^{-18}$ eV.",
        },
        {
          en: "One photon's momentum is tiny: about $10^{-27}$ kg·m/s for visible light. A beam carries a steady stream of them, and their total is the classical [[term:radiation-pressure-term|radiation pressure]]: a beam of power $P$ pushes on an absorbing surface with a force $P/c$. The derivation and Compton's experiment are on the [[/quantum/the-momentum-of-light|momentum of light topic]].",
          he: "התנע של פוטון אחד זעיר: כ־$10^{-27}$ kg·m/s לאור נראה. אלומה נושאת זרם קבוע שלהם, והסך הכולל שלהם הוא [[term:radiation-pressure-term|לחץ הקרינה]] הקלאסי: אלומה בהספק $P$ דוחפת משטח בולע בכוח $P/c$. הגזירה והניסוי של קומפטון נמצאים ב[[/quantum/the-momentum-of-light|פרק התנע של האור]].",
        },
      ],
    },
    {
      title: { en: "Spin and polarisation", he: "ספין וקיטוב" },
      blocks: [
        {
          en: "A photon also carries [[term:angular-momentum|angular momentum]] of size $\\hbar = h/2\\pi$ along its direction of motion, pointing forwards or backwards. The two cases are the two [[term:circular-polarization|circular polarisations]] of classical light. Any other polarisation, linear for example, is a superposition of the two.",
          he: "פוטון נושא גם [[term:angular-momentum|תנע זוויתי]] בגודל $\\hbar = h/2\\pi$ לאורך כיוון התנועה שלו, המכוון קדימה או אחורה. שני המקרים הם שני [[term:circular-polarization|הקיטובים המעגליים]] של אור קלאסי. כל קיטוב אחר, קווי למשל, הוא סופרפוזיציה של השניים.",
        },
        {
          en: "In 1936 Richard Beth measured this angular momentum directly. Circularly polarised light passing through a quartz plate that reversed its sense of rotation made the plate, hung on a fine fibre, turn. The torque matched $\\hbar$ per photon.",
          he: "ב־1936 מדד ריצ׳רד בת׳ את התנע הזוויתי הזה ישירות. אור מקוטב מעגלית שעבר דרך לוחית קוורץ שהפכה את כיוון הסיבוב שלו גרם ללוחית, התלויה על סיב דק, להסתובב. המומנט התאים ל־$\\hbar$ לכל פוטון.",
        },
      ],
    },
    {
      title: { en: "Not a tiny bullet", he: "לא קליע זעיר" },
      blocks: [
        {
          en: "A photon is detected at one place, all at once. Where it will be detected is decided by a wave that spreads, diffracts and interferes. In a [[term:double-slit-diffraction|double-slit experiment]] with very dim light, each photon makes one dot, and the fringes appear only as the dots pile up.",
          he: "פוטון מתגלה במקום אחד, בבת אחת. היכן הוא יתגלה נקבע על ידי גל שמתפשט, עובר עקיפה ומתאבך. ב[[term:double-slit-diffraction|ניסוי שני סדקים]] באור עמום מאוד, כל פוטון יוצר נקודה אחת, והפסים מופיעים רק כשהנקודות מצטברות.",
        },
        {
          scene: "DoubleSlitBuildupScene",
          caption: {
            en: "Fringes built up one photon at a time. Each photon lands as a single dot, at a place nobody can predict. After thousands of dots the bands of the two-slit pattern are there. Record which slit each photon used and the dark gaps fill in.",
            he: "פסים שנבנים פוטון אחד בכל פעם. כל פוטון נוחת כנקודה בודדת, במקום שאיש אינו יכול לחזות. אחרי אלפי נקודות הפסים של תבנית שני הסדקים נמצאים שם. רשמו באיזה סדק עבר כל פוטון והרווחים הכהים מתמלאים.",
          },
        },
        {
          en: "So a photon has neither a definite path nor a definite size. Quantum theory gives the chance of finding it here or there, and that chance follows the classical wave pattern exactly. This is the sense in which light is both: it travels like a wave and is detected like a particle. Matter does the same: see [[term:wave-particle-duality|wave–particle duality]].",
          he: "כך לפוטון אין מסלול מוגדר ואין גודל מוגדר. תורת הקוונטים נותנת את הסיכוי למצוא אותו כאן או שם, והסיכוי הזה עוקב בדיוק אחרי תבנית הגל הקלאסית. זה המובן שבו האור הוא שניהם: הוא נע כמו גל ומתגלה כמו חלקיק. גם החומר מתנהג כך: ראו [[term:wave-particle-duality|דואליות גל–חלקיק]].",
        },
      ],
    },
    {
      title: { en: "How we know photons are real", he: "איך אנחנו יודעים שפוטונים אמיתיים" },
      blocks: [
        {
          en: "The textbook proof, the photoelectric effect, is weaker than it looks. In 1969 Willis Lamb and Marlan Scully showed that classical light falling on quantum electrons reproduces its main features. It proves that energy is exchanged in amounts $h\\nu$, not that the light itself is lumpy.",
          he: "ההוכחה של ספרי הלימוד, האפקט הפוטואלקטרי, חלשה ממה שהיא נראית. ב־1969 הראו ויליס לאמב ומרלן סקאלי שאור קלאסי הנופל על אלקטרונים קוונטיים משחזר את התכונות העיקריות שלו. הוא מוכיח שאנרגיה מוחלפת בכמויות $h\\nu$, לא שהאור עצמו גושי.",
        },
        {
          en: "The stronger evidence came later. Compton's collisions (1923) and the coincidence counting of Walther Bothe and Hans Geiger (1925) showed energy and momentum conserved in each single scattering. In 1977 Jeff Kimble, Mario Dagenais and Leonard Mandel found *antibunching*: an atom that has just emitted a photon never emits a second one at once, so a detector that has just clicked does not click again straight away. No classical wave can do that.",
          he: "הראיות החזקות יותר הגיעו מאוחר יותר. ההתנגשויות של קומפטון (1923) וספירת הצירופים של ולטר בותה והנס גייגר (1925) הראו אנרגיה ותנע נשמרים בכל פיזור בודד. ב־1977 מצאו ג׳ף קימבל, מריו דגנה ולאונרד מנדל *אנטי־התקבצות*: אטום שזה עתה פלט פוטון לעולם אינו פולט שני מיד, ולכן גלאי שזה עתה נקש אינו נוקש שוב מיד. שום גל קלאסי אינו יכול לעשות זאת.",
        },
        {
          scene: "ComptonSpectrumScene",
          caption: {
            en: "X-rays scattered by graphite, as Compton measured them in 1923. At each angle there are two lines: one at the incident wavelength and one shifted by λ_C(1 − cos θ). Step through Compton's angles and watch the shifted line move away from the other. The peak positions are exact; widths and heights are schematic.",
            he: "קרני רנטגן שפוזרו מגרפיט, כפי שקומפטון מדד אותן ב־1923. בכל זווית יש שני קווים: אחד באורך הגל הנכנס ואחד מוסט ב־⁦λ_C(1 − cos θ)⁩. עברו בין הזוויות של קומפטון וצפו בקו המוסט מתרחק מהאחר. מיקומי השיאים מדויקים; הרוחבים והגבהים סכמטיים.",
          },
        },
        {
          en: "Today single photons are made on demand by quantum dots and trapped atoms and counted by detectors that register almost every one. They carry keys in quantum cryptography and are the qubits of some quantum computers.",
          he: "היום פוטונים בודדים מיוצרים לפי דרישה בנקודות קוונטיות ובאטומים לכודים, ונספרים בגלאים שרושמים כמעט כל אחד מהם. הם נושאים מפתחות בקריפטוגרפיה קוונטית ומשמשים כקיוביטים בכמה מחשבים קוונטיים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E = h\\nu = \\frac{hc}{\\lambda}",
      text: {
        en: "Energy of one photon. h is the Planck constant, ν the frequency, λ the wavelength and c the speed of light. With hc = 1239.84 eV·nm, E in eV is 1239.84 divided by λ in nm.",
        he: "האנרגיה של פוטון אחד. ⁦h⁩ הוא קבוע פלאנק, ⁦ν⁩ התדירות, ⁦λ⁩ אורך הגל ו־⁦c⁩ מהירות האור. עם ⁦hc = 1239.84 eV·nm⁩, ‏⁦E⁩ ב־⁦eV⁩ הוא 1239.84 חלקי ⁦λ⁩ ב־⁦nm⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "p = \\frac{h}{\\lambda} = \\frac{E}{c}",
      text: {
        en: "Momentum of one photon, along its direction of travel. Shorter wavelength means more momentum.",
        he: "התנע של פוטון אחד, לאורך כיוון התנועה שלו. אורך גל קצר יותר פירושו יותר תנע.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    },
    {
      tex: "E^2 = (pc)^2 + (mc^2)^2 \\;\\xrightarrow{\\;m\\,=\\,0\\;}\\; E = pc",
      text: {
        en: "The relation between energy and momentum for any particle. For a massless photon it reduces to E = pc.",
        he: "הקשר בין אנרגיה לתנע לכל חלקיק. לפוטון חסר מסה הוא מצטמצם ל־⁦E = pc⁩.",
      },
    },
    {
      tex: "N = \\frac{P}{h\\nu} = \\frac{P\\lambda}{hc}",
      text: {
        en: "Number of photons per second in a beam of power P. A 1 mW beam at 650 nm carries about 3.3 × 10¹⁵ photons each second.",
        he: "מספר הפוטונים בשנייה באלומה בהספק ⁦P⁩. אלומה של ⁦1 mW⁩ ב־⁦650 nm⁩ נושאת כ־⁦3.3 × 10¹⁵⁩ פוטונים בכל שנייה.",
      },
    },
    {
      tex: "S_z = \\pm\\hbar, \\qquad \\hbar = \\frac{h}{2\\pi}",
      text: {
        en: "Angular momentum of a photon along its direction of motion. The two signs are the two circular polarisations.",
        he: "התנע הזוויתי של פוטון לאורך כיוון התנועה שלו. שני הסימנים הם שני הקיטובים המעגליים.",
      },
    },
  ],
  table: {
    title: { en: "One photon across the spectrum", he: "פוטון אחד לאורך הספקטרום" },
    intro: {
      en: "Energy and momentum of a single photon, computed from E = hc/λ and p = h/λ. Visible light sits in a narrow band near 2 eV; one radio photon carries a few millionths of that.",
      he: "האנרגיה והתנע של פוטון יחיד, מחושבים מ־⁦E = hc/λ⁩ ו־⁦p = h/λ⁩. האור הנראה יושב בפס צר ליד ⁦2 eV⁩; פוטון רדיו אחד נושא כמה מיליוניות מזה.",
    },
    header: [
      { en: "Light", he: "אור" },
      { en: "Wavelength", he: "אורך גל" },
      { en: "Energy of one photon", he: "האנרגיה של פוטון אחד" },
      { en: "Momentum (kg·m/s)", he: "תנע ⁦(kg·m/s)⁩" },
    ],
    rows: [
      [{ en: "FM radio, 100 MHz", he: "רדיו FM, ⁦100 MHz⁩" }, "3.0 m", "4.1 × 10⁻⁷ eV", "2.2 × 10⁻³⁴"],
      [{ en: "Microwave oven, 2.45 GHz", he: "תנור מיקרוגל, ⁦2.45 GHz⁩" }, "12 cm", "1.0 × 10⁻⁵ eV", "5.4 × 10⁻³³"],
      [{ en: "Red laser pointer", he: "מצביע לייזר אדום" }, "650 nm", "1.91 eV", "1.0 × 10⁻²⁷"],
      [{ en: "Green laser pointer", he: "מצביע לייזר ירוק" }, "532 nm", "2.33 eV", "1.2 × 10⁻²⁷"],
      [{ en: "Violet laser diode", he: "דיודת לייזר סגולה" }, "405 nm", "3.06 eV", "1.6 × 10⁻²⁷"],
      [{ en: "Mercury ultraviolet line", he: "קו על־סגול של כספית" }, "253.7 nm", "4.89 eV", "2.6 × 10⁻²⁷"],
      [{ en: "Molybdenum Kα X-ray (Compton, 1923)", he: "קרן רנטגן ⁦Kα⁩ של מוליבדן (קומפטון, 1923)" }, "71.1 pm", "17.4 keV", "9.3 × 10⁻²⁴"],
      [{ en: "Cobalt-60 gamma ray", he: "קרן גמא של קובלט־60" }, "0.93 pm", "1.33 MeV", "7.1 × 10⁻²²"],
    ],
  },
  timeline: [
    {
      year: "1905",
      title: { en: "Light quanta", he: "קוונטי אור" },
      text: {
        en: "[[person:albert-einstein|Einstein]]'s paper, received by the *Annalen der Physik* on 18 March, proposes that light behaves as if made of independent quanta of energy, and uses them to explain the [[term:photoelectric-effect|photoelectric effect]].",
        he: "המאמר של [[person:albert-einstein|איינשטיין]], שהתקבל ב־*Annalen der Physik* ב־18 במרץ, מציע שהאור מתנהג כאילו הוא עשוי מקוונטי אנרגיה בלתי תלויים, ומשתמש בהם כדי להסביר את [[term:photoelectric-effect|האפקט הפוטואלקטרי]].",
      },
    },
    {
      year: "1916–1917",
      title: { en: "Quanta with a direction", he: "קוונטים עם כיוון" },
      text: {
        en: "Einstein shows that molecules reach thermal equilibrium with radiation only if each emission and absorption carries momentum hν/c in one direction.",
        he: "איינשטיין מראה שמולקולות מגיעות לשיווי משקל תרמי עם קרינה רק אם כל פליטה ובליעה נושאות תנע ⁦hν/c⁩ בכיוון אחד.",
      },
    },
    {
      year: "1923",
      title: { en: "Compton scattering", he: "פיזור קומפטון" },
      text: {
        en: "[[person:arthur-compton|Arthur Compton]] finds that X-rays scattered by electrons come out with a longer wavelength, exactly as a collision of particles with momentum h/λ predicts.",
        he: "[[person:arthur-compton|ארתור קומפטון]] מוצא שקרני רנטגן שמפוזרות מאלקטרונים יוצאות עם אורך גל ארוך יותר, בדיוק כפי שחוזה התנגשות של חלקיקים בתנע ⁦h/λ⁩.",
      },
    },
    {
      year: "1925",
      title: { en: "One collision at a time", he: "התנגשות אחת בכל פעם" },
      text: {
        en: "Walther Bothe and Hans Geiger see the scattered X-ray and its recoil electron arrive together, so energy and momentum are conserved in every single event, not only on average.",
        he: "ולטר בותה והנס גייגר רואים את קרן הרנטגן המפוזרת ואת אלקטרון הרתיעה שלה מגיעים יחד, ולכן אנרגיה ותנע נשמרים בכל אירוע בודד, לא רק בממוצע.",
      },
    },
    {
      year: "1926",
      title: { en: "The name", he: "השם" },
      text: {
        en: "The chemist Gilbert N. Lewis coins the word *photon* in a letter to *Nature*, for a hypothetical particle quite unlike Einstein's quantum. His idea was dropped; the name stayed.",
        he: "הכימאי גילברט נ׳ לואיס טובע את המילה *פוטון* במכתב ל־*Nature*, לחלקיק היפותטי שונה מאוד מהקוונט של איינשטיין. הרעיון שלו נזנח; השם נשאר.",
      },
    },
    {
      year: "1936",
      title: { en: "Light that twists", he: "אור שמסתובב" },
      text: {
        en: "Richard Beth measures the torque of circularly polarised light on a quartz plate and finds the angular momentum ħ per photon.",
        he: "ריצ׳רד בת׳ מודד את המומנט של אור מקוטב מעגלית על לוחית קוורץ ומוצא את התנע הזוויתי ⁦ħ⁩ לכל פוטון.",
      },
    },
    {
      year: "1977",
      title: { en: "Antibunching", he: "אנטי־התקבצות" },
      text: {
        en: "Kimble, Dagenais and Mandel show that light from single sodium atoms arrives in a way no classical wave can produce: photon antibunching.",
        he: "קימבל, דגנה ומנדל מראים שאור מאטומי נתרן בודדים מגיע בדרך שאף גל קלאסי אינו יכול ליצור: אנטי־התקבצות של פוטונים.",
      },
    },
    {
      year: "1986",
      title: { en: "One photon, two paths", he: "פוטון אחד, שני מסלולים" },
      text: {
        en: "Philippe Grangier, Gérard Roger and Alain Aspect show that their source emits photons one at a time, and that each photon still interferes with itself.",
        he: "פיליפ גרנז׳יה, ז׳רר רוז׳ה ואלן אספה מראים שהמקור שלהם פולט פוטונים אחד אחד, ושכל פוטון עדיין מתאבך עם עצמו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is a photon a particle or a wave?", he: "האם פוטון הוא חלקיק או גל?" },
      answer: {
        en: "Neither picture is complete. A photon is detected whole, at one place, like a particle. Where it is likely to be detected follows a wave that interferes and diffracts. Quantum theory treats it as a quantum of the electromagnetic field, which has both properties.",
        he: "אף תמונה אינה שלמה. פוטון מתגלה שלם, במקום אחד, כמו חלקיק. היכן סביר שיתגלה עוקב אחרי גל שמתאבך ועובר עקיפה. תורת הקוונטים מתייחסת אליו כקוונט של השדה האלקטרומגנטי, שיש לו את שתי התכונות.",
      },
    },
    {
      question: { en: "If a photon has no mass, how can it have momentum?", he: "אם לפוטון אין מסה, איך יש לו תנע?" },
      answer: {
        en: "In relativity momentum is not just mass times velocity. Energy and momentum are linked by E² = (pc)² + (mc²)², so with m = 0 a photon still has momentum p = E/c. Its momentum is what pushes a solar sail and what Compton measured.",
        he: "ביחסות תנע אינו רק מסה כפול מהירות. אנרגיה ותנע קשורים ב־⁦E² = (pc)² + (mc²)²⁩, ולכן עם ⁦m = 0⁩ לפוטון עדיין יש תנע ⁦p = E/c⁩. התנע שלו הוא מה שדוחף מפרש סולרי ומה שקומפטון מדד.",
      },
    },
    {
      question: { en: "How much energy does one photon of visible light have?", he: "כמה אנרגיה יש לפוטון אחד של אור נראה?" },
      answer: {
        en: "Between about 1.65 eV at 750 nm and 3.26 eV at 380 nm, or roughly 3 to 5 × 10⁻¹⁹ joules. Divide 1239.84 by the wavelength in nanometres to get the energy in electron volts.",
        he: "בין כ־⁦1.65 eV⁩ ב־⁦750 nm⁩ ל־⁦3.26 eV⁩ ב־⁦380 nm⁩, או בערך ⁦3⁩ עד ⁦5 × 10⁻¹⁹⁩ ג׳אול. חלקו 1239.84 באורך הגל בננומטרים כדי לקבל את האנרגיה באלקטרון־וולט.",
      },
    },
    {
      question: { en: "Did the photoelectric effect prove that photons exist?", he: "האם האפקט הפוטואלקטרי הוכיח שפוטונים קיימים?" },
      answer: {
        en: "Not on its own. It showed that light and electrons exchange energy in amounts hν, and most of its features can be reproduced with classical light acting on quantum electrons. Compton scattering and, above all, photon antibunching in 1977 showed that the light itself comes in quanta.",
        he: "לא לבדו. הוא הראה שאור ואלקטרונים מחליפים אנרגיה בכמויות ⁦hν⁩, ואת רוב התכונות שלו אפשר לשחזר עם אור קלאסי הפועל על אלקטרונים קוונטיים. פיזור קומפטון, ובעיקר אנטי־התקבצות הפוטונים ב־1977, הראו שהאור עצמו מגיע בקוונטים.",
      },
    },
    {
      question: { en: "Does a photon experience time?", he: "האם פוטון חווה זמן?" },
      answer: {
        en: "The question has no answer in relativity, because there is no frame of reference that moves with light. Proper time along a light ray is zero, but that does not describe anything a photon could observe.",
        he: "לשאלה אין תשובה ביחסות, כי אין מערכת ייחוס שנעה עם האור. הזמן העצמי לאורך קרן אור הוא אפס, אבל זה אינו מתאר שום דבר שפוטון יכול לצפות בו.",
      },
    },
  ],
  related: [
    "photoelectric-effect",
    "photon-momentum",
    "planck-constant",
    "compton-shift",
    "compton-wavelength",
    "electron-volt",
    "double-slit-diffraction",
    "circular-polarization",
  ],
  links: [
    {
      url: "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/",
      label: { en: "Albert Einstein, Nobel Prize in Physics 1921", he: "אלברט איינשטיין, פרס נובל לפיזיקה 1921" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1927/compton/lecture/",
      label: { en: "Compton's Nobel lecture: X-rays as a branch of optics", he: "הרצאת הנובל של קומפטון: קרני רנטגן כענף של האופטיקה" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://www.aps.org/apsnews/2012/12/gilbert-lewis-coins-photon-letter",
      label: { en: "December 1926: Gilbert Lewis coins “photon”", he: "דצמבר 1926: גילברט לואיס טובע את המילה ״פוטון״" },
      publisher: "American Physical Society",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.39.691",
      label: { en: "Kimble, Dagenais and Mandel: photon antibunching (1977)", he: "קימבל, דגנה ומנדל: אנטי־התקבצות של פוטונים (1977)" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://journals.aps.org/pr/abstract/10.1103/PhysRev.50.115",
      label: { en: "Beth: measuring the angular momentum of light (1936)", he: "בת׳: מדידת התנע הזוויתי של האור (1936)" },
      publisher: "Physical Review",
    },
    {
      url: "https://pdglive.lbl.gov/view/S000M",
      label: { en: "Upper limit on the photon mass", he: "גבול עליון למסת הפוטון" },
      publisher: "Particle Data Group",
    },
    {
      url: "https://physics.nist.gov/cuu/Constants/",
      label: { en: "CODATA values of h, c and e", he: "ערכי CODATA של ⁦h⁩, ⁦c⁩ ו־⁦e⁩" },
      publisher: "NIST",
    },
  ],
};
