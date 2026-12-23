import type { TermArticle } from "./types";

export const doubleSlitDiffraction: TermArticle = {
  seo: {
    title: {
      en: "Double-Slit Experiment: Fringes, Photons and Which Path",
      he: "ניסוי שני הסדקים: פסים, פוטונים ושאלת הדרך",
    },
    description: {
      en: "What the double-slit experiment shows, why bright and dark bands appear, what sets their spacing, and what happens with one photon or electron at a time.",
      he: "מה מראה ניסוי שני הסדקים, למה מופיעים פסים בהירים וכהים, מה קובע את המרווח ביניהם, ומה קורה כששולחים פוטון או אלקטרון אחד בכל פעם.",
    },
  },
  definition: [
    {
      en: "Double-slit diffraction is the pattern of bright and dark bands that appears when light, or any other wave, passes through two narrow openings side by side and reaches a screen. The bands, called *fringes*, form because the waves from the two slits add up in some places and cancel in others.",
      he: "עקיפה בסדק כפול היא הדפוס של פסים בהירים וכהים שמופיע כשאור, או כל גל אחר, עובר דרך שני פתחים צרים זה לצד זה ומגיע למסך. הפסים, שנקראים *פסי התאבכות*, נוצרים כי הגלים משני הסדקים מתחזקים במקומות מסוימים ומבטלים זה את זה באחרים.",
    },
    {
      en: "With streams of ordinary grains you would expect two heaps, one behind each slit. Light does something else. It spreads out at each slit, the two spreading waves overlap, and the screen shows many evenly spaced bands. The double-slit experiment is famous for a second reason too: electrons, atoms and large molecules make the same kind of pattern, even when they are sent one at a time.",
      he: "מזרם של גרגרים רגילים הייתם מצפים לשתי ערמות, אחת מאחורי כל סדק. האור עושה משהו אחר. הוא מתפשט בכל סדק, שני הגלים המתפשטים חופפים, ועל המסך מופיעים פסים רבים במרווחים שווים. ניסוי שני הסדקים מפורסם גם מסיבה שנייה: אלקטרונים, אטומים ומולקולות גדולות יוצרים דפוס מאותו סוג, אפילו כששולחים אותם אחד אחד.",
    },
    {
      en: "The name holds both halves of the story. The fine fringes come from *two* slits. The broad shape that makes the outer fringes fade is the [[term:single-slit-diffraction|diffraction pattern of one slit]], drawn dashed in the figure. Cover one slit and only that broad shape is left.",
      he: "השם מכיל את שני חצאי הסיפור. הפסים העדינים באים *משני* סדקים. הצורה הרחבה שגורמת לפסים החיצוניים לדעוך היא [[term:single-slit-diffraction|דפוס העקיפה של סדק אחד]], שמצויר באיור בקו מקווקו. כסו סדק אחד, ורק הצורה הרחבה הזאת תישאר.",
    },
    {
      scene: "DoubleSlitEnvelopeScene",
      caption: {
        en: "Two-slit fringes under the pattern of a single slit. Change the slit spacing and the fringes move closer or further apart. Change the slit width and only the dashed envelope moves. The strip shows the screen as the eye would see it.",
        he: "פסים של שני סדקים מתחת לדפוס של סדק אחד. שנו את המרחק בין הסדקים והפסים יתקרבו או יתרחקו. שנו את רוחב הסדק ורק המעטפת המקווקוות תזוז. הרצועה מראה את המסך כפי שהעין הייתה רואה אותו.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why bright and dark bands", he: "למה פסים בהירים וכהים" },
      blocks: [
        {
          en: "Pick a point on the screen and measure its distance to each slit. In the middle the two distances are equal, so crests from both slits arrive together. The waves add up to twice the height, and the light is four times as strong as from one slit. This is [[term:constructive-interference|constructive interference]].",
          he: "בחרו נקודה על המסך ומדדו את המרחק שלה מכל סדק. באמצע שני המרחקים שווים, ולכן פסגות משני הסדקים מגיעות יחד. הגלים מצטרפים לגובה כפול, והאור חזק פי ארבעה מהאור של סדק אחד. זו [[term:constructive-interference|התאבכות בונה]].",
        },
        {
          en: "Move sideways and one path becomes longer than the other. When the difference reaches half a [[term:wavelength|wavelength]], a crest from one slit meets a trough from the other and they cancel. The band there is dark, although light from each slit alone would reach it. At a difference of a whole wavelength the waves are in step again, and the next bright band appears.",
          he: "זוזו הצידה, ודרך אחת נעשית ארוכה מהאחרת. כשההפרש מגיע לחצי [[term:wavelength|אורך גל]], פסגה מסדק אחד פוגשת שקע מהסדק השני והם מתבטלים. הפס שם כהה, אף שאור מכל סדק לבדו היה מגיע אליו. בהפרש של אורך גל שלם הגלים שוב בקצב אחד, ומופיע הפס הבהיר הבא.",
        },
        {
          en: "No light is lost in the dark bands. It is moved to the bright ones: four units there and none in between average to two, exactly what two slits let through.",
          he: "שום אור לא אובד בפסים הכהים. הוא עובר לבהירים: ארבע יחידות שם ואפס ביניהם הן שתיים בממוצע, בדיוק מה ששני סדקים מעבירים.",
        },
        {
          en: "This works only if the two waves keep a steady rhythm relative to each other. Two separate lamps do not, because their light changes step billions of times a second. Both slits have to be lit by the same small source or by a laser. How large a path difference the light can stand is its [[term:coherence-length|coherence length]].",
          he: "זה עובד רק אם שני הגלים שומרים על קצב קבוע זה ביחס לזה. שתי מנורות נפרדות לא שומרות עליו, כי האור שלהן משנה את המופע שלו מיליארדי פעמים בשנייה. שני הסדקים צריכים להיות מוארים מאותו מקור קטן או מלייזר. הפרש הדרכים הגדול ביותר שהאור עומד בו הוא [[term:coherence-length|אורך הקוהרנטיות]] שלו.",
        },
      ],
    },
    {
      title: { en: "What sets the spacing", he: "מה קובע את המרווח" },
      blocks: [
        {
          en: "Three things: the wavelength $\\lambda$, the distance $L$ to the screen and the spacing $d$ of the slits, measured between their centres. The fringes are $\\lambda L/d$ apart. Red light at 650 nm, slits 0.25 mm apart and a screen 1 m away give a fringe every 2.6 mm. Blue light at 450 nm gives 1.8 mm. Slits twice as close together give fringes twice as wide.",
          he: "שלושה דברים: אורך הגל $\\lambda$, המרחק $L$ למסך והמרחק $d$ בין הסדקים, מהמרכז של אחד למרכז של השני. המרווח בין הפסים הוא $\\lambda L/d$. אור אדום של ⁦650 nm⁩, סדקים במרחק ⁦0.25 mm⁩ ומסך במרחק ⁦1 m⁩ נותנים פס בכל ⁦2.6 mm⁩. אור כחול של ⁦450 nm⁩ נותן ⁦1.8 mm⁩. סדקים קרובים פי שניים נותנים פסים רחבים פי שניים.",
        },
        {
          en: "The slit width $a$ does not change the spacing. It decides how many fringes you get to see. If the slits are five times as far apart as they are wide, nine bright fringes fit inside the central band of the envelope. The fifth fringe on each side should fall exactly where a single slit sends no light, so it is missing.",
          he: "רוחב הסדק $a$ לא משנה את המרווח. הוא קובע כמה פסים רואים. אם המרחק בין הסדקים גדול פי חמישה מרוחבם, תשעה פסים בהירים נכנסים לפס המרכזי של המעטפת. הפס החמישי בכל צד היה צריך ליפול בדיוק במקום שאליו סדק יחיד לא שולח אור, ולכן הוא חסר.",
        },
        {
          en: "White light holds many wavelengths, each with its own spacing. The middle stays white, the first fringes have coloured edges, and further out the colours overlap until the bands wash out. The [[/electromagnetism/diffraction-and-the-double-slit|topic on diffraction]] derives these rules and goes on to gratings with thousands of slits.",
          he: "אור לבן מכיל אורכי גל רבים, ולכל אחד מרווח משלו. האמצע נשאר לבן, לפסים הראשונים יש שוליים צבעוניים, ורחוק יותר הצבעים חופפים עד שהפסים נמחקים. [[/electromagnetism/diffraction-and-the-double-slit|הנושא על עקיפה]] מפתח את הכללים האלה וממשיך לסריגים עם אלפי סדקים.",
        },
      ],
    },
    {
      title: { en: "Interference or diffraction?", he: "התאבכות או עקיפה?" },
      blocks: [
        {
          en: "The two words describe one process, adding waves, and there is no sharp line between them. People say *interference* when a few separate waves overlap, as with the light of two slits. They say *[[term:diffraction-em|diffraction]]* when a wave spreads out after an opening or an edge.",
          he: "שתי המילים מתארות תהליך אחד, חיבור של גלים, ואין ביניהן גבול חד. אומרים *התאבכות* כשכמה גלים נפרדים חופפים, כמו האור של שני סדקים. אומרים *[[term:diffraction-em|עקיפה]]* כשגל מתפשט אחרי פתח או קצה.",
        },
        {
          en: "That spreading is interference too. By [[term:huygens-principle|Huygens's principle]], every point across a slit sends out its own small wave. Straight ahead they all agree. In one particular direction the waves from one half of the slit cancel those from the other half, and the first dark band appears. The narrower the slit, the wider that angle, so squeezing the light makes it spread more.",
          he: "גם ההתפשטות הזאת היא התאבכות. לפי [[term:huygens-principle|עקרון הויגנס]], כל נקודה לרוחב הסדק שולחת גל קטן משלה. ישר לפנים כולם מסכימים. בכיוון מסוים אחד הגלים מחצי אחד של הסדק מבטלים את אלה של החצי השני, ומופיע הפס הכהה הראשון. ככל שהסדק צר יותר, הזווית הזאת רחבה יותר, ולכן כשדוחקים את האור הוא מתפשט יותר.",
        },
        {
          scene: "SingleSlitScene",
          caption: {
            en: "One slit: the narrower it is, the more the light spreads. The shaded band runs to the first dark line on each side. This is the broad shape that sits over the fringes when a second slit opens.",
            he: "סדק אחד: ככל שהוא צר יותר, האור מתפשט יותר. האזור המוצלל מגיע עד הפס הכהה הראשון בכל צד. זו הצורה הרחבה שיושבת מעל הפסים כשנפתח סדק שני.",
          },
        },
        {
          en: "Real slits always do both. That is why the pattern of two slits is named after diffraction in one book and after interference in another.",
          he: "סדקים אמיתיים תמיד עושים את שניהם. לכן הדפוס של שני סדקים נקרא בספר אחד על שם העקיפה ובספר אחר על שם ההתאבכות.",
        },
      ],
    },
    {
      title: { en: "One photon or electron at a time", he: "פוטון או אלקטרון אחד בכל פעם" },
      blocks: [
        {
          en: "Turn the light down until only one photon is on its way at any moment. Each photon makes one dot, never a faint set of stripes. The first dots look scattered at random. After some thousands the fringes are there, built from dots. Since the photons came one by one, the fringes cannot come from photons pushing on each other.",
          he: "החלישו את האור עד שבכל רגע נמצא בדרך רק פוטון אחד. כל פוטון יוצר נקודה אחת, אף פעם לא סדרה חלשה של פסים. הנקודות הראשונות נראות מפוזרות באקראי. אחרי כמה אלפים הפסים שם, בנויים מנקודות. הפוטונים הגיעו אחד אחד, ולכן הפסים לא יכולים לבוא מפוטונים שדוחפים זה את זה.",
        },
        {
          en: "Quantum theory describes this with a wave that passes both slits and gives the *chance* of a dot at each place. It predicts the pattern with great precision. It does not predict where the next photon will land, and it does not give it a path through one slit. What that says about the photon between the source and the screen is still argued over. The results of the experiment are not.",
          he: "תורת הקוונטים מתארת זאת בגל שעובר בשני הסדקים ונותן את *הסיכוי* לנקודה בכל מקום. היא חוזה את הדפוס בדיוק רב. היא לא חוזה איפה ינחת הפוטון הבא, ולא נותנת לו דרך דרך סדק אחד. מה זה אומר על הפוטון בין המקור למסך, על כך עדיין מתווכחים. על תוצאות הניסוי לא.",
        },
        {
          scene: "DoubleSlitBuildupScene",
          caption: {
            en: "Fringes built up one photon at a time. Watch the first few dots, then let the run go on to 10,000. Press “Record the path” to see what the same number of photons does when something keeps a trace of the slit.",
            he: "פסים שנבנים פוטון אחר פוטון. הסתכלו על הנקודות הראשונות, ואז תנו להרצה להמשיך עד 10,000. לחצו על ״רשמו את הדרך״ כדי לראות מה עושה אותו מספר פוטונים כשמשהו שומר עקבות של הסדק.",
          },
        },
        {
          en: "Matter does the same. In 2012 a group at the University of Nebraska sent electrons through two slits 50 nm wide and 280 nm apart, about one a second. On average the next electron was some 2300 km behind. The pattern took about two hours to appear. [[/quantum/the-double-slit-one-at-a-time|The double slit, one at a time]] builds it up hit by hit.",
          he: "גם חומר מתנהג כך. ב־2012 שלחה קבוצה באוניברסיטת נברסקה אלקטרונים דרך שני סדקים ברוחב ⁦50 nm⁩ ובמרחק ⁦280 nm⁩ זה מזה, בערך אחד בשנייה. בממוצע האלקטרון הבא היה ⁦2300 km⁩ מאחור. לדפוס נדרשו כשעתיים להופיע. [[/quantum/the-double-slit-one-at-a-time|הפרק על הסדק הכפול באלקטרונים בודדים]] בונה אותו פגיעה אחר פגיעה.",
        },
      ],
    },
    {
      title: { en: "Finding out which slit", he: "לגלות באיזה סדק" },
      blocks: [
        {
          en: "Put something at the slits that keeps a record of which one each particle passed, and the fringes disappear. The dots then follow the sum of two single-slit patterns. It is tempting to say that looking changes the result, but nobody has to look. What counts is whether the passage leaves a trace in anything: a detector, a stray photon, the inner state of an atom.",
          he: "הציבו ליד הסדקים משהו שרושם באיזה מהם עבר כל חלקיק, והפסים נעלמים. הנקודות הולכות אז לפי הסכום של שני דפוסים של סדק יחיד. מפתה לומר שההסתכלות משנה את התוצאה, אבל איש לא צריך להסתכל. מה שקובע הוא אם המעבר משאיר עקבות במשהו: בגלאי, בפוטון תועה, במצב הפנימי של אטום.",
        },
        {
          en: "It is often explained as a clumsy kick from the measurement. In 1998 a team in Konstanz tested that with an atom interferometer. They stored the path in the atoms themselves, in a way that disturbed their motion far too little to blur the fringes. The fringes vanished all the same. The authors put it down to the link, or correlation, between the path and the record.",
          he: "לעתים קרובות מסבירים זאת כבעיטה גסה של המדידה. ב־1998 בדק זאת צוות בקונסטנץ בעזרת אינטרפרומטר של אטומים. הם שמרו את הדרך באטומים עצמם, באופן שהפריע לתנועה שלהם הרבה פחות ממה שנדרש כדי לטשטש את הפסים. הפסים נעלמו בכל זאת. החוקרים ייחסו זאת לקשר, או למתאם, בין הדרך לרישום.",
        },
        {
          en: "It is not all or nothing. A poor record, one that only lets you guess the slit better than by chance, leaves weaker fringes. The better the record, the fainter they get. A formula below gives the limit.",
          he: "זה לא הכול או כלום. רישום גרוע, כזה שרק מאפשר לנחש את הסדק טוב יותר מהטלת מטבע, משאיר פסים חלשים יותר. ככל שהרישום טוב יותר, הם דהויים יותר. אחת הנוסחאות שלמטה נותנת את הגבול.",
        },
      ],
    },
    {
      title: { en: "Try it at home with a laser pointer", he: "נסו בבית עם מצביע לייזר" },
      blocks: [
        {
          en: "The simplest version uses a hair in place of two slits. Light passes on both sides of it, as it did in Young's own test with a strip of card. Tape a hair across a hole in a piece of cardboard, stand it 2 m from a blank wall in a dim room, and shine the pointer at the hair. A line of bright and dark spots appears on the wall, at right angles to the hair. With red light at 650 nm and a hair 0.08 mm thick, the dark spots are about 16 mm apart.",
          he: "הגרסה הפשוטה ביותר משתמשת בשערה במקום בשני סדקים. האור עובר משני צדיה, כמו בניסוי של יאנג עצמו עם רצועת קלף. הדביקו שערה לרוחב חור בחתיכת קרטון, העמידו אותה ⁦2 m⁩ מקיר חלק בחדר חשוך למחצה, וכוונו את המצביע אל השערה. על הקיר מופיעה שורה של כתמים בהירים וכהים, בניצב לשערה. עם אור אדום של ⁦650 nm⁩ ושערה בעובי ⁦0.08 mm⁩, המרחק בין הכתמים הכהים הוא ⁦16 mm⁩ בערך.",
        },
        {
          en: "For two real slits, coat a piece of glass with matt black paint and scratch two fine lines, as close together as you can. With lines 0.25 mm apart and a wall 3 m away, red fringes are 7.8 mm apart. Measure the spacing and you can work out the wavelength of your pointer.",
          he: "לשני סדקים אמיתיים, צפו חתיכת זכוכית בצבע שחור מט וחרטו שני קווים דקים, קרובים זה לזה ככל שתוכלו. עם קווים במרחק ⁦0.25 mm⁩ וקיר במרחק ⁦3 m⁩, המרווח בין הפסים האדומים הוא ⁦7.8 mm⁩. מדדו את המרווח ותוכלו לחשב את אורך הגל של המצביע שלכם.",
        },
        {
          en: "**Safety.** Use a pointer marked Class 2, less than 1 mW, from a seller you trust. Labels can be wrong: some pointers sold as Class 2 turned out to be many times stronger, and eyes have been injured, especially those of children. Never look into the beam or through the slits towards the laser. Look only at the wall. Fix the pointer in place below eye level, keep mirrors, foil and other shiny things out of the way, and do not let children handle it alone.",
          he: "**בטיחות.** השתמשו במצביע שמסומן ⁦Class 2⁩, פחות מ־⁦1 mW⁩, ממוכר שאתם סומכים עליו. תוויות עלולות להטעות: חלק מהמצביעים שנמכרו כ־⁦Class 2⁩ התגלו כחזקים פי כמה וכמה, ועיניים נפגעו, במיוחד של ילדים. לעולם אל תסתכלו אל תוך הקרן או דרך הסדקים לכיוון הלייזר. הסתכלו רק על הקיר. קבעו את המצביע במקומו מתחת לגובה העיניים, הרחיקו מראות, נייר כסף ודברים מבריקים אחרים, ואל תתנו לילדים להשתמש בו לבד.",
        },
      ],
    },
    {
      title: { en: "Did Young really do it?", he: "האם יאנג באמת עשה את זה?" },
      blocks: [
        {
          en: "[[person:thomas-young|Thomas Young]] is usually said to have done the experiment in 1801. The lecture he gave that November has no double slit in it. It argues that light is a wave and gives wavelengths for the colours, worked out from [[person:isaac-newton|Isaac Newton]]'s measurements of thin films.",
          he: "בדרך כלל אומרים ש[[person:thomas-young|תומאס יאנג]] עשה את הניסוי ב־1801. בהרצאה שנתן בנובמבר של אותה שנה אין סדק כפול. היא טוענת שהאור הוא גל ונותנת אורכי גל לצבעים, שחושבו מהמדידות של [[person:isaac-newton|אייזק ניוטון]] בשכבות דקות.",
        },
        {
          en: "The test he did describe came in 1803. He let sunlight through a pinhole in a window shutter and held a strip of card in the beam, about one-thirtieth of an inch wide, or 0.85 mm. Fine fringes appeared inside the card's shadow. When he blocked the light on one side of the card, they vanished, although the other side was still lit. Two paths were needed.",
          he: "הניסוי שהוא כן תיאר בא ב־1803. הוא הכניס אור שמש דרך חור סיכה בתריס והחזיק באלומה רצועת קלף ברוחב של כחלק השלושים של אינץ׳, ⁦0.85 mm⁩. בתוך הצל של הקלף הופיעו פסים עדינים. כשחסם את האור בצד אחד של הקלף הם נעלמו, אף שהצד השני היה עדיין מואר. נדרשו שתי דרכים.",
        },
        {
          en: "The two slits appear in his printed lectures of 1807, as “the simplest case”: two very small holes or slits, dark stripes between bright ones, and the right rule for the spacing. He gives no account of doing it with measurements of his own. Historians are not sure that he ever did. The physics was right either way, and the card had already shown the effect.",
          he: "שני הסדקים מופיעים בהרצאות המודפסות שלו מ־1807, בתור ״המקרה הפשוט ביותר״: שני חורים או סדקים קטנים מאוד, פסים כהים בין בהירים, והכלל הנכון למרווח. הוא לא מתאר שעשה זאת עם מדידות משלו. היסטוריונים לא בטוחים שאי פעם עשה. הפיזיקה הייתה נכונה בכל מקרה, והקלף כבר הראה את התופעה.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta y = \\frac{\\lambda L}{d}",
      text: {
        en: "Distance between neighbouring bright fringes. λ is the wavelength, L the distance to the screen and d the distance between the slit centres. It holds near the middle, when the screen is far away.",
        he: "המרחק בין פסים בהירים שכנים. λ הוא אורך הגל, L המרחק למסך ו־d המרחק בין מרכזי הסדקים. נכון ליד האמצע, כשהמסך רחוק.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
    },
    {
      tex: "d\\sin\\theta = m\\lambda, \\qquad m = 0, \\pm 1, \\pm 2, \\dots",
      text: {
        en: "Directions of the bright fringes: one path is longer by a whole number of wavelengths. Halfway between these values the two waves cancel.",
        he: "הכיוונים של הפסים הבהירים: דרך אחת ארוכה יותר במספר שלם של אורכי גל. באמצע בין הערכים האלה שני הגלים מתבטלים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "interference" },
    },
    {
      tex: "\\sin\\theta = \\frac{\\lambda}{a}",
      text: {
        en: "First dark edge of the envelope, set by the width a of each slit. Fringes fade towards this direction and one that falls on it is missing.",
        he: "הקצה הכהה הראשון של המעטפת, שנקבע לפי הרוחב a של כל סדק. הפסים דועכים לעבר הכיוון הזה, ופס שנופל עליו חסר.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
    },
    {
      tex: "I = 4 I_1 \\cos^2\\!\\left(\\frac{\\pi d \\sin\\theta}{\\lambda}\\right)\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2, \\qquad \\beta = \\frac{\\pi a \\sin\\theta}{\\lambda}",
      text: {
        en: "The whole pattern: fringes multiplied by the envelope. I₁ is the intensity that one slit alone gives in the middle.",
        he: "הדפוס כולו: הפסים כפול המעטפת. ⁦I₁⁩ היא העוצמה שסדק אחד לבדו נותן באמצע.",
      },
    },
    {
      tex: "\\lambda = \\frac{h}{m v}",
      text: {
        en: "The wavelength of a particle of mass m at speed v, with h the Planck constant. Heavier and faster means shorter, which is why fringes of large molecules are so fine. At speeds near that of light, mv is replaced by the relativistic momentum.",
        he: "אורך הגל של חלקיק במסה m ובמהירות v, כש־h הוא קבוע פלאנק. כבד יותר ומהיר יותר פירושו קצר יותר, ולכן הפסים של מולקולות גדולות כל כך עדינים. במהירויות קרובות למהירות האור, במקום ⁦mv⁩ בא התנע היחסותי.",
      },
    },
    {
      tex: "D^2 + V^2 \\le 1",
      text: {
        en: "The limit on having both. D says how well the path can be known, from 0 to 1, and V how strong the fringes are. A full record leaves no fringes, and full fringes leave no record.",
        he: "הגבול על קבלת שניהם יחד. D אומר עד כמה אפשר לדעת את הדרך, מ־0 עד 1, ו־V כמה חזקים הפסים. רישום מלא לא משאיר פסים, ופסים מלאים לא משאירים רישום.",
      },
    },
  ],
  table: {
    title: { en: "From a strip of card to metal clusters", he: "מרצועת קלף ועד צבירי מתכת" },
    intro: {
      en: "The angle between neighbouring bright fringes is the wavelength divided by the spacing. One microradian is a millimetre seen from a kilometre away. The angles are worked out from the other two columns. The card has two edges in place of slits, and the last two rows use gratings with many slits.",
      he: "הזווית בין פסים בהירים שכנים היא אורך הגל חלקי המרחק בין הסדקים. מיקרורדיאן אחד הוא מילימטר שרואים ממרחק קילומטר. הזוויות חושבו משתי העמודות האחרות. לקלף יש שני קצוות במקום סדקים, ובמולקולות ובצבירים השתמשו בסריגים עם סדקים רבים.",
    },
    header: [
      { en: "What was sent", he: "מה נשלח" },
      { en: "Wavelength", he: "אורך גל" },
      { en: "Spacing of the slits", he: "המרחק בין הסדקים" },
      { en: "Angle between fringes (microradians)", he: "הזווית בין הפסים (מיקרורדיאנים)" },
    ],
    rows: [
      [
        { en: "Red laser pointer, scratched slits", he: "מצביע לייזר אדום, סדקים חרוטים" },
        "650 nm",
        "0.25 mm",
        "2600",
      ],
      [
        {
          en: "Green part of sunlight, Young's card (1803)",
          he: "החלק הירוק של אור השמש, הקלף של יאנג (1803)",
        },
        "550 nm",
        "0.85 mm",
        "650",
      ],
      [{ en: "Electrons, Nebraska (2012)", he: "אלקטרונים, נברסקה (2012)" }, "0.050 nm", "280 nm", "180"],
      [{ en: "Cold neutrons (1988)", he: "נייטרונים קרים (1988)" }, "1.8 nm", "0.126 mm", "15"],
      [
        { en: "C₆₀ molecules, Vienna (from 1999)", he: "מולקולות ⁦C₆₀⁩, וינה (מ־1999)" },
        "0.0028 nm",
        "100 nm",
        "28",
      ],
      [
        {
          en: "Clusters of 5000 to 10,000 sodium atoms, Vienna (2026)",
          he: "צבירים של 5000 עד 10,000 אטומי נתרן, וינה (2026)",
        },
        "0.000010–0.000022 nm",
        "133 nm",
        "0.08–0.17",
      ],
    ],
  },
  timeline: [
    {
      year: "1803",
      title: { en: "Young splits a sunbeam with a card", he: "יאנג מפצל קרן שמש בעזרת קלף" },
      text: {
        en: "[[person:thomas-young|Young]] reports fringes in the shadow of a narrow strip of card. They go when the light on one side is blocked. The lecture is printed in 1804.",
        he: "[[person:thomas-young|יאנג]] מדווח על פסים בצל של רצועת קלף צרה. הם נעלמים כשחוסמים את האור בצד אחד. ההרצאה נדפסת ב־1804.",
      },
    },
    {
      year: "1807",
      title: { en: "Two slits in print", he: "שני סדקים בדפוס" },
      text: {
        en: "Young's *Course of Lectures* describes two small holes or slits and the fringes they make. It gives about one 36-thousandth of an inch for extreme red light and one 60-thousandth for extreme violet, or 706 and 423 nm.",
        he: "*סדרת ההרצאות* של יאנג מתארת שני חורים או סדקים קטנים ואת הפסים שהם יוצרים. היא נותנת בערך אחד חלקי 36 אלף של אינץ׳ לאור האדום הקיצוני ואחד חלקי 60 אלף לסגול הקיצוני, שהם 706 ו־⁦423 nm⁩.",
      },
    },
    {
      year: "1819",
      title: { en: "Fresnel's theory wins a prize", he: "התאוריה של פרנל זוכה בפרס" },
      text: {
        en: "[[person:augustin-fresnel|Augustin-Jean Fresnel]] computes diffraction by adding small waves from every point of an opening. The French Academy awards him its prize after François Arago finds the bright spot that the theory predicts in the middle of a disc's shadow.",
        he: "[[person:augustin-fresnel|אוגוסטן־ז׳אן פרנל]] מחשב עקיפה בחיבור של גלים קטנים מכל נקודה בפתח. האקדמיה הצרפתית מעניקה לו את הפרס שלה, אחרי שפרנסואה אראגו מוצא את הנקודה הבהירה שהתאוריה חוזה במרכז הצל של דיסקה.",
      },
    },
    {
      year: "1909",
      title: { en: "Fringes in very feeble light", he: "פסים באור חלש מאוד" },
      text: {
        en: "Geoffrey Ingram Taylor photographs the fringes around a needle in light as weak as a candle more than a mile away. The faintest picture takes about three months and is as sharp as the others. By today's standards his gas flame was not a true source of single photons.",
        he: "ג׳פרי אינגרם טיילור מצלם את הפסים סביב מחט באור חלש כמו נר במרחק של יותר ממייל. התמונה החלשה ביותר דורשת כשלושה חודשים והיא חדה כמו האחרות. לפי אמות המידה של היום להבת הגז שלו לא הייתה מקור אמיתי של פוטונים בודדים.",
      },
    },
    {
      year: "1961",
      title: { en: "Electrons through two slits", he: "אלקטרונים דרך שני סדקים" },
      text: {
        en: "Claus Jönsson in Tübingen publishes electron fringes from tiny slits in copper foil, from two slits up to five.",
        he: "קלאוס ינסון בטיבינגן מפרסם פסים של אלקטרונים מסדקים זעירים ברדיד נחושת, משני סדקים ועד חמישה.",
      },
    },
    {
      year: "1974–1976",
      title: { en: "Single electrons in Bologna", he: "אלקטרונים בודדים בבולוניה" },
      text: {
        en: "Pier Giorgio Merli, GianFranco Missiroli and Giulio Pozzi film single electrons building up fringes. They use a fine charged wire, a biprism, in place of slits. The paper is submitted in 1974 and printed in 1976.",
        he: "פייר ג׳ורג׳ו מרלי, ג׳אנפרנקו מיסירולי וג׳וליו פוצי מצלמים אלקטרונים בודדים שבונים פסים. במקום סדקים הם משתמשים בתיל טעון דק, דו־מנסרה. המאמר מוגש ב־1974 ונדפס ב־1976.",
      },
    },
    {
      year: "1986",
      title: { en: "True single photons", he: "פוטונים בודדים אמיתיים" },
      text: {
        en: "Philippe Grangier, Gérard Roger and Alain Aspect show that their source gives photons one at a time, and that these photons still interfere. Their two paths are the arms of an interferometer.",
        he: "פיליפ גרנז׳יה, ז׳ראר רוז׳ה ואלן אספה מראים שהמקור שלהם נותן פוטונים אחד אחד, ושהפוטונים האלה עדיין מתאבכים. שתי הדרכים שלהם הן הזרועות של אינטרפרומטר.",
      },
    },
    {
      year: "1988",
      title: { en: "Neutrons", he: "נייטרונים" },
      text: {
        en: "Anton Zeilinger and colleagues measure the double-slit pattern of cold neutrons, with fringes 73 micrometres apart at a distance of 5 m.",
        he: "אנטון ציילינגר ועמיתיו מודדים את דפוס שני הסדקים של נייטרונים קרים, עם מרווח של 73 מיקרומטר בין הפסים במרחק ⁦5 m⁩.",
      },
    },
    {
      year: "1989",
      title: { en: "The Hitachi film", he: "הסרט של היטאצ׳י" },
      text: {
        en: "Akira Tonomura's group records electrons with a counter that sees almost every one. Fewer than 1000 arrive each second, and the fringes take some 20 minutes to form.",
        he: "הקבוצה של אקירה טונומורה רושמת אלקטרונים במונה שרואה כמעט כל אחד מהם. פחות מ־1000 מגיעים בכל שנייה, ולפסים לוקח כ־20 דקות להיווצר.",
      },
    },
    {
      year: "1999",
      title: { en: "Molecules of 60 atoms", he: "מולקולות של 60 אטומים" },
      text: {
        en: "A group in Vienna sees the football-shaped carbon molecule C₆₀ diffract at a grating.",
        he: "קבוצה בווינה רואה עקיפה בסריג של ⁦C₆₀⁩, מולקולת פחמן בצורת כדורגל.",
      },
    },
    {
      year: "2002",
      title: { en: "Voted the most beautiful", he: "נבחר ליפה ביותר" },
      text: {
        en: "Readers of *Physics World* name the double slit with single electrons the most beautiful experiment in physics. It is the top choice with 20 votes, from more than 200 replies.",
        he: "קוראי *Physics World* בוחרים בסדק הכפול עם אלקטרונים בודדים כניסוי היפה ביותר בפיזיקה. הוא מגיע למקום הראשון עם 20 קולות, מתוך יותר מ־200 תשובות.",
      },
    },
    {
      year: "2026",
      title: { en: "Clusters of 7000 atoms", he: "צבירים של 7000 אטומים" },
      text: {
        en: "The Vienna group reports interference of sodium clusters with more than 7000 atoms and over 170,000 atomic mass units, about 8 nm across. As of December 2026 we found no heavier case. The set-up has three gratings made of laser light, not two slits.",
        he: "הקבוצה מווינה מדווחת על התאבכות של צבירי נתרן עם יותר מ־7000 אטומים ויותר מ־170,000 יחידות מסה אטומית, ברוחב ⁦8 nm⁩ בערך. נכון לדצמבר 2026 לא מצאנו מקרה כבד יותר. במערכת יש שלושה סריגים מאור לייזר, לא שני סדקים.",
      },
    },
  ],
  questions: [
    {
      question: {
        en: "What is the double-slit experiment in simple terms?",
        he: "מהו ניסוי שני הסדקים במילים פשוטות?",
      },
      answer: {
        en: "Light is sent through two narrow slits onto a screen. In place of two bright lines you see many bright and dark bands. They form because the light from the two slits adds up in some places and cancels in others, as waves do.",
        he: "שולחים אור דרך שני סדקים צרים אל מסך. במקום שני קווים בהירים רואים פסים רבים, בהירים וכהים. הם נוצרים כי האור משני הסדקים מתחזק במקומות מסוימים ומתבטל באחרים, כמו גלים.",
      },
    },
    {
      question: { en: "Does a photon go through both slits?", he: "האם פוטון עובר בשני הסדקים?" },
      answer: {
        en: "The wave that gives its chances of landing passes both, and you need both to predict the fringes. A detector at the slits only ever finds the whole photon at one of them, and then there are no fringes. What happens when nothing checks is a matter of interpretation.",
        he: "הגל שנותן את סיכויי הנחיתה שלו עובר בשניהם, וצריך את שניהם כדי לחזות את הפסים. גלאי ליד הסדקים מוצא תמיד את הפוטון השלם באחד מהם, ואז אין פסים. מה קורה כשדבר לא בודק הוא עניין של פרשנות.",
      },
    },
    {
      question: {
        en: "Does watching the double slit change the result?",
        he: "האם צפייה בשני הסדקים משנה את התוצאה?",
      },
      answer: {
        en: "Recording the path does. A person watching makes no difference. If any trace of the slit is left in a detector or in the surroundings, the fringes weaken or vanish, whether or not anybody reads it.",
        he: "רישום הדרך כן. אדם שצופה לא משנה דבר. אם נשארים עקבות כלשהם של הסדק בגלאי או בסביבה, הפסים נחלשים או נעלמים, בין שמישהו קורא אותם ובין שלא.",
      },
    },
    {
      question: {
        en: "What is the difference between single-slit and double-slit patterns?",
        he: "מה ההבדל בין הדפוס של סדק אחד לזה של שניים?",
      },
      answer: {
        en: "One slit gives a wide bright band with faint bands half as wide beside it. Two slits give many narrow, evenly spaced fringes inside that same wide band.",
        he: "סדק אחד נותן פס בהיר רחב, ולצדו פסים חלשים ברוחב של חצי ממנו. שני סדקים נותנים פסים צרים רבים במרווחים שווים, בתוך אותו פס רחב.",
      },
    },
    {
      question: {
        en: "Why don't we see fringes from two windows or two lamps?",
        he: "למה לא רואים פסים משני חלונות או משתי מנורות?",
      },
      answer: {
        en: "Their light is not in step, so the fringes shift too fast to see. The openings are also much too large and far apart: two windows 1 m apart would give fringes less than a thousandth of a millimetre per metre of distance.",
        he: "האור שלהם לא בקצב אחד, ולכן הפסים זזים מהר מכדי שיראו אותם. הפתחים גם גדולים ורחוקים זה מזה הרבה יותר מדי: שני חלונות במרחק ⁦1 m⁩ היו נותנים פסים של פחות מאלפית המילימטר לכל מטר של מרחק.",
      },
    },
  ],
  related: [
    "single-slit-diffraction",
    "constructive-interference",
    "destructive-interference",
    "diffraction-em",
    "huygens-principle",
    "coherence-length",
    "superposition-principle",
    "wavelength",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/4-3-double-slit-diffraction",
      label: {
        en: "Double-slit diffraction: fringes, envelope and missing orders",
        he: "עקיפה בסדק כפול: פסים, מעטפת וסדרים חסרים",
      },
      publisher: "OpenStax",
    },
    {
      url: "https://web.physics.ucsb.edu/~phys126/lipman/handouts/lightwave/young_light.pdf",
      label: {
        en: "Young's own words: the card experiment (1804) and the two slits (1807)",
        he: "במילים של יאנג: ניסוי הקלף (1804) ושני הסדקים (1807)",
      },
      publisher: "University of California, Santa Barbara",
    },
    {
      url: "https://www.gutenberg.org/ebooks/79490.txt.utf-8",
      label: {
        en: "Young's 1801 lecture On the Theory of Light and Colours, full text",
        he: "הרצאתו של יאנג מ־1801 על תורת האור והצבעים, הטקסט המלא",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://www.lindahall.org/about/news/scientist-of-the-day/thomas-young/",
      label: {
        en: "Thomas Young, and the doubt whether he did the two-slit version",
        he: "תומאס יאנג, והספק אם ביצע את הגרסה עם שני הסדקים",
      },
      publisher: "Linda Hall Library",
    },
    {
      url: "https://en.wikipedia.org/wiki/Young%27s_interference_experiment",
      label: { en: "Young's interference experiment", he: "ניסוי ההתאבכות של יאנג" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Fresnel/",
      label: {
        en: "Augustin Jean Fresnel and the prize on diffraction",
        he: "אוגוסטן ז׳אן פרנל והפרס על העקיפה",
      },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/G._I._Taylor",
      label: { en: "G. I. Taylor and the fringes in feeble light", he: "ג׳פרי טיילור והפסים באור חלש" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physicsworld.com/a/the-double-slit-experiment/",
      label: {
        en: "The double-slit experiment with electrons, with letters from Bologna and Hitachi",
        he: "ניסוי שני הסדקים עם אלקטרונים, עם מכתבים מבולוניה ומהיטאצ׳י",
      },
      publisher: "Physics World",
    },
    {
      url: "https://www.unicamp.br/~chibeni/textosdidaticos/jonsson-electron-diffraction-ajp-1974.pdf",
      label: {
        en: "Claus Jönsson, Electron Diffraction at Multiple Slits, in English",
        he: "קלאוס ינסון, עקיפת אלקטרונים בסדקים מרובים, באנגלית",
      },
      publisher: "American Journal of Physics, via Unicamp",
    },
    {
      url: "https://www.hitachi.com/rd/research/materials/quantum/doubleslit/index.html",
      label: { en: "Single electrons building up fringes", he: "אלקטרונים בודדים שבונים פסים" },
      publisher: "Hitachi",
    },
    {
      url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week1/GrangierSinglePhoton1986.pdf",
      label: {
        en: "Grangier, Roger and Aspect on single-photon interference (1986)",
        he: "גרנז׳יה, רוז׳ה ואספה על התאבכות של פוטון בודד (1986)",
      },
      publisher: "Europhysics Letters, via University of Illinois",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/0310095",
      label: {
        en: "An analysis of the 1988 neutron experiment, with its dimensions",
        he: "ניתוח של ניסוי הנייטרונים מ־1988, עם המידות שלו",
      },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1210.6243",
      label: {
        en: "Controlled double-slit electron diffraction (2012)",
        he: "עקיפת אלקטרונים מבוקרת בסדק כפול (2012)",
      },
      publisher: "arXiv",
    },
    {
      url: "https://academics.hamilton.edu/physics/smajor/Courses/290Guides/AJP000319bucky_ball_int.pdf",
      label: {
        en: "Quantum interference experiments with large molecules (2003)",
        he: "ניסויי התאבכות קוונטית עם מולקולות גדולות (2003)",
      },
      publisher: "American Journal of Physics, via Hamilton College",
    },
    {
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12823444/",
      label: {
        en: "Interference of sodium clusters with more than 7000 atoms (2026)",
        he: "התאבכות של צבירי נתרן עם יותר מ־7000 אטומים (2026)",
      },
      publisher: "Nature, via PubMed Central",
    },
    {
      url: "https://ideas.repec.org/a/nat/nature/v395y1998i6697d10.1038_25653.html",
      label: {
        en: "The which-way experiment with atoms (1998), abstract",
        he: "ניסוי ״באיזו דרך״ עם אטומים (1998), תקציר",
      },
      publisher: "Nature, via IDEAS",
    },
    {
      url: "https://en.wikipedia.org/wiki/Wave%E2%80%93particle_duality_relation",
      label: { en: "The limit on path knowledge and fringes", he: "הגבול על ידיעת הדרך ועל הפסים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physicsworld.com/a/the-most-beautiful-experiments-in-physics-as-chosen-by-real-physicists/",
      label: {
        en: "The most beautiful experiments in physics (2002)",
        he: "הניסויים היפים ביותר בפיזיקה (2002)",
      },
      publisher: "Physics World",
    },
    {
      url: "https://www.snexplores.org/blog/eureka-lab/measure-width-your-hair-laser-pointer",
      label: { en: "Measuring a hair with a laser pointer", he: "מדידת שערה בעזרת מצביע לייזר" },
      publisher: "Science News Explores",
    },
    {
      url: "https://www.gov.uk/government/publications/laser-radiation-safety-advice/laser-radiation-safety-advice",
      label: { en: "Laser classes and safety advice", he: "דרגות לייזר ועצות בטיחות" },
      publisher: "UK Government",
    },
  ],
};
