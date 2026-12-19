import type { TermArticle } from "./types";

export const spectralLine: TermArticle = {
  seo: {
    title: {
      en: "Spectral Line: Emission, Absorption and Atomic Fingerprints",
      he: "קו ספקטרלי: פליטה, בליעה וטביעות אצבע של אטומים",
    },
    description: {
      en: "What a spectral line is, why atoms emit and absorb at sharp wavelengths, famous lines of hydrogen, sodium and mercury, and what widths and shifts reveal.",
      he: "מהו קו ספקטרלי, מדוע אטומים פולטים ובולעים באורכי גל חדים, קווים מפורסמים של מימן, נתרן וכספית, ומה רוחבים והסטות חושפים.",
    },
  },
  definition: [
    {
      en: "A spectral line is a narrow range of wavelengths at which a substance gives out or takes in much more light than at the wavelengths around it. Each line comes from a jump between two energy levels of an atom or molecule, at the wavelength $\\lambda = hc/\\Delta E$.",
      he: "קו ספקטרלי הוא תחום צר של אורכי גל שבו חומר פולט או בולע הרבה יותר אור מאשר באורכי הגל שסביבו. כל קו בא מקפיצה בין שתי רמות אנרגיה של אטום או מולקולה, באורך הגל $\\lambda = hc/\\Delta E$.",
    },
    {
      en: "A hot, thin gas shows bright *emission lines* on a dark background. A cooler gas in front of a hotter source of continuous light shows dark *absorption lines* at the same wavelengths, because its atoms take in exactly the photons they could give out. Since every element has its own [[term:energy-level|energy levels]], every element has its own pattern of lines, a fingerprint that identifies it in a laboratory flame or a star billions of light years away.",
      he: "גז חם ודליל מראה *קווי פליטה* בהירים על רקע כהה. גז קריר יותר מול מקור חם יותר של אור רציף מראה *קווי בליעה* כהים באותם אורכי גל, כי האטומים שלו בולעים בדיוק את הפוטונים שהם יכולים לפלוט. מכיוון שלכל יסוד יש [[term:energy-level|רמות אנרגיה]] משלו, לכל יסוד יש דפוס קווים משלו, טביעת אצבע שמזהה אותו בלהבה במעבדה או בכוכב במרחק מיליארדי שנות אור.",
    },
    {
      scene: "HydrogenSeriesScene",
      caption: {
        en: "Hydrogen's lines as jumps between its energy levels. The length of each arrow is the photon's energy; the strip places the same line by wavelength. Point at an arrow or a line to pair them.",
        he: "קווי המימן כקפיצות בין רמות האנרגיה שלו. האורך של כל חץ הוא אנרגיית הפוטון; הרצועה ממקמת את אותו קו לפי אורך גל. הצביעו על חץ או על קו כדי לזווג אותם.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why lines are sharp", he: "מדוע קווים חדים" },
      blocks: [
        {
          en: "An atom can hold energy only in fixed amounts, its [[term:stationary-state|stationary states]]. When it drops from one to a lower one it gives out one [[term:photon|photon]] carrying exactly the difference, so the photon's energy, and with it its wavelength, has one value. A spectrum of separate lines is the direct picture of a ladder of separate levels. This was [[person:niels-bohr|Niels Bohr]]'s explanation in 1913, and the hydrogen spectrum, with every line given by the [[term:rydberg-formula|Rydberg formula]], was its first success.",
          he: "אטום יכול להחזיק אנרגיה רק בכמויות קבועות, ה[[term:stationary-state|מצבים העומדים]] שלו. כשהוא יורד מאחד לנמוך ממנו הוא פולט [[term:photon|פוטון]] אחד שנושא בדיוק את ההפרש, ולכן לאנרגיית הפוטון, ואיתה לאורך הגל שלו, יש ערך אחד. ספקטרום של קווים נפרדים הוא התמונה הישירה של סולם של רמות נפרדות. זה היה ההסבר של [[person:niels-bohr|נילס בור]] ב־1913, וספקטרום המימן, שבו כל קו ניתן על ידי [[term:rydberg-formula|נוסחת רידברג]], היה ההצלחה הראשונה שלו.",
        },
        {
          en: "Classical physics could not explain lines. An electron orbiting a nucleus would radiate at its orbital frequency, which would rise smoothly as it spiralled inwards, giving a smear of all frequencies. Hot solids and dense gases do give smooth spectra, the [[term:black-body|black-body]] glow; it is thin gases of free atoms that give lines.",
          he: "הפיזיקה הקלאסית לא יכלה להסביר קווים. אלקטרון שמקיף גרעין היה קורן בתדירות הסיבוב שלו, שהייתה עולה בהדרגה כשהוא מסתחרר פנימה, ונותנת מריחה של כל התדירויות. מוצקים חמים וגזים צפופים כן נותנים ספקטרומים חלקים, הזוהר של [[term:black-body|גוף שחור]]; גזים דלילים של אטומים חופשיים הם שנותנים קווים.",
        },
        {
          en: "The same ladder works with energy brought by electrons in place of light. In the Franck–Hertz experiment of 1914, electrons lost energy to mercury atoms only in steps of about 4.9 eV, and the atoms then gave out the line at 253.65 nm whose photons carry 4.89 eV.",
          he: "אותו סולם עובד עם אנרגיה שמביאים אלקטרונים במקום אור. בניסוי פרנק–הרץ מ־1914 אלקטרונים איבדו אנרגיה לאטומי כספית רק בצעדים של כ־⁦4.9 eV⁩, והאטומים פלטו אז את הקו ב־⁦253.65 nm⁩ שהפוטונים שלו נושאים ⁦4.89 eV⁩.",
        },
        {
          scene: "MercuryLevelsScene",
          caption: {
            en: "The lowest levels of mercury and the two ultraviolet lines they give. Raise the electron's energy to see which levels it can reach. Turn on hydrogen to compare the two ladders on one energy scale.",
            he: "הרמות הנמוכות ביותר של הכספית ושני הקווים העל־סגולים שהן נותנות. העלו את האנרגיה של האלקטרון כדי לראות לאילו רמות הוא יכול להגיע. הדליקו מימן כדי להשוות את שני הסולמות על סקלת אנרגיה אחת.",
          },
        },
      ],
    },
    {
      title: { en: "Air or vacuum?", he: "אוויר או ריק?" },
      blocks: [
        {
          en: "Light travels about 0.03% slower in air than in vacuum, so its wavelength in air is 0.03% shorter. By long convention, tables give visible and near-infrared lines as measured in standard air and ultraviolet lines below 200 nm in vacuum, where air absorbs them anyway. Hα, the strongest visible line of hydrogen, is 656.28 nm in air and 656.47 nm in vacuum. Frequencies and energies do not depend on the medium, and astronomers working from space often quote vacuum wavelengths throughout. The NIST Atomic Spectra Database states which one each value is.",
          he: "אור נע באוויר לאט בכ־0.03% מאשר בריק, ולכן אורך הגל שלו באוויר קצר ב־0.03%. לפי מוסכמה ותיקה, טבלאות נותנות קווים נראים ותת־אדומים קרובים כפי שנמדדו באוויר תקני, וקווים על־סגולים מתחת ל־⁦200 nm⁩ בריק, שבו האוויר בולע אותם ממילא. ⁦Hα⁩, הקו הנראה החזק ביותר של המימן, הוא ⁦656.28 nm⁩ באוויר ו־⁦656.47 nm⁩ בריק. תדירויות ואנרגיות אינן תלויות בתווך, ואסטרונומים שעובדים מהחלל מצטטים לעתים קרובות אורכי גל בריק לכל אורך הדרך. מאגר הספקטרום האטומי של NIST מציין לאיזה מהם שייך כל ערך.",
        },
      ],
    },
    {
      title: { en: "What a line can tell", he: "מה קו יכול לספר" },
      blocks: [
        {
          en: "No line is infinitely narrow. The upper state lives only a short time, and that alone gives a *natural width*; for hydrogen's Lyman-α it is about 100 MHz, a millionth of the frequency. Atoms in a hot gas move towards and away from the observer, and the [[term:doppler-effect|Doppler effect]] spreads the line by their speeds, which measures the temperature. Collisions in a dense gas broaden it further, which measures the pressure. A magnetic field splits it, the Zeeman effect, which is how the Sun's magnetic fields are mapped.",
          he: "שום קו אינו צר לאין סוף. המצב העליון חי רק זמן קצר, וזה לבדו נותן *רוחב טבעי*; ל־⁦Lyman-α⁩ של המימן הוא כ־⁦100 MHz⁩, מיליונית מהתדירות. אטומים בגז חם נעים לעבר הצופה וממנו, ו[[term:doppler-effect|אפקט דופלר]] מרחיב את הקו לפי המהירויות שלהם, מה שמודד את הטמפרטורה. התנגשויות בגז צפוף מרחיבות אותו עוד, מה שמודד את הלחץ. שדה מגנטי מפצל אותו, אפקט זימן, וכך ממפים את השדות המגנטיים של השמש.",
        },
        {
          en: "If the whole source moves, every line shifts by the same factor. That is how the speeds of stars are measured, how planets around other stars were first found, and how Vesto Slipher and Edwin Hubble found that distant galaxies recede. Because the pattern of lines keeps its shape, it can be recognised far from its laboratory wavelengths.",
          he: "אם המקור כולו נע, כל קו זז באותו גורם. כך מודדים את המהירויות של כוכבים, כך נמצאו לראשונה כוכבי לכת סביב כוכבים אחרים, וכך מצאו וסטו סליפר ואדווין האבל שגלקסיות רחוקות מתרחקות. מכיוון שדפוס הקווים שומר על צורתו, אפשר לזהות אותו הרחק מאורכי הגל שלו במעבדה.",
        },
        {
          scene: "RedshiftSpectrumScene",
          caption: {
            en: "A galaxy's spectral lines as sent and as received. Raise the redshift: every wavelength is stretched by the same factor, so the pattern of lines slides along the log axis without changing shape.",
            he: "הקווים הספקטרליים של גלקסיה כפי שנשלחו וכפי שהתקבלו. העלו את ההסטה לאדום: כל אורך גל נמתח באותו גורם, ולכן דפוס הקווים מחליק לאורך הציר הלוגריתמי בלי לשנות צורה.",
          },
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{hc}{E_{\\text{upper}} - E_{\\text{lower}}}",
      text: {
        en: "Wavelength of the line from a jump between two levels. With hc = 1239.84 eV·nm, a 1.89 eV jump gives 656 nm.",
        he: "אורך הגל של הקו מקפיצה בין שתי רמות. עם ⁦hc = 1239.84 eV·nm⁩, קפיצה של ⁦1.89 eV⁩ נותנת ⁦656 nm⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\frac{1}{\\lambda} = R_{\\mathrm H}\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
      text: {
        en: "The Rydberg formula: every line of hydrogen from two whole numbers.",
        he: "נוסחת רידברג: כל קו של המימן משני מספרים שלמים.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\lambda_{\\text{air}} = \\frac{\\lambda_{\\text{vac}}}{n_{\\text{air}}}, \\qquad n_{\\text{air}} \\approx 1.00028",
      text: {
        en: "Air and vacuum wavelengths. n_air is the refractive index of standard air, which varies slightly with wavelength.",
        he: "אורכי גל באוויר ובריק. ⁦n_air⁩ הוא מקדם השבירה של אוויר תקני, שמשתנה מעט עם אורך הגל.",
      },
    },
    {
      tex: "\\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}",
      text: {
        en: "Doppler shift of a line for a source moving at speed v along the line of sight, much slower than light.",
        he: "הסטת דופלר של קו למקור שנע במהירות ⁦v⁩ לאורך קו הראייה, איטית בהרבה מהאור.",
      },
    },
  ],
  table: {
    title: { en: "Well-known spectral lines", he: "קווים ספקטרליים ידועים" },
    intro: {
      en: "Wavelengths from the NIST Atomic Spectra Database, in standard air above 200 nm and in vacuum below; the 21 cm line is given by its frequency. Letters in brackets are Joseph von Fraunhofer's 1814 names for the dark lines of the Sun.",
      he: "אורכי גל ממאגר הספקטרום האטומי של NIST, באוויר תקני מעל ⁦200 nm⁩ ובריק מתחת; הקו של ⁦21 cm⁩ ניתן לפי התדירות שלו. האותיות בסוגריים הן השמות שנתן יוזף פון פראונהופר ב־1814 לקווים הכהים של השמש.",
    },
    header: [
      { en: "Line", he: "קו" },
      { en: "Wavelength", he: "אורך גל" },
      { en: "Where it is seen", he: "היכן רואים אותו" },
    ],
    rows: [
      [{ en: "Hydrogen Lyman-α", he: "מימן ⁦Lyman-α⁩" }, "121.567 nm", { en: "ultraviolet; the early universe, redshifted into view", he: "על־סגול; היקום המוקדם, מוסט לאדום לתחום הנראה" }],
      [{ en: "Mercury resonance line", he: "קו התהודה של הכספית" }, "253.65 nm", { en: "fluorescent lamps; Franck–Hertz tubes", he: "מנורות פלואורסצנטיות; שפופרות פרנק–הרץ" }],
      [{ en: "Calcium⁺ K and H (K, H)", he: "סידן⁺ ⁦K⁩ ו־⁦H⁩ ⁦(K, H)⁩" }, "393.37, 396.85 nm", { en: "the strongest dark lines of the Sun", he: "הקווים הכהים החזקים ביותר של השמש" }],
      [{ en: "Hydrogen Hβ (F)", he: "מימן ⁦Hβ⁩ ⁦(F)⁩" }, "486.13 nm", { en: "nebulae, stars", he: "ערפיליות, כוכבים" }],
      [{ en: "Mercury", he: "כספית" }, "546.07 nm", { en: "mercury lamps; a standard for calibrating spectrometers", he: "מנורות כספית; תקן לכיול ספקטרומטרים" }],
      [{ en: "Sodium D₂ and D₁ (D)", he: "נתרן ⁦D₂⁩ ו־⁦D₁⁩ ⁦(D)⁩" }, "588.995, 589.592 nm", { en: "sodium street lamps, flames", he: "פנסי רחוב של נתרן, להבות" }],
      [{ en: "Hydrogen Hα (C)", he: "מימן ⁦Hα⁩ ⁦(C)⁩" }, "656.28 nm", { en: "nebulae, the solar chromosphere", he: "ערפיליות, הכרומוספרה של השמש" }],
      [{ en: "Hydrogen 21 cm line", he: "קו המימן של ⁦21 cm⁩" }, "1420.405 751 768 MHz", { en: "cold gas of the Milky Way and other galaxies", he: "גז קר של שביל החלב ושל גלקסיות אחרות" }],
    ],
  },
  timeline: [
    {
      year: "1802",
      title: { en: "Dark gaps in sunlight", he: "פערים כהים באור השמש" },
      text: {
        en: "William Hyde Wollaston sees a few dark lines in the solar spectrum and takes them for gaps between colours.",
        he: "ויליאם הייד וולסטון רואה כמה קווים כהים בספקטרום השמש וחושב שהם פערים בין צבעים.",
      },
    },
    {
      year: "1814",
      title: { en: "Fraunhofer maps them", he: "פראונהופר ממפה אותם" },
      text: {
        en: "[[person:joseph-fraunhofer|Joseph von Fraunhofer]] charts hundreds of dark lines in sunlight and labels the strongest with letters still in use.",
        he: "[[person:joseph-fraunhofer|יוזף פון פראונהופר]] משרטט מאות קווים כהים באור השמש ומתייג את החזקים באותיות שעדיין בשימוש.",
      },
    },
    {
      year: "1859–1860",
      title: { en: "Spectral analysis", he: "אנליזה ספקטרלית" },
      text: {
        en: "[[person:gustav-kirchhoff|Gustav Kirchhoff]] and Robert Bunsen show that each element has its own lines and that the Sun's dark lines are absorption by elements in its atmosphere. They find caesium in 1860 and rubidium in 1861 by their lines.",
        he: "[[person:gustav-kirchhoff|גוסטב קירכהוף]] ורוברט בונזן מראים שלכל יסוד יש קווים משלו ושהקווים הכהים של השמש הם בליעה על ידי יסודות באטמוספרה שלה. הם מוצאים צזיום ב־1860 ורובידיום ב־1861 לפי הקווים שלהם.",
      },
    },
    {
      year: "1868",
      title: { en: "Helium in the Sun", he: "הליום בשמש" },
      text: {
        en: "A yellow line in the light of the solar prominences matches no known element. Norman Lockyer names its source helium; it is found on Earth in 1895.",
        he: "קו צהוב באור של בליטות השמש אינו מתאים לשום יסוד ידוע. נורמן לוקייר קורא למקור שלו הליום; הוא נמצא על כדור הארץ ב־1895.",
      },
    },
    {
      year: "1885",
      title: { en: "A pattern in hydrogen", he: "דפוס במימן" },
      text: {
        en: "[[person:johann-balmer|Johann Balmer]] finds the rule behind the four visible lines of hydrogen.",
        he: "[[person:johann-balmer|יוהאן באלמר]] מוצא את הכלל מאחורי ארבעת הקווים הנראים של המימן.",
      },
    },
    {
      year: "1913",
      title: { en: "Lines explained", he: "הקווים מוסברים" },
      text: {
        en: "[[person:niels-bohr|Bohr]] explains each line as a jump between two stationary states, with hν equal to the energy difference.",
        he: "[[person:niels-bohr|בור]] מסביר כל קו כקפיצה בין שני מצבים עומדים, עם ⁦hν⁩ ששווה להפרש האנרגיה.",
      },
    },
    {
      year: "1951",
      title: { en: "The 21 cm line", he: "הקו של ⁦21 cm⁩" },
      text: {
        en: "Harold Ewen and [[person:edward-mills-purcell|Edward Purcell]] detect the radio line of cold hydrogen predicted by Hendrik van de Hulst in 1944.",
        he: "הרולד יואן ו[[person:edward-mills-purcell|אדוארד פרסל]] מגלים את קו הרדיו של מימן קר שחזה הנדריק ואן דה הולסט ב־1944.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What causes spectral lines?", he: "מה גורם לקווים ספקטרליים?" },
      answer: {
        en: "Jumps between energy levels. An atom can hold only certain energies, so when it drops from one to another it gives out a photon of one exact energy, and so one wavelength. Absorption is the same jump upwards.",
        he: "קפיצות בין רמות אנרגיה. אטום יכול להחזיק רק אנרגיות מסוימות, ולכן כשהוא יורד מאחת לאחרת הוא פולט פוטון באנרגיה מדויקת אחת, ולכן באורך גל אחד. בליעה היא אותה קפיצה כלפי מעלה.",
      },
    },
    {
      question: { en: "What is the difference between emission and absorption lines?", he: "מה ההבדל בין קווי פליטה לקווי בליעה?" },
      answer: {
        en: "Emission lines are bright lines from a hot, thin gas giving out light. Absorption lines are dark lines where a cooler gas in front of a bright source has taken light out. For one element they fall at the same wavelengths.",
        he: "קווי פליטה הם קווים בהירים מגז חם ודליל שפולט אור. קווי בליעה הם קווים כהים שבהם גז קריר יותר מול מקור בהיר הוציא אור. ליסוד אחד הם נופלים באותם אורכי גל.",
      },
    },
    {
      question: { en: "Why does each element have different spectral lines?", he: "מדוע לכל יסוד יש קווים ספקטרליים שונים?" },
      answer: {
        en: "Each element has a different nuclear charge and number of electrons, and so a different set of energy levels. The differences between those levels, and so the wavelengths of the lines, are unique to it.",
        he: "לכל יסוד יש מטען גרעיני ומספר אלקטרונים שונים, ולכן קבוצה שונה של רמות אנרגיה. ההפרשים בין הרמות האלה, ולכן אורכי הגל של הקווים, ייחודיים לו.",
      },
    },
    {
      question: { en: "Why are spectral lines not perfectly sharp?", he: "מדוע קווים ספקטרליים אינם חדים לגמרי?" },
      answer: {
        en: "Excited states live only a short time, which gives every line a natural width. In a gas the motion of the atoms (Doppler broadening) and their collisions (pressure broadening) usually widen lines much more.",
        he: "מצבים מעוררים חיים רק זמן קצר, מה שנותן לכל קו רוחב טבעי. בגז התנועה של האטומים (הרחבת דופלר) וההתנגשויות שלהם (הרחבת לחץ) מרחיבות בדרך כלל קווים הרבה יותר.",
      },
    },
  ],
  related: [
    "energy-level",
    "balmer-series",
    "rydberg-formula",
    "photon",
    "stationary-state",
    "doppler-effect",
    "redshift",
    "em-spectrum",
  ],
  links: [
    {
      url: "https://physics.nist.gov/PhysRefData/ASD/lines_form.html",
      label: { en: "NIST Atomic Spectra Database: lines", he: "מאגר הספקטרום האטומי של NIST: קווים" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm",
      label: { en: "Strong lines of hydrogen, Basic Atomic Spectroscopic Data", he: "קווים חזקים של מימן, נתונים ספקטרוסקופיים בסיסיים" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable2.htm",
      label: { en: "Strong lines of sodium, Basic Atomic Spectroscopic Data", he: "קווים חזקים של נתרן, נתונים ספקטרוסקופיים בסיסיים" },
      publisher: "NIST",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "נ׳ בור, על המבנה של אטומים ומולקולות, חלק א׳ (1913)" },
      publisher: "Philosophical Magazine",
    },
  ],
};
