import type { TermArticle } from "./types";

export const electronMicroscope: TermArticle = {
  seo: {
    title: { en: "Electron Microscope: How It Works, Types and Resolution", he: "מיקרוסקופ אלקטרונים: איך הוא פועל, סוגים וכושר הפרדה" },
    description: {
      en: "An electron microscope makes images with electrons in place of light. How its magnetic lenses work, TEM and SEM compared, and what limits its resolution.",
      he: "מיקרוסקופ אלקטרונים יוצר תמונות באלקטרונים במקום באור. איך פועלות העדשות המגנטיות שלו, במה נבדלים TEM ו־SEM, ומה מגביל את כושר ההפרדה.",
    },
  },
  definition: [
    {
      en: "An electron microscope is a microscope that forms its image with a beam of electrons in place of light. Coils that act as magnetic lenses focus the beam. Because fast electrons have a far shorter wavelength than light, it can show detail about a thousand times finer than an ordinary light microscope, down to single rows of atoms.",
      he: "מיקרוסקופ אלקטרונים הוא מיקרוסקופ שיוצר את התמונה באלומת אלקטרונים במקום באור. סלילים שפועלים כעדשות מגנטיות ממקדים את האלומה. לאלקטרונים מהירים יש אורך גל קצר בהרבה מזה של האור, ולכן הוא יכול להראות פרטים עדינים פי אלף בערך מאלה של מיקרוסקופ אור רגיל, עד שורות בודדות של אטומים.",
    },
    {
      en: "The electrons are accelerated through a high voltage, typically tens to hundreds of kilovolts, in a vacuum. At 200 kV their [[term:de-broglie-wavelength|de Broglie wavelength]] is 2.51 pm, about a fortieth of the width of an atom. The best images do not reach that value. What limits them is mostly the lenses.",
      he: "האלקטרונים מואצים בריק במתח גבוה, בדרך כלל עשרות עד מאות קילו־וולט. ב־⁦200 kV⁩ [[term:de-broglie-wavelength|אורך גל דה ברויי]] שלהם הוא ⁦2.51 pm⁩, כאחד חלקי ארבעים מרוחב של אטום. התמונות הטובות ביותר אינן מגיעות לערך הזה. מה שמגביל אותן הוא בעיקר העדשות.",
    },
    {
      scene: "MicroscopeResolutionScene",
      caption: {
        en: "The smallest visible detail against the voltage of the microscope. The electron's wavelength lies lowest. What a real magnetic lens shows lies about a hundred times higher, near the distance between atoms, and the light microscope far above both. Change the voltage and the quality of the lens. The squares are real microscopes.",
        he: "הפרט הקטן ביותר שנראה, כתלות במתח של המיקרוסקופ. אורך הגל של האלקטרון נמצא הכי נמוך. מה שעדשה מגנטית אמיתית מראה נמצא גבוה ממנו פי מאה בערך, ליד המרחק בין אטומים, ומיקרוסקופ האור נמצא הרבה מעל שניהם. שנו את המתח ואת איכות העדשה. הריבועים הם מיקרוסקופים אמיתיים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How it works", he: "איך הוא פועל" },
      blocks: [
        {
          en: "A hot filament or a very sharp tip at one end gives off electrons, and a voltage accelerates them. The column is pumped empty, because air would scatter the beam. Glass lenses are no use: electrons would not get through them. A coil with a current in it does the job. Its magnetic field turns the electrons as they pass, and those that stray far from the axis are turned back towards it.",
          he: "חוט לוהט או חוד דק מאוד בקצה אחד פולט אלקטרונים, ומתח מאיץ אותם. האוויר נשאב מהעמודה, כי אוויר היה מפזר את האלומה. עדשות זכוכית אינן מועילות: האלקטרונים לא היו עוברים דרכן. סליל שזורם בו זרם עושה את העבודה. השדה המגנטי שלו מסיט את האלקטרונים בדרכם, ואלה שמתרחקים מהציר מוחזרים אליו.",
        },
        {
          en: "In a transmission microscope the beam goes through a very thin slice of the sample. A strong lens close behind it makes a first enlarged image, further lenses enlarge that again, and the last image falls on a fluorescent screen or a camera. Turn up the current in a coil and the lens becomes stronger, so magnification is changed with a knob, with nothing to move.",
          he: "במיקרוסקופ חודר האלומה עוברת דרך פרוסה דקה מאוד של הדגימה. עדשה חזקה קרוב מאחוריה יוצרת תמונה מוגדלת ראשונה, עדשות נוספות מגדילות אותה שוב, והתמונה האחרונה נופלת על מסך פלואורסצנטי או על מצלמה. הגבירו את הזרם בסליל והעדשה מתחזקת, ולכן משנים את ההגדלה בסיבוב כפתור, בלי להזיז דבר.",
        },
        {
          en: "The contrast is not made by absorption, as in a light microscope. [[person:louis-de-broglie|De Broglie's]] waves are scattered and shifted by the electric fields inside the atoms, and the lens turns these shifts into light and dark. Ernst Ruska noticed in 1933 that even very thin samples gave a clear image in this way, and that the beam heated them much less.",
          he: "הניגודיות אינה נוצרת מבליעה, כמו במיקרוסקופ אור. הגלים של [[person:louis-de-broglie|דה ברויי]] מתפזרים ומוסחים בשדות החשמליים שבתוך האטומים, והעדשה הופכת את ההסחות האלה לאור ולצל. ארנסט רוסקה הבחין ב־1933 שגם דגימות דקות מאוד נותנות כך תמונה ברורה, ושהאלומה מחממת אותן הרבה פחות.",
        },
      ],
    },
    {
      title: { en: "Why the wavelength is not the limit", he: "מדוע אורך הגל אינו הגבול" },
      blocks: [
        {
          en: "A light microscope cannot separate two points closer than about half a wavelength, some 200 nm. The same rule for 200 kV electrons would promise a picometre or so. But that rule supposes a lens that takes in a wide cone of rays and brings them to one point. A round magnetic lens does not do that. It bends the outer rays too strongly, an error called spherical aberration.",
          he: "מיקרוסקופ אור אינו יכול להפריד בין שתי נקודות שקרובות זו לזו יותר מכחצי אורך גל, כ־⁦200 nm⁩. אותו כלל לאלקטרונים של ⁦200 kV⁩ היה מבטיח פיקומטר אחד בערך. אבל הכלל הזה מניח עדשה שקולטת חרוט רחב של קרניים ומביאה אותן לנקודה אחת. עדשה מגנטית עגולה אינה עושה זאת. היא מכופפת את הקרניים החיצוניות חזק מדי, שגיאה שנקראת אברציה ספרית.",
        },
        {
          en: "The remedy is a narrow cone, about one hundredth of a radian, but a narrow cone makes diffraction worse. The best compromise is $d \\approx 0.64\\,(C_s\\lambda^3)^{1/4}$, where the length $C_s$ measures the error of the lens. For a 200 kV microscope with $C_s = 1.2$ mm it gives 0.24 nm, which is almost a hundred wavelengths.",
          he: "התרופה היא חרוט צר, כמאית הרדיאן, אבל חרוט צר מחמיר את העקיפה. הפשרה הטובה ביותר היא $d \\approx 0.64\\,(C_s\\lambda^3)^{1/4}$, כאשר האורך $C_s$ מודד את השגיאה של העדשה. למיקרוסקופ של ⁦200 kV⁩ עם $C_s = 1.2$ mm יוצא ⁦0.24 nm⁩, כמעט מאה אורכי גל.",
        },
        {
          en: "In 1998 a German group led by Maximilian Haider showed a microscope in which extra lenses that are not round cancel the error. In 2009 a corrected microscope in Berkeley separated columns of atoms 47 pm apart. In 2021 a group at Cornell recorded how the beam was scattered at each point of the sample and computed the image, with no lens to blur it. What blurred the atoms then was their own thermal motion.",
          he: "ב־1998 הציגה קבוצה גרמנית בראשות מקסימיליאן היידר מיקרוסקופ שבו עדשות נוספות, שאינן עגולות, מבטלות את השגיאה. ב־2009 הפריד מיקרוסקופ מתוקן בברקלי בין עמודות אטומים במרחק ⁦47 pm⁩ זו מזו. ב־2021 רשמה קבוצה בקורנל איך האלומה מתפזרת בכל נקודה של הדגימה וחישבה את התמונה, בלי עדשה שתטשטש אותה. מה שטשטש אז את האטומים היה התנועה התרמית שלהם עצמם.",
        },
      ],
    },
    {
      title: { en: "TEM, SEM and STEM", he: "⁦TEM⁩, ⁦SEM⁩ ו־⁦STEM⁩" },
      blocks: [
        {
          en: "**Transmission (TEM).** A wide beam passes through a thin sample and lenses form the image all at once. It gives the finest detail and shows the inside of the slice.",
          he: "**חודר (TEM).** אלומה רחבה עוברת דרך דגימה דקה, ועדשות יוצרות את התמונה כולה בבת אחת. הוא נותן את הפרטים העדינים ביותר ומראה את פנים הפרוסה.",
        },
        {
          en: "**Scanning (SEM).** A fine beam sweeps over the surface of a solid object, line by line, and a detector counts the electrons knocked out at each point. The picture is built on a screen. It is less sharp than in a TEM, but everything from near to far is in focus, so hairs, pollen and insects look solid.",
          he: "**סורק (SEM).** אלומה דקה עוברת על פני השטח של עצם מוצק, שורה אחר שורה, וגלאי סופר בכל נקודה את האלקטרונים שנעקרו ממנה. התמונה נבנית על מסך. היא חדה פחות מאשר ב־TEM, אבל הכול ממוקד, מהקרוב ועד הרחוק, ולכן שערות, גרגירי אבקה וחרקים נראים תלת־ממדיים.",
        },
        {
          en: "**Scanning transmission (STEM).** A very fine beam sweeps across a thin sample and the detectors sit behind it. With one of these Albert Crewe's laboratory in Chicago published pictures of single heavy atoms in 1970.",
          he: "**חודר סורק (STEM).** אלומה דקה מאוד סורקת דגימה דקה, והגלאים יושבים מאחוריה. במכשיר כזה פרסמה המעבדה של אלברט קרו בשיקגו ב־1970 תמונות של אטומים כבדים בודדים.",
        },
        {
          en: "The scanning tunnelling microscope, whose inventors shared the 1986 Nobel Prize with Ruska, is a different instrument. It has no beam and no lenses, only a sharp tip that feels its way over a surface.",
          he: "מיקרוסקופ המנהור הסורק, שממציאיו חלקו עם רוסקה את פרס נובל של 1986, הוא מכשיר אחר. אין בו אלומה ואין בו עדשות, רק חוד דק שמגשש את דרכו מעל משטח.",
        },
      ],
    },
    {
      title: { en: "The same beam as a diffraction camera", he: "אותה אלומה כמצלמת עקיפה" },
      blocks: [
        {
          en: "A crystal in the beam sends electrons into sharply defined directions. This is [[term:electron-diffraction|electron diffraction]]. By changing the current in one lens the operator can switch from the image of a grain to its diffraction pattern, and so learn both its shape and the arrangement of its atoms.",
          he: "גביש שנמצא באלומה שולח אלקטרונים לכיוונים מוגדרים היטב. זוהי [[term:electron-diffraction|עקיפת אלקטרונים]]. בשינוי הזרם בעדשה אחת המפעיל יכול לעבור מהתמונה של גרגיר לתבנית העקיפה שלו, וכך ללמוד גם את צורתו וגם את סידור האטומים בו.",
        },
        {
          scene: "ThomsonRingsScene",
          caption: {
            en: "With many small crystals in the beam the pattern is a set of rings. This is G. P. Thomson's camera of 1927, without lenses; a transmission microscope shows the same rings for a fine-grained metal film. Their radii give the distances between planes of atoms. Raise the voltage and the rings shrink with the wavelength.",
            he: "כשיש באלומה גבישים קטנים רבים, התבנית היא סדרה של טבעות. זו המצלמה של ג׳ פ׳ תומסון מ־1927, בלי עדשות; מיקרוסקופ חודר מראה אותן טבעות לשכבת מתכת דקה שהגרגירים שלה קטנים. הרדיוסים שלהן נותנים את המרחקים בין מישורי האטומים. העלו את המתח, והטבעות מתכווצות עם אורך הגל.",
          },
        },
      ],
    },
    {
      title: { en: "Living things and frozen water", he: "יצורים חיים ומים קפואים" },
      blocks: [
        {
          en: "A vacuum dries a cell out, and the beam breaks the bonds in its molecules. For decades biologists could look only at dried, stained or metal-coated samples. In the early 1980s Jacques Dubochet found how to cool water so fast that it turns to glass, not ice, and holds a molecule in its natural shape.",
          he: "הריק מייבש תא, והאלומה שוברת את הקשרים במולקולות שלו. במשך עשרות שנים יכלו ביולוגים להתבונן רק בדגימות מיובשות, צבועות או מצופות מתכת. בתחילת שנות ה־80 של המאה ה־20 מצא ז׳אק דובושה איך לקרר מים כל כך מהר שהם הופכים לזכוכית ולא לקרח, ומחזיקים מולקולה בצורתה הטבעית.",
        },
        {
          en: "In cryo-electron microscopy many thousands of such frozen molecules are photographed with a weak beam, and a computer combines the faint pictures into one three-dimensional structure. The method won the Nobel Prize in Chemistry in 2017. In 2020 two groups reached about 0.12 nm for the protein apoferritin, sharp enough to tell its atoms apart.",
          he: "במיקרוסקופיית אלקטרונים קריוגנית מצלמים אלפים רבים של מולקולות קפואות כאלה באלומה חלשה, ומחשב מחבר את התמונות העמומות למבנה תלת־ממדי אחד. השיטה זכתה בפרס נובל לכימיה ב־2017. ב־2020 הגיעו שתי קבוצות לכ־⁦0.12 nm⁩ עבור החלבון אפופריטין, חדות שמספיקה כדי להבדיל בין האטומים שלו.",
        },
        {
          en: "The [[/quantum/electron-diffraction|topic page on electron diffraction]] shows where the electron's wavelength was first measured, a few years before the first electron microscope was built. Its builders had not heard of it.",
          he: "[[/quantum/electron-diffraction|הפרק על עקיפת אלקטרונים]] מראה היכן נמדד לראשונה אורך הגל של האלקטרון, שנים אחדות לפני שנבנה מיקרוסקופ האלקטרונים הראשון. הבונים שלו לא שמעו על כך.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{hc}{\\sqrt{(eV)^2 + 2\\,eV\\,m_e c^2}}",
      text: {
        en: "Wavelength of electrons accelerated through a voltage V. The relativistic form is needed: at 200 kV the electrons move at 70 percent of the speed of light.",
        he: "אורך הגל של אלקטרונים שהואצו במתח ⁦V⁩. הצורה היחסותית נחוצה: ב־⁦200 kV⁩ האלקטרונים נעים ב־70 אחוז ממהירות האור.",
      },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
    {
      tex: "d \\approx 0.64\\,\\left(C_s \\lambda^3\\right)^{1/4}",
      text: {
        en: "Smallest detail with an uncorrected lens of spherical aberration Cₛ, for a very thin sample at the best focus. It is named after Otto Scherzer. Other definitions of the limit change the factor a little.",
        he: "הפרט הקטן ביותר בעדשה לא מתוקנת עם אברציה ספרית ⁦Cₛ⁩, לדגימה דקה מאוד במיקוד הטוב ביותר. הנוסחה נקראת על שם אוטו שרצר. הגדרות אחרות של הגבול משנות מעט את המקדם.",
      },
    },
    {
      tex: "d_{\\text{light}} = \\frac{\\lambda}{2\\,\\text{NA}} \\approx \\frac{550\\ \\text{nm}}{2 \\times 1.4} \\approx 200\\ \\text{nm}",
      text: {
        en: "Ernst Abbe's limit for a light microscope. The numerical aperture NA tells how wide a cone of light the lens accepts; 1.4 is typical of a good oil lens.",
        he: "הגבול של ארנסט אבה למיקרוסקופ אור. המפתח הנומרי ⁦NA⁩ אומר כמה רחב חרוט האור שהעדשה קולטת; ⁦1.4⁩ אופייני לעדשת שמן טובה.",
      },
    },
    {
      tex: "F = evB",
      text: {
        en: "The magnetic force that steers the electrons, for motion at right angles to the field. In a lens the field and the path are at a changing angle, and the beam spirals as it is focused.",
        he: "הכוח המגנטי שמכוון את האלקטרונים, לתנועה בניצב לשדה. בעדשה הזווית בין השדה למסלול משתנה, והאלומה מתפתלת בספירלה בזמן שהיא ממוקדת.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-lorentz-force" },
    },
  ],
  table: {
    title: { en: "How fine a detail? Real microscopes compared", he: "כמה עדין הפרט? השוואה בין מיקרוסקופים אמיתיים" },
    intro: {
      en: "Resolutions as stated in the sources below; wavelengths computed. The first row is the usual limit for visible light. The distance between neighbouring atoms in solids is roughly 0.15 to 0.4 nm.",
      he: "כושר ההפרדה כפי שנמסר במקורות שלמטה; אורכי הגל מחושבים. השורה הראשונה היא הגבול הרגיל לאור נראה. המרחק בין אטומים שכנים במוצקים הוא בערך ⁦0.15⁩ עד ⁦0.4 nm⁩.",
    },
    header: [
      { en: "Microscope", he: "מיקרוסקופ" },
      { en: "Voltage", he: "מתח" },
      { en: "Wavelength", he: "אורך גל" },
      { en: "Smallest detail", he: "הפרט הקטן ביותר" },
    ],
    rows: [
      [{ en: "Light microscope", he: "מיקרוסקופ אור" }, "–", "550 nm", "200 nm"],
      [{ en: "TEM, uncorrected", he: "⁦TEM⁩, לא מתוקן" }, "200 kV", "2.51 pm", "0.24 nm"],
      [{ en: "TEM, uncorrected, better lens", he: "⁦TEM⁩, לא מתוקן, עדשה טובה יותר" }, "300 kV", "1.97 pm", "0.18 nm"],
      [{ en: "TEM, lens corrected", he: "⁦TEM⁩, עדשה מתוקנת" }, "300 kV", "1.97 pm", "0.07 nm"],
      [{ en: "STEM, lens corrected (2009)", he: "⁦STEM⁩, עדשה מתוקנת (2009)" }, "300 kV", "1.97 pm", "0.047 nm"],
      [{ en: "Computed image, Cornell (2021)", he: "תמונה מחושבת, קורנל (2021)" }, "300 kV", "1.97 pm", "0.016 nm"],
    ],
  },
  timeline: [
    {
      year: "1931",
      title: { en: "Two lenses in a row", he: "שתי עדשות בזו אחר זו" },
      text: {
        en: "On 7 April Ernst Ruska, working with Max Knoll in Berlin, enlarges an image in two stages with magnetic coils, about 17 times in all. In the summer he hears of de Broglie's waves and works out that they are far too short to matter yet.",
        he: "ב־7 באפריל ארנסט רוסקה, שעובד עם מקס קנול בברלין, מגדיל תמונה בשני שלבים בסלילים מגנטיים, פי 17 בערך בסך הכול. בקיץ הוא שומע על הגלים של דה ברויי ומחשב שהם קצרים מכדי שתהיה להם חשיבות בשלב הזה.",
      },
    },
    {
      year: "1933",
      title: { en: "Better than light", he: "טוב יותר מאור" },
      text: {
        en: "Ruska completes a second instrument at the end of November. It magnifies 12 000 times and outdoes the light microscope.",
        he: "רוסקה משלים מכשיר שני בסוף נובמבר. הוא מגדיל פי 12,000 ועולה על מיקרוסקופ האור.",
      },
    },
    {
      year: "1939",
      title: { en: "On sale", he: "עולה למכירה" },
      text: {
        en: "Siemens delivers the first microscope of a series to a chemical works in Hoechst. In 1940 Helmut Ruska, Ernst's brother, shows images of viruses that attack bacteria.",
        he: "סימנס מספקת את המיקרוסקופ הראשון בסדרה למפעל כימי בהכסט. ב־1940 הלמוט רוסקה, אחיו של ארנסט, מציג תמונות של נגיפים שתוקפים חיידקים.",
      },
    },
    {
      year: "1965",
      title: { en: "The scanning microscope", he: "המיקרוסקופ הסורק" },
      text: {
        en: "After years of work by Charles Oatley's group in Cambridge, the first commercial SEM is sold under the name Stereoscan.",
        he: "אחרי שנים של עבודה בקבוצה של צ׳ארלס אוטלי בקיימברידג׳ נמכר ה־SEM המסחרי הראשון, בשם Stereoscan.",
      },
    },
    {
      year: "1970",
      title: { en: "Single atoms", he: "אטומים בודדים" },
      text: {
        en: "Albert Crewe's group in Chicago publishes pictures of single uranium and thorium atoms on a thin film of carbon.",
        he: "הקבוצה של אלברט קרו בשיקגו מפרסמת תמונות של אטומי אורניום ותוריום בודדים על שכבת פחמן דקה.",
      },
    },
    {
      year: "1986",
      title: { en: "Nobel Prize for Ruska", he: "פרס נובל לרוסקה" },
      text: {
        en: "Half of the physics prize goes to Ruska, 55 years after his first instrument. Knoll had died in 1969.",
        he: "חצי מהפרס לפיזיקה ניתן לרוסקה, 55 שנים אחרי המכשיר הראשון שלו. קנול מת ב־1969.",
      },
    },
    {
      year: "1998",
      title: { en: "Corrected lenses", he: "עדשות מתוקנות" },
      text: {
        en: "Maximilian Haider and colleagues report a microscope whose spherical aberration is cancelled by extra lenses.",
        he: "מקסימיליאן היידר ועמיתיו מדווחים על מיקרוסקופ שהאברציה הספרית שלו מתבטלת בעזרת עדשות נוספות.",
      },
    },
    {
      year: "2017",
      title: { en: "Nobel Prize for cryo-microscopy", he: "פרס נובל למיקרוסקופיה קריוגנית" },
      text: {
        en: "Jacques Dubochet, Joachim Frank and Richard Henderson receive the chemistry prize for imaging molecules of life in frozen water.",
        he: "ז׳אק דובושה, יואכים פרנק וריצ׳רד הנדרסון מקבלים את הפרס לכימיה על צילום מולקולות של החיים במים קפואים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Why is an electron microscope better than a light microscope?", he: "מדוע מיקרוסקופ אלקטרונים טוב יותר ממיקרוסקופ אור?" },
      answer: {
        en: "Its waves are much shorter. Visible light has a wavelength of about 500 nm and cannot show detail much below 200 nm. Electrons at 200 kV have a wavelength of 0.0025 nm and show detail near 0.2 nm, limited by the lenses.",
        he: "הגלים שלו קצרים בהרבה. לאור נראה יש אורך גל של כ־⁦500 nm⁩, והוא אינו יכול להראות פרטים קטנים בהרבה מ־⁦200 nm⁩. לאלקטרונים ב־⁦200 kV⁩ יש אורך גל של ⁦0.0025 nm⁩, והם מראים פרטים של כ־⁦0.2 nm⁩, בגלל המגבלה של העדשות.",
      },
    },
    {
      question: { en: "Can an electron microscope see atoms?", he: "האם אפשר לראות אטומים במיקרוסקופ אלקטרונים?" },
      answer: {
        en: "Yes. Good transmission microscopes show columns of atoms in a thin crystal, and pictures of single heavy atoms were published in 1970. An SEM usually does not reach atoms.",
        he: "כן. מיקרוסקופים חודרים טובים מראים עמודות של אטומים בגביש דק, ותמונות של אטומים כבדים בודדים פורסמו ב־1970. SEM בדרך כלל אינו מגיע לאטומים.",
      },
    },
    {
      question: { en: "What is the difference between TEM and SEM?", he: "מה ההבדל בין TEM ל־SEM?" },
      answer: {
        en: "A TEM sends the beam through a very thin sample and shows its inside. An SEM sweeps a fine beam over the surface of a solid object and shows its shape. The TEM is sharper; the SEM has a great depth of focus and simple samples.",
        he: "⁦TEM⁩ שולח את האלומה דרך דגימה דקה מאוד ומראה את הפנים שלה. ⁦SEM⁩ מעביר אלומה דקה על פני השטח של עצם מוצק ומראה את צורתו. ה־TEM חד יותר; ל־SEM יש עומק שדה גדול, והדגימות שלו פשוטות.",
      },
    },
    {
      question: { en: "Why must there be a vacuum inside?", he: "מדוע חייב להיות ריק בפנים?" },
      answer: {
        en: "Electrons are scattered by air. In a vacuum the beam reaches the sample and the screen without being spread, and the electron source does not burn out.",
        he: "אוויר מפזר אלקטרונים. בריק האלומה מגיעה לדגימה ולמסך בלי להתפזר, ומקור האלקטרונים אינו נשרף.",
      },
    },
    {
      question: { en: "Why are electron microscope pictures black and white?", he: "מדוע תמונות ממיקרוסקופ אלקטרונים הן בשחור־לבן?" },
      answer: {
        en: "Colour is a property of light, and no light forms the image. The detector only counts electrons. Colours in published pictures are added afterwards.",
        he: "צבע הוא תכונה של אור, ושום אור אינו יוצר את התמונה. הגלאי רק סופר אלקטרונים. הצבעים בתמונות שמתפרסמות נוספים אחר כך.",
      },
    },
    {
      question: { en: "Who invented the electron microscope?", he: "מי המציא את מיקרוסקופ האלקטרונים?" },
      answer: {
        en: "Ernst Ruska and Max Knoll built the first one in Berlin in 1931. Ruska received half of the 1986 Nobel Prize in Physics for it.",
        he: "ארנסט רוסקה ומקס קנול בנו את הראשון בברלין ב־1931. רוסקה קיבל עליו חצי מפרס נובל לפיזיקה של 1986.",
      },
    },
  ],
  related: [
    "de-broglie-wavelength",
    "electron-diffraction",
    "matter-wave",
    "crystal-lattice",
    "braggs-law",
    "lorentz-force",
    "electron-biprism",
    "telescope",
  ],
  links: [
    {
      url: "https://www.nobelprize.org/uploads/2018/06/ruska-lecture.pdf",
      label: { en: "E. Ruska, The development of the electron microscope, Nobel lecture (1986)", he: "א׳ רוסקה, התפתחות מיקרוסקופ האלקטרונים, הרצאת הנובל (1986)" },
      publisher: "Nobel Foundation",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1986/press-release/",
      label: { en: "The Nobel Prize in Physics 1986: the first electron microscope", he: "פרס נובל לפיזיקה 1986: מיקרוסקופ האלקטרונים הראשון" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://www.osti.gov/servlets/purl/836049",
      label: { en: "M. A. O'Keefe, Sub-Ångstrom resolution with aberration-corrected TEM (2004)", he: "מ׳ א׳ או׳קיף, כושר הפרדה מתחת לאנגסטרם ב־TEM עם תיקון אברציה (2004)" },
      publisher: "Lawrence Berkeley National Laboratory",
    },
    {
      url: "https://www.epfl.ch/research/facilities/cime/wp-content/uploads/2019/02/Chapter-5-Cs-TEM-vs-Cs-STEM.pdf",
      label: { en: "D. Alexander, Cs-TEM vs Cs-STEM, with data of real microscopes", he: "ד׳ אלכסנדר, ⁦Cs-TEM⁩ מול ⁦Cs-STEM⁩, עם נתונים של מיקרוסקופים אמיתיים" },
      publisher: "EPFL",
    },
    {
      url: "https://aip.brightspotcdn.com/PTO.v23.i8.41_2.online.pdf",
      label: { en: "Photo of single atoms by electron microscope (1970)", he: "צילום אטומים בודדים במיקרוסקופ אלקטרונים (1970)" },
      publisher: "Physics Today",
    },
    {
      url: "https://www.nature.com/articles/33823",
      label: { en: "M. Haider et al., Electron microscopy image enhanced (1998)", he: "מ׳ היידר ועמיתיו, תמונה משופרת במיקרוסקופ אלקטרונים (1998)" },
      publisher: "Nature",
    },
    {
      url: "https://www.osti.gov/biblio/21180268",
      label: { en: "R. Erni et al., Atomic-resolution imaging with a sub-50-pm electron probe (2009)", he: "ר׳ ארני ועמיתיו, צילום בהפרדה אטומית באלומת אלקטרונים קטנה מ־⁦50 pm⁩ (2009)" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://arxiv.org/abs/2101.00465",
      label: { en: "Z. Chen et al., Electron ptychography achieves atomic-resolution limits (2021)", he: "ז׳ צ׳ן ועמיתיו, פטיכוגרפיית אלקטרונים מגיעה לגבולות ההפרדה האטומית (2021)" },
      publisher: "arXiv",
    },
    {
      url: "https://www.nobelprize.org/prizes/chemistry/2017/press-release/",
      label: { en: "The Nobel Prize in Chemistry 2017: cryo-electron microscopy", he: "פרס נובל לכימיה 2017: מיקרוסקופיית אלקטרונים קריוגנית" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://www.nature.com/articles/s41586-020-2829-0",
      label: { en: "Single-particle cryo-EM at atomic resolution (2020)", he: "מיקרוסקופיה קריוגנית של חלקיקים בודדים בהפרדה אטומית (2020)" },
      publisher: "Nature",
    },
    {
      url: "https://en.wikipedia.org/wiki/Scanning_electron_microscope",
      label: { en: "Scanning electron microscope, history section", he: "מיקרוסקופ אלקטרונים סורק, סעיף ההיסטוריה" },
      publisher: "Wikipedia",
    },
  ],
};
