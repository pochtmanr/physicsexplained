import type { TermArticle } from "./types";

export const braggsLaw: TermArticle = {
  seo: {
    title: { en: "Bragg's Law: nλ = 2d sin θ Explained, With Angles", he: "חוק בראג: ⁦nλ = 2d sin θ⁩, הסבר וזוויות" },
    description: { en: "Bragg's law tells at which angles a crystal reflects X-rays, electrons or neutrons. The formula, a worked example, a table of angles and common mistakes.", he: "חוק בראג אומר באילו זוויות גביש מחזיר קרני רנטגן, אלקטרונים או נייטרונים. הנוסחה, דוגמה פתורה, טבלת זוויות וטעויות נפוצות." },
  },
  definition: [
    {
      en: "Bragg's law says at which angles a crystal reflects a wave strongly: $n\\lambda = 2d\\sin\\theta$. Here $\\lambda$ is the [[term:wavelength|wavelength]], $d$ the distance between neighbouring planes of atoms, $\\theta$ the angle between the ray and the planes, and $n$ a whole number: 1, 2, 3 and so on.",
      he: "חוק בראג אומר באילו זוויות גביש מחזיר גל בעוצמה: $n\\lambda = 2d\\sin\\theta$. כאן $\\lambda$ הוא [[term:wavelength|אורך הגל]], $d$ המרחק בין מישורים שכנים של אטומים, $\\theta$ הזווית בין הקרן למישורים, ו־$n$ מספר שלם: 1, 2, 3 וכן הלאה.",
    },
    {
      en: "The reason is simple. Each plane of atoms reflects a small part of the wave. The part reflected one plane deeper has farther to go, by $2d\\sin\\theta$. If that detour is a whole number of wavelengths, the reflections from all the planes leave in step and add up. At other angles they cancel.",
      he: "הסיבה פשוטה. כל מישור של אטומים מחזיר חלק קטן מהגל. לחלק שמוחזר ממישור אחד עמוק יותר יש דרך ארוכה יותר, ב־$2d\\sin\\theta$. אם הדרך הנוספת היא מספר שלם של אורכי גל, ההחזרות מכל המישורים יוצאות באותו מופע ומחזקות זו את זו. בזוויות אחרות הן מתבטלות.",
    },
    {
      en: "Measure the angle and you know the spacing, or the other way round. X-ray crystallography began with this rule. It holds for electrons and neutrons too, with their [[term:de-broglie-wavelength|de Broglie wavelength]] in the place of $\\lambda$.",
      he: "מדדו את הזווית ותדעו את המרווח, או להפך. מהכלל הזה התחילה הקריסטלוגרפיה בקרני רנטגן. הוא נכון גם לאלקטרונים ולנייטרונים, כש[[term:de-broglie-wavelength|אורך גל דה ברויי]] שלהם בא במקום $\\lambda$.",
    },
    {
      scene: "BraggPlanesScene",
      caption: {
        en: "Reflections from two planes, in step or out of step. Change the angle and compare the two waves that leave the crystal. The graph shows what a stack of planes reflects at every angle, with the orders n marked above it.",
        he: "החזרות משני מישורים, באותו מופע או לא. שנו את הזווית והשוו בין שני הגלים שיוצאים מהגביש. הגרף מראה מה מחזירה ערימה של מישורים בכל זווית, והסדרים ⁦n⁩ מסומנים מעליו.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Where the formula comes from", he: "מאין באה הנוסחה" },
      blocks: [
        {
          en: "Draw two parallel rays that meet two neighbouring planes at the glancing angle $\\theta$. From the point where the upper ray is reflected, drop a perpendicular on the lower ray, before and after its reflection. Up to the first perpendicular both rays have travelled equally far, and from the second one on they do so again. Between them the lower ray has an extra piece of length $d\\sin\\theta$ on the way in and another on the way out. Together that is $2d\\sin\\theta$.",
          he: "ציירו שתי קרניים מקבילות שפוגשות שני מישורים שכנים בזווית ההחליקה $\\theta$. מהנקודה שבה מוחזרת הקרן העליונה הורידו אנך אל הקרן התחתונה, לפני ההחזרה שלה ואחריה. עד האנך הראשון שתי הקרניים עברו אותה דרך, וגם מהאנך השני והלאה הן עוברות אותה דרך. ביניהם יש לקרן התחתונה קטע נוסף באורך $d\\sin\\theta$ בדרך פנימה, ועוד קטע כזה בדרך החוצה. יחד זה $2d\\sin\\theta$.",
        },
        {
          en: "[[term:constructive-interference|Constructive interference]] needs this extra path to be $\\lambda$, $2\\lambda$, $3\\lambda$ and so on. The number $n$ is the *order* of the reflection. Since a sine is never larger than 1, no reflection is possible if $\\lambda$ is longer than $2d$. This is why visible light, a thousand times too long, is not diffracted by the atoms of a crystal, and X-rays are.",
          he: "[[term:constructive-interference|התאבכות בונה]] דורשת שהדרך הנוספת תהיה $\\lambda$, $2\\lambda$, $3\\lambda$ וכן הלאה. המספר $n$ הוא *הסדר* של ההחזרה. סינוס לעולם אינו גדול מ־1, ולכן אין שום החזרה אם $\\lambda$ ארוך מ־$2d$. זו הסיבה שאור נראה, הארוך מדי פי אלף, אינו עובר עקיפה באטומים של גביש, וקרני רנטגן כן.",
        },
        {
          en: "Two planes alone would give broad, soft maxima. A real crystal has many thousands. At a slightly wrong angle the second plane is only a little out of step, but the hundredth is out by ninety-nine times as much, and the sum is almost nothing. The reflections are therefore very sharp.",
          he: "שני מישורים לבדם היו נותנים שיאים רחבים ורכים. בגביש אמיתי יש אלפים רבים. בזווית שגויה במקצת, המישור השני סוטה מהמופע רק מעט, אבל המאה סוטה פי תשעים ותשעה, והסכום הוא כמעט אפס. לכן ההחזרות חדות מאוד.",
        },
        { heading: { en: "Are there really mirrors in a crystal?", he: "האם באמת יש מראות בתוך גביש?" } },
        {
          en: "No. The atoms scatter the wave in all directions, and the planes are a way of sorting them. Adding the waves from every atom, as Max von Laue did in 1912, gives the same directions. Bragg's picture is easier to use, and it gives nothing up: each of Laue's directions is a reflection from some family of planes.",
          he: "לא. האטומים מפזרים את הגל לכל הכיוונים, והמישורים הם דרך למיין אותם. אם מחברים את הגלים מכל אטום ואטום, כפי שעשה מקס פון לאואה ב־1912, מקבלים אותם כיוונים. התמונה של בראג נוחה יותר, ואינה מוותרת על דבר: כל אחד מהכיוונים של לאואה הוא החזרה ממשפחה כלשהי של מישורים.",
        },
      ],
    },
    {
      title: { en: "A worked example", he: "דוגמה פתורה" },
      blocks: [
        {
          en: "X-rays from a copper tube have a wavelength of 0.154 nm. In table salt the planes parallel to the faces of the cube are 0.282 nm apart. For the first order, $\\sin\\theta = 0.154 / (2 \\times 0.282) = 0.273$, so $\\theta = 15.8^\\circ$. The beam leaves the crystal turned by twice that, 31.7° from its first direction.",
          he: "לקרני רנטגן משפופרת נחושת יש אורך גל של ⁦0.154 nm⁩. במלח בישול, המישורים המקבילים לפאות הקובייה נמצאים במרחק ⁦0.282 nm⁩ זה מזה. בסדר הראשון $\\sin\\theta = 0.154 / (2 \\times 0.282) = 0.273$, ולכן $\\theta = 15.8^\\circ$. האלומה יוצאת מהגביש כשהיא מוסטת בזווית כפולה, ⁦31.7°⁩ מכיוונה המקורי.",
        },
        {
          en: "The second order comes at $\\sin\\theta = 0.546$, or 33.1°, and the third at 55.0°. A fourth would need a sine of 1.09, so there is none.",
          he: "הסדר השני מופיע ב־$\\sin\\theta = 0.546$, כלומר ב־⁦33.1°⁩, והשלישי ב־⁦55.0°⁩. לסדר רביעי היה נדרש סינוס של ⁦1.09⁩, ולכן הוא אינו קיים.",
        },
        { heading: { en: "Two traps", he: "שתי מלכודות" } },
        {
          en: "**Which angle?** In optics angles are measured from the perpendicular to a mirror. In Bragg's law $\\theta$ is measured from the planes themselves. Instruments usually report $2\\theta$, the angle between the incoming and the reflected beam, so halve it before you use the formula.",
          he: "**איזו זווית?** באופטיקה מודדים זוויות מהאנך למראה. בחוק בראג $\\theta$ נמדדת מהמישורים עצמם. מכשירי מדידה מציגים בדרך כלל את $2\\theta$, הזווית בין המשך האלומה הנכנסת לאלומה המוחזרת, ולכן חלקו אותה בשתיים לפני שאתם מציבים בנוסחה.",
        },
        {
          en: "**Which spacing?** $d$ is the distance between planes, not between atoms and not the edge of the cell. A crystal has many families of planes, each with its own $d$. In the figure below, change the family and the arrow marked d changes with it.",
          he: "**איזה מרווח?** $d$ הוא המרחק בין מישורים, לא בין אטומים ולא הצלע של התא. בגביש יש משפחות רבות של מישורים, ולכל אחת $d$ משלה. באיור הבא, החליפו משפחה, והחץ המסומן ⁦d⁩ ישתנה איתה.",
        },
        {
          scene: "CrystalLatticeScene",
          caption: {
            en: "The d in Bragg's law depends on which planes you choose. Two neighbouring planes of a family are shaded, and the arrow between them is d. Compare (100), (110) and (111) in the same crystal.",
            he: "ה־⁦d⁩ שבחוק בראג תלוי במישורים שבוחרים. שני מישורים שכנים של משפחה אחת מוצללים, והחץ ביניהם הוא ⁦d⁩. השוו בין ⁦(100)⁩, ⁦(110)⁩ ו־⁦(111)⁩ באותו גביש.",
          },
        },
        {
          en: "Atoms between the planes matter as well. In a face-centred metal the front and back faces of the cell have another plane of atoms exactly halfway between them. At the angle where the faces themselves are one wavelength out, the halfway plane is half a wavelength out and cancels them. The (100) reflection is missing, and the first one seen is the second order, written (200). Such gaps tell crystallographers which [[term:crystal-lattice|lattice]] they are looking at.",
          he: "גם האטומים שבין המישורים חשובים. במתכת בעלת סריג ממורכז פאה, בדיוק באמצע הדרך בין שתי פאות נגדיות של התא יש מישור נוסף של אטומים. בזווית שבה הפאות עצמן נבדלות באורך גל אחד, המישור האמצעי נבדל בחצי אורך גל ומבטל אותן. ההחזרה ⁦(100)⁩ חסרה, והראשונה שרואים היא הסדר השני, שנכתב ⁦(200)⁩. חוסרים כאלה מגלים לקריסטלוגרפים איזה [[term:crystal-lattice|סריג]] מונח לפניהם.",
        },
      ],
    },
    {
      title: { en: "How it is used", he: "איך משתמשים בו" },
      blocks: [
        {
          en: "**A powder.** Grind the sample, and some of the grains will lie at the right angle for each family of planes. A detector that swings round it finds one peak for each $d$. The list of peaks identifies the substance, much as a fingerprint does.",
          he: "**אבקה.** טחנו את הדגימה, וכמה מהגרגירים יהיו בזווית הנכונה לכל משפחה של מישורים. גלאי שנע סביבה מוצא שיא אחד לכל $d$. רשימת השיאים מזהה את החומר, בדומה לטביעת אצבע.",
        },
        {
          en: "**A single crystal.** Turning one good crystal in the beam brings one reflection after another to life. Their directions give the size and shape of the cell, and their strengths give the arrangement of the atoms inside it.",
          he: "**גביש יחיד.** כשמסובבים גביש טוב אחד באלומה, ההחזרות נדלקות זו אחר זו. הכיוונים שלהן נותנים את הגודל והצורה של התא, והעוצמות שלהן את סידור האטומים בתוכו.",
        },
        {
          en: "**A filter for wavelengths.** Turned round, the law makes a crystal into a colour filter for X-rays and neutrons. Set the angle, and only one wavelength (with its half, third and so on) is reflected.",
          he: "**מסנן לאורכי גל.** כשקוראים את החוק בכיוון ההפוך, גביש נעשה מסנן צבע לקרני רנטגן ולנייטרונים. קובעים את הזווית, ורק אורך גל אחד (עם החצי שלו, השליש וכן הלאה) מוחזר.",
        },
        {
          en: "**Electrons.** Fast electrons sent through a thin metal foil make rings whose size follows from Bragg's law and $\\lambda = h/p$. The [[/quantum/electron-diffraction|topic page on electron diffraction]] shows how such rings confirmed that electrons are waves, and you can make them in the [[/play/matter-wave-lab|Matter Wave Lab]]. For slow electrons there is a catch: they speed up on entering the metal, so the wavelength inside is the one that counts.",
          he: "**אלקטרונים.** אלקטרונים מהירים שנשלחים דרך רדיד מתכת דק יוצרים טבעות, שגודלן נובע מחוק בראג ומ־$\\lambda = h/p$. [[/quantum/electron-diffraction|הפרק על עקיפת אלקטרונים]] מראה איך טבעות כאלה אישרו שאלקטרונים הם גלים, וב[[/play/matter-wave-lab|מעבדת גלי החומר]] תוכלו ליצור אותן בעצמכם. באלקטרונים איטיים יש מלכוד: הם מאיצים כשהם נכנסים למתכת, ולכן אורך הגל הקובע הוא זה שבפנים.",
        },
      ],
    },
    {
      title: { en: "How a student of 22 found it", he: "איך מצא אותו סטודנט בן 22" },
      blocks: [
        {
          en: "In the spring of 1912 Walter Friedrich and Paul Knipping, following an idea of Laue's in Munich, sent X-rays through a crystal and photographed a pattern of spots. Laue explained the directions, but he had to assume that the beam held only a few particular wavelengths to account for the spots that were missing.",
          he: "באביב 1912 שלחו ולטר פרידריך ופאול קניפינג במינכן, בעקבות רעיון של לאואה, קרני רנטגן דרך גביש וצילמו תבנית של כתמים. לאואה הסביר את הכיוונים, אבל כדי להסביר מדוע חלק מהכתמים חסרים נאלץ להניח שיש באלומה רק אורכי גל מסוימים ומעטים.",
        },
        {
          en: "[[person:william-lawrence-bragg|Lawrence Bragg]], a research student in Cambridge, saw it the other way. The beam holds all wavelengths, he argued, and each family of planes picks out the one that fits. The gaps come from the crystal: zinc sulphide has a face-centred lattice and not the simple one that Laue had assumed. J. J. Thomson presented his paper to the Cambridge Philosophical Society on 11 November 1912. In it the law reads $n\\lambda = 2d\\cos\\theta$, with the angle measured from the perpendicular. The sine came in a joint paper with his father the next spring.",
          he: "[[person:william-lawrence-bragg|לורנס בראג]], סטודנט מחקר בקיימברידג׳, ראה את הדברים הפוך. באלומה יש כל אורכי הגל, טען, וכל משפחה של מישורים בוררת את זה שמתאים לה. החוסרים באים מהגביש: לאבץ גופרי יש סריג ממורכז פאה, ולא הסריג הפשוט שהניח לאואה. ג׳ ג׳ תומסון הציג את המאמר שלו בפני החברה הפילוסופית של קיימברידג׳ ב־11 בנובמבר 1912. החוק נכתב בו $n\\lambda = 2d\\cos\\theta$, כשהזווית נמדדת מהאנך. הסינוס הופיע במאמר משותף עם אביו באביב שלאחר מכן.",
        },
        {
          en: "[[person:william-henry-bragg|William Henry Bragg]] built the instrument that made the law useful, the X-ray spectrometer. With it father and son worked out rock salt, diamond and other crystals within a year or so. They shared the Nobel Prize for 1915.",
          he: "[[person:william-henry-bragg|ויליאם הנרי בראג]] בנה את המכשיר שעשה את החוק לשימושי, ספקטרומטר קרני הרנטגן. בעזרתו פענחו האב והבן את מלח הבישול, את היהלום וגבישים אחרים בתוך כשנה. הם חלקו את פרס נובל לשנת 1915.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "n\\lambda = 2d\\sin\\theta, \\qquad n = 1, 2, 3, \\dots",
      text: { en: "Bragg's law. θ is measured from the planes, d is the distance between neighbouring planes, λ the wavelength inside the crystal.", he: "חוק בראג. ⁦θ⁩ נמדדת מהמישורים, ⁦d⁩ הוא המרחק בין מישורים שכנים, ⁦λ⁩ אורך הגל בתוך הגביש." },
      topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    },
    {
      tex: "d = \\frac{n\\lambda}{2\\sin\\theta}",
      text: { en: "The same law solved for the spacing, which is how it is used on an unknown crystal.", he: "אותו חוק, כשהמרווח מבודד. כך משתמשים בו בגביש לא מוכר." },
    },
    {
      tex: "d_{hkl} = \\frac{a}{\\sqrt{h^2 + k^2 + l^2}}",
      text: { en: "Spacing of the planes (hkl) in a cubic crystal whose cell has the edge a. Together with Bragg's law it turns a list of angles into a.", he: "המרווח בין המישורים ⁦(hkl)⁩ בגביש קובי שצלע התא שלו ⁦a⁩. יחד עם חוק בראג, הנוסחה הופכת רשימה של זוויות ל־⁦a⁩." },
    },
    {
      tex: "\\lambda \\le 2d",
      text: { en: "The condition for any reflection at all. A longer wave cannot fit even one wavelength into the detour.", he: "התנאי לכך שתהיה החזרה כלשהי. לגל ארוך יותר אין מקום אפילו לאורך גל אחד בדרך הנוספת." },
    },
  ],
  table: {
    title: { en: "First Bragg angles for copper X-rays", he: "זוויות בראג הראשונות לקרני רנטגן של נחושת" },
    intro: { en: "Computed from the cell edges at room temperature for λ = 0.15406 nm, the strongest line of a copper tube (Kα₁). Each row is the first reflection of the planes named; the last column is the highest order that this spacing allows.", he: "חושב מצלעות התא בטמפרטורת החדר, עבור ⁦λ = 0.15406 nm⁩, הקו החזק ביותר של שפופרת נחושת (⁦Kα₁⁩). כל שורה היא ההחזרה הראשונה מהמישורים הרשומים; בעמודה האחרונה מופיע הסדר הגבוה ביותר שהמרווח הזה מתיר." },
    header: [
      { en: "Crystal", he: "גביש" },
      { en: "Planes", he: "מישורים" },
      { en: "Spacing d", he: "מרווח ⁦d⁩" },
      { en: "Angle θ", he: "זווית ⁦θ⁩" },
      { en: "Beam turned by 2θ", he: "הסטת האלומה ⁦2θ⁩" },
      { en: "Highest n", he: "⁦n⁩ מרבי" },
    ],
    rows: [
      [{ en: "Silicon", he: "צורן" }, "(111)", "0.3136 nm", "14.2°", "28.4°", "4"],
      [{ en: "Rock salt", he: "מלח בישול" }, "(200)", "0.2820 nm", "15.8°", "31.7°", "3"],
      [{ en: "Gold", he: "זהב" }, "(111)", "0.2354 nm", "19.1°", "38.2°", "3"],
      [{ en: "Diamond", he: "יהלום" }, "(111)", "0.2059 nm", "22.0°", "43.9°", "2"],
      [{ en: "Nickel", he: "ניקל" }, "(111)", "0.2032 nm", "22.3°", "44.5°", "2"],
      [{ en: "Iron", he: "ברזל" }, "(110)", "0.2027 nm", "22.3°", "44.7°", "2"],
    ],
  },
  timeline: [
    {
      year: "1912",
      title: { en: "X-rays through a crystal", he: "קרני רנטגן דרך גביש" },
      text: { en: "In Munich Friedrich and Knipping photograph spots made by X-rays that have passed through copper sulphate, testing Laue's idea that a crystal is a grating for them.", he: "במינכן מצלמים פרידריך וקניפינג כתמים שיצרו קרני רנטגן אחרי שעברו בנחושת גופרתית. כך הם בודקים את הרעיון של לאואה, שגביש הוא סריג עקיפה עבורן." },
    },
    {
      year: "1912",
      title: { en: "Bragg's law", he: "חוק בראג" },
      text: { en: "On 11 November [[person:william-lawrence-bragg|Lawrence Bragg]]'s paper is read in Cambridge. It treats the spots as reflections from planes of atoms.", he: "ב־11 בנובמבר מוצג בקיימברידג׳ המאמר של [[person:william-lawrence-bragg|לורנס בראג]]. הוא מתאר את הכתמים כהחזרות ממישורים של אטומים." },
    },
    {
      year: "1913",
      title: { en: "The X-ray spectrometer", he: "ספקטרומטר קרני הרנטגן" },
      text: { en: "[[person:william-henry-bragg|William Henry Bragg]] measures reflections with an ionisation chamber. Sharp lines of single wavelengths appear, and the structures of rock salt and potassium chloride are settled.", he: "[[person:william-henry-bragg|ויליאם הנרי בראג]] מודד החזרות בתא יינון. מופיעים קווים חדים של אורכי גל יחידים, והמבנים של מלח בישול ושל אשלגן כלורי נקבעים." },
    },
    {
      year: "1915",
      title: { en: "A shared Nobel Prize", he: "פרס נובל משותף" },
      text: { en: "Father and son receive the physics prize for the analysis of crystal structure by X-rays, a year after Laue.", he: "האב והבן מקבלים את פרס נובל לפיזיקה על חקר מבנה הגבישים בקרני רנטגן, שנה אחרי לאואה." },
    },
    {
      year: "1927",
      title: { en: "Electrons obey it", he: "גם אלקטרונים מצייתים" },
      text: { en: "[[person:clinton-davisson|Davisson]] and [[person:lester-germer|Germer]] in New York and [[person:george-paget-thomson|G. P. Thomson]] in Aberdeen find that crystals diffract electrons as if they had the wavelength h/p.", he: "[[person:clinton-davisson|דייוויסון]] ו[[person:lester-germer|גרמר]] בניו יורק ו[[person:george-paget-thomson|ג׳ורג׳ פאג׳ט תומסון]] באברדין מוצאים שאלקטרונים עוברים עקיפה בגבישים כאילו אורך הגל שלהם הוא ⁦h/p⁩." },
    },
    {
      year: "1936",
      title: { en: "Neutrons too", he: "וגם נייטרונים" },
      text: { en: "Two groups, von Halban and Preiswerk and Mitchell and Powers, observe the diffraction of neutrons.", he: "שתי קבוצות, פון הלבן ופרייסוורק, ומיטשל ופאוארס, צופות בעקיפה של נייטרונים." },
    },
  ],
  questions: [
    {
      question: { en: "What is Bragg's law in simple words?", he: "מהו חוק בראג במילים פשוטות?" },
      answer: { en: "A crystal reflects a wave strongly only at angles where the waves from its layers of atoms leave in step. The detour to the next layer must be a whole number of wavelengths.", he: "גביש מחזיר גל בעוצמה רק בזוויות שבהן הגלים משכבות האטומים שלו יוצאים באותו מופע. הדרך הנוספת אל השכבה הבאה חייבת להיות מספר שלם של אורכי גל." },
    },
    {
      question: { en: "What does n mean in Bragg's law?", he: "מה פירוש ⁦n⁩ בחוק בראג?" },
      answer: { en: "It is the order: the number of whole wavelengths in the extra path. Higher orders come at larger angles, up to the largest n for which nλ is not more than 2d.", he: "זהו הסדר: מספר אורכי הגל השלמים בדרך הנוספת. סדרים גבוהים יותר מופיעים בזוויות גדולות יותר, עד ה־⁦n⁩ הגדול ביותר שעבורו ⁦nλ⁩ אינו גדול מ־⁦2d⁩." },
    },
    {
      question: { en: "Why is there a 2 in Bragg's law?", he: "מדוע יש 2 בחוק בראג?" },
      answer: { en: "The deeper ray travels the extra distance d sin θ twice, once on the way down to the next plane and once on the way back up.", he: "הקרן העמוקה עוברת את המרחק הנוסף ⁦d sin θ⁩ פעמיים: פעם בדרך למטה אל המישור הבא, ופעם בדרך חזרה למעלה." },
    },
    {
      question: { en: "Is the angle in Bragg's law θ or 2θ?", he: "האם הזווית בחוק בראג היא ⁦θ⁩ או ⁦2θ⁩?" },
      answer: { en: "The formula uses θ, the angle between the beam and the planes. The beam is turned by 2θ, and that is the number a diffractometer shows.", he: "בנוסחה מציבים את ⁦θ⁩, הזווית בין האלומה למישורים. האלומה עצמה מוסטת ב־⁦2θ⁩, וזה המספר שמציג דיפרקטומטר." },
    },
    {
      question: { en: "Why can visible light not be used?", he: "מדוע אי אפשר להשתמש באור נראה?" },
      answer: { en: "Its wavelength is 400 to 700 nm, and the planes of atoms are a few tenths of a nanometre apart. No reflection is possible once λ is longer than 2d. Spheres a few hundred nanometres across, stacked in order, do reflect visible light in this way; precious opal is an example.", he: "אורך הגל שלו הוא ⁦400⁩ עד ⁦700 nm⁩, ומישורי האטומים נמצאים במרחק של כמה עשיריות הננומטר זה מזה. כש־⁦λ⁩ ארוך מ־⁦2d⁩, שום החזרה אינה אפשרית. כדוריות שקוטרן כמה מאות ננומטרים, הערומות בסדר קבוע, כן מחזירות אור נראה בדרך הזאת; אופל אצילי הוא דוגמה לכך." },
    },
  ],
  related: [
    "crystal-lattice",
    "electron-diffraction",
    "davisson-germer-experiment",
    "de-broglie-wavelength",
    "constructive-interference",
    "wavelength",
    "diffraction-em",
  ],
  links: [
    {
      url: "https://www.nobelprize.org/uploads/2018/06/wl-bragg-lecture.pdf",
      label: { en: "W. L. Bragg's Nobel lecture, The diffraction of X-rays by crystals (1922)", he: "ו׳ ל׳ בראג, עקיפה של קרני רנטגן בגבישים, הרצאת הנובל (1922)" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://xtal.iqf.csic.es/Cristalografia/archivos_10/Bragg-firstpaper-mini.pdf",
      label: { en: "Bragg's first paper, with notes by M. Glazer and J. Jenkin", he: "המאמר הראשון של בראג, עם הערות של מ׳ גלייזר וג׳ ג׳נקין" },
      publisher: "CSIC",
    },
    {
      url: "https://library.leeds.ac.uk/special-collections/research-spotlight/2060",
      label: { en: "The Braggs in Leeds: the law in its first form", he: "האב והבן בראג בלידס: החוק בצורתו הראשונה" },
      publisher: "University of Leeds",
    },
    {
      url: "https://en.wikipedia.org/wiki/Powder_diffraction",
      label: { en: "Powder diffraction, with the wavelengths of common X-ray tubes", he: "עקיפה באבקה, עם אורכי הגל של שפופרות רנטגן נפוצות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?asil",
      label: { en: "CODATA value of the lattice parameter of silicon", he: "ערך CODATA של קבוע הסריג של צורן" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Opal",
      label: { en: "Opal: visible light diffracted by ordered spheres", he: "אופל: עקיפה של אור נראה בכדוריות מסודרות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Neutron_diffraction",
      label: { en: "Neutron diffraction", he: "עקיפת נייטרונים" },
      publisher: "Wikipedia",
    },
  ],
};
