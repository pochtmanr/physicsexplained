import type { PhysicistExhibits } from "./physicist-exhibits";
import { figure } from "./physicist-figures";

/**
 * Pictures, formulas, tables and links for the physicists who have them, by
 * slug. The pictures' sizes and credits are in physicist-figures.json; the
 * words are here, in every language of the site.
 */
export const EXHIBITS: Readonly<Record<string, PhysicistExhibits>> = {
  "galileo-galilei": {
    figures: [],
    formulas: [
      {
        tex: "s = \\tfrac{1}{2}\\,g\\,t^{2}",
        text: {
          en: "A falling body covers a distance that grows with the square of the time. Fall for twice as long and you travel four times as far, whatever you weigh.",
          he: "גוף נופל עובר מרחק שגדל עם ריבוע הזמן. נפילה ארוכה פי שניים בזמן היא ארוכה פי ארבעה במרחק, ולא משנה כמה הגוף שוקל.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
      },
      {
        tex: "T \\propto \\sqrt{L}",
        text: {
          en: "A pendulum's period depends on the length of its string, not on the weight of the bob. Galileo thought the width of the swing made no difference at all; that holds only for small swings.",
          he: "זמן המחזור של מטוטלת תלוי באורך החוט ולא במשקל המשקולת. גלילאו סבר שגם רוחב התנודה אינו משנה כלל, אבל זה נכון רק בתנודות קטנות.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      },
    ],
    table: {
      title: { en: "The four moons he found", he: "ארבעת הירחים שגילה" },
      intro: {
        en: "In January 1610 Galileo saw small points of light change places beside Jupiter from night to night. They were moons, circling something other than the Earth. These are the modern values.",
        he: "בינואר 1610 ראה גלילאו נקודות אור קטנות שמחליפות מקום לצד צדק מלילה ללילה. אלה היו ירחים, שמקיפים משהו שאינו כדור הארץ. אלה הערכים המודרניים.",
      },
      header: [
        { en: "Moon", he: "ירח" },
        { en: "One orbit", he: "הקפה אחת" },
        { en: "Distance from Jupiter", he: "מרחק מצדק" },
        { en: "Diameter", he: "קוטר" },
      ],
      rows: [
        [{ en: "Io", he: "איו" }, { en: "1.77 days", he: "1.77 ימים" }, { en: "421,800 km", he: "421,800 ק״מ" }, { en: "3,643 km", he: "3,643 ק״מ" }],
        [{ en: "Europa", he: "אירופה" }, { en: "3.55 days", he: "3.55 ימים" }, { en: "671,100 km", he: "671,100 ק״מ" }, { en: "3,122 km", he: "3,122 ק״מ" }],
        [{ en: "Ganymede", he: "גנימד" }, { en: "7.15 days", he: "7.15 ימים" }, { en: "1,070,400 km", he: "1,070,400 ק״מ" }, { en: "5,268 km", he: "5,268 ק״מ" }],
        [{ en: "Callisto", he: "קליסטו" }, { en: "16.69 days", he: "16.69 ימים" }, { en: "1,882,700 km", he: "1,882,700 ק״מ" }, { en: "4,821 km", he: "4,821 ק״מ" }],
      ],
    },
    links: [],
    terms: ["telescope", "pendulum-clock", "isochronism", "free-fall", "inertia", "projectile-motion", "galilean-invariance", "thermometer"],
  },

  "isaac-newton": {
    figures: [],
    formulas: [
      {
        tex: "F = m\\,a",
        text: {
          en: "The second law in its modern form: a force changes how a body moves, and the more mass it has, the less it changes.",
          he: "החוק השני בניסוחו המודרני: כוח משנה את תנועתו של גוף, וככל שמסתו גדולה יותר, השינוי קטן יותר.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
      },
      {
        tex: "F = G\\,\\frac{m_1 m_2}{r^{2}}",
        text: {
          en: "Every mass pulls on every other. Double the distance and the pull drops to a quarter.",
          he: "כל מסה מושכת כל מסה אחרת. הכפלת המרחק מקטינה את המשיכה לרבע.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
      },
    ],
    table: {
      title: { en: "An apple and the Moon", he: "תפוח והירח" },
      intro: {
        en: "Newton checked his law by comparing a falling body on Earth with the Moon. The Moon is 60 times farther from the Earth's centre, so it should fall 60 × 60 = 3,600 times more slowly. It does.",
        he: "ניוטון בדק את החוק שלו בהשוואה בין גוף שנופל על פני הארץ לבין הירח. הירח רחוק פי 60 ממרכז כדור הארץ, ולכן הוא אמור ליפול לאט יותר פי 60 × 60 = 3,600. וכך אכן קורה.",
      },
      header: [
        { en: "", he: "" },
        { en: "Apple", he: "תפוח" },
        { en: "Moon", he: "ירח" },
      ],
      rows: [
        [{ en: "Distance from Earth's centre", he: "מרחק ממרכז כדור הארץ" }, { en: "1 Earth radius", he: "רדיוס אחד של כדור הארץ" }, { en: "60 Earth radii", he: "60 רדיוסים של כדור הארץ" }],
        [{ en: "Acceleration", he: "תאוצה" }, "9.81 m/s²", "0.00272 m/s²"],
        [{ en: "Fall in the first second", he: "נפילה בשנייה הראשונה" }, { en: "4.9 m", he: "4.9 מ׳" }, { en: "1.4 mm", he: "1.4 מ״מ" }],
      ],
    },
    links: [],
    terms: ["telescope", "newtons-laws-of-motion", "inverse-square-law", "gravitational-field", "shell-theorem", "optical-dispersion-term", "derivative", "tidal-force", "newtonian-fluid"],
  },

  "johannes-kepler": {
    figures: [],
    formulas: [
      {
        tex: "r = \\frac{a\\,(1 - e^{2})}{1 + e\\cos\\theta}",
        text: {
          en: "First law: a planet's path is an ellipse with the Sun at one focus. Set e to zero and the ellipse becomes the circle everyone before him had assumed.",
          he: "החוק הראשון: מסלולו של כוכב לכת הוא אליפסה שהשמש נמצאת באחד ממוקדיה. אם e שווה לאפס, האליפסה הופכת למעגל שכולם הניחו לפניו.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      },
      {
        tex: "\\frac{dA}{dt} = \\text{const}",
        text: {
          en: "Second law: the line from the Sun to the planet sweeps equal areas in equal times, so a planet moves fastest when it is closest.",
          he: "החוק השני: הקו שמחבר את השמש לכוכב הלכת מכסה שטחים שווים בזמנים שווים, ולכן כוכב הלכת נע הכי מהר כשהוא הכי קרוב.",
        },
      },
      {
        tex: "T^{2} \\propto a^{3}",
        text: {
          en: "Third law: the farther a planet is from the Sun, the longer its year, always by the same rule.",
          he: "החוק השלישי: ככל שכוכב הלכת רחוק יותר מהשמש, השנה שלו ארוכה יותר, תמיד לפי אותו כלל.",
        },
      },
    ],
    table: {
      title: { en: "Testing the third law", he: "בדיקת החוק השלישי" },
      intro: {
        en: "Measure distance in units of the Earth's distance from the Sun (AU) and time in years. Then a³/T² comes out as 1 for every planet Kepler knew.",
        he: "מודדים מרחק ביחידות של מרחק כדור הארץ מהשמש (AU) וזמן בשנים. אז a³/T² יוצא 1 עבור כל כוכבי הלכת שקפלר הכיר.",
      },
      header: [
        { en: "Planet", he: "כוכב לכת" },
        { en: "Distance a (AU)", he: "מרחק a ‏(AU)" },
        { en: "Period T (years)", he: "זמן הקפה T (שנים)" },
        { en: "a³/T²", he: "a³/T²" },
      ],
      rows: [
        [{ en: "Mercury", he: "כוכב חמה" }, "0.3871", "0.2408", "1.000"],
        [{ en: "Venus", he: "נוגה" }, "0.7233", "0.6152", "1.000"],
        [{ en: "Earth", he: "כדור הארץ" }, "1.0000", "1.0000", "1.000"],
        [{ en: "Mars", he: "מאדים" }, "1.5237", "1.8808", "1.000"],
        [{ en: "Jupiter", he: "צדק" }, "5.2029", "11.862", "1.001"],
        [{ en: "Saturn", he: "שבתאי" }, "9.537", "29.457", "1.000"],
      ],
    },
    links: [],
    terms: ["ellipse", "focus", "eccentricity", "semi-major-axis", "central-force", "quadrant"],
  },

  "christiaan-huygens": {
    figures: [],
    formulas: [
      {
        tex: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
        text: {
          en: "The time of one full swing, for small swings. With it, a clockmaker can work out how long a pendulum must be, and a traveller can measure gravity with a string.",
          he: "הזמן של תנודה שלמה אחת, בתנודות קטנות. בעזרתה שען יכול לחשב מה צריך להיות אורך המטוטלת, ונוסע יכול למדוד את כוח הכבידה בעזרת חוט.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      },
      {
        tex: "a = \\frac{v^{2}}{r}",
        text: {
          en: "How hard a body on a circular path has to be pulled inwards. Huygens worked it out in 1659, years before Newton used the same result for the Moon.",
          he: "באיזו עוצמה צריך למשוך פנימה גוף שנע במעגל. הויגנס מצא זאת בשנת 1659, שנים לפני שניוטון השתמש באותה תוצאה עבור הירח.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
      },
    ],
    table: {
      title: { en: "How long must a pendulum be?", he: "כמה ארוכה צריכה להיות מטוטלת?" },
      intro: {
        en: "Because of the square root, a pendulum has to be four times longer to swing half as often.",
        he: "בגלל השורש הריבועי, מטוטלת צריכה להיות ארוכה פי ארבעה כדי להתנדנד בחצי מהקצב.",
      },
      header: [
        { en: "Length", he: "אורך" },
        { en: "One full swing", he: "תנודה שלמה" },
        { en: "Where you meet it", he: "היכן פוגשים אותה" },
      ],
      rows: [
        [{ en: "0.25 m", he: "0.25 מ׳" }, { en: "1.0 s", he: "1.0 שנ׳" }, { en: "Small wall clock", he: "שעון קיר קטן" }],
        [{ en: "0.99 m", he: "0.99 מ׳" }, { en: "2.0 s", he: "2.0 שנ׳" }, { en: "Longcase clock, one tick a second", he: "שעון מטוטלת עומד, תקתוק אחד בשנייה" }],
        [{ en: "4 m", he: "4 מ׳" }, { en: "4.0 s", he: "4.0 שנ׳" }, { en: "Large tower clock", he: "שעון מגדל גדול" }],
        [{ en: "67 m", he: "67 מ׳" }, { en: "16.4 s", he: "16.4 שנ׳" }, { en: "Foucault's pendulum in the Panthéon", he: "המטוטלת של פוקו בפנתאון" }],
      ],
    },
    links: [],
    terms: ["pendulum-clock", "huygens-principle", "isochronism", "tautochrone", "cycloid", "centrifugal-force"],
  },

  "nicolaus-copernicus": {
    figures: [],
    formulas: [
      {
        tex: "\\frac{1}{P} = \\frac{1}{E} - \\frac{1}{S}",
        text: {
          en: "If the Earth moves too, a planet's true year P can be worked out from what we see. E is the Earth's year and S is the time between two moments when an outer planet stands opposite the Sun. For Mars, S is 780 days, which gives a year of 687 days.",
          he: "אם גם כדור הארץ נע, אפשר לחשב את השנה האמיתית P של כוכב לכת ממה שרואים. E היא השנה של כדור הארץ, ו-S הוא הזמן בין שני רגעים שבהם כוכב לכת חיצוני ניצב מול השמש. עבור מאדים S הוא 780 יום, ומכאן ששנתו היא 687 יום.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      },
    ],
    table: {
      title: { en: "The size of the solar system", he: "גודלה של מערכת השמש" },
      intro: {
        en: "Putting the Sun in the middle fixed the distances to the planets for the first time. Here are Copernicus's values next to today's, with the Earth's distance from the Sun as 1.",
        he: "הצבת השמש במרכז קבעה לראשונה את המרחקים אל כוכבי הלכת. אלה הערכים של קופרניקוס לצד הערכים של היום, כשמרחק כדור הארץ מהשמש הוא 1.",
      },
      header: [
        { en: "Planet", he: "כוכב לכת" },
        { en: "Copernicus", he: "קופרניקוס" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Mercury", he: "כוכב חמה" }, "0.38", "0.39"],
        [{ en: "Venus", he: "נוגה" }, "0.72", "0.72"],
        [{ en: "Earth", he: "כדור הארץ" }, "1.00", "1.00"],
        [{ en: "Mars", he: "מאדים" }, "1.52", "1.52"],
        [{ en: "Jupiter", he: "צדק" }, "5.22", "5.20"],
        [{ en: "Saturn", he: "שבתאי" }, "9.17", "9.54"],
      ],
    },
    links: [],
    terms: ["epicycle"],
  },

  "tycho-brahe": {
    figures: [],
    formulas: [
      {
        tex: "p \\approx \\frac{R_{\\oplus}}{d}",
        text: {
          en: "Parallax: seen from two places on the Earth, a nearby object shifts against the stars. The Moon shifts by up to about a degree. The new star of 1572 did not shift at all, so it had to be much farther away than the Moon.",
          he: "פרלקסה: כשמביטים בעצם קרוב משני מקומות על פני הארץ, הוא זז ביחס לכוכבים. הירח זז עד כמעלה אחת בקירוב. הכוכב החדש של 1572 לא זז כלל, ולכן הוא היה חייב להיות רחוק הרבה יותר מהירח.",
        },
      },
    ],
    table: {
      title: { en: "How finely the sky was measured", he: "באיזה דיוק נמדדו השמיים" },
      intro: {
        en: "A full Moon is about 30 arcminutes wide, and one arcminute is 60 arcseconds. All figures are approximate.",
        he: "רוחבו של ירח מלא הוא כ-30 דקות קשת, ודקת קשת אחת היא 60 שניות קשת. כל המספרים מקורבים.",
      },
      header: [
        { en: "Who", he: "מי" },
        { en: "When", he: "מתי" },
        { en: "Precision", he: "דיוק" },
      ],
      rows: [
        [{ en: "Ptolemy", he: "תלמי" }, "c. 150", { en: "10 arcminutes", he: "10 דקות קשת" }],
        [{ en: "Tycho Brahe", he: "טיכו ברהה" }, "1576–1597", { en: "1 arcminute", he: "דקת קשת אחת" }],
        [{ en: "Hipparcos satellite", he: "הלוויין היפרכוס" }, "1989–1993", { en: "0.001 arcseconds", he: "0.001 שניות קשת" }],
        [{ en: "Gaia satellite, bright stars", he: "הלוויין גאיה, כוכבים בהירים" }, "2014–2025", { en: "0.00002 arcseconds", he: "0.00002 שניות קשת" }],
      ],
    },
    links: [],
    terms: ["quadrant"],
  },

  "nikola-tesla": {
    figures: [],
    formulas: [
      {
        tex: "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
        text: {
          en: "The natural frequency of a circuit with a coil L and a capacitor C. A Tesla coil tunes two such circuits to the same frequency, so energy builds up from one to the other.",
          he: "התדירות הטבעית של מעגל עם סליל L וקבל C. סליל טסלה מכוון שני מעגלים כאלה לאותה תדירות, וכך האנרגיה עוברת מאחד לשני ומצטברת.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "rlc-circuits-and-resonance" },
      },
      {
        tex: "\\frac{V_2}{V_1} = \\frac{N_2}{N_1}",
        text: {
          en: "A transformer changes voltage in the ratio of its turns of wire. It needs a changing current, which is why alternating current won.",
          he: "שנאי משנה את המתח לפי היחס בין מספרי הכריכות שלו. הוא זקוק לזרם משתנה, ולכן הזרם החילופי ניצח.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "transformers" },
      },
    ],
    table: {
      title: { en: "Why send power at high voltage?", he: "למה להעביר חשמל במתח גבוה?" },
      intro: {
        en: "An example: 1 megawatt sent down a line with a resistance of 10 ohms. The loss in the wire is I²R, so ten times the voltage means a hundred times less waste.",
        he: "דוגמה: מגה-ואט אחד שנשלח בקו שהתנגדותו 10 אוהם. ההפסד בחוט הוא I²R, ולכן מתח גבוה פי עשרה פירושו בזבוז קטן פי מאה.",
      },
      header: [
        { en: "Voltage", he: "מתח" },
        { en: "Current", he: "זרם" },
        { en: "Lost as heat", he: "אובד כחום" },
        { en: "Share of the power", he: "חלק מההספק" },
      ],
      rows: [
        ["5 kV", "200 A", "400 kW", "40%"],
        ["10 kV", "100 A", "100 kW", "10%"],
        ["100 kV", "10 A", "1 kW", "0.1%"],
      ],
    },
    links: [],
    terms: ["transformer", "resonance", "mutual-inductance"],
  },

  "albert-einstein": {
    figures: [],
    formulas: [
      {
        tex: "E = m\\,c^{2}",
        text: {
          en: "Mass is a form of energy. Because c² is so large, a gram of matter is worth about 90 trillion joules.",
          he: "מסה היא צורה של אנרגיה. מכיוון ש-c² גדול כל כך, גרם אחד של חומר שווה כ-90 טריליון ג׳ול.",
        },
        topic: { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
      },
      {
        tex: "G_{\\mu\\nu} = \\frac{8\\pi G}{c^{4}}\\,T_{\\mu\\nu}",
        text: {
          en: "General relativity in one line. The left side is the curvature of spacetime; the right side is the matter and energy that bends it.",
          he: "תורת היחסות הכללית בשורה אחת. בצד שמאל העקמומיות של המרחב-זמן, ובצד ימין החומר והאנרגיה שמעקמים אותו.",
        },
        topic: { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
      },
      {
        tex: "E_{\\text{max}} = h\\nu - \\varphi",
        text: {
          en: "The photoelectric effect: light knocks electrons out of a metal one quantum at a time. Brighter light frees more electrons, but only bluer light frees faster ones. This is the work the Nobel Prize named.",
          he: "האפקט הפוטואלקטרי: אור עוקר אלקטרונים ממתכת, קוונט אחד בכל פעם. אור חזק יותר משחרר יותר אלקטרונים, אבל רק אור כחול יותר משחרר אלקטרונים מהירים יותר. על העבודה הזאת ניתן פרס הנובל.",
        },
      },
    ],
    table: {
      title: { en: "Four papers in 1905", he: "ארבעה מאמרים בשנת 1905" },
      intro: {
        en: "The dates are when the journal Annalen der Physik received each paper. Einstein was 26 and working at the patent office.",
        he: "התאריכים הם המועדים שבהם קיבל כתב העת Annalen der Physik כל מאמר. איינשטיין היה בן 26 ועבד במשרד הפטנטים.",
      },
      header: [
        { en: "Received", he: "התקבל" },
        { en: "Subject", he: "נושא" },
        { en: "What it showed", he: "מה הוא הראה" },
      ],
      rows: [
        [{ en: "18 March", he: "18 במרץ" }, { en: "Light quanta", he: "קוונטים של אור" }, { en: "Light carries energy in packets", he: "האור נושא אנרגיה במנות" }],
        [{ en: "11 May", he: "11 במאי" }, { en: "Brownian motion", he: "תנועה בראונית" }, { en: "Atoms are real and can be counted", he: "האטומים אמיתיים ואפשר לספור אותם" }],
        [{ en: "30 June", he: "30 ביוני" }, { en: "Special relativity", he: "יחסות פרטית" }, { en: "Time and length depend on the observer", he: "זמן ואורך תלויים בצופה" }],
        [{ en: "27 September", he: "27 בספטמבר" }, { en: "Mass and energy", he: "מסה ואנרגיה" }, { en: "A body that gives off energy loses mass", he: "גוף שפולט אנרגיה מאבד מסה" }],
      ],
    },
    links: [],
    terms: ["mass-energy-equivalence", "time-dilation", "spacetime", "equivalence-principle", "einstein-field-equations", "gravitational-lensing", "gravitational-wave", "brownian-motion", "perihelion-precession"],
  },

  "leonhard-euler": {
    figures: [],
    formulas: [
      {
        tex: "e^{i x} = \\cos x + i\\sin x",
        text: {
          en: "Euler's formula ties growth to rotation. Physicists use it every time they write a wave or an oscillation as a complex number.",
          he: "נוסחת אוילר קושרת בין גדילה לסיבוב. פיזיקאים משתמשים בה בכל פעם שהם כותבים גל או תנודה כמספר מרוכב.",
        },
      },
      {
        tex: "\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot q} - \\frac{\\partial L}{\\partial q} = 0",
        text: {
          en: "The Euler–Lagrange equation: describe a system by one function L, and this gives its motion.",
          he: "משוואת אוילר–לגראנז׳: מתארים מערכת בפונקציה אחת L, והמשוואה נותנת את תנועתה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-lagrangian" },
      },
      {
        tex: "F = \\frac{\\pi^{2} E I}{L^{2}}",
        text: {
          en: "The load at which a slender column, hinged at both ends, suddenly bows sideways. Make it twice as long and it holds a quarter of the weight.",
          he: "העומס שבו עמוד דק, המחובר בצירים בשני קצותיו, מתעקם פתאום הצידה. אם מאריכים אותו פי שניים הוא נושא רבע מהמשקל.",
        },
      },
    ],
    table: {
      title: { en: "The notation we still use", he: "הסימונים שמשמשים אותנו עד היום" },
      intro: {
        en: "Some of these Euler invented; π he took up from William Jones, who used it in 1706, and made standard.",
        he: "חלק מהסימונים אוילר המציא. את π הוא אימץ מוויליאם ג׳ונס, שהשתמש בו ב-1706, והפך אותו למקובל.",
      },
      header: [
        { en: "Symbol", he: "סימון" },
        { en: "Meaning", he: "משמעות" },
        { en: "In Euler's work from", he: "אצל אוילר משנת" },
      ],
      rows: [
        ["e", { en: "Base of natural logarithms", he: "בסיס הלוגריתם הטבעי" }, "1727"],
        ["f(x)", { en: "A function of x", he: "פונקציה של x" }, "1734"],
        ["π", { en: "Circumference over diameter", he: "היקף המעגל חלקי קוטרו" }, "1736"],
        ["Σ", { en: "A sum", he: "סכום" }, "1755"],
        ["i", { en: "Square root of −1", he: "השורש הריבועי של ‎−1" }, "1777"],
      ],
    },
    links: [],
    terms: ["euler-lagrange-equations", "principle-of-least-action", "euler-angles", "moment-of-inertia", "principal-axes", "wave-equation"],
  },

  "james-prescott-joule": {
    figures: [],
    formulas: [
      {
        tex: "m\\,g\\,h = m_{\\text{w}}\\,c\\,\\Delta T",
        text: {
          en: "The paddle-wheel experiment in one line: the energy lost by the falling weight (left) equals the heat gained by the water (right).",
          he: "ניסוי גלגל הכפות בשורה אחת: האנרגיה שמאבדת המשקולת הנופלת (שמאל) שווה לחום שהמים מקבלים (ימין).",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      },
      {
        tex: "P = I^{2} R",
        text: {
          en: "Joule's law: the heat in a wire grows with the square of the current. It is how a toaster works, and why power lines use high voltage.",
          he: "חוק ג׳ול: החום שנוצר בחוט גדל עם ריבוע הזרם. כך פועל מצנם, ולכן קווי חשמל פועלים במתח גבוה.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
      },
    ],
    table: {
      title: { en: "Closing in on one number", he: "מתקרבים למספר אחד" },
      intro: {
        en: "Joule measured how much work makes a given amount of heat, again and again, by different methods. He worked in foot-pounds per British thermal unit; the last column is the same value in today's units.",
        he: "ג׳ול מדד שוב ושוב, בשיטות שונות, כמה עבודה יוצרת כמות נתונה של חום. הוא עבד ביחידות של רגל-ליברה ליחידת חום בריטית; בעמודה האחרונה אותו ערך ביחידות של היום.",
      },
      header: [
        { en: "Year", he: "שנה" },
        { en: "Method", he: "שיטה" },
        { en: "ft·lbf per Btu", he: "ft·lbf / Btu" },
        { en: "Joules per calorie", he: "ג׳ול לקלוריה" },
      ],
      rows: [
        ["1843", { en: "Electric current from a generator", he: "זרם חשמלי ממחולל" }, "838", "4.51"],
        ["1845", { en: "Compressing air", he: "דחיסת אוויר" }, "798", "4.29"],
        ["1847", { en: "Paddle wheel", he: "גלגל כפות" }, "782", "4.21"],
        ["1850", { en: "Paddle wheel, refined", he: "גלגל כפות משופר" }, "772", "4.15"],
        [{ en: "Today", he: "היום" }, { en: "Accepted value", he: "הערך המקובל" }, "778", "4.19"],
      ],
    },
    links: [],
    terms: ["mechanical-equivalent-of-heat", "joule", "conservation-of-energy", "first-law-of-thermodynamics", "free-expansion", "calorie"],
  },

  "james-watt": {
    figures: [],
    formulas: [
      {
        tex: "P = \\frac{W}{t}",
        text: {
          en: "Power is work divided by time. Watt's horsepower, 33,000 foot-pounds a minute, comes to about 746 of the watts later named after him.",
          he: "הספק הוא עבודה חלקי זמן. כוח הסוס של ואט, 33,000 רגל-ליברה בדקה, שווה לכ-746 מיחידות הוואט שנקראו מאוחר יותר על שמו.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      },
      {
        tex: "\\eta_{\\max} = 1 - \\frac{T_{\\text{cold}}}{T_{\\text{hot}}}",
        text: {
          en: "The best any heat engine can do, found by Sadi Carnot in 1824, five years after Watt died. It explains why a cylinder that stays hot and a condenser that stays cold is the right design.",
          he: "הנצילות המרבית של כל מנוע חום, שמצא סאדי קרנו ב-1824, חמש שנים אחרי מותו של ואט. היא מסבירה למה צילינדר שנשאר חם ומעבה שנשאר קר הם התכנון הנכון.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
      },
    ],
    table: {
      title: { en: "How much of the coal does work?", he: "כמה מהפחם הופך לעבודה?" },
      intro: {
        en: "The share of the fuel's energy that comes out as useful work. The early figures are estimates from how much water the engines pumped.",
        he: "החלק מהאנרגיה של הדלק שיוצא כעבודה מועילה. המספרים המוקדמים הם הערכות לפי כמות המים שהמנועים שאבו.",
      },
      header: [
        { en: "Engine", he: "מנוע" },
        { en: "From about", he: "בערך משנת" },
        { en: "Efficiency", he: "נצילות" },
      ],
      rows: [
        [{ en: "Newcomen", he: "ניוקומן" }, "1712", { en: "about 0.5%", he: "כ-0.5%" }],
        [{ en: "Newcomen, improved by Smeaton", he: "ניוקומן, בשיפור של סמיטון" }, "1772", { en: "about 1%", he: "כ-1%" }],
        [{ en: "Watt, separate condenser", he: "ואט, מעבה נפרד" }, "1776", { en: "about 3%", he: "כ-3%" }],
        [{ en: "Modern steam power station", he: "תחנת כוח קיטורית מודרנית" }, "2000", { en: "about 45%", he: "כ-45%" }],
      ],
    },
    links: [],
    terms: ["power", "heat-engine", "efficiency"],
  },

  "leon-foucault": {
    figures: [],
    formulas: [
      {
        tex: "\\omega = \\Omega\\,\\sin\\varphi",
        text: {
          en: "How fast the pendulum's swing appears to turn. Ω is the Earth's rotation, 15 degrees an hour, and φ is your latitude.",
          he: "באיזו מהירות נראה שמישור התנודה מסתובב. Ω הוא קצב הסיבוב של כדור הארץ, 15 מעלות בשעה, ו-φ הוא קו הרוחב שלכם.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
      },
      {
        tex: "n = \\frac{c}{v}",
        text: {
          en: "The refractive index compares the speed of light in empty space with its speed in a material. For water n is 1.33, so light is slower there, as Foucault showed in 1850. Newton's particle theory needed it to be faster.",
          he: "מקדם השבירה משווה בין מהירות האור בריק לבין מהירותו בחומר. עבור מים n הוא 1.33, כלומר האור איטי יותר במים, כפי שהראה פוקו ב-1850. תורת החלקיקים של ניוטון חייבה שהוא יהיה מהיר יותר.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "index-of-refraction" },
      },
    ],
    table: {
      title: { en: "The same pendulum around the world", he: "אותה מטוטלת ברחבי העולם" },
      intro: {
        en: "At the pole the floor turns under the pendulum once a day. At the equator it does not turn at all.",
        he: "בקוטב הרצפה מסתובבת מתחת למטוטלת פעם ביממה. בקו המשווה היא אינה מסתובבת כלל.",
      },
      header: [
        { en: "Place", he: "מקום" },
        { en: "Latitude", he: "קו רוחב" },
        { en: "Turn per hour", he: "סיבוב בשעה" },
        { en: "Full circle", he: "סיבוב שלם" },
      ],
      rows: [
        [{ en: "North Pole", he: "הקוטב הצפוני" }, "90°", "15.0°", { en: "23.9 hours", he: "23.9 שעות" }],
        [{ en: "Paris", he: "פריז" }, "48.9°", "11.3°", { en: "31.8 hours", he: "31.8 שעות" }],
        [{ en: "Jerusalem", he: "ירושלים" }, "31.8°", "7.9°", { en: "45.5 hours", he: "45.5 שעות" }],
        [{ en: "Singapore", he: "סינגפור" }, "1.4°", "0.4°", { en: "42 days", he: "42 ימים" }],
        [{ en: "Equator", he: "קו המשווה" }, "0°", "0°", { en: "never", he: "אף פעם" }],
      ],
    },
    links: [],
    terms: ["gyroscope", "coriolis-force", "speed-of-light", "eddy-current", "refractive-index", "inertial-navigation"],
  },
};
