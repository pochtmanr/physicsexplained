import type { TermArticle } from "./types";

export const matterWaveInterferometry: TermArticle = {
  seo: {
    title: { en: "Matter-Wave Interferometry: Atoms to 7000-Atom Clusters", he: "אינטרפרומטריה של גלי חומר: מאטומים עד צבירי ענק" },
    description: { en: "Matter-wave interferometry splits the wave of a particle and joins it again. How it works, what has interfered so far, and what the fringes measure.", he: "אינטרפרומטריה של גלי חומר מפצלת את הגל של חלקיק ומחברת אותו שוב. איך זה פועל, מה כבר הראה התאבכות ומה מודדים הפסים." },
  },
  definition: [
    {
      en: "Matter-wave interferometry is the art of splitting the wave of a particle into two or more paths and joining them again, so that they interfere. It has been done with electrons, neutrons, atoms, molecules and clusters of thousands of atoms.",
      he: "אינטרפרומטריה של גלי חומר היא האומנות לפצל את הגל של חלקיק לשני מסלולים או יותר ולחבר אותם שוב, כך שיתאבכו. עשו זאת עם אלקטרונים, נייטרונים, אטומים, מולקולות וצבירים של אלפי אטומים.",
    },
    {
      en: "The result is a pattern of fringes in the number of particles counted. Anything that delays the wave on one path more than on the other shifts the fringes. Since the [[term:de-broglie-wavelength|de Broglie wavelength]] of a particle is so short, even a tiny delay can be seen. An [[term:interferometer|interferometer]] for matter can therefore measure gravity, rotation and constants of nature with great precision.",
      he: "התוצאה היא תבנית של פסים במספר החלקיקים שנספרו. כל דבר שמעכב את הגל במסלול אחד יותר מאשר באחר מזיז את הפסים. [[term:de-broglie-wavelength|אורך גל דה ברויי]] של חלקיק קצר מאוד, ולכן אפשר לראות גם עיכוב זעיר. לכן [[term:interferometer|אינטרפרומטר]] לחומר יכול למדוד כבידה, סיבוב וקבועי טבע בדיוק רב.",
    },
    {
      en: "It is also a test of quantum theory itself. Does the wave rule hold for objects that are large and hot and made of many parts? So far it has held every time.",
      he: "זה גם מבחן של תורת הקוונטים עצמה. האם כלל הגל תקף לעצמים גדולים וחמים, שעשויים מחלקים רבים? עד כה הוא עמד בכל מבחן.",
    },
    {
      scene: "MatterRecordsScene",
      caption: {
        en: "Seven interference experiments, from one electron to 7000 atoms. The heavier the particle, the shorter the wave. The dashed line is λ = h/mv for the speed you choose. A point that lies on it moves at that speed.",
        he: "שבעה ניסויי התאבכות, מאלקטרון אחד ועד 7000 אטומים. ככל שהחלקיק כבד יותר, הגל קצר יותר. הקו המקווקו הוא ⁦λ = h/mv⁩ במהירות שתבחרו. נקודה שנמצאת עליו נעה במהירות הזאת.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Split, wait, join, count", he: "לפצל, לחכות, לחבר, לספור" },
      blocks: [
        {
          en: "Every interferometer has the same four steps. Something splits the wave. The parts travel along different paths and pick up different phases. Something joins them. Then the particles are counted, and the count depends on the difference of the phases.",
          he: "בכל אינטרפרומטר יש אותם ארבעה שלבים. משהו מפצל את הגל. החלקים נעים במסלולים שונים וצוברים מופעים שונים. משהו מחבר אותם. ואז סופרים את החלקיקים, והספירה תלויה בהפרש המופעים.",
        },
        {
          scene: "TwoPathPhasorScene",
          caption: {
            en: "Each path brings an arrow, and the phase sets its direction. Move the point along the screen and one arrow turns against the other. The square on their sum is the chance of finding the particle there: large when they agree, zero when they are opposed.",
            he: "כל מסלול מביא חץ, והמופע קובע את כיוונו. הזיזו את הנקודה לאורך המסך, וחץ אחד מסתובב ביחס לאחר. הריבוע שעל הסכום שלהם הוא ההסתברות למצוא שם את החלקיק: גדול כשהם באותו כיוון, אפס כשהם מנוגדים.",
          },
        },
        {
          en: "A whole particle is found every time, never half of one on each path. What runs along both paths is the [[term:probability-amplitude|probability amplitude]]. If something records which path was taken, the fringes fade; see [[term:which-path-information|which-path information]].",
          he: "בכל פעם נמצא חלקיק שלם, לעולם לא חצי ממנו בכל מסלול. מה שעובר בשני המסלולים הוא [[term:probability-amplitude|משרעת ההסתברות]]. אם משהו רושם באיזה מסלול עבר החלקיק, הפסים דוהים; ראו [[term:which-path-information|מידע על המסלול]].",
        },
        { heading: { en: "What can split a matter wave?", he: "מה יכול לפצל גל חומר?" } },
        {
          en: "**A charged filament** for electrons: the [[term:electron-biprism|electron biprism]].",
          he: "**חוט טעון**, לאלקטרונים: [[term:electron-biprism|דו־מנסרה לאלקטרונים]].",
        },
        {
          en: "**A perfect crystal** for neutrons. Three thin plates are cut from one block of silicon and left joined at the base, so that their rows of atoms stay in line. The first plate splits the beam, the second turns the parts back, and the third joins them.",
          he: "**גביש מושלם**, לנייטרונים. שלוש לוחיות דקות נחתכות מגוש צורן אחד ונשארות מחוברות בבסיסן, כך ששורות האטומים שלהן נשארות מיושרות. הלוחית הראשונה מפצלת את האלומה, השנייה מחזירה את החלקים זה אל זה, והשלישית מחברת אותם.",
        },
        {
          en: "**A grating with real slits**, cut in a thin membrane, for atoms and molecules. The slits have to be extremely fine: 100 nanometres from one to the next in the first experiment with C₆₀.",
          he: "**סריג עם סדקים אמיתיים**, חתוך בקרום דק, לאטומים ולמולקולות. הסדקים חייבים להיות צפופים מאוד: 100 ננומטרים מאחד לבא אחריו בניסוי הראשון ב־⁦C₆₀⁩.",
        },
        {
          en: "**A grating made of light.** Two laser beams that run against each other make a standing wave, a row of bright and dark layers. Atoms and clusters are deflected or removed in the bright ones. Such a grating cannot clog, and the light can be tuned.",
          he: "**סריג שעשוי מאור.** שתי אלומות לייזר שנעות זו מול זו יוצרות גל עומד, סדרה של שכבות בהירות וכהות. בשכבות הבהירות אטומים וצבירים מוסטים או מסולקים. סריג כזה אינו יכול להיסתם, ואת האור אפשר לכוונן.",
        },
      ],
    },
    {
      title: { en: "How large can the particle be?", he: "כמה גדול יכול להיות החלקיק?" },
      blocks: [
        {
          en: "In 1999 Markus Arndt, Anton Zeilinger and their colleagues in Vienna sent C₆₀, a ball of 60 carbon atoms, through a grating. The molecules flew at about 220 metres a second and had a wavelength of 2.5 picometres, some 400 times less than their own size. The fringes were there.",
          he: "ב־1999 שלחו מרקוס ארנדט, אנטון ציילינגר ועמיתיהם בווינה מולקולות ⁦C₆₀⁩, כדורים של 60 אטומי פחמן, דרך סריג. המולקולות טסו במהירות של כ־220 מטרים בשנייה, ואורך הגל שלהן היה ⁦2.5⁩ פיקומטרים, קטן פי 400 בערך מהגודל שלהן עצמן. הפסים הופיעו.",
        },
        {
          en: "For heavier things the wavelength shrinks further, and an ordinary grating would spread the beam by an angle too small to see. The way out is to put gratings one behind another. The first makes many narrow sources, the second lets their waves interfere, and the resulting stripes are read by moving the third across them. This is a *Talbot–Lau interferometer*. In 2019 one of 2 metres in length showed fringes for molecules of up to 2000 atoms, heavier than 25,000 atomic mass units (u).",
          he: "בגופים כבדים יותר אורך הגל מתקצר עוד, וסריג רגיל היה מפזר את האלומה בזווית קטנה מכדי לראותה. הפתרון הוא להציב סריגים זה אחרי זה. הראשון יוצר מקורות צרים רבים, השני מאפשר לגלים שלהם להתאבך, ואת הפסים שנוצרים קוראים כשמזיזים את השלישי לרוחבם. זהו *אינטרפרומטר טלבוט–לאו*. ב־2019 הראה מכשיר כזה, באורך 2 מטרים, פסים של מולקולות עם עד 2000 אטומים, כבדות מ־25,000 יחידות מסה אטומית (⁦u⁩).",
        },
        {
          en: "In January 2026 the group reported a much heavier case, in *Nature*: clusters of more than 7000 sodium atoms, above 170,000 u. They flew at about 160 metres a second through three gratings of ultraviolet laser light, each 0.98 metres from the next. Their wavelengths were between 10 and 22 femtometres. A cluster is about 8 nanometres across, several hundred thousand times larger than its wave.",
          he: "בינואר 2026 דיווחה הקבוצה ב־*Nature* על מקרה כבד בהרבה: צבירים של יותר מ־7000 אטומי נתרן, מעל ⁦170,000 u⁩. הם טסו במהירות של כ־160 מטרים בשנייה דרך שלושה סריגים של אור לייזר על־סגול, במרחק ⁦0.98⁩ מטר זה מזה. אורכי הגל שלהם היו בין 10 ל־22 פמטומטרים. רוחבו של צביר הוא כ־8 ננומטרים, גדול פי כמה מאות אלפים מהגל שלו.",
        },
        {
          en: "The fringes of the clusters are weak: the count went up and down by about a tenth. That is what quantum theory predicts for the apparatus, and classical particles would not give it. We found no heavier case as of December 2026.",
          he: "הפסים של הצבירים חלשים: הספירה עלתה וירדה בכעשירית. זה מה שתורת הקוונטים חוזה למערכת הזאת, וחלקיקים קלאסיים לא היו נותנים זאת. נכון לדצמבר 2026 לא מצאנו מקרה כבד יותר.",
        },
        { heading: { en: "What stops us from going on?", he: "מה מונע מאיתנו להמשיך?" } },
        {
          en: "Quantum theory names no largest size. The obstacles are practical. Slow, heavy beams are hard to make. Gas atoms and heat radiation carry off a record of the path. And in the time that heavy particles need to spread, they fall. Some physicists have proposed that quantum rules do fail for large masses. Experiments like these set limits on such ideas.",
          he: "תורת הקוונטים אינה נוקבת בגודל מרבי. המכשולים מעשיים. קשה ליצור אלומות איטיות של גופים כבדים. אטומי גז וקרינת חום נושאים איתם רישום של המסלול. ובזמן שחלקיקים כבדים צריכים כדי להתפשט, הם נופלים. יש פיזיקאים שהציעו שכללי הקוונטים אכן נכשלים במסות גדולות. ניסויים כאלה מציבים גבולות לרעיונות האלה.",
        },
      ],
    },
    {
      title: { en: "What the fringes measure", he: "מה מודדים הפסים" },
      blocks: [
        {
          en: "**Gravity.** In 1975 Roberto Colella, Albert Overhauser and Samuel Werner tilted a neutron interferometer so that one path ran higher than the other. The fringes moved, by an amount that contains both the acceleration of gravity and Planck's constant. In 1999 Achim Peters, Keng Yeow Chung and [[person:steven-chu|Steven Chu]] measured $g$ with falling caesium atoms to about 3 parts in a billion.",
          he: "**כבידה.** ב־1975 הטו רוברטו קוללה, אלברט אוברהאוזר וסמואל ורנר אינטרפרומטר נייטרונים כך שמסלול אחד עבר גבוה מהאחר. הפסים זזו, במידה שתלויה גם בתאוצת הכובד וגם בקבוע פלאנק. ב־1999 מדדו אכים פטרס, קנג יאו צ׳ונג ו[[person:steven-chu|סטיבן צ׳ו]] את $g$ באטומי צזיום נופלים, בדיוק של כ־3 חלקים למיליארד.",
        },
        {
          en: "**Rotation.** If the whole instrument turns while the particles fly, the fringes shift. For the same enclosed area an atom interferometer is about $10^{10}$ times more sensitive to this than one that uses light, because an atom has so much more energy $mc^2$ than a photon has. In practice part of the advantage is lost: light can run round a far larger area, and there is much more of it.",
          he: "**סיבוב.** אם המכשיר כולו מסתובב בזמן שהחלקיקים טסים, הפסים זזים. באותו שטח כלוא, אינטרפרומטר אטומי רגיש לכך פי $10^{10}$ בערך מאינטרפרומטר של אור, כי לאטום יש הרבה יותר אנרגיה, $mc^2$, מאשר לפוטון. בפועל חלק מהיתרון אובד: אור יכול להקיף שטח גדול בהרבה, ויש ממנו הרבה יותר.",
        },
        {
          en: "**Constants of nature.** An atom recoils when it absorbs a photon, and the recoil gives the ratio of Planck's constant to the mass of the atom. In 2020 a measurement on rubidium used this to find the fine-structure constant to 81 parts in a trillion.",
          he: "**קבועי טבע.** אטום נרתע כשהוא בולע פוטון, והרתיעה נותנת את היחס בין קבוע פלאנק למסת האטום. ב־2020 שימש הדבר במדידה ברובידיום כדי למצוא את קבוע המבנה הדק בדיוק של 81 חלקים לטריליון.",
        },
        {
          en: "**Fields and forces.** Electrons are shifted by magnetic fields that they never touch, the [[term:aharonov-bohm-effect|Aharonov–Bohm effect]].",
          he: "**שדות וכוחות.** אלקטרונים מושפעים משדות מגנטיים שהם אינם נוגעים בהם לעולם: זהו [[term:aharonov-bohm-effect|אפקט אהרונוב–בוהם]].",
        },
        {
          en: "The rule that adds the paths is worked out in the [[/quantum/the-double-slit-one-at-a-time|topic on the double slit]], and in the [[/play/matter-wave-lab|Matter Wave Lab]] you can change the particle and its speed and see what happens to the fringes.",
          he: "הכלל שמחבר את המסלולים מוסבר ב[[/quantum/the-double-slit-one-at-a-time|פרק על שני הסדקים]], וב[[/play/matter-wave-lab|מעבדת גלי החומר]] אפשר לשנות את החלקיק ואת מהירותו ולראות מה קורה לפסים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{h}{mv}",
      text: { en: "Wavelength of a particle of mass m at a speed v well below that of light. It sets the size of every pattern.", he: "אורך הגל של חלקיק במסה ⁦m⁩ ובמהירות ⁦v⁩ נמוכה בהרבה ממהירות האור. הוא קובע את הגודל של כל תבנית." },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
    {
      tex: "P \\propto 1 + V\\cos\\Delta\\varphi",
      text: { en: "Chance of counting a particle at one exit. Δφ is the difference of phase between the two paths, V the visibility of the fringes, between 0 and 1.", he: "ההסתברות לספור חלקיק ביציאה אחת. ⁦Δφ⁩ הוא הפרש המופע בין שני המסלולים, ⁦V⁩ נראות הפסים, בין 0 ל־1." },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "\\Delta\\varphi = \\frac{2\\pi}{d}\\,g\\,T^2",
      text: { en: "Phase shift from free fall in an interferometer with three gratings of period d that act across the vertical, with a time T between one and the next. It grows as the square of the time, so slow atoms are best.", he: "הסטת המופע מנפילה חופשית באינטרפרומטר בעל שלושה סריגים במחזור ⁦d⁩, הפועלים בכיוון האנכי, עם זמן ⁦T⁩ מאחד לבא אחריו. היא גדלה כריבוע הזמן, ולכן אטומים איטיים הם הטובים ביותר." },
    },
    {
      tex: "L_T = \\frac{d^2}{\\lambda}",
      text: { en: "Talbot length: the distance behind a grating of period d on which near-field patterns are built. Interferometers for heavy molecules have their gratings about this far apart.", he: "אורך טלבוט: המרחק מאחורי סריג במחזור ⁦d⁩ שבו נבנות תבניות השדה הקרוב. באינטרפרומטרים למולקולות כבדות המרחק בין הסריגים הוא בערך כזה." },
    },
  ],
  table: {
    title: { en: "Particles that have interfered", he: "חלקיקים שכבר התאבכו" },
    intro: { en: "One experiment for each row; the graph above shows the same ones. Mass in atomic mass units (u). The year is that of the published report.", he: "ניסוי אחד בכל שורה; הגרף שלמעלה מראה את אותם ניסויים. המסה ביחידות מסה אטומית (⁦u⁩). השנה היא שנת הפרסום של הדיווח." },
    header: [
      { en: "Particle", he: "חלקיק" },
      { en: "Mass", he: "מסה" },
      { en: "Wavelength", he: "אורך גל" },
      { en: "Year", he: "שנה" },
      { en: "What split the wave", he: "מה פיצל את הגל" },
    ],
    rows: [
      [{ en: "Electron", he: "אלקטרון" }, "0.00055 u", "5.4 pm", "1989", { en: "charged filament", he: "חוט טעון" }],
      [{ en: "Neutron", he: "נייטרון" }, "1.009 u", "1845 pm", "1988", { en: "two slits", he: "שני סדקים" }],
      [{ en: "Helium atom", he: "אטום הליום" }, "4 u", { en: "about 100 pm", he: "כ־⁦100 pm⁩" }, "1991", { en: "two slits, 1 µm wide", he: "שני סדקים ברוחב ⁦1 µm⁩" }],
      [{ en: "Sodium atom", he: "אטום נתרן" }, "23 u", "16 pm", "1991", { en: "three gratings with slits", he: "שלושה סריגים עם סדקים" }],
      [{ en: "C₆₀ molecule", he: "מולקולת ⁦C₆₀⁩" }, "720 u", "2.5 pm", "1999", { en: "one grating with slits 100 nm apart", he: "סריג אחד, ⁦100 nm⁩ מסדק לסדק" }],
      [{ en: "Molecules of up to 2000 atoms", he: "מולקולות של עד 2000 אטומים" }, "> 25,000 u", { en: "down to 0.053 pm", he: "עד ⁦0.053 pm⁩" }, "2019", { en: "three gratings, 2 m in all", he: "שלושה סריגים, ⁦2 m⁩ בסך הכול" }],
      [{ en: "Sodium clusters of over 7000 atoms", he: "צבירי נתרן של יותר מ־7000 אטומים" }, "> 170,000 u", "0.010–0.022 pm", "2026", { en: "three gratings of ultraviolet laser light", he: "שלושה סריגים מאור לייזר על־סגול" }],
    ],
  },
  timeline: [
    {
      year: "1930",
      title: { en: "Atoms are diffracted", he: "אטומים עוברים עקיפה" },
      text: { en: "Immanuel Estermann and [[person:otto-stern|Otto Stern]] see helium atoms diffracted by the surface of a lithium fluoride crystal.", he: "עמנואל אסטרמן ו[[person:otto-stern|אוטו שטרן]] רואים עקיפה של אטומי הליום מפני השטח של גביש ליתיום פלואוריד." },
    },
    {
      year: "1952",
      title: { en: "An interferometer for electrons", he: "אינטרפרומטר לאלקטרונים" },
      text: { en: "Ladislaus Marton describes the first interferometer for electrons. The [[term:electron-biprism|biprism]] follows within a few years.", he: "לדיסלאוס מרטון מתאר את האינטרפרומטר הראשון לאלקטרונים. [[term:electron-biprism|הדו־מנסרה]] באה בתוך שנים אחדות." },
    },
    {
      year: "1974",
      title: { en: "Neutrons in silicon", he: "נייטרונים בצורן" },
      text: { en: "Helmut Rauch, Wolfgang Treimer and Ulrich Bonse see the first fringes from a neutron interferometer at a small reactor in Vienna.", he: "הלמוט ראוך, וולפגנג טריימר ואולריך בונזה רואים את הפסים הראשונים מאינטרפרומטר נייטרונים, בכור קטן בווינה." },
    },
    {
      year: "1975",
      title: { en: "Gravity in the phase", he: "כבידה במופע" },
      text: { en: "Colella, Overhauser and Werner see the Earth's gravity shift the fringes of neutrons.", he: "קוללה, אוברהאוזר וורנר רואים איך הכבידה של כדור הארץ מזיזה את הפסים של נייטרונים." },
    },
    {
      year: "1991",
      title: { en: "Atoms on two paths", he: "אטומים בשני מסלולים" },
      text: { en: "Several groups build atom interferometers in one year: with two slits, with three gratings, and with pulses of laser light.", he: "כמה קבוצות בונות אינטרפרומטרים אטומיים באותה שנה: עם שני סדקים, עם שלושה סריגים ועם הבזקים של אור לייזר." },
    },
    {
      year: "1999",
      title: { en: "C₆₀", he: "⁦C₆₀⁩" },
      text: { en: "The Vienna group publishes the diffraction of C₆₀ molecules by a grating.", he: "הקבוצה בווינה מפרסמת עקיפה של מולקולות ⁦C₆₀⁩ בסריג." },
    },
    {
      year: "2019",
      title: { en: "Two thousand atoms", he: "אלפיים אטומים" },
      text: { en: "Molecules heavier than 25,000 u interfere in an instrument 2 metres long.", he: "מולקולות כבדות מ־⁦25,000 u⁩ מתאבכות במכשיר באורך 2 מטרים." },
    },
    {
      year: "2026",
      title: { en: "Clusters of 7000 atoms", he: "צבירים של 7000 אטומים" },
      text: { en: "Sodium clusters heavier than 170,000 u interfere behind gratings made of ultraviolet light.", he: "צבירי נתרן כבדים מ־⁦170,000 u⁩ מתאבכים מאחורי סריגים שעשויים מאור על־סגול." },
    },
  ],
  questions: [
    {
      question: { en: "What is a matter-wave interferometer?", he: "מהו אינטרפרומטר של גלי חומר?" },
      answer: { en: "An instrument that sends the quantum wave of a particle along two or more paths and brings the paths together again. The particles counted at the end form fringes, whose position tells what happened on the way.", he: "מכשיר ששולח את הגל הקוונטי של חלקיק בשני מסלולים או יותר ומפגיש אותם שוב. החלקיקים שנספרים בסוף יוצרים פסים, והמיקום של הפסים מספר מה קרה בדרך." },
    },
    {
      question: { en: "What is the largest object that has shown interference?", he: "מהו העצם הגדול ביותר שהראה התאבכות?" },
      answer: { en: "By mass, as far as we could find in December 2026: clusters of more than 7000 sodium atoms, above 170,000 atomic mass units, reported in January 2026. They are about 8 nanometres across.", he: "לפי מסה, ככל שמצאנו בדצמבר 2026: צבירים של יותר מ־7000 אטומי נתרן, מעל 170,000 יחידות מסה אטומית, שעליהם דווח בינואר 2026. רוחבם כ־8 ננומטרים." },
    },
    {
      question: { en: "Why are atoms used and not light?", he: "מדוע משתמשים באטומים ולא באור?" },
      answer: { en: "Atoms have mass, so gravity and rotation act on them strongly, and their wavelength is much shorter. Light is still better where long paths and bright beams count.", he: "לאטומים יש מסה, ולכן כבידה וסיבוב משפיעים עליהם בחוזקה, ואורך הגל שלהם קצר בהרבה. האור עדיין עדיף כשחשובים מסלולים ארוכים ואלומות חזקות." },
    },
    {
      question: { en: "Do the particles interfere with each other?", he: "האם החלקיקים מתאבכים זה עם זה?" },
      answer: { en: "No. Each one interferes with itself, along its own two paths. The beams are so thin that the particles hardly ever meet.", he: "לא. כל אחד מתאבך עם עצמו, לאורך שני המסלולים שלו. האלומות דלילות כל כך, שהחלקיקים כמעט אף פעם אינם נפגשים." },
    },
    {
      question: { en: "Could a virus or a grain of sand interfere?", he: "האם וירוס או גרגיר חול יכולים להתאבך?" },
      answer: { en: "Nothing in quantum theory forbids it. The sodium clusters of 2026 already have a mass like that of a large protein. A grain of sand is trillions of times heavier still and is out of reach for any method known today.", he: "שום דבר בתורת הקוונטים אינו אוסר זאת. לצבירי הנתרן של 2026 כבר יש מסה כמו של חלבון גדול. גרגיר חול כבד מהם פי טריליונים, ואינו בהישג ידה של שום שיטה המוכרת היום." },
    },
  ],
  related: [
    "matter-wave",
    "electron-biprism",
    "de-broglie-wavelength",
    "interferometer",
    "which-path-information",
    "fringe-visibility",
    "aharonov-bohm-effect",
    "probability-amplitude",
  ],
  links: [
    {
      url: "https://www.nature.com/articles/s41586-025-09917-9",
      label: { en: "Probing quantum mechanics with nanoparticle matter-wave interferometry (2026)", he: "בחינת מכניקת הקוונטים באינטרפרומטריית גלי חומר של ננו־חלקיקים (2026)" },
      publisher: "Nature",
    },
    {
      url: "https://arxiv.org/abs/2507.21211",
      label: { en: "The same work on sodium clusters, free to read", he: "אותה עבודה על צבירי נתרן, בגישה חופשית" },
      publisher: "arXiv",
    },
    {
      url: "https://www.nature.com/articles/s41567-019-0663-9",
      label: { en: "Y. Y. Fein et al., Quantum superposition of molecules beyond 25 kDa (2019)", he: "י׳ י׳ פיין ועמיתיו, סופרפוזיציה קוונטית של מולקולות מעבר ל־⁦25 kDa⁩ (2019)" },
      publisher: "Nature Physics",
    },
    {
      url: "https://arxiv.org/abs/0712.3703",
      label: { en: "A. D. Cronin, J. Schmiedmayer and D. E. Pritchard, Atom interferometers", he: "א׳ ד׳ קרונין, י׳ שמידמאייר וד׳ א׳ פריצ׳רד, אינטרפרומטרים אטומיים" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1407.2526",
      label: { en: "Neutron interferometry with silicon crystals: a review", he: "אינטרפרומטריית נייטרונים בגבישי צורן: סקירה" },
      publisher: "arXiv",
    },
    {
      url: "https://doi.org/10.1103/PhysRevLett.66.2693",
      label: { en: "D. W. Keith et al., An interferometer for atoms (1991)", he: "ד׳ ו׳ קית׳ ועמיתיו, אינטרפרומטר לאטומים (1991)" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://doi.org/10.1038/23655",
      label: { en: "A. Peters, K. Y. Chung and S. Chu, Measurement of gravitational acceleration by dropping atoms (1999)", he: "א׳ פטרס, ק׳ י׳ צ׳ונג וס׳ צ׳ו, מדידת תאוצת הכובד באטומים נופלים (1999)" },
      publisher: "Nature",
    },
  ],
};
