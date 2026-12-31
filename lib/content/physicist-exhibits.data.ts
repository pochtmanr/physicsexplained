import type { PhysicistExhibits } from "./physicist-exhibits";
import { figure } from "./physicist-figures";

/**
 * Pictures, formulas, tables and links for the physicists who have them, by
 * slug. The pictures' sizes and credits are in physicist-figures.json; the
 * words are here, in every language of the site.
 */
export const EXHIBITS: Readonly<Record<string, PhysicistExhibits>> = {
  "galileo-galilei": {
    figures: [
      figure("galileo-galilei/telescopes.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Two of Galileo's telescopes", he: "שניים מהטלסקופים של גלילאו" },
        caption: {
          en: "The two telescopes by Galileo that survive, in the Museo Galileo in Florence. The upper one, of wood and paper, is 1,273 mm long and magnifies 14 times; the lower one, covered in leather, magnifies 21 times.",
          he: "שני הטלסקופים של גלילאו ששרדו, במוזיאון גלילאו בפירנצה. העליון, מעץ ונייר, אורכו 1,273 מ״מ והוא מגדיל פי 14; התחתון, מצופה עור, מגדיל פי 21.",
        },
        alt: {
          en: "Two long, thin wooden tubes mounted one above the other in a museum case.",
          he: "שני צינורות עץ ארוכים ודקים, תלויים זה מעל זה בוויטרינה של מוזיאון.",
        },
        term: "telescope",
      }),
      figure("galileo-galilei/moon-drawings.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The Moon in Sidereus Nuncius", he: "הירח בספר ״שליח הכוכבים״" },
        caption: {
          en: "Engravings of the Moon from Sidereus Nuncius (Venice, 1610), made from his telescope observations of late 1609. From the rough edge between light and dark he argued that the Moon has mountains.",
          he: "תחריטים של הירח מתוך ״שליח הכוכבים״ (ונציה, 1610), לפי התצפיות שערך בטלסקופ בסוף 1609. מהגבול המחוספס בין האור לחושך הסיק שיש על הירח הרים.",
        },
        alt: {
          en: "Five engraved discs of the Moon at different phases, with craters along the boundary between light and shadow.",
          he: "חמישה עיגולים חרוטים של הירח במופעים שונים, ועליהם מכתשים לאורך הגבול בין אור לצל.",
        },
      }),
      figure("galileo-galilei/medicean-stars.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Night by night beside Jupiter", he: "לילה אחר לילה לצד צדק" },
        caption: {
          en: "A page of Sidereus Nuncius. The circle is Jupiter, the asterisks the small \"stars\" beside it, with East (Ori.) on the left and West (Occ.) on the right. Their changing places from night to night showed they circle the planet.",
          he: "עמוד מתוך ״שליח הכוכבים״. העיגול הוא צדק, והכוכביות הן ה״כוכבים״ הקטנים שלצידו, המזרח (Ori.) משמאל והמערב (Occ.) מימין. מקומם, שהשתנה מלילה ללילה, הראה שהם מקיפים את כוכב הלכת.",
        },
        alt: {
          en: "A printed Latin page with small diagrams: a circle flanked by asterisks in a row, labelled Ori. and Occ.",
          he: "עמוד מודפס בלטינית עם תרשימים קטנים: עיגול ולצידו כוכביות בשורה, ומשני הצדדים הכיתובים Ori. ו־Occ.",
        },
      }),
      figure("galileo-galilei/discorsi-title-page.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Two New Sciences, 1638", he: "״שני מדעים חדשים״, 1638" },
        caption: {
          en: "Title page of the Discorsi e dimostrazioni matematiche, printed by the Elzeviers in Leiden in 1638, after the Dialogue had been banned in Italy. Its two sciences are the strength of materials and motion, including free fall and projectiles.",
          he: "שער הספר ״שיחות והוכחות מתמטיות על שני מדעים חדשים״, שהודפס בבית הדפוס של משפחת אלזביר בליידן ב־1638, אחרי שה״דיאלוג״ נאסר באיטליה. שני המדעים הם חוזק החומרים ותורת התנועה, ובה נפילה חופשית ותנועת קליעים.",
        },
        alt: {
          en: "A 17th-century Italian title page with a woodcut of a man beside a tree and the imprint In Leida, Appresso gli Elsevirii, 1638.",
          he: "שער ספר איטלקי מהמאה ה־17 ובו חיתוך עץ של אדם לצד עץ, והכיתוב In Leida, Appresso gli Elsevirii, 1638.",
        },
        term: "free-fall",
      }),
    ],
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
      {
        tex: "y = x\\tan\\theta - \\frac{g\\,x^{2}}{2\\,v^{2}\\cos^{2}\\theta}",
        text: {
          en: "A thrown body keeps its sideways speed while it falls exactly as a dropped one does. The two motions add up to a parabola. Galileo found the parabolic path around 1607–08 and set out his account of projectiles in Two New Sciences.",
          he: "גוף שנזרק שומר על מהירותו לרוחב, ובאותו זמן נופל בדיוק כמו גוף שהופל. שתי התנועות יחד יוצרות פרבולה. גלילאו מצא את המסלול הפרבולי בסביבות 1607–1608 והציג את תורת הקליעים שלו ב״שני מדעים חדשים״.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
      },
      {
        tex: "x' = x - v\\,t,\\qquad t' = t",
        text: {
          en: "In the Dialogue (1632) he argued that a stone dropped from the mast of a steadily moving ship lands at the foot of the mast, just as one dropped from a tower lands at its foot on a moving Earth. Motion shared by everything cannot be noticed from inside. In modern form: measure from a frame moving at speed v and positions shift by vt, while the laws of motion stay the same.",
          he: "ב״דיאלוג״ (1632) טען שאבן שמופלת מראש התורן של ספינה שנעה במהירות קבועה נוחתת לרגלי התורן, בדיוק כמו שאבן שמופלת ממגדל נוחתת לרגליו על כדור ארץ נע. תנועה שכל הדברים שותפים לה אי אפשר להרגיש מבפנים. בניסוח מודרני: מי שמודד ממערכת שנעה במהירות v רואה את המקומות מוזזים ב־vt, וחוקי התנועה נשארים אותו דבר.",
        },
        topic: { branchSlug: "relativity", topicSlug: "galilean-relativity" },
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
        [{ en: "Ganymede", he: "גנימד" }, { en: "7.15 days", he: "7.15 ימים" }, { en: "1,070,400 km", he: "1,070,400 ק״מ" }, { en: "5,262 km", he: "5,262 ק״מ" }],
        [{ en: "Callisto", he: "קליסטו" }, { en: "16.69 days", he: "16.69 ימים" }, { en: "1,882,700 km", he: "1,882,700 ק״מ" }, { en: "4,821 km", he: "4,821 ק״מ" }],
      ],
    },
    links: [
      {
        url: "https://catalogue.museogalileo.it/object/GalileosTelescope.html",
        label: { en: "Galileo's telescope, about 1610 (inv. 2427)", he: "הטלסקופ של גלילאו, בסביבות 1610 (פריט 2427)" },
        publisher: "Museo Galileo, Florence",
      },
      {
        url: "https://catalogue.museogalileo.it/object/GalileosTelescope_n01.html",
        label: { en: "Galileo's telescope, late 1609 to early 1610 (inv. 2428)", he: "הטלסקופ של גלילאו, סוף 1609 עד תחילת 1610 (פריט 2428)" },
        publisher: "Museo Galileo, Florence",
      },
      {
        url: "https://library.si.edu/digital-library/book/sidereusnuncius00gali",
        label: { en: "Sidereus Nuncius (Venice, 1610), a scanned copy", he: "״שליח הכוכבים״ (ונציה, 1610), עותק סרוק" },
        publisher: "Smithsonian Libraries and Archives",
      },
      {
        url: "https://rmda.kulib.kyoto-u.ac.jp/en/item/RB00028885",
        label: { en: "Discorsi e dimostrazioni matematiche (Leiden, 1638), a scanned copy", he: "״שיחות והוכחות מתמטיות על שני מדעים חדשים״ (ליידן, 1638), עותק סרוק" },
        publisher: "Kyoto University Rare Materials Digital Archive",
      },
      {
        url: "https://galileo.library.rice.edu/chron/galileo.html",
        label: { en: "A detailed chronology of Galileo's life", he: "כרונולוגיה מפורטת של חייו של גלילאו" },
        publisher: "The Galileo Project, Rice University",
      },
    ],
    terms: ["telescope", "pendulum-clock", "isochronism", "free-fall", "inertia", "projectile-motion", "galilean-invariance", "parabola", "thermometer"],
  },

  "isaac-newton": {
    figures: [
      figure("isaac-newton/reflecting-telescope.avif", {
        beside: "biography",
        at: 3,
        title: { en: "His reflecting telescope", he: "הטלסקופ המחזיר אור שלו" },
        caption: {
          en: "The Science Museum's 1924 replica of the telescope Newton made in 1668. A concave mirror at the bottom of the tube gathers the light and a small flat mirror sends it out sideways to the eyepiece, so no lens splits it into false colours. The Royal Society keeps the original.",
          he: "העתק שהכין מוזיאון המדע בלונדון ב־1924 לטלסקופ שבנה ניוטון ב־1668. מראה קעורה בתחתית הצינור אוספת את האור, ומראה שטוחה קטנה מטה אותו הצידה אל העינית, כך שאין עדשה שמפרקת אותו לצבעים מדומים. המקור שמור בחברה המלכותית.",
        },
        alt: {
          en: "A short tilted tube resting on a wooden ball and turned stand, with a small eyepiece on its side near the open end.",
          he: "צינור קצר ונטוי המונח על כדור עץ ומעמד מחורט, ועינית קטנה בצידו סמוך לקצה הפתוח.",
        },
        term: "telescope",
      }),
      figure("isaac-newton/principia-title-page.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The Principia, 1687", he: "ה־Principia, 1687" },
        caption: {
          en: "Title page of the first edition. It names Newton as Lucasian Professor at Trinity College, Cambridge, and carries the Royal Society's imprimatur signed by its president, Samuel Pepys. Halley paid for the printing.",
          he: "שער המהדורה הראשונה. הוא מציג את ניוטון כפרופסור לוקסיאני בקולג' טריניטי בקיימברידג', ונושא את אישור ההדפסה של החברה המלכותית בחתימת נשיאה, סמואל פפיס. האלי מימן את ההדפסה.",
        },
        alt: {
          en: "A printed Latin title page: Philosophiae Naturalis Principia Mathematica, Autore Is. Newton, with the imprimatur of S. Pepys and the date 1687.",
          he: "שער מודפס בלטינית: Philosophiae Naturalis Principia Mathematica, מאת אייזק ניוטון, עם אישור ההדפסה של ס. פפיס והשנה 1687.",
        },
      }),
    ],
    formulas: [
      {
        tex: "F = m\\,a",
        text: {
          en: "The second law in its modern form: the net force on a body changes its velocity, and the more mass the body has, the smaller the acceleration.",
          he: "החוק השני בניסוחו המודרני: הכוח השקול משנה את מהירותו של גוף, וככל שמסתו גדולה יותר, התאוצה קטנה יותר.",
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
      {
        tex: "T^{2} = \\frac{4\\pi^{2}}{G M}\\,a^{3}",
        text: {
          en: "Kepler's third law, which follows from the inverse-square pull: the square of a planet's year grows with the cube of its distance from the Sun. Newton's version adds the Sun's mass M, so a measured orbit tells you how heavy the central body is.",
          he: "החוק השלישי של קפלר, שנובע מן המשיכה ההולכת וקטנה עם ריבוע המרחק: ריבוע שנת כוכב הלכת גדל עם חזקה שלישית של מרחקו מהשמש. בגרסה של ניוטון מופיעה גם מסת השמש M, כך שמסלול שנמדד מגלה כמה כבד הגוף המרכזי.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      },
    ],
    table: {
      title: { en: "An apple and the Moon", he: "תפוח והירח" },
      intro: {
        en: "From 1666 Newton asked whether the Earth's gravity reaches the Moon. The Moon is about 60 times farther from the Earth's centre than an apple on the ground, so an inverse-square pull should make it fall 60 × 60 = 3,600 times more slowly. Modern values bear this out.",
        he: "החל מ־1666 שאל ניוטון אם כוח הכובד של כדור הארץ מגיע עד הירח. הירח רחוק בערך פי 60 ממרכז כדור הארץ מאשר תפוח על הקרקע, ולכן משיכה שקטנה עם ריבוע המרחק אמורה לגרום לו ליפול לאט יותר פי 60 × 60 = 3,600. הערכים המודרניים מאשרים זאת.",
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
    links: [
      {
        url: "https://archive.org/details/philosophiaenat00newt",
        label: { en: "Principia, first edition (1687), full scan", he: "ה־Principia, מהדורה ראשונה (1687), סריקה מלאה" },
        publisher: "Internet Archive (Smithsonian Libraries)",
      },
      {
        url: "https://archive.org/details/opticksortreatis00newt",
        label: { en: "Opticks, first edition (1704), full scan", he: "Opticks, מהדורה ראשונה (1704), סריקה מלאה" },
        publisher: "Internet Archive (University of California Libraries)",
      },
      {
        url: "https://doi.org/10.1098/rstl.1671.0072",
        label: { en: "His 1672 letter on light and colours, as printed", he: "מכתבו מ־1672 על האור והצבעים, כפי שנדפס" },
        publisher: "Philosophical Transactions of the Royal Society",
      },
      {
        url: "https://cudl.lib.cam.ac.uk/collections/newton/1",
        label: { en: "Newton's papers and his annotated Principia", he: "כתבי ניוטון והעותק של ה־Principia עם הערותיו" },
        publisher: "Cambridge University Library",
      },
      {
        url: "https://www.newtonproject.ox.ac.uk/",
        label: { en: "The Newton Project: all his writings, transcribed", he: "פרויקט ניוטון: כל כתביו, מתועתקים" },
        publisher: "The Newton Project",
      },
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co56834",
        label: { en: "Replica of his reflecting telescope", he: "העתק של הטלסקופ המחזיר אור שלו" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://www.westminster-abbey.org/abbey-commemorations/commemorations/sir-isaac-newton",
        label: { en: "His grave and monument", he: "קברו והאנדרטה שלו" },
        publisher: "Westminster Abbey",
      },
    ],
    terms: ["newtons-laws-of-motion", "inverse-square-law", "telescope", "optical-dispersion-term", "shell-theorem", "tidal-force", "derivative", "gravitational-field", "newtonian-fluid"],
  },

  "johannes-kepler": {
    figures: [
      figure("johannes-kepler/mysterium-solids.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The five solids between the planets", he: "חמשת הגופים שבין כוכבי הלכת" },
        caption: {
          en: "Plate III of Mysterium cosmographicum (1596). Kepler nested the five regular solids between the spheres of the six planets then known, with the cube outermost. The spacing matched Copernicus's distances to within 10 per cent; the idea was wrong, but the book brought him to Tycho Brahe.",
          he: "לוח III מתוך Mysterium cosmographicum ‏(1596). קפלר שיבץ את חמשת הגופים המשוכללים בין הספֵרות של ששת כוכבי הלכת שהיו ידועים אז, והקובייה החיצונית מכולם. המרווחים התאימו למרחקים של קופרניקוס בטעות של פחות מ־10 אחוזים. הרעיון היה שגוי, אבל הספר הוא שהביא אותו אל טיכו ברהה.",
        },
        alt: {
          en: "An engraving of nested spheres and geometric solids, a cube enclosing a pyramid and smaller shapes, standing on an ornate base.",
          he: "תחריט של ספֵרות וגופים גאומטריים זה בתוך זה: קובייה שבתוכה פירמידה וצורות קטנות יותר, על בסיס מעוטר.",
        },
      }),
      figure("johannes-kepler/mars-loops.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Mars from 1580 to 1596", he: "מאדים בין 1580 ל־1596" },
        caption: {
          en: "Page 4 of Astronomia nova (1609): the path of Mars from 1580 to 1596 as Tycho Brahe saw it from the Earth, drawn with the Earth at the centre. The tangle of loops is what circle-based astronomy had to explain; Kepler went on to replace it with a single ellipse round the Sun.",
          he: "עמוד 4 של Astronomia nova ‏(1609): מסלולו של מאדים בין 1580 ל־1596 כפי שטיכו ברהה ראה אותו מכדור הארץ, משורטט כשכדור הארץ במרכז. סבך הלולאות הזה הוא מה שאסטרונומיה של מעגלים נדרשה להסביר. קפלר החליף אותו באליפסה אחת סביב השמש.",
        },
        alt: {
          en: "A printed book page with a large circular diagram of interlocking loops above two blocks of Latin text.",
          he: "עמוד ספר מודפס ובו תרשים עגול וגדול של לולאות שלובות זו בזו, מעל שתי פסקאות טקסט בלטינית.",
        },
      }),
      figure("johannes-kepler/rudolphine-tables.avif", {
        beside: "biography",
        at: 6,
        title: { en: "The Rudolphine Tables", he: "הלוחות הרודולפיניים" },
        caption: {
          en: "Two pages of the Tabulae Rudolphinae (Ulm, 1627): the opening of part three, on eclipses of the Sun and Moon, and a table of the Moon's latitude. Finishing the tables was Tycho's dying wish; they were far more accurate than any earlier planetary tables.",
          he: "שני עמודים מתוך Tabulae Rudolphinae ‏(אולם, 1627): פתיחת החלק השלישי, על ליקויי חמה וליקויי לבנה, ולוח של רוחב הירח. השלמת הלוחות הייתה משאלתו האחרונה של טיכו, והם היו מדויקים בהרבה מכל לוחות כוכבי הלכת שקדמו להם.",
        },
        alt: {
          en: "Two facing pages of an old printed book filled with columns of numbers under Latin headings.",
          he: "שני עמודים סמוכים בספר מודפס ישן, מלאים טורי מספרים תחת כותרות בלטינית.",
        },
      }),
    ],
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
        topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      },
      {
        tex: "T^{2} \\propto a^{3}",
        text: {
          en: "Third law, found on 15 May 1618: the square of a planet's year goes as the cube of its mean distance from the Sun. A planet four times as far out takes eight times as long to go round.",
          he: "החוק השלישי, שנמצא ב־15 במאי 1618: ריבוע השנה של כוכב לכת גדל כמו החזקה השלישית של מרחקו הממוצע מהשמש. כוכב לכת רחוק פי ארבעה מקיף את השמש בזמן ארוך פי שמונה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      },
    ],
    table: {
      title: { en: "Testing the third law", he: "בדיקת החוק השלישי" },
      intro: {
        en: "Modern values (NASA and JPL) for the six planets Kepler knew. Measure distance in units of the Earth's distance from the Sun (AU) and time in years, and a³/T² comes out as 1 for every one of them.",
        he: "ערכים מודרניים (נאס״א ו־JPL) לששת כוכבי הלכת שקפלר הכיר. מודדים מרחק ביחידות של מרחק כדור הארץ מהשמש (AU) וזמן בשנים, ואז a³/T² יוצא 1 עבור כל אחד מהם.",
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
        [{ en: "Saturn", he: "שבתאי" }, "9.537", "29.447", "1.000"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/Astronomianovaa00Kepl",
        label: { en: "Astronomia nova, first edition (1609), full scan", he: "Astronomia nova, מהדורה ראשונה (1609), סריקה מלאה" },
        publisher: "Internet Archive (Smithsonian Libraries)",
      },
      {
        url: "https://archive.org/details/ioanniskepplerih00kepl",
        label: { en: "Harmonices mundi, first edition (Linz, 1619), full scan", he: "Harmonices mundi, מהדורה ראשונה (לינץ, 1619), סריקה מלאה" },
        publisher: "Internet Archive (Smithsonian Libraries)",
      },
      {
        url: "https://www.kepler-museum.de/",
        label: { en: "The Kepler Museum in his birth house, Weil der Stadt", he: "מוזיאון קפלר בבית הולדתו, וייל דר שטאט" },
        publisher: "Kepler-Gesellschaft, Weil der Stadt",
      },
      {
        url: "https://www.lindahall.org/about/news/scientist-of-the-day/johannes-kepler-4/",
        label: { en: "The war on Mars and the library's copy of Astronomia nova", he: "המלחמה במאדים והעותק של Astronomia nova בספרייה" },
        publisher: "Linda Hall Library, Kansas City",
      },
      {
        url: "https://catalogue.museogalileo.it/biography/JohannesKepler.html",
        label: { en: "Biography and timeline", he: "ביוגרפיה וציר זמן" },
        publisher: "Museo Galileo, Florence",
      },
      {
        url: "https://galileo.library.rice.edu/sci/kepler.html",
        label: { en: "Johannes Kepler, in the Galileo Project", he: "יוהנס קפלר, בפרויקט גלילאו" },
        publisher: "Rice University",
      },
    ],
    terms: ["ellipse", "focus", "eccentricity", "semi-major-axis", "angular-momentum", "central-force", "telescope"],
  },

  "christiaan-huygens": {
    figures: [
      figure("christiaan-huygens/saturn.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Saturn's ring in Systema Saturnium, 1659", he: "הטבעת של שבתאי ב״Systema Saturnium״, 1659" },
        caption: {
          en: "Page 55 of Systema Saturnium (The Hague, 1659). Above, Saturn at points around its orbit, with the Earth's smaller orbit round the Sun in the middle: seen from here, the ring opens wide, narrows to a line and opens again. Below, the ring at its widest, its long and short axes, the text says, nearly as 5 to 2.",
          he: "עמוד 55 מתוך ״Systema Saturnium״ (האג, 1659). למעלה, שבתאי בנקודות שונות לאורך מסלולו, ובמרכז מסלולו הקטן של כדור הארץ סביב השמש: במבט מכאן הטבעת נפתחת לרווחה, מצטמצמת לקו ונפתחת שוב. למטה, הטבעת במלוא פתיחתה; לפי הטקסט, היחס בין הציר הארוך לקצר שלה הוא בערך 5 ל־2.",
        },
        alt: {
          en: "A printed Latin page: an oval orbit with small drawings of ringed Saturn at many points, and below it a large dark panel showing Saturn with its ring wide open.",
          he: "עמוד מודפס בלטינית: מסלול סגלגל ועליו ציורים קטנים של שבתאי וטבעתו בנקודות רבות, ומתחתיו לוח כהה גדול ובו שבתאי עם טבעת פתוחה לרווחה.",
        },
      }),
      figure("christiaan-huygens/clock.avif", {
        beside: "biography",
        at: 3,
        title: { en: "A pendulum clock and Horologium oscillatorium", he: "שעון מטוטלת ו״Horologium oscillatorium״" },
        caption: {
          en: "An early pendulum clock of Huygens's design beside a copy of Horologium oscillatorium (Paris, 1673), open at the plate of his clock, in Rijksmuseum Boerhaave, Leiden.",
          he: "שעון מטוטלת מוקדם בתכנון של הויגנס, לצד עותק של ״Horologium oscillatorium״ (פריז, 1673) הפתוח בלוח האיורים של השעון, במוזיאון בורהאווה בליידן.",
        },
        alt: {
          en: "A small square clock with a gilt dial in a black case, next to an open book showing engraved drawings of a clock movement and pendulum.",
          he: "שעון מרובע קטן עם לוח מוזהב בתיבה שחורה, ולצידו ספר פתוח ובו תחריטים של מנגנון שעון ומטוטלת.",
        },
        term: "pendulum-clock",
      }),
      figure("christiaan-huygens/traite-title-page.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Traité de la lumière, 1690", he: "״מסה על האור״ (Traité de la lumière), 1690" },
        caption: {
          en: "Title page of the Treatise on Light, printed in Leiden by Pierre van der Aa in 1690, the author given only as \"C. H. D. Z.\". It promises the causes of reflection, refraction and \"the strange refraction of Iceland crystal\", with a Discourse on the Cause of Gravity.",
          he: "שער ״מסה על האור״, שהודפס בליידן אצל פייר ואן דר א ב־1690 ושם המחבר מופיע בו רק בראשי התיבות \"C. H. D. Z.\". הוא מבטיח להסביר את סיבות ההחזרה, השבירה ו״השבירה המוזרה של הגביש האיסלנדי״, ומצורף אליו מאמר על סיבת הכובד.",
        },
        alt: {
          en: "A French title page in red and black type with a small round woodcut and the imprint A Leide, chez Pierre vander Aa, MDCXC.",
          he: "שער ספר צרפתי באותיות אדומות ושחורות, עם חיתוך עץ עגול קטן והכיתוב A Leide, chez Pierre vander Aa, MDCXC.",
        },
        term: "huygens-principle",
      }),
    ],
    formulas: [
      {
        tex: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
        text: {
          en: "The time of one full swing, for small swings. Huygens published the relation in Horologium oscillatorium (1673); in 1659 he had used it to find how far a body falls in the first second.",
          he: "הזמן של תנודה שלמה אחת, בתנודות קטנות. הויגנס פרסם את הקשר ב״Horologium oscillatorium״ (1673); כבר ב־1659 השתמש בו כדי למצוא כמה גוף נופל בשנייה הראשונה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      },
      {
        tex: "a = \\frac{v^{2}}{r}",
        text: {
          en: "How hard a body moving in a circle pulls on its cord: in proportion to the square of its speed, and inversely to the radius. Huygens found it in 1659 and printed it, without proof, in 1673. He thought of it as the body's tendency to fly outwards, its centrifugal force.",
          he: "באיזו עוצמה מושך גוף הנע במעגל את החוט שלו: ביחס ישר לריבוע מהירותו וביחס הפוך לרדיוס. הויגנס מצא זאת ב־1659 והדפיס זאת, בלי הוכחה, ב־1673. הוא חשב על כך כעל נטייתו של הגוף לברוח החוצה – הכוח הצנטריפוגלי.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
      },
      {
        tex: "\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{v_1}{v_2}",
        text: {
          en: "The law of refraction from wavelets. When a wavefront enters a medium where light is slower, its wavelets grow less in the same time and the front turns. The ratio of the sines is the ratio of the speeds, so on Huygens's theory light must slow down in glass and water.",
          he: "חוק השבירה מתוך הגלונים. כשחזית גל נכנסת לתווך שבו האור איטי יותר, הגלונים שלה גדלים פחות באותו זמן והחזית מסתובבת. היחס בין הסינוסים הוא היחס בין המהירויות, ולכן לפי תורת הויגנס האור חייב להאט בזכוכית ובמים.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "index-of-refraction" },
      },
      {
        tex: "v_A - v_B = u_B - u_A",
        text: {
          en: "In an elastic collision two bodies separate as fast as they approached: v are the speeds before, u after. Huygens derived it in 1656 from the relativity of motion, against Descartes's rules, and showed that the sum of each mass times its speed squared is the same before and after.",
          he: "בהתנגשות אלסטית שני גופים מתרחקים זה מזה באותה מהירות שבה התקרבו: v הן המהירויות לפני ההתנגשות, u אחריה. הויגנס גזר זאת ב־1656 מתוך יחסיות התנועה, כנגד החוקים של דקארט, והראה שסכום המכפלות של כל מסה בריבוע מהירותה זהה לפני ואחרי.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
      },
    ],
    table: {
      title: { en: "Huygens's numbers and today's", he: "המספרים של הויגנס והמספרים של היום" },
      intro: {
        en: "Three of his measurements beside modern values. Converted at 0.3139 m to the Rhenish foot, his fall in the first second is within two millimetres of today's. His time for light comes from Rømer's observations of Jupiter's moons, quoted in the Traité de la lumière.",
        he: "שלוש מן המדידות שלו לצד הערכים של היום. בהמרה של 0.3139 מ׳ לרגל ריינלנדית, הנפילה שמדד בשנייה הראשונה רחוקה פחות משני מילימטרים מהערך של היום. את זמן מעבר האור לקח מהתצפיות של רמר בירחי צדק, שהוא מביא ב״Traité de la lumière״.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Huygens", he: "הויגנס" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [
          { en: "Titan's orbit around Saturn", he: "הקפת טיטאן סביב שבתאי" },
          { en: "about 16 days (1655)", he: "כ־16 יום (1655)" },
          { en: "15.95 days", he: "15.95 יום" },
        ],
        [
          { en: "Fall from rest in the first second", he: "נפילה ממנוחה בשנייה הראשונה" },
          { en: "15 Rhenish feet 7½ inches, 4.90 m (1659)", he: "15 רגל ריינלנדית ו־7½ אינץ׳, 4.90 מ׳ (1659)" },
          { en: "4.90 m (½g, g = 9.80665 m/s²)", he: "4.90 מ׳ (½g, g = 9.80665 m/s²)" },
        ],
        [
          { en: "Light crossing the Earth's orbit", he: "מעבר האור לרוחב מסלול כדור הארץ" },
          { en: "about 22 minutes (1690)", he: "כ־22 דקות (1690)" },
          { en: "16.6 minutes", he: "16.6 דקות" },
        ],
      ],
    },
    links: [
      {
        url: "https://rijksmuseumboerhaave.nl/english/World-famous-collection",
        label: { en: "Huygens's first pendulum clock among the collection highlights", he: "שעון המטוטלת הראשון של הויגנס בין פריטי האוסף הבולטים" },
        publisher: "Rijksmuseum Boerhaave, Leiden",
      },
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co1031/early-pendulum-clock-by-salomon-coster-c-1657-spring-driven-pendulum-clocks-verge-escapements",
        label: { en: "Early pendulum clock by Salomon Coster, The Hague, 1657–1659", he: "שעון מטוטלת מוקדם של סלומון קוסטר, האג, 1657–1659" },
        publisher: "Science Museum Group, London",
      },
      {
        url: "https://archive.org/details/CristianiHugeni00HuygA",
        label: { en: "Systema Saturnium (The Hague, 1659), full scan", he: "״Systema Saturnium״ (האג, 1659), סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/bub_gb_e_VXcl87u6AC",
        label: { en: "Horologium oscillatorium (Paris, 1673), full scan", he: "״Horologium oscillatorium״ (פריז, 1673), סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/bub_gb_X9PKaZlChggC",
        label: { en: "Traité de la lumière (Leiden, 1690), full scan", he: "״Traité de la lumière״ (ליידן, 1690), סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.gutenberg.org/ebooks/14725",
        label: { en: "Treatise on Light, in Silvanus P. Thompson's English translation (1912)", he: "״מסה על האור״ בתרגום לאנגלית של סילבנוס תומפסון (1912)" },
        publisher: "Project Gutenberg",
      },
    ],
    terms: [
      "pendulum-clock",
      "huygens-principle",
      "birefringence",
      "tautochrone",
      "cycloid",
      "isochronism",
      "centrifugal-force",
      "elastic-collision",
      "telescope",
    ],
  },

  "nicolaus-copernicus": {
    figures: [
      figure("nicolaus-copernicus/manuscript-folio-9v.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The system in his own hand", he: "השיטה בכתב ידו" },
        caption: {
          en: "Folio 9v of his autograph manuscript of De revolutionibus, written over about two decades before 1541 and kept in the Jagiellonian Library, Kraków (BJ 10000). Sol sits in the middle; around it, numbered from the outside in, are the immobile sphere of the fixed stars, Saturn (30 years), Jupiter (12 years), Mars (two years), the Earth with the Moon, Venus (nine months) and Mercury (80 days).",
          he: "דף 9 (צד ב) של כתב היד של ״על הקפות כיפות השמיים״ בכתב ידו, שנכתב במשך כעשרים שנה לפני 1541 ושמור בספרייה היגלונית בקרקוב (BJ 10000). Sol, השמש, באמצע; סביבה, ממוספרים מבחוץ פנימה: ספרת הכוכבים הקבועים שאינה נעה, שבתאי (30 שנה), צדק (12 שנה), מאדים (שנתיים), כדור הארץ עם הירח, נוגה (תשעה חודשים) וכוכב חמה (80 יום).",
        },
        alt: {
          en: "A handwritten Latin page with a large drawing of concentric circles labelled with planet names, Sol at the centre.",
          he: "עמוד בכתב יד לטיני ובו ציור גדול של מעגלים בעלי מרכז משותף, עם שמות כוכבי הלכת, ובמרכז המילה Sol.",
        },
      }),
      figure("nicolaus-copernicus/heliocentric-diagram-1543.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The same diagram in print, 1543", he: "אותו תרשים בדפוס, 1543" },
        caption: {
          en: "The woodcut in the first edition, printed by Johannes Petreius in Nuremberg in 1543: the Sun at the centre, the Earth (Terra) circling it with the Moon on its own small orbit, and the outermost ring marked Stellarum fixarum sphaera immobilis, the sphere of the fixed stars, which does not move. The circles show the order of the planets, not their true spacing.",
          he: "חיתוך העץ במהדורה הראשונה, שהדפיס יוהאנס פטרייוס בנירנברג ב־1543: השמש במרכז, כדור הארץ (Terra) מקיף אותה והירח במסלול קטן משלו סביבו, והטבעת החיצונית מסומנת Stellarum fixarum sphaera immobilis, ספרת הכוכבים הקבועים, שאינה נעה. המעגלים מראים את סדר כוכבי הלכת ולא את המרווחים האמיתיים ביניהם.",
        },
        alt: {
          en: "A printed woodcut of seven concentric circles with Latin labels, a small circle for the Moon around the Earth, and Sol at the centre.",
          he: "חיתוך עץ מודפס של שבעה מעגלים בעלי מרכז משותף עם כיתובים בלטינית, מעגל קטן של הירח סביב כדור הארץ, והמילה Sol במרכז.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\frac{1}{P} = \\frac{1}{E} - \\frac{1}{S}",
        text: {
          en: "If the Earth moves too, a planet's true year P can be worked out from what we see. E is the Earth's year and S is the time between two moments when an outer planet stands opposite the Sun. For Mars, S is 780 days, which gives a year of 687 days.",
          he: "אם גם כדור הארץ נע, אפשר לחשב את השנה האמיתית P של כוכב לכת ממה שרואים. E היא השנה של כדור הארץ, ו-S הוא הזמן בין שני רגעים שבהם כוכב לכת חיצוני ניצב מול השמש. עבור מאדים S הוא 780 יום, ומכאן ששנתו היא 687 יום.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      },
      {
        tex: "r = \\sin\\varepsilon_{\\max}",
        text: {
          en: "For Mercury and Venus, which never stray far from the Sun, the distance comes from the widest angle ε they reach from it. At that moment the line of sight just grazes the planet's orbit, so its radius, in units of the Earth's distance, is the sine of the angle. Venus reaches about 46°, and sin 46° is 0.72.",
          he: "עבור כוכב חמה ונוגה, שאינם מתרחקים הרבה מהשמש, המרחק נובע מהזווית הגדולה ביותר ε שהם מגיעים אליה ממנה. ברגע הזה קו הראייה משיק למסלול כוכב הלכת, ולכן הרדיוס שלו, ביחידות של מרחק כדור הארץ, הוא הסינוס של הזווית. נוגה מגיע לכ־46°, וסינוס של 46° הוא 0.72.",
        },
      },
    ],
    table: {
      title: { en: "The size of the solar system", he: "גודלה של מערכת השמש" },
      intro: {
        en: "Putting the Sun in the middle let him work out every planet's distance from it, in units of the Earth's distance. Here are his values next to modern ones. Nobody then knew how long that unit was in miles.",
        he: "הצבת השמש במרכז אפשרה לו לחשב את מרחקו של כל כוכב לכת ממנה, ביחידות של מרחק כדור הארץ. אלה הערכים שלו לצד הערכים המודרניים. איש עוד לא ידע אז כמה אורכה של יחידה זו בקילומטרים.",
      },
      header: [
        { en: "Planet", he: "כוכב לכת" },
        { en: "Copernicus", he: "קופרניקוס" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Mercury", he: "כוכב חמה" }, "0.376", "0.387"],
        [{ en: "Venus", he: "נוגה" }, "0.719", "0.723"],
        [{ en: "Earth", he: "כדור הארץ" }, "1.00", "1.00"],
        [{ en: "Mars", he: "מאדים" }, "1.52", "1.52"],
        [{ en: "Jupiter", he: "צדק" }, "5.22", "5.20"],
        [{ en: "Saturn", he: "שבתאי" }, "9.17", "9.54"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/nicolaicopernici00cope_1",
        label: { en: "De revolutionibus, first edition (Nuremberg, 1543), full scan", he: "״על הקפות כיפות השמיים״, מהדורה ראשונה (נירנברג, 1543), סריקה מלאה" },
        publisher: "Internet Archive (Boston Public Library)",
      },
      {
        url: "https://copernicus.torun.pl/en/ressources/archives/de-revolutionibus/manuscript-de-revolutionibus",
        label: { en: "His autograph manuscript of De revolutionibus: 213 leaves, written 1515–1540", he: "כתב היד של ״על הקפות כיפות השמיים״ בכתב ידו: 213 דפים, שנכתבו בשנים 1515–1540" },
        publisher: "Nicolaus Copernicus Thorunensis, Toruń",
      },
      {
        url: "https://www.mhs.ox.ac.uk/exhibits/the-renaissance-in-astronomy/objects/15-copernicus-de-revolutionibus-orbium-coelestium-1543/index.html",
        label: { en: "The 1543 book and its most famous page", he: "הספר מ־1543 והעמוד המפורסם ביותר שלו" },
        publisher: "History of Science Museum, Oxford",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Copernicus_autograph/",
        label: { en: "The story of the autograph manuscript", he: "סיפורו של כתב היד המקורי" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://www.vaticanobservatory.org/?p=174412",
        label: { en: "The 1620 corrections to De revolutionibus, in full", he: "התיקונים מ־1620 ל״על הקפות כיפות השמיים״, בנוסחם המלא" },
        publisher: "Vatican Observatory",
      },
    ],
    terms: ["epicycle", "precession-of-equinoxes"],
  },

  "tycho-brahe": {
    figures: [
      figure("tycho-brahe/nova.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The new star in Cassiopeia, 1572", he: "הכוכב החדש בקסיופאה, 1572" },
        caption: {
          en: "From De nova stella (Copenhagen, 1573): the stars of Cassiopeia, with the new star at I. Below the chart Tycho reports that, with \"an exquisite instrument, able to show every minute\", he found its distance from Schedir, the star at B, to be 7 degrees 55 minutes.",
          he: "מתוך De nova stella ‏(קופנהגן, 1573): כוכבי קסיופאה, והכוכב החדש מסומן באות I. מתחת למפה מדווח טיכו שבעזרת \"מכשיר מעולה, המסוגל להראות כל דקה\" מצא שמרחקו מהכוכב שדיר, המסומן B, הוא 7 מעלות ו־55 דקות.",
        },
        alt: {
          en: "A printed page with a framed star chart: nine stars marked with letters, the largest at the top labelled I, a Latin key in the corner and Latin text below.",
          he: "עמוד מודפס ובו מפת כוכבים במסגרת: תשעה כוכבים המסומנים באותיות, הגדול שבהם למעלה ומסומן I, מקרא בלטינית בפינה וטקסט בלטינית מתחת.",
        },
      }),
      figure("tycho-brahe/uraniborg.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Uraniborg on Hven", he: "אורניבורג באי ון" },
        caption: {
          en: "Uraniborg and its grounds, a hand-coloured woodcut from Astronomiae instauratae mechanica (1598). The house, with its observing rooms, stands in the middle of a square walled garden, with a small building at each corner of the wall.",
          he: "אורניבורג והשטח שסביבו, חיתוך עץ צבוע ביד מתוך Astronomiae instauratae mechanica ‏(1598). הבית, עם חדרי התצפית שלו, עומד במרכז גן מוקף חומה מרובעת, ובכל פינה של החומה מבנה קטן.",
        },
        alt: {
          en: "A coloured woodcut seen from above: a square garden set like a diamond, crossed by paths, with a domed house in a circle at the centre, under a Latin title.",
          he: "חיתוך עץ צבעוני במבט מלמעלה: גן מרובע המוצב כמעוין וחצוי בשבילים, ובמרכזו בית עם כיפה בתוך עיגול, מתחת לכותרת בלטינית.",
        },
      }),
      figure("tycho-brahe/quadrant.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The great mural quadrant", he: "קוודרנט הקיר הגדול" },
        caption: {
          en: "The mural quadrant at Uraniborg, from Astronomiae instauratae mechanica (1598). The brass arc is fixed to a north–south wall; the observer at the right sights a star through an opening in the wall at the upper left as it crosses the meridian, one assistant reads the clocks and another writes the result down. The figure of Tycho painted on the wall, dated 1587, has the rooms of Uraniborg behind him.",
          he: "קוודרנט הקיר באורניבורג, מתוך Astronomiae instauratae mechanica ‏(1598). קשת הפליז קבועה לקיר שפונה מצפון לדרום; הצופה מימין מכוון אל כוכב דרך פתח בקיר בפינה השמאלית העליונה ברגע שהוא חוצה את המרידיאן, עוזר אחד קורא את השעונים ועוזר אחר רושם את התוצאה. דמותו של טיכו המצוירת על הקיר, מתוארכת ל־1587, ומאחוריו חדרי אורניבורג.",
        },
        alt: {
          en: "A coloured engraving: a large graduated arc on a wall, a painted scene of a bearded man pointing upwards in front of rooms with instruments, a man at a table writing and another standing by two clocks.",
          he: "תחריט צבעוני: קשת גדולה ומשונתת על קיר, ציור של איש מזוקן המצביע למעלה לפני חדרים מלאי מכשירים, איש כותב ליד שולחן ואיש אחר עומד ליד שני שעונים.",
        },
        term: "quadrant",
      }),
    ],
    formulas: [
      {
        tex: "p \\approx \\frac{R_{\\oplus}}{d}",
        text: {
          en: "Parallax: seen from two places a distance R apart, an object at distance d shifts against the stars by about R/d radians. For the Moon, with today's values of 6,371 km for the Earth's radius and 384,400 km for its distance, that is about one degree. Tycho found no shift for the new star of 1572 or the comet of 1577, so both had to be much farther away than the Moon.",
          he: "פרלקסה: גוף במרחק d, שמביטים בו משני מקומות שהמרחק ביניהם R, זז ביחס לכוכבים בכ־R/d רדיאנים. עבור הירח, לפי הערכים של היום, 6,371 ק״מ לרדיוס כדור הארץ ו־384,400 ק״מ למרחק הירח, זו בערך מעלה אחת. טיכו לא מצא שום תזוזה לכוכב החדש של 1572 ולשביט של 1577, ולכן שניהם היו חייבים להיות רחוקים הרבה יותר מהירח.",
        },
      },
      {
        tex: "s = r\\,\\theta",
        text: {
          en: "Why his instruments were big: an angle θ in radians takes up an arc s = rθ of the scale. One minute of arc is 0.00029 radians, so on his mural quadrant, with a radius of about six feet (1.83 m), it is about half a millimetre of brass. On a hand quadrant of 30 cm radius it would be 0.09 mm, too fine to engrave or to read by eye.",
          he: "למה המכשירים שלו היו גדולים: זווית θ ברדיאנים תופסת על הסקלה קשת שאורכה s = rθ. דקת קשת אחת היא 0.00029 רדיאן, ולכן בקוודרנט הקיר שלו, ברדיוס של כשש רגל (1.83 מ׳), היא תופסת כחצי מילימטר של פליז. בקוודרנט יד ברדיוס 30 ס״מ היא הייתה 0.09 מ״מ, דק מדי כדי לחרוט או לקרוא בעין.",
        },
      },
    ],
    table: {
      title: { en: "How finely the sky was measured", he: "באיזה דיוק נמדדו השמיים" },
      intro: {
        en: "Angles in minutes (′) and seconds (″) of arc: 60″ make 1′, 60′ make one degree, and the full Moon is about half a degree across. The figures are the estimates of the Galileo Project, Verbunt and van Gent (2010), the Dictionary of Scientific Biography and MacTutor.",
        he: "זוויות בדקות קשת (′) ובשניות קשת (″): 60 שניות קשת הן דקה אחת, ו־60 דקות הן מעלה אחת; רוחבו של הירח המלא הוא כחצי מעלה. המספרים הם ההערכות של פרויקט גלילאו, של ורבונט וואן גנט (2010), של המילון לביוגרפיה מדעית ושל MacTutor.",
      },
      header: [
        { en: "What", he: "מה" },
        { en: "When", he: "מתי" },
        { en: "Angle", he: "זווית" },
      ],
      rows: [
        [{ en: "Typical accuracy before Tycho", he: "דיוק רגיל לפני טיכו" }, { en: "before 1570", he: "לפני 1570" }, { en: "about 15′", he: "כ־15′" }],
        [{ en: "Tycho's routine observations", he: "התצפיות השגרתיות של טיכו" }, "1576–1597", { en: "about 2′", he: "כ־2′" }],
        [{ en: "Tycho's best observations", he: "התצפיות הטובות ביותר של טיכו" }, "1576–1597", { en: "about 0.5′", he: "כ־0.5′" }],
        [{ en: "Errors in his catalogue of 1,004 stars", he: "השגיאות בקטלוג של 1,004 הכוכבים שלו" }, "1598", { en: "about 2′", he: "כ־2′" }],
        [{ en: "Kepler's best circle for Mars against Tycho's data", he: "המעגל הטוב ביותר של קפלר למאדים מול הנתונים של טיכו" }, "1609", "8′"],
        [{ en: "Yearly shift of the star 61 Cygni, measured by Bessel", he: "התזוזה השנתית של הכוכב 61 ברבור, שמדד בסל" }, "1838", "0.3″"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/den-kbd-pil-130018098815-001",
        label: { en: "De nova stella (Copenhagen, 1573), full scan", he: "De nova stella ‏(קופנהגן, 1573), סריקה מלאה" },
        publisher: "Royal Danish Library, via Internet Archive",
      },
      {
        url: "https://archive.org/details/den-kbd-pil-130018165792-001",
        label: { en: "Astronomiae instauratae mechanica (Wandsbek, 1598), full scan", he: "Astronomiae instauratae mechanica ‏(ונדסבק, 1598), סריקה מלאה" },
        publisher: "Royal Danish Library, via Internet Archive",
      },
      {
        url: "https://ilandskrona.se/besoka/ven/tycho-brahe-museet/",
        label: { en: "The Tycho Brahe Museum on Ven, on the site of Uraniborg", he: "מוזיאון טיכו ברהה באי ון, במקום שבו עמד אורניבורג" },
        publisher: "City of Landskrona",
      },
      {
        url: "https://www.uni-rostock.de/en/university/history/anniversary-of-the-university-2019/information/tycho-brahe-exhibition/the-island-hven/",
        label: { en: "The island of Hven, Uraniborg and Stjerneborg", he: "האי ון, אורניבורג וסטהרנבורג" },
        publisher: "University of Rostock",
      },
      {
        url: "https://arxiv.org/abs/1003.3836",
        label: { en: "Three editions of the star catalogue of Tycho Brahe (Verbunt and van Gent)", he: "שלוש מהדורות של קטלוג הכוכבים של טיכו ברהה (ורבונט וואן גנט)" },
        publisher: "arXiv",
      },
      {
        url: "https://galileo.library.rice.edu/sci/brahe.html",
        label: { en: "Tycho Brahe, in the Galileo Project", he: "טיכו ברהה, בפרויקט גלילאו" },
        publisher: "Rice University",
      },
      {
        url: "https://www.lindahall.org/about/news/scientist-of-the-day/tycho-brahe/",
        label: { en: "Tycho Brahe, scientist of the day", he: "טיכו ברהה, מדען היום" },
        publisher: "Linda Hall Library, Kansas City",
      },
    ],
    terms: ["quadrant", "ellipse", "epicycle"],
  },

  "nikola-tesla": {
    figures: [
      figure("nikola-tesla/motor-patent.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The rotating field in US patent 381,968, 1888", he: "השדה המסתובב בפטנט האמריקאי 381,968, 1888" },
        caption: {
          en: "Sheet 1 of Tesla's patent Electro-Magnetic Motor, granted on 1 May 1888. Figures 1 to 8 and 1a to 8a are, in the patent's words, \"diagrams illustrating the principle of the action of my invention\": a ring wound with two circuits and the armature inside it, drawn at successive moments as the alternating currents in the two circuits rise and fall in turn and the poles move round.",
          he: "גיליון 1 של הפטנט ״מנוע אלקטרומגנטי״ של טסלה, שאושר ב־1 במאי 1888. איורים 1 עד 8 ו־1a עד 8a הם, בלשון הפטנט, ״תרשימים הממחישים את עקרון הפעולה של המצאתי״: טבעת שכרוכים עליה שני מעגלים, והעוגן בתוכה, מצוירים ברגעים עוקבים, בזמן שזרמי החילופין בשני המעגלים עולים ויורדים לסירוגין והקטבים נעים סביב.",
        },
        alt: {
          en: "A patent drawing headed N. Tesla, Electro-Magnetic Motor, No. 381,968: two columns of eight small diagrams of a ring with an armature inside, with signatures at the bottom.",
          he: "שרטוט פטנט שבראשו N. Tesla, Electro-Magnetic Motor, No. 381,968: שני טורים של שמונה תרשימים קטנים של טבעת ובתוכה עוגן, וחתימות בתחתית.",
        },
        term: "magnetic-field",
      }),
      figure("nikola-tesla/induction-motor.avif", {
        beside: "biography",
        at: 3,
        title: { en: "An induction motor of 1888", he: "מנוע השראה מ־1888" },
        caption: {
          en: "An induction motor in the Nikola Tesla Museum, Belgrade, which describes it as the motor of US patent 382,279 that Tesla showed the American Institute of Electrical Engineers in 1888. The rotor sits inside the upright ring; no commutator or brushes feed it.",
          he: "מנוע השראה במוזיאון ניקולה טסלה בבלגרד, שמתאר אותו כמנוע של הפטנט האמריקאי 382,279 שטסלה הציג לפני המכון האמריקאי למהנדסי חשמל ב־1888. הרוטור יושב בתוך הטבעת הזקופה, ואין מחלף או מברשות שמזינים אותו.",
        },
        alt: {
          en: "A small motor in a clear display case: a dark ring set upright on a wooden base, with a brass cross-frame, a metal pulley in front and brass terminals at the side.",
          he: "מנוע קטן בתיבת תצוגה שקופה: טבעת כהה זקופה על בסיס עץ, עם מסגרת פליז מוצלבת, גלגלת מתכת מלפנים והדקי פליז בצד.",
        },
        term: "eddy-current",
      }),
      figure("nikola-tesla/lighting-patent.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "The Tesla coil circuit in US patent 454,622, 1891", he: "המעגל של סליל טסלה בפטנט האמריקאי 454,622, 1891" },
        caption: {
          en: "The drawing of Tesla's patent System of Electric Lighting, filed on 25 April 1891 and granted on 23 June. In Fig. 1 a condenser discharges through the primary of an induction coil, whose secondary of long, fine wire gives currents of high frequency and high voltage; Figs. 2 and 3 are lamps made to glow by them.",
          he: "השרטוט של הפטנט ״שיטת תאורה חשמלית״ של טסלה, שהוגש ב־25 באפריל 1891 ואושר ב־23 ביוני. באיור 1 קבל נפרק דרך הליפוף הראשוני של סליל השראה, והליפוף המשני, מחוט ארוך ודק, מפיק זרמים בתדירות גבוהה ובמתח גבוה; באיורים 2 ו־3 נורות שהזרמים האלה מדליקים.",
        },
        alt: {
          en: "A patent drawing headed N. Tesla, System of Electric Lighting, No. 454,622: a circuit diagram with two coils at the top, and below it two glass bulbs, one with a long cylinder above it.",
          he: "שרטוט פטנט שבראשו N. Tesla, System of Electric Lighting, No. 454,622: תרשים מעגל ובו שני סלילים למעלה, ומתחתיו שתי נורות זכוכית, באחת מהן גליל ארוך מעליה.",
        },
        term: "mutual-inductance",
      }),
      figure("nikola-tesla/wardenclyffe.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Wardenclyffe, about 1902", he: "ורדנקליף, בסביבות 1902" },
        caption: {
          en: "Tesla's station at Shoreham, Long Island, while it was being built: the brick laboratory, and behind it the wooden tower, 187 feet high, still without the dome that was to crown it. Morgan withdrew his support by 1905 and the station was never finished.",
          he: "התחנה של טסלה בשורהאם שבלונג איילנד בזמן בנייתה: מעבדת הלבנים, ומאחוריה מגדל העץ בגובה 187 רגל (57 מטר), עדיין בלי הכיפה שהייתה אמורה להכתיר אותו. מורגן הפסיק את תמיכתו עד 1905, והתחנה לא הושלמה מעולם.",
        },
        alt: {
          en: "A black-and-white photograph of a long one-storey brick building with arched windows, a tall lattice tower of timber rising behind it, and a railway wagon at the left.",
          he: "תצלום בשחור־לבן של מבנה לבנים ארוך בן קומה אחת עם חלונות מקושתים, מגדל סריג גבוה מעץ המתנשא מאחוריו, וקרון רכבת משמאל.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\vec{B}(t) = B_0\\,(\\cos\\omega t,\\ \\sin\\omega t)",
        text: {
          en: "Two coils at right angles, fed with alternating currents a quarter of a cycle apart, make a field of constant strength that turns round at the frequency of the currents. A rotor inside is dragged along by the currents the field induces in it. This is Tesla's motor of 1888, with no commutator.",
          he: "שני סלילים בזווית ישרה זה לזה, שמוזנים בזרמי חילופין המוזזים ברבע מחזור זה מזה, יוצרים שדה בעוצמה קבועה שמסתובב בתדירות הזרמים. רוטור שבתוכו נגרר אחריו בזכות הזרמים שהשדה משרה בו. זה המנוע של טסלה מ־1888, בלי מחלף.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "ac-circuits-and-phasors" },
      },
      {
        tex: "\\frac{V_2}{V_1} = \\frac{N_2}{N_1}",
        text: {
          en: "A transformer changes voltage in the ratio of its turns of wire. It works only with a changing current, which is why alternating current could be stepped up for the long line and down again for the lamp.",
          he: "שנאי משנה את המתח לפי היחס בין מספרי הכריכות שלו. הוא פועל רק בזרם משתנה, ולכן את זרם החילופין אפשר היה להעלות למתח גבוה לאורך הקו ולהוריד שוב בשביל הנורה.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "transformers" },
      },
      {
        tex: "P_{\\text{loss}} = I^{2}R = \\left(\\frac{P}{V}\\right)^{2} R",
        text: {
          en: "Why the voltage is raised. Sending 1 megawatt down a line of 10 ohms takes 200 amperes at 5 kV and wastes 400 kW, 40% of it, as heat; at 100 kV it takes 10 amperes and wastes 1 kW, 0.1%. Ten times the voltage means a hundred times less loss.",
          he: "למה מעלים את המתח. כדי להעביר מגה־ואט אחד בקו של 10 אוהם צריך 200 אמפר במתח של 5 קילו־וולט, ו־400 קילו־ואט, 40% מההספק, הולכים לאיבוד כחום; ב־100 קילו־וולט צריך 10 אמפר ומאבדים קילו־ואט אחד, 0.1%. מתח גבוה פי עשרה פירושו הפסד קטן פי מאה.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "transformers" },
      },
      {
        tex: "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
        text: {
          en: "The natural frequency of a circuit with a coil L and a capacitor C. In a Tesla coil a condenser discharges through the primary, and the current swings at this frequency; with the secondary tuned to the same frequency, energy builds up in it and the voltage climbs.",
          he: "התדירות הטבעית של מעגל עם סליל L וקבל C. בסליל טסלה קבל נפרק דרך הליפוף הראשוני והזרם מתנודד בתדירות הזאת; כשהליפוף המשני מכוון לאותה תדירות, האנרגיה מצטברת בו והמתח מטפס.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "rlc-circuits-and-resonance" },
      },
    ],
    table: {
      title: { en: "Six of Tesla's US patents", he: "שישה מהפטנטים האמריקאיים של טסלה" },
      intro: {
        en: "Dates as printed on the patents. The Nikola Tesla Museum counts 112 US patents in all, from 1886 to 1928, and at least 311 in 27 countries, many of them the same inventions patented abroad.",
        he: "התאריכים כפי שהם מודפסים על הפטנטים. מוזיאון ניקולה טסלה מונה 112 פטנטים אמריקאיים בסך הכול, מ־1886 עד 1928, ולפחות 311 ב־27 ארצות, רבים מהם אותן המצאות שנרשמו גם בחו״ל.",
      },
      header: [
        { en: "No.", he: "מס׳" },
        { en: "Title", he: "שם" },
        { en: "Filed", he: "הוגש" },
        { en: "Granted", he: "אושר" },
      ],
      rows: [
        ["334,823", { en: "Commutator for dynamo-electric machines", he: "מחלף למכונות דינמו־חשמליות" }, { en: "6 May 1885", he: "6 במאי 1885" }, { en: "26 Jan 1886", he: "26 בינואר 1886" }],
        ["381,968", { en: "Electro-magnetic motor", he: "מנוע אלקטרומגנטי" }, { en: "12 Oct 1887", he: "12 באוקטובר 1887" }, { en: "1 May 1888", he: "1 במאי 1888" }],
        ["454,622", { en: "System of electric lighting", he: "שיטת תאורה חשמלית" }, { en: "25 Apr 1891", he: "25 באפריל 1891" }, { en: "23 Jun 1891", he: "23 ביוני 1891" }],
        ["613,809", { en: "Controlling mechanism of moving vessels or vehicles", he: "שליטה במנגנון של כלי שיט או רכב בתנועה" }, { en: "1 Jul 1898", he: "1 ביולי 1898" }, { en: "8 Nov 1898", he: "8 בנובמבר 1898" }],
        ["645,576", { en: "System of transmission of electrical energy", he: "שיטה להעברת אנרגיה חשמלית" }, { en: "2 Sep 1897", he: "2 בספטמבר 1897" }, { en: "20 Mar 1900", he: "20 במרץ 1900" }],
        ["1,061,206", { en: "Turbine", he: "טורבינה" }, { en: "17 Jan 1911", he: "17 בינואר 1911" }, { en: "6 May 1913", he: "6 במאי 1913" }],
      ],
    },
    links: [
      {
        url: "https://tesla-museum.org/en/legacy/archive/",
        label: { en: "Tesla's personal archive: 163,911 call numbers in 548 boxes", he: "הארכיון האישי של טסלה: 163,911 מספרי קטלוג ב־548 קופסאות" },
        publisher: "Nikola Tesla Museum, Belgrade",
      },
      {
        url: "https://tesla-museum.org/en/nikola-tesla-2/patents/",
        label: { en: "Tesla's patents in the US and 26 other countries", he: "הפטנטים של טסלה בארצות הברית וב־26 ארצות נוספות" },
        publisher: "Nikola Tesla Museum, Belgrade",
      },
      {
        url: "https://patents.google.com/patent/US381968A/en",
        label: { en: "US patent 381,968, Electro-Magnetic Motor (1888), full text and drawings", he: "פטנט אמריקאי 381,968, ״מנוע אלקטרומגנטי״ (1888), טקסט מלא ושרטוטים" },
        publisher: "Google Patents",
      },
      {
        url: "https://patents.google.com/patent/US454622A/en",
        label: { en: "US patent 454,622, System of Electric Lighting (1891), full text and drawings", he: "פטנט אמריקאי 454,622, ״שיטת תאורה חשמלית״ (1891), טקסט מלא ושרטוטים" },
        publisher: "Google Patents",
      },
      {
        url: "https://doi.org/10.1109/T-AIEE.1888.5570379",
        label: { en: "A New System of Alternate Current Motors and Transformers, Transactions of the AIEE (1888)", he: "״שיטה חדשה של מנועים ושנאים לזרם חילופין״, כתב העת של המכון האמריקאי למהנדסי חשמל (1888)" },
        publisher: "IEEE Xplore",
      },
      {
        url: "https://archive.org/details/inventionsresear00martiala",
        label: { en: "T. C. Martin, The Inventions, Researches and Writings of Nikola Tesla (New York, 1894), full scan", he: "תומס קומרפורד מרטין, ״ההמצאות, המחקרים והכתבים של ניקולה טסלה״ (ניו יורק, 1894), סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://teslasciencecenter.org/history/",
        label: { en: "The history of the Wardenclyffe laboratory and tower", he: "ההיסטוריה של המעבדה והמגדל בוורדנקליף" },
        publisher: "Tesla Science Center at Wardenclyffe",
      },
    ],
    terms: [
      "transformer",
      "tesla-unit",
      "mutual-inductance",
      "resonance",
      "electromagnetic-induction",
      "eddy-current",
      "ac-frequency",
      "phasor",
      "magnetic-field",
    ],
  },

  "albert-einstein": {
    figures: [
      figure("albert-einstein/elektrodynamik-1905.avif", {
        beside: "biography",
        at: 2,
        title: { en: "On the Electrodynamics of Moving Bodies, 1905", he: "״על האלקטרודינמיקה של גופים בתנועה״, 1905" },
        caption: {
          en: "The first page of the relativity paper, page 891 of volume 17 of Annalen der Physik. It opens with a puzzle: in Maxwell's theory a magnet moving past a wire and a wire moving past a magnet are explained differently, though only their relative motion can be observed. The journal received the paper on 30 June 1905.",
          he: "העמוד הראשון של מאמר היחסות, עמוד 891 בכרך 17 של Annalen der Physik. הוא נפתח בחידה: בתורת מקסוול מגנט שנע לעבר מוליך ומוליך שנע לעבר מגנט מוסברים באופן שונה, אף שאפשר לצפות רק בתנועה היחסית ביניהם. כתב העת קיבל את המאמר ב־30 ביוני 1905.",
        },
        alt: {
          en: "A printed German journal page headed 3. Zur Elektrodynamik bewegter Körper; von A. Einstein, with the page number 891.",
          he: "עמוד מודפס בגרמנית מכתב עת, שבראשו הכותרת 3. Zur Elektrodynamik bewegter Körper; von A. Einstein, ומספר העמוד 891.",
        },
        term: "lorentz-transformation",
      }),
      figure("albert-einstein/eclipse-1919.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The eclipse of 29 May 1919", he: "ליקוי החמה של 29 במאי 1919" },
        caption: {
          en: "One of the plates taken with the 4-inch lens at Sobral in Brazil, printed in the expedition report of 1920. The stars around the darkened Sun were measured against plates of the same field taken when the Sun was elsewhere. The Sobral plates gave a shift of 1.98 seconds of arc at the Sun's edge, close to Einstein's 1.75 and far from the 0.87 of a Newtonian calculation.",
          he: "אחד הלוחות שצולמו בעדשה של 4 אינץ׳ בסוברל שבברזיל, כפי שהודפס בדוח המשלחת ב־1920. את הכוכבים סביב השמש המוסתרת מדדו מול לוחות של אותו אזור בשמיים שצולמו כשהשמש הייתה במקום אחר. לוחות סוברל נתנו הסטה של 1.98 שניות קשת בשולי השמש, קרוב ל־1.75 של איינשטיין ורחוק מ־0.87 של חישוב ניוטוני.",
        },
        alt: {
          en: "A black-and-white photograph of a total solar eclipse: a black disc surrounded by the bright, streaked corona, with two faint stars marked by small dashes.",
          he: "צילום בשחור־לבן של ליקוי חמה מלא: עיגול שחור מוקף בעטרה בהירה ומפוספסת, ושני כוכבים חלשים מסומנים בקווים קטנים.",
        },
        term: "gravitational-lensing",
      }),
      figure("albert-einstein/grundlage-manuscript.avif", {
        beside: "formulas",
        at: 6,
        title: { en: "The manuscript of the 1916 paper", he: "כתב היד של המאמר מ־1916" },
        caption: {
          en: "The first page of Einstein's manuscript of Die Grundlage der allgemeinen Relativitätstheorie (The Foundation of the General Theory of Relativity), printed in Annalen der Physik in 1916. In the introduction he thanks his friend the mathematician Marcel Grossmann, who spared him the study of the mathematical literature and helped him search for the field equations.",
          he: "העמוד הראשון בכתב היד של איינשטיין למאמר ״יסודות תורת היחסות הכללית״ (Die Grundlage der allgemeinen Relativitätstheorie), שהודפס ב־Annalen der Physik ב־1916. בהקדמה הוא מודה לחברו המתמטיקאי מרסל גרוסמן, שחסך ממנו את לימוד הספרות המתמטית ועזר לו בחיפוש אחר משוואות השדה.",
        },
        alt: {
          en: "A handwritten page in German on yellowed paper, headed Die Grundlage der allgemeinen Relativitätstheorie, with crossed-out headings and corrections between the lines.",
          he: "עמוד בכתב יד בגרמנית על נייר מצהיב, שבראשו Die Grundlage der allgemeinen Relativitätstheorie, עם כותרות מחוקות ותיקונים בין השורות.",
        },
        term: "einstein-field-equations",
      }),
    ],
    formulas: [
      {
        tex: "E_{\\text{max}} = h\\nu - \\varphi",
        text: {
          en: "The photoelectric effect, in modern notation: light knocks electrons out of a metal one quantum at a time. Brighter light frees more electrons, but only light of higher frequency frees faster ones. The Nobel Prize named this law.",
          he: "האפקט הפוטואלקטרי, בסימון מודרני: אור עוקר אלקטרונים ממתכת, קוונט אחד בכל פעם. אור חזק יותר משחרר יותר אלקטרונים, אבל רק אור בתדירות גבוהה יותר משחרר אלקטרונים מהירים יותר. את החוק הזה הזכיר פרס הנובל.",
        },
        topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      },
      {
        tex: "\\langle x^{2}\\rangle = 2Dt,\\qquad D = \\frac{RT}{N_A}\\,\\frac{1}{6\\pi\\eta a}",
        text: {
          en: "A grain suspended in a liquid wanders a distance that grows with the square root of the time. Einstein worked out that a grain a thousandth of a millimetre across, in water at 17 °C, should drift about 0.8 micron in a second and about 6 microns in a minute. Turned round, measuring the drift gives Avogadro's number N_A, and with it the size of molecules.",
          he: "גרגר שמרחף בנוזל נודד מרחק שגדל עם השורש הריבועי של הזמן. איינשטיין חישב שגרגר בקוטר של אלפית המילימטר, במים בטמפרטורה של 17 מעלות, אמור לנדוד כ־0.8 מיקרון בשנייה וכ־6 מיקרון בדקה. בכיוון ההפוך, מדידת הנדידה נותנת את מספר אבוגדרו N_A, ואיתו את גודל המולקולות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
      {
        tex: "\\Delta t = \\frac{\\Delta t_0}{\\sqrt{1 - v^{2}/c^{2}}}",
        text: {
          en: "A moving clock runs slow. In the 1905 paper Einstein worked out that it falls behind by a fraction 1 − √(1 − v²/c²) of each second, and that a clock on the equator should run very slightly slower than one at a pole.",
          he: "שעון בתנועה מפגר. במאמר מ־1905 חישב איינשטיין שהוא מאחר בחלק 1 − √(1 − v²/c²) מכל שנייה, ושעון על קו המשווה אמור לפגר מעט מאוד אחרי שעון בקוטב.",
        },
        topic: { branchSlug: "relativity", topicSlug: "time-dilation" },
      },
      {
        tex: "E = m\\,c^{2}",
        text: {
          en: "Mass is a form of energy. Einstein's September 1905 paper asked whether a body's inertia depends on its energy content, and answered that a body giving off energy E loses mass E/c². Because c² is so large, a gram of matter is worth about 90 trillion joules.",
          he: "מסה היא צורה של אנרגיה. המאמר של איינשטיין מספטמבר 1905 שאל אם ההתמדה של גוף תלויה בתכולת האנרגיה שלו, וענה שגוף שפולט אנרגיה E מאבד מסה E/c². מכיוון ש־c² גדול כל כך, גרם אחד של חומר שווה כ־90 טריליון ג׳ול.",
        },
        topic: { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
      },
      {
        tex: "\\varepsilon = 24\\pi^{3}\\,\\frac{a^{2}}{T^{2}c^{2}(1 - e^{2})}",
        text: {
          en: "How far a planet's perihelion moves forward in each orbit, from Einstein's paper of 18 November 1915; a is the orbit's semi-major axis, e its eccentricity, T its period. For Mercury it gives 43 seconds of arc a century, against the 45 ± 5 that astronomers could not explain with Newton's theory.",
          he: "כמה מתקדם הפריהליון של כוכב לכת בכל הקפה, מתוך המאמר של איינשטיין מ־18 בנובמבר 1915; a הוא חצי הציר הגדול של המסלול, e האקסצנטריות שלו ו־T זמן ההקפה. עבור כוכב חמה מתקבלות 43 שניות קשת למאה, מול 45 ± 5 שהאסטרונומים לא הצליחו להסביר בתורת ניוטון.",
        },
        topic: { branchSlug: "relativity", topicSlug: "mercurys-perihelion" },
      },
      {
        tex: "\\delta = \\frac{4GM}{c^{2}R}",
        text: {
          en: "The bending of starlight passing the edge of the Sun, of mass M and radius R. In 1911, reasoning from the equivalence principle alone, Einstein had found half of this; in November 1915 the full theory doubled it to about 1.7 seconds of arc. The 1919 eclipse expeditions measured it.",
          he: "הסטת אור של כוכב שעובר בשולי השמש, שמסתה M ורדיוסה R. ב־1911, כשהסתמך על עקרון השקילות בלבד, מצא איינשטיין חצי מהערך הזה; בנובמבר 1915 התאוריה המלאה הכפילה אותו לכ־1.7 שניות קשת. משלחות ליקוי החמה של 1919 מדדו אותו.",
        },
        topic: { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      },
      {
        tex: "G_{\\mu\\nu} = \\frac{8\\pi G}{c^{4}}\\,T_{\\mu\\nu}",
        text: {
          en: "General relativity in one line, in modern form. The left side is the curvature of spacetime; the right side is the matter and energy that bends it. Einstein presented his field equations to the Prussian Academy on 25 November 1915.",
          he: "תורת היחסות הכללית בשורה אחת, בניסוח מודרני. בצד שמאל העקמומיות של המרחב־זמן, ובצד ימין החומר והאנרגיה שמעקמים אותו. איינשטיין הציג את משוואות השדה שלו באקדמיה הפרוסית ב־25 בנובמבר 1915.",
        },
        topic: { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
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
        [{ en: "11 May", he: "11 במאי" }, { en: "Brownian motion", he: "תנועה בראונית" }, { en: "The jitter of suspended grains gives the size of molecules", he: "הרטט של גרגרים מרחפים נותן את גודל המולקולות" }],
        [{ en: "30 June", he: "30 ביוני" }, { en: "Special relativity", he: "יחסות פרטית" }, { en: "Time and length depend on the observer", he: "זמן ואורך תלויים בצופה" }],
        [{ en: "27 September", he: "27 בספטמבר" }, { en: "Mass and energy", he: "מסה ואנרגיה" }, { en: "A body that gives off energy loses mass", he: "גוף שפולט אנרגיה מאבד מסה" }],
      ],
    },
    links: [
      {
        url: "https://www.einstein.caltech.edu/",
        label: { en: "The Collected Papers of Albert Einstein, the edition of his writings and letters", he: "״הכתבים המקובצים של אלברט איינשטיין״, המהדורה של כתביו ומכתביו" },
        publisher: "Einstein Papers Project, Caltech",
      },
      {
        url: "https://albert-einstein.huji.ac.il/",
        label: { en: "The Albert Einstein Archives and their catalogue", he: "ארכיון אלברט איינשטיין והקטלוג שלו" },
        publisher: "The Hebrew University of Jerusalem",
      },
      {
        url: "https://archive.org/details/annalenderphysi108unkngoog",
        label: { en: "Annalen der Physik, volume 17 (1905), with the light-quantum, Brownian-motion and relativity papers, a scanned copy", he: "Annalen der Physik, כרך 17 (1905), ובו המאמרים על קוונטי האור, על התנועה הבראונית ועל היחסות, עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/sitzungsberichte1915deut",
        label: { en: "Proceedings of the Prussian Academy, 1915, with the Mercury paper and the field equations, a scanned copy", he: "כתבי האקדמיה הפרוסית למדעים, 1915, ובהם המאמר על כוכב חמה ומשוואות השדה, עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/philtrans06337895",
        label: { en: "Dyson, Eddington and Davidson, the report on the 1919 eclipse expeditions (1920)", he: "דייסון, אדינגטון ודייווידסון, הדוח על משלחות ליקוי החמה של 1919 (1920)" },
        publisher: "Philosophical Transactions of the Royal Society A, via Internet Archive",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1921/einstein/facts/",
        label: { en: "The Nobel Prize in Physics 1921: facts and prize motivation", he: "פרס נובל לפיזיקה 1921: עובדות ונימוק הפרס" },
        publisher: "Nobel Prize Outreach",
      },
      {
        url: "https://www.osti.gov/opennet/manhattan-project-history/Resources/einstein_letter_photograph.htm",
        label: { en: "His letter to President Roosevelt of 2 August 1939, both pages", he: "מכתבו לנשיא רוזוולט מ־2 באוגוסט 1939, שני העמודים" },
        publisher: "U.S. Department of Energy, OSTI",
      },
    ],
    terms: ["mass-energy-equivalence", "photoelectric-effect", "photon", "brownian-motion", "time-dilation", "equivalence-principle", "einstein-field-equations", "perihelion-precession", "gravitational-lensing"],
  },

  "leonhard-euler": {
    figures: [
      figure("leonhard-euler/mechanica-1736.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Mechanica, 1736", he: "״מכניקה״ (Mechanica), 1736" },
        caption: {
          en: "The title page of the first volume of Mechanica sive motus scientia analytice exposita (Mechanics, or the science of motion set out analytically), printed by the St Petersburg Academy in 1736. It treats the motion of a single point mass, in a vacuum and in a resisting medium, with the calculus rather than with the geometry of Newton's Principia.",
          he: "שער הכרך הראשון של Mechanica sive motus scientia analytice exposita (״מכניקה, או מדע התנועה בהצגה אנליטית״), שהדפיסה האקדמיה של סנקט פטרבורג ב־1736. הספר עוסק בתנועה של נקודה חומרית אחת, בריק ובתווך שמתנגד לתנועה, בכלים של החשבון הדיפרנציאלי ולא בגאומטריה של ה־Principia של ניוטון.",
        },
        alt: {
          en: "A printed Latin title page: MECHANICA SIVE MOTVS SCIENTIA ANALYTICE EXPOSITA, AVCTORE LEONHARDO EVLERO, TOMVS I, PETROPOLI, A. 1736.",
          he: "שער מודפס בלטינית: MECHANICA SIVE MOTVS SCIENTIA ANALYTICE EXPOSITA, AVCTORE LEONHARDO EVLERO, TOMVS I, PETROPOLI, A. 1736.",
        },
      }),
      figure("leonhard-euler/scientia-navalis-1749.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Scientia navalis, 1749", he: "״מדע הימאות״ (Scientia navalis), 1749" },
        caption: {
          en: "The title page of the first part of Scientia navalis (Naval science), on the floating and motion of bodies in water. Euler had essentially finished it in St Petersburg by 1738; the Academy printed it in 1749. In it he works out the stability of a floating body from the turning force that sets it upright after a small tilt.",
          he: "שער החלק הראשון של Scientia navalis (״מדע הימאות״), על ציפה ותנועה של גופים במים. אוילר סיים את עיקר הספר בסנקט פטרבורג עד 1738, והאקדמיה הדפיסה אותו ב־1749. בספר הוא מחשב את היציבות של גוף צף מתוך מומנט הכוח שמחזיר אותו לזקיפות אחרי הטיה קטנה.",
        },
        alt: {
          en: "A printed Latin title page in an open, leather-bound book: SCIENTIA NAVALIS SEU TRACTATUS DE CONSTRVENDIS AC DIRIGENDIS NAVIBVS, PARS PRIOR, AVCTORE LEONHARDO EVLERO, PETROPOLI.",
          he: "שער מודפס בלטינית בספר פתוח בכריכת עור: SCIENTIA NAVALIS SEU TRACTATUS DE CONSTRVENDIS AC DIRIGENDIS NAVIBVS, PARS PRIOR, AVCTORE LEONHARDO EVLERO, PETROPOLI.",
        },
        term: "buoyancy",
      }),
      figure("leonhard-euler/theoria-motus-1765.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "Theoria motus corporum solidorum, 1765", he: "״תורת התנועה של גופים מוצקים״, 1765" },
        caption: {
          en: "The title page of Theoria motus corporum solidorum seu rigidorum (Theory of the motion of solid or rigid bodies), Rostock and Greifswald, 1765. Here Euler splits the motion of a solid body into a translation and a rotation, describes its orientation by three angles now named after him, and writes the equations of rotation about the body's principal axes.",
          he: "שער הספר Theoria motus corporum solidorum seu rigidorum (״תורת התנועה של גופים מוצקים או קשיחים״), רוסטוק וגרייפסוולד, 1765. בספר מפרק אוילר את תנועתו של גוף מוצק להעתקה ולסיבוב, מתאר את הכיוון שלו בשלוש זוויות שנקראות היום על שמו, וכותב את משוואות הסיבוב סביב הצירים הראשיים של הגוף.",
        },
        alt: {
          en: "A printed Latin title page: THEORIA MOTVS CORPORVM SOLIDORVM SEV RIGIDORVM, AVCTORE LEONH. EVLERO, ROSTOCHII ET GRYPHISWALDIAE, MDCCLXV, with a small printer's ornament.",
          he: "שער מודפס בלטינית: THEORIA MOTVS CORPORVM SOLIDORVM SEV RIGIDORVM, AVCTORE LEONH. EVLERO, ROSTOCHII ET GRYPHISWALDIAE, MDCCLXV, ועיטור דפוס קטן.",
        },
        term: "euler-angles",
      }),
    ],
    formulas: [
      {
        tex: "M\\,\\frac{d^{2}x}{dt^{2}} = P,\\quad M\\,\\frac{d^{2}y}{dt^{2}} = Q,\\quad M\\,\\frac{d^{2}z}{dt^{2}} = R",
        text: {
          en: "Newton's second law as three differential equations along fixed axes, for every particle of a body: mass times acceleration equals the force. Euler set it out this way in Découverte d'un nouveau principe de mécanique (Discovery of a new principle of mechanics), written in 1750 and printed in 1752. The Euler Archive, following the historian Clifford Truesdell, counts it as the first appearance of F = ma in a general form.",
          he: "החוק השני של ניוטון כשלוש משוואות דיפרנציאליות לאורך צירים קבועים, לכל חלקיק בגוף: מסה כפול תאוצה שווה לכוח. אוילר ניסח אותו כך במאמר Découverte d'un nouveau principe de mécanique (״גילוי של עיקרון חדש במכניקה״), שנכתב ב־1750 והודפס ב־1752. ארכיון אוילר, בעקבות ההיסטוריון קליפורד טרוסדל, רואה בו את ההופעה הראשונה של F = ma בצורה כללית.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
      },
      {
        tex: "I_{1}\\,\\dot\\omega_{1} + (I_{3} - I_{2})\\,\\omega_{2}\\,\\omega_{3} = M_{1}",
        text: {
          en: "Euler's equations for a spinning rigid body, one of three, in modern notation. Along the body's principal axes, with moments of inertia I₁, I₂, I₃ and spin components ω₁, ω₂, ω₃, they say how a torque M changes the rotation; the other two follow by turning the indices round. The same 1752 paper reached them, and Theoria motus (1765) set them out in full. They govern tops, gyroscopes and the slow turning of the Earth's axis.",
          he: "משוואות אוילר לגוף קשיח מסתובב, אחת משלוש, בסימון מודרני. לאורך הצירים הראשיים של הגוף, עם מומנטי ההתמד I₁, I₂, I₃ ורכיבי הסיבוב ω₁, ω₂, ω₃, הן אומרות איך מומנט כוח M משנה את הסיבוב; שתי האחרות מתקבלות בהחלפה מחזורית של האינדקסים. אותו מאמר מ־1752 הגיע אליהן, והספר Theoria motus (‏1765) הציג אותן במלואן. הן שולטות בסביבונים, בג׳ירוסקופים ובתנועה האיטית של ציר כדור הארץ.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
      },
      {
        tex: "\\frac{\\partial \\mathbf{v}}{\\partial t} + (\\mathbf{v}\\cdot\\nabla)\\,\\mathbf{v} = -\\frac{1}{\\rho}\\,\\nabla p + \\mathbf{g}",
        text: {
          en: "Euler's equation for a fluid without viscosity, in modern vector form: each small parcel of fluid is pushed by the drop in pressure p around it and by gravity. In memoirs written between 1753 and 1755 and printed in 1757, Euler reduced the theory of fluids to this equation and the equation of continuity. Along a streamline in steady flow it gives Bernoulli's principle.",
          he: "משוואת אוילר לזורם ללא צמיגות, בניסוח וקטורי מודרני: כל חלקיק קטן של הזורם נדחף על ידי ירידת הלחץ p סביבו ועל ידי הכבידה. בחיבורים שכתב בין 1753 ל־1755 ושהודפסו ב־1757, צמצם אוילר את תורת הזורמים למשוואה הזאת ולמשוואת הרציפות. לאורך קו זרם בזרימה יציבה מתקבל ממנה עקרון ברנולי.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
      },
      {
        tex: "\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot q} - \\frac{\\partial L}{\\partial q} = 0",
        text: {
          en: "The Euler–Lagrange equation. In the Methodus inveniendi of 1744 Euler gave a general rule for finding the curve that makes an integral as large or as small as possible, and the condition he wrote down is this equation. Take L to be kinetic minus potential energy and it gives a system's equations of motion.",
          he: "משוואת אוילר–לגראנז׳. בספר Methodus inveniendi משנת 1744 נתן אוילר כלל כללי למציאת העקומה שעושה אינטגרל גדול ככל האפשר או קטן ככל האפשר, והתנאי שרשם הוא המשוואה הזאת. אם L היא האנרגיה הקינטית פחות האנרגיה הפוטנציאלית, המשוואה נותנת את משוואות התנועה של המערכת.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-lagrangian" },
      },
      {
        tex: "F = \\frac{\\pi^{2} E I}{L^{2}}",
        text: {
          en: "Euler's critical load, in modern form: the load at which a slender column of length L, hinged at both ends, suddenly bows sideways; E is the stiffness of the material and I measures the shape of the cross-section. He derived it in an appendix on elastic curves to the Methodus inveniendi (1744). Make the column twice as long and it holds a quarter of the weight.",
          he: "העומס הקריטי של אוילר, בניסוח מודרני: העומס שבו עמוד דק באורך L, המחובר בצירים בשני קצותיו, מתעקם פתאום הצידה; E היא הקשיחות של החומר ו־I מתארת את צורת החתך. אוילר גזר אותו בנספח על עקומות אלסטיות לספר Methodus inveniendi ‏(1744). אם מאריכים את העמוד פי שניים הוא נושא רבע מהמשקל.",
        },
      },
      {
        tex: "e^{i x} = \\cos x + i\\sin x",
        text: {
          en: "Euler's formula, given in his Introductio in analysin infinitorum (1748), ties the exponential function to rotation. Physicists use it every time they write a wave or an oscillation as a complex number.",
          he: "נוסחת אוילר, שהופיעה בספרו Introductio in analysin infinitorum ‏(1748), קושרת את פונקציית המעריך לסיבוב. פיזיקאים משתמשים בה בכל פעם שהם כותבים גל או תנודה כמספר מרוכב.",
        },
      },
    ],
    table: {
      title: { en: "The notation we still use", he: "הסימונים שמשמשים אותנו עד היום" },
      intro: {
        en: "Not all of these were Euler's invention. William Jones used π in 1706; Euler adopted it in 1737, and his Introductio of 1748 made it standard. The letter e first appears in a manuscript of late 1727 or early 1728 on experiments with cannon fire, printed only in 1862.",
        he: "לא כל הסימונים האלה הם המצאה של אוילר. ויליאם ג׳ונס השתמש ב־π כבר ב־1706; אוילר אימץ אותו ב־1737, וספרו Introductio משנת 1748 הפך אותו למקובל. האות e מופיעה לראשונה בכתב יד מסוף 1727 או מתחילת 1728 על ניסויי ירי בתותחים, שהודפס רק ב־1862.",
      },
      header: [
        { en: "Symbol", he: "סימון" },
        { en: "Meaning", he: "משמעות" },
        { en: "In Euler's work from", he: "אצל אוילר משנת" },
      ],
      rows: [
        ["e", { en: "Base of natural logarithms", he: "בסיס הלוגריתם הטבעי" }, "1727"],
        ["f(x)", { en: "A function of x", he: "פונקציה של x" }, "1734"],
        ["π", { en: "Circumference over diameter", he: "היקף המעגל חלקי קוטרו" }, "1737"],
        ["Σ", { en: "A sum", he: "סכום" }, "1755"],
        ["i", { en: "Square root of −1", he: "השורש הריבועי של ‎−1" }, "1777"],
      ],
    },
    links: [
      {
        url: "https://scholarlycommons.pacific.edu/euler/",
        label: { en: "The Euler Archive: every one of his works by Eneström number, with scans of the original printings", he: "ארכיון אוילר: כל חיבוריו לפי מספרי אנסטרם, עם סריקות של ההדפסות המקוריות" },
        publisher: "University of the Pacific",
      },
      {
        url: "https://archive.org/details/mechanicasivemot01eule",
        label: { en: "Mechanica, volume 1 (St Petersburg, 1736), a scanned copy", he: "Mechanica, כרך 1 (סנקט פטרבורג, 1736), עותק סרוק" },
        publisher: "Brandeis University Libraries, via Internet Archive",
      },
      {
        url: "https://archive.org/details/scientianavaliss00eule",
        label: { en: "Scientia navalis (St Petersburg, 1749), a scanned copy with the plates", he: "Scientia navalis (סנקט פטרבורג, 1749), עותק סרוק עם הלוחות" },
        publisher: "John Carter Brown Library, via Internet Archive",
      },
      {
        url: "https://archive.org/details/methodusinvenie00eulegoog",
        label: { en: "Methodus inveniendi lineas curvas (Lausanne and Geneva, 1744), with the appendix on elastic curves, a scanned copy", he: "Methodus inveniendi lineas curvas (לוזאן וז׳נבה, 1744), עם הנספח על עקומות אלסטיות, עותק סרוק" },
        publisher: "Ghent University Library, via Internet Archive",
      },
      {
        url: "https://archive.org/details/theoriamotuscor00eulegoog",
        label: { en: "Theoria motus corporum solidorum seu rigidorum (1765), a scanned copy", he: "Theoria motus corporum solidorum seu rigidorum ‏(1765), עותק סרוק" },
        publisher: "Ghent University Library, via Internet Archive",
      },
      {
        url: "https://scholarlycommons.pacific.edu/euler-works/177/",
        label: { en: "Discovery of a new principle of mechanics (1752): the original and an English translation", he: "״גילוי של עיקרון חדש במכניקה״ (1752): המקור ותרגום לאנגלית" },
        publisher: "Euler Archive, University of the Pacific",
      },
    ],
    terms: ["euler-lagrange-equations", "principle-of-least-action", "euler-angles", "principal-axes", "moment-of-inertia", "bernoullis-principle", "precession-of-equinoxes", "nutation", "wave-equation"],
  },

  "james-prescott-joule": {
    figures: [
      figure("james-prescott-joule/tangent-galvanometer.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Joule's tangent galvanometer, about 1842", he: "הגלוונומטר הטנגנטי של ג׳ול, בסביבות 1842" },
        caption: {
          en: "A tangent galvanometer that belonged to Joule, made by the Manchester instrument maker J. B. Dancer and now in the Hunterian Museum, University of Glasgow. A current in the brass ring turns the compass needle under the glass; the tangent of the angle measures the current. To find how the heat in a wire depends on the current, Joule first had to measure the current.",
          he: "גלוונומטר טנגנטי שהיה שייך לג׳ול, מעשה ידיו של יצרן המכשירים ג׳. ב. דנסר ממנצ׳סטר, וכיום במוזיאון האנטריאן של אוניברסיטת גלזגו. זרם בטבעת הפליז מסיט את מחט המצפן שמתחת לזכוכית, והטנגנס של זווית ההסטה מודד את הזרם. כדי לגלות איך החום בתיל תלוי בזרם, ג׳ול היה צריך קודם כול למדוד את הזרם.",
        },
        alt: {
          en: "A round wooden instrument on brass feet, with a brass ring standing upright over a glass-covered compass and a white maker's label reading J. B. Dancer, Optician, Manchester.",
          he: "מכשיר עגול מעץ על רגלי פליז, ועליו טבעת פליז זקופה מעל מצפן מכוסה זכוכית ותווית לבנה של היצרן: J. B. Dancer, Optician, Manchester.",
        },
        term: "resistance",
      }),
      figure("james-prescott-joule/paddle-wheel.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The paddle wheel and its vessel", he: "גלגל הכפות והכלי שלו" },
        caption: {
          en: "Joule's paddle-wheel apparatus in the Science Museum, London. The brass paddles turn between fixed vanes inside the copper vessel, so the water is churned rather than swept round; string wound on the wooden drum at the top is pulled by the falling weights, and the handle winds it back. The museum's record says the temperature rise was in direct proportion to the work done by the weights.",
          he: "מתקן גלגל הכפות של ג׳ול במוזיאון המדע בלונדון. כפות הפליז מסתובבות בין להבים קבועים בתוך כלי הנחושת, כך שהמים מעורבלים במקום להסתחרר; את החוט הכרוך על תוף העץ שלמעלה מושכות המשקולות הנופלות, ובידית מלפפים אותו בחזרה. לפי רשומת המוזיאון, עליית הטמפרטורה הייתה מתכונתית ישירות לעבודה שעשו המשקולות.",
        },
        alt: {
          en: "A museum display: a brass paddle wheel of many flat vanes on a vertical shaft, topped by a wooden drum wound with string and a small crank handle, standing beside an open copper cylinder.",
          he: "תצוגה במוזיאון: גלגל כפות מפליז עם להבים שטוחים רבים על ציר אנכי, ובראשו תוף עץ שכרוך עליו חוט וידית ארכובה קטנה, לצד גליל נחושת פתוח.",
        },
        term: "mechanical-equivalent-of-heat",
      }),
      figure("james-prescott-joule/paddle-wheel-diagram.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "How the experiment works", he: "איך הניסוי פועל" },
        caption: {
          en: "An engraving of 1869 in Harper's New Monthly Magazine. The weight on the right falls a measured height along the scale; its string, over a pulley, turns the spindle and the paddles inside the water-filled vessel, and the thermometer at the left reads the warming. Turning the handle winds the string up again for the next fall.",
          he: "תחריט מ־1869 בירחון Harper's New Monthly Magazine. המשקולת מימין יורדת גובה מדוד לאורך הסרגל; החוט שלה, העובר על גלגלת, מסובב את הציר ואת הכפות בתוך הכלי המלא מים, ומד־החום משמאל מראה את ההתחממות. סיבוב הידית מלפף את החוט מחדש לקראת הנפילה הבאה.",
        },
        alt: {
          en: "A line engraving: a vessel cut away to show two paddles on a spindle and a thermometer, a crank on a frame above, and a string running right over a pulley to a hanging weight beside a vertical scale.",
          he: "תחריט קווי: כלי בחתך שבו נראים שתי כפות על ציר ומד־חום, ארכובה על מסגרת מעליו, וחוט הנמשך ימינה מעל גלגלת אל משקולת תלויה לצד סרגל אנכי.",
        },
        term: "calorimetry",
      }),
    ],
    formulas: [
      {
        tex: "m\\,g\\,h = m_{\\text{w}}\\,c\\,\\Delta T",
        text: {
          en: "The paddle-wheel experiment in one line: the energy given up by the falling weights (left) equals the heat taken up by the water (right). Joule fought the losses that spoil the balance: the heat soaked up by the vessel and paddles, the speed the weights still had at the floor, and the stretch of the string.",
          he: "ניסוי גלגל הכפות בשורה אחת: האנרגיה שהמשקולות הנופלות מוסרות (משמאל) שווה לחום שהמים קולטים (מימין). ג׳ול נאבק בהפסדים שמקלקלים את המאזן: החום שהכלי והכפות סופגים, המהירות שעוד נותרה למשקולות כשהגיעו לרצפה, והמתיחה של החוט.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      },
      {
        tex: "W = J\\,Q,\\qquad J \\approx 4.19\\ \\text{J/cal}",
        text: {
          en: "Work and heat are the same quantity in different units, and J, the mechanical equivalent of heat, is the exchange rate. Joule gave it as 772 foot-pounds for the heat that warms a pound of water by one degree Fahrenheit, about 4.16 joules per calorie; today the calorie is defined as exactly 4.1868 joules.",
          he: "עבודה וחום הם אותו גודל ביחידות שונות, ו־J, השקול המכני של החום, הוא שער ההמרה ביניהן. ג׳ול קבע אותו על 772 רגל־ליברות לחום שמחמם ליברה של מים במעלת פרנהייט אחת, כ־4.16 ג׳ול לקלוריה; כיום הקלוריה מוגדרת כ־4.1868 ג׳ול בדיוק.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      },
      {
        tex: "Q = I^{2} R\\, t",
        text: {
          en: "Joule's law of 1840–41: the heat a current produces in a conductor in a time t is proportional to its resistance and to the square of the current. Double the current and the heat is four times as great; it is why power is sent at high voltage and low current.",
          he: "החוק של ג׳ול מ־1840–1841: החום שזרם מפיק במוליך בזמן t מתכונתי להתנגדות המוליך ולריבוע הזרם. זרם כפול נותן חום גדול פי ארבעה, ולכן מעבירים חשמל במתח גבוה ובזרם נמוך.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
      },
      {
        tex: "\\mu_{\\text{JT}} = \\left(\\frac{\\partial T}{\\partial p}\\right)_{H}",
        text: {
          en: "The Joule–Thomson coefficient: how much the temperature of a gas changes per unit drop in pressure as it seeps slowly through a porous plug, with no heat let in or out. For an ideal gas it would be zero. Measuring the small cooling of real gases took Joule's skill with thermometers: in the 1850 paper he could read a two-hundredth of a degree Fahrenheit.",
          he: "מקדם ג׳ול־תומסון: בכמה משתנה הטמפרטורה של גז לכל ירידה של יחידת לחץ, כשהוא מחלחל לאט דרך פקק נקבובי בלי שחום נכנס או יוצא. בגז אידיאלי הוא היה אפס. מדידת ההתקררות הקטנה של גזים אמיתיים דרשה את מיומנותו של ג׳ול במדחומים: במאמר של 1850 יכול היה להבחין במאתית מעלת פרנהייט.",
        },
      },
    ],
    table: {
      title: { en: "Closing in on one number", he: "מתקרבים למספר אחד" },
      intro: {
        en: "Joule's values for the work that makes the heat to warm a pound of water by one degree Fahrenheit, in foot-pounds, as printed in his papers. The last column converts them to joules per calorie as if his unit of heat were today's British thermal unit (1 ft·lbf = 1.355818 J, 1 Btu = 1055.056 J, 1 cal = 4.1868 J). The last row is the modern value.",
        he: "הערכים של ג׳ול לעבודה שיוצרת את החום המחמם ליברה של מים במעלת פרנהייט אחת, ברגל־ליברות, כפי שנדפסו במאמריו. העמודה האחרונה ממירה אותם לג׳ול לקלוריה, כאילו יחידת החום שלו היא יחידת החום הבריטית של היום (רגל־ליברה = 1.355818 ג׳ול, Btu = ‏1055.056 ג׳ול, קלוריה = 4.1868 ג׳ול). השורה האחרונה היא הערך המודרני.",
      },
      header: [
        { en: "Year", he: "שנה" },
        { en: "Method", he: "שיטה" },
        { en: "ft·lbf", he: "רגל־ליברות" },
        { en: "J/cal", he: "ג׳ול לקלוריה" },
      ],
      rows: [
        ["1843", { en: "Coil turned in a magnetic field, in water (Cork)", he: "סליל המסתובב בשדה מגנטי, בתוך מים (קורק)" }, "838", "4.51"],
        ["1845", { en: "Compressing air", he: "דחיסת אוויר" }, "798", "4.29"],
        ["1845", { en: "First paddle wheel (Cambridge)", he: "גלגל הכפות הראשון (קיימברידג׳)" }, "890", "4.79"],
        ["1847", { en: "Paddle wheel in water and sperm oil (Oxford)", he: "גלגל כפות במים ובשמן לווייתנים (אוקספורד)" }, "781.8", "4.21"],
        ["1850", { en: "Friction of water, Philosophical Transactions", he: "חיכוך מים, Philosophical Transactions" }, "772.692", "4.157"],
        ["1878", { en: "Paddle wheel, repeated 1875–78", he: "גלגל כפות, נמדד מחדש ב־1875–1878" }, "772.55", "4.157"],
        [{ en: "Modern", he: "היום" }, { en: "1 cal = 4.1868 J by definition", he: "קלוריה = 4.1868 ג׳ול לפי הגדרה" }, "778.17", "4.1868"],
      ],
    },
    links: [
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co2526/mechanical-equivalent-of-heat-apparatus",
        label: { en: "Joule's mechanical equivalent of heat apparatus (object 1876-492)", he: "המתקן של ג׳ול לשקול המכני של החום (פריט 1876-492)" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://www.scienceandindustrymuseum.org.uk/objects-and-stories/james-joule",
        label: { en: "James Joule: Manchester's brewer-scientist and the objects he left", he: "ג׳יימס ג׳ול: מבשל השיכר והמדען ממנצ׳סטר, והחפצים שהשאיר" },
        publisher: "Science and Industry Museum, Manchester",
      },
      {
        url: "https://doi.org/10.1098/rstl.1850.0004",
        label: { en: "On the Mechanical Equivalent of Heat, Philosophical Transactions (1850)", he: "״על השקול המכני של החום״, Philosophical Transactions ‏(1850)" },
        publisher: "Royal Society",
      },
      {
        url: "https://doi.org/10.1080/14786444308644730",
        label: { en: "On the Calorific Effects of Magneto-Electricity, and on the Mechanical Value of Heat, Philosophical Magazine (1843)", he: "״על השפעות החום של מגנטו־חשמל ועל הערך המכני של החום״, Philosophical Magazine ‏(1843)" },
        publisher: "Taylor & Francis",
      },
      {
        url: "https://doi.org/10.1098/rstl.1853.0014",
        label: { en: "Joule and Thomson, On the Thermal Effects of Fluids in Motion, Philosophical Transactions (1853)", he: "ג׳ול ותומסון, ״על ההשפעות התרמיות של זורמים בתנועה״, Philosophical Transactions ‏(1853)" },
        publisher: "Royal Society",
      },
      {
        url: "https://archive.org/details/scientificpapers01joul",
        label: { en: "The Scientific Papers of James Prescott Joule, vol. 1 (Physical Society of London, 1884), full scan", he: "״הכתבים המדעיים של ג׳יימס פרסקוט ג׳ול״, כרך 1 (החברה הפיזיקלית של לונדון, 1884), סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://pictures.royalsociety.org/image-rs-2100",
        label: { en: "Photograph of Joule by Lucy Roscoe, about 1876", he: "תצלום של ג׳ול מאת לוסי רוסקו, בסביבות 1876" },
        publisher: "Royal Society Picture Library",
      },
    ],
    terms: [
      "mechanical-equivalent-of-heat",
      "joule",
      "first-law-of-thermodynamics",
      "conservation-of-energy",
      "caloric-theory",
      "calorimetry",
      "resistance",
      "free-expansion",
      "calorie",
    ],
  },

  "james-watt": {
    figures: [
      figure("james-watt/patent-1769.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The separate condenser in patent no. 913, 1769", he: "המעבה הנפרד בפטנט מס' 913, 1769" },
        caption: {
          en: "The second page of Watt's specification, in the printed edition of 1855. His principles are numbered: first, the cylinder, which he calls the steam vessel, must be kept as hot as the steam that enters it; second, the steam is to be condensed in separate vessels, which he calls condensers, kept at least as cold as the air around them; third, air that does not condense is pumped out; fourth, the expansive force of steam can be used to press on the piston.",
          he: "העמוד השני של המפרט של ואט, במהדורה המודפסת מ־1855. העקרונות שלו ממוספרים: ראשית, את הצילינדר, שהוא מכנה \"כלי הקיטור\", יש לשמור חם כמו הקיטור הנכנס אליו; שנית, את הקיטור יש לעבות בכלים נפרדים, שהוא מכנה \"מעבים\", שיישמרו קרים לפחות כמו האוויר שסביבם; שלישית, אוויר שאינו מתעבה נשאב החוצה; רביעית, אפשר לנצל את כוח ההתפשטות של הקיטור כדי ללחוץ על הבוכנה.",
        },
        alt: {
          en: "A printed page headed \"A.D. 1769.—No 913\" and \"Watt's Method of Lessening the Consumption of Steam & Fuel in Fire Engines\", with numbered lines of text.",
          he: "עמוד מודפס שבראשו \"A.D. 1769.—No 913\" ו־\"Watt's Method of Lessening the Consumption of Steam & Fuel in Fire Engines\", ובו שורות טקסט ממוספרות.",
        },
        term: "heat-engine",
      }),
      figure("james-watt/old-bess.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Old Bess, 1777", he: "אולד בס, 1777" },
        caption: {
          en: "The remains of Old Bess in the Science Museum, London: the timber beam on its pillar, with chains at each end, and the cylinder at the left. Boulton and Watt set it up at Soho in 1777 to pump water from the mill's tail race back to the head race. It embodied the separate condenser.",
          he: "שרידי אולד בס במוזיאון המדע בלונדון: קורת העץ על העמוד שלה, עם שרשראות בשני קצותיה, והצילינדר משמאל. בולטון וואט הקימו אותו בסוהו ב־1777 כדי להחזיר מים מתעלת המוצא של הטחנה אל תעלת ההזנה. הוא שילב את המעבה הנפרד.",
        },
        alt: {
          en: "A large dark wooden beam balanced on a thick wooden pillar in a museum hall, with arched chain segments at both ends, a black iron cylinder on the left and display panels below.",
          he: "קורת עץ כהה וגדולה המאוזנת על עמוד עץ עבה באולם מוזיאון, עם קטעי שרשרת מקושתים בשני הקצוות, צילינדר ברזל שחור משמאל ולוחות הסבר למטה.",
        },
      }),
      figure("james-watt/lap-engine.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Sun and planet on the Lap engine, 1788", he: "\"שמש וכוכב לכת\" במנוע הליטוש, 1788" },
        caption: {
          en: "The Lap engine in the Science Museum, London. The connecting rod from the beam carries a small gear wheel, the planet, which travels round a gear fixed to the flywheel shaft, the sun, and so turns it; Watt used this in place of the crank that James Pickard had patented. The engine drove 43 metal-polishing machines at Soho for about seventy years and was the first fitted with a centrifugal governor.",
          he: "מנוע הליטוש במוזיאון המדע בלונדון. מוט הטלטלה היורד מהקורה נושא גלגל שיניים קטן, \"כוכב הלכת\", הנע סביב גלגל שיניים הקבוע על ציר גלגל התנופה, \"השמש\", ומסובב אותו; ואט השתמש בו במקום הארכובה שעליה רשם ג'יימס פיקארד פטנט. המנוע הפעיל 43 מכונות ליטוש מתכת בסוהו במשך כשבעים שנה, והיה הראשון שצויד בווסת צנטריפוגלי.",
        },
        alt: {
          en: "Close view of an old engine: a reddish wooden beam leaning across the frame, a dark iron rod coming down to two meshing gear wheels, and part of a large toothed wheel behind.",
          he: "מבט מקרוב על מנוע ישן: קורת עץ אדמדמה נטויה לרוחב המסגרת, מוט ברזל כהה היורד אל שני גלגלי שיניים משולבים, וחלק מגלגל גדול ומשונן מאחור.",
        },
      }),
      figure("james-watt/workshop.avif", {
        beside: "biography",
        at: 7,
        title: { en: "Watt's workshop from Heathfield", he: "הסדנה של ואט מהית'פילד" },
        caption: {
          en: "The room Watt fitted out on the second floor of Heathfield, his house at Handsworth, as shown in the Science Museum, London. In the foreground is one of the sculpture-copying machines he worked on in retirement; the shelves hold jars of chemicals, plaster casts and moulds. The room was locked after his death, moved to the museum in 1924 with more than 8,400 objects, and redisplayed in 2011.",
          he: "החדר שוואט התקין בקומה השנייה של הית'פילד, ביתו בהנדסוורת', כפי שהוא מוצג במוזיאון המדע בלונדון. בחזית אחת ממכונות העתקת הפסלים שבהן עסק בשנות פרישתו; על המדפים צנצנות של חומרים כימיים, יציקות גבס ותבניות. החדר ננעל אחרי מותו, הועבר למוזיאון ב־1924 עם יותר מ־8,400 פריטים, והוצג מחדש ב־2011.",
        },
        alt: {
          en: "A cluttered attic workshop: a long iron machine with a rod and pointers on a wooden bench in front, shelves of white ceramic jars behind, a vice and a window on the left, and plaster busts and lumps of plaster on the right.",
          he: "סדנת עליית גג עמוסה: מכונת ברזל ארוכה עם מוט ומחוגים על שולחן עץ בחזית, מדפים של צנצנות קרמיקה לבנות מאחור, מלחציים וחלון משמאל, ופסלוני גבס וגושי גבס מימין.",
        },
      }),
    ],
    formulas: [
      {
        tex: "P = \\frac{W}{t}",
        text: {
          en: "Power is work divided by time. Boulton and Watt rated their engines in horsepower: 33,000 foot-pounds a minute, that is 550 foot-pounds a second, or about 746 of the watts that were later named after him.",
          he: "הספק הוא עבודה חלקי זמן. בולטון וואט דירגו את המנועים שלהם בכוח סוס: 33,000 רגל־ליברה בדקה, כלומר 550 רגל־ליברה בשנייה, או כ־746 מיחידות הוואט שנקראו מאוחר יותר על שמו.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      },
      {
        tex: "Q = m\\,L",
        text: {
          en: "Steam that condenses gives up its latent heat L without getting colder; Black explained Watt's kettle experiments this way. Today's value for water at 100 °C is about 2.26 MJ per kilogram, roughly six times the 0.36 MJ it takes to warm a kilogram of water from 15 °C to the boil. Cooling the cylinder at every stroke threw that heat away, which is why Watt condensed the steam elsewhere.",
          he: "קיטור שמתעבה מוסר את החום הכמוס שלו, L, בלי להתקרר; כך הסביר בלק את ניסויי הקומקום של ואט. הערך של היום למים ב־100°C הוא כ־2.26 מגה־ג'אול לקילוגרם, בערך פי שישה מה־0.36 מגה־ג'אול הדרושים כדי לחמם קילוגרם מים מ־15°C עד רתיחה. קירור הצילינדר בכל מהלך השליך את החום הזה, ולכן ואט עיבה את הקיטור במקום אחר.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      },
      {
        tex: "W = p_1 V_1 \\left(1 + \\ln\\frac{V_2}{V_1}\\right)",
        text: {
          en: "Expansive working: steam at pressure p₁ fills volume V₁, the valve shuts and the steam expands to V₂, its pressure falling as 1/V. In his letter of 28 May 1769 Watt let steam in for a quarter of the stroke and found the work \"greater than one-half\" of a full cylinder, \"though only one-fourth steam was used\". The formula gives 0.60.",
          he: "עבודת התפשטות: קיטור בלחץ p₁ ממלא נפח V₁, השסתום נסגר והקיטור מתפשט עד V₂, ולחצו יורד כמו 1/V. במכתבו מ־28 במאי 1769 הכניס ואט קיטור לרבע מהמהלך ומצא שהעבודה \"גדולה ממחצית\" העבודה של צילינדר מלא, \"אף שנוצל רק רבע מהקיטור\". הנוסחה נותנת 0.60.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      },
      {
        tex: "W = \\oint p\\,dV",
        text: {
          en: "The work of one stroke is the area enclosed by the curve of pressure against volume. This is what the Boulton and Watt indicator of 1796 drew: a pencil moved by the pressure in the cylinder, on paper moved by the piston. Watt's 1782 patent already had such a diagram, but worked out by calculation, not measured.",
          he: "העבודה של מהלך אחד היא השטח שבתוך העקומה של הלחץ מול הנפח. זה מה שצייר האינדיקטור של בולטון וואט מ־1796: עיפרון שהלחץ בצילינדר מזיז, על נייר שהבוכנה מזיזה. כבר בפטנט של ואט מ־1782 הופיעה דיאגרמה כזאת, אבל מחושבת, לא מדודה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      },
    ],
    table: {
      title: { en: "Watt's 1769 sum: letting steam expand", he: "החשבון של ואט מ־1769: לתת לקיטור להתפשט" },
      intro: {
        en: "Steam is let in for part of the stroke and then expands with its pressure falling as 1/V, the ideal case of Boyle's law, from W = p₁V₁(1 + ln V₂/V₁). Work is given as a share of a stroke filled with steam all the way. Real engines lose some of the gain to cooling and leaks.",
        he: "הקיטור נכנס לחלק מהמהלך ואחר כך מתפשט ולחצו יורד כמו 1/V, המקרה האידאלי של חוק בויל, לפי W = p₁V₁(1 + ln V₂/V₁). העבודה נתונה כחלק ממהלך שמלא קיטור לכל אורכו. במנועים אמיתיים חלק מהרווח אובד לקירור ולדליפות.",
      },
      header: [
        { en: "Steam let in for", he: "קיטור נכנס ל־" },
        { en: "Steam used", he: "קיטור שנוצל" },
        { en: "Work", he: "עבודה" },
        { en: "Work per unit of steam", he: "עבודה ליחידת קיטור" },
      ],
      rows: [
        [{ en: "The whole stroke", he: "המהלך כולו" }, "1", "1.00", "1.00"],
        [{ en: "Half the stroke", he: "חצי מהמהלך" }, "1/2", "0.85", "1.69"],
        [{ en: "A quarter (Watt's example)", he: "רבע (הדוגמה של ואט)" }, "1/4", "0.60", "2.39"],
        [{ en: "An eighth", he: "שמינית" }, "1/8", "0.38", "3.08"],
      ],
    },
    links: [
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co50947/remains-of-a-cornish-pumping-engine-old-bess-built-by-james-watt-1777-engines",
        label: { en: "Old Bess, the Soho pumping engine of 1777", he: "אולד בס, מנוע השאיבה של סוהו מ־1777" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co50948/rotative-steam-engine-by-boulton-and-watt-1788",
        label: { en: "The Lap engine, Boulton and Watt's rotative engine of 1788", he: "מנוע הליטוש, המנוע הסיבובי של בולטון וואט מ־1788" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co51439/watts-steam-engine-indicator",
        label: { en: "Watt's steam engine indicator", he: "האינדיקטור של ואט למנוע קיטור" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://journal.sciencemuseum.ac.uk/article/watts-workshop/",
        label: { en: "Watt's workshop: craft and philosophy in the Science Museum (Ben Russell, 2014)", he: "הסדנה של ואט: מלאכה ופילוסופיה במוזיאון המדע (בן ראסל, 2014)" },
        publisher: "Science Museum Group Journal",
      },
      {
        url: "https://commons.wikimedia.org/wiki/File:James_Watt_Patent_1769_No_913.pdf",
        label: { en: "Patent no. 913 (1769), the specification, full text", he: "פטנט מס' 913 (1769), המפרט בטקסט מלא" },
        publisher: "Wikimedia Commons",
      },
      {
        url: "https://www.gla.ac.uk/events/jameswatt/jwanduofg",
        label: { en: "James Watt and the University of Glasgow", he: "ג'יימס ואט ואוניברסיטת גלזגו" },
        publisher: "University of Glasgow",
      },
      {
        url: "https://www.gutenberg.org/ebooks/52069",
        label: { en: "Samuel Smiles, Lives of Boulton and Watt (1865), with Watt's letters", he: "סמואל סמיילס, Lives of Boulton and Watt ‏(1865), עם מכתביו של ואט" },
        publisher: "Project Gutenberg",
      },
    ],
    terms: ["heat-engine", "latent-heat-of-vaporisation", "power", "pv-diagram", "work-thermodynamic", "latent-heat", "efficiency"],
  },

  "leon-foucault": {
    figures: [
      figure("leon-foucault/pendulum-note-1851.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The pendulum note, 3 February 1851", he: "הדיווח על המטוטלת, 3 בפברואר 1851" },
        caption: {
          en: "The first page of Foucault's note in the Comptes rendus of the Academy of Sciences, volume 32, page 135. He writes that the plane of swing moves \"from east to west\" and gives \"a sensible sign of the diurnal motion of the globe\", then imagines a pendulum hung at the pole, where the floor would turn once round beneath it in a day. The commissioners named to examine it were Arago, Pouillet and Binet.",
          he: "העמוד הראשון של הדיווח של פוקו ב־Comptes rendus של האקדמיה למדעים, כרך 32, עמוד 135. הוא כותב שמישור התנודה זז \"ממזרח למערב\" ונותן \"סימן מוחשי לתנועה היומית של כדור הארץ\", ואז מדמיין מטוטלת התלויה בקוטב, שבו הרצפה הייתה מסתובבת מתחתיה סיבוב שלם ביממה. הוועדה שמונתה לבחון את הדיווח הייתה אראגו, פויה ובינה.",
        },
        alt: {
          en: "A printed page in French with the page number 135 at the top, a heading in italics about the rotation of the Earth shown by a pendulum, signed L. Foucault, followed by dense text.",
          he: "עמוד מודפס בצרפתית ובראשו מספר העמוד 135, כותרת באותיות נטויות על סיבוב כדור הארץ שמודגם במטוטלת, בחתימת L. Foucault, ומתחתיה טקסט צפוף.",
        },
        term: "foucault-pendulum",
      }),
      figure("leon-foucault/gyroscope.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Foucault's gyroscope", he: "הג'ירוסקופ של פוקו" },
        caption: {
          en: "The gyroscope built for Foucault by Gustave Froment, now in the Musée des Arts et Métiers in Paris (inv. 07688). The bronze rotor sits in two rings on knife edges. It was set spinning at 150 to 200 turns a second by a separate crank and gearing, then placed in its stand, and for about ten minutes a microscope could follow its axis keeping its direction in space while the Earth turned beneath it.",
          he: "הג'ירוסקופ שבנה גוסטב פרומן עבור פוקו, היום במוזיאון לאומנויות ולמקצועות בפריז (מספר 07688). הרוטור מברונזה יושב בתוך שתי טבעות על להבי סכין. מסובבים אותו ל־150 עד 200 סיבובים בשנייה בעזרת ארכובה ותמסורת נפרדות, מניחים אותו במעמד, ובמשך כעשר דקות אפשר לעקוב במיקרוסקופ אחר הציר ששומר על כיוונו בחלל בזמן שכדור הארץ מסתובב מתחתיו.",
        },
        alt: {
          en: "A brass instrument on a three-footed base: a curved arm holds a ring hanging from a thin thread, and inside two crossed rings a heavy wheel spins on a steel axle.",
          he: "מכשיר פליז על בסיס בעל שלוש רגליים: זרוע מעוקלת מחזיקה טבעת התלויה על חוט דק, ובתוך שתי טבעות מוצלבות גלגל כבד על ציר פלדה.",
        },
        term: "gyroscope",
      }),
      figure("leon-foucault/rotating-mirror.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "The rotating-mirror method", he: "שיטת המראה המסתובבת" },
        caption: {
          en: "Foucault's arrangement as Michelson drew it in 1880. Light from the slit S passes the lens L, bounces off the turning mirror R to the fixed concave mirror M and comes back the same way. If R stood still the image would return exactly onto S; because R has turned a little while the light was away, the image comes back shifted. The coloured lines, added later, show two positions of R. The concave mirror, centred on R, was Foucault's addition: it keeps the returning image steady enough to measure.",
          he: "המערך של פוקו כפי שצייר אותו מייקלסון ב־1880. האור מהסדק S עובר בעדשה L, מוחזר מהמראה המסתובבת R אל המראה הקעורה הקבועה M וחוזר באותה דרך. אילו R עמדה במקומה, הדמות הייתה חוזרת בדיוק אל S; מאחר ש־R הספיקה להסתובב מעט בזמן שהאור היה בדרך, הדמות חוזרת מוזזת. הקווים הצבעוניים, שנוספו מאוחר יותר, מראים שני מצבים של R. המראה הקעורה, שמרכזה ב־R, הייתה התוספת של פוקו: היא שומרת על הדמות החוזרת יציבה מספיק כדי למדוד אותה.",
        },
        alt: {
          en: "Two line drawings, one above the other: rays run from a slit through a lens to a small tilted mirror on the left and on to a tall curved mirror on the right; in the lower drawing extra red and green rays show the small mirror at two angles.",
          he: "שני שרטוטי קווים זה מעל זה: קרניים יוצאות מסדק דרך עדשה אל מראה קטנה ומוטה משמאל וממשיכות אל מראה גבוהה ומעוקלת מימין; בשרטוט התחתון קרניים אדומות וירוקות מראות את המראה הקטנה בשתי זוויות.",
        },
        term: "speed-of-light",
      }),
    ],
    formulas: [
      {
        tex: "\\omega = \\Omega\\,\\sin\\varphi",
        text: {
          en: "How fast the pendulum's swing appears to turn. Ω is the Earth's rotation, one turn in a sidereal day of 23 h 56 min, or 15.04 degrees an hour, and φ is your latitude. Foucault stated this sine law in his note of February 1851 without a proof and left it to the mathematicians; Jacques Binet proved it at the Academy two weeks later. In Paris it gives about 11.3 degrees an hour, a full turn in about 32 hours.",
          he: "באיזו מהירות נראה שמישור התנודה מסתובב. Ω הוא קצב הסיבוב של כדור הארץ, סיבוב אחד ביממה כוכבית של 23 שעות ו־56 דקות, כלומר 15.04 מעלות בשעה, ו־φ הוא קו הרוחב. פוקו ניסח את חוק הסינוס הזה בדיווח שלו מפברואר 1851 בלי הוכחה והשאיר אותה למתמטיקאים; ז'אק בינה הוכיח אותו באקדמיה שבועיים אחר כך. בפריז יוצא בערך 11.3 מעלות בשעה, סיבוב שלם בתוך כ־32 שעות.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
      },
      {
        tex: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
        text: {
          en: "Why he wanted a long wire. The time of one swing grows with the square root of the length L. His first pendulum, 2 metres long, swung back and forth in under 3 seconds; the 11-metre one at the Observatoire took about 6.7 seconds; the 67-metre wire in the Panthéon about 16 seconds. A longer, slower swing carries the bob farther each time and lets the turning add up visibly between returns: about 2.3 millimetres per swing in the Panthéon.",
          he: "למה הוא רצה חוט ארוך. זמן התנודה גדל עם השורש של האורך L. המטוטלת הראשונה שלו, באורך 2 מטרים, השלימה תנודה הלוך ושוב בפחות מ־3 שניות; זו של 11 מטרים במצפה הכוכבים בכ־6.7 שניות; החוט של 67 מטרים בפנתאון בכ־16 שניות. תנודה ארוכה ואיטית יותר נושאת את המשקולת רחוק יותר בכל פעם ומאפשרת לסיבוב להצטבר לשיעור הנראה לעין בין חזרה לחזרה: כ־2.3 מילימטרים בכל תנודה בפנתאון.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      },
      {
        tex: "c = \\frac{4 D \\omega}{\\alpha}",
        text: {
          en: "The rotating mirror in one line. Light goes from the turning mirror to a fixed mirror a distance D away and back, which takes 2D/c. In that time the mirror, turning at angular speed ω, moves through 2Dω/c, and the returning beam is turned through twice that, α = 4Dω/c. Measure the small shift α of the image and you have c. In 1862 Foucault folded the light path to 20 metres with several mirrors and found 298,000 km/s, against the 308,000 km/s then accepted; the modern value is 299,792.458 km/s.",
          he: "המראה המסתובבת בשורה אחת. האור הולך מהמראה המסתובבת אל מראה קבועה במרחק D וחוזר, וזה לוקח 2D/c. בזמן הזה המראה, שמסתובבת במהירות זוויתית ω, נעה בזווית 2Dω/c, והקרן החוזרת מוסטת בכפליים, α = 4Dω/c. מודדים את ההסטה הקטנה α של הדמות ומקבלים את c. ב־1862 קיפל פוקו את מסלול האור ל־20 מטרים בעזרת כמה מראות ומצא 298,000 ק״מ בשנייה, לעומת 308,000 ק״מ בשנייה שהיו מקובלים אז; הערך של היום הוא 299,792.458 ק״מ בשנייה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
      },
      {
        tex: "n = \\frac{c}{v}",
        text: {
          en: "The refractive index compares the speed of light in empty space with its speed in a material. For water n is 1.33, so light is slower there. The particle theory of light needed it to be faster, the wave theory slower. On 6 May 1850 Foucault sent light through a tube of water 3 metres long and past his rotating mirror and saw the slower speed; Arago told the Academy the result was decisive between the two theories.",
          he: "מקדם השבירה משווה בין מהירות האור בריק לבין מהירותו בחומר. עבור מים n הוא 1.33, כלומר האור איטי יותר במים. תורת החלקיקים של האור חייבה שיהיה מהיר יותר, ותורת הגלים שיהיה איטי יותר. ב־6 במאי 1850 שלח פוקו אור דרך צינור מים באורך 3 מטרים ודרך המראה המסתובבת שלו, וראה את המהירות האיטית יותר; אראגו אמר באקדמיה שהתוצאה מכריעה בין שתי התורות.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "index-of-refraction" },
      },
    ],
    table: {
      title: { en: "The same pendulum around the world", he: "אותה מטוטלת ברחבי העולם" },
      intro: {
        en: "From the sine law ω = Ω sin φ, with the Earth turning once in a sidereal day of 23 h 56 min. At the pole the floor turns under the pendulum once in that time. At the equator it does not turn at all.",
        he: "לפי חוק הסינוס ω = Ω sin φ, כשכדור הארץ מסתובב פעם אחת ביממה כוכבית של 23 שעות ו־56 דקות. בקוטב הרצפה מסתובבת מתחת למטוטלת פעם אחת בזמן הזה. בקו המשווה היא אינה מסתובבת כלל.",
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
        [{ en: "Singapore", he: "סינגפור" }, "1.35°", "0.35°", { en: "42 days", he: "42 ימים" }],
        [{ en: "Equator", he: "קו המשווה" }, "0°", "0°", { en: "never", he: "אף פעם" }],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/comptes-rendus-hebdomadaires-academie-des-sciences_1851-02-03_32_5",
        label: { en: "The pendulum note, Comptes rendus, 3 February 1851, pp. 135–138", he: "הדיווח על המטוטלת, Comptes rendus‏, 3 בפברואר 1851, עמ' 135–138" },
        publisher: "Académie des sciences, via Internet Archive",
      },
      {
        url: "https://archive.org/details/comptes-rendus-hebdomadaires-academie-des-sciences_1850-05-06_30_18",
        label: { en: "Light in air and in water, Comptes rendus, 6 May 1850", he: "האור באוויר ובמים, Comptes rendus‏, 6 במאי 1850" },
        publisher: "Académie des sciences, via Internet Archive",
      },
      {
        url: "https://archive.org/details/comptes-rendus-hebdomadaires-academie-des-sciences_1852-09-27_35_13",
        label: { en: "The gyroscope notes, Comptes rendus, 27 September 1852", he: "הדיווחים על הג'ירוסקופ, Comptes rendus‏, 27 בספטמבר 1852" },
        publisher: "Académie des sciences, via Internet Archive",
      },
      {
        url: "https://archive.org/details/comptes-rendus-hebdomadaires-academie-des-sciences_1862-09-22_55_12",
        label: { en: "The speed of light and the Sun's parallax, Comptes rendus, 22 September 1862", he: "מהירות האור והפרלקסה של השמש, Comptes rendus‏, 22 בספטמבר 1862" },
        publisher: "Académie des sciences, via Internet Archive",
      },
      {
        url: "https://artsandculture.google.com/asset/microscope-crank-winder-and-gyroscope/ewGOQPoIXcYc5Q",
        label: { en: "Foucault's gyroscope, with its crank and microscope", he: "הג'ירוסקופ של פוקו, עם הארכובה והמיקרוסקופ" },
        publisher: "Musée des Arts et Métiers, Paris, on Google Arts & Culture",
      },
      {
        url: "https://artsandculture.google.com/asset/appareil-pour-la-mesure-de-la-vitesse-de-la-lumi%C3%A8re/MQFI5A2gIBmZLQ",
        label: { en: "The apparatus for measuring the speed of light, 1862", he: "המכשיר למדידת מהירות האור, 1862" },
        publisher: "Musée des Arts et Métiers, Paris, on Google Arts & Culture",
      },
      {
        url: "https://www.paris-pantheon.fr/decouvrir/le-pendule-de-foucault",
        label: { en: "The Foucault pendulum in the Panthéon", he: "מטוטלת פוקו בפנתאון" },
        publisher: "Centre des monuments nationaux",
      },
      {
        url: "https://www.observatoiredeparis.psl.eu/IMG/article_PDF/L-on-Foucault-l-Observatoire_a350.pdf",
        label: { en: "Léon Foucault at the Observatoire", he: "לאון פוקו במצפה הכוכבים של פריז" },
        publisher: "Observatoire de Paris",
      },
      {
        url: "https://doi.org/10.1016/j.crhy.2017.11.003",
        label: { en: "Foucault and the rotation of the Earth (Joël Sommeria, 2017)", he: "פוקו וסיבוב כדור הארץ (ז'ואל סומריה, 2017)" },
        publisher: "Comptes Rendus Physique",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Foucault/",
        label: { en: "Léon Foucault, a biography", he: "לאון פוקו, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["foucault-pendulum", "gyroscope", "coriolis-force", "speed-of-light", "eddy-current", "refractive-index", "telescope", "inertial-frame", "angular-momentum"],
  },

  "hermann-minkowski": {
    figures: [
      figure("hermann-minkowski/raum-und-zeit-opening.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The opening of Raum und Zeit, 1908", he: "פתיחת ההרצאה ״מרחב וזמן״, 1908" },
        caption: {
          en: "The first page of the Cologne lecture of 21 September 1908, as Teubner printed it in 1909. The opening paragraph ends: 'Henceforth space by itself and time by itself are doomed to fade away into mere shadows, and only a kind of union of the two will preserve an independent reality.' Minkowski died before the booklet appeared.",
          he: "העמוד הראשון של ההרצאה בקלן מ־21 בספטמבר 1908, כפי שהדפיסה אותה הוצאת טויבנר ב־1909. הפסקה הפותחת מסתיימת במילים: ״מעתה נגזר על המרחב לעצמו ועל הזמן לעצמו לשקוע לגמרי ולהיות צללים בלבד, ורק מעין איחוד של השניים ישמור על קיום עצמאי.״ מינקובסקי מת לפני שהחוברת יצאה לאור.",
        },
        alt: {
          en: "A printed German page beginning 'M. H.! Die Anschauungen über Raum und Zeit', followed by a section headed with the Roman numeral I.",
          he: "עמוד מודפס בגרמנית שנפתח במילים ״M. H.! Die Anschauungen über Raum und Zeit״, ואחריו פרק שבראשו הספרה הרומית I.",
        },
        term: "spacetime",
      }),
      figure("hermann-minkowski/raum-und-zeit-fig1.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "Fig. 1 of Raum und Zeit", he: "איור 1 בהרצאה ״מרחב וזמן״" },
        caption: {
          en: "On the left, the hyperbola c²t² − x² = 1 with its asymptotes, the light rays. A second observer's time axis t′ runs along OA′ and space axis x′ along OC′, tilted towards the asymptote. On the right, the world strips of two bodies, one at rest and one moving. Cut along the moving body's own space axis, its strip has width Q′Q′; cut along the first observer's axis x, it has the smaller width QQ. 'This', Minkowski wrote, 'is the meaning of Lorentz's hypothesis of the contraction of electrons in motion.'",
          he: "משמאל, ההיפרבולה c²t² − x² = 1 והאסימפטוטות שלה, קרני האור. ציר הזמן t′ של צופה שני עובר לאורך OA′ וציר המרחב x′ שלו לאורך OC′, שניהם נוטים לעבר האסימפטוטה. מימין, רצועות העולם של שני גופים, אחד במנוחה ואחד בתנועה. בחתך לאורך ציר המרחב של הגוף הנע עצמו רוחב הרצועה שלו הוא Q′Q′; בחתך לאורך הציר x של הצופה הראשון רוחבה QQ, קטן יותר. ״זו״, כתב מינקובסקי, ״משמעות ההשערה של לורנץ על התכווצות האלקטרונים בתנועה.״",
        },
        alt: {
          en: "A line drawing: on the left an upward-opening hyperbola above the point O, with dashed tilted axes labelled t′ and x′; on the right two narrow bands, one vertical and one slanted, crossing a horizontal axis.",
          he: "שרטוט קווי: משמאל היפרבולה הפתוחה כלפי מעלה מעל הנקודה O, עם צירים נטויים מקווקווים המסומנים t′ ו־x′; מימין שתי רצועות צרות, אחת אנכית ואחת נטויה, החוצות ציר אופקי.",
        },
        term: "length-contraction",
      }),
    ],
    formulas: [
      {
        tex: "x_1 = x,\\quad x_2 = y,\\quad x_3 = z,\\quad x_4 = it",
        text: {
          en: "The step that opens the 1907 paper on moving bodies: time becomes a fourth coordinate, written with i = √−1, so that x, y, z and t are treated alike as coordinates of one four-dimensional manifold. In these coordinates Minkowski studied the Lorentz transformations as transformations of the whole manifold.",
          he: "הצעד שפותח את המאמר מ־1907 על גופים בתנועה: הזמן נעשה קואורדינטה רביעית, הנכתבת עם i = √−1, כך ש־x,‏ y,‏ z ו־t נחשבים כולם לקואורדינטות של יריעה ארבע־ממדית אחת. בקואורדינטות האלה חקר מינקובסקי את טרנספורמציות לורנץ כטרנספורמציות של היריעה כולה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      },
      {
        tex: "F^{\\mu\\nu} = \\partial^{\\mu}A^{\\nu} - \\partial^{\\nu}A^{\\mu}",
        text: {
          en: "In modern notation. Minkowski gathered the three components of the electric field and the three of the magnetic field into one 'space-time vector of the second kind', with six components. Under a change of observer they mix into one another, which is why one observer's electric field can be another's magnetic field.",
          he: "בסימון מודרני. מינקובסקי אסף את שלושת הרכיבים של השדה החשמלי ואת שלושת הרכיבים של השדה המגנטי ל״וקטור מרחב־זמן מהסוג השני״ אחד, בעל שישה רכיבים. כשמחליפים צופה הם מתערבבים זה בזה, ולכן השדה החשמלי של צופה אחד יכול להיות השדה המגנטי של צופה אחר.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
      },
      {
        tex: "s^{2} = c^{2}t^{2} - x^{2} - y^{2} - z^{2}",
        text: {
          en: "The quantity all observers agree on. Distances in space and lapses of time each depend on who measures them, but this combination of the two does not. It plays the part in spacetime that distance plays in ordinary geometry.",
          he: "הגודל שכל הצופים מסכימים עליו. מרחקים במרחב ופרקי זמן תלויים כל אחד במי שמודד אותם, אבל הצירוף הזה של השניים אינו תלוי. במרחב־זמן הוא ממלא את התפקיד שממלא המרחק בגאומטריה הרגילה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
      },
      {
        tex: "c^{2}t^{2} - x^{2} = 1",
        text: {
          en: "The hyperbola of Fig. 1 in Raum und Zeit. Every observer moving uniformly through O crosses it after the same time on his own clock, so it marks equal units on the tilted axes of every moving observer. From it Minkowski read off the Lorentz contraction.",
          he: "ההיפרבולה של איור 1 בהרצאה ״מרחב וזמן״. כל צופה שנע במהירות קבועה דרך O חוצה אותה אחרי אותו זמן בדיוק לפי השעון שלו, ולכן היא מסמנת יחידות שוות על הצירים הנטויים של כל צופה נע. ממנה קרא מינקובסקי את התכווצות לורנץ.",
        },
        topic: { branchSlug: "relativity", topicSlug: "spacetime-diagrams" },
      },
      {
        tex: "c^{2}t^{2} - x^{2} - y^{2} - z^{2} = 0",
        text: {
          en: "The light cone of a world point O, Fig. 2 of the lecture. Its lower half, the 'fore-cone', holds the world points that send light to O; its upper half, the 'after-cone', those that receive light from O. Points outside the cone can neither affect O nor be affected by it.",
          he: "חרוט האור של נקודת עולם O, איור 2 בהרצאה. חציו התחתון, ״החרוט הקודם״, מכיל את נקודות העולם ששולחות אור אל O; חציו העליון, ״החרוט הבא״, את אלה שמקבלות אור מ־O. נקודות מחוץ לחרוט אינן יכולות להשפיע על O ואינן מושפעות ממנה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "light-cones-and-causality" },
      },
      {
        tex: "d\\tau = \\frac{1}{c}\\sqrt{c^{2}dt^{2} - dx^{2} - dy^{2} - dz^{2}}",
        text: {
          en: "The proper time of a particle, as Minkowski defined it in 1908: the time a clock carried along its world line would show. Added up along two different world lines between the same two events, it gives two different totals, the root of the twin paradox.",
          he: "הזמן העצמי של חלקיק, כפי שהגדיר אותו מינקובסקי ב־1908: הזמן ששעון הנישא לאורך קו העולם שלו היה מראה. כשסוכמים אותו לאורך שני קווי עולם שונים בין אותם שני אירועים, מתקבלים שני סכומים שונים, וזה שורש פרדוקס התאומים.",
        },
        topic: { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
      },
    ],
    table: {
      title: { en: "Minkowski's relativity, 1907–1909", he: "תורת היחסות של מינקובסקי, 1907–1909" },
      intro: {
        en: "Three talks and papers in fourteen months, and where each was printed. The first appeared only in 1915, after his death.",
        he: "שלוש הרצאות ומאמרים בתוך ארבעה־עשר חודשים, והיכן כל אחד נדפס. הראשון יצא לאור רק ב־1915, אחרי מותו.",
      },
      header: [
        { en: "Date", he: "תאריך" },
        { en: "Where", he: "היכן" },
        { en: "Title", he: "כותרת" },
        { en: "Printed", he: "נדפס" },
      ],
      rows: [
        [{ en: "5 November 1907", he: "5 בנובמבר 1907" }, { en: "Göttingen Mathematical Society", he: "החברה המתמטית של גטינגן" }, "Das Relativitätsprinzip", { en: "Annalen der Physik, 1915, pp. 927–938", he: "Annalen der Physik‏, 1915, עמ' 927–938" }],
        [{ en: "21 December 1907", he: "21 בדצמבר 1907" }, { en: "Göttingen Society of Sciences", he: "החברה המדעית של גטינגן" }, "Die Grundgleichungen für die elektromagnetischen Vorgänge in bewegten Körpern", { en: "Göttinger Nachrichten, 1908, pp. 53–111", he: "Göttinger Nachrichten‏, 1908, עמ' 53–111" }],
        [{ en: "21 September 1908", he: "21 בספטמבר 1908" }, { en: "80th Assembly of German Natural Scientists and Physicians, Cologne", he: "הכינוס ה־80 של חוקרי הטבע והרופאים הגרמנים, קלן" }, "Raum und Zeit", { en: "Teubner, Leipzig and Berlin, 1909", he: "טויבנר, לייפציג וברלין, 1909" }],
        [{ en: "12 January 1909", he: "12 בינואר 1909" }, { en: "Göttingen", he: "גטינגן" }, { en: "Minkowski dies, aged 44", he: "מינקובסקי מת, בן 44" }, "—"],
      ],
    },
    links: [
      {
        url: "https://de.wikisource.org/wiki/Raum_und_Zeit_(Minkowski)",
        label: { en: "Raum und Zeit (1909), the full text with the page scans and figures", he: "״מרחב וזמן״ (1909), הטקסט המלא עם סריקות העמודים והאיורים" },
        publisher: "Wikisource, from the copy in Carnegie Mellon University's Posner Library",
      },
      {
        url: "https://archive.org/details/nachrichten09klasgoog",
        label: { en: "Göttinger Nachrichten 1908, with Die Grundgleichungen (pp. 53–111), a scanned copy", he: "Göttinger Nachrichten‏ 1908, ובו המאמר Die Grundgleichungen (עמ' 53–111), עותק סרוק" },
        publisher: "University of Michigan, via Internet Archive",
      },
      {
        url: "https://de.wikisource.org/wiki/Das_Relativit%C3%A4tsprinzip_(Minkowski)",
        label: { en: "Das Relativitätsprinzip, the lecture of 5 November 1907, as printed in 1915", he: "Das Relativitätsprinzip, ההרצאה מ־5 בנובמבר 1907, כפי שנדפסה ב־1915" },
        publisher: "Wikisource",
      },
      {
        url: "https://archive.org/details/geometriederzahl00minkuoft",
        label: { en: "Geometrie der Zahlen (1910), a scanned copy", he: "Geometrie der Zahlen (1910), עותק סרוק" },
        publisher: "University of Toronto, via Internet Archive",
      },
      {
        url: "https://archive.org/details/diophantischeapp00minkuoft",
        label: { en: "Diophantische Approximationen (1907), a scanned copy", he: "Diophantische Approximationen (1907), עותק סרוק" },
        publisher: "University of Toronto, via Internet Archive",
      },
      {
        url: "https://archive.org/details/gesammelteabhand00minkuoft",
        label: { en: "Gesammelte Abhandlungen, edited by David Hilbert (1911), a scanned copy", he: "Gesammelte Abhandlungen, בעריכת דויד הילברט (1911), עותק סרוק" },
        publisher: "University of Toronto, via Internet Archive",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Minkowski/",
        label: { en: "Hermann Minkowski, a biography", he: "הרמן מינקובסקי, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://hls-dhs-dss.ch/articles/043125",
        label: { en: "Hermann Minkowski, in the Historical Dictionary of Switzerland", he: "הרמן מינקובסקי, בלקסיקון ההיסטורי של שווייץ" },
        publisher: "Historisches Lexikon der Schweiz",
      },
    ],
    terms: ["spacetime", "invariant-interval", "world-line", "light-cone", "proper-time", "four-vector", "electromagnetic-field-tensor", "lorentz-transformation", "length-contraction"],
  },
  "michael-faraday": {
    figures: [
      figure("michael-faraday/first-series-1832.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The first series, read 24 November 1831", he: "הסדרה הראשונה, הוקראה ב־24 בנובמבר 1831" },
        caption: {
          en: "The opening page of the first series of Faraday's Experimental Researches in Electricity, Philosophical Transactions for 1832, page 125. Its four sections announce the whole discovery: the induction of electric currents, the evolution of electricity from magnetism, a new electrical condition of matter, and Arago's magnetic phenomena. He numbered every paragraph, and kept the numbering running from series to series: the nineteenth, in 1845, begins at paragraph 2146.",
          he: "העמוד הפותח של הסדרה הראשונה של ״מחקרים ניסויים בחשמל״ של פאראדיי, Philosophical Transactions לשנת 1832, עמוד 125. ארבעת הסעיפים שלו מכריזים על הגילוי כולו: השראה של זרמים חשמליים, הפקת חשמל ממגנטיות, מצב חשמלי חדש של החומר, והתופעות המגנטיות של אראגו. הוא מספר כל פסקה, והמספור נמשך מסדרה לסדרה: התשע־עשרה, מ־1845, מתחילה בפסקה 2146.",
        },
        alt: {
          en: "A printed page headed 125, with the title Experimental Researches in Electricity by Michael Faraday, the line Read November 24, 1831, four italic section headings, and numbered paragraphs below.",
          he: "עמוד מודפס שבראשו המספר 125, עם הכותרת Experimental Researches in Electricity מאת Michael Faraday, השורה Read November 24, 1831, ארבע כותרות סעיפים באותיות נטויות, ומתחתן פסקאות ממוספרות.",
        },
        term: "electromagnetic-induction",
      }),
      figure("michael-faraday/laboratory-moore.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Faraday in his laboratory", he: "פאראדיי במעבדה שלו" },
        caption: {
          en: "One of the watercolours Harriet Jane Moore, a friend of Faraday's, painted of the Royal Institution's basement laboratories in the 1850s. The magnetic laboratory in the same basement, where he found the turning of polarized light and diamagnetism in 1845, is now the heart of the Faraday Museum, set out as her painting of it shows.",
          he: "אחד מציורי צבעי המים שציירה הרייט ג׳יין מור, ידידה של פאראדיי, של מעבדות המרתף במכון המלכותי בשנות ה־50 של המאה ה־19. המעבדה המגנטית באותו מרתף, שבה גילה ב־1845 את סיבוב האור המקוטב ואת הדיאמגנטיות, היא היום לב מוזיאון פאראדיי, מסודרת כפי שהיא נראית בציור שלה.",
        },
        alt: {
          en: "A watercolour of a long vaulted cellar lined with shelves of glass bottles; a man in an apron works at a brick bench on the left, with tables of apparatus and a doorway at the back.",
          he: "ציור בצבעי מים של מרתף ארוך ומקומר שלאורך קירותיו מדפים של בקבוקי זכוכית; משמאל איש בסינר עובד ליד שולחן לבנים, ובחדר שולחנות עם מכשירים ופתח דלת בקצה.",
        },
      }),
      figure("michael-faraday/induction-ring.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The induction ring", he: "טבעת ההשראה" },
        caption: {
          en: "The ring with which Faraday found induction on 29 August 1831, photographed for the Institution of Electrical Engineers in 1922. It is welded soft iron, six inches across, with copper wire wound on opposite sides and insulated with cotton; the Royal Institution reckons the winding took about ten working days. A current switched on or off in one coil sent a brief current through the other: it is the first transformer. The ring is on show in the Faraday Museum.",
          he: "הטבעת שבה גילה פאראדיי את ההשראה ב־29 באוגוסט 1831, בצילום שנעשה עבור מכון מהנדסי החשמל ב־1922. היא עשויה ברזל רך מרותך, בקוטר שישה אינץ׳, ועליה תיל נחושת מלופף בשני צדדים מנוגדים ומבודד בכותנה; לפי המכון המלכותי הליפוף ארך כעשרה ימי עבודה. זרם שהודלק או כובה בסליל אחד שלח זרם קצר בסליל השני: זהו השנאי הראשון. הטבעת מוצגת במוזיאון פאראדיי.",
        },
        alt: {
          en: "An old black-and-white photograph of a thick ring wrapped all round in frayed cloth and wire, standing upright on a small wooden block.",
          he: "צילום ישן בשחור־לבן של טבעת עבה העטופה כולה בבד ובתיל מרופטים, עומדת זקופה על בסיס עץ קטן.",
        },
        term: "transformer",
      }),
    ],
    formulas: [
      {
        tex: "\\mathcal{E} = -\\frac{d\\Phi_B}{dt}",
        text: {
          en: "The law of induction. The voltage driven round a circuit equals the rate at which the magnetic flux Φ through it changes; the minus sign says the induced current opposes the change. Faraday never wrote it as an equation. He stated it in words and pictures, as a current arising whenever a wire cuts lines of magnetic force, or the lines through a circuit change. In his ring the flux changed only when he made or broke the battery circuit, which is why the galvanometer needle jumped and then settled back.",
          he: "חוק ההשראה. המתח המונע מסביב למעגל שווה לקצב שבו משתנה השטף המגנטי Φ דרכו; סימן המינוס אומר שהזרם המושרה מתנגד לשינוי. פאראדיי מעולם לא כתב אותו כמשוואה. הוא ניסח אותו במילים ובציורים: זרם נוצר בכל פעם שתיל חותך קווי כוח מגנטיים, או שהקווים העוברים דרך מעגל משתנים. בטבעת שלו השטף השתנה רק כשחיבר או ניתק את מעגל הסוללה, ולכן מחט הגלוונומטר קפצה ואז חזרה למקומה.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
      },
      {
        tex: "\\mathcal{E} = \\tfrac{1}{2} B \\omega R^2",
        text: {
          en: "The copper disc. A disc of radius R turning at angular speed ω in a field B across it gives a steady voltage between axle and rim, because every radius cuts field lines all the time. Faraday's disc was twelve inches across, so R was about 0.15 m. With a field of 0.1 tesla and the disc turning twice a second (an illustrative figure, not his), the formula gives about 15 millivolts: tiny, but continuous, which no earlier induction experiment had given.",
          he: "דסקת הנחושת. דסקה ברדיוס R שמסתובבת במהירות זוויתית ω בשדה B החוצה אותה נותנת מתח קבוע בין הציר לשפה, כי כל רדיוס חותך קווי שדה כל הזמן. הדסקה של פאראדיי הייתה בקוטר שנים־עשר אינץ׳, כלומר R של כ־0.15 מטר. בשדה של 0.1 טסלה ובשני סיבובים בשנייה (מספר להמחשה, לא שלו) הנוסחה נותנת כ־15 מיליוולט: מעט מאוד, אבל רציף, דבר שאף ניסוי השראה קודם לא נתן.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
      },
      {
        tex: "m = \\frac{Q}{F}\\,\\frac{M}{z}",
        text: {
          en: "The laws of electrolysis in one line. The mass m set free at an electrode is proportional to the charge Q that has passed, and for different substances to their molar mass M divided by the charge number z of the ion, the quantity Faraday called the electro-chemical equivalent. F, the Faraday constant, is the charge of one mole of electrons, 96,485 coulombs (modern value). In 1834 he put the size of it in his own terms: decomposing a single grain of water took a current strong enough to keep a thin platinum wire red hot for three and three quarter minutes.",
          he: "חוקי האלקטרוליזה בשורה אחת. המסה m המשתחררת באלקטרודה יחסית למטען Q שעבר, ובין חומרים שונים יחסית למסה המולרית M חלקי מספר המטען z של היון, הגודל שפאראדיי קרא לו השקול האלקטרו־כימי. F, קבוע פאראדיי, הוא המטען של מול אחד של אלקטרונים, 96,485 קולון (הערך של היום). ב־1834 תיאר את גודל העניין במונחים שלו: פירוק גרעין אחד (grain) של מים דרש זרם חזק מספיק כדי להחזיק תיל פלטינה דק לוהט באדום במשך שלוש דקות ושלושה רבעים.",
        },
      },
      {
        tex: "\\theta = \\mathcal{V}\\,B\\,d",
        text: {
          en: "The Faraday effect. Polarized light travelling a distance d through a transparent material along a magnetic field B has its plane of polarization turned through an angle θ proportional to both; 𝒱 is a constant of the material. Faraday saw it on 13 September 1845 in a block of his heavy lead borosilicate glass about half an inch thick, between the poles of an electromagnet. It was the first sign that light and magnetism are connected, two decades before Maxwell showed light to be an electromagnetic wave.",
          he: "אפקט פאראדיי. אור מקוטב שעובר מרחק d בחומר שקוף לאורך שדה מגנטי B, מישור הקיטוב שלו מסתובב בזווית θ היחסית לשניהם; 𝒱 הוא קבוע של החומר. פאראדיי ראה זאת ב־13 בספטמבר 1845 בגוש מזכוכית העופרת והבורוסיליקט הכבדה שלו, בעובי של כחצי אינץ׳, בין קוטבי אלקטרומגנט. זה היה הסימן הראשון לקשר בין האור למגנטיות, שני עשורים לפני שמקסוול הראה שהאור הוא גל אלקטרומגנטי.",
        },
      },
    ],
    table: {
      title: { en: "Faraday's electro-chemical equivalents, 1834", he: "השקולים האלקטרו־כימיים של פאראדיי, 1834" },
      intro: {
        en: "In the seventh series (paragraph 824) he listed the proportions in which six ions are set free by the same quantity of electricity, with hydrogen as 1, calling them ‘electro-chemical equivalents nearly’. The modern column is the molar mass divided by the ion's charge: the grams released by 96,485 coulombs.",
        he: "בסדרה השביעית (פסקה 824) מנה את היחסים שבהם משתחררים שישה יונים באותה כמות חשמל, כשהמימן הוא 1, וכינה אותם ״בקירוב השקולים האלקטרו־כימיים״. העמודה של היום היא המסה המולרית חלקי מטען היון: הגרמים שמשתחררים ב־96,485 קולון.",
      },
      header: [
        { en: "Substance", he: "חומר" },
        { en: "Faraday, 1834", he: "פאראדיי, 1834" },
        { en: "Modern value", he: "הערך של היום" },
      ],
      rows: [
        [{ en: "Hydrogen", he: "מימן" }, "1", "1.008"],
        [{ en: "Oxygen", he: "חמצן" }, "8", "8.00"],
        [{ en: "Chlorine", he: "כלור" }, "36", "35.45"],
        [{ en: "Iodine", he: "יוד" }, "125", "126.90"],
        [{ en: "Lead", he: "עופרת" }, "104", "103.6"],
        [{ en: "Tin", he: "בדיל" }, "58", "59.4"],
      ],
    },
    links: [
      {
        url: "https://rigb.org/node/143",
        label: { en: "Faraday's induction ring, August 1831", he: "טבעת ההשראה של פאראדיי, אוגוסט 1831" },
        publisher: "Royal Institution collection",
      },
      {
        url: "https://www.rigb.org/explore-science/explore/collection/michael-faradays-magnetic-laboratory",
        label: { en: "Michael Faraday's magnetic laboratory", he: "המעבדה המגנטית של מייקל פאראדיי" },
        publisher: "Royal Institution collection",
      },
      {
        url: "https://archive.org/details/per_the-quarterly-journal-of-science_the-quarterly-journal-of-science_1821-10_12",
        label: { en: "On some new electro-magnetical motions, Quarterly Journal of Science, October 1821", he: "על כמה תנועות אלקטרו־מגנטיות חדשות, Quarterly Journal of Science‏, אוקטובר 1821" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/jstor-107956",
        label: { en: "Experimental Researches in Electricity, first series, Philosophical Transactions 1832", he: "מחקרים ניסויים בחשמל, הסדרה הראשונה, Philosophical Transactions‏ 1832" },
        publisher: "Royal Society, via JSTOR Early Journal Content and Internet Archive",
      },
      {
        url: "https://archive.org/details/jstor-108055",
        label: { en: "Seventh series: electrodes, ions and definite electrolytic action, 1834", he: "הסדרה השביעית: אלקטרודות, יונים ופעולה אלקטרוליטית מוגדרת, 1834" },
        publisher: "Royal Society, via JSTOR Early Journal Content and Internet Archive",
      },
      {
        url: "https://archive.org/details/jstor-108185",
        label: { en: "Eleventh series: induction and the twelve-foot cube, 1838", he: "הסדרה האחת־עשרה: השראה והקובייה בת שתים־עשרה הרגל, 1838" },
        publisher: "Royal Society, via JSTOR Early Journal Content and Internet Archive",
      },
      {
        url: "https://archive.org/details/jstor-108303",
        label: { en: "Nineteenth series: the magnetization of light, 1846", he: "הסדרה התשע־עשרה: מיגנוט האור, 1846" },
        publisher: "Royal Society, via JSTOR Early Journal Content and Internet Archive",
      },
      {
        url: "https://www.rigb.org/node/2696",
        label: { en: "Michael Faraday (1791–1867): posts, discoveries and papers", he: "מייקל פאראדיי (1791–1867): תפקידים, תגליות וכתבים" },
        publisher: "Royal Institution",
      },
      {
        url: "https://www.theiet.org/membership/library-archives/the-iet-archives/biographies/michael-faraday/",
        label: { en: "Michael Faraday, a biography", he: "מייקל פאראדיי, ביוגרפיה" },
        publisher: "IET Archives",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Faraday/",
        label: { en: "Michael Faraday, a biography", he: "מייקל פאראדיי, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["electromagnetic-induction", "faradays-law-term", "field-line", "transformer", "faraday-cage", "diamagnetism", "emf", "flux-linkage", "light-polarization"],
  },

  "stephen-hawking": {
    figures: [
      figure("stephen-hawking/memorial-stone.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "His memorial stone in Westminster Abbey", he: "אבן הזיכרון שלו במנזר וסטמינסטר" },
        caption: {
          en: "Hawking's ashes were interred in the nave of Westminster Abbey on 15 June 2018, near the graves of Isaac Newton and Charles Darwin. The stone of Caithness slate was designed and made by John Maine, with letters cut by Gillian Forbes. Its words, Here lies what was mortal of Stephen Hawking, put into English a Latin phrase on Newton's gravestone. Beside the rings around a dark ellipse is carved his formula for the temperature of a black hole.",
          he: "האפר של הוקינג נטמן באולם המרכזי של מנזר וסטמינסטר ב־15 ביוני 2018, סמוך לקבריהם של אייזק ניוטון וצ׳ארלס דרווין. את האבן, מצפחה מקייתנס, עיצב ויצר ג׳ון מיין, ואת האותיות חרטה ג׳יליאן פורבס. הכתובת, ״כאן נח מה שהיה בן־תמותה בסטיבן הוקינג״, היא תרגום לאנגלית של משפט לטיני שעל מצבת ניוטון. לצד הטבעות שסביב אליפסה כהה חרוטה הנוסחה שלו לטמפרטורה של חור שחור.",
        },
        alt: {
          en: "A square dark slate stone set in a pale stone floor, carved with concentric rings around a dark ellipse, the words Here lies what was mortal of Stephen Hawking 1942–2018, and a short formula on the left.",
          he: "אבן צפחה כהה ומרובעת, משובצת ברצפת אבן בהירה, ועליה חרוטות טבעות סביב אליפסה כהה, המילים Here lies what was mortal of Stephen Hawking 1942–2018 ונוסחה קצרה בצד שמאל.",
        },
        term: "hawking-radiation",
      }),
      figure("stephen-hawking/no-boundary-diagram.avif", {
        beside: "biography",
        at: 5,
        title: { en: "A beginning with a point, and one without", he: "התחלה בנקודה, והתחלה בלעדיה" },
        caption: {
          en: "Left: run the expansion of the universe backwards in classical general relativity and it shrinks to a point, the singularity that Hawking and Penrose proved cannot be avoided. Right: the no-boundary proposal of Hartle and Hawking (1983), in which the point is rounded off. Near the beginning time behaves like a direction of space, so the universe is finite in the past but has no edge where the laws stop.",
          he: "משמאל: אם מריצים לאחור את התפשטות היקום בתורת היחסות הכללית הקלאסית, הוא מתכווץ לנקודה, הסינגולריות שהוקינג ופנרוז הוכיחו שאי אפשר להימנע ממנה. מימין: הצעת ״ללא גבול״ של הארטל והוקינג (1983), שבה הנקודה מעוגלת. סמוך להתחלה הזמן מתנהג כמו כיוון במרחב, ולכן היקום סופי בעברו אבל אין לו קצה שבו החוקים מפסיקים לפעול.",
        },
        alt: {
          en: "Two funnel diagrams of an expanding universe with galaxies on stacked discs: on the left the funnel ends in a sharp point labelled Big Bang Singularity, on the right it ends in a smooth rounded bowl labelled Hartle–Hawking State.",
          he: "שני תרשימי משפך של יקום מתפשט, ובהם גלקסיות על דסקיות זו מעל זו: משמאל המשפך מסתיים בחוד חד שכתוב לידו Big Bang Singularity, ומימין בקערה מעוגלת וחלקה שכתוב לידה Hartle–Hawking State.",
        },
        term: "singularity",
      }),
      figure("stephen-hawking/speech-synthesiser.avif", {
        beside: "biography",
        at: 6,
        title: { en: "His computer and speech synthesiser case, 1999", he: "מארז המחשב ומסנתז הדיבור שלו, 1999" },
        caption: {
          en: "The case that held the computer and speech synthesiser on his wheelchair, with a California number plate reading STEPHEN, now in the Science Museum in London. After the tracheotomy of 1985 he could no longer speak, and from then on he talked through a synthesiser; its voice became known all over the world as his own.",
          he: "המארז שהכיל את המחשב ואת מסנתז הדיבור שעל כיסא הגלגלים שלו, ועליו לוחית רישוי מקליפורניה שכתוב בה STEPHEN, כיום במוזיאון המדע בלונדון. אחרי ניתוח פתיחת קנה הנשימה ב־1985 הוא לא יכול היה עוד לדבר, ומאז דיבר דרך מסנתז; הקול שלו נעשה מוכר בכל העולם כקולו של הוקינג.",
        },
        alt: {
          en: "An upright rectangular case with a red front and aluminium edges, a carrying handle on top, a round speaker grille at the side and a blue licence plate reading California STEPHEN.",
          he: "מארז מלבני זקוף עם חזית אדומה ושוליים מאלומיניום, ידית נשיאה למעלה, רשת רמקול עגולה בצד ולוחית כחולה שכתוב בה California STEPHEN.",
        },
      }),
    ],
    formulas: [
      {
        tex: "T = \\frac{\\hbar c^{3}}{8\\pi G M k_B}",
        text: {
          en: "The temperature of a black hole of mass M, found in 1974 and carved on his memorial stone. The heavier the hole, the colder it is: one with the mass of the Sun is less than a ten-millionth of a degree above absolute zero. As it radiates it loses mass, grows hotter and radiates faster, so in the end it evaporates. The formula holds the constants of quantum theory (ħ), relativity (c), gravity (G) and heat (k_B) together.",
          he: "הטמפרטורה של חור שחור שמסתו M, שהתגלתה ב־1974 וחרוטה על אבן הזיכרון שלו. ככל שהחור כבד יותר, הוא קר יותר: חור במסת השמש חם פחות מעשרה־מיליונית המעלה מעל האפס המוחלט. כשהוא קורן הוא מאבד מסה, מתחמם וקורן מהר יותר, ולכן בסוף הוא מתאדה. בנוסחה נפגשים הקבועים של תורת הקוונטים (ħ), של היחסות (c), של הכבידה (G) ושל החום (k_B).",
        },
        topic: { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      },
      {
        tex: "S = \\frac{k_B c^{3} A}{4 G \\hbar}",
        text: {
          en: "The entropy of a black hole is a quarter of its horizon area A, in units of the Planck area. Jacob Bekenstein had proposed in 1972 that the entropy is proportional to the area; Hawking's radiation fixed the factor. Unlike the entropy of ordinary things, it grows with the area, not the volume. At his request this formula is on his second memorial stone, at Gonville and Caius College.",
          he: "האנטרופיה של חור שחור היא רבע משטח האופק A שלו, ביחידות של שטח פלאנק. יעקב בקנשטיין הציע ב־1972 שהאנטרופיה פרופורציונלית לשטח; הקרינה של הוקינג קבעה את המקדם. בשונה מהאנטרופיה של דברים רגילים, היא גדלה עם השטח ולא עם הנפח. לבקשתו, הנוסחה הזאת מופיעה על אבן הזיכרון השנייה שלו, בקולג׳ גונוויל וקיז.",
        },
        topic: { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      },
      {
        tex: "A_3 \\ge A_1 + A_2",
        text: {
          en: "The area theorem of 1971: when two black holes with horizon areas A₁ and A₂ merge, the area of the new horizon is at least their sum, and in general the total area of horizons never decreases. It caps the energy a merger can radiate: for two equal holes of mass m, at most (2 − √2)mc², about 29 per cent of their mass. When LIGO announced in 2016 that it had detected two black holes merging, the observations agreed with the bound.",
          he: "משפט השטח מ־1971: כששני חורים שחורים ששטחי האופק שלהם A₁ ו־A₂ מתמזגים, שטח האופק החדש גדול לפחות כמו סכומם, ובאופן כללי השטח הכולל של האופקים אף פעם לא קטן. המשפט מגביל את האנרגיה שמיזוג יכול לפלוט: עבור שני חורים שווים שמסת כל אחד m, לכל היותר ‎(2 − √2)mc²‎, כ־29 אחוז מהמסה שלהם. כש־LIGO הודיע ב־2016 שגילה שני חורים שחורים מתמזגים, התצפיות התיישבו עם החסם.",
        },
        topic: { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      },
      {
        tex: "dM = \\frac{\\kappa}{8\\pi}\\,dA + \\Omega\\,dJ + \\Phi\\,dQ",
        text: {
          en: "The first law of black-hole mechanics, from Bardeen, Carter and Hawking in 1973, in units where G = c = 1: a change in the mass M of a black hole is shared between its area A, its angular momentum J and its charge Q. The surface gravity κ plays the part of temperature and the area the part of entropy. In 1973 they took this as an analogy only; the radiation discovered a few months later made it the real first law of thermodynamics, with T = ħκ/2πck_B.",
          he: "החוק הראשון של מכניקת החורים השחורים, של ברדין, קרטר והוקינג מ־1973, ביחידות שבהן G = c = 1: שינוי במסה M של חור שחור מתחלק בין השטח A שלו, התנע הזוויתי J והמטען Q. כבידת השטח κ ממלאת את תפקיד הטמפרטורה, והשטח את תפקיד האנטרופיה. ב־1973 הם ראו בזה אנלוגיה בלבד; הקרינה שהתגלתה כעבור חודשים אחדים הפכה אותו לחוק הראשון של התרמודינמיקה ממש, עם ‎T = ħκ/2πck_B‎.",
        },
        topic: { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      },
    ],
    table: {
      title: { en: "How hot is a black hole?", he: "כמה חם חור שחור?" },
      intro: {
        en: "Temperatures from Hawking's formula with modern values of the constants, for black holes with the masses of familiar bodies. A hole of about 10¹² kg (10¹⁵ g) lives about as long as the universe has existed, so primordial holes of that mass would be finishing their evaporation now; one with the Sun's mass would last about 10⁶⁷ years.",
        he: "טמפרטורות לפי הנוסחה של הוקינג, עם הערכים המודרניים של הקבועים, לחורים שחורים שמסתם כמסת גופים מוכרים. חור של כ־10¹² ק״ג (10¹⁵ גרם) חי בערך כמשך קיומו של היקום, ולכן חורים קדמוניים במסה כזאת אמורים לסיים להתאדות בימינו; חור במסת השמש יחזיק מעמד כ־10⁶⁷ שנה.",
      },
      header: [
        { en: "A black hole with the mass of", he: "חור שחור במסה של" },
        { en: "Mass (kg)", he: "מסה (ק״ג)" },
        { en: "Temperature (K)", he: "טמפרטורה (K)" },
      ],
      rows: [
        [{ en: "The Sun", he: "השמש" }, "2.0 × 10³⁰", "6 × 10⁻⁸"],
        [{ en: "The Earth", he: "כדור הארץ" }, "6.0 × 10²⁴", "0.02"],
        [{ en: "The Moon", he: "הירח" }, "7.3 × 10²²", "1.7"],
        [{ en: "A primordial hole ending now", he: "חור קדמוני שמסיים להתאדות עכשיו" }, "≈ 10¹²", "≈ 10¹¹"],
      ],
    },
    links: [
      {
        url: "https://arxiv.org/abs/2002.03185",
        label: { en: "Stephen William Hawking, the biographical memoir of the Royal Society (2019), by eight of his colleagues", he: "סטיבן ויליאם הוקינג, הביוגרפיה של החברה המלכותית (2019), מאת שמונה מעמיתיו" },
        publisher: "Biographical Memoirs of Fellows of the Royal Society, via arXiv",
      },
      {
        url: "https://doi.org/10.1038/248030a0",
        label: { en: "Black hole explosions?, the announcement of black-hole radiation, Nature 248 (1974)", he: "״התפוצצויות של חורים שחורים?״, ההודעה על קרינת החורים השחורים, Nature כרך 248 (1974)" },
        publisher: "Nature",
      },
      {
        url: "https://doi.org/10.1007/BF02345020",
        label: { en: "Particle creation by black holes, the full calculation, Communications in Mathematical Physics 43 (1975)", he: "״יצירת חלקיקים על ידי חורים שחורים״, החישוב המלא, Communications in Mathematical Physics כרך 43 (1975)" },
        publisher: "Springer",
      },
      {
        url: "https://www.cam.ac.uk/stories/hawking-archive",
        label: { en: "His archive of some 10,000 pages, kept at Cambridge University Library", he: "הארכיון שלו, כ־10,000 עמודים, השמור בספריית אוניברסיטת קיימברידג׳" },
        publisher: "University of Cambridge",
      },
      {
        url: "https://blog.sciencemuseumgroup.org.uk/hawkings-office-acquired-for-the-nation",
        label: { en: "His office, wheelchairs, communication systems and bets, acquired for the Science Museum Group Collection", he: "המשרד שלו, כיסאות הגלגלים, מערכות התקשורת וההתערבויות, שנרכשו לאוסף קבוצת מוזיאון המדע" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://www.westminster-abbey.org/abbey-commemorations/commemorations/stephen-hawking",
        label: { en: "His memorial stone and the interment of 15 June 2018", he: "אבן הזיכרון שלו וטקס הטמנת האפר ב־15 ביוני 2018" },
        publisher: "Westminster Abbey",
      },
    ],
    terms: ["hawking-radiation", "bekenstein-hawking-entropy", "singularity", "trapped-surface", "event-horizon", "surface-gravity", "no-hair-theorem", "cosmic-censorship", "unitarity"],
  },

  "james-clerk-maxwell": {
    figures: [
      figure("james-clerk-maxwell/colour-box.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The colour box, 1860", he: "קופסת הצבעים, 1860" },
        caption: {
          en: "Maxwell's plate of his colour box from “On the Theory of Compound Colours” in the Philosophical Transactions for 1860. Fig. 1 is the plan of the long box, bent at a right angle; fig. 2 is the frame at its end with three movable slits X, Y and Z; fig. 3 shows prisms, a mirror and a lens. With it chosen parts of the spectrum were mixed in measured amounts and matched against white, which gave him equations between colours.",
          he: "הלוח של מקסוול שמראה את קופסת הצבעים שלו, מתוך ״על התאוריה של צבעים מורכבים״ ב־Philosophical Transactions לשנת 1860. איור 1 הוא תוכנית הקופסה הארוכה, המכופפת בזווית ישרה; איור 2 הוא המסגרת שבקצה, ובה שלושה סדקים ניידים X,‏ Y ו־Z; איור 3 מראה מנסרות, מראה ועדשה. בעזרתה ערבב קטעים נבחרים של הספקטרום בשיעורים מדודים והשווה אותם ללבן, וכך קיבל משוואות בין צבעים.",
        },
        alt: {
          en: "A line engraving: a long narrow box drawn in plan and bent at a right angle, a rectangular frame with three slits marked X, Y and Z, and a small sketch of two prisms, a mirror and a lens.",
          he: "תחריט קווי: קופסה ארוכה וצרה בתוכנית, מכופפת בזווית ישרה, מסגרת מלבנית ובה שלושה סדקים המסומנים X,‏ Y ו־Z, ושרטוט קטן של שתי מנסרות, מראה ועדשה.",
        },
      }),
      figure("james-clerk-maxwell/tartan-ribbon.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The tartan ribbon, 1861", he: "הסרט המשובץ, 1861" },
        caption: {
          en: "The image shown at Maxwell's Royal Institution lecture of 1861. Thomas Sutton photographed a tartan ribbon three times, through red, green and blue filters; the three positives, projected together through the same filters, combined into one picture in colour. In 1861 the picture existed only on the screen; the first print on paper was made from Sutton's positives in the 1930s by D. A. Spencer.",
          he: "התמונה שהוצגה בהרצאה של מקסוול במכון המלכותי ב־1861. תומאס סאטון צילם סרט משובץ שלוש פעמים, דרך מסננים אדום, ירוק וכחול; שלוש השקופיות, שהוקרנו יחד דרך אותם מסננים, התחברו לתמונה צבעונית אחת. ב־1861 התמונה התקיימה רק על המסך; את ההדפס הראשון על נייר עשה ד. א. ספנסר מהשקופיות של סאטון בשנות השלושים של המאה העשרים.",
        },
        alt: {
          en: "A soft colour photograph of a ribbon tied in a bow with two long tails, banded in purple, yellow and blue, on a dull green background.",
          he: "תצלום צבעוני רך של סרט קשור בפפיון עם שני זנבות ארוכים, בפסים סגולים, צהובים וכחולים, על רקע ירוק עמום.",
        },
      }),
      figure("james-clerk-maxwell/molecular-vortices.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Vortices and idle wheels, 1861", he: "מערבולות וגלגלי ביניים, 1861" },
        caption: {
          en: "Plate V, fig. 2 of “On Physical Lines of Force”. The hexagons are vortices spinning about the magnetic lines of force, marked + or − by their sense of rotation; the small circles between them are particles that turn like idle wheels and stand for electricity. A current runs from A to B; as it starts, the row of vortices gh is set turning, and the particles between gh and kl roll the other way and form the induced current.",
          he: "לוח V, איור 2 מתוך ״על קווי כוח פיזיקליים״. המשושים הם מערבולות המסתובבות סביב קווי הכוח המגנטיים, ומסומנות + או − לפי כיוון הסיבוב; העיגולים הקטנים ביניהן הם חלקיקים שמסתובבים כמו גלגלי ביניים ומייצגים את החשמל. זרם עובר מ־A ל־B; כשהוא מתחיל, שורת המערבולות gh מתחילה להסתובב, והחלקיקים שבין gh ל־kl מתגלגלים לכיוון ההפוך ויוצרים את הזרם המושרה.",
        },
        alt: {
          en: "A line engraving of a honeycomb of hexagons marked plus or minus, with rows of small circles along their edges and an arrow from A to B across the middle.",
          he: "תחריט קווי של חלת דבש של משושים המסומנים בפלוס או במינוס, עם שורות של עיגולים קטנים לאורך צלעותיהם וחץ מ־A ל־B לרוחב האמצע.",
        },
        term: "displacement-current",
      }),
      figure("james-clerk-maxwell/treatise-title-page.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "A Treatise on Electricity and Magnetism, 1873", he: "״חיבור על חשמל ומגנטיות״, 1873" },
        caption: {
          en: "The title page of the first volume, published in the Clarendon Press Series at Oxford in 1873. The two volumes set out the whole theory, much of it written at Glenlair after Maxwell left London; it was in this book that Oliver Heaviside learned the theory he later recast as four equations.",
          he: "שער הכרך הראשון, שיצא בסדרת הוצאת קלרנדון באוקספורד ב־1873. שני הכרכים מציגים את התאוריה כולה, שרובה נכתבה בגלנלייר אחרי שמקסוול עזב את לונדון; מתוך הספר הזה למד אוליבר הביסייד את התאוריה שאותה ניסח אחר כך מחדש כארבע משוואות.",
        },
        alt: {
          en: "A printed title page: Clarendon Press Series, A Treatise on Electricity and Magnetism, by James Clerk Maxwell, M.A., Vol. I, Oxford, at the Clarendon Press, 1873, with a handwritten shelf mark and a library stamp.",
          he: "שער מודפס: Clarendon Press Series, A Treatise on Electricity and Magnetism, מאת James Clerk Maxwell, M.A., כרך I, אוקספורד, Clarendon Press, ‏1873, עם סימן מדף בכתב יד וחותמת של ספרייה.",
        },
        term: "maxwell-equations-term",
      }),
    ],
    formulas: [
      {
        tex: "\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}",
        text: {
          en: "Ampère's law with Maxwell's addition, in modern vector notation. The last term, the displacement current, says that a changing electric field makes a magnetic field just as a current in a wire does. It keeps the equations consistent where charge piles up, as on the plates of a condenser, and it is what lets the field carry waves through empty space.",
          he: "חוק אמפר עם התוספת של מקסוול, בכתיב וקטורי מודרני. האיבר האחרון, זרם ההעתקה, אומר ששדה חשמלי משתנה יוצר שדה מגנטי בדיוק כמו זרם בתיל. הוא שומר על עקביות המשוואות במקום שבו מטען מצטבר, כמו על לוחות של קבל, והוא מה שמאפשר לשדה לשאת גלים דרך מרחב ריק.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "displacement-current" },
      },
      {
        tex: "c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}",
        text: {
          en: "Combining the field equations gives a wave equation whose speed depends only on two constants measured with coils and condensers, with no light involved. In Maxwell's units this speed was the ratio of the electromagnetic to the electrostatic unit of charge, which Weber and Kohlrausch had measured as 310,740,000 metres per second; it came out so near the speed of light that he concluded light is an electromagnetic wave.",
          he: "צירוף משוואות השדה נותן משוואת גלים שמהירותה תלויה רק בשני קבועים הנמדדים בסלילים ובקבלים, בלי שום אור. ביחידות של מקסוול המהירות הזאת הייתה היחס בין היחידה האלקטרומגנטית ליחידה האלקטרוסטטית של מטען, שוובר וקולראוש מדדו כ־310,740,000 מטר בשנייה; היא יצאה קרובה כל כך למהירות האור, שמקסוול הסיק שהאור הוא גל אלקטרומגנטי.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "deriving-the-em-wave-equation" },
      },
      {
        tex: "n^{2} = \\varepsilon_r\\,\\mu_r",
        text: {
          en: "A prediction in the abstract of the 1865 paper: in a transparent body the square of the refractive index should equal the product of the specific dielectric capacity and the specific magnetic capacity. It tied an optical number to two electrical ones, and was one of the first tests the new theory faced.",
          he: "תחזית מתוך תקציר המאמר של 1865: בגוף שקוף ריבוע מקדם השבירה צריך להיות שווה למכפלת הקיבול הדיאלקטרי הסגולי והקיבול המגנטי הסגולי. היא קשרה מספר אופטי לשני מספרים חשמליים, והייתה אחד המבחנים הראשונים שהתאוריה החדשה עמדה בפניהם.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "index-of-refraction" },
      },
      {
        tex: "f(v) = 4\\pi v^{2} \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} e^{-m v^{2}/2 k_B T}",
        text: {
          en: "The distribution of molecular speeds in a gas at temperature T, written in modern form. Maxwell reached it in his 1860 “Illustrations of the Dynamical Theory of Gases” by treating the molecules as colliding elastic spheres; few molecules are very slow or very fast, and the peak moves to higher speeds as the gas warms.",
          he: "התפלגות המהירויות של המולקולות בגז בטמפרטורה T, בכתיב מודרני. מקסוול הגיע אליה ב״המחשות לתאוריה הדינמית של הגזים״ מ־1860, כשהתייחס למולקולות ככדורים אלסטיים מתנגשים; מעט מולקולות איטיות מאוד או מהירות מאוד, והשיא זז למהירויות גבוהות יותר כשהגז מתחמם.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
      },
    ],
    table: {
      title: { en: "Electricity against light, 1865", he: "חשמל מול אור, 1865" },
      intro: {
        en: "The speeds Maxwell set side by side in section 96 of “A Dynamical Theory of the Electromagnetic Field”, in metres per second. The first comes from electrical measurements alone; the others are measurements of light. The last row is the modern value, exact by definition.",
        he: "המהירויות שמקסוול העמיד זו לצד זו בסעיף 96 של ״תאוריה דינמית של השדה האלקטרומגנטי״, במטרים לשנייה. הראשונה באה ממדידות חשמליות בלבד; האחרות הן מדידות של אור. השורה האחרונה היא הערך המודרני, מדויק לפי הגדרה.",
      },
      header: [
        { en: "Measured by", he: "נמדד בידי" },
        { en: "Method", he: "שיטה" },
        { en: "m/s", he: "מ׳/ש׳" },
      ],
      rows: [
        [{ en: "Weber and Kohlrausch", he: "ובר וקולראוש" }, { en: "Ratio of electromagnetic to electrostatic unit of charge: a condenser charged, then discharged through a galvanometer", he: "היחס בין היחידה האלקטרומגנטית לאלקטרוסטטית של מטען: קבל שנטען ונפרק דרך גלוונומטר" }, "310,740,000"],
        [{ en: "Fizeau", he: "פיזו" }, { en: "Light in air", he: "אור באוויר" }, "314,858,000"],
        [{ en: "Foucault", he: "פוקו" }, { en: "Light in air, rotating mirror", he: "אור באוויר, מראה מסתובבת" }, "298,000,000"],
        [{ en: "Astronomers", he: "אסטרונומים" }, { en: "Aberration of starlight and the radius of the Earth's orbit", he: "סטיית האור של הכוכבים ורדיוס מסלול כדור הארץ" }, "308,000,000"],
        [{ en: "Modern", he: "היום" }, { en: "Speed of light in vacuum, fixed by definition", he: "מהירות האור בריק, קבועה לפי הגדרה" }, "299,792,458"],
      ],
    },
    links: [
      {
        url: "https://doi.org/10.1098/rstl.1865.0008",
        label: { en: "A Dynamical Theory of the Electromagnetic Field, Philosophical Transactions (1865)", he: "״תאוריה דינמית של השדה האלקטרומגנטי״, Philosophical Transactions ‏(1865)" },
        publisher: "Royal Society",
      },
      {
        url: "https://doi.org/10.1098/rstl.1860.0005",
        label: { en: "On the Theory of Compound Colours, Philosophical Transactions (1860)", he: "״על התאוריה של צבעים מורכבים״, Philosophical Transactions ‏(1860)" },
        publisher: "Royal Society",
      },
      {
        url: "https://archive.org/details/electricandmagne01maxwrich",
        label: { en: "A Treatise on Electricity and Magnetism, vol. 1 (1873), full scan", he: "״חיבור על חשמל ומגנטיות״, כרך 1 (1873), סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/scientificpapers01maxwuoft",
        label: { en: "The Scientific Papers of James Clerk Maxwell, vol. 1 (Cambridge, 1890), full scan", he: "״הכתבים המדעיים של ג׳יימס קלרק מקסוול״, כרך 1 (קיימברידג׳, 1890), סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://collections.vam.ac.uk/item/O1507612/tartan-ribbon-photograph-dr-da-spencer",
        label: { en: "Tartan Ribbon, D. A. Spencer's print from the 1861 positives", he: "הסרט המשובץ, ההדפס של ד. א. ספנסר מהשקופיות של 1861" },
        publisher: "Victoria and Albert Museum (Royal Photographic Society Collection)",
      },
      {
        url: "https://www.clerkmaxwellfoundation.org/html/about_maxwell.html",
        label: { en: "Who was James Clerk Maxwell? Life, key dates and his birthplace at 14 India Street", he: "מי היה ג׳יימס קלרק מקסוול? חייו, תאריכים חשובים ובית הולדתו ברחוב אינדיה 14" },
        publisher: "James Clerk Maxwell Foundation",
      },
      {
        url: "https://cavmag.phy.cam.ac.uk/issue-32/150-years-of-the-cavendish/the-birth-of-the-cavendish-laboratory/",
        label: { en: "The birth of the Cavendish Laboratory", he: "הולדתה של מעבדת קוונדיש" },
        publisher: "Cavendish Laboratory, University of Cambridge",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Maxwell/",
        label: { en: "James Clerk Maxwell, a biography", he: "ג׳יימס קלרק מקסוול, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: [
      "maxwell-equations-term",
      "displacement-current",
      "em-wave-equation-term",
      "speed-of-light",
      "transverse-wave-em",
      "maxwell-boltzmann-distribution",
      "kinetic-theory",
      "maxwells-demon",
      "maxwell-stress-tensor",
    ],
  },

  "roger-penrose": {
    figures: [
      figure("roger-penrose/collapse-diagram.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "A star collapsing into a black hole, as a Penrose diagram", he: "כוכב שקורס לחור שחור, בדיאגרמת פנרוז" },
        caption: {
          en: "Time runs upwards and light rays travel at 45 degrees, however far away they are: Penrose's conformal method squeezes the whole of an infinite spacetime into a finite drawing. The orange region is the collapsing star, whose surface curves in towards the centre. EH is the event horizon; the grey region inside it is the black hole, where every sphere is a trapped surface, and the wavy line at the top, r = 0, is the singularity where spacetime ends. The edges ℐ⁺ and ℐ⁻ are where light rays come from and go to at infinity.",
          he: "הזמן זורם כלפי מעלה וקרני אור נעות בזווית של 45 מעלות, רחוקות ככל שיהיו: השיטה הקונפורמית של פנרוז דוחסת מרחב־זמן אינסופי שלם לציור סופי. האזור הכתום הוא הכוכב הקורס, ששפתו מתעקלת פנימה אל המרכז. EH הוא אופק האירועים; האזור האפור שבתוכו הוא החור השחור, שבו כל ספירה היא משטח לכוד, והקו הגלי למעלה, r = 0, הוא הסינגולריות שבה המרחב־זמן נגמר. השוליים ℐ⁺ ו־ℐ⁻ הם המקום שממנו קרני האור באות ואליו הן הולכות באינסוף.",
        },
        alt: {
          en: "A diagram shaped like a right triangle: a vertical line r = 0 on the left, an orange hatched band along it for the star, a straight 45-degree line marked EH, a grey triangle at the top below a wavy line labelled r = 0, and a pale blue region to the right bounded by diagonal edges marked ℐ⁺ and ℐ⁻.",
          he: "תרשים בצורת משולש ישר זווית: קו אנכי r = 0 משמאל, רצועה כתומה מקווקוות לאורכו המייצגת את הכוכב, קו ישר בזווית 45 מעלות המסומן EH, משולש אפור למעלה מתחת לקו גלי המסומן r = 0, ואזור תכלת מימין התחום בצלעות אלכסוניות המסומנות ℐ⁺ ו־ℐ⁻.",
        },
        term: "penrose-diagram",
      }),
      figure("roger-penrose/oxford-paving.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Penrose tiling outside the Mathematical Institute, Oxford", he: "ריצוף פנרוז מחוץ למכון המתמטי באוקספורד" },
        caption: {
          en: "The paving at the entrance to the Andrew Wiles Building, home of Oxford's Mathematical Institute, laid with two rhombus-shaped tiles. Rules for matching their corners force the pattern never to repeat. Penrose added the curved metal bands, which join from tile to tile into a larger pattern while every tile of each shape carries the same design.",
          he: "הריצוף בכניסה לבניין אנדרו ויילס, משכנו של המכון המתמטי של אוקספורד, עשוי משני אריחים בצורת מעוין. כללים להתאמת הפינות שלהם מכריחים את הדוגמה לעולם לא לחזור על עצמה. פנרוז הוסיף את רצועות המתכת המעוקלות, שמתחברות מאריח לאריח לדוגמה גדולה יותר, בעוד שכל אריח מאותה צורה נושא אותו עיטור.",
        },
        alt: {
          en: "Grey stone paving made of rhombus-shaped tiles of two kinds, crossed by light and dark curved bands that link into overlapping circles across the floor.",
          he: "ריצוף אבן אפור מאריחים בצורת מעוין משני סוגים, שחוצות אותו רצועות מעוקלות בהירות וכהות המתחברות למעגלים חופפים לאורך הרצפה.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\theta_{+} < 0 \\quad\\text{and}\\quad \\theta_{-} < 0",
        text: {
          en: "A closed trapped surface, the idea that came to Penrose in the autumn of 1964. Send flashes of light at right angles out of a closed surface, one set outwards and one inwards. Around an ordinary sphere the outgoing flash spreads and its area grows, so its expansion θ₊ is positive. On a trapped surface both expansions are negative: even the light heading outwards converges. Every sphere inside a black hole's horizon is like this, and the property survives any small change to the shape of the collapse.",
          he: "משטח לכוד סגור, הרעיון שעלה בדעתו של פנרוז בסתיו 1964. שולחים הבזקי אור בניצב למשטח סגור, קבוצה אחת החוצה ואחת פנימה. סביב ספירה רגילה ההבזק היוצא מתפשט והשטח שלו גדל, ולכן ההתפשטות θ₊ שלו חיובית. על משטח לכוד שתי ההתפשטויות שליליות: גם האור שפונה החוצה מתכנס. כל ספירה בתוך אופק של חור שחור היא כזאת, והתכונה הזאת שורדת כל שינוי קטן בצורת הקריסה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      },
      {
        tex: "R_{\\mu\\nu}\\,k^{\\mu}k^{\\nu} \\ge 0",
        text: {
          en: "The one condition Penrose's 1965 theorem asks of matter, for every light-like direction k: in practice, that the energy density is positive. Through Einstein's equations it means gravity always focuses light rays and never spreads them. Combine it with a trapped surface and a space that starts out open and infinite, and some light rays must come to an end after a finite distance: the spacetime is incomplete, and that is what a singularity is. No symmetry is assumed anywhere.",
          he: "התנאי היחיד שהמשפט של פנרוז מ־1965 דורש מן החומר, לכל כיוון אור k: בפועל, שצפיפות האנרגיה חיובית. דרך משוואות איינשטיין משמעותו שהכבידה תמיד ממקדת קרני אור ולעולם אינה מפזרת אותן. אם מצרפים אליו משטח לכוד ומרחב שמתחיל פתוח ואינסופי, חלק מקרני האור חייבות להיגמר אחרי מרחק סופי: המרחב־זמן אינו שלם, וזו בדיוק סינגולריות. בשום מקום לא מניחים סימטריה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      },
      {
        tex: "\\tilde g_{\\mu\\nu} = \\Omega^{2}\\, g_{\\mu\\nu}",
        text: {
          en: "The conformal rescaling Penrose introduced in 1963. Multiplying the metric by a factor Ω² that falls to zero far away changes every length but keeps every angle, so light rays still run at 45 degrees. Infinitely distant places and the infinite past and future are brought in to the edge of a finite map, where they can be studied like any other boundary. Drawn this way a spacetime becomes a Penrose diagram.",
          he: "השינוי הקונפורמי של קנה המידה שפנרוז הציג ב־1963. הכפלת המטריקה בגורם Ω² שיורד לאפס הרחק משנה כל אורך אבל שומרת על כל זווית, ולכן קרני האור עדיין נעות בזווית של 45 מעלות. מקומות רחוקים לאין סוף, והעבר והעתיד האינסופיים, מובאים אל השוליים של מפה סופית, ושם אפשר לחקור אותם כמו כל שפה אחרת. מרחב־זמן שמצויר כך הוא דיאגרמת פנרוז.",
        },
        topic: { branchSlug: "relativity", topicSlug: "penrose-diagrams" },
      },
      {
        tex: "A = 8\\pi M\\left(M + \\sqrt{M^{2} - a^{2}}\\right)",
        text: {
          en: "The horizon area of a spinning (Kerr) black hole of mass M and spin parameter a, in units where G = c = 1. In 1969 Penrose showed that a particle sent into the ergosphere, just outside the horizon, can split in two so that one piece falls in and the other escapes with more energy than the original had; the extra is taken from the hole's rotation. The mass goes down while the area goes up, so the process is allowed. Since the area can never shrink, the hole can lose mass only until it stops spinning, at √(A/16π).",
          he: "שטח האופק של חור שחור מסתובב (חור קר) שמסתו M ופרמטר הסיבוב שלו a, ביחידות שבהן G = c = 1. ב־1969 הראה פנרוז שחלקיק שנשלח אל הארגוספרה, ממש מחוץ לאופק, יכול להתפצל לשניים כך שחלק אחד נופל פנימה והאחר נמלט עם יותר אנרגיה מכפי שהייתה לחלקיק המקורי; התוספת נלקחת מהסיבוב של החור. המסה קטנה בעוד השטח גדל, ולכן התהליך מותר. מאחר שהשטח לעולם אינו קטן, החור יכול לאבד מסה רק עד שהוא מפסיק להסתובב, עד ‎√(A/16π)‎.",
        },
        topic: { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      },
    ],
    table: {
      title: { en: "How much energy can be taken from a spinning black hole?", he: "כמה אנרגיה אפשר להוציא מחור שחור מסתובב?" },
      intro: {
        en: "Computed from the Kerr horizon area formula above (G = c = 1), a modern calculation, not Penrose's own table. The irreducible mass is the mass of a non-spinning hole with the same horizon area; the rest of the mass is rotational energy that processes like Penrose's can in principle extract.",
        he: "חושב מהנוסחה לשטח האופק של חור קר שלמעלה (G = c = 1). זה חישוב מודרני, לא טבלה של פנרוז עצמו. המסה הבלתי פריקה היא המסה של חור שאינו מסתובב ששטח האופק שלו זהה; שאר המסה הוא אנרגיית סיבוב שתהליכים כמו זה של פנרוז יכולים, עקרונית, להוציא.",
      },
      header: [
        { en: "Spin a/M", he: "סיבוב a/M" },
        { en: "Irreducible mass M_irr/M", he: "מסה בלתי פריקה M_irr/M" },
        { en: "Most energy extractable (% of mass)", he: "האנרגיה המרבית שאפשר להוציא (% מהמסה)" },
      ],
      rows: [
        ["0", "1", "0"],
        ["0.5", "0.966", "3.4"],
        ["0.9", "0.847", "15.3"],
        ["0.99", "0.755", "24.5"],
        [{ en: "1 (maximal spin)", he: "1 (סיבוב מרבי)" }, "0.707", "29.3"],
      ],
    },
    links: [
      {
        url: "https://doi.org/10.1103/PhysRevLett.14.57",
        label: { en: "Gravitational Collapse and Space-Time Singularities, the singularity theorem, Physical Review Letters 14 (18 January 1965)", he: "״קריסה כבידתית וסינגולריות של המרחב־זמן״, משפט הסינגולריות, Physical Review Letters כרך 14 (18 בינואר 1965)" },
        publisher: "American Physical Society",
      },
      {
        url: "https://doi.org/10.1098/rspa.1970.0021",
        label: { en: "The singularities of gravitational collapse and cosmology, with Stephen Hawking, Proceedings of the Royal Society A 314 (1970)", he: "״הסינגולריות של קריסה כבידתית ושל הקוסמולוגיה״, עם סטיבן הוקינג, Proceedings of the Royal Society A כרך 314 (1970)" },
        publisher: "The Royal Society",
      },
      {
        url: "https://www.nobelprize.org/uploads/2020/10/advanced-physicsprize2020.pdf",
        label: { en: "Scientific background to the 2020 Nobel Prize in Physics: trapped surfaces, Penrose diagrams and the Penrose process", he: "הרקע המדעי לפרס נובל לפיזיקה 2020: משטחים לכודים, דיאגרמות פנרוז ותהליך פנרוז" },
        publisher: "Royal Swedish Academy of Sciences",
      },
      {
        url: "https://arxiv.org/abs/1410.5226",
        label: { en: "The 1965 Penrose singularity theorem, a review of its history and legacy by José Senovilla and David Garfinkle (2015)", he: "משפט הסינגולריות של פנרוז מ־1965, סקירה של ההיסטוריה והמורשת שלו מאת חוסה סנובייה ודייוויד גרפינקל (2015)" },
        publisher: "Classical and Quantum Gravity, via arXiv",
      },
      {
        url: "https://www.maths.ox.ac.uk/node/15074",
        label: { en: "A is for Aperiodic Tiles: Penrose's tilings and the paving outside the Mathematical Institute", he: "״A is for Aperiodic Tiles״: הריצופים של פנרוז והריצוף מחוץ למכון המתמטי" },
        publisher: "Mathematical Institute, University of Oxford",
      },
      {
        url: "https://escherinhetpaleis.nl/en/escher-today/ascending-and-descending",
        label: { en: "Ascending and Descending: how the Penroses' impossible staircase reached M. C. Escher", he: "״עולים ויורדים״: איך גרם המדרגות הבלתי אפשרי של בני פנרוז הגיע אל מאוריץ קורנליס אשר" },
        publisher: "Escher in Het Paleis",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Penrose/",
        label: { en: "Roger Penrose, biography in the MacTutor History of Mathematics archive", he: "רוג׳ר פנרוז, ביוגרפיה בארכיון MacTutor לתולדות המתמטיקה" },
        publisher: "University of St Andrews",
      },
    ],
    terms: ["trapped-surface", "singularity", "penrose-diagram", "cosmic-censorship", "penrose-process", "ergosphere", "energy-conditions", "event-horizon", "light-cone"],
  },

  "georges-lemaitre": {
    figures: [
      figure("georges-lemaitre/atome-primitif-title-page.avif", {
        beside: "biography",
        at: 5,
        title: { en: "L'Hypothèse de l'atome primitif, 1946", he: "״השערת האטום הקדמון״, 1946" },
        caption: {
          en: "The title page of L'Hypothèse de l'atome primitif. Essai de cosmogonie (The primeval atom hypothesis: an essay on cosmogony), published in 1946 by the Éditions du Griffon in Neuchâtel and Dunod in Paris, with a preface by the Swiss mathematician Ferdinand Gonseth. It gathers Lemaître's essays on the idea he had first put forward in 1931: that the universe began as a single primeval atom that broke into ever smaller pieces. This copy is in the Musée L, the museum of the University of Louvain at Louvain-la-Neuve.",
          he: "דף השער של L'Hypothèse de l'atome primitif. Essai de cosmogonie (השערת האטום הקדמון: מסה על בריאת העולם), שיצא לאור ב־1946 בהוצאת Éditions du Griffon בנֵשאטל ובהוצאת Dunod בפריז, עם הקדמה של המתמטיקאי השווייצרי פרדיננד גונסת. הספר מקבץ את המסות של למטר על הרעיון שהציע לראשונה ב־1931: שהיקום התחיל כ״אטום קדמון״ יחיד שהתפרק לחלקים קטנים והולכים. העותק הזה שמור במוזיאון L, המוזיאון של אוניברסיטת לוון בלובן־לה־נב.",
        },
        alt: {
          en: "A pale grey printed title page reading Les problèmes de la philosophie des sciences, L'Hypothèse de l'atome primitif, Essai de cosmogonie, par Georges Lemaître, Professeur à l'Université de Louvain, with a small griffin emblem and the publishers' names Neuchâtel, Éditions du Griffon, and Paris, Dunod éditeur at the foot.",
          he: "דף שער מודפס בצבע אפור בהיר, ועליו בצרפתית: L'Hypothèse de l'atome primitif, Essai de cosmogonie, מאת ז׳ורז׳ למטר, פרופסור באוניברסיטת לוון, סמל קטן של גריפון, ובתחתית שמות ההוצאות בנֵשאטל ובפריז.",
        },
      }),
      figure("georges-lemaitre/burroughs-e101.avif", {
        beside: "biography",
        at: 6,
        title: { en: "At the Burroughs E101, Louvain, 1959", he: "ליד מחשב ה־Burroughs E101, לוון, 1959" },
        caption: {
          en: "Lemaître, standing, with Andrée Bartholomé at the Burroughs E101 in the laboratory for numerical research of the University of Louvain, May 1959. He had founded the laboratory in 1952, and after seeing the machine at the 1958 World's Fair in Brussels he helped pay for it: it was the university's first electronic computer. He spent much of his last years on calculation and programming.",
          he: "למטר, עומד, עם אנדרה ברתולומה ליד מחשב ה־Burroughs E101 במעבדה למחקר נומרי של אוניברסיטת לוון, מאי 1959. הוא ייסד את המעבדה ב־1952, ואחרי שראה את המכונה בתערוכה העולמית בבריסל ב־1958 עזר לממן את רכישתה: זה היה המחשב האלקטרוני הראשון של האוניברסיטה. בשנותיו האחרונות הקדיש חלק גדול מזמנו לחישוב ולתכנות.",
        },
        alt: {
          en: "A black and white photograph of a room lit by two studio lamps: a woman seated at a desk-sized machine with a keyboard and a printer, a priest in a cassock and glasses standing beside it with his hands on a paper-tape unit, and a man at a desk in the background.",
          he: "תצלום בשחור־לבן של חדר המואר בשני פנסי סטודיו: אישה יושבת ליד מכונה בגודל שולחן עם מקלדת ומדפסת, כומר בגלימה ובמשקפיים עומד לצדה וידיו על יחידת סרט נייר, ואיש יושב ליד שולחן ברקע.",
        },
      }),
    ],
    formulas: [
      {
        tex: "v = H_0\\, r",
        text: {
          en: "The velocity–distance law: a galaxy at distance r recedes at a speed v proportional to it. Lemaître derived it from general relativity in 1927 and, from 42 nebulae, put the constant at 625 km/s per megaparsec, two years before Hubble published it from better data. In 2018 the International Astronomical Union recommended calling it the Hubble–Lemaître law. It holds for distances small enough that the speed is well below that of light.",
          he: "חוק המהירות–מרחק: גלקסיה במרחק r מתרחקת במהירות v שפרופורציונלית למרחק. למטר גזר אותו מתורת היחסות הכללית ב־1927, ומתוך 42 ערפיליות העריך את הקבוע ב־625 ק״מ בשנייה למגה־פרסק, שנתיים לפני שהאבל פרסם אותו מנתונים טובים יותר. ב־2018 המליץ האיגוד האסטרונומי הבין־לאומי לקרוא לו חוק האבל–למטר. החוק תקף במרחקים קטנים מספיק כדי שהמהירות תהיה נמוכה בהרבה ממהירות האור.",
        },
        topic: { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      },
      {
        tex: "\\frac{R'}{R} = \\frac{v}{r c} = 0.68 \\times 10^{-27}\\ \\mathrm{cm^{-1}}",
        text: {
          en: "Equation 24 of the 1927 paper, as Lemaître wrote it. R is the radius of the universe and R′ its rate of change with time, measured in units where time is multiplied by c; dividing the 625 km/s per megaparsec by the speed of light gives this number. In his English translation of 1931 he kept only the number and cut the paragraphs that showed where it came from.",
          he: "משוואה 24 במאמר של 1927, כפי שלמטר כתב אותה. R הוא הרדיוס של היקום ו־R′ קצב השינוי שלו בזמן, ביחידות שבהן הזמן מוכפל ב־c; חלוקה של 625 ק״מ בשנייה למגה־פרסק במהירות האור נותנת את המספר הזה. בתרגום לאנגלית של 1931 השאיר רק את המספר, וקיצץ את הפסקאות שהראו מאין הוא בא.",
        },
        topic: { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      },
      {
        tex: "1 + z = \\frac{R_{\\text{now}}}{R_{\\text{then}}}",
        text: {
          en: "Lemaître's reading of the redshift, equation 22 of the 1927 paper in modern letters: light that left a galaxy when the radius of the universe was R_then arrives stretched by the same factor as space itself, so its redshift z measures how much the universe has grown in between. The nebulae are not flying through space; space is expanding.",
          he: "הקריאה של למטר בהסטה לאדום, משוואה 22 במאמר של 1927 בסימונים מודרניים: אור שיצא מגלקסיה כשהרדיוס של היקום היה R_then מגיע מתוח באותו יחס שבו התמתח המרחב עצמו, ולכן ההסטה לאדום z מודדת בכמה גדל היקום בינתיים. הערפיליות אינן עפות דרך המרחב; המרחב הוא שמתפשט.",
        },
        topic: { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      },
      {
        tex: "\\left(\\frac{\\dot R}{R}\\right)^{2} = \\frac{8\\pi G}{3}\\rho - \\frac{k c^{2}}{R^{2}} + \\frac{\\Lambda c^{2}}{3}",
        text: {
          en: "The expansion equation of a uniform universe, found by Friedmann in 1922 and again, independently and with pressure included, by Lemaître in 1927, in modern notation. The rate of expansion is set by the density ρ, the curvature k and the cosmological constant Λ. Lemaître used it for a universe that grows out of Einstein's static one, and in 1931 for one that starts from zero radius and pauses before speeding up.",
          he: "משוואת ההתפשטות של יקום אחיד, שפרידמן מצא ב־1922 ולמטר מצא שוב, באופן עצמאי ועם הלחץ, ב־1927, בכתיב מודרני. קצב ההתפשטות נקבע בידי הצפיפות ρ, העקמומיות k והקבוע הקוסמולוגי Λ. למטר השתמש בה ליקום שצומח מתוך היקום הסטטי של איינשטיין, וב־1931 ליקום שמתחיל מרדיוס אפס ומתעכב לפני שהוא מאיץ.",
        },
        topic: { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      },
      {
        tex: "\\rho_{\\text{vac}} = \\frac{\\Lambda c^{2}}{8\\pi G}, \\qquad p = -\\rho_{\\text{vac}}\\, c^{2}",
        text: {
          en: "The cosmological constant as the energy of empty space, in modern notation. In 1934 Lemaître wrote that everything happens as though the energy of the vacuum were not zero, and that it must carry a pressure p = −ρc² so that motion through the vacuum cannot be detected. A negative pressure like this pushes the expansion to speed up; it is the simplest form of today's dark energy.",
          he: "הקבוע הקוסמולוגי כאנרגיה של המרחב הריק, בכתיב מודרני. ב־1934 כתב למטר שהכול קורה כאילו האנרגיה של הריק שונה מאפס, ושעליה לשאת לחץ ‎p = −ρc²‎ כדי שאי אפשר יהיה לגלות תנועה ביחס לריק. לחץ שלילי כזה דוחף את ההתפשטות להאיץ; זו הצורה הפשוטה ביותר של האנרגיה האפלה של ימינו.",
        },
        topic: { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
      },
    ],
    table: {
      title: { en: "The rate of expansion, from 1927 to today", he: "קצב ההתפשטות, מ־1927 ועד היום" },
      intro: {
        en: "Lemaître's 1927 values come from the same 42 nebulae, with and without weighting the far ones less; Hubble's is the best slope through his 1929 diagram. The last two rows are modern measurements, which still disagree with each other.",
        he: "הערכים של למטר מ־1927 באים מאותן 42 ערפיליות, עם משקל קטן יותר לרחוקות ובלעדיו; הערך של האבל הוא השיפוע המתאים ביותר לתרשים שלו מ־1929. שתי השורות האחרונות הן מדידות מודרניות, שעדיין אינן מסכימות זו עם זו.",
      },
      header: [
        { en: "Estimate", he: "הערכה" },
        { en: "Year", he: "שנה" },
        { en: "Rate (km/s per Mpc)", he: "קצב (ק״מ בשנייה למגה־פרסק)" },
      ],
      rows: [
        [{ en: "Lemaître, adopted value (weighted)", he: "למטר, הערך שאימץ (עם משקלות)" }, "1927", "625"],
        [{ en: "Lemaître, unweighted, grouped two ways", he: "למטר, בלי משקלות, בשתי חלוקות" }, "1927", "575 / 670"],
        [{ en: "Hubble's velocity–distance diagram", he: "תרשים המהירות–מרחק של האבל" }, "1929", "≈ 530"],
        [{ en: "Planck satellite, from the cosmic microwave background (modern)", he: "הלוויין פלאנק, מקרינת הרקע הקוסמית (מודרני)" }, "2018", "67.4 ± 0.5"],
        [{ en: "SH0ES, from Cepheids and supernovae (modern)", he: "SH0ES, מכוכבי קפאיד וסופרנובות (מודרני)" }, "2022", "73.0 ± 1.0"],
      ],
    },
    links: [
      {
        url: "https://archives.uclouvain.be/exhibits/show/georges-lemaitre-en",
        label: { en: "The Archives Georges Lemaître: an online exhibition of his papers, photographs and calculating machines", he: "ארכיון ז׳ורז׳ למטר: תערוכה מקוונת של כתביו, תצלומיו ומכונות החישוב שלו" },
        publisher: "Université catholique de Louvain",
      },
      {
        url: "https://arxiv.org/abs/1305.6470",
        label: { en: "The 1927 paper in a complete English translation, with an editorial on the cuts of 1931, by Jean-Pierre Luminet (2013)", he: "המאמר של 1927 בתרגום מלא לאנגלית, עם מבוא על הקיצוצים של 1931, מאת ז׳אן־פייר לומינה (2013)" },
        publisher: "General Relativity and Gravitation, via arXiv",
      },
      {
        url: "https://doi.org/10.1093/mnras/91.5.483",
        label: { en: "His own English translation of the 1927 paper, Monthly Notices 91 (1931)", he: "התרגום שלו עצמו לאנגלית של המאמר מ־1927, Monthly Notices כרך 91 (1931)" },
        publisher: "Royal Astronomical Society",
      },
      {
        url: "https://doi.org/10.1038/127706b0",
        label: { en: "The beginning of the world from the point of view of quantum theory, Nature 127 (1931)", he: "״ראשית העולם מנקודת המבט של תורת הקוונטים״, Nature כרך 127 (1931)" },
        publisher: "Nature",
      },
      {
        url: "https://doi.org/10.1073/pnas.20.1.12",
        label: { en: "Evolution of the expanding universe, the cosmological constant as vacuum energy, PNAS 20 (1934)", he: "״התפתחות היקום המתפשט״, הקבוע הקוסמולוגי כאנרגיה של הריק, PNAS כרך 20 (1934)" },
        publisher: "Proceedings of the National Academy of Sciences",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Lemaitre/",
        label: { en: "Georges Lemaître, a biography in the MacTutor History of Mathematics archive", he: "ז׳ורז׳ למטר, ביוגרפיה בארכיון MacTutor לתולדות המתמטיקה" },
        publisher: "University of St Andrews",
      },
    ],
    terms: ["hubble-constant", "cosmological-redshift", "friedmann-equations", "scale-factor", "cosmological-constant", "dark-energy", "flrw-metric", "cosmic-microwave-background"],
  },
  "hendrik-antoon-lorentz": {
    figures: [
      figure("hendrik-antoon-lorentz/versuch-einleitung.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The opening of the Versuch, 1895", he: "פתיחת ה־Versuch‏, 1895" },
        caption: {
          en: "Page 1 of the Versuch einer Theorie der electrischen und optischen Erscheinungen in bewegten Körpern (Leiden: Brill, 1895). Section 1 opens with the question the book sets out to answer: whether the ether takes part in the motion of ponderable bodies. Lorentz sides with Fresnel and an ether at rest, and names the difficulty at once: Michelson's interference experiment.",
          he: "העמוד הראשון של ה־Versuch einer Theorie der electrischen und optischen Erscheinungen in bewegten Körpern (ליידן: בריל, 1895). סעיף 1 נפתח בשאלה שהספר מבקש לענות עליה: האם האתר משתתף בתנועת הגופים החומריים. לורנץ מצדד בפרנל ובאתר נח, ומציין מיד את הקושי: ניסוי ההתאבכות של מייקלסון.",
        },
        alt: {
          en: "A printed German page headed EINLEITUNG, with a paragraph numbered § 1 and two footnotes at the foot of the page.",
          he: "עמוד מודפס בגרמנית שבראשו הכותרת EINLEITUNG, ובו פסקה הממוספרת § 1 ושתי הערות שוליים בתחתית העמוד.",
        },
        term: "aether-luminiferous",
      }),
      figure("hendrik-antoon-lorentz/letter-to-thijsse-1925.avif", {
        beside: "biography",
        at: 7,
        title: { en: "Lorentz to Thijsse, 18 June 1925", he: "לורנץ לתייסה, 18 ביוני 1925" },
        caption: {
          en: "Part of the first page of a letter from Lorentz to Jo Thijsse, second secretary of the Zuiderzee State Commission. Measuring x from one end of a channel, he expands the flow s and the water level h as MacLaurin series, s = s₀ + x s₀′ + ½x² s₀″ + …, and notes that the series are surely allowed; the question is only how fast they converge. With such series the storm equations could be solved after an expansion in Bessel functions had failed to converge.",
          he: "חלק מהעמוד הראשון של מכתב מלורנץ ליו תייסה, המזכיר השני של הוועדה הממלכתית לים הדרומי. כשהוא מודד את x מקצה אחד של תעלה, הוא פורש את הזרם s ואת גובה המים h כטורי מקלורן, s = s₀ + x s₀′ + ½x² s₀″ + …, ומציין שאין ספק שהפיתוח מותר; השאלה היא רק כמה מהר הטורים מתכנסים. בעזרת טורים כאלה אפשר היה לפתור את משוואות הסערה, אחרי שפיתוח בפונקציות בסל לא התכנס.",
        },
        alt: {
          en: "A handwritten page in Dutch beginning '§ 1. Ik reken x', with series for s and h written out term by term.",
          he: "עמוד בכתב יד בהולנדית שנפתח במילים ״§ 1. Ik reken x״, ובו טורים עבור s ו־h הכתובים איבר אחר איבר.",
        },
      }),
      figure("hendrik-antoon-lorentz/lorentz-force-1892.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The Lorentz force in 1892", he: "כוח לורנץ ב־1892" },
        caption: {
          en: "Page 443 of La théorie électromagnétique de Maxwell et son application aux corps mouvants (1892). Equations (61) give the components X, Y, Z of the force on a charged particle as integrals over its charge density ρ: a first term from the dielectric displacement (f, g, h) of the ether, and a second from the particle's velocity (ξ, η, ζ) crossed with the magnetic force (α, β, γ).",
          he: "עמוד 443 של La théorie électromagnétique de Maxwell et son application aux corps mouvants‏ (1892). משוואות (61) נותנות את הרכיבים X,‏ Y,‏ Z של הכוח על חלקיק טעון כאינטגרלים על צפיפות המטען ρ שלו: איבר ראשון מן ההעתק הדיאלקטרי (f, g, h) של האתר, ואיבר שני ממכפלה וקטורית של מהירות החלקיק (ξ, η, ζ) בכוח המגנטי (α, β, γ).",
        },
        alt: {
          en: "A printed French page numbered 443, with three displayed equations for X, Y and Z bracketed together and labelled (61).",
          he: "עמוד מודפס בצרפתית שמספרו 443, ובו שלוש משוואות מודגשות עבור X,‏ Y ו־Z, מחוברות בסוגר ומסומנות (61).",
        },
        term: "lorentz-force",
      }),
    ],
    formulas: [
      {
        tex: "\\mathbf{F} = q\\left(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B}\\right)",
        text: {
          en: "In modern notation. In 1892 Lorentz wrote the force on a charged particle moving through the ether as three components: an electric part, and a part from the magnetic field that depends on the particle's velocity and acts across it. In 1904 he wrote the same law per unit charge as the electric force plus 1/c times the vector product of the velocity and the magnetic force.",
          he: "בסימון מודרני. ב־1892 כתב לורנץ את הכוח על חלקיק טעון הנע דרך האתר כשלושה רכיבים: חלק חשמלי, וחלק מן השדה המגנטי שתלוי במהירות החלקיק ופועל בניצב לה. ב־1904 כתב את אותו חוק ליחידת מטען: הכוח החשמלי ועוד 1/c כפול המכפלה הווקטורית של המהירות בכוח המגנטי.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "the-lorentz-force" },
      },
      {
        tex: "t' = t - \\frac{\\mathbf{p}\\cdot\\mathbf{r}}{V^{2}}",
        text: {
          en: "The 'local time' of the Versuch (1895), in Lorentz's own letters: p is the velocity of the moving system, r the position of a point in it, V the speed of light. Using t′ in place of t as the variable, he could write the equations for a moving body in the same form as for a body at rest, for effects of the first order in p/V.",
          he: "״הזמן המקומי״ של ה־Versuch‏ (1895), באותיות של לורנץ עצמו: p היא מהירות המערכת הנעה, r מקומה של נקודה בה, V מהירות האור. כשהשתמש ב־t′ במקום t כמשתנה, יכול היה לכתוב את המשוואות של גוף נע באותה צורה כמו של גוף במנוחה, באפקטים מסדר ראשון ב־p/V.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      },
      {
        tex: "L = L_{0}\\sqrt{1 - \\frac{v^{2}}{c^{2}}}",
        text: {
          en: "In modern form. The contraction hypothesis of 1892 and 1895: a body moving at speed v is shortened along its motion in this ratio, which exactly hides the effect Michelson and Morley looked for. For the Earth's orbital motion Lorentz worked out a shrinking of its diameter by about 6.5 cm.",
          he: "בצורה מודרנית. השערת ההתכווצות מ־1892 ומ־1895: גוף הנע במהירות v מתקצר בכיוון תנועתו ביחס הזה, שמסתיר בדיוק את האפקט שמייקלסון ומורלי חיפשו. עבור תנועת כדור הארץ במסלולו חישב לורנץ שקוטרו מתקצר בכ־6.5 ס״מ.",
        },
        topic: { branchSlug: "relativity", topicSlug: "length-contraction" },
      },
      {
        tex: "x' = \\gamma\\,(x - vt),\\qquad t' = \\gamma\\left(t - \\frac{vx}{c^{2}}\\right),\\qquad \\gamma = \\frac{1}{\\sqrt{1 - v^{2}/c^{2}}}",
        text: {
          en: "In modern form. In the 1904 paper Lorentz set out a change of coordinates and time for a system moving at any speed smaller than that of light, under which the equations of the ether and the electrons keep their form. Einstein made the same equations the basis of special relativity in 1905.",
          he: "בצורה מודרנית. במאמר מ־1904 הציג לורנץ החלפה של קואורדינטות וזמן למערכת הנעה בכל מהירות הקטנה ממהירות האור, שהמשוואות של האתר והאלקטרונים שומרות תחתיה על צורתן. איינשטיין הניח את אותן משוואות ביסוד תורת היחסות הפרטית ב־1905.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      },
      {
        tex: "\\Delta\\nu = \\frac{eB}{4\\pi m}",
        text: {
          en: "In modern notation, for the simplest case, the triplet. A charge vibrating in a magnetic field B has its frequency raised or lowered by this amount, so the spacing of the lines gives the ratio e/m of charge to mass. From Zeeman's measurements the vibrating particles came out negative, with the ratio found for cathode rays.",
          he: "בסימון מודרני, למקרה הפשוט ביותר, השלישייה. תדירותו של מטען הרוטט בשדה מגנטי B עולה או יורדת בשיעור הזה, ולכן המרווח בין הקווים נותן את היחס e/m בין המטען למסה. ממדידות של זימן התברר שהחלקיקים הרוטטים שליליים, והיחס שלהם הוא זה שנמצא בקרני קתודה.",
        },
      },
    ],
    table: {
      title: { en: "Numbers from Lorentz's work", he: "מספרים מעבודתו של לורנץ" },
      intro: {
        en: "The Michelson–Morley figures and the contraction as Lorentz gave them in the Versuch (1895), the electron mass from his Nobel lecture (1902), and tides from the Zuiderzee report (1926).",
        he: "נתוני מייקלסון־מורלי וההתכווצות כפי שלורנץ הביא אותם ב־Versuch‏ (1895), מסת האלקטרון מהרצאת הנובל שלו (1902), והגאות מדוח הים הדרומי (1926).",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Value", he: "ערך" },
        { en: "Where", he: "היכן" },
      ],
      rows: [
        [{ en: "Light path in the Michelson–Morley apparatus (1887)", he: "מסלול האור במכשיר של מייקלסון ומורלי (1887)" }, "22 m", { en: "Versuch, § 89", he: "Versuch‏, § 89" }],
        [{ en: "Fringe shift expected with an ether at rest", he: "הזזת הפסים הצפויה עם אתר נח" }, { en: "0.4 fringe", he: "0.4 פס" }, { en: "Versuch, § 89", he: "Versuch‏, § 89" }],
        [{ en: "Largest shift observed", he: "ההזזה הגדולה ביותר שנצפתה" }, { en: "0.02 fringe", he: "0.02 פס" }, { en: "Versuch, § 89", he: "Versuch‏, § 89" }],
        [{ en: "Contraction of the Earth's diameter by its orbital motion", he: "התכווצות קוטר כדור הארץ בגלל תנועתו במסלול" }, { en: "about 6.5 cm", he: "כ־6.5 ס״מ" }, { en: "Versuch, § 91", he: "Versuch‏, § 91" }],
        [{ en: "Change in a metre rod turned from one position to the other", he: "השינוי במוט של מטר שמסובבים ממצב אחד לאחר" }, "1/200 µm", { en: "Versuch, § 91", he: "Versuch‏, § 91" }],
        [{ en: "Mass of the electron, from the Zeeman effect and dispersion", he: "מסת האלקטרון, מאפקט זימן ומהנפיצה" }, { en: "about 1/800 of a hydrogen atom (modern value about 1/1837)", he: "כ־1/800 מאטום מימן (הערך המודרני כ־1/1837)" }, { en: "Nobel lecture, 11 December 1902", he: "הרצאת הנובל, 11 בדצמבר 1902" }],
        [{ en: "Rise of storm levels at Westerland after the Amsteldiep was dammed (1924)", he: "העלייה בגובה המים בסערות בווסטרלנד אחרי סגירת האמסטלדיפ (1924)" }, { en: "calculated 30–35 cm, measured 32 cm", he: "חושב 30–35 ס״מ, נמדד 32 ס״מ" }, { en: "Zuiderzee report, 1926", he: "דוח הים הדרומי, 1926" }],
        [{ en: "Amplitude of the main lunar tide (M2) at Westerland, north of that dam", he: "משרעת הגאות הירחית העיקרית (M2) בווסטרלנד, מצפון לאותו סכר" }, { en: "calculated 55 cm, measured 51 cm", he: "חושב 55 ס״מ, נמדד 51 ס״מ" }, { en: "Zuiderzee report, 1926", he: "דוח הים הדרומי, 1926" }],
        [{ en: "Mean tidal range at Zurich, now and after closure (predicted)", he: "הפרש הגאות הממוצע בזוריך, כיום ואחרי הסגירה (חזוי)" }, { en: "105 cm, then about 165 cm", he: "105 ס״מ, ואחר כך כ־165 ס״מ" }, { en: "Zuiderzee report, 1926", he: "דוח הים הדרומי, 1926" }],
      ],
    },
    links: [
      {
        url: "https://de.wikisource.org/wiki/Versuch_einer_Theorie_der_electrischen_und_optischen_Erscheinungen_in_bewegten_K%C3%B6rpern",
        label: { en: "Versuch einer Theorie der electrischen und optischen Erscheinungen in bewegten Körpern (1895), the full text with page scans", he: "Versuch einer Theorie der electrischen und optischen Erscheinungen in bewegten Körpern‏ (1895), הטקסט המלא עם סריקות העמודים" },
        publisher: "Wikisource, from the copy of the Royal Netherlands Academy of Arts and Sciences",
      },
      {
        url: "https://dwc.knaw.nl/DL/publications/PU00014148.pdf",
        label: { en: "Electromagnetic phenomena in a system moving with any velocity smaller than that of light, Proceedings 6 (1904), pp. 809–831", he: "Electromagnetic phenomena in a system moving with any velocity smaller than that of light‏, כתבי האקדמיה כרך 6 (1904), עמ׳ 809–831" },
        publisher: "Royal Netherlands Academy of Arts and Sciences, Digital Library",
      },
      {
        url: "https://www.lorentz.leidenuniv.nl/history/zuiderzee/zuiderzee_rapport.pdf",
        label: { en: "Verslag van de Staatscommissie Zuiderzee 1918–1926, the full report, scanned", he: "Verslag van de Staatscommissie Zuiderzee 1918–1926‏, הדוח המלא, סרוק" },
        publisher: "Instituut-Lorentz, Leiden University",
      },
      {
        url: "https://www.ilorentz.org/history/zuiderzee/NTvN_2022_7.pdf",
        label: { en: "Lorentz en zijn berekening van de Afsluitdijk, by Hans Muller (in Dutch)", he: "Lorentz en zijn berekening van de Afsluitdijk‏, מאת הנס מולר (בהולנדית)" },
        publisher: "Nederlands Tijdschrift voor Natuurkunde, July 2022",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1902/lorentz/lecture/",
        label: { en: "The Theory of Electrons and the Propagation of Light, Nobel lecture, 11 December 1902", he: "תורת האלקטרונים והתפשטות האור, הרצאת הנובל, 11 בדצמבר 1902" },
        publisher: "The Nobel Prize",
      },
      {
        url: "https://www.universiteitleiden.nl/en/news/2018/02/original-letters-einstein-and-lorentz-donated-to-museum-boerhaave",
        label: { en: "Original letters by Einstein and Lorentz donated to Museum Boerhaave (2018)", he: "מכתבים מקוריים של איינשטיין ולורנץ נתרמו למוזיאון בורהאווה (2018)" },
        publisher: "Leiden University",
      },
      {
        url: "https://dwc.knaw.nl/wp-content/berkelbio/34.lorentz.pdf",
        label: { en: "Hendrik Antoon Lorentz, a biography with a list of his works and sources", he: "הנדריק אנטון לורנץ, ביוגרפיה עם רשימת חיבוריו ומקורות" },
        publisher: "Royal Netherlands Academy of Arts and Sciences",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Lorentz/",
        label: { en: "Hendrik Lorentz, a biography", he: "הנדריק לורנץ, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["lorentz-force", "lorentz-transformation", "length-contraction", "aether-luminiferous", "interferometer", "spectral-line", "refractive-index", "lorentz-transformation-of-fields", "abraham-lorentz-equation"],
  },
  "josiah-willard-gibbs": {
    figures: [
      figure("josiah-willard-gibbs/maxwell-surface-model.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Maxwell's model of Gibbs's surface", he: "הדגם של מקסוול למשטח של גיבס" },
        caption: {
          en: "The cast Maxwell sent to Gibbs shortly before his death in 1879: the thermodynamic surface of water, with energy, entropy and volume as its three coordinates, modelled by Maxwell from Gibbs's paper of 1873. In fig. 1 the energy axis is vertical, volume runs to the front and left and entropy to the right; fig. 2 turns the model to show its cut faces. Gibbs used it in his lectures at Yale; the photographs were published there in 1936.",
          he: "היציקה שמקסוול שלח לגיבס זמן קצר לפני מותו ב־1879: המשטח התרמודינמי של מים, ששלוש הקואורדינטות שלו הן אנרגיה, אנטרופיה ונפח, כפי שמקסוול פיסל אותו על פי המאמר של גיבס מ־1873. באיור 1 ציר האנרגיה אנכי, הנפח פונה קדימה ושמאלה והאנטרופיה ימינה; איור 2 מסובב את הדגם ומראה את הפאות החתוכות שלו. גיבס השתמש בו בהרצאותיו בייל, והתצלומים התפרסמו שם ב־1936.",
        },
        alt: {
          en: "Two photographs of a pale cast block on a black background: a curved, finely cracked upper surface with folds, seen from two sides, the second showing flat cut faces and a round hole.",
          he: "שני תצלומים של גוש יצוק בהיר על רקע שחור: משטח עליון מעוקל עם סדקים דקים וקפלים, מצולם משני צדדים; בתצלום השני נראות פאות חתוכות ישרות וחור עגול.",
        },
        term: "critical-point",
      }),
      figure("josiah-willard-gibbs/equilibrium-offprint-tyndall.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The first part of the memoir, inscribed to Tyndall", he: "החלק הראשון של החיבור, עם הקדשה לטינדל" },
        caption: {
          en: "The offprint of the first part of “On the Equilibrium of Heterogeneous Substances”, from volume 3 of the Transactions of the Connecticut Academy, in its grey paper cover. Gibbs is named as professor of mathematical physics in Yale College, and at the top is written “Profr. John Tyndall, F.R.S., from the author”: one of the copies he mailed abroad. It is now in the Dibner Library of the Smithsonian Libraries.",
          he: "התדפיס של החלק הראשון של ״על שיווי המשקל של חומרים הטרוגניים״, מתוך כרך 3 של כתב העת של האקדמיה של קונטיקט, בכריכת הנייר האפורה שלו. גיבס מוצג בו כפרופסור לפיזיקה מתמטית בקולג׳ של ייל, ובראש העמוד כתוב ״לפרופ׳ ג׳ון טינדל, חבר החברה המלכותית, מאת המחבר״: אחד העותקים ששלח לחוץ לארץ. היום הוא בספריית דיבנר של ספריות הסמית׳סוניאן.",
        },
        alt: {
          en: "A worn grey printed cover reading On the Equilibrium of Heterogeneous Substances, First Part, by J. Willard Gibbs, with a handwritten dedication to John Tyndall at the top.",
          he: "כריכה מודפסת אפורה ובלויה ועליה On the Equilibrium of Heterogeneous Substances, First Part, by J. Willard Gibbs, ובראשה הקדשה בכתב יד לג׳ון טינדל.",
        },
        term: "gibbs-free-energy",
      }),
      figure("josiah-willard-gibbs/statistical-mechanics-title-page.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "Elementary Principles in Statistical Mechanics, 1902", he: "״עקרונות יסודיים במכניקה סטטיסטית״, 1902" },
        caption: {
          en: "The title page of Gibbs's last book, published by Charles Scribner's Sons in New York and Edward Arnold in London as one of the Yale Bicentennial Publications. Its fourth chapter introduces the distribution he called canonical.",
          he: "שער ספרו האחרון של גיבס, שיצא בהוצאת צ׳רלס סקריבנר בניו יורק ואדוארד ארנולד בלונדון, בסדרת פרסומי היובל המאתיים של ייל. בפרק הרביעי שלו מופיעה ההתפלגות שכינה קנונית.",
        },
        alt: {
          en: "A printed title page: Elementary Principles in Statistical Mechanics, developed with especial reference to the rational foundation of thermodynamics, by J. Willard Gibbs, New York, Charles Scribner's Sons, London, Edward Arnold, 1902, with University of California library stamps.",
          he: "שער מודפס: Elementary Principles in Statistical Mechanics, developed with especial reference to the rational foundation of thermodynamics, מאת J. Willard Gibbs, ניו יורק, Charles Scribner's Sons, לונדון, Edward Arnold, ‏1902, עם חותמות של ספריית אוניברסיטת קליפורניה.",
        },
        term: "canonical-ensemble",
      }),
    ],
    formulas: [
      {
        tex: "d\\varepsilon = t\\,d\\eta - p\\,dv + \\mu_1\\,dm_1 + \\mu_2\\,dm_2 + \\dots + \\mu_n\\,dm_n",
        text: {
          en: "Equation 12 of the memoir, in Gibbs's own letters: ε energy, η entropy, t temperature, p pressure, v volume, and m₁ … mₙ the masses of the components of a homogeneous body. The new coefficients μ are what he called the potentials of the components, today's chemical potentials: how much the energy rises when a little of one substance is added at constant entropy and volume. Where several phases meet in equilibrium, each potential must have the same value in all of them.",
          he: "משוואה 12 בחיבור, באותיות של גיבס עצמו: ε אנרגיה, η אנטרופיה, t טמפרטורה, p לחץ, v נפח, ו־m₁ … mₙ המסות של הרכיבים של גוף הומוגני. המקדמים החדשים μ הם מה שכינה הפוטנציאלים של הרכיבים, הפוטנציאלים הכימיים של היום: בכמה עולה האנרגיה כשמוסיפים מעט מחומר אחד באנטרופיה ובנפח קבועים. במקום שבו כמה פאזות נפגשות בשיווי משקל, לכל פוטנציאל צריך להיות אותו ערך בכולן.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      },
      {
        tex: "\\zeta = \\varepsilon - t\\eta + p v",
        text: {
          en: "Equation 91 of the memoir. At constant temperature and pressure, the conditions of most chemistry, a system is in equilibrium when this function is as small as it can be, and its decrease measures the work a reaction can deliver. Chemists now call it the Gibbs free energy and write G = U − TS + PV; Gibbs's ψ = ε − tη and χ = ε + pv, defined beside it, are the Helmholtz free energy and the enthalpy.",
          he: "משוואה 91 בחיבור. בטמפרטורה ובלחץ קבועים, התנאים של רוב הכימיה, מערכת נמצאת בשיווי משקל כשהפונקציה הזאת קטנה ככל האפשר, והירידה בה מודדת את העבודה שתגובה יכולה לתת. הכימאים קוראים לה היום האנרגיה החופשית של גיבס וכותבים G = U − TS + PV; הפונקציות ψ = ε − tη ו־χ = ε + pv, שגיבס הגדיר לצידה, הן האנרגיה החופשית של הלמהולץ והאנתלפיה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      },
      {
        tex: "f = n + 2 - r",
        text: {
          en: "The phase rule, as the memoir states it: a system of r coexisting phases built from n independently variable components is capable of n + 2 − r independent variations of phase (here f). Pure water (n = 1) has two freedoms as a single phase, one along the boiling or melting curve, and none at the triple point, where ice, water and vapour coexist at a single temperature and pressure.",
          he: "כלל הפאזות, כפי שהחיבור מנסח אותו: מערכת של r פאזות המתקיימות יחד, הבנויה מ־n רכיבים שאפשר לשנות כל אחד בנפרד, מסוגלת ל־n + 2 − r שינויים בלתי תלויים (כאן f). למים טהורים (n = 1) יש שתי דרגות חופש בפאזה אחת, אחת לאורך עקומת הרתיחה או ההיתוך, ואפס בנקודה המשולשת, שבה קרח, מים ואדים מתקיימים יחד בטמפרטורה אחת ובלחץ אחד.",
        },
      },
      {
        tex: "P = e^{(\\psi - \\varepsilon)/\\Theta}",
        text: {
          en: "The canonical distribution, equation 91 of Elementary Principles: P is the probability of a phase of the system, ε its energy, Θ the modulus and ψ a constant fixed by requiring the probabilities to add up to one. Θ plays the part of temperature (today Θ = kT), and ψ is the free energy: written with the partition function Z, ψ = −kT ln Z, from which every thermodynamic quantity follows by differentiation.",
          he: "ההתפלגות הקנונית, משוואה 91 ב״עקרונות יסודיים״: P היא ההסתברות של מופע (פאזה, בלשונו) של המערכת, ε האנרגיה שלו, Θ המודולוס ו־ψ קבוע שנקבע מהדרישה שסכום ההסתברויות יהיה אחד. Θ ממלא את תפקיד הטמפרטורה (היום Θ = kT), ו־ψ הוא האנרגיה החופשית: בכתיב של פונקציית החלוקה Z,‏ ψ = −kT ln Z, ומכאן כל גודל תרמודינמי מתקבל בגזירה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
      },
    ],
    table: {
      title: { en: "Gibbs's thermodynamic papers in print", he: "המאמרים התרמודינמיים של גיבס בדפוס" },
      intro: {
        en: "Where and when the three papers appeared, as listed in his Scientific Papers (1906). All were printed in the Transactions of the Connecticut Academy of Arts and Sciences; the memoir came out in instalments over almost three years.",
        he: "היכן ומתי יצאו שלושת המאמרים, לפי ״הכתבים המדעיים״ שלו (1906). כולם נדפסו בכתב העת של האקדמיה של קונטיקט לאמנויות ולמדעים; החיבור הגדול יצא בחלקים במשך כמעט שלוש שנים.",
      },
      header: [
        { en: "Paper", he: "מאמר" },
        { en: "Volume", he: "כרך" },
        { en: "Pages", he: "עמודים" },
        { en: "Printed", he: "נדפס" },
      ],
      rows: [
        [{ en: "Graphical Methods in the Thermodynamics of Fluids", he: "שיטות גרפיות בתרמודינמיקה של זורמים" }, "2", "309–342", "1873"],
        [{ en: "A Method of Geometrical Representation … by Means of Surfaces", he: "שיטה לייצוג גאומטרי … בעזרת משטחים" }, "2", "382–404", "1873"],
        [{ en: "On the Equilibrium of Heterogeneous Substances, part 1", he: "על שיווי המשקל של חומרים הטרוגניים, חלק 1" }, "3", "108–248", { en: "Oct. 1875 – May 1876", he: "אוקטובר 1875 – מאי 1876" }],
        [{ en: "On the Equilibrium of Heterogeneous Substances, part 2", he: "על שיווי המשקל של חומרים הטרוגניים, חלק 2" }, "3", "343–524", { en: "May 1877 – July 1878", he: "מאי 1877 – יולי 1878" }],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/Onequilibriumhe00Gibb",
        label: { en: "On the Equilibrium of Heterogeneous Substances, first part: Gibbs's offprint inscribed to John Tyndall, full scan", he: "״על שיווי המשקל של חומרים הטרוגניים״, חלק ראשון: התדפיס של גיבס עם ההקדשה לג׳ון טינדל, סריקה מלאה" },
        publisher: "Smithsonian Libraries, via Internet Archive",
      },
      {
        url: "https://archive.org/details/scientificpapers01gibbuoft",
        label: { en: "The Scientific Papers of J. Willard Gibbs, vol. 1, Thermodynamics (1906), with Bumstead's biographical sketch, full scan", he: "״הכתבים המדעיים של ג׳. וילארד גיבס״, כרך 1, תרמודינמיקה (1906), עם הסקירה הביוגרפית של במסטד, סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/elementaryprinci00gibbrich",
        label: { en: "Elementary Principles in Statistical Mechanics (1902), full scan", he: "״עקרונות יסודיים במכניקה סטטיסטית״ (1902), סריקה מלאה" },
        publisher: "University of California Libraries, via Internet Archive",
      },
      {
        url: "https://archive.org/details/elementsvectora00gibb",
        label: { en: "Elements of Vector Analysis, the pamphlet printed for his students (1881), full scan", he: "״יסודות האנליזה הווקטורית״, החוברת שהודפסה לתלמידיו (1881), סריקה מלאה" },
        publisher: "Smithsonian Libraries, via Internet Archive",
      },
      {
        url: "https://archive.org/details/commentaryonscie01donn",
        label: { en: "A Commentary on the Scientific Writings of J. Willard Gibbs, vol. 1 (Yale, 1936), with photographs of Maxwell's model", he: "״פירוש לכתביו המדעיים של ג׳. וילארד גיבס״, כרך 1 (ייל, 1936), עם תצלומים של הדגם של מקסוול" },
        publisher: "Internet Archive",
      },
      {
        url: "https://hdl.handle.net/10079/fa/beinecke.gibbs",
        label: { en: "Gibbs-Van Name papers: the family's papers on Gibbs and the editing of his works", he: "ארכיון גיבס–ואן ניים: מסמכי המשפחה על גיבס ועל עריכת כתביו" },
        publisher: "Beinecke Rare Book and Manuscript Library, Yale University",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Gibbs/",
        label: { en: "Josiah Willard Gibbs, a biography in the MacTutor History of Mathematics archive", he: "ג׳וסיה וילארד גיבס, ביוגרפיה בארכיון MacTutor לתולדות המתמטיקה" },
        publisher: "University of St Andrews",
      },
    ],
    terms: [
      "gibbs-free-energy",
      "canonical-ensemble",
      "ensemble",
      "partition-function",
      "phase-space",
      "helmholtz-free-energy",
      "enthalpy",
      "triple-point",
      "critical-point",
    ],
  },
  "alexander-friedmann": {
    figures: [
      figure("alexander-friedmann/krummung-manuscript-1922.avif", {
        beside: "biography",
        at: 4,
        title: { en: "On the curvature of space: the typed manuscript, 1922", he: "״על עקמומיות המרחב״: כתב היד המודפס, 1922" },
        caption: {
          en: "The first page of O krivizne prostranstva (On the curvature of space), the Russian typescript Friedmann finished in Petrograd on 29 May 1922 and sent to Paul Ehrenfest in Leiden on 3 June, asking him to place it in a journal if he found it interesting. The names of Einstein and de Sitter and the references at the foot are added by hand. The German translation reached the Zeitschrift für Physik on 29 June 1922. The typescript is kept with Ehrenfest's papers; the originals are at the Rijksmuseum Boerhaave in Leiden.",
          he: "העמוד הראשון של O krivizne prostranstva (״על עקמומיות המרחב״), כתב היד הרוסי במכונת כתיבה שפרידמן סיים בפטרוגרד ב־29 במאי 1922 ושלח ב־3 ביוני לפאול ארנפסט בליידן, בבקשה שימצא לו כתב עת אם ימצא בו עניין. השמות של איינשטיין ושל דה סיטר וההפניות בתחתית העמוד נוספו בכתב יד. התרגום לגרמנית הגיע ל־Zeitschrift für Physik ב־29 ביוני 1922. כתב היד שמור עם כתביו של ארנפסט; המקור נמצא במוזיאון בורהאבה בליידן.",
        },
        alt: {
          en: "A yellowed typewritten page in Russian headed О кривизне пространства and § 1, with the names Einstein and De Sitter written in by hand in violet ink several times, small handwritten corrections between the lines, and handwritten footnotes at the bottom.",
          he: "דף מצהיב מודפס במכונת כתיבה ברוסית, שבראשו הכותרת О кривизне пространства ו־§ 1, ובו השמות Einstein ו־De Sitter כתובים ביד בדיו סגולה כמה פעמים, תיקונים קטנים בכתב יד בין השורות, והערות שוליים בכתב יד בתחתית.",
        },
        term: "friedmann-equations",
      }),
      figure("alexander-friedmann/manuscript-figure-1922.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "The hand-drawn figure of the 1922 manuscript", he: "הציור בכתב היד של 1922" },
        caption: {
          en: "A sheet drawn by hand among the pages of the manuscript, with the scale written in Russian (1 cm to 1 on the x axis, 1 cm to 0.1 on the y axis). The bold curve rises to its highest point, marked 4/27A², at x = 3/2 A. The peak is the dividing line of the paper: where λ/3c² lies against it decides whether the cubic under Friedmann's square root has positive roots, and so whether the world grows for ever, starts from a finite radius or swings from a point and back. At the peak itself sits Einstein's static world.",
          he: "דף מצויר ביד בין דפי כתב היד, עם קנה מידה ברוסית (סנטימטר אחד לכל יחידה בציר x, סנטימטר אחד לכל 0.1 בציר y). העקומה המודגשת עולה לשיאה, המסומן ‎4/27A²‎, בנקודה ‎x = 3/2 A‎. השיא הוא קו פרשת המים של המאמר: המקום של ‎λ/3c²‎ ביחס אליו קובע אם לפולינום ממעלה שלישית שמתחת לשורש של פרידמן יש שורשים חיוביים, ולכן אם העולם גדל לעד, מתחיל מרדיוס סופי או נע מנקודה וחזרה אליה. בשיא עצמו נמצא העולם הסטטי של איינשטיין.",
        },
        alt: {
          en: "A hand-drawn graph in ink on brown paper: x and y axes, a thin curve with a tall sharp peak near x = 1, a bold curve peaking lower at x = 3/2 A with a dashed line to the label 4/27A² on the y axis, a third curve rising from below, and the handwritten note Масштаб with the scales of both axes.",
          he: "גרף מצויר ביד בדיו על נייר חום: צירי x ו־y, עקומה דקה עם שיא גבוה וחד ליד x = 1, עקומה מודגשת ששיאה נמוך יותר ב־x = 3/2 A עם קו מקווקו אל התווית 4/27A² בציר y, עקומה שלישית שעולה מלמטה, והערה בכתב יד Масштаб עם קני המידה של שני הצירים.",
        },
      }),
      figure("alexander-friedmann/manuscript-last-page-1922.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "The last page, with the crossed-out age of the world", he: "העמוד האחרון, עם גיל העולם המחוק" },
        caption: {
          en: "The top of the last page of the typescript, signed A. Friedmann, Professor of Mechanics at the Petrograd Polytechnic Institute, Petrograd, 29 May 1922. The struck-out line gave an age of the world of the order of 10¹² years, with λ = 10⁻³⁷. In the printed paper this became a period of the world of about ten billion years, for λ = 0 and a mass of 5 × 10²¹ suns. The sentence that survives reads: these figures can of course have only an illustrative value.",
          he: "החלק העליון של העמוד האחרון של כתב היד, חתום א. פרידמן, פרופסור למכניקה במכון הפוליטכני של פטרוגרד, פטרוגרד, 29 במאי 1922. השורה המחוקה נתנה לעולם גיל מסדר גודל של ‎10¹²‎ שנים, עם ‎λ = 10⁻³⁷‎. במאמר המודפס זה הפך למחזור של העולם של כעשרה מיליארד שנים, עבור ‎λ = 0‎ ומסה של ‎5 × 10²¹‎ שמשות. המשפט שנשאר אומר: למספרים האלה יכול להיות, כמובן, רק ערך להמחשה.",
        },
        alt: {
          en: "The top of a typewritten page numbered 11: one line struck through in violet ink, a short typed sentence below it, a violet signature А. Фридман above two typed lines giving his title, and at the left Петроград, 29 мая 1922 года.",
          he: "החלק העליון של דף מודפס שמספרו 11: שורה אחת מחוקה בדיו סגולה, מתחתיה משפט מודפס קצר, חתימה סגולה А. Фридман מעל שתי שורות מודפסות עם תוארו, ומשמאל Петроград, 29 мая 1922 года.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\frac{R'^2}{R^2} + \\frac{2R''}{R} + \\frac{c^2}{R^2} - \\lambda = 0, \\qquad \\frac{3R'^2}{R^2} + \\frac{3c^2}{R^2} - \\lambda = \\kappa c^2 \\rho",
        text: {
          en: "The two equations of the 1922 paper, close to Friedmann's own notation. R is the radius of curvature of a uniformly curved, closed space, now allowed to depend on time; the primes are derivatives with respect to time, ρ is the density of matter, λ the cosmological constant and κ = 8πG/c², which he took as 1.87 × 10⁻²⁷ cm/g. Setting R′ = R″ = 0 gives back Einstein's static world. Today they are called the Friedmann equations.",
          he: "שתי המשוואות של המאמר מ־1922, קרוב לכתיב של פרידמן עצמו. R הוא רדיוס העקמומיות של מרחב סגור בעל עקמומיות אחידה, שמעתה מותר לו להשתנות עם הזמן; התגים הם נגזרות לפי הזמן, ρ צפיפות החומר, λ הקבוע הקוסמולוגי ו־‎κ = 8πG/c²‎, שאותו לקח כ־‎1.87 × 10⁻²⁷‎ ס״מ לגרם. אם מציבים ‎R′ = R″ = 0‎ חוזרים לעולם הסטטי של איינשטיין. היום הן נקראות משוואות פרידמן.",
        },
        topic: { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      },
      {
        tex: "\\frac{1}{c^2}\\left(\\frac{dR}{dt}\\right)^2 = \\frac{A - R + \\frac{\\lambda}{3c^2}R^3}{R}, \\qquad A = \\frac{\\kappa M}{6\\pi^2}",
        text: {
          en: "Friedmann integrated the first equation once and found this law for the speed at which the radius changes. The constant A is fixed by the total mass M of the closed universe (its volume is 2π²R³). Everything in the paper follows from the cubic in the numerator: the world can exist only where it is positive, so its roots decide how R can move.",
          he: "פרידמן ביצע אינטגרציה אחת למשוואה הראשונה ומצא את החוק הזה למהירות שבה הרדיוס משתנה. הקבוע A נקבע בידי המסה הכוללת M של היקום הסגור (נפחו ‎2π²R³‎). כל מה שבמאמר נובע מהפולינום ממעלה שלישית שבמונה: העולם יכול להתקיים רק היכן שהוא חיובי, ולכן השורשים שלו קובעים איך R יכול לנוע.",
        },
        topic: { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      },
      {
        tex: "\\lambda_{\\text{crit}} = \\frac{4c^2}{9A^2}, \\qquad R_E = \\frac{3A}{2}",
        text: {
          en: "The dividing value of the cosmological constant. Above it the world expands for ever from a point, first slowing and then speeding up: his monotone world of the first kind. Below it, and for any negative λ, there is a periodic world that grows from a point and shrinks back, and for positive λ also a monotone world of the second kind that expands from a finite radius. At exactly this value the cubic has a double root at R = 3A/2, the radius of Einstein's static universe.",
          he: "הערך המפריד של הקבוע הקוסמולוגי. מעליו העולם מתפשט לעד מנקודה, תחילה מאט ואחר כך מאיץ: ״העולם המונוטוני מהסוג הראשון״ שלו. מתחתיו, וגם לכל λ שלילי, יש עולם מחזורי שגדל מנקודה ומתכווץ חזרה, ועבור λ חיובי גם ״עולם מונוטוני מהסוג השני״ שמתפשט מרדיוס סופי. בדיוק בערך הזה לפולינום יש שורש כפול ב־‎R = 3A/2‎, הרדיוס של היקום הסטטי של איינשטיין.",
        },
        topic: { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      },
      {
        tex: "t_\\pi \\approx \\frac{\\pi A}{c} = \\frac{\\kappa M}{6\\pi c}",
        text: {
          en: "The period of the periodic world when λ is small, the time for space to grow from a point to its largest radius and shrink back. With λ = 0 and a mass of 5 × 10²¹ suns Friedmann wrote that it comes to the order of ten billion years. In 2013 the historian Ari Belenkiy redid the sum with the same numbers and got only about one billion; where the factor came from is not known. Friedmann himself added that the figures could only illustrate.",
          he: "המחזור של העולם המחזורי כאשר λ קטן: הזמן שבו המרחב גדל מנקודה עד לרדיוס הגדול ביותר שלו ומתכווץ חזרה. עבור ‎λ = 0‎ ומסה של ‎5 × 10²¹‎ שמשות כתב פרידמן שהמחזור מגיע לסדר גודל של עשרה מיליארד שנים. ב־2013 חזר ההיסטוריון ארי בלנקי על החישוב באותם מספרים וקיבל רק כמיליארד; לא ידוע מאין בא ההפרש. פרידמן עצמו הוסיף שהמספרים יכולים רק להמחיש.",
        },
        topic: { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      },
      {
        tex: "\\frac{1}{c^2}\\left(\\frac{dR}{dt}\\right)^2 = \\frac{A + R + \\frac{\\lambda}{3c^2}R^3}{R}",
        text: {
          en: "The same law in the 1924 paper, for a space of constant negative curvature. Only the sign of R in the numerator changes, but the space is now infinite and holds an infinite mass. Friedmann concluded that Einstein's equations alone cannot tell whether the universe is finite or infinite.",
          he: "אותו חוק במאמר מ־1924, למרחב בעל עקמומיות שלילית קבועה. רק הסימן של R במונה משתנה, אבל המרחב כעת אינסופי ומכיל מסה אינסופית. פרידמן הסיק שמשוואות איינשטיין לבדן אינן יכולות לקבוע אם היקום סופי או אינסופי.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      },
      {
        tex: "\\left(\\frac{\\dot a}{a}\\right)^{2} = \\frac{8\\pi G}{3}\\rho - \\frac{k c^{2}}{a^{2}} + \\frac{\\Lambda c^{2}}{3}",
        text: {
          en: "The first Friedmann equation as it is written today, with the scale factor a in place of the radius. The sign k of the curvature joins his two papers in one line: k = +1 is the closed space of 1922, k = −1 the open space of 1924, and k = 0, flat space, was added by Einstein and de Sitter in 1932.",
          he: "משוואת פרידמן הראשונה כפי שכותבים אותה היום, עם גורם הקנה מידה a במקום הרדיוס. הסימן k של העקמומיות מאחד את שני המאמרים שלו בשורה אחת: ‎k = +1‎ הוא המרחב הסגור של 1922, ‎k = −1‎ המרחב הפתוח של 1924, ואת ‎k = 0‎, מרחב שטוח, הוסיפו איינשטיין ודה סיטר ב־1932.",
        },
        topic: { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      },
    ],
    table: {
      title: { en: "How old is the world? Friedmann's illustrative numbers", he: "בן כמה העולם? המספרים להמחשה של פרידמן" },
      intro: {
        en: "Friedmann gave his numbers only as illustrations, without astronomical data to decide which world is ours. The 2013 row is a recomputation of his printed sum; the last row is a modern measurement.",
        he: "פרידמן נתן את המספרים שלו רק להמחשה, בלי נתונים אסטרונומיים שיכריעו איזה עולם הוא שלנו. השורה של 2013 היא חישוב חוזר של הסכום המודפס שלו; השורה האחרונה היא מדידה מודרנית.",
      },
      header: [
        { en: "Where", he: "היכן" },
        { en: "Year", he: "שנה" },
        { en: "Assumption", he: "הנחה" },
        { en: "Result", he: "תוצאה" },
      ],
      rows: [
        [{ en: "Typed manuscript, last page (crossed out)", he: "כתב היד המודפס, העמוד האחרון (מחוק)" }, "1922", "λ = 10⁻³⁷", { en: "Age of the world of the order of 10¹² years", he: "גיל העולם מסדר גודל של ‎10¹²‎ שנים" }],
        [{ en: "Zeitschrift für Physik, vol. 10", he: "Zeitschrift für Physik, כרך 10" }, "1922", { en: "λ = 0, mass 5 × 10²¹ suns", he: "‎λ = 0‎, מסה של ‎5 × 10²¹‎ שמשות" }, { en: "Period of the world about 10 billion years", he: "מחזור העולם כעשרה מיליארד שנים" }],
        [{ en: "Belenkiy, recomputing the printed sum", he: "בלנקי, חישוב חוזר של הסכום המודפס" }, "2013", { en: "λ = 0, mass 5 × 10²¹ suns", he: "‎λ = 0‎, מסה של ‎5 × 10²¹‎ שמשות" }, { en: "About 1 billion years", he: "כמיליארד שנים" }],
        [{ en: "The World as Space and Time", he: "״העולם כמרחב וכזמן״" }, "1923", { en: "A world grown from a point", he: "עולם שגדל מנקודה" }, { en: "Time since the creation of the world: tens of billions of years", he: "הזמן מאז בריאת העולם: עשרות מיליארדי שנים" }],
        [{ en: "Planck satellite (modern)", he: "הלוויין פלאנק (מודרני)" }, "2013", { en: "Measured, cosmic microwave background", he: "מדידה, קרינת הרקע הקוסמית" }, { en: "Age of the universe 13.82 billion years", he: "גיל היקום 13.82 מיליארד שנים" }],
      ],
    },
    links: [
      {
        url: "https://lorentz.leidenuniv.nl/history/Friedmann_archive/",
        label: { en: "The Friedmann archive: the 1922 typescript, his letters to Ehrenfest and English translations", he: "ארכיון פרידמן: כתב היד מ־1922, מכתביו לארנפסט ותרגומים לאנגלית" },
        publisher: "Instituut-Lorentz, Leiden University",
      },
      {
        url: "https://doi.org/10.1007/BF01332580",
        label: { en: "Über die Krümmung des Raumes, Zeitschrift für Physik 10 (1922)", he: "״על עקמומיות המרחב״, Zeitschrift für Physik כרך 10 (1922)" },
        publisher: "Springer",
      },
      {
        url: "https://doi.org/10.1007/BF01328280",
        label: { en: "Über die Möglichkeit einer Welt mit konstanter negativer Krümmung des Raumes, Zeitschrift für Physik 21 (1924)", he: "״על האפשרות של עולם בעל עקמומיות שלילית קבועה של המרחב״, Zeitschrift für Physik כרך 21 (1924)" },
        publisher: "Springer",
      },
      {
        url: "https://doi.org/10.1007/BF01328424",
        label: { en: "Einstein's objection, Zeitschrift für Physik 11 (1922)", he: "ההשגה של איינשטיין, Zeitschrift für Physik כרך 11 (1922)" },
        publisher: "Springer",
      },
      {
        url: "https://doi.org/10.1007/BF01327395",
        label: { en: "Einstein's retraction, Zeitschrift für Physik 16 (1923)", he: "החזרה של איינשטיין, Zeitschrift für Physik כרך 16 (1923)" },
        publisher: "Springer",
      },
      {
        url: "https://doi.org/10.1023/A:1026751225741",
        label: { en: "On the curvature of space, the 1922 paper in English, General Relativity and Gravitation 31 (1999)", he: "המאמר מ־1922 בתרגום לאנגלית, General Relativity and Gravitation כרך 31 (1999)" },
        publisher: "Springer",
      },
      {
        url: "https://www.mathnet.ru/eng/ufn12049",
        label: { en: "The 1922 paper in Russian, from his typescript, Uspekhi Fizicheskikh Nauk 80 (1963)", he: "המאמר מ־1922 ברוסית, לפי כתב היד שלו, Uspekhi Fizicheskikh Nauk כרך 80 (1963)" },
        publisher: "Uspekhi Fizicheskikh Nauk, via Math-Net.Ru",
      },
      {
        url: "https://ufn.ru/ufn88/ufn88_7/ufn887d.pdf",
        label: { en: "V. Ya. Frenkel', a biographical essay with his full bibliography, Soviet Physics Uspekhi 31 (1988)", he: "ו׳ י׳ פרנקל, מסה ביוגרפית עם רשימת כתביו המלאה, Soviet Physics Uspekhi כרך 31 (1988)" },
        publisher: "Uspekhi Fizicheskikh Nauk",
      },
      {
        url: "https://arxiv.org/abs/1302.1498",
        label: { en: "Ari Belenkiy, Alexander Friedman and the origins of modern cosmology (2013)", he: "ארי בלנקי, אלכסנדר פרידמן וראשית הקוסמולוגיה המודרנית (2013)" },
        publisher: "Astronomical Society of the Pacific, via arXiv",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Friedmann/",
        label: { en: "Alexander Friedmann, a biography in the MacTutor History of Mathematics archive", he: "אלכסנדר פרידמן, ביוגרפיה בארכיון MacTutor לתולדות המתמטיקה" },
        publisher: "University of St Andrews",
      },
    ],
    terms: ["friedmann-equations", "flrw-metric", "scale-factor", "cosmological-constant", "einstein-field-equations", "singularity", "hubble-constant", "cosmological-redshift", "critical-density"],
  },

  "joseph-louis-lagrange": {
    figures: [
      figure("joseph-louis-lagrange/mechanique-analitique-1788.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Méchanique analitique, 1788", he: "״מכניקה אנליטית״ (Méchanique analitique), 1788" },
        caption: {
          en: "The title page of the first edition, printed in Paris early in 1788 by the widow Desaint, in the old spelling Méchanique analitique. Lagrange had written it in Berlin; Legendre read the proofs. It names him as a member of the academies of Paris, Berlin, St Petersburg and Turin.",
          he: "שער המהדורה הראשונה, שנדפסה בפריז בתחילת 1788 אצל אלמנת דזן (Desaint), בכתיב הישן Méchanique analitique. לגראנז׳ כתב את הספר בברלין, ולז׳נדר הגיה אותו. בשער הוא מוצג כחבר האקדמיות של פריז, ברלין, סנקט פטרבורג וטורינו.",
        },
        alt: {
          en: "A printed French title page: MÉCHANIQUE ANALITIQUE; Par M. DE LA GRANGE, de l'Académie des Sciences de Paris, de celles de Berlin, de Pétersbourg, de Turin, &c. A flower ornament, two library stamps, then A PARIS, Chez la Veuve Desaint, Libraire, rue du Foin S. Jacques, M. DCC. LXXXVIII.",
          he: "שער מודפס בצרפתית: MÉCHANIQUE ANALITIQUE; Par M. DE LA GRANGE, de l'Académie des Sciences de Paris, de celles de Berlin, de Pétersbourg, de Turin, &c. מתחת עיטור פרחים ושתי חותמות של ספרייה, ואחריהם A PARIS, Chez la Veuve Desaint, Libraire, rue du Foin S. Jacques, M. DCC. LXXXVIII.",
        },
        term: "lagrangian",
      }),
      figure("joseph-louis-lagrange/no-figures-preface-1788.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "\"No figures in this work\"", he: "״לא יימצאו בספר הזה שרטוטים״" },
        caption: {
          en: "Page vi of the Avertissement (foreword) of the 1788 edition: \"One will not find figures in this work. The methods that I expound require neither constructions, nor geometrical or mechanical arguments, but only algebraic operations, subject to a regular and uniform course. Those who love analysis will see with pleasure mechanics become a new branch of it.\"",
          he: "עמוד vi של ההקדמה (Avertissement) במהדורת 1788: ״לא יימצאו בספר הזה שרטוטים. השיטות שאני מציג אינן דורשות בניות, ולא נימוקים גאומטריים או מכניים, אלא רק פעולות אלגבריות הנתונות למהלך סדיר ואחיד. מי שאוהב את האנליזה יראה בהנאה איך המכניקה נעשית ענף חדש שלה.״",
        },
        alt: {
          en: "A printed French page headed vj AVERTISSEMENT. Its second paragraph begins: On ne trouvera point de Figures dans cet Ouvrage.",
          he: "עמוד מודפס בצרפתית שבראשו vj AVERTISSEMENT. הפסקה השנייה בו נפתחת במילים: On ne trouvera point de Figures dans cet Ouvrage.",
        },
        term: "generalised-coordinates",
      }),
      figure("joseph-louis-lagrange/poids-et-mesures-1793.avif", {
        beside: "biography",
        at: 6,
        title: { en: "On weights and measures, 1793", he: "״על המשקלות והמידות״, 1793" },
        caption: {
          en: "Sur l'uniformité et le système général des poids et mesures (On the uniformity and the general system of weights and measures), printed by the Imprimerie nationale in Paris in 1793. It joins the report and draft decree that the deputy Arbogast presented to the National Convention for the Committee of Public Instruction with the report made to the Academy of Sciences by Borda, Lagrange and Monge, dated July 1793, Year II of the Republic.",
          he: "Sur l'uniformité et le système général des poids et mesures (״על האחידות ועל השיטה הכללית של המשקלות והמידות״), שנדפס בפריז בדפוס הלאומי ב־1793. החוברת מצרפת את הדוח ואת הצעת הצו שהציג הציר ארבוגסט לאספה הלאומית (הקונבנט) בשם הוועדה לחינוך ציבורי, לדוח שהגישו בורדה, לגראנז׳ ומונז׳ לאקדמיה למדעים, מיולי 1793, השנה השנייה לרפובליקה.",
        },
        alt: {
          en: "A grey microfilm copy of a printed French title page: SUR L'UNIFORMITÉ ET LE SYSTÈME GÉNÉRAL DES POIDS ET MESURES. RAPPORT ET PROJET DE DÉCRET ... PAR LE CITOYEN ARBOGAST ... ET RAPPORT FAIT A L'ACADÉMIE DES SCIENCES par les citoyens BORDA, LAGRANGE ET MONGE. Juillet 1793. A PARIS, DE L'IMPRIMERIE NATIONALE, 1793.",
          he: "צילום מיקרופילם אפור של שער מודפס בצרפתית: SUR L'UNIFORMITÉ ET LE SYSTÈME GÉNÉRAL DES POIDS ET MESURES. RAPPORT ET PROJET DE DÉCRET ... PAR LE CITOYEN ARBOGAST ... ET RAPPORT FAIT A L'ACADÉMIE DES SCIENCES par les citoyens BORDA, LAGRANGE ET MONGE. Juillet 1793. A PARIS, DE L'IMPRIMERIE NATIONALE, 1793.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\frac{d}{dt}\\frac{\\partial T}{\\partial \\dot q_{i}} - \\frac{\\partial T}{\\partial q_{i}} + \\frac{\\partial V}{\\partial q_{i}} = 0",
        text: {
          en: "Lagrange's equations of motion, in modern notation. The q's are any quantities that fix the position of a system, whatever suits the problem: angles, lengths, the coordinates of a planet. T is what later physics calls the kinetic energy and V the potential energy, so one equation per coordinate gives the whole motion without drawing a single force. Constraints, such as a rod of fixed length, disappear by the choice of coordinates. Euler's 1744 condition for the best curve has the same shape; see his page.",
          he: "משוואות התנועה של לגראנז׳, בסימון מודרני. ה־q הם גדלים כלשהם שקובעים את מצב המערכת, מה שמתאים לבעיה: זוויות, אורכים, הקואורדינטות של כוכב לכת. T היא מה שהפיזיקה המאוחרת קוראת לו אנרגיה קינטית ו־V האנרגיה הפוטנציאלית, כך שמשוואה אחת לכל קואורדינטה נותנת את כל התנועה בלי לשרטט אף כוח. אילוצים, כמו מוט באורך קבוע, נעלמים מעצמם בבחירת הקואורדינטות. לתנאי שמצא אוילר ב־1744 לעקומה המיטבית יש אותה צורה; ראו את הדף שלו.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-lagrangian" },
      },
      {
        tex: "\\sum_{i} \\left(\\mathbf{F}_{i} - m_{i}\\,\\ddot{\\mathbf{r}}_{i}\\right)\\cdot\\delta\\mathbf{r}_{i} = 0",
        text: {
          en: "The general formula of dynamics, in modern vector form. In 1782 Lagrange described his treatise as based uniquely on the principle of virtual velocities: a system is in balance when the forces do no work on any small displacement δr that the constraints allow. Following d'Alembert, he added the inertia of each mass, −m r̈, as one more force, which turns the rule of statics into a rule for motion. Lagrange's equations follow from it.",
          he: "הנוסחה הכללית של הדינמיקה, בניסוח וקטורי מודרני. ב־1782 תיאר לגראנז׳ את ספרו כבנוי כולו על עקרון המהירויות הווירטואליות: מערכת נמצאת בשיווי משקל כשהכוחות אינם עושים עבודה בשום הזזה קטנה δr שהאילוצים מתירים. בעקבות ד׳אלמבר הוסיף את ההתמד של כל מסה, ‎−m r̈‎, ככוח נוסף, וכך הפך את כלל הסטטיקה לכלל של תנועה. משוואות לגראנז׳ נובעות ממנו.",
        },
      },
      {
        tex: "\\delta \\int \\sum_{i} m_{i}\\, v_{i}\\, ds_{i} = 0",
        text: {
          en: "The principle of least action as Lagrange used it in his early dynamics. At the end of the Methodus inveniendi of 1744 Euler had shown that a body moving under a central force follows the path along which the integral of its speed times the element of path is least or greatest. In 1756 Lagrange extended this to any system of bodies, and in a memoir printed in the Mélanges de Turin in 1762 he made it, together with the conservation of vis viva, the foundation of dynamics.",
          he: "עקרון הפעולה המינימלית כפי שלגראנז׳ השתמש בו בדינמיקה המוקדמת שלו. בסוף הספר Methodus inveniendi משנת 1744 הראה אוילר שגוף הנע תחת כוח מרכזי הולך במסלול שבו האינטגרל של מהירותו כפול אלמנט המסלול הוא הקטן או הגדול ביותר. ב־1756 הרחיב לגראנז׳ את הקביעה לכל מערכת של גופים, ובחיבור שנדפס ב־1762 בכתב העת של טורינו עשה אותה, יחד עם שימור ה״כוח החי״ (vis viva), ליסוד הדינמיקה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
      },
      {
        tex: "\\frac{M_{1}}{M_{2}} > 24.96",
        text: {
          en: "In 1772 Lagrange showed that three bodies of any masses can turn together keeping their shape, either in a line or at the corners of an equilateral triangle. Whether a small body set at a triangle point stays there is a separate question, answered later: only if the larger of the two main bodies outweighs the smaller by more than about 25 times. The Sun and Jupiter pass this test easily, and the triangle points of Jupiter's orbit hold swarms of asteroids, the Trojans; the first was found in 1906.",
          he: "ב־1772 הראה לגראנז׳ ששלושה גופים בעלי מסות כלשהן יכולים להסתובב יחד ולשמור על צורתם, בקו ישר או בקודקודים של משולש שווה צלעות. אם גוף קטן שמונח בנקודת המשולש יישאר בה, זו שאלה נפרדת, שנפתרה מאוחר יותר: רק אם הגדול מבין שני הגופים העיקריים כבד מהקטן פי 25 בערך או יותר. השמש וצדק עומדים בתנאי הזה בקלות, ונקודות המשולש במסלולו של צדק מחזיקות נחילים של אסטרואידים, הטרויאנים; הראשון שבהם התגלה ב־1906.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "tides-and-three-body" },
      },
    ],
    table: {
      title: { en: "The five Lagrange points of the Sun and Earth, today", he: "חמש נקודות לגראנז׳ של השמש וכדור הארץ, היום" },
      intro: {
        en: "Modern values, from NASA and ESA. The three points on the Sun–Earth line are unstable: a spacecraft there drifts away within weeks unless it fires its thrusters. The two triangle points are stable.",
        he: "ערכים מודרניים, לפי נאס״א וסוכנות החלל האירופית. שלוש הנקודות שעל הקו בין השמש לכדור הארץ אינן יציבות: חללית שנמצאת בהן נסחפת משם בתוך שבועות אם אינה מפעילה את המנועים. שתי נקודות המשולש יציבות.",
      },
      header: [
        { en: "Point", he: "נקודה" },
        { en: "Where", he: "מיקום" },
        { en: "Stable", he: "יציבה" },
        { en: "Used by", he: "בשימוש" },
      ],
      rows: [
        ["L1", { en: "1.5 million km from Earth, towards the Sun", he: "1.5 מיליון ק״מ מכדור הארץ, לכיוון השמש" }, { en: "No", he: "לא" }, "SOHO"],
        ["L2", { en: "1.5 million km from Earth, away from the Sun", he: "1.5 מיליון ק״מ מכדור הארץ, בכיוון הרחק מהשמש" }, { en: "No", he: "לא" }, "WMAP, Planck, Gaia, James Webb"],
        ["L3", { en: "On Earth's orbit, always hidden behind the Sun", he: "על מסלול כדור הארץ, מוסתרת תמיד מאחורי השמש" }, { en: "No", he: "לא" }, "—"],
        ["L4", { en: "Apex of an equilateral triangle, leading Earth", he: "קודקוד של משולש שווה צלעות, לפני כדור הארץ במסלולו" }, { en: "Yes", he: "כן" }, { en: "A Trojan asteroid, confirmed by WISE in 2010", he: "אסטרואיד טרויאני, שאושר בטלסקופ WISE ב־2010" }],
        ["L5", { en: "Apex of the other triangle, trailing Earth", he: "קודקוד המשולש השני, אחרי כדור הארץ במסלולו" }, { en: "Yes", he: "כן" }, "—"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/bub_gb_057Lfb_fsQMC",
        label: { en: "Méchanique analitique (Paris, 1788), the first edition, a scanned copy", he: "Méchanique analitique (פריז, 1788), המהדורה הראשונה, עותק סרוק" },
        publisher: "National Library of Naples, via Internet Archive",
      },
      {
        url: "https://archive.org/details/mcaniqueanalyt01lagr",
        label: { en: "Mécanique analytique, second edition, volume 1 (Paris, 1811), a scanned copy", he: "Mécanique analytique, מהדורה שנייה, כרך 1 (פריז, 1811), עותק סרוק" },
        publisher: "Thomas Fisher Rare Book Library, University of Toronto, via Internet Archive",
      },
      {
        url: "https://archive.org/details/uvresdelagrange06lagr",
        label: { en: "Œuvres de Lagrange, volume 6, with the Essai sur le problème des trois corps (1772) from page 229", he: "Œuvres de Lagrange, כרך 6, ובו ״מסה על בעיית שלושת הגופים״ (1772) מעמוד 229" },
        publisher: "Boston College Libraries, via Internet Archive",
      },
      {
        url: "https://gallica.bnf.fr/ark:/12148/bpt6k487777",
        label: { en: "Sur l'uniformité et le système général des poids et mesures (1793), with the report of Borda, Lagrange and Monge", he: "״על האחידות ועל השיטה הכללית של המשקלות והמידות״ (1793), עם הדוח של בורדה, לגראנז׳ ומונז׳" },
        publisher: "Bibliothèque nationale de France, Gallica",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Lagrange/",
        label: { en: "Joseph-Louis Lagrange, a biography in the MacTutor History of Mathematics archive", he: "ז׳וזף־לואי לגראנז׳, ביוגרפיה בארכיון MacTutor לתולדות המתמטיקה" },
        publisher: "University of St Andrews",
      },
      {
        url: "https://science.nasa.gov/resource/what-is-a-lagrange-point/",
        label: { en: "What is a Lagrange point? The five points and the spacecraft parked at them", he: "מהי נקודת לגראנז׳? חמש הנקודות והחלליות שחונות בהן" },
        publisher: "NASA",
      },
    ],
    terms: ["lagrangian", "lagrange-points", "euler-lagrange-equations", "generalised-coordinates", "constraint", "principle-of-least-action", "libration", "tautochrone", "normal-modes"],
  },
  "lord-kelvin": {
    figures: [
      figure("lord-kelvin/mirror-galvanometer-1858.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Thomson's mirror galvanometer, 1858", he: "גלוונומטר המראה של תומסון, 1858" },
        caption: {
          en: "A mirror galvanometer of 1858 made by James White of Glasgow, in the Science Museum, London. Inside the coil hangs a tiny mirror with a magnet on its back. The faintest current through the coil turns the magnet, and a beam of light reflected from the mirror moves along a distant scale: a pointer that weighs nothing. The museum calls it the only instrument sensitive enough to detect reliably the first transatlantic telegraph messages.",
          he: "גלוונומטר מראה מ־1858, מעשה ידיו של ג׳יימס וייט מגלאזגו, במוזיאון המדע בלונדון. בתוך הסליל תלויה מראה זעירה ועל גבה מגנט. הזרם הקלוש ביותר בסליל מסובב את המגנט, וקרן אור המוחזרת מהמראה נעה לאורך סרגל מרוחק: מחוג שאין לו משקל. המוזיאון מתאר אותו כמכשיר היחיד שהיה רגיש דיו כדי לקלוט באמינות את הודעות הטלגרף הטרנס־אטלנטיות הראשונות.",
        },
        alt: {
          en: "A round wooden base on brass levelling screws, with a row of brass terminals and a horizontal cylindrical coil wrapped in dark material, open at one end.",
          he: "בסיס עגול מעץ על ברגי פילוס מפליז, ועליו שורה של הדקי פליז וסליל גלילי שוכב, עטוף בחומר כהה ופתוח בקצהו האחד.",
        },
      }),
      figure("lord-kelvin/compass-card.avif", {
        beside: "biography",
        at: 6,
        title: { en: "The card of Thomson's compass", he: "ורד הרוחות של המצפן של תומסון" },
        caption: {
          en: "Plan and section of the card of Thomson's compass, from the ninth edition of the Encyclopaedia Britannica. Eight or twelve thin magnets, two to three inches long, hang on silk threads from a rim of aluminium, so that the weight is at the edge: the card of a ten-inch compass, needles included, weighed 178 grains, about 11.5 grams. With its weight at the rim the card swings with a long period and is very steady. The iron globe B beside the bowl corrects the error caused by the ship's own iron.",
          he: "מבט מלמעלה וחתך של ורד הרוחות במצפן של תומסון, מתוך המהדורה התשיעית של האנציקלופדיה בריטניקה. שמונה או שתים־עשרה מחטים מגנטיות דקות, באורך שניים עד שלושה אינץ׳, תלויות בחוטי משי משפה של אלומיניום, כך שהמשקל מרוכז בשוליים: ורד הרוחות של מצפן בקוטר עשרה אינץ׳, כולל המחטים, שקל 178 גרעינים, כ־11.5 גרם. כשהמשקל בשפה, ורד הרוחות מתנודד במחזור ארוך, ולכן הוא יציב מאוד. כדור הברזל B שליד הקערה מתקן את הסטייה שגורם הברזל של הספינה עצמה.",
        },
        alt: {
          en: "A line engraving seen from above: a round compass card with thin needles crossing the centre inside a square case, a hatched hood holding a ball labelled B at the top, and a cross-section of the card at the bottom.",
          he: "תחריט קווי במבט מלמעלה: ורד רוחות עגול שמחטים דקות חוצות את מרכזו, בתוך תיבה מרובעת, מכסה מקווקו ובו כדור המסומן B בראש התמונה, וחתך של ורד הרוחות בתחתיתה.",
        },
      }),
      figure("lord-kelvin/siphon-recorder.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "The siphon recorder in its first form", he: "רשם הסיפון בצורתו הראשונה" },
        caption: {
          en: "Thomson's siphon recorder as drawn in the Encyclopaedia Britannica of 1911, in the original form patented in 1867. The cable current flows through a light coil hung between the electromagnets M, M, and the coil turns a fine glass siphon whose short end dips into an ink bottle. The small electrical machine E on top electrifies the ink, so that it falls from the siphon in tiny drops onto a paper strip drawn past at a steady rate, leaving a wavy line: swings to one side or the other of the centre line are the dots and dashes of Morse code.",
          he: "רשם הסיפון של תומסון כפי שצויר באנציקלופדיה בריטניקה של 1911, בצורתו המקורית שעליה ניתן הפטנט ב־1867. זרם הכבל עובר בסליל קל התלוי בין האלקטרומגנטים M, M, והסליל מסובב סיפון דק מזכוכית שקצהו הקצר טבול בבקבוק דיו. המכונה החשמלית הקטנה E שלמעלה מטעינה את הדיו, כך שהיא נוטפת מהסיפון בטיפות זעירות על רצועת נייר הנמשכת בקצב קבוע, ומשאירה קו גלי: סטיות לצד זה או לצד אחר של קו האמצע הן הנקודות והקווים של צופן מורס.",
        },
        alt: {
          en: "An engraving of a bench instrument: a glass dome on top holding a small wheel marked E, two long horizontal electromagnets below it, a thin vertical siphon in the middle and a reel of paper tape at the right.",
          he: "תחריט של מכשיר שולחני: כיפת זכוכית בראשו ובה גלגל קטן המסומן E, שני אלקטרומגנטים ארוכים ושוכבים מתחתיה, סיפון אנכי דק באמצע וגליל של סרט נייר מימין.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\frac{Q_{\\text{c}}}{Q_{\\text{h}}} = \\frac{T_{\\text{c}}}{T_{\\text{h}}}",
        text: {
          en: "Absolute temperature in the form Thomson gave it with Joule in 1854: in a reversible Carnot engine, the heat given up to the cold body and the heat taken from the hot one are in the ratio of their absolute temperatures. The definition needs no mercury, no air and no particular substance, only the engine. In their paper the freezing point of water came out at about 273.7 on this scale.",
          he: "הטמפרטורה המוחלטת בצורה שנתן לה תומסון עם ג׳ול ב־1854: במנוע קרנו הפיך, היחס בין החום שנמסר לגוף הקר לחום שנלקח מהגוף החם שווה ליחס בין הטמפרטורות המוחלטות שלהם. ההגדרה אינה צריכה כספית, אוויר או חומר מסוים כלשהו, רק את המנוע. במאמרם יצאה נקודת הקפיאה של המים בערך 273.7 בסולם הזה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
      },
      {
        tex: "\\eta = \\frac{W}{Q_{\\text{h}}} = 1 - \\frac{T_{\\text{c}}}{T_{\\text{h}}}",
        text: {
          en: "The largest fraction of the heat drawn from the hot body that any engine can turn into work. It would reach 1 only with the cold body at absolute zero, so no engine turns all its heat into work. Thomson's axiom of 1851 says the same in words: no mechanical effect can be got from matter by cooling it below the coldest of the surrounding objects.",
          he: "החלק הגדול ביותר של החום הנלקח מהגוף החם שמנוע כלשהו יכול להפוך לעבודה. הוא היה מגיע ל־1 רק אילו הגוף הקר היה באפס המוחלט, ולכן שום מנוע אינו הופך את כל החום שלו לעבודה. האקסיומה של תומסון מ־1851 אומרת את אותו הדבר במילים: אי אפשר להפיק פעולה מכנית מחומר על ידי קירורו מתחת לקר שבעצמים הסובבים אותו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
      },
      {
        tex: "T\\,[\\text{K}] = t\\,[{}^{\\circ}\\text{C}] + 273.15",
        text: {
          en: "The kelvin is the same size as the Celsius degree, but its zero is absolute zero, −273.15 °C. From 1954 the scale was fixed by giving the triple point of water exactly 273.16 K; since the revision of the SI approved in November 2018 the kelvin has been defined by fixing the Boltzmann constant at 1.380 649 × 10⁻²³ J/K.",
          he: "הקלווין שווה בגודלו למעלת צלזיוס, אבל האפס שלו הוא האפס המוחלט, ‎−273.15 °C. מ־1954 נקבע הסולם כך שלנקודה המשולשת של המים ניתנו בדיוק 273.16 K; מאז תיקון מערכת היחידות הבין־לאומית שאושר בנובמבר 2018, הקלווין מוגדר על ידי קביעת ערכו של קבוע בולצמן ל־‎1.380 649 × 10⁻²³ J/K.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      },
      {
        tex: "c\\,k\\,\\frac{\\partial v}{\\partial t} = \\frac{\\partial^{2} v}{\\partial x^{2}},\\qquad t_{\\text{signal}} \\propto k\\,c\\,l^{2}",
        text: {
          en: "Thomson's equation for a submarine cable, from his letter to Stokes of 28 October 1854: v is the voltage at a distance x along the wire, c the capacity and k the resistance per unit length. It is the equation of heat flowing along a bar, and its solutions show that the time a signal needs to build up at the far end grows as kcl², the square of the length l: a cable four times as long is sixteen times as slow. He concluded that the wire and its insulation should be made thicker in proportion to the length.",
          he: "המשוואה של תומסון לכבל תת־ימי, מתוך מכתבו לסטוקס מ־28 באוקטובר 1854: v הוא המתח במרחק x לאורך התיל, c הקיבול ו־k ההתנגדות ליחידת אורך. זו משוואת זרימת החום לאורך מוט, ופתרונותיה מראים שהזמן שאות צריך כדי להתבסס בקצה הרחוק גדל כמו kcl², כלומר כריבוע האורך l: כבל ארוך פי ארבעה איטי פי שש־עשרה. מכאן הסיק שאת התיל ואת הבידוד שלו יש לעבות ביחס לאורך.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "transmission-lines" },
      },
    ],
    table: {
      title: { en: "How old is the Earth?", he: "בן כמה כדור הארץ?" },
      intro: {
        en: "Thomson's estimates of the time since the Earth's crust solidified, from the cooling of a body that was once molten, as printed in his 1862 paper and his 1897 address to the Victoria Institute. The last row is the modern radiometric age.",
        he: "ההערכות של תומסון לזמן שחלף מאז שקרום כדור הארץ התמצק, לפי התקררותו של גוף שהיה פעם מותך, כפי שנדפסו במאמרו מ־1862 ובנאומו בפני מכון ויקטוריה ב־1897. השורה האחרונה היא הגיל הרדיומטרי של היום.",
      },
      header: [
        { en: "Year", he: "שנה" },
        { en: "Basis", he: "הנחה" },
        { en: "Million years", he: "מיליוני שנים" },
      ],
      rows: [
        ["1862", { en: "Melting rock at 10,000 °F, “an extremely high estimate”", he: "סלע נמס ב־10,000 מעלות פרנהייט, ״הערכה גבוהה ביותר״" }, "200"],
        ["1862", { en: "Melting rock at 7,000 °F", he: "סלע נמס ב־7,000 מעלות פרנהייט" }, "98"],
        ["1862", { en: "Widest limits, allowing for unknown properties of hot rock", he: "הגבולות הרחבים ביותר, בהתחשב בתכונות לא ידועות של סלע חם" }, "20–400"],
        ["1897", { en: "Clarence King's estimate from Carl Barus's melting points, quoted by Thomson, whose own reckoning did not differ from it much", he: "ההערכה של קלרנס קינג לפי נקודות ההתכה שמדד קרל בארוס, שתומסון ציטט; החישוב שלו עצמו לא היה שונה ממנה בהרבה" }, "24"],
        ["1897", { en: "Thomson's conclusion: “probably much nearer 20 than 40”", he: "מסקנתו של תומסון: ״כנראה קרוב הרבה יותר ל־20 מאשר ל־40״" }, "20–40"],
        [{ en: "Modern", he: "היום" }, { en: "Radiometric dating of Earth and meteorites (USGS)", he: "תיארוך רדיומטרי של כדור הארץ ושל מטאוריטים (USGS)" }, "4,540"],
      ],
    },
    links: [
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co6228/mirror-galvanometer-for-the-transatlantic-telegraph-1858",
        label: { en: "Mirror galvanometer for the transatlantic telegraph, 1858 (object 1876-68)", he: "גלוונומטר מראה לטלגרף הטרנס־אטלנטי, 1858 (פריט 1876-68)" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co33096/siphon-recorder-1870",
        label: { en: "Siphon recorder designed by Thomson, made by James White & Co., 1870 (object 1923-233)", he: "רשם סיפון בתכנון של תומסון, מעשה ידי ג׳יימס וייט ושות׳, 1870 (פריט 1923-233)" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://www.rmg.co.uk/collections/objects/rmgc-object-7116",
        label: { en: "Binnacle and compass patented by Sir William Thomson in 1876 (ACO0036)", he: "כן מצפן ומצפן שעליהם קיבל סר ויליאם תומסון פטנט ב־1876 (ACO0036)" },
        publisher: "Royal Museums Greenwich",
      },
      {
        url: "https://www.gla.ac.uk/myglasgow/archivespecialcollections/discover/specialcollectionsa-z/kelvincollection",
        label: { en: "The Kelvin Collection: his books, pamphlets and over 1,000 letters", he: "אוסף קלווין: ספריו, החוברות שלו ויותר מ־1,000 מכתבים" },
        publisher: "University of Glasgow Archives & Special Collections",
      },
      {
        url: "https://archive.org/details/mathematicalphys01kelv",
        label: { en: "Mathematical and Physical Papers, vol. 1 (1882), with the papers of 1848, 1851 and 1852, full scan", he: "״כתבים מתמטיים ופיזיקליים״, כרך 1 (1882), ובו המאמרים מ־1848, 1851 ו־1852, סריקה מלאה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://doi.org/10.1098/rstl.1854.0016",
        label: { en: "Joule and Thomson, On the Thermal Effects of Fluids in Motion, Part II, Philosophical Transactions (1854)", he: "ג׳ול ותומסון, ״על ההשפעות התרמיות של זורמים בתנועה, חלק ב׳״, Philosophical Transactions ‏(1854)" },
        publisher: "Royal Society",
      },
      {
        url: "https://doi.org/10.1017/S0080456800018512",
        label: { en: "On the Secular Cooling of the Earth, Transactions of the Royal Society of Edinburgh (1862)", he: "״על ההתקררות הממושכת של כדור הארץ״, כתבי החברה המלכותית של אדינבורו ‏(1862)" },
        publisher: "Cambridge University Press",
      },
      {
        url: "https://archive.org/details/in.ernet.dli.2015.228470",
        label: { en: "Thomson and Tait, Treatise on Natural Philosophy, vol. 1 (Oxford, 1867), full scan", he: "תומסון וטייט, ״מסה על פילוסופיה של הטבע״, כרך 1 (אוקספורד, 1867), סריקה מלאה" },
        publisher: "Internet Archive",
      },
    ],
    terms: [
      "kelvin-scale",
      "absolute-zero",
      "kelvin-planck-statement",
      "second-law-of-thermodynamics",
      "carnot-efficiency",
      "carnot-cycle",
      "heat-death",
      "temperature",
      "thermometer",
    ],
  },
  "karl-schwarzschild": {
    figures: [
      figure("karl-schwarzschild/pleiades-extrafocal.avif", {
        beside: "biography",
        at: 1,
        title: { en: "The Pleiades, out of focus, c. 1900", he: "הפליאדות מחוץ למוקד, בסביבות 1900" },
        caption: {
          en: "A photograph of the Pleiades that Schwarzschild took at the Kuffner Observatory near Vienna, with the plate set off the focus. Each star leaves a small round disc instead of a point, and the greyness of the disc, not its size, is what he measured to find the star's brightness.",
          he: "תצלום של הפליאדות ששוורצשילד צילם במצפה הכוכבים קופנר ליד וינה, כשהלוח מוזז מן המוקד. כל כוכב משאיר דיסקה עגולה קטנה במקום נקודה, ומידת האפרוריות של הדיסקה, ולא גודלה, היא מה שמדד כדי לקבוע את בהירות הכוכב.",
        },
        alt: {
          en: "A pale grey field scattered with small round dots, some dark and some faint, in the pattern of the Pleiades star cluster.",
          he: "שדה אפור בהיר ובו נקודות עגולות קטנות, חלקן כהות וחלקן חיוורות, בתבנית של צביר הפליאדות.",
        },
      }),
      figure("karl-schwarzschild/massenpunkt-1916-p189.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The first page of the 1916 paper", he: "העמוד הראשון של המאמר מ־1916" },
        caption: {
          en: "Page 189 of the proceedings of the Prussian Academy of Sciences for 1916: 'Über das Gravitationsfeld eines Massenpunktes nach der Einsteinschen Theorie', by K. Schwarzschild, 'presented on 13 January 1916'. The paper opens with the problem Einstein had set in his paper on the perihelion of Mercury of 18 November 1915. The handwritten line at the top was added by a later reader.",
          he: "עמוד 189 בדברי האקדמיה הפרוסית למדעים לשנת 1916: ״Über das Gravitationsfeld eines Massenpunktes nach der Einsteinschen Theorie״ מאת ק׳ שוורצשילד, ״הוצג ב־13 בינואר 1916״. המאמר נפתח בבעיה שהציב איינשטיין במאמרו על הפריהליון של כוכב חמה מ־18 בנובמבר 1915. השורה בכתב יד בראש העמוד נוספה בידי קורא מאוחר יותר.",
        },
        alt: {
          en: "A printed German journal page with the page number 189, a two-line title, the author's name, and section 1 with three numbered equations.",
          he: "עמוד מודפס של כתב עת בגרמנית, עם מספר העמוד 189, כותרת בת שתי שורות, שם המחבר, וסעיף 1 ובו שלוש משוואות ממוספרות.",
        },
        term: "schwarzschild-metric",
      }),
    ],
    formulas: [
      {
        tex: "ds^{2} = \\left(1-\\frac{\\alpha}{R}\\right)dt^{2} - \\frac{dR^{2}}{1-\\alpha/R} - R^{2}\\left(d\\vartheta^{2} + \\sin^{2}\\vartheta\\,d\\varphi^{2}\\right)",
        text: {
          en: "The line element as Schwarzschild printed it in 1916 (equation 14, with the speed of light set to 1). It describes space and time outside a single mass at rest. Far from the mass it becomes the flat spacetime of special relativity; close to it, clocks run slow and radial distances stretch.",
          he: "אלמנט הקו כפי ששוורצשילד הדפיס אותו ב־1916 (משוואה 14, כשמהירות האור שווה ל־1). הוא מתאר את המרחב והזמן מחוץ למסה יחידה שנמצאת במנוחה. הרחק מן המסה הוא הופך למרחב־הזמן השטוח של תורת היחסות הפרטית; קרוב אליה שעונים מאטים ומרחקים רדיאליים נמתחים.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      },
      {
        tex: "R = \\left(r^{3} + \\alpha^{3}\\right)^{1/3}",
        text: {
          en: "The variable that made the exact solution short. Einstein's equations of November 1915 had to be written in coordinates whose determinant is 1; Schwarzschild solved them in such coordinates and then wrote the answer in this auxiliary radius, built from the ordinary radius r and the constant α. For Mercury R and r differ by terms of order 10⁻¹².",
          he: "המשתנה שבזכותו הפתרון המדויק יצא קצר. את משוואות איינשטיין מנובמבר 1915 היה צריך לכתוב בקואורדינטות שהדטרמיננטה שלהן שווה ל־1; שוורצשילד פתר אותן בקואורדינטות כאלה, ואז כתב את התשובה ברדיוס העזר הזה, שבנוי מן הרדיוס הרגיל r ומן הקבוע α. בכוכב חמה R ו־r נבדלים באיברים מסדר גודל של 10⁻¹².",
        },
      },
      {
        tex: "r_s = \\frac{2GM}{c^{2}}",
        text: {
          en: "In modern notation, Schwarzschild's constant α. At this radius his line element breaks down; for a mass squeezed inside it, it is the event horizon of a black hole that does not rotate. Schwarzschild worked out that for the Sun it is about 3 km, and for one gram 1.5 × 10⁻²⁸ cm.",
          he: "בסימון מודרני, הקבוע α של שוורצשילד. ברדיוס הזה אלמנט הקו שלו מתמוטט; במסה שנדחסה לתוכו זהו אופק האירועים של חור שחור שאינו מסתובב. שוורצשילד חישב שבשמש הוא כ־3 ק״מ, ובגרם אחד 1.5 × 10⁻²⁸ ס״מ.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      },
      {
        tex: "R_{\\min} = \\tfrac{9}{8}\\,\\alpha",
        text: {
          en: "From the second paper of 1916, on a sphere of incompressible fluid. Measured from outside, such a sphere cannot be made smaller than 9/8 of α: at that size the pressure at its centre becomes infinite. Any sphere of given mass, Schwarzschild noted, is bounded at α itself.",
          he: "מן המאמר השני מ־1916, על כדור של נוזל בלתי דחיס. כפי שנמדד מבחוץ, כדור כזה אינו יכול להיות קטן מ־9/8 של α: בגודל הזה הלחץ במרכזו נעשה אינסופי. כל כדור בעל מסה נתונה, ציין שוורצשילד, חסום ב־α עצמו.",
        },
      },
      {
        tex: "S \\propto I\\,t^{p}, \\qquad p < 1",
        text: {
          en: "Schwarzschild's rule for photographic plates, found at the Kuffner Observatory: the blackening S depends on the light's intensity I and the exposure time t through I·t^p, not I·t. He first found p = 0.675 and later, in the Göttingen Aktinometrie, 0.76, so that an exposure expected to reach four magnitudes fainter reaches only about three.",
          he: "הכלל של שוורצשילד ללוחות צילום, שמצא במצפה קופנר: ההשחרה S תלויה בעוצמת האור I ובזמן החשיפה t דרך I·t^p, ולא דרך I·t. תחילה מצא p = 0.675, ומאוחר יותר, באקטינומטריה של גטינגן, 0.76, כך שחשיפה שאמורה להגיע לכוכבים חלשים יותר בארבעה גדלים מגיעה רק לשלושה בערך.",
        },
      },
    ],
    table: {
      title: { en: "Schwarzschild's numbers", he: "המספרים של שוורצשילד" },
      intro: {
        en: "Values from his photometry and from his two papers of 1916, as he gave them.",
        he: "ערכים מעבודת הפוטומטריה שלו ומשני מאמריו מ־1916, כפי שהוא עצמו מסר אותם.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Value", he: "ערך" },
        { en: "Where", he: "היכן" },
      ],
      rows: [
        [{ en: "Exponent p of the plate's response, first value", he: "המעריך p של תגובת הלוח, ערך ראשון" }, "0.675", { en: "Kuffner Observatory, 1896–1899", he: "מצפה קופנר, 1896–1899" }],
        [{ en: "Exponent p, redetermined", he: "המעריך p, מדידה חוזרת" }, "0.76", { en: "Göttingen Aktinometrie", he: "האקטינומטריה של גטינגן" }],
        [{ en: "Stars compared, photographic against visual", he: "כוכבים שהושוו, צילומי מול חזותי" }, "367", { en: "Habilitation thesis, Munich, 1899", he: "עבודת ההסמכה, מינכן, 1899" }],
        [{ en: "Survey limit and zone", he: "גבול הסקר ואזורו" }, { en: "brighter than 7.5 mag, 0° to +20°", he: "בהירים מגודל 7.5, ‏0° עד ‎+20°" }, { en: "Aktinometrie, 1910–1912", he: "אקטינומטריה, 1910–1912" }],
        [{ en: "Field of one plate", he: "שדה של לוח אחד" }, "20° × 20°", { en: "Aktinometrie", he: "אקטינומטריה" }],
        [{ en: "Colour indices obtained", he: "מדדי צבע שהתקבלו" }, { en: "about 3,500", he: "כ־3,500" }, { en: "Aktinometrie", he: "אקטינומטריה" }],
        [{ en: "Difference between R and r at Mercury", he: "ההפרש בין R ל־r בכוכב חמה" }, { en: "terms of order 10⁻¹²", he: "איברים מסדר 10⁻¹²" }, { en: "Point-mass paper, January 1916", he: "המאמר על נקודת מסה, ינואר 1916" }],
        [{ en: "α for the Sun", he: "α של השמש" }, { en: "about 3 km", he: "כ־3 ק״מ" }, { en: "Fluid-sphere paper, February 1916", he: "המאמר על כדור הנוזל, פברואר 1916" }],
        [{ en: "α for a mass of 1 g", he: "α של מסה של 1 גרם" }, "1.5 × 10⁻²⁸ cm", { en: "Fluid-sphere paper", he: "המאמר על כדור הנוזל" }],
        [{ en: "Speed of free fall at the Sun's surface", he: "מהירות הנפילה החופשית על פני השמש" }, { en: "about 1/500 of the speed of light", he: "כ־1/500 ממהירות האור" }, { en: "Fluid-sphere paper", he: "המאמר על כדור הנוזל" }],
        [{ en: "Smallest radius of a fluid sphere", he: "הרדיוס הקטן ביותר של כדור נוזל" }, "9/8 α", { en: "Fluid-sphere paper", he: "המאמר על כדור הנוזל" }],
      ],
    },
    links: [
      {
        url: "https://de.wikisource.org/wiki/%C3%9Cber_das_Gravitationsfeld_eines_Massenpunktes_nach_der_Einsteinschen_Theorie",
        label: { en: "Über das Gravitationsfeld eines Massenpunktes (1916), the full text with page scans", he: "Über das Gravitationsfeld eines Massenpunktes ‏(1916), הטקסט המלא עם סריקות העמודים" },
        publisher: "Wikisource",
      },
      {
        url: "https://de.wikisource.org/wiki/Gravitationsfeld_einer_Kugel_aus_inkompressibler_Fl%C3%BCssigkeit",
        label: { en: "Über das Gravitationsfeld einer Kugel aus inkompressibler Flüssigkeit (1916), the full text with page scans", he: "Über das Gravitationsfeld einer Kugel aus inkompressibler Flüssigkeit ‏(1916), הטקסט המלא עם סריקות העמודים" },
        publisher: "Wikisource",
      },
      {
        url: "https://gdz.sub.uni-goettingen.de/id/PPN251726223_0006",
        label: { en: "The Göttingen Academy's Abhandlungen, the volume with the Aktinometrie, Part A (1910)", he: "ה־Abhandlungen של האקדמיה בגטינגן, הכרך ובו האקטינומטריה, חלק א׳ (1910)" },
        publisher: "Göttinger Digitalisierungszentrum, Göttingen State and University Library",
      },
      {
        url: "https://gdz.sub.uni-goettingen.de/id/PPN251726223_0004",
        label: { en: "The Göttingen Academy's Abhandlungen, the volume with the Untersuchungen zur geometrischen Optik (1905)", he: "ה־Abhandlungen של האקדמיה בגטינגן, הכרך ובו Untersuchungen zur geometrischen Optik ‏(1905)" },
        publisher: "Göttinger Digitalisierungszentrum, Göttingen State and University Library",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Obituaries/Schwarzschild_RAS/",
        label: { en: "Eddington's obituary of Schwarzschild for the Royal Astronomical Society (1917)", he: "ההספד של אדינגטון על שוורצשילד בשביל החברה המלכותית לאסטרונומיה (1917)" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Schwarzschild/",
        label: { en: "Karl Schwarzschild, a biography", he: "קרל שוורצשילד, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["schwarzschild-metric", "schwarzschild-radius", "event-horizon", "einstein-field-equations", "geodesic-equation", "perihelion-precession", "singularity", "telescope"],
  },
  "louis-de-broglie": {
    figures: [
      figure("louis-de-broglie/soldiers-1914.avif", {
        beside: "biography",
        at: 1,
        title: { en: "De Broglie among the conscripts, 1914", he: "דה ברויי בין המגויסים, 1914" },
        caption: {
          en: "A French army unit photographed in 1914. The Wellcome Collection identifies Louis de Broglie in the front row, third from the end nearest the doorway. He had been called up in 1913 and stayed in uniform until 1919, most of that time at the wireless station on the Eiffel Tower.",
          he: "יחידה של הצבא הצרפתי שצולמה ב־1914. לפי אוסף ולקום, לואי דה ברויי נמצא בשורה הקדמית, השלישי מהקצה הקרוב לפתח. הוא גויס ב־1913 ונשאר במדים עד 1919, רוב הזמן בתחנת האלחוט שעל מגדל אייפל.",
        },
        alt: {
          en: "Several rows of soldiers in dark double-breasted greatcoats and peaked caps, seated and standing in front of a stone building with columns.",
          he: "כמה שורות של חיילים במעילים כהים עם שתי שורות כפתורים ובכובעי מצחייה, יושבים ועומדים לפני בניין אבן עם עמודים.",
        },
      }),
      figure("louis-de-broglie/ondes-et-mouvements-1926.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Waves and motions, 1926", he: "גלים ותנועות, 1926" },
        caption: {
          en: "Title page of Ondes et mouvements, his first book on matter waves. It was published by Gauthier-Villars in Paris in 1926, the year Schrödinger's wave equation appeared, as the first volume of a series on mathematical physics. This copy belonged to the physics institute in Florence.",
          he: "עמוד השער של Ondes et mouvements, ספרו הראשון על גלי חומר. הספר יצא בהוצאת גוטייה־וילאר בפריז ב־1926, השנה שבה הופיעה משוואת הגלים של שרדינגר, ככרך הראשון בסדרה על פיזיקה מתמטית. העותק הזה היה שייך למכון לפיזיקה בפירנצה.",
        },
        alt: {
          en: "A French title page reading Ondes et mouvements, par L. de Broglie, Docteur ès Sciences, Paris, Gauthier-Villars, 1926, with library stamps in Italian.",
          he: "עמוד שער בצרפתית ובו הכתוב Ondes et mouvements, par L. de Broglie, Docteur ès Sciences, Paris, Gauthier-Villars, 1926, עם חותמות ספרייה באיטלקית.",
        },
        term: "matter-wave",
      }),
    ],
    formulas: [
      {
        tex: "\\lambda = \\frac{h}{p}",
        text: {
          en: "The de Broglie relation. A particle of momentum p has a wavelength λ, and Planck's constant h sets the scale. Because h is so small, only light and slow particles have wavelengths long enough to notice. In his Nobel lecture he called it 'a fundamental relation of the theory'.",
          he: "הקשר של דה ברויי. לחלקיק שהתנע שלו p יש אורך גל λ, וקבוע פלאנק h קובע את קנה המידה. h קטן כל כך, שרק לאור ולחלקיקים איטיים יש אורך גל ארוך מספיק כדי להבחין בו. בהרצאת הנובל שלו קרא לו ״קשר יסודי של התאוריה״.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
      {
        tex: "h\\nu_0 = m_0 c^{2}",
        text: {
          en: "Where the first note of 1923 begins. Relativity gives a particle at rest the energy m₀c², and the quantum rule turns any energy into a frequency. So de Broglie gave each particle an internal rhythm of frequency ν₀, and looked for a wave that stays in step with it when the particle moves.",
          he: "מכאן יוצאת הרשימה הראשונה מ־1923. תורת היחסות נותנת לחלקיק במנוחה את האנרגיה m₀c², והכלל הקוונטי הופך כל אנרגיה לתדירות. לכן ייחס דה ברויי לכל חלקיק קצב פנימי בתדירות ν₀, וחיפש גל שנשאר מתואם עם הקצב הזה כשהחלקיק נע.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
      {
        tex: "2\\pi r = n\\lambda, \\qquad n = 1, 2, 3, \\ldots",
        text: {
          en: "The orbit condition. The circumference of an allowed orbit holds a whole number of wavelengths, so the wave closes on itself. With λ = h/p this becomes Bohr's rule for angular momentum. Modern quantum mechanics keeps the resonance and drops the orbit: the electron's wave fills the space round the nucleus.",
          he: "התנאי למסלול. בהיקף של מסלול מותר נכנס מספר שלם של אורכי גל, וכך הגל נסגר על עצמו. עם λ = h/p זה הופך לכלל של בור לתנע הזוויתי. מכניקת הקוונטים המודרנית שמרה את התהודה וויתרה על המסלול: הגל של האלקטרון ממלא את המרחב סביב הגרעין.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
      {
        tex: "v_{\\text{phase}}\\, v_{\\text{group}} = c^{2}, \\qquad v_{\\text{group}} = v",
        text: {
          en: "The crests of de Broglie's wave move at c²/v, faster than light, when the rest energy is counted. He pointed out that such a wave cannot carry energy. A group of waves of nearly equal frequency moves at v, the speed of the particle itself.",
          he: "הפסגות בגל של דה ברויי נעות במהירות c²/v, מהר יותר מהאור, כשסופרים גם את אנרגיית המנוחה. הוא הדגיש שגל כזה אינו יכול לשאת אנרגיה. קבוצה של גלים בתדירויות כמעט שוות נעה במהירות v, המהירות של החלקיק עצמו.",
        },
        topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
      },
      {
        tex: "\\lambda = \\frac{h}{\\sqrt{2 m_0 e P}} \\approx \\frac{12.24}{\\sqrt{P}} \\times 10^{-8}\\ \\text{cm}",
        text: {
          en: "The working formula from his Nobel lecture, for an electron accelerated through P volts. At 100 volts it gives 1.22 × 10⁻⁸ cm, about the spacing of atoms in a crystal. That is why crystals were the place to look for electron diffraction. It holds for electrons much slower than light.",
          he: "הנוסחה המעשית מהרצאת הנובל שלו, לאלקטרון שהואץ במתח של P וולט. ב־100 וולט היא נותנת ‎1.22 × 10⁻⁸ cm‎, בערך המרחק בין אטומים בגביש. לכן היה נכון לחפש עקיפת אלקטרונים דווקא בגבישים. הנוסחה נכונה לאלקטרונים איטיים בהרבה מהאור.",
        },
        topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      },
    ],
    table: {
      title: { en: "Wavelengths from h/p", he: "אורכי גל מתוך h/p" },
      intro: {
        en: "Modern values, computed from λ = h/p with relativistic momentum. An atom is about 100 pm across (1 pm = 10⁻¹² m).",
        he: "ערכים מודרניים, שחושבו מתוך λ = h/p עם תנע יחסותי. רוחבו של אטום הוא כ־‎100 pm‎ (‎1 pm = 10⁻¹² m‎).",
      },
      header: [
        { en: "Particle", he: "חלקיק" },
        { en: "Energy or speed", he: "אנרגיה או מהירות" },
        { en: "Wavelength", he: "אורך גל" },
      ],
      rows: [
        [{ en: "Electron in the first Bohr orbit", he: "אלקטרון במסלול בור הראשון" }, "13.6 eV", "332 pm"],
        [{ en: "Electron in Davisson and Germer's best-known beam", he: "אלקטרון באלומה הידועה ביותר של דייוויסון וגרמר" }, "54 eV", "167 pm"],
        [{ en: "Electron after 100 volts", he: "אלקטרון אחרי 100 וולט" }, "100 eV", "123 pm"],
        [{ en: "Electron in a transmission electron microscope", he: "אלקטרון במיקרוסקופ אלקטרונים חודר" }, "200 keV", "2.51 pm"],
        [{ en: "Neutron at room temperature", he: "נייטרון בטמפרטורת החדר" }, "0.0253 eV", "180 pm"],
        [{ en: "C₆₀ molecule in a beam", he: "מולקולת C₆₀ באלומה" }, "220 m/s", "2.52 pm"],
        [{ en: "Ball of 0.145 kg", he: "כדור של ‎0.145 kg‎" }, "40 m/s", "1.1 × 10⁻³⁴ m"],
      ],
    },
    links: [
      {
        url: "https://theses.hal.science/tel-00006807",
        label: { en: "Recherches sur la théorie des quanta, the thesis of 1924", he: "Recherches sur la théorie des quanta, עבודת הדוקטורט מ־1924" },
        publisher: "TEL, HAL theses",
      },
      {
        url: "https://fondationlouisdebroglie.org/LDB-oeuvres/De_Broglie_Kracklauer.pdf",
        label: { en: "On the Theory of Quanta, the thesis in English, translated by A. F. Kracklauer", he: "On the Theory of Quanta, עבודת הדוקטורט באנגלית, בתרגום א׳ פ׳ קרקלאואר" },
        publisher: "Fondation Louis de Broglie",
      },
      {
        url: "https://fondationlouisdebroglie.org/LDB-oeuvres/LDB-oeuvres-a/TAP1923_10Sept.pdf",
        label: { en: "Ondes et quanta, the note of 10 September 1923", he: "Ondes et quanta, הרשימה מ־10 בספטמבר 1923" },
        publisher: "Fondation Louis de Broglie",
      },
      {
        url: "https://fondationlouisdebroglie.org/LDB-oeuvres/LDB-oeuvres-a/TAP1923_24Sept.pdf",
        label: { en: "The note of 24 September 1923, with the prediction of electron diffraction", he: "הרשימה מ־24 בספטמבר 1923, ובה התחזית של עקיפת אלקטרונים" },
        publisher: "Fondation Louis de Broglie",
      },
      {
        url: "https://www.nobelprize.org/uploads/2016/04/broglie-lecture.pdf",
        label: { en: "The wave nature of the electron, Nobel lecture, 1929", he: "הטבע הגלי של האלקטרון, הרצאת הנובל, 1929" },
        publisher: "Nobel Foundation",
      },
      {
        url: "https://www.academie-francaise.fr/les-immortels/louis-de-broglie",
        label: { en: "Louis de Broglie at the Académie française", he: "לואי דה ברויי באקדמיה הצרפתית" },
        publisher: "Académie française",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Broglie/",
        label: { en: "Louis de Broglie, a biography", he: "לואי דה ברויי, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["de-broglie-wavelength", "matter-wave", "wave-particle-duality", "electron-diffraction", "dispersion-relation", "wave-packet-spreading", "electron-microscope", "matter-wave-interferometry"],
  },
  "paul-langevin": {
    figures: [
      figure("paul-langevin/magnetisation-curve-1905.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Langevin's magnetisation curve, 1905", he: "עקומת המגנוט של לנז׳וון, 1905" },
        caption: {
          en: "Page 118 of 'Magnétisme et théorie des électrons'. The curve shows how far the molecular magnets of a gas are lined up, from 0 to 1, as the quantity a (field divided by temperature) grows. The dashed line is the simple proportion that holds for weak fields.",
          he: "עמוד 118 של ״Magnétisme et théorie des électrons״. העקומה מראה עד כמה המגנטים המולקולריים של גז מסודרים בכיוון אחד, מ־0 עד 1, ככל שהגודל a (השדה חלקי הטמפרטורה) עולה. הקו המקווקו הוא היחס הישר הפשוט שנכון בשדות חלשים.",
        },
        alt: {
          en: "A printed French page with a formula in hyperbolic functions and, below it, a graph on a grid: a curve that rises steeply from zero, bends, and levels off near 0.9.",
          he: "עמוד מודפס בצרפתית עם נוסחה בפונקציות היפרבוליות, ומתחתיה גרף על רשת: עקומה שעולה בתלילות מאפס, מתעקמת ומתיישרת קרוב ל־0.9.",
        },
        term: "paramagnetism",
      }),
      figure("paul-langevin/traveller-1911.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The traveller who comes home in the future", he: "הנוסע ששב הביתה אל העתיד" },
        caption: {
          en: "Page 50 of the journal Scientia, volume 10, 1911. It belongs to Langevin's 'L'évolution de l'espace et du temps'. The third paragraph sends a traveller out in a projectile and brings him back two years older to an Earth 200 years older, if his speed is only one part in 20,000 below that of light.",
          he: "עמוד 50 בכתב העת Scientia, כרך 10, 1911, מתוך ״L'évolution de l'espace et du temps״ של לנז׳וון. הפסקה השלישית שולחת נוסע בתוך קליע ומחזירה אותו מבוגר בשנתיים אל כדור ארץ שהזדקן ב־200 שנה, אם מהירותו נמוכה ממהירות האור רק בחלק אחד מ־20,000.",
        },
        alt: {
          en: "A printed page in French numbered 50 and headed Scientia, with five paragraphs of text and no pictures.",
          he: "עמוד מודפס בצרפתית שמספרו 50 ובראשו הכותרת Scientia, עם חמש פסקאות של טקסט ובלי תמונות.",
        },
        term: "time-dilation",
      }),
    ],
    formulas: [
      {
        tex: "\\frac{I}{I_0} = \\coth a - \\frac{1}{a}, \\qquad a = \\frac{\\mu B}{k_B T}",
        text: {
          en: "The Langevin function, here with a in modern symbols. It gives the magnetisation I of a gas as a share of the most it could have, I₀. The number a compares the energy that lines a molecule of magnetic moment μ up with the field B to the energy of heat, k_BT. For large a every molecule points along the field and the curve levels off.",
          he: "פונקציית לנז׳וון, כאן כש־a כתוב בסימנים מודרניים. היא נותנת את המגנוט I של גז כחלק מהמגנוט הגדול ביותר האפשרי, I₀. המספר a משווה בין האנרגיה שמסדרת מולקולה בעלת מומנט מגנטי μ בכיוון השדה B לבין אנרגיית החום, k_BT. כש־a גדול כל המולקולות פונות בכיוון השדה, והעקומה מתיישרת.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
      },
      {
        tex: "\\chi = \\frac{\\mu_0 N \\mu^{2}}{3 k_B T}",
        text: {
          en: "Curie's law, which follows when a is small. The susceptibility χ, the ease with which a gas of N molecules per unit volume is magnetised, falls as 1/T. From Curie's measurement on oxygen Langevin found that a single circling electron per molecule would be enough to explain the effect.",
          he: "חוק קירי, שמתקבל כש־a קטן. הסוספטיביליות χ, כלומר הקלות שבה מתמגנט גז עם N מולקולות ליחידת נפח, יורדת כמו ‎1/T‎. מהמדידה של קירי בחמצן מצא לנז׳וון שדי באלקטרון אחד שחג בכל מולקולה כדי להסביר את התופעה.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
      },
      {
        tex: "m\\,\\frac{d^{2}x}{dt^{2}} = -6\\pi\\mu a\\,\\frac{dx}{dt} + X",
        text: {
          en: "The Langevin equation of 1908, in his own symbols. A small sphere of radius a in a liquid of viscosity μ is slowed by drag and pushed by a force X that is as often positive as negative. All that he needed to know about X is that it keeps the particle's thermal motion going.",
          he: "משוואת לנז׳וון מ־1908, בסימנים שלו. כדור קטן ברדיוס a, בנוזל שצמיגותו μ, מואט בגלל הגרר ונדחף בכוח X, שהוא חיובי באותה תכיפות שבה הוא שלילי. כל מה שהיה צריך לדעת על X הוא שהכוח הזה מקיים את התנועה התרמית של החלקיק.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
      {
        tex: "\\overline{\\Delta x^{2}} = \\frac{RT}{N}\\,\\frac{1}{3\\pi\\mu a}\\,\\tau",
        text: {
          en: "What the equation gives for the mean square displacement after a time τ, with R the gas constant and N Avogadro's number. It is Einstein's formula, reached in about a page. Smoluchowski had found the same expression with an extra factor of 64/27, and Langevin showed that his method, correctly applied, also gives Einstein's result.",
          he: "מה שהמשוואה נותנת לממוצע ריבוע ההעתק אחרי זמן τ, כאשר R הוא קבוע הגזים ו־N מספר אבוגדרו. זו הנוסחה של איינשטיין, שהושגה בעמוד אחד בערך. סמולוכובסקי מצא את אותו ביטוי עם גורם נוסף של ‎64/27‎, ולנז׳וון הראה שגם השיטה של סמולוכובסקי, כשמיישמים אותה נכון, נותנת את התוצאה של איינשטיין.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
      {
        tex: "\\Delta\\tau = \\Delta t\\,\\sqrt{1 - \\frac{v^{2}}{c^{2}}}",
        text: {
          en: "The rule behind the traveller of 1911, in modern notation. At a speed one part in 20,000 below c the square root is 1/100, so two years pass in the projectile while 200 pass on Earth. The two cases are not alike, because the traveller has to change velocity to come back.",
          he: "הכלל שמאחורי הנוסע מ־1911, בסימון מודרני. במהירות שנמוכה מ־c בחלק אחד מ־20,000 השורש שווה ל־‎1/100‎, ולכן עוברות שנתיים בקליע בזמן שעל כדור הארץ עוברות 200. שני המצבים אינם זהים, כי הנוסע חייב לשנות את מהירותו כדי לחזור.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-twin-paradox" },
      },
    ],
    table: {
      title: { en: "Langevin's numbers", he: "המספרים של לנז׳וון" },
      intro: {
        en: "Values he used or found, as given in his papers and in a history of his ultrasound work.",
        he: "ערכים שהשתמש בהם או מצא, כפי שהם מופיעים במאמריו ובמחקר היסטורי על עבודתו באולטרסאונד.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Value", he: "ערך" },
        { en: "Where", he: "היכן" },
      ],
      rows: [
        [{ en: "Speed of the one electron that would make an oxygen molecule magnetic", he: "מהירות האלקטרון היחיד שדי בו כדי להפוך מולקולת חמצן למגנטית" }, "2 × 10⁸ cm/s", { en: "Magnetism paper, 1905", he: "המאמר על מגנטיות, 1905" }],
        [{ en: "Radius taken for that electron's orbit", he: "הרדיוס שהניח למסלול של אותו אלקטרון" }, "1.5 × 10⁻⁸ cm", { en: "Magnetism paper, 1905", he: "המאמר על מגנטיות, 1905" }],
        [{ en: "Time in which a Brownian particle forgets its velocity", he: "הזמן שבו חלקיק בראוני ״שוכח״ את מהירותו" }, { en: "about 10⁻⁸ s", he: "כ־‎10⁻⁸ s‎" }, { en: "Brownian motion note, 1908", he: "הרשימה על התנועה הבראונית, 1908" }],
        [{ en: "Time that passes for the traveller and for the Earth", he: "הזמן שעובר על הנוסע ועל כדור הארץ" }, { en: "2 years and 200 years", he: "שנתיים ו־200 שנה" }, { en: "Scientia, 1911", he: "Scientia, ‏1911" }],
        [{ en: "Power needed to launch one tonne at that speed within a year", he: "ההספק הדרוש כדי להביא טון אחד למהירות הזאת בתוך שנה" }, { en: "400 billion horsepower", he: "400 מיליארד כוחות סוס" }, { en: "Scientia, 1911", he: "Scientia, ‏1911" }],
        [{ en: "Frequency of the quartz and steel sandwich", he: "התדירות של כריך הקוורץ והפלדה" }, "40 kHz", { en: "Submarine work, 1917–1918", he: "העבודה על צוללות, 1917–1918" }],
        [{ en: "Quartz layer, between two steel plates of 3 cm", he: "שכבת הקוורץ, בין שני לוחות פלדה של ‎3 cm‎" }, "4 mm", { en: "Submarine work, 1917–1918", he: "העבודה על צוללות, 1917–1918" }],
        [{ en: "Diameter of the sandwich", he: "קוטר הכריך" }, "10 cm", { en: "Submarine work, 1917–1918", he: "העבודה על צוללות, 1917–1918" }],
      ],
    },
    links: [
      {
        url: "https://fr.wikisource.org/wiki/Magn%C3%A9tisme_et_th%C3%A9orie_des_%C3%A9lectrons",
        label: { en: "Magnétisme et théorie des électrons (1905), the full text with page scans", he: "Magnétisme et théorie des électrons ‏(1905), הטקסט המלא עם סריקות העמודים" },
        publisher: "Wikisource",
      },
      {
        url: "https://fr.wikisource.org/wiki/Sur_la_th%C3%A9orie_du_mouvement_brownien",
        label: { en: "Sur la théorie du mouvement brownien (1908), the full text with page scans", he: "Sur la théorie du mouvement brownien ‏(1908), הטקסט המלא עם סריקות העמודים" },
        publisher: "Wikisource",
      },
      {
        url: "https://fr.wikisource.org/wiki/L%E2%80%99%C3%89volution_de_l%E2%80%99espace_et_du_temps",
        label: { en: "L'évolution de l'espace et du temps (1911), the full text with page scans", he: "L'évolution de l'espace et du temps ‏(1911), הטקסט המלא עם סריקות העמודים" },
        publisher: "Wikisource",
      },
      {
        url: "https://aip.brightspotcdn.com/PTO.v75.i11.42_1.online.pdf",
        label: { en: "Paul Langevin, U-boats, and ultrasonics, by Francis Duck (2022)", he: "פול לנז׳וון, צוללות ואולטרסאונד, מאת פרנסיס דאק (2022)" },
        publisher: "Physics Today",
      },
      {
        url: "https://blog.espci.fr/jbok/files/2010/05/Acr55.tmp1.pdf",
        label: { en: "Paul Langevin: from Montmartre to the Panthéon, by Julien Bok and Catherine Kounelis (2007)", he: "פול לנז׳וון: ממונמארטר אל הפנתאון, מאת ז׳וליאן בוק וקתרין קונליס (2007)" },
        publisher: "Europhysics News",
      },
      {
        url: "https://www.college-de-france.fr/en/chair/paul-langevin-general-and-experimental-physics-statutory-chair/biography",
        label: { en: "Paul Langevin at the Collège de France", he: "פול לנז׳וון בקולז׳ דה פראנס" },
        publisher: "Collège de France",
      },
      {
        url: "https://fondationlouisdebroglie.org/AFLB-26j/aflb26jp241.pdf",
        label: { en: "What Langevin really thought of de Broglie's thesis, by Chieko Kojima (2001, in French)", he: "מה באמת חשב לנז׳וון על עבודת הדוקטורט של דה ברויי, מאת צ׳יאקו קוג׳ימה (2001, בצרפתית)" },
        publisher: "Annales de la Fondation Louis de Broglie",
      },
    ],
    terms: ["paramagnetism", "diamagnetism", "magnetic-susceptibility", "magnetic-moment", "brownian-motion", "time-dilation", "piezoelectricity", "matter-wave", "equipartition-theorem"],
  },
  "clinton-davisson": {
    figures: [
      figure("clinton-davisson/electron-tube-1927.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Davisson with the electron tube", he: "דייוויסון עם שפופרת האלקטרונים" },
        caption: {
          en: "Davisson, at the left, and Lester Germer with the glass tube of the 1927 experiment. Inside it, in a vacuum, were the electron gun, the nickel crystal and the movable collector that found the beams. This print appeared in the magazine Electronics in September 1935.",
          he: "דייוויסון, משמאל, ולסטר גרמר עם שפופרת הזכוכית של הניסוי מ־1927. בתוכה, בריק, היו תותח האלקטרונים, גביש הניקל והגלאי הנע שמצא את האלומות. התצלום הזה נדפס בכתב העת Electronics בספטמבר 1935.",
        },
        alt: {
          en: "Two men in suits and round glasses sit close together, looking down at a glass tube the length of a forearm that the man at the left holds; metal parts are visible inside it.",
          he: "שני גברים בחליפות ובמשקפיים עגולים יושבים צמודים ומביטים מטה אל שפופרת זכוכית באורך של אמת יד, שהאיש שמשמאל מחזיק; בתוכה נראים חלקי מתכת.",
        },
        term: "davisson-germer-experiment",
      }),
    ],
    formulas: [
      {
        tex: "D\\,\\sin\\varphi = n\\lambda",
        text: {
          en: "How the crystal measures the wavelength. Rows of atoms a distance D apart on the surface send back waves that agree only in directions φ from the incoming beam that satisfy this rule. For nickel D is 2.15 × 10⁻⁸ cm, and the peak at 50 degrees gives λ = 1.65 × 10⁻⁸ cm.",
          he: "כך הגביש מודד את אורך הגל. שורות אטומים על פני השטח, במרחק D זו מזו, מחזירות גלים שמחזקים זה את זה רק בכיוונים φ, ביחס לאלומה הנכנסת, שמקיימים את הכלל הזה. בניקל D הוא ‎2.15 × 10⁻⁸ cm‎, והשיא ב־50 מעלות נותן ‎λ = 1.65 × 10⁻⁸ cm‎.",
        },
        topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      },
      {
        tex: "\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2 m_e e V}} \\approx \\frac{12.25}{\\sqrt{V}} \\times 10^{-8}\\ \\text{cm}",
        text: {
          en: "De Broglie's prediction for an electron accelerated through V volts. At 54 volts it gives 1.67 × 10⁻⁸ cm, within about one per cent of the value from the crystal. Davisson showed this comparison in his Nobel lecture as a straight line, with λ plotted against 1/√V.",
          he: "התחזית של דה ברויי לאלקטרון שהואץ במתח של V וולט. ב־54 וולט היא נותנת ‎1.67 × 10⁻⁸ cm‎, בהפרש של כאחוז אחד מהערך שמתקבל מהגביש. דייוויסון הציג את ההשוואה הזאת בהרצאת הנובל שלו כקו ישר, בגרף של λ כתלות ב־‎1/√V‎.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
      {
        tex: "2d\\,\\sin\\theta = n\\lambda",
        text: {
          en: "Bragg's law, the other way to describe the same beam. Here the waves reflect from planes of atoms inside the crystal, d = 0.91 × 10⁻⁸ cm apart, and θ is the angle between the beam and the planes: 65 degrees for the 54-volt beam. In 1928 Davisson and Germer reflected electrons from a crystal face and found that slow ones do not quite obey this law. They explained most of the difference by refraction: the wavelength is shorter inside the metal.",
          he: "חוק בראג, הדרך האחרת לתאר את אותה אלומה. כאן הגלים מוחזרים ממישורי אטומים בתוך הגביש, במרחק ‎d = 0.91 × 10⁻⁸ cm‎ זה מזה, ו־θ היא הזווית בין האלומה למישורים: 65 מעלות באלומה של 54 וולט. ב־1928 החזירו דייוויסון וגרמר אלקטרונים מפאה של גביש, ומצאו שהאיטיים שבהם אינם מצייתים לחוק הזה בדיוק. את רוב ההפרש הם הסבירו בשבירה: אורך הגל קצר יותר בתוך המתכת.",
        },
        topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      },
    ],
    table: {
      title: { en: "Six beams from the first note", he: "שש אלומות מהרשימה הראשונה" },
      intro: {
        en: "From Table I of the note in Nature, 1927, for two directions of the crystal. The last column is computed from h/p with modern constants. Wavelengths are in units of 10⁻⁸ cm. The authors put the growing gap down to faults in the alignment of the beam and the apparatus.",
        he: "מתוך טבלה I ברשימה ב־Nature, ‏1927, לשני כיוונים של הגביש. העמודה האחרונה חושבה מתוך h/p עם קבועים מודרניים. אורכי הגל ביחידות של ‎10⁻⁸ cm‎. את הפער, שהולך וגדל, ייחסו המחברים לליקויים בכיוון האלומה והמערכת.",
      },
      header: [
        { en: "Voltage", he: "מתח" },
        { en: "Angle from the beam", he: "הזווית מהאלומה" },
        { en: "Wavelength from the crystal", he: "אורך הגל מתוך הגביש" },
        { en: "Wavelength from h/p", he: "אורך הגל מתוך h/p" },
      ],
      rows: [
        ["54 V", "50°", "1.65", "1.67"],
        ["65 V", "44°", "1.49", "1.52"],
        ["100 V", "31°", "1.11", "1.23"],
        ["126 V", "29°", "1.04", "1.09"],
        ["174 V", "21°", "0.77", "0.93"],
        ["190 V", "20°", "0.74", "0.89"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/sim_nature-uk_1927-04-16_119_2998",
        label: { en: "Nature, 16 April 1927, with the note on pages 558 to 560", he: "Nature, ‏16 באפריל 1927, עם הרשימה בעמודים 558 עד 560" },
        publisher: "Internet Archive",
      },
      {
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1085652",
        label: { en: "Reflection and Refraction of Electrons by a Crystal of Nickel (1928), the original paper", he: "Reflection and Refraction of Electrons by a Crystal of Nickel ‏(1928), המאמר המקורי" },
        publisher: "Proceedings of the National Academy of Sciences, PubMed Central",
      },
      {
        url: "https://www.nobelprize.org/uploads/2018/06/davisson-lecture.pdf",
        label: { en: "The discovery of electron waves, Nobel lecture, 1937", he: "גילוי גלי האלקטרון, הרצאת הנובל, 1937" },
        publisher: "Nobel Foundation",
      },
      {
        url: "https://aip.brightspotcdn.com/PTO.v31.i1.34_1.online.pdf",
        label: { en: "Electron diffraction: fifty years ago, by Richard Gehrenbeck (1978), with pages of the notebook", he: "עקיפת אלקטרונים: לפני חמישים שנה, מאת ריצ׳רד גרנבק (1978), עם עמודים מהמחברת" },
        publisher: "Physics Today",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1937/davisson/biographical/",
        label: { en: "Clinton Davisson, a biography", he: "קלינטון דייוויסון, ביוגרפיה" },
        publisher: "Nobel Foundation",
      },
      {
        url: "https://encyclopedia.com/people/science-and-technology/physics-biographies/clinton-joseph-davisson",
        label: { en: "Clinton Davisson in the Complete Dictionary of Scientific Biography", he: "קלינטון דייוויסון ב־Complete Dictionary of Scientific Biography" },
        publisher: "Encyclopedia.com",
      },
    ],
    terms: ["davisson-germer-experiment", "electron-diffraction", "de-broglie-wavelength", "braggs-law", "crystal-lattice", "work-function"],
  },
  "lester-germer": {
    figures: [
      figure("lester-germer/electron-tube-1927.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The tube that showed the wave", he: "השפופרת שהראתה את הגל" },
        caption: {
          en: "Davisson and Germer with the glass tube of the 1927 experiment. The electron gun, the nickel crystal and the movable collector were sealed inside a vacuum. Every change to them meant cutting the glass open, closing it again and pumping out the air. Germer is the one with the dark-rimmed glasses. This print appeared in the magazine Electronics in September 1935.",
          he: "דייוויסון וגרמר עם שפופרת הזכוכית של הניסוי מ־1927. תותח האלקטרונים, גביש הניקל והגלאי הנע היו אטומים בתוכה, בריק. כדי לשנות בהם משהו היה צריך לחתוך את הזכוכית, לסגור אותה מחדש ולשאוב את האוויר החוצה. גרמר הוא זה שמשקפיו עם מסגרת כהה. התצלום הזה נדפס בכתב העת Electronics בספטמבר 1935.",
        },
        alt: {
          en: "Two men in suits and round glasses sit close together, looking down at a glass tube the length of a forearm that one of them holds; metal parts are visible inside it.",
          he: "שני גברים בחליפות ובמשקפיים עגולים יושבים צמודים ומביטים מטה אל שפופרת זכוכית באורך של אמת יד, שאחד מהם מחזיק; בתוכה נראים חלקי מתכת.",
        },
        term: "davisson-germer-experiment",
      }),
      figure("lester-germer/beam-curves-1928.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A beam grows and fades", he: "אלומה מתחזקת ודועכת" },
        caption: {
          en: "Measurements by Davisson and Germer, as Davisson printed them in the Bell System Technical Journal of January 1928. In each upper curve the distance from the crystal shows how many electrons came off in that direction. A spur appears as the voltage rises, is longest at 54 volts and 50 degrees, and fades by 68. The lower graph was made by turning the crystal at 54 volts. The three tall peaks repeat every third of a turn, as the rows of atoms do.",
          he: "מדידות של דייוויסון וגרמר, כפי שדייוויסון הדפיס אותן ב־Bell System Technical Journal של ינואר 1928. בכל אחת מהעקומות העליונות המרחק מהגביש מראה כמה אלקטרונים יצאו בכיוון הזה. כשהמתח עולה מופיע זיז. הוא ארוך ביותר ב־54 וולט וב־50 מעלות, ודועך עד 68 וולט. הגרף התחתון נמדד בסיבוב הגביש ב־54 וולט. שלושת השיאים הגבוהים חוזרים כל שליש סיבוב, כמו שורות האטומים.",
        },
        alt: {
          en: "A printed figure with a drawing of the cut crystal, a row of eight curves marked from 36 to 68 volts, the one at 54 volts with a long spur marked 50 degrees, and below them a graph with three tall and three low peaks.",
          he: "איור מודפס: ציור של הגביש החתוך, שורה של שמונה עקומות המסומנות מ־36 עד 68 וולט, ובעקומה של 54 וולט זיז ארוך המסומן 50 מעלות, ומתחתיהן גרף עם שלושה שיאים גבוהים ושלושה נמוכים.",
        },
        term: "davisson-germer-experiment",
      }),
      figure("lester-germer/leed-screen.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "A surface on a screen", he: "פני שטח על מסך" },
        caption: {
          en: "A modern low-energy electron diffraction pattern of silicon. The electrons come back from the (100) face of the crystal, are speeded up and strike a fluorescent screen, the arrangement Germer and his colleagues made practical in 1960. Each spot is one diffracted beam. The faint spots between the bright ones appear because the top layer of atoms has paired up, so its pattern repeats at twice the spacing of the layers below.",
          he: "תבנית מודרנית של עקיפת אלקטרונים איטיים מצורן. האלקטרונים חוזרים מפאת (100) של הגביש, מואצים ופוגעים במסך פלואורסצנטי, המערך שגרמר ועמיתיו הפכו לשימושי ב־1960. כל כתם הוא אלומה אחת שעברה עקיפה. הכתמים החלשים שבין הבהירים מופיעים משום שהאטומים בשכבה העליונה הסתדרו בזוגות, ולכן התבנית שלה חוזרת במרווח כפול מזה של השכבות שמתחתיה.",
        },
        alt: {
          en: "A round glowing screen seen through a window, covered with a square grid of bright and faint spots; the dark holder of the crystal blocks the middle.",
          he: "מסך עגול וזוהר שנראה דרך חלון, מכוסה ברשת ריבועית של כתמים בהירים וחלשים; המחזיק הכהה של הגביש מסתיר את האמצע.",
        },
        term: "electron-diffraction",
      }),
    ],
    formulas: [
      {
        tex: "\\lambda = \\frac{h}{\\sqrt{2 m_e e V}} \\approx \\frac{1.226\\ \\text{nm}}{\\sqrt{V}}",
        text: {
          en: "The wavelength of an electron that has been accelerated through V volts, with V as a plain number in the last form. It explains why both of Germer's fields worked. At about 100 volts the wavelength is 0.12 nm, comparable to the distance between atoms, so the beams leave at wide angles. At 50,000 volts it is only 0.005 nm (there relativity shortens it by another two per cent), and the whole pattern shrinks to within a few degrees of the beam.",
          he: "אורך הגל של אלקטרון שהואץ במתח של V וולט; בצורה האחרונה V הוא מספר בלבד. הנוסחה מסבירה מדוע שני התחומים שבהם עבד גרמר הצליחו. בכ־100 וולט אורך הגל הוא ‎0.12 nm‎, דומה למרחק בין אטומים, ולכן האלומות יוצאות בזוויות רחבות. ב־50,000 וולט הוא רק ‎0.005 nm‎ (שם היחסות מקצרת אותו בעוד שני אחוזים), והתבנית כולה מתכווצת לכמה מעלות סביב האלומה.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
      {
        tex: "D\\,\\sin\\varphi = n\\lambda \\quad\\longrightarrow\\quad 2D\\,\\sin\\varphi = n\\lambda",
        text: {
          en: "Reading a surface from its beams. Rows of atoms a distance D apart, struck head-on, send beams out at the angles φ from the incoming direction given by the first form. If the outermost layer repeats only at every second row, because gas has settled on it or its atoms have shifted, the spacing becomes 2D and new beams appear halfway between the old ones, measured in sin φ. Extra spots therefore reveal a layer one atom thick that X-rays pass straight through.",
          he: "כך קוראים פני שטח מהאלומות שלהם. שורות אטומים במרחק D זו מזו, שהאלומה פוגעת בהן חזיתית, שולחות אלומות בזוויות φ ביחס לכיוון הכניסה, לפי הצורה הראשונה. אם השכבה החיצונית חוזרת על עצמה רק בכל שורה שנייה, כי התיישב עליה גז או כי האטומים שלה זזו, המרווח נעשה ‎2D‎ ואלומות חדשות מופיעות באמצע הדרך בין הישנות, כשמודדים לפי sin φ. לכן כתמים נוספים מגלים שכבה בעובי של אטום אחד, שקרני רנטגן עוברות ישר דרכה.",
        },
        topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      },
    ],
    table: {
      title: { en: "Electrons Germer worked with", he: "האלקטרונים שגרמר עבד איתם" },
      intro: {
        en: "Voltages from the 1927 records and from Germer's article of 1964. The wavelengths are computed from h/p with modern constants.",
        he: "המתחים לקוחים מהרישומים של 1927 ומהמאמר של גרמר מ־1964. אורכי הגל חושבו מתוך h/p עם קבועים מודרניים.",
      },
      header: [
        { en: "Voltage", he: "מתח" },
        { en: "Wavelength", he: "אורך גל" },
        { en: "Where it was used", he: "היכן שימש" },
      ],
      rows: [
        ["54 V", "0.167 nm", { en: "The best-known beam from nickel, at 50 degrees, 1927", he: "האלומה הידועה ביותר מניקל, ב־50 מעלות, 1927" }],
        ["65 V", "0.152 nm", { en: "The first beam ever seen, 6 January 1927", he: "האלומה הראשונה שנראתה אי פעם, 6 בינואר 1927" }],
        ["75 V", "0.142 nm", { en: "Tungsten covered with one full layer of oxygen, 1964", he: "טונגסטן מכוסה בשכבה מלאה אחת של חמצן, 1964" }],
        ["98 V", "0.124 nm", { en: "A clean tungsten surface on the fluorescent screen, 1964", he: "משטח טונגסטן נקי על המסך הפלואורסצנטי, 1964" }],
        ["50,000 V", "0.0054 nm", { en: "Conventional electron diffraction by thin films and crystals", he: "עקיפת אלקטרונים רגילה בשכבות דקות ובגבישים" }],
      ],
    },
    links: [
      {
        url: "https://aip.brightspotcdn.com/PTO.v31.i1.34_1.online.pdf",
        label: { en: "Electron diffraction: fifty years ago, by Richard Gehrenbeck (1978), with notebook pages in Germer's hand", he: "עקיפת אלקטרונים: לפני חמישים שנה, מאת ריצ׳רד גרנבק (1978), עם עמודי מחברת בכתב ידו של גרמר" },
        publisher: "Physics Today",
      },
      {
        url: "https://aip.brightspotcdn.com/PTO.v17.i7.19_1.online.pdf",
        label: { en: "Low-Energy Electron Diffraction, by Lester Germer (1964)", he: "Low-Energy Electron Diffraction, מאת לסטר גרמר (1964)" },
        publisher: "Physics Today",
      },
      {
        url: "https://aip.brightspotcdn.com/PTO.v25.i1.97_2.online.pdf",
        label: { en: "Obituary by Alfred MacRae, January 1972", he: "הספד מאת אלפרד מקריי, ינואר 1972" },
        publisher: "Physics Today",
      },
      {
        url: "https://archive.org/details/sim_nature-uk_1927-04-16_119_2998",
        label: { en: "Nature, 16 April 1927, with the note on pages 558 to 560", he: "Nature, ‏16 באפריל 1927, עם הרשימה בעמודים 558 עד 560" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.lindahall.org/about/news/scientist-of-the-day/lester-germer/",
        label: { en: "Scientist of the Day: Lester Germer", he: "מדען היום: לסטר גרמר" },
        publisher: "Linda Hall Library",
      },
      {
        url: "https://www.fi.edu/en/laureates/lester-h-germer",
        label: { en: "The Elliott Cresson Medal of 1931", he: "מדליית אליוט קרסון לשנת 1931" },
        publisher: "The Franklin Institute",
      },
    ],
    terms: ["davisson-germer-experiment", "electron-diffraction", "de-broglie-wavelength", "crystal-lattice", "matter-wave", "braggs-law"],
  },
  "george-paget-thomson": {
    figures: [
      figure("george-paget-thomson/gold-rings-trillat.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Rings from beaten gold", he: "טבעות מזהב מרוקע" },
        caption: {
          en: "Electrons of 40,000 volts after passing through beaten gold leaf. The French physicist Jean-Jacques Trillat took this photograph; Thomson used the same metal and voltages between 24,600 and 61,200. The leaf holds a great many small crystals. Each ring comes from one set of atomic planes, reflected by every crystal that happens to be tilted at the right angle. The two innermost rings lie close together, just as Thomson described.",
          he: "אלקטרונים של 40,000 וולט אחרי שעברו דרך עלה זהב מרוקע. את התצלום צילם הפיזיקאי הצרפתי ז׳אן־ז׳אק טרייא; תומסון השתמש באותה מתכת ובמתחים שבין 24,600 ל־61,200. בעלה יש גבישים קטנים רבים מאוד. כל טבעת באה מקבוצה אחת של מישורי אטומים, ומחזיר אותה כל גביש שנטוי במקרה בזווית הנכונה. שתי הטבעות הפנימיות ביותר קרובות זו לזו, בדיוק כפי שתיאר תומסון.",
        },
        alt: {
          en: "A square photographic print of thin dark concentric rings around a dark central spot, parts of the rings darker than the rest; handwriting underneath reads Or battu 40 K.V.",
          he: "תצלום ריבועי של טבעות דקות וכהות בעלות מרכז משותף סביב כתם מרכזי כהה, חלקים מהן כהים יותר מהשאר; מתחתיו כתוב בכתב יד Or battu 40 K.V.",
        },
        term: "electron-diffraction",
      }),
      figure("george-paget-thomson/aluminium-arcs-trillat.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "When the crystals line up", he: "כשהגבישים מסתדרים" },
        caption: {
          en: "Aluminium at the same voltage, also photographed by Trillat. The rings have broken into short arcs because rolling the foil has turned most of its crystals the same way. Thomson saw this in 1927 and used it as a second test: he worked out which rings should vanish and where the arcs should fall for crystals lined up by rolling, and found them there.",
          he: "אלומיניום באותו מתח, גם הוא בצילום של טרייא. הטבעות נשברו לקשתות קצרות, כי ערגול הרדיד סובב את רוב הגבישים שלו לאותו כיוון. תומסון ראה זאת ב־1927 והפך זאת למבחן שני: הוא חישב אילו טבעות אמורות להיעלם והיכן אמורות להופיע הקשתות אם הגבישים הסתדרו בערגול, ומצא אותן שם.",
        },
        alt: {
          en: "A square photographic print with a dark central spot and, around it, two circles made of short separate dark arcs; handwriting underneath reads Aluminium, 40 K.V.",
          he: "תצלום ריבועי עם כתם מרכזי כהה, וסביבו שני מעגלים שעשויים מקשתות כהות קצרות ונפרדות; מתחתיו כתוב בכתב יד Aluminium, 40 K.V.",
        },
        term: "crystal-lattice",
      }),
      figure("george-paget-thomson/aberdeen-plaque.avif", {
        beside: "biography",
        at: 1,
        title: { en: "Where the rings were made", he: "המקום שבו נוצרו הטבעות" },
        caption: {
          en: "The Institute of Physics plaque at Marischal College, Aberdeen. It marks the building where Thomson worked from 1922 to 1930, and it also names C. G. Fraser, the technician. Thomson thanked Fraser in the 1928 paper for help in preparing the films, the hardest part of the experiment.",
          he: "הלוחית של המכון לפיזיקה בקולג׳ מרישל, אברדין. היא מציינת את הבניין שבו עבד תומסון מ־1922 עד 1930, ומזכירה גם את הטכנאי ק׳ ג׳ פרייזר. במאמר מ־1928 הודה תומסון לפרייזר על עזרתו בהכנת השכבות הדקות, החלק הקשה ביותר בניסוי.",
        },
        alt: {
          en: "A round plaque on a granite wall with the name George Paget Thomson, the years 1892 to 1975 and a text about the Nobel Prize of 1937.",
          he: "לוחית עגולה על קיר גרניט, עם השם George Paget Thomson, השנים 1892 עד 1975 וטקסט על פרס נובל של 1937.",
        },
      }),
    ],
    formulas: [
      {
        tex: "D\\,\\sqrt{V} \\approx \\text{constant}",
        text: {
          en: "Thomson's first test. The wavelength of an electron falls as one over the square root of the voltage V, and the diameter D of a ring grows in proportion to the wavelength, so their product should not change. In gold, V went from 24,600 to 61,200 volts and the product stayed within 3 per cent of its average (with a small correction for relativity). This shows that λ is proportional to 1/p, and needs no knowledge of the crystal.",
          he: "המבחן הראשון של תומסון. אורך הגל של אלקטרון קטן ביחס הפוך לשורש המתח V, וקוטר הטבעת D גדל ביחס ישר לאורך הגל, ולכן המכפלה D√V אינה אמורה להשתנות. בזהב עלה V מ־24,600 ל־61,200 וולט, והמכפלה נשארה בטווח של 3 אחוזים מהממוצע שלה (עם תיקון יחסותי קטן). זה מראה ש־λ פרופורציוני ל־‎1/p‎, ואין צורך לדעת דבר על הגביש.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
      {
        tex: "2d\\,\\sin\\theta = n\\lambda, \\qquad d = \\frac{a}{\\sqrt{h^2+k^2+l^2}}",
        text: {
          en: "His second test. Bragg's law gives the angle θ at which planes a distance d apart reflect the wave, and the beam is turned through 2θ. In a cubic crystal with cell edge a, the whole numbers h, k and l label the planes; here h is not Planck's constant. For gold the rings should have diameters in the ratio √3 : √4 : √8 : √11, and they did. The wavelength from h/p then gave a cell edge about 6 per cent below the X-ray value, the error he later traced to his voltage measurement.",
          he: "המבחן השני שלו. חוק בראג נותן את הזווית θ שבה מישורים במרחק d זה מזה מחזירים את הגל, והאלומה מוסטת ב־‎2θ‎. בגביש קובי שאורך הצלע של התא שלו a, המספרים השלמים h, ‏k ו־l מסמנים את המישורים; כאן h אינו קבוע פלאנק. בזהב קוטרי הטבעות אמורים להתייחס זה לזה כמו ‎√3 : √4 : √8 : √11‎, וכך היה. אורך הגל מתוך h/p נתן אז תא שצלעו קטנה בכ־6 אחוזים מהערך של קרני רנטגן, שגיאה שאחר כך מצא את מקורה במדידת המתח שלו.",
        },
        topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      },
      {
        tex: "D \\approx \\frac{2 L \\lambda}{d}",
        text: {
          en: "Why the rings were large enough to measure. At 40,000 volts the electron's wavelength is only 0.006 nm, about a fortieth of the distance between the planes in gold, so the beam is turned by about a degree and a half. Over the L = 32.5 cm from the film to the plate this opens into a ring roughly 2 cm across.",
          he: "מדוע הטבעות היו גדולות מספיק כדי למדוד אותן. ב־40,000 וולט אורך הגל של האלקטרון הוא רק ‎0.006 nm‎, בערך חלק הארבעים מהמרחק בין המישורים בזהב, ולכן האלומה מוסטת בכמעלה וחצי. לאורך ‎L = 32.5 cm‎ מהשכבה עד הלוח זה נפתח לטבעת ברוחב של כ־‎2 cm‎.",
        },
        topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      },
    ],
    table: {
      title: { en: "Six plates of gold, October 1927", he: "שישה לוחות של זהב, אוקטובר 1927" },
      intro: {
        en: "The voltage, the ring diameter and the product are Thomson's own, from page 604 of the 1928 paper; the product includes his relativity correction, and D is the mean of the two inner rings. The wavelengths are computed here from h/p with modern constants.",
        he: "המתח, קוטר הטבעת והמכפלה הם של תומסון עצמו, מעמוד 604 במאמר מ־1928; המכפלה כוללת את התיקון היחסותי שלו, ו־D הוא הממוצע של שתי הטבעות הפנימיות. אורכי הגל חושבו כאן מתוך h/p עם קבועים מודרניים.",
      },
      header: [
        { en: "Voltage", he: "מתח" },
        { en: "Wavelength from h/p", he: "אורך הגל מתוך h/p" },
        { en: "Ring diameter D", he: "קוטר הטבעת D" },
        { en: "D × √V, corrected", he: "‎D × √V‎, אחרי תיקון" },
      ],
      rows: [
        ["24,600 V", "7.73 pm", "2.50 cm", "398"],
        ["31,800 V", "6.77 pm", "2.15 cm", "390"],
        ["39,400 V", "6.06 pm", "2.00 cm", "404"],
        ["45,600 V", "5.62 pm", "1.86 cm", "405"],
        ["54,300 V", "5.13 pm", "1.63 cm", "388"],
        ["61,200 V", "4.82 pm", "1.61 cm", "410"],
      ],
    },
    links: [
      {
        url: "https://collection.sciencemuseumgroup.org.uk/objects/co5610/electron-diffraction-camera-1925",
        label: { en: "Thomson's original electron diffraction camera", he: "מצלמת עקיפת האלקטרונים המקורית של תומסון" },
        publisher: "Science Museum Group",
      },
      {
        url: "https://web.pdx.edu/~pmoeck/pdf/Thomson%201928.pdf",
        label: { en: "Experiments on the Diffraction of Cathode Rays (1928), the original paper", he: "Experiments on the Diffraction of Cathode Rays ‏(1928), המאמר המקורי" },
        publisher: "Portland State University",
      },
      {
        url: "https://archive.org/details/sim_nature-uk_1927-06-18_119_3007",
        label: { en: "Nature, 18 June 1927, with the first rings on page 890", he: "Nature, ‏18 ביוני 1927, עם הטבעות הראשונות בעמוד 890" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1937/thomson/biographical/",
        label: { en: "George Paget Thomson, a biography", he: "ג׳ורג׳ פאג׳ט תומסון, ביוגרפיה" },
        publisher: "Nobel Foundation",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/thomson-george-paget",
        label: { en: "George Paget Thomson in the Complete Dictionary of Scientific Biography", he: "ג׳ורג׳ פאג׳ט תומסון ב־Complete Dictionary of Scientific Biography" },
        publisher: "Encyclopedia.com",
      },
      {
        url: "https://www.cambridge.org/core/product/identifier/S0007087410000026/type/journal_article",
        label: { en: "Electron diffraction chez Thomson, by Jaume Navarro (2010), on father and son", he: "Electron diffraction chez Thomson, מאת ז׳אומה נבארו (2010), על האב והבן" },
        publisher: "British Journal for the History of Science",
      },
    ],
    terms: ["electron-diffraction", "de-broglie-wavelength", "matter-wave", "braggs-law", "crystal-lattice", "wave-particle-duality", "electron-microscope"],
  },
  "akira-tonomura": {
    figures: [
      figure("akira-tonomura/single-electron-buildup.avif", {
        beside: "biography",
        at: 4,
        title: { en: "One electron at a time", he: "אלקטרון אחד בכל פעם" },
        caption: {
          en: "Every dot is one electron arriving at the detector. The picture gives 11 electrons in frame a, 200 in b, 6,000 in c and 140,000 in d. The first frames look random. The fringes appear only when thousands of arrivals are added together, although each electron crossed the instrument alone. These frames came from Tonomura himself; the ones printed in the 1989 paper have other counts, up to 70,000.",
          he: "כל נקודה היא אלקטרון אחד שהגיע לגלאי. התמונה מציינת 11 אלקטרונים בפריים a, ‏200 ב־b, ‏6,000 ב־c ו־140,000 ב־d. הפריימים הראשונים נראים אקראיים. הפסים מופיעים רק כשמצטברות אלפי פגיעות, אף שכל אלקטרון עבר במכשיר לבדו. הפריימים האלה הגיעו מטונומורה עצמו; באלה שנדפסו במאמר מ־1989 המספרים אחרים, עד 70,000.",
        },
        alt: {
          en: "Four panels of bright dots on a dark ground, marked a to d. Panel a has a few scattered dots, b has many, c is crowded, and in d the dots form upright bands.",
          he: "ארבע תמונות של נקודות בהירות על רקע כהה, מסומנות a עד d. ב־a כמה נקודות מפוזרות, ב־b רבות, c צפופה, וב־d הנקודות יוצרות פסים אנכיים.",
        },
        term: "wave-particle-duality",
      }),
      figure("akira-tonomura/electron-holography.avif", {
        beside: "biography",
        at: 2,
        title: { en: "How an electron hologram is made", he: "איך יוצרים הולוגרמה של אלקטרונים" },
        caption: {
          en: "The object fills one half of the beam and the other half passes it by. Below the lenses a thin charged wire, the biprism, bends the two halves towards each other. Where they overlap they make fringes, and the object's effect on the phase shows as a shift of those fringes. Take the object away and this is the arrangement that replaces two slits in the experiment of 1989.",
          he: "העצם ממלא חצי אחד של האלומה, והחצי השני עובר לצידו. מתחת לעדשות חוט טעון ודק, הדו־מנסרה, מטה את שני החצאים זה אל זה. במקום שבו הם חופפים נוצרים פסים, וההשפעה של העצם על המופע נראית כהסחה של הפסים האלה. הוציאו את העצם, וקיבלתם את המערך שמחליף שני סדקים בניסוי של 1989.",
        },
        alt: {
          en: "A diagram from top to bottom: an electron source, a lens, an irregular object in one half of the beam, a second lens, a biprism wire between two plates, and two overlapping beams with a wavy fringe line at the bottom.",
          he: "תרשים מלמעלה למטה: מקור אלקטרונים, עדשה, עצם לא סדיר בחצי אחד של האלומה, עדשה שנייה, חוט של דו־מנסרה בין שני לוחות, ולמטה שתי אלומות חופפות עם קו פסים גלי.",
        },
        term: "electron-biprism",
      }),
      figure("akira-tonomura/aharonov-bohm-paths.avif", {
        beside: "biography",
        at: 3,
        title: { en: "A field that neither path enters", he: "שדה שאף מסלול אינו נכנס אליו" },
        caption: {
          en: "Two electron paths enclose a magnetic field B without touching it. Aharonov and Bohm predicted that the fringes on the screen still shift when the enclosed field changes. The diagram shows the principle with two slits. Tonomura's group closed the field into a ring instead, so that one path ran through the hole and the other outside.",
          he: "שני מסלולים של אלקטרונים מקיפים שדה מגנטי B בלי לגעת בו. אהרונוב ובוהם חזו שהפסים על המסך יזוזו בכל זאת כשהשדה המוקף משתנה. התרשים מראה את העיקרון עם שני סדקים. הקבוצה של טונומורה סגרה את השדה בתוך טבעת, כך שמסלול אחד עבר דרך החור והאחר מחוצה לו.",
        },
        alt: {
          en: "A line diagram: electrons leave a point at the top, pass through two openings in a barrier along path one and path two, go round a circle marked B, and meet on a dashed screen marked interference.",
          he: "תרשים קווי: אלקטרונים יוצאים מנקודה למעלה, עוברים בשני פתחים במחסום לאורך מסלול 1 ומסלול 2, מקיפים עיגול המסומן B, ונפגשים על מסך מקווקו המסומן כהתאבכות.",
        },
        term: "aharonov-bohm-effect",
      }),
    ],
    formulas: [
      {
        tex: "\\lambda = \\frac{h}{\\sqrt{2 m_e e V\\left(1 + \\dfrac{eV}{2 m_e c^2}\\right)}}",
        text: {
          en: "The wavelength of an electron accelerated through a voltage V; the bracket is the correction for relativity. At the 50,000 volts of the 1989 experiment it gives 0.0054 nm, dozens of times less than the width of an atom. That is why no ordinary pair of slits would do, and why the fringes had to be magnified before they could be seen.",
          he: "אורך הגל של אלקטרון שהואץ במתח V; הסוגריים הם התיקון היחסותי. ב־50,000 הוולט של הניסוי מ־1989 הנוסחה נותנת ‎0.0054 nm‎, עשרות מונים פחות מרוחבו של אטום. לכן שום זוג סדקים רגיל לא היה מתאים, ולכן היה צריך להגדיל את הפסים לפני שאפשר היה לראות אותם.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
      {
        tex: "s = \\frac{\\lambda}{2\\beta}",
        text: {
          en: "The distance s between fringes when two waves cross at a small angle 2β, in radians. In the 1989 experiment the two halves of the beam met at 2β = 8 × 10⁻⁶, eight millionths of a radian, and the fringes were 0.7 micrometres apart. Magnified 2,000 times, they were 1.4 mm apart on the detector.",
          he: "המרחק s בין הפסים כששני גלים נחתכים בזווית קטנה ‎2β‎, ברדיאנים. בניסוי מ־1989 נפגשו שני חצאי האלומה בזווית ‎2β = 8 × 10⁻⁶‎, שמונה מיליוניות הרדיאן, והמרחק בין הפסים היה 0.7 מיקרומטר. אחרי הגדלה של פי 2,000 הם היו במרחק ‎1.4 mm‎ זה מזה על הגלאי.",
        },
        topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
      },
      {
        tex: "\\Delta\\varphi = \\frac{e\\,\\Phi}{\\hbar}",
        text: {
          en: "The size of the Aharonov–Bohm phase difference between two paths that enclose a magnetic flux Φ. Only the enclosed flux matters, not any field on the paths. The flux trapped by a superconductor comes in steps of h/2e, and one step gives a phase of exactly π, or half a fringe.",
          he: "גודל הפרש המופע של אהרונוב–בוהם בין שני מסלולים שמקיפים שטף מגנטי Φ. רק השטף המוקף קובע, ולא שדה כלשהו שנמצא על המסלולים. השטף שלכוד במוליך־על בא בצעדים של h/2e, וצעד אחד נותן מופע של π בדיוק, כלומר חצי פס.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
      },
    ],
    table: {
      title: { en: "The 1989 experiment in numbers", he: "הניסוי של 1989 במספרים" },
      intro: {
        en: "All values are from the paper in the American Journal of Physics, rounded as the authors give them.",
        he: "כל הערכים לקוחים מהמאמר ב־American Journal of Physics, מעוגלים כפי שהמחברים נתנו אותם.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Value", he: "ערך" },
      ],
      rows: [
        [{ en: "Accelerating voltage", he: "מתח מאיץ" }, "50,000 V"],
        [{ en: "Electron wavelength", he: "אורך הגל של האלקטרון" }, "0.0054 nm"],
        [{ en: "Fringe spacing before magnification", he: "המרחק בין הפסים לפני ההגדלה" }, "0.7 μm"],
        [{ en: "Fringe spacing on the detector", he: "המרחק בין הפסים על הגלאי" }, "1.4 mm"],
        [{ en: "Arrival rate", he: "קצב ההגעה" }, { en: "about 1,000 per second", he: "כ־1,000 בשנייה" }],
        [{ en: "Distance from source to screen", he: "המרחק מהמקור למסך" }, "1.5 m"],
        [{ en: "Average gap between electrons", he: "המרחק הממוצע בין אלקטרונים" }, { en: "more than 100 km", he: "יותר מ־‎100 km‎" }],
        [{ en: "Recording time", he: "משך הרישום" }, { en: "about 20 minutes", he: "כ־20 דקות" }],
        [{ en: "Electrons in the last frame", he: "אלקטרונים בפריים האחרון" }, "70,000"],
      ],
    },
    links: [
      {
        url: "https://www.famaf.unc.edu.ar/~gcas/cuantica1/tonomura89-young_e-.pdf",
        label: { en: "Demonstration of single-electron buildup of an interference pattern (1989), the original paper", he: "Demonstration of single-electron buildup of an interference pattern ‏(1989), המאמר המקורי" },
        publisher: "National University of Córdoba",
      },
      {
        url: "https://aip.brightspotcdn.com/PTO.v66.i4.70_1.online.pdf",
        label: { en: "Akira Tonomura, an obituary by Nobuyuki Osakabe (2013)", he: "אקירה טונומורה, הספד מאת נובויוקי אוסקבה (2013)" },
        publisher: "Physics Today",
      },
      {
        url: "https://www.oist.jp/node/6279",
        label: { en: "A tribute to Akira Tonomura", he: "לזכרו של אקירה טונומורה" },
        publisher: "Okinawa Institute of Science and Technology",
      },
      {
        url: "https://snf.ieeecsc.org/files/ieeecsc/2023-09/Akira_tonomura_achievements.pdf",
        label: { en: "Scientific achievements of Akira Tonomura, with references", he: "ההישגים המדעיים של אקירה טונומורה, עם הפניות" },
        publisher: "IEEE Council on Superconductivity",
      },
      {
        url: "https://physicsworld.com/a/the-double-slit-experiment/",
        label: { en: "The double-slit experiment, with letters from the Bologna group and from Tonomura", he: "ניסוי שני הסדקים, עם מכתבים של הקבוצה מבולוניה ושל טונומורה" },
        publisher: "Physics World",
      },
      {
        url: "https://www.fi.edu/laureates/akira-tonomura",
        label: { en: "Akira Tonomura, Benjamin Franklin Medal", he: "אקירה טונומורה, מדליית בנג׳מין פרנקלין" },
        publisher: "The Franklin Institute",
      },
    ],
    terms: ["electron-biprism", "matter-wave-interferometry", "wave-particle-duality", "fringe-visibility", "probability-amplitude", "which-path-information", "electron-microscope", "aharonov-bohm-effect", "de-broglie-wavelength"],
  },
  "william-henry-bragg": {
    figures: [
      figure("william-henry-bragg/range-apparatus-1912.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Measuring how far alpha rays go", he: "איך מודדים כמה רחוק מגיעות קרני אלפא" },
        caption: {
          en: "The range apparatus, drawn in his Studies in Radioactivity (1912). Radium lies on the plate RR, under a bundle of narrow tubes that lets only upright rays through. A screw raises it towards the ionisation chamber between the plate QQ and the gauze. The scale at the foot reads the distance.",
          he: "מתקן הטווח, כפי שצויר בספרו Studies in Radioactivity ‏(1912). הרדיום מונח על הלוח RR, מתחת לצרור של צינורות צרים שמעביר רק קרניים זקופות. בורג מרים אותו לעבר תא היינון שבין הלוח QQ לרשת. בסולם שבתחתית קוראים את המרחק.",
        },
        alt: {
          en: "A printed section drawing of a sealed metal chamber with a central rod carrying a small platform, a flat plate above it, a thermometer, and a long screw with a scale below.",
          he: "שרטוט חתך מודפס של תא מתכת אטום, ובו מוט מרכזי הנושא במה קטנה, לוח שטוח מעליה, מד חום, ובורג ארוך עם סולם מתחת.",
        },
      }),
      figure("william-henry-bragg/x-ray-spectrometer.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The X-ray spectrometer", he: "ספקטרומטר קרני הרנטגן" },
        caption: {
          en: "A spectrometer Bragg developed at Leeds and used with his son. X-rays pass through two adjustable slits and strike a crystal on the round, graduated table. The brass cylinder on the swinging arm is the ionisation chamber: the gas inside conducts when reflected X-rays enter it.",
          he: "ספקטרומטר שבראג פיתח בלידס ועבד בו עם בנו. קרני רנטגן עוברות בשני סדקים מתכווננים ופוגעות בגביש שעל השולחן העגול והמשונת. גליל הפליז שעל הזרוע המסתובבת הוא תא היינון: הגז שבתוכו מוליך כשנכנסות אליו קרני רנטגן מוחזרות.",
        },
        alt: {
          en: "A wooden stand with a round brass turntable holding a small crystal, two brass slits behind it, and an arm carrying a horizontal brass cylinder; a dark metal box sits on the base.",
          he: "כן עץ ועליו שולחן פליז עגול ומסתובב הנושא גביש קטן, מאחוריו שני סדקי פליז, וזרוע שעליה גליל פליז אופקי; על הבסיס עומדת תיבת מתכת כהה.",
        },
        term: "braggs-law",
      }),
      figure("william-henry-bragg/ionisation-curves-1912.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "Four steps, four substances", he: "ארבע מדרגות, ארבעה חומרים" },
        caption: {
          en: "Ionisation at each distance from a radium source. The vertical scale is distance in centimetres. Curve A was taken with fresh radium and has one step. By curve E, 28 days later, three more substances have grown in the source and each has added a step at its own range.",
          he: "היינון בכל מרחק ממקור רדיום. הציר האנכי הוא המרחק בסנטימטרים. עקומה A נמדדה עם רדיום טרי, ויש בה מדרגה אחת. עד עקומה E, כעבור 28 ימים, נוצרו במקור עוד שלושה חומרים, וכל אחד הוסיף מדרגה בטווח שלו.",
        },
        alt: {
          en: "A printed graph on a square grid with five stepped curves marked A to E and a scale from 1 to 7 centimetres, above the printed caption of Fig. 10.",
          he: "גרף מודפס על רשת משבצות, עם חמש עקומות מדורגות המסומנות A עד E וסולם מ־1 עד 7 סנטימטרים, מעל הכיתוב המודפס של Fig. 10.",
        },
      }),
    ],
    formulas: [
      {
        tex: "n\\lambda = 2d\\sin\\theta, \\qquad n = 1, 2, 3, \\ldots",
        text: {
          en: "The law his son found, and the one his spectrometer uses. X-rays of wavelength λ reflect strongly from planes a distance d apart only at certain glancing angles θ. In one experiment with rock salt and X-rays from palladium, the angles were 5.9°, 11.85° and 18.15°. Their sines stand very nearly as 1 : 2 : 3.",
          he: "החוק שמצא בנו, ושעליו מבוסס הספקטרומטר שלו. קרני רנטגן באורך גל λ מוחזרות בעוצמה ממישורים שהמרחק ביניהם d רק בזוויות החליקה θ מסוימות. בניסוי אחד, במלח סלע ובקרני רנטגן מפלדיום, הזוויות היו ⁦5.9°⁩, ⁦11.85°⁩ ו־⁦18.15°⁩. הסינוסים שלהן מתייחסים זה לזה כמעט בדיוק כמו ⁦1 : 2 : 3⁩.",
        },
        topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      },
      {
        tex: "h\\nu = \\frac{hc}{\\lambda} \\approx E_{\\text{electron}}",
        text: {
          en: "With wavelengths measured, he could test Planck's rule on X-rays. The quantum hν of a metal's X-ray came out close to the energy an electron needs to produce that ray. For nickel the 1915 book compares 1.18 × 10⁻⁸ erg from the wavelength with 1.7 × 10⁻⁸ erg from experiments on electrons: the right size, but not exact.",
          he: "כשאורכי הגל נמדדו, הוא יכול היה לבדוק את הכלל של פלאנק בקרני רנטגן. הקוונט hν של קרן הרנטגן של מתכת יצא קרוב לאנרגיה שאלקטרון צריך כדי ליצור את הקרן הזאת. בניקל משווה הספר מ־1915 בין ⁦1.18 × 10⁻⁸ erg⁩, לפי אורך הגל, ל־⁦1.7 × 10⁻⁸ erg⁩, לפי ניסויים באלקטרונים: סדר הגודל נכון, אבל ההתאמה אינה מדויקת.",
        },
        topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      },
      {
        tex: "s \\propto \\sqrt{A}",
        text: {
          en: "The rule he found with Kleeman for alpha particles. The stopping power s of one atom grows roughly as the square root of its atomic weight A, whether the atom is in a gas, a metal or a compound. A silver atom stops 3.11 times as much as an atom of air; the rule alone gives 2.7. It is a useful approximation, not an exact law.",
          he: "הכלל שמצא עם קלימן לחלקיקי אלפא. כושר העצירה s של אטום אחד גדל בקירוב כמו השורש הריבועי של המשקל האטומי שלו A, בין שהאטום נמצא בגז, במתכת או בתרכובת. אטום כסף עוצר פי 3.11 מאטום של אוויר; הכלל לבדו נותן 2.7. זה קירוב שימושי, לא חוק מדויק.",
        },
      },
    ],
    table: {
      title: { en: "How far alpha particles travel in air", he: "כמה רחוק מגיעים חלקיקי אלפא באוויר" },
      intro: {
        en: "Bragg's values from Studies in Radioactivity (1912), for air at 760 mm of mercury and 20 °C. All four substances sit in one old radium source. He noted that later work raised the last value to 7.14 cm.",
        he: "הערכים של בראג מתוך Studies in Radioactivity ‏(1912), לאוויר בלחץ של 760 מ״מ כספית ובטמפרטורה של ⁦20 °C⁩. כל ארבעת החומרים נמצאים במקור רדיום ישן אחד. הוא ציין שעבודה מאוחרת יותר העלתה את הערך האחרון ל־⁦7.14 cm⁩.",
      },
      header: [
        { en: "Name in 1912", he: "השם ב־1912" },
        { en: "Modern name", he: "השם היום" },
        { en: "Range in air", he: "הטווח באוויר" },
      ],
      rows: [
        [{ en: "Radium", he: "רדיום" }, { en: "Radium-226", he: "רדיום־226" }, { en: "3.50 cm", he: "3.50 cm" }],
        [{ en: "Radium emanation", he: "אמנציית הרדיום" }, { en: "Radon-222", he: "רדון־222" }, { en: "4.23 cm", he: "4.23 cm" }],
        [{ en: "Radium A", he: "רדיום A" }, { en: "Polonium-218", he: "פולוניום־218" }, { en: "4.83 cm", he: "4.83 cm" }],
        [{ en: "Radium C", he: "רדיום C" }, { en: "Polonium-214", he: "פולוניום־214" }, { en: "7.06 cm", he: "7.06 cm" }],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/studiesinradioac00bragrich",
        label: { en: "Studies in Radioactivity (1912), a scanned copy", he: "Studies in Radioactivity ‏(1912), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/xrayscrystalstru00braguoft",
        label: { en: "X Rays and Crystal Structure (1915), with W. L. Bragg, a scanned copy", he: "X Rays and Crystal Structure ‏(1915), עם ויליאם לורנס בראג, עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://rigb.org/node/2689",
        label: { en: "His years at the Royal Institution", he: "שנותיו במכון המלכותי" },
        publisher: "Royal Institution",
      },
      {
        url: "https://connect.adelaide.edu.au/nodes/view/25487",
        label: { en: "His research in Adelaide, with letters and newspaper reports", he: "המחקר שלו באדלייד, עם מכתבים וידיעות מהעיתונות" },
        publisher: "Adelaide University",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1915/wh-bragg/biographical/",
        label: { en: "Biography from the 1915 Nobel Prize", he: "ביוגרפיה מפרס נובל 1915" },
        publisher: "Nobel Foundation",
      },
    ],
    terms: ["braggs-law", "crystal-lattice", "constructive-interference", "photon", "wave-particle-duality", "planck-constant", "electron-diffraction"],
  },
  "william-lawrence-bragg": {
    figures: [
      figure("william-lawrence-bragg/spectrometer-detail.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Where the law is measured", he: "כאן מודדים את החוק" },
        caption: {
          en: "The working part of the Braggs' X-ray spectrometer. The rays pass through the two slits to the crystal on the graduated table. The arm carries the brass detector round to meet the reflected ray. The angle between crystal and beam is the θ of Bragg's law.",
          he: "החלק הפעיל בספקטרומטר קרני הרנטגן של האב והבן בראג. הקרניים עוברות בשני הסדקים אל הגביש שעל השולחן המשונת. הזרוע מסובבת את גלאי הפליז עד שהוא פוגש את הקרן המוחזרת. הזווית בין הגביש לאלומה היא ה־θ של חוק בראג.",
        },
        alt: {
          en: "A close view of two adjustable brass slits, a round graduated turntable with a small crystal and a dial, and a brass cylinder lying on a wooden arm.",
          he: "מבט מקרוב על שני סדקי פליז מתכווננים, שולחן עגול, משונת ומסתובב עם גביש קטן וחוגה, וגליל פליז המונח על זרוע עץ.",
        },
        term: "braggs-law",
      }),
      figure("william-lawrence-bragg/sound-ranging-1918.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The end of the war, as sound", he: "סוף המלחמה, כקול" },
        caption: {
          en: "An American sound-ranging film from the front near the River Moselle, 11 November 1918. Each line follows one microphone. One minute before the armistice all guns are firing; one minute after it the lines are flat. The two minutes between are cut out. The American army had taken over the British system.",
          he: "סרט איכון קולי אמריקאי מהחזית ליד נהר המוזל, 11 בנובמבר 1918. כל קו עוקב אחרי מיקרופון אחד. דקה לפני שביתת הנשק כל התותחים יורים; דקה אחריה הקווים שטוחים. שתי הדקות שביניהן נחתכו מהסרט. צבא ארצות הברית אימץ את המערכת הבריטית.",
        },
        alt: {
          en: "A strip of film with several horizontal traces, jagged in one part and nearly straight in the other, with printed times from 10.58-56 to 11.01-03 below.",
          he: "רצועת סרט עם כמה קווים אופקיים, משוננים בחלק אחד וכמעט ישרים בחלק האחר, ומתחתם שעות מודפסות מ־10.58-56 עד 11.01-03.",
        },
      }),
    ],
    formulas: [
      {
        tex: "n\\lambda = 2d\\sin\\theta",
        text: {
          en: "Bragg's law. The wave reflected from the next plane of atoms down travels 2d sin θ farther. The reflections add up when that extra path is a whole number n of wavelengths λ. Here d is the distance between planes and θ is the angle between the beam and the planes. In 1912 he wrote it with a cosine, because he measured the angle from the perpendicular.",
          he: "חוק בראג. הגל שמוחזר ממישור האטומים הבא בעומק עובר דרך ארוכה יותר ב־⁦2d sin θ⁩. ההחזרות מתחברות כשהדרך הנוספת היא מספר שלם n של אורכי גל λ. כאן d הוא המרחק בין המישורים, ו־θ היא הזווית בין האלומה למישורים. ב־1912 הוא כתב את החוק עם קוסינוס, כי מדד את הזווית מהאנך.",
        },
        topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      },
      {
        tex: "\\tfrac{1}{2}Mm = \\rho\\,d^{3}",
        text: {
          en: "How the first spacing was found without knowing any wavelength. In rock salt a cube of side d holds, on average, half a molecule. Its mass, half the molecular weight M times the mass m of a hydrogen atom, equals the density ρ times the volume. With the values of 1915 this gives d = 2.80 × 10⁻⁸ cm.",
          he: "איך נמצא המרווח הראשון בלי לדעת שום אורך גל. במלח סלע, קובייה שצלעה d מכילה בממוצע חצי מולקולה. המסה שלה, מחצית המשקל המולקולרי M כפול המסה m של אטום מימן, שווה לצפיפות ρ כפול הנפח. עם הערכים של 1915 מתקבל ⁦d = 2.80 × 10⁻⁸ cm⁩.",
        },
      },
      {
        tex: "\\lambda = 2d\\sin\\theta = 2(2.80\\times10^{-8}\\ \\text{cm})\\sin 5.9^\\circ = 0.576\\times10^{-8}\\ \\text{cm}",
        text: {
          en: "With d known, one angle gives the wavelength. The X-rays of palladium reflect from rock salt at 5.9°, so their wavelength is 0.576 × 10⁻⁸ cm, or 57.6 picometres. After that the same rays can measure any other crystal.",
          he: "כש־d ידוע, זווית אחת נותנת את אורך הגל. קרני הרנטגן של פלדיום מוחזרות ממלח סלע ב־⁦5.9°⁩, ולכן אורך הגל שלהן הוא ⁦0.576 × 10⁻⁸ cm⁩, כלומר 57.6 פיקומטרים. מכאן אפשר למדוד באותן קרניים כל גביש אחר.",
        },
      },
    ],
    table: {
      title: { en: "Testing a guess: calcite", he: "בודקים ניחוש: קלציט" },
      intro: {
        en: "From X Rays and Crystal Structure (1915). The Braggs assumed a lattice for calcite, calculated the spacing of five sets of planes, and from it the angle for palladium X-rays. Then they compared the angles with their measurements.",
        he: "מתוך X Rays and Crystal Structure ‏(1915). האב והבן בראג הניחו סריג לקלציט, חישבו את המרווח של חמש משפחות של מישורים, וממנו את הזווית לקרני הרנטגן של פלדיום. אחר כך השוו את הזוויות למדידות שלהם.",
      },
      header: [
        { en: "Planes", he: "מישורים" },
        { en: "Calculated spacing", he: "מרווח מחושב" },
        { en: "Calculated angle", he: "זווית מחושבת" },
        { en: "Observed angle", he: "זווית שנמדדה" },
      ],
      rows: [
        ["(100)", { en: "3.04 × 10⁻⁸ cm", he: "⁦3.04 × 10⁻⁸ cm⁩" }, "5.43°", "5.35°"],
        ["(11̄0)", { en: "2.48 × 10⁻⁸ cm", he: "⁦2.48 × 10⁻⁸ cm⁩" }, "6.67°", "6.6°"],
        ["(110)", { en: "1.917 × 10⁻⁸ cm", he: "⁦1.917 × 10⁻⁸ cm⁩" }, "8.63°", "8.70°"],
        ["(111)", { en: "2.79 × 10⁻⁸ cm", he: "⁦2.79 × 10⁻⁸ cm⁩" }, "5.92°", "5.77°"],
        ["(21̄1̄)", { en: "1.43 × 10⁻⁸ cm", he: "⁦1.43 × 10⁻⁸ cm⁩" }, "11.59°", "11.65°"],
      ],
    },
    links: [
      {
        url: "https://www.nobelprize.org/uploads/2018/06/wl-bragg-lecture.pdf",
        label: { en: "His Nobel lecture, given on 6 September 1922", he: "הרצאת הנובל שלו, שנישאה ב־6 בספטמבר 1922" },
        publisher: "Nobel Foundation",
      },
      {
        url: "https://archive.org/details/xrayscrystalstru00braguoft",
        label: { en: "X Rays and Crystal Structure (1915), with W. H. Bragg, a scanned copy", he: "X Rays and Crystal Structure ‏(1915), עם ויליאם הנרי בראג, עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.rigb.org/node/2686",
        label: { en: "His years at the Royal Institution", he: "שנותיו במכון המלכותי" },
        publisher: "Royal Institution",
      },
      {
        url: "https://www.aps.org/apsnews/2019/07/bragg-sound-ranging-artillery",
        label: { en: "Bragg and the sound ranging of guns", he: "בראג והאיכון הקולי של תותחים" },
        publisher: "American Physical Society",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1915/perspectives/",
        label: { en: "The parent trap: father, son and the credit for the work", he: "מלכודת ההורה: אב, בן והזכות על העבודה" },
        publisher: "Nobel Foundation",
      },
    ],
    terms: ["braggs-law", "crystal-lattice", "constructive-interference", "diffraction-em", "wavelength", "huygens-principle", "electron-diffraction"],
  },
  "claus-jonsson": {
    figures: [
      figure("claus-jonsson/two-slits-2013.avif", {
        beside: "biography",
        at: 4,
        title: { en: "One slit, two slits, one slit", he: "סדק אחד, שני סדקים, סדק אחד" },
        caption: {
          en: "A modern repeat, not Jönsson's own plate: Bach, Pope, Liou and Batelaan, 2013. A movable mask uncovers one slit, then both, then only the other, as the small drawings show. One slit gives a smooth band. Both together give separate bright spots. The slits are 62 nm wide and 272 nm apart.",
          he: "חזרה מודרנית על הניסוי, לא לוח של ינסון: באך, פופ, ליו ובטלאן, 2013. מסכה נעה חושפת סדק אחד, אחר כך את שניהם, ואחר כך רק את האחר, כפי שמראים הציורים הקטנים. סדק אחד נותן פס חלק. שניהם יחד נותנים כתמים בהירים נפרדים. רוחב הסדקים ⁦62 nm⁩ והמרחק ביניהם ⁦272 nm⁩.",
        },
        alt: {
          en: "Thirteen narrow strips stacked vertically. Strips near the top and the bottom show one smooth bright band, and the middle strips show the band broken into a row of bright spots.",
          he: "שלוש־עשרה רצועות צרות, זו מעל זו. ברצועות שליד הקצה העליון והתחתון נראה פס בהיר חלק אחד, וברצועות האמצעיות הפס שבור לשורה של כתמים בהירים.",
        },
        term: "double-slit-diffraction",
      }),
      figure("claus-jonsson/electron-build-up-2013.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The step he could not take", he: "הצעד שלא יכול היה לעשות" },
        caption: {
          en: "The same 2013 experiment, recorded electron by electron. The panels hold 2, 7, 209, 1004 and 6235 electrons. Each arrives as one dot, and the bands appear only when many dots have collected. Jönsson's photographs of 1961 show only the finished pattern.",
          he: "אותו ניסוי מ־2013, רשום אלקטרון אחר אלקטרון. בתמונות יש 2, 7, 209, 1004 ו־6235 אלקטרונים. כל אחד מגיע כנקודה אחת, והפסים מופיעים רק כשנאספות נקודות רבות. בתצלומים של ינסון מ־1961 רואים רק את התבנית המוגמרת.",
        },
        alt: {
          en: "A bright row of spots at the top and five dark panels below it, with more and more dots in each, until the last shows several vertical bands.",
          he: "שורה בהירה של כתמים בראש, ומתחתיה חמש תמונות כהות שבכל אחת יותר ויותר נקודות, עד שבאחרונה נראים כמה פסים אנכיים.",
        },
        term: "wave-particle-duality",
      }),
    ],
    formulas: [
      {
        tex: "\\lambda = \\frac{h}{p} \\approx 0.05\\ \\text{Å} \\quad \\text{at } 50\\ \\text{kV}",
        text: {
          en: "De Broglie's wavelength for the electrons Jönsson used: Planck's constant h divided by the momentum p. It is about a hundred thousand times shorter than the wavelength of visible light. That is why the slits had to be so small and the pattern had to be enlarged.",
          he: "אורך גל דה ברויי של האלקטרונים שבהם השתמש ינסון: קבוע פלאנק h חלקי התנע p. הוא קצר פי מאה אלף בערך מאורך הגל של אור נראה. לכן הסדקים היו צריכים להיות קטנים כל כך, ואת התבנית היה צריך להגדיל.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
      {
        tex: "\\Delta x = \\frac{\\lambda L}{d} \\approx \\frac{(5\\times10^{-12}\\ \\text{m})(0.35\\ \\text{m})}{2\\times10^{-6}\\ \\text{m}} \\approx 0.9\\ \\mu\\text{m}",
        text: {
          en: "The distance between neighbouring bright lines. L is the distance from the slits to the pattern and d the distance between the slits. The numbers are from his paper, for slits 2 micrometres apart. The result, worked out here, is under a thousandth of a millimetre.",
          he: "המרחק בין קווים בהירים שכנים. L הוא המרחק מהסדקים לתבנית ו־d המרחק בין הסדקים. המספרים לקוחים מהמאמר שלו, לסדקים במרחק 2 מיקרומטר זה מזה. התוצאה, שחושבה כאן, קטנה מאלפית המילימטר.",
        },
        topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
      },
      {
        tex: "I_N \\propto \\frac{\\sin^{2} N\\zeta}{\\sin^{2}\\zeta}, \\qquad \\zeta = \\frac{\\pi d\\sin\\varphi}{\\lambda}",
        text: {
          en: "The pattern of N very narrow slits, seen at the angle φ. The strongest lines are N² times as bright as one slit alone, and they get sharper as N grows. The real slits have a width, which makes the outer lines weaker.",
          he: "התבנית של N סדקים צרים מאוד, במבט בזווית φ. הקווים החזקים ביותר בהירים פי N² מסדק אחד לבדו, והם נעשים חדים יותר ככל ש־N גדל. לסדקים האמיתיים יש רוחב, והוא מחליש את הקווים החיצוניים.",
        },
      },
    ],
    table: {
      title: { en: "What each added slit does", he: "מה עושה כל סדק נוסף" },
      intro: {
        en: "Relative brightness that wave theory gives for very narrow slits, with one slit counted as 1, as listed in Jönsson's paper. Between the strong lines there are weak ones. He noted that the weak lines are hard to find in his photographs.",
        he: "הבהירות היחסית שתורת הגלים נותנת לסדקים צרים מאוד, כשסדק אחד נחשב 1, כפי שהיא מופיעה במאמר של ינסון. בין הקווים החזקים יש קווים חלשים. הוא ציין שקשה למצוא את הקווים החלשים בתצלומים שלו.",
      },
      header: [
        { en: "Slits", he: "סדקים" },
        { en: "Strong lines", he: "קווים חזקים" },
        { en: "Weak lines between them", he: "קווים חלשים ביניהם" },
      ],
      rows: [
        ["2", "4", { en: "none", he: "אין" }],
        ["3", "9", "1"],
        ["4", "16", "32/27 ≈ 1.19"],
        ["5", "25", { en: "25/16 ≈ 1.56, and 1", he: "⁦25/16 ≈ 1.56⁩, וגם 1" }],
      ],
    },
    links: [
      {
        url: "https://doi.org/10.1007/BF01342460",
        label: { en: "The original paper of 1961, in German", he: "המאמר המקורי מ־1961, בגרמנית" },
        publisher: "Zeitschrift für Physik",
      },
      {
        url: "https://www.unicamp.br/~chibeni/textosdidaticos/jonsson-electron-diffraction-ajp-1974.pdf",
        label: { en: "The English translation of 1974", he: "התרגום לאנגלית מ־1974" },
        publisher: "American Journal of Physics; copy at Unicamp",
      },
      {
        url: "https://physicsworld.com/a/the-double-slit-experiment/",
        label: { en: "The double-slit experiment: who did it first with electrons", he: "ניסוי הסדק הכפול: מי היה הראשון שעשה אותו באלקטרונים" },
        publisher: "Physics World",
      },
      {
        url: "https://uni-tuebingen.de/en/271884",
        label: { en: "Obituary by Amand Faessler, 2024", he: "הספד מאת אמנד פסלר, 2024" },
        publisher: "University of Tübingen",
      },
      {
        url: "https://iopscience.iop.org/article/10.1088/1367-2630/15/3/033018",
        label: { en: "Controlled double-slit electron diffraction, the 2013 repeat", he: "עקיפת אלקטרונים מבוקרת בסדק כפול, החזרה על הניסוי מ־2013" },
        publisher: "New Journal of Physics",
      },
    ],
    terms: ["double-slit-diffraction", "matter-wave", "de-broglie-wavelength", "electron-biprism", "electron-microscope", "constructive-interference", "single-slit-diffraction", "wave-particle-duality"],
  },
  "nicole-oresme": {
    figures: [
      figure("nicole-oresme/latitudes-of-forms-1505.avif", {
        beside: "biography",
        at: 7,
        title: { en: "Changing qualities drawn as figures", he: "תכונות משתנות מצוירות כצורות" },
        caption: {
          en: "First page of De latitudinibus formarum in a Venice edition of 1505. Upright lines stand for the strength of a quality along a base. Equal lines make a rectangle, evenly growing ones a triangle, and other changes make curved or stepped figures. The heading names Oresme (\"Nicholai Horen\"), but historians now think that another author wrote this short book on a theme close to his.",
          he: "העמוד הראשון של De latitudinibus formarum במהדורה מוונציה מ־1505. קווים זקופים מייצגים את עוצמת התכונה לאורך הבסיס. קווים שווים יוצרים מלבן, קווים שגדלים בקצב אחיד יוצרים משולש, ושינויים אחרים יוצרים צורות עקומות או מדורגות. הכותרת נוקבת בשמו של אורם (Nicholai Horen), אבל היסטוריונים סבורים היום שאת הספר הקצר הזה, שנושאו קרוב לשלו, כתב אדם אחר.",
        },
        alt: {
          en: "A printed Latin page in two columns, with small diagrams beside the text: rectangles, triangles, quarter circles and stepped shapes filled with parallel lines.",
          he: "עמוד מודפס בלטינית בשני טורים, ולצד הטקסט תרשימים קטנים: מלבנים, משולשים, רבעי עיגול וצורות מדורגות, מלאים בקווים מקבילים.",
        },
      }),
      figure("nicole-oresme/livre-du-ciel-spheres.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The heavens in the Livre du ciel et du monde", he: "השמיים ב־Livre du ciel et du monde" },
        caption: {
          en: "The spheres of the sky in a manuscript of Oresme's French On the Heavens. From the top down: a sphere of stars, Saturn, Jupiter, Mars, the Sun, Venus, Mercury and the Moon, with the Earth below. The painter curved the spheres around God and not around the Earth. In the text of this work Oresme argues that nobody can prove by experience that these spheres turn and the Earth does not. Paris, Bibliothèque nationale de France, MS français 565, folio 69.",
          he: "גלגלי השמיים בכתב יד של ״על השמיים״ בצרפתית של אורם. מלמעלה למטה: גלגל של כוכבים, שבתאי, צדק, מאדים, השמש, נוגה, כוכב חמה והירח, ומתחתיהם כדור הארץ. הצייר עיקל את הגלגלים סביב אלוהים ולא סביב כדור הארץ. בטקסט של החיבור הזה טוען אורם שאיש אינו יכול להוכיח מן הניסיון שהגלגלים האלה מסתובבים וכדור הארץ לא. פריז, הספרייה הלאומית של צרפת, כתב יד français 565, דף 69.",
        },
        alt: {
          en: "An illuminated manuscript page: nested curved bands filled with gold stars and labelled with the names of the planets, a bearded figure in rays of light above them, and a grassy strip of ground below, over two columns of handwritten French.",
          he: "עמוד מאויר בכתב יד: רצועות מעוקלות זו בתוך זו, מלאות בכוכבים מוזהבים ועליהן שמות כוכבי הלכת, מעליהן דמות מזוקנת בתוך קרני אור, מתחתיהן רצועת קרקע מכוסה עשב, ומתחת לציור שני טורים של כתב בצרפתית.",
        },
      }),
    ],
    formulas: [
      {
        tex: "x - x_0 = \\tfrac{1}{2}\\,(v_0 + v)\\,t",
        text: {
          en: "The rule of the middle instant. When speed changes evenly from v₀ to v, the distance covered is the average of the two speeds times the time. A car that goes evenly from rest to 20 m/s in 10 s covers ½ × 20 × 10 = 100 m, as far as a steady 10 m/s would take it. Scholars at Merton College stated the rule in the 1330s; Oresme proved it by turning the triangle of growing speed into a rectangle of half its height.",
          he: "הכלל של הרגע האמצעי. כשהמהירות משתנה בקצב אחיד מ־v₀ ל־v, הדרך היא הממוצע של שתי המהירויות כפול הזמן. מכונית שמאיצה בקצב אחיד ממנוחה עד ⁦20 m/s⁩ בתוך ⁦10 s⁩ עוברת ⁦½ × 20 × 10 = 100 m⁩, בדיוק כמו במהירות קבועה של ⁦10 m/s⁩. מלומדים במרטון קולג׳ ניסחו את הכלל בשנות ה־30 של המאה ה־14; אורם הוכיח אותו כשהפך את המשולש של המהירות הגדלה למלבן שגובהו חצי.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
      },
      {
        tex: "s_1 : s_2 : s_3 : \\dots = 1 : 3 : 5 : \\dots",
        text: {
          en: "Cut the triangle of evenly growing speed into equal steps of time. The first step holds one small triangle, the second three, the third five, so the distances covered in equal times go as the odd numbers. The result is already close at hand in Oresme's questions on Euclid, as a statement about uniform change. Galileo later used it for falling bodies.",
          he: "חתכו את המשולש של מהירות שגדלה בקצב אחיד לפרקי זמן שווים. בפרק הראשון יש משולש קטן אחד, בשני שלושה ובשלישי חמישה, ולכן הדרכים שנעברות בזמנים שווים מתייחסות זו לזו כמו המספרים האי־זוגיים. התוצאה כבר קרובה מאוד בשאלות של אורם על אוקלידס, כטענה על שינוי אחיד. גלילאו השתמש בה אחר כך לגופים נופלים.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
      },
      {
        tex: "1 + \\tfrac12 + \\left(\\tfrac13 + \\tfrac14\\right) + \\left(\\tfrac15 + \\dots + \\tfrac18\\right) + \\dots \\;>\\; 1 + \\tfrac12 + \\tfrac12 + \\tfrac12 + \\dots",
        text: {
          en: "Why the harmonic series has no limit. Group the terms in twos, fours, eights and so on. Each group is worth more than one half, and there is always another group, so the sum passes any number you name. This is Oresme's own argument, from his questions on Euclid.",
          he: "למה לטור ההרמוני אין גבול. מקבצים את האיברים בזוגות, ברביעיות, בשמיניות וכן הלאה. כל קבוצה שווה יותר מחצי, ותמיד יש עוד קבוצה, ולכן הסכום עובר כל מספר שתבחרו. זה הטיעון של אורם עצמו, מתוך השאלות שלו על אוקלידס.",
        },
      },
      {
        tex: "\\tfrac12 + \\tfrac24 + \\tfrac38 + \\tfrac4{16} + \\tfrac5{32} + \\dots = 2",
        text: {
          en: "An endless sum that does have a limit. Each numerator grows by one while each denominator doubles, and the doubling wins. Oresme proved it with areas in his treatise on configurations: a figure can be infinitely long or tall and still have a finite area.",
          he: "סכום אינסופי שיש לו גבול. כל מונה גדל באחד בזמן שכל מכנה מוכפל, וההכפלה מנצחת. אורם הוכיח זאת בעזרת שטחים בחיבור על התצורות: צורה יכולה להיות ארוכה או גבוהה עד אינסוף, ובכל זאת שטחה סופי.",
        },
      },
    ],
    table: {
      title: { en: "How slowly the harmonic series grows", he: "כמה לאט גדל הטור ההרמוני" },
      intro: {
        en: "Oresme's grouping, with the sums worked out in modern decimals. Every new group adds more than one half, but it needs twice as many terms as the one before. After a million terms the total is still only about 14.4.",
        he: "הקיבוץ של אורם, עם סכומים שחושבו היום בשברים עשרוניים. כל קבוצה חדשה מוסיפה יותר מחצי, אבל דרושים לה פי שניים איברים מאשר לקבוצה שלפניה. אחרי מיליון איברים הסכום הוא עדיין רק 14.4 בערך.",
      },
      header: [
        { en: "Terms in the group", he: "האיברים בקבוצה" },
        { en: "Sum of the group", he: "סכום הקבוצה" },
        { en: "Total so far", he: "הסכום עד כאן" },
      ],
      rows: [
        ["1", "1", "1"],
        ["1/2", "0.500", "1.500"],
        ["1/3 + 1/4", "0.583", "2.083"],
        ["1/5 + … + 1/8", "0.635", "2.718"],
        ["1/9 + … + 1/16", "0.663", "3.381"],
        ["1/17 + … + 1/32", "0.678", "4.058"],
      ],
    },
    links: [
      {
        url: "https://people.clas.ufl.edu/ufhatch/2022/07/28/nicole-oresme-on-the-book-of-the-heavens-and-the-world-of-aristotle",
        label: { en: "Oresme on the turning Earth, from the Livre du ciel et du monde, in English", he: "אורם על כדור הארץ המסתובב, מתוך Livre du ciel et du monde, באנגלית" },
        publisher: "Robert Hatch, University of Florida",
      },
      {
        url: "https://plato.stanford.edu/entries/nicole-oresme/",
        label: { en: "Nicole Oresme, his life and his thought", he: "ניקול אורם, חייו ומחשבתו" },
        publisher: "Stanford Encyclopedia of Philosophy",
      },
      {
        url: "https://doi.org/10.1017/tdo.2022.6",
        label: { en: "The Writings of Nicole Oresme: a systematic inventory, by Di Liscia and Panzica", he: "כתביו של ניקול אורם: רשימה שיטתית, מאת די לישיה ופנציקה" },
        publisher: "Traditio",
      },
      {
        url: "https://archive.org/details/bub_gb_A_wa-fKNyG0C",
        label: { en: "The 1505 book with De latitudinibus formarum, a scanned copy", he: "הספר מ־1505 ובו De latitudinibus formarum, עותק סרוק" },
        publisher: "Internet Archive, from the National Central Library of Rome",
      },
      {
        url: "https://www.lindahall.org/about/news/scientist-of-the-day/nicole-oresme/",
        label: { en: "Oresme and the manuscript of his book on the heavens", he: "אורם וכתב היד של ספרו על השמיים" },
        publisher: "Linda Hall Library",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/Oresme.pdf",
        label: { en: "Oresme, from the Dictionary of Scientific Biography", he: "אורם, מתוך המילון לביוגרפיה מדעית" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["kinematic-equations", "acceleration", "velocity", "derivative", "free-fall"],
  },
  "evangelista-torricelli": {
    figures: [
      figure("evangelista-torricelli/mercury-tubes-1715.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Two tubes, one level", he: "שני צינורות, גובה אחד" },
        caption: {
          en: "Torricelli's letter of 11 June 1644 as printed in the Lezioni accademiche (Florence, 1715), page xxviii. The mercury stands at the same line AB in a plain tube and in one that ends in a large bulb, E. If the empty space did the pulling, the bigger space should pull harder. So the cause is outside, in the air that weighs on the bowl. The sentence \"We live immersed at the bottom of a sea of elemental air\" is on this page.",
          he: "המכתב של טוריצ׳לי מ־11 ביוני 1644 כפי שנדפס ב־Lezioni accademiche (פירנצה, 1715), עמוד xxviii. הכספית עומדת באותו קו AB בצינור פשוט ובצינור שמסתיים בכדור גדול, E. אילו החלל הריק היה מושך, החלל הגדול היה אמור למשוך חזק יותר. לכן הסיבה נמצאת בחוץ, באוויר שמכביד על הקערה. המשפט ״אנחנו חיים שקועים בתחתית של ים של אוויר״ מופיע בעמוד הזה.",
        },
        alt: {
          en: "A page of Italian text in italics with an engraving of two upright tubes standing in one bowl, one with a round bulb at its top, and a horizontal line marking the same height in both.",
          he: "עמוד באיטלקית באותיות נטויות ובו תחריט של שני צינורות זקופים בקערה אחת, בראשו של אחד מהם כדור עגול, וקו אופקי מסמן את אותו גובה בשניהם.",
        },
        term: "atmospheric-pressure",
      }),
      figure("evangelista-torricelli/safety-parabola-1644.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The parabola of safety, 1644", he: "פרבולת הביטחון, 1644" },
        caption: {
          en: "Proposition XXX in Opera geometrica, page 183. A shot leaves A and follows the parabola through P and E. The curve from B through L to C is the limit for every shot of that speed, and the path touches it at L. B is as high as a shot straight up would rise, and A is the focus of the limiting parabola.",
          he: "משפט 30 ב־Opera geometrica, עמוד 183. קליע יוצא מ־A ונע בפרבולה דרך P ו־E. העקומה מ־B דרך L אל C היא הגבול לכל ירייה באותה מהירות, והמסלול משיק לה ב־L. הנקודה B נמצאת בגובה שאליו הייתה מגיעה ירייה ישר למעלה, ו־A היא המוקד של הפרבולה הגובלת.",
        },
        alt: {
          en: "A printed Latin page headed Propositio XXX with a geometrical diagram: a half circle on a vertical line AB, a parabola rising from A, and a larger curve falling from B to C on the base line.",
          he: "עמוד מודפס בלטינית בכותרת Propositio XXX ובו שרטוט גאומטרי: חצי עיגול על קו אנכי AB, פרבולה שעולה מ־A ועקומה גדולה יותר שיורדת מ־B אל C שעל קו הבסיס.",
        },
        term: "projectile-motion",
      }),
      figure("evangelista-torricelli/water-jet-1644.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "Why the jet falls short", he: "למה הסילון אינו מגיע עד הסוף" },
        caption: {
          en: "Page 192 of Opera geometrica. Water from a full vessel A spurts up from the hole B. It ought to reach the level AD of the water surface, but stops lower, at C. Torricelli blames the air and the falling water that gets in the way of the rising water. Cover the hole and uncover it suddenly, he says, and the first drops go higher than the rest.",
          he: "עמוד 192 ב־Opera geometrica. מים מכלי מלא A פורצים כלפי מעלה מהחור B. הם אמורים להגיע לגובה AD של פני המים, אבל נעצרים נמוך יותר, ב־C. טוריצ׳לי מאשים את האוויר ואת המים הנופלים, שמפריעים למים העולים. סגרו את החור ופתחו אותו בבת אחת, הוא אומר, והטיפות הראשונות יעלו גבוה מהאחרות.",
        },
        alt: {
          en: "Part of a page of Latin text in italics with a small woodcut of a tall square vessel and a jet of water that rises from its foot and falls back, ending below a line at the top of the vessel.",
          he: "חלק מעמוד בלטינית באותיות נטויות ובו חיתוך עץ קטן של כלי גבוה ומרובע וסילון מים שעולה מתחתיתו ונופל בחזרה, ונעצר מתחת לקו שבראש הכלי.",
        },
      }),
    ],
    formulas: [
      {
        tex: "y = \\frac{v_0^{2}}{2g} - \\frac{g\\,x^{2}}{2\\,v_0^{2}}",
        text: {
          en: "The parabola of safety: the edge of everything a gun can hit with muzzle speed v₀, whatever the angle. Straight above the gun it stands v₀²/2g high, and on level ground it comes down at v₀²/g, the longest range. With v₀ = 20 m/s these are 20.4 m and 40.8 m. Air resistance is left out.",
          he: "פרבולת הביטחון: הגבול של כל מה שתותח יכול לפגוע בו במהירות לוע v₀, בכל זווית. ישר מעל התותח גובהה ⁦v₀²/2g⁩, ועל קרקע ישרה היא מגיעה לאדמה במרחק ⁦v₀²/g⁩, הטווח הגדול ביותר. כאשר ⁦v₀ = 20 m/s⁩ אלה ⁦20.4 m⁩ ו־⁦40.8 m⁩. התנגדות האוויר לא נכללת.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
      },
      {
        tex: "R = \\frac{v_0^{2}}{g}\\,\\sin 2\\theta",
        text: {
          en: "The range on level ground for a launch at angle θ. Torricelli wrote no such formula, but he says that the numbers in his range table are the sines of twice the angle, which is the same thing. Two angles that add up to 90° give the same range, so his table prints them side by side.",
          he: "הטווח על קרקע ישרה בשיגור בזווית θ. טוריצ׳לי לא כתב נוסחה כזאת, אבל הוא מציין שהמספרים בטבלת הטווחים שלו הם הסינוסים של כפל הזווית, וזה אותו דבר. שתי זוויות שסכומן ⁦90°⁩ נותנות אותו טווח, ולכן הטבלה שלו מדפיסה אותן זו לצד זו.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
      },
      {
        tex: "p = \\rho\\,g\\,h",
        text: {
          en: "How the tube weighs the air. The air pushes on the bowl with the pressure p of a mercury column of height h. With ρ = 13,595 kg/m³ and h = 0.760 m this gives about 101,300 Pa, one standard atmosphere. Water is almost 14 times lighter, so the same air holds up about 10 metres of it, which is why suction pumps fail beyond that height.",
          he: "איך הצינור שוקל את האוויר. האוויר לוחץ על הקערה בלחץ p של עמודת כספית בגובה h. כאשר ⁦ρ = 13,595 kg/m³⁩ ו־⁦h = 0.760 m⁩ מתקבל בערך ⁦101,300 Pa⁩, אטמוספרה תקנית אחת. המים קלים מהכספית כמעט פי 14, ולכן אותו אוויר מחזיק עמודת מים של כ־10 מטרים, וזו הסיבה שמשאבות יניקה נכשלות מעבר לגובה הזה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
      },
      {
        tex: "v = \\sqrt{2\\,g\\,h}",
        text: {
          en: "Torricelli's law. Liquid leaves a small hole at depth h below the surface as fast as if it had fallen freely through h. One metre down that is 4.4 m/s. He put it forward as an assumption, supported it with an experiment, and proved the rest from it. Friction makes a real jet a little slower.",
          he: "חוק טוריצ׳לי. נוזל יוצא מחור קטן בעומק h מתחת לפני הנוזל במהירות שהייתה לו אילו נפל נפילה חופשית לאורך h. בעומק של מטר אחד זה ⁦4.4 m/s⁩. הוא הציג את החוק כהנחה, תמך בה בניסוי והוכיח ממנה את השאר. החיכוך מאט מעט סילון אמיתי.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
      },
      {
        tex: "V = \\pi\\int_a^{\\infty}\\frac{dx}{x^{2}} = \\frac{\\pi}{a}",
        text: {
          en: "An endless solid with a finite volume, in modern notation. Spin the curve y = 1/x about the x axis and keep the part from x = a onwards. The solid never ends, yet it holds only π/a. Torricelli had no integrals: in 1641 he sliced the solid into nested cylinders and matched them, one by one, to the slices of an ordinary cylinder.",
          he: "גוף ללא סוף שנפחו סופי, בכתיב של היום. סובבו את העקומה ⁦y = 1/x⁩ סביב ציר x והשאירו את החלק מ־⁦x = a⁩ והלאה. הגוף אינו נגמר, ובכל זאת נפחו רק ⁦π/a⁩. לטוריצ׳לי לא היו אינטגרלים: ב־1641 הוא פרס את הגוף לגלילים זה בתוך זה, והתאים אותם אחד לאחד לפרוסות של גליל רגיל.",
        },
      },
    ],
    table: {
      title: { en: "From Torricelli's tables for gunners", he: "מתוך הטבלאות של טוריצ׳לי לתותחנים" },
      intro: {
        en: "Numbers printed in Opera geometrica in 1644. The unit is chosen so that a shot straight up rises 10,000 parts. The table gives half the range, from the gun to the point below the top of the path. The last column is a modern check for a launch speed of 20 m/s without air.",
        he: "מספרים שנדפסו ב־Opera geometrica ב־1644. היחידה נבחרה כך שירייה ישר למעלה עולה 10,000 חלקים. הטבלה נותנת חצי מהטווח, מהתותח עד הנקודה שמתחת לשיא המסלול. העמודה האחרונה היא בדיקה מודרנית למהירות שיגור של ⁦20 m/s⁩ ללא אוויר.",
      },
      header: [
        { en: "Elevation", he: "זווית הירי" },
        { en: "Half the range (1644)", he: "חצי הטווח (1644)" },
        { en: "Greatest height (1644)", he: "הגובה המרבי (1644)" },
        { en: "Full range at 20 m/s", he: "הטווח המלא ב־⁦20 m/s⁩" },
      ],
      rows: [
        ["15°", "5,000", "670", "20.4 m"],
        ["30°", "8,660", "2,500", "35.3 m"],
        ["45°", "10,000", "5,000", "40.8 m"],
        ["60°", "8,660", "7,500", "35.3 m"],
        ["75°", "5,000", "9,330", "20.4 m"],
        ["90°", "0", "10,000", "0 m"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/operageometrica00torr",
        label: { en: "Opera geometrica (Florence, 1644), a scanned copy", he: "Opera geometrica (פירנצה, 1644), עותק סרוק" },
        publisher: "Smithsonian Libraries, on the Internet Archive",
      },
      {
        url: "https://web.lemoyne.edu/~giunta/torr.html",
        label: { en: "The letter to Ricci of 11 June 1644, in English", he: "המכתב לריצ׳י מ־11 ביוני 1644, באנגלית" },
        publisher: "Classic Chemistry, Le Moyne College",
      },
      {
        url: "https://archive.org/details/b31875580",
        label: { en: "Lezioni accademiche (Florence, 1715), a scanned copy", he: "Lezioni accademiche (פירנצה, 1715), עותק סרוק" },
        publisher: "Wellcome Library, on the Internet Archive",
      },
      {
        url: "https://catalogue.museogalileo.it/object/ObjectiveLens_n01.html",
        label: { en: "A telescope lens by Torricelli, 1646 (inv. 2571)", he: "עדשת טלסקופ של טוריצ׳לי, 1646 (פריט 2571)" },
        publisher: "Museo Galileo, Florence",
      },
      {
        url: "https://catalogue.museogalileo.it/object/TelescopeForTorricellisLens.html",
        label: { en: "A telescope with his lens of 1647 (inv. 2554)", he: "טלסקופ עם העדשה שלו מ־1647 (פריט 2554)" },
        publisher: "Museo Galileo, Florence",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/Torricelli.pdf",
        label: { en: "Torricelli, from the Dictionary of Scientific Biography", he: "טוריצ׳לי, מתוך המילון לביוגרפיה מדעית" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["atmospheric-pressure", "projectile-motion", "parabola", "range", "pressure", "pascal-unit", "free-fall", "telescope"],
  },
  "robert-hooke": {
    figures: [
      figure("robert-hooke/microscope-1665.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Hooke's microscope and its lamp", he: "המיקרוסקופ של הוק והמנורה שלו" },
        caption: {
          en: "The microscope of Micrographia, from the first plate of 1665. Under it a specimen is fixed to a small round table. The oil lamp K shines through the glass globe G, which is filled with clear brine, and the lens I gathers the light into a bright spot on the object. With this, Hooke wrote, he had a steady light at any hour of the day or night. The section labelled Fig. 4 is a second microscope, a tapering tube with a lens at each end and the space between them filled with water.",
          he: "המיקרוסקופ של מיקרוגרפיה, מתוך הלוח הראשון מ־1665. הדגימה מוצמדת לשולחן עגול קטן מתחתיו. מנורת השמן K מאירה דרך כדור הזכוכית G, שמלא במי מלח צלולים, והעדשה I מרכזת את האור לכתם בהיר על העצם. לדברי הוק, כך היה לו אור יציב בכל שעה, ביום ובלילה. החתך שמסומן Fig. 4 מראה מיקרוסקופ שני, צינור שהולך וצר, עם עדשה בכל קצה ומים שממלאים את החלל שביניהן.",
        },
        alt: {
          en: "An engraving of a decorated microscope tube leaning on a stand, beside a second stand that carries an oil lamp and a round glass globe; rays run from the globe through a lens to the foot of the microscope.",
          he: "תחריט של צינור מיקרוסקופ מעוטר הנשען על מעמד, ולידו מעמד שני שנושא מנורת שמן וכדור זכוכית; קרניים יוצאות מהכדור דרך עדשה אל בסיס המיקרוסקופ.",
        },
      }),
      figure("robert-hooke/cork-1665.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Cork, and the first cells", he: "השעם והתאים הראשונים" },
        caption: {
          en: "Two slices of cork as Hooke saw them, Micrographia, plate XI. Piece A is cut across the cells and looks like a honeycomb. Piece B is cut along them and shows that each long pore is divided by thin walls into many little boxes. Water cannot enter a box that is already full of air, and that, he wrote, is why cork floats and stops a bottle.",
          he: "שתי פרוסות שעם כפי שראה אותן הוק, מיקרוגרפיה, לוח 11. החתיכה A נחתכה לרוחב התאים ונראית כמו חלת דבש. החתיכה B נחתכה לאורכם ומראה שכל נקב ארוך מחולק בדפנות דקות לקופסאות קטנות רבות. מים אינם יכולים להיכנס לקופסה שכבר מלאה אוויר, וזו לדבריו הסיבה שהשעם צף וסוגר בקבוק היטב.",
        },
        alt: {
          en: "An engraving of a dark round field with two pale pieces of tissue: one made of rows of small rectangles, the other of rounded holes like a honeycomb.",
          he: "תחריט של שדה עגול כהה ובו שתי חתיכות רקמה בהירות: אחת בנויה משורות של מלבנים קטנים, והשנייה מחורים מעוגלים כמו חלת דבש.",
        },
      }),
      figure("robert-hooke/spring-experiments-1678.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Three ways to test the law of springs", he: "שלוש דרכים לבדוק את חוק הקפיץ" },
        caption: {
          en: "Hooke's own plate of the experiments, from the book of 1678. In Fig. 1 a coil of wire carries a scale pan. The weights F to N are in the ratio 1 to 8, and the pan sinks to equally spaced marks. In Fig. 2 a watch spring is wound inside a wheel, and each added weight turns the wheel by the same angle. Fig. 3 is a long straight wire, which stretches by the same rule.",
          he: "לוח הניסויים של הוק עצמו, מהספר של 1678. באיור 1 סליל תיל נושא כף מאזניים. המשקולות F עד N הן ביחס של 1 עד 8, והכף יורדת לסימנים שהמרווחים ביניהם שווים. באיור 2 קפיץ של שעון מלופף בתוך גלגל, וכל משקולת נוספת מסובבת את הגלגל באותה זווית. איור 3 הוא תיל ארוך וישר, שמתארך לפי אותו כלל.",
        },
        alt: {
          en: "A line engraving of a tall coil spring with a pan hanging from it, a wheel with a spiral spring and a second pan on a thread, and a long wire with a weight at its end.",
          he: "תחריט של קפיץ סלילי גבוה שכף תלויה ממנו, גלגל עם קפיץ ספירלי וכף שנייה על חוט, ותיל ארוך עם משקולת בקצהו.",
        },
        term: "restoring-force",
      }),
    ],
    formulas: [
      {
        tex: "F = -kx",
        text: {
          en: "Hooke's law. A spring stretched by x pulls back with a force proportional to x; the minus sign says the pull is against the stretch, and k, in newtons per metre, says how stiff the spring is. Hooke wrote it in words: one weight stretches the spring by one space, two by two, three by three. It holds as long as the stretch is small enough for the spring to return to its first length.",
          he: "חוק הוק. קפיץ שנמתח באורך x מושך בחזרה בכוח פרופורציונלי ל־x; סימן המינוס אומר שהמשיכה מנוגדת למתיחה, ו־k, בניוטון למטר, אומר כמה הקפיץ קשיח. הוק כתב את זה במילים: משקולת אחת מותחת את הקפיץ ברווח אחד, שתיים בשניים, שלוש בשלושה. החוק מתקיים כל עוד המתיחה קטנה מספיק כדי שהקפיץ יחזור לאורכו הראשון.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
      },
      {
        tex: "T = 2\\pi\\sqrt{\\frac{m}{k}}",
        text: {
          en: "What the law of springs means for clocks. A mass m on a spring takes the same time T for a small swing as for a large one, because a larger stretch also brings a larger force. Hooke argued in the book of 1678 that this must be so. The claim is right, though his proof has a flaw. A watch with a spring in place of a pendulum depends on it.",
          he: "מה שחוק הקפיץ אומר על שעונים. מסה m על קפיץ משלימה תנודה קטנה ותנודה גדולה באותו זמן T, כי מתיחה גדולה יותר מביאה איתה גם כוח גדול יותר. הוק טען בספר של 1678 שכך חייב להיות. הטענה נכונה, אף שבהוכחה שלו יש פגם. שעון שבו קפיץ במקום מטוטלת נשען על התכונה הזאת.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
      },
      {
        tex: "F \\propto \\frac{1}{r^2}",
        text: {
          en: "In his letter to Newton of 6 January 1680 Hooke supposed that the attraction is \"in a duplicate proportion to the distance from the center reciprocall\": twice as far, a quarter of the pull. It was a supposition, not a proof, and Newton had reached the same rule from Kepler's law about ten years earlier. What Hooke gave him was the picture of an orbit as a straight motion bent by a pull towards the centre.",
          he: "במכתבו לניוטון מ־6 בינואר 1680 שיער הוק שהמשיכה פועלת ביחס הפוך לריבוע המרחק מהמרכז: פי שניים רחוק יותר, רבע מהמשיכה. זו הייתה השערה ולא הוכחה, וניוטון הגיע לאותו כלל מחוק קפלר כעשר שנים קודם לכן. מה שהוק נתן לו הוא התיאור של מסלול כתנועה ישרה שמשיכה אל המרכז מכופפת אותה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
      },
    ],
    table: {
      title: { en: "Counting the cells of cork", he: "סופרים את תאי השעם" },
      intro: {
        en: "Hooke counted about 60 cells in an eighteenth of an inch and worked out the rest. The metric column is his count converted. It makes one cell about 0.024 mm across.",
        he: "הוק ספר כ־60 תאים בחלק השמונה־עשר של אינץ׳ וחישב מזה את השאר. הטור המטרי הוא המרה של הספירה שלו. לפיה רוחבו של תא אחד הוא בערך ⁦0.024 mm⁩.",
      },
      header: [
        { en: "Measured along", he: "נמדד לפי" },
        { en: "Hooke's number", he: "המספר של הוק" },
        { en: "In metric units", he: "ביחידות מטריות" },
      ],
      rows: [
        [{ en: "Length", he: "אורך" }, { en: "about 1,080 in an inch", he: "כ־1,080 באינץ׳" }, { en: "43 in a millimetre", he: "43 במילימטר" }],
        [{ en: "Area", he: "שטח" }, { en: "1,166,400 in a square inch", he: "1,166,400 באינץ׳ רבוע" }, { en: "1,800 in a square millimetre", he: "1,800 במילימטר רבוע" }],
        [{ en: "Volume", he: "נפח" }, { en: "1,259,712,000 in a cubic inch", he: "1,259,712,000 באינץ׳ מעוקב" }, { en: "77,000 in a cubic millimetre", he: "77,000 במילימטר מעוקב" }],
      ],
    },
    links: [
      {
        url: "https://www.gutenberg.org/ebooks/15491",
        label: { en: "Micrographia, 1665, the full text", he: "מיקרוגרפיה, 1665, הטקסט המלא" },
        publisher: "Project Gutenberg",
      },
      {
        url: "https://archive.org/details/LectionesCutler00Hook",
        label: { en: "Lectiones Cutlerianae, 1679, with the lectures on springs and on the motion of the Earth", he: "Lectiones Cutlerianae‏, 1679, עם ההרצאות על הקפיצים ועל תנועת כדור הארץ" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/b30454621_0001",
        label: { en: "The Posthumous Works, 1705, with Richard Waller's life of Hooke", he: "הכתבים שאחרי מותו, 1705, עם תולדות חייו מאת ריצ׳רד ולר" },
        publisher: "Internet Archive",
      },
      {
        url: "https://arxiv.org/abs/physics/0504093",
        label: { en: "Hooke's and Newton's work on orbits (Michael Nauenberg, 2005)", he: "עבודתם של הוק וניוטון על מסלולים (מייקל נאונברג, 2005)" },
        publisher: "arXiv",
      },
      {
        url: "https://sites.berry.edu/ttimberlake/teaching/newton-hooke/",
        label: { en: "The letters of 1679–80, step by step", he: "המכתבים מ־1679–1680, צעד אחר צעד" },
        publisher: "Todd Timberlake, Berry College",
      },
      {
        url: "https://royalsociety.org/blog/2010/12/hooke-newton-and-the-missing-portrait",
        label: { en: "Hooke, Newton and the missing portrait", he: "הוק, ניוטון והדיוקן החסר" },
        publisher: "The Royal Society",
      },
      {
        url: "https://arxiv.org/abs/2603.01280",
        label: { en: "Who is the sitter in Mary Beale's painting?", he: "מי האיש בציור של מרי ביל?" },
        publisher: "arXiv",
      },
      {
        url: "https://www.themonument.info/history/introduction.html",
        label: { en: "The Monument to the Great Fire of London", he: "המונומנט לזכר השרפה הגדולה של לונדון" },
        publisher: "The Monument",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Hooke/",
        label: { en: "Robert Hooke, a biography", he: "רוברט הוק, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["restoring-force", "simple-harmonic-oscillator", "isochronism", "inverse-square-law", "centripetal-force", "ellipse", "boyles-law", "telescope", "pendulum-clock"],
  },
  "guillaume-amontons": {
    figures: [
      figure("guillaume-amontons/fire-wheel-1699.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The fire mill of 1699", he: "טחנת האש מ־1699" },
        caption: {
          en: "Amontons' wheel driven by hot air, redrawn for a book of 1911. The fire heats the air in the outer cells as they pass it. The air expands, and through the bent pipes it pushes water from the inner cells up into higher ones on one side of the wheel. That side becomes heavier and the wheel turns, bringing the next cell to the fire. Further round, the heated cells dip into cold water and are ready again.",
          he: "הגלגל של אמונטון, שאוויר חם מניע אותו, בציור מספר מ־1911. האש מחממת את האוויר בתאים החיצוניים כשהם עוברים לידה. האוויר מתפשט, ודרך הצינורות הכפופים הוא דוחף מים מהתאים הפנימיים אל תאים גבוהים יותר בצד אחד של הגלגל. הצד הזה נעשה כבד יותר, הגלגל מסתובב ומביא את התא הבא אל האש. בהמשך הסיבוב טובלים התאים שחוממו במים קרים, והם מוכנים שוב.",
        },
        alt: {
          en: "A drawing headed Guillaume Amontons 1699: a large wheel divided into cells, with curved pipes running to its hub, stands beside a brick furnace whose flames touch the rim.",
          he: "ציור שכותרתו Guillaume Amontons 1699: גלגל גדול מחולק לתאים, צינורות מעוקלים מובילים אל מרכזו, ולצידו תנור לבנים שהלהבות שלו נוגעות בשפת הגלגל.",
        },
        term: "heat-engine",
      }),
      figure("guillaume-amontons/friction-tables.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Amontons' rules on an engineer's wall", he: "הכללים של אמונטון על קיר של מהנדס" },
        caption: {
          en: "A German sheet that taught builders to calculate friction. It was printed in Nuremberg in the eighteenth century, from the writings of Amontons and of Bernard Forest de Bélidor. In the first figure a block of 30 pounds is pulled by a cord over a pulley, and 10 pounds are allowed for friction: one third of the load. In the second the block stands on a smaller side, and the allowance is still 10 pounds. The sheet also hangs 30 pounds to match the block. On a level table those are not needed, and the 10 pounds alone would move it.",
          he: "גיליון גרמני שלימד בנאים לחשב חיכוך. הוא נדפס בנירנברג במאה ה־18, לפי כתביהם של אמונטון ושל ברנאר פורסט דה בלידור. באיור הראשון נמשך גוש של 30 ליטראות בחבל שעובר על גלגלת, ובשביל החיכוך מוקצות 10 ליטראות: שליש מהעומס. באיור השני הגוש עומד על צד קטן יותר, וההקצאה נשארת 10 ליטראות. בגיליון תלויות גם 30 ליטראות כנגד הגוש עצמו. על שולחן אופקי אין בהן צורך, ו־10 הליטראות לבדן היו מזיזות אותו.",
        },
        alt: {
          en: "A large engraved sheet with more than twenty small drawings of blocks, rollers, axles and balances, each pulled by hanging weights and surrounded by handwritten-style German text.",
          he: "גיליון מודפס גדול ובו יותר מעשרים ציורים קטנים של גושים, גלילים, צירים ומאזניים, שמשקולות תלויות מושכות אותם, וסביבם טקסט גרמני בכתב מעוטר.",
        },
        term: "friction",
      }),
    ],
    formulas: [
      {
        tex: "f = \\mu N",
        text: {
          en: "Both rules in one line. The friction f is proportional to the force N that presses the surfaces together, and the area of contact is not in the formula at all. Amontons found μ to be about one third for every pair he tried, all of them greased. Today μ is measured for each pair of materials, with one value for starting to move and usually a smaller one for sliding.",
          he: "שני הכללים בשורה אחת. החיכוך f פרופורציונלי לכוח N שמצמיד את המשטחים, ושטח המגע בכלל לא מופיע בנוסחה. אמונטון מצא ש־μ הוא בערך שליש בכל הצירופים שניסה, וכולם היו משומנים. היום מודדים את μ לכל צירוף של חומרים בנפרד, עם ערך אחד לתחילת התנועה וערך אחר, בדרך כלל קטן יותר, להחלקה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
      },
      {
        tex: "\\frac{p_1}{T_1} = \\frac{p_2}{T_2}",
        text: {
          en: "The gas rule he found in 1702, in modern form. Keep the volume of a gas fixed and its pressure p grows in step with its temperature T, counted from absolute zero. Amontons had no such scale. He stated the result as a proportion: the same warming adds the same fraction to the pressure, whether the air was thin or dense at the start.",
          he: "כלל הגזים שמצא ב־1702, בצורתו של היום. כשהנפח של גז קבוע, הלחץ p שלו גדל ביחס ישר לטמפרטורה T, שנמדדת מהאפס המוחלט. לאמונטון לא היה סולם כזה. הוא ניסח את התוצאה כיחס: אותו חימום מוסיף ללחץ אותו חלק יחסי, בין שהאוויר היה דליל בהתחלה ובין שהיה דחוס.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "t_0 = -100\\,\\frac{51.5}{73 - 51.5} \\approx -240\\ {}^\\circ\\mathrm{C}",
        text: {
          en: "Where his thermometer points. Between melting ice and boiling water, 100 degrees apart, the pressure rose from 51.5 to 73 inches of mercury, or 0.215 inches a degree. Go down from the ice point at that rate and the pressure is used up after 240 degrees. This is a later reading of his numbers in Celsius degrees, a scale that did not exist in his day. The true value is 273.15 degrees below the ice point.",
          he: "לאן מצביע מד החום שלו. בין קרח נמס למים רותחים, הפרש של 100 מעלות, עלה הלחץ מ־51.5 ל־73 אינץ׳ של כספית, כלומר 0.215 אינץ׳ למעלה. אם יורדים מנקודת הקרח באותו קצב, הלחץ אוזל אחרי 240 מעלות. זו קריאה מאוחרת של המספרים שלו במעלות צלזיוס, סולם שלא היה קיים בימיו. הערך הנכון הוא 273.15 מעלות מתחת לנקודת הקרח.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      },
    ],
    table: {
      title: { en: "The thermometer of 1703", he: "מד החום מ־1703" },
      intro: {
        en: "Amontons read temperature from the pressure of enclosed air, in Paris inches of mercury. The middle column is his. The last one puts a straight line through his two points.",
        he: "אמונטון קרא את הטמפרטורה מהלחץ של אוויר כלוא, באינצ׳ים פריזאיים של כספית. הטור האמצעי הוא שלו. הטור האחרון מעביר קו ישר דרך שתי הנקודות שלו.",
      },
      header: [
        { en: "State", he: "מצב" },
        { en: "Pressure", he: "לחץ" },
        { en: "Temperature", he: "טמפרטורה" },
      ],
      rows: [
        [{ en: "Boiling water", he: "מים רותחים" }, { en: "73 inches", he: "73 אינץ׳" }, "100 °C"],
        [{ en: "Melting ice", he: "קרח נמס" }, { en: "51½ inches", he: "51½ אינץ׳" }, "0 °C"],
        [{ en: "No pressure left, by the line", he: "לא נשאר לחץ, לפי הקו" }, "0", "−240 °C"],
        [{ en: "Absolute zero, value today", he: "האפס המוחלט, הערך של היום" }, "0", "−273.15 °C"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/logesavecunein00fontuoft",
        label: { en: "Fontenelle's Éloges, with the life of Amontons, in French", he: "ההספדים של פונטנל, ובהם תולדות אמונטון, בצרפתית" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/amontons-guillaume",
        label: { en: "Guillaume Amontons, with a list of his papers", he: "גיום אמונטון, עם רשימת מאמריו" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
      {
        url: "https://dbc.wroc.pl//Content/1564/PDF/001333.pdf",
        label: { en: "Coulomb on Amontons' experiments, Théorie des machines simples, 1821 edition, in French", he: "קולון על הניסויים של אמונטון, Théorie des machines simples‏, מהדורת 1821, בצרפתית" },
        publisher: "Dolnośląska Biblioteka Cyfrowa",
      },
      {
        url: "https://www.ifm.eng.cam.ac.uk/uploads/Hutchings_Leonardo_Friction_2016_v2.pdf",
        label: { en: "Leonardo da Vinci's studies of friction (Ian Hutchings, 2016)", he: "מחקרי החיכוך של לאונרדו דה וינצ׳י (איאן האצ׳ינגס, 2016)" },
        publisher: "University of Cambridge",
      },
      {
        url: "http://hotairengines.org/primitive-air-engine/amontons-1699",
        label: { en: "The fire mill, with the engraving of 1699", he: "טחנת האש, עם התחריט מ־1699" },
        publisher: "hotairengines.org",
      },
      {
        url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Cold",
        label: { en: "Cold: Amontons' numbers and the search for absolute zero", he: "קור: המספרים של אמונטון והחיפוש אחר האפס המוחלט" },
        publisher: "Encyclopædia Britannica, 1911, on Wikisource",
      },
      {
        url: "https://www.lindahall.org/about/news/scientist-of-the-day/guillaume-amontons",
        label: { en: "Scientist of the day: Guillaume Amontons", he: "מדען היום: גיום אמונטון" },
        publisher: "Linda Hall Library",
      },
    ],
    terms: ["friction", "static-friction", "kinetic-friction", "normal-force", "thermometer", "absolute-zero", "ideal-gas-law", "heat-engine", "atmospheric-pressure"],
  },
  "george-gabriel-stokes": {
    figures: [
      figure("george-gabriel-stokes/chestnut-bark-fluorescence.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Horse-chestnut bark in water", he: "קליפת ערמון הסוסים במים" },
        caption: {
          en: "A substance from horse-chestnut bark glows as it dissolves. The beaker is lit with violet light of 403 nanometres, at the edge of what the eye can see. The esculin that seeps from the bark takes this light in and gives out light of a longer wavelength, so its currents shine in the dark water. Stokes used solutions of this bark in his experiments on fluorescence.",
          he: "חומר מקליפת ערמון הסוסים זוהר כשהוא נמס. הכוס מוארת באור סגול של 403 ננומטר, בקצה התחום שהעין רואה. האסקולין שיוצא מהקליפה בולע את האור הזה ופולט אור באורך גל ארוך יותר, ולכן הזרמים שלו מאירים במים החשוכים. סטוקס השתמש בתמיסות של הקליפה הזאת בניסויי הפלואורסצנציה שלו.",
        },
        alt: {
          en: "A photograph of a glass beaker in a dark room: bright swirls and curls of glowing liquid spread through the water.",
          he: "צילום של כוס זכוכית בחדר חשוך: מערבולות וסלסולים של נוזל זוהר מתפשטים במים.",
        },
      }),
      figure("george-gabriel-stokes/jubilee-1899.avif", {
        beside: "biography",
        at: 7,
        title: { en: "Fifty years a professor, 2 June 1899", he: "חמישים שנה כפרופסור, 2 ביוני 1899" },
        caption: {
          en: "Stokes among his guests at Pembroke College, Cambridge. He sits in the middle of the front row of chairs with his hat in his lap. At this celebration the university gave him a gold medal struck for the occasion, and Alfred Cornu brought him the Arago medal from the Academy of Sciences in Paris. In his reply Stokes said that he ought to have worked a good deal harder.",
          he: "סטוקס בין אורחיו בפמברוק קולג׳, קיימברידג׳. הוא יושב באמצע שורת הכיסאות הקדמית והכובע על ברכיו. בחגיגה הזאת העניקה לו האוניברסיטה מדליית זהב שהוטבעה לכבודו, ואלפרד קורני הביא לו את מדליית אראגו מהאקדמיה למדעים בפריז. בתשובתו אמר סטוקס שהיה צריך לעבוד הרבה יותר קשה.",
        },
        alt: {
          en: "An old group photograph of several dozen men, many in academic gowns, seated and standing before an ivy-covered college building with tall Gothic windows.",
          he: "תצלום קבוצתי ישן של כמה עשרות גברים, רבים מהם בגלימות אקדמיות, יושבים ועומדים לפני בניין קולג׳ מכוסה קיסוס עם חלונות גותיים גבוהים.",
        },
      }),
      figure("george-gabriel-stokes/flow-past-a-sphere.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Slow flow around a sphere", he: "זרימה איטית סביב כדור" },
        caption: {
          en: "The flow that Stokes solved, seen by someone falling with the sphere. The fluid comes from below, parts smoothly and closes again behind, with no eddies, so the picture is the same above and below. The drag F_d points up and the pull of gravity F_g, less the buoyancy, points down. When the two are equal the sphere falls at a steady speed.",
          he: "הזרימה שסטוקס פתר, כפי שרואה אותה מי שנופל עם הכדור. הזורם מגיע מלמטה, נפתח בצורה חלקה ונסגר שוב מאחור, בלי מערבולות, ולכן התמונה זהה מעל הכדור ומתחתיו. הגרר F_d מצביע למעלה, ומשיכת הכובד F_g, פחות כוח העילוי, מצביעה למטה. כששניהם שווים, הכדור נופל במהירות קבועה.",
        },
        alt: {
          en: "A diagram of a ball with smooth lines of flow bending around it; an arrow marked F d points up from the ball and an arrow marked F g points down.",
          he: "תרשים של כדור שקווי זרימה חלקים מתעקלים סביבו; חץ שמסומן F d מצביע מהכדור למעלה וחץ שמסומן F g מצביע למטה.",
        },
        term: "stokes-law",
      }),
    ],
    formulas: [
      {
        tex: "F_d = 6\\pi\\eta r v",
        text: {
          en: "Stokes' law: the drag on a sphere of radius r moving at speed v through a fluid of viscosity η. The density of the fluid does not appear, because at such small speeds its inertia does not matter. The law is good when the Reynolds number is well below 1: for cloud droplets, dust in air, or a steel ball in honey. Raindrops and footballs are far outside it.",
          he: "חוק סטוקס: הגרר על כדור ברדיוס r שנע במהירות v בזורם שצמיגותו η. צפיפות הזורם אינה מופיעה, כי במהירויות קטנות כאלה האינרציה שלו אינה חשובה. החוק טוב כשמספר ריינולדס קטן בהרבה מ־1: לטיפות ענן, לאבק באוויר או לכדור פלדה בדבש. טיפות גשם וכדורי רגל נמצאים הרחק מחוץ לתחום שלו.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
      },
      {
        tex: "v_t = \\frac{2\\,(\\rho_s - \\rho)\\,g\\,r^2}{9\\,\\eta}",
        text: {
          en: "The steady speed of a small falling sphere, where the drag equals the weight less the buoyancy. ρₛ is the density of the sphere and ρ that of the fluid. The speed grows with the square of the radius, so a droplet ten times smaller falls a hundred times more slowly. Read the other way, a timed fall gives the viscosity of the fluid or the size of the sphere.",
          he: "המהירות הקבועה של כדור קטן נופל, כשהגרר שווה למשקל פחות כוח העילוי. ρₛ היא צפיפות הכדור ו־ρ צפיפות הזורם. המהירות גדלה לפי ריבוע הרדיוס, ולכן טיפה קטנה פי עשרה נופלת לאט יותר פי מאה. בכיוון ההפוך, מדידת זמן הנפילה נותנת את צמיגות הזורם או את גודל הכדור.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
      },
      {
        tex: "\\rho\\left(\\frac{\\partial \\mathbf v}{\\partial t} + (\\mathbf v\\cdot\\nabla)\\mathbf v\\right) = -\\nabla p + \\eta\\,\\nabla^2\\mathbf v + \\rho\\,\\mathbf g",
        text: {
          en: "Newton's second law for a small piece of a fluid of constant density. The mass times the acceleration is on one side; on the other are the push of the pressure, the internal friction and gravity. For slow, small motions the second term in the brackets can be dropped. That is what Stokes did to find the flow around a sphere.",
          he: "החוק השני של ניוטון לחלק קטן של זורם בצפיפות קבועה. באגף אחד המסה כפול התאוצה; באגף השני דחיפת הלחץ, החיכוך הפנימי והכבידה. בתנועות איטיות וקטנות אפשר להשמיט את האיבר השני שבסוגריים. כך עשה סטוקס כדי למצוא את הזרימה סביב כדור.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
      },
      {
        tex: "\\oint_C \\mathbf F\\cdot d\\boldsymbol{\\ell} = \\iint_S (\\nabla\\times\\mathbf F)\\cdot d\\mathbf A",
        text: {
          en: "Stokes' theorem. Add up a field F along a closed loop C and you get the same number as when you add up its curl over any surface S that the loop bounds. Thomson sent it to Stokes in a letter of 1850, and Stokes asked for the proof in the examination that Maxwell sat in 1854. It turns the laws of electricity and magnetism from statements about loops into statements about points.",
          he: "משפט סטוקס. מחברים את השדה F לאורך לולאה סגורה C ומקבלים אותו מספר כמו בחיבור הרוטור שלו על פני כל משטח S שהלולאה היא השפה שלו. תומסון שלח אותו לסטוקס במכתב מ־1850, וסטוקס ביקש את ההוכחה בבחינה שבה נבחן מקסוול ב־1854. בעזרתו חוקי החשמל והמגנטיות עוברים מטענות על לולאות לטענות על נקודות.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "the-four-equations" },
      },
    ],
    table: {
      title: { en: "How fast does a cloud droplet fall?", he: "באיזו מהירות נופלת טיפת ענן?" },
      intro: {
        en: "Stokes compared his law with the older one, in which drag grows as the square of the speed. His figures are converted from inches. His value for the viscosity of air was too low, so the speeds from his law with today's viscosity are about half of his own.",
        he: "סטוקס השווה את החוק שלו לחוק הישן, שבו הגרר גדל לפי ריבוע המהירות. המספרים שלו הומרו מאינצ׳ים. הערך שהיה לו לצמיגות האוויר היה נמוך מדי, ולכן המהירויות לפי החוק שלו עם הצמיגות של היום הן בערך חצי מאלה שמצא.",
      },
      header: [
        { en: "Way of calculating", he: "דרך החישוב" },
        { en: "Droplet of 0.025 mm", he: "טיפה של ⁦0.025 mm⁩" },
        { en: "Droplet of 0.0025 mm", he: "טיפה של ⁦0.0025 mm⁩" },
      ],
      rows: [
        [{ en: "The old square law", he: "החוק הריבועי הישן" }, "81 cm/s", "26 cm/s"],
        [{ en: "Stokes in 1850", he: "סטוקס ב־1850" }, "4.0 cm/s", "0.040 cm/s"],
        [{ en: "Stokes' law, viscosity of today", he: "חוק סטוקס, הצמיגות של היום" }, "1.9 cm/s", "0.019 cm/s"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/b22464074",
        label: { en: "On the effect of the internal friction of fluids on the motion of pendulums, 1851", he: "על השפעת החיכוך הפנימי של זורמים על תנועת מטוטלות, 1851" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/MathematicalAndPhysicalPapersIii",
        label: { en: "Mathematical and Physical Papers, volume 3, with the papers on pendulums and fluorescence", he: "המאמרים המקובצים, כרך 3, עם המאמרים על המטוטלות ועל הפלואורסצנציה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/memoirscientific01stokuoft",
        label: { en: "Memoir and Scientific Correspondence, 1907, with his daughter's recollections", he: "זיכרונות והתכתבות מדעית, 1907, עם זיכרונותיה של בתו" },
        publisher: "Internet Archive",
      },
      {
        url: "https://ClerkMaxwellFoundation.org/SmithsPrizeExam_Stokes.pdf",
        label: { en: "The Smith's Prize paper of 1854; question 8 is Stokes' theorem", he: "בחינת פרס סמית מ־1854; שאלה 8 היא משפט סטוקס" },
        publisher: "James Clerk Maxwell Foundation",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/Stokes.pdf",
        label: { en: "Stokes in the Dictionary of Scientific Biography", he: "סטוקס במילון הביוגרפי למדענים" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://cdn.ima.org.uk/wp/wp-content/uploads/2019/08/Fluids-Fluorescence-and-a-Hat-Full-of-Beetles-from-MT-August-2019.pdf",
        label: { en: "Fluids, fluorescence and a hat full of beetles (2019)", he: "זורמים, פלואורסצנציה וכובע מלא חיפושיות (2019)" },
        publisher: "Institute of Mathematics and its Applications",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Stokes/",
        label: { en: "George Gabriel Stokes, a biography", he: "ג׳ורג׳ גבריאל סטוקס, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["stokes-law", "drag", "viscosity", "terminal-velocity", "reynolds-number", "navier-stokes-equations", "curl", "light-polarization", "brownian-motion"],
  },
  "jean-d-alembert": {
    figures: [
      figure("jean-d-alembert/principle-1743.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The principle in his own words, 1743", he: "העיקרון במילותיו שלו, 1743" },
        caption: {
          en: "Page 51 of the Traité de dynamique. The passage in italics is the principle: split the motions a, b, c given to the bodies each into two others, so that with one set alone the bodies would keep their motions undisturbed, and with the other set alone \"the system would have remained at rest\". The page speaks of motions, not of a force of inertia.",
          he: "עמוד 51 ב־Traité de dynamique. הקטע באותיות נטויות הוא העיקרון: מפרקים כל אחת מן התנועות a, b, c שניתנו לגופים לשתי תנועות, כך שעם הקבוצה האחת לבדה היו הגופים שומרים על תנועתם בלי הפרעה, ועם הקבוצה השנייה לבדה ״המערכת הייתה נשארת במנוחה״. העמוד מדבר על תנועות, לא על כוח אינרציה.",
        },
        alt: {
          en: "A printed page headed De Dynamique, numbered 51, with two paragraphs of French text, part of the second in italics, and a small ornament below.",
          he: "עמוד מודפס בכותרת De Dynamique ומספרו 51, ובו שתי פסקאות בצרפתית, חלק מן השנייה באותיות נטויות, ומתחתן עיטור קטן.",
        },
        term: "fictitious-force",
      }),
      figure("jean-d-alembert/encyclopedie-1751.avif", {
        beside: "biography",
        at: 6,
        title: { en: "The Encyclopédie, volume 1, 1751", he: "האנציקלופדיה, כרך 1, 1751" },
        caption: {
          en: "The title page names both editors: Diderot put the work in order and published it, \"and as to the mathematical part\" it was d'Alembert, of the academies of Paris and Berlin and the Royal Society of London.",
          he: "בשער מופיעים שני העורכים: דידרו סידר את החיבור והוציא אותו לאור, ״ובאשר לחלק המתמטי״ עשה זאת ד׳אלמבר, חבר האקדמיות של פריז ושל ברלין והחברה המלכותית בלונדון.",
        },
        alt: {
          en: "A title page in French, Encyclopédie, ou Dictionnaire raisonné des sciences, des arts et des métiers, Tome premier, with an engraved vignette and the date M. DCC. LI.",
          he: "שער בצרפתית: Encyclopédie, ou Dictionnaire raisonné des sciences, des arts et des métiers, Tome premier, עם תחריט קטן והתאריך M. DCC. LI.",
        },
      }),
      figure("jean-d-alembert/vibrating-string-1747.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "The solution in print", he: "הפתרון בדפוס" },
        caption: {
          en: "Page 216 of the Berlin Academy's volume for 1747. The last line gives the general equation of the curve: y = Ψ(t + s) + Γ(t − s), where s is the position along the string and t stands for the time. The units are chosen so that the wave speed is 1.",
          he: "עמוד 216 בכרך של האקדמיה בברלין לשנת 1747. בשורה האחרונה המשוואה הכללית של העקומה: ⁦y = Ψ(t + s) + Γ(t − s)⁩, כאשר s הוא המקום לאורך המיתר ו־t מייצג את הזמן. היחידות נבחרו כך שמהירות הגל היא 1.",
        },
        alt: {
          en: "A printed page numbered 216 with French text and rows of equations in Greek and Latin letters, the last one reading y equals psi of t plus s, plus gamma of t minus s.",
          he: "עמוד מודפס שמספרו 216, ובו טקסט בצרפתית ושורות של משוואות באותיות יווניות ולטיניות. האחרונה אומרת ש־y שווה לפסי של t ועוד s, ועוד גמא של t פחות s.",
        },
        term: "wave-equation",
      }),
    ],
    formulas: [
      {
        tex: "\\sum_i \\left(\\mathbf F_i - m_i\\,\\mathbf a_i\\right)\\cdot\\delta\\mathbf r_i = 0",
        text: {
          en: "D'Alembert's principle as textbooks print it. Fᵢ are the applied forces, mᵢaᵢ the mass times acceleration of each body, and δrᵢ any small shift that the rods and strings allow. The forces that hold the system together do no work in such a shift and drop out. His own statement of 1743 has no such formula: it is about lost motions that balance.",
          he: "עקרון ד׳אלמבר כפי שהוא נדפס בספרי הלימוד. ⁦Fᵢ⁩ הם הכוחות שמופעלים, ⁦mᵢaᵢ⁩ הוא המסה כפול התאוצה של כל גוף, ו־⁦δrᵢ⁩ הוא כל הזזה קטנה שהמוטות והחוטים מתירים. הכוחות שמחזיקים את המערכת יחד לא עושים עבודה בהזזה כזאת ונעלמים מן המשוואה. בניסוח שלו מ־1743 אין נוסחה כזאת: הוא מדבר על תנועות אבודות שמאזנות זו את זו.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
      },
      {
        tex: "\\frac{\\partial^2 y}{\\partial t^2} = c^2\\,\\frac{\\partial^2 y}{\\partial x^2}",
        text: {
          en: "The wave equation. y is how far the string is pushed aside at position x and time t. The more sharply the string is bent at a point, the faster that point accelerates back. For a string with tension T and mass μ per metre, the wave speed is c = √(T/μ).",
          he: "משוואת הגלים. y הוא ההסטה של המיתר הצידה במקום x ובזמן t. ככל שהמיתר מכופף יותר בנקודה, כך גדולה תאוצתה חזרה. במיתר שמתיחותו T ומסתו μ לכל מטר, מהירות הגל היא ⁦c = √(T/μ)⁩.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      },
      {
        tex: "y(x,t) = \\Psi(ct + x) + \\Gamma(ct - x)",
        text: {
          en: "Every solution is two shapes that travel in opposite directions at speed c without changing. Where they meet they simply add. If the string is held still at x = 0, the two cancel there at every moment, so Γ = −Ψ: a wave that reaches the end comes back upside down.",
          he: "כל פתרון הוא שתי צורות שנעות בכיוונים מנוגדים במהירות c בלי להשתנות. במקום שבו הן נפגשות הן פשוט מתחברות. אם המיתר קבוע ב־⁦x = 0⁩, השתיים מבטלות שם זו את זו בכל רגע, ולכן ⁦Γ = −Ψ⁩: גל שמגיע לקצה חוזר הפוך.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      },
      {
        tex: "F_{D} = 0 \\qquad (\\eta = 0)",
        text: {
          en: "His paradox of 1752. In a steady stream of a fluid with no viscosity η, the pressure on the front of a body is balanced by the pressure on the back, and the drag is zero. Real drag exists because every fluid has some viscosity, however small.",
          he: "הפרדוקס שלו מ־1752. בזרימה קבועה של נוזל בלי צמיגות η, הלחץ על חזית הגוף מתאזן עם הלחץ מאחוריו, וההתנגדות היא אפס. ההתנגדות האמיתית קיימת מפני שלכל נוזל יש צמיגות, קטנה ככל שתהיה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
      },
      {
        tex: "L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|",
        text: {
          en: "The ratio test, from volume 5 of the Opuscules, in modern notation. Compare each term of an endless sum with the one before it. If the ratio settles at an L below 1, the sum is finite; above 1 it is not; at exactly 1 the test says nothing.",
          he: "מבחן המנה, מתוך כרך 5 של ה־Opuscules, בכתיב של היום. משווים כל איבר בסכום אינסופי לאיבר שלפניו. אם היחס מתייצב על L קטן מ־1, הסכום סופי; אם הוא גדול מ־1, לא; אם הוא 1 בדיוק, המבחן לא אומר דבר.",
        },
      },
    ],
    table: {
      title: { en: "The Earth's axis in 1749 and today", he: "ציר כדור הארץ ב־1749 והיום" },
      intro: {
        en: "Numbers from his book on precession and nutation beside modern ones. The size of the nutation he took from Bradley's observations; the shape of the ellipse he calculated. The modern nutation values are those of the largest term, which follows the Moon's nodes.",
        he: "מספרים מספרו על הנקיפה והנוטציה לצד הערכים של היום. את גודל הנוטציה לקח מן התצפיות של ברדלי; את צורת האליפסה חישב בעצמו. ערכי הנוטציה של היום הם של הרכיב הגדול ביותר, שעוקב אחרי נקודות החיתוך של מסלול הירח.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "In his book", he: "בספרו" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Precession of the equinoxes in a year", he: "נקיפת נקודות השוויון בשנה" }, "50″", "50.3″"],
        [{ en: "Tilt of the axis, from least to greatest", he: "נטיית הציר, מן הקטנה לגדולה ביותר" }, "18″", "18.4″"],
        [{ en: "Axes of the pole's ellipse", he: "צירי האליפסה של הקוטב" }, { en: "about 3 to 4 (0.75)", he: "בערך 3 ל־4 (0.75)" }, { en: "6.8″ to 9.2″ (0.74)", he: "⁦6.8″⁩ ל־⁦9.2″⁩ (0.74)" }],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/b30530593",
        label: { en: "Traité de dynamique (Paris, 1743), a scanned copy", he: "Traité de dynamique (פריז, 1743), עותק סרוק" },
        publisher: "Wellcome Library, on the Internet Archive",
      },
      {
        url: "https://archive.org/details/berlin-histoire-1747-pub1749_images",
        label: { en: "The Berlin volume for 1747, with the vibrating string on page 214", he: "הכרך של ברלין לשנת 1747, ובו המיתר הרוטט בעמוד 214" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/bub_gb_82xlL0ilO7UC",
        label: { en: "Recherches sur la précession des équinoxes (1749), a scanned copy", he: "Recherches sur la précession des équinoxes (1749), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/b30524271",
        label: { en: "His book on the resistance of fluids (1752), a scanned copy", he: "ספרו על התנגדות הנוזלים (1752), עותק סרוק" },
        publisher: "Wellcome Library, on the Internet Archive",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/DAlembert.pdf",
        label: { en: "D'Alembert, from the Dictionary of Scientific Biography", he: "ד׳אלמבר, מתוך המילון לביוגרפיה מדעית" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["wave-equation", "fictitious-force", "drag", "inertia", "superposition-principle", "precession-of-equinoxes", "nutation", "viscosity", "derivative"],
  },
  "gaspard-gustave-de-coriolis": {
    figures: [
      figure("gaspard-gustave-de-coriolis/travail-1829.avif", {
        beside: "biography",
        at: 2,
        title: { en: "\"I use the name travail\"", he: "״אני מכנה בשם travail״" },
        caption: {
          en: "Page iii of the preface to Du calcul de l'effet des machines, 1829. Coriolis names work, proposes the dynamode as its unit and halves the living force. The second footnote says that Navier and Prony had already used the word travail in passing.",
          he: "עמוד iii בהקדמה ל־Du calcul de l'effet des machines, ‏1829. קוריוליס נותן שם לעבודה, מציע לה את היחידה ״דינמוד״ וחוצה את הכוח החי. הערת השוליים השנייה מציינת שנאוויה ופרוני כבר השתמשו במילה travail בדרך אגב.",
        },
        alt: {
          en: "A printed page of French text with the words travail, dynamode and force vive in italics, and two footnotes under a rule.",
          he: "עמוד מודפס בצרפתית ובו המילים travail, dynamode ו־force vive באותיות נטויות, ושתי הערות שוליים מתחת לקו.",
        },
        term: "work",
      }),
      figure("gaspard-gustave-de-coriolis/billiard-paths-1835.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "Paths of a ball after a collision", he: "מסלולי כדור אחרי התנגשות" },
        caption: {
          en: "Plate 10 of the billiards book, 1835. Each line is the path of a ball after it hits another. The curved parts are parabolas, drawn while the ball still slides; the straight parts are where it rolls. In Fig. 60 the ball was already rolling when it hit. The friction between the balls is exaggerated so that its effect can be seen.",
          he: "לוח 10 בספר הביליארד, 1835. כל קו הוא מסלול של כדור אחרי שפגע בכדור אחר. הקטעים המעוקלים הם פרבולות, כל עוד הכדור מחליק; בקטעים הישרים הוא מתגלגל. ב־Fig. 60 הכדור כבר התגלגל כשפגע. החיכוך בין הכדורים הוגזם כדי שיראו את השפעתו.",
        },
        alt: {
          en: "An engraved plate with two fans of thin lines, each spreading from one point: some lines run straight, others curve first and then straighten.",
          he: "לוח חרוט ובו שתי מניפות של קווים דקים שיוצאים כל אחת מנקודה אחת: חלק מהקווים ישרים, ואחרים מתעקלים ואז מתיישרים.",
        },
        term: "kinetic-friction",
      }),
    ],
    formulas: [
      {
        tex: "\\mathbf F_{C} = -2m\\,\\boldsymbol\\Omega\\times\\mathbf v_{\\text{rot}}",
        text: {
          en: "The Coriolis force. Ω is the angular velocity of the turning frame and v_rot the velocity measured in it. The force is perpendicular to both, so it turns the path and does no work. On the Earth it is small: at 45° latitude a 1 kg body moving at 10 m/s feels a sideways force of 0.001 N, a ten-thousandth of its weight.",
          he: "כוח קוריוליס. Ω היא המהירות הזוויתית של המערכת המסתובבת, ו־⁦v_rot⁩ היא המהירות שנמדדת בה. הכוח מאונך לשתיהן, ולכן הוא מסובב את המסלול ולא עושה עבודה. על כדור הארץ הוא קטן: בקו רוחב ⁦45°⁩ פועל על גוף של ⁦1 kg⁩ שנע ב־⁦10 m/s⁩ כוח הצידה של ⁦0.001 N⁩, עשירית האלפית ממשקלו.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
      },
      {
        tex: "W = \\int \\mathbf F\\cdot d\\mathbf r",
        text: {
          en: "Work, travail in his book: at each step, the force times the distance moved along it, added up over the path. A force square to the motion does none. The unit today is the joule. His dynamode, 1,000 kg raised by 1 m, is about 9,807 J.",
          he: "עבודה, travail בספרו: בכל צעד הכוח כפול הדרך שנעשתה לאורכו, מסוכם על פני המסלול. כוח שמאונך לתנועה לא עושה עבודה. היחידה היום היא ג׳ול. הדינמוד שלו, ⁦1,000 kg⁩ שמורמים ב־⁦1 m⁩, הוא בערך ⁦9,807 J⁩.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      },
      {
        tex: "W_{\\text{net}} = \\Delta\\!\\left(\\tfrac12 m v^2\\right)",
        text: {
          en: "Why he halved the living force. With ½mv² the net work equals the change exactly; with the old mv² every calculation carried a factor of 2. The quantity is now called kinetic energy.",
          he: "למה הוא חצה את הכוח החי. עם ⁦½mv²⁩ העבודה הכוללת שווה בדיוק לשינוי; עם ⁦mv²⁩ הישן נגרר בכל חישוב גורם 2. הגודל הזה נקרא היום אנרגיה קינטית.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      },
      {
        tex: "v_{\\text{f}} = \\tfrac57\\left(v + \\tfrac25\\,R\\,\\omega\\right)",
        text: {
          en: "The speed of a billiard ball once it rolls, if it starts with speed v and forward spin ω and its radius is R. A ball struck through its centre has no spin at first and ends with 5/7 of its speed: 2 m/s becomes 1.43 m/s. How strong the friction is does not matter; it only decides how soon the rolling starts.",
          he: "מהירותו של כדור ביליארד מרגע שהוא מתגלגל, אם התחיל במהירות v ובסיבוב קדימה ω, ורדיוסו R. כדור שמכים בו דרך מרכזו מתחיל בלי סיבוב ומסיים עם ⁦5/7⁩ ממהירותו: ⁦2 m/s⁩ נעשים ⁦1.43 m/s⁩. עוצמת החיכוך לא משנה את התוצאה; היא רק קובעת מתי יתחיל הגלגול.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "rolling-motion" },
      },
    ],
    table: {
      title: { en: "Work from one kilogram of coal, 1829", he: "עבודה מקילוגרם פחם אחד, 1829" },
      intro: {
        en: "One unit of work lets very different engines be compared. These are the figures Coriolis collected on page 209 of his book, in dynamodes, with the same values in joules (1 dynamode = 9,807 J). The last row is his own calculation, for a case in which all the heat of the coal goes into steam.",
        he: "יחידת עבודה אחת מאפשרת להשוות בין מנועים שונים מאוד. אלה המספרים שקוריוליס אסף בעמוד 209 בספרו, בדינמודים, ולצידם אותם ערכים בג׳ול (דינמוד אחד הוא ⁦9,807 J⁩). השורה האחרונה היא חישוב שלו, למקרה שבו כל החום של הפחם עובר לקיטור.",
      },
      header: [
        { en: "Engine", he: "מנוע" },
        { en: "Dynamodes", he: "דינמודים" },
        { en: "Megajoules", he: "מגה־ג׳ול" },
      ],
      rows: [
        [{ en: "Woolf engines at the Anzin mines", he: "מנועי וולף במכרות אנזן" }, "22–32", "0.22–0.31"],
        [{ en: "Best high-pressure engines in France", he: "מנועי הלחץ הגבוה הטובים בצרפת" }, "115", "1.13"],
        [{ en: "Engines at the Cornish mines, after Tredgold", he: "מנועים במכרות קורנוול, לפי טרדגולד" }, "137–170", "1.34–1.67"],
        [{ en: "Coriolis's theory, with no heat lost", he: "התאוריה של קוריוליס, בלי אובדן חום" }, "753", "7.38"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/ducalculdeleffe00corigoog",
        label: { en: "Du calcul de l'effet des machines (Paris, 1829), a scanned copy", he: "Du calcul de l'effet des machines (פריז, 1829), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/theoriemathmati00corigoog",
        label: { en: "The billiards book (Paris, 1835), a scanned copy", he: "ספר הביליארד (פריז, 1835), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://journals.openedition.org/bibnum/1100",
        label: { en: "The papers of 1831 and 1835, with a commentary by Alexandre Moatti", he: "המאמרים מ־1831 ומ־1835, עם פירוש של אלכסנדר מואטי" },
        publisher: "BibNum, OpenEdition Journals",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/Coriolis.pdf",
        label: { en: "Coriolis, from the Dictionary of Scientific Biography", he: "קוריוליס, מתוך המילון לביוגרפיה מדעית" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["coriolis-force", "centrifugal-force", "fictitious-force", "work", "kinetic-energy", "angular-velocity", "foucault-pendulum", "kinetic-friction", "rolling-without-slipping"],
  },
  "charles-augustin-de-coulomb": {
    figures: [
      figure("charles-augustin-de-coulomb/torsion-balance-1785.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The electric balance of 1785", he: "המאזניים החשמליים של 1785" },
        caption: {
          en: "The plate printed with Coulomb's first memoir on electricity. In Fig. 1 a wire hangs down the tall tube and carries the needle inside the glass cylinder. Fig. 2 is the head that twists the wire and shows the angle, Fig. 3 the needle with its pith ball, and Fig. 4 the insulated pin that brings the charge.",
          he: "הלוח שנדפס עם החיבור הראשון של קולון על החשמל. ב־Fig. 1 תיל יורד בצינור הגבוה ונושא את המחט שבתוך גליל הזכוכית. Fig. 2 הוא הראש שמפתל את התיל ומראה את הזווית, Fig. 3 הוא המחט עם הכדור שלה, ו־Fig. 4 הוא הסיכה המבודדת שמביאה את המטען.",
        },
        alt: {
          en: "An engraved plate: a wide glass cylinder with a tall narrow tube on its lid, and around it drawings of the separate parts, lettered and numbered.",
          he: "לוח חרוט: גליל זכוכית רחב ועל מכסהו צינור גבוה וצר, וסביבו ציורים של החלקים הנפרדים עם אותיות ומספרים.",
        },
        term: "torsion-balance",
      }),
      figure("charles-augustin-de-coulomb/friction-bench-1821.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The friction bench", he: "שולחן הניסויים בחיכוך" },
        caption: {
          en: "Coulomb's apparatus for measuring friction. In Fig. 3 a loaded sledge rests on a heavy oak bench. A rope runs from it over a pulley to a lever with a weight P, which pulls until the sledge moves. The other figures show sledges with different runners.",
          he: "המתקן שבו מדד קולון חיכוך. ב־Fig. 3 מזחלת עמוסה מונחת על שולחן עבודה כבד. חבל עובר ממנה מעל גלגלת אל מנוף עם משקולת P, שמושכת עד שהמזחלת זזה. בציורים האחרים מופיעות מזחלות עם מגלשיים שונים.",
        },
        alt: {
          en: "Engraved side views of a heavy wooden bench with a loaded sledge, a rope over a pulley and a hanging weight, and five smaller drawings of sledges.",
          he: "תחריט של שולחן עץ כבד מהצד, ועליו מזחלת עמוסה, חבל מעל גלגלת ומשקולת תלויה, ולצידו ציורים קטנים של מזחלות.",
        },
        term: "static-friction",
      }),
    ],
    formulas: [
      {
        tex: "F = k\\,\\frac{|q_1 q_2|}{r^2},\\qquad k = \\frac{1}{4\\pi\\varepsilon_0}",
        text: {
          en: "Coulomb's law. The force between two point charges is proportional to each charge and falls as the square of the distance r. The constant k is 8.99 × 10⁹ N·m²/C². Two charges of one microcoulomb, 10 cm apart, push each other with 0.9 N, about the weight of a small apple.",
          he: "חוק קולון. הכוח בין שני מטענים נקודתיים יחסי לכל אחד מהמטענים ונחלש לפי ריבוע המרחק r. הקבוע k הוא ⁦8.99 × 10⁹ N·m²/C²⁩. שני מטענים של מיקרו־קולון אחד, במרחק ⁦10 cm⁩, דוחים זה את זה בכוח של ⁦0.9 N⁩, בערך משקלו של תפוח קטן.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      },
      {
        tex: "\\tau = \\mu\\,\\frac{D^{4}}{L}\\,\\theta",
        text: {
          en: "The torsion law of 1784. A wire of length L and diameter D, twisted through the angle θ, turns back with the torque τ; μ depends on the metal. Half the diameter gives one sixteenth of the torque. The wire of 1785 needed only 1/340 of a grain, 1.5 millionths of a newton, pulling 4 French inches from the axis for a full turn.",
          he: "חוק הפיתול מ־1784. תיל שאורכו L וקוטרו D, שפותל בזווית θ, מתנגד במומנט τ; הגודל μ תלוי במתכת. חצי מהקוטר נותן שש־עשרית מהמומנט. לתיל של 1785 הספיק כוח של ⁦1/340⁩ גרגיר, מיליונית וחצי של ניוטון, במרחק 4 אינץ׳ צרפתי מהציר, כדי להשלים סיבוב מלא.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
      },
      {
        tex: "f = \\mu N",
        text: {
          en: "Friction is proportional to the force N that presses the surfaces together. Amontons published the rule in 1699; Coulomb tested it under heavy loads and gave separate values of μ for rest and for sliding. He also found that time of contact, speed and lubricant change the result, so the rule is an approximation.",
          he: "החיכוך יחסי לכוח N שלוחץ את המשטחים זה אל זה. אמונטון פרסם את הכלל ב־1699; קולון בדק אותו בעומסים כבדים ונתן ל־μ ערכים נפרדים למנוחה ולהחלקה. הוא גם מצא שמשך המגע, המהירות וחומר הסיכה משנים את התוצאה, ולכן הכלל הוא קירוב.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
      },
    ],
    table: {
      title: { en: "The three readings of 1785", he: "שלוש המדידות של 1785" },
      intro: {
        en: "The angle between the balls gives the distance, and the total twist of the wire gives the force. The last column is calculated here from the first reading by the inverse-square law, with the straight-line distance between the balls. The readings alone give a power of 1.98 from the first pair, and 1.91 from the first and third. Coulomb gave one reason for the difference in the third row himself: the zero of so thin a wire is uncertain by 2° or 3°.",
        he: "הזווית בין הכדורים נותנת את המרחק, והפיתול הכולל של התיל נותן את הכוח. הטור האחרון חושב כאן מהמדידה הראשונה לפי חוק הריבוע ההפוך, עם המרחק בקו ישר בין הכדורים. מהמדידות עצמן יוצאת חזקה של ⁦1.98⁩ מהזוג הראשון, ו־⁦1.91⁩ מהראשונה ומהשלישית. סיבה אחת לפער בשורה השלישית נתן קולון עצמו: נקודת האפס של תיל דק כל כך אינה ודאית, והיא עשויה לזוז ב־⁦2°⁩ או ⁦3°⁩.",
      },
      header: [
        { en: "Angle between the balls", he: "הזווית בין הכדורים" },
        { en: "Twist measured", he: "הפיתול שנמדד" },
        { en: "Twist expected", he: "הפיתול הצפוי" },
      ],
      rows: [
        ["36°", "36°", "36°"],
        ["18°", "144°", "146°"],
        ["8½°", "575½°", "656°"],
      ],
    },
    links: [
      {
        url: "https://www.ifi.unicamp.br/~assis/Coulomb-in-English.pdf",
        label: { en: "Coulomb's memoirs on torsion, electricity and magnetism in English, edited by A. K. T. Assis", he: "חיבוריו של קולון על פיתול, חשמל ומגנטיות באנגלית, בעריכת א״ק״ט אסיס" },
        publisher: "University of Campinas",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/coulomb-charles-augustin",
        label: { en: "Coulomb, from the Dictionary of Scientific Biography", he: "קולון, מתוך המילון לביוגרפיה מדעית" },
        publisher: "Encyclopedia.com",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Coulomb/",
        label: { en: "Biography of Coulomb", he: "ביוגרפיה של קולון" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://www.aps.org/apsnews/2016/06/coulomb-measures-electric-force",
        label: { en: "June 1785: Coulomb measures the electric force", he: "יוני 1785: קולון מודד את הכוח החשמלי" },
        publisher: "American Physical Society",
      },
    ],
    terms: ["torsion-balance", "inverse-square-law", "electric-charge", "coulomb-unit", "charge-density", "electrical-conductor", "static-friction", "kinetic-friction", "normal-force"],
  },
  "henry-cavendish": {
    figures: [
      figure("henry-cavendish/globe-and-hemispheres.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The globe and the two hemispheres", he: "הכדור ושני חצאי הכדור" },
        caption: {
          en: "Cavendish's test of the electric force law, December 1772. The globe G sits on a glass rod. The hemispheres H and h are carried by hinged wooden frames, so that they can close around the globe or swing away from it. The pith balls hanging at x showed that no charge was left on the globe.",
          he: "המבחן של קוונדיש לחוק הכוח החשמלי, דצמבר 1772. הכדור G יושב על מוט זכוכית. חצאי הכדור H ו־h מחוברים למסגרות עץ על צירים, וכך הם נסגרים סביב הכדור או נפתחים. הכדורים הקלים שתלויים ב־x הראו שלא נשאר מטען על הכדור.",
        },
        alt: {
          en: "A line drawing of a globe on a rod between two open hinged frames, each holding half of a hollow sphere, with two tiny balls hanging below the globe.",
          he: "ציור קו של כדור על מוט בין שתי מסגרות פתוחות על צירים, ובכל אחת מהן מחצית של כדור חלול; מתחת לכדור תלויים שני כדורים זעירים.",
        },
        term: "inverse-square-law",
      }),
      figure("henry-cavendish/density-of-the-earth-1798.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The balance that measured the Earth", he: "המאזניים שמדדו את כדור הארץ" },
        caption: {
          en: "A section through the closed room, from the paper of 1798. The rod with its small balls hangs inside the narrow case. The large weights W hang from a beam that is turned from outside by the pulley m. The telescopes T, set in the walls, read the scale by the light of the lamps L.",
          he: "חתך בחדר הסגור, מתוך המאמר של 1798. המוט והכדורים הקטנים תלויים בתוך תיבה צרה. המשקולות הגדולות W תלויות מקורה שמסובבים מבחוץ בעזרת הגלגלת m. הטלסקופים T, שקבועים בקירות, קוראים את הסקלה לאור המנורות L.",
        },
        alt: {
          en: "A section drawing of a room: two large balls hang from a beam on each side of a narrow case with a long rod inside, and small telescopes pass through both walls.",
          he: "ציור חתך של חדר: שני כדורים גדולים תלויים מקורה משני צידיה של תיבה צרה ובה מוט ארוך, וטלסקופים קטנים עוברים דרך שני הקירות.",
        },
        term: "torsion-balance",
      }),
    ],
    formulas: [
      {
        tex: "F \\propto \\frac{1}{r^{\\,n}},\\qquad 2-\\tfrac{1}{50} < n < 2+\\tfrac{1}{50}",
        text: {
          en: "What the empty globe proved. If n were a little more or less than 2, some charge would stay on the inner globe. Cavendish could have detected 1/60 of the total and saw nothing, which leaves n within 1/50 of 2. The method is still the most sensitive one: only the detectors have changed.",
          he: "מה שהוכיח הכדור הריק. אילו היה n קצת יותר או קצת פחות מ־2, היה נשאר מטען על הכדור הפנימי. קוונדיש היה מגלה ⁦1/60⁩ מהמטען ולא ראה דבר, ומכאן ש־n קרוב ל־2 עד כדי ⁦1/50⁩. השיטה הזאת היא עדיין הרגישה ביותר; רק הגלאים השתנו.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      },
      {
        tex: "C = 4\\pi\\varepsilon_0 R",
        text: {
          en: "The capacitance of a globe of radius R. Cavendish gave every charge in \"inches of electricity\": the diameter of the globe that would hold as much at the same potential. His own globe, 12.1 inches across, has 17 pF. His battery of 49 jars counted 321,000 inches, which is 0.45 μF.",
          he: "הקיבול של כדור ברדיוס R. קוונדיש רשם כל מטען ב״אינצ׳ים של חשמל״: קוטר הכדור שהיה מחזיק אותו מטען באותו פוטנציאל. לכדור שלו, בקוטר ⁦12.1⁩ אינץ׳, יש קיבול של ⁦17 pF⁩. סוללה של 49 צנצנות הגיעה אצלו ל־321,000 אינץ׳, שהם ⁦0.45 μF⁩.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      },
      {
        tex: "F = \\frac{G\\,m\\,M}{r^{2}},\\qquad \\bar\\rho = \\frac{3g}{4\\pi G R_{\\oplus}}",
        text: {
          en: "How a balance measures the Earth. The first formula gives the pull F of a lead weight M on a ball m, a force the wire can measure. The second gives the mean density of the Earth from the same constant G, the free fall g and the Earth's radius. Cavendish compared the two pulls directly, by proportion, and never wrote G.",
          he: "איך מאזניים מודדים את כדור הארץ. הנוסחה הראשונה נותנת את הכוח F שבו משקולת עופרת M מושכת כדור m, כוח שהתיל יכול למדוד. השנייה נותנת את הצפיפות הממוצעת של כדור הארץ מאותו קבוע G, מתאוצת הנפילה g ומהרדיוס של כדור הארץ. קוונדיש השווה בין שתי המשיכות ישירות, ביחסים, ואף פעם לא כתב G.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
      },
    ],
    table: {
      title: { en: "Cavendish's numbers and today's", he: "המספרים של קוונדיש והמספרים של היום" },
      intro: {
        en: "Three of his results beside the modern values. The share of oxygen was worked out later from his own readings, because he used other units.",
        he: "שלוש מהתוצאות שלו לצד הערכים המודרניים. שיעור החמצן חושב מאוחר יותר מהמדידות שלו, כי הוא השתמש ביחידות אחרות.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Cavendish", he: "קוונדיש" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Mean density of the Earth, water = 1 (1798)", he: "צפיפות ממוצעת של כדור הארץ, מים = 1 (1798)" }, "5.48", "5.51"],
        [{ en: "Oxygen in air (1783)", he: "חמצן באוויר (1783)" }, "20.83%", "20.95%"],
        [{ en: "Power of the distance in the electric force (1772; Williams, Faller and Hill, 1971)", he: "החזקה של המרחק בכוח החשמלי (1772; ויליאמס, פאלר והיל, 1971)" }, "2 ± 1/50", "2 + (2.7 ± 3.1) × 10⁻¹⁶"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/electricalresear00caveuoft",
        label: { en: "The Electrical Researches of Henry Cavendish, edited by Maxwell (1879), a scanned copy", he: "מחקרי החשמל של הנרי קוונדיש, בעריכת מקסוול (1879), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.mprl-series.mpg.de/studies/7/index.html",
        label: { en: "Cavendish: The Experimental Life, by Christa Jungnickel and Russell McCormmach, free to read", he: "קוונדיש: חיים של ניסויים, מאת כריסטה יונגניקל וראסל מק׳קורמך, לקריאה חופשית" },
        publisher: "Max Planck Institute for the History of Science",
      },
      {
        url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.26.721",
        label: { en: "The 1971 test of Coulomb's law by the same method (abstract)", he: "המבחן של חוק קולון באותה שיטה, 1971 (תקציר)" },
        publisher: "Physical Review Letters",
      },
      {
        url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
        label: { en: "Earth fact sheet, with the modern density", he: "דף נתונים על כדור הארץ, ובו הצפיפות המודרנית" },
        publisher: "NASA",
      },
    ],
    terms: ["torsion-balance", "inverse-square-law", "capacitance-term", "capacitor", "leyden-jar", "dielectric-constant", "shell-theorem", "gravitational-field", "electrical-conductor"],
  },
  "joseph-priestley": {
    figures: [
      figure("joseph-priestley/electrical-machine.avif", {
        beside: "biography",
        at: 1,
        title: { en: "Priestley's electrical machine", he: "מכונת החשמל של פריסטלי" },
        caption: {
          en: "A plate from his history of electricity, signed J. Priestley as the draughtsman. The crank turns a glass globe that rubs against a cushion below it and becomes charged. A wire leads the charge to the pear-shaped conductor k on its insulating stand.",
          he: "לוח מתוך ספרו על תולדות החשמל, חתום בשמו של פריסטלי כצייר. הידית מסובבת כדור זכוכית, שמתחכך בכרית שמתחתיו ונטען. תיל מוביל את המטען אל המוליך k, שצורתו כאגס, על מעמד מבודד.",
        },
        alt: {
          en: "An engraving of a machine on a table: a glass globe between two wooden pillars, a large wheel with a crank, and a pear-shaped conductor on a stand joined to the globe by a curved wire.",
          he: "תחריט של מכונה על שולחן: כדור זכוכית בין שני עמודי עץ, גלגל גדול עם ידית, ומוליך בצורת אגס על מעמד, שתיל מעוקל מחבר אותו לכדור.",
        },
        term: "electric-charge",
      }),
      figure("joseph-priestley/battery-of-jars.avif", {
        beside: "biography",
        at: 2,
        title: { en: "A battery of sixty-four jars", he: "סוללה של שישים וארבע צנצנות" },
        caption: {
          en: "Sixty-four Leyden jars joined to act as one. Priestley gives each jar half a square foot of coated glass. With such batteries he melted wires and compared how well different metals conduct.",
          he: "שישים וארבע צנצנות ליידן שחוברו כדי לפעול כאחת. לפי פריסטלי, בכל צנצנת היה חצי רגל רבוע של זכוכית מצופה. בסוללות כאלה התיך תילים והשווה את המוליכות של מתכות שונות.",
        },
        alt: {
          en: "An engraving of a large wooden box holding rows of open glass jars, with metal rods lying across the rows.",
          he: "תחריט של תיבת עץ גדולה ובה שורות של צנצנות זכוכית פתוחות, ומוטות מתכת מונחים לרוחב השורות.",
        },
        term: "leyden-jar",
      }),
      figure("joseph-priestley/pneumatic-trough-1775.avif", {
        beside: "biography",
        at: 4,
        title: { en: "How to catch a gas", he: "איך תופסים גז" },
        caption: {
          en: "The frontispiece of his book on airs. Jars filled with liquid stand upside down in the tub, and a gas led in from below pushes the liquid out. The mice under the glass and the plant in the tall jar tested whether the air could keep them alive.",
          he: "התמונה שבפתח ספרו על סוגי האוויר. צנצנות מלאות נוזל עומדות הפוכות בגיגית, וגז שמוכנס מלמטה דוחק את הנוזל החוצה. העכברים שמתחת לזכוכית והצמח שבצנצנת הגבוהה בדקו אם האוויר יכול לקיים אותם.",
        },
        alt: {
          en: "An engraving of an oval tub with several glass jars standing upside down in it; around it are a bell jar with mice, a jar with a plant, funnels and tubes.",
          he: "תחריט של גיגית סגלגלה ובה צנצנות זכוכית הפוכות; סביבה פעמון זכוכית עם עכברים, צנצנת עם צמח, משפכים וצינורות.",
        },
      }),
    ],
    formulas: [
      {
        tex: "F \\propto \\frac{1}{r^{2}}",
        text: {
          en: "The law Priestley proposed. Seen from a point inside a charged sphere, a near patch of the shell and the far patch opposite it cover areas that grow as r², while the force of each unit of charge falls as 1/r². The two pushes cancel, wherever the point is. No other power of r does this.",
          he: "החוק שהציע פריסטלי. מנקודה שבתוך כדור חלול וטעון רואים אזור קרוב של הקליפה, ומולו אזור רחוק. השטחים שלהם גדלים כמו r², והכוח של כל יחידת מטען נחלש כמו ⁦1/r²⁩. שתי הדחיפות מבטלות זו את זו בכל נקודה. אף חזקה אחרת של r לא עושה זאת.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      },
      {
        tex: "\\mathbf E_{\\text{inside}} = 0",
        text: {
          en: "Inside a closed conductor with no charge in the hollow, the electric field is zero. Priestley's tin vessel was open at the top, so near the mouth the field is only weak and not zero. Deep inside, his pith balls could not tell the difference.",
          he: "בתוך מוליך סגור שאין מטען בחללו, השדה החשמלי הוא אפס. הכלי של פריסטלי היה פתוח מלמעלה, ולכן ליד הפתח השדה רק חלש ואינו אפס. בעומק הכלי, הכדורים הקלים שלו לא יכלו להבחין בהבדל.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
      },
      {
        tex: "2\\,\\mathrm{HgO} \\to 2\\,\\mathrm{Hg} + \\mathrm{O_2}",
        text: {
          en: "The reaction under the burning lens in August 1774, in modern symbols. The powder breaks up into mercury and oxygen when it is heated strongly. Priestley had made the powder's gas; the equation belongs to the chemistry of Lavoisier, which he rejected.",
          he: "התגובה שמתחת לעדשה באוגוסט 1774, בסימנים של היום. בחימום חזק האבקה מתפרקת לכספית ולחמצן. את הגז הפיק פריסטלי; המשוואה שייכת לכימיה של לבואזיה, שאותה דחה.",
        },
      },
    ],
    table: {
      title: { en: "Priestley's airs and their names today", he: "סוגי האוויר של פריסטלי ושמותיהם היום" },
      intro: {
        en: "Every gas was a kind of \"air\" to him, named after how it was made or how it behaved. The modern names came with the new chemistry that he opposed. Fixed air was already known from Joseph Black; Scheele made oxygen independently.",
        he: "כל גז היה בעיניו סוג של ״אוויר״, שנקרא על שם הדרך שבה הופק או על שם התנהגותו. השמות המודרניים באו עם הכימיה החדשה, שהוא התנגד לה. האוויר הקבוע היה מוכר כבר מג׳וזף בלק; את החמצן הפיק גם שלה, באופן עצמאי.",
      },
      header: [
        { en: "His name", he: "השם שלו" },
        { en: "Today", he: "היום" },
        { en: "Formula", he: "נוסחה" },
      ],
      rows: [
        [{ en: "Fixed air", he: "אוויר קבוע" }, { en: "Carbon dioxide", he: "פחמן דו־חמצני" }, "CO₂"],
        [{ en: "Marine acid air", he: "אוויר חומצת ים" }, { en: "Hydrogen chloride", he: "מימן כלורי" }, "HCl"],
        [{ en: "Alkaline air", he: "אוויר בסיסי" }, { en: "Ammonia", he: "אמוניה" }, "NH₃"],
        [{ en: "Vitriolic acid air", he: "אוויר חומצת ויטריול" }, { en: "Sulphur dioxide", he: "גופרית דו־חמצנית" }, "SO₂"],
        [{ en: "Dephlogisticated air", he: "אוויר נטול פלוגיסטון" }, { en: "Oxygen", he: "חמצן" }, "O₂"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/10058663bsb",
        label: { en: "The History and Present State of Electricity (London, 1767), a scanned copy; the cup is on pages 731–733", he: "תולדות החשמל ומצבו הנוכחי (לונדון, 1767), עותק סרוק; הכוס בעמודים 731–733" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/memoirsofdrjos00prie",
        label: { en: "Priestley's own memoirs, a scanned copy", he: "זיכרונותיו של פריסטלי, עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/priestley-joseph",
        label: { en: "Priestley, from the Dictionary of Scientific Biography", he: "פריסטלי, מתוך המילון לביוגרפיה מדעית" },
        publisher: "Encyclopedia.com",
      },
      {
        url: "https://www.birmingham.ac.uk/libraries/collections/stories/birmingham-riots-1791",
        label: { en: "The Birmingham riots of 1791", he: "מהומות בירמינגהם, 1791" },
        publisher: "University of Birmingham",
      },
      {
        url: "https://www.aps.org/apsnews/2010/08/physics-history-joseph-priestley",
        label: { en: "Joseph Priestley and the discovery of oxygen", he: "ג׳וזף פריסטלי וגילוי החמצן" },
        publisher: "American Physical Society",
      },
    ],
    terms: ["inverse-square-law", "electric-charge", "shell-theorem", "faraday-cage", "electrical-conductor", "leyden-jar", "electric-field"],
  },
  "robert-millikan": {
    figures: [
      figure("robert-millikan/oil-drop-scheme-1917.avif", {
        beside: "biography",
        at: 1,
        title: { en: "The oil-drop apparatus, section", he: "מתקן טיפות השמן, בחתך" },
        caption: {
          en: "The refined apparatus, as drawn in Millikan's book of 1917. The atomizer A sprays oil into the vessel D. A drop falls through a pinhole into the space between the plates M and N, which the battery B charges. X-rays from X change the drop's charge, and the oil bath G keeps the temperature steady.",
          he: "המתקן המשופר, כפי שצויר בספרו של מיליקן מ־1917. המרסס A מתיז שמן לתוך הכלי D. טיפה נופלת דרך חור זעיר אל המרווח שבין הלוחות M ו־N, שהסוללה B טוענת. קרני רנטגן מ־X משנות את מטען הטיפה, ואמבט השמן G שומר על טמפרטורה קבועה.",
        },
        alt: {
          en: "A line diagram in section: a tank of liquid around an inner vessel with an atomizer at the top and two parallel plates at the bottom, joined to a battery, a pressure gauge and a lamp.",
          he: "תרשים קו בחתך: מכל נוזל סביב כלי פנימי, ובו מרסס למעלה ושני לוחות מקבילים למטה, המחוברים לסוללה, למד לחץ ולמנורה.",
        },
        term: "elementary-charge",
      }),
      figure("robert-millikan/oil-drop-vessel.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The vessel that held the drops", he: "הכלי שהחזיק את הטיפות" },
        caption: {
          en: "Millikan's oil-drop apparatus, dated about 1916 by the museum. The heavy bolted lid is raised to show the inside. The vessel had to be airtight, because the correction to Stokes's law was found by letting drops fall at different air pressures.",
          he: "מתקן טיפות השמן של מיליקן, מ־1916 בערך לפי המוזיאון. המכסה הכבד עם הברגים הורם כדי להראות את הפנים. הכלי היה חייב להיות אטום, כי את התיקון לחוק סטוקס מצאו כשהפילו טיפות בלחצי אוויר שונים.",
        },
        alt: {
          en: "A large round metal tank in a museum case, with taps and a window in its side; above it hangs its thick round lid with a ring of bolts.",
          he: "מכל מתכת עגול וגדול בוויטרינה של מוזיאון, עם ברזים וחלון בדופן; מעליו תלוי המכסה העגול והעבה שלו, עם טבעת של ברגים.",
        },
        term: "viscosity",
      }),
      figure("robert-millikan/stopping-voltage-1916.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Six points on Einstein's line", he: "שש נקודות על הקו של איינשטיין" },
        caption: {
          en: "The graph from the paper of 1916. Across is the frequency of the light, and up is the voltage that just stops the electrons. The points lie on a straight line. In the box Millikan works out its slope and from it Planck's constant, 6.56 × 10⁻²⁷ erg-seconds.",
          he: "הגרף מהמאמר של 1916. לרוחב מסומנת תדירות האור, ולגובה המתח שבדיוק עוצר את האלקטרונים. הנקודות נמצאות על קו ישר. במסגרת מיליקן מחשב את השיפוע וממנו את קבוע פלאנק, ⁦6.56 × 10⁻²⁷⁩ ארג־שנייה.",
        },
        alt: {
          en: "A graph on squared paper: six small circles lie along one straight line that rises steadily, with a handwritten calculation in a box beside it.",
          he: "גרף על נייר משובץ: שישה עיגולים קטנים לאורך קו ישר אחד שעולה בקצב קבוע, ולצידו מסגרת עם חישוב בכתב יד.",
        },
        term: "stopping-voltage",
      }),
    ],
    formulas: [
      {
        tex: "n\\,e\\,\\frac{V}{d} = m g",
        text: {
          en: "A drop that hangs still. The charge n·e times the field V/d between the plates balances the weight. In one example from his book the plates were 16 mm apart at 5,088.8 V, a field of 318,000 V/m. In practice Millikan timed moving drops, which is more precise than waiting for a perfect balance.",
          he: "טיפה שתלויה במקומה. המטען ⁦n·e⁩ כפול השדה ⁦V/d⁩ שבין הלוחות מאזן את המשקל. בדוגמה אחת מספרו היו הלוחות במרחק ⁦16 mm⁩ ובמתח ⁦5,088.8 V⁩, כלומר שדה של ⁦318,000 V/m⁩. בפועל מדד מיליקן את זמן התנועה של טיפות נעות, וזה מדויק יותר מאשר לחכות לאיזון מושלם.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
      },
      {
        tex: "m g = 6\\pi\\eta\\,r\\,v",
        text: {
          en: "How to weigh a drop too small for any scale. It falls at a steady speed v when the drag of the air equals its weight, and that gives its radius r, a few thousandths of a millimetre. The viscosity of air, η, enters here, and an error in it was the reason that his value of e came out too small.",
          he: "איך שוקלים טיפה קטנה מכדי לשים על מאזניים. היא נופלת במהירות קבועה v כשהגרר של האוויר שווה למשקלה, ומכאן מוצאים את הרדיוס r שלה, אלפיות אחדות של מילימטר. כאן נכנסת צמיגות האוויר η, ושגיאה בה היא הסיבה שהערך שלו ל־e יצא קטן מדי.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
      },
      {
        tex: "e V_{0} = h\\nu - \\varphi",
        text: {
          en: "Einstein's equation, as Millikan tested it. V₀ is the voltage that stops the fastest electrons, ν the frequency of the light and φ the work needed to leave the metal. Plotted against ν, V₀ is a straight line with the slope h/e, whatever the metal.",
          he: "המשוואה של איינשטיין, כפי שמיליקן בחן אותה. V₀ הוא המתח שעוצר את האלקטרונים המהירים ביותר, ν היא תדירות האור ו־φ היא העבודה שדרושה כדי לצאת מהמתכת. בגרף מול ν, המתח V₀ הוא קו ישר ששיפועו ⁦h/e⁩, בכל מתכת.",
        },
        topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      },
    ],
    table: {
      title: { en: "The charge of the electron, year by year", he: "מטען האלקטרון, שנה אחר שנה" },
      intro: {
        en: "Millikan's values converted to coulombs, beside the exact value of today. In 1913 he claimed an error of 0.2%; the real one was three times larger, because of the viscosity of air.",
        he: "הערכים של מיליקן בקולונים, לצד הערך המדויק של היום. ב־1913 הצהיר על שגיאה של ⁦0.2%⁩; השגיאה האמיתית הייתה גדולה פי שלושה, בגלל צמיגות האוויר.",
      },
      header: [
        { en: "Result", he: "תוצאה" },
        { en: "10⁻¹⁹ C", he: "⁦10⁻¹⁹ C⁩" },
        { en: "Away from today's value", he: "הפרש מהערך של היום" },
      ],
      rows: [
        [{ en: "Water drops, 1909", he: "טיפות מים, 1909" }, "1.551", "−3.2%"],
        [{ en: "Oil drops, 1910", he: "טיפות שמן, 1910" }, "1.631", "+1.8%"],
        [{ en: "Oil drops, 1913", he: "טיפות שמן, 1913" }, "1.592", "−0.6%"],
        [{ en: "Exact value since 2019", he: "ערך מדויק, מאז 2019" }, "1.602176634", { en: "exact", he: "מדויק" }],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/electronitsisola00millrich",
        label: { en: "The Electron (Chicago, 1917), a scanned copy", he: "The Electron (שיקגו, 1917), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://physicstoday.aip.org/features/my-work-with-millikan-on-the-oil-drop-experiment",
        label: { en: "My work with Millikan on the oil-drop experiment, by Harvey Fletcher", he: "עבודתי עם מיליקן על ניסוי טיפות השמן, מאת הארווי פלטשר" },
        publisher: "Physics Today",
      },
      {
        url: "https://calteches.library.caltech.edu/4014/",
        label: { en: "In defense of Robert Andrews Millikan, by David Goodstein, on the notebooks", he: "להגנתו של רוברט אנדרוז מיליקן, מאת דייוויד גודסטין, על המחברות" },
        publisher: "Engineering and Science, Caltech",
      },
      {
        url: "https://inclusive.caltech.edu/documents/18182/CNR_Report_FINAL.pdf",
        label: { en: "Report of the Caltech committee on naming, 2020", he: "דוח ועדת השמות של קלטק, 2020" },
        publisher: "California Institute of Technology",
      },
      {
        url: "https://arxiv.org/abs/2309.13468",
        label: { en: "Robert Millikan, Japanese internment and eugenics, by Thomas Hales", he: "רוברט מיליקן, מחנות המעצר ליפנים והאאוגניקה, מאת תומס היילס" },
        publisher: "arXiv",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1923/millikan/biographical/",
        label: { en: "Biography on the Nobel Prize site", he: "ביוגרפיה באתר פרס נובל" },
        publisher: "Nobel Prize",
      },
    ],
    terms: ["elementary-charge", "photoelectric-effect", "stopping-voltage", "planck-constant", "work-function", "viscosity", "terminal-velocity", "stokes-law", "brownian-motion"],
  },
  "carl-friedrich-gauss": {
    figures: [
      figure("carl-friedrich-gauss/heliotrope.avif", {
        beside: "biography",
        at: 3,
        title: { en: "A heliotrope", he: "הליוטרופ" },
        caption: {
          en: "Mirrors at the end of a telescope send sunlight to a distant hill. The surveyor aims the telescope at the far station and turns the mirrors until the reflected beam goes the same way. This one was made in Göttingen about 1870 by Moritz Meyerstein, in the second design of Gauss's instrument.",
          he: "מראות בקצה של טלסקופ שולחות את אור השמש אל גבעה רחוקה. המודד מכוון את הטלסקופ אל התחנה המרוחקת ומסובב את המראות עד שהאלומה המוחזרת יוצאת באותו כיוון. את המכשיר הזה בנה מוריץ מאיירשטיין בגטינגן בסביבות 1870, לפי הדגם השני של המכשיר של גאוס.",
        },
        alt: {
          en: "A brass telescope on a stand with three feet, in a glass case, with small mirrors in a hinged frame at one end.",
          he: "טלסקופ פליז על כן בעל שלוש רגליים בתוך ארון זכוכית, ובקצהו מראות קטנות במסגרת מתכווננת.",
        },
      }),
      figure("carl-friedrich-gauss/magnetometer.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "Reading a magnet with a mirror", he: "קריאת מגנט בעזרת מראה" },
        caption: {
          en: "A magnet M hangs on a long thread and carries a mirror N. The observer looks through the telescope R and sees the scale m reflected in the mirror, so a tiny turn of the magnet moves the numbers a long way. Here the magnet hangs inside a coil H, whose wires g and g′ bring the current, as in the telegraph. From a history of experimental physics of 1899.",
          he: "מגנט M תלוי על חוט ארוך ונושא מראה N. הצופה מביט דרך הטלסקופ R ורואה במראה את הסרגל m, ולכן סיבוב זעיר של המגנט מזיז את המספרים מרחק רב. כאן המגנט תלוי בתוך סליל H, והחוטים g ו־⁦g′⁩ מביאים אליו זרם, כמו בטלגרף. מתוך ספר על תולדות הפיזיקה הניסויית מ־1899.",
        },
        alt: {
          en: "An engraving of a bar magnet hanging from the ceiling inside a box-shaped coil on a table, with a mirror above it, and a telescope on a tripod with a horizontal scale facing it.",
          he: "תחריט של מוט מגנטי שתלוי מהתקרה בתוך סליל דמוי תיבה על שולחן, מעליו מראה, ומולו טלסקופ על חצובה עם סרגל אופקי.",
        },
        term: "magnetic-field",
      }),
      figure("carl-friedrich-gauss/telegraph-reconstruction.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The telegraph of 1833, rebuilt", he: "הטלגרף מ־1833, בשחזור" },
        caption: {
          en: "A modern working model in Göttingen, not the original. A current sent along the wire turns the hanging bar a little one way or the other, and a spot of light from its mirror shows the turn. The plate below lists a code in which each letter is a row of such turns.",
          he: "דגם עובד מודרני בגטינגן, לא המכשיר המקורי. זרם שנשלח בחוט מסובב מעט את המוט התלוי לכיוון אחד או לכיוון ההפוך, וכתם אור מהמראה שלו מראה את הסיבוב. בלוח שמתחת רשום צופן שבו כל אות היא שורה של סיבובים כאלה.",
        },
        alt: {
          en: "A metal cabinet with a window showing a hanging bar, a small round mirror and a spot of light on a scale; below are push buttons and a plate reading Gauss-Weber-Telegraph 1833.",
          he: "ארון מתכת עם חלון שבו נראים מוט תלוי, מראה עגולה קטנה וכתם אור על סרגל; מתחתיו כפתורים ולוח שעליו כתוב Gauss-Weber-Telegraph 1833.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\oint_S \\mathbf E\\cdot d\\mathbf A = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}",
        text: {
          en: "Gauss's law as it is written today. Add up the electric field that passes through a closed surface S, and the total depends only on the charge Q_enc inside. A charge outside sends as much in as out. Gauss's own theorem of 1840 has no field and no ε₀: it speaks of the force normal to the surface.",
          he: "חוק גאוס כפי שהוא נכתב היום. מסכמים את השדה החשמלי שעובר דרך משטח סגור S, והסכום תלוי רק במטען ⁦Q_enc⁩ שבפנים. מטען שבחוץ מכניס בדיוק כמה שהוא מוציא. במשפט של גאוס עצמו מ־1840 אין שדה ואין ε₀: הוא מדבר על הכוח שמאונך למשטח.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
      },
      {
        tex: "\\oint_S \\frac{\\cos\\theta}{r^2}\\,dA = \\begin{cases} 4\\pi & \\text{inside}\\\\ 2\\pi & \\text{on } S\\\\ 0 & \\text{outside}\\end{cases}",
        text: {
          en: "The lemma of 1813, in modern notation. Stand at a point and look at every small piece dA of a closed surface: r is its distance and θ the angle between your line of sight and the outward normal. The sum is the solid angle the surface covers. It is 4π from inside, half of that for a point on a smooth part of the surface, and zero from outside.",
          he: "הלמה מ־1813, בכתיב של היום. עומדים בנקודה ומסתכלים על כל פיסה קטנה ⁦dA⁩ של משטח סגור: r הוא המרחק אליה, ו־θ היא הזווית בין קו הראייה לנורמל שפונה החוצה. הסכום הוא הזווית המרחבית שהמשטח מכסה. מבפנים היא ⁦4π⁩, לנקודה על חלק חלק של המשטח היא חצי מזה, ומבחוץ היא אפס.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
      },
      {
        tex: "T = 2\\pi\\sqrt{\\frac{I}{mB}}",
        text: {
          en: "How a swinging magnet measures the Earth's field. T is the time of one swing, I the moment of inertia, m the magnet's own moment and B the horizontal part of the field. The swing gives only the product mB. Gauss then let the same magnet turn a second needle, which gives the ratio m/B. From the two together, m and B separate.",
          he: "איך מגנט מתנודד מודד את השדה של כדור הארץ. T הוא זמן התנודה, I מומנט ההתמד, m המומנט של המגנט עצמו ו־B הרכיב האופקי של השדה. התנודה נותנת רק את המכפלה ⁦mB⁩. אחר כך נתן גאוס לאותו מגנט להסיט מחט שנייה, וזה נותן את היחס ⁦m/B⁩. משניהם יחד אפשר לחלץ את m ואת B.",
        },
      },
      {
        tex: "S = \\sum_i \\left(y_i - f(x_i)\\right)^2 \\;\\to\\; \\min",
        text: {
          en: "Least squares. yᵢ is what was observed and f(xᵢ) what the theory gives. No orbit passes exactly through every observation, so choose the one for which the sum of the squared differences is smallest. Squaring makes one large miss cost more than several small ones.",
          he: "הריבועים הפחותים. ⁦yᵢ⁩ הוא מה שנצפה, ו־⁦f(xᵢ)⁩ הוא מה שהתאוריה נותנת. שום מסלול לא עובר בדיוק דרך כל התצפיות, ולכן בוחרים את זה שבו סכום ריבועי ההפרשים הוא הקטן ביותר. בגלל הריבוע, החטאה גדולה אחת עולה יותר מכמה קטנות.",
        },
      },
    ],
    table: {
      title: { en: "The Earth's magnetism in Göttingen, 1832", he: "המגנטיות של כדור הארץ בגטינגן, 1832" },
      intro: {
        en: "The ten values Gauss printed for the horizontal part of the field. His unit is built from the millimetre, the milligram and the second; one of it is 10 µT. The ten agree to within 2 percent, although the magnets were different and some were measured in other places.",
        he: "עשרת הערכים שגאוס הדפיס לרכיב האופקי של השדה. היחידה שלו בנויה מן המילימטר, המיליגרם והשנייה; אחת כזאת היא ⁦10 µT⁩. עשרת הערכים מסכימים ביניהם עד כדי 2 אחוזים, אף שהמגנטים היו שונים וחלק מן המדידות נעשו במקומות אחרים.",
      },
      header: [
        { en: "Date in 1832", he: "תאריך ב־1832" },
        { en: "Gauss's value", he: "הערך של גאוס" },
        { en: "In µT", he: "ב־µT" },
      ],
      rows: [
        [{ en: "21 May", he: "21 במאי" }, "1.7820", "17.8"],
        [{ en: "24 May", he: "24 במאי" }, "1.7694", "17.7"],
        [{ en: "4 June", he: "4 ביוני" }, "1.7713", "17.7"],
        [{ en: "24–28 June", he: "24–28 ביוני" }, "1.7625", "17.6"],
        [{ en: "23–24 July", he: "23–24 ביולי" }, "1.7826", "17.8"],
        [{ en: "25–26 July", he: "25–26 ביולי" }, "1.7845", "17.8"],
        [{ en: "9 September", he: "9 בספטמבר" }, "1.7764", "17.8"],
        [{ en: "18 September", he: "18 בספטמבר" }, "1.7821", "17.8"],
        [{ en: "27 September", he: "27 בספטמבר" }, "1.7965", "18.0"],
        [{ en: "15 October", he: "15 באוקטובר" }, "1.7860", "17.9"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/bub_gb_umSxR8jDKvUC",
        label: { en: "Gauss's Werke, volume 5: the papers on attraction, magnetism and the telegraph", he: "Werke של גאוס, כרך 5: המאמרים על משיכה, על מגנטיות ועל הטלגרף" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/bub_gb_h_Q5AAAAcAAJ",
        label: { en: "Gauss zum Gedächtniss (1856), the memoir by Sartorius von Waltershausen", he: "Gauss zum Gedächtniss (1856), ספר הזיכרון של סרטוריוס פון ולטרסהאוזן" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.americanscientist.org/article/gausss-day-of-reckoning",
        label: { en: "Gauss's Day of Reckoning: Brian Hayes on the schoolroom story", he: "Gauss's Day of Reckoning: בריאן הייז על הסיפור מהכיתה" },
        publisher: "American Scientist",
      },
      {
        url: "https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_34/January_1889/Gauss_and_the_Electric_Telegraph",
        label: { en: "Gauss's letter to Olbers about the telegraph, 20 November 1833, in English", he: "המכתב של גאוס לאולברס על הטלגרף, 20 בנובמבר 1833, באנגלית" },
        publisher: "Popular Science Monthly, on Wikisource",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/Gauss.pdf",
        label: { en: "Gauss, from the Dictionary of Scientific Biography", he: "גאוס, מתוך המילון לביוגרפיה מדעית" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["flux", "gaussian-surface", "divergence", "symmetry", "inverse-square-law", "electric-field", "charge-density", "electric-potential-term", "magnetic-field"],
  },
  "simeon-denis-poisson": {
    figures: [
      figure("simeon-denis-poisson/bright-spot.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The bright spot", he: "הנקודה הבהירה" },
        caption: {
          en: "The shadow of a round obstacle 5.8 mm wide, in sunlight. The light comes from an opening about 0.5 mm across, 153 cm before the obstacle; the screen is 183 cm behind it. Light that bends around the edge travels equally far from every side to the middle, so there the waves add up. The spot is faint here because the opening is not a perfect point.",
          he: "הצל של מכשול עגול שרוחבו ⁦5.8 mm⁩, באור שמש. האור בא מפתח של כ־⁦0.5 mm⁩, במרחק ⁦153 cm⁩ לפני המכשול; המסך נמצא ⁦183 cm⁩ מאחוריו. אור שמתעקל סביב השפה עובר אל האמצע אותה דרך מכל צד, ולכן שם הגלים מתחברים. הנקודה כאן חלשה מפני שהפתח אינו נקודה מושלמת.",
        },
        alt: {
          en: "A photograph of a dark round shadow with a small point of light at its exact centre and thin rings around its edge.",
          he: "תצלום של צל עגול וכהה, ובמרכזו נקודת אור קטנה, ומסביב לשפתו טבעות דקות.",
        },
        term: "diffraction-em",
      }),
      figure("simeon-denis-poisson/recherches-1837.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "The Poisson distribution in print, 1837", he: "התפלגות פואסון בדפוס, 1837" },
        caption: {
          en: "Page 206 of the book on verdicts. The formula that begins with P gives the probability that an event with a very small chance ω/μ at each trial happens no more than n times in a very large number μ of trials. Below, his example: when one event is expected, more than ten are almost out of the question, about one chance in a hundred million.",
          he: "עמוד 206 בספר על פסקי הדין. הנוסחה שמתחילה ב־P נותנת את ההסתברות שמאורע שסיכויו קטן מאוד בכל ניסיון, ⁦ω/μ⁩, יקרה לא יותר מ־n פעמים במספר גדול מאוד μ של ניסיונות. מתחתיה הדוגמה שלו: כשמצפים למאורע אחד, יותר מעשרה כמעט לא באים בחשבון, בערך סיכוי אחד למאה מיליון.",
        },
        alt: {
          en: "A printed page numbered 206, headed Recherches, with French text and five displayed formulas containing the letter omega.",
          he: "עמוד מודפס שמספרו 206 בכותרת Recherches, עם טקסט בצרפתית וחמש נוסחאות שבהן האות אומגה.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\nabla^2 V = -\\frac{\\rho}{\\varepsilon_0}",
        text: {
          en: "Poisson's equation for the electric potential V. The first side says how V at a point differs from its average close around it. Positive charge of density ρ makes V stand higher than its surroundings. Where ρ = 0 it becomes Laplace's equation. In 1813 Poisson wrote it for gravity, with −4πρ on the other side.",
          he: "משוואת פואסון לפוטנציאל החשמלי V. האגף הראשון אומר במה שונה V בנקודה מן הממוצע שלו קרוב סביבה. מטען חיובי בצפיפות ρ מעלה את V מעל סביבתו. כאשר ⁦ρ = 0⁩ מתקבלת משוואת לפלס. ב־1813 כתב אותה פואסון לכבידה, עם ⁦−4πρ⁩ באגף השני.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
      },
      {
        tex: "\\{f,g\\} = \\sum_i\\left(\\frac{\\partial f}{\\partial q_i}\\frac{\\partial g}{\\partial p_i} - \\frac{\\partial f}{\\partial p_i}\\frac{\\partial g}{\\partial q_i}\\right)",
        text: {
          en: "The Poisson bracket, in the notation used since Hamilton. qᵢ are positions and pᵢ momenta. The bracket of any quantity f with the energy H gives its rate of change, df/dt = {f, H}, if f does not depend on time directly. If the bracket is zero, f is conserved.",
          he: "סוגרי פואסון, בכתיב שמקובל מאז המילטון. ⁦qᵢ⁩ הם המקומות ו־⁦pᵢ⁩ התנעים. הסוגריים של גודל f עם האנרגיה H נותנים את קצב השינוי שלו, ⁦df/dt = {f, H}⁩, אם f לא תלוי בזמן ישירות. אם הסוגריים הם אפס, f נשמר.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
      },
      {
        tex: "pV^{\\gamma} = \\text{const}",
        text: {
          en: "The law for a gas that changes volume without exchanging heat. γ is the ratio of the two heat capacities, about 1.4 for air. Squeeze air to half its volume quickly and the pressure rises 2.64 times, not 2, because the gas also gets hotter.",
          he: "החוק לגז שמשנה נפח בלי להחליף חום. γ הוא היחס בין שני קיבולי החום, בערך 1.4 באוויר. דחסו אוויר במהירות לחצי נפחו, והלחץ יעלה פי 2.64 ולא פי 2, כי הגז גם מתחמם.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      },
      {
        tex: "P(n) = \\frac{\\omega^{n}}{n!}\\,e^{-\\omega}",
        text: {
          en: "The Poisson distribution: the probability of exactly n events when ω are expected on average. His page adds these terms up from 0 to n. If a detector counts 2 decays a second on average, the chance of a second with none is e⁻² = 0.135, about one second in seven.",
          he: "התפלגות פואסון: ההסתברות לבדיוק n מאורעות כשמצפים בממוצע ל־ω. בעמוד שלו האיברים האלה מסוכמים מ־0 עד n. אם גלאי סופר בממוצע 2 התפרקויות בשנייה, הסיכוי לשנייה בלי אף אחת הוא ⁦e⁻² = 0.135⁩, בערך שנייה אחת מכל שבע.",
        },
      },
    ],
    table: {
      title: { en: "Charge on two touching spheres", he: "המטען על שני כדורים נוגעים" },
      intro: {
        en: "The thickness of the layer of charge, as a fraction of its value 90° away from the point of contact. Coulomb measured it with a torsion balance; Poisson calculated it in 1812. Biot printed the two side by side in 1816. The last column was calculated again for this page.",
        he: "עובי שכבת המטען, כחלק מן הערך שלו במרחק ⁦90°⁩ מנקודת המגע. קולון מדד אותו במאזני פיתול; פואסון חישב אותו ב־1812. ביו הדפיס את שניהם זה לצד זה ב־1816. העמודה האחרונה חושבה מחדש לעמוד הזה.",
      },
      header: [
        { en: "Spheres, angle from the contact", he: "הכדורים, זווית מנקודת המגע" },
        { en: "Coulomb, measured", he: "קולון, מדידה" },
        { en: "Poisson, calculated", he: "פואסון, חישוב" },
        { en: "Today, calculated", he: "היום, חישוב" },
      ],
      rows: [
        [{ en: "Equal, 30°", he: "שווים, ⁦30°⁩" }, "0.208", "0.171", "0.163"],
        [{ en: "Equal, 60°", he: "שווים, ⁦60°⁩" }, "0.799", "0.745", "0.747"],
        [{ en: "Equal, 180°", he: "שווים, ⁦180°⁩" }, "1.058", "1.140", "1.141"],
        [{ en: "Smaller of 1 to 2, 60°", he: "הקטן ביחס 1 ל־2, ⁦60°⁩" }, "0.588", "0.556", "0.551"],
        [{ en: "Smaller of 1 to 2, 180°", he: "הקטן ביחס 1 ל־2, ⁦180°⁩" }, "1.333", "1.354", "1.364"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/recherchessurlap00pois",
        label: { en: "Recherches sur la probabilité des jugements (Paris, 1837), a scanned copy", he: "Recherches sur la probabilité des jugements (פריז, 1837), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/traitdephysiquee02biot",
        label: { en: "Biot's Traité de physique, volume 2 (1816), with the table of the two spheres on pages 297 and 298", he: "Traité de physique של ביו, כרך 2 (1816), ובו טבלת שני הכדורים בעמודים 297 ו־298" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/bub_gb_8oHDalbWMIwC",
        label: { en: "Fresnel's works, volume 1, with Arago's report of 1819", he: "כתבי פרנל, כרך 1, ובו הדוח של אראגו מ־1819" },
        publisher: "Internet Archive",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/Poisson.pdf",
        label: { en: "Poisson, from the Dictionary of Scientific Biography", he: "פואסון, מתוך המילון לביוגרפיה מדעית" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["laplace-equation", "electric-potential-term", "charge-density", "electrical-conductor", "induced-charge", "poisson-bracket", "adiabatic-process", "adiabatic-exponent", "diffraction-em"],
  },
  "pierre-simon-laplace": {
    figures: [
      figure("pierre-simon-laplace/ice-calorimeter.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The ice calorimeter", he: "קלורימטר הקרח" },
        caption: {
          en: "Heat measured by the ice it melts. The object goes into the wire basket in the middle, with crushed ice around it. An outer layer of ice keeps out the warmth of the room. The water that runs out at the bottom is weighed, and its weight tells how much heat the object gave. An engraving published in London in 1801.",
          he: "מדידת חום לפי הקרח שהוא מתיך. את הגוף שמים בסל הרשת שבאמצע, וסביבו קרח כתוש. שכבת קרח חיצונית עוצרת את חום החדר. את המים שיוצאים מלמטה שוקלים, ומשקלם אומר כמה חום מסר הגוף. תחריט שפורסם בלונדון ב־1801.",
        },
        alt: {
          en: "An engraved plate titled The Calorimeter of Lavoisier and La Place: a metal vessel on three legs above a jar, the same vessel cut open to show the layers inside, and its separate parts.",
          he: "לוח חרוט שכותרתו The Calorimeter of Lavoisier and La Place: כלי מתכת על שלוש רגליים מעל צנצנת, אותו כלי בחתך שמראה את השכבות שבתוכו, וחלקיו הנפרדים.",
        },
        term: "calorimetry",
      }),
      figure("pierre-simon-laplace/mecanique-celeste-1799.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Laplace's equation in his own book", he: "משוואת לפלס בספר שלו" },
        caption: {
          en: "Page 137 of the first volume of the Mécanique céleste, 1799. The equation marked (A) is the one now called Laplace's. In his notation each fraction is a second derivative. The text goes on: \"this remarkable equation will be of the greatest use to us in the theory of the figure of the heavenly bodies\".",
          he: "עמוד 137 בכרך הראשון של Mécanique céleste, ‏1799. המשוואה שמסומנת (A) היא זו שנקראת היום משוואת לפלס. בכתיב שלו כל שבר הוא נגזרת שנייה. הטקסט ממשיך: ״משוואה יוצאת דופן זו תועיל לנו מאוד בתאוריית הצורה של גרמי השמיים״.",
        },
        alt: {
          en: "A printed page numbered 137, headed Première partie, Livre II, with French text and rows of equations; the second, marked A, is a sum of three second derivatives of V set equal to zero.",
          he: "עמוד מודפס שמספרו 137, בכותרת Première partie, Livre II, עם טקסט בצרפתית ושורות של משוואות; השנייה, המסומנת A, היא סכום של שלוש נגזרות שניות של V השווה לאפס.",
        },
        term: "laplace-equation",
      }),
    ],
    formulas: [
      {
        tex: "\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2}+\\frac{\\partial^2 V}{\\partial y^2}+\\frac{\\partial^2 V}{\\partial z^2} = 0",
        text: {
          en: "Laplace's equation holds wherever there is no charge, and for gravity wherever there is no mass. It says that the potential V at any point equals its average over a small sphere around that point. So V has no peak and no hollow in empty space: the highest and lowest values are always on the boundaries.",
          he: "משוואת לפלס נכונה בכל מקום שאין בו מטען, ובכבידה בכל מקום שאין בו מסה. היא אומרת שהפוטנציאל V בכל נקודה שווה לממוצע שלו על פני כדור קטן סביבה. לכן במרחב ריק אין ל־V שיא ואין לו שקע: הערכים הגבוהים והנמוכים ביותר נמצאים תמיד על השפות.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
      },
      {
        tex: "V = \\frac{1}{4\\pi\\varepsilon_0}\\sum_i \\frac{q_i}{r_i}",
        text: {
          en: "The function itself, for electric charges. Add up each charge qᵢ divided by its distance rᵢ. Laplace worked with the same sum for masses. It is a plain number at each point, with no direction, so it is easier to handle than the force, and the force follows from how V changes from place to place.",
          he: "הפונקציה עצמה, למטענים חשמליים. מחברים כל מטען ⁦qᵢ⁩ חלקי המרחק ⁦rᵢ⁩ ממנו. לפלס עבד עם אותו סכום למסות. בכל נקודה זה מספר פשוט, בלי כיוון, ולכן נוח לעבוד איתו יותר מאשר עם הכוח, והכוח מתקבל מן השינוי של V ממקום למקום.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
      },
      {
        tex: "T = \\frac{1}{\\left|\\dfrac{5}{T_S}-\\dfrac{2}{T_J}\\right|}",
        text: {
          en: "The period of the great inequality of Jupiter and Saturn. T_J and T_S are the times of one circuit. Five circuits of Jupiter take 59.31 years and two of Saturn 58.91, so the planets meet at almost the same places each time, and those places drift round only once in about nine centuries.",
          he: "זמן המחזור של התנודה הגדולה של צדק ושבתאי. ⁦T_J⁩ ו־⁦T_S⁩ הם זמני ההקפה. חמש הקפות של צדק נמשכות ⁦59.31⁩ שנים ושתיים של שבתאי ⁦58.91⁩, ולכן כוכבי הלכת נפגשים כל פעם כמעט באותם מקומות, והמקומות האלה משלימים סיבוב רק אחת לתשע מאות שנה בערך.",
        },
      },
      {
        tex: "c = \\sqrt{\\frac{\\gamma\\,p}{\\rho}}",
        text: {
          en: "The speed of sound in a gas of pressure p and density ρ. Newton's formula had no γ and gives 288 m/s in air at 15 °C. Sound squeezes the air too fast for the heat to leave, and that makes it stiffer by the factor γ = 1.4. The result is 340 m/s, the speed that is measured.",
          he: "מהירות הקול בגז שלחצו p וצפיפותו ρ. בנוסחה של ניוטון לא היה γ, והיא נותנת ⁦288 m/s⁩ באוויר ב־⁦15 °C⁩. הקול דוחס את האוויר מהר מכדי שהחום יצא, ולכן האוויר קשיח יותר פי ⁦γ = 1.4⁩. התוצאה היא ⁦340 m/s⁩, המהירות שמודדים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      },
      {
        tex: "v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}} = r\\sqrt{\\tfrac{8}{3}\\pi G\\rho}",
        text: {
          en: "The speed needed to leave a ball of mass M, radius r and density ρ. Take his star of 1796, as dense as the Earth and 250 times as wide as the Sun: the answer is about 3.05 × 10⁸ m/s, just above the speed of light. This is Newton's gravity. A modern black hole needs general relativity.",
          he: "המהירות הדרושה כדי לעזוב כדור שמסתו M, רדיוסו r וצפיפותו ρ. קחו את הכוכב שלו מ־1796, צפוף כמו כדור הארץ ורחב פי 250 מן השמש: מתקבלות כ־⁦3.05 × 10⁸ m/s⁩, קצת יותר ממהירות האור. זו הכבידה של ניוטון. חור שחור של היום דורש את תורת היחסות הכללית.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      },
    ],
    table: {
      title: { en: "Jupiter and Saturn, then and now", he: "צדק ושבתאי, אז והיום" },
      intro: {
        en: "Numbers Laplace used or found in his memoirs of the 1780s, beside modern ones. The modern period comes from the average speeds of the two planets over 6,000 years. It is very sensitive to them: a change of one part in ten thousand in Saturn's speed shifts it by about 13 years.",
        he: "מספרים שלפלס השתמש בהם או מצא בחיבוריו משנות השמונים של המאה ה־18, לצד אלה של היום. זמן המחזור של היום מחושב מן המהירויות הממוצעות של שני כוכבי הלכת על פני 6,000 שנה. הוא רגיש להן מאוד: שינוי של עשירית האלפית במהירות של שבתאי מזיז אותו בכ־13 שנים.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Laplace", he: "לפלס" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Mass of Jupiter, as a part of the Sun's", he: "מסת צדק, כחלק ממסת השמש" }, "1/1,067", "1/1,047"],
        [{ en: "Mass of Saturn, as a part of the Sun's", he: "מסת שבתאי, כחלק ממסת השמש" }, "1/3,358", "1/3,498"],
        [{ en: "Period of the great inequality", he: "זמן המחזור של התנודה הגדולה" }, { en: "929 years", he: "929 שנים" }, { en: "about 880 years", he: "כ־880 שנים" }],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/gri_33125010894901",
        label: { en: "Traité de mécanique céleste, volume 1 (Paris, 1799), a scanned copy", he: "Traité de mécanique céleste, כרך 1 (פריז, 1799), עותק סרוק" },
        publisher: "Getty Research Institute, on the Internet Archive",
      },
      {
        url: "https://archive.org/details/expositiondusyst02lapl",
        label: { en: "Exposition du système du monde, volume 2 (1796), with the star that lets no light out", he: "Exposition du système du monde, כרך 2 (1796), ובו הכוכב שלא נותן לאור לצאת" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/scientificpapers032804mbp",
        label: { en: "William Herschel's papers, volume 1, with his diary of the visit to Napoleon in 1802", he: "כתבי ויליאם הרשל, כרך 1, ובו היומן מן הביקור אצל נפוליאון ב־1802" },
        publisher: "Internet Archive",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/Laplace.pdf",
        label: { en: "Laplace, from the Dictionary of Scientific Biography", he: "לפלס, מתוך המילון לביוגרפיה מדעית" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["laplace-equation", "electric-potential-term", "gravitational-field", "shell-theorem", "calorimetry", "adiabatic-exponent", "escape-velocity", "precession-of-equinoxes", "event-horizon"],
  },
  "benjamin-franklin": {
    figures: [
      figure("benjamin-franklin/plate-1751.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The plate of Franklin's book, 1751", he: "הלוח בספרו של פרנקלין, 1751" },
        caption: {
          en: "Franklin's experiments on one sheet, engraved for the 1751 book. Figures I to IV show Leyden jars and how to discharge them, V a jar discharging along the gold line on a book's cover, and IX the sentry box with its pointed rod. In VIII, dots around a pointed body stand for the \"electrical atmosphere\", which reaches farthest at the point.",
          he: "הניסויים של פרנקלין על גיליון אחד, שנחרט לספר מ־1751. איורים I עד IV מראים צנצנות ליידן ואיך פורקים אותן, V צנצנת שנפרקת לאורך פס הזהב שעל כריכת ספר, ו־IX את ביתן הזקיף ומעליו מוט מחודד. ב־VIII הנקודות סביב גוף מחודד הן ״האטמוספרה החשמלית״, שמגיעה הכי רחוק ליד החוד.",
        },
        alt: {
          en: "Engraved sheet with glass bottles on blocks, a kite-shaped figure, a sentry box holding a man, two hanging balls and a long pointed body surrounded by dots.",
          he: "גיליון חרוט ובו בקבוקי זכוכית על קוביות, צורה דמוית עפיפון, ביתן זקיף ובתוכו אדם, שני כדורים תלויים וגוף ארוך ומחודד מוקף נקודות.",
        },
        term: "leyden-jar",
      }),
      figure("benjamin-franklin/petition-1790.avif", {
        beside: "biography",
        at: 7,
        title: { en: "The petition against slavery, 1790", he: "העצומה נגד העבדות, 1790" },
        caption: {
          en: "The end of the petition to Congress, with Franklin's signature. He signed as president of the society. The text asks for liberty for people who \"are degraded into perpetual Bondage\" in a land of freedom, and is dated Philadelphia, 3 February 1790. He died ten weeks later.",
          he: "סוף העצומה לקונגרס, עם חתימתו של פרנקלין. הוא חתם כנשיא האגודה. העצומה מבקשת חירות לאנשים שהושפלו ״לעבדות עולם״ בארץ של חופש, ותאריכה פילדלפיה, 3 בפברואר 1790. הוא מת כעבור עשרה שבועות.",
        },
        alt: {
          en: "Handwritten page with about fifteen lines of text, a place and date below them, and the large signature of B. Franklin.",
          he: "דף כתוב ביד ובו כחמש־עשרה שורות, מתחתן מקום ותאריך, והחתימה הגדולה של ב׳ פרנקלין.",
        },
      }),
      figure("benjamin-franklin/bottle-count-1751.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "The count of the bottle", he: "חשבון הבקבוק" },
        caption: {
          en: "Franklin's count of a bottle being charged, printed in 1751. Each part starts with 20 units. After one stroke of the tube the top has 21 and the bottom 19; after twenty strokes the top has 40 and the bottom none, \"and then the operation ends\". The total never changes.",
          he: "החשבון של פרנקלין לבקבוק שנטען, כפי שנדפס ב־1751. בכל חלק יש בהתחלה 20 יחידות. אחרי שפשוף אחד של הצינור יש למעלה 21 ולמטה 19; אחרי עשרים יש למעלה 40 ולמטה כלום, ״ואז הפעולה מסתיימת״. הסכום לא משתנה אף פעם.",
        },
        alt: {
          en: "Printed page headed Mr B. Franklin's, with numbered paragraphs about electrical fire in the top and bottom of a bottle.",
          he: "עמוד מודפס שכותרתו Mr B. Franklin's, ובו פסקאות ממוספרות על האש החשמלית בחלק העליון ובתחתית של בקבוק.",
        },
        term: "capacitor",
      }),
    ],
    formulas: [
      {
        tex: "q_1 + q_2 + \\cdots + q_n = \\text{constant}",
        text: {
          en: "Franklin's idea of 1747 in today's symbols. In a closed system the total charge stays the same; rubbing only moves it. If the person who rubs the tube is left with −1 nC, then +1 nC is somewhere else.",
          he: "הרעיון של פרנקלין מ־1747 בסימנים של היום. במערכת סגורה סך המטען לא משתנה; שפשוף רק מעביר אותו. אם אצל מי ששפשף את הצינור נשאר ⁦−1 nC⁩, הרי ש־⁦+1 nC⁩ נמצא במקום אחר.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      },
      {
        tex: "Q_{\\text{top}} + Q_{\\text{bottom}} = 0",
        text: {
          en: "A charged Leyden jar, or any capacitor, holds +Q on one side and −Q on the other. Its total charge is zero. What it stores is the separation of the charges, and the energy that took.",
          he: "בצנצנת ליידן טעונה, כמו בכל קבל, יש ⁦+Q⁩ בצד אחד ו־⁦−Q⁩ בצד השני. המטען הכולל הוא אפס. מה שהיא אוגרת הוא ההפרדה בין המטענים, והאנרגיה שהושקעה בה.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      },
      {
        tex: "C = \\dfrac{\\kappa\\,\\varepsilon_0 A}{d}",
        text: {
          en: "The capacitance of a pane with area A of metal on each face and thickness d, a formula from after his time. With plates 20 cm square on glass 2 mm thick and κ = 5 it gives about 0.9 nF. These sizes are our example, not Franklin's.",
          he: "הקיבול של שמשה בעובי d שעל כל אחד מצידיה מתכת בשטח A, נוסחה מאוחרת לימיו. ללוחות של ⁦20 × 20 cm⁩ על זכוכית בעובי ⁦2 mm⁩, עם ⁦κ = 5⁩, מתקבל בערך ⁦0.9 nF⁩. המידות הן דוגמה שלנו, לא של פרנקלין.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      },
      {
        tex: "\\dfrac{\\sigma_1}{\\sigma_2} = \\dfrac{R_2}{R_1}",
        text: {
          en: "Why points work. Two conducting spheres joined by a long wire share one potential, and the smaller one carries the denser charge. A tip with a radius of 0.1 mm, joined in this way to a ball of radius 5 cm, has 500 times the ball's surface charge density, and 500 times the field.",
          he: "למה חודים פועלים. שני כדורים מוליכים שתיל ארוך מחבר ביניהם נמצאים באותו פוטנציאל, ועל הקטן המטען צפוף יותר. לחוד ברדיוס ⁦0.1 mm⁩, שמחובר כך לכדור ברדיוס ⁦5 cm⁩, יש צפיפות מטען משטחית גדולה פי 500 מזו של הכדור, ושדה חזק פי 500.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
      },
    ],
    table: {
      title: { en: "Franklin's count of a bottle being charged", he: "החשבון של פרנקלין לבקבוק שנטען" },
      intro: {
        en: "From his letter of 28 July 1747. Units of \"electrical fire\" in the two parts of the bottle after a number of strokes of the glass tube. The last column is our sum.",
        he: "מתוך מכתבו מ־28 ביולי 1747. יחידות של ״אש חשמלית״ בשני חלקי הבקבוק אחרי מספר שפשופים של צינור הזכוכית. העמודה האחרונה היא הסכום שחישבנו.",
      },
      header: [
        { en: "Strokes", he: "שפשופים" },
        { en: "Wire and top", he: "התיל והחלק העליון" },
        { en: "Bottom", he: "התחתית" },
        { en: "Total", he: "סך הכול" },
      ],
      rows: [
        ["0", "20", "20", "40"],
        ["1", "21", "19", "40"],
        ["2", "22", "18", "40"],
        ["20", "40", "0", "40"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/experimentsobser00fran",
        label: { en: "Experiments and Observations on Electricity (London, 1751), a scanned copy", he: "Experiments and Observations on Electricity (לונדון, 1751), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.gutenberg.org/ebooks/48136",
        label: { en: "The electrical letters, in the Complete Works of 1806, volume 1", he: "המכתבים על החשמל, בכרך הראשון של כתביו, 1806" },
        publisher: "Project Gutenberg",
      },
      {
        url: "https://www.archives.gov/legislative/features/franklin",
        label: { en: "Franklin's antislavery petition of 1790, with its history", he: "העצומה של פרנקלין נגד העבדות מ־1790, והרקע שלה" },
        publisher: "U.S. National Archives",
      },
      {
        url: "https://benjaminfranklinhouse.org/education/benjamin-franklin-and-slavery/",
        label: { en: "Benjamin Franklin and slavery", he: "בנג׳מין פרנקלין והעבדות" },
        publisher: "Benjamin Franklin House, London",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/franklin-benjamin",
        label: { en: "Franklin's science, by I. Bernard Cohen, from the Dictionary of Scientific Biography", he: "המדע של פרנקלין, מאת א׳ ברנרד כהן, מתוך המילון לביוגרפיה מדעית" },
        publisher: "Encyclopedia.com",
      },
    ],
    terms: ["electric-charge", "leyden-jar", "lightning-rod", "capacitor", "charge-density", "dielectric-breakdown", "electrical-conductor", "faraday-cage", "elementary-charge"],
  },
  "alessandro-volta": {
    figures: [
      figure("alessandro-volta/letter-to-banks-1800.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The letter that announced the pile", he: "המכתב שהכריז על העמודה" },
        caption: {
          en: "The first page of Volta's letter to Joseph Banks, 20 March 1800. It is written in French and headed \"à Côme en Milanois\", at Como in the region of Milan. He sent the first part on that day and the rest on 1 April.",
          he: "העמוד הראשון במכתבו של וולטה לג׳וזף בנקס, 20 במרץ 1800. הוא כתוב צרפתית, ובראשו ״à Côme en Milanois״, בקומו שבאזור מילאנו. את החלק הראשון שלח באותו יום, ואת השאר ב־1 באפריל.",
        },
        alt: {
          en: "A page densely filled with small sloping handwriting, with a place and date in the top corner.",
          he: "דף מלא בצפיפות בכתב יד קטן ונטוי, ובפינה העליונה מקום ותאריך.",
        },
      }),
      figure("alessandro-volta/pile-1800.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The pile and the crown of cups", he: "העמודה וכתר הכוסות" },
        caption: {
          en: "The plate printed with Volta's letter in 1800. In Figure 1 metal arcs join cups of salt water, with A for silver and Z for zinc. In Figure 2 rods hold a single pile. In Figures 3 and 4 several columns are joined into one, and strips dip into basins where the hands are placed.",
          he: "הלוח שנדפס עם המכתב של וולטה ב־1800. באיור 1 קשתות מתכת מחברות כוסות של מי מלח, A לכסף ו־Z לאבץ. באיור 2 מוטות מחזיקים עמודה יחידה. באיורים 3 ו־4 כמה עמודות מחוברות לאחת, ורצועות טובלות בקערות שמכניסים אליהן את הידיים.",
        },
        alt: {
          en: "Engraved plate with a row of cups linked by arcs at the top, and below it one, two and four stacks of discs with strips leading into basins.",
          he: "לוח חרוט ובו שורת כוסות שקשתות מחברות ביניהן, ומתחתיה ערימה אחת, שתיים וארבע ערימות של דיסקות, עם רצועות שיורדות לקערות.",
        },
        term: "volt",
      }),
    ],
    formulas: [
      {
        tex: "V = n\\,V_1",
        text: {
          en: "Pairs in a pile add up. Volta put the tension of one zinc–silver pair at a value equal to about 0.7 V, so n = 20 pairs give about 14 V. The sum holds when little current is drawn.",
          he: "הזוגות בעמודה מצטברים. וולטה אמד את המתח של זוג אבץ וכסף בערך ששווה בקירוב ל־⁦0.7 V⁩, ולכן ⁦n = 20⁩ זוגות נותנים בערך ⁦14 V⁩. הסכום נכון כשמושכים מעט זרם.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
      },
      {
        tex: "Q = C\\,V",
        text: {
          en: "Volta's rule of 1784: the charge on a conductor is its capacity times its tension. He wrote T for the tension; the unit of V now carries his name.",
          he: "הכלל של וולטה מ־1784: המטען על מוליך שווה לקיבול שלו כפול המתח. הוא סימן את המתח ב־T; היחידה של V נקראת היום על שמו.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      },
      {
        tex: "V = \\dfrac{Q\\,d}{\\varepsilon_0 A}",
        text: {
          en: "Why lifting a plate makes a weak charge visible. The charge Q stays, the gap d grows, and the voltage grows with it: a gap ten times wider gives ten times the voltage. This holds while the gap is small compared with the plate.",
          he: "למה הרמת לוח מגלה מטען חלש. המטען Q נשאר, המרווח d גדל, והמתח גדל איתו: מרווח גדול פי עשרה נותן מתח גדול פי עשרה. זה נכון כל עוד המרווח קטן ביחס ללוח.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      },
      {
        tex: "F = \\dfrac{\\varepsilon_0 A V^2}{2\\,d^2}",
        text: {
          en: "The pull between two parallel plates of area A. Volta found by weighing that the force goes as the square of the tension divided by the distance. The constants in front came later.",
          he: "המשיכה בין שני לוחות מקבילים בשטח A. וולטה מצא בשקילה שהכוח גדל כמו הריבוע של המתח חלקי המרחק. הקבועים שלפני הביטוי באו מאוחר יותר.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      },
    ],
    table: {
      title: { en: "What a pile could do, 1800", he: "מה יכלה עמודה לעשות, 1800" },
      intro: {
        en: "The effects are the ones Volta reports in his letter to Banks for pairs of silver and zinc. The voltages are our calculation, at 0.7 V for each pair.",
        he: "את ההשפעות מתאר וולטה במכתבו לבנקס, לזוגות של כסף ואבץ. המתחים הם חישוב שלנו, לפי ⁦0.7 V⁩ לכל זוג.",
      },
      header: [
        { en: "Pairs", he: "זוגות" },
        { en: "Calculated voltage", he: "מתח מחושב" },
        { en: "What Volta felt", he: "מה וולטה הרגיש" },
      ],
      rows: [
        ["3–4", "2–3 V", { en: "The first faint prick, with a finger in salt water", he: "הדקירה הקלה הראשונה, כשאצבע טבולה במי מלח" }],
        ["20", "14 V", { en: "Pain through the finger; with the whole hand in water, a shock as far as the elbow", he: "כאב בכל האצבע; כשכל היד במים, מכה שמגיעה עד המרפק" }],
        ["40–50", "28–35 V", { en: "Shocks in both arms, also through a chain of several people holding hands", he: "מכות בשתי הזרועות, גם דרך שרשרת של כמה אנשים שאוחזים ידיים" }],
      ],
    },
    links: [
      {
        url: "https://zenodo.org/record/1432304",
        label: { en: "The letter to Banks as printed in 1800, in French", he: "המכתב לבנקס כפי שנדפס ב־1800, בצרפתית" },
        publisher: "Philosophical Transactions, via Zenodo",
      },
      {
        url: "https://zenodo.org/record/2395798",
        label: { en: "The same letter in English, Philosophical Magazine, 1800", he: "אותו מכתב באנגלית, Philosophical Magazine, 1800" },
        publisher: "Philosophical Magazine, via Zenodo",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/volta-alessandro-giuseppe-antonio-anastasio",
        label: { en: "Volta, by J. L. Heilbron, from the Dictionary of Scientific Biography", he: "וולטה, מאת ג׳ ל׳ היילברון, מתוך המילון לביוגרפיה מדעית" },
        publisher: "Encyclopedia.com",
      },
    ],
    terms: ["volt", "electric-potential-term", "capacitance-term", "capacitor", "induced-charge", "leyden-jar", "electrical-conductor"],
  },
  "pieter-van-musschenbroek": {
    figures: [
      figure("pieter-van-musschenbroek/testing-machine-1729.avif", {
        beside: "biography",
        at: 2,
        title: { en: "A machine for breaking rods, 1729", he: "מכונה לשבירת מוטות, 1729" },
        caption: {
          en: "Musschenbroek's machine for pulling a sample until it breaks. The sample is held in the tall frame. The weight C slides along the arm of a steelyard, and its place on the scale gives the pull. Around it are drawings of beams and rods for the calculations.",
          he: "המכונה של מוסנברוק למתיחת דגימה עד שהיא נקרעת. הדגימה אחוזה במסגרת הגבוהה. המשקולת C מחליקה לאורך הזרוע של מאזני מוט, ומקומה על הסולם נותן את כוח המתיחה. סביב המכונה ציורים של קורות ומוטות לצורך החישובים.",
        },
        alt: {
          en: "Engraving of a wooden frame with a long graduated arm carrying a hanging weight, and small drawings of beams above it.",
          he: "תחריט של מסגרת עץ עם זרוע ארוכה ומשונתת שמשקולת תלויה עליה, ומעליה ציורים קטנים של קורות.",
        },
      }),
      figure("pieter-van-musschenbroek/leiden-experiment-1746.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The Leiden experiment, as Nollet drew it", he: "ניסוי ליידן, כפי שנולה צייר אותו" },
        caption: {
          en: "Nollet's plate of the experiment, printed by the Paris Academy. In Figure 1 an assistant rubs a glass globe turned by a wheel, and the bar AB, hung on lines, takes the charge. The man holds flask D with one hand, F, and brings the other, E, to the bar. That closes the circuit through his body.",
          he: "הלוח של נולה על הניסוי, בדפוס האקדמיה של פריז. באיור 1 עוזר משפשף כדור זכוכית שגלגל מסובב אותו, והמוט AB, שתלוי על חוטים, מקבל את המטען. האיש אוחז בבקבוק D ביד אחת, F, ומקרב את ידו השנייה, E, אל המוט. כך נסגר המעגל דרך גופו.",
        },
        alt: {
          en: "Engraving of a man holding a flask under a hanging bar while another man presses his hands to a spinning glass globe.",
          he: "תחריט של אדם שמחזיק בקבוק מתחת למוט תלוי, ולידו אדם אחר שמצמיד את ידיו לכדור זכוכית מסתובב.",
        },
        term: "leyden-jar",
      }),
      figure("pieter-van-musschenbroek/institutiones-preface-1748.avif", {
        beside: "biography",
        at: 6,
        title: { en: "A printed thank-you to Cunaeus", he: "תודה לקונאוס בדפוס" },
        caption: {
          en: "The preface of Institutiones physicae, 1748. Musschenbroek writes that he corrected the chapter on electricity above all, helped by the advice and work of \"Andreae Cunaei\", who liked to try fine experiments and to repeat them with him.",
          he: "ההקדמה של Institutiones physicae, 1748. מוסנברוק כותב שתיקן בראש ובראשונה את הפרק על החשמל, בעזרת עצתו ועבודתו של ״Andreae Cunaei״, שאהב לנסות ניסויים יפים ולחזור עליהם איתו.",
        },
        alt: {
          en: "Printed Latin page headed Praefatio, with a large ornamental initial and the name Andreae Cunaei in capitals.",
          he: "עמוד לטיני מודפס שכותרתו Praefatio, עם אות פתיחה גדולה ומעוטרת והשם Andreae Cunaei באותיות גדולות.",
        },
      }),
    ],
    formulas: [
      {
        tex: "C = \\dfrac{\\kappa\\,\\varepsilon_0 A}{d}",
        text: {
          en: "The capacitance of a jar, a formula from after his time: A is the area that the water and the hand cover on the two sides of the glass, d its thickness. Our example, with 200 cm² of glass 2 mm thick and κ = 5, gives about 0.44 nF. Thinner glass stores more at the same voltage.",
          he: "הקיבול של צנצנת, נוסחה מאוחרת לימיו: A הוא השטח שהמים והיד מכסים משני צידי הזכוכית, ו־d העובי שלה. בדוגמה שלנו, עם ⁦200 cm²⁩ של זכוכית בעובי ⁦2 mm⁩ ו־⁦κ = 5⁩, מתקבל בערך ⁦0.44 nF⁩. זכוכית דקה יותר אוגרת יותר באותו מתח.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      },
      {
        tex: "U = \\tfrac12\\,C\\,V^2",
        text: {
          en: "The energy behind the shock, also in today's terms. If that jar were charged to 20 kV it would release about 0.09 J in a tiny fraction of a second. The voltage is our assumption; no one in 1746 could measure it.",
          he: "האנרגיה שמאחורי המכה, גם היא במונחים של היום. לו הייתה הצנצנת הזאת נטענת ל־⁦20 kV⁩, היא הייתה משחררת בערך ⁦0.09 J⁩ בשבריר שנייה. המתח הוא הנחה שלנו; ב־1746 לא היה מי שידע למדוד אותו.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      },
      {
        tex: "F_{\\text{max}} \\propto \\dfrac{b\\,h^2}{L^2}",
        text: {
          en: "His rule for the greatest load on an upright wooden strut of length L, where h is the thickness of the side that bends and b the other side. Twice the length leaves a quarter of the strength. The modern theory of slender struts agrees about L and b, but has h³ in place of h².",
          he: "הכלל שלו לעומס הגדול ביותר על עמוד עץ זקוף באורך L, כאשר h הוא עובי הצד שמתכופף ו־b הצד האחר. אורך כפול משאיר רבע מהחוזק. התורה המודרנית של עמודים דקים מסכימה לגבי L ו־b, אבל יש בה ⁦h³⁩ במקום ⁦h²⁩.",
        },
      },
    ],
    table: {
      title: { en: "How much an upright strut can carry", he: "כמה יכול עמוד זקוף לשאת" },
      intro: {
        en: "From Essai de physique, sections 683 to 685, in inches and feet of the Rhineland and in pounds. The first three rows are his tests. The last two are what he calculated for a house beam, using the rule above.",
        he: "מתוך Essai de physique, סעיפים 683 עד 685, באינצ׳ים וברגליים של חבל הריין ובליברות. שלוש השורות הראשונות הן ניסויים שלו. שתי האחרונות הן מה שחישב לקורה של בית, לפי הכלל שלמעלה.",
      },
      header: [
        { en: "Wood", he: "עץ" },
        { en: "Length", he: "אורך" },
        { en: "Thickness", he: "עובי" },
        { en: "Load", he: "עומס" },
      ],
      rows: [
        [{ en: "Oak, tested", he: "אלון, נבדק" }, { en: "18 inches", he: "18 אינץ׳" }, { en: "0.23 inch", he: "0.23 אינץ׳" }, { en: "23 pounds, held", he: "23 ליברות, החזיק" }],
        [{ en: "Oak, tested", he: "אלון, נבדק" }, { en: "12 inches", he: "12 אינץ׳" }, { en: "0.35 inch", he: "0.35 אינץ׳" }, { en: "185 pounds, broke", he: "185 ליברות, נשבר" }],
        [{ en: "Fir, tested", he: "אשוח, נבדק" }, { en: "12 inches", he: "12 אינץ׳" }, { en: "0.25 × 0.42 inch", he: "0.25 × 0.42 אינץ׳" }, { en: "79 pounds, broke", he: "79 ליברות, נשבר" }],
        [{ en: "Oak, calculated", he: "אלון, חושב" }, { en: "30 feet", he: "30 רגל" }, { en: "12 inches", he: "12 אינץ׳" }, { en: "8,284 pounds", he: "8,284 ליברות" }],
        [{ en: "Oak, calculated", he: "אלון, חושב" }, { en: "15 feet", he: "15 רגל" }, { en: "12 inches", he: "12 אינץ׳" }, { en: "33,136 pounds", he: "33,136 ליברות" }],
      ],
    },
    links: [
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/musschenbroek-petrus-van",
        label: { en: "Musschenbroek, by D. J. Struik, from the Dictionary of Scientific Biography", he: "מוסנברוק, מאת ד׳ י׳ סטרויק, מתוך המילון לביוגרפיה מדעית" },
        publisher: "Encyclopedia.com",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/kleist-ewald-georg-von",
        label: { en: "Von Kleist and the earlier jar, by J. L. Heilbron", he: "פון קלייסט והצנצנת המוקדמת יותר, מאת ג׳ ל׳ היילברון" },
        publisher: "Encyclopedia.com",
      },
      {
        url: "https://archive.org/details/b30416012_0001",
        label: { en: "Essai de physique, volume 1, a scanned copy; the struts are on pages 356–358", he: "Essai de physique, כרך ראשון, עותק סרוק; העמודים הזקופים בעמודים 356–358" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.lindahall.org/about/news/scientist-of-the-day/pieter-van-musschenbroek/",
        label: { en: "Pieter van Musschenbroek, scientist of the day", he: "פיטר ואן מוסנברוק, מדען היום" },
        publisher: "Linda Hall Library",
      },
    ],
    terms: ["leyden-jar", "capacitor", "capacitance-term", "dielectric-term", "electrical-conductor", "field-energy-density", "capacitor-charging"],
  },
  "henri-poincare": {
    figures: [
      figure("henri-poincare/methodes-nouvelles-389.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The figure he would not draw", he: "הציור שהוא לא ניסה לשרטט" },
        caption: {
          en: "Page 389 of the Méthodes nouvelles, volume III, 1899. In section 397 Poincaré asks the reader to picture two curves that cross infinitely often. He calls the result a sort of lattice with infinitely fine meshes and says he will not even try to draw it. Nothing, he adds, gives a better idea of how complicated the three-body problem is.",
          he: "עמוד 389 בכרך השלישי של ״השיטות החדשות״, 1899. בסעיף 397 פואנקרה מבקש מהקורא לדמיין שתי עקומות שחותכות זו את זו אינסוף פעמים. הוא קורא לתוצאה מעין סבכה שעיניה צפופות עד אינסוף, ואומר שאפילו לא ינסה לשרטט אותה. שום דבר, הוא מוסיף, לא ממחיש טוב יותר עד כמה בעיית שלושת הגופים מסובכת.",
        },
        alt: {
          en: "A printed page in French with a small table of symbols near the top and paragraphs of text below, numbered 397.",
          he: "עמוד מודפס בצרפתית, ובו טבלה קטנה של סימנים בחלק העליון ומתחתיה פסקאות טקסט שמספרן 397.",
        },
        term: "chaos",
      }),
      figure("henri-poincare/comptes-rendus-1905.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Where the Lorentz transformation got its name", he: "כאן קיבלה טרנספורמציית לורנץ את שמה" },
        caption: {
          en: "The second page of the note of 5 June 1905. Equation (1) is the transformation, \"which I will call by the name of Lorentz\". Poincaré measures speeds in units of the speed of light, writes ε for the speed and k for the factor now called γ. Further down he says that the transformations and the rotations must form a group, and that l must then equal 1.",
          he: "העמוד השני של הרשימה מ־5 ביוני 1905. משוואה (1) היא הטרנספורמציה, שאותה הוא מודיע שיקרא על שם לורנץ. פואנקרה מודד מהירויות ביחידות של מהירות האור, מסמן ב־ε את המהירות וב־k את הגורם שנקרא היום γ. בהמשך הוא אומר שהטרנספורמציות יחד עם הסיבובים חייבות ליצור חבורה, ולכן l חייב להיות שווה ל־1.",
        },
        alt: {
          en: "A printed page headed \"Séance du 5 juin 1905\", with French text and two numbered rows of equations.",
          he: "עמוד מודפס שכותרתו ״Séance du 5 juin 1905״, ובו טקסט בצרפתית ושתי שורות ממוספרות של משוואות.",
        },
        term: "lorentz-transformation",
      }),
      figure("henri-poincare/palermo-1906-p168.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "A rotation in four dimensions", he: "סיבוב בארבעה ממדים" },
        caption: {
          en: "Page 168 of the long paper, published in January 1906. In the middle stands the expression that the transformations leave unchanged. Below it Poincaré takes x, y, z and t√−1 as the coordinates of a point in a space of four dimensions, and notes that the Lorentz transformation is only a rotation of that space.",
          he: "עמוד 168 של המאמר הארוך, שהתפרסם בינואר 1906. באמצע נמצא הביטוי שהטרנספורמציות אינן משנות. מתחתיו פואנקרה לוקח את x, y, z ו־⁦t√−1⁩ כקואורדינטות של נקודה במרחב של ארבעה ממדים, ומעיר שטרנספורמציית לורנץ היא רק סיבוב של המרחב הזה.",
        },
        alt: {
          en: "A printed page headed \"H. Poincaré\", number 168, with several groups of equations and French text between them.",
          he: "עמוד מודפס שכותרתו ״H. Poincaré״ ומספרו 168, ובו כמה קבוצות של משוואות וביניהן טקסט בצרפתית.",
        },
        term: "invariant-interval",
      }),
    ],
    formulas: [
      {
        tex: "t' = t - \\frac{vx}{c^2}",
        text: {
          en: "Lorentz's local time, as Poincaré explained it in 1900. Two clocks move together at speed v and are set by light signals, on the assumption that light needs the same time both ways. A clock at distance x along the motion is then set behind by vx/c². For clocks 300 km apart that move with the Earth, at about 30 km/s, this is a tenth of a microsecond.",
          he: "הזמן המקומי של לורנץ, כפי שהסביר אותו פואנקרה ב־1900. שני שעונים נעים יחד במהירות v, ומכוונים אותם באותות אור בהנחה שהאור צריך אותו זמן הלוך וחזור. שעון במרחק x לאורך כיוון התנועה יכוון אז בפיגור של ⁦vx/c²⁩. לשעונים במרחק ⁦300 km⁩ זה מזה, שנעים עם כדור הארץ במהירות של כ־⁦30 km/s⁩, זו עשירית המיקרו־שנייה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
      },
      {
        tex: "x' = \\gamma\\,(x - vt), \\qquad t' = \\gamma\\left(t - \\frac{vx}{c^2}\\right)",
        text: {
          en: "The Lorentz transformation in today's notation, with γ = 1/√(1 − v²/c²). In the note of 1905 Poincaré showed that these changes of coordinates and the rotations together form a group: doing one and then another gives a third of the same kind. That is the condition for the principle of relativity to hold for every pair of observers.",
          he: "טרנספורמציית לורנץ בסימון של היום, כאשר ⁦γ = 1/√(1 − v²/c²)⁩. ברשימה מ־1905 הראה פואנקרה שהחלפות הקואורדינטות האלה יוצרות חבורה יחד עם הסיבובים: אם מבצעים אחת ואחריה עוד אחת, מקבלים שלישית מאותו סוג. זה התנאי לכך שעקרון היחסות יתקיים בין כל שני צופים.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      },
      {
        tex: "u' = \\frac{u - v}{1 - \\dfrac{uv}{c^2}}",
        text: {
          en: "The rule for speeds along one line, which is in the long paper of 1906 and also in Einstein's of 1905. An object with speed u has speed u′ for an observer who moves at v. If u is the speed of light, u′ is the speed of light too, whatever v is.",
          he: "הכלל למהירויות לאורך קו אחד, שמופיע במאמר הארוך מ־1906 וגם במאמר של איינשטיין מ־1905. לגוף שמהירותו u יש מהירות ⁦u′⁩ בעיני צופה שנע במהירות v. אם u היא מהירות האור, גם ⁦u′⁩ היא מהירות האור, לכל v.",
        },
        topic: { branchSlug: "relativity", topicSlug: "velocity-addition" },
      },
      {
        tex: "x^2 + y^2 + z^2 - c^2 t^2 = x'^2 + y'^2 + z'^2 - c^2 t'^2",
        text: {
          en: "The quantity that all observers agree on. Poincaré used it in 1906 to look for laws of gravity that keep the principle of relativity. Two years later it became the centre of Minkowski's spacetime.",
          he: "הגודל שכל הצופים מסכימים עליו. פואנקרה השתמש בו ב־1906 כדי לחפש חוקי כבידה שמקיימים את עקרון היחסות. שנתיים אחר כך הוא נעשה מרכז המרחב־זמן של מינקובסקי.",
        },
        topic: { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
      },
    ],
    table: {
      title: { en: "What he published on relativity, and when", he: "מה פרסם על יחסות, ומתי" },
      intro: {
        en: "Lorentz's paper with the transformations is dated 27 May 1904. Einstein's was received on 30 June 1905, 25 days after Poincaré's note, and published on 26 September.",
        he: "המאמר של לורנץ עם הטרנספורמציות נושא את התאריך 27 במאי 1904. המאמר של איינשטיין התקבל ב־30 ביוני 1905, 25 ימים אחרי הרשימה של פואנקרה, והתפרסם ב־26 בספטמבר.",
      },
      header: [
        { en: "Date", he: "תאריך" },
        { en: "Work", he: "העבודה" },
        { en: "What is new in it", he: "מה חדש בה" },
      ],
      rows: [
        ["1898", { en: "The Measure of Time", he: "מדידת הזמן" }, { en: "Simultaneity at a distance is fixed by a rule; the rule assumes that light has the same speed in all directions", he: "בו־זמניות במרחק נקבעת לפי כלל; הכלל מניח שמהירות האור שווה בכל הכיוונים" }],
        ["1900", { en: "Lorentz's Theory and the Principle of Reaction", he: "התורה של לורנץ ועקרון התגובה" }, { en: "Moving clocks set by light signals show local time, to first order in v/c", he: "שעונים נעים שמכוונים באותות אור מראים זמן מקומי, בסדר ראשון של ⁦v/c⁩" }],
        [{ en: "24 September 1904", he: "24 בספטמבר 1904" }, { en: "Lecture in St. Louis", he: "הרצאה בסנט לואיס" }, { en: "The principle of relativity as a general principle of physics", he: "עקרון היחסות כעיקרון כללי של הפיזיקה" }],
        [{ en: "5 June 1905", he: "5 ביוני 1905" }, { en: "Note in the Comptes rendus", he: "רשימה ב־Comptes rendus" }, { en: "The name Lorentz transformation, and the group", he: "השם טרנספורמציית לורנץ, והחבורה" }],
        [{ en: "January 1906 (sent July 1905)", he: "ינואר 1906 (נשלח ביולי 1905)" }, { en: "Long paper in the Palermo Rendiconti", he: "המאמר הארוך ב־Rendiconti של פלרמו" }, { en: "Velocity addition, the invariant, four dimensions, a law of gravity", he: "חיבור מהירויות, האינווריאנט, ארבעה ממדים, חוק כבידה" }],
      ],
    },
    links: [
      {
        url: "https://en.wikisource.org/wiki/Translation:On_the_Dynamics_of_the_Electron_(June)",
        label: { en: "The note of 5 June 1905, in English", he: "הרשימה מ־5 ביוני 1905, באנגלית" },
        publisher: "Wikisource",
      },
      {
        url: "https://en.wikisource.org/wiki/Translation:On_the_Dynamics_of_the_Electron_(July)",
        label: { en: "The long paper of 1906, in English", he: "המאמר הארוך מ־1906, באנגלית" },
        publisher: "Wikisource",
      },
      {
        url: "https://archive.org/details/lesmthodesnouv003poin",
        label: { en: "Les méthodes nouvelles de la mécanique céleste, volume III, a scanned copy", he: "״השיטות החדשות של מכניקת השמיים״, כרך שלישי, עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://plato.stanford.edu/entries/poincare/",
        label: { en: "Henri Poincaré, on his philosophy of science", he: "אנרי פואנקרה, על הפילוסופיה של המדע שלו" },
        publisher: "Stanford Encyclopedia of Philosophy",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Poincare/",
        label: { en: "A biography of Poincaré", he: "ביוגרפיה של פואנקרה" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://arxiv.org/abs/1710.00706",
        label: { en: "Poincaré, the dynamics of the electron, and relativity, by Thibault Damour", he: "פואנקרה, הדינמיקה של האלקטרון ותורת היחסות, מאת טיבו דאמור" },
        publisher: "arXiv",
      },
    ],
    terms: ["lorentz-transformation", "chaos", "poincare-recurrence", "phase-portrait", "simultaneity-relative", "invariant-interval", "velocity-addition-relativistic", "spacetime"],
  },
  "george-francis-fitzgerald": {
    figures: [
      figure("george-francis-fitzgerald/letter-to-science-1889.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The whole letter, 1889", he: "המכתב כולו, 1889" },
        caption: {
          en: "The letter in Science of 17 May 1889, page 390. This single paragraph is all that FitzGerald published on the contraction. It says that lengths change by an amount that depends on the square of the speed compared with that of light. At the end it asks for tests with a delicate electrometer near the equator, to look for changes by day and by season.",
          he: "המכתב ב־Science מ־17 במאי 1889, עמוד 390. הפסקה היחידה הזאת היא כל מה שפיצג׳רלד פרסם על ההתכווצות. נאמר בה שהאורך משתנה בשיעור שתלוי בריבוע היחס בין המהירות למהירות האור. בסוף הוא מבקש בדיקות באלקטרומטר עדין ליד קו המשווה, כדי לחפש שינויים לפי שעות היום ועונות השנה.",
        },
        alt: {
          en: "Part of a printed column headed \"Letters to the Editor\", with one paragraph titled \"The Ether and the Earth's Atmosphere\" and signed Geo. Fras. Fitz Gerald.",
          he: "קטע מטור מודפס שכותרתו ״Letters to the Editor״, ובו פסקה אחת בשם ״The Ether and the Earth's Atmosphere״ וחתימה Geo. Fras. Fitz Gerald.",
        },
        term: "length-contraction",
      }),
      figure("george-francis-fitzgerald/glider-1895.avif", {
        beside: "biography",
        at: 6,
        title: { en: "FitzGerald in his glider, 1895", he: "פיצג׳רלד בדאון שלו, 1895" },
        caption: {
          en: "FitzGerald tries his glider in College Park, Dublin, in 1895. It was built by Otto Lilienthal, who steered such gliders by shifting his body below the wings. The trials earned the professor the nickname \"Flightless FitzGerald\".",
          he: "פיצג׳רלד מנסה את הדאון שלו בקולג׳ פארק בדבלין, 1895. את הדאון בנה אוטו ליליינטל, שהיה מנווט דאונים כאלה בהזזת גופו מתחת לכנפיים. הניסיונות זיכו את הפרופסור בכינוי ״פיצג׳רלד שאינו עף״.",
        },
        alt: {
          en: "An old photograph of a park: a man stands inside a wide glider with ribbed cloth wings just above the grass, and another man runs beside it.",
          he: "תצלום ישן של פארק: אדם עומד בתוך דאון רחב שכנפיו עשויות בד וצלעות, ממש מעל הדשא, ואדם אחר רץ לצידו.",
        },
      }),
    ],
    formulas: [
      {
        tex: "L = L_0\\sqrt{1 - \\frac{v^2}{c^2}}",
        text: {
          en: "The contraction as it is written today. L₀ is the length of a body at rest and L its length along the motion when it moves at speed v. The letter of 1889 gives no formula, only the statement that the change depends on v²/c². In relativity L is what an observer measures as the body goes by; in the body's own frame nothing has changed.",
          he: "ההתכווצות כפי שכותבים אותה היום. L₀ הוא אורכו של גוף במנוחה, ו־L אורכו לאורך כיוון התנועה כשהוא נע במהירות v. במכתב מ־1889 אין נוסחה, רק האמירה שהשינוי תלוי ב־⁦v²/c²⁩. בתורת היחסות L הוא מה שצופה מודד כשהגוף חולף על פניו; במערכת הייחוס של הגוף עצמו לא השתנה דבר.",
        },
        topic: { branchSlug: "relativity", topicSlug: "length-contraction" },
      },
      {
        tex: "\\frac{L_0 - L}{L_0} \\approx \\frac{v^2}{2c^2} \\approx 5\\times10^{-9}",
        text: {
          en: "How small the effect is. The Earth moves round the Sun at about 30 km/s, so v/c is close to 1/10,000, and a body carried along is shorter by five parts in a thousand million. For the whole diameter of the Earth that is about 6 cm. It is just enough to cancel the fringe shift that Michelson and Morley expected.",
          he: "עד כמה ההשפעה קטנה. כדור הארץ מקיף את השמש במהירות של כ־⁦30 km/s⁩, ולכן ⁦v/c⁩ קרוב ל־⁦1/10,000⁩, וגוף שנישא איתו קצר יותר בחמישה חלקים למיליארד. בקוטר כולו של כדור הארץ אלה כ־⁦6 cm⁩. זה בדיוק מה שדרוש כדי לבטל את הסטת הפסים שמייקלסון ומורלי ציפו לה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "michelson-morley" },
      },
      {
        tex: "P = \\frac{\\mu_0\\,(\\pi a^2 I_0)^2\\,\\omega^4}{12\\pi c^3}",
        text: {
          en: "The power lost as waves by a small circular current of radius a, in today's units. The current swings between +I₀ and −I₀ with angular frequency ω. FitzGerald worked out this case in 1883. Because of the fourth power, a slow alternating current radiates almost nothing, and a current that oscillates twice as fast radiates 16 times as much.",
          he: "ההספק שזרם מעגלי קטן ברדיוס a מאבד בצורת גלים, ביחידות של היום. הזרם מתנודד בין ⁦+I₀⁩ ל־⁦−I₀⁩ בתדירות זוויתית ω. פיצג׳רלד חישב את המקרה הזה ב־1883. בגלל החזקה הרביעית, זרם חילופין איטי כמעט אינו קורן, וזרם שמתנודד מהר פי שניים קורן פי 16.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "antennas-and-radio" },
      },
    ],
    table: {
      title: { en: "How the letter was lost and found", he: "איך המכתב נעלם ונמצא" },
      intro: {
        en: "FitzGerald died without knowing that it had been printed.",
        he: "פיצג׳רלד מת בלי לדעת שהמכתב הודפס.",
      },
      header: [
        { en: "Date", he: "תאריך" },
        { en: "What happened", he: "מה קרה" },
      ],
      rows: [
        [{ en: "17 May 1889", he: "17 במאי 1889" }, { en: "Science prints the letter", he: "Science מדפיס את המכתב" }],
        [{ en: "1892", he: "1892" }, { en: "Lorentz publishes the same hypothesis on his own; Lodge mentions FitzGerald's idea", he: "לורנץ מפרסם באופן עצמאי את אותה השערה; לודג׳ מזכיר את הרעיון של פיצג׳רלד" }],
        [{ en: "November 1894", he: "נובמבר 1894" }, { en: "Lorentz asks for a reference; FitzGerald does not know if the letter was printed", he: "לורנץ מבקש מקור; פיצג׳רלד אינו יודע אם המכתב הודפס" }],
        [{ en: "1902", he: "1902" }, { en: "The collected papers appear without it", he: "כתביו המקובצים יוצאים בלעדיו" }],
        [{ en: "1916", he: "1916" }, { en: "The Royal Society's Catalogue of Scientific Papers lists it", he: "הקטלוג של מאמרים מדעיים של החברה המלכותית רושם אותו" }],
        [{ en: "1966–1967", he: "1966–1967" }, { en: "Bork writes about it, and Brush reprints it in the journal Isis", he: "בורק כותב עליו, וברש מדפיס אותו מחדש בכתב העת Isis" }],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/jstor-1764802",
        label: { en: "The Ether and the Earth's Atmosphere (1889), the printed page", he: "האתר והאטמוספרה של כדור הארץ (1889), העמוד המודפס" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/scientificwriti00fitzgoog",
        label: { en: "The Scientific Writings of the Late George Francis FitzGerald (1902), a scanned copy", he: "כתביו המדעיים של פיצג׳רלד (1902), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/FitzGerald/",
        label: { en: "A biography of FitzGerald", he: "ביוגרפיה של פיצג׳רלד" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://www.lindahall.org/about/news/scientist-of-the-day/george-francis-fitzgerald/",
        label: { en: "Scientist of the Day: George Francis FitzGerald", he: "מדען היום: ג׳ורג׳ פרנסיס פיצג׳רלד" },
        publisher: "Linda Hall Library",
      },
    ],
    terms: ["length-contraction", "michelson-morley-experiment", "aether-luminiferous", "maxwell-equations-term", "em-wave-equation-term", "hertzian-dipole"],
  },
  "ernst-mach": {
    figures: [
      figure("ernst-mach/view-from-one-eye.avif", {
        beside: "biography",
        at: 1,
        title: { en: "What one eye sees", he: "מה שרואה עין אחת" },
        caption: {
          en: "The view from Mach's own eye, drawn for The Analysis of Sensations. He lies on a couch with the other eye closed. The picture is framed by his eyebrow, nose and moustache, and his body has no head. With it he asked where the observer ends and the world begins.",
          he: "המראה מתוך עינו של מאך עצמו, איור לספר ״ניתוח התחושות״. הוא שוכב על ספה והעין השנייה עצומה. את התמונה ממסגרים הגבה, האף והשפם שלו, ולגוף אין ראש. בעזרתה שאל היכן נגמר הצופה והיכן מתחיל העולם.",
        },
        alt: {
          en: "A drawing of a room seen from a reclining position: legs stretched towards a window, a hand with a pencil, bookshelves, and around them the curve of an eye socket, a nose and a moustache.",
          he: "ציור של חדר כפי שהוא נראה בשכיבה: רגליים מתוחות לעבר חלון, יד עם עיפרון, מדפי ספרים, וסביבם קשת הגבה, אף ושפם.",
        },
      }),
      figure("ernst-mach/bullet-1888.avif", {
        beside: "biography",
        at: 3,
        title: { en: "A brass bullet and its shock waves, 1888", he: "קליע פליז וגלי ההלם שלו, 1888" },
        caption: {
          en: "Mach's photograph of a brass bullet flying faster than sound. A bow wave curves round its front, a second wave leaves its tail, and behind it the air is churned into small eddies. The two straight upright lines are wires of the apparatus, not waves. The original negative is only 5 mm across.",
          he: "תצלום של מאך: קליע פליז שטס מהר מהקול. גל חזית מתעקל סביב קדמת הקליע, גל שני יוצא מזנבו, ומאחוריו האוויר מתערבל למערבולות קטנות. שני הקווים הישרים הזקופים הם תילים של המתקן ולא גלים. קוטרו של התשליל המקורי הוא 5 מ״מ בלבד.",
        },
        alt: {
          en: "A round photograph: a small bright bullet with a curved line around its front and straight lines spreading from it at an angle, crossed by two upright lines.",
          he: "תצלום עגול: קליע קטן ובהיר, קו מעוקל סביב קדמתו וקווים ישרים שמתפשטים ממנו בזווית, ושני קווים זקופים חוצים את התמונה.",
        },
        term: "mach-number",
      }),
      figure("ernst-mach/blunt-projectile-1890.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "A blunt projectile at 940 m/s, 1890", he: "קליע קהה במהירות ⁦940 m/s⁩, 1890" },
        caption: {
          en: "An aluminium cylinder with two flat ends, photographed on 12 September 1890. Mach's label gives its speed as 940 metres per second, almost three times that of sound. In front of the flat face the wave stands a little ahead of the projectile and is thick and round; further out it straightens and leans back at a sharper angle.",
          he: "גליל אלומיניום ששני קצותיו שטוחים, צולם ב־12 בספטמבר 1890. לפי התווית של מאך, מהירותו 940 מטר בשנייה, כמעט פי שלושה ממהירות הקול. מול הפאה השטוחה הגל נמצא מעט לפני הקליע, והוא עבה ומעוגל; רחוק יותר הוא מתיישר ונוטה לאחור בזווית חדה יותר.",
        },
        alt: {
          en: "An oval photograph of a dark, square-ended projectile with a thick bright curved wave in front of it, thinner slanting lines beside it and a turbulent wake behind.",
          he: "תצלום סגלגל של קליע כהה בעל קצוות ישרים, גל בהיר עבה ומעוקל לפניו, קווים אלכסוניים דקים יותר לצידו ושובל סוער מאחוריו.",
        },
        term: "sonic-boom",
      }),
    ],
    formulas: [
      {
        tex: "\\sin\\alpha = \\frac{v_s}{v} = \\frac{1}{M}",
        text: {
          en: "The rule of the paper of 1887. A body moves at speed v, faster than the speed of sound v_s, and its wave makes the angle α with the line of flight. The faster the body, the narrower the cone. The ratio M = v/v_s was named the Mach number in 1929. If M is below 1 the rule gives no angle, and no such wave forms.",
          he: "הכלל מהמאמר של 1887. גוף נע במהירות v, גדולה ממהירות הקול ⁦v_s⁩, והגל שלו יוצר זווית α עם קו המעוף. ככל שהגוף מהיר יותר, החרוט צר יותר. היחס ⁦M = v/v_s⁩ קיבל ב־1929 את השם מספר מאך. אם M קטן מ־1, הכלל אינו נותן זווית, וגל כזה אינו נוצר.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
      },
      {
        tex: "\\frac{m_B}{m_A} = \\frac{a_A}{a_B}",
        text: {
          en: "Mach's definition of mass. Let two bodies act on each other and compare the sizes of their accelerations. If A gets three times the acceleration of B, then B has three times the mass of A. Nothing has to be said about a \"quantity of matter\", which Mach thought explained nothing.",
          he: "הגדרת המסה של מאך. נותנים לשני גופים לפעול זה על זה ומשווים את גודל התאוצות שלהם. אם התאוצה של A גדולה פי שלושה מזו של B, המסה של B גדולה פי שלושה מזו של A. אין צורך לדבר על ״כמות החומר״, שלדעת מאך אינה מסבירה דבר.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
      },
      {
        tex: "z(r) = \\frac{\\omega^2 r^2}{2g}",
        text: {
          en: "The shape of the water in Newton's bucket. At distance r from the axis the surface stands higher by z when the water turns with angular speed ω. The formula works, but it does not say what ω is measured against. Newton's answer was absolute space. Mach's was the Earth and the other celestial bodies.",
          he: "צורת המים בדלי של ניוטון. במרחק r מהציר פני המים גבוהים ב־z כשהמים מסתובבים במהירות זוויתית ω. הנוסחה עובדת, אבל היא אינה אומרת ביחס למה נמדדת ω. התשובה של ניוטון הייתה המרחב המוחלט. התשובה של מאך הייתה כדור הארץ ושאר גרמי השמיים.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
      },
    ],
    table: {
      title: { en: "Which shots make a shock wave", he: "אילו יריות יוצרות גל הלם" },
      intro: {
        en: "Speeds from the experiments of 1884 to 1890. The last two columns are worked out here from sin α = v_s/v, with 340 m/s for sound, the value Mach used.",
        he: "מהירויות מהניסויים של 1884 עד 1890. שתי העמודות האחרונות חושבו כאן לפי ⁦sin α = v_s/v⁩, עם ⁦340 m/s⁩ למהירות הקול, הערך שמאך השתמש בו.",
      },
      header: [
        { en: "Shot", he: "ירייה" },
        { en: "Speed, m/s", he: "מהירות, ⁦m/s⁩" },
        { en: "Mach number", he: "מספר מאך" },
        { en: "Angle α", he: "הזווית α" },
      ],
      rows: [
        [{ en: "Mach's pistol, 1884", he: "האקדח של מאך, 1884" }, "240", "0.71", { en: "no wave", he: "אין גל" }],
        [{ en: "Werndl infantry rifle, 1886", he: "רובה חי״ר ורנדל, 1886" }, "438", "1.29", "51°"],
        [{ en: "Guedes rifle, 1886", he: "רובה גדש, 1886" }, "522", "1.54", "41°"],
        [{ en: "Aluminium cylinder, 1890", he: "גליל אלומיניום, 1890" }, "940", "2.76", "21°"],
      ],
    },
    links: [
      {
        url: "https://plato.stanford.edu/entries/ernst-mach/",
        label: { en: "Ernst Mach, on his physics and philosophy", he: "ארנסט מאך, על הפיזיקה והפילוסופיה שלו" },
        publisher: "Stanford Encyclopedia of Philosophy",
      },
      {
        url: "https://digital.deutsches-museum.de/item/NL-174-3304",
        label: { en: "The photograph of the 940 m/s projectile, in Mach's papers", he: "תצלום הקליע במהירות ⁦940 m/s⁩, מתוך עיזבונו של מאך" },
        publisher: "Deutsches Museum",
      },
      {
        url: "https://archive.org/details/scienceofmechani00machuoft",
        label: { en: "The Science of Mechanics, in English, a scanned copy", he: "״המכניקה בהתפתחותה״ באנגלית, עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/popularscientifi00machiala",
        label: { en: "Popular Scientific Lectures, with the lecture on flying projectiles", he: "״הרצאות מדעיות לקהל הרחב״ באנגלית, ובהן ההרצאה על קליעים במעופם" },
        publisher: "Internet Archive",
      },
      {
        url: "https://arxiv.org/abs/2003.04764",
        label: { en: "On Mach, Einstein and the disputed preface", he: "על מאך, איינשטיין וההקדמה השנויה במחלוקת" },
        publisher: "arXiv",
      },
    ],
    terms: ["mach-number", "sonic-boom", "doppler-effect", "inertia", "inertial-frame", "absolute-time", "centrifugal-force", "fictitious-force"],
  },

  "albert-michelson": {
    figures: [
      figure("albert-michelson/velocity-of-light-manuscript.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The first page of his 1879 report", he: "העמוד הראשון של הדוח מ־1879" },
        caption: {
          en: "Michelson's own hand, signed \"Master, U.S. Navy\". In the drawing, light from a slit falls on the turning mirror R, passes the lens and is returned by a fixed flat mirror M. The lens is what allowed him to put M hundreds of metres away.",
          he: "כתב ידו של מייקלסון, בחתימת ״Master, U.S. Navy״. בציור, אור מסדק פוגע במראה המסתובבת R, עובר בעדשה, ומראה שטוחה וקבועה M מחזירה אותו. בזכות העדשה יכול היה להציב את M במרחק מאות מטרים.",
        },
        alt: {
          en: "A page of a lined notebook with a handwritten title, a small ink diagram of light paths and a paragraph of handwriting.",
          he: "עמוד של מחברת שורות ובו כותרת בכתב יד, תרשים דיו קטן של מסלולי אור ופסקה בכתב יד.",
        },
        term: "rotating-mirror",
      }),
      figure("albert-michelson/interferometer-1887.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The stone that floated in mercury", he: "האבן שצפה בכספית" },
        caption: {
          en: "The interferometer of 1887, drawn in the paper of that year. Mirrors stand at the corners of a sandstone slab 1.5 metres square. The slab rests on a ring of wood that floats in mercury, so it turns slowly without shaking.",
          he: "האינטרפרומטר מ־1887, כפי שצויר במאמר מאותה שנה. מראות עומדות בפינות של לוח אבן חול שצלעו 1.5 מטרים. הלוח מונח על טבעת עץ שצפה בכספית, ולכן הוא מסתובב לאט ובלי זעזועים.",
        },
        alt: {
          en: "A line drawing of a thick square slab with small mirrors on stands at its corners, resting on a round base with numbered marks and brickwork below.",
          he: "ציור קווי של לוח ריבועי עבה, ובפינותיו מראות קטנות על מעמדים. הלוח מונח על בסיס עגול עם סימנים ממוספרים, ומתחתיו קיר לבנים.",
        },
        term: "michelson-morley-experiment",
      }),
      figure("albert-michelson/stellar-interferometer.avif", {
        beside: "biography",
        at: 6,
        title: { en: "The beam that measured a star", he: "הקורה שמדדה כוכב" },
        caption: {
          en: "Michelson's stellar interferometer, on show at Mount Wilson. The steel beam lay across the open end of the 100-inch telescope. Mirrors on it caught the light of one star at two places and sent both parts down to the same image.",
          he: "האינטרפרומטר הכוכבי של מייקלסון, בתצוגה בהר וילסון. קורת הפלדה הונחה על הקצה הפתוח של טלסקופ 100 האינץ׳. מראות שעליה קלטו אור של כוכב אחד בשני מקומות, ושלחו את שני החלקים אל אותה דמות.",
        },
        alt: {
          en: "A long steel beam with round holes, carrying mirrors and a motor, on a black metal frame in a museum room.",
          he: "קורת פלדה ארוכה עם חורים עגולים, ועליה מראות ומנוע, על מסגרת מתכת שחורה בחדר תצוגה.",
        },
        term: "interferometer",
      }),
    ],
    formulas: [
      {
        tex: "\\Delta N = \\frac{2 L v^{2}}{\\lambda c^{2}}",
        text: {
          en: "How far the fringes should move when the interferometer is turned by 90°, if the aether stands still. L is the length of one arm, one way, and v the speed of the Earth. With L = 11 m, λ = 550 nm and v = 30 km/s it gives 0.4 of a fringe. They saw less than a twentieth of that.",
          he: "בכמה אמורים הפסים לזוז כשמסובבים את האינטרפרומטר ב־90°, אם האתר נח. L הוא אורך הזרוע בכיוון אחד, ו־v היא מהירות כדור הארץ. עבור ⁦L = 11 m⁩, ⁦λ = 550 nm⁩ ו־⁦v = 30 km/s⁩ מתקבל 0.4 פס. הם ראו פחות מהחלק העשרים של זה.",
        },
        topic: { branchSlug: "relativity", topicSlug: "michelson-morley" },
      },
      {
        tex: "c = \\frac{8\\pi\\, n L r}{d}",
        text: {
          en: "The rotating mirror. While the light runs to the far mirror and back, a distance 2L, the mirror turning n times a second moves on a little, and the image lands a distance d beside the slit; r is the distance from the slit to the turning mirror. In 1879 n was about 257, L 605 m, r 8.6 m and d about 112 mm.",
          he: "המראה המסתובבת. בזמן שהאור עובר אל המראה הרחוקה ובחזרה, מרחק 2L, המראה שמסתובבת n פעמים בשנייה מתקדמת מעט, והדמות נופלת במרחק d מהסדק; r הוא המרחק מהסדק למראה המסתובבת. ב־1879 היה n בערך 257, L היה ⁦605 m⁩, r היה ⁦8.6 m⁩ ו־d בערך ⁦112 mm⁩.",
        },
        topic: { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
      },
      {
        tex: "\\theta = 1.22\\,\\frac{\\lambda}{b}",
        text: {
          en: "The angle a star covers in the sky, from the mirror distance b at which its fringes first vanish, if its disc is evenly bright. For Betelgeuse λ = 575 nm and b = 3.07 m give 0.047 of a second of arc.",
          he: "הזווית שכוכב תופס בשמיים, לפי המרחק b בין המראות שבו הפסים נעלמים לראשונה, אם הדסקה שלו בהירה באופן אחיד. עבור ביטלג׳וז, ⁦λ = 575 nm⁩ ו־⁦b = 3.07 m⁩ נותנים 0.047 שניית קשת.",
        },
      },
    ],
    table: {
      title: { en: "Michelson's speeds of light", he: "מדידות מהירות האור של מייקלסון" },
      intro: {
        en: "All with a rotating mirror, from his own papers; from 1879 on, the speed is that in a vacuum. The 1879 result was first printed as 299,940 km/s. In his next report he found two errors in it and corrected it to the value given here. Since 1983 the speed is fixed at exactly 299,792.458 km/s, because the metre is now defined by it.",
        he: "כולן במראה מסתובבת, לפי המאמרים שלו; מ־1879 והלאה זו המהירות בריק. התוצאה מ־1879 נדפסה תחילה כ־⁦299,940 km/s⁩. בדוח הבא שלו מצא בה שתי טעויות ותיקן אותה לערך שמופיע כאן. מאז 1983 נקבעה המהירות ל־⁦299,792.458 km/s⁩ בדיוק, כי המטר מוגדר היום לפיה.",
      },
      header: [
        { en: "When", he: "מתי" },
        { en: "Where", he: "איפה" },
        { en: "Result, km/s", he: "תוצאה, ק״מ לשנייה" },
      ],
      rows: [
        ["1878", { en: "Annapolis, first trial", he: "אנאפוליס, ניסיון ראשון" }, "300,140"],
        ["1879", { en: "Annapolis, 605 m", he: "אנאפוליס, 605 מ׳" }, "299,910 ± 50"],
        ["1882", { en: "Cleveland, 625 m", he: "קליבלנד, 625 מ׳" }, "299,853 ± 60"],
        ["1924", { en: "Mount Wilson to Mount San Antonio, preliminary", he: "הר וילסון להר סן אנטוניו, תוצאה ראשונית" }, "299,802"],
        ["1926", { en: "The same path, 35 km", he: "אותו מסלול, 35 ק״מ" }, "299,796 ± 4"],
        ["1931–33", { en: "Evacuated pipe near Santa Ana, finished by Pease and Pearson", he: "צינור שרוב האוויר נשאב ממנו ליד סנטה אנה; פיז ופירסון השלימו" }, "299,774"],
      ],
    },
    links: [
      {
        url: "https://www.gutenberg.org/ebooks/11753",
        label: { en: "Experimental Determination of the Velocity of Light (1880), full text", he: "קביעה ניסויית של מהירות האור (1880), הטקסט המלא" },
        publisher: "Project Gutenberg",
      },
      {
        url: "https://en.wikisource.org/wiki/The_Relative_Motion_of_the_Earth_and_the_Luminiferous_Ether",
        label: { en: "The Relative Motion of the Earth and the Luminiferous Ether (1881), full text", he: "המאמר מ־1881 על התנועה היחסית של כדור הארץ והאתר, הטקסט המלא" },
        publisher: "Wikisource",
      },
      {
        url: "https://archive.org/details/lightwavestheiru00michrich",
        label: { en: "Light Waves and Their Uses (Chicago, 1903), a scanned copy", he: "גלי אור ושימושיהם (שיקגו, 1903), עותק סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1907/michelson/biographical/",
        label: { en: "Albert A. Michelson: biography", he: "אלברט א׳ מייקלסון: ביוגרפיה" },
        publisher: "The Nobel Foundation",
      },
      {
        url: "https://www.ligo.caltech.edu/page/ligos-ifo",
        label: { en: "LIGO's interferometer and how it differs from Michelson's", he: "האינטרפרומטר של LIGO, ובמה הוא שונה מזה של מייקלסון" },
        publisher: "LIGO Laboratory, Caltech",
      },
    ],
    terms: ["interferometer", "michelson-morley-experiment", "aether-luminiferous", "speed-of-light", "rotating-mirror", "fringe-visibility", "length-contraction", "coherence-length", "gravitational-wave"],
  },

  "edward-morley": {
    figures: [
      figure("edward-morley/balance-1895.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A balance worked from a distance", he: "מאזניים שמופעלים מרחוק" },
        caption: {
          en: "The balance in his laboratory, from his book of 1895. The things to be weighed hang in the brick closet below it. Cranks on the outside move them from one pan to the other, so the closet stays shut during a weighing.",
          he: "המאזניים במעבדה שלו, מתוך ספרו מ־1895. הכלים שנשקלים תלויים בארון הלבנים שמתחת. ידיות מבחוץ מעבירות אותם מכף לכף, כך שהארון נשאר סגור בזמן השקילה.",
        },
        alt: {
          en: "An engraving of a balance in a glass case on top of a low brick closet with a stone lid, with rods, handles and hanging bulbs beside it.",
          he: "תחריט של מאזניים בארגז זכוכית על ארון לבנים נמוך עם מכסה אבן, ולידם מוטות, ידיות וכלי זכוכית תלויים.",
        },
      }),
      figure("edward-morley/interferometer-1905.avif", {
        beside: "biography",
        at: 6,
        title: { en: "The search on a cross of steel", he: "החיפוש על צלב פלדה" },
        caption: {
          en: "The light paths in Morley and Miller's interferometer of 1905. Light from S is split at D, runs back and forth along the arms I and II between the numbered mirrors, and meets again in the telescope T. The expected shift was 1.5 fringes.",
          he: "מסלולי האור באינטרפרומטר של מורלי ומילר מ־1905. האור מ־S מתפצל ב־D, רץ הלוך ושוב לאורך הזרועות I ו־II בין המראות הממוספרות, ונפגש שוב בטלסקופ T. ההסטה הצפויה הייתה 1.5 פסים.",
        },
        alt: {
          en: "A line diagram of a cross with bundles of light paths running along both beams between groups of numbered mirrors at the four ends.",
          he: "תרשים קווי של צלב, ולאורך שתי קורותיו צרורות של מסלולי אור בין קבוצות של מראות ממוספרות בארבעת הקצוות.",
        },
        term: "interferometer",
      }),
      figure("edward-morley/water-synthesis-1895.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Where the water was made", he: "הכלי שבו נוצרו המים" },
        caption: {
          en: "The glass vessel (his Fig. 36) and the stand that held it (Fig. 37). Hydrogen and oxygen meet at two platinum jets, a, and a spark between the wires f lights them. The tubes b hold phosphorus pentoxide, which catches water vapour.",
          he: "כלי הזכוכית (איור 36 שלו) והמתקן שהחזיק אותו (איור 37). המימן והחמצן נפגשים בשתי פיות פלטינה, a, וניצוץ בין התילים f מצית אותם. בצינורות b יש זרחן חמצני, שלוכד אדי מים.",
        },
        alt: {
          en: "Two engravings: a long closed glass tube between two narrower ones, and a tall frame of pipes, valves and gauges with the same vessel in its middle.",
          he: "שני תחריטים: צינור זכוכית ארוך וסגור בין שני צינורות צרים יותר, ומסגרת גבוהה של צינורות, ברזים ומדי לחץ שבמרכזה אותו כלי.",
        },
      }),
    ],
    formulas: [
      {
        tex: "2\\,\\mathrm{H_2} + \\mathrm{O_2} \\to 2\\,\\mathrm{H_2O}",
        text: {
          en: "The burning of hydrogen in oxygen. Two atoms of hydrogen go with each atom of oxygen, so the weights that combine give the ratio of the atoms' weights. Morley weighed all three substances, and the water served as a check on the gases.",
          he: "בעירה של מימן בחמצן. לכל אטום חמצן יש שני אטומי מימן, ולכן המשקלים שמתרכבים נותנים את היחס בין משקלי האטומים. מורלי שקל את שלושת החומרים, והמים שימשו בקרה על הגזים.",
        },
      },
      {
        tex: "A_{\\mathrm O} = \\frac{2\\, m_{\\mathrm O}}{m_{\\mathrm H}} = \\frac{2\\,\\rho_{\\mathrm O}}{r\\,\\rho_{\\mathrm H}}",
        text: {
          en: "His two routes to the atomic weight of oxygen, with hydrogen as 1. The first uses the masses m that combine. The second uses the densities ρ, 1.42900 and 0.089873 grams per litre, and the ratio r = 2.00269 of the volumes that combine. Both give 15.879.",
          he: "שתי הדרכים שלו אל המשקל האטומי של החמצן, כשהמימן הוא 1. הראשונה משתמשת במסות m שמתרכבות. השנייה משתמשת בצפיפויות ρ, ‏1.42900 ו־0.089873 גרם לליטר, וביחס ⁦r = 2.00269⁩ בין הנפחים שמתרכבים. שתיהן נותנות 15.879.",
        },
      },
      {
        tex: "\\Delta N = \\frac{2 L v^{2}}{\\lambda c^{2}}",
        text: {
          en: "The shift of the fringes expected in the search for the aether wind. It grows with the length L of the arms. In 1887 it came to 0.4 of a fringe; with Miller's help the arms became three times as long, and the expected shift 1.5 fringes.",
          he: "הסטת הפסים הצפויה בחיפוש אחר רוח האתר. היא גדלה עם אורך הזרועות L. ב־1887 היא הייתה 0.4 פס; יחד עם מילר התארכו הזרועות פי שלושה, וההסטה הצפויה הייתה 1.5 פסים.",
        },
        topic: { branchSlug: "relativity", topicSlug: "michelson-morley" },
      },
    ],
    table: {
      title: { en: "How heavy is an oxygen atom?", he: "כמה כבד אטום חמצן?" },
      intro: {
        en: "Results from the comparison that Morley printed in 1895, with hydrogen as 1, and his own beside them. The number after ± is the probable error. On the same scale today's standard atomic weights give about 15.87.",
        he: "תוצאות מתוך ההשוואה שמורלי הדפיס ב־1895, כשהמימן הוא 1, ולצידן שלו. המספר שאחרי ± הוא השגיאה המסתברת. באותו סולם, המשקלים האטומיים התקניים של היום נותנים בערך 15.87.",
      },
      header: [
        { en: "Measured by", he: "מי מדד" },
        { en: "Atomic weight of oxygen", he: "המשקל האטומי של החמצן" },
      ],
      rows: [
        [{ en: "Berzelius and Dulong", he: "ברצליוס ודולון" }, "15.894 ± 0.031"],
        [{ en: "Dumas", he: "דימה" }, "15.961 ± 0.007"],
        [{ en: "Erdmann and Marchand", he: "ארדמן ומרשאן" }, "15.975 ± 0.011"],
        [{ en: "Cooke and Richards", he: "קוק וריצ׳רדס" }, "15.869 ± 0.0017"],
        [{ en: "Rayleigh", he: "ריילי" }, "15.89 ± 0.009"],
        [{ en: "Noyes", he: "נויס" }, "15.897 ± 0.0017"],
        [{ en: "Morley", he: "מורלי" }, "15.879 ± 0.0003"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/smithsoniancontr291903smit",
        label: { en: "On the Densities of Oxygen and Hydrogen (1895), in a scanned volume of the Smithsonian Contributions", he: "על הצפיפויות של החמצן והמימן (1895), בכרך סרוק של פרסומי מכון סמית׳סוניאן" },
        publisher: "Internet Archive",
      },
      {
        url: "https://en.wikisource.org/wiki/Detect_the_Fitzgerald-Lorentz_Effect",
        label: { en: "Morley and Miller's report of 1905, full text", he: "הדוח של מורלי ומילר מ־1905, הטקסט המלא" },
        publisher: "Wikisource",
      },
      {
        url: "https://case.edu/ech/articles/m/morley-edward-williams",
        label: { en: "Morley, Edward Williams", he: "מורלי, אדוארד ויליאמס" },
        publisher: "Encyclopedia of Cleveland History, Case Western Reserve University",
      },
      {
        url: "https://www.ciaaw.org/oxygen.htm",
        label: { en: "The standard atomic weight of oxygen today", he: "המשקל האטומי התקני של החמצן היום" },
        publisher: "IUPAC Commission on Isotopic Abundances and Atomic Weights",
      },
    ],
    terms: ["michelson-morley-experiment", "aether-luminiferous", "interferometer", "length-contraction", "speed-of-light", "refractive-index", "avogadro-number"],
  },

  "hippolyte-fizeau": {
    figures: [
      figure("hippolyte-fizeau/sun-1845.avif", {
        beside: "biography",
        at: 1,
        title: { en: "The Sun on 2 April 1845", he: "השמש ב־2 באפריל 1845" },
        caption: {
          en: "An engraving made after the daguerreotype by Fizeau and Foucault. The exposure lasted one sixtieth of a second. Two groups of sunspots are visible, and the disc is darker near its edge. It was printed in François Arago's Astronomie populaire.",
          he: "תחריט שנעשה לפי הדאגרוטיפ של פיזו ופוקו. החשיפה נמשכה אחד חלקי שישים של שנייה. נראות שתי קבוצות של כתמי שמש, והדסקה כהה יותר ליד השוליים. הוא נדפס בספרו של פרנסואה אראגו ״אסטרונומיה לעם״.",
        },
        alt: {
          en: "A bright disc on a black ground, shaded toward its edge, with two small groups of dark spots.",
          he: "דסקה בהירה על רקע שחור, כהה יותר לקראת השוליים, ועליה שתי קבוצות קטנות של כתמים כהים.",
        },
      }),
      figure("hippolyte-fizeau/toothed-wheel-1868.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The toothed wheel and its telescope", he: "גלגל השיניים והטלסקופ שלו" },
        caption: {
          en: "Fizeau's apparatus, from a textbook of 1868. Light from the lamp is turned by the slanted glass M and leaves through the teeth of the wheel R. At the far station a mirror sends it back, and the eye sees it through the same gap or not at all.",
          he: "המכשיר של פיזו, מתוך ספר לימוד מ־1868. הזכוכית הנטויה M מפנה את אור המנורה, והוא יוצא בין השיניים של הגלגל R. בתחנה הרחוקה מראה מחזירה אותו, והעין רואה אותו דרך אותו מרווח, או לא רואה דבר.",
        },
        alt: {
          en: "An engraving on black: two long tubes facing each other across a gap, a light source above one of them, a toothed wheel with clockwork below it, and an eye at its end.",
          he: "תחריט על רקע שחור: שני צינורות ארוכים זה מול זה ורווח ביניהם, מקור אור מעל אחד מהם, גלגל שיניים עם מנגנון שעון מתחתיו, ועין בקצהו.",
        },
        term: "speed-of-light",
      }),
    ],
    formulas: [
      {
        tex: "c = \\frac{4 N L n}{2k - 1}",
        text: {
          en: "The toothed wheel. N is the number of teeth, L the distance to the mirror and n the turns per second at which the light goes out for the k-th time. His rounded figures, N = 720, L = 8,633 m and n = 12.6 for the first eclipse, give 313,000 km/s. The mean of all his trials was about 315,000.",
          he: "גלגל השיניים. N הוא מספר השיניים, L המרחק אל המראה ו־n מספר הסיבובים בשנייה שבו האור כבה בפעם ה־k. הערכים המעוגלים שלו, ⁦N = 720⁩, ⁦L = 8,633 m⁩ ו־⁦n = 12.6⁩ לכיבוי הראשון, נותנים ⁦313,000 km/s⁩. הממוצע של כל המדידות שלו היה בערך 315,000.",
        },
        topic: { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
      },
      {
        tex: "u = \\frac{c}{n} + v\\left(1 - \\frac{1}{n^{2}}\\right)",
        text: {
          en: "Light in a medium of refractive index n that flows at speed v. Fresnel proposed the rule in 1818. For water, n = 1.33, the light gains 0.44 of the water's speed. Fizeau's 0.46 of a fringe was half of the 0.92 that a full drag would give, a little more than the rule's 0.40.",
          he: "אור בתווך שמקדם השבירה שלו n והוא זורם במהירות v. את הכלל הציע פרנל ב־1818. במים, ⁦n = 1.33⁩, האור מרוויח 0.44 ממהירות המים. 0.46 הפס שמדד פיזו הם מחצית מ־0.92 שהייתה נותנת סחיפה מלאה, מעט יותר מ־0.40 שנותן הכלל.",
        },
        topic: { branchSlug: "relativity", topicSlug: "velocity-addition" },
      },
      {
        tex: "\\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}",
        text: {
          en: "The shift of a spectral line of a source that moves away at speed v, much smaller than c. When the source comes nearer the wavelength shrinks by the same share. At 30 km/s a line moves by one part in ten thousand.",
          he: "ההיסט של קו ספקטרלי כשהמקור מתרחק במהירות v, קטנה בהרבה מ־c. כשהמקור מתקרב, אורך הגל מתקצר באותו חלק. במהירות ⁦30 km/s⁩ קו זז בחלק אחד מעשרת אלפים.",
        },
        topic: { branchSlug: "relativity", topicSlug: "relativistic-doppler" },
      },
    ],
    table: {
      title: { en: "Does moving matter carry light along?", he: "האם חומר נע סוחף איתו אור?" },
      intro: {
        en: "Fizeau's experiment of 1851: the shift of the fringes, in fringe widths, when the flow is reversed. The water ran at 7 m/s and the air at 25 m/s.",
        he: "הניסוי של פיזו מ־1851: הסטת הפסים, ביחידות של רוחב פס, כשהופכים את כיוון הזרימה. המים זרמו במהירות ⁦7 m/s⁩ והאוויר במהירות ⁦25 m/s⁩.",
      },
      header: [
        { en: "Shift of the fringes", he: "הסטת הפסים" },
        { en: "Water", he: "מים" },
        { en: "Air", he: "אוויר" },
      ],
      rows: [
        [{ en: "If nothing is carried along", he: "אם שום דבר אינו נסחף" }, "0", "0"],
        [{ en: "If light is carried along in full", he: "אם האור נסחף במלואו" }, "0.92", "0.82"],
        [{ en: "By Fresnel's rule", he: "לפי הכלל של פרנל" }, "0.40", "0.0005"],
        [{ en: "Measured by Fizeau", he: "מה שמדד פיזו" }, "0.46", { en: "none seen", he: "לא נראתה" }],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/comptesrendusheb29acad",
        label: { en: "Comptes rendus, vol. 29 (1849), a scanned copy; the toothed wheel is on pages 90–92", he: "דוחות האקדמיה, כרך 29 (1849), עותק סרוק; גלגל השיניים בעמודים 90–92" },
        publisher: "Internet Archive",
      },
      {
        url: "https://en.wikisource.org/wiki/The_Hypotheses_Relating_to_the_Luminous_Aether",
        label: { en: "The paper on moving water in English (1851), full text", he: "המאמר על המים הזורמים בתרגום לאנגלית (1851), הטקסט המלא" },
        publisher: "Wikisource",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Fizeau/",
        label: { en: "Armand Hippolyte Louis Fizeau", he: "ארמן איפוליט לואי פיזו" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://archive.org/details/b21496651",
        label: { en: "Amédée Guillemin, Les phénomènes de la physique (1868), a scanned copy with the drawing of the wheel", he: "אמדה גיימן, ״תופעות הפיזיקה״ (1868), עותק סרוק ובו ציור הגלגל" },
        publisher: "Internet Archive",
      },
    ],
    terms: ["speed-of-light", "velocity-addition-relativistic", "aether-luminiferous", "refractive-index", "doppler-effect", "spectral-line", "rotating-mirror", "interferometer", "coherence-length"],
  },
  "heinrich-hertz": {
    figures: [
      figure("heinrich-hertz/spiral-resonator.avif", {
        beside: "biography",
        at: 3,
        title: { en: "A detector Hertz made", he: "גלאי שהרץ בנה" },
        caption: {
          en: "One of the loops with which Hertz detected the waves. A spiral of brass wire is bent into a ring on a wooden cross, and its two ends almost meet at an adjustable gap. A faint spark in the gap showed that a wave was passing. Made between 1886 and 1888, probably in Karlsruhe; it is 38 cm tall and is kept in the Deutsches Museum, Munich.",
          he: "אחת הלולאות שבהן גילה הרץ את הגלים. סליל של תיל פליז מכופף לטבעת על צלב עץ, ושני קצותיו כמעט נפגשים במרווח שאפשר לכוון. ניצוץ חלש במרווח הראה שגל עובר. נבנתה בין 1886 ל־1888, כנראה בקרלסרוהה; גובהה ⁦38 cm⁩, והיא שמורה במוזיאון הגרמני במינכן.",
        },
        alt: {
          en: "A ring of tightly coiled wire on a wooden cross with a long handle, open at the bottom, where two metal tips face each other.",
          he: "טבעת של תיל מלופף בצפיפות על צלב עץ עם ידית ארוכה, פתוחה בתחתיתה, ושם שני חודי מתכת זה מול זה.",
        },
        term: "resonance",
      }),
      figure("heinrich-hertz/parabolic-mirror.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The beam transmitter of December 1888", he: "המשדר המכוון מדצמבר 1888" },
        caption: {
          en: "A short oscillator stands in the focus of a hollow zinc mirror. The mirror is a sheet 2 m by 2 m bent into a parabola on a wooden frame. The detail shows the two spheres of the spark gap, and the plan shows the coil and its batteries behind the mirror. The waves were 66 cm long, a frequency of about 450 MHz.",
          he: "מתנד קצר עומד במוקד של מראת אבץ קעורה. המראה היא לוח של ⁦2 m⁩ על ⁦2 m⁩ המכופף לפרבולה על מסגרת עץ. בפרט המוגדל נראים שני הכדורים של מרווח הניצוץ, ובמבט מלמעלה נראים הסליל והסוללות מאחורי המראה. אורך הגלים היה ⁦66 cm⁩, תדירות של כ־⁦450 MHz⁩.",
        },
        alt: {
          en: "Engraving in three parts: two metal spheres facing each other on rods, a tall curved sheet beside a table with a coil, and the same seen from above.",
          he: "תחריט בשלושה חלקים: שני כדורי מתכת זה מול זה על מוטות, לוח גבוה ומעוקל ליד שולחן ועליו סליל, ואותו מכשיר במבט מלמעלה.",
        },
        term: "hertzian-dipole",
      }),
      figure("heinrich-hertz/karlsruhe-memorial.avif", {
        beside: "biography",
        at: 7,
        title: { en: "The memorial in Karlsruhe, 1925", he: "האנדרטה בקרלסרוהה, 1925" },
        caption: {
          en: "The bust of Hertz is the work of his daughter Mathilde. It stands in the courtyard of the university where he worked, by the entrance to his lecture hall. The inscription says that he discovered electromagnetic waves at this place in the years 1885–1889.",
          he: "את הפסל של הרץ יצרה בתו מתילדה. הוא עומד בחצר האוניברסיטה שבה עבד, ליד הכניסה לאולם ההרצאות שלו. הכתובת אומרת שבמקום הזה גילה את הגלים האלקטרומגנטיים בשנים 1885–1889.",
        },
        alt: {
          en: "A stone niche between two columns against a brick building, with a bronze bust of a bearded man above a German inscription.",
          he: "גומחת אבן בין שני עמודים, צמודה לבניין לבנים, ובה פסל ראש מברונזה של גבר מזוקן מעל כתובת בגרמנית.",
        },
      }),
    ],
    formulas: [
      {
        tex: "v = \\lambda f = 2af",
        text: {
          en: "The speed of a wave from its length and frequency. In a standing wave the nodes lie half a wavelength apart, so the distance a between two of them gives the length. Hertz could measure a; the frequency f he had to calculate.",
          he: "מהירות הגל מתוך האורך והתדירות שלו. בגל עומד המרחק בין צומת לצומת הוא חצי אורך גל, ולכן המרחק a ביניהם נותן את האורך. את a יכול היה הרץ למדוד; את התדירות f היה עליו לחשב.",
        },
        topic: { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
      },
      {
        tex: "E = \\dfrac{\\mu_0\\,p_0\\,\\omega^2}{4\\pi}\\,\\dfrac{\\sin\\theta}{r}",
        text: {
          en: "The size of the electric field far from a small oscillating dipole, in modern symbols. Hertz worked it out in 1889. Nothing is sent out along the axis of the dipole, and the most goes out at right angles to it.",
          he: "עוצמת השדה החשמלי הרחק מדיפול קטן מתנודד, בסימונים של היום. הרץ חישב אותה ב־1889. לאורך ציר הדיפול לא נשלח דבר, ובניצב לו נשלח הרוב.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "electric-dipole-radiation" },
      },
      {
        tex: "n = \\dfrac{\\sin\\tfrac12(A + D)}{\\sin\\tfrac12 A} = \\dfrac{\\sin 26^\\circ}{\\sin 15^\\circ} \\approx 1.69",
        text: {
          en: "The index of refraction of pitch for waves of 66 cm. His prism had an angle A of 30° and bent the beam by D = 22°. For light, he noted, such materials have an index between 1.5 and 1.6.",
          he: "מקדם השבירה של זפת לגלים של ⁦66 cm⁩. זווית המנסרה A הייתה ⁦30°⁩, והיא הסיטה את האלומה ב־⁦D = 22°⁩. לאור, כך ציין, יש לחומרים כאלה מקדם שבין ⁦1.5⁩ ל־⁦1.6⁩.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "index-of-refraction" },
      },
      {
        tex: "K_{\\max} = h\\nu - \\phi",
        text: {
          en: "Einstein's equation of 1905 for the effect Hertz found in 1887. An electron leaves the metal with at most the energy hν of one quantum less the work φ needed to get out. This is why glass, which stops the ultraviolet, stopped the effect.",
          he: "המשוואה של איינשטיין מ־1905 לאפקט שהרץ מצא ב־1887. אלקטרון יוצא מהמתכת לכל היותר עם האנרגיה ⁦hν⁩ של קוונט אחד, פחות העבודה φ הנדרשת ליציאה. לכן זכוכית, שעוצרת את האור העל־סגול, עצרה את האפקט.",
        },
        topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      },
      {
        tex: "a^3 = \\dfrac{3FR}{4E^{*}}",
        text: {
          en: "The radius a of the circle over which a ball of radius R touches a flat plate, pressed by a force F. E* combines the stiffness of the two materials. Eight times the force only doubles the radius.",
          he: "הרדיוס a של העיגול שבו כדור ברדיוס R נוגע בלוח שטוח, כשכוח F לוחץ אותו. ⁦E*⁩ משלב את הקשיחות של שני החומרים. כוח גדול פי שמונה רק מכפיל את הרדיוס.",
        },
      },
    ],
    table: {
      title: { en: "The waves Hertz measured", he: "הגלים שהרץ מדד" },
      intro: {
        en: "Distances between nodes from his papers of 1888. Hertz called this distance the wavelength; today the wavelength is twice as long. The frequencies are ours, the speed of light divided by the wavelength. The first three rows come from the same oscillator and ought to agree. Reflections in the room made the waves in air look too long.",
        he: "המרחקים בין הצמתים, מתוך מאמריו מ־1888. הרץ קרא למרחק הזה אורך הגל; היום אורך הגל הוא כפול. התדירויות הן חישוב שלנו, מהירות האור חלקי אורך הגל. שלוש השורות הראשונות באות מאותו מתנד והיו אמורות להסכים. ההחזרות בחדר גרמו לגלים באוויר להיראות ארוכים מדי.",
      },
      header: [
        { en: "Experiment", he: "ניסוי" },
        { en: "Between nodes", he: "בין צומת לצומת" },
        { en: "Wavelength", he: "אורך הגל" },
        { en: "Frequency", he: "תדירות" },
      ],
      rows: [
        [{ en: "Along a straight wire", he: "לאורך תיל ישר" }, "2.8 m", "5.6 m", "54 MHz"],
        [{ en: "In air, compared with the wire", he: "באוויר, בהשוואה לתיל" }, "4.5 m", "9.0 m", "33 MHz"],
        [{ en: "In air, before a zinc wall", he: "באוויר, לפני קיר אבץ" }, "4.8 m", "9.6 m", "31 MHz"],
        [{ en: "With hollow mirrors, December", he: "במראות קעורות, דצמבר" }, "33 cm", "66 cm", "450 MHz"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/b2172457x",
        label: { en: "Electric Waves, 1893, the collected papers in English, scanned", he: "Electric Waves, ‏1893, אוסף המאמרים באנגלית, סרוק" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/miscellaneouspap00hertuoft",
        label: { en: "Miscellaneous Papers, 1896, with the papers on contact and cathode rays", he: "Miscellaneous Papers, ‏1896, ובו המאמרים על מגע ועל קרניים קתודיות" },
        publisher: "Internet Archive",
      },
      {
        url: "https://digital.deutsches-museum.de/de/digital-catalogue/collection-object/40060/",
        label: { en: "The spiral resonator in the museum's catalogue (in German)", he: "הגלאי הסלילי בקטלוג המוזיאון (בגרמנית)" },
        publisher: "Deutsches Museum",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Hertz_Heinrich/",
        label: { en: "Heinrich Rudolf Hertz, a biography", he: "היינריך רודולף הרץ, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://pubmed.ncbi.nlm.nih.gov/15940574/",
        label: { en: "The 2005 study of his last illness (summary)", he: "המחקר מ־2005 על מחלתו האחרונה (תקציר)" },
        publisher: "PubMed",
      },
    ],
    terms: ["hertzian-dipole", "standing-wave", "wavelength", "frequency", "resonance", "photoelectric-effect", "speed-of-light", "em-spectrum", "light-polarization"],
  },
  "christian-doppler": {
    figures: [
      figure("christian-doppler/title-page-1842.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The paper of 1842", he: "המאמר מ־1842" },
        caption: {
          en: "The title page speaks of double stars, not of a general law of waves. The subtitle promises a theory that contains Bradley's aberration of starlight as one part. This copy, printed in Prague in 1842, bears the stamp of the Royal Observatory in Bonn.",
          he: "בשער מדובר בכוכבים כפולים, לא בחוק כללי של גלים. כותרת המשנה מבטיחה תורה שאברציית הכוכבים של ברדלי היא חלק ממנה. העותק הזה, שנדפס בפראג ב־1842, נושא חותמת של מצפה הכוכבים המלכותי בבון.",
        },
        alt: {
          en: "Title page in German, Ueber das farbige Licht der Doppelsterne, by Christian Doppler, Prag, 1842, with a library stamp.",
          he: "עמוד שער בגרמנית, Ueber das farbige Licht der Doppelsterne, מאת כריסטיאן דופלר, פראג, 1842, ועליו חותמת ספרייה.",
        },
        term: "doppler-effect",
      }),
      figure("christian-doppler/colour-page-1842.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The page with the mistake", he: "העמוד עם הטעות" },
        caption: {
          en: "Page 9 calculates how fast a white star must move to look coloured. Doppler finds 33 miles a second for a colour one can just notice and 187 miles a second for a strong one. The German mile was about 7.4 km long, so these are about 245 and 1,390 km/s. The Earth moves round the Sun at 30 km/s.",
          he: "עמוד 9 מחשב כמה מהר צריך כוכב לבן לנוע כדי להיראות צבעוני. דופלר מוצא 33 מיל בשנייה לצבע שבקושי מבחינים בו, ו־187 מיל בשנייה לצבע חזק. המיל הגרמני היה באורך של כ־⁦7.4 km⁩, ולכן אלה בערך ⁦245 km/s⁩ ו־⁦1,390 km/s⁩. כדור הארץ נע סביב השמש ב־⁦30 km/s⁩.",
        },
        alt: {
          en: "A printed page of German text with two short lines of fractions, headed by the page number 9.",
          he: "עמוד מודפס בגרמנית ובו שתי שורות קצרות עם שברים, ובראשו מספר העמוד 9.",
        },
      }),
      figure("christian-doppler/utrecht-mural.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The train of 1845 on a wall in Utrecht", he: "הרכבת מ־1845 על קיר באוטרכט" },
        caption: {
          en: "A modern mural in Utrecht of Buys Ballot's test on the railway. A musician plays on the open wagon while listeners stand beside the track. Below them is the formula for a moving source and a moving observer. It was painted by the group De Strakke Hand and photographed in 2019.",
          he: "ציור קיר מודרני באוטרכט של הניסוי של בויס בלוט ברכבת. נגן מנגן על הקרון הפתוח, והמאזינים עומדים ליד המסילה. מתחתם הנוסחה למקור נע ולצופה נע. ציירה אותו קבוצת De Strakke Hand, והוא צולם ב־2019.",
        },
        alt: {
          en: "Painted gable wall: a steam locomotive with an open wagon passes three men beside the track, under the words Prof. Buys Ballot onderzoekt het Dopplereffect.",
          he: "קיר בית מצויר: קטר קיטור עם קרון פתוח חולף על פני שלושה גברים ליד המסילה, תחת הכיתוב Prof. Buys Ballot onderzoekt het Dopplereffect.",
        },
      }),
    ],
    formulas: [
      {
        tex: "f_{\\text{obs}} = f_{\\text{src}}\\,\\dfrac{c}{c - v_s}",
        text: {
          en: "The source moves toward the observer at speed vₛ; c is the speed of the wave in its medium. Each crest starts closer to the observer than the last one, so the crests arrive bunched together. For a source that moves away, vₛ is negative.",
          he: "המקור נע אל הצופה במהירות ⁦vₛ⁩; ‏c היא מהירות הגל בתווך. כל פסגה יוצאת מנקודה קרובה יותר לצופה מקודמתה, ולכן הפסגות מגיעות צפופות. כשהמקור מתרחק, ⁦vₛ⁩ שלילית.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
      },
      {
        tex: "f_{\\text{obs}} = f_{\\text{src}}\\,\\dfrac{c + v_o}{c}",
        text: {
          en: "The observer moves toward the source at speed vₒ, like the ship that sails against the waves. The crests have their usual spacing, but the observer meets more of them each second. At the same speed the two formulas give different answers, because the medium matters.",
          he: "הצופה נע אל המקור במהירות ⁦vₒ⁩, כמו האונייה ששטה מול הגלים. המרווח בין הפסגות רגיל, אבל הצופה פוגש יותר פסגות בכל שנייה. באותה מהירות שתי הנוסחאות נותנות תשובות שונות, כי יש חשיבות לתווך.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
      },
      {
        tex: "f_{\\text{obs}} = f_{\\text{src}}\\,\\dfrac{c + v_o}{c - v_s}",
        text: {
          en: "Both at once, the case he added in 1846. This is the formula on the wall in Utrecht.",
          he: "שניהם יחד, המקרה שהוסיף ב־1846. זו הנוסחה שעל הקיר באוטרכט.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
      },
      {
        tex: "f_{\\text{obs}} = f_{\\text{emit}}\\sqrt{\\dfrac{1 - \\beta}{1 + \\beta}},\\qquad \\beta = \\dfrac{v}{c}",
        text: {
          en: "For light in empty space, from Einstein's theory of 1905. Source and observer move apart at speed v. Nothing is left that says which of them moves. At everyday speeds it agrees with Doppler's formulas.",
          he: "לאור בריק, מתוך התורה של איינשטיין מ־1905. המקור והצופה מתרחקים זה מזה במהירות v. לא נשאר בה דבר שאומר מי מהם נע. במהירויות של יום־יום היא מסכימה עם הנוסחאות של דופלר.",
        },
        topic: { branchSlug: "relativity", topicSlug: "relativistic-doppler" },
      },
    ],
    table: {
      title: { en: "What the musicians beside the track heard", he: "מה שמעו הנגנים ליד המסילה" },
      intro: {
        en: "Six of the passes in Buys Ballot's paper of 1845. The musicians judged how far the note fell as the train went by, in sixteenths of a tone. We give it in semitones, next to the fall that the formula predicts at his speed of sound, about 345 m/s. The last row is one of the poor ones. He put such errors down to the noise and to the way the ear compares two notes.",
        he: "שישה מהמעברים במאמר של בויס בלוט מ־1845. הנגנים העריכו בכמה ירד הצליל כשהרכבת חלפה, בחלקי שישה־עשר של טון. כאן זה מופיע בחצאי טון, לצד הירידה שהנוסחה חוזה לפי מהירות הקול שלו, בערך ⁦345 m/s⁩. השורה האחרונה היא אחת מהפחות מוצלחות. הוא ייחס טעויות כאלה לרעש ולאופן שבו האוזן משווה שני צלילים.",
      },
      header: [
        { en: "Day", he: "יום" },
        { en: "Speed", he: "מהירות" },
        { en: "Fall heard", he: "הירידה שנשמעה" },
        { en: "Fall by the formula", he: "הירידה לפי הנוסחה" },
      ],
      rows: [
        [{ en: "3 June", he: "3 ביוני" }, "12.5 m/s", "1.25", "1.25"],
        [{ en: "3 June", he: "3 ביוני" }, "14.3 m/s", "1.25", "1.43"],
        [{ en: "3 June", he: "3 ביוני" }, "15.4 m/s", "1.5", "1.54"],
        [{ en: "5 June", he: "5 ביוני" }, "10.1 m/s", "1.0", "1.01"],
        [{ en: "5 June", he: "5 ביוני" }, "10.8 m/s", "1.38", "1.09"],
        [{ en: "5 June", he: "5 ביוני" }, "10.7 m/s", "2.0", "1.08"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/ueberdasfarbigel00doppuoft",
        label: { en: "Doppler's paper of 1842 in the reprint of 1903, scanned (in German)", he: "המאמר של דופלר מ־1842 בהדפסה החוזרת מ־1903, סרוק (בגרמנית)" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/annalenderphysi216unkngoog",
        label: { en: "Buys Ballot's report of the railway test, from page 321 (in German)", he: "הדוח של בויס בלוט על הניסוי ברכבת, מעמוד 321 (בגרמנית)" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.christian-doppler.net/en/resume/",
        label: { en: "The life of Christian Andreas Doppler, year by year", he: "חייו של כריסטיאן אנדראס דופלר, שנה אחר שנה" },
        publisher: "Christian Doppler Knowledge Platform",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Doppler/",
        label: { en: "Christian Andreas Doppler, a biography", he: "כריסטיאן אנדראס דופלר, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://physicstoday.aip.org/features/the-fall-and-rise-of-the-doppler-effect",
        label: { en: "The fall and rise of the Doppler effect, by David D. Nolte, 2020", he: "הנפילה והעלייה של אפקט דופלר, מאת דייוויד נולטה, 2020" },
        publisher: "Physics Today",
      },
    ],
    terms: ["doppler-effect", "redshift", "blueshift", "relativistic-doppler", "transverse-doppler", "sonic-boom", "cosmological-redshift", "spectral-line", "stellar-aberration"],
  },
  "daniel-fahrenheit": {
    figures: [
      figure("daniel-fahrenheit/thermometer-1718.avif", {
        beside: "biography",
        at: 2,
        title: { en: "A mercury thermometer from his workshop", he: "מד־חום כספית מבית המלאכה שלו" },
        caption: {
          en: "One of the few thermometers by Fahrenheit that survive. It is dated to Amsterdam, 1718, and described as the one he gave to the Leiden professor Willem 's Gravesande. The mercury sits in a long cylinder, not a ball. Fahrenheit wrote that a cylinder has more surface for its volume, so the mercury follows a change of temperature sooner. The scale is engraved on the brass plate behind the glass stem.",
          he: "אחד ממדי־החום המעטים של פרנהייט ששרדו. הוא מתוארך לאמסטרדם, 1718, ומתואר כמד־החום שפרנהייט נתן לפרופסור וילם ׳סחרווסנדה מליידן. הכספית נמצאת בגליל ארוך ולא בכדור. פרנהייט כתב שלגליל יש יותר שטח פנים ביחס לנפחו, ולכן הכספית מגיבה מהר יותר לשינוי בטמפרטורה. הסולם חרוט על לוח הפליז שמאחורי צינור הזכוכית.",
        },
        alt: {
          en: "A tall brass plate with engraved numbers, a thin glass tube down its middle and a long glass cylinder of mercury at the foot.",
          he: "לוח פליז גבוה שחרוטים עליו מספרים, לאורך מרכזו צינור זכוכית דק ובתחתיתו גליל זכוכית ארוך מלא כספית.",
        },
        term: "thermometer",
      }),
      figure("daniel-fahrenheit/boiling-table-1724.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The table of boiling points, 1724", he: "טבלת נקודות הרתיחה, 1724" },
        caption: {
          en: "Page 2 of his first paper in the Philosophical Transactions. The three columns give the liquid, its specific gravity at 48 degrees with rain water as 10,000, and the degree it reaches when it boils. Aqua pluvia, rain water, stands at 212. Spirit of wine boils at 176 and oil of vitriol, which is sulphuric acid, at 546.",
          he: "עמוד 2 במאמרו הראשון ב־Philosophical Transactions. בשלושת הטורים: הנוזל, המשקל הסגולי שלו ב־48 מעלות כשמי גשם הם 10,000, והמעלה שאליה הוא מגיע ברתיחה. Aqua pluvia, מי גשם, רשומים ב־212. כוהל היין רותח ב־176, ושמן הוויטריול, כלומר חומצה גופרתית, ב־546.",
        },
        alt: {
          en: "A printed page in Latin with a small table of five liquids and two columns of numbers.",
          he: "עמוד מודפס בלטינית ובו טבלה קטנה של חמישה נוזלים ושני טורי מספרים.",
        },
      }),
      figure("daniel-fahrenheit/freezing-globe-1724.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The globe in which water would not freeze", he: "הכדור שבו המים סירבו לקפוא" },
        caption: {
          en: "Fig. 6 of the 1724 paper on freezing. The glass ball A, about an inch across, was half filled with rain water, boiled to drive out the air, and sealed at the tip C. On a night of hard frost in March 1721 the water in it stayed liquid at 15 degrees. When Fahrenheit broke the tip and let the air in, thin plates of ice shot through the water at once.",
          he: "איור 6 במאמר על הקיפאון מ־1724. כדור הזכוכית A, שקוטרו כאינץ׳, מולא עד חציו במי גשם, הורתח כדי לגרש את האוויר ונאטם בקצה C. בליל כפור קשה במרץ 1721 נשארו בו המים נוזליים ב־15 מעלות. כשפרנהייט שבר את הקצה והכניס אוויר, התמלאו המים בבת אחת בלוחיות קרח דקות.",
        },
        alt: {
          en: "An engraving of a glass ball half full of liquid, with a long thin neck drawn out to a point.",
          he: "תחריט של כדור זכוכית מלא נוזל עד חציו, עם צוואר ארוך ודק שמסתיים בחוד.",
        },
        term: "supercooling",
      }),
    ],
    formulas: [
      {
        tex: "T_{\\mathrm{F}} = \\tfrac{9}{5}\\,T_{\\mathrm{C}} + 32",
        text: {
          en: "From Celsius degrees to Fahrenheit degrees. Water freezes at 32 and boils at 212, so 180 Fahrenheit degrees cover the same span as 100 Celsius degrees, and one Fahrenheit degree is five ninths of a Celsius degree. The two scales show the same number at one temperature only, minus 40.",
          he: "ממעלות צלזיוס למעלות פרנהייט. המים קופאים ב־32 ורותחים ב־212, ולכן 180 מעלות פרנהייט מכסות את אותו טווח כמו 100 מעלות צלזיוס, ומעלת פרנהייט אחת היא חמש תשיעיות של מעלת צלזיוס. רק בטמפרטורה אחת שני הסולמות מראים אותו מספר: מינוס 40.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      },
      {
        tex: "\\Delta V = \\beta\\,V\\,\\Delta T",
        text: {
          en: "Why a thermometer works. A liquid of volume V swells by ΔV when its temperature rises by ΔT, and β says how strongly. For mercury β is about 1.8 parts in 10,000 for each kelvin, several times more than for glass, so the mercury has to climb the stem. Fahrenheit measured how glass and mercury expand because the readings of his instruments depended on both.",
          he: "למה מד־חום עובד. נוזל שנפחו V מתפשט ב־ΔV כשהטמפרטורה שלו עולה ב־ΔT, ו־β אומר עד כמה. בכספית β הוא בערך 1.8 חלקים ל־10,000 לכל קלווין, פי כמה מאשר בזכוכית, ולכן הכספית חייבת לטפס בצינור. פרנהייט מדד את ההתפשטות של הזכוכית ושל הכספית, כי הקריאות של המכשירים שלו היו תלויות בשתיהן.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      },
    ],
    table: {
      title: { en: "Fahrenheit's boiling points of 1724", he: "נקודות הרתיחה של פרנהייט מ־1724" },
      intro: {
        en: "The first two columns of numbers are his own, from the Philosophical Transactions. The last is a modern conversion of his degrees.",
        he: "שני טורי המספרים הראשונים הם שלו, מתוך ה־Philosophical Transactions. הטור האחרון הוא המרה מודרנית של המעלות שלו.",
      },
      header: [
        { en: "Liquid", he: "הנוזל" },
        { en: "Specific gravity (rain water 10,000)", he: "משקל סגולי (מי גשם 10,000)" },
        { en: "Boils at, his degrees", he: "רתיחה, במעלות שלו" },
        { en: "In °C today", he: "ב־°C היום" },
      ],
      rows: [
        [{ en: "Spirit of wine (alcohol)", he: "כוהל היין (אלכוהול)" }, "8,260", "176", "80.0"],
        [{ en: "Rain water", he: "מי גשם" }, "10,000", "212", "100.0"],
        [{ en: "Spirit of nitre (nitric acid)", he: "רוח הניטר (חומצה חנקתית)" }, "12,935", "242", "116.7"],
        [{ en: "Lye of potash", he: "תמיסת אשלג" }, "15,634", "240", "115.6"],
        [{ en: "Oil of vitriol (sulphuric acid)", he: "שמן ויטריול (חומצה גופרתית)" }, "18,775", "546", "285.6"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/jstor-103730",
        label: { en: "Experimenta circa gradum caloris liquorum nonnullorum ebullientium, 1724: the paper on boiling points", he: "Experimenta circa gradum caloris liquorum nonnullorum ebullientium‏, 1724: המאמר על נקודות הרתיחה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/jstor-103744",
        label: { en: "Experimenta et observationes de congelatione aquae in vacuo factae, 1724: the fixed points and the water that would not freeze", he: "Experimenta et observationes de congelatione aquae in vacuo factae‏, 1724: הנקודות הקבועות והמים שלא קפאו" },
        publisher: "Internet Archive",
      },
      {
        url: "https://web.lemoyne.edu/GIUNTA/fahrenheit.html",
        label: { en: "The paper on boiling points in English", he: "המאמר על נקודות הרתיחה בתרגום לאנגלית" },
        publisher: "Carmen Giunta, Le Moyne College",
      },
      {
        url: "https://www.whipplemuseum.cam.ac.uk/node/114",
        label: { en: "Early thermometers and temperature scales", he: "מדי־חום וסולמות טמפרטורה מוקדמים" },
        publisher: "Whipple Museum of the History of Science, Cambridge",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/fahrenheit-daniel-gabriel",
        label: { en: "Fahrenheit in the Dictionary of Scientific Biography, with the story of Rømer's scale", he: "פרנהייט במילון הביוגרפיות המדעיות, עם סיפור הסולם של רמר" },
        publisher: "Encyclopedia.com",
      },
    ],
    terms: ["thermometer", "temperature", "thermal-expansion", "supercooling", "atmospheric-pressure", "vapour-pressure", "kelvin-scale"],
  },
  "anders-celsius": {
    figures: [
      figure("anders-celsius/observatory-busser.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The observatory he built in Uppsala", he: "המצפה שבנה באופסלה" },
        caption: {
          en: "Celsius's house and observatory, finished in 1741, in an engraving from Busser's description of Uppsala of 1769 to 1773. He lived in the building, and the instruments stood in the room at the top. The house still stands in the middle of the town, without that upper room.",
          he: "הבית והמצפה של צלזיוס, שהושלמו ב־1741, בתחריט מתוך תיאור אופסלה של בוסר מהשנים 1769 עד 1773. הוא גר בבניין, והמכשירים עמדו בחדר שבראשו. הבית עומד עד היום במרכז העיר, בלי החדר העליון.",
        },
        alt: {
          en: "An engraving of a square stone house of three floors with a smaller tower rising from its roof, under the words Astronomiska Observatorium.",
          he: "תחריט של בית אבן מרובע בן שלוש קומות שמגגו עולה מגדל קטן יותר, מתחת למילים Astronomiska Observatorium.",
        },
      }),
      figure("anders-celsius/thermometer-replica.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A thermometer that counts downwards", he: "מד־חום שסופר כלפי מטה" },
        caption: {
          en: "A copy of Celsius's own mercury thermometer, made for an exhibition in 1930. The original belongs to Uppsala University. The numbers grow towards the bulb: 0 is boiling water and 100 is freezing water, so a colder day gives a larger number. The scale runs on past 100, which spared him negative numbers in a Swedish winter.",
          he: "העתק של מד־חום הכספית של צלזיוס עצמו, שנבנה לתערוכה ב־1930. המקור שייך לאוניברסיטת אופסלה. המספרים גדלים לכיוון הגולה: 0 הוא מים רותחים ו־100 הוא מים קופאים, ולכן ביום קר יותר המספר גדול יותר. הסולם ממשיך מעבר ל־100, וכך נחסכו ממנו מספרים שליליים בחורף השוודי.",
        },
        alt: {
          en: "A long narrow wooden board carrying a glass thermometer tube with a bulb at the bottom and handwritten numbers beside the tube.",
          he: "לוח עץ ארוך וצר שנושא צינור זכוכית של מד־חום עם גולה בתחתיתו ומספרים בכתב יד לצד הצינור.",
        },
        term: "thermometer",
      }),
    ],
    formulas: [
      {
        tex: "t_{1742} = 100 - t_{\\mathrm{C}}",
        text: {
          en: "The scale as Celsius wrote it in 1742 against the scale that carries his name. He put 0 at boiling water and 100 at freezing water, so his number is 100 minus today's. A mild day of 20 °C was 80 on his thermometer, and a frost of minus 15 °C was 115.",
          he: "הסולם כפי שצלזיוס כתב אותו ב־1742, מול הסולם שנושא את שמו. הוא שם את ה־0 במים רותחים ואת ה־100 במים קופאים, ולכן המספר שלו הוא 100 פחות המספר של היום. יום נעים של ⁦20 °C⁩ היה 80 במד־החום שלו, וכפור של מינוס ⁦15 °C⁩ היה 115.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      },
      {
        tex: "T = t_{\\mathrm{C}} + 273.15",
        text: {
          en: "From the Celsius scale to the kelvin scale. The two have degrees of the same size and differ only in where zero is: T is counted from absolute zero, and t from a point 273.15 kelvin above it, very near the freezing point of water. That the hundred steps between ice and steam survive in the unit of physics is Celsius's legacy.",
          he: "מסולם צלזיוס לסולם קלווין. לשני הסולמות מעלות באותו גודל, והם נבדלים רק במקום של האפס: T נספר מהאפס המוחלט, ו־t מנקודה שנמצאת 273.15 קלווין מעליו, קרוב מאוד לנקודת הקיפאון של המים. מאה המדרגות שבין קרח לאדים נשארו ביחידה של הפיזיקה, וזו המורשת של צלזיוס.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      },
      {
        tex: "\\frac{dT}{dP} = \\frac{T\\,\\Delta v}{L_v}",
        text: {
          en: "How the boiling point moves with pressure, in the form found a century after Celsius. T is the boiling temperature, Δv the volume gained when a kilogram of water becomes steam, and L_v the latent heat of vaporisation. For water near 100 °C it gives one degree for every 27 mm of mercury. Celsius found the rule by experiment: about one of his degrees for one inch on the barometer. Because of it he fixed his upper point at a stated height of the barometer.",
          he: "כך זזה נקודת הרתיחה עם הלחץ, בצורה שנמצאה מאה שנים אחרי צלזיוס. T היא טמפרטורת הרתיחה, Δv הוא הנפח שנוסף כשקילוגרם מים הופך לאדים, ו־L_v הוא החום הכמוס של האידוי. במים ליד ⁦100 °C⁩ יוצאת מעלה אחת לכל 27 מ״מ כספית. צלזיוס מצא את הכלל בניסוי: בערך מעלה אחת שלו לכל אינץ׳ בברומטר. בגללו קבע את הנקודה העליונה שלו בגובה מוגדר של הברומטר.",
        },
      },
    ],
    table: {
      title: { en: "Four temperatures on three scales", he: "ארבע טמפרטורות בשלושה סולמות" },
      intro: {
        en: "Fahrenheit's fixed points are from his paper of 1724, with the boiling point he measured. The column for 1742 is the scale as Celsius wrote it, counted down from boiling water. The last column is a modern conversion.",
        he: "הנקודות הקבועות של פרנהייט הן מהמאמר שלו מ־1724, עם נקודת הרתיחה שמדד. הטור של 1742 הוא הסולם כפי שצלזיוס כתב אותו, בספירה כלפי מטה ממים רותחים. הטור האחרון הוא המרה מודרנית.",
      },
      header: [
        { en: "Temperature", he: "הטמפרטורה" },
        { en: "Fahrenheit, 1724", he: "פרנהייט, 1724" },
        { en: "Celsius, 1742", he: "צלזיוס, 1742" },
        { en: "°C today", he: "°C היום" },
      ],
      rows: [
        [{ en: "Ice, water and sal ammoniac", he: "קרח, מים ומלח אמוניאק" }, "0", "117.8", "−17.8"],
        [{ en: "Water freezes", he: "המים קופאים" }, "32", "100", "0"],
        [{ en: "Fahrenheit's mark for a healthy body", he: "הסימן של פרנהייט לגוף בריא" }, "96", "64.4", "35.6"],
        [{ en: "Water boils", he: "המים רותחים" }, "212", "0", "100"],
      ],
    },
    links: [
      {
        url: "https://www.uu.se/en/about-uu/history/celsius/",
        label: { en: "Anders Celsius: the man behind the degrees", he: "אנדרס צלזיוס: האיש שמאחורי המעלות" },
        publisher: "Uppsala University",
      },
      {
        url: "https://www.astro.uu.se/history/celsius_scale.html",
        label: { en: "History of the Celsius temperature scale (Olof Beckman, 2001)", he: "ההיסטוריה של סולם צלזיוס (אולוף בקמן, 2001)" },
        publisher: "Uppsala Astronomical Observatory",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Celsius/",
        label: { en: "Anders Celsius, a biography", he: "אנדרס צלזיוס, ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://archive.org/details/jstor-104014",
        label: { en: "Observations of the Aurora Borealis Made in England, by Celsius, in the Philosophical Transactions", he: "תצפיות על הזוהר הצפוני שנעשו באנגליה, מאת צלזיוס, ב־Philosophical Transactions" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.lindahall.org/anders-celsius/",
        label: { en: "Celsius and his thermometer, with photographs of the original", he: "צלזיוס ומד־החום שלו, עם תצלומים של המקור" },
        publisher: "Linda Hall Library",
      },
    ],
    terms: ["thermometer", "temperature", "kelvin-scale", "atmospheric-pressure", "vapour-pressure", "latent-heat-of-vaporisation", "absolute-zero"],
  },
  "joseph-black": {
    figures: [
      figure("joseph-black/lecture-figuier.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The lecture, as imagined a century later", he: "ההרצאה, כפי שדמיינו אותה מאה שנה אחר כך" },
        caption: {
          en: "A French illustration of 1867 imagines Black's lecture on latent heat. It comes from Louis Figuier's Les Merveilles de la science, and it was drawn about a hundred years after the lectures, not from life. Its title says that Black is showing the experiment of latent caloric to the students of the University of Glasgow. The word caloric is later than these lectures: it was coined in France in 1787. Black spoke of the matter of heat, but his doctrine did not depend on any theory of what heat is.",
          he: "איור צרפתי מ־1867 מדמיין את ההרצאה של בלק על החום הכמוס. הוא לקוח מהספר Les Merveilles de la science מאת לואי פיגייה, והוא צויר כמאה שנה אחרי ההרצאות ולא מהחיים. לפי הכותרת שלו, בלק מציג את ניסוי ״הקלוריק הכמוס״ לפני הסטודנטים של אוניברסיטת גלזגו. המילה קלוריק מאוחרת מההרצאות האלה: היא נטבעה בצרפת ב־1787. בלק דיבר על ״חומר החום״, אבל התורה שלו לא נשענה על שום תאוריה בשאלה מהו חום.",
        },
        alt: {
          en: "A wood engraving of a lecture room: a man in a long coat stands at a table with a steaming bowl, and students in wigs sit on benches around him.",
          he: "תחריט עץ של אולם הרצאות: גבר במעיל ארוך עומד ליד שולחן שעליו קערה מעלה אדים, וסביבו יושבים על ספסלים סטודנטים בפאות.",
        },
        term: "latent-heat",
      }),
      figure("joseph-black/alembics.avif", {
        beside: "biography",
        at: 7,
        title: { en: "Black's alembics", he: "האלמביקים של בלק" },
        caption: {
          en: "Glass alembics that belonged to Black, in the National Museum of Scotland. An alembic is the head of a still: the liquid boils in the vessel below, the vapour condenses on the cooler glass above and runs off through the spout. His student William Irvine measured the latent heat of steam with an ordinary laboratory still, from the warming of the water that cooled it. Lyon Playfair gave the old chemical apparatus of the University of Edinburgh to the museum in 1858.",
          he: "אלמביקים מזכוכית שהיו שייכים לבלק, במוזיאון הלאומי של סקוטלנד. אלמביק הוא ראש של מכשיר זיקוק: הנוזל רותח בכלי שלמטה, האדים מתעבים על הזכוכית הקרירה שלמעלה והנוזל זורם החוצה דרך הזרבובית. תלמידו ויליאם ארווין מדד את החום הכמוס של קיטור במכשיר זיקוק רגיל של מעבדה, לפי ההתחממות של המים שקיררו אותו. ליון פלייפייר מסר למוזיאון ב־1858 את הציוד הכימי הישן של אוניברסיטת אדינבורו.",
        },
        alt: {
          en: "Two vessels of dark green glass in a museum case: a domed head with a spout standing on a flask, and a pear-shaped vessel with a long bent beak.",
          he: "שני כלים מזכוכית ירוקה כהה בוויטרינה של מוזיאון: כיפה עם זרבובית שיושבת על בקבוק, וכלי בצורת אגס עם מקור ארוך וכפוף.",
        },
      }),
      figure("joseph-black/lectures-1803-page-122.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "The sum that gave 140 degrees", he: "החשבון שנתן 140 מעלות" },
        caption: {
          en: "Page 122 of the first volume of the Lectures, printed in 1803. In the middle of the page Black works out the result of the two globes: 40 less 33, times 21, is 147 degrees. Then comes the conclusion: no part of this heat appeared in the ice-water except 8 degrees, and the remaining 139 or 140 \"had been absorbed by the melting ice\". The letter that looks like an f in many words is the long s of the printers of the time.",
          he: "עמוד 122 בכרך הראשון של ההרצאות, שנדפס ב־1803. באמצע העמוד בלק מחשב את תוצאת ניסוי שני הכדורים: 40 פחות 33, כפול 21, הם 147 מעלות. אחר כך באה המסקנה: מכל החום הזה הופיעו במי הקרח רק 8 מעלות, ו־139 או 140 הנותרות ״נבלעו בקרח הנמס״. האות שנראית כמו f במילים רבות היא ה־s הארוכה של המדפיסים באותה תקופה.",
        },
        alt: {
          en: "A printed page headed 122, Analysis of the Phenomena, in old type, with the line 40-33 x 21, or 7 x 21, or 147 degrees in the middle.",
          he: "עמוד מודפס באותיות ישנות שכותרתו 122, Analysis of the Phenomena, ובאמצעו השורה ⁦40-33 x 21, or 7 x 21, or 147 degrees⁩.",
        },
        term: "latent-heat-of-fusion",
      }),
    ],
    formulas: [
      {
        tex: "Q = m L_f",
        text: {
          en: "Black's discovery in today's notation. To melt a mass m of ice that is already at its melting point takes a heat Q in proportion to the mass, and the temperature does not move while it happens. The constant L_f is the latent heat of fusion, 334 kJ for each kilogram of ice. Freezing gives the same heat back.",
          he: "התגלית של בלק בסימון של היום. כדי להתיך מסה m של קרח שכבר נמצא בנקודת ההתכה שלו דרוש חום Q שפרופורציונלי למסה, והטמפרטורה לא זזה בזמן ההתכה. הקבוע L_f הוא החום הכמוס של ההתכה, ⁦334 kJ⁩ לכל קילוגרם קרח. בקיפאון חוזר אותו חום החוצה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      },
      {
        tex: "\\frac{L_f}{c} = 21 \\times 7\\ {}^\\circ\\mathrm{F} - 8\\ {}^\\circ\\mathrm{F} = 139\\ {}^\\circ\\mathrm{F}",
        text: {
          en: "The two globes of December 1761. Water gained 7 °F in half an hour, and the ice took 21 half-hours at the same rate of heating, so it received 147 degrees' worth. Only 8 of them showed as warmth. The other 139 are the latent heat, measured against the specific heat c of water. They equal 77 K, and with c = 4186 J/(kg·K) that makes 323 kJ/kg, within 4% of today's 334.",
          he: "שני הכדורים מדצמבר 1761. המים עלו ב־⁦7 °F⁩ בחצי שעה, והקרח נזקק ל־21 חצאי שעה באותו קצב חימום, ולכן קיבל חום ששווה ל־147 מעלות. רק 8 מהן נראו כהתחממות. 139 האחרות הן החום הכמוס, ביחס לחום הסגולי c של מים. הן שוות ל־⁦77 K⁩, ועם ⁦c = 4186 J/(kg·K)⁩ מתקבל ⁦323 kJ/kg⁩, במרחק של פחות מ־4% מהערך של היום, 334.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      },
      {
        tex: "Q = m L_v",
        text: {
          en: "The same law for boiling, with the latent heat of vaporisation L_v. Black's water took 4 minutes to gain 162 °F and 20 more to boil away, so the steam carried off 5 times 162, or 810 degrees of water's heat. That is 450 K, or about 1880 kJ/kg. The value today at 100 °C is 2260 kJ/kg, a fifth more.",
          he: "אותו חוק לרתיחה, עם החום הכמוס של האידוי L_v. המים של בלק נזקקו ל־4 דקות כדי לעלות ב־⁦162 °F⁩ ולעוד 20 דקות כדי להתאדות כולם, ולכן הקיטור לקח איתו 5 כפול 162, כלומר 810 מעלות מהחום של מים. אלה ⁦450 K⁩, בערך ⁦1880 kJ/kg⁩. הערך של היום ב־⁦100 °C⁩ הוא ⁦2260 kJ/kg⁩, גדול בחמישית.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      },
      {
        tex: "m_1 c_1 (T_f - T_1) = m_2 c_2 (T_2 - T_f)",
        text: {
          en: "The method of mixtures. No heat is lost, so what the cooler body gains the warmer one gives up, and the final temperature T_f tells the ratio of the two capacities. In the mixture Black analysed, equal volumes of water at 100 degrees and mercury at 150 came to 120: the water rose 20 while the mercury fell 30, so a volume of mercury takes two thirds of the heat that the same volume of water takes for each degree. Those were Fahrenheit's figures. Today's values give 0.45, and gram for gram mercury takes about one thirtieth of the heat that water takes.",
          he: "שיטת התערובות. חום אינו הולך לאיבוד, ולכן מה שהגוף הקר מקבל הגוף החם מוסר, והטמפרטורה הסופית T_f מגלה את היחס בין שני הקיבולים. בתערובת שבלק ניתח, נפחים שווים של מים ב־100 מעלות ושל כספית ב־150 מעלות הגיעו ל־120: המים עלו ב־20 והכספית ירדה ב־30, ולכן נפח של כספית דורש שני שלישים מהחום שדורש אותו נפח מים לכל מעלה. אלה היו המספרים של פרנהייט. הערכים של היום נותנים 0.45, וגרם מול גרם הכספית קולטת בערך אחד חלקי שלושים מהחום שהמים קולטים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      },
    ],
    table: {
      title: { en: "Black's numbers and today's", he: "המספרים של בלק והמספרים של היום" },
      intro: {
        en: "Black counted a latent heat as the number of Fahrenheit degrees by which it would have warmed the same weight of water. The middle column is that number, turned into calories per gram by multiplying by 5/9. The last column is the modern value.",
        he: "בלק מנה חום כמוס כמספר מעלות הפרנהייט שבהן היה החום הזה מחמם אותו משקל של מים. הטור האמצעי הוא המספר הזה, שהופך לקלוריות לגרם כשכופלים אותו ב־5/9. הטור האחרון הוא הערך המודרני.",
      },
      header: [
        { en: "Quantity", he: "הגודל" },
        { en: "Black", he: "בלק" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Melting ice, December 1761", he: "התכת קרח, דצמבר 1761" }, { en: "139 or 140 °F: 77 to 78 cal/g", he: "139 או ⁦140 °F⁩: ⁦77–78 cal/g⁩" }, "79.8 cal/g (334 kJ/kg)"],
        [{ en: "Boiling water, October 1762", he: "רתיחת מים, אוקטובר 1762" }, { en: "about 810 °F: 450 cal/g", he: "כ־⁦810 °F⁩: ⁦450 cal/g⁩" }, "540 cal/g (2260 kJ/kg)"],
        [{ en: "Mercury against the same volume of water", he: "כספית לעומת אותו נפח מים" }, { en: "2/3, from Fahrenheit's mixtures", he: "2/3, לפי התערובות של פרנהייט" }, "0.45"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/b22014366_0003",
        label: { en: "Lectures on the Elements of Chemistry, 1803, volume 1: the two globes are on pages 120 to 122, the boiling experiments on 157 and 158", he: "הרצאות על יסודות הכימיה, 1803, כרך ראשון: שני הכדורים בעמודים 120 עד 122, ניסויי הרתיחה בעמודים 157 ו־158" },
        publisher: "Internet Archive, from the Wellcome Library",
      },
      {
        url: "https://web.lemoyne.edu/giunta/blackheat.html",
        label: { en: "Black on specific heat and latent heat, the passages from the Lectures", he: "בלק על חום סגולי ועל חום כמוס, הקטעים מתוך ההרצאות" },
        publisher: "Carmen Giunta, Le Moyne College",
      },
      {
        url: "https://chem.libretexts.org/Ancillary_Materials/Exemplars_and_Case_Studies/Exemplars/Culture/Original_Writings_of_Joseph_Black_on_the_Melting_of_Ice",
        label: { en: "Black's writing on the melting of ice, with the experiment worked in modern units", he: "כתביו של בלק על התכת קרח, עם חישוב הניסוי ביחידות של היום" },
        publisher: "Chemistry LibreTexts",
      },
      {
        url: "https://www.encyclopedia.com/people/science-and-technology/chemistry-biographies/joseph-black",
        label: { en: "Joseph Black, a long biography with notes on the sources", he: "ג׳וזף בלק, ביוגרפיה ארוכה עם הערות על המקורות" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
    ],
    terms: ["latent-heat", "latent-heat-of-fusion", "latent-heat-of-vaporisation", "specific-heat-capacity", "calorimetry", "heat", "caloric-theory", "supercooling", "thermometer"],
  },
  "count-rumford": {
    figures: [
      figure("count-rumford/cannon-plate-1798.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The cannon in the boring machine", he: "התותח במכונת הקידוח" },
        caption: {
          en: "Rumford's own plate, Philosophical Transactions, 1798. Fig. 1 is the brass six-pounder as it came from the foundry, cast solid. In Fig. 2 it lies in the boring machine. A short cylinder has been turned on its end and stays joined to the gun by a narrow neck. The bar m pushes the blunt borer into the cylinder, and the bar w, driven by the horses, turns the whole gun. Fig. 3 shows the cylinder larger, inside the wooden box g, h, i, k that held the water. The hole from d to e took the thermometer.",
          he: "הלוח של רמפורד עצמו, Philosophical Transactions‏, 1798. איור 1 הוא תותח הפליז, שיורה כדורים של שש ליברות, כפי שיצא מבית היציקה, יצוק מלא. באיור 2 הוא מונח במכונת הקידוח. בקצהו נחרט גליל קצר, שנשאר מחובר לתותח בצוואר צר. המוט m דוחף את המקדח הקהה אל תוך הגליל, והמוט w, שהסוסים מניעים, מסובב את התותח כולו. איור 3 מראה את הגליל בהגדלה, בתוך תיבת העץ g, h, i, k שהחזיקה את המים. הנקב מ־d עד e נועד למד־החום.",
        },
        alt: {
          en: "An engraving with three drawings: a cannon barrel, the same barrel mounted between two supports with a rod pressed into one end, and a larger view of a thick cylinder inside a box.",
          he: "תחריט ובו שלושה שרטוטים: קנה של תותח, אותו קנה מורכב בין שני מעמדים עם מוט שנלחץ אל אחד מקצותיו, ומבט מוגדל על גליל עבה בתוך תיבה.",
        },
        term: "caloric-theory",
      }),
      figure("count-rumford/borer-and-box-1798.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The blunt borer and the box of water", he: "המקדח הקהה ותיבת המים" },
        caption: {
          en: "The other half of the same plate. Figs. 5 and 6 are two views of the blunt steel borer n on its iron bar m. It was made blunt on purpose, to rub the metal and not to cut it. In Figs. 7 and 8 the bar carries the piston p, which closed the mouth of the cylinder so that no air could reach the rubbing surfaces. Fig. 4 is the wooden box, with a slot in each end for the bar and for the neck of the cylinder. It held 18.77 pounds of water.",
          he: "החצי השני של אותו לוח. איורים 5 ו־6 הם שני מבטים על מקדח הפלדה הקהה n שעל מוט הברזל m. הוא נעשה קהה בכוונה, כדי לשפשף את המתכת ולא לחתוך אותה. באיורים 7 ו־8 המוט נושא את הבוכנה p, שסגרה את פי הגליל כדי שאוויר לא יגיע אל המשטחים המשתפשפים. איור 4 הוא תיבת העץ, עם חריץ בכל קצה בשביל המוט ובשביל צוואר הגליל. היא הכילה 18.77 ליברות מים.",
        },
        alt: {
          en: "An engraving of four short views of a flat-ended tool on a bar, two of them with a ring around the bar, and below them an open wooden box drawn in perspective.",
          he: "תחריט של ארבעה מבטים קצרים על כלי שקצהו שטוח המורכב על מוט, בשניים מהם טבעת סביב המוט, ומתחתם תיבת עץ פתוחה בפרספקטיבה.",
        },
      }),
    ],
    formulas: [
      {
        tex: "Q = m\\,c\\,\\Delta T",
        text: {
          en: "The heat that warms a mass m of specific heat c by ΔT. Rumford added up everything his borer had warmed, the water, the brass cylinder and the iron bar, and found it equal to 26.58 pounds of ice-cold water brought to the boil, a rise of 180 Fahrenheit degrees. In modern units his printed total is 12.06 kg of water warmed by 100 K, about 5.0 MJ. His three items added up again, 14.7 kg of water warmed by 83.3 K, give 5.1 MJ, the figure this site uses. He left out the heat that went into the wooden box and the air, so the true figure was larger.",
          he: "החום שמחמם מסה m שהחום הסגולי שלה c ב־ΔT. רמפורד סיכם את כל מה שהמקדח שלו חימם, המים, גליל הפליז ומוט הברזל, ומצא שהוא שווה ל־26.58 ליברות של מים קרים כקרח שהובאו לרתיחה, עלייה של 180 מעלות פרנהייט. ביחידות של היום הסיכום שהדפיס הוא ⁦12.06 kg⁩ מים שהתחממו ב־⁦100 K⁩, כלומר בערך ⁦5.0 MJ⁩. חיבור מחדש של שלושת הפריטים שלו, ⁦14.7 kg⁩ מים שהתחממו ב־⁦83.3 K⁩, נותן ⁦5.1 MJ⁩, וזה המספר שבאתר הזה. הוא לא חישב את החום שעבר לתיבת העץ ולאוויר, ולכן המספר האמיתי היה גדול יותר.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      },
      {
        tex: "P = \\frac{Q}{t} \\approx \\frac{5.1\\ \\text{MJ}}{9000\\ \\text{s}} \\approx 570\\ \\text{W}",
        text: {
          en: "The rate at which the friction gave heat: the 5.1 MJ of his three items over his two and a half hours. His printed total, 5.0 MJ, gives 560 W. It is three quarters of a horsepower, and Rumford noted that one horse could have turned the machine, though he used two. His own comparison was with candles: the borer gave more heat than nine wax candles burning together. The heat did not slacken while the horses kept walking, which is the point of the experiment.",
          he: "הקצב שבו החיכוך סיפק חום: ⁦5.1 MJ⁩ של שלושת הפריטים שלו בשעתיים וחצי של עבודה. הסיכום שהדפיס, ⁦5.0 MJ⁩, נותן ⁦560 W⁩. זה שלושה רבעים של כוח סוס, ורמפורד ציין שסוס אחד היה יכול לסובב את המכונה, אף שהשתמש בשניים. ההשוואה שלו עצמו הייתה לנרות: המקדח נתן יותר חום מתשעה נרות שעווה שדולקים יחד. החום לא נחלש כל עוד הסוסים המשיכו ללכת, וזה עיקר הניסוי.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      },
      {
        tex: "\\frac{W}{Q} = \\frac{33{,}000 \\times 150}{26.58 \\times 180} \\approx 1034",
        text: {
          en: "The number Rumford never worked out. In 1850 James Joule took the paper of 1798 and did the sum: one horse at Watt's figure of 33,000 foot-pounds a minute for 150 minutes, divided by Rumford's heat, gives 1034 foot-pounds for the heat that warms a pound of water by one Fahrenheit degree. Joule's own measured value was 772. Rumford's comes out too high, as Joule pointed out, because part of the heat escaped uncounted.",
          he: "המספר שרמפורד מעולם לא חישב. ב־1850 לקח ג׳יימס ג׳ול את המאמר מ־1798 ועשה את החשבון: סוס אחד, לפי המספר של ואט, 33,000 רגל־ליברות בדקה, במשך 150 דקות, חלקי החום של רמפורד, נותן 1034 רגל־ליברות לחום שמחמם ליברה של מים במעלת פרנהייט אחת. הערך שג׳ול מדד בעצמו היה 772. המספר של רמפורד יוצא גבוה מדי, כפי שג׳ול ציין, כי חלק מהחום ברח בלי שנספר.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      },
    ],
    table: {
      title: { en: "The water in the box, hour by hour", he: "המים בתיבה, שעה אחר שעה" },
      intro: {
        en: "Rumford's thermometer readings from the experiment with 18.77 pounds of water, as he printed them in 1798. The Celsius column is a modern conversion.",
        he: "קריאות מד־החום של רמפורד בניסוי עם 18.77 ליברות מים, כפי שהדפיס אותן ב־1798. טור הצלזיוס הוא המרה מודרנית.",
      },
      header: [
        { en: "Time from the start", he: "הזמן מתחילת הניסוי" },
        { en: "Water, °F", he: "המים, °F" },
        { en: "In °C", he: "ב־°C" },
      ],
      rows: [
        [{ en: "Start", he: "התחלה" }, "60", "15.6"],
        [{ en: "1 h", he: "שעה" }, "107", "41.7"],
        [{ en: "1 h 30 min", he: "שעה וחצי" }, "142", "61.1"],
        [{ en: "2 h", he: "שעתיים" }, "178", "81.1"],
        [{ en: "2 h 20 min", he: "שעתיים ו־20 דקות" }, "200", "93.3"],
        [{ en: "2 h 30 min", he: "שעתיים וחצי" }, { en: "boiling, 210 at Munich", he: "רתיחה, 210 במינכן" }, "98.9"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/jstor-106970",
        label: { en: "An Inquiry concerning the Source of the Heat which is Excited by Friction, 1798, with the plate", he: "חקירה על מקור החום שמתעורר בחיכוך, 1798, עם הלוח" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/jstor-107032",
        label: { en: "An Inquiry concerning the Weight Ascribed to Heat, 1799", he: "חקירה על המשקל שמייחסים לחום, 1799" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/jstor-108427",
        label: { en: "Joule, On the Mechanical Equivalent of Heat, 1850, with his sum from Rumford's figures", he: "ג׳ול, על השקול המכני של החום, 1850, עם החשבון שלו לפי המספרים של רמפורד" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/completeworksofc11870rumf",
        label: { en: "The Complete Works of Count Rumford, volume 1, 1870", he: "כל כתבי הרוזן רמפורד, כרך 1, 1870" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.rigb.org/about-us/our-history",
        label: { en: "The history of the Royal Institution, which he founded in 1799", he: "ההיסטוריה של המכון המלכותי, שאותו ייסד ב־1799" },
        publisher: "The Royal Institution",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/thompson-benjamin-count-rumford",
        label: { en: "Thompson, Benjamin (Count Rumford), in the Dictionary of Scientific Biography", he: "תומפסון, בנג׳מין (הרוזן רמפורד), במילון הביוגרפיות המדעיות" },
        publisher: "Encyclopedia.com",
      },
    ],
    terms: ["caloric-theory", "heat", "mechanical-equivalent-of-heat", "friction", "specific-heat-capacity", "convection", "thermal-radiation", "calorie", "power"],
  },
  "pierre-louis-dulong": {
    figures: [
      figure("pierre-louis-dulong/cooling-memoir-1818.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The memoir that won the prize", he: "החיבור שזכה בפרס" },
        caption: {
          en: "The first page of the prize memoir in the Annales de chimie et de physique. Its title reads: researches on the measurement of temperatures and on the laws of the communication of heat, by Messrs Dulong and Petit. The note at the foot says that the memoir won the physics prize of the Académie des Sciences at its public session of 16 March 1818. Here Dulong's name comes first. On the paper of 1819 the order is turned round.",
          he: "העמוד הראשון של החיבור שזכה בפרס, בכתב העת Annales de chimie et de physique. הכותרת שלו: מחקרים על מדידת הטמפרטורות ועל חוקי מעבר החום, מאת האדונים דולון ופטי. בהערה שבתחתית העמוד נאמר שהחיבור זכה בפרס הפיזיקה של האקדמיה למדעים בישיבה הפומבית שלה ב־16 במרץ 1818. כאן שמו של דולון מופיע ראשון. במאמר של 1819 הסדר הפוך.",
        },
        alt: {
          en: "A printed French page numbered 113, headed Recherches sur la Mesure des Températures, with the line Par MM. Dulong et Petit and a footnote at the bottom.",
          he: "עמוד מודפס בצרפתית שמספרו 113, בראשו הכותרת Recherches sur la Mesure des Températures, מתחתיה השורה ⁦Par MM. Dulong et Petit⁩, ובתחתיתו הערת שוליים.",
        },
        term: "thermometer",
      }),
      figure("pierre-louis-dulong/specific-heats-table-1819.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "Thirteen elements, one product", he: "שלושה־עשר יסודות, מכפלה אחת" },
        caption: {
          en: "The table of the paper of 1819. The first column is the specific heat with water as 1, the second the weight of the atom with oxygen as 1, the third their product. From bismuth to sulphur the specific heat grows more than six times, from 0.0288 to 0.1880, while every product stays between 0.3675 and 0.3830. The entries for tellurium and cobalt are the ones that later measurements changed most.",
          he: "הטבלה מהמאמר של 1819. הטור הראשון הוא החום הסגולי כשהמים הם 1, השני הוא משקל האטום כשהחמצן הוא 1, והשלישי הוא המכפלה שלהם. מביסמוט ועד גופרית החום הסגולי גדל יותר מפי שישה, מ־0.0288 עד 0.1880, וכל המכפלות נשארות בין 0.3675 ל־0.3830. הערכים של הטלור ושל הקובלט הם אלה שמדידות מאוחרות שינו יותר מכולם.",
        },
        alt: {
          en: "A printed French table of thirteen rows, from Bismuth to Soufre, with three columns of decimal numbers; the last column reads close to 0,37 in every row.",
          he: "טבלה מודפסת בצרפתית ובה שלוש־עשרה שורות, מ־Bismuth ועד Soufre, ושלושה טורים של מספרים עשרוניים; בטור האחרון המספר קרוב ל־0,37 בכל שורה.",
        },
        term: "dulong-petit-law",
      }),
    ],
    formulas: [
      {
        tex: "c\\,M \\approx 3R = 24.9\\ \\mathrm{J/(mol\\,K)}",
        text: {
          en: "The Dulong–Petit law as it is written today. The specific heat c of a solid element, multiplied by its molar mass M, gives nearly the same heat capacity for a mole of any of them: three times the gas constant R. It holds for most metals at room temperature. It fails for light, hard solids such as diamond, and for every solid when it is cold enough, because the vibrations of the atoms can take energy only in quanta.",
          he: "חוק דולון–פטי כפי שכותבים אותו היום. החום הסגולי c של יסוד מוצק, כפול המסה המולרית M שלו, נותן כמעט אותו קיבול חום למול של כל אחד מהם: שלוש פעמים קבוע הגזים R. החוק מתקיים ברוב המתכות בטמפרטורת החדר. הוא נכשל במוצקים קלים וקשים כמו יהלום, ובכל מוצק כשקר מספיק, כי התנודות של האטומים יכולות לקבל אנרגיה רק בקוונטים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      },
      {
        tex: "0.0949 \\times 3.957 = 0.3755",
        text: {
          en: "One row of their table, copper: the specific heat with water as 1, times the atomic weight with oxygen as 1. To read the product in today's units, multiply by 16 for the oxygen scale and by 4.186 J for the 15 °C calorie. That gives 25.1 J/(mol·K), within 1% of 3R. The unit they used hid how good the number was.",
          he: "שורה אחת מהטבלה שלהם, נחושת: החום הסגולי כשהמים הם 1, כפול המשקל האטומי כשהחמצן הוא 1. כדי לקרוא את המכפלה ביחידות של היום כופלים ב־16 בגלל סולם החמצן וב־⁦4.186 J⁩ בגלל הקלוריה של ⁦15 °C⁩. מתקבל ⁦25.1 J/(mol·K)⁩, במרחק של פחות מ־1% מ־3R. היחידה שבה השתמשו הסתירה עד כמה המספר טוב.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      },
      {
        tex: "C_V = 6 \\times \\tfrac{1}{2}R = 3R",
        text: {
          en: "Why the number is 3R, an explanation that came half a century after Dulong. Each atom of a solid vibrates about its place in three directions, and each direction has a kinetic and a potential energy: six quadratic terms. Equipartition gives every such term the same share, half of R for a mole, at any temperature high enough for the classical count to hold.",
          he: "למה המספר הוא 3R, הסבר שהגיע חצי מאה אחרי דולון. כל אטום במוצק מתנודד סביב מקומו בשלושה כיוונים, ולכל כיוון יש אנרגיה קינטית ואנרגיה פוטנציאלית: שישה איברים ריבועיים. לפי עקרון החלוקה השווה כל איבר כזה מקבל אותו חלק, חצי R למול, בכל טמפרטורה שגבוהה מספיק כדי שהספירה הקלסית תהיה נכונה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
      },
      {
        tex: "h\\,\\rho = h'\\rho'",
        text: {
          en: "The balancing columns of the prize memoir. Two upright tubes of mercury, one hot and one cold, are joined at the bottom by a thin level tube. They press equally there, so the heights h and h′ are in the inverse ratio of the densities ρ and ρ′. Reading two heights gives the expansion of the mercury itself, whatever the glass does. Victor Regnault later refined the apparatus, and it became the standard one.",
          he: "העמודים המאוזנים מהחיבור שזכה בפרס. שני צינורות זקופים של כספית, אחד חם ואחד קר, מחוברים בתחתית בצינור אופקי דק. הלחץ שם שווה משני הצדדים, ולכן הגבהים h ו־h′ הם ביחס הפוך לצפיפויות ρ ו־ρ′. קריאה של שני גבהים נותנת את ההתפשטות של הכספית עצמה, ולא משנה מה עושה הזכוכית. ויקטור רניו שכלל אחר כך את המכשיר, והוא נעשה המכשיר המקובל.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      },
      {
        tex: "\\gamma = \\frac{C_P}{C_V}",
        text: {
          en: "The ratio of the two heat capacities of a gas, at constant pressure and at constant volume. The speed of sound in a gas depends on it, and in 1829 Dulong found it for several gases from the note of a flute blown with each. His value for air, 1.421, is the number Julius Robert von Mayer put into his calculation of the mechanical equivalent of heat in 1842. Today's value for air is 1.40.",
          he: "היחס בין שני קיבולי החום של גז, בלחץ קבוע ובנפח קבוע. מהירות הקול בגז תלויה בו, וב־1829 מצא אותו דולון לכמה גזים לפי הצליל של חליל שנשפו בו כל גז בתורו. הערך שלו לאוויר, 1.421, הוא המספר שיוליוס רוברט פון מאייר הכניס ב־1842 לחישוב שלו של השקול המכני של החום. הערך של היום לאוויר הוא 1.40.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      },
    ],
    table: {
      title: { en: "Eight rows of the table of 1819", he: "שמונה שורות מהטבלה של 1819" },
      intro: {
        en: "The first three columns of numbers are theirs: specific heat with water as 1, atomic weight with oxygen as 1, and the product. The last column is the same product in today's units, multiplied by 16 and by 4.186 J. The rule predicts 3R = 24.9 J/(mol·K).",
        he: "שלושת טורי המספרים הראשונים הם שלהם: חום סגולי כשהמים הם 1, משקל אטומי כשהחמצן הוא 1, והמכפלה. הטור האחרון הוא אותה מכפלה ביחידות של היום, אחרי כפל ב־16 וב־⁦4.186 J⁩. הכלל חוזה ⁦3R = 24.9 J/(mol·K)⁩.",
      },
      header: [
        { en: "Element", he: "יסוד" },
        { en: "Specific heat", he: "חום סגולי" },
        { en: "Atomic weight", he: "משקל אטומי" },
        { en: "Product", he: "מכפלה" },
        { en: "J/(mol·K), converted", he: "⁦J/(mol·K)⁩, בהמרה" },
      ],
      rows: [
        [{ en: "Bismuth", he: "ביסמוט" }, "0.0288", "13.30", "0.3830", "25.7"],
        [{ en: "Lead", he: "עופרת" }, "0.0293", "12.95", "0.3794", "25.4"],
        [{ en: "Gold", he: "זהב" }, "0.0298", "12.43", "0.3704", "24.8"],
        [{ en: "Tin", he: "בדיל" }, "0.0514", "7.35", "0.3779", "25.3"],
        [{ en: "Zinc", he: "אבץ" }, "0.0927", "4.03", "0.3736", "25.0"],
        [{ en: "Copper", he: "נחושת" }, "0.0949", "3.957", "0.3755", "25.1"],
        [{ en: "Iron", he: "ברזל" }, "0.1100", "3.392", "0.3731", "25.0"],
        [{ en: "Sulphur", he: "גופרית" }, "0.1880", "2.011", "0.3780", "25.3"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/s3id13207780/page/n398/mode/1up",
        label: { en: "The paper of 1819 in the Annales de chimie et de physique, volume 10, page 395, in French", he: "המאמר של 1819 ב־Annales de chimie et de physique‏, כרך 10, עמוד 395, בצרפתית" },
        publisher: "Internet Archive, from the Wellcome Library",
      },
      {
        url: "https://web.lemoyne.edu/giunta/petit.html",
        label: { en: "The paper of 1819 in the English translation of the same year", he: "המאמר של 1819 בתרגום לאנגלית מאותה שנה" },
        publisher: "Carmen Giunta, Le Moyne College",
      },
      {
        url: "https://archive.org/details/s3id13207740/page/n116/mode/1up",
        label: { en: "The prize memoir on thermometers and cooling, Annales, volume 7, page 113, in French", he: "החיבור שזכה בפרס, על מדי־חום ועל התקררות, Annales‏, כרך 7, עמוד 113, בצרפתית" },
        publisher: "Internet Archive, from the Wellcome Library",
      },
      {
        url: "https://arxiv.org/abs/1807.02270",
        label: { en: "The strange case of Dr. Petit and Mr. Dulong: the law, its data and the charge of fraud (Roberto Piazza, 2018)", he: "המקרה המוזר של ד״ר פטי ומר דולון: החוק, הנתונים והאשמה בזיוף (רוברטו פיאצה, 2018)" },
        publisher: "arXiv",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/dulong-pierre-louis",
        label: { en: "Pierre Louis Dulong, with a list of his papers", he: "פייר לואי דולון, עם רשימת מאמריו" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
    ],
    terms: ["dulong-petit-law", "molar-heat-capacity", "specific-heat-capacity", "calorimetry", "thermal-expansion", "thermometer", "thermal-radiation", "equipartition-theorem", "degrees-of-freedom"],
  },
  "humphry-davy": {
    figures: [
      figure("humphry-davy/air-holder-1800.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The breathing machine of 1800", he: "מכונת הנשימה מ־1800" },
        caption: {
          en: "The frontispiece of Davy's book on nitrous oxide, laughing gas: the \"mercurial air-holder and breathing machine\" of the Pneumatic Institution in Bristol. A gas was stored in the vessel over mercury, and a person breathed it through the tube. With such apparatus Davy breathed the gas himself, described what he felt, and suggested that the gas might be used to dull pain in surgery.",
          he: "האיור הפותח את ספרו של דייווי על גז הצחוק (חמצן דו־חנקני): ״מְכל האוויר הכספיתי ומכונת הנשימה״ של המכון הפנאומטי בבריסטול. גז נשמר בכלי מעל כספית, ואדם נשם אותו דרך הצינור. במכשירים כאלה נשם דייווי בעצמו את הגז, תיאר מה הרגיש, והציע שאפשר להשתמש בו כדי להקהות כאב בניתוחים.",
        },
        alt: {
          en: "An engraved plate of a large cylindrical vessel on a stand with a counterweight on a wheel, a section through the same vessel, and a small drawing of tubes.",
          he: "לוח חרוט של כלי גלילי גדול על מעמד עם משקולת נגדית על גלגל, חתך דרך אותו כלי ושרטוט קטן של צינורות.",
        },
      }),
      figure("humphry-davy/gillray-1802.avif", {
        beside: "biography",
        at: 3,
        title: { en: "A lecture at the Royal Institution, 1802", he: "הרצאה במכון המלכותי, 1802" },
        caption: {
          en: "James Gillray's caricature \"Scientific Researches! New Discoveries in Pneumaticks!\", here in a copy engraved by C. Starcke. A lecturer, whom the Library of Congress tentatively names as Thomas Young, gives a gas to Sir J. C. Hippisley, with explosive results. The young man behind the bench with the bellows is Davy, in his second year at the Institution. The fashionable audience is taking notes.",
          he: "הקריקטורה של ג׳יימס גילריי ״מחקרים מדעיים! תגליות חדשות בפנאומטיקה!״, כאן בהעתק שחרט ק׳ שטרקה. מרצה, שספריית הקונגרס מזהה בהיסוס כתומאס יאנג, נותן גז לסר ג׳ ק׳ היפיסלי, והתוצאה מתפוצצת. הצעיר שעומד מאחורי השולחן ומחזיק מפוח הוא דייווי, בשנתו השנייה במכון. הקהל האופנתי רושם הערות.",
        },
        alt: {
          en: "A coloured print of a crowded lecture room: at a table of glass vessels a man holds a tube to another man's mouth while smoke bursts out behind him, and a young man beside them holds a pair of bellows.",
          he: "הדפס צבעוני של אולם הרצאות מלא: ליד שולחן עמוס כלי זכוכית אדם מצמיד צינור לפיו של אדם אחר ועשן פורץ מאחוריו, ולידם צעיר שמחזיק מפוח.",
        },
      }),
      figure("humphry-davy/safety-lamps-1858.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Three miners' safety lamps", he: "שלוש מנורות ביטחון של כורים" },
        caption: {
          en: "The lamps in use in the collieries around Newcastle, from a paper by Nicholas Wood, 1858. In Davy's lamp, Fig. 23, the flame burns inside a tall cylinder of wire gauze. Air and gas pass through the gauze, but it cools a flame too much for the flame to get out and light the gas in the mine. Beside it are the lamps of George Stephenson and William Clanny, who worked on the same problem.",
          he: "המנורות ששימשו במכרות הפחם סביב ניוקאסל, מתוך מאמר של ניקולס ווד מ־1858. במנורה של דייווי, איור 23, הלהבה בוערת בתוך גליל גבוה של רשת תיל. אוויר וגז עוברים דרך הרשת, אבל היא מקררת את הלהבה עד שהיא אינה יכולה לצאת ולהצית את הגז במכרה. לצידה המנורות של ג׳ורג׳ סטיבנסון ושל ויליאם קלני, שעבדו על אותה בעיה.",
        },
        alt: {
          en: "A plate with three line drawings of tall lamps side by side, each with a ring at the top for carrying and a small burner at the base.",
          he: "לוח ובו שלושה שרטוטי קו של מנורות גבוהות זו לצד זו, לכל אחת טבעת נשיאה למעלה ומבער קטן בבסיס.",
        },
      }),
    ],
    formulas: [
      {
        tex: "Q = m\\,L_f",
        text: {
          en: "The heat needed to melt a mass m of ice; for water the latent heat of fusion L_f is 334 kJ/kg. It is the test Davy's ice experiment of 1799 has to pass. His two slabs, each six inches by two by two thirds of an inch, held about 240 g of ice, so to melt them almost entirely would take about 80 kJ. Supplied in five minutes, that is some 270 W of friction between two wet pieces of ice. The water he collected was at 35 °F, above the freezing point, so heat had come in from outside. His reasoning was sound, but the experiment could not carry it.",
          he: "החום שנדרש כדי להתיך מסה m של קרח; במים החום הכמוס של ההתכה L_f הוא ⁦334 kJ/kg⁩. זה המבחן שניסוי הקרח של דייווי מ־1799 צריך לעמוד בו. בשני הלוחות שלו, כל אחד שישה אינץ׳ על שניים על שני שלישים של אינץ׳, היו כ־⁦240 g⁩ קרח, ולכן כדי להתיך אותם כמעט לגמרי דרושים כ־⁦80 kJ⁩. אם החום הזה סופק בחמש דקות, מדובר ב־⁦270 W⁩ בערך של חיכוך בין שתי חתיכות קרח רטובות. המים שאסף היו ב־⁦35 °F⁩, מעל נקודת הקיפאון, כלומר חום נכנס מבחוץ. ההיגיון שלו היה נכון, אבל הניסוי לא יכול היה לשאת אותו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      },
    ],
    links: [
      {
        url: "https://web.lemoyne.edu/GIUNTA/DAVYICE.html",
        label: { en: "Davy's Essay on Heat, Light, and the Combinations of Light, 1799: the experiments on friction", he: "המסה של דייווי על החום, האור וצירופי האור, 1799: ניסויי החיכוך" },
        publisher: "Carmen Giunta, Le Moyne College",
      },
      {
        url: "https://archive.org/details/decompositionoff00davyrich",
        label: { en: "The Decomposition of the Fixed Alkalies and Alkaline Earths: the Bakerian Lecture of 1807 on potassium and sodium", he: "פירוק האלקליות הקבועות והעפרות האלקליות: הרצאת בייקר מ־1807 על אשלגן ונתרן" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/jstor-107514",
        label: { en: "An Account of an Invention for Giving Light in Explosive Mixtures of Fire-Damp in Coal Mines, 1816", he: "דיווח על המצאה לתאורה בתערובות נפיצות של גז מכרות במכרות פחם, 1816" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.sciencehistory.org/education/scientific-biographies/humphry-davy/",
        label: { en: "Humphry Davy, a biography from the new manuscript sources", he: "האמפרי דייווי, ביוגרפיה לפי מקורות כתבי היד החדשים" },
        publisher: "Science History Institute",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/davy-humphary",
        label: { en: "Davy, Humphry, in the Dictionary of Scientific Biography", he: "דייווי, האמפרי, במילון הביוגרפיות המדעיות" },
        publisher: "Encyclopedia.com",
      },
      {
        url: "https://www.rigb.org/about-us/our-history",
        label: { en: "The history of the Royal Institution, where he worked from 1801", he: "ההיסטוריה של המכון המלכותי, שבו עבד משנת 1801" },
        publisher: "The Royal Institution",
      },
    ],
    terms: ["caloric-theory", "heat", "latent-heat-of-fusion", "latent-heat", "friction", "mechanical-equivalent-of-heat", "thermal-conduction"],
  },
  "alexis-petit": {
    figures: [
      figure("alexis-petit/machines-1818.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The paper he wrote alone", he: "המאמר שכתב לבדו" },
        caption: {
          en: "The first page of Petit's paper of 1818 in the Annales de chimie et de physique, volume 8: on the use of the principle of vis viva in calculating the effect of machines. In the opening lines he says that the theory of machines, seen from this side, has almost entirely to be created. The pages that follow treat water wheels, the expansion of a gas behind a piston, and the heat needed to make steam.",
          he: "העמוד הראשון של המאמר של פטי מ־1818, בכתב העת Annales de chimie et de physique‏, כרך 8: על השימוש בעקרון הכוח החי בחישוב הפעולה של מכונות. בשורות הפתיחה הוא כותב שתורת המכונות, מנקודת המבט הזאת, עוד צריכה להיבנות כמעט כולה. העמודים הבאים עוסקים בגלגלי מים, בהתפשטות של גז מאחורי בוכנה ובחום שנדרש כדי ליצור קיטור.",
        },
        alt: {
          en: "A printed French page numbered 287, with the heading Sur l'Emploi du principe des forces vives dans le calcul de l'effet des machines and the line Par M. Petit above a block of text.",
          he: "עמוד מודפס בצרפתית שמספרו 287, ובו הכותרת ⁦Sur l'Emploi du principe des forces vives dans le calcul de l'effet des machines⁩ והשורה ⁦Par M. Petit⁩ מעל גוש של טקסט.",
        },
        term: "vis-viva",
      }),
      figure("alexis-petit/heat-paper-1819.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Petit's name first", he: "שמו של פטי ראשון" },
        caption: {
          en: "The heading of the paper of 1819: researches on some important points of the theory of heat, by Messrs Petit and Dulong, presented to the Académie des Sciences on 12 April 1819. On the prize memoir of the year before the names stood the other way round. No portrait of Petit with a known origin was found for this page, so this printed line stands in for one.",
          he: "הכותרת של המאמר מ־1819: מחקרים על כמה נקודות חשובות בתורת החום, מאת האדונים פטי ודולון, שהוצג לפני האקדמיה למדעים ב־12 באפריל 1819. בחיבור שזכה בפרס שנה קודם לכן השמות הופיעו בסדר הפוך. לא נמצא לדף הזה דיוקן של פטי שמקורו ידוע, ולכן השורה המודפסת הזאת באה במקומו.",
        },
        alt: {
          en: "The top of a printed French page: the title Recherches sur quelques points importans de la Théorie de la Chaleur, then Par MM. Petit et Dulong, and the date 12 avril 1819 in brackets.",
          he: "החלק העליון של עמוד מודפס בצרפתית: הכותרת ⁦Recherches sur quelques points importans de la Théorie de la Chaleur⁩, אחריה ⁦Par MM. Petit et Dulong⁩, והתאריך ⁦12 avril 1819⁩ בסוגריים.",
        },
        term: "dulong-petit-law",
      }),
    ],
    formulas: [
      {
        tex: "c\\,M \\approx 3R = 24.9\\ \\mathrm{J/(mol\\,K)}",
        text: {
          en: "The Dulong–Petit law in today's form. Multiply the specific heat c of a solid element by its molar mass M and the answer is nearly the same for all of them, three times the gas constant R. Heavy atoms take less heat per gram only because a gram holds fewer of them. The law holds for most metals at room temperature. Diamond falls far below it, and so does every solid when it is cold enough.",
          he: "חוק דולון–פטי בצורה של היום. כשכופלים את החום הסגולי c של יסוד מוצק במסה המולרית M שלו, התוצאה כמעט שווה בכולם: שלוש פעמים קבוע הגזים R. אטומים כבדים קולטים פחות חום לגרם רק מפני שבגרם יש פחות מהם. החוק מתקיים ברוב המתכות בטמפרטורת החדר. יהלום נמצא הרחק מתחתיו, וכך גם כל מוצק כשקר מספיק.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      },
      {
        tex: "g M H = \\tfrac{1}{2} M V^2",
        text: {
          en: "The opening step of the paper of 1818. Lifting a mass M to a height H is an effect measured by gMH. A body that falls from H reaches a speed V with V² = 2gH, so the same effect can be written as half a vis viva, the mass times the square of the speed. Today gMH is called work, and ½MV² kinetic energy.",
          he: "הצעד הראשון במאמר מ־1818. הרמה של מסה M לגובה H היא פעולה שנמדדת ב־gMH. גוף שנופל מהגובה H מגיע למהירות V שמקיימת ⁦V² = 2gH⁩, ולכן אפשר לכתוב את אותה פעולה כחצי מהכוח החי, המסה כפול ריבוע המהירות. היום קוראים ל־gMH עבודה, ול־⁦½MV²⁩ אנרגיה קינטית.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      },
      {
        tex: "W = P\\,\\Delta V = 9.8 \\times 10^{4}\\ \\mathrm{Pa} \\times 1.7 \\times 10^{-3}\\ \\mathrm{m^3} \\approx 167\\ \\mathrm{J}",
        text: {
          en: "Petit's steam example in today's units. A gram of water becomes about 1,700 cm³ of steam at 100 °C, pushing with the pressure of a column of water 10 metres high. Pushing a piston through that volume does about 167 J of work, enough to lift 17 kilograms through one metre, which is the figure he printed. The heat spent to warm the water from 0 °C and turn it to steam is about 2,700 J, so only a sixteenth of it comes out as work.",
          he: "הדוגמה של פטי לקיטור, ביחידות של היום. גרם מים הופך לכ־1,700 סמ״ק של קיטור ב־⁦100 °C⁩, שדוחף בלחץ של עמוד מים בגובה 10 מטרים. דחיפה של בוכנה לאורך הנפח הזה עושה עבודה של כ־⁦167 J⁩, מספיק כדי להרים 17 קילוגרם לגובה מטר אחד, וזה המספר שהדפיס. החום שהושקע כדי לחמם את המים מ־⁦0 °C⁩ ולהפוך אותם לקיטור הוא כ־⁦2,700 J⁩, כך שרק חלק אחד משישה־עשר ממנו יוצא כעבודה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      },
      {
        tex: "v_{\\text{paddle}} = \\tfrac{1}{2}\\, v_{\\text{stream}}",
        text: {
          en: "A result from the same paper. A paddle wheel pushed by a stream does nothing if it stands still and nothing if it moves as fast as the water. Petit showed that it does most when the paddles move at half the speed of the stream, and that even then it uses only half of the water's vis viva. He noted that John Smeaton's experiments had given nearly the same answer.",
          he: "תוצאה מאותו מאמר. גלגל כפות שזרם דוחף אותו לא עושה דבר כשהוא עומד, ולא עושה דבר כשהוא נע במהירות של המים. פטי הראה שהוא עושה הכי הרבה כשהכפות נעות בחצי ממהירות הזרם, ושגם אז הוא מנצל רק חצי מהכוח החי של המים. הוא ציין שהניסויים של ג׳ון סמיטון נתנו כמעט אותה תשובה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      },
    ],
    table: {
      title: { en: "A short life in dates", he: "חיים קצרים בתאריכים" },
      intro: {
        en: "The ages are counted from his birthday, 2 October 1791.",
        he: "הגילים נספרים מיום הולדתו, 2 באוקטובר 1791.",
      },
      header: [
        { en: "Year", he: "שנה" },
        { en: "Age", he: "גיל" },
        { en: "What happened", he: "מה קרה" },
      ],
      rows: [
        ["1807", "16", { en: "Enters the École Polytechnique, first in the examination", he: "נכנס לאקול פוליטקניק, ראשון בבחינה" }],
        ["1809", "17", { en: "Leaves it ranked outside the list", he: "מסיים בדירוג שמחוץ לרשימה" }],
        ["1811", "20", { en: "Doctorate, on capillary action", he: "דוקטורט, על הנימיות" }],
        ["1815", "23", { en: "Professor of physics at the Polytechnique; first work with Dulong", he: "פרופסור לפיזיקה בפוליטקניק; העבודה הראשונה עם דולון" }],
        ["1818", "26", { en: "Prize of the Académie, with Dulong; the paper on machines", he: "פרס האקדמיה, עם דולון; המאמר על המכונות" }],
        ["1819", "27", { en: "The law of atomic heats, presented on 12 April", he: "חוק החום האטומי, שהוצג ב־12 באפריל" }],
        ["1820", "28", { en: "Dies in Paris on 21 June", he: "מת בפריז ב־21 ביוני" }],
      ],
    },
    links: [
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Petit/",
        label: { en: "Alexis Thérèse Petit: a biography with the school years and the family", he: "אלכסיס תרז פטי: ביוגרפיה עם שנות הלימודים והמשפחה" },
        publisher: "MacTutor, University of St Andrews",
      },
      {
        url: "https://archive.org/details/s3id13207780/page/n398/mode/1up",
        label: { en: "The paper of 1819 in the Annales de chimie et de physique, volume 10, page 395, in French", he: "המאמר של 1819 ב־Annales de chimie et de physique‏, כרך 10, עמוד 395, בצרפתית" },
        publisher: "Internet Archive, from the Wellcome Library",
      },
      {
        url: "https://web.lemoyne.edu/giunta/petit.html",
        label: { en: "The paper of 1819 in the English translation of the same year", he: "המאמר של 1819 בתרגום לאנגלית מאותה שנה" },
        publisher: "Carmen Giunta, Le Moyne College",
      },
      {
        url: "https://archive.org/details/s3id13207760/page/n290/mode/1up",
        label: { en: "The paper on machines and vis viva, Annales, volume 8, page 287, in French", he: "המאמר על מכונות ועל הכוח החי, Annales‏, כרך 8, עמוד 287, בצרפתית" },
        publisher: "Internet Archive, from the Wellcome Library",
      },
      {
        url: "https://arxiv.org/abs/1807.02270",
        label: { en: "The strange case of Dr. Petit and Mr. Dulong: the two men, the law and its data (Roberto Piazza, 2018)", he: "המקרה המוזר של ד״ר פטי ומר דולון: שני האנשים, החוק והנתונים שלו (רוברטו פיאצה, 2018)" },
        publisher: "arXiv",
      },
    ],
    terms: ["dulong-petit-law", "molar-heat-capacity", "specific-heat-capacity", "vis-viva", "work", "kinetic-energy", "thermal-expansion", "thermometer", "heat-engine"],
  },
  "julius-von-mayer": {
    figures: [
      figure("julius-von-mayer/heilbronn-monument.avif", {
        beside: "biography",
        at: 6,
        title: { en: "The monument in Heilbronn", he: "האנדרטה בהיילברון" },
        caption: {
          en: "The monument to Mayer on the market square of Heilbronn, in front of the town hall and its astronomical clock, photographed by Heinrich Schuler a few years after it was unveiled on 25 November 1892. The plinth carries only two words, Robert Mayer. The town that had seen him taken to the asylum set him in bronze fourteen years after his death.",
          he: "האנדרטה של מאייר בכיכר השוק של היילברון, מול בית העירייה והשעון האסטרונומי שלו, בצילום של היינריך שולר מהשנים הראשונות אחרי שנחנכה ב־25 בנובמבר 1892. על הכן כתובות רק שתי מילים, Robert Mayer. העיר שראתה אותו נלקח לבית החולים לחולי נפש יצקה אותו בברונזה ארבע־עשרה שנה אחרי מותו.",
        },
        alt: {
          en: "An old sepia photograph of a bronze seated figure on a tall stone plinth lettered ROBERT MAYER, with a fountain basin at its foot and a town hall with a large ornate clock behind.",
          he: "תצלום ישן בגוון חום של דמות ברונזה יושבת על כן אבן גבוה שעליו הכתובת ROBERT MAYER, לרגליו אגן של מזרקה ומאחוריו בית עירייה עם שעון גדול ומעוטר.",
        },
      }),
      figure("julius-von-mayer/mechanical-equivalent-page.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "The sentence with 365 metres", he: "המשפט עם 365 המטרים" },
        caption: {
          en: "Page 11 of The Mechanics of Heat, the collection of 1867, which reprints the paper of 1842. The second paragraph holds the whole result: with the ratio of the heat capacities of air set at 1.421, the fall of a weight from a height of about 365 m corresponds to the warming of an equal weight of water from 0° to 1°. The lines after it compare this with the best steam engines, which turn only a small part of their heat into motion.",
          he: "עמוד 11 בספר ״המכניקה של החום״, הקובץ מ־1867, שבו נדפס מחדש המאמר מ־1842. בפסקה השנייה נמצאת התוצאה כולה: כשהיחס בין קיבולי החום של האוויר נקבע כ־1.421, נפילה של משקל מגובה של כ־365 מטר שקולה לחימום של משקל שווה של מים מ־0° ל־1°. השורות שאחריה משוות זאת למנועי הקיטור הטובים ביותר, שהופכים רק חלק קטן מהחום שלהם לתנועה.",
        },
        alt: {
          en: "A printed German page numbered 11, set in roman type; near the bottom the figures 1,421 and 365 m stand out in the text.",
          he: "עמוד מודפס בגרמנית שמספרו 11, באותיות לטיניות; סמוך לתחתית בולטים בטקסט המספרים 1,421 ו־⁦365 m⁩.",
        },
        term: "mechanical-equivalent-of-heat",
      }),
    ],
    formulas: [
      {
        tex: "C_P - C_V = R",
        text: {
          en: "Mayer's relation, as it is written today for a mole of an ideal gas. Warming the gas at constant pressure takes more heat than warming it at constant volume, because the gas expands and does work on its surroundings. The difference is exactly that work, R for each kelvin. Mayer read the relation the other way round: knowing both heat capacities, he used it to find how much work a unit of heat is worth.",
          he: "הקשר של מאייר, כפי שכותבים אותו היום למול של גז אידאלי. חימום של הגז בלחץ קבוע דורש יותר חום מחימום בנפח קבוע, כי הגז מתפשט ועושה עבודה על הסביבה. ההפרש הוא בדיוק העבודה הזאת, R לכל קלווין. מאייר קרא את הקשר בכיוון ההפוך: הוא ידע את שני קיבולי החום, ומצא בעזרתם כמה עבודה שווה יחידה אחת של חום.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      },
      {
        tex: "\\frac{1033\\ \\mathrm{g} \\times \\tfrac{1}{274}\\ \\mathrm{cm}}{1.03 \\times 10^{-4}\\ \\mathrm{cal}} \\approx 365\\ \\mathrm{m}\\ \\text{per calorie and gram}",
        text: {
          en: "His calculation, printed in 1845. A cubic centimetre of air under a column of mercury 76 cm high carries 1,033 grams on each square centimetre. Warmed by one degree it expands by 1/274 of its volume and lifts that weight through 1/274 cm. The extra heat this takes, beyond warming at constant volume, he worked out as 1.03 × 10⁻⁴ calories. Dividing the work by the heat gives the height from which a gram must fall to yield one calorie.",
          he: "החישוב שלו, שנדפס ב־1845. סנטימטר מעוקב של אוויר מתחת לעמוד כספית בגובה 76 ס״מ נושא 1,033 גרם על כל סנטימטר מרובע. כשמחממים אותו במעלה אחת הוא מתפשט ב־1/274 מנפחו, ומרים את המשקל הזה לגובה של 1/274 ס״מ. את החום הנוסף שנדרש לכך, מעבר לחימום בנפח קבוע, חישב כ־⁦1.03 × 10⁻⁴⁩ קלוריות. חילוק העבודה בחום נותן את הגובה שממנו גרם אחד צריך ליפול כדי לתת קלוריה אחת.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      },
      {
        tex: "g\\,h = 9.81\\ \\mathrm{m/s^2} \\times 365\\ \\mathrm{m} \\approx 3.58\\ \\mathrm{kJ/kg}",
        text: {
          en: "The number of 1842 in today's units. A kilogram that falls 365 metres gives up about 3.58 kJ. Warming a kilogram of water by one degree really takes 4.19 kJ, which matches a fall of 427 metres. Mayer was about 15% low, because the measurements of air he used were not yet good enough. James Joule's paddle wheel, which measured the exchange directly, gave 4.16 by 1850.",
          he: "המספר מ־1842 ביחידות של היום. קילוגרם שנופל 365 מטר מוסר כ־⁦3.58 kJ⁩. חימום של קילוגרם מים במעלה אחת דורש למעשה ⁦4.19 kJ⁩, וזה מתאים לנפילה מגובה 427 מטר. מאייר קיבל ערך נמוך בכ־15%, כי מדידות האוויר שהשתמש בהן עוד לא היו טובות מספיק. גלגל הכפות של ג׳יימס ג׳ול, שמדד את ההמרה ישירות, נתן 4.16 עד 1850.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      },
      {
        tex: "\\Delta U = Q - W",
        text: {
          en: "The first law of thermodynamics, the careful form of what Mayer claimed in 1842. The energy U inside a body changes by the heat Q that enters it, less the work W that it does. Mayer's calculation also needs something he assumed without saying so: a gas that expands without pushing anything uses no heat. He knew an experiment by Joseph Louis Gay-Lussac that supported this, and cited it in 1845.",
          he: "החוק הראשון של התרמודינמיקה, הצורה הזהירה של מה שמאייר טען ב־1842. האנרגיה U שבתוך גוף משתנה בחום Q שנכנס אליו, פחות העבודה W שהוא עושה. החישוב של מאייר נשען גם על הנחה שלא אמר במפורש: גז שמתפשט בלי לדחוף דבר לא צורך חום. הוא הכיר ניסוי של ז׳וזף לואי גה־ליסאק שתמך בכך, והביא אותו ב־1845.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      },
    ],
    table: {
      title: { en: "The numbers in Mayer's calculation", he: "המספרים בחישוב של מאייר" },
      intro: {
        en: "Everything is for one cubic centimetre of air at 0 °C under one atmosphere, warmed by one degree. The last column repeats his steps with today's values.",
        he: "הכול מתייחס לסנטימטר מעוקב אחד של אוויר ב־⁦0 °C⁩ ובלחץ של אטמוספרה אחת, שמחממים במעלה אחת. הטור האחרון חוזר על הצעדים שלו עם הערכים של היום.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Mayer", he: "מאייר" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Heat to warm it at constant pressure", he: "החום לחימום בלחץ קבוע" }, "3.47 × 10⁻⁴ cal", "3.10 × 10⁻⁴ cal"],
        [{ en: "Ratio of the two heat capacities", he: "היחס בין שני קיבולי החום" }, "1.421", "1.400"],
        [{ en: "Extra heat that pays for the expansion", he: "החום הנוסף שמשלם על ההתפשטות" }, "1.03 × 10⁻⁴ cal", "0.89 × 10⁻⁴ cal"],
        [{ en: "Expansion for one degree", he: "ההתפשטות במעלה אחת" }, "1/274", "1/273"],
        [{ en: "Fall that equals one calorie for a gram", he: "הנפילה ששקולה לקלוריה אחת לגרם" }, "365 m", "427 m"],
        [{ en: "The same in joules for a calorie", he: "אותו דבר בג׳אול לקלוריה" }, "3.58", "4.19"],
      ],
    },
    links: [
      {
        url: "https://web.lemoyne.edu/giunta/mayer.html",
        label: { en: "Remarks on the Forces of Inorganic Nature: the paper of 1842 in the English translation of 1862", he: "הערות על הכוחות של הטבע הדומם: המאמר מ־1842 בתרגום לאנגלית מ־1862" },
        publisher: "Carmen Giunta, Le Moyne College",
      },
      {
        url: "https://archive.org/details/b22354797/page/n18/mode/1up",
        label: { en: "Die Mechanik der Wärme, 1867: the collected papers, open at page 11, in German", he: "Die Mechanik der Wärme‏, 1867: כל הכתבים, פתוח בעמוד 11, בגרמנית" },
        publisher: "Internet Archive, from the Royal College of Surgeons of England",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/mayer-julius-robert",
        label: { en: "Julius Robert Mayer: the life and each of his papers in detail", he: "יוליוס רוברט מאייר: חייו וכל אחד ממאמריו בפירוט" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
      {
        url: "https://www.deutsche-biographie.de/sfz59524.html",
        label: { en: "Mayer, Julius Robert von, in two German national biographies, in German", he: "Mayer, Julius Robert von, בשתי ביוגרפיות לאומיות גרמניות, בגרמנית" },
        publisher: "Deutsche Biographie",
      },
    ],
    terms: ["mechanical-equivalent-of-heat", "conservation-of-energy", "first-law-of-thermodynamics", "internal-energy", "heat", "work", "molar-heat-capacity", "calorie", "joule"],
  },
  "hermann-von-helmholtz": {
    figures: [
      figure("hermann-von-helmholtz/ophthalmoscope-plate.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The first ophthalmoscope", he: "האופתלמוסקופ הראשון" },
        caption: {
          en: "The plate of his Description of an Eye Mirror (Berlin, 1851), drawn by Helmholtz himself and engraved by Afinger. Figure 2 is the instrument, a disc on a handle that the doctor holds before his own eye. Figure 3 cuts through the disc and shows the slanting glass plates. Figure 1 is the path of the light: the flame at A, the glass at C, the patient's eye at D and the observer's eye at G. The glass throws light into the eye and lets part of what comes back through to the observer.",
          he: "הלוח מתוך ״תיאור של מראת עין״ (ברלין, 1851), שהלמהולץ שרטט בעצמו ואפינגר חרט. איור 2 הוא המכשיר, דיסקה על ידית שהרופא מחזיק מול עינו. איור 3 הוא חתך בדיסקה, ורואים בו את לוחות הזכוכית המוטים. איור 1 הוא מסלול האור: הלהבה ב־A, הזכוכית ב־C, עין החולה ב־D ועין המתבונן ב־G. הזכוכית מטילה אור לתוך העין, ומעבירה למתבונן חלק מהאור שחוזר ממנה.",
        },
        alt: {
          en: "An engraved plate with three figures: a round disc with a square window on a turned handle, a cross-section with a slanted stack of glass, and a ray diagram with two eyes and a flame.",
          he: "לוח חרוט ובו שלושה איורים: דיסקה עגולה עם חלון מרובע על ידית מחורטת, חתך עם ערימת זכוכית מוטה, ותרשים קרניים עם שתי עיניים ולהבה.",
        },
      }),
      figure("hermann-von-helmholtz/koenig-synthesiser.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A machine that builds vowels", he: "מכונה שבונה תנועות" },
        caption: {
          en: "Apparatus after Helmholtz for putting a sound together from pure tones, in the price list of the Paris maker Rudolph Koenig, 1889. Electromagnets keep ten tuning forks in motion, and each fork stands before a hollow resonator of its own pitch. A key on the small keyboard opens the resonator and lets that tone be heard. With such forks Helmholtz imitated the vowels of the human voice.",
          he: "מכשיר לפי הלמהולץ להרכבת צליל מצלילים טהורים, מתוך מחירון של היצרן הפריזאי רודולף קניג, 1889. אלקטרומגנטים מחזיקים עשרה קולנים בתנועה, וכל קולן ניצב מול מהוד חלול בגובה הצליל שלו. מקש במקלדת הקטנה פותח את המהוד ומשמיע את הצליל הזה. בעזרת קולנים כאלה חיקה הלמהולץ את התנועות של הקול האנושי.",
        },
        alt: {
          en: "An engraving of a board with ten tuning forks of falling size, each between two magnets and in front of a metal cylinder, and a keyboard of ten keys lettered Rudolph Koenig.",
          he: "תחריט של לוח ועליו עשרה קולנים בגודל הולך וקטן, כל אחד בין שני מגנטים ומול גליל מתכת, ומקלדת של עשרה מקשים עם הכיתוב Rudolph Koenig.",
        },
        term: "harmonic-series",
      }),
    ],
    formulas: [
      {
        tex: "\\tfrac12 mQ^2 - \\tfrac12 mq^2 = -\\int_r^R \\varphi\\,dr",
        text: {
          en: "The central equation of the essay of 1847, in his own letters. A particle of mass m moves from distance r, where its speed is q, to distance R, where its speed is Q, and a force φ that depends only on the distance pulls it back. What the motion loses is exactly what he called the sum of the tension forces between the two distances. We call it potential energy, and the two together never change.",
          he: "המשוואה המרכזית בחיבור מ־1847, באותיות שלו. חלקיק שמסתו m נע ממרחק r, שבו מהירותו q, למרחק R, שבו מהירותו Q, וכוח φ שתלוי רק במרחק מושך אותו בחזרה. מה שהתנועה מאבדת הוא בדיוק מה שהלמהולץ קרא לו סכום כוחות המתיחה בין שני המרחקים. אנחנו קוראים לזה אנרגיה פוטנציאלית, והסכום של שתיהן לעולם אינו משתנה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      },
      {
        tex: "\\Delta U = Q - W",
        text: {
          en: "The first law of thermodynamics, the form his principle takes for heat. The internal energy U of a body grows by the heat Q that enters and falls by the work W that the body does. Helmholtz pictured U as the motion of the smallest particles together with the tension between them. The function U itself came three years later, from Rudolf Clausius.",
          he: "החוק הראשון של התרמודינמיקה, הצורה שהעיקרון שלו לובש בשביל חום. האנרגיה הפנימית U של גוף גדלה בחום Q שנכנס אליו, וקטנה בעבודה W שהגוף עושה. הלמהולץ תיאר לעצמו את U כתנועה של החלקיקים הקטנים ביותר יחד עם המתח שביניהם. הפונקציה U עצמה באה שלוש שנים אחר כך, אצל רודולף קלאוזיוס.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      },
      {
        tex: "F = U - TS",
        text: {
          en: "The free energy of 1882. Of the energy U of a system at temperature T, the part TS is bound: it can leave only as heat. The rest, F, can be turned into work. At constant temperature and volume a reaction runs by itself only in the direction in which F falls, even when it takes in heat.",
          he: "האנרגיה החופשית מ־1882. מתוך האנרגיה U של מערכת בטמפרטורה T, החלק TS קשור: הוא יכול לצאת רק כחום. השאר, F, יכול להפוך לעבודה. בטמפרטורה ובנפח קבועים תגובה מתרחשת מעצמה רק בכיוון שבו F קטנה, גם כשהיא קולטת חום.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      },
      {
        tex: "f = \\frac{c}{2\\pi}\\sqrt{\\frac{A}{V\\ell}}",
        text: {
          en: "The tone of a Helmholtz resonator, in the form used today for a bottle. The air in the neck, of area A and effective length ℓ, is the mass, and the air in the volume V is the spring. With the speed of sound c = 343 m/s, a one-litre bottle whose neck has an area of 3 cm² and an effective length of 8 cm hums at about 106 Hz.",
          he: "הצליל של מהוד הלמהולץ, בצורה שמשתמשים בה היום לבקבוק. האוויר בצוואר, ששטחו A ואורכו האפקטיבי ℓ, הוא המסה, והאוויר בנפח V הוא הקפיץ. כשמהירות הקול היא ⁦c = 343 m/s⁩, בקבוק של ליטר אחד עם צוואר ששטחו ⁦3 cm²⁩ ואורכו האפקטיבי ⁦8 cm⁩ מזמזם בכ־⁦106 Hz⁩.",
        },
      },
      {
        tex: "\\omega A = \\text{const}",
        text: {
          en: "One of his vortex laws of 1858. Along a thin vortex tube the speed of rotation ω times the cross-section A is the same everywhere, and in a fluid without friction it stays the same in time. Where the tube is stretched and grows thin, the fluid must therefore turn faster.",
          he: "אחד מחוקי המערבולות שלו מ־1858. לאורך צינור מערבולת דק, מהירות הסיבוב ω כפול שטח החתך A זהה בכל מקום, ובנוזל בלי חיכוך היא נשארת קבועה גם בזמן. לכן במקום שבו הצינור נמתח ונעשה דק, הנוזל חייב להסתובב מהר יותר.",
        },
      },
    ],
    table: {
      title: { en: "What a unit of heat is worth, in his essay", he: "כמה שווה יחידת חום, לפי החיבור שלו" },
      intro: {
        en: "How high the heat that warms one kilogram of water by 1 °C could lift that kilogram. The first six numbers are the ones Helmholtz quoted in 1847. He warned that those from friction were probably too high and could claim no accuracy. Mayer's was added in his notes of 1881. The last column turns each into joules for a gram calorie.",
        he: "לאיזה גובה יכול החום שמחמם קילוגרם מים ב־⁦1 °C⁩ להרים את הקילוגרם הזה. ששת המספרים הראשונים הם אלה שהלמהולץ הביא ב־1847. הוא הזהיר שהמספרים מחיכוך כנראה גבוהים מדי ואינם יכולים להתיימר לדיוק. המספר של מאייר נוסף בהערות שלו מ־1881. הטור האחרון ממיר כל אחד לג׳אול לקלוריה של גרם.",
      },
      header: [
        { en: "Source", he: "מקור" },
        { en: "Height", he: "גובה" },
        { en: "J per calorie", he: "ג׳אול לקלוריה" },
      ],
      rows: [
        [{ en: "Joule, friction of water in narrow tubes", he: "ג׳ול, חיכוך של מים בצינורות צרים" }, "452 m", "4.43"],
        [{ en: "Joule, paddle wheel in water", he: "ג׳ול, גלגל כפות במים" }, "521 m", "5.11"],
        [{ en: "Joule, other experiments", he: "ג׳ול, ניסויים אחרים" }, "481 m", "4.72"],
        [{ en: "Joule, other experiments", he: "ג׳ול, ניסויים אחרים" }, "464 m", "4.55"],
        [{ en: "Joule, other experiments", he: "ג׳ול, ניסויים אחרים" }, "479 m", "4.70"],
        [{ en: "Holtzmann, from the speed of sound in gases", he: "הולצמן, ממהירות הקול בגזים" }, "374 m", "3.67"],
        [{ en: "Mayer, 1842, added in 1881", he: "מאייר, 1842, נוסף ב־1881" }, "365 m", "3.58"],
        [{ en: "Modern value", he: "הערך של היום" }, "427 m", "4.19"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/berdieerhaltun00helmuoft",
        label: { en: "Über die Erhaltung der Kraft: the essay of 1847 with his notes of 1881, in German", he: "Über die Erhaltung der Kraft‏: החיבור מ־1847 עם ההערות שלו מ־1881, בגרמנית" },
        publisher: "Internet Archive, from the University of Toronto",
      },
      {
        url: "https://archive.org/details/b22285131",
        label: { en: "Beschreibung eines Augen-Spiegels, 1851: the book of the ophthalmoscope, in German", he: "Beschreibung eines Augen-Spiegels‏, 1851: הספר על האופתלמוסקופ, בגרמנית" },
        publisher: "Internet Archive, from the Royal College of Surgeons of England",
      },
      {
        url: "https://www.whipplemuseum.cam.ac.uk/explore-whipple-collections/acoustics/hermann-von-helmholtz/helmholtzs-apparatus-synthesis-sound",
        label: { en: "Helmholtz's apparatus for the synthesis of sound", he: "המכשיר של הלמהולץ להרכבת צליל" },
        publisher: "Whipple Museum of the History of Science, Cambridge",
      },
      {
        url: "https://archive.org/details/hermannvonhelmho00koenrich",
        label: { en: "Hermann von Helmholtz by Leo Koenigsberger: the large biography, in the English edition of 1906", he: "הרמן פון הלמהולץ מאת ליאו קניגסברגר: הביוגרפיה הגדולה, במהדורה האנגלית מ־1906" },
        publisher: "Internet Archive, from the University of California",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/DSB/Helmholtz.pdf",
        label: { en: "Helmholtz: his work field by field", he: "הלמהולץ: עבודתו, תחום אחר תחום" },
        publisher: "Dictionary of Scientific Biography, on MacTutor, University of St Andrews",
      },
    ],
    terms: ["conservation-of-energy", "helmholtz-free-energy", "first-law-of-thermodynamics", "internal-energy", "perpetual-motion", "resonance", "harmonic-series", "beats", "vortex"],
  },
  "benoit-clapeyron": {
    figures: [
      figure("benoit-clapeyron/first-carnot-cycle-diagram.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Carnot's engine becomes a curve", he: "המנוע של קרנו הופך לעקומה" },
        caption: {
          en: "Figure 1 of Clapeyron's memoir, in the English translation of 1837. Volume runs along AX and pressure along AY. The gas expands from C to E at the temperature of the boiler and from E to F with no heat entering, and is then compressed from F to K at the temperature of the condenser and from K back to C. The area CEFK is the work of one cycle. The upper and lower curves are hyperbolas. For the two steep ones Clapeyron had no equation, and he said that they follow an unknown law.",
          he: "איור 1 בחיבור של קלפרון, בתרגום לאנגלית מ־1837. הנפח הוא לאורך AX והלחץ לאורך AY. הגז מתפשט מ־C ל־E בטמפרטורה של הדוד, ומ־E ל־F בלי שנכנס חום. אחר כך דוחסים אותו מ־F ל־K בטמפרטורה של המעבה, ומ־K בחזרה ל־C. השטח CEFK הוא העבודה במחזור אחד. העקומה העליונה והתחתונה הן היפרבולות. לשתי העקומות התלולות לא הייתה לקלפרון משוואה, והוא כתב שהן מצייתות לחוק לא ידוע.",
        },
        alt: {
          en: "Page 350 of a printed book with a diagram: two axes, and a narrow closed figure of four curved sides lettered C, E, F and K, with dotted lines down to the horizontal axis.",
          he: "עמוד 350 בספר מודפס ובו תרשים: שני צירים, וצורה סגורה וצרה עם ארבע צלעות עקומות המסומנות C,‏ E,‏ F ו־K, וקווים מקווקווים שיורדים אל הציר האופקי.",
        },
        term: "pv-diagram",
      }),
      figure("benoit-clapeyron/table-of-liquids.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "Four liquids test the theory", he: "ארבעה נוזלים בוחנים את התאוריה" },
        caption: {
          en: "The table on page 371 of the same translation. For ether, alcohol, water and turpentine at their boiling points it gives the rise of the vapour pressure for one degree, in atmospheres, the density of the vapour compared with air, and the latent heat of a kilogram. The last column, 1/C, follows from the other numbers. Carnot's reasoning demands that it depend on the temperature alone and not on the liquid.",
          he: "הטבלה בעמוד 371 של אותו תרגום. היא נותנת לאתר, לכוהל, למים ולטרפנטין, בנקודת הרתיחה שלהם, את העלייה של לחץ האדים במעלה אחת באטמוספרות, את צפיפות האדים ביחס לאוויר, ואת החום הכמוס של קילוגרם. הטור האחרון, ⁦1/C⁩, נובע מהמספרים האחרים. ההיסק של קרנו דורש שהוא יהיה תלוי בטמפרטורה בלבד, ולא בנוזל.",
        },
        alt: {
          en: "A printed table with the rows Sulphuric Ether, Alcohol, Water and Essence of Turpentine and five columns of numbers.",
          he: "טבלה מודפסת עם השורות Sulphuric Ether,‏ Alcohol,‏ Water ו־Essence of Turpentine וחמישה טורים של מספרים.",
        },
        term: "vapour-pressure",
      }),
    ],
    formulas: [
      {
        tex: "W = \\oint P\\,dV",
        text: {
          en: "What the diagram shows. The work of an expanding gas is the pressure added up over the change of volume, which is the area under its curve. Compressing the gas again costs the area under the lower curve. Round a whole cycle the difference is left, the area inside the loop. Clapeyron noted that running the loop backwards takes in exactly the same work.",
          he: "מה שהדיאגרמה מראה. העבודה של גז מתפשט היא הלחץ, מסוכם לאורך השינוי בנפח, כלומר השטח מתחת לעקומה שלו. דחיסת הגז בחזרה עולה את השטח שמתחת לעקומה התחתונה. במחזור שלם נשאר ההפרש, השטח שבתוך הלולאה. קלפרון ציין שהרצת הלולאה בכיוון ההפוך צורכת בדיוק אותה עבודה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      },
      {
        tex: "pv = R\\,(267 + t)",
        text: {
          en: "The gas law as he printed it in 1834, with t in degrees Celsius. Here R belongs to the particular amount of gas, not to one mole of any gas. The number 267 came from the measurements of thermal expansion then in use. Today it is 273.15, and 273.15 + t is simply the absolute temperature T, which gives PV = nRT.",
          he: "חוק הגזים כפי שהדפיס אותו ב־1834, כש־t במעלות צלזיוס. כאן R שייך לכמות המסוימת של הגז, ולא למול אחד של גז כלשהו. המספר 267 בא ממדידות ההתפשטות התרמית שהיו אז בשימוש. היום הוא 273.15, ו־⁦273.15 + t⁩ הוא פשוט הטמפרטורה המוחלטת T, וכך מתקבל ⁦PV = nRT⁩.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta v}",
        text: {
          en: "The Clausius–Clapeyron relation in its modern form: the slope of the vapour pressure, from the latent heat L and the change of volume Δv, both for a kilogram. Clapeyron had an unknown function C of the temperature where the T stands now. For water at 100 °C, L = 2.26 MJ/kg and Δv = 1.67 m³/kg give 3.6 kPa for each degree, or 1/28 of an atmosphere. The measured value in his table is 1/29.1.",
          he: "משוואת קלאוזיוס–קלפרון בצורתה המודרנית: השיפוע של לחץ האדים, מתוך החום הכמוס L והשינוי בנפח Δv, שניהם לקילוגרם. אצל קלפרון עמדה במקום של T פונקציה לא ידועה C של הטמפרטורה. במים ב־⁦100 °C⁩, הערכים ⁦L = 2.26 MJ/kg⁩ ו־⁦Δv = 1.67 m³/kg⁩ נותנים ⁦3.6 kPa⁩ לכל מעלה, כלומר ⁦1/28⁩ אטמוספרה. הערך המדוד בטבלה שלו הוא ⁦1/29.1⁩.",
        },
      },
      {
        tex: "\\frac{1}{C} = \\frac{J}{T}",
        text: {
          en: "The function he could only tabulate, as we know it now. 1/C is the most work that one unit of heat can give when it falls by one degree, and J is the mechanical equivalent of heat. It is Carnot's efficiency for a tiny step in temperature: work divided by heat equals dT/T. Clapeyron saw that the effect becomes smaller at high temperatures, though very slowly.",
          he: "הפונקציה שהוא יכול היה רק לערוך בטבלה, כפי שאנחנו מכירים אותה היום. ⁦1/C⁩ היא העבודה הגדולה ביותר שיחידת חום אחת יכולה לתת כשהיא יורדת במעלה אחת, ו־J הוא השקול המכני של החום. זו הנצילות של קרנו לצעד זעיר בטמפרטורה: העבודה חלקי החום שווה ל־⁦dT/T⁩. קלפרון ראה שההשפעה קטנה בטמפרטורות גבוהות, אבל לאט מאוד.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
      },
      {
        tex: "M_1\\ell_1 + 2M_2(\\ell_1+\\ell_2) + M_3\\ell_2 = -\\tfrac14\\left(w_1\\ell_1^3 + w_2\\ell_2^3\\right)",
        text: {
          en: "The theorem of three moments, in today's notation, for a uniform beam on level supports. M₁, M₂ and M₃ are the bending moments over three neighbouring supports, ℓ₁ and ℓ₂ the two spans between them, and w₁ and w₂ the loads on each metre. Written once for each inner support, it gives as many equations as there are unknowns. Two equal spans ℓ under a load w have −wℓ²/8 over the middle support.",
          he: "משפט שלושת המומנטים, בסימון של היום, לקורה אחידה על תומכות באותו גובה. M₁,‏ M₂ ו־M₃ הם מומנטי הכפיפה מעל שלוש תומכות סמוכות, ℓ₁ ו־ℓ₂ הם שני המפתחים שביניהן, ו־w₁ ו־w₂ הם העומסים על כל מטר. כשכותבים אותו פעם אחת לכל תומכת פנימית, מקבלים משוואות כמספר הנעלמים. בשני מפתחים שווים ℓ תחת עומס w המומנט מעל התומכת האמצעית הוא ⁦−wℓ²/8⁩.",
        },
      },
    ],
    table: {
      title: { en: "Clapeyron's function against today's", he: "הפונקציה של קלפרון מול זו של היום" },
      intro: {
        en: "The most work, in kilograms lifted one metre, from the heat that warms a kilogram of water by one degree, when that heat falls by 1 °C. Clapeyron's numbers are from 1834. The last column is 427/T, with T in kelvin. He knew neither the 427 nor the T.",
        he: "העבודה הגדולה ביותר, בקילוגרמים שמורמים לגובה מטר, מהחום שמחמם קילוגרם מים במעלה אחת, כשהחום הזה יורד ב־⁦1 °C⁩. המספרים של קלפרון הם מ־1834. הטור האחרון הוא ⁦427/T⁩, כש־T בקלווין. הוא לא הכיר לא את 427 ולא את T.",
      },
      header: [
        { en: "Found from", he: "נמצא מתוך" },
        { en: "Temperature", he: "טמפרטורה" },
        { en: "Clapeyron", he: "קלפרון" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Speed of sound in air", he: "מהירות הקול באוויר" }, "0 °C", "1.410", "1.563"],
        [{ en: "Ether vapour", he: "אדי אתר" }, "35.5 °C", "1.365", "1.383"],
        [{ en: "Alcohol vapour", he: "אדי כוהל" }, "78.8 °C", "1.208", "1.213"],
        [{ en: "Steam", he: "קיטור" }, "100 °C", "1.115", "1.144"],
        [{ en: "Turpentine vapour", he: "אדי טרפנטין" }, "156.8 °C", "1.076", "0.993"],
      ],
    },
    links: [
      {
        url: "https://www3.nd.edu/~powers/ame.20231/clapeyron1834.pdf",
        label: { en: "Mémoire sur la puissance motrice de la chaleur, 1834: the memoir with its plate, in French", he: "Mémoire sur la puissance motrice de la chaleur‏, 1834: החיבור עם לוח האיורים שלו, בצרפתית" },
        publisher: "University of Notre Dame, scan of the Bibliothèque nationale de France",
      },
      {
        url: "https://archive.org/details/scientificmemoir37tayl/page/n358/mode/1up",
        label: { en: "Memoir on the Motive Power of Heat: the English translation of 1837", he: "Memoir on the Motive Power of Heat‏: התרגום לאנגלית מ־1837" },
        publisher: "Internet Archive, from the Natural History Museum, London",
      },
      {
        url: "http://www.annales.org/archives/x/clapeyron.html",
        label: { en: "Clapeyron: his life by J. Hirsch, 1897, and his family, in French", he: "קלפרון: חייו מאת ז׳ הירש, 1897, ומשפחתו, בצרפתית" },
        publisher: "Annales des Mines",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/clapeyron-benoit-pierre-em",
        label: { en: "Clapeyron: life, railways and papers", he: "קלפרון: חייו, הרכבות והמאמרים" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
    ],
    terms: ["pv-diagram", "carnot-cycle", "clausius-clapeyron-relation", "equation-of-state", "ideal-gas-law", "latent-heat-of-vaporisation", "vapour-pressure", "heat-engine", "adiabatic-process"],
  },
  "sadi-carnot": {
    figures: [
      figure("sadi-carnot/reflexions-title-page.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The only book he published", he: "הספר היחיד שפרסם" },
        caption: {
          en: "Title page of the Réflexions, Paris, 1824. The author gives no rank or office. He is only “S. Carnot, former student of the École polytechnique”. The copy is in the Library of Catalonia in Barcelona.",
          he: "עמוד השער של ״הרהורים״, פריז, 1824. המחבר לא מציין דרגה או תפקיד. הוא רק ״S. Carnot, תלמיד לשעבר של האקול פוליטכניק״. העותק נמצא בספריית קטלוניה בברצלונה.",
        },
        alt: {
          en: "Printed French title page with the title in capitals, the author's name, the bookseller Bachelier and the year 1824.",
          he: "עמוד שער מודפס בצרפתית: הכותר באותיות גדולות, שם המחבר, שם המוכר בשלייה והשנה 1824.",
        },
        term: "heat-engine",
      }),
      figure("sadi-carnot/reflexions-plate.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The first Carnot engine", he: "מנוע קרנו הראשון" },
        caption: {
          en: "The plate at the end of the book. In Fig. 1 air is shut in the cylinder abcd under the piston cd. A is the hot body and B the cold one, and the cylinder can be set on either or on neither. The dotted lines are the heights that the piston reaches in the four steps. The book has no diagram of pressure against volume. Clapeyron drew that ten years later.",
          he: "לוח האיורים שבסוף הספר. באיור 1 אוויר כלוא בגליל abcd מתחת לבוכנה cd. ‏A הוא הגוף החם ו־B הגוף הקר, ואפשר להעמיד את הגליל על אחד מהם או על אף אחד. הקווים המקווקווים הם הגבהים שהבוכנה מגיעה אליהם בארבעת השלבים. אין בספר דיאגרמה של לחץ מול נפח. קלפרון שרטט אותה עשר שנים אחר כך.",
        },
        alt: {
          en: "Engraved plate with five small line drawings of cylinders with pistons and, under the first, two blocks lettered A and B.",
          he: "לוח מודפס עם חמישה שרטוטי קו קטנים של גלילים ובוכנות, ומתחת לראשון שני גושים המסומנים A ו־B.",
        },
        term: "carnot-cycle",
      }),
      figure("sadi-carnot/note-on-heat.avif", {
        beside: "biography",
        at: 6,
        title: { en: "“Heat is simply motive power”", he: "״החום אינו אלא כוח מניע״" },
        caption: {
          en: "Facsimile of one of his notes, bound into the same copy of the book. It begins: “La chaleur n'est autre chose que la puissance motrice”, heat is nothing other than motive power that has changed form. Lower down stands the number: one unit of motive power needs the destruction of 2.70 units of heat. The unit is a cubic metre of water raised one metre, so a kilocalorie is worth 370 kg·m.",
          he: "פקסימיליה של אחת הרשימות שלו, הכרוכה באותו עותק של הספר. היא נפתחת במילים ״La chaleur n'est autre chose que la puissance motrice״: החום אינו אלא כוח מניע ששינה צורה. בהמשך מופיע המספר: יחידה אחת של כוח מניע דורשת השמדה של 2.70 יחידות חום. היחידה היא מטר מעוקב של מים שמורם לגובה מטר, ולכן קילוקלוריה שווה ⁦370 kg·m⁩.",
        },
        alt: {
          en: "A page of quick French handwriting with crossed-out words, ending in a calculation with the numbers 20, 2.7 and 7000.",
          he: "עמוד בכתב יד צרפתי מהיר עם מילים מחוקות, שמסתיים בחישוב עם המספרים 20, 2.7 ו־7000.",
        },
        term: "mechanical-equivalent-of-heat",
      }),
    ],
    formulas: [
      {
        tex: "\\eta_{\\max} = 1 - \\frac{T_c}{T_h}",
        text: {
          en: "His result as we write it now. No engine that takes heat at the temperature T_h and gives heat up at T_c, both in kelvin, can turn a larger part of it into work. Between 600 K and 300 K the limit is 50 %. The formula is not in the book: Carnot proved that only the two temperatures count, but he had neither an absolute scale nor the idea that heat turns into work.",
          he: "התוצאה שלו כפי שאנחנו כותבים אותה היום. שום מנוע שקולט חום בטמפרטורה T_h ומוסר חום בטמפרטורה T_c, שתיהן בקלווין, לא יכול להפוך לעבודה חלק גדול יותר ממנו. בין ⁦600 K⁩ ל־⁦300 K⁩ הגבול הוא ⁦50%⁩. הנוסחה לא מופיעה בספר: קרנו הוכיח שרק שתי הטמפרטורות קובעות, אבל לא היו לו סולם מוחלט ולא הרעיון שחום הופך לעבודה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
      },
      {
        tex: "\\frac{W}{Q} = \\frac{\\Delta T}{T}",
        text: {
          en: "The same limit for a small difference of temperature ΔT. One degree is worth more when T is low. Carnot stated this in words and tested it with the few data he had. The table shows his numbers.",
          he: "אותו גבול להפרש קטן של טמפרטורה ΔT. מעלה אחת שווה יותר כש־T נמוכה. קרנו אמר זאת במילים ובדק את זה במעט הנתונים שהיו לו. הטבלה מציגה את המספרים שלו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
      },
      {
        tex: "1\\ \\text{kcal} = \\frac{1000}{2.70}\\ \\text{kg·m} \\approx 370\\ \\text{kg·m}",
        text: {
          en: "The rate of exchange between heat and work in his private notes. It is 3.6 joules for a calorie, where the modern value is 4.186. Julius von Mayer printed 365 in 1842. Carnot's figure stayed unknown until 1878.",
          he: "שער החליפין בין חום לעבודה ברשימות הפרטיות שלו. זה ⁦3.6⁩ ג׳אול לקלוריה, והערך המודרני הוא ⁦4.186⁩. יוליוס פון מאייר הדפיס 365 ב־1842. המספר של קרנו נשאר לא ידוע עד 1878.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      },
    ],
    table: {
      title: { en: "What one degree is worth, 1824", he: "כמה שווה מעלה אחת, 1824" },
      intro: {
        en: "The most work from 1000 kilocalories that fall by 1 °C, in cubic metres of water raised one metre. Carnot's numbers are from the Réflexions. The last column is 427/T, with T in kelvin at the middle of the interval.",
        he: "העבודה הגדולה ביותר מ־1000 קילוקלוריות שיורדות ב־⁦1 °C⁩, במטרים מעוקבים של מים שמורמים לגובה מטר. המספרים של קרנו הם מתוך ״הרהורים״. הטור האחרון הוא ⁦427/T⁩, כש־T בקלווין באמצע הקטע.",
      },
      header: [
        { en: "Working substance", he: "חומר העבודה" },
        { en: "Between", he: "בין" },
        { en: "Carnot", he: "קרנו" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Air", he: "אוויר" }, "1 °C, 0 °C", "1.395", "1.56"],
        [{ en: "Steam", he: "קיטור" }, "1 °C, 0 °C", "1.290", "1.56"],
        [{ en: "Alcohol vapour", he: "אדי כוהל" }, "78.7 °C, 77.7 °C", "1.230", "1.22"],
        [{ en: "Steam", he: "קיטור" }, "78 °C, 77 °C", "1.212", "1.22"],
        [{ en: "Steam", he: "קיטור" }, "100 °C, 99 °C", "1.112", "1.15"],
      ],
    },
    links: [
      {
        url: "https://www.gutenberg.org/ebooks/78610",
        label: { en: "Reflections on the Motive Power of Heat: Thurston's translation, with his brother's memoir and the notes", he: "Reflections on the Motive Power of Heat‏: התרגום של ת׳רסטון, עם תולדות חייו מאת אחיו ועם הרשימות" },
        publisher: "Project Gutenberg",
      },
      {
        url: "https://books.google.com/books?id=QX9iIWF3yOMC",
        label: { en: "Réflexions sur la puissance motrice du feu, 1824: the first edition, in French", he: "Réflexions sur la puissance motrice du feu‏, 1824: המהדורה הראשונה, בצרפתית" },
        publisher: "Google Books, from the Library of Catalonia",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/carnot-nicolas-leonard-sadi",
        label: { en: "Sadi Carnot: life, book and manuscripts", he: "סאדי קרנו: חייו, הספר וכתבי היד" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Carnot_Sadi/",
        label: { en: "Sadi Carnot: biography", he: "סאדי קרנו: ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["carnot-cycle", "carnots-theorem", "carnot-efficiency", "heat-engine", "working-substance", "reversible-process", "caloric-theory", "mechanical-equivalent-of-heat", "second-law-of-thermodynamics"],
  },
  "lazare-carnot": {
    figures: [
      figure("lazare-carnot/essai-title-page.avif", {
        beside: "biography",
        at: 2,
        title: { en: "A theory for every machine", he: "תאוריה לכל מכונה" },
        caption: {
          en: "Title page of the Essay on Machines in General, in the new edition of 1786, Dijon. The author is a captain in the Corps of Engineers and a member of the Academy of Dijon. In this copy the word “royal” in the name of the corps has been inked out.",
          he: "עמוד השער של ״מסה על המכונות בכלל״, במהדורה החדשה מ־1786, דיז׳ון. המחבר הוא סרן בחיל ההנדסה וחבר האקדמיה של דיז׳ון. בעותק הזה נמחקה בדיו המילה ״המלכותי״ משמו של החיל.",
        },
        alt: {
          en: "Printed French title page with a small ornament, library stamps and the year M. DCC. LXXXVI.",
          he: "עמוד שער מודפס בצרפתית עם עיטור קטן, חותמות ספרייה והשנה M. DCC. LXXXVI.",
        },
        term: "work",
      }),
      figure("lazare-carnot/carnot-front.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Carnot's fortress", he: "המבצר של קרנו" },
        caption: {
          en: "Plan of a front fortified by Carnot's system, from a Russian military encyclopedia of 1913. He set it out in his book on the defence of fortified places, written for Napoleon. A free-standing wall at the foot of the rampart, the Carnot wall, was built into many European fortresses in the nineteenth century.",
          he: "תוכנית של חזית מבוצרת לפי השיטה של קרנו, מתוך אנציקלופדיה צבאית רוסית מ־1913. הוא תיאר אותה בספרו על ההגנה של מקומות מבוצרים, שכתב בשביל נפוליאון. חומה עצמאית לרגלי הסוללה, חומת קרנו, נבנתה במבצרים רבים באירופה במאה ה־19.",
        },
        alt: {
          en: "Line drawing of a fortress front from above: pointed bastions and ditches one behind another, with a scale at the top.",
          he: "שרטוט קווי של חזית מבצר במבט מלמעלה: מעוזים מחודדים ותעלות זה מאחורי זה, וקנה מידה למעלה.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\tfrac12\\sum m\\,v^2 - \\tfrac12\\sum m\\,v'^2 = \\tfrac12\\sum m\\,|\\mathbf{v}-\\mathbf{v}'|^2",
        text: {
          en: "What a blow costs, for bodies that do not bounce apart. The kinetic energy that is lost equals the kinetic energy of the lost velocities: v is the velocity of each part before the impact and v′ after it. A ball that hits an equal one at rest and sticks to it loses half its energy. If the change is spread over many tiny steps the loss goes to zero, and that is his rule for a good machine.",
          he: "המחיר של מכה, לגופים שלא ניתזים זה מזה. האנרגיה הקינטית שאובדת שווה לאנרגיה הקינטית של המהירויות שאבדו: v היא המהירות של כל חלק לפני הפגיעה, ו־⁦v′⁩ אחריה. כדור שפוגע בכדור שווה לו ונח, ונדבק אליו, מאבד חצי מהאנרגיה. אם מפזרים את השינוי על הרבה צעדים זעירים, האובדן שואף לאפס, וזה הכלל שלו למכונה טובה.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
      },
      {
        tex: "W = M g H = \\tfrac12 M v^2",
        text: {
          en: "The two sides of his accounts. A weight Mg raised through a height H is what he called a moment of activity, our work. The speed v that the same weight gains by falling through H can carry it back up again. In a perfect machine the two always balance.",
          he: "שני הצדדים של החשבון שלו. משקל Mg שמורם לגובה H הוא מה שקרא לו מומנט הפעילות, ואנחנו קוראים לו עבודה. המהירות v שאותו משקל צובר כשהוא נופל מגובה H יכולה להחזיר אותו למעלה. במכונה מושלמת שני הצדדים תמיד מאוזנים.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      },
      {
        tex: "d_a + d_b + d_c = R + r",
        text: {
          en: "The theorem on triangles that has his name. The distances from the centre of the circumscribed circle to the three sides add up to the sum of the radii of the circumscribed and the inscribed circles. If the centre lies outside the triangle, the distance to the longest side counts as negative. The triangle with sides 3, 4 and 5 has distances 2, 1.5 and 0, and R + r = 2.5 + 1.",
          he: "המשפט על משולשים שנושא את שמו. המרחקים ממרכז המעגל החוסם אל שלוש הצלעות מסתכמים לסכום הרדיוסים של המעגל החוסם והמעגל החסום. אם המרכז נמצא מחוץ למשולש, המרחק אל הצלע הארוכה נחשב שלילי. במשולש שצלעותיו 3, 4 ו־5 המרחקים הם 2, ⁦1.5⁩ ו־0, ו־⁦R + r = 2.5 + 1⁩.",
        },
      },
    ],
    links: [
      {
        url: "https://gallica.bnf.fr/ark:/12148/bpt6k65435732",
        label: { en: "Essai sur les machines en général, edition of 1786, in French", he: "Essai sur les machines en général‏, מהדורת 1786, בצרפתית" },
        publisher: "Gallica, Bibliothèque nationale de France",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/carnot-lazare-nicolas-marguerite",
        label: { en: "Lazare Carnot: politics, machines and geometry", he: "לזאר קרנו: פוליטיקה, מכונות וגאומטריה" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Carnot/",
        label: { en: "Lazare Carnot: biography", he: "לזאר קרנו: ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["work", "kinetic-energy", "inelastic-collision", "conservation-of-energy", "reversible-process", "perpetual-motion", "efficiency"],
  },
  "rudolf-clausius": {
    figures: [
      figure("rudolf-clausius/the-word-entropy.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Entropy gets its name", he: "האנטרופיה מקבלת את שמה" },
        caption: {
          en: "The passage in the English edition of his memoirs, 1867. He takes the word from the Greek tropē, transformation, and forms it “so as to be as similar as possible to the word energy”. Equation (64) above it says that heat over temperature, added up along a reversible path, gives the change of S.",
          he: "הקטע במהדורה האנגלית של מאמריו, 1867. הוא לוקח את המילה מ־tropē היוונית, תמורה, ויוצר אותה כך שתהיה ״דומה ככל האפשר למילה אנרגיה״. משוואה (64) שמעליו אומרת שחום חלקי טמפרטורה, מסוכם לאורך מסלול הפיך, נותן את השינוי של S.",
        },
        alt: {
          en: "Part of a printed English page with an integral of dQ over T and a paragraph in which the word entropy is in italics.",
          he: "חלק מעמוד מודפס באנגלית, עם אינטגרל של dQ חלקי T ופסקה שבה המילה entropy מודפסת באותיות נטויות.",
        },
        term: "entropy",
      }),
      figure("rudolf-clausius/entropy-paper-1865.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "First and last page, 1865", he: "העמוד הראשון והאחרון, 1865" },
        caption: {
          en: "The paper as it appeared in the Annalen der Physik und Chemie, volume 125, after he had read it in Zurich on 24 April 1865. The last two lines of page 400 are the two laws for the whole universe: “Die Energie der Welt ist constant” and “Die Entropie der Welt strebt einem Maximum zu”.",
          he: "המאמר כפי שהופיע ב־Annalen der Physik und Chemie‏, כרך 125, אחרי שקרא אותו בציריך ב־24 באפריל 1865. שתי השורות האחרונות בעמוד 400 הן שני החוקים ליקום כולו: ״האנרגיה של היקום קבועה״ ו״האנטרופיה של היקום שואפת למקסימום״.",
        },
        alt: {
          en: "Two printed German pages side by side: the opening of the article under the journal's name, and page 400 with two numbered lines at the end.",
          he: "שני עמודים מודפסים בגרמנית זה לצד זה: פתיחת המאמר מתחת לשם כתב העת, ועמוד 400 עם שתי שורות ממוספרות בסופו.",
        },
        term: "second-law-of-thermodynamics",
      }),
    ],
    formulas: [
      {
        tex: "\\delta Q = dU + \\delta W",
        text: {
          en: "The first law as he set it up in 1850. Heat put into a body raises its energy U or leaves as work. U depends only on the state of the body, while the heat and the work each depend on the way it got there.",
          he: "החוק הראשון כפי שניסח אותו ב־1850. חום שמכניסים לגוף מעלה את האנרגיה שלו U, או יוצא כעבודה. U תלויה רק במצב של הגוף, ואילו החום והעבודה תלויים כל אחד בדרך שבה הגיע אליו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      },
      {
        tex: "dS = \\frac{\\delta Q_{\\text{rev}}}{T}",
        text: {
          en: "His definition of entropy. Take the body from one state to another reversibly, divide every bit of heat by the temperature at which it enters, and add up. The result is the same for every reversible path. One mole of an ideal gas that doubles its volume gains 5.76 J/K.",
          he: "ההגדרה שלו לאנטרופיה. מעבירים את הגוף ממצב למצב באופן הפיך, מחלקים כל כמות קטנה של חום בטמפרטורה שבה היא נכנסת, ומסכמים. התוצאה זהה בכל מסלול הפיך. מול אחד של גז אידאלי שמכפיל את נפחו מרוויח ⁦5.76 J/K⁩.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
      },
      {
        tex: "\\oint \\frac{\\delta Q}{T} \\le 0",
        text: {
          en: "The Clausius inequality. Go once round any cycle and divide each bit of heat taken in by the temperature of the reservoir that gives it. The sum is zero for a reversible cycle and negative for every other. Clausius counted heat with the opposite sign in 1854, so his sum “can only be positive”.",
          he: "אי־שוויון קלאוזיוס. עוברים פעם אחת על מחזור כלשהו ומחלקים כל כמות קטנה של חום שנקלטת בטמפרטורה של מאגר החום שנותן אותה. הסכום הוא אפס במחזור הפיך ושלילי בכל מחזור אחר. ב־1854 ספר קלאוזיוס את החום בסימן ההפוך, ולכן אצלו הסכום ״יכול להיות רק חיובי״.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
      },
      {
        tex: "P V = \\tfrac13 N m\\,\\overline{v^2}",
        text: {
          en: "Pressure from N molecules of mass m that hit the walls, in the paper of 1857. The pressure and the density of a gas are easy to measure, so the formula gives the speed of molecules that nobody could see. The table shows what he found.",
          he: "הלחץ של N מולקולות במסה m שפוגעות בדפנות, במאמר של 1857. קל למדוד את הלחץ ואת הצפיפות של גז, ולכן הנוסחה נותנת את המהירות של מולקולות שאיש לא יכול היה לראות. הטבלה מציגה מה שמצא.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      },
      {
        tex: "\\ell = \\frac{3}{4\\,n\\,\\pi d^2}",
        text: {
          en: "The mean free path as he gave it in 1858. Here n is the number of molecules in a unit of volume and d the distance between two centres at which they collide. He let all molecules move at the same speed. Maxwell's spread of speeds puts 1/√2 = 0.707 in place of 3/4. In air at room temperature and pressure the path is about 67 nanometres.",
          he: "המהלך החופשי הממוצע כפי שנתן אותו ב־1858. כאן n הוא מספר המולקולות ביחידת נפח, ו־d המרחק בין שני המרכזים שבו הן מתנגשות. הוא הניח שכל המולקולות נעות באותה מהירות. התפלגות המהירויות של מקסוול שמה ⁦1/√2 = 0.707⁩ במקום ⁦3/4⁩. באוויר בטמפרטורת החדר ובלחץ רגיל המהלך הוא בערך 67 ננומטר.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      },
      {
        tex: "\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta v}",
        text: {
          en: "The Clausius–Clapeyron relation: how steeply the boiling pressure rises with temperature. Clapeyron had an unknown function in 1834 where the T stands. Clausius put it on the new theory of heat. L is the latent heat and Δv the change of volume, both for a kilogram.",
          he: "משוואת קלאוזיוס–קלפרון: כמה תלולה העלייה של לחץ הרתיחה עם הטמפרטורה. אצל קלפרון עמדה ב־1834 פונקציה לא ידועה במקום T. קלאוזיוס ביסס אותה על תורת החום החדשה. L הוא החום הכמוס ו־Δv השינוי בנפח, שניהם לקילוגרם.",
        },
      },
    ],
    table: {
      title: { en: "How fast molecules fly, 1857", he: "כמה מהר עפות מולקולות, 1857" },
      intro: {
        en: "Speeds at the melting point of ice from the paper of 1857, in metres a second. The last column is the modern root-mean-square speed at 0 °C.",
        he: "מהירויות בנקודת ההתכה של הקרח מתוך המאמר של 1857, במטרים לשנייה. הטור האחרון הוא מהירות ה־rms המודרנית ב־⁦0 °C⁩.",
      },
      header: [
        { en: "Gas", he: "גז" },
        { en: "Clausius", he: "קלאוזיוס" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Oxygen", he: "חמצן" }, "461", "461"],
        [{ en: "Nitrogen", he: "חנקן" }, "492", "493"],
        [{ en: "Hydrogen", he: "מימן" }, "1844", "1838"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/mechanicaltheor04claugoog/page/n378/mode/1up",
        label: { en: "The Mechanical Theory of Heat, 1867: his memoirs in English, open at the word entropy", he: "The Mechanical Theory of Heat‏, 1867: מאמריו באנגלית, פתוח במקום שבו מופיעה המילה אנטרופיה" },
        publisher: "Internet Archive",
      },
      {
        url: "https://web.lemoyne.edu/GIUNTA/CLAUSIUS57.html",
        label: { en: "On the nature of the motion which we call heat, 1857, in English", he: "On the nature of the motion which we call heat‏, 1857, באנגלית" },
        publisher: "Classic Chemistry, Le Moyne College",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/clausius-rudolf",
        label: { en: "Rudolf Clausius: life and papers", he: "רודולף קלאוזיוס: חייו ומאמריו" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Clausius/",
        label: { en: "Rudolf Clausius: biography", he: "רודולף קלאוזיוס: ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["entropy", "clausius-inequality", "clausius-statement", "second-law-of-thermodynamics", "internal-energy", "first-law-of-thermodynamics", "mean-free-path", "clausius-clapeyron-relation", "kinetic-theory"],
  },
  "max-planck": {
    figures: [
      figure("max-planck/second-law-1897.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The second law in one sentence", he: "החוק השני במשפט אחד" },
        caption: {
          en: "Page 80 of Planck's Lectures on Thermodynamics, first edition, 1897. The words in quotation marks are his starting point: no engine that works in cycles can do nothing except raise a weight and cool a heat reservoir. The lines that follow add that such an engine would be motor and refrigerator at once. It would not contradict the conservation of energy, yet it would supply work for nothing, from the heat of the ground, the air and the sea.",
          he: "עמוד 80 ב״הרצאות על תרמודינמיקה״ של פלאנק, במהדורה הראשונה מ־1897. המילים שבמירכאות הן נקודת המוצא שלו: שום מכונה שפועלת במחזורים לא יכולה רק להרים משקולת ולקרר מאגר חום. השורות הבאות מוסיפות שמכונה כזאת הייתה מנוע ומקרר בבת אחת. היא לא הייתה סותרת את שימור האנרגיה, אבל הייתה מספקת עבודה בחינם, מהחום של הקרקע, האוויר והים.",
        },
        alt: {
          en: "The upper half of a printed German page, headed Der zweite Hauptsatz der Wärmetheorie, with the start of section 116.",
          he: "חצי עליון של עמוד מודפס בגרמנית, שכותרתו Der zweite Hauptsatz der Wärmetheorie, עם תחילת סעיף 116.",
        },
        term: "kelvin-planck-statement",
      }),
      figure("max-planck/constants-1906.avif", {
        beside: "formulas",
        at: 5,
        title: { en: "h, k and the entropy", he: "h,‏ k והאנטרופיה" },
        caption: {
          en: "Page 162 of Planck's Lectures on the Theory of Heat Radiation, 1906. Equation 252 gives h and k, both found from measurements of radiation. The text says that the physical meaning of h will need much more research. Equation 253 then puts the number into Boltzmann's relation between entropy S and probability W, and Planck calls it the most general definition of entropy so far.",
          he: "עמוד 162 ב״הרצאות על התאוריה של קרינת החום״ של פלאנק, 1906. משוואה 252 נותנת את h ואת k, ששניהם נמצאו ממדידות של קרינה. בטקסט כתוב שהמשמעות הפיזיקלית של h עוד תדרוש מחקר רב. אחר כך משוואה 253 מציבה את המספר בקשר של בולצמן בין האנטרופיה S להסתברות W, ופלאנק קורא לה ההגדרה הכללית ביותר של אנטרופיה שיש עד כה.",
        },
        alt: {
          en: "The upper half of a printed German page, headed Entropie und Wahrscheinlichkeit, with the numbered equations 252 and 253.",
          he: "חצי עליון של עמוד מודפס בגרמנית, שכותרתו Entropie und Wahrscheinlichkeit, עם המשוואות הממוספרות 252 ו־253.",
        },
        term: "planck-constant",
      }),
    ],
    formulas: [
      {
        tex: "W_{\\text{cycle}} \\le 0 \\quad \\text{(one reservoir)}",
        text: {
          en: "His sentence of 1897 as a formula. W is the work an engine gives in one complete cycle while it exchanges heat with a single reservoir. It can take in work and turn it into heat, as friction does, but it can never give any. To gain work, an engine needs a second, colder place to leave part of the heat.",
          he: "המשפט שלו מ־1897 כנוסחה. W היא העבודה שמנוע נותן במחזור שלם אחד, כשהוא מחליף חום עם מאגר אחד בלבד. הוא יכול לקלוט עבודה ולהפוך אותה לחום, כמו שעושה חיכוך, אבל לעולם לא יכול לתת עבודה. כדי להרוויח עבודה, המנוע צריך מקום שני, קר יותר, שבו ישאיר חלק מהחום.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
      },
      {
        tex: "\\Delta S_{\\text{total}} \\ge 0",
        text: {
          en: "What he derived from it. It is impossible, he wrote, to lower the entropy of a system of bodies without leaving changes in other bodies. Add up the entropy of everything that takes part and the sum never falls. It stays the same only in a process that can be completely undone, and he noted that no real process is of that kind.",
          he: "מה שגזר מתוכו. אי אפשר, כתב, להקטין את האנטרופיה של מערכת גופים בלי להשאיר שינויים בגופים אחרים. סכמו את האנטרופיה של כל מה שמשתתף, והסכום לעולם לא יורד. הוא נשאר קבוע רק בתהליך שאפשר לבטל לגמרי, ופלאנק העיר ששום תהליך ממשי אינו כזה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
      },
      {
        tex: "\\Psi = S - \\frac{U + pV}{T}",
        text: {
          en: "The function he used for chemical equilibrium. At a fixed temperature and pressure Ψ can only grow, and at equilibrium it is as large as it can be. It counts the entropy of the system and of its surroundings together. In today's notation it is −G/T, where G is the free energy of Gibbs.",
          he: "הפונקציה שבה השתמש לשיווי משקל כימי. בטמפרטורה ובלחץ קבועים Ψ יכולה רק לגדול, ובשיווי משקל היא גדולה ככל האפשר. היא סופרת יחד את האנטרופיה של המערכת ושל הסביבה. בסימון של היום זה ⁦−G/T⁩, כש־G היא האנרגיה החופשית של גיבס.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      },
      {
        tex: "E = h\\nu",
        text: {
          en: "The energy element of 14 December 1900. An oscillator of frequency ν can take part in the count only with whole portions of this size. At a frequency of 5 × 10¹⁴ Hz, in visible light, one portion is 3.3 × 10⁻¹⁹ J, about 80 times the thermal energy kT at room temperature. That is why a warm stone does not shine.",
          he: "יסוד האנרגיה מ־14 בדצמבר 1900. מתנד בתדירות ν נכנס לספירה רק עם מנות שלמות בגודל הזה. בתדירות של ⁦5 × 10¹⁴ Hz⁩, באור הנראה, מנה אחת היא ⁦3.3 × 10⁻¹⁹ J⁩, בערך פי 80 מהאנרגיה התרמית ⁦kT⁩ בטמפרטורת החדר. לכן אבן חמימה אינה זוהרת.",
        },
        topic: { branchSlug: "quantum", topicSlug: "black-body-radiation" },
      },
      {
        tex: "u(\\nu, T) = \\frac{8\\pi h\\nu^3}{c^3}\\,\\frac{1}{e^{h\\nu/kT} - 1}",
        text: {
          en: "His law for the radiation in a hot cavity: the energy in each cubic metre for each unit of frequency. At low frequencies it agrees with classical physics. At high ones the portions hν are too large for the heat to supply, and the radiation dies away. The formula of October 1900 had this form before he knew the reason for it.",
          he: "החוק שלו לקרינה בחלל חם: האנרגיה בכל מטר מעוקב לכל יחידת תדירות. בתדירויות נמוכות הוא מתאים לפיזיקה הקלאסית. בגבוהות המנות ⁦hν⁩ גדולות מכדי שהחום יספק אותן, והקרינה דועכת. לנוסחה של אוקטובר 1900 הייתה הצורה הזאת עוד לפני שידע את הסיבה לה.",
        },
        topic: { branchSlug: "quantum", topicSlug: "black-body-radiation" },
      },
      {
        tex: "S = k \\ln W",
        text: {
          en: "Boltzmann's idea in Planck's hand: the entropy S of a state grows with the logarithm of W, the number of arrangements that make it up. He needed it to count his energy elements, and he was the one who gave the constant k a number. In 1906 he printed the relation with 1.346 × 10⁻¹⁶ erg per degree, 2.5 per cent below today's value.",
          he: "הרעיון של בולצמן בכתיבה של פלאנק: האנטרופיה S של מצב גדלה עם הלוגריתם של W, מספר הסידורים שמרכיבים אותו. הוא נזקק לו כדי לספור את יסודות האנרגיה, והוא זה שנתן לקבוע k מספר. ב־1906 הדפיס את הקשר עם ⁦1.346 × 10⁻¹⁶⁩ ארג למעלה, 2.5 אחוזים מתחת לערך של היום.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
      },
    ],
    table: {
      title: { en: "Constants of nature from the light of a hot body", he: "קבועי טבע מתוך האור של גוף חם" },
      intro: {
        en: "Planck's numbers are those of his book of 1906, pages 162 and following, changed here to today's units. All of them come from two measured properties of black-body radiation and the known behaviour of gases. The modern values are those in use since 2019.",
        he: "המספרים של פלאנק הם מספרו מ־1906, עמוד 162, ביחידות של היום. כולם באים משתי תכונות מדודות של קרינת גוף שחור ומההתנהגות המוכרת של גזים. הערכים המודרניים הם אלה שבשימוש מאז 2019.",
      },
      header: [
        { en: "Constant", he: "הקבוע" },
        { en: "Planck, 1906", he: "פלאנק, 1906" },
        { en: "Today", he: "היום" },
        { en: "Difference", he: "ההפרש" },
      ],
      rows: [
        [{ en: "Planck's constant h", he: "קבוע פלאנק h" }, "6.548 × 10⁻³⁴ J·s", "6.626 × 10⁻³⁴ J·s", "−1.2 %"],
        [{ en: "Boltzmann's constant k", he: "קבוע בולצמן k" }, "1.346 × 10⁻²³ J/K", "1.381 × 10⁻²³ J/K", "−2.5 %"],
        [{ en: "Molecules in a mole", he: "מולקולות במול" }, "6.175 × 10²³", "6.022 × 10²³", "+2.5 %"],
        [{ en: "Molecules in 1 cm³ of gas at 0 °C and 1 atm", he: "מולקולות ב־⁦1 cm³⁩ של גז ב־⁦0 °C⁩ וב־⁦1 atm⁩" }, "2.76 × 10¹⁹", "2.687 × 10¹⁹", "+2.7 %"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/vorlesungenbert00plangoog",
        label: { en: "Vorlesungen über Thermodynamik, first edition, 1897, in German", he: "Vorlesungen über Thermodynamik‏, המהדורה הראשונה, 1897, בגרמנית" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.gutenberg.org/ebooks/50880",
        label: { en: "Treatise on Thermodynamics: the same book in English", he: "Treatise on Thermodynamics‏: אותו ספר באנגלית" },
        publisher: "Project Gutenberg",
      },
      {
        url: "https://archive.org/details/uberdietheoewarm00planrich",
        label: { en: "Vorlesungen über die Theorie der Wärmestrahlung, 1906, in German", he: "Vorlesungen über die Theorie der Wärmestrahlung‏, 1906, בגרמנית" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1918/planck/lecture/",
        label: { en: "Planck's Nobel lecture: how he came to the quantum", he: "הרצאת הנובל של פלאנק: איך הגיע לקוונט" },
        publisher: "The Nobel Prize",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Planck/",
        label: { en: "Max Planck: a biography", he: "מקס פלאנק: ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["kelvin-planck-statement", "planck-constant", "planck-radiation-law", "second-law-of-thermodynamics", "entropy", "black-body", "irreversible-process", "boltzmann-constant", "perpetual-motion"],
  },
  "nikolaus-otto": {
    figures: [
      figure("nikolaus-otto/atmospheric-engine.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The atmospheric gas engine", he: "מנוע הגז האטמוספרי" },
        caption: {
          en: "An engine by Otto and Langen in a Danish collection of old engines. The tall column is the cylinder. A burning charge of gas throws the piston up it, and the piston carries a toothed rack. On the way down, pushed by the air outside, the rack turns the gear wheels and the flywheel at the top.",
          he: "מנוע של אוטו ולנגן באוסף דני של מנועים ישנים. העמוד הגבוה הוא הצילינדר. מטען גז בוער זורק בו את הבוכנה כלפי מעלה, והבוכנה נושאת פס שיניים. בדרך למטה, כשהאוויר בחוץ דוחף, הפס מסובב את גלגלי השיניים ואת גלגל התנופה שלמעלה.",
        },
        alt: {
          en: "A tall iron engine with an upright column, a large spoked flywheel at the top and gear wheels behind it.",
          he: "מנוע ברזל גבוה עם עמוד זקוף, גלגל תנופה גדול עם חישורים בראשו וגלגלי שיניים מאחוריו.",
        },
      }),
      figure("nikolaus-otto/deutz-engine-1876.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The four-stroke engine from Deutz", he: "מנוע ארבע הפעימות מדויץ" },
        caption: {
          en: "An early four-stroke Otto engine, 1876/77. The Gasmotoren-Fabrik Deutz built it, and it is now in the Deutsches Museum in Munich. The cylinder lies flat. The piston does work in only one stroke out of four, so the heavy flywheel must carry it through the other three. The rubber bag evens out the flow of gas from the mains.",
          he: "מנוע אוטו מוקדם בעל ארבע פעימות, 1876/77. ⁦Gasmotoren-Fabrik Deutz⁩ בנתה אותו, והוא נמצא היום במוזאון הגרמני במינכן. הצילינדר שוכב. הבוכנה עושה עבודה רק בפעימה אחת מתוך ארבע, ולכן גלגל התנופה הכבד צריך לשאת אותה דרך שלוש האחרות. שק הגומי מאזן את זרימת הגז מהרשת.",
        },
        alt: {
          en: "A horizontal engine on a stone base in a museum, with a large spoked flywheel at one end and a dark rubber gas bag beside the cylinder.",
          he: "מנוע אופקי על בסיס אבן במוזאון, עם גלגל תנופה גדול בעל חישורים בקצה אחד ושק גז כהה מגומי ליד הצילינדר.",
        },
        term: "otto-cycle",
      }),
      figure("nikolaus-otto/patent-1877-charge.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The layered charge, drawn as dots", he: "המטען המרובד, מצויר בנקודות" },
        caption: {
          en: "Figure 1 of Otto's American patent 194,047, dated 14 August 1877. The dots between the piston B and the bottom of the cylinder stand for the particles of gas, close together near the inlet and thin next to the piston. Otto believed that this layering made the burning gentle and saved the gas. The saving came from the compression.",
          he: "איור 1 בפטנט האמריקני 194,047 של אוטו, מ־14 באוגוסט 1877. הנקודות בין הבוכנה B לתחתית הצילינדר מייצגות את חלקיקי הגז, צפופים ליד הכניסה ודלילים ליד הבוכנה. אוטו האמין שהריבוד הזה עושה את הבעירה עדינה וחוסך גז. החיסכון בא מהדחיסה.",
        },
        alt: {
          en: "A patent drawing of an upright cylinder in section with a piston inside it. The space under the piston is filled with dots that become denser towards the bottom.",
          he: "שרטוט פטנט של צילינדר זקוף בחתך ובתוכו בוכנה. החלל שמתחת לבוכנה מלא נקודות שנעשות צפופות יותר לכיוון התחתית.",
        },
      }),
    ],
    formulas: [
      {
        tex: "r = \\frac{V_{\\max}}{V_{\\min}}",
        text: {
          en: "The compression ratio: the volume of the gas with the piston fully out, divided by the volume with the piston fully in. The engine tested at Deutz in 1881 had a compression space of 4,770 cm³, and its piston swept 7,888 cm³ more. So r = 12,658/4,770 = 2.65. It is a ratio of volumes, not of pressures.",
          he: "יחס הדחיסה: נפח הגז כשהבוכנה בחוץ עד הסוף, חלקי הנפח כשהיא בפנים עד הסוף. במנוע שנבדק בדויץ ב־1881 היה נפח הדחיסה ⁦4,770 cm³⁩, והבוכנה עברה עוד ⁦7,888 cm³⁩. לכן ⁦r = 12,658/4,770 = 2.65⁩. זה יחס של נפחים, לא של לחצים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
      },
      {
        tex: "\\eta = 1 - r^{\\,1-\\gamma}",
        text: {
          en: "The efficiency of the ideal Otto cycle, with γ = 1.4 for air. It depends on the compression alone, not on how much gas is burned. For r = 2.65 it gives 32 per cent. The real engine of 1881 reached 16, because heat escaped into the cylinder walls and the burning took time.",
          he: "הנצילות של מחזור אוטו האידאלי, עם ⁦γ = 1.4⁩ לאוויר. היא תלויה רק בדחיסה, ולא בכמות הגז שנשרף. עבור ⁦r = 2.65⁩ מתקבלים 32 אחוזים. המנוע הממשי מ־1881 הגיע ל־16, כי חום ברח לדפנות הצילינדר והבעירה ארכה זמן.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
      },
      {
        tex: "T_2 = T_1\\, r^{\\,\\gamma-1}",
        text: {
          en: "How hot the mixture becomes when it is squeezed quickly, before anything burns. Starting at 20 °C, or 293 K, a ratio of 2.65 brings it to about 433 K, which is 160 °C. That is too cool to light coal gas, so Otto's engine carried a small flame in through a slide at the right moment.",
          he: "כמה מתחממת התערובת כשדוחסים אותה מהר, לפני שמשהו בוער. מ־⁦20 °C⁩, כלומר ⁦293 K⁩, יחס של 2.65 מביא אותה לכ־⁦433 K⁩, שהם ⁦160 °C⁩. זה קר מדי להצתת גז פחם, ולכן המנוע של אוטו הכניס להבה קטנה דרך מגלש ברגע הנכון.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      },
      {
        tex: "W = \\oint P\\,dV",
        text: {
          en: "What Rings's first diagram of May 1876 showed. The pressure in the cylinder, drawn against the volume, makes a closed loop, and the area inside it is the work of one cycle. Engineers call it the indicated work. The brake on the shaft measures less, since the engine must also overcome its own friction.",
          he: "מה שהראתה הדיאגרמה הראשונה של רינגס ממאי 1876. הלחץ בצילינדר, משורטט מול הנפח, יוצר לולאה סגורה, והשטח שבתוכה הוא העבודה של מחזור אחד. המהנדסים קוראים לה העבודה האינדיקטורית. הבלם על הציר מודד פחות, כי המנוע צריך להתגבר גם על החיכוך של עצמו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      },
    ],
    table: {
      title: { en: "More compression, more work", he: "יותר דחיסה, יותר עבודה" },
      intro: {
        en: "Otto engines built by Deutz and by its British licensee Crossley. The ratio comes from the measured volumes. The ideal value is that of the formula above for air, and the measured one is the share of the gas's heat that became work on the piston. The first row is Slaby's test, the others are from Clerk.",
        he: "מנועי אוטו שנבנו בדויץ ואצל בעלת הרישיון הבריטית, קרוסלי. היחס מחושב מהנפחים שנמדדו. הערך האידאלי הוא של הנוסחה שלמעלה עבור אוויר, והערך הנמדד הוא החלק מחום הגז שהפך לעבודה על הבוכנה. השורה הראשונה היא מהבדיקה של סלבי, והאחרות מקלרק.",
      },
      header: [
        { en: "Engine", he: "המנוע" },
        { en: "Compression ratio", he: "יחס הדחיסה" },
        { en: "Ideal", he: "אידאלי" },
        { en: "Measured", he: "נמדד" },
      ],
      rows: [
        [{ en: "Deutz, 1881", he: "דויץ, 1881" }, "2.65", "32 %", "16 %"],
        [{ en: "Crossley, 1882", he: "קרוסלי, 1882" }, "2.7", "33 %", "17 %"],
        [{ en: "Crossley, 1888", he: "קרוסלי, 1888" }, "3.5", "40 %", "21 %"],
        [{ en: "Crossley, 1894", he: "קרוסלי, 1894" }, "3.9", "43 %", "25 %"],
      ],
    },
    links: [
      {
        url: "https://patents.google.com/patent/US194047A/en",
        label: { en: "US patent 194,047 of 1877: drawings and full text", he: "פטנט אמריקני 194,047 מ־1877: שרטוטים וטקסט מלא" },
        publisher: "Google Patents",
      },
      {
        url: "https://www.deutsche-biographie.de/sfz74255.html",
        label: { en: "Otto: two biographies, of 1906 and 1999, in German", he: "אוטו: שתי ביוגרפיות, מ־1906 ומ־1999, בגרמנית" },
        publisher: "Deutsche Biographie",
      },
      {
        url: "https://archive.org/details/gasoilengine00clerrich/page/n392/mode/1up",
        label: { en: "Dugald Clerk, The Gas and Oil Engine: the table of efficiencies", he: "דוגלד קלרק, The Gas and Oil Engine‏: טבלת הנצילויות" },
        publisher: "Internet Archive, from the University of California",
      },
      {
        url: "https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/otto-nikolaus-august-1832-1891",
        label: { en: "Otto: his engines and the patent case", he: "אוטו: המנועים שלו ומשפט הפטנט" },
        publisher: "Macmillan Encyclopedia of Energy, on Encyclopedia.com",
      },
    ],
    terms: ["otto-cycle", "heat-engine", "efficiency", "adiabatic-process", "isochoric-process", "pv-diagram", "working-substance"],
  },
  "rudolf-diesel": {
    figures: [
      figure("rudolf-diesel/ideal-diagram-1893.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The engine as Diesel first planned it", he: "המנוע כפי שדיזל תכנן אותו בתחילה" },
        caption: {
          en: "Plate I of Diesel's book of 1893: pressure against volume. The scale is in atmospheres. Figure 1, the upper loop, is the perfect engine, which climbs to 250 atmospheres. Figure 2, the lower one, is a simpler version. The work of a cycle is the shaded area, and it is a thin sliver between two steep curves. Even a little friction would have used it up.",
          he: "לוח I בספר של דיזל מ־1893: לחץ מול נפח. קנה המידה הוא באטמוספרות. איור 1, הלולאה העליונה, הוא המנוע המושלם, שמטפס ל־250 אטמוספרות. איור 2, התחתונה, הוא גרסה פשוטה יותר. העבודה של מחזור היא השטח המקווקו, והוא רצועה דקה בין שתי עקומות תלולות. גם חיכוך קטן היה בולע אותה.",
        },
        alt: {
          en: "A printed plate titled Indicator Diagramm with two graphs on squared paper. In each a narrow shaded loop falls steeply from a great height and flattens out.",
          he: "לוח מודפס שכותרתו Indicator Diagramm ובו שני גרפים על נייר משבצות. בכל אחד לולאה צרה ומקווקוות יורדת בתלילות מגובה רב ומשתטחת.",
        },
        term: "pv-diagram",
      }),
      figure("rudolf-diesel/engine-1897.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The engine of 1897", he: "המנוע מ־1897" },
        caption: {
          en: "The third test engine from Augsburg. It is now in the Deutsches Museum in Munich. It has one upright cylinder and gives 20 horsepower, or 14.7 kW, from a swept volume of 19.6 litres. The tall bottle beside it holds the compressed air that blows the fuel into the cylinder and starts the engine.",
          he: "מנוע הניסוי השלישי מאוגסבורג, היום במוזאון הגרמני במינכן. יש לו צילינדר זקוף אחד, והוא נותן 20 כוחות סוס, כלומר ⁦14.7 kW⁩, מנפח של 19.6 ליטר. הבקבוק הגבוה שלידו מכיל את האוויר הדחוס שמזריק את הדלק לצילינדר ומתניע את המנוע.",
        },
        alt: {
          en: "A tall dark engine on a stepped stone base in a museum hall, with a flywheel low at its side and a narrow gas bottle standing next to it.",
          he: "מנוע גבוה וכהה על בסיס אבן מדורג באולם של מוזאון, עם גלגל תנופה נמוך בצידו ובקבוק גז צר שעומד לידו.",
        },
        term: "diesel-cycle",
      }),
    ],
    formulas: [
      {
        tex: "\\eta_{\\text{Carnot}} = 1 - \\frac{T_c}{T_h}",
        text: {
          en: "The limit he set out to reach. Burning at 800 °C, or 1073 K, and starting from air at 293 K, Carnot's formula gives 1 − 293/1073 = 0.727. His own calculation of 1893 for the planned engine came to 0.730. The small excess comes from the gases of the fuel. The engine he built reached about a third of that.",
          he: "הגבול שיצא להשיג. כשהבעירה ב־⁦800 °C⁩, כלומר ⁦1073 K⁩, והאוויר נכנס ב־⁦293 K⁩, הנוסחה של קרנו נותנת ⁦1 − 293/1073 = 0.727⁩. החישוב שלו מ־1893 למנוע המתוכנן נתן 0.730. העודף הקטן בא מהגזים של הדלק. המנוע שבנה הגיע לכשליש מזה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
      },
      {
        tex: "T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{(\\gamma-1)/\\gamma}",
        text: {
          en: "How squeezing makes air hot enough to light the fuel. Air at 293 K that is compressed quickly from 1 to 35 atmospheres, with γ = 1.4, reaches about 810 K, or 540 °C. Its volume shrinks to one thirteenth. In a real cylinder some heat is lost to the walls, and the air is a little cooler.",
          he: "איך דחיסה מחממת אוויר מספיק להצתת הדלק. אוויר ב־⁦293 K⁩ שנדחס מהר מאטמוספרה אחת ל־35, עם ⁦γ = 1.4⁩, מגיע לכ־⁦810 K⁩, שהם ⁦540 °C⁩. הנפח שלו קטן פי 13. בצילינדר ממשי חלק מהחום אובד לדפנות, והאוויר קצת פחות חם.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      },
      {
        tex: "\\eta = 1 - r^{\\,1-\\gamma}\\,\\frac{\\rho^{\\gamma} - 1}{\\gamma(\\rho - 1)}",
        text: {
          en: "The efficiency of the ideal cycle that bears his name today, in which the fuel burns at constant pressure. r is the compression ratio and ρ says by what factor the gas expands while it burns. The longer it burns, the larger ρ and the lower the efficiency. With r = 13 and ρ = 2 it is 58 per cent.",
          he: "הנצילות של המחזור האידאלי שנושא היום את שמו, שבו הדלק בוער בלחץ קבוע. r הוא יחס הדחיסה, ו־ρ אומר פי כמה מתפשט הגז בזמן הבעירה. ככל שהבעירה ארוכה יותר, ρ גדול יותר והנצילות קטנה יותר. עם ⁦r = 13⁩ ו־⁦ρ = 2⁩ היא 58 אחוזים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
      },
      {
        tex: "\\eta_{\\text{eff}} = \\frac{W_{\\text{shaft}}}{m\\,H}",
        text: {
          en: "What Schröter measured: the work at the shaft divided by the heat of the fuel, its mass m times its heating value H. In one hour the engine burned 0.238 kg of petroleum of 10,206 kcal/kg for each horsepower. That is 2,429 kcal of heat for a horsepower-hour of work, worth about 636 kcal, or 26.2 per cent.",
          he: "מה ששרטר מדד: העבודה על הציר חלקי החום של הדלק, כלומר המסה שלו m כפול ערך ההיסק H. בשעה אחת שרף המנוע ⁦0.238 kg⁩ נפט של ⁦10,206 kcal/kg⁩ לכל כוח סוס. אלה ⁦2,429 kcal⁩ של חום עבור כוח סוס־שעה של עבודה, ששווה כ־⁦636 kcal⁩, כלומר 26.2 אחוזים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
      },
    ],
    table: {
      title: { en: "Engines compared in 1897", he: "השוואת מנועים ב־1897" },
      intro: {
        en: "The share of the fuel's heat that reached the shaft as work. The steam engines are from the table in Diesel's lecture and include the losses of the boiler. The diesel rows are Schröter's runs of February 1897. At half load the figure is the mean of two runs.",
        he: "החלק מחום הדלק שהגיע לציר כעבודה. מנועי הקיטור הם מהטבלה שבהרצאה של דיזל, וההפסדים של הדוד כלולים בהם. שורות הדיזל הן ההרצות של שרטר מפברואר 1897. בחצי עומס המספר הוא הממוצע של שתי הרצות.",
      },
      header: [
        { en: "Engine", he: "המנוע" },
        { en: "Power", he: "הספק" },
        { en: "Efficiency", he: "נצילות" },
      ],
      rows: [
        [{ en: "Steam, triple expansion", he: "קיטור, התפשטות משולשת" }, "700 hp", "12.1 %"],
        [{ en: "Steam, superheated to 350 °C", he: "קיטור, מחומם ל־⁦350 °C⁩" }, "76 hp", "13.1 %"],
        [{ en: "Diesel, full load, 172 turns a minute", he: "דיזל, עומס מלא, 172 סיבובים בדקה" }, "19.9 hp", "25.2 %"],
        [{ en: "Diesel, full load, 154 turns a minute", he: "דיזל, עומס מלא, 154 סיבובים בדקה" }, "17.8 hp", "26.2 %"],
        [{ en: "Diesel, half load", he: "דיזל, חצי עומס" }, "9.7 hp", "22.4 %"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/11650204bsb",
        label: { en: "Theorie und Konstruktion eines rationellen Wärmemotors, 1893, with its plates, in German", he: "Theorie und Konstruktion eines rationellen Wärmemotors‏, 1893, עם הלוחות, בגרמנית" },
        publisher: "Internet Archive, from the Bayerische Staatsbibliothek",
      },
      {
        url: "https://archive.org/details/dieselsrational00diesgoog",
        label: { en: "Diesel's Rational Heat Motor: the lecture of 1897 and Schröter's report", he: "Diesel's Rational Heat Motor‏: ההרצאה מ־1897 והדוח של שרטר" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.deutsche-biographie.de/sfz69644.html",
        label: { en: "Diesel: his life, by his son Eugen, in German", he: "דיזל: חייו, מאת בנו אויגן, בגרמנית" },
        publisher: "Deutsche Biographie",
      },
      {
        url: "https://spectrum.ieee.org/the-diesel-engine-at-120",
        label: { en: "The diesel engine at 120: the test of 1897 and what came of it", he: "מנוע הדיזל בן 120: הבדיקה מ־1897 ומה שבא אחריה" },
        publisher: "IEEE Spectrum",
      },
    ],
    terms: ["diesel-cycle", "heat-engine", "efficiency", "carnot-cycle", "carnot-efficiency", "adiabatic-process", "isobaric-process", "pv-diagram"],
  },
  "josef-loschmidt": {
    figures: [
      figure("josef-loschmidt/formulas-1861.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Molecules as touching circles, 1861", he: "מולקולות כעיגולים נוגעים, 1861" },
        caption: {
          en: "The first plate of Chemische Studien, with drawings 1 to 60. A plain circle is carbon, a small one hydrogen, a double ring oxygen. Number 3 is methane, 4 carbon dioxide, 6 methyl alcohol and 19 ordinary alcohol. In number 56, ethylene, two strokes cross the place where the carbons overlap: a double bond. In number 59, acetylene, there are three.",
          he: "הלוח הראשון של Chemische Studien, ובו ציורים 1 עד 60. עיגול פשוט הוא פחמן, עיגול קטן הוא מימן, וטבעת כפולה היא חמצן. מספר 3 הוא מתאן, 4 פחמן דו־חמצני, 6 כוהל מתילי ו־19 כוהל רגיל. במספר 56, אתילן, שני קווים חוצים את המקום שבו הפחמנים חופפים: קשר כפול. במספר 59, אצטילן, יש שלושה.",
        },
        alt: {
          en: "Rows of numbered line drawings in which large, small and double circles touch or overlap to form molecules.",
          he: "שורות של ציורי קו ממוספרים, שבהם עיגולים גדולים, קטנים וכפולים נוגעים או חופפים ויוצרים מולקולות.",
        },
      }),
      figure("josef-loschmidt/benzene-1861.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Six carbons he left undecided", he: "שישה פחמנים שהשאיר בלי הכרעה" },
        caption: {
          en: "Drawings 181 to 188 from the same booklet. The first two are ways to join the six carbon atoms of benzene, a chain and a double layer; 183 does the same for naphthalene. He found no ground to choose, so he took circle 184 as a sign for the whole group. Number 185 is benzene, the circle with six hydrogens, and 186 is phenol. The circle is a symbol, not a claim that the atoms form a ring.",
          he: "ציורים 181 עד 188 מאותה חוברת. שני הראשונים הם דרכים לחבר את ששת אטומי הפחמן של הבנזן, שרשרת ושכבה כפולה; 183 עושה אותו דבר לנפתלן. הוא לא מצא סיבה לבחור, ולכן לקח את עיגול 184 כסימן לקבוצה כולה. מספר 185 הוא בנזן, העיגול עם שישה מימנים, ו־186 הוא פנול. העיגול הוא סמל, ולא טענה שהאטומים מסודרים בטבעת.",
        },
        alt: {
          en: "Two rows of numbered drawings: chains and layers of equal circles, one large empty circle, and large circles with small ones around them.",
          he: "שתי שורות של ציורים ממוספרים: שרשראות ושכבות של עיגולים שווים, עיגול גדול ריק, ועיגולים גדולים עם עיגולים קטנים סביבם.",
        },
      }),
    ],
    formulas: [
      {
        tex: "s = 8\\,\\varepsilon\\,\\ell",
        text: {
          en: "His formula of 1865 for the diameter s of a molecule. ℓ is the mean free path, the average flight between two collisions. ε is the share of the gas volume that the molecules themselves fill, found from how much a gas shrinks when it becomes liquid. With ε = 8.66 × 10⁻⁴ and ℓ = 140 nm the diameter is 0.97 nm.",
          he: "הנוסחה שלו מ־1865 לקוטר s של מולקולה. ℓ הוא המהלך החופשי הממוצע, המעוף הממוצע בין שתי התנגשויות. ε הוא החלק מנפח הגז שהמולקולות עצמן ממלאות, והוא נמצא מתוך מידת ההתכווצות של גז שנעשה נוזל. עם ⁦ε = 8.66 × 10⁻⁴⁩ ו־⁦ℓ = 140 nm⁩ הקוטר הוא ⁦0.97 nm⁩.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      },
      {
        tex: "n = \\frac{6\\,\\varepsilon}{\\pi s^3}",
        text: {
          en: "The number n of molecules in a unit of volume follows from the same two quantities: divide the volume they fill, ε, by the volume of one ball. His figures give 1.8 × 10¹⁸ in a cubic centimetre, about 15 times too few, because the error in s enters three times. The value today, 2.69 × 10¹⁹ at 0 °C and one atmosphere, is called the Loschmidt constant.",
          he: "המספר n של מולקולות ביחידת נפח נובע מאותם שני גדלים: מחלקים את הנפח שהן ממלאות, ε, בנפח של כדור אחד. מהמספרים שלו מקבלים ⁦1.8 × 10¹⁸⁩ בסנטימטר מעוקב, בערך פי 15 פחות מדי, כי הטעות ב־s נכנסת שלוש פעמים. הערך של היום, ⁦2.69 × 10¹⁹⁩ ב־⁦0 °C⁩ ובלחץ של אטמוספרה אחת, נקרא קבוע לושמידט.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      },
      {
        tex: "\\mathbf v_i \\to -\\mathbf v_i \\ \\text{at}\\ t = \\tau \\quad\\Rightarrow\\quad \\mathbf r_i(2\\tau) = \\mathbf r_i(0)",
        text: {
          en: "The reversal objection. Let a gas run for a time τ, then turn the velocity of every molecule round. The laws of mechanics take each one back along its own path, and after another τ all of them stand where they began. If the entropy grew on the way out, it falls on the way back.",
          he: "טענת ההיפוך. תנו לגז לרוץ במשך זמן τ, ואז הפכו את המהירות של כל מולקולה. חוקי המכניקה מחזירים כל אחת לאורך המסלול שלה, ואחרי עוד τ כולן עומדות במקום שבו התחילו. אם האנטרופיה גדלה בדרך הלוך, היא יורדת בדרך חזור.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      },
    ],
    table: {
      title: { en: "The size of a molecule, 1865", he: "הגודל של מולקולה, 1865" },
      intro: {
        en: "Loschmidt's numbers for air beside those of today. He took the mean free path from Oskar Emil Meyer; Maxwell's older value, 62 nm, was closer and would have given a diameter of 0.43 nm. The number in a cubic centimetre is worked out here from his figures.",
        he: "המספרים של לושמידט לאוויר לצד אלה של היום. את המהלך החופשי הממוצע לקח מאוסקר אמיל מאייר; הערך הישן יותר של מקסוול, ⁦62 nm⁩, היה קרוב יותר והיה נותן קוטר של ⁦0.43 nm⁩. המספר בסנטימטר מעוקב חושב כאן מתוך הנתונים שלו.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Loschmidt", he: "לושמידט" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Mean free path", he: "מהלך חופשי ממוצע" }, "140 nm", "67 nm"],
        [{ en: "Diameter of a molecule", he: "קוטר של מולקולה" }, "0.97 nm", "0.37 nm"],
        [{ en: "Molecules in 1 cm³", he: "מולקולות ב־⁦1 cm³⁩" }, "1.8 × 10¹⁸", "2.7 × 10¹⁹"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/1861-loschmidt/page/n59/mode/1up",
        label: { en: "Chemische Studien, 1861: the whole booklet, open at the first plate", he: "Chemische Studien‏, 1861: החוברת כולה, פתוחה בלוח הראשון" },
        publisher: "Internet Archive",
      },
      {
        url: "https://physicstoday.aip.org/features/joseph-loschmidt-physicist-and-chemist",
        label: { en: "Josef Loschmidt, physicist and chemist: how he found the size of a molecule", he: "יוזף לושמידט, פיזיקאי וכימאי: איך מצא את הגודל של מולקולה" },
        publisher: "Physics Today",
      },
      {
        url: "https://plato.stanford.edu/entries/statphys-Boltzmann/",
        label: { en: "Boltzmann's work in statistical physics: the reversal objection in Loschmidt's words", he: "עבודתו של בולצמן בפיזיקה סטטיסטית: טענת ההיפוך במילים של לושמידט" },
        publisher: "Stanford Encyclopedia of Philosophy",
      },
      {
        url: "https://www.deutsche-biographie.de/sfz54313.html",
        label: { en: "Loschmidt: two biographies, in German", he: "לושמידט: שתי ביוגרפיות, בגרמנית" },
        publisher: "Deutsche Biographie",
      },
    ],
    terms: ["loschmidt-paradox", "mean-free-path", "kinetic-theory", "avogadro-number", "h-theorem", "arrow-of-time", "diffusion", "second-law-of-thermodynamics"],
  },
  "ernst-zermelo": {
    figures: [
      figure("ernst-zermelo/recurrence-1896.avif", {
        beside: "biography",
        at: 1,
        title: { en: "The recurrence objection, 1896", he: "טענת ההישנות, 1896" },
        caption: {
          en: "The first page of his paper in the Annalen der Physik und Chemie, volume 57. The long passage in italics is Poincaré's theorem: a state of motion must return, if not exactly then as closely as you like, and as often as you like. The words in italics just after it draw the conclusion, irreversible processes are impossible, and the next lines name entropy as the quantity that cannot grow without end.",
          he: "העמוד הראשון של המאמר שלו ב־Annalen der Physik und Chemie‏, כרך 57. הקטע הארוך באותיות נטויות הוא המשפט של פואנקרה: מצב תנועה חייב לחזור, אם לא בדיוק אז קרוב כרצונכם, ופעמים רבות כרצונכם. המילים הנטויות מיד אחריו מסיקות שתהליכים בלתי הפיכים אינם אפשריים, והשורות הבאות נוקבות באנטרופיה כגודל שלא יכול לגדול בלי סוף.",
        },
        alt: {
          en: "A printed German page headed Ueber einen Satz der Dynamik und die mechanische Wärmetheorie, with a passage in italics and a footnote on Poincaré.",
          he: "עמוד מודפס בגרמנית שכותרתו Ueber einen Satz der Dynamik und die mechanische Wärmetheorie, עם קטע באותיות נטויות והערת שוליים על פואנקרה.",
        },
        term: "poincare-recurrence",
      }),
      figure("ernst-zermelo/choice-1904.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The axiom of choice is spelled out, 1904", he: "אקסיומת הבחירה נאמרת במפורש, 1904" },
        caption: {
          en: "The last page of his proof that every set can be well ordered. The paragraph that begins “Der vorliegende Beweis” says what the proof rests on: even for an infinite collection of sets there is always a rule that gives each set one of its own members. He writes that this principle cannot be reduced to a simpler one, but is used everywhere in mathematics without a second thought. At the end he thanks Erhard Schmidt for the idea.",
          he: "העמוד האחרון של ההוכחה שלו שכל קבוצה ניתנת לסידור טוב. הפסקה שמתחילה במילים ״Der vorliegende Beweis״ אומרת על מה ההוכחה נשענת: גם לאוסף אינסופי של קבוצות יש תמיד התאמה שנותנת לכל קבוצה אחד מאיבריה. הוא כותב שאי אפשר להעמיד את העיקרון הזה על עיקרון פשוט יותר, אבל משתמשים בו בכל מקום במתמטיקה בלי היסוס. בסוף הוא מודה לארהרד שמידט על הרעיון.",
        },
        alt: {
          en: "Page 516 of a German mathematical journal, with one line of formulas and the date Münden, 24 September 1904 at the end.",
          he: "עמוד 516 בכתב עת מתמטי בגרמנית, עם שורת נוסחאות אחת, ובסופו התאריך מינדן, 24 בספטמבר 1904.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\frac{\\partial X_1}{\\partial x_1} + \\frac{\\partial X_2}{\\partial x_2} + \\dots + \\frac{\\partial X_n}{\\partial x_n} = 0",
        text: {
          en: "Equation (2) of the paper of 1896, the heart of the proof. The numbers x₁ to xₙ are the positions and velocities of all the molecules, and each X says how fast one of them changes. When the sum is zero, a cloud of possible states keeps its volume as it moves, like a drop of water that cannot be squeezed. In a space of limited size such a cloud cannot find new room for ever, so it must run into its own beginning.",
          he: "משוואה (2) במאמר של 1896, לב ההוכחה. המספרים ⁦x₁⁩ עד ⁦xₙ⁩ הם המקומות והמהירויות של כל המולקולות, וכל X אומר כמה מהר משתנה אחד מהם. כשהסכום הוא אפס, ענן של מצבים אפשריים שומר על נפחו בזמן שהוא נע, כמו טיפת מים שאי אפשר לדחוס. במרחב מוגבל ענן כזה לא יכול למצוא מקום חדש לנצח, ולכן הוא חייב להיתקל בהתחלה של עצמו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      },
      {
        tex: "S(t_{\\text{rec}}) \\approx S(0)",
        text: {
          en: "The objection in one line. If the gas returns almost to its first state after a time t_rec, its entropy returns almost to its first value. Whatever was gained on the way must have been lost again. The second law, read as “entropy never falls”, cannot be a theorem of mechanics.",
          he: "הטענה בשורה אחת. אם הגז חוזר כמעט למצבו הראשון אחרי זמן ⁦t_rec⁩, גם האנטרופיה שלו חוזרת כמעט לערכה הראשון. כל מה שנוסף בדרך חייב היה ללכת שוב לאיבוד. החוק השני, במובן של ״האנטרופיה לעולם לא יורדת״, לא יכול להיות משפט של המכניקה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      },
      {
        tex: "t_{\\text{rec}} \\sim 10^{10^{19}}\\ \\text{s}",
        text: {
          en: "How long Boltzmann's estimate of 1896 makes the wait for one cubic centimetre of air: a number of seconds with about 10¹⁹ digits. Give every star in the best telescope as many planets as the Sun has, and every planet as many people as the Earth, he wrote, and let each live 10¹⁸ years. All their seconds together make a number of fewer than 50 digits.",
          he: "כמה ארוכה ההמתנה לסנטימטר מעוקב אחד של אוויר לפי האומדן של בולצמן מ־1896: מספר שניות שיש בו בערך ⁦10¹⁹⁩ ספרות. תנו לכל כוכב שנראה בטלסקופ הטוב ביותר כוכבי לכת כמספר אלה של השמש, כתב, ולכל כוכב לכת אנשים כמספר תושבי כדור הארץ, ותנו לכל אחד לחיות ⁦10¹⁸⁩ שנים. כל השניות שלהם יחד הן מספר שיש בו פחות מ־50 ספרות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      },
      {
        tex: "M_i \\neq \\varnothing \\ \\text{for all}\\ i \\in I \\quad\\Rightarrow\\quad \\prod_{i \\in I} M_i \\neq \\varnothing",
        text: {
          en: "The axiom of choice as the page of 1904 puts it. If none of the sets Mᵢ is empty, their product is not empty either: there is at least one way to take a member from each. For a finite number of sets this can be proved. For infinitely many it has to be assumed.",
          he: "אקסיומת הבחירה כפי שהיא מנוסחת בעמוד מ־1904. אם אף אחת מהקבוצות ⁦Mᵢ⁩ אינה ריקה, גם המכפלה שלהן אינה ריקה: יש לפחות דרך אחת לקחת איבר מכל קבוצה. למספר סופי של קבוצות אפשר להוכיח זאת. לאינסוף קבוצות צריך להניח זאת.",
        },
      },
    ],
    table: {
      title: { en: "Boltzmann's reply in numbers, 1896", he: "התשובה של בולצמן במספרים, 1896" },
      intro: {
        en: "What he put into his estimate for one cubic centimetre of air. The last column has values of today at 300 K and one atmosphere. His count of molecules was still too low, so the true wait is longer.",
        he: "מה שהכניס לאומדן שלו לסנטימטר מעוקב אחד של אוויר. בטור האחרון ערכים של היום ב־⁦300 K⁩ ובלחץ של אטמוספרה אחת. מספר המולקולות שלו עדיין היה נמוך מדי, ולכן ההמתנה האמיתית ארוכה יותר.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Boltzmann", he: "בולצמן" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Molecules in 1 cm³", he: "מולקולות ב־⁦1 cm³⁩" }, "10¹⁸", "2.4 × 10¹⁹"],
        [{ en: "Speed of a molecule", he: "מהירות של מולקולה" }, "500 m/s", "476 m/s"],
        [{ en: "Collisions of one molecule in a second", he: "התנגשויות של מולקולה אחת בשנייה" }, "4 × 10⁹", "7 × 10⁹"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/sim_annalen-der-physik_1896_57_3/page/n88/mode/1up",
        label: { en: "Ueber einen Satz der Dynamik und die mechanische Wärmetheorie, 1896, in German", he: "Ueber einen Satz der Dynamik und die mechanische Wärmetheorie‏, 1896, בגרמנית" },
        publisher: "Internet Archive",
      },
      {
        url: "https://archive.org/details/sim_mathematische-annalen_1904_59/page/n519/mode/1up",
        label: { en: "The proof that every set can be well ordered, 1904, in German, last page", he: "ההוכחה שכל קבוצה ניתנת לסידור טוב, 1904, בגרמנית, העמוד האחרון" },
        publisher: "Internet Archive",
      },
      {
        url: "https://plato.stanford.edu/entries/zermelo-set-theory/",
        label: { en: "Zermelo's axioms of set theory, and what each one says", he: "האקסיומות של צרמלו לתורת הקבוצות, ומה אומרת כל אחת" },
        publisher: "Stanford Encyclopedia of Philosophy",
      },
      {
        url: "https://plato.stanford.edu/entries/statphys-Boltzmann/",
        label: { en: "Boltzmann's work in statistical physics: the dispute and its background", he: "עבודתו של בולצמן בפיזיקה סטטיסטית: הוויכוח והרקע שלו" },
        publisher: "Stanford Encyclopedia of Philosophy",
      },
      {
        url: "https://www.deutsche-biographie.de/sfz143025.html",
        label: { en: "Ernst Zermelo: biography, in German", he: "ארנסט צרמלו: ביוגרפיה, בגרמנית" },
        publisher: "Neue Deutsche Biographie",
      },
    ],
    terms: ["poincare-recurrence", "h-theorem", "past-hypothesis", "arrow-of-time", "second-law-of-thermodynamics", "entropy", "liouvilles-theorem", "phase-space", "irreversible-process"],
  },
  "ludwig-boltzmann": {
    figures: [
      figure("ludwig-boltzmann/graz-1887.avif", {
        beside: "biography",
        at: 1,
        title: { en: "Boltzmann's circle in Graz, 1887", he: "החוג של בולצמן בגראץ, 1887" },
        caption: {
          en: "Boltzmann sits in the middle, at the small table, in October 1887. Standing behind him are Walther Nernst, Heinrich Streintz, Svante Arrhenius and Richard Hiecke. Nernst later wrote the third law of thermodynamics. Arrhenius had shown that salts in water split into ions.",
          he: "בולצמן יושב באמצע, ליד השולחן הקטן, באוקטובר 1887. מאחוריו עומדים ולטר נרנסט, היינריך שטריינץ, סוונטה ארניוס וריכרד היקה. נרנסט ניסח אחר כך את החוק השלישי של התרמודינמיקה. ארניוס הראה שמלחים במים מתפרקים ליונים.",
        },
        alt: {
          en: "An old group photograph of nine men in dark suits, four standing and five seated around a small table.",
          he: "תצלום קבוצתי ישן של תשעה גברים בחליפות כהות, ארבעה עומדים וחמישה יושבים סביב שולחן קטן.",
        },
        term: "kinetic-theory",
      }),
      figure("ludwig-boltzmann/grave.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The formula on the grave", he: "הנוסחה על המצבה" },
        caption: {
          en: "S = k. log W, above his bust in the Zentralfriedhof in Vienna. The letters are Planck's: k is the constant now named after Boltzmann, log is the natural logarithm, and W is the number of arrangements that this site calls Ω. The monument, by Gustinus Ambrosi, was unveiled in 1933. His wife Henriette and other members of the family share the grave.",
          he: "S = k. log W‏, מעל הפסל שלו בבית הקברות המרכזי בווינה. האותיות הן של פלאנק: k הוא הקבוע שנקרא היום על שם בולצמן, log הוא הלוגריתם הטבעי, ו־W הוא מספר הסידורים, שבאתר הזה נקרא Ω. המצבה, מעשה ידיו של גוסטינוס אמברוזי, נחנכה ב־1933. אשתו הנרייטה ובני משפחה נוספים קבורים איתו.",
        },
        alt: {
          en: "A marble monument between hedges: a bearded bust on a column with the name Ludwig Boltzmann and the years 1844 to 1906, and a short formula carved in the slab above it.",
          he: "מצבת שיש בין שיחים: פסל ראש מזוקן על עמוד עם השם לודוויג בולצמן והשנים 1844 עד 1906, ומעליו נוסחה קצרה חרותה בלוח.",
        },
        term: "boltzmann-entropy-formula",
      }),
    ],
    formulas: [
      {
        tex: "S = k_B \\ln \\Omega",
        text: {
          en: "Entropy measures the number Ω of microstates, the detailed arrangements of molecules that look the same from outside. Two systems side by side multiply their numbers, and the logarithm turns that into a sum. When one mole of an ideal gas doubles its volume, Ω grows by a factor of 2 for every molecule and the entropy by 5.76 J/K.",
          he: "האנטרופיה מודדת את המספר Ω של המיקרו־מצבים, הסידורים המפורטים של המולקולות שנראים אותו דבר מבחוץ. בשתי מערכות זו לצד זו המספרים מוכפלים, והלוגריתם הופך את הכפל לחיבור. כשמול אחד של גז אידאלי מכפיל את נפחו, Ω גדל פי 2 על כל מולקולה, והאנטרופיה גדלה ב־⁦5.76 J/K⁩.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
      },
      {
        tex: "\\Omega = \\frac{N!}{n_0!\\,n_1!\\,n_2!\\cdots}",
        text: {
          en: "The count of 1877. N molecules share out energy in equal portions: n₀ of them have none, n₁ have one portion, n₂ have two, and so on. The fraction gives the number of ways to choose which molecule has what. The table shows his own example with seven molecules.",
          he: "הספירה של 1877. N מולקולות מחלקות ביניהן אנרגיה במנות שוות: ל־n₀ מהן אין אף מנה, ל־n₁ יש מנה אחת, ל־n₂ יש שתיים, וכן הלאה. השבר נותן את מספר הדרכים לבחור לאיזו מולקולה יש כמה. הטבלה מציגה את הדוגמה שלו עצמו, עם שבע מולקולות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
      },
      {
        tex: "p \\propto e^{-E/k_BT}",
        text: {
          en: "The Boltzmann factor, from 1868. At temperature T a molecule is found in a state of energy E less often the higher E is. A state that lies k_BT higher is 2.72 times rarer. This is why air thins out with height.",
          he: "גורם בולצמן, מ־1868. בטמפרטורה T, ככל שהאנרגיה E של מצב גבוהה יותר, כך מוצאים בו מולקולה לעתים רחוקות יותר. מצב שגבוה ב־k_BT נדיר פי 2.72. לכן האוויר נעשה דליל עם הגובה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
      },
      {
        tex: "H = \\int f \\ln f \\, d^3v, \\qquad \\frac{dH}{dt} \\le 0",
        text: {
          en: "The H-theorem of 1872. Here f says how many molecules have each velocity. If the velocities of two molecules are unrelated before they collide, collisions can only lower H, and it stops at Maxwell's distribution. Loschmidt's objection showed that this assumption is where the direction of time comes in.",
          he: "משפט H מ־1872. כאן f אומרת לכמה מולקולות יש כל מהירות. אם אין קשר בין המהירויות של שתי מולקולות לפני שהן מתנגשות, ההתנגשויות יכולות רק להקטין את H, והוא נעצר בהתפלגות של מקסוול. טענת ההיפוך של לושמידט הראתה שדרך ההנחה הזאת נכנס כיוון הזמן.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      },
      {
        tex: "\\frac{P}{A} = \\sigma T^4",
        text: {
          en: "The Stefan–Boltzmann law: the power P that a black body radiates from an area A. Stefan found it in measurements in 1879 and Boltzmann derived it in 1884. Twice the temperature gives sixteen times the radiation. The constant σ is 5.67 × 10⁻⁸ W/(m²·K⁴).",
          he: "חוק סטפן–בולצמן: ההספק P שגוף שחור קורן משטח A. סטפן מצא אותו במדידות ב־1879, ובולצמן גזר אותו ב־1884. פי שניים בטמפרטורה הם פי שישה־עשר בקרינה. הקבוע σ הוא ⁦5.67 × 10⁻⁸ W/(m²·K⁴)⁩.",
        },
        topic: { branchSlug: "quantum", topicSlug: "black-body-radiation" },
      },
    ],
    table: {
      title: { en: "Seven molecules share seven portions, 1877", he: "שבע מולקולות מחלקות שבע מנות, 1877" },
      intro: {
        en: "Six of the fifteen ways to split the energy, from the paper of October 1877. All fifteen together have 1,716 arrangements. The most common split has a quarter of them.",
        he: "שש מתוך חמש־עשרה הדרכים לחלק את האנרגיה, מתוך המאמר של אוקטובר 1877. לכל החמש־עשרה יחד יש 1,716 סידורים. לחלוקה הנפוצה ביותר יש רבע מהם.",
      },
      header: [
        { en: "Portions of the seven molecules", he: "המנות של שבע המולקולות" },
        { en: "Arrangements", he: "סידורים" },
      ],
      rows: [
        ["1 1 1 1 1 1 1", "1"],
        ["0 0 0 0 0 0 7", "7"],
        ["0 0 0 0 0 1 6", "42"],
        ["0 0 0 1 1 1 4", "140"],
        ["0 0 1 1 1 2 2", "210"],
        ["0 0 0 1 1 2 3", "420"],
      ],
    },
    links: [
      {
        url: "https://doi.org/10.3390/e17041971",
        label: { en: "The paper of October 1877 in English, with an introduction (Sharp and Matschinsky, 2015)", he: "המאמר מאוקטובר 1877 באנגלית, עם מבוא (Sharp ו־Matschinsky‏, 2015)" },
        publisher: "Entropy, MDPI",
      },
      {
        url: "https://plato.stanford.edu/entries/statphys-Boltzmann/",
        label: { en: "Boltzmann's work in statistical physics", he: "עבודתו של בולצמן בפיזיקה סטטיסטית" },
        publisher: "Stanford Encyclopedia of Philosophy",
      },
      {
        url: "https://www.nobelprize.org/prizes/physics/1918/planck/lecture/",
        label: { en: "Planck's Nobel lecture, on who introduced the constant k", he: "הרצאת הנובל של פלאנק, ובה מי הכניס את הקבוע k" },
        publisher: "The Nobel Prize",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Boltzmann/",
        label: { en: "Ludwig Boltzmann: biography", he: "לודוויג בולצמן: ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["boltzmann-entropy-formula", "boltzmann-constant", "boltzmann-factor", "microstate", "multiplicity", "h-theorem", "loschmidt-paradox", "poincare-recurrence", "kinetic-theory"],
  },
  "wilhelm-ostwald": {
    figures: [
      figure("wilhelm-ostwald/laboratory-with-van-t-hoff.avif", {
        beside: "biography",
        at: 2,
        title: { en: "With van 't Hoff in the laboratory", he: "עם ואן 'ט הוף במעבדה" },
        caption: {
          en: "Ostwald, with the full beard, and Jacobus van 't Hoff, who founded the journal with him. Both signed the print. The picture was printed in 1905 in volume 50 of that journal, the Zeitschrift für physikalische Chemie. Van 't Hoff had received the first Nobel Prize in Chemistry in 1901.",
          he: "אוסטוולד, בעל הזקן המלא, ויעקובוס ואן 'ט הוף, שייסד איתו את כתב העת. שניהם חתומים על ההדפס. התמונה נדפסה ב־1905 בכרך 50 של אותו כתב עת, Zeitschrift für physikalische Chemie‏. ואן 'ט הוף קיבל ב־1901 את פרס נובל הראשון לכימיה.",
        },
        alt: {
          en: "Two men in dark jackets lean over a large jar on a laboratory bench crowded with glassware and wires, with two signatures below.",
          he: "שני גברים במקטורנים כהים רוכנים מעל כד גדול על שולחן מעבדה עמוס בכלי זכוכית ובחוטים, ומתחת לתמונה שתי חתימות.",
        },
      }),
      figure("wilhelm-ostwald/farbenfibel-1921.avif", {
        beside: "biography",
        at: 7,
        title: { en: "A ring of eight colours", he: "טבעת של שמונה צבעים" },
        caption: {
          en: "Page 14 of the colour primer, Die Farbenfibel, in a copy of 1921. Eight colour samples, numbered 69 to 76, form a ring. Each looks most like its two neighbours, so the row of hues has no end and closes on itself.",
          he: "עמוד 14 באלפון הצבעים, Die Farbenfibel‏, בעותק מ־1921. שמונה דוגמאות צבע, ממוספרות 69 עד 76, יוצרות טבעת. כל אחת דומה ביותר לשתי שכנותיה, ולכן לשורת הגוונים אין סוף והיא נסגרת על עצמה.",
        },
        alt: {
          en: "A printed German page with eight small squares of different colours in black frames, set in a ring.",
          he: "עמוד מודפס בגרמנית עם שמונה ריבועים קטנים בצבעים שונים במסגרות שחורות, מסודרים בטבעת.",
        },
      }),
    ],
    formulas: [
      {
        tex: "K = \\frac{\\alpha^2\\, c}{1 - \\alpha}",
        text: {
          en: "The dilution law of 1888. A weak acid of concentration c splits partly into ions, and α is the share that has split. K is fixed for each acid at a given temperature. Add water, c falls, and α must grow. For small α, a hundred times as much water makes the share about ten times larger.",
          he: "חוק המיהול מ־1888. חומצה חלשה בריכוז c מתפרקת בחלקה ליונים, ו־α הוא החלק שהתפרק. K קבוע לכל חומצה בטמפרטורה נתונה. מוסיפים מים, c יורד, ו־α חייב לגדול. כש־α קטן, פי מאה מים מגדילים את החלק הזה בערך פי עשרה.",
        },
      },
      {
        tex: "\\alpha = \\frac{\\Lambda}{\\Lambda_\\infty}",
        text: {
          en: "How α is measured. Only ions carry current. Λ is the conductivity for each mole of dissolved acid, and Λ∞ is the value it approaches when so much water is added that every molecule has split. Their ratio is the share that has split. For weak acids the rule is still good.",
          he: "איך מודדים את α. רק יונים נושאים זרם. Λ היא המוליכות לכל מול של חומצה מומסת, ו־Λ∞ הוא הערך שהיא מתקרבת אליו כשמוסיפים כל כך הרבה מים שכל מולקולה התפרקה. היחס ביניהם הוא החלק שהתפרק. לחומצות חלשות הכלל עדיין טוב.",
        },
      },
      {
        tex: "\\overline{x^2} = 2Dt, \\qquad D = \\mu k_BT",
        text: {
          en: "The test that convinced him, though the formula is Einstein's of 1905. A grain in water wanders so that its mean squared displacement grows in step with time, and the rate depends on the size of k_B, that is, on how large molecules are. Perrin measured the grains and found the molecules' size.",
          he: "המבחן ששכנע אותו, אף שהנוסחה היא של איינשטיין מ־1905. גרגיר במים משוטט כך שממוצע ריבוע ההעתק שלו גדל ביחס ישר לזמן, והקצב תלוי בגודל של k_B, כלומר בשאלה כמה גדולות המולקולות. פרן מדד את הגרגירים ומצא את גודל המולקולות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
    ],
    table: {
      title: { en: "Acetic acid and water", he: "חומצה אצטית ומים" },
      intro: {
        en: "From his Outlines of General Chemistry, in the English edition. Every row has twice as much water as the one above it. The share that has split grows tenfold down the table, and the constant stays put.",
        he: "מתוך ״יסודות הכימיה הכללית״ שלו, במהדורה האנגלית. בכל שורה יש פי שניים מים מבשורה שמעליה. החלק שהתפרק גדל פי עשרה לאורך הטבלה, והקבוע נשאר במקומו.",
      },
      header: [
        { en: "Litres per mole", he: "ליטרים למול" },
        { en: "Share split into ions", he: "החלק שהתפרק ליונים" },
        { en: "Constant K, mol/L", he: "הקבוע K, מול לליטר" },
      ],
      rows: [
        ["8", "1.19 %", "1.80 × 10⁻⁵"],
        ["16", "1.67 %", "1.79 × 10⁻⁵"],
        ["32", "2.38 %", "1.82 × 10⁻⁵"],
        ["64", "3.33 %", "1.79 × 10⁻⁵"],
        ["128", "4.68 %", "1.79 × 10⁻⁵"],
        ["256", "6.56 %", "1.80 × 10⁻⁵"],
        ["512", "9.14 %", "1.80 × 10⁻⁵"],
        ["1024", "12.66 %", "1.77 × 10⁻⁵"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/outlinesofgenera00ostwrich",
        label: { en: "Outlines of General Chemistry, 1912, with the preface of November 1908", he: "Outlines of General Chemistry‏, 1912, עם ההקדמה מנובמבר 1908" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.nobelprize.org/prizes/chemistry/1909/ostwald/biographical/",
        label: { en: "Wilhelm Ostwald: biography", he: "וילהלם אוסטוולד: ביוגרפיה" },
        publisher: "The Nobel Prize",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/ostwald-friedrich-wilhelm",
        label: { en: "Ostwald: life, chemistry and the quarrel over atoms", he: "אוסטוולד: חייו, הכימיה והוויכוח על האטומים" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
      {
        url: "https://archiv.gdch.de/fileadmin/downloads/GDCh/historische_staetten/ostwald.pdf",
        label: { en: "Friedrich Wilhelm Ostwald, a booklet on his house and work, in German", he: "Friedrich Wilhelm Ostwald‏, חוברת על ביתו ועבודתו, בגרמנית" },
        publisher: "Gesellschaft Deutscher Chemiker",
      },
    ],
    terms: ["brownian-motion", "mole", "kinetic-theory", "perpetual-motion", "second-law-of-thermodynamics", "thermal-equilibrium"],
  },
  "arthur-eddington": {
    figures: [
      figure("arthur-eddington/eclipse-1919-sobral.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The eclipse of 29 May 1919", he: "ליקוי החמה של 29 במאי 1919" },
        caption: {
          en: "One of the plates taken in Sobral with the 4-inch lens. The Moon hides the Sun, and only the glow of the corona shows around it. Short dashes, faint in this print, mark the images of stars. Andrew Crommelin and Charles Davidson took it in Brazil while Eddington stood under cloud on Príncipe. These plates gave the most exact result, 1.98 seconds of arc.",
          he: "אחד הלוחות שצולמו בסוברל בעדשה של 4 אינץ׳. הירח מסתיר את השמש, ורק הזוהר של העטרה נראה סביבה. קווים קצרים, חלשים בהדפסה הזאת, מסמנים את תמונות הכוכבים. אנדרו קרומלין וצ׳ארלס דייווידסון צילמו אותו בברזיל, בזמן שאדינגטון עמד מתחת לעננים בפרינסיפה. הלוחות האלה נתנו את התוצאה המדויקת ביותר, 1.98 שניות קשת.",
        },
        alt: {
          en: "An old photograph of a total eclipse: a dark disc with a bright ragged glow around it on a dark sky.",
          he: "תצלום ישן של ליקוי חמה מלא: עיגול כהה ומסביבו זוהר בהיר ולא אחיד על רקע שמיים כהים.",
        },
        term: "gravitational-lensing",
      }),
      figure("arthur-eddington/principe-memorial.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "The place on Príncipe", he: "המקום בפרינסיפה" },
        caption: {
          en: "The memorial at Roça Sundy, where Eddington observed the eclipse. The plaque, in Portuguese, is dated 23 May 1989. The tiles at the foot carry formulas from his subjects. The largest gives the brightness limit of a star: 33,000 Suns for every solar mass.",
          he: "האנדרטה ברוסה סונדי, המקום שממנו צפה אדינגטון בליקוי. הלוח, בפורטוגלית, נושא את התאריך 23 במאי 1989. על האריחים שלמרגלותיה כתובות נוסחאות מהתחומים שלו. הגדולה שבהן נותנת את גבול הבהירות של כוכב: 33,000 שמשות לכל מסת שמש.",
        },
        alt: {
          en: "A white stone pillar with an inscribed plaque in a tropical garden, standing on pale tiles with formulas on them.",
          he: "עמוד אבן לבן עם לוח כתוב בגן טרופי, עומד על אריחים בהירים שעליהם נוסחאות.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\Delta\\varphi = \\frac{4GM}{c^2 b}",
        text: {
          en: "The angle by which light bends when it passes a mass M at a distance b. For light that grazes the Sun it is 1.75 seconds of arc. Newton's gravity, applied to light as if it were a stream of particles, gives half of that. The eclipse had to decide between the two.",
          he: "הזווית שבה האור מתכופף כשהוא עובר ליד מסה M במרחק b. לאור שמשיק לשמש היא 1.75 שניות קשת. הכבידה של ניוטון, אם מתייחסים לאור כזרם של חלקיקים, נותנת חצי מזה. ליקוי החמה היה צריך להכריע בין השתיים.",
        },
        topic: { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      },
      {
        tex: "\\Delta S \\ge 0",
        text: {
          en: "The arrow of time. In an isolated system entropy does not fall, and Eddington used this to say which way time points: the direction with more disorder is the future. The laws for single molecules look the same in both directions.",
          he: "חץ הזמן. במערכת מבודדת האנטרופיה לא יורדת, ואדינגטון השתמש בזה כדי לומר לאן הזמן מצביע: הכיוון שבו יש יותר אי־סדר הוא העתיד. החוקים של מולקולות בודדות נראים אותו דבר בשני הכיוונים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      },
      {
        tex: "L_{\\text{Edd}} = \\frac{4\\pi G M c}{\\kappa}",
        text: {
          en: "The Eddington luminosity. Light pushes on the gas it passes through, and κ says how strongly the gas stops it. If a star of mass M shone brighter than this, its light would blow its outer layers away. For hot hydrogen κ is about 0.040 m²/kg, and the limit is 1.3 × 10³¹ W for one solar mass, some 33,000 times what the Sun gives.",
          he: "בהירות אדינגטון. האור דוחף את הגז שהוא עובר דרכו, ו־κ אומר באיזו עוצמה הגז עוצר אותו. אילו כוכב במסה M זרח חזק יותר מזה, האור שלו היה מעיף את השכבות החיצוניות שלו. למימן חם κ הוא בערך ⁦0.040 m²/kg⁩, והגבול הוא ⁦1.3 × 10³¹ W⁩ למסת שמש אחת, בערך פי 33,000 ממה שהשמש נותנת.",
        },
      },
      {
        tex: "\\Delta E = \\left(4\\,m_{\\text{H}} - m_{\\text{He}}\\right)c^2",
        text: {
          en: "The energy of the stars, as he argued in 1920. Four hydrogen atoms weigh more than the helium atom made from them, and the difference leaves as energy. He took it as 1 part in 120. Today's masses give 0.71 per cent, or 1 part in 140.",
          he: "האנרגיה של הכוכבים, כפי שטען ב־1920. ארבעה אטומי מימן שוקלים יותר מאטום ההליום שנוצר מהם, וההפרש יוצא כאנרגיה. הוא העריך אותו בחלק אחד מ־120. המסות של היום נותנות 0.71 אחוז, או חלק אחד מ־140.",
        },
        topic: { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
      },
    ],
    table: {
      title: { en: "How far the Sun bends starlight, 1919", he: "כמה השמש מכופפת את אור הכוכבים, 1919" },
      intro: {
        en: "The shift at the edge of the Sun in seconds of arc, from the report of 1920. The error is the probable error the authors gave. The last column is from a new measurement of the Sobral plates in 1979.",
        he: "ההסטה בשפת השמש בשניות קשת, מתוך הדוח של 1920. השגיאה היא השגיאה הסבירה שנתנו המחברים. הטור האחרון הוא ממדידה חדשה של הלוחות מסוברל ב־1979.",
      },
      header: [
        { en: "Source", he: "מקור" },
        { en: "1920", he: "1920" },
        { en: "1979", he: "1979" },
      ],
      rows: [
        [{ en: "Sobral, 4-inch lens", he: "סוברל, עדשה של 4 אינץ׳" }, "1.98 ± 0.12", "1.90 ± 0.11"],
        [{ en: "Príncipe, two plates", he: "פרינסיפה, שני לוחות" }, "1.61 ± 0.30", "—"],
        [{ en: "Sobral, astrographic telescope", he: "סוברל, טלסקופ אסטרוגרפי" }, "0.93", "1.55 ± 0.34"],
        [{ en: "Einstein's theory", he: "התורה של איינשטיין" }, "1.75", "1.75"],
        [{ en: "Newton's gravity", he: "הכבידה של ניוטון" }, "0.87", "0.87"],
      ],
    },
    links: [
      {
        url: "https://doi.org/10.1098/rsta.1920.0009",
        label: { en: "The report of the two eclipse expeditions, 1920", he: "הדוח של שתי משלחות הליקוי, 1920" },
        publisher: "Philosophical Transactions of the Royal Society",
      },
      {
        url: "https://arxiv.org/abs/0709.0685",
        label: { en: "Did Eddington choose his numbers? A history by Daniel Kennefick", he: "האם אדינגטון בחר את המספרים שלו? מאמר היסטורי של דניאל קנפיק" },
        publisher: "arXiv",
      },
      {
        url: "https://www.gutenberg.org/ebooks/72963",
        label: { en: "The Nature of the Physical World, 1928: chapter IV has time's arrow", he: "The Nature of the Physical World‏, 1928: חץ הזמן נמצא בפרק הרביעי" },
        publisher: "Project Gutenberg",
      },
      {
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Eddington/",
        label: { en: "Arthur Eddington: biography", he: "ארתור אדינגטון: ביוגרפיה" },
        publisher: "MacTutor, University of St Andrews",
      },
    ],
    terms: ["arrow-of-time", "entropy", "second-law-of-thermodynamics", "heat-death", "gravitational-lensing", "einstein-field-equations", "schwarzschild-metric", "mass-energy-equivalence", "past-hypothesis"],
  },
  "johannes-van-der-waals": {
    figures: [
      figure("johannes-van-der-waals/with-kamerlingh-onnes.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Theory and experiment in Leiden", he: "תאוריה וניסוי בליידן" },
        caption: {
          en: "Van der Waals stands beside the helium liquefier in Leiden. Heike Kamerlingh Onnes sits next to it in a laboratory coat. In 1908 he made helium liquid there, and the law of corresponding states had told him how cold it would have to be.",
          he: "ואן דר ואלס עומד ליד המכשיר להפיכת הליום לנוזל בליידן. הייקה קמרלינג אונס יושב לידו בחלוק מעבדה. ב־1908 הוא הפך שם הליום לנוזל, וחוק המצבים המתאימים אמר לו מראש עד כמה יהיה עליו לקרר.",
        },
        alt: {
          en: "An old photograph: a bearded man stands with folded arms beside a tall apparatus of glass and metal, and a man in a light coat sits in front of it. A pressure dial hangs above them.",
          he: "תצלום ישן: אדם מזוקן עומד בזרועות שלובות ליד מכשיר גבוה מזכוכית וממתכת, ולפניו יושב אדם בחלוק בהיר. מעליהם תלוי מד לחץ.",
        },
        term: "critical-point",
      }),
      figure("johannes-van-der-waals/isotherms-1881.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "His curve for carbon dioxide", he: "העקומה שלו לפחמן דו־חמצני" },
        caption: {
          en: "Plate II of the German edition of his thesis, 1881. Fig. 1 is the curve his equation gives for carbon dioxide at 13.1 °C, pressure against volume. Between liquid and gas it makes a wave. A real sample cuts it short along the level line C–G, where liquid and vapour exist side by side. Fig. 3 shows the curves Andrews measured, from 13.1 to 48.1 °C.",
          he: "לוח II מהמהדורה הגרמנית של עבודת הדוקטור, 1881. איור 1 הוא העקומה שהמשוואה שלו נותנת לפחמן דו־חמצני ב־⁦13.1 °C⁩, לחץ מול נפח. בין הנוזל לגז היא יוצרת גל. דגימה אמיתית מקצרת את הדרך לאורך הקו האופקי C–G, שבו נוזל ואדים קיימים זה לצד זה. איור 3 מראה את העקומות שמדד אנדרוז, מ־13.1 עד ⁦48.1 °C⁩.",
        },
        alt: {
          en: "A printed plate with three line drawings of pressure against volume. One long curve falls steeply, dips, rises to a hump and falls again, with letters A to H along it.",
          he: "לוח מודפס עם שלושה שרטוטי קו של לחץ מול נפח. עקומה ארוכה אחת יורדת בתלילות, שוקעת, עולה לגבעה ויורדת שוב, ולאורכה האותיות A עד H.",
        },
        term: "van-der-waals-equation",
      }),
    ],
    formulas: [
      {
        tex: "\\left(P + \\frac{a}{V^2}\\right)(V - b) = RT",
        text: {
          en: "The van der Waals equation, for one mole. The term a/V² is the pull between the molecules, which helps to hold the gas together. The volume b is the room they take from each other, four times the volume of the molecules themselves. With a and b zero it is the ideal gas law.",
          he: "משוואת ואן דר ואלס, למול אחד. האיבר a/V² הוא המשיכה בין המולקולות, שעוזרת להחזיק את הגז יחד. הנפח b הוא המקום שהן גוזלות זו מזו, פי ארבעה מהנפח של המולקולות עצמן. כש־a ו־b הם אפס, זה חוק הגז האידאלי.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "T_c = \\frac{8a}{27Rb}, \\qquad P_c = \\frac{a}{27b^2}",
        text: {
          en: "The critical point from the two constants. Above the critical temperature no pressure can make the gas liquid. Strong attraction raises that temperature, and this is why helium, whose atoms attract one another very weakly, was the last gas to become liquid.",
          he: "הנקודה הקריטית מתוך שני הקבועים. מעל הטמפרטורה הקריטית שום לחץ לא יהפוך את הגז לנוזל. משיכה חזקה מעלה את הטמפרטורה הזאת, ולכן ההליום, שאטומיו מושכים זה את זה חלש מאוד, היה הגז האחרון שהפך לנוזל.",
        },
      },
      {
        tex: "\\left(p + \\frac{3}{v^2}\\right)(3v - 1) = 8t",
        text: {
          en: "The law of corresponding states. Here p, v and t are the pressure, volume and temperature divided by their values at the critical point. No constant of the substance is left, so one curve serves every fluid.",
          he: "חוק המצבים המתאימים. כאן p, v ו־t הם הלחץ, הנפח והטמפרטורה מחולקים בערכיהם בנקודה הקריטית. לא נשאר אף קבוע של החומר, ולכן עקומה אחת מתאימה לכל נוזל וגז.",
        },
      },
    ],
    table: {
      title: { en: "What the equation predicted, and what was measured", he: "מה חזתה המשוואה ומה נמדד" },
      intro: {
        en: "Van der Waals took his constants from measurements at modest pressures and calculated the rest. The numbers are from his book; the measurements on carbon dioxide are by Andrews, those on air by Louis Cailletet. Today the critical point of carbon dioxide is put at 31.0 °C and 72.8 atmospheres.",
        he: "ואן דר ואלס לקח את הקבועים ממדידות בלחצים מתונים, וחישב את השאר. המספרים מתוך ספרו; המדידות בפחמן דו־חמצני הן של אנדרוז, והמדידות באוויר של לואי קאייטה. היום הנקודה הקריטית של פחמן דו־חמצני היא ⁦31.0 °C⁩ ו־72.8 אטמוספרות.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Calculated", he: "חושב" },
        { en: "Measured then", he: "נמדד אז" },
      ],
      rows: [
        [{ en: "Critical temperature of carbon dioxide", he: "הטמפרטורה הקריטית של פחמן דו־חמצני" }, "32.5 °C", "30.9 °C"],
        [{ en: "Critical pressure of carbon dioxide", he: "הלחץ הקריטי של פחמן דו־חמצני" }, "61 atm", { en: "about 70 atm", he: "בערך ⁦70 atm⁩" }],
        [{ en: "Pressure at which PV of air is smallest", he: "הלחץ שבו PV של אוויר הוא הקטן ביותר" }, "72 atm", "60–80 atm"],
        [{ en: "Pressure at which PV of air is back at its first value", he: "הלחץ שבו PV של אוויר חוזר לערכו הראשון" }, "140 atm", { en: "about 180 atm", he: "בערך ⁦180 atm⁩" }],
      ],
    },
    links: [
      { url: "https://dbnl.org/tekst/kox_001vans01_01/kox_001vans01_01_0014.php", label: { en: "A. J. Kox: Johannes Diderik van der Waals (in Dutch)", he: "א. י. קוקס: יוהנס דידריק ואן דר ואלס (בהולנדית)" }, publisher: "DBNL" },
      { url: "https://www.nobelprize.org/uploads/2018/06/waals-lecture.pdf", label: { en: "His Nobel lecture of 1910, in English", he: "הרצאת נובל שלו מ־1910, באנגלית" }, publisher: "The Nobel Prize" },
      { url: "https://www.nobelprize.org/prizes/physics/1910/waals/biographical/", label: { en: "Biography on the site of the Nobel Prize", he: "ביוגרפיה באתר של פרס נובל" }, publisher: "The Nobel Prize" },
      { url: "https://archive.org/details/diecontinuittde00waalgoog", label: { en: "Die Continuität des gasförmigen und flüssigen Zustandes, 1881, the whole book", he: "Die Continuität des gasförmigen und flüssigen Zustandes‏, 1881, הספר המלא" }, publisher: "Internet Archive" },
    ],
    terms: ["van-der-waals-equation", "critical-point", "compressibility-factor", "equation-of-state", "ideal-gas-law", "phase-transition", "universality", "joule-thomson-effect", "kinetic-theory"],
  },
  "daniel-bernoulli": {
    figures: [
      figure("daniel-bernoulli/hydrodynamica-title-1738.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Hydrodynamica, 1738", he: "הידרודינמיקה, 1738" },
        caption: {
          en: "The title page of his main book, printed for a Strasbourg publisher. After his name stand the words Joh. Fil., son of Johann. The engraving shows water at work: fountains, water flowing from a spout, and a screw that lifts it.",
          he: "שער ספרו העיקרי, שנדפס עבור מוציא לאור משטרסבורג. אחרי שמו כתוב Joh. Fil.‏, בן יוהאן. התחריט מראה מים בפעולה: מזרקות, מים שזורמים מפייה, ובורג שמעלה אותם.",
        },
        alt: {
          en: "A Latin title page with the word Hydrodynamica in large capitals. Below it an oval engraving shows a garden with fountains, basins and two small figures busy with a water screw.",
          he: "שער בלטינית עם המילה Hydrodynamica באותיות גדולות. מתחתיה תחריט סגלגל של גן עם מזרקות ובריכות, ושתי דמויות קטנות שעסוקות בבורג מים.",
        },
        term: "bernoullis-principle",
      }),
      figure("daniel-bernoulli/gas-piston-1738.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Air as a crowd of particles", he: "אוויר כהמון של חלקיקים" },
        caption: {
          en: "Fig. 56 of Hydrodynamica: a cylinder full of tiny particles. They fly in all directions, and their blows hold up the lid EF with the weight P on it. When the lid goes down to ef, the particles have less room, strike more often and can carry a larger weight.",
          he: "איור 56 מתוך הידרודינמיקה: גליל מלא חלקיקים זעירים. הם טסים לכל הכיוונים, והמכות שלהם מחזיקות את המכסה EF ועליו המשקולת P. כשהמכסה יורד אל ef, לחלקיקים יש פחות מקום, הם מכים לעתים קרובות יותר ויכולים לשאת משקולת גדולה יותר.",
        },
        alt: {
          en: "An old line drawing of an open cylinder, lettered at the corners. A flat lid with a weight marked P rests on a space filled with dots.",
          he: "שרטוט קו ישן של גליל פתוח עם אותיות בפינות. מכסה שטוח ועליו משקולת שמסומנת P מונח על חלל מלא נקודות.",
        },
        term: "kinetic-theory",
      }),
    ],
    formulas: [
      {
        tex: "PV = \\tfrac{1}{3}\\,N m\\,\\langle v^2\\rangle",
        text: {
          en: "The pressure of a gas from the blows of its N molecules, in today's form. Bernoulli wrote no such formula, but he had its content: halve the volume and the pressure doubles, double the speed and it grows four times.",
          he: "לחץ הגז מהמכות של N המולקולות שלו, בצורה של היום. ברנולי לא כתב נוסחה כזאת, אבל התוכן שלה היה בידיו: מקטינים את הנפח פי שניים והלחץ גדל פי שניים, מגדילים את המהירות פי שניים והוא גדל פי ארבעה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      },
      {
        tex: "P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{const}",
        text: {
          en: "Bernoulli's principle, for a steady flow without friction. Along the stream, pressure, motion and height share a fixed sum, so where the water runs faster at the same height its pressure is lower. The form with pressure at every point was completed later by Euler.",
          he: "עקרון ברנולי, לזרימה יציבה בלי חיכוך. לאורך הזרם מתחלקים הלחץ, התנועה והגובה בסכום קבוע, ולכן במקום שהמים מהירים יותר באותו גובה הלחץ נמוך יותר. את הצורה עם לחץ בכל נקודה השלים אוילר מאוחר יותר.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
      },
      {
        tex: "y(x,t) = \\sum_{n} a_n \\sin\\frac{n\\pi x}{L}\\,\\cos\\frac{n\\pi c t}{L}",
        text: {
          en: "A string of length L as a sum of simple vibrations. Each has n arches and n times the lowest frequency; c is the speed of a wave on the string.",
          he: "מיתר באורך L כסכום של תנודות פשוטות. לכל אחת n קשתות ותדירות גדולה פי n מהנמוכה ביותר; c היא מהירות הגל במיתר.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
      },
    ],
    table: {
      title: { en: "How the pressure of air falls with height", he: "איך לחץ האוויר יורד עם הגובה" },
      intro: {
        en: "Measurements that Bernoulli collected in Hydrodynamica, with the pressure at sea level as 1. The last column is the rule for air equally warm at all heights, which he fitted to the first line. It failed on the high mountain, and he concluded that the warmth of the air changes with height. The heights are his, turned from Paris feet into metres; the peak of Tenerife is really 3,715 m high.",
        he: "מדידות שברנולי אסף בהידרודינמיקה, כשהלחץ בגובה פני הים הוא 1. העמודה האחרונה היא הכלל לאוויר שחם באותה מידה בכל גובה, שהוא התאים לשורה הראשונה. על ההר הגבוה הכלל נכשל, והוא הסיק שחום האוויר משתנה עם הגובה. הגבהים שלו, ורק הומרו מרגל פריזאית למטרים; פסגת טנריף גבוהה באמת 3,715 מטר.",
      },
      header: [
        { en: "Height", he: "גובה" },
        { en: "Pressure measured", he: "הלחץ שנמדד" },
        { en: "Rule for equal warmth", he: "הכלל לחום אחיד" },
      ],
      rows: [
        ["348 m", "0.9520", "0.9520"],
        ["501 m", "0.9364", "0.9317"],
        [{ en: "4,274 m, the peak of Tenerife", he: "⁦4,274 m⁩, פסגת טנריף" }, "0.6257", "0.5469"],
      ],
    },
    links: [
      { url: "https://hls-dhs-dss.ch/de/articles/014283/", label: { en: "Daniel Bernoulli in the Historical Dictionary of Switzerland (in German)", he: "דניאל ברנולי במילון ההיסטורי של שווייץ (בגרמנית)" }, publisher: "Historisches Lexikon der Schweiz" },
      { url: "https://mathshistory.st-andrews.ac.uk/Biographies/Bernoulli_Daniel/", label: { en: "Daniel Bernoulli: a biography", he: "דניאל ברנולי: ביוגרפיה" }, publisher: "MacTutor" },
      { url: "https://www.17centurymaths.com/contents/danielbernoulli/hydrodynamics10.pdf", label: { en: "The tenth chapter of Hydrodynamica, on air, in English", he: "הפרק העשירי של הידרודינמיקה, על האוויר, באנגלית" }, publisher: "Ian Bruce" },
      { url: "https://archive.org/details/bub_gb_VP5xrx373N4C", label: { en: "Hydrodynamica, 1738, the whole book", he: "הידרודינמיקה, 1738, הספר המלא" }, publisher: "Internet Archive" },
    ],
    terms: ["kinetic-theory", "bernoullis-principle", "boyles-law", "venturi-effect", "streamline", "standing-wave", "wave-equation", "fourier-series", "temperature"],
  },
  "august-kronig": {
    figures: [
      figure("august-kronig/grundzuege-page-317.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The page with the calculation", he: "העמוד עם החישוב" },
        caption: {
          en: "Page 317 of his paper in the Annalen der Physik, 1856. A box holds n atoms of mass m, all with the speed c, and a third of them fly along each edge. In the lower part he counts the blows on one wall and arrives at p = nmc²/v.",
          he: "עמוד 317 במאמר שלו ב־Annalen der Physik‏, 1856. בקופסה n אטומים בעלי מסה m, לכולם המהירות c, ושליש מהם טסים לאורך כל צלע. בחלק התחתון הוא סופר את המכות על דופן אחת ומגיע אל ⁦p = nmc²/v⁩.",
        },
        alt: {
          en: "A page of German print with the number 317 at the top. Short formulas stand between the lines, and one stands alone near the foot.",
          he: "עמוד מודפס בגרמנית עם המספר 317 בראשו. נוסחאות קצרות משובצות בין השורות, ואחת עומדת לבדה ליד התחתית.",
        },
        term: "kinetic-theory",
      }),
      figure("august-kronig/antikritik-title-1865.avif", {
        beside: "biography",
        at: 6,
        title: { en: "An answer to the reviewers", he: "תשובה למבקרים" },
        caption: {
          en: "The title page of How are chemistry textbooks criticised?, Berlin 1865. The pamphlet defends his chemistry course. In its preface he tells how the Berlin Academy turned down the paper on gases.",
          he: "שער החוברת ״איך מבקרים ספרי לימוד בכימיה?״, ברלין 1865. החוברת מגינה על ספר הכימיה שלו. בהקדמה הוא מספר איך דחתה האקדמיה של ברלין את המאמר על הגזים.",
        },
        alt: {
          en: "A plain title page in German with the title, the words Eine Antikritik, the name Prof. Dr. A. Krönig and the publisher Julius Springer.",
          he: "שער פשוט בגרמנית ובו שם החוברת, המילים Eine Antikritik‏, השם Prof. Dr. A. Krönig ושם המוציא לאור Julius Springer‏.",
        },
      }),
    ],
    formulas: [
      {
        tex: "p = \\frac{n m c^2}{v}",
        text: {
          en: "Krönig's result as he printed it: n atoms of mass m and speed c in the volume v. He left out a constant factor and said so. In deriving it he also counted each blow as mc, though a ball that bounces back gives the wall 2mc.",
          he: "התוצאה של קרניג כפי שהדפיס אותה: n אטומים בעלי מסה m ומהירות c בנפח v. הוא השמיט גורם קבוע, ואמר זאת. בדרך גם ספר כל מכה כ־mc, אף שכדור שחוזר מהדופן נותן לה 2mc.",
        },
      },
      {
        tex: "pV = \\tfrac{1}{3}\\,N m\\,\\langle v^2\\rangle",
        text: {
          en: "The same law with the right constant. The third comes from the three directions of space. It holds for any mixture of speeds, if the average of the square is used.",
          he: "אותו חוק עם הקבוע הנכון. השליש בא משלושת כיווני המרחב. הוא נכון לכל תערובת של מהירויות, אם לוקחים את הממוצע של הריבוע.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      },
      {
        tex: "\\tfrac{1}{2} m \\langle v^2\\rangle = \\tfrac{3}{2}\\,k_B T",
        text: {
          en: "Temperature as the energy of motion of a molecule. Krönig had the proportion, mc² as the temperature counted from absolute zero. At the same temperature light molecules are therefore faster than heavy ones.",
          he: "הטמפרטורה כאנרגיית התנועה של מולקולה. לקרניג היה היחס: mc² הוא הטמפרטורה, כשסופרים מהאפס המוחלט. לכן באותה טמפרטורה מולקולות קלות מהירות יותר מכבדות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      },
    ],
    table: {
      title: { en: "Light molecules fly faster", he: "מולקולות קלות טסות מהר יותר" },
      intro: {
        en: "Krönig wrote that hydrogen atoms must be four times as fast as oxygen atoms, since they are sixteen times lighter. The first column of numbers extends his rule. A year later Clausius gave speeds in metres a second, for 0 °C. Today's rms speeds at that temperature are beside them.",
        he: "קרניג כתב שאטומי מימן חייבים להיות מהירים פי ארבעה מאטומי חמצן, משום שהם קלים מהם פי שישה־עשר. עמודת המספרים הראשונה מרחיבה את הכלל שלו. שנה אחר כך נתן קלאוזיוס מהירויות במטרים לשנייה, ל־⁦0 °C⁩. לצדן מהירויות ה־rms של היום באותה טמפרטורה.",
      },
      header: [
        { en: "Gas", he: "גז" },
        { en: "Speed, oxygen = 1", he: "מהירות, חמצן = 1" },
        { en: "Clausius, 1857", he: "קלאוזיוס, 1857" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Oxygen", he: "חמצן" }, "1", "461 m/s", "461 m/s"],
        [{ en: "Nitrogen", he: "חנקן" }, "1.07", "492 m/s", "493 m/s"],
        [{ en: "Hydrogen", he: "מימן" }, "4", "1,844 m/s", "1,838 m/s"],
      ],
    },
    links: [
      { url: "https://zenodo.org/records/1423642", label: { en: "Grundzüge einer Theorie der Gase, 1856, the whole paper (in German)", he: "Grundzüge einer Theorie der Gase‏, 1856, המאמר המלא (בגרמנית)" }, publisher: "Zenodo" },
      { url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/kronig-august-karl", label: { en: "Edward E. Daub: August Karl Krönig", he: "אדוארד דאוב: אוגוסט קרל קרניג" }, publisher: "Dictionary of Scientific Biography" },
      { url: "https://web.lemoyne.edu/GIUNTA/CLAUSIUS57.html", label: { en: "Clausius's paper of 1857, which answers him, in English", he: "המאמר של קלאוזיוס מ־1857, שמגיב לו, באנגלית" }, publisher: "Le Moyne College" },
      { url: "https://archive.org/details/wiekritisirtmanc00kruoft", label: { en: "Wie kritisirt man chemische Lehrbücher?, 1865 (in German)", he: "Wie kritisirt man chemische Lehrbücher?‏, 1865 (בגרמנית)" }, publisher: "Internet Archive" },
    ],
    terms: ["kinetic-theory", "ideal-gas-law", "boyles-law", "rms-speed", "temperature", "free-expansion", "avogadro-number", "mean-free-path", "internal-energy"],
  },
  "otto-stern": {
    figures: [
      figure("otto-stern/zurich-1913.avif", {
        beside: "biography",
        at: 1,
        title: { en: "With Einstein in Zurich, 1913", he: "עם איינשטיין בציריך, 1913" },
        caption: {
          en: "The physics laboratory of the ETH in Zurich, 1913. Someone has numbered the faces by hand: 2 is Stern, aged 25, and 3 is Albert Einstein. Number 5 is Auguste Piccard, later known for his balloon flights, and 6 is Paul Ehrenfest.",
          he: "המעבדה לפיזיקה של ה־ETH בציריך, 1913. מישהו מספר את הפנים ביד: 2 הוא שטרן, בן 25, ו־3 הוא אלברט איינשטיין. מספר 5 הוא אוגוסט פיקאר, שהתפרסם אחר כך בטיסות בכדור פורח, ו־6 הוא פאול ארנפסט.",
        },
        alt: {
          en: "An old group photograph: eleven men and women sit and stand behind a long laboratory bench with glass vessels on it. Small handwritten numbers mark their heads.",
          he: "תצלום קבוצתי ישן: אחד־עשר גברים ונשים יושבים ועומדים מאחורי שולחן מעבדה ארוך שעליו כלי זכוכית. מספרים קטנים בכתב יד מסמנים את ראשיהם.",
        },
      }),
      figure("otto-stern/frankfurt-plaque.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Where the beam was split", he: "המקום שבו התפצלה האלומה" },
        caption: {
          en: "The plaque in Frankfurt for the experiment of February 1922. The drawing shows the beam of atoms passing between the poles of a magnet, one an edge and one a groove, and landing in two places. The last line says that Stern got the Nobel Prize for this. The committee named his beam method and the magnetism of the proton instead.",
          he: "הלוח בפרנקפורט לזכר הניסוי מפברואר 1922. בשרטוט עוברת אלומת האטומים בין שני קוטבי מגנט, האחד להב והאחר חריץ, ונופלת בשני מקומות. בשורה האחרונה כתוב ששטרן קיבל על כך את פרס נובל. הוועדה נימקה את הפרס בשיטת האלומות ובמגנטיות של הפרוטון.",
        },
        alt: {
          en: "A metal plaque on a rough wall. Above are two portraits in relief with a line drawing of a magnet and a beam between them, below is a German text in capitals.",
          he: "לוח מתכת על קיר מחוספס. למעלה שני דיוקנאות בתבליט וביניהם שרטוט של מגנט ואלומה, ומתחת כתובת בגרמנית באותיות גדולות.",
        },
        term: "spin",
      }),
    ],
    formulas: [
      {
        tex: "s = \\frac{\\omega\\,(\\ell - x_1)(\\ell - x_2)}{v}",
        text: {
          en: "How far the line of silver moves when the frame turns at the angular speed ω. The slits are at x₁ and x₂ from the wire and the plate is at ℓ. The faster the atoms, the smaller the shift, so the shift measures v.",
          he: "כמה זז קו הכסף כשהמסגרת מסתובבת במהירות זוויתית ω. החריצים נמצאים במרחקים x₁ ו־x₂ מהתיל, והלוח במרחק ℓ. ככל שהאטומים מהירים יותר ההיסט קטן יותר, ולכן ההיסט מודד את v.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
      },
      {
        tex: "\\sqrt{\\langle v^2\\rangle_{\\text{gas}}} = \\sqrt{\\frac{3k_BT}{m}}, \\qquad \\sqrt{\\langle v^2\\rangle_{\\text{beam}}} = \\sqrt{\\frac{4k_BT}{m}}",
        text: {
          en: "Einstein's correction. Fast atoms leave the hot wire more often than slow ones, so the rms speed in the beam is about 15 per cent higher than in a gas of the same temperature.",
          he: "התיקון של איינשטיין. אטומים מהירים יוצאים מהתיל החם לעתים קרובות יותר מאיטיים, ולכן מהירות ה־rms באלומה גבוהה בכ־15 אחוז מזו שבגז באותה טמפרטורה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
      },
      {
        tex: "\\lambda = \\frac{h}{mv}",
        text: {
          en: "The wavelength of a flying atom of mass m and speed v. Stern, Estermann and Frisch confirmed it for helium to about 1 per cent, with beams diffracted by a crystal.",
          he: "אורך הגל של אטום מעופף בעל מסה m ומהירות v. שטרן, אסטרמן ופריש אישרו אותו להליום בדיוק של כאחוז אחד, באלומות שעברו עקיפה בגביש.",
        },
        topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      },
    ],
    table: {
      title: { en: "The silver beam of 1920, in numbers", he: "אלומת הכסף של 1920 במספרים" },
      intro: {
        en: "From Stern's own paper. The last two lines are the speeds in a beam after Einstein's correction, calculated here from the same temperatures. He could only estimate how hot the wire was, and he put his accuracy at 10 to 15 per cent.",
        he: "מתוך המאמר של שטרן עצמו. שתי השורות האחרונות הן המהירויות באלומה אחרי התיקון של איינשטיין, וחושבו כאן מאותן טמפרטורות. את חום התיל הוא יכול היה רק להעריך, ואת הדיוק שלו קבע ב־10 עד 15 אחוז.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Value", he: "ערך" },
      ],
      rows: [
        [{ en: "Turns of the frame", he: "סיבובי המסגרת" }, { en: "1,500 a minute", he: "1,500 בדקה" }],
        [{ en: "From the wire to the plate", he: "מהתיל עד הלוח" }, "6 cm"],
        [{ en: "Shift of the line", he: "היסט הקו" }, "0.35–0.40 mm"],
        [{ en: "Speed of the atoms, measured", he: "מהירות האטומים, מדידה" }, "560–640 m/s"],
        [{ en: "Gas theory, silver at its melting point", he: "התאוריה לגז, כסף בנקודת ההתכה" }, "534 m/s"],
        [{ en: "Gas theory, at 1,200 °C", he: "התאוריה לגז, ב־⁦1,200 °C⁩" }, "584 m/s"],
        [{ en: "Beam, silver at its melting point", he: "באלומה, כסף בנקודת ההתכה" }, "617 m/s"],
        [{ en: "Beam, at 1,200 °C", he: "באלומה, ב־⁦1,200 °C⁩" }, "674 m/s"],
      ],
    },
    links: [
      { url: "https://zenodo.org/records/2436086", label: { en: "Eine direkte Messung der thermischen Molekulargeschwindigkeit, 1920 (in German)", he: "Eine direkte Messung der thermischen Molekulargeschwindigkeit‏, 1920 (בגרמנית)" }, publisher: "Zenodo" },
      { url: "https://arxiv.org/abs/1109.4864", label: { en: "Otto Stern: the founding father of experimental atomic physics", he: "אוטו שטרן, אבי הפיזיקה האטומית הניסויית" }, publisher: "arXiv" },
      { url: "https://physicstoday.aip.org/features/stern-and-gerlach-how-a-bad-cigar-helped-reorient-atomic-physics", label: { en: "Stern and Gerlach: how a bad cigar helped reorient atomic physics", he: "שטרן וגרלך: איך סיגר גרוע עזר לפיזיקה האטומית" }, publisher: "Physics Today" },
      { url: "https://www.nobelprize.org/uploads/2018/06/stern-lecture.pdf", label: { en: "His Nobel lecture: The method of molecular rays", he: "הרצאת נובל שלו: שיטת הקרניים המולקולריות" }, publisher: "The Nobel Prize" },
    ],
    terms: ["maxwell-boltzmann-distribution", "rms-speed", "most-probable-speed", "kinetic-theory", "spin", "magnetic-moment", "matter-wave", "de-broglie-wavelength", "electron-diffraction"],
  },
  "robert-boyle": {
    figures: [
      figure("robert-boyle/air-pump-1662.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The first air pump", he: "משאבת האוויר הראשונה" },
        caption: {
          en: "Boyle's pump, on the folding plate of the edition of 1662. The large glass globe A held whatever was to be tested. Turning the crank drew a piston down the brass cylinder by a toothed rack, and the tap between cylinder and globe was opened and shut at each stroke. Around the pump are its parts and the small vessels used in the experiments.",
          he: "המשאבה של בויל, בלוח המתקפל של מהדורת 1662. בכדור הזכוכית הגדול A שמו את מה שרצו לבדוק. סיבוב הידית משך בוכנה במורד גליל הפליז בעזרת פס שיניים, ואת הברז שבין הגליל לכדור פתחו וסגרו בכל מהלך. מסביב למשאבה החלקים שלה והכלים הקטנים ששימשו בניסויים.",
        },
        alt: {
          en: "Engraving of a large glass globe on a cylinder in a wooden three-legged frame with a crank, with flasks, tubes and taps around it.",
          he: "תחריט של כדור זכוכית גדול על גליל בתוך מסגרת עץ בעלת שלוש רגליים עם ידית, ומסביב בקבוקים, צינורות וברזים.",
        },
      }),
      figure("robert-boyle/compression-table-1662.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The table of 1662", he: "הטבלה מ־1662" },
        caption: {
          en: "The page where Boyle's law first meets its numbers. Column A is the space left to the air. Column B is the height of the mercury, and D adds the atmosphere, 29 2/16 inches. Column E is the pressure expected if pressure and volume change in opposite proportion. Compare D with E, line by line.",
          he: "העמוד שבו חוק בויל פוגש לראשונה את המספרים שלו. טור A הוא המקום שנשאר לאוויר. טור B הוא גובה הכספית, וטור D מוסיף את האטמוספרה, ⁦29 2/16⁩ אינץ׳. טור E הוא הלחץ הצפוי אם הלחץ והנפח משתנים ביחס הפוך. השוו את D ל־E, שורה אחר שורה.",
        },
        alt: {
          en: "Printed page headed A Table of the Condensation of the Air, with 25 rows of numbers in columns A to E and a key beside them.",
          he: "עמוד מודפס בכותרת A Table of the Condensation of the Air, ובו 25 שורות של מספרים בטורים A עד E ומקרא לצידן.",
        },
        term: "boyles-law",
      }),
    ],
    formulas: [
      {
        tex: "P_1 V_1 = P_2 V_2",
        text: {
          en: "Boyle's law, for a fixed amount of gas at a fixed temperature. The product of pressure and volume does not change. Squeeze the gas into a third of its space and it pushes three times as hard.",
          he: "חוק בויל, לכמות קבועה של גז בטמפרטורה קבועה. המכפלה של הלחץ והנפח לא משתנה. אם דוחסים את הגז לשליש מהמקום שלו, הוא דוחף פי שלושה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "V = V_0\\,\\frac{29.1}{29.1 + h}",
        text: {
          en: "The same law, as Boyle's tube shows it. h is the extra height of mercury in the open arm, in inches, and 29.1 inches is the pressure of the air outside. V₀ is the volume at the start. Pour until h is 29.1 inches and half the volume is left.",
          he: "אותו חוק, כפי שהצינור של בויל מראה אותו. h הוא הגובה הנוסף של הכספית בזרוע הפתוחה, באינצ׳ים, ו־⁦29.1⁩ אינץ׳ הם הלחץ של האוויר שבחוץ. V₀ הוא הנפח בהתחלה. שופכים עד ש־h מגיע ל־⁦29.1⁩ אינץ׳, ונשאר חצי מהנפח.",
        },
      },
      {
        tex: "W = P_1 V_1 \\ln\\frac{V_1}{V_2}",
        text: {
          en: "The work needed to squeeze an ideal gas slowly at a fixed temperature. This is later than Boyle, but it follows from his law. To press one litre of air at one atmosphere into a quarter of a litre takes about 140 joules.",
          he: "העבודה שדרושה כדי לדחוס גז אידאלי לאט בטמפרטורה קבועה. הנוסחה מאוחרת לבויל, אבל היא נובעת מהחוק שלו. כדי לדחוס ליטר אוויר בלחץ של אטמוספרה אחת לרבע ליטר דרושים כ־140 ג׳ול.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      },
    ],
    table: {
      title: { en: "Boyle's squeezed air", he: "האוויר הדחוס של בויל" },
      intro: {
        en: "Eight of the 25 readings of 1662. The air started in 12 inches of tube. Pressures are in inches of mercury, with his fractions turned into decimals.",
        he: "שמונה מתוך 25 הקריאות מ־1662. האוויר תפס בהתחלה 12 אינץ׳ של צינור. הלחצים באינצ׳ים של כספית, והשברים שלו הומרו לעשרוניים.",
      },
      header: [
        { en: "Length of air, inches", he: "אורך האוויר, אינצ׳ים" },
        { en: "Pressure measured", he: "הלחץ שנמדד" },
        { en: "Pressure by the rule", he: "הלחץ לפי הכלל" },
      ],
      rows: [
        ["12", "29.1", "29.1"],
        ["10", "35.3", "35.0"],
        ["8", "44.2", "43.7"],
        ["7", "50.3", "50.0"],
        ["6", "58.8", "58.3"],
        ["5", "70.7", "70.0"],
        ["4.5", "77.9", "77.7"],
        ["3", "117.6", "116.5"],
      ],
    },
    links: [
      {
        url: "https://archive.org/details/bim_early-english-books-1641-1700_a-defence-of-the-doctrin_boyle-robert_1662",
        label: { en: "A Defence of the Doctrine, 1662, with the table on page 60", he: "ההגנה על התורה, 1662, עם הטבלה בעמוד 60" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www3.nd.edu/~powers/ame.20231/webster1965.pdf",
        label: { en: "C. Webster: the discovery of Boyle's law, 1965", he: "ק׳ ובסטר: גילוי חוק בויל, 1965, באנגלית" },
        publisher: "Archive for History of Exact Sciences, copy at Notre Dame",
      },
      {
        url: "https://plato.stanford.edu/entries/boyle/",
        label: { en: "Robert Boyle: his life and philosophy", he: "רוברט בויל: חייו והפילוסופיה שלו" },
        publisher: "Stanford Encyclopedia of Philosophy",
      },
      {
        url: "https://www.encyclopedia.com/people/science-and-technology/chemistry-biographies/robert-boyle",
        label: { en: "Boyle: life and work", he: "בויל: חייו ועבודתו" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
    ],
    terms: ["boyles-law", "ideal-gas-law", "pressure", "isothermal-process", "equation-of-state", "compressibility-factor", "gas-constant"],
  },
  "jacques-charles": {
    figures: [
      figure("jacques-charles/gonesse-1783.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The balloon that came down at Gonesse", he: "הכדור שירד בגונס" },
        caption: {
          en: "The end of the first hydrogen balloon, on 27 August 1783. No one was on board. The print shows the villagers of Gonesse around the collapsed globe, and one man takes aim at it. It had been closed tight when it left Paris. As it rose, the air outside grew thinner, the gas inside pushed outward, and the cloth tore.",
          he: "סופו של כדור המימן הראשון, ב־27 באוגוסט 1783. איש לא היה בו. ההדפס מראה את תושבי גונס סביב הכדור שצנח, ואיש אחד מכוון אליו נשק. כשעזב את פריז הוא היה סגור היטב. ככל שעלה האוויר בחוץ נעשה דליל יותר, הגז בפנים דחף החוצה, והבד נקרע.",
        },
        alt: {
          en: "Old hand-coloured print of villagers and a barking dog around a large striped balloon lying on the ground, with a church behind.",
          he: "הדפס ישן צבוע ביד של כפריים וכלב נובח סביב כדור פורח גדול ומפוספס ששוכב על האדמה, וכנסייה מאחור.",
        },
      }),
      figure("jacques-charles/tuileries-1783.avif", {
        beside: "biography",
        at: 3,
        title: { en: "Leaving the Tuileries", he: "ההמראה מטווילרי" },
        caption: {
          en: "Charles and Robert leave the Tuileries on 1 December 1783. A net over the upper half of the balloon ends in a hoop, and the car hangs from the hoop by cords, so the weight is spread over the cloth. The open neck shows at the bottom of the globe. The Latin motto means: this is the way to the stars.",
          he: "שארל ורובר עוזבים את גן טווילרי ב־1 בדצמבר 1783. רשת מכסה את החצי העליון של הכדור ומסתיימת בחישוק, והסל תלוי מהחישוק בחבלים, כך שהמשקל מתחלק על פני הבד. הצוואר הפתוח נראה בתחתית הכדור. הכתובת בלטינית פירושה: זו הדרך אל הכוכבים.",
        },
        alt: {
          en: "Print of a striped balloon in a net, with a decorated car holding two people, high above a crowd in a park.",
          he: "הדפס של כדור פורח מפוספס בתוך רשת, עם סל מקושט ובו שני אנשים, גבוה מעל קהל בגן.",
        },
        term: "buoyancy",
      }),
    ],
    formulas: [
      {
        tex: "\\frac{P_1}{T_1} = \\frac{P_2}{T_2}",
        text: {
          en: "What Charles's own apparatus showed. The gas is shut in, so its volume hardly changes, and its pressure grows in step with the temperature in kelvin. From 0 to 100 °C it rises by the factor 373/273, which is 1.37, for every thin gas.",
          he: "מה שהמכשיר של שארל עצמו הראה. הגז סגור, ולכן הנפח שלו כמעט לא משתנה, והלחץ גדל ביחס ישר לטמפרטורה בקלווין. מ־0 עד 100 °C הוא עולה פי 373/273, כלומר פי ⁦1.37⁩, בכל גז דליל.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
        text: {
          en: "Charles's law, as it is taught. Now the pressure is fixed and the gas is free to expand. The numbers come from Gay-Lussac in 1802. A balloon filled at 0 °C and warmed to 27 °C takes up a tenth more room.",
          he: "חוק שארל, כפי שמלמדים אותו. עכשיו הלחץ קבוע והגז חופשי להתפשט. המספרים הם של גה־ליסאק מ־1802. כדור פורח שמולא ב־0 °C והתחמם ל־27 °C תופס עשירית יותר מקום.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "m = (\\rho_{\\text{air}} - \\rho_{\\text{gas}})\\,V",
        text: {
          en: "The mass a balloon can hold up, its own cloth included. A cubic metre of air at 0 °C has a mass of 1.29 kg and a cubic metre of hydrogen 0.09 kg, so each cubic metre lifts 1.2 kg. Hot air at 100 °C lifts only about 0.35 kg per cubic metre.",
          he: "המסה שכדור פורח יכול להחזיק, כולל הבד שלו. מסתו של מטר מעוקב של אוויר ב־0 °C היא ⁦1.29⁩ ק״ג, ושל מטר מעוקב של מימן ⁦0.09⁩ ק״ג, ולכן כל מטר מעוקב מרים ⁦1.2⁩ ק״ג. אוויר חם ב־100 °C מרים רק כ־⁦0.35⁩ ק״ג למטר מעוקב.",
        },
      },
    ],
    links: [
      {
        url: "https://www.gutenberg.org/ebooks/43809",
        label: { en: "Franklin's letters on the balloons of 1783, with notes", he: "המכתבים של פרנקלין על הכדורים הפורחים של 1783, עם הערות, באנגלית" },
        publisher: "Project Gutenberg",
      },
      {
        url: "https://archive.org/details/expansionofgases00randrich",
        label: { en: "The Expansion of Gases by Heat: Gay-Lussac's paper in English, with his account of Charles", he: "⁦The Expansion of Gases by Heat⁩: המאמר של גה־ליסאק באנגלית, ובו מה שכתב על שארל" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/charles-jacques-alexandre-cesar",
        label: { en: "Charles: life and work", he: "שארל: חייו ועבודתו" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
      {
        url: "https://sciencehistory.org/stories/magazine/artificial-clouds-and-inflammable-air-the-science-and-spectacle-of-the-first-balloon-flights-1783/",
        label: { en: "The first balloon flights of 1783", he: "הטיסות הראשונות בכדור פורח, 1783, באנגלית" },
        publisher: "Science History Institute",
      },
    ],
    terms: ["charles-law", "ideal-gas-law", "buoyancy", "thermal-expansion", "isobaric-process", "isochoric-process", "absolute-zero", "kelvin-scale"],
  },
  "joseph-louis-gay-lussac": {
    figures: [
      figure("joseph-louis-gay-lussac/expansion-apparatus-1802.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Heating a flask of gas", he: "מחממים בקבוק של גז" },
        caption: {
          en: "The apparatus of 1802, as redrawn in an English translation of 1902. The flask hangs upside down in a bath of water and holds dry gas. As the bath is heated, gas escapes through the bent tube into the small cup of mercury. The tap is then closed and the flask cooled. Opened under water, it draws in as much water as gas was lost.",
          he: "המכשיר מ־1802, כפי שצויר מחדש בתרגום לאנגלית מ־1902. הבקבוק תלוי הפוך באמבט מים, ובתוכו גז יבש. כשמחממים את האמבט, גז יוצא דרך הצינור הכפוף אל כוסית הכספית. אחר כך סוגרים את הברז ומקררים את הבקבוק. כשפותחים אותו מתחת למים, נכנסים מים בנפח של הגז שיצא.",
        },
        alt: {
          en: "Line drawing of a flask held neck down inside a tall vessel of water, with a bent tube leading over the rim to a small cup, and a section of the frame.",
          he: "ציור קווי של בקבוק שצווארו כלפי מטה בתוך כלי גבוה עם מים, צינור כפוף שעובר מעל השפה אל כוסית, וחתך של המסגרת.",
        },
        term: "thermal-expansion",
      }),
      figure("joseph-louis-gay-lussac/balloon-1804.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Biot and Gay-Lussac in the air", he: "ביו וגה־ליסאק באוויר" },
        caption: {
          en: "The flight of 24 August 1804, as a card printer imagined it. The card was made in Paris about ninety years later, for collectors, so the faces and clothes are guesses. The height in the caption, 4,000 metres, is right for this flight. Three weeks later Gay-Lussac went up alone to 7,016 metres.",
          he: "הטיסה של 24 באוגוסט 1804, כפי שדמיין אותה מדפיס של כרטיסים. הכרטיס נעשה בפריז כתשעים שנה מאוחר יותר, בשביל אספנים, ולכן הפנים והבגדים הם ניחוש. הגובה שבכיתוב, 4,000 מטר, נכון לטיסה הזאת. כעבור שלושה שבועות עלה גה־ליסאק לבדו ל־7,016 מטר.",
        },
        alt: {
          en: "Printed card of two men in old-fashioned coats in the wicker basket of a balloon among clouds, one holding up an instrument, with a small cage hanging above.",
          he: "כרטיס מודפס של שני גברים במעילים מיושנים בסל נצרים של כדור פורח בין העננים, אחד מהם מרים מכשיר, וכלוב קטן תלוי מעליהם.",
        },
      }),
    ],
    formulas: [
      {
        tex: "V = V_0\\left(1 + \\frac{t}{266.66}\\right)",
        text: {
          en: "His result of 1802, at fixed pressure. V₀ is the volume at 0 °C and t the temperature in degrees Celsius. Each degree adds one part in 266.66 of the volume at zero. Measured today on thin gases, the number is 273.15.",
          he: "התוצאה שלו מ־1802, בלחץ קבוע. V₀ הוא הנפח ב־0 °C, ו־t הטמפרטורה במעלות צלזיוס. כל מעלה מוסיפה חלק אחד מ־⁦266.66⁩ של הנפח באפס. במדידות של ימינו על גזים דלילים המספר הוא ⁦273.15⁩.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "2\\,\\mathrm{H_2} + \\mathrm{O_2} \\to 2\\,\\mathrm{H_2O}",
        text: {
          en: "Combining volumes, in modern signs. Two litres of hydrogen and one of oxygen give two litres of steam, all at the same temperature and pressure. The numbers in front count litres and molecules alike, which Avogadro explained in 1811.",
          he: "נפחים מתרכבים, בסימון של ימינו. שני ליטרים של מימן ואחד של חמצן נותנים שני ליטרים של אדי מים, כולם באותה טמפרטורה ובאותו לחץ. המספרים שלפני הנוסחאות סופרים גם ליטרים וגם מולקולות, ואת זה הסביר אבוגדרו ב־1811.",
        },
      },
      {
        tex: "\\frac{P_1}{T_1} = \\frac{P_2}{T_2}",
        text: {
          en: "Often called Gay-Lussac's law, though what he measured in 1802 was volume. In a closed vessel the pressure grows with the temperature in kelvin. A tyre filled to 3.0 bar in all at 10 °C holds 3.2 bar at 30 °C.",
          he: "לעיתים קרובות קוראים לזה חוק גה־ליסאק, אף שב־1802 הוא מדד נפח. בכלי סגור הלחץ גדל יחד עם הטמפרטורה בקלווין. בצמיג שמולא ללחץ כולל של ⁦3.0⁩ בר ב־10 °C יש ⁦3.2⁩ בר ב־30 °C.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "\\Delta U = 0 \\;\\Rightarrow\\; \\Delta T = 0",
        text: {
          en: "The two flasks of 1807, in later words. The gas spreads into an empty flask, does no work and takes in no heat, so its internal energy U stays the same. For an ideal gas the temperature then stays the same too.",
          he: "שני הבקבוקים מ־1807, במילים מאוחרות יותר. הגז מתפשט לתוך בקבוק ריק, לא עושה עבודה ולא מקבל חום, ולכן האנרגיה הפנימית שלו U לא משתנה. בגז אידאלי גם הטמפרטורה נשארת אז כשהייתה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      },
    ],
    table: {
      title: { en: "Four dry gases, one number", he: "ארבעה גזים יבשים, מספר אחד" },
      intro: {
        en: "From the paper of 1802. Each gas filled 100 volumes in melting ice. The last column is worked out from the one before it. A thin gas measured today reaches 136.6.",
        he: "מתוך המאמר מ־1802. כל גז תפס 100 נפחים בקרח נמס. הטור האחרון מחושב מהטור שלפניו. גז דליל שנמדד היום מגיע ל־⁦136.6⁩.",
      },
      header: [
        { en: "Gas", he: "הגז" },
        { en: "Volume in boiling water", he: "הנפח במים רותחים" },
        { en: "Gain per degree, one part in", he: "תוספת למעלה, חלק אחד מ־" },
      ],
      rows: [
        [{ en: "Air", he: "אוויר" }, "137.50", "266.7"],
        [{ en: "Hydrogen", he: "מימן" }, "137.52", "266.5"],
        [{ en: "Oxygen", he: "חמצן" }, "137.48", "266.8"],
        [{ en: "Nitrogen", he: "חנקן" }, "137.49", "266.7"],
      ],
    },
    links: [
      {
        url: "https://web.lemoyne.edu/~giunta/gaygas.html",
        label: { en: "The paper of 1802 on the expansion of gases, in English", he: "המאמר מ־1802 על התפשטות גזים, באנגלית" },
        publisher: "Le Moyne College, Classic Chemistry",
      },
      {
        url: "https://web.lemoyne.edu/~giunta/gaylussac.html",
        label: { en: "The memoir of 1809 on combining volumes, in English", he: "המאמר מ־1809 על הנפחים המתרכבים, באנגלית" },
        publisher: "Le Moyne College, Classic Chemistry",
      },
      {
        url: "https://archive.org/details/expansionofgases00randrich",
        label: { en: "The Expansion of Gases by Heat, 1902, with the drawings of the apparatus", he: "⁦The Expansion of Gases by Heat⁩, 1902, עם ציורי המכשירים" },
        publisher: "Internet Archive",
      },
      {
        url: "https://www.encyclopedia.com/people/science-and-technology/chemistry-biographies/joseph-louis-gay-lussac",
        label: { en: "Gay-Lussac: life and work", he: "גה־ליסאק: חייו ועבודתו" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
    ],
    terms: ["charles-law", "ideal-gas-law", "thermal-expansion", "isobaric-process", "isochoric-process", "free-expansion", "internal-energy", "adiabatic-exponent", "absolute-zero"],
  },
  "amedeo-avogadro": {
    figures: [
      figure("amedeo-avogadro/essay-1811.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The first page of the essay", he: "העמוד הראשון של המאמר" },
        caption: {
          en: "The idea stands on the first page, in the summer of 1811. The essay opens with Gay-Lussac's finding on volumes. Some lines further down it says that the number of molecules in any gas is always the same for equal volumes. The French title promises a way to find the relative masses of molecules.",
          he: "הרעיון מופיע כבר בעמוד הראשון, בקיץ 1811. המאמר נפתח בממצא של גה־ליסאק על הנפחים. כמה שורות אחר כך כתוב שמספר המולקולות בכל גז הוא תמיד זהה בנפחים שווים. הכותרת בצרפתית מבטיחה דרך למצוא את המסות היחסיות של מולקולות.",
        },
        alt: {
          en: "Page 58 of an old French journal, with the title ESSAI in large letters, the name A. Avogadro, and a paragraph that begins with M. Gay-Lussac.",
          he: "עמוד 58 של כתב עת צרפתי ישן, עם הכותרת ESSAI באותיות גדולות, השם A. Avogadro, ופסקה שנפתחת במילים M. Gay-Lussac.",
        },
      }),
      figure("amedeo-avogadro/ammonia-volumes.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "Counting boxes to make ammonia", he: "סופרים תיבות כדי לקבל אמוניה" },
        caption: {
          en: "Every box holds the same number of molecules, here six. Three boxes of hydrogen and one of nitrogen give two boxes of ammonia. That works only if each molecule of nitrogen splits in two, and each molecule of hydrogen as well. The labels are in Catalan: volum means volume, molècules molecules.",
          he: "בכל תיבה יש אותו מספר של מולקולות, כאן שש. שלוש תיבות של מימן ואחת של חנקן נותנות שתי תיבות של אמוניה. זה אפשרי רק אם כל מולקולת חנקן מתפצלת לשתיים, וכך גם כל מולקולת מימן. הכיתובים בקטלאנית: volum הוא נפח, molècules הן מולקולות.",
        },
        alt: {
          en: "Diagram of three boxes with small paired balls, plus one box with large paired balls, and an arrow to two boxes of large balls with three small ones each.",
          he: "תרשים: שלוש תיבות עם זוגות של כדורים קטנים, ועוד תיבה עם זוגות של כדורים גדולים, וחץ אל שתי תיבות של כדורים גדולים שלכל אחד מהם צמודים שלושה קטנים.",
        },
        term: "mole",
      }),
    ],
    formulas: [
      {
        tex: "N = \\frac{PV}{k_B T}",
        text: {
          en: "Avogadro's hypothesis in modern form. The number of molecules N depends on pressure, volume and temperature, and on nothing else. The kind of gas does not appear. A litre at 0 °C and one atmosphere holds 2.7 × 10²² molecules, whatever they are.",
          he: "השערת אבוגדרו בצורתה המודרנית. מספר המולקולות N תלוי בלחץ, בנפח ובטמפרטורה, ולא בשום דבר אחר. סוג הגז לא מופיע. בליטר ב־0 °C ובאטמוספרה אחת יש ⁦2.7 × 10²²⁩ מולקולות, מה שלא יהיו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "3\\,\\mathrm{H_2} + \\mathrm{N_2} \\to 2\\,\\mathrm{NH_3}",
        text: {
          en: "Three volumes of hydrogen and one of nitrogen give two of ammonia. Gay-Lussac had the volumes. Avogadro read them as numbers of molecules, and so knew that ammonia has three parts hydrogen to one part nitrogen.",
          he: "שלושה נפחים של מימן ואחד של חנקן נותנים שניים של אמוניה. את הנפחים מצא גה־ליסאק. אבוגדרו קרא אותם כמספרים של מולקולות, וכך ידע שבאמוניה יש שלושה חלקי מימן על חלק אחד של חנקן.",
        },
      },
      {
        tex: "\\frac{m_1}{m_2} = \\frac{\\rho_1}{\\rho_2}",
        text: {
          en: "How to weigh molecules against each other. At the same temperature and pressure, the masses of two kinds of molecule stand in the ratio of the densities ρ of the two gases. This is the method that the title of 1811 promises.",
          he: "איך שוקלים מולקולות זו מול זו. באותה טמפרטורה ובאותו לחץ, היחס בין המסות של שני סוגי מולקולות שווה ליחס בין הצפיפויות ρ של שני הגזים. זו השיטה שהכותרת מ־1811 מבטיחה.",
        },
      },
      {
        tex: "N_A = 6.02214076\\times10^{23}\\ \\mathrm{mol^{-1}}",
        text: {
          en: "The number that bears his name, which he never knew. It turns moles into molecules and links the two gas constants: R = N_A k_B. It has been exact by definition since 2019.",
          he: "המספר שנושא את שמו, ושהוא מעולם לא ידע. הוא הופך מולים למולקולות וקושר בין שני קבועי הגזים: ⁦R = N_A k_B⁩. מאז 2019 הוא מדויק בהגדרה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
    ],
    table: {
      title: { en: "Molecules weighed in 1811", he: "מולקולות שנשקלו ב־1811" },
      intro: {
        en: "How many times heavier than a molecule of hydrogen. The first column of numbers is from the essay, the second is today's.",
        he: "פי כמה כבדה כל מולקולה ממולקולת מימן. טור המספרים הראשון לקוח מהמאמר, והשני הוא הערך של היום.",
      },
      header: [
        { en: "Molecule", he: "המולקולה" },
        { en: "Avogadro, 1811", he: "אבוגדרו, 1811" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Oxygen", he: "חמצן" }, "15.074", "15.87"],
        [{ en: "Nitrogen", he: "חנקן" }, "13.238", "13.90"],
        [{ en: "Water", he: "מים" }, "8.537", "8.94"],
      ],
    },
    links: [
      {
        url: "https://web.lemoyne.edu/~giunta/avogadro.html",
        label: { en: "The essay of 1811, in English", he: "המאמר מ־1811, באנגלית" },
        publisher: "Le Moyne College, Classic Chemistry",
      },
      {
        url: "https://archive.org/details/journaldephysiqu73pari",
        label: { en: "The essay as printed, pages 58 to 76, in French", he: "המאמר כפי שנדפס, עמודים 58 עד 76, בצרפתית" },
        publisher: "Internet Archive",
      },
      {
        url: "https://edu.rsc.org/feature/amadeo-avogadro-1776-1856/2020088.article",
        label: { en: "Amedeo Avogadro, a portrait of his life", he: "אמדאו אבוגדרו: סיפור חייו" },
        publisher: "Royal Society of Chemistry",
      },
      {
        url: "https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/avogadro-amedeo",
        label: { en: "Avogadro: life and work", he: "אבוגדרו: חייו ועבודתו" },
        publisher: "Dictionary of Scientific Biography, on Encyclopedia.com",
      },
    ],
    terms: ["avogadro-number", "mole", "ideal-gas-law", "gas-constant", "kinetic-theory", "dulong-petit-law", "brownian-motion"],
  },
  "robert-brown": {
    figures: [
      figure("robert-brown/clarkia-1814.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The plant he began with", he: "הצמח שבו התחיל" },
        caption: {
          en: "Clarkia pulchella, a wildflower from north-western America. In June 1827 Brown looked for the first time at pollen from this plant in water. His plants had been grown in London from seeds sent by the collector David Douglas. The plate is from an American flora of 1814.",
          he: "Clarkia pulchella‏, פרח בר מצפון־מערב אמריקה. ביוני 1827 הסתכל בראון לראשונה באבקה של הצמח הזה במים. הצמחים שלו גודלו בלונדון מזרעים ששלח האספן דייוויד דאגלס. הלוח לקוח מספר צמחים אמריקאי מ־1814.",
        },
        alt: {
          en: "An old botanical plate of one plant with narrow leaves and a bent root. Each flower has four petals, and every petal is split into three lobes.",
          he: "לוח בוטני ישן של צמח אחד, עם עלים צרים ושורש מכופף. לכל פרח ארבעה עלי כותרת, וכל אחד מהם מחולק לשלוש אונות.",
        },
        term: "brownian-motion",
      }),
      figure("robert-brown/brief-account.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A pamphlet for his friends", he: "חוברת לידידים" },
        caption: {
          en: "The title of Brown's account of what he saw in the summer of 1827. It speaks of particles contained in the pollen, and of organic and inorganic bodies. At the foot it says Not Published, for he had it printed to give away. This is the reprint of 1866.",
          he: "הכותרת של הדיווח של בראון על מה שראה בקיץ 1827. היא מדברת על חלקיקים שנמצאים בתוך האבקה, ועל גופים אורגניים ואנאורגניים. בתחתית כתוב Not Published‏, לא פורסם, כי הוא הדפיס את החוברת כדי לחלק אותה. זו ההדפסה החוזרת מ־1866.",
        },
        alt: {
          en: "A printed title page in capitals: A Brief Account of Microscopical Observations made in the months of June, July, and August, 1827, by Robert Brown. The words Not Published stand at the bottom in brackets.",
          he: "עמוד שער מודפס באותיות גדולות: A Brief Account of Microscopical Observations‏, מהחודשים יוני, יולי ואוגוסט 1827, מאת רוברט בראון. בתחתית, בסוגריים, המילים Not Published‏.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\langle x^2 \\rangle = 2 D t",
        text: {
          en: "How far a particle wanders along one line in a time t, on average over many particles. The formula is Einstein's, from 1905. Brown measured no distances. Four times the time gives only twice the distance.",
          he: "כמה רחוק נודד חלקיק לאורך קו אחד בזמן t, בממוצע על חלקיקים רבים. הנוסחה היא של איינשטיין, מ־1905. בראון לא מדד מרחקים. זמן ארוך פי ארבעה נותן מרחק גדול רק פי שניים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
      {
        tex: "D = \\frac{k_B T}{6\\pi \\eta r}",
        text: {
          en: "The diffusion constant of a round particle of radius r in a liquid of viscosity η. A larger particle wanders less. That is why the particles inside the pollen were seen to move and the pollen grains were not.",
          he: "מקדם הדיפוזיה של חלקיק עגול ברדיוס r בנוזל שצמיגותו η. חלקיק גדול יותר נודד פחות. לכן ראו את החלקיקים שבתוך האבקה נעים, ואת גרגירי האבקה לא.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
    ],
    table: {
      title: { en: "Who moves, and how far", he: "מי זז, וכמה" },
      intro: {
        en: "The average distance along one line in water at 20 °C, calculated with the formulas above. Through a lens like Brown's a shift of less than about 0.2 µm could not be seen.",
        he: "המרחק הממוצע לאורך קו אחד במים ב־⁦20 °C⁩, מחושב מהנוסחאות שלמעלה. בעדשה כמו של בראון אי אפשר היה לראות תזוזה קטנה מכ־⁦0.2 µm⁩.",
      },
      header: [
        { en: "Particle", he: "חלקיק" },
        { en: "Radius", he: "רדיוס" },
        { en: "In 1 s", he: "בשנייה אחת" },
        { en: "In 1 min", he: "בדקה אחת" },
      ],
      rows: [
        [{ en: "Smallest particles from the pollen", he: "החלקיקים הקטנים ביותר מהאבקה" }, "0.5 µm", "0.74 µm", "5.7 µm"],
        [{ en: "Larger particles from the pollen", he: "החלקיקים הגדולים יותר מהאבקה" }, "3 µm", "0.30 µm", "2.3 µm"],
        [{ en: "A whole pollen grain", he: "גרגיר אבקה שלם" }, "50 µm", "0.07 µm", "0.57 µm"],
      ],
    },
    links: [
      { url: "https://arxiv.org/abs/1008.0039", label: { en: "What Brown saw and you can too: his observations repeated", he: "מה ראה בראון, וגם אתם יכולים: חזרה על התצפיות שלו, באנגלית" }, publisher: "arXiv" },
      { url: "https://archive.org/details/miscellaneousbot01brow", label: { en: "His botanical works, volume 1, with both papers on the motion", he: "כתביו הבוטניים, כרך 1, עם שני המאמרים על התנועה, באנגלית" }, publisher: "Internet Archive" },
      { url: "https://www.encyclopedia.com/people/science-and-technology/botany-biographies/robert-brown", label: { en: "Robert Brown, a biography", he: "רוברט בראון, ביוגרפיה באנגלית" }, publisher: "Encyclopedia.com" },
    ],
    terms: ["brownian-motion", "random-walk", "diffusion", "einstein-relation", "viscosity", "kinetic-theory"],
  },
  "jean-baptiste-perrin": {
    figures: [
      figure("jean-baptiste-perrin/grain-layers-1909.avif", {
        beside: "biography",
        at: 3,
        title: { en: "An atmosphere a tenth of a millimetre high", he: "אטמוספרה בגובה עשירית מילימטר" },
        caption: {
          en: "Grains of resin in water, drawn at several heights. In the strip of four the grains are gamboge, of radius 0.29 µm, and each level is 10 µm above the next. The three circles show larger grains of mastic, 12 µm apart, which thin out faster. Heavier molecules would do the same in air.",
          he: "גרגירי שרף במים, מצוירים בכמה גבהים. ברצועת הארבעה אלה גרגירי גומיגוט ברדיוס ⁦0.29 µm⁩, וכל שכבה גבוהה מהבאה ב־⁦10 µm⁩. שלושת העיגולים מראים גרגירים גדולים יותר של שרף מסטיק, במרחק ⁦12 µm⁩ זה מזה, והם נעשים דלילים מהר יותר. כך היו מתנהגות גם מולקולות כבדות יותר באוויר.",
        },
        alt: {
          en: "Four stacked squares and three stacked circles filled with dots. In both sets there are few dots at the top and very many at the bottom.",
          he: "ארבעה ריבועים זה מעל זה ושלושה עיגולים זה מעל זה, מלאים בנקודות. בשתי הסדרות יש מעט נקודות למעלה ורבות מאוד למטה.",
        },
        term: "avogadro-number",
      }),
      figure("jean-baptiste-perrin/three-tracks-1909.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Three grains, every 30 seconds", he: "שלושה גרגירים, כל 30 שניות" },
        caption: {
          en: "The places of three grains of mastic, marked every 30 seconds and joined by lines. The lines are not paths. Perrin wrote that marks made every second would turn each straight piece into a broken line of 30 pieces, as complicated as the whole drawing.",
          he: "מקומם של שלושה גרגירי שרף מסטיק, מסומן כל 30 שניות ומחובר בקווים. הקווים אינם מסלולים. פרן כתב שאילו סימנו נקודה בכל שנייה, כל קטע ישר היה נעשה קו שבור של 30 קטעים, מורכב כמו הציור כולו.",
        },
        alt: {
          en: "Three broken lines wander over squared paper, each made of straight pieces of different length between dots. They turn sharply and cross themselves.",
          he: "שלושה קווים שבורים נודדים על נייר משובץ, וכל אחד מורכב מקטעים ישרים באורכים שונים בין נקודות. הם פונים בחדות וחוצים את עצמם.",
        },
        term: "random-walk",
      }),
    ],
    formulas: [
      {
        tex: "n = n_0\\, e^{-m' g h / k_B T}",
        text: {
          en: "How many grains there are at height h, compared with the bottom. Here m′ is the mass of a grain less the mass of the water it displaces. Perrin measured everything else and found k_B, and from it Avogadro's constant.",
          he: "כמה גרגירים יש בגובה h, לעומת התחתית. m′ היא מסת הגרגיר פחות מסת המים שהוא דוחה. פרן מדד את כל השאר ומצא את k_B, וממנו את קבוע אבוגדרו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
      {
        tex: "\\langle x^2 \\rangle = \\frac{RT}{N_A}\\,\\frac{t}{3\\pi \\eta r}",
        text: {
          en: "Einstein's formula for the wandering of a grain, written so that Avogadro's constant can be read from it. The mean square distance, the time, the viscosity η and the radius r can all be measured.",
          he: "הנוסחה של איינשטיין לנדידה של גרגיר, כתובה כך שאפשר לקרוא ממנה את קבוע אבוגדרו. את ממוצע ריבוע המרחק, את הזמן, את הצמיגות η ואת הרדיוס r אפשר למדוד.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
      {
        tex: "\\langle \\theta^2 \\rangle = \\frac{RT}{N_A}\\,\\frac{t}{4\\pi \\eta r^3}",
        text: {
          en: "The same for turning. A large grain turns very little, because of the cube of r. Perrin watched spots inside mastic grains 13 µm across. They turned by about 14.5 degrees in a minute, where the formula gave 14.",
          he: "אותו דבר לסיבוב. גרגיר גדול מסתובב מעט מאוד, בגלל החזקה השלישית של r. פרן עקב אחרי כתמים בתוך גרגירי מסטיק בקוטר ⁦13 µm⁩. הם הסתובבו בכ־14.5 מעלות בדקה, והנוסחה נתנה 14.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
    ],
    table: {
      title: { en: "One number, many ways", he: "מספר אחד, דרכים רבות" },
      intro: {
        en: "Avogadro's constant in units of 10²³ per mole, as Perrin listed it in 1909 and again in his book Atoms (English edition of 1916). The value fixed since 2019 is 6.022.",
        he: "קבוע אבוגדרו ביחידות של ⁦10²³⁩ למול, כפי שרשם אותו פרן ב־1909 ושוב בספרו ״האטומים״ (המהדורה האנגלית מ־1916). הערך שנקבע ב־2019 הוא 6.022.",
      },
      header: [
        { en: "Measured from", he: "נמדד מתוך" },
        { en: "1909", he: "1909" },
        { en: "Atoms", he: "״האטומים״" },
      ],
      rows: [
        [{ en: "Viscosity of gases", he: "צמיגות של גזים" }, "6.0", "6.2"],
        [{ en: "Grains at different heights", he: "גרגירים בגבהים שונים" }, "7.05", "6.83"],
        [{ en: "Wandering of grains", he: "נדידה של גרגירים" }, "7.15", "6.88"],
        [{ en: "Turning of grains", he: "סיבוב של גרגירים" }, "6.5", "6.5"],
        [{ en: "Blue of the sky", he: "כחול השמיים" }, { en: "3 to 15", he: "3 עד 15" }, "6.0 (?)"],
        [{ en: "Helium given off by radium", he: "הליום שרדיום פולט" }, "7.1", "6.4"],
        [{ en: "Decay of radium", he: "התפרקות הרדיום" }, "7.05", "7.1"],
      ],
    },
    links: [
      { url: "https://fr.wikisource.org/wiki/Mouvement_brownien_et_r%C3%A9alit%C3%A9_mol%C3%A9culaire", label: { en: "Mouvement brownien et réalité moléculaire, 1909 (in French)", he: "Mouvement brownien et réalité moléculaire‏, 1909 (בצרפתית)" }, publisher: "Wikisource" },
      { url: "https://archive.org/details/atomsjean00perrrich", label: { en: "Atoms, the English edition of 1916", he: "האטומים, המהדורה האנגלית מ־1916" }, publisher: "Internet Archive" },
      { url: "https://www.lindahall.org/about/news/scientist-of-the-day/jean-perrin/", label: { en: "Scientist of the day: Jean Perrin", he: "מדען היום: ז׳אן פרן, באנגלית" }, publisher: "Linda Hall Library" },
      { url: "https://www.academie-sciences.fr/pdf/dossiers/Perrin/Perrin_pdf/Perrin_Cabannes.pdf", label: { en: "Address by Jean Cabannes for the Panthéon, 1948 (in French)", he: "נאום של ז׳אן קאבאן לרגל הפנתאון, 1948 (בצרפתית)" }, publisher: "Académie des sciences" },
    ],
    terms: ["avogadro-number", "brownian-motion", "einstein-relation", "random-walk", "boltzmann-constant", "mole", "stokes-law"],
  },
  "marian-smoluchowski": {
    figures: [
      figure("marian-smoluchowski/paper-1906.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Published because of Einstein", he: "פורסם בגלל איינשטיין" },
        caption: {
          en: "The first page of his paper on Brownian motion, 1906. He says that Einstein's results agree completely with some that he had found years before by a quite different path. He had wanted to test them by experiment first. His own way seems to him more direct, simpler, and so perhaps more convincing.",
          he: "העמוד הראשון של מאמרו על התנועה הבראונית, 1906. הוא כותב שהתוצאות של איינשטיין מסכימות לגמרי עם אחדות שמצא שנים קודם לכן בדרך אחרת לגמרי. הוא רצה לבדוק אותן קודם בניסוי. דרכו שלו נראית לו ישירה ופשוטה יותר, ולכן אולי גם משכנעת יותר.",
        },
        alt: {
          en: "A printed page numbered 756 in German with the title Zur kinetischen Theorie der Brownschen Molekularbewegung und der Suspensionen, von M. von Smoluchowski, and a footnote citing Einstein.",
          he: "עמוד מודפס בגרמנית שמספרו 756, עם הכותרת Zur kinetischen Theorie der Brownschen Molekularbewegung und der Suspensionen‏ ושמו של סמולוכובסקי, והערת שוליים שמפנה לאיינשטיין.",
        },
        term: "brownian-motion",
      }),
      figure("marian-smoluchowski/copernicus-society.avif", {
        beside: "biography",
        at: 1,
        title: { en: "Among the naturalists of Lwów", he: "בין חוקרי הטבע של לבוב" },
        caption: {
          en: "Members of the Copernicus Society of naturalists in Lwów, before 1913. They signed the mount below the picture. Smoluchowski stands in the back row, above his own signature.",
          he: "חברי אגודת קופרניקוס של חוקרי הטבע בלבוב, לפני 1913. הם חתמו על הקרטון שמתחת לתמונה. סמולוכובסקי עומד בשורה האחורית, מעל החתימה שלו.",
        },
        alt: {
          en: "An old studio photograph of twelve men in dark suits, five of them seated and seven standing behind, before a curtain. Handwritten signatures run along the lower edge.",
          he: "תצלום סטודיו ישן של שנים־עשר גברים בחליפות כהות, חמישה יושבים ושבעה עומדים מאחוריהם, לפני וילון. לאורך השוליים התחתונים חתימות בכתב יד.",
        },
      }),
      figure("marian-smoluchowski/recurrence-1915.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "How long until it comes back", he: "כמה זמן עד שזה חוזר" },
        caption: {
          en: "The page of 1915 with the return times. The small table compares what Svedberg's counts gave with what the theory gives. Below it Smoluchowski asks about a count of 17, and answers with a time so long that the change would count as irreversible.",
          he: "העמוד מ־1915 עם זמני החזרה. הטבלה הקטנה משווה בין מה שנתנו הספירות של סוודברג לבין מה שהתאוריה נותנת. מתחתיה שואל סמולוכובסקי על ספירה של 17, ועונה בזמן ארוך כל כך שהשינוי ייחשב בלתי הפיך.",
        },
        alt: {
          en: "A printed journal page in two columns in German, headed v. Smoluchowski, Gruppierung von Emulsionsteilchen, with formulas and a table of two rows and five columns of numbers.",
          he: "עמוד מודפס של כתב עת בגרמנית, בשני טורים, עם שמו של סמולוכובסקי בראשו, נוסחאות, וטבלת מספרים של שתי שורות וחמישה טורים.",
        },
        term: "poincare-recurrence",
      }),
    ],
    formulas: [
      {
        tex: "W(n) = \\frac{\\nu^n e^{-\\nu}}{n!}, \\qquad \\frac{\\langle (n-\\nu)^2\\rangle}{\\nu^2} = \\frac{1}{\\nu}",
        text: {
          en: "The chance of finding n particles in a small volume where the average is ν. With an average of one hundred the number is typically off by 10 per cent, and with a million by a thousandth.",
          he: "הסיכוי למצוא n חלקיקים בנפח קטן שהממוצע בו ν. כשהממוצע הוא מאה, המספר סוטה בדרך כלל ב־10 אחוז, וכשהוא מיליון, באלפית.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      },
      {
        tex: "\\frac{\\partial P}{\\partial t} = D\\,\\frac{\\partial}{\\partial x}\\left(\\frac{\\partial P}{\\partial x} - \\frac{F}{k_B T}\\,P\\right)",
        text: {
          en: "The Smoluchowski equation. P is the chance of finding a particle at x, D its diffusion constant and F the force on it. Without the force it is ordinary diffusion. In balance it gives Perrin's grains, thinning out with height.",
          he: "משוואת סמולוכובסקי. P הוא הסיכוי למצוא חלקיק במקום x, ‏D מקדם הדיפוזיה שלו ו־F הכוח שפועל עליו. בלי הכוח זו דיפוזיה רגילה. בשיווי משקל היא נותנת את הגרגירים של פרן, שנעשים דלילים עם הגובה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
      {
        tex: "\\Theta \\approx \\frac{\\tau}{W(n)}",
        text: {
          en: "How long until a rare count n comes back, when one looks every τ. For Svedberg's gold particles, 1.55 on average, a count of 17 needs about a million million looks. He printed ten million million, and a time of about 500,000 years.",
          he: "כמה זמן עובר עד שספירה נדירה n חוזרת, כשמסתכלים אחת ל־τ. בחלקיקי הזהב של סוודברג, 1.55 בממוצע, ספירה של 17 דורשת כמיליון מיליונים הצצות. הוא הדפיס עשרה מיליון מיליונים, וזמן של כ־500,000 שנה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      },
    ],
    table: {
      title: { en: "Return times of gold particles", he: "זמני חזרה של חלקיקי זהב" },
      intro: {
        en: "The Svedberg counted the particles in a small volume 518 times. The table gives the average number of looks until the same count came back, from his counts and from Smoluchowski's theory of 1915. The average count was 1.55 and the highest was 7.",
        he: "תאודור סוודברג ספר את החלקיקים בנפח קטן 518 פעם. הטבלה מראה אחרי כמה הצצות בממוצע חזרה אותה ספירה, לפי הספירות שלו ולפי התאוריה של סמולוכובסקי מ־1915. הספירה הממוצעת הייתה 1.55, והגבוהה ביותר 7.",
      },
      header: [
        { en: "Particles", he: "חלקיקים" },
        { en: "Counted", he: "מהספירות" },
        { en: "Theory", he: "תאוריה" },
      ],
      rows: [
        ["0", "4.48", "5.54"],
        ["1", "3.09", "3.16"],
        ["2", "3.98", "4.05"],
        ["3", "7.13", "8.09"],
        ["4", "16.0", "20.9"],
      ],
    },
    links: [
      { url: "https://mathshistory.st-andrews.ac.uk/Biographies/Smoluchowski/", label: { en: "Marian Smoluchowski, a biography", he: "מריאן סמולוכובסקי, ביוגרפיה באנגלית" }, publisher: "MacTutor" },
      { url: "https://archive.org/details/jbc.bj.uj.edu.pl.FIZART_SMOLUCHOWSKI_00065", label: { en: "His paper of 1906 on Brownian motion (in German)", he: "מאמרו מ־1906 על התנועה הבראונית (בגרמנית)" }, publisher: "Internet Archive" },
      { url: "https://archive.org/details/jbc.bj.uj.edu.pl.FIZART_SMOLUCHOWSKI_00053", label: { en: "His lecture of 1912 on the second law (in German)", he: "הרצאתו מ־1912 על החוק השני (בגרמנית)" }, publisher: "Internet Archive" },
      { url: "https://arxiv.org/abs/2404.17021", label: { en: "Smoluchowski's work and what grew from it", he: "עבודתו של סמולוכובסקי ומה שצמח ממנה, באנגלית" }, publisher: "arXiv" },
    ],
    terms: ["brownian-motion", "fluctuation", "critical-opalescence", "diffusion", "random-walk", "maxwells-demon", "poincare-recurrence", "second-law-of-thermodynamics"],
  },
  "peter-debye": {
    figures: [
      figure("peter-debye/powder-camera.avif", {
        beside: "biography",
        at: 3,
        title: { en: "A camera for crystal powder", he: "מצלמה לאבקת גבישים" },
        caption: {
          en: "A later Debye–Scherrer camera in the geoscience museum in Heidelberg. A thin glass tube of powder stands in the middle, between two metal pipes: X-rays come in by one and leave by the other. The film lies along the inside of the drum and catches the rings.",
          he: "מצלמת דביי–שרר מאוחרת יותר, במוזיאון מדעי כדור הארץ בהיידלברג. צינורית זכוכית דקה עם אבקה עומדת במרכז, בין שני צינורות מתכת: קרני הרנטגן נכנסות באחד ויוצאות באחר. הסרט מונח לאורך הדופן הפנימית של התוף וקולט את הטבעות.",
        },
        alt: {
          en: "An open round metal drum on a stand in a museum case. Two pointed pipes reach from its sides to a tiny upright sample in the middle, and the lid lies beside the stand.",
          he: "תוף מתכת עגול ופתוח על מעמד בארון תצוגה של מוזיאון. שני צינורות מחודדים מגיעים מדפנותיו אל דגימה זעירה וזקופה במרכז, והמכסה מונח ליד המעמד.",
        },
      }),
      figure("peter-debye/powder-films.avif", {
        beside: "formulas",
        at: 3,
        title: { en: "What the film shows", he: "מה רואים על הסרט" },
        caption: {
          en: "Films from X-rays sent through a crystal powder. On the upper film, made by the Debye–Scherrer method, each arc is part of a ring and belongs to one set of planes in the crystal. The dark holes let the beam in and out. The lower film was made with a later kind of camera, whose lines are sharper.",
          he: "סרטים שצולמו בקרני רנטגן שעברו דרך אבקת גבישים. בסרט העליון, בשיטת דביי–שרר, כל קשת היא חלק מטבעת ושייכת למשפחה אחת של מישורים בגביש. החורים הכהים הם מקום הכניסה והיציאה של האלומה. הסרט התחתון צולם במצלמה מסוג מאוחר יותר, שהקווים שלה חדים יותר.",
        },
        alt: {
          en: "Two long strips of film. The upper one has two dark round holes, each surrounded by thin bright arcs. The lower one shows many narrow upright lines.",
          he: "שתי רצועות סרט ארוכות. בעליונה שני חורים עגולים כהים, וסביב כל אחד קשתות דקות ובהירות. בתחתונה קווים צרים וזקופים רבים.",
        },
      }),
    ],
    formulas: [
      {
        tex: "C_V \\approx \\frac{12\\pi^4}{5}\\,R\\left(\\frac{T}{\\theta_D}\\right)^3 \\qquad (T \\ll \\theta_D)",
        text: {
          en: "The heat capacity of one mole of a solid in the cold. Halve the temperature and it falls to an eighth. The Debye temperature θ_D is high for light atoms with stiff bonds, as in diamond, and low for heavy, soft lead.",
          he: "קיבול החום של מול אחד של מוצק בקור. מחצית הטמפרטורה נותנת שמינית מהקיבול. טמפרטורת דביי θ_D גבוהה באטומים קלים עם קשרים קשיחים, כמו ביהלום, ונמוכה בעופרת הכבדה והרכה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      },
      {
        tex: "\\alpha_{\\text{total}} = \\alpha + \\frac{\\mu^2}{3k_BT}",
        text: {
          en: "How strongly a molecule responds to an electric field. The first part, the stretching of its charges, does not depend on temperature. The second is the turning of a permanent dipole μ, and heat weakens it. A plot against 1/T separates the two.",
          he: "כמה חזק מגיבה מולקולה לשדה חשמלי. החלק הראשון, המתיחה של המטענים שלה, אינו תלוי בטמפרטורה. השני הוא הסיבוב של דיפול קבוע μ, והחום מחליש אותו. גרף לפי ⁦1/T⁩ מפריד ביניהם.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
      },
      {
        tex: "\\lambda_D = \\sqrt{\\frac{\\varepsilon\\, k_B T}{\\sum_i n_i q_i^2}}",
        text: {
          en: "The Debye length: how far the charge of an ion is felt in a solution before the cloud of opposite ions hides it. More ions make it shorter. The same length is used for plasmas.",
          he: "אורך דביי: עד איזה מרחק מורגש המטען של יון בתמיסה, לפני שענן היונים ההפוכים מסתיר אותו. ככל שיש יותר יונים הוא קצר יותר. באותו אורך משתמשים גם בפלזמה.",
        },
      },
      {
        tex: "n\\lambda = 2d\\sin\\theta",
        text: {
          en: "Bragg's law, which the powder method uses. Planes at a distance d send X-rays of wavelength λ back only at certain angles θ. In a powder every direction is present, so each distance d draws a full ring.",
          he: "חוק בראג, שעליו נשענת שיטת האבקה. מישורים במרחק d זה מזה מחזירים קרני רנטגן באורך גל λ רק בזוויות מסוימות θ. באבקה יש כל כיוון, ולכן כל מרחק d מצייר טבעת שלמה.",
        },
      },
      {
        tex: "\\Delta\\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta)",
        text: {
          en: "The change in wavelength of an X-ray that bounces off an electron through the angle θ. Debye and Compton both found it in 1923, by treating light as particles with momentum. Compton had measured it.",
          he: "השינוי באורך הגל של קרן רנטגן שמתפזרת מאלקטרון בזווית θ. דביי וקומפטון מצאו אותו שניהם ב־1923, כשהתייחסו לאור כאל חלקיקים בעלי תנע. קומפטון גם מדד אותו.",
        },
        topic: { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
      },
    ],
    table: {
      title: { en: "One number for each solid", he: "מספר אחד לכל מוצק" },
      intro: {
        en: "The Debye temperature of three solids, and the heat capacity C_V that Debye's model gives from it, calculated here in J/(mol·K). The full value, which all solids of single atoms approach when warm, is 24.9.",
        he: "טמפרטורת דביי של שלושה מוצקים, וקיבול החום C_V שהמודל של דביי נותן ממנה, מחושב כאן ב־⁦J/(mol·K)⁩. הערך המלא, שכל מוצק מאטומים בודדים מתקרב אליו כשהוא חם, הוא 24.9.",
      },
      header: [
        { en: "Solid", he: "מוצק" },
        { en: "θ_D", he: "θ_D" },
        { en: "At 20 K", he: "ב־⁦20 K⁩" },
        { en: "At 300 K", he: "ב־⁦300 K⁩" },
      ],
      rows: [
        [{ en: "Lead", he: "עופרת" }, "105 K", "8.5", "24.8"],
        [{ en: "Copper", he: "נחושת" }, "343 K", "0.39", "23.4"],
        [{ en: "Diamond", he: "יהלום" }, "2,230 K", "0.001", "4.1"],
      ],
    },
    links: [
      { url: "https://www.encyclopedia.com/people/science-and-technology/chemistry-biographies/peter-joseph-william-debye", label: { en: "Peter Debye, a biography", he: "פטר דביי, ביוגרפיה באנגלית" }, publisher: "Encyclopedia.com" },
      { url: "https://chemistry.cornell.edu/peter-j-w-debye", label: { en: "Peter Debye at Cornell", he: "פטר דביי בקורנל, באנגלית" }, publisher: "Cornell University" },
      { url: "https://physicstoday.aip.org/news/dutch-universities-split-over-physicist-debyes-rehabilitation", label: { en: "Dutch universities split over Debye's rehabilitation, 2008", he: "האוניברסיטאות בהולנד חלוקות על טיהור שמו של דביי, 2008, באנגלית" }, publisher: "Physics Today" },
      { url: "https://www.uu.nl/en/organisation/peter-debye", label: { en: "Peter Debye, a page of Utrecht University", he: "פטר דביי, עמוד של אוניברסיטת אוטרכט, באנגלית" }, publisher: "Utrecht University" },
    ],
    terms: ["debye-temperature", "molar-heat-capacity", "dulong-petit-law", "phonon", "electric-dipole", "dielectric-constant", "adiabatic-demagnetisation", "compton-shift", "specific-heat-capacity"],
  },
  "harry-nyquist": {
    figures: [
      figure("harry-nyquist/thermal-agitation-1928.avif", {
        beside: "biography",
        at: 3,
        title: { en: "The first page of the noise paper", he: "העמוד הראשון של מאמר הרעש" },
        caption: {
          en: "Nyquist's paper in the Physical Review, July 1928. Fig. 1 is the whole experiment, done in the head: two equal resistors, I and II, joined by wires. If one of them sent the other more power than it got back, heat would flow between bodies of the same temperature, and the second law forbids that.",
          he: "המאמר של נייקוויסט ב־Physical Review, יולי 1928. איור 1 הוא הניסוי כולו, שנעשה במחשבה: שני נגדים שווים, I ו־II, מחוברים בחוטים. אילו שלח אחד מהם לשני יותר הספק משהוא מקבל בחזרה, היה חום זורם בין גופים באותה טמפרטורה, והחוק השני אוסר על כך.",
        },
        alt: {
          en: "A printed journal page headed Thermal Agitation of Electric Charge in Conductors, by H. Nyquist, with a small drawing of two zigzag resistors joined in a loop.",
          he: "עמוד מודפס של כתב עת, שכותרתו Thermal Agitation of Electric Charge in Conductors מאת H. Nyquist, ובו ציור קטן של שני נגדים בזיגזג המחוברים בלולאה.",
        },
        term: "johnson-noise",
      }),
      figure("harry-nyquist/two-resistors-line.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Two resistors and a telephone line", he: "שני נגדים וקו טלפון" },
        caption: {
          en: "Fig. 3 of the same paper. A long line of length l without losses joins the resistors. Short-circuit both ends, and the energy on the line is trapped as standing waves. Nyquist counted them and gave each the energy kT, and the noise formula follows in a few lines.",
          he: "איור 3 מאותו מאמר. קו ארוך באורך l, ללא הפסדים, מחבר את הנגדים. מקצרים את שני הקצוות, והאנרגיה שעל הקו נלכדת כגלים עומדים. נייקוויסט ספר אותם ונתן לכל אחד את האנרגיה kT, ונוסחת הרעש נובעת מכך בכמה שורות.",
        },
        alt: {
          en: "A line drawing: two zigzag resistors, marked R I and R II, stand far apart, joined at top and bottom by long straight wires. An arrow below marks the length l.",
          he: "שרטוט קו: שני נגדים בזיגזג, מסומנים R I ו־R II, עומדים רחוק זה מזה ומחוברים למעלה ולמטה בחוטים ישרים וארוכים. חץ מתחתם מסמן את האורך l.",
        },
        term: "transmission-line-term",
      }),
      figure("harry-nyquist/noise-thermometer-chip.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Noise as a thermometer", he: "הרעש כמד־חום" },
        caption: {
          en: "A chip from the noise thermometer of the US National Institute of Standards and Technology, photographed in 2008. The voltage of the noise depends only on temperature, resistance and bandwidth, so measuring it gives the temperature. Superconducting elements on the chip supply an exactly known voltage to compare it with.",
          he: "שבב ממד־החום של הרעש במכון התקנים והטכנולוגיה של ארצות הברית, בצילום מ־2008. מתח הרעש תלוי רק בטמפרטורה, בהתנגדות וברוחב הפס, ולכן מדידה שלו נותנת את הטמפרטורה. רכיבים על־מוליכים שעל השבב מספקים מתח ידוע בדיוק להשוואה.",
        },
        alt: {
          en: "A square electronic chip seen from above: a broad stepped metal area with thin lines around it, contact pads at the edges and the letters NIST JNT in a corner.",
          he: "שבב אלקטרוני מרובע במבט מלמעלה: משטח מתכת רחב ומדורג, קווים דקים סביבו, משטחי מגע בשוליים והאותיות NIST JNT בפינה.",
        },
        term: "johnson-noise",
      }),
    ],
    formulas: [
      {
        tex: "\\overline{V^2} = 4k_B T R\\,\\Delta f",
        text: {
          en: "The mean square of the noise voltage across a resistor R at temperature T, in a band of frequencies of width Δf. A resistor of 10 kΩ at 300 K, heard through a band of 10 kHz, gives 1.29 µV rms. The formula holds as long as hf is much smaller than k_BT.",
          he: "ממוצע ריבוע מתח הרעש על נגד R בטמפרטורה T, בתחום תדרים ברוחב Δf. נגד של ⁦10 kΩ⁩ ב־⁦300 K⁩, בתחום של ⁦10 kHz⁩, נותן ⁦1.29 µV rms⁩. הנוסחה תקפה כל עוד hf קטן בהרבה מ־k_BT.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      },
      {
        tex: "\\overline{V^2} = \\frac{4R\\,hf}{e^{hf/k_BT} - 1}\\,\\Delta f",
        text: {
          en: "The last formula of the 1928 paper: each wave on the line gets the mean energy Planck gave it instead of k_BT. At 300 K the two energies hf and k_BT are equal near 6 THz, far above any frequency he could test.",
          he: "הנוסחה האחרונה במאמר מ־1928: כל גל על הקו מקבל את האנרגיה הממוצעת שפלאנק נתן לו, במקום k_BT. ב־⁦300 K⁩ האנרגיות hf ו־k_BT שוות ליד ⁦6 THz⁩, הרבה מעל כל תדר שהיה יכול לבדוק.",
        },
        topic: { branchSlug: "quantum", topicSlug: "black-body-radiation" },
      },
      {
        tex: "f_p \\le 2W",
        text: {
          en: "The number f_p of separate signal elements a second that a line can carry, when it passes a band of frequencies of width W. Nyquist wrote it as a band equal to the speed of signalling, which he counted as half the number of elements a second. A telephone band of 4 kHz carries at most 8,000 a second.",
          he: "מספר האותות הנפרדים בשנייה, f_p, שקו יכול לשאת כשהוא מעביר תחום תדרים ברוחב W. נייקוויסט ניסח זאת כתחום השווה למהירות האיתות, שאותה הגדיר כמחצית ממספר האותות בשנייה. תחום טלפון של ⁦4 kHz⁩ נושא לכל היותר 8,000 בשנייה.",
        },
      },
    ],
    table: {
      title: { en: "How loud is a resistor?", he: "כמה רועש נגד?" },
      intro: {
        en: "The rms noise voltage from Nyquist's formula, calculated here. It grows with the square root of each of the three quantities, so cooling from room temperature to liquid nitrogen only halves it.",
        he: "מתח הרעש ב־rms לפי הנוסחה של נייקוויסט, בחישוב שלנו. הוא גדל עם השורש הריבועי של כל אחד משלושת הגדלים, ולכן קירור מטמפרטורת החדר לחנקן נוזלי רק מקטין אותו בחצי.",
      },
      header: [
        { en: "Resistance", he: "התנגדות" },
        { en: "Temperature", he: "טמפרטורה" },
        { en: "Bandwidth", he: "רוחב הפס" },
        { en: "Noise, rms", he: "רעש, rms" },
      ],
      rows: [
        ["1 kΩ", "300 K", "10 kHz", "0.41 µV"],
        ["10 kΩ", "300 K", "10 kHz", "1.29 µV"],
        ["10 kΩ", "77 K", "10 kHz", "0.65 µV"],
        ["1 MΩ", "300 K", "10 kHz", "12.9 µV"],
        ["10 kΩ", "300 K", "1 MHz", "12.9 µV"],
      ],
    },
    links: [
      { url: "https://doi.org/10.1103/PhysRev.32.110", label: { en: "Thermal Agitation of Electric Charge in Conductors, 1928", he: "המאמר על הרעש התרמי, 1928, באנגלית" }, publisher: "Physical Review" },
      { url: "https://monoskop.org/images/2/2e/Nyquist_Harry_1928_Certain_Topics_in_Telegraph_Transmission_Theory.pdf", label: { en: "Certain Topics in Telegraph Transmission Theory, 1928", he: "המאמר על תורת הטלגרף, 1928, באנגלית" }, publisher: "Monoskop" },
      { url: "https://lup.lub.lu.se/search/files/49608448/TFRT_7512.pdf", label: { en: "Nyquist's contributions to control and communication, by Karl Johan Åström", he: "תרומתו של נייקוויסט לבקרה ולתקשורת, מאת קרל יוהאן אוסטרם, באנגלית ובשוודית" }, publisher: "Lund University" },
      { url: "https://www.encyclopedia.com/computing/news-wires-white-papers-and-books/nyquist-harry", label: { en: "Harry Nyquist, a biography", he: "הארי נייקוויסט, ביוגרפיה באנגלית" }, publisher: "Encyclopedia.com" },
    ],
    terms: ["johnson-noise", "fluctuation-dissipation-theorem", "fluctuation", "resistor", "resistance", "transmission-line-term", "characteristic-impedance", "equipartition-theorem", "impedance"],
  },
  "ryogo-kubo": {
    figures: [
      figure("ryogo-kubo/brownian-tracks.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Where Kubo starts his review", he: "המקום שבו פותח קובו את הסקירה" },
        caption: {
          en: "Three grains in water, drawn by Jean Perrin, their places marked every 30 seconds. Kubo's review of 1966 opens with such grains. The blows of the molecules keep a grain moving, and the same blows brake it when it is pushed. Jitter and friction therefore cannot be independent.",
          he: "שלושה גרגירים במים, ציור של ז׳אן פרן, ומקומם מסומן כל 30 שניות. הסקירה של קובו מ־1966 פותחת בגרגירים כאלה. המכות של המולקולות מניעות את הגרגיר, ואותן מכות בולמות אותו כשדוחפים אותו. לכן הריצוד והחיכוך אינם יכולים להיות בלתי תלויים.",
        },
        alt: {
          en: "Three broken lines wander over squared paper, made of straight pieces between dots, turning sharply and crossing themselves.",
          he: "שלושה קווים שבורים נודדים על נייר משובץ, עשויים קטעים ישרים בין נקודות, פונים בחדות וחוצים את עצמם.",
        },
        term: "brownian-motion",
      }),
      figure("ryogo-kubo/order-of-culture.avif", {
        beside: "biography",
        at: 6,
        title: { en: "The Order of Culture", he: "מסדר התרבות" },
        caption: {
          en: "Both faces of Japan's Order of Culture, as drawn in the imperial decree that founded it in 1937. The badge is an orange blossom with five petals. Kubo received it in 1973 for his theory of irreversible processes.",
          he: "שני הצדדים של מסדר התרבות היפני, כפי ששורטטו בצו הקיסרי שייסד אותו ב־1937. העיטור הוא פרח הדר בעל חמישה עלי כותרת. קובו קיבל אותו ב־1973 על התאוריה שלו לתהליכים בלתי הפיכים.",
        },
        alt: {
          en: "A line drawing of a medal seen from both sides: a flower with five pointed petals hangs from a wreath of leaves and fruit.",
          he: "שרטוט קו של עיטור משני צדדיו: פרח בעל חמישה עלי כותרת מחודדים תלוי מזר של עלים ופירות.",
        },
      }),
    ],
    formulas: [
      {
        tex: "D = \\mu k_B T",
        text: {
          en: "Einstein's relation of 1905, the example Kubo begins with. The mobility μ says how fast a grain drifts for each unit of force. The diffusion constant D says how fast it wanders with no force at all. Temperature is all that stands between them.",
          he: "היחס של איינשטיין מ־1905, הדוגמה שבה קובו פותח. הניידות μ אומרת באיזו מהירות גרגיר נסחף על כל יחידת כוח. קבוע הדיפוזיה D אומר באיזה קצב הוא נודד בלי שום כוח. רק הטמפרטורה מפרידה ביניהם.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      },
      {
        tex: "\\mu = \\frac{1}{k_B T}\\int_0^{\\infty} \\langle v(0)\\,v(t)\\rangle\\,dt",
        text: {
          en: "The same mobility from the motion in equilibrium. Multiply the velocity of the grain now by its velocity a time t later, and average over many grains. The longer a grain remembers its velocity, the larger the sum, and the more easily a force moves it.",
          he: "אותה ניידות מתוך התנועה בשיווי משקל. מכפילים את מהירות הגרגיר עכשיו במהירותו כעבור זמן t, וממצעים על גרגירים רבים. ככל שהגרגיר זוכר את מהירותו זמן רב יותר, הסכום גדול יותר, וקל יותר לכוח להזיז אותו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      },
      {
        tex: "\\sigma = \\frac{V}{k_B T}\\int_0^{\\infty} \\langle J_x(0)\\,J_x(t)\\rangle\\,dt",
        text: {
          en: "The Kubo formula for the electrical conductivity σ, in its classical form. J_x is the current density averaged over a sample of volume V, with no field applied. It is zero on average but never quite zero, and the way its chance values fade gives the conductivity.",
          he: "נוסחת קובו למוליכות החשמלית σ, בצורתה הקלאסית. J_x היא צפיפות הזרם הממוצעת בדגימה בנפח V, בלי שדה מופעל. בממוצע היא אפס, אבל אף פעם לא בדיוק אפס, והדרך שבה הערכים המקריים שלה דועכים נותנת את המוליכות.",
        },
      },
      {
        tex: "\\delta = \\frac{4E_F}{3N}",
        text: {
          en: "The Kubo gap: the mean distance between the energy levels in a metal grain with N conduction electrons and Fermi energy E_F. In a copper grain 10 nm across, with about 44,000 electrons, it is 0.2 meV, the thermal energy k_BT at about 2.5 K.",
          he: "פער קובו: המרחק הממוצע בין רמות האנרגיה בגרגיר מתכת שבו N אלקטרוני הולכה ואנרגיית פרמי E_F. בגרגיר נחושת בקוטר ⁦10 nm⁩, עם כ־44,000 אלקטרונים, הוא ⁦0.2 meV⁩, כמו האנרגיה התרמית k_BT בערך ב־⁦2.5 K⁩.",
        },
      },
    ],
    table: {
      title: { en: "What resists, and what jitters", he: "מה מתנגד ומה מרצד" },
      intro: {
        en: "Four cases of one theorem. In each row the friction met by a push and the fluctuation without a push fix each other.",
        he: "ארבעה מקרים של משפט אחד. בכל שורה, החיכוך שפוגשת דחיפה והתנודה שיש בלי דחיפה קובעים זה את זה.",
      },
      header: [
        { en: "Response to a push", he: "התגובה לדחיפה" },
        { en: "Fluctuation at rest", he: "התנודה במנוחה" },
        { en: "Published by", he: "פורסם על ידי" },
      ],
      rows: [
        [{ en: "Mobility of a grain", he: "ניידות של גרגיר" }, { en: "Its Brownian motion", he: "התנועה הבראונית שלו" }, { en: "Einstein, 1905", he: "איינשטיין, 1905" }],
        [{ en: "Resistance of a wire", he: "התנגדות של חוט" }, { en: "Noise voltage", he: "מתח הרעש" }, { en: "Nyquist, 1928", he: "נייקוויסט, 1928" }],
        [{ en: "Conductivity, magnetisation", he: "מוליכות, מגנטיזציה" }, { en: "Chance currents and moments", he: "זרמים ומומנטים מקריים" }, { en: "Kubo, 1957", he: "קובו, 1957" }],
        [{ en: "Heat conduction", he: "הולכת חום" }, { en: "Chance flows of heat", he: "זרימות חום מקריות" }, { en: "Kubo, Yokota and Nakajima, 1957", he: "קובו, יוקוטה ונקג׳ימה, 1957" }],
      ],
    },
    links: [
      { url: "https://www.jstage.jst.go.jp/article/jpsj1946/12/6/12_6_570/_article", label: { en: "Statistical-Mechanical Theory of Irreversible Processes. I, 1957", he: "המאמר על תהליכים בלתי הפיכים, חלק I, 1957, באנגלית" }, publisher: "J-STAGE" },
      { url: "https://www.jstage.jst.go.jp/article/jpsj1946/17/6/17_6_975/_article", label: { en: "Electronic Properties of Metallic Fine Particles. I, 1962", he: "המאמר על גרגירי מתכת זעירים, 1962, באנגלית" }, publisher: "J-STAGE" },
      { url: "https://www.c.u-tokyo.ac.jp/info/news/events/20211001163000.html", label: { en: "Centenary exhibition at the Komaba Museum, in Japanese", he: "תערוכה לציון מאה שנה להולדתו, מוזיאון קומאבה, ביפנית" }, publisher: "University of Tokyo" },
      { url: "https://repository.dl.itc.u-tokyo.ac.jp/record/28283/files/rgn11_6_3.pdf", label: { en: "Masuo Suzuki on Kubo's retirement, 1980, in Japanese", he: "מסואו סוזוקי על פרישתו של קובו, 1980, ביפנית" }, publisher: "University of Tokyo" },
    ],
    terms: ["fluctuation-dissipation-theorem", "fluctuation", "johnson-noise", "einstein-relation", "brownian-motion", "diffusion", "thermal-equilibrium", "resistance"],
  },
  "satyendra-nath-bose": {
    figures: [
      figure("satyendra-nath-bose/curzon-hall.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Curzon Hall, Dhaka", he: "אולם קרזון, דאקה" },
        caption: {
          en: "Curzon Hall, home of the Faculty of Science of the University of Dhaka, photographed in 2015. Bose taught at this university, then called Dacca, from 1921 to 1945. His letter to Einstein is headed Physics Department, Dacca University.",
          he: "אולם קרזון, ביתה של הפקולטה למדעים באוניברסיטת דאקה, בצילום מ־2015. בוז לימד באוניברסיטה הזאת מ־1921 עד 1945. בראש המכתב שלו לאיינשטיין כתוב: המחלקה לפיזיקה, אוניברסיטת דאקה.",
        },
        alt: {
          en: "A wide brick building with arches, small domed towers and a tall central block, behind a lawn with two palm trees.",
          he: "בניין לבנים רחב עם קשתות, צריחים קטנים בעלי כיפות וגוש מרכזי גבוה, מאחורי מדשאה ושני עצי דקל.",
        },
      }),
      figure("satyendra-nath-bose/calcutta-circle.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Scientists of Calcutta", he: "המדענים של כלכותה" },
        caption: {
          en: "Bose stands in the back row between Snehamoy Dutt and Debendra Mohan Bose, before 1937. Seated in the middle is Jagadish Chandra Bose, the pioneer of radio waves, with Meghnad Saha on one side and Jnan Chandra Ghosh on the other. The two Boses are often confused.",
          he: "בוז עומד בשורה האחורית בין סנהמוי דאט לדבנדרה מוהאן בוז, לפני 1937. במרכז יושב ג׳גדיש צ׳נדרה בוז, חלוץ גלי הרדיו, ומצדדיו מגנאד סאהא וגיאן צ׳נדרה גוש. את שני הבוזים מבלבלים לעיתים קרובות.",
        },
        alt: {
          en: "An old group photograph of nine men in Bengali dress outside a house, three of them seated in front and six standing.",
          he: "תצלום קבוצתי ישן של תשעה גברים בלבוש בנגלי מחוץ לבית, שלושה מהם יושבים מלפנים ושישה עומדים.",
        },
      }),
      figure("satyendra-nath-bose/condensate-1995.avif", {
        beside: "formulas",
        at: 2,
        title: { en: "The gas that Einstein foresaw", he: "הגז שאיינשטיין צפה" },
        caption: {
          en: "Rubidium atoms in Boulder, Colorado, in 1995, cooled below 170 billionths of a kelvin. Each surface shows how many atoms have which velocity. In the first the gas is still ordinary. Then a sharp peak grows at velocity zero: the atoms gather in one state, as Bose's counting requires.",
          he: "אטומי רובידיום בבולדר, קולורדו, ב־1995, בקירור אל מתחת ל־170 מיליארדיות הקלווין. כל משטח מראה לכמה אטומים יש כל מהירות. בראשון הגז עדיין רגיל. אחר כך צומח שיא חד במהירות אפס: האטומים מתאספים במצב אחד, כמו שהספירה של בוז מחייבת.",
        },
        alt: {
          en: "Three computer-drawn surfaces side by side. The first has a broad low hill, the second a narrow peak rising from a hill, the third almost only the narrow peak.",
          he: "שלושה משטחים משורטטים במחשב זה ליד זה. בראשון גבעה רחבה ונמוכה, בשני שיא צר שעולה מתוך גבעה, ובשלישי כמעט רק השיא הצר.",
        },
        term: "bose-einstein-condensate",
      }),
    ],
    formulas: [
      {
        tex: "\\frac{8\\pi\\nu^2}{c^3}",
        text: {
          en: "The factor he names in the letter to Einstein, with ν for the frequency. It is the number of ways light can vibrate, per unit of volume and of frequency. Everyone before had taken it from the waves of classical electrodynamics. Bose got it by dividing the possible positions and momenta of light quanta into cells of size h³.",
          he: "הגורם שהוא מזכיר במכתב לאיינשטיין, כש־ν היא התדירות. זהו מספר הדרכים שבהן אור יכול להתנודד, ליחידת נפח וליחידת תדירות. כל קודמיו לקחו אותו מהגלים של האלקטרודינמיקה הקלאסית. בוז קיבל אותו מחלוקת המקומות והתנעים האפשריים של קוונטי האור לתאים בגודל h³.",
        },
        topic: { branchSlug: "quantum", topicSlug: "black-body-radiation" },
      },
      {
        tex: "\\bar n = \\frac{1}{e^{h\\nu/k_BT} - 1}",
        text: {
          en: "The mean number of light quanta in one state of frequency ν at temperature T, which follows from the counting. Multiply it by the energy hν and by the factor above, and it is Planck's law. When hν equals k_BT there are 0.58 quanta in the state on average.",
          he: "המספר הממוצע של קוונטי אור במצב אחד בתדירות ν ובטמפרטורה T, שנובע מהספירה. כופלים אותו באנרגיה hν ובגורם שלמעלה, ומקבלים את חוק פלאנק. כש־hν שווה ל־k_BT יש במצב 0.58 קוונטים בממוצע.",
        },
        topic: { branchSlug: "quantum", topicSlug: "black-body-radiation" },
      },
      {
        tex: "\\Omega = \\frac{(n + g - 1)!}{n!\\,(g - 1)!}",
        text: {
          en: "In how many ways n identical quanta can be spread over g states, in today's notation. Two quanta over two states give 3. For two objects that can be told apart it would be 4, because one here and one there then counts twice.",
          he: "בכמה דרכים אפשר לפזר n קוונטים זהים על פני g מצבים, בסימון של היום. שני קוונטים בשני מצבים נותנים 3. לשני עצמים שאפשר להבחין ביניהם היו 4, כי אחד כאן ואחד שם נספר אז פעמיים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "bose-and-fermi-statistics" },
      },
    ],
    table: {
      title: { en: "Two particles, two states", he: "שני חלקיקים, שני מצבים" },
      intro: {
        en: "The smallest case that shows what Bose changed, counted here. Every arrangement is taken as equally likely.",
        he: "המקרה הקטן ביותר שמראה מה שינה בוז, בספירה שלנו. כל סידור נחשב סביר באותה מידה.",
      },
      header: [
        { en: "Kind of particle", he: "סוג החלקיק" },
        { en: "Arrangements", he: "סידורים" },
        { en: "Chance to find both in one state", he: "הסיכוי למצוא את שניהם באותו מצב" },
      ],
      rows: [
        [{ en: "Distinguishable, as Boltzmann counted", he: "ניתנים להבחנה, כמו שספר בולצמן" }, "4", "1/2"],
        [{ en: "Bosons, such as light quanta", he: "בוזונים, למשל קוונטי אור" }, "3", "2/3"],
        [{ en: "Fermions, such as electrons", he: "פרמיונים, למשל אלקטרונים" }, "1", "0"],
      ],
    },
    links: [
      { url: "https://physicstoday.aip.org/features/the-man-behind-bose-statistics", label: { en: "The man behind Bose statistics, by Kameshwar Wali, 2006, with the letters", he: "האיש שמאחורי הסטטיסטיקה של בוז, מאת קמשוואר ואלי, 2006, עם המכתבים, באנגלית" }, publisher: "Physics Today" },
      { url: "https://insaindia.res.in/BM/BM7_8307.pdf", label: { en: "Biographical memoir, with the letter of 4 June 1924", he: "ביוגרפיה עם המכתב מ־4 ביוני 1924, באנגלית" }, publisher: "Indian National Science Academy" },
      { url: "https://mathshistory.st-andrews.ac.uk/Biographies/Bose/", label: { en: "Satyendranath Bose, a biography", he: "סאטינדרה נאת בוז, ביוגרפיה באנגלית" }, publisher: "MacTutor, University of St Andrews" },
      { url: "https://doi.org/10.1007/BF01327326", label: { en: "Plancks Gesetz und Lichtquantenhypothese, 1924, in German", he: "המאמר על חוק פלאנק וקוונטי האור, 1924, בגרמנית" }, publisher: "Zeitschrift für Physik" },
    ],
    terms: ["bose-einstein-distribution", "bose-einstein-condensate", "photon", "planck-radiation-law", "black-body", "microstate", "phase-space", "planck-constant", "superfluidity"],
  },
  "leo-szilard": {
    figures: [
      figure("leo-szilard/refrigerator-patent.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A refrigerator with nothing that moves", he: "מקרר בלי שום חלק נע" },
        caption: {
          en: "The drawing of the refrigerator patent of Einstein and Szilard, filed in 1927 and granted in the United States in 1930. The cold is made in the vessel marked 1. The two places marked HEAT are the only drive: heat keeps the liquids going round, and there is no motor and no piston.",
          he: "השרטוט מפטנט המקרר של איינשטיין וסילארד, שהוגש ב־1927 ואושר בארצות הברית ב־1930. הקור נוצר בכלי שמסומן 1. שני המקומות המסומנים HEAT הם ההנעה היחידה: החום מזרים את הנוזלים במעגל, ואין שם מנוע ואין בוכנה.",
        },
        alt: {
          en: "Patent drawing number 1,781,541, dated Nov. 11, 1930, headed A. Einstein et al., Refrigeration: numbered vessels joined by a closed loop of pipes, with a spray inside one vessel and the signatures of the inventors below.",
          he: "שרטוט פטנט מספר 1,781,541 מ־11 בנובמבר 1930, בכותרת ⁦A. Einstein et al., Refrigeration⁩: כלים ממוספרים שמחוברים במעגל סגור של צינורות, ריסוס בתוך אחד הכלים, וחתימות הממציאים למטה.",
        },
        term: "refrigerator",
      }),
      figure("leo-szilard/neutronic-reactor-patent.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The reactor as a patent", he: "הכור כפטנט" },
        caption: {
          en: "One of the drawings of the reactor patent of Fermi and Szilard, filed in December 1944. It shows a reactor cooled by liquid, cut from top to bottom. The small circles are the ends of rods in a tank set in concrete. The patent was granted only in 1955.",
          he: "אחד השרטוטים מפטנט הכור של פרמי וסילארד, שהוגש בדצמבר 1944. רואים בו כור שמקורר בנוזל, בחתך מלמעלה למטה. העיגולים הקטנים הם קצות מוטות בתוך מכל שמוקף בטון. הפטנט אושר רק ב־1955.",
        },
        alt: {
          en: "Patent drawing number 2,708,656, figure 38: a tank of liquid with a round array of small circles above a funnel and a pipe, and a row of small wagons on rails underneath.",
          he: "שרטוט פטנט מספר 2,708,656, איור 38: מכל נוזל ובו מערך עגול של עיגולים קטנים, מתחתיו משפך וצינור, ולמטה שורת קרוניות על מסילה.",
        },
      }),
      figure("leo-szilard/petition-1945.avif", {
        beside: "biography",
        at: 6,
        title: { en: "The petition of 17 July 1945", he: "העצומה מ־17 ביולי 1945" },
        caption: {
          en: "One of the signed copies of the petition to President Truman. It asks him not to use atomic bombs against Japan unless the terms of surrender have been made public in detail and Japan has refused them. Szilard's signature is the last in the first column. Eugene Wigner signed two lines above him.",
          he: "אחד העותקים החתומים של העצומה לנשיא טרומן. היא מבקשת ממנו לא להשתמש בפצצות אטום נגד יפן, אלא אם תנאי הכניעה פורסמו בפירוט ויפן סירבה להם. החתימה של סילארד היא האחרונה בטור הראשון. יוג׳ין ויגנר חתם שתי שורות מעליו.",
        },
        alt: {
          en: "A typed page dated July 17, 1945, headed A Petition to the President of the United States, with a crossed-out stamp SECRET at the top and a dozen handwritten signatures at the bottom.",
          he: "דף מודפס במכונת כתיבה מ־17 ביולי 1945, בכותרת ⁦A Petition to the President of the United States⁩, עם חותמת SECRET מחוקה בראשו וכתריסר חתימות בכתב יד בתחתיתו.",
        },
      }),
    ],
    formulas: [
      {
        tex: "W = k_B T \\ln 2",
        text: {
          en: "The most work one molecule can give in a cylinder when you know which half it is in. At 300 K it is 2.87 × 10⁻²¹ J. All of it comes from the heat of the surroundings.",
          he: "העבודה הגדולה ביותר שמולקולה אחת בגליל יכולה לתת כשיודעים באיזה חצי היא נמצאת. ב־⁦300 K⁩ זה ⁦2.87 × 10⁻²¹ J⁩. כולה באה מהחום של הסביבה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      },
      {
        tex: "\\Delta S \\ge k_B \\ln 2",
        text: {
          en: "The price Szilard found in 1929. If the second law is to hold, finding out which half the molecule is in must make at least this much entropy, on average, in each cycle. Later work kept the amount and moved it from the measurement to the erasing of the record.",
          he: "המחיר שסילארד מצא ב־1929. כדי שהחוק השני יתקיים, הבירור באיזה חצי נמצאת המולקולה חייב ליצור לפחות כמות כזו של אנטרופיה, בממוצע, בכל מחזור. עבודות מאוחרות יותר השאירו את הכמות והעבירו אותה מהמדידה אל מחיקת הרישום.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      },
      {
        tex: "N_n = N_0\\, k^{\\,n}",
        text: {
          en: "A chain reaction in one line. Each neutron leads on average to k new ones, so after n generations N₀ neutrons have become N₀kⁿ. Below k = 1 the reaction dies out, at k = 1 it runs steadily, and above it grows.",
          he: "תגובת שרשרת בשורה אחת. כל נייטרון מוביל בממוצע ל־k נייטרונים חדשים, ולכן אחרי n דורות N₀ נייטרונים הופכים ל־N₀kⁿ. מתחת ל־⁦k = 1⁩ התגובה דועכת, ב־⁦k = 1⁩ היא נמשכת בקצב קבוע, ומעל לזה היא גדלה.",
        },
      },
    ],
    links: [
      { url: "https://www.dannen.com/szilard.html", label: { en: "Leo Szilard Online, with a dated chronology", he: "אתר על לאו סילארד עם ציר זמן מתוארך, באנגלית" }, publisher: "Gene Dannen" },
      { url: "https://www.nasonline.org/wp-content/uploads/2024/10/Szilard_Leo.pdf", label: { en: "Leo Szilard, a memoir by Eugene Wigner", he: "לאו סילארד, רשימה לזכרו מאת יוג׳ין ויגנר, באנגלית" }, publisher: "National Academy of Sciences" },
      { url: "https://catalog.archives.gov/id/6250638", label: { en: "The petition of 17 July 1945", he: "העצומה מ־17 ביולי 1945, באנגלית" }, publisher: "US National Archives" },
      { url: "https://doi.org/10.1007/BF01341281", label: { en: "The paper of 1929 on intelligent beings and entropy", he: "המאמר מ־1929 על יצורים תבוניים ואנטרופיה, בגרמנית" }, publisher: "Zeitschrift für Physik" },
    ],
    terms: ["szilard-engine", "maxwells-demon", "landauer-principle", "entropy", "second-law-of-thermodynamics", "isothermal-process", "fluctuation", "refrigerator", "boltzmann-constant"],
  },
  "rolf-landauer": {
    figures: [
      figure("rolf-landauer/one-bit-memory.avif", {
        beside: "biography",
        at: 4,
        title: { en: "One bit, built to be erased", he: "סיבית אחת, שנבנתה כדי להימחק" },
        caption: {
          en: "A memory of one bit from a laboratory in Lyon. A tiny beam bends up or down, and an electric force that depends on its position gives it two places to rest. The graph shows the energy measured along the way: two valleys, for 0 and 1, and a barrier of 5 k_BT between them. It is the kind of memory Landauer described in 1961.",
          he: "זיכרון של סיבית אחת ממעבדה בליון. קורה זעירה מתכופפת למעלה או למטה, וכוח חשמלי שתלוי במקום שלה נותן לה שני מקומות מנוחה. הגרף מראה את האנרגיה שנמדדה לאורך הדרך: שני עמקים, ל־0 ול־1, וביניהם מחסום של ⁦5 k_BT⁩. זה סוג הזיכרון שלנדאואר תיאר ב־1961.",
        },
        alt: {
          en: "A diagram of a thin beam above an electrode, read by a box marked Differential interferometer and driven by a box marked Digital Feedback loop, with an inset graph of a potential with two minima, measured and fitted.",
          he: "תרשים של קורה דקה מעל אלקטרודה, שנקראת בידי תיבה שכתוב בה ⁦Differential interferometer⁩ ומופעלת בידי תיבה שכתוב בה ⁦Digital Feedback loop⁩, ולצדו גרף קטן של פוטנציאל עם שתי נקודות מינימום, מדידה והתאמה.",
        },
        term: "landauer-principle",
      }),
      figure("rolf-landauer/erasure-work.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "The limit, measured", he: "הגבול במדידה" },
        caption: {
          en: "The average work needed to erase one bit in the Lyon memory, against the speed of the erasure. The lower dashed line is Landauer's limit, ln 2 in units of k_BT. Slow erasures, at the start of the axis, come close to it. Fast ones cost more, and none falls below.",
          he: "העבודה הממוצעת שדרושה כדי למחוק סיבית אחת בזיכרון מליון, לפי מהירות המחיקה. הקו המקווקו התחתון הוא הגבול של לנדאואר, ⁦ln 2⁩ ביחידות של ⁦k_BT⁩. מחיקות איטיות, בתחילת הציר, מתקרבות אליו. מחיקות מהירות עולות יותר, ואף אחת לא יורדת מתחתיו.",
        },
        alt: {
          en: "A graph of average work in units of k_BT against a speed on a logarithmic axis from 0.01 to 1, with data points, model curves and two horizontal dashed lines at ln 2 and at 1.",
          he: "גרף של העבודה הממוצעת ביחידות ⁦k_BT⁩ לפי מהירות, על ציר לוגריתמי מ־0.01 עד 1, עם נקודות מדידה, עקומות של מודל ושני קווים מקווקווים אופקיים, ב־⁦ln 2⁩ וב־1.",
        },
        term: "landauer-principle",
      }),
    ],
    formulas: [
      {
        tex: "Q \\ge k_B T \\ln 2",
        text: {
          en: "Landauer's limit: the least heat given off, on average, when one bit is erased at temperature T. At 300 K it is 2.87 × 10⁻²¹ J. It is a lower bound. A real erasure in a finite time gives off more.",
          he: "הגבול של לנדאואר: החום הקטן ביותר שנפלט, בממוצע, כשמוחקים סיבית אחת בטמפרטורה T. ב־⁦300 K⁩ זה ⁦2.87 × 10⁻²¹ J⁩. זה חסם תחתון. מחיקה אמיתית, בזמן סופי, פולטת יותר.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      },
      {
        tex: "\\Delta S = k_B \\ln 1 - k_B \\ln 2 = -k_B \\ln 2",
        text: {
          en: "Why erasing costs anything. Before the reset the memory may be in two states, after it only in one. Its entropy falls by k_B ln 2, so the entropy of the surroundings must rise by at least as much.",
          he: "למה מחיקה בכלל עולה משהו. לפני האיפוס הזיכרון יכול להיות בשני מצבים, ואחריו רק באחד. האנטרופיה שלו יורדת ב־⁦k_B ln 2⁩, ולכן האנטרופיה של הסביבה חייבת לעלות לפחות באותה כמות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
      },
      {
        tex: "G = \\frac{2e^2}{h}\\,\\mathcal{T}",
        text: {
          en: "His other great idea, in its modern form. A very narrow wire conducts as well as electrons get through it: G is the conductance and 𝒯 the chance of passing. With 𝒯 = 1 one channel has a resistance of about 12.9 kΩ, whatever it is made of.",
          he: "הרעיון הגדול השני שלו, בצורתו היום. תיל צר מאוד מוליך טוב כמידת היכולת של אלקטרונים לעבור דרכו: G היא המוליכות ו־𝒯 הסיכוי לעבור. כש־⁦𝒯 = 1⁩, לערוץ אחד יש התנגדות של בערך ⁦12.9 kΩ⁩, בלי קשר לחומר שממנו הוא עשוי.",
        },
      },
    ],
    table: {
      title: { en: "The least heat for erasing", he: "החום הקטן ביותר למחיקה" },
      intro: {
        en: "Landauer's limit at four temperatures, for one bit and for a gigabyte (8 × 10⁹ bits), calculated here from k_BT ln 2. Lifting a grain of sand of one milligram by one millimetre takes about 10⁻⁸ J, some four hundred times the last number in the table.",
        he: "הגבול של לנדאואר בארבע טמפרטורות, לסיבית אחת ולג׳יגה־בייט (⁦8 × 10⁹⁩ סיביות), מחושב כאן מ־⁦k_BT ln 2⁩. כדי להרים גרגר חול של מיליגרם אחד במילימטר דרושים בערך ⁦10⁻⁸ J⁩, פי ארבע מאות בערך מהמספר האחרון בטבלה.",
      },
      header: [
        { en: "Temperature", he: "טמפרטורה" },
        { en: "One bit", he: "סיבית אחת" },
        { en: "One gigabyte", he: "ג׳יגה־בייט אחד" },
      ],
      rows: [
        [{ en: "2.7 K, empty space", he: "⁦2.7 K⁩, החלל הריק" }, "2.6 × 10⁻²³ J", "2.1 × 10⁻¹³ J"],
        [{ en: "4.2 K, liquid helium", he: "⁦4.2 K⁩, הליום נוזלי" }, "4.0 × 10⁻²³ J", "3.2 × 10⁻¹³ J"],
        [{ en: "77 K, liquid nitrogen", he: "⁦77 K⁩, חנקן נוזלי" }, "7.4 × 10⁻²² J", "5.9 × 10⁻¹² J"],
        [{ en: "300 K, a warm room", he: "⁦300 K⁩, חדר חמים" }, "2.87 × 10⁻²¹ J", "2.3 × 10⁻¹¹ J"],
      ],
    },
    links: [
      { url: "https://www.nasonline.org/wp-content/uploads/2024/06/landauer-rolf.pdf", label: { en: "Rolf Landauer, a memoir by Charles Bennett and Alan Fowler", he: "רולף לנדאואר, רשימה לזכרו מאת צ׳ארלס בנט ואלן פאולר, באנגלית" }, publisher: "National Academy of Sciences" },
      { url: "https://www.ibm.com/history/rolf-landauer", label: { en: "Rolf Landauer at IBM", he: "רולף לנדאואר ב־⁦IBM⁩, באנגלית" }, publisher: "IBM" },
      { url: "https://doi.org/10.1147/rd.53.0183", label: { en: "The paper of 1961 on irreversibility and heat in computing", he: "המאמר מ־1961 על אי־הפיכות וחום בחישוב, באנגלית" }, publisher: "IBM Journal of Research and Development" },
      { url: "https://doi.org/10.1038/nature10872", label: { en: "The first measurement of the limit, 2012", he: "המדידה הראשונה של הגבול, 2012, באנגלית" }, publisher: "Nature" },
    ],
    terms: ["landauer-principle", "maxwells-demon", "szilard-engine", "entropy", "irreversible-process", "second-law-of-thermodynamics", "resistance", "boltzmann-constant", "microstate"],
  },
  "charles-bennett": {
    figures: [
      figure("charles-bennett/rna-polymerase.avif", {
        beside: "biography",
        at: 3,
        title: { en: "A computer in every cell", he: "מחשב בכל תא" },
        caption: {
          en: "The enzyme RNA polymerase moves along a strand of DNA and builds a copy of it letter by letter. Bennett used it as a natural example of computing with little waste. It is jostled forwards and backwards by heat and gains only a little on each step, at a cost of about 20 k_BT.",
          he: "האנזים ⁦RNA polymerase⁩ מתקדם לאורך גדיל של DNA ובונה לו עותק אות אחרי אות. בנט הביא אותו כדוגמה מהטבע לחישוב עם מעט בזבוז. החום מטלטל אותו קדימה ואחורה, והוא מתקדם רק מעט בכל צעד, במחיר של בערך ⁦20 k_BT⁩.",
        },
        alt: {
          en: "A drawing of a DNA double helix opened into two strands of letters, with a blob labelled RNA polymerase on one strand and a growing chain labelled RNA Transcript.",
          he: "ציור של סליל DNA כפול שנפתח לשני גדילים של אותיות, גוש שכתוב לידו ⁦RNA polymerase⁩ על אחד הגדילים, ושרשרת הולכת ונבנית שכתוב לידה ⁦RNA Transcript⁩.",
        },
        term: "reversible-process",
      }),
      figure("charles-bennett/teleportation.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Sending a state without sending the photon", he: "להעביר מצב בלי להעביר את הפוטון" },
        caption: {
          en: "The scheme of 1993, with time running along the arrow. A and B share a pair of entangled particles. A measures the incoming photon together with one of the pair and sends the result, two ordinary bits. With them B turns the other particle into the state the photon had. The state at A is lost, so nothing has been copied.",
          he: "התכנית מ־1993. הזמן מתקדם לאורך החץ. ל־A ול־B יש זוג משותף של חלקיקים שזורים. A מודד את הפוטון שהגיע יחד עם אחד מהזוג ושולח את התוצאה, שתי סיביות רגילות. בעזרתן B מביא את החלקיק השני למצב שהיה לפוטון. המצב אצל A אובד, ולכן שום דבר לא הועתק.",
        },
        alt: {
          en: "A diagram with two circles, A and B. A wavy line marked Photon with quantum state enters A and another leaves B. A dashed line marked EPR pair and a double line marked Two bits join them.",
          he: "תרשים עם שני עיגולים, A ו־B. קו גלי שכתוב לידו ⁦Photon with quantum state⁩ נכנס ל־A וקו גלי נוסף יוצא מ־B. קו מקווקו שכתוב לידו ⁦EPR pair⁩ וקו כפול שכתוב לידו ⁦Two bits⁩ מחברים ביניהם.",
        },
        term: "photon",
      }),
    ],
    formulas: [
      {
        tex: "W_{\\text{net}} = k_B T \\ln 2 - Q_{\\text{erase}} \\le 0",
        text: {
          en: "Bennett's account of the demon over a full cycle. The engine gains at most k_BT ln 2. Wiping the demon's record, so that it can start again, gives off at least that much heat. At best the two cancel.",
          he: "החשבון של בנט לשד במחזור שלם. המנוע מרוויח לכל היותר ⁦k_BT ln 2⁩. מחיקת הרישום של השד, כדי שיוכל להתחיל מחדש, פולטת לפחות אותה כמות של חום. במקרה הטוב ביותר השניים מתקזזים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      },
      {
        tex: "x \\;\\to\\; (x, f(x))",
        text: {
          en: "How to compute without erasing. Keep the input x beside the answer f(x), and every step can be run backwards. Bennett showed in 1973 that the scratch work can be undone too, once the answer has been copied out.",
          he: "איך לחשב בלי למחוק. שומרים את הקלט x לצד התשובה ⁦f(x)⁩, ואז אפשר להריץ כל צעד לאחור. בנט הראה ב־1973 שגם את חישובי הביניים אפשר לבטל, אחרי שהתשובה הועתקה החוצה.",
        },
      },
      {
        tex: "|\\phi\\rangle_A \\;\\xrightarrow{\\;1\\text{ pair}\\;+\\;2\\text{ bits}\\;}\\; |\\phi\\rangle_B",
        text: {
          en: "Teleportation of a quantum state from A to B. It uses up one shared entangled pair and needs two ordinary bits, which travel no faster than light.",
          he: "טלפורטציה של מצב קוונטי מ־A אל B. היא צורכת זוג שזור אחד ודורשת שתי סיביות רגילות, שאינן נעות מהר יותר מהאור.",
        },
      },
    ],
    table: {
      title: { en: "What a step costs", he: "כמה עולה צעד" },
      intro: {
        en: "Energy turned into heat, in units of k_BT, as Bennett listed it in his review of 1982. The first row is Landauer's limit. One k_BT at 300 K is 4.1 × 10⁻²¹ J.",
        he: "האנרגיה שהופכת לחום, ביחידות של ⁦k_BT⁩, כפי שבנט הביא אותה בסקירה שלו מ־1982. השורה הראשונה היא הגבול של לנדאואר. ⁦k_BT⁩ אחד ב־⁦300 K⁩ הוא ⁦4.1 × 10⁻²¹ J⁩.",
      },
      header: [
        { en: "Process", he: "תהליך" },
        { en: "Cost in k_BT", he: "מחיר ב־⁦k_BT⁩" },
      ],
      rows: [
        [{ en: "Erasing one bit, at least", he: "מחיקת סיבית אחת, לפחות" }, "0.69"],
        [{ en: "RNA polymerase, one letter", he: "⁦RNA polymerase⁩, אות אחת" }, { en: "about 20", he: "בערך 20" }],
        [{ en: "Copying DNA and building proteins, one unit", he: "העתקת DNA ובניית חלבונים, יחידה אחת" }, { en: "20 to 100", he: "20 עד 100" }],
        [{ en: "One discharge of a nerve cell", he: "פריקה אחת של תא עצב" }, { en: "about 10¹¹", he: "בערך ⁦10¹¹⁩" }],
      ],
    },
    links: [
      { url: "https://research.ibm.com/people/charles-bennett", label: { en: "Charles Bennett at IBM Research", he: "צ׳ארלס בנט ב־⁦IBM Research⁩, באנגלית" }, publisher: "IBM Research" },
      { url: "https://research.ibm.com/blog/2025-turing-award", label: { en: "The Turing Award for 2025", he: "פרס טיורינג לשנת 2025, באנגלית" }, publisher: "IBM Research" },
      { url: "https://arxiv.org/abs/physics/0210005", label: { en: "Notes on Landauer's principle, by Bennett", he: "הערות על עקרון לנדאואר, מאת בנט, באנגלית" }, publisher: "arXiv" },
      { url: "https://doi.org/10.1103/PhysRevLett.70.1895", label: { en: "The teleportation paper of 1993", he: "המאמר על טלפורטציה מ־1993, באנגלית" }, publisher: "Physical Review Letters" },
    ],
    terms: ["maxwells-demon", "landauer-principle", "szilard-engine", "reversible-process", "irreversible-process", "entropy", "second-law-of-thermodynamics", "photon", "polarization"],
  },
  "john-b-johnson": {
    figures: [
      figure("john-b-johnson/oscillograph-tube.avif", {
        beside: "biography",
        at: 2,
        title: { en: "The oscillograph tube of 1922", he: "שפופרת האוסצילוגרף מ־1922" },
        caption: {
          en: "Johnson's cathode-ray tube, from his article of November 1922. The hot cathode sits near the narrow end and the screen is the wide one. A trace of gas inside pulls the beam together to a spot of about a millimetre. It ran on 300 to 400 volts, where older tubes needed 10,000 or more.",
          he: "שפופרת הקרן הקתודית של ג׳ונסון, מתוך המאמר שלו מנובמבר 1922. הקתודה החמה נמצאת ליד הקצה הצר, והמסך הוא הקצה הרחב. מעט גז בפנים מכנס את האלומה לנקודה של בערך מילימטר. היא פעלה ב־300 עד 400 וולט, ושפופרות ישנות יותר נזקקו ל־10,000 ויותר.",
        },
        alt: {
          en: "A photograph of a long glass tube that widens like a flask, with a dark plug and small electrodes at the narrow end.",
          he: "תצלום של שפופרת זכוכית ארוכה שמתרחבת כמו בקבוק, עם תקע כהה ואלקטרודות קטנות בקצה הצר.",
        },
      }),
      figure("john-b-johnson/noise-circuit.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A resistor listened to", he: "מאזינים לנגד" },
        caption: {
          en: "The circuit as Johnson drew it for the magazine of Bell Laboratories in February 1927. R is a resistor with no battery. The amplifier multiplies its voltage about a million times, the thermocouple (T.C.) turns the result into heat, and the galvanometer (G.) shows it.",
          he: "המעגל כפי שג׳ונסון צייר אותו לעיתון של מעבדות בל בפברואר 1927. R הוא נגד בלי סוללה. המגבר מכפיל את המתח שלו בערך פי מיליון, הצמד התרמי (⁦T.C.⁩) הופך את התוצאה לחום, והגלוונומטר (⁦G.⁩) מראה אותה.",
        },
        alt: {
          en: "A line drawing of a circuit: a zigzag marked R joined by two wires to a box marked AMPL., then to a circle marked T.C. and a circle marked G.",
          he: "שרטוט של מעגל: קו שבור שמסומן R מחובר בשני חוטים לתיבה שכתוב בה ⁦AMPL.⁩, ואחריה לעיגול שמסומן ⁦T.C.⁩ ולעיגול שמסומן ⁦G.⁩",
        },
        term: "johnson-noise",
      }),
      figure("john-b-johnson/voltage-squared-resistance.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "Six conductors, one line", he: "שישה מוליכים, קו אחד" },
        caption: {
          en: "Figure 4 of the paper of 1928. The mean squared voltage is plotted against the resistance. The marks stand for carbon, a metal alloy and four salt solutions, and they all fall on one line through zero. What carries the current makes no difference.",
          he: "איור 4 מהמאמר של 1928. ריבוע המתח הממוצע מוצג לפי ההתנגדות. הסימנים מייצגים פחמן, סגסוגת מתכת וארבע תמיסות של מלחים, וכולם נופלים על קו אחד שעובר דרך האפס. אין הבדל לפי מה שנושא את הזרם.",
        },
        alt: {
          en: "A printed graph of voltage squared against resistance, with a straight line from the origin and a legend listing carbon filament, advance wire, CuSO4, NaCl, K2CrO4 and Ca(NO3)2.",
          he: "גרף מודפס של ריבוע המתח לפי ההתנגדות, עם קו ישר מהראשית ומקרא שמונה חוט פחמן, תיל Advance ואת המלחים ⁦CuSO4, NaCl, K2CrO4, Ca(NO3)2⁩.",
        },
        term: "resistance",
      }),
      figure("john-b-johnson/noise-temperature.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "Noise as a thermometer", he: "רעש בתור מד־חום" },
        caption: {
          en: "Figure 6 of the same paper. The noise of three wire resistors, divided by their resistance, is plotted against the absolute temperature, from liquid air to boiling water. The line runs to zero at absolute zero.",
          he: "איור 6 מאותו מאמר. הרעש של שלושה נגדי תיל, מחולק בהתנגדות שלהם, מוצג לפי הטמפרטורה המוחלטת, מאוויר נוזלי ועד מים רותחים. הקו מגיע לאפס באפס המוחלט.",
        },
        alt: {
          en: "A printed graph with temperature from 0 to 400 degrees K on one axis and a power in watts on the other, with points at four temperatures along a straight line from the origin.",
          he: "גרף מודפס עם טמפרטורה מ־0 עד 400 מעלות קלווין בציר אחד והספק בוואט בציר השני, ונקודות בארבע טמפרטורות לאורך קו ישר מהראשית.",
        },
        term: "absolute-zero",
      }),
    ],
    formulas: [
      {
        tex: "\\langle V^2\\rangle = 4 k_B T R\\, \\Delta f",
        text: {
          en: "The mean squared noise voltage across a resistor R at temperature T, in a band of frequencies Δf. For 10 kΩ, 10 kHz and 300 K the root mean square voltage is 1.29 µV. Johnson measured the law and Nyquist explained it.",
          he: "ריבוע מתח הרעש הממוצע על נגד R בטמפרטורה T, בתחום תדרים Δf. ל־⁦10 kΩ⁩, ⁦10 kHz⁩ ו־⁦300 K⁩ המתח האפקטיבי (שורש ממוצע הריבועים) הוא ⁦1.29 µV⁩. ג׳ונסון מדד את החוק ונייקוויסט הסביר אותו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      },
      {
        tex: "P = k_B T\\, \\Delta f",
        text: {
          en: "The most noise power a resistor can hand to a matched circuit. The resistance has dropped out. At 300 K it is 4.1 × 10⁻²¹ W for every hertz.",
          he: "הספק הרעש הגדול ביותר שנגד יכול למסור למעגל מתואם. ההתנגדות נעלמה מהנוסחה. ב־⁦300 K⁩ זה ⁦4.1 × 10⁻²¹ W⁩ לכל הרץ.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      },
      {
        tex: "k_B = \\frac{\\langle V^2\\rangle}{4 T R\\, \\Delta f}",
        text: {
          en: "The same law read the other way. Measure the noise, the temperature, the resistance and the band, and Boltzmann's constant follows. Johnson did this in 1928 and came within 8 percent of today's value.",
          he: "אותו חוק בכיוון ההפוך. מודדים את הרעש, הטמפרטורה, ההתנגדות ותחום התדרים, ומקבלים את קבוע בולצמן. ג׳ונסון עשה זאת ב־1928 והגיע עד כדי 8 אחוזים מהערך של היום.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      },
    ],
    table: {
      title: { en: "Boltzmann's constant from a hiss", he: "קבוע בולצמן מתוך רחש" },
      intro: {
        en: "Johnson's values from his paper of 1928, converted to joules per kelvin, beside the accepted value he quoted and the one fixed since 2019.",
        he: "הערכים של ג׳ונסון מהמאמר של 1928, בג׳אול לקלווין, לצד הערך המקובל שהוא ציטט והערך שנקבע ב־2019.",
      },
      header: [
        { en: "Source", he: "מקור" },
        { en: "k_B in J/K", he: "k_B ב־⁦J/K⁩" },
      ],
      rows: [
        [{ en: "Johnson, lowest single result", he: "ג׳ונסון, התוצאה הנמוכה ביותר" }, "0.95 × 10⁻²³"],
        [{ en: "Johnson, highest single result", he: "ג׳ונסון, התוצאה הגבוהה ביותר" }, "1.70 × 10⁻²³"],
        [{ en: "Johnson, average of 23 results", he: "ג׳ונסון, ממוצע של 23 תוצאות" }, "1.27 × 10⁻²³"],
        [{ en: "Accepted in 1928", he: "הערך המקובל ב־1928" }, "1.372 × 10⁻²³"],
        [{ en: "Fixed since 2019", he: "הערך הקבוע מאז 2019" }, "1.380649 × 10⁻²³"],
      ],
    },
    links: [
      { url: "https://doi.org/10.1103/PhysRev.32.97", label: { en: "The paper of 1928 on thermal agitation in conductors", he: "המאמר מ־1928 על התנועה התרמית במוליכים, באנגלית" }, publisher: "Physical Review" },
      { url: "https://archive.org/details/sim_record-at-t-bell-laboratories_1927-02_3_6", label: { en: "Johnson's own short account, February 1927", he: "תיאור קצר של ג׳ונסון עצמו, פברואר 1927, באנגלית" }, publisher: "Bell Laboratories Record, Internet Archive" },
      { url: "https://archive.org/details/bstj1-2-142", label: { en: "The article of 1922 on the oscillograph tube", he: "המאמר מ־1922 על שפופרת האוסצילוגרף, באנגלית" }, publisher: "Bell System Technical Journal, Internet Archive" },
      { url: "https://aip.brightspotcdn.com/PTO.v24.i2.71_2.online.pdf", label: { en: "Obituary, February 1971", he: "דברים לזכרו, פברואר 1971, באנגלית" }, publisher: "Physics Today" },
    ],
    terms: ["johnson-noise", "fluctuation-dissipation-theorem", "fluctuation", "resistor", "resistance", "equipartition-theorem", "boltzmann-constant", "absolute-zero"],
  },
  "thomas-andrews": {
    figures: [
      figure("thomas-andrews/apparatus-plate.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The pressure apparatus", he: "מתקן הלחץ" },
        caption: {
          en: "The plate of the 1869 paper. The gas sits in a fine glass tube above mercury. Turning a steel screw at the bottom presses water against the mercury and squeezes the gas. In Fig. 6 two tubes stand side by side, one with air as a pressure gauge and one with carbon dioxide, and water from the heated tank keeps the second at a fixed temperature.",
          he: "הלוח מהמאמר של 1869. הגז נמצא בצינור זכוכית דק מעל כספית. סיבוב של בורג פלדה בתחתית לוחץ מים על הכספית ודוחס את הגז. באיור 6 עומדים שני צינורות זה ליד זה, האחד עם אוויר, שמשמש מד לחץ, והאחר עם פחמן דו־חמצני, ומים מהמכל המחומם שומרים עליו בטמפרטורה קבועה.",
        },
        alt: {
          en: "An engraved plate with seven drawings of upright metal tubes on a table, each with a thin glass tube on top and a screw handle below. In the largest one a lamp heats a tank of water beside a box with two tubes.",
          he: "לוח חרוט עם שבעה ציורים של צינורות מתכת עומדים על שולחן, ובכל אחד צינור זכוכית דק למעלה וידית בורג למטה. בגדול שבהם מנורה מחממת מכל מים ליד תיבה עם שני צינורות.",
        },
        term: "critical-point",
      }),
      figure("thomas-andrews/isotherms-1869.avif", {
        beside: "biography",
        at: 5,
        title: { en: "The curves of 1869", he: "העקומות של 1869" },
        caption: {
          en: "Andrews's own diagram for carbon dioxide. Pressure runs along the horizontal axis in atmospheres, and the volume grows upwards. At 13.1 and 21.5 °C the volume drops steeply at one pressure, where the gas turns to liquid. At 31.1 °C, just above the critical point, the drop has become a bend, and at 48.1 °C it is gone. The dashed curves are for air.",
          he: "התרשים של אנדרוז עצמו לפחמן דו־חמצני. הלחץ נמדד לאורך הציר האופקי באטמוספרות, והנפח גדל כלפי מעלה. ב־13.1 וב־⁦21.5 °C⁩ הנפח צונח בלחץ אחד, שבו הגז הופך לנוזל. ב־⁦31.1 °C⁩, קצת מעל הנקודה הקריטית, הצניחה נעשתה כיפוף, וב־⁦48.1 °C⁩ היא נעלמה. העקומות המקווקוות הן של אוויר.",
        },
        alt: {
          en: "A printed graph with scales from 50 to 110 atmospheres. Six solid curves are marked with temperatures from 13.1 to 48.1 degrees. The two coldest have a vertical part.",
          he: "גרף מודפס עם סולמות מ־50 עד 110 אטמוספרות. שש עקומות רציפות מסומנות בטמפרטורות מ־13.1 עד 48.1 מעלות. בשתי הקרות ביותר יש קטע אנכי.",
        },
        term: "isothermal-process",
      }),
    ],
    formulas: [
      {
        tex: "\\left(\\frac{\\partial P}{\\partial V}\\right)_{T_c} = 0, \\qquad \\left(\\frac{\\partial^2 P}{\\partial V^2}\\right)_{T_c} = 0",
        text: {
          en: "The critical point in modern form. On the curve at the critical temperature there is one point where the pressure stops changing with the volume. Below that temperature the point widens into a flat stretch, where liquid and vapour exist together. Above it the curve is never flat.",
          he: "הנקודה הקריטית בניסוח של היום. בעקומה של הטמפרטורה הקריטית יש נקודה אחת שבה הלחץ מפסיק להשתנות עם הנפח. מתחת לטמפרטורה הזאת הנקודה מתרחבת לקטע ישר, שבו נוזל ואדים קיימים יחד. מעליה העקומה לעולם אינה אופקית.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      },
      {
        tex: "\\frac{PV}{nRT} \\approx 0.6",
        text: {
          en: "How far carbon dioxide is from an ideal gas just before it condenses. For an ideal gas the ratio is 1. Andrews found that at 13.1 °C and about 49 atmospheres the gas fills little more than three fifths of the volume that the ideal gas law gives.",
          he: "עד כמה פחמן דו־חמצני רחוק מגז אידאלי רגע לפני שהוא מתעבה. בגז אידאלי היחס הוא 1. אנדרוז מצא שב־⁦13.1 °C⁩ ובלחץ של בערך 49 אטמוספרות הגז תופס רק קצת יותר משלוש חמישיות מהנפח שנותן חוק הגז האידאלי.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
    ],
    table: {
      title: { en: "His carbon dioxide against today's values", he: "פחמן דו־חמצני אצלו ובערכים של היום" },
      intro: {
        en: "Andrews read the pressure from the volume of a column of air, as if air obeyed Boyle's law exactly. He knew that it does not quite, and said so. At these pressures air is about 2% denser than the law says, which explains most of the difference. The modern pressures are from the NIST Chemistry WebBook.",
        he: "אנדרוז קרא את הלחץ מתוך הנפח של עמודת אוויר, כאילו האוויר מציית לחוק בויל בדיוק. הוא ידע שזה לא לגמרי כך, וכתב זאת. בלחצים האלה האוויר צפוף בערך ב־2% יותר ממה שהחוק אומר, וזה מסביר את רוב ההפרש. הלחצים של היום הם מתוך NIST Chemistry WebBook.",
      },
      header: [
        { en: "Quantity", he: "גודל" },
        { en: "Andrews, 1869", he: "אנדרוז, 1869" },
        { en: "Today", he: "היום" },
      ],
      rows: [
        [{ en: "Critical temperature", he: "הטמפרטורה הקריטית" }, "30.92 °C", "30.98 °C"],
        [{ en: "Pressure at which the gas condenses at 13.1 °C", he: "הלחץ שבו הגז מתעבה ב־⁦13.1 °C⁩" }, "48.9 atm", "47.9 atm"],
        [{ en: "Pressure at which the gas condenses at 21.5 °C", he: "הלחץ שבו הגז מתעבה ב־⁦21.5 °C⁩" }, "60.1 atm", "58.5 atm"],
      ],
    },
    links: [
      { url: "https://archive.org/details/cu31924012212019", label: { en: "The Scientific Papers of the Late Thomas Andrews, 1889, with a memoir", he: "The Scientific Papers of the Late Thomas Andrews‏, 1889, עם תולדות חייו" }, publisher: "Internet Archive" },
      { url: "https://commons.wikimedia.org/wiki/File:The_Bakerian_Lecture.-On_the_Continuity_of_the_Gaseous_and_Liquid_States_of_Matter_(IA_jstor-109009).pdf", label: { en: "The Bakerian Lecture of 1869, the whole paper with its plate", he: "הרצאת בייקר של 1869, המאמר המלא עם הלוח" }, publisher: "Wikimedia Commons" },
      { url: "https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389", label: { en: "Carbon dioxide: measured properties", he: "פחמן דו־חמצני: תכונות מדודות" }, publisher: "NIST Chemistry WebBook" },
    ],
    terms: ["critical-point", "critical-opalescence", "phase-transition", "isothermal-process", "pv-diagram", "coexistence-curve", "phase-diagram", "van-der-waals-equation", "vapour-pressure"],
  },
  "kenneth-wilson": {
    figures: [
      figure("kenneth-wilson/block-spins.avif", {
        beside: "biography",
        at: 3,
        title: { en: "From spins to blocks", he: "מספינים לגושים" },
        caption: {
          en: "Leo Kadanoff's picture of 1966. Four neighbouring spins are replaced by one that points the way they do, and the grid is drawn again at the old size. Wilson turned this step into a calculation, in which the new spins may act on each other in every possible way. In a real magnet the four often disagree, and a rule must decide.",
          he: "התמונה של ליאו קדנוף מ־1966. ארבעה ספינים שכנים מוחלפים באחד שמצביע לכיוון שלהם, והסריג מצויר שוב בגודל הישן. וילסון הפך את הצעד הזה לחישוב, שבו הספינים החדשים יכולים לפעול זה על זה בכל דרך אפשרית. במגנט אמיתי הארבעה לא תמיד מסכימים, וצריך כלל שיכריע.",
        },
        alt: {
          en: "Two grids of arrows that point up or down. A marked region of 6 by 4 arrows in the lower grid becomes 3 by 2 larger arrows in the upper one.",
          he: "שני סריגים של חצים שמצביעים למעלה או למטה. אזור מסומן של 6 על 4 חצים בסריג התחתון הופך ל־3 על 2 חצים גדולים יותר בעליון.",
        },
        term: "renormalisation-group",
      }),
      figure("kenneth-wilson/critical-ising.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A magnet near its critical point", he: "מגנט ליד הנקודה הקריטית שלו" },
        caption: {
          en: "A computer simulation of the two-dimensional Ising model very close to its critical temperature. Dark and light are spins pointing up and down. There are patches of every size, with smaller patches inside them, and no size stands out. This is the problem that Wilson's method was made for.",
          he: "הדמיית מחשב של מודל איזינג בשני ממדים, קרוב מאוד לטמפרטורה הקריטית. כהה ובהיר הם ספינים שמצביעים למעלה ולמטה. יש כתמים בכל הגדלים, ובתוכם כתמים קטנים יותר, ואף גודל אינו בולט. לבעיה כזאת נועדה השיטה של וילסון.",
        },
        alt: {
          en: "A square filled with irregular dark and light patches, from single dots to large ragged areas.",
          he: "ריבוע מלא בכתמים כהים ובהירים לא סדירים, מנקודות בודדות ועד אזורים גדולים ומשוננים.",
        },
        term: "ising-model",
      }),
    ],
    formulas: [
      {
        tex: "K' = R(K), \\qquad K^{*} = R(K^{*})",
        text: {
          en: "One step of the renormalisation group. K stands for all the strengths with which the parts of the system act on each other. R averages over the shortest scale and gives the strengths of what remains. At a fixed point the step changes nothing: the system looks the same at every magnification.",
          he: "צעד אחד של חבורת הרנורמליזציה. K מייצג את כל העוצמות שבהן חלקי המערכת פועלים זה על זה. R ממצע על הסולם הקצר ביותר ונותן את העוצמות של מה שנשאר. בנקודת שבת הצעד לא משנה דבר: המערכת נראית אותו דבר בכל הגדלה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      },
      {
        tex: "\\nu = \\frac{\\ln b}{\\ln \\lambda}",
        text: {
          en: "Where an exponent comes from. In one step lengths shrink by the factor b, and a small distance from the critical temperature grows by the factor λ. Together they fix ν, which says how fast the correlation length grows as the critical point is approached.",
          he: "מאיפה בא מעריך. בצעד אחד האורכים מתכווצים פי b, ומרחק קטן מהטמפרטורה הקריטית גדל פי λ. שניהם יחד קובעים את ν, שאומר כמה מהר גדל אורך הקורלציה כשמתקרבים לנקודה הקריטית.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      },
      {
        tex: "\\beta = \\frac{1}{2} - \\frac{\\varepsilon}{6} + \\dots, \\qquad \\nu = \\frac{1}{2} + \\frac{\\varepsilon}{12} + \\dots, \\qquad \\varepsilon = 4 - d",
        text: {
          en: "The expansion of 1972, for the Ising model. In four dimensions Landau's values are right. The number of dimensions d is treated as a quantity that can be a little less than four, and the corrections are calculated in powers of the difference. For our space ε is 1.",
          he: "הפיתוח מ־1972, למודל איזינג. בארבעה ממדים הערכים של לנדאו נכונים. מתייחסים למספר הממדים d כאל גודל שיכול להיות קצת פחות מארבע, ומחשבים את התיקונים בחזקות של ההפרש. במרחב שלנו ε הוא 1.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      },
      {
        tex: "\\langle W(C)\\rangle \\sim e^{-\\sigma A}, \\qquad V(r) = \\sigma r",
        text: {
          en: "Quarks on a lattice, 1974. W is the Wilson loop, a quantity measured around a closed path C in space and time. If it falls with the area A inside the path, the energy V of a quark and an antiquark grows in proportion to their distance r, and they cannot be pulled apart.",
          he: "קווארקים על סריג, 1974. W היא לולאת וילסון, גודל שנמדד לאורך מסלול סגור C במרחב ובזמן. אם היא קטנה עם השטח A שבתוך המסלול, האנרגיה V של קווארק ואנטי־קווארק גדלה ביחס ישר למרחק r ביניהם, ואי אפשר להפריד אותם.",
        },
      },
    ],
    table: {
      title: { en: "Exponents of the three-dimensional Ising model", he: "המעריכים של מודל איזינג בשלושה ממדים" },
      intro: {
        en: "Three exponents by three methods. The middle column is the first correction of the expansion around four dimensions, with ε = 1. It moves every value from Landau's towards the right one. The last column is modern, from the most precise calculation of 2016.",
        he: "שלושה מעריכים בשלוש שיטות. העמודה האמצעית היא התיקון הראשון בפיתוח סביב ארבעה ממדים, עם ε = 1. הוא מזיז כל ערך מזה של לנדאו לעבר הערך הנכון. העמודה האחרונה מודרנית, מתוך החישוב המדויק של 2016.",
      },
      header: [
        { en: "Exponent", he: "מעריך" },
        { en: "Landau", he: "לנדאו" },
        { en: "First correction", he: "התיקון הראשון" },
        { en: "Modern", he: "היום" },
      ],
      rows: [
        [{ en: "β, the order below the critical point", he: "β, הסדר מתחת לנקודה הקריטית" }, "0.5", "0.33", "0.326"],
        [{ en: "ν, the correlation length", he: "ν, אורך הקורלציה" }, "0.5", "0.58", "0.630"],
        [{ en: "γ, the response to a small field", he: "γ, התגובה לשדה קטן" }, "1", "1.17", "1.237"],
      ],
    },
    links: [
      { url: "https://www.nobelprize.org/uploads/2018/06/wilson-lecture-2.pdf", label: { en: "His Nobel lecture, 1982", he: "הרצאת נובל שלו, 1982, באנגלית" }, publisher: "The Nobel Prize" },
      { url: "https://www.nobelprize.org/prizes/physics/1982/wilson/biographical/", label: { en: "His own account of his life", he: "תולדות חייו במילותיו, באנגלית" }, publisher: "The Nobel Prize" },
      { url: "https://arxiv.org/abs/1405.7086", label: { en: "Michael Peskin: Ken Wilson, Solving the Strong Interactions", he: "מייקל פסקין על דרכו של וילסון אל הכוח החזק, באנגלית" }, publisher: "arXiv" },
      { url: "https://arxiv.org/abs/1312.6861", label: { en: "Andreas Kronfeld: Kenneth Geddes Wilson, with memories of Cornell", he: "אנדראס קרונפלד: על וילסון, עם זיכרונות מקורנל, באנגלית" }, publisher: "arXiv" },
      { url: "https://physicstoday.aip.org/obituaries/kenneth-geddes-wilson", label: { en: "Obituary", he: "דברים לזכרו, באנגלית" }, publisher: "Physics Today" },
    ],
    terms: ["renormalisation-group", "universality", "critical-exponent", "critical-point", "correlation-length", "ising-model", "phase-transition", "gauge-invariance", "mean-field-theory"],
  },
  "lev-landau": {
    figures: [
      figure("lev-landau/kharkiv-1934.avif", {
        beside: "biography",
        at: 2,
        title: { en: "With Niels Bohr in Kharkiv, 1934", he: "עם נילס בוהר בחרקיב, 1934" },
        caption: {
          en: "A Kharkiv newspaper of 20 May 1934 on the conference that Landau organised. The printed line names, in order, Landau, Bohr, Léon Rosenfeld and Matvei Bronstein.",
          he: "עיתון מחרקיב מ־20 במאי 1934, על הכנס שלנדאו ארגן. השורה המודפסת מונה לפי הסדר את לנדאו, בוהר, לאון רוזנפלד ומטוויי ברונשטיין.",
        },
        alt: {
          en: "A coarse newspaper picture of four men talking around a table, with two lines of Russian text below.",
          he: "תמונת עיתון גסה של ארבעה גברים שמשוחחים סביב שולחן, ומתחתיה טקסט ברוסית.",
        },
      }),
      figure("lev-landau/kharkiv-office.avif", {
        beside: "biography",
        at: 3,
        title: { en: "His office in Kharkiv", he: "חדר העבודה שלו בחרקיב" },
        caption: {
          en: "Landau's office in the old building of the institute in Kharkiv, photographed in 2020. He led the theory group there from 1932 to 1937, the years in which the theory of phase transitions was written.",
          he: "חדר העבודה של לנדאו בבניין הישן של המכון בחרקיב, בצילום מ־2020. הוא עמד שם בראש הקבוצה התאורטית מ־1932 עד 1937, השנים שבהן נכתבה תאוריית מעברי הפאזה.",
        },
        alt: {
          en: "A bright room with a wooden desk, a lamp, a portrait on the wall and a model crocodile hanging on the curtain.",
          he: "חדר מואר ובו שולחן כתיבה מעץ, מנורה, דיוקן על הקיר ודגם של תנין שתלוי על הווילון.",
        },
        term: "phase-transition",
      }),
      figure("lev-landau/collected-works.avif", {
        beside: "biography",
        at: 7,
        title: { en: "His collected papers", he: "אוסף מאמריו" },
        caption: {
          en: "The two volumes of Landau's papers in Russian, edited by Evgeny Lifshitz and published in Moscow in 1969, the year after his death.",
          he: "שני הכרכים של מאמרי לנדאו ברוסית, בעריכת יבגני ליפשיץ, שיצאו במוסקבה ב־1969, שנה אחרי מותו.",
        },
        alt: {
          en: "Two dark cloth-bound books, one showing its cover, with the name L. D. Landau stamped in Russian letters.",
          he: "שני ספרים בכריכת בד כהה, אחד מהם מראה את כריכתו, ועליה מוטבע השם ל. ד. לנדאו באותיות רוסיות.",
        },
      }),
    ],
    formulas: [
      {
        tex: "F(m) = F_0 + a\\,t\\,m^2 + b\\,m^4 + \\dots, \\qquad t = \\frac{T - T_c}{T_c}",
        text: {
          en: "The free energy near a transition as a power series in the order parameter m. Odd powers are missing because turning the order round costs nothing. Above the critical temperature the lowest point is at m = 0. Below it t is negative, and the single valley splits into two.",
          he: "האנרגיה החופשית ליד מעבר, כטור חזקות של פרמטר הסדר m. החזקות האי־זוגיות חסרות כי היפוך הסדר לא עולה דבר. מעל הטמפרטורה הקריטית הנקודה הנמוכה ביותר היא ב־m = 0. מתחתיה t שלילי, והעמק היחיד מתפצל לשניים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      },
      {
        tex: "m = \\pm\\sqrt{-\\frac{a\\,t}{2b}} \\qquad (t < 0)",
        text: {
          en: "The order that appears below the critical temperature. It grows as a square root, so Landau's exponent β is 1/2. Real magnets and fluids in three dimensions give about a third, because the fluctuations that the theory leaves out matter there.",
          he: "הסדר שמופיע מתחת לטמפרטורה הקריטית. הוא גדל כמו שורש ריבועי, ולכן המעריך β של לנדאו הוא 1/2. מגנטים ונוזלים אמיתיים בשלושה ממדים נותנים בערך שליש, כי התנודות שהתאוריה משמיטה חשובות שם.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      },
      {
        tex: "v_c = \\min_p \\frac{\\varepsilon(p)}{p}",
        text: {
          en: "How fast a superfluid may flow. An excitation of momentum p costs the energy ε(p). Below the speed v_c the moving liquid cannot pay for even the cheapest one, so it has no way to lose energy to the walls.",
          he: "כמה מהר נוזל־על יכול לזרום. עירור עם תנע p עולה אנרגיה ε(p). מתחת למהירות v_c הנוזל הנע לא יכול לשלם אפילו על הזול ביותר, ולכן אין לו דרך לאבד אנרגיה לדפנות.",
        },
      },
      {
        tex: "E_n = \\hbar\\omega_c\\left(n + \\tfrac{1}{2}\\right), \\qquad \\omega_c = \\frac{eB}{m_e}",
        text: {
          en: "Landau levels, 1930: the energy of an electron circling in a magnetic field B, for the motion across the field. The steps are equal, and they grow in proportion to the field.",
          he: "רמות לנדאו, 1930: האנרגיה של אלקטרון שמסתובב בשדה מגנטי B, עבור התנועה בניצב לשדה. המדרגות שוות, וגודלן יחסי לשדה.",
        },
      },
    ],
    links: [
      { url: "https://www.nobelprize.org/prizes/physics/1962/landau/biographical/", label: { en: "Biography on the site of the Nobel Prize", he: "ביוגרפיה באתר של פרס נובל, באנגלית" }, publisher: "The Nobel Prize" },
      { url: "https://www.nobelprize.org/prizes/physics/1962/ceremony-speech/", label: { en: "The speech at the prize ceremony of 1962", he: "הנאום בטקס הפרס של 1962, באנגלית" }, publisher: "The Nobel Prize" },
      { url: "https://kipt.kharkov.ua/itp/akhiezer/en/recollections/landau_90/index.html", label: { en: "Memories of Landau by his pupil Alexander Akhiezer", he: "זיכרונות על לנדאו מאת תלמידו אלכסנדר אחייזר, באנגלית" }, publisher: "Kharkiv Institute of Physics and Technology" },
      { url: "https://mathshistory.st-andrews.ac.uk/Biographies/Landau_Lev/", label: { en: "Biography, with many references", he: "ביוגרפיה עם מקורות רבים, באנגלית" }, publisher: "MacTutor, University of St Andrews" },
      { url: "https://arxiv.org/abs/1012.2678", label: { en: "Breaking the symmetry: how the idea of 1937 came about", he: "איך נולד הרעיון של 1937: מאמר על שבירת סימטריה, באנגלית" }, publisher: "arXiv" },
    ],
    terms: ["order-parameter", "mean-field-theory", "phase-transition", "symmetry", "superfluidity", "critical-point", "critical-exponent", "helmholtz-free-energy", "ferromagnet"],
  },
  "lars-onsager": {
    figures: [
      figure("lars-onsager/critical-pattern.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The model he solved", he: "המודל שהוא פתר" },
        caption: {
          en: "A computer run of the two-dimensional Ising model very near its critical temperature. Each dot is a spin, dark for one direction and light for the other. Patches of every size appear, small ones inside large ones. Onsager's solution gives the exact temperature at which this happens.",
          he: "הרצת מחשב של מודל איזינג הדו־ממדי קרוב מאוד לטמפרטורה הקריטית שלו. כל נקודה היא ספין, כהה לכיוון אחד ובהירה לכיוון ההפוך. מופיעים כתמים בכל הגדלים, קטנים בתוך גדולים. הפתרון של אונסאגר נותן את הטמפרטורה המדויקת שבה זה קורה.",
        },
        alt: {
          en: "A square filled with ragged dark and light patches of many sizes, with no direction or centre.",
          he: "ריבוע מלא כתמים כהים ובהירים משוננים בגדלים רבים, בלי כיוון ובלי מרכז.",
        },
        term: "ising-model",
      }),
      figure("lars-onsager/grave.avif", {
        beside: "biography",
        at: 7,
        title: { en: "Nobel Laureate, etc.", he: "חתן פרס נובל, וכולי" },
        caption: {
          en: "Two chemists' graves in New Haven. John Kirkwood, who persuaded Onsager to publish his formula for liquids, has a long list of posts and medals on his stone. Onsager's says only Gibbs Professor and Nobel Laureate, with an asterisk that leads to the word etc. at the bottom.",
          he: "קברים של שני כימאים בניו הייבן. על המצבה של ג׳ון קירקווד, ששכנע את אונסאגר לפרסם את הנוסחה שלו לנוזלים, חרוטה רשימה ארוכה של משרות ומדליות. על זו של אונסאגר כתוב רק פרופסור בקתדרת גיבס וחתן פרס נובל, עם כוכבית שמובילה למילה ״וכולי״ בתחתית.",
        },
        alt: {
          en: "Two gravestones on grass: a tall smooth one covered with fine writing, and a low rough one with a small plain panel for Lars and Margarethe Onsager.",
          he: "שתי מצבות על דשא: אחת גבוהה וחלקה מכוסה כתב צפוף, ואחת נמוכה ומחוספסת עם לוח קטן ופשוט ללארס ולמרגרטה אונסאגר.",
        },
      }),
    ],
    formulas: [
      {
        tex: "J_i = \\sum_j L_{ij} X_j, \\qquad L_{ij} = L_{ji}",
        text: {
          en: "The reciprocal relations of 1931. Each flow J, of heat, charge or matter, answers to all the forces X at once, and the coefficients L say how strongly. The effect of force 2 on flow 1 is exactly as strong as the effect of force 1 on flow 2. It holds near equilibrium, with no magnetic field and no rotation.",
          he: "יחסי ההדדיות מ־1931. כל זרימה J, של חום, מטען או חומר, מגיבה לכל הכוחות X יחד, והמקדמים L אומרים באיזו עוצמה. ההשפעה של כוח 2 על זרימה 1 חזקה בדיוק כמו ההשפעה של כוח 1 על זרימה 2. הדבר נכון קרוב לשיווי משקל, בלי שדה מגנטי ובלי סיבוב.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      },
      {
        tex: "\\Pi = S\\,T",
        text: {
          en: "The oldest case. S is the voltage that one kelvin of temperature difference produces in a pair of metals. Π is the heat that a unit of charge carries across their junction. Lord Kelvin found the relation in the nineteenth century by an argument that was not quite sound. Onsager's law proves it.",
          he: "המקרה הוותיק ביותר. S הוא המתח שהפרש של קלווין אחד יוצר בזוג מתכות. Π הוא החום שיחידת מטען נושאת דרך הצומת שלהן. לורד קלווין מצא את היחס במאה התשע עשרה בטיעון שלא היה מוצק לגמרי. החוק של אונסאגר מוכיח אותו.",
        },
      },
      {
        tex: "k_B T_c = \\frac{2J}{\\ln\\left(1 + \\sqrt{2}\\right)} \\approx 2.269\\,J",
        text: {
          en: "The critical temperature of the Ising model on a square lattice, where J is the strength of the bond between two neighbours. Kramers and Wannier located it in 1941, and Onsager's exact free energy of 1944 confirmed it. The simplest approximate theory gives 4 instead of 2.269.",
          he: "הטמפרטורה הקריטית של מודל איזינג בסריג ריבועי, כש־J היא חוזק הקשר בין שני שכנים. קרמרס וּונייה מצאו אותה ב־1941, והאנרגיה החופשית המדויקת של אונסאגר מ־1944 אישרה אותה. התאוריה המקורבת הפשוטה ביותר נותנת 4 במקום 2.269.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      },
      {
        tex: "m = \\left[1 - \\sinh^{-4}\\!\\left(\\frac{2J}{k_B T}\\right)\\right]^{1/8}",
        text: {
          en: "The magnetisation below the critical temperature, as a share of its full value: the formula from the blackboard at Cornell. Close to the transition it goes as the distance to the critical temperature to the power 1/8. This was the first critical exponent known exactly in a model with real neighbours, and it was not the 1/2 of the approximate theories.",
          he: "המגנטיזציה מתחת לטמפרטורה הקריטית, כחלק מהערך המלא שלה: הנוסחה מהלוח בקורנל. קרוב למעבר היא מתנהגת כמו המרחק מהטמפרטורה הקריטית בחזקת 1/8. זה היה המעריך הקריטי הראשון שנודע במדויק במודל עם שכנים של ממש, והוא לא היה 1/2 של התאוריות המקורבות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      },
      {
        tex: "\\oint \\vec{v}\\cdot d\\vec{\\ell} = n\\,\\frac{h}{m}",
        text: {
          en: "Vortices in superfluid helium, 1949. Add up the flow velocity around a vortex: the result can only be a whole number n of steps h/m, where h is Planck's constant and m the mass of one helium atom. One step is about 1.0 × 10⁻⁷ m²/s.",
          he: "מערבולות בהליום נוזלי־על, 1949. סוכמים את מהירות הזרימה סביב מערבולת: התוצאה יכולה להיות רק מספר שלם n של מנות h/m, כש־h הוא קבוע פלאנק ו־m היא המסה של אטום הליום אחד. מנה אחת היא בערך ⁦1.0 × 10⁻⁷ m²/s⁩.",
        },
      },
    ],
    table: {
      title: { en: "How the magnetisation goes", he: "איך המגנטיזציה נעלמת" },
      intro: {
        en: "Share of the spins' full magnetisation in the square Ising model, with no outside field, computed from Onsager's formula and from the simplest approximate (mean-field) theory.",
        he: "החלק מהמגנטיזציה המלאה של הספינים במודל איזינג הריבועי, בלי שדה חיצוני, מחושב מהנוסחה של אונסאגר ומהתאוריה המקורבת הפשוטה ביותר (שדה ממוצע).",
      },
      header: [
        { en: "Temperature k_BT/J", he: "טמפרטורה k_BT/J" },
        { en: "Onsager, exact", he: "אונסאגר, מדויק" },
        { en: "Mean field", he: "שדה ממוצע" },
      ],
      rows: [
        [{ en: "1.50", he: "1.50" }, { en: "0.987", he: "0.987" }, { en: "0.990", he: "0.990" }],
        [{ en: "2.00", he: "2.00" }, { en: "0.911", he: "0.911" }, { en: "0.958", he: "0.958" }],
        [{ en: "2.20", he: "2.20" }, { en: "0.785", he: "0.785" }, { en: "0.936", he: "0.936" }],
        [{ en: "2.26", he: "2.26" }, { en: "0.613", he: "0.613" }, { en: "0.928", he: "0.928" }],
        [{ en: "2.30", he: "2.30" }, { en: "0", he: "0" }, { en: "0.922", he: "0.922" }],
      ],
    },
    links: [
      { url: "https://www.nobelprize.org/prizes/chemistry/1968/onsager/biographical/", label: { en: "His own short biography, 1968", he: "הביוגרפיה הקצרה שכתב, 1968, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://www.ntnu.edu/onsager/lars-onsager-archive", label: { en: "The Lars Onsager Archive, notes and letters", he: "ארכיון לארס אונסאגר, רשימות ומכתבים, באנגלית" }, publisher: "NTNU, Trondheim" },
      { url: "https://aip.brightspotcdn.com/PTO.v30.i2.77_1.online.pdf", label: { en: "Obituary by Elliott Montroll, February 1977", he: "דברים לזכרו מאת אליוט מונטרול, פברואר 1977, באנגלית" }, publisher: "Physics Today" },
      { url: "https://arxiv.org/abs/1103.3347", label: { en: "Rodney Baxter on the unpublished proof of Onsager and Kaufman, with their draft", he: "רודני בקסטר על ההוכחה שאונסאגר וקאופמן לא פרסמו, עם הטיוטה שלהם, באנגלית" }, publisher: "arXiv" },
    ],
    terms: ["ising-model", "critical-exponent", "phase-transition", "critical-temperature", "irreversible-process", "fluctuation-dissipation-theorem", "superfluidity", "brownian-motion", "mean-field-theory"],
  },
  "wilhelm-lenz": {
    figures: [
      figure("wilhelm-lenz/spin-lattice.avif", {
        beside: "biography",
        at: 2,
        title: { en: "Up or down, nothing between", he: "למעלה או למטה, ושום דבר באמצע" },
        caption: {
          en: "Lenz's idea of 1920 in a modern drawing. An atomic magnet sits at every crossing of a lattice and has only two choices, up or down. The bars join the neighbours that act on each other.",
          he: "הרעיון של לנץ מ־1920 בשרטוט מודרני. בכל הצטלבות של הסריג יושב מגנט אטומי, ויש לו רק שתי אפשרויות, למעלה (up) או למטה (down). הקווים מחברים בין השכנים שמשפיעים זה על זה.",
        },
        alt: {
          en: "A slanted grid of lines with a small arrow at each crossing, some pointing up and some down, and a key that reads up spin, down spin.",
          he: "רשת קווים נטויה ובכל הצטלבות חץ קטן, חלקם מצביעים למעלה וחלקם למטה, ומקרא באנגלית: up spin, down spin.",
        },
        term: "ising-model",
      }),
      figure("wilhelm-lenz/kepler-vector.avif", {
        beside: "formulas",
        at: 0,
        title: { en: "One arrow for a whole orbit", he: "חץ אחד למסלול שלם" },
        caption: {
          en: "An orbit with eccentricity 0.8, at four moments. The arrows p × L and mk r̂ change from point to point, but their difference, the vector A, always has the same length and points along the long axis. A small disturbance turns A slowly, and Lenz calculated with that.",
          he: "מסלול באקסצנטריות 0.8, בארבעה רגעים. החצים ⁦p × L⁩ ו־⁦mk r̂⁩ משתנים מנקודה לנקודה, אבל ההפרש ביניהם, הווקטור A, תמיד באותו אורך ומצביע לאורך הציר הארוך. הפרעה קטנה מסובבת את A לאט, ובזה השתמש לנץ בחישוב.",
        },
        alt: {
          en: "An ellipse with four numbered points. At each point arrows form a small triangle, and the arrow marked A is the same at all four.",
          he: "אליפסה עם ארבע נקודות ממוספרות. בכל נקודה חצים יוצרים משולש קטן, והחץ שמסומן A זהה בכל הארבע.",
        },
        term: "ellipse",
      }),
    ],
    formulas: [
      {
        tex: "\\vec{A} = \\vec{p}\\times\\vec{L} - mk\\,\\hat{r}, \\qquad |\\vec{A}| = mk\\,e",
        text: {
          en: "The vector Lenz used, now called after Laplace, Runge and Lenz. p is the momentum, L the angular momentum, m the mass, and the attraction is k/r². It stays constant along the whole orbit, points to the nearest point of it, and its length divided by mk is the eccentricity e.",
          he: "הווקטור שבו השתמש לנץ, שנקרא היום על שם לפלס, רונגה ולנץ. p הוא התנע, L התנע הזוויתי, m המסה, וכוח המשיכה הוא k/r². הוא קבוע לאורך כל המסלול, מצביע אל הנקודה הקרובה ביותר שבו, ואורכו חלקי mk הוא האקסצנטריות e.",
        },
        topic: { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      },
      {
        tex: "m = \\tanh\\left(\\frac{\\mu B}{k_B T}\\right) \\approx \\frac{\\mu B}{k_B T}",
        text: {
          en: "Magnets that can only flip, in a field B. μ is the strength of one of them, and m the share of the full magnetisation. In a weak field it is proportional to 1/T, which is Curie's law. Magnets that turn freely give only a third as much.",
          he: "מגנטים שיכולים רק להתהפך, בשדה B. μ הוא חוזקו של אחד מהם, ו־m הוא החלק מהמגנטיזציה המלאה. בשדה חלש הוא מתכונתי ל־1/T, וזהו חוק קירי. מגנטים שמסתובבים בחופשיות נותנים רק שליש מזה.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
      },
      {
        tex: "E = -J\\sum_{\\langle ij\\rangle} s_i s_j, \\qquad s_i = \\pm 1",
        text: {
          en: "The last paragraph of 1920, as it is written today. Each s is one atom, +1 or −1. The sum runs over pairs of neighbours, and a pair that agrees lowers the energy by J. Lenz gave the idea in words, without a formula and without a solution.",
          he: "הפסקה האחרונה מ־1920, כפי שכותבים אותה היום. כל s הוא אטום אחד, ⁦+1⁩ או ⁦−1⁩. הסכום עובר על זוגות של שכנים, וזוג שמסכים מוריד את האנרגיה ב־J. לנץ נתן את הרעיון במילים, בלי נוסחה ובלי פתרון.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      },
    ],
    table: {
      title: { en: "The length of the vector for real orbits", he: "אורך הווקטור במסלולים אמיתיים" },
      intro: {
        en: "Modern values. The length of A divided by mk is the eccentricity: 0 for a circle, close to 1 for a long, thin ellipse.",
        he: "ערכים מודרניים. האורך של A חלקי mk הוא האקסצנטריות: 0 למעגל, קרוב ל־1 לאליפסה ארוכה וצרה.",
      },
      header: [
        { en: "Body", he: "גוף" },
        { en: "|A| / mk", he: "|A| / mk" },
      ],
      rows: [
        [{ en: "Venus", he: "נוגה" }, { en: "0.007", he: "0.007" }],
        [{ en: "Earth", he: "כדור הארץ" }, { en: "0.017", he: "0.017" }],
        [{ en: "Mars", he: "מאדים" }, { en: "0.094", he: "0.094" }],
        [{ en: "Mercury", he: "כוכב חמה" }, { en: "0.206", he: "0.206" }],
        [{ en: "Halley's comet", he: "כוכב השביט של האלי" }, { en: "0.968", he: "0.968" }],
      ],
    },
    links: [
      { url: "https://www.deutsche-biographie.de/sfz50333.html", label: { en: "Biography by Helmut Rechenberg, 1985, in German", he: "ביוגרפיה מאת הלמוט רכנברג, 1985, בגרמנית" }, publisher: "Neue Deutsche Biographie" },
      { url: "https://www.physik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Physik/Historisches/Kalenderblaetter_Physik/KB_2013_06_Lenz/Physik_HH_Lenz.pdf", label: { en: "Karin Reich on Lenz and physics in Hamburg, 2011, in German", he: "קארין רייך על לנץ ועל הפיזיקה בהמבורג, 2011, בגרמנית" }, publisher: "University of Rostock" },
      { url: "https://arxiv.org/abs/1208.3114", label: { en: "Helge Kragh on Lenz and his closed universe, 2012", he: "הלגה קראג על לנץ ועל היקום הסגור שלו, 2012, באנגלית" }, publisher: "arXiv" },
    ],
    terms: ["ising-model", "ferromagnetism", "paramagnetism", "magnetic-moment", "curie-temperature", "ellipse", "eccentricity", "angular-momentum", "bohr-model"],
  },
  "ernst-ising": {
    figures: [
      figure("ernst-ising/cinqfontaines.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Cinqfontaines, Luxembourg", he: "סנקפונטן, לוקסמבורג" },
        caption: {
          en: "The monastery of Cinqfontaines, or Fünfbrunnen, in the north of Luxembourg, photographed in 2013. During the occupation the Germans held Jews here before deporting them to the camps. Ising cared for the old and the sick among them until the last train left in April 1943.",
          he: "מנזר סנקפונטן, בגרמנית פינפברונן, בצפון לוקסמבורג, בצילום מ־2013. בימי הכיבוש החזיקו כאן הגרמנים יהודים לפני שגירשו אותם למחנות. איזינג טיפל בזקנים ובחולים שביניהם עד שיצאה הרכבת האחרונה באפריל 1943.",
        },
        alt: {
          en: "A long three-storey stone building with a chapel and a small spire at one end, on a hillside in front of a wood.",
          he: "בניין אבן ארוך בן שלוש קומות, ובקצהו קפלה וצריח קטן, על מורד גבעה לפני חורשה.",
        },
      }),
      figure("ernst-ising/bradley-postcard.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Bradley, in Peoria", he: "ברדלי, בפיאוריה" },
        caption: {
          en: "A postcard of the school in Peoria, Illinois, printed when it was still called Bradley Polytechnic Institute, between about 1930 and 1945. By the time Ising came in 1948 it was Bradley University. He taught physics here for 28 years.",
          he: "גלויה של המוסד בפיאוריה שבאילינוי, שנדפסה כשעוד נקרא המכון הפוליטכני ברדלי, בין 1930 ל־1945 בערך. כשאיזינג הגיע ב־1948 זו כבר הייתה אוניברסיטת ברדלי. הוא לימד כאן פיזיקה 28 שנה.",
        },
        alt: {
          en: "A tinted postcard of a stone building with a clock tower behind bare trees, and a second building with a battlemented tower beyond it.",
          he: "גלויה צבועה של בניין אבן עם מגדל שעון מאחורי עצים חשופים, ומאחוריו בניין שני עם מגדל משונן.",
        },
      }),
    ],
    formulas: [
      {
        tex: "m = \\frac{\\sinh\\alpha}{\\sqrt{\\sinh^2\\alpha + e^{-4J/k_B T}}}, \\qquad \\alpha = \\frac{\\mu B}{k_B T}",
        text: {
          en: "His result for the chain, in today's notation. m is the share of the full magnetisation in a field B, μ the strength of one atomic magnet, J the bond between neighbours. Without a field α is zero, so m is zero too, at every temperature above absolute zero. In the cold a very weak field is enough to line up almost the whole chain.",
          he: "התוצאה שלו לשרשרת, בסימון של היום. m הוא החלק מהמגנטיזציה המלאה בשדה B, μ הוא חוזקו של מגנט אטומי אחד, ו־J הוא הקשר בין שכנים. בלי שדה α הוא אפס, ולכן גם m אפס, בכל טמפרטורה מעל האפס המוחלט. בקור די בשדה חלש מאוד כדי לסדר כמעט את השרשרת כולה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      },
      {
        tex: "\\xi = \\frac{1}{\\ln\\coth\\left(J/k_B T\\right)}",
        text: {
          en: "The correlation length of the chain, counted in spins: how far a spin's direction can still be felt. It grows very fast in the cold but is infinite only at absolute zero. That is why a short piece of a cold chain looks like a magnet and a long one does not.",
          he: "אורך הקורלציה של השרשרת, במספר ספינים: עד כמה רחוק עוד מורגש הכיוון של ספין. הוא גדל מהר מאוד בקור, אבל הוא אינסופי רק באפס המוחלט. לכן קטע קצר של שרשרת קרה נראה כמו מגנט, וקטע ארוך לא.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      },
      {
        tex: "\\Delta F \\approx 2J - k_B T\\ln N",
        text: {
          en: "Why the chain fails, in an argument made later by others. One break between opposite neighbours costs the energy 2J, however long the chain is. But it can sit in about N places, which gains the entropy k_B ln N. In a long enough chain the gain always wins, and the order breaks up.",
          he: "למה השרשרת נכשלת, בטיעון מאוחר של אחרים. שבר אחד בין שכנים הפוכים עולה באנרגיה 2J, ולא משנה כמה השרשרת ארוכה. אבל הוא יכול לשבת בערך ב־N מקומות, וזה מוסיף אנטרופיה k_B ln N. בשרשרת ארוכה מספיק הרווח תמיד מנצח, והסדר מתפרק.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      },
    ],
    table: {
      title: { en: "How long the chain stays in order", he: "לאורך כמה ספינים נשמר הסדר" },
      intro: {
        en: "Computed from the exact solution of the chain, with no field. A run is a stretch of neighbours that all point the same way.",
        he: "מחושב מהפתרון המדויק של השרשרת, בלי שדה. רצף הוא קטע של שכנים שכולם מצביעים לאותו כיוון.",
      },
      header: [
        { en: "Temperature k_BT/J", he: "טמפרטורה k_BT/J" },
        { en: "Mean run, in spins", he: "רצף ממוצע, בספינים" },
        { en: "Correlation length, in spins", he: "אורך הקורלציה, בספינים" },
      ],
      rows: [
        [{ en: "2.0", he: "2.0" }, { en: "3.7", he: "3.7" }, { en: "1.3", he: "1.3" }],
        [{ en: "1.0", he: "1.0" }, { en: "8.4", he: "8.4" }, { en: "3.7", he: "3.7" }],
        [{ en: "0.5", he: "0.5" }, { en: "56", he: "56" }, { en: "27", he: "27" }],
        [{ en: "0.4", he: "0.4" }, { en: "149", he: "149" }, { en: "74", he: "74" }],
        [{ en: "0.2", he: "0.2" }, { en: "22,027", he: "22,027" }, { en: "11,013", he: "11,013" }],
      ],
    },
    links: [
      { url: "https://arxiv.org/abs/1706.01764", label: { en: "The Fate of Ernst Ising and the Fate of his Model, with his son's memories, 2017", he: "גורלו של ארנסט איזינג וגורל המודל שלו, עם זיכרונות בנו, 2017, באנגלית" }, publisher: "arXiv" },
      { url: "https://arxiv.org/abs/2203.13849", label: { en: "Reinhard Folk on the survival of Ernst Ising, 2022", he: "ריינהרד פולק על הישרדותו של ארנסט איזינג, 2022, באנגלית" }, publisher: "arXiv" },
      { url: "https://www.physik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Physik/Historisches/Kalenderblaetter_Physik/KB_2013_06_Lenz/Physik_HH_Lenz.pdf", label: { en: "Karin Reich on his doctorate in Hamburg, 2011, in German", he: "קארין רייך על הדוקטורט שלו בהמבורג, 2011, בגרמנית" }, publisher: "University of Rostock" },
    ],
    terms: ["ising-model", "ferromagnetism", "phase-transition", "correlation-length", "spin", "order-parameter", "curie-temperature", "partition-function", "entropy"],
  },
  "james-dewar": {
    figures: [
      figure("james-dewar/benzene-models-1869.avif", {
        beside: "biography",
        at: 1,
        title: { en: "Seven ways to build benzene, 1869", he: "שבע דרכים לבנות בנזן, 1869" },
        caption: {
          en: "The plate from Dewar's paper on his jointed bars. Each dark disc is a carbon atom with four arms, and each H is a hydrogen. He showed what the device allows for six carbons and six hydrogens. One of the shapes, with a bond across the ring, is still called Dewar benzene. It was a possibility on paper, and chemists made the molecule only in the twentieth century.",
          he: "לוח התרשימים ממאמרו של דיואר על המוטות המחוברים. כל עיגול כהה הוא אטום פחמן עם ארבע זרועות, וכל H הוא מימן. הוא הראה מה המתקן מאפשר לשישה פחמנים ושישה מימנים. אחת הצורות, עם קשר שחוצה את הטבעת, נקראת עד היום בנזן דיואר. זו הייתה אפשרות על הנייר, ואת המולקולה עצמה הכינו כימאים רק במאה העשרים.",
        },
        alt: {
          en: "Seven line drawings of jointed bars and dark discs, open and closed shapes, with the letter H at the free ends and the words Formulae of Benzol below.",
          he: "שבעה ציורי קו של מוטות מחוברים ועיגולים כהים, בצורות פתוחות וסגורות, עם האות H בקצוות החופשיים והכיתוב Formulae of Benzol למטה.",
        },
      }),
      figure("james-dewar/vacuum-flask.avif", {
        beside: "biography",
        at: 4,
        title: { en: "A vacuum vessel at the Royal Institution", he: "כלי ואקום במכון המלכותי" },
        caption: {
          en: "Glass inside glass, with nothing in between. Look through the outer cylinder and you see the round bottom of the inner vessels hanging free. They touch the outer glass only at the top, so heat has a long, thin path to follow. This one has no silver coating, so you can see how it is built. It stands in the museum of the Royal Institution in London, where Dewar worked.",
          he: "זכוכית בתוך זכוכית, ובאמצע כלום. מבעד לגליל החיצוני רואים את התחתית העגולה של הכלים הפנימיים, תלויה באוויר. הם נוגעים בזכוכית החיצונית רק למעלה, ולכן לחום יש דרך ארוכה ודקה לעבור. על הכלי הזה אין ציפוי כסף, ולכן אפשר לראות איך הוא בנוי. הוא מוצג במוזיאון של המכון המלכותי בלונדון, שם עבד דיואר.",
        },
        alt: {
          en: "A tall clear glass cylinder with a rounded inner vessel visible inside it, on a lit museum shelf.",
          he: "גליל זכוכית גבוה ושקוף, ובתוכו נראה כלי פנימי בעל תחתית מעוגלת, על מדף מואר במוזיאון.",
        },
        term: "dewar-flask",
      }),
      figure("james-dewar/discourse-1904.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Dewar shows liquid hydrogen, 1904", he: "דיואר מציג מימן נוזלי, 1904" },
        caption: {
          en: "A Friday evening at the Royal Institution, painted by Henry Jamyn Brooks. Dewar stands behind the long bench with a round vessel in his hands, his assistants near him, and the audience in evening dress fills the hall. These lectures were how the Institution showed new science to London.",
          he: "ערב יום שישי במכון המלכותי, בציור של הנרי ג׳מין ברוקס. דיואר עומד מאחורי השולחן הארוך ובידיו כלי עגול, עוזריו לידו, והקהל בלבוש ערב ממלא את האולם. בהרצאות האלה הציג המכון ללונדון את המדע החדש.",
        },
        alt: {
          en: "An oil painting of a steep, crowded lecture hall; a man in a dark suit holds up a glass vessel behind a bench covered with apparatus.",
          he: "ציור שמן של אולם הרצאות תלול ומלא; גבר בחליפה כהה מחזיק כלי זכוכית מאחורי שולחן עמוס מכשירים.",
        },
      }),
    ],
    formulas: [
      {
        tex: "q = \\frac{\\sigma\\left(T_h^4 - T_c^4\\right)}{2/\\varepsilon - 1}",
        text: {
          en: "The heat that still crosses the vacuum by radiation, per square metre of wall. ε says how well the two facing surfaces radiate: about 0.9 for bare glass, about 0.02 for polished silver. Between a wall at 300 K and liquid nitrogen at 77 K, bare glass lets through about 370 W/m² and silver about 5. That is why the walls are silvered.",
          he: "החום שעדיין עובר דרך הוואקום בקרינה, לכל מטר רבוע של דופן. ε אומר עד כמה שני המשטחים שפונים זה לזה קורנים: בערך 0.9 לזכוכית חשופה, ובערך 0.02 לכסף מלוטש. בין דופן ב־300 K לחנקן נוזלי ב־77 K, זכוכית חשופה מעבירה כ־370 W/m² וכסף כ־5. לכן מצפים את הדפנות בכסף.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "how-heat-travels" },
      },
      {
        tex: "\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_{H} \\approx \\frac{1}{C_P}\\left(\\frac{2a}{RT} - b\\right)",
        text: {
          en: "How much a gas cools when its pressure drops through a nozzle, estimated with the van der Waals constants a and b. The sign changes at the temperature 2a/(Rb). For hydrogen the estimate gives 224 K, and the measured value is about 204 K. Above it hydrogen warms, so Dewar had to cool it with liquid air first.",
          he: "עד כמה גז מתקרר כשהלחץ שלו יורד בנחיר, באומדן לפי קבועי ואן דר ואלס a ו־b. הסימן מתהפך בטמפרטורה ⁦2a/(Rb)⁩. למימן האומדן נותן 224 K, והערך המדוד הוא כ־204 K. מעליה המימן מתחמם, ולכן דיואר היה חייב לקרר אותו קודם באוויר נוזלי.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
      },
    ],
    table: {
      title: { en: "The cold liquids, one after another", he: "הנוזלים הקרים, בזה אחר זה" },
      intro: {
        en: "Boiling and freezing points at ordinary pressure are modern values, in kelvin.",
        he: "נקודות הרתיחה והקיפאון בלחץ רגיל הן ערכים מודרניים, בקלווין.",
      },
      header: [
        { en: "Substance", he: "החומר" },
        { en: "Boils at, K", he: "רותח ב־, K" },
        { en: "Freezes at, K", he: "קופא ב־, K" },
        { en: "Dewar's part", he: "חלקו של דיואר" },
      ],
      rows: [
        [{ en: "Oxygen", he: "חמצן" }, { en: "90.2", he: "90.2" }, { en: "54.4", he: "54.4" }, { en: "liquid by the pint, 1891", he: "נוזל בכמויות של חצי ליטר, 1891" }],
        [{ en: "Fluorine", he: "פלואור" }, { en: "85.0", he: "85.0" }, { en: "53.5", he: "53.5" }, { en: "liquid 1897, solid 1903, with Moissan", he: "נוזל ב־1897, מוצק ב־1903, עם מואסאן" }],
        [{ en: "Nitrogen", he: "חנקן" }, { en: "77.4", he: "77.4" }, { en: "63.2", he: "63.2" }, { en: "solid air, 1894", he: "אוויר מוצק, 1894" }],
        [{ en: "Hydrogen", he: "מימן" }, { en: "20.3", he: "20.3" }, { en: "13.8", he: "13.8" }, { en: "liquid 1898, solid 1899", he: "נוזל ב־1898, מוצק ב־1899" }],
        [{ en: "Helium", he: "הליום" }, { en: "4.2", he: "4.2" }, { en: "only under pressure", he: "רק תחת לחץ" }, { en: "not reached; Leiden, 1908", he: "לא הושג; ליידן, 1908" }],
      ],
    },
    links: [
      { url: "https://www.rigb.org/explore-science/explore/collection/james-dewars-vacuum-flask", label: { en: "Dewar's vacuum flask in the collection", he: "כלי הוואקום של דיואר באוסף, באנגלית" }, publisher: "Royal Institution" },
      { url: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Liquid_Gases", label: { en: "Liquid Gases, the Britannica article of 1911 with the runs of 1898 described", he: "״גזים נוזליים״, הערך בבריטניקה מ־1911 עם תיאור ההרצות של 1898, באנגלית" }, publisher: "Wikisource" },
      { url: "https://www.aps.org/apsnews/2012/01/james-dewar-produces-solid-air", label: { en: "January 1894: Dewar produces solid air", he: "ינואר 1894: דיואר מפיק אוויר מוצק, באנגלית" }, publisher: "APS News" },
    ],
    terms: ["dewar-flask", "cryogenics", "joule-thomson-effect", "absolute-zero", "thermal-radiation", "thermal-conduction", "convection", "phase-transition"],
  },
  "william-giauque": {
    figures: [
      figure("william-giauque/gilman-hall-plaque.avif", {
        beside: "biography",
        at: 1,
        title: { en: "The plaque on Gilman Hall, Berkeley", he: "הלוחית על גילמן הול, ברקלי" },
        caption: {
          en: "Gilman Hall was built in 1916 and 1917 for the chemists around Gilbert Lewis, just as Giauque arrived as a student. The American Chemical Society put up this plaque in 1997. It names two Nobel Prizes for work done in the building: Giauque's of 1949 for substances at extremely low temperatures, and Glenn Seaborg's of 1951.",
          he: "גילמן הול נבנה ב־1916 וב־1917 עבור הכימאים שסביב גילברט לואיס, בדיוק כשג׳יוק הגיע כסטודנט. האגודה האמריקנית לכימיה הציבה את הלוחית הזאת ב־1997. היא מזכירה שני פרסי נובל על עבודה שנעשתה בבניין: של ג׳יוק ב־1949, על חומרים בטמפרטורות נמוכות ביותר, ושל גלן סיבורג ב־1951.",
        },
        alt: {
          en: "A bronze plaque headed National Historic Chemical Landmark, Gilman Hall, University of California, with a paragraph of raised text.",
          he: "לוחית ברונזה שבראשה הכיתוב National Historic Chemical Landmark, Gilman Hall, University of California, ומתחתיו פסקה באותיות בולטות.",
        },
      }),
      figure("william-giauque/gadolinium-sulfate.avif", {
        beside: "biography",
        at: 5,
        title: { en: "Gadolinium sulfate, the salt he cooled", he: "גדוליניום גופרתי, המלח שהוא קירר" },
        caption: {
          en: "A modern sample of gadolinium sulfate with its crystal water, Gd₂(SO₄)₃·8H₂O. Giauque and MacDougall used 61 grams of it in 1933. Each gadolinium ion is a small magnet, and in this salt the magnets are far enough apart to stay in disorder even in liquid helium. That disorder is what the field takes away.",
          he: "דגימה מודרנית של גדוליניום גופרתי עם מי הגביש שלו, ⁦Gd₂(SO₄)₃·8H₂O⁩. ג׳יוק ומקדוגל השתמשו ב־61 גרם ממנו ב־1933. כל יון גדוליניום הוא מגנט קטן, ובמלח הזה המגנטים רחוקים מספיק זה מזה כדי להישאר לא מסודרים אפילו בהליום נוזלי. את אי־הסדר הזה לוקח השדה.",
        },
        alt: {
          en: "Clear, glassy crystal fragments heaped in the bottom of a glass beaker, seen from above on a dark ground.",
          he: "שברי גביש שקופים וזגוגיים בערימה בתחתית כוס כימית, במבט מלמעלה על רקע כהה.",
        },
        term: "adiabatic-demagnetisation",
      }),
    ],
    formulas: [
      {
        tex: "S(T) = \\int_0^{T} \\frac{C_P}{T'}\\,dT' + \\sum_i \\frac{L_i}{T_i}",
        text: {
          en: "The entropy of a substance from measurements of heat: add up heat capacity over temperature, and add the latent heat of every change of phase on the way, divided by its temperature. The sum starts from zero only if the third law holds. Giauque compared it with the entropy found from the states of the molecules.",
          he: "האנטרופיה של חומר מתוך מדידות של חום: מחברים קיבול חום חלקי טמפרטורה, ומוסיפים את החום הכמוס של כל מעבר פאזה בדרך, חלקי הטמפרטורה שלו. הסכום מתחיל מאפס רק אם החוק השלישי נכון. ג׳יוק השווה אותו לאנטרופיה שמתקבלת ממצבי המולקולות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      },
      {
        tex: "S_0 = R\\ln 2 = 5.76\\ \\mathrm{J/(mol\\cdot K)}",
        text: {
          en: "The entropy left in solid carbon monoxide if every molecule lies one way or the other purely by chance. The measured gap is about 4.6, so a little order does arise before the molecules stick.",
          he: "האנטרופיה שנשארת בפחמן חד־חמצני מוצק אם כל מולקולה שוכבת לצד זה או אחר באופן מקרי לגמרי. הפער שנמדד הוא בערך 4.6, כלומר מעט סדר בכל זאת נוצר לפני שהמולקולות נתקעות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      },
      {
        tex: "S_{\\text{mag}} = R\\ln(2J+1) = R\\ln 8 = 17.3\\ \\mathrm{J/(mol\\cdot K)}",
        text: {
          en: "The entropy in the directions of the atomic magnets, per mole of gadolinium. Each ion has J = 7/2, so it can point in eight ways, all nearly equal in energy. At 1 K this is far more than the entropy of the vibrations of the crystal. It is the store that magnetic cooling uses.",
          he: "האנטרופיה שבכיווני המגנטים האטומיים, למול של גדוליניום. לכל יון ⁦J = 7/2⁩, ולכן הוא יכול לפנות בשמונה דרכים, כולן כמעט שוות באנרגיה. ב־1 K זה הרבה יותר מהאנטרופיה של תנודות הגביש. זה המאגר שהקירור המגנטי משתמש בו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
      },
      {
        tex: "T_f = T_i\\sqrt{\\frac{B_f^2 + b^2}{B_i^2 + b^2}}",
        text: {
          en: "The temperature after the field on an insulated salt is lowered from B_i to B_f. b is a small field that the atomic magnets make for one another. It never goes away, and so it sets how cold a given salt can get. The formula is a simple model: it keeps the order of the magnets fixed.",
          he: "הטמפרטורה אחרי שהשדה על מלח מבודד יורד מ־B_i ל־B_f. b הוא שדה קטן שהמגנטים האטומיים יוצרים זה לזה. הוא לא נעלם לעולם, ולכן הוא קובע עד כמה מלח נתון יכול להתקרר. הנוסחה היא מודל פשוט: הסדר של המגנטים נשאר בה קבוע.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
      },
    ],
    table: {
      title: { en: "Below one kelvin", he: "מתחת לקלווין אחד" },
      intro: {
        en: "The first steps with magnetic cooling, beside the limit of pumped helium.",
        he: "הצעדים הראשונים בקירור מגנטי, לצד הגבול של הליום בשאיבה.",
      },
      header: [
        { en: "Method", he: "השיטה" },
        { en: "Where", he: "איפה" },
        { en: "Reached, K", he: "הושג, K" },
      ],
      rows: [
        [{ en: "Pumping on liquid helium", he: "שאיבה מעל הליום נוזלי" }, { en: "Leiden, 1922", he: "ליידן, 1922" }, { en: "0.82", he: "0.82" }],
        [{ en: "Gadolinium sulfate, first run", he: "גדוליניום גופרתי, הרצה ראשונה" }, { en: "Berkeley, 19 March 1933", he: "ברקלי, 19 במרץ 1933" }, { en: "0.53", he: "0.53" }],
        [{ en: "Gadolinium sulfate, a later run", he: "גדוליניום גופרתי, הרצה מאוחרת יותר" }, { en: "Berkeley, 1933", he: "ברקלי, 1933" }, { en: "0.25", he: "0.25" }],
        [{ en: "Another salt, field of 2.4 tesla", he: "מלח אחר, שדה של 2.4 טסלה" }, { en: "Leiden, de Haas and Wiersma", he: "ליידן, דה האס ווירסמה" }, { en: "0.004", he: "0.004" }],
      ],
    },
    links: [
      { url: "https://www.nobelprize.org/uploads/2018/06/giauque-lecture.pdf", label: { en: "His Nobel lecture, with photographs of the laboratory", he: "הרצאת הנובל שלו, עם תצלומי המעבדה, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://chemistry.berkeley.edu/news/william-francis-giauque", label: { en: "A memoir by his colleagues", he: "דברים לזכרו מאת עמיתיו, באנגלית" }, publisher: "UC Berkeley College of Chemistry" },
      { url: "https://link.aps.org/doi/10.1103/PhysRev.43.768", label: { en: "Giauque and MacDougall, the first result, 1933", he: "ג׳יוק ומקדוגל, התוצאה הראשונה, 1933, באנגלית" }, publisher: "Physical Review" },
    ],
    terms: ["adiabatic-demagnetisation", "third-law-of-thermodynamics", "residual-entropy", "entropy", "nernst-theorem", "cryogenics", "paramagnetism", "absolute-zero", "molar-heat-capacity"],
  },
  "walther-nernst": {
    figures: [
      figure("walther-nernst/nernst-lamp.avif", {
        beside: "biography",
        at: 2,
        title: { en: "A Nernst lamp, about 1901", he: "מנורת נרנסט, 1901 בערך" },
        caption: {
          en: "The lamp that made Nernst rich. The light came from a small rod of metal oxides, a ceramic. Cold, it does not conduct, so a heater had to warm it first, and then the current kept it glowing. It needed no vacuum: the globe only softens the light. Metal filaments that lit at once soon replaced it. This one is in the Deutsches Museum in Munich.",
          he: "המנורה שהעשירה את נרנסט. האור בא ממוט קטן של תחמוצות מתכת, חומר קרמי. כשהוא קר הוא אינו מוליך, ולכן גוף חימום חימם אותו תחילה, ואז הזרם המשיך להחזיק אותו זוהר. לא נדרש לה ואקום: הכדור רק מרכך את האור. חוטי מתכת, שנדלקים מיד, החליפו אותה במהרה. המנורה הזאת נמצאת במוזיאון הגרמני במינכן.",
        },
        alt: {
          en: "An old electric lamp lying on its side: a screw base, a slotted metal housing and a large frosted globe.",
          he: "מנורה חשמלית ישנה מונחת על הצד: תושבת הברגה, בית מתכת עם חריצים וכדור זכוכית גדול וחלבי.",
        },
      }),
      figure("walther-nernst/solvay-1911.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The first Solvay conference, Brussels, 1911", he: "ועידת סולביי הראשונה, בריסל, 1911" },
        caption: {
          en: "The meeting on the quantum that Nernst set in motion. He sits at the near end of the table, beside Hendrik Lorentz. Among the people seated are Jean Perrin, Marie Curie and Henri Poincaré. Max Planck and Albert Einstein stand behind them. Ernest Solvay, who paid for it all, was away when the picture was taken, and his head was pasted in later.",
          he: "המפגש על הקוונט שנרנסט יזם. הוא יושב בקצה הקרוב של השולחן, ליד הנדריק לורנץ. בין היושבים נמצאים ז׳אן פרן, מארי קירי ואנרי פואנקרה. מקס פלאנק ואלברט איינשטיין עומדים מאחוריהם. ארנסט סולביי, שמימן את הכול, לא היה שם בזמן הצילום, וראשו הודבק אחר כך.",
        },
        alt: {
          en: "A black-and-white group photograph in a panelled room: men and one woman seated round a table covered with papers, others standing behind.",
          he: "תצלום קבוצתי בשחור־לבן בחדר מצופה עץ: גברים ואישה אחת יושבים סביב שולחן מכוסה ניירות, ואחרים עומדים מאחוריהם.",
        },
      }),
      figure("walther-nernst/neuer-waermesatz-1918.avif", {
        beside: "formulas",
        at: 1,
        title: { en: "The book on the heat theorem, 1918", he: "הספר על משפט החום, 1918" },
        caption: {
          en: "Title page of The Theoretical and Experimental Foundations of the New Heat Theorem, printed in Halle in the last year of the war. Nernst put together twelve years of measurements that tested his idea. The signature is that of an owner of this copy, now in the library of the American Institute of Physics.",
          he: "שער הספר ״היסודות העיוניים והניסיוניים של משפט החום החדש״, שנדפס בהאלה בשנה האחרונה של המלחמה. נרנסט ריכז בו שתים־עשרה שנים של מדידות שבחנו את הרעיון שלו. החתימה היא של בעל העותק, שנמצא היום בספריית המכון האמריקני לפיזיקה.",
        },
        alt: {
          en: "A German title page: Die theoretischen und experimentellen Grundlagen des neuen Wärmesatzes, von W. Nernst, Halle (Saale), 1918, with a pencilled name.",
          he: "שער ספר בגרמנית: Die theoretischen und experimentellen Grundlagen des neuen Wärmesatzes, von W. Nernst, Halle (Saale), 1918, ועליו שם בעיפרון.",
        },
        term: "nernst-theorem",
      }),
      figure("walther-nernst/neo-bechstein.avif", {
        beside: "biography",
        at: 6,
        title: { en: "Inside the electric grand piano", he: "בתוך פסנתר הכנף החשמלי" },
        caption: {
          en: "The Neo-Bechstein, in a piano museum in Limoux, France. Hammers strike the strings, but there is no sounding board. The horseshoe magnets above the strings pick up their motion, as in an electric guitar, and an amplifier makes it loud. This instrument was built in 1932.",
          he: "הנאו־בכשטיין, במוזיאון לפסנתרים בלימו שבצרפת. פטישים מכים במיתרים, אבל אין לוח תהודה. מגנטי הפרסה שמעל המיתרים קולטים את תנועתם, כמו בגיטרה חשמלית, ומגבר מחזק את הצליל. הכלי הזה נבנה ב־1932.",
        },
        alt: {
          en: "Close view into an open grand piano: rows of strings, wooden dampers, and a line of small horseshoe-shaped magnets with wires.",
          he: "מבט מקרוב לתוך פסנתר כנף פתוח: שורות של מיתרים, עמעמים מעץ, ושורה של מגנטים קטנים בצורת פרסה עם חוטים.",
        },
      }),
    ],
    formulas: [
      {
        tex: "E = E^{\\circ} - \\frac{RT}{zF}\\ln Q",
        text: {
          en: "The Nernst equation: the voltage of a cell when its solutions are not at the standard concentration. Q is the ratio of the products of the reaction to what it uses up, z the number of electrons that move, and F the charge of a mole of electrons. As a battery runs down Q grows, and the voltage falls until it reaches zero at equilibrium.",
          he: "משוואת נרנסט: המתח של תא חשמלי כשהתמיסות שבו אינן בריכוז התקני. Q הוא היחס בין תוצרי התגובה למה שהיא צורכת, z הוא מספר האלקטרונים שעוברים, ו־F הוא המטען של מול אלקטרונים. כשסוללה מתרוקנת Q גדל, והמתח יורד עד שהוא מגיע לאפס בשיווי משקל.",
        },
      },
      {
        tex: "\\lim_{T\\to 0}\\frac{d(\\Delta F)}{dT} = \\lim_{T\\to 0}\\frac{d(\\Delta U)}{dT} = 0",
        text: {
          en: "The heat theorem in Nernst's own way, without the word entropy. ΔU is the change of energy in a reaction between solids or liquids and ΔF the change of free energy. The two curves meet at absolute zero whatever happens. The new claim is that both arrive there flat.",
          he: "משפט החום בדרך של נרנסט, בלי המילה אנטרופיה. ΔU הוא שינוי האנרגיה בתגובה בין מוצקים או נוזלים, ו־ΔF הוא שינוי האנרגיה החופשית. שתי העקומות נפגשות באפס המוחלט בכל מקרה. הטענה החדשה היא ששתיהן מגיעות אליו שטוחות.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      },
      {
        tex: "\\lim_{T\\to 0}\\Delta S = 0",
        text: {
          en: "The same statement in the language of entropy, because the slope of ΔF is −ΔS. Planck went one step further in 1911 and set the entropy of each substance at absolute zero to zero. This holds for a perfect crystal in equilibrium. Glass and ordinary ice keep some.",
          he: "אותה טענה בשפת האנטרופיה, כי השיפוע של ΔF הוא ⁦−ΔS⁩. ב־1911 הלך פלאנק צעד נוסף, וקבע שהאנטרופיה של כל חומר באפס המוחלט היא אפס. זה נכון לגביש מושלם בשיווי משקל. לזכוכית ולקרח רגיל נשארת מעט אנטרופיה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      },
      {
        tex: "C_V = 3R\\left(\\frac{\\theta}{T}\\right)^2\\frac{e^{\\theta/T}}{\\left(e^{\\theta/T}-1\\right)^2}",
        text: {
          en: "Einstein's formula of 1907 for the heat capacity of a solid, which Nernst set out to test. θ is a temperature that belongs to the material. Well above θ the heat capacity is 3R, and in the cold it drops to zero, as the heat theorem needs. Nernst and Frederick Lindemann found that it drops a little less steeply than this. Peter Debye explained why in 1912.",
          he: "הנוסחה של איינשטיין מ־1907 לקיבול החום של מוצק, שנרנסט יצא לבחון. θ היא טמפרטורה שאופיינית לחומר. הרבה מעל θ קיבול החום הוא 3R, ובקור הוא יורד לאפס, כפי שמשפט החום דורש. נרנסט ופרדריק לינדמן מצאו שהוא יורד קצת פחות בתלילות. פטר דביי הסביר למה ב־1912.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      },
    ],
    table: {
      title: { en: "What a difference in concentration is worth", he: "כמה שווה הפרש בריכוז" },
      intro: {
        en: "Voltage between two solutions of the same ion, computed from the Nernst equation at 25 °C.",
        he: "המתח בין שתי תמיסות של אותו יון, מחושב ממשוואת נרנסט ב־25 °C.",
      },
      header: [
        { en: "Ratio of concentrations", he: "יחס הריכוזים" },
        { en: "Ion of charge 1, mV", he: "יון עם מטען 1, mV" },
        { en: "Ion of charge 2, mV", he: "יון עם מטען 2, mV" },
      ],
      rows: [
        [{ en: "2", he: "2" }, { en: "17.8", he: "17.8" }, { en: "8.9", he: "8.9" }],
        [{ en: "10", he: "10" }, { en: "59.2", he: "59.2" }, { en: "29.6", he: "29.6" }],
        [{ en: "100", he: "100" }, { en: "118.3", he: "118.3" }, { en: "59.2", he: "59.2" }],
        [{ en: "1,000", he: "1,000" }, { en: "177.5", he: "177.5" }, { en: "88.7", he: "88.7" }],
      ],
    },
    links: [
      { url: "https://eudml.org/doc/58630", label: { en: "The heat theorem paper of 1906, in German", he: "המאמר על משפט החום מ־1906, בגרמנית" }, publisher: "European Digital Mathematics Library" },
      { url: "https://archive.org/details/experimentaltheo00nernuoft", label: { en: "His Yale lectures on thermodynamics and chemistry, 1907", he: "הרצאותיו בייל על תרמודינמיקה וכימיה, 1907, באנגלית" }, publisher: "Internet Archive" },
      { url: "https://www.nobelprize.org/prizes/chemistry/1920/nernst/biographical/", label: { en: "Biography", he: "ביוגרפיה, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://digital.deutsches-museum.de/de/digital-catalogue/collection-object/1983-226/", label: { en: "The Nernst lamp in the museum's collection, in German", he: "מנורת נרנסט באוסף המוזיאון, בגרמנית" }, publisher: "Deutsches Museum" },
    ],
    terms: ["nernst-theorem", "third-law-of-thermodynamics", "absolute-zero", "entropy", "gibbs-free-energy", "helmholtz-free-energy", "molar-heat-capacity", "debye-temperature", "residual-entropy"],
  },
  "linus-pauling": {
    figures: [
      figure("linus-pauling/alpha-helix-sculpture.avif", {
        beside: "biography",
        at: 4,
        title: { en: "The alpha helix in front of his childhood home", he: "סליל האלפא לפני בית ילדותו" },
        caption: {
          en: "Alpha Helix for Linus Pauling, a steel sculpture three metres high by Julian Voss-Andreae, 2004. It follows the winding of a protein chain, with one straight piece for each link. It stands on Hawthorne Boulevard in Portland, at the house where Pauling's mother took in boarders.",
          he: "״סליל אלפא ללינוס פאולינג״, פסל פלדה בגובה שלושה מטרים מאת ג׳וליאן פוס־אנדריאה, 2004. הוא עוקב אחרי הפיתול של שרשרת חלבון, קטע ישר אחד לכל חוליה. הוא עומד בשדרות הות׳ורן בפורטלנד, ליד הבית שבו השכירה אמו של פאולינג חדרים.",
        },
        alt: {
          en: "A tall zigzag sculpture of painted steel beams winding upwards in the front garden of a wooden house.",
          he: "פסל זיגזג גבוה של קורות פלדה צבועות שמתפתל כלפי מעלה בגינה הקדמית של בית עץ.",
        },
      }),
      figure("linus-pauling/dna-triplex.avif", {
        beside: "biography",
        at: 4,
        title: { en: "Pauling's DNA, which was wrong", he: "ה־DNA של פאולינג, שהיה שגוי" },
        caption: {
          en: "The structure that Pauling and Corey proposed in February 1953, seen along the axis and from the side, in a modern drawing. Three strands wind round each other with the phosphate groups in the middle and the bases outside. But phosphates carry negative charge and push one another away. In the real molecule there are two strands, with the bases inside.",
          he: "המבנה שפאולינג וקורי הציעו בפברואר 1953, במבט לאורך הציר ובמבט מהצד, בציור מודרני. שלושה גדילים כרוכים זה סביב זה, קבוצות הפוספט באמצע והבסיסים בחוץ. אבל לפוספטים יש מטען שלילי והם דוחים זה את זה. במולקולה האמיתית יש שני גדילים, והבסיסים בפנים.",
        },
        alt: {
          en: "Two computer drawings of a molecule: a pinwheel shape seen from the end, and a column with flat rings sticking out on every side.",
          he: "שני ציורי מחשב של מולקולה: צורת שבשבת במבט מהקצה, ועמוד שטבעות שטוחות בולטות ממנו לכל צד.",
        },
      }),
      figure("linus-pauling/passport-refusal-1952.avif", {
        beside: "biography",
        at: 5,
        title: { en: "No passport, 14 February 1952", he: "אין דרכון, 14 בפברואר 1952" },
        caption: {
          en: "The letter in which the State Department refuses Pauling a passport, signed by Ruth Shipley, the head of its passport division. It says that his proposed travel “would not be in the best interests of the United States”, gives no other reason, and promises to return the fee of nine dollars.",
          he: "המכתב שבו מסרבת מחלקת המדינה לתת לפאולינג דרכון, בחתימת רות שיפלי, ראש מחלקת הדרכונים. נאמר בו שהנסיעה המוצעת ״לא תהיה לטובת האינטרסים של ארצות הברית״, אין בו שום נימוק אחר, והוא מבטיח להחזיר את האגרה, תשעה דולרים.",
        },
        alt: {
          en: "A short typed letter on paper headed Department of State, Washington, stamped Feb 14 1952 and signed R. B. Shipley.",
          he: "מכתב קצר במכונת כתיבה על נייר שבראשו Department of State, Washington, עם חותמת Feb 14 1952 וחתימה R. B. Shipley.",
        },
      }),
    ],
    formulas: [
      {
        tex: "S_0 = R\\ln\\frac{3}{2} = 3.37\\ \\mathrm{J/(mol\\cdot K)}",
        text: {
          en: "The entropy that ordinary ice keeps at absolute zero. Each molecule brings two links, with two places for the proton on each, so there are 4 ways per molecule without any rule. Round one oxygen, 6 of the 16 patterns have two protons near and two far. That leaves 4 × 6/16 = 3/2 ways per molecule.",
          he: "האנטרופיה שנשארת לקרח רגיל באפס המוחלט. לכל מולקולה יש שני קשרים, ובכל אחד שני מקומות לפרוטון, כלומר 4 דרכים למולקולה בלי שום כלל. סביב חמצן אחד, ב־6 מתוך 16 התבניות יש שני פרוטונים קרובים ושניים רחוקים. נשארות ⁦4 × 6/16 = 3/2⁩ דרכים למולקולה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      },
      {
        tex: "\\psi = \\tfrac{1}{2}\\left(s + p_x + p_y + p_z\\right)",
        text: {
          en: "One of the four mixed electron waves of carbon. The other three have two minus signs among the p waves. The four are alike and point to the corners of a tetrahedron, 109.5° apart, which is the shape of methane.",
          he: "אחד מארבעת גלי האלקטרונים המעורבים של הפחמן. בשלושת האחרים יש שני סימני מינוס בין גלי ה־p. הארבעה זהים ופונים לקודקודים של ארבעון, בזוויות של 109.5° זה מזה, וזו הצורה של המתאן.",
        },
      },
      {
        tex: "\\chi_A - \\chi_B = \\sqrt{D_{AB} - \\tfrac{1}{2}\\left(D_{AA} + D_{BB}\\right)}",
        text: {
          en: "His scale of electronegativity. D is the energy, in electronvolts, needed to break the bond between two atoms. If A and B are joined more strongly than the average of AA and BB, the electrons are shared unequally, and the excess measures by how much. The formula gives only differences, so one element must be fixed by choice.",
          he: "סולם האלקטרושליליות שלו. D היא האנרגיה, באלקטרון־וולט, שדרושה כדי לשבור את הקשר בין שני אטומים. אם הקשר בין A ל־B חזק מהממוצע של AA ו־BB, האלקטרונים מתחלקים באופן לא שווה, והעודף מודד עד כמה. הנוסחה נותנת רק הפרשים, ולכן צריך לקבוע יסוד אחד לפי בחירה.",
        },
      },
    ],
    table: {
      title: { en: "How strongly atoms pull on shared electrons", he: "באיזו עוצמה אטומים מושכים אלקטרונים משותפים" },
      intro: {
        en: "Modern values on Pauling's scale. The larger the difference from hydrogen, the more unequal the bond with it.",
        he: "ערכים מודרניים בסולם של פאולינג. ככל שההפרש מהמימן גדול יותר, הקשר איתו פחות שווה.",
      },
      header: [
        { en: "Element", he: "היסוד" },
        { en: "Electronegativity", he: "אלקטרושליליות" },
        { en: "Difference from hydrogen", he: "ההפרש מהמימן" },
      ],
      rows: [
        [{ en: "Fluorine", he: "פלואור" }, { en: "3.98", he: "3.98" }, { en: "1.78", he: "1.78" }],
        [{ en: "Oxygen", he: "חמצן" }, { en: "3.44", he: "3.44" }, { en: "1.24", he: "1.24" }],
        [{ en: "Chlorine", he: "כלור" }, { en: "3.16", he: "3.16" }, { en: "0.96", he: "0.96" }],
        [{ en: "Nitrogen", he: "חנקן" }, { en: "3.04", he: "3.04" }, { en: "0.84", he: "0.84" }],
        [{ en: "Carbon", he: "פחמן" }, { en: "2.55", he: "2.55" }, { en: "0.35", he: "0.35" }],
        [{ en: "Hydrogen", he: "מימן" }, { en: "2.20", he: "2.20" }, { en: "0", he: "0" }],
        [{ en: "Sodium", he: "נתרן" }, { en: "0.93", he: "0.93" }, { en: "−1.27", he: "⁦−1.27⁩" }],
      ],
    },
    links: [
      { url: "https://scarc.library.oregonstate.edu/coll/pauling/", label: { en: "The Ava Helen and Linus Pauling Papers", he: "ארכיון אווה הלן ולינוס פאולינג, באנגלית" }, publisher: "Oregon State University Libraries" },
      { url: "https://www.nobelprize.org/prizes/chemistry/1954/pauling/lecture/", label: { en: "His Nobel lecture in chemistry", he: "הרצאת הנובל שלו בכימיה, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://www.nobelprize.org/prizes/peace/1962/pauling/facts/", label: { en: "The Peace Prize of 1962", he: "פרס נובל לשלום לשנת 1962, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://arxiv.org/abs/cond-mat/0609211", label: { en: "The entropy of ice counted by computer, 2007", he: "האנטרופיה של הקרח בספירה במחשב, 2007, באנגלית" }, publisher: "arXiv" },
    ],
    terms: ["residual-entropy", "third-law-of-thermodynamics", "entropy", "microstate", "multiplicity", "absolute-zero", "crystal-lattice"],
  },
  "jacob-perkins": {
    figures: [
      figure("jacob-perkins/piezometer-plate.avif", {
        beside: "biography", at: 2,
        title: { en: "Water in a cannon", he: "מים בתוך תותח" },
        caption: {
          en: "The plate from his paper of 1820. The long cylinder with a thin rod is the piezometer. It stood inside the cannon, which was plugged, set upright in the ground and pumped full of water. A ring on the rod stayed where the rod had been pushed in, and showed how much the water had shrunk. The cylinder with the narrow waist is his second instrument: a valve let water in under pressure and kept it there, so that he could weigh the gain.",
          he: "הלוח מהמאמר שלו מ־1820. הגליל הארוך עם המוט הדק הוא הפייזומטר. הוא עמד בתוך התותח, שנאטם, הוצב זקוף באדמה ומולא מים בלחץ. טבעת על המוט נשארה במקום שאליו נדחף המוט, והראתה בכמה הצטמצמו המים. הגליל עם המותן הצר הוא המכשיר השני שלו: שסתום הכניס מים בלחץ ולא נתן להם לצאת, וכך אפשר היה לשקול את התוספת.",
        },
        alt: {
          en: "An engraved plate with a cannon cut open lengthwise, a thin cylinder with a rod on top, and two views of a cylinder with a narrow waist.",
          he: "לוח חרוט ובו תותח חתוך לאורכו, גליל דק עם מוט בראשו, ושני מבטים על גליל עם מותן צר.",
        },
      }),
      figure("jacob-perkins/printing-press.avif", {
        beside: "biography", at: 3,
        title: { en: "The press that printed the Penny Black", he: "המכבש שהדפיס את הפני השחור" },
        caption: {
          en: "A Perkins press in the British Library. The printer turned the big wheel by hand to press paper onto a hardened steel plate. The first adhesive stamps were made in 1840 on presses like this one, by the firm that Perkins had founded.",
          he: "מכבש של פרקינס בספרייה הבריטית. המדפיס סובב את הגלגל הגדול ביד, ולחץ נייר אל לוח פלדה מוקשה. על מכבשים כאלה הודפסו ב־1840 הבולים הדביקים הראשונים, בבית הדפוס שפרקינס ייסד.",
        },
        alt: {
          en: "An iron hand press with a tall spoked wheel and a sheet of paper on its bed.",
          he: "מכבש יד מברזל עם גלגל חישורים גבוה וגיליון נייר עליו.",
        },
      }),
    ],
    formulas: [
      {
        tex: "Q_h = Q_c + W",
        text: {
          en: "The energy account of his ice machine. The boiling liquid takes the heat Q_c out of the water that is to freeze. The pump adds the work W. Both leave together, as Q_h, where the vapour condenses.",
          he: "חשבון האנרגיה של מכונת הקרח שלו. הנוזל הרותח לוקח את החום Q_c מהמים שצריכים לקפוא. המשאבה מוסיפה את העבודה W. שניהם יוצאים יחד, בתור Q_h, במקום שבו האדים מתעבים.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
      },
      {
        tex: "Q_c = m\\,L",
        text: {
          en: "Why the fluid must boil. Evaporating a mass m takes the latent heat L for every kilogram, and the temperature stays the same meanwhile. A few grams of boiling liquid carry as much heat as a large amount of gas that only warms up.",
          he: "למה הנוזל חייב לרתוח. כדי לאדות מסה m צריך את החום הכמוס L לכל קילוגרם, והטמפרטורה בינתיים לא משתנה. גרמים אחדים של נוזל רותח נושאים חום כמו כמות גדולה של גז שרק מתחמם.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      },
      {
        tex: "\\frac{\\Delta V}{V} = -\\kappa\\,\\Delta p",
        text: {
          en: "What the piezometer measured. κ is the compressibility: the fraction of its volume that water loses for each unit of extra pressure. For water it is so small that many people took it for zero.",
          he: "מה שמדד הפייזומטר. κ היא הדחיסות: החלק מהנפח שהמים מאבדים על כל יחידה של לחץ נוסף. במים היא כל כך קטנה, שרבים חשבו שהיא אפס.",
        },
      },
    ],
    table: {
      title: { en: "How much did the water shrink?", he: "בכמה הצטמצמו המים?" },
      intro: {
        en: "His two results of 1819 and 1820, beside the modern values for water at about 9 °C, the temperature he noted for the second one.",
        he: "שתי התוצאות שלו, מ־1819 ומ־1820, ליד הערכים המודרניים למים בטמפרטורה של ⁦9 °C⁩ בערך, זו שרשם במדידה השנייה.",
      },
      header: [
        { en: "Pressure", he: "הלחץ" },
        { en: "Perkins", he: "פרקינס" },
        { en: "Modern value", he: "הערך המודרני" },
      ],
      rows: [
        [{ en: "100 atmospheres", he: "100 אטמוספרות" }, { en: "about 1 %", he: "בערך ⁦1 %⁩" }, "0.48 %"],
        [{ en: "326 atmospheres", he: "326 אטמוספרות" }, "3.5 %", "1.5 %"],
      ],
    },
    links: [
      { url: "https://www.asme.org/about-asme/engineering-history/landmarks/274-perkins-vapor-compression-cycle-for-refrigeration", label: { en: "His refrigeration cycle as an engineering landmark", he: "מחזור הקירור שלו כציון דרך הנדסי, באנגלית" }, publisher: "ASME" },
      { url: "https://www.gracesguide.co.uk/Jacob_Perkins", label: { en: "Biography, with his obituary", he: "ביוגרפיה, עם ההספד עליו, באנגלית" }, publisher: "Grace's Guide" },
      { url: "https://archive.org/details/jstor-107563", label: { en: "“On the Compressibility of Water”, 1820", he: "המאמר על דחיסת המים, 1820, באנגלית" }, publisher: "Internet Archive" },
    ],
    terms: ["vapour-compression-cycle", "refrigerant", "refrigerator", "latent-heat", "heat-pump", "coefficient-of-performance"],
  },
  "thomas-midgley": {
    figures: [
      figure("thomas-midgley/lead-warning.avif", {
        beside: "biography", at: 3,
        title: { en: "Contains lead", he: "מכיל עופרת" },
        caption: {
          en: "A warning plate on an old petrol pump in Washington State: for use as a motor fuel only, contains lead. The compound is named in brackets, tetraethyl. The brand name Ethyl left the lead out.",
          he: "לוח אזהרה על משאבת דלק ישנה במדינת וושינגטון: לשימוש כדלק למנוע בלבד, מכיל עופרת. התרכובת כתובה בסוגריים, טטרה־אתיל. בשם המותג, אתיל, העופרת לא הוזכרה.",
        },
        alt: {
          en: "A small metal plate that reads: for use as a motor fuel only, contains lead (tetraethyl).",
          he: "לוחית מתכת קטנה שעליה כתוב באנגלית: לשימוש כדלק למנוע בלבד, מכיל עופרת (טטרה־אתיל).",
        },
      }),
      figure("thomas-midgley/freon-sign.avif", {
        beside: "biography", at: 5,
        title: { en: "Freon in neon", he: "פריאון בניאון" },
        caption: {
          en: "A neon sign of Du Pont, which made the refrigerant with General Motors. Freon began as a trade name for CFC-12 and grew into a name for a whole family of gases.",
          he: "שלט ניאון של דו פונט, שייצרה את חומר הקירור עם ג׳נרל מוטורס. פריאון התחיל כשם מסחרי של ⁦CFC-12⁩ ונעשה שם למשפחה שלמה של גזים.",
        },
        alt: {
          en: "A glowing neon sign with the Du Pont oval and the word Freon.",
          he: "שלט ניאון זוהר עם הסמל הסגלגל של Du Pont והמילה Freon.",
        },
        term: "refrigerant",
      }),
    ],
    formulas: [
      {
        tex: "\\eta = 1 - \\frac{1}{r^{\\,\\gamma - 1}}",
        text: {
          en: "Why knock mattered. In the ideal petrol engine the efficiency η depends only on the compression ratio r and on γ, the ratio of the heat capacities of the gas. Squeeze harder and more of the heat becomes work. Knock set the limit on r, and tetraethyl lead raised it.",
          he: "למה הנקישות היו חשובות. במנוע בנזין אידיאלי הנצילות η תלויה רק ביחס הדחיסה r וב־γ, היחס בין קיבולי החום של הגז. ככל שדוחסים חזק יותר, חלק גדול יותר מהחום הופך לעבודה. הנקישות הגבילו את r, והעופרת העלתה את הגבול.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
      },
      {
        tex: "\\mathrm{COP} = \\frac{Q_c}{W}",
        text: {
          en: "What a refrigerant is for. The coefficient of performance is the heat taken out of the cold space for each joule of work. The fluid has to boil a little below the temperature of the cold space at a pressure the pump can handle. CFC-12 does.",
          he: "לשם מה צריך חומר קירור. מקדם הביצועים הוא החום שיוצא מהחלל הקר על כל ג׳אול של עבודה. הנוזל צריך לרתוח קצת מתחת לטמפרטורה של החלל הקר, בלחץ שהמשאבה עומדת בו. ⁦CFC-12⁩ עושה את זה.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
      },
    ],
    table: {
      title: { en: "The refrigerants he had to choose from", he: "חומרי הקירור שמהם היה צריך לבחור" },
      intro: {
        en: "Boiling points at atmospheric pressure. Isobutane fills many kitchen refrigerators today, in charges small enough to be safe.",
        he: "נקודות הרתיחה בלחץ האטמוספרי. איזובוטאן ממלא היום מקררים ביתיים רבים, בכמות קטנה מספיק כדי להיות בטוחה.",
      },
      header: [
        { en: "Fluid", he: "החומר" },
        { en: "Boils at", he: "רותח ב־" },
        { en: "The trouble with it", he: "הבעיה בו" },
      ],
      rows: [
        [{ en: "Ammonia", he: "אמוניה" }, "−33 °C", { en: "poisonous", he: "רעילה" }],
        [{ en: "CFC-12 (Freon)", he: "⁦CFC-12⁩ (פריאון)" }, "−30 °C", { en: "destroys ozone", he: "הורס אוזון" }],
        [{ en: "Methyl chloride", he: "מתיל כלוריד" }, "−24 °C", { en: "poisonous, burns", he: "רעיל ודליק" }],
        [{ en: "Isobutane", he: "איזובוטאן" }, "−12 °C", { en: "burns", he: "דליק" }],
        [{ en: "Sulphur dioxide", he: "גפרית דו־חמצנית" }, "−10 °C", { en: "poisonous", he: "רעילה" }],
      ],
    },
    links: [
      { url: "https://web.archive.org/web/2020/https://www.nasonline.org/publications/biographical-memoirs/memoir-pdfs/midgley-thomas.pdf", label: { en: "Memoir by Charles Kettering, 1947", he: "זיכרונות מאת צ׳ארלס קטרינג, 1947, באנגלית" }, publisher: "National Academy of Sciences" },
      { url: "https://www.cnn.com/2024/05/24/world/thomas-midgley-jr-leaded-gas-freon-scn", label: { en: "The two inventions, a hundred years on", he: "שתי ההמצאות, מאה שנה אחרי, באנגלית" }, publisher: "CNN" },
      { url: "https://theconversation.com/a-century-of-tragedy-how-the-car-and-gas-industry-knew-about-the-health-risks-of-leaded-fuel-but-sold-it-for-100-years-anyway-173395", label: { en: "What was known about lead, by William Kovarik", he: "מה ידעו על העופרת, מאת ויליאם קובריק, באנגלית" }, publisher: "The Conversation" },
    ],
    terms: ["refrigerant", "refrigerator", "vapour-compression-cycle", "otto-cycle", "coefficient-of-performance", "working-substance"],
  },
  "mario-molina": {
    figures: [
      figure("mario-molina/chlorine-cycle.avif", {
        beside: "biography", at: 2,
        title: { en: "One atom, again and again", he: "אטום אחד, שוב ושוב" },
        caption: {
          en: "The cycle he found, drawn for the public by the scientists who report on the ozone layer. A chlorine atom takes one oxygen atom from ozone and becomes ClO. A free oxygen atom then frees the chlorine, and it starts over. The chlorine is the same at the end as at the start, which is what makes it a catalyst.",
          he: "המחזור שמצא, כפי שציירו אותו לציבור המדענים שמדווחים על מצב שכבת האוזון. אטום כלור לוקח אטום חמצן אחד מהאוזון והופך ל־⁦ClO⁩. אטום חמצן חופשי משחרר את הכלור, והוא מתחיל מחדש. הכלור בסוף זהה לכלור בהתחלה, ולכן הוא זרז.",
        },
        alt: {
          en: "A circular diagram of two reactions: chlorine with ozone gives ClO and oxygen, and ClO with an oxygen atom gives chlorine and oxygen.",
          he: "תרשים מעגלי של שתי תגובות: כלור עם אוזון נותן ClO וחמצן, ו־ClO עם אטום חמצן נותן כלור וחמצן.",
        },
      }),
      figure("mario-molina/ozone-hole-1998.avif", {
        beside: "biography", at: 4,
        title: { en: "The hole, 1 October 1998", he: "החור, 1 באוקטובר 1998" },
        caption: {
          en: "Ozone over the southern half of the Earth, measured from a NASA satellite. The scale is in Dobson units, from 100 to 500. The lowest values cover almost all of Antarctica. They come in the southern spring, when sunlight returns to the ice clouds that have been preparing the chlorine all winter.",
          he: "האוזון מעל חצי הכדור הדרומי, במדידה מלוויין של נאס״א. הסקלה היא ביחידות דובסון, מ־100 עד 500. הערכים הנמוכים ביותר מכסים כמעט את כל אנטארקטיקה. הם מופיעים באביב הדרומי, כשאור השמש חוזר אל ענני הקרח שהכינו את הכלור כל החורף.",
        },
        alt: {
          en: "A globe centred on Antarctica with a map of ozone amounts and a scale from 100 to 500 Dobson units.",
          he: "כדור הארץ כשאנטארקטיקה במרכזו, עם מפה של כמות האוזון וסקלה מ־100 עד 500 יחידות דובסון.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\mathrm{Cl} + \\mathrm{O_3} \\rightarrow \\mathrm{ClO} + \\mathrm{O_2} \\qquad \\mathrm{ClO} + \\mathrm{O} \\rightarrow \\mathrm{Cl} + \\mathrm{O_2}",
        text: {
          en: "The two steps of the cycle. Add them up and the chlorine drops out: one ozone molecule and one oxygen atom have become two ordinary oxygen molecules. The chlorine is free to do it again, about 100,000 times.",
          he: "שני השלבים של המחזור. כשמחברים אותם הכלור מצטמצם: מולקולת אוזון אחת ואטום חמצן אחד נעשו שתי מולקולות חמצן רגילות. הכלור חופשי לעשות זאת שוב, בערך ⁦100,000⁩ פעמים.",
        },
      },
      {
        tex: "2\\,\\mathrm{ClO} \\rightarrow \\mathrm{Cl_2O_2} \\qquad \\mathrm{Cl_2O_2} + h\\nu \\rightarrow 2\\,\\mathrm{Cl} + \\mathrm{O_2}",
        text: {
          en: "The polar cycle of 1987. Low over Antarctica there are few free oxygen atoms, so the first cycle stalls. Here two ClO molecules join, in the cold, and a photon of sunlight, hν, splits the pair and frees both chlorine atoms.",
          he: "המחזור הקוטבי מ־1987. בגובה הנמוך מעל אנטארקטיקה יש מעט אטומי חמצן חופשיים, ולכן המחזור הראשון נתקע. כאן שתי מולקולות ClO מתחברות בקור, ופוטון של אור שמש, hν, מפרק את הזוג ומשחרר את שני אטומי הכלור.",
        },
      },
    ],
    table: {
      title: { en: "How long does a CFC molecule stay in the air?", he: "כמה זמן נשארת מולקולת CFC באוויר?" },
      intro: {
        en: "The lifetimes that Molina and Rowland calculated, and the estimates of 1995, after twenty years of measurements.",
        he: "זמני החיים שחישבו מולינה ורולנד, וההערכות מ־1995, אחרי עשרים שנות מדידה.",
      },
      header: [
        { en: "Gas", he: "הגז" },
        { en: "Calculated", he: "לפי החישוב" },
        { en: "Estimate of 1995", he: "ההערכה מ־1995" },
      ],
      rows: [
        ["CFC-11 (CCl₃F)", { en: "40 to 75 years", he: "40 עד 75 שנה" }, { en: "50 years", he: "50 שנה" }],
        ["CFC-12 (CCl₂F₂)", { en: "75 to 150 years", he: "75 עד 150 שנה" }, { en: "102 years", he: "102 שנה" }],
      ],
    },
    links: [
      { url: "https://www.nobelprize.org/prizes/chemistry/1995/molina/biographical/", label: { en: "His life, in his own words", he: "חייו במילים שלו, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://www.nobelprize.org/prizes/chemistry/1995/molina/lecture/", label: { en: "His Nobel lecture, “Polar Ozone Depletion”", he: "הרצאת הנובל שלו על האוזון בקטבים, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://sciencehistory.org/historical-profile/mario-molina", label: { en: "Profile, with an oral history interview", he: "פרופיל, עם ריאיון מוקלט, באנגלית" }, publisher: "Science History Institute" },
    ],
    terms: ["refrigerant", "refrigerator", "vapour-compression-cycle", "photon"],
  },
  "sherwood-rowland": {
    figures: [
      figure("sherwood-rowland/gas-concentrations.avif", {
        beside: "biography", at: 5,
        title: { en: "What the treaty did", he: "מה עשתה האמנה" },
        caption: {
          en: "The amounts of ozone-destroying gases, and of other gases of the same kind, in the air since 1978, in parts per trillion. The scale goes up in steps of ten, so a small dip is a large change. CFC-12 climbs into the 2000s and then turns down slowly, because each molecule lasts for about a century. Methyl chloroform, which lasts only a few years, has almost gone. The gases that replaced them climb instead.",
          he: "הכמויות באוויר של גזים שהורסים אוזון, ושל גזים אחרים מאותו סוג, מאז 1978, בחלקים לטריליון. הסקלה עולה בכפולות של עשר, ולכן ירידה קטנה בגרף היא שינוי גדול. ⁦CFC-12⁩ עולה עד שנות האלפיים ואז יורד לאט, כי כל מולקולה מחזיקה בערך מאה שנה. מתיל כלורופורם, שמחזיק שנים אחדות בלבד, כמעט נעלם. הגזים שהחליפו אותם עולים במקומם.",
        },
        alt: {
          en: "Two line graphs with logarithmic scales from 1978 on: ozone-depleting substances and other halogenated gases.",
          he: "שני גרפים של קווים מ־1978 ואילך, עם ציר אנכי לוגריתמי: חומרים שפוגעים באוזון וגזים הלוגניים אחרים.",
        },
      }),
      figure("sherwood-rowland/rowland-hall.avif", {
        beside: "biography", at: 6,
        title: { en: "Rowland Hall", he: "רולנד הול" },
        caption: {
          en: "Rowland Hall at the University of California, Irvine, in 2004. In 2017 the American Chemical Society named the building a National Historic Chemical Landmark for the work on CFCs and ozone.",
          he: "רולנד הול באוניברסיטת קליפורניה באירוויין, ב־2004. ב־2017 הכריזה האגודה האמריקנית לכימיה על הבניין כציון דרך לאומי בתולדות הכימיה, בזכות העבודה על ⁦CFC⁩ ועל האוזון.",
        },
        alt: {
          en: "A large concrete university building with rows of deep-set windows.",
          he: "בניין אוניברסיטה גדול מבטון עם שורות של חלונות שקועים.",
        },
      }),
    ],
    formulas: [
      {
        tex: "\\tau = \\frac{N}{L}",
        text: {
          en: "The question behind the paper of 1974. If N molecules are in the air and L of them are destroyed each year, a molecule stays for τ years on average. For CCl₃F the lower air offers no way out, so L is small and τ is about half a century. What is released today stays for our grandchildren.",
          he: "השאלה שמאחורי המאמר מ־1974. אם באוויר יש N מולקולות ובכל שנה L מהן נהרסות, מולקולה נשארת שם τ שנים בממוצע. ל־⁦CCl₃F⁩ אין דרך החוצה מהאוויר התחתון, ולכן L קטן ו־τ הוא בערך חצי מאה. מה שמשתחרר היום נשאר לנכדים שלנו.",
        },
      },
      {
        tex: "\\mathrm{CCl_3F} + h\\nu \\rightarrow \\mathrm{CCl_2F} + \\mathrm{Cl}",
        text: {
          en: "How the chlorine gets out. A photon hν must carry enough energy, which means ultraviolet light shorter than about 220 nanometres. Ozone and oxygen stop such light, so the molecule is safe until it has drifted up to 25 or 30 kilometres, above most of them.",
          he: "איך הכלור יוצא. הפוטון hν צריך לשאת מספיק אנרגיה, כלומר אור על־סגול שקצר מ־220 ננומטר בערך. אוזון וחמצן עוצרים אור כזה, ולכן המולקולה מוגנת עד שהיא נסחפת לגובה של 25 או 30 קילומטרים, מעל רובם.",
        },
        topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      },
    ],
    table: {
      title: { en: "CCl₃F in the air", he: "⁦CCl₃F⁩ באוויר" },
      intro: {
        en: "Molecules of CFC-11 in every trillion molecules of air. The first three values are for the northern hemisphere, from his Nobel lecture. The others are world averages.",
        he: "מולקולות של ⁦CFC-11⁩ בכל טריליון מולקולות אוויר. שלושת הערכים הראשונים הם לחצי הכדור הצפוני, מהרצאת הנובל שלו. האחרים הם ממוצעים עולמיים.",
      },
      header: [
        { en: "Year", he: "השנה" },
        { en: "Parts per trillion", he: "חלקים לטריליון" },
      ],
      rows: [["1971", "70"], ["1979", "170"], ["1987", "250"], ["1994", "268"], ["2003", "254"], ["2024", "216"]],
    },
    links: [
      { url: "https://www.nobelprize.org/prizes/chemistry/1995/rowland/biographical/", label: { en: "His life, in his own words", he: "חייו במילים שלו, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://www.nobelprize.org/prizes/chemistry/1995/rowland/lecture/", label: { en: "His Nobel lecture", he: "הרצאת הנובל שלו, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://news.uci.edu/2017/04/19/rowland-hall-earns-landmark-status", label: { en: "Rowland Hall becomes a chemical landmark", he: "רולנד הול נעשה ציון דרך כימי, באנגלית" }, publisher: "UC Irvine" },
      { url: "https://gml.noaa.gov/hats/", label: { en: "Measurements of CFCs in the air today", he: "מדידות של CFC באוויר היום, באנגלית" }, publisher: "NOAA" },
    ],
    terms: ["refrigerant", "refrigerator", "vapour-compression-cycle", "photon"],
  },
  "heike-kamerlingh-onnes": {
    figures: [
      figure("heike-kamerlingh-onnes/helium-liquefier.avif", {
        beside: "biography", at: 3,
        title: { en: "The helium liquefier", he: "המתקן לנזילת הליום" },
        caption: {
          en: "The Leiden helium liquefier in the Boerhaave Museum, in its wrapping. Inside, helium gas that liquid hydrogen had already cooled expanded through a valve, cooled a little more, and went round to do it again until some of it was liquid. The liquid gathered in a glass vessel with a vacuum between its walls, like a thermos.",
          he: "מתקן נזילת ההליום מליידן במוזאון בורהאווה, בתוך העטיפה שלו. בפנים התפשט דרך שסתום גז הליום שכבר קורר במימן נוזלי, התקרר עוד קצת, וחזר לסיבוב נוסף, עד שחלק ממנו נעשה נוזל. הנוזל נאסף בכלי זכוכית עם ריק בין הדפנות, כמו בתרמוס.",
        },
        alt: {
          en: "A tall apparatus wrapped in pale cloth, with pipes and wires coming out of its top.",
          he: "מתקן גבוה עטוף בבד בהיר, עם צינורות וחוטים שיוצאים מראשו.",
        },
        term: "joule-thomson-effect",
      }),
      figure("heike-kamerlingh-onnes/resistance-curves.avif", {
        beside: "biography", at: 4,
        title: { en: "Mercury against gold and platinum", he: "כספית מול זהב ופלטינה" },
        caption: {
          en: "Resistance against temperature in kelvins, redrawn from his Nobel lecture of 1913. Platinum and gold level off as they get colder, and what is left comes from impurities. Mercury falls to nothing near 4.2 K.",
          he: "ההתנגדות מול הטמפרטורה בקלווין, בשרטוט מחדש מתוך הרצאת הנובל שלו מ־1913. פלטינה וזהב מתייצבים כשהם מתקררים, ומה שנשאר בא מזיהומים. הכספית צונחת לאפס ליד ⁦4.2 K⁩.",
        },
        alt: {
          en: "A graph with curves for platinum, two samples of gold, and mercury. The mercury curve drops to zero just above 4 kelvins.",
          he: "גרף עם עקומות לפלטינה, לשתי דגימות של זהב ולכספית. עקומת הכספית צונחת לאפס מעט מעל 4 קלווין.",
        },
        term: "resistance",
      }),
    ],
    formulas: [
      {
        tex: "p\\,v = RT\\left(1 + \\frac{B}{v} + \\frac{C}{v^2} + \\cdots\\right)",
        text: {
          en: "His equation of state for a real gas, in modern letters. v is the volume of one mole. The first term is the ideal gas law. B corrects for pairs of molecules and C for groups of three, and both change with temperature. Measuring B for helium told him that it could be liquefied.",
          he: "משוואת המצב שלו לגז אמיתי, באותיות של היום. v הוא הנפח של מול אחד. האיבר הראשון הוא חוק הגז האידיאלי. B מתקן בגלל זוגות של מולקולות ו־C בגלל שלשות, ושניהם משתנים עם הטמפרטורה. המדידה של B בהליום אמרה לו שאפשר לנזל אותו.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      },
      {
        tex: "\\mu = \\left(\\frac{\\partial T}{\\partial p}\\right)_{H}",
        text: {
          en: "The Joule–Thomson coefficient: how much a gas cools when it passes a valve and its pressure drops. It is positive, and the valve cools, only below the inversion temperature. For helium that is about 43 K, so he had to start with liquid hydrogen.",
          he: "מקדם ג׳ול–תומסון: כמה מתקרר גז כשהוא עובר דרך שסתום והלחץ שלו יורד. הוא חיובי, והשסתום מקרר, רק מתחת לטמפרטורת ההיפוך. בהליום היא בערך ⁦43 K⁩, ולכן היה צריך להתחיל ממימן נוזלי.",
        },
        topic: { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
      },
      {
        tex: "R = 0 \\quad \\text{for}\\quad T < T_c",
        text: {
          en: "Superconductivity in one line. Below the critical temperature the resistance R is zero, and a current needs no voltage to keep going. For mercury T_c is 4.2 K. The magnetic side of the story was found only in 1933.",
          he: "מוליכות־על בשורה אחת. מתחת לטמפרטורה הקריטית ההתנגדות R היא אפס, וזרם לא צריך מתח כדי להמשיך. בכספית T_c היא ⁦4.2 K⁩. הצד המגנטי של הסיפור התגלה רק ב־1933.",
        },
        topic: { branchSlug: "electromagnetism", topicSlug: "superconductivity-and-meissner" },
      },
    ],
    table: {
      title: { en: "Down the ladder in Leiden", he: "במורד הסולם בליידן" },
      intro: { en: "How cold his laboratory could go, step by step.", he: "עד כמה יכלה המעבדה שלו לקרר, שלב אחר שלב." },
      header: [
        { en: "Year", he: "השנה" },
        { en: "What was used", he: "במה השתמשו" },
        { en: "Temperature", he: "הטמפרטורה" },
      ],
      rows: [
        ["1893", { en: "liquid oxygen", he: "חמצן נוזלי" }, "90 K"],
        ["1906", { en: "liquid hydrogen", he: "מימן נוזלי" }, "20 K"],
        ["1908", { en: "liquid helium", he: "הליום נוזלי" }, "4.2 K"],
        ["1908", { en: "helium, vapour pumped away", he: "הליום, אחרי שאיבת האדים" }, "1.7 K"],
        ["1910", { en: "helium, better pumps", he: "הליום, משאבות טובות יותר" }, "1.1 K"],
        ["1922", { en: "helium, a battery of pumps", he: "הליום, סוללה של משאבות" }, "0.82 K"],
      ],
    },
    links: [
      { url: "https://www.nobelprize.org/prizes/physics/1913/onnes/lecture/", label: { en: "His Nobel lecture", he: "הרצאת הנובל שלו, באנגלית" }, publisher: "Nobel Prize" },
      { url: "https://aip.brightspotcdn.com/PTO.v61.i3.36_1.online.pdf", label: { en: "“Little cup of helium, big science”, by Dirk van Delft", he: "ספל קטן של הליום, מאת דירק ואן דלפט, באנגלית" }, publisher: "Physics Today" },
      { url: "https://physicstoday.aip.org/features/the-discovery-of-superconductivity", label: { en: "What the notebooks say about 1911", he: "מה מספרות המחברות על 1911, באנגלית" }, publisher: "Physics Today" },
    ],
    terms: ["cryogenics", "joule-thomson-effect", "dewar-flask", "absolute-zero", "critical-temperature", "resistance", "equation-of-state", "superfluidity", "meissner-effect"],
  },
};
