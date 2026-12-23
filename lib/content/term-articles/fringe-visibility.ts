import type { TermArticle } from "./types";

export const fringeVisibility: TermArticle = {
  seo: {
    title: { en: "Fringe Visibility: Definition, Formula and Examples", he: "נראות הפסים: הגדרה, נוסחה ודוגמאות" },
    description: {
      en: "Fringe visibility is the contrast of an interference pattern, from 0 to 1. The formula, what lowers it, how it measured a star, and its quantum meaning.",
      he: "נראות הפסים היא הניגודיות של תבנית התאבכות, מ־0 עד 1. הנוסחה, מה מוריד אותה, איך מדדו בעזרתה כוכב, ומה משמעותה הקוונטית.",
    },
  },
  definition: [
    {
      en: "Fringe visibility is a number from 0 to 1 that says how strong the contrast of interference fringes is. It is the brightest intensity minus the darkest, divided by their sum: $V = (I_{\\max} - I_{\\min})/(I_{\\max} + I_{\\min})$.",
      he: "נראות הפסים היא מספר מ־0 עד 1 שאומר כמה חזקה הניגודיות של פסי התאבכות. זו העוצמה הבהירה ביותר פחות הכהה ביותר, חלקי הסכום שלהן: $V = (I_{\\max} - I_{\\min})/(I_{\\max} + I_{\\min})$.",
    },
    {
      en: "At $V = 1$ the dark fringes are completely dark. At $V = 0$ there are no fringes, only even light. In between, the dark fringes are partly filled in: at $V = 0.5$ a dark fringe still has a third of the brightness of a bright one. Other names for the same number are *fringe contrast* and *interferometric visibility*.",
      he: "ב־$V = 1$ הפסים הכהים חשוכים לגמרי. ב־$V = 0$ אין פסים, רק אור אחיד. בין לבין הפסים הכהים מתמלאים בחלקם: ב־$V = 0.5$ עדיין יש לפס כהה שליש מהבהירות של פס בהיר. לאותו מספר קוראים גם *ניגודיות הפסים* ו*נראות אינטרפרומטרית*.",
    },
    {
      en: "[[person:albert-michelson|Albert Michelson]] gave this definition in a paper of 1891, with a use for it. A star is not quite a point, so its light makes slightly blurred fringes. The farther apart the two openings that collect the light, the weaker the fringes become, and the separation at which they vanish tells how large the star looks. The figure is that experiment, starting with the star on which it first worked.",
      he: "[[person:albert-michelson|אלברט מייקלסון]] נתן את ההגדרה הזאת במאמר מ־1891, ויחד איתה שימוש. כוכב אינו בדיוק נקודה, ולכן האור שלו יוצר פסים מעט מטושטשים. ככל ששני הפתחים שאוספים את האור רחוקים יותר זה מזה, הפסים נחלשים, והמרחק שבו הם נעלמים מגלה באיזה גודל הכוכב נראה. האיור הוא הניסוי הזה, והוא מתחיל בכוכב הראשון שבו הצליח.",
    },
    {
      scene: "StarVisibilityScene",
      caption: {
        en: "A star's fringes fade as the mirrors move apart. The dashed levels mark the brightest and darkest places, and the curve is the visibility they give. For a star 0.047 seconds of arc across, the size found for Betelgeuse in 1920, the fringes vanish at about 3 m.",
        he: "הפסים של כוכב דוהים כשהמראות מתרחקות זו מזו. הקווים המקווקווים מסמנים את המקום הבהיר ביותר ואת הכהה ביותר, והעקומה היא הנראות שהם נותנים. לכוכב שקוטרו ⁦0.047⁩ שניות קשת, הגודל שנמצא לביטלג׳וז ב־1920, הפסים נעלמים במרחק של כ־⁦3 m⁩.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How to work it out", he: "איך מחשבים אותה" },
      blocks: [
        {
          en: "Measure the brightness in the middle of a bright fringe and in the middle of the dark fringe beside it, take off any stray light, and put the two numbers into the formula. Fringes of 80 and 20 units have $V = 60/100 = 0.6$. The unit does not matter, because it cancels. Where the fringes sit under a broad envelope, as they do behind two slits, use neighbours, since the brightness itself changes across the screen.",
          he: "מודדים את הבהירות באמצע פס בהיר ובאמצע הפס הכהה שלידו, מפחיתים אור תועה אם יש, ומציבים את שני המספרים בנוסחה. לפסים של 80 ושל 20 יחידות $V = 60/100 = 0.6$. היחידה אינה חשובה, כי היא מצטמצמת. כשהפסים יושבים בתוך מעטפת רחבה, כמו מאחורי שני סדקים, השתמשו בפסים שכנים, כי הבהירות עצמה משתנה לאורך המסך.",
        },
        {
          en: "The number says nothing about how far apart the fringes are. Spacing depends on wavelength and geometry, visibility on how well the waves match.",
          he: "המספר אינו אומר דבר על המרחק בין הפסים. המרחק תלוי באורך הגל ובגאומטריה, הנראות תלויה במידת ההתאמה בין הגלים.",
        },
      ],
    },
    {
      title: { en: "What makes fringes fade", he: "מה גורם לפסים לדהות" },
      blocks: [
        {
          en: "**Unequal beams.** Two waves of different strength cannot cancel completely. If one carries a tenth of the other's intensity, $V$ is at most 0.57. That is still easy to see: even a beam a hundred times weaker than its partner makes fringes with $V = 0.2$.",
          he: "**אלומות לא שוות.** שני גלים בעוצמות שונות אינם יכולים לבטל זה את זה לגמרי. אם אחד מהם נושא עשירית מהעוצמה של האחר, $V$ היא לכל היותר ⁦0.57⁩. את זה עדיין קל לראות: אפילו אלומה חלשה פי מאה מבת הזוג שלה יוצרת פסים עם $V = 0.2$.",
        },
        {
          en: "**A wide source.** Every point of a lamp or a star makes its own set of fringes, each a little shifted. Added together they blur. This is why a double slit needs a narrow source, and why visibility can measure the size of a star.",
          he: "**מקור רחב.** כל נקודה במנורה או בכוכב יוצרת מערכת פסים משלה, וכל מערכת מוסטת מעט. כשהן מתחברות הן מיטשטשות. לכן סדק כפול זקוק למקור צר, ולכן הנראות יכולה למדוד את גודלו של כוכב.",
        },
        {
          en: "**Mixed wavelengths.** Each wavelength has its own spacing, so the sets drift out of step away from the middle. How large a path difference the fringes survive is the [[term:coherence-length|coherence length]] of the light.",
          he: "**תערובת של אורכי גל.** לכל אורך גל יש מרחק משלו בין הפסים, ולכן המערכות יוצאות מהקצב ככל שמתרחקים מהאמצע. הפרש הדרכים הגדול ביותר שהפסים שורדים הוא [[term:coherence-length|אורך הקוהרנטיות]] של האור.",
        },
        {
          en: "**Shaking.** If the pattern moves while it is being recorded, bright and dark are averaged. Moving air and a trembling table are the usual causes.",
          he: "**רעידות.** אם התבנית זזה בזמן שמצלמים אותה, הבהיר והכהה מתמצעים. הסיבות הרגילות הן אוויר בתנועה ושולחן רועד.",
        },
        {
          en: "**A record of the path.** If anything keeps track of which way each particle went, the fringes weaken, even with a perfect source and a steady table. This cause belongs to quantum physics and has a section of its own below.",
          he: "**רישום של המסלול.** אם משהו עוקב אחרי הדרך שבה עבר כל חלקיק, הפסים נחלשים, גם כשהמקור מושלם והשולחן יציב. הסיבה הזאת שייכת לפיזיקה הקוונטית, ויש לה סעיף משלה בהמשך.",
        },
        {
          en: "For two beams of equal strength, the visibility is equal to the *degree of coherence* of the light, a quantity with which Frits Zernike put the subject on a firm footing in 1938. Measuring the contrast of fringes is how coherence is measured.",
          he: "בשתי אלומות שוות עוצמה, הנראות שווה ל*דרגת הקוהרנטיות* של האור, גודל שבעזרתו העמיד פריץ זרניקה את הנושא על בסיס מוצק ב־1938. מדידת הניגודיות של פסים היא הדרך למדוד קוהרנטיות.",
        },
      ],
    },
    {
      title: { en: "Measuring a star with fringes", he: "למדוד כוכב בעזרת פסים" },
      blocks: [
        {
          en: "[[person:hippolyte-fizeau|Hippolyte Fizeau]] suggested in 1868 that fringes could give the sizes of stars. Michelson worked out how, and in 1891 used two slits over a telescope to measure the moons of Jupiter. Stars are far smaller to the eye, and need openings metres apart.",
          he: "[[person:hippolyte-fizeau|איפוליט פיזו]] הציע ב־1868 שפסים יוכלו לתת את הגדלים של כוכבים. מייקלסון מצא איך, וב־1891 השתמש בשני סדקים מעל טלסקופ כדי למדוד את הירחים של צדק. כוכבים נראים לעין קטנים הרבה יותר, ודורשים פתחים במרחק של מטרים זה מזה.",
        },
        {
          en: "In 1920 he and Francis Pease fixed a steel beam 20 feet long across the front of the 100-inch telescope on Mount Wilson, with mirrors at both ends that sent the starlight in. The inner mirrors stayed where they were, so the fringes kept a spacing of 0.02 mm while the outer ones were moved. On 13 December they pointed it at Betelgeuse. At a separation of 121 inches, 3.07 m, they could find no fringes. They checked the instrument on another star, where the fringes were there. Taking a wavelength of 575 nm, that gave a diameter of 0.047 seconds of arc, within ten percent. It was the first time that anyone had measured the size of a star other than the Sun.",
          he: "ב־1920 קיבעו הוא ופרנסיס פיז קורת פלדה באורך 20 רגל לרוחב החזית של הטלסקופ בן 100 האינץ׳ בהר וילסון, ובשני קצותיה מראות ששלחו פנימה את אור הכוכב. המראות הפנימיות נשארו במקומן, ולכן המרחק בין הפסים נשאר ⁦0.02 mm⁩ כשהחיצוניות הוזזו. ב־13 בדצמבר הם כיוונו אותו לביטלג׳וז. במרחק של 121 אינץ׳, ⁦3.07 m⁩, לא מצאו פסים. הם בדקו את המכשיר על כוכב אחר, ושם הפסים היו. באורך גל של ⁦575 nm⁩ זה נתן קוטר של ⁦0.047⁩ שניות קשת, בדיוק של עשרה אחוזים. זו הייתה הפעם הראשונה שמישהו מדד את גודלו של כוכב מלבד השמש.",
        },
        {
          en: "With the distance accepted at the time, the diameter came to 240 million miles, which they compared with the orbit of Mars. The angle comes straight from the fringes. The size in miles is only as good as the distance.",
          he: "לפי המרחק שהיה מקובל אז, הקוטר יצא 240 מיליון מייל, והם השוו אותו למסלול של מאדים. הזווית מתקבלת ישירות מהפסים. הגודל במיילים טוב רק כמו הידיעה של המרחק.",
        },
        {
          en: "[[term:interferometer|Interferometers]] with telescopes tens or hundreds of metres apart work on this principle today. They record the visibility at many separations and directions, and from the whole set the shape of the source is worked out.",
          he: "[[term:interferometer|אינטרפרומטרים]] שהטלסקופים שלהם נמצאים במרחק עשרות או מאות מטרים זה מזה פועלים היום לפי אותו עיקרון. הם רושמים את הנראות במרחקים ובכיוונים רבים, ומכל המדידות יחד מחשבים את צורת המקור.",
        },
      ],
    },
    {
      title: { en: "Visibility in quantum physics", he: "נראות בפיזיקה הקוונטית" },
      blocks: [
        {
          en: "With single photons, electrons or molecules there is no brightness, only counts. The definition stays the same, with the highest and lowest chance of a hit in place of the intensities. An interference experiment is often judged by this one number: 94 % for single photons in a French experiment of 2006, 47 % for molecules of 70 carbon atoms in Vienna in 2004.",
          he: "כשמדובר בפוטונים, באלקטרונים או במולקולות בודדים אין בהירות, רק ספירות. ההגדרה נשארת זהה, וההסתברות הגבוהה ביותר והנמוכה ביותר לפגיעה באות במקום העוצמות. לעיתים קרובות שופטים ניסוי התאבכות לפי המספר היחיד הזה: ⁦94 %⁩ לפוטונים בודדים בניסוי צרפתי מ־2006, ‏⁦47 %⁩ למולקולות של 70 אטומי פחמן בווינה ב־2004.",
        },
        {
          en: "Here visibility measures something new, how far the possible paths are truly indistinguishable. If the path of a particle can be told with a certainty described by $D$, which runs from 0 to 1, then $D^2 + V^2 \\le 1$. [[term:which-path-information|Which-path information]] and fringes share one budget.",
          he: "כאן הנראות מודדת דבר חדש: עד כמה המסלולים האפשריים באמת אינם ניתנים להבחנה. אם אפשר לומר מהו המסלול של חלקיק במידת ודאות שמתאר $D$, מ־0 עד 1, אז $D^2 + V^2 \\le 1$. ל[[term:which-path-information|מידע על המסלול]] ולפסים יש תקציב אחד משותף.",
        },
        {
          scene: "WhichPathScene",
          caption: {
            en: "What a record of the path leaves of the fringes. As D rises the dark fringes fill and the point slides down the quarter circle to V = 0. Everything else in this experiment is perfect: the path record alone removes the fringes.",
            he: "מה שרישום של המסלול משאיר מהפסים. כש־⁦D⁩ עולה, הפסים הכהים מתמלאים והנקודה מחליקה במורד רבע המעגל אל ⁦V = 0⁩. כל השאר בניסוי הזה מושלם: רישום המסלול לבדו מסלק את הפסים.",
          },
        },
        {
          en: "Noise can only lower $V$, so a real experiment lies on the quarter circle or inside it. A high visibility therefore proves something: the paths of those particles cannot have been well known to anything in their surroundings. [[/quantum/the-double-slit-one-at-a-time|The topic page]] shows where the limit comes from, and the [[/play/matter-wave-lab|Matter Wave Lab]] lets you test it.",
          he: "רעש יכול רק להוריד את $V$, ולכן ניסוי אמיתי נמצא על רבע המעגל או בתוכו. נראות גבוהה מוכיחה אפוא משהו: שום דבר בסביבה של החלקיקים האלה לא יכול היה לדעת היטב את המסלולים שלהם. [[/quantum/the-double-slit-one-at-a-time|פרק הסדק הכפול]] מראה מאין מגיע הגבול, וב[[/play/matter-wave-lab|מעבדת גלי החומר]] אפשר לבדוק אותו.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}",
      text: {
        en: "The definition: intensity of a bright fringe and of the dark fringe beside it. For single particles, use the chances of a hit.",
        he: "ההגדרה: העוצמה של פס בהיר ושל הפס הכהה שלידו. לחלקיקים בודדים, השתמשו בהסתברויות לפגיעה.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "I = \\bar I\\,(1 + V\\cos\\varphi)",
      text: {
        en: "Brightness of a fringe pattern with visibility V. Ī is the average brightness and φ the phase difference between the two waves.",
        he: "הבהירות של תבנית פסים בנראות ⁦V⁩. ‏⁦Ī⁩ היא הבהירות הממוצעת ו־⁦φ⁩ הוא הפרש המופע בין שני הגלים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "interference" },
    },
    {
      tex: "V = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}\\,|\\gamma|",
      text: {
        en: "Two beams of intensities I₁ and I₂. |γ| is the degree of coherence, 1 for waves that keep perfect step. With equal beams V = |γ|.",
        he: "שתי אלומות בעוצמות ⁦I₁⁩ ו־⁦I₂⁩. ‏⁦|γ|⁩ היא דרגת הקוהרנטיות, 1 לגלים ששומרים על קצב מושלם. באלומות שוות ⁦V = |γ|⁩.",
      },
    },
    {
      tex: "\\theta = 1.22\\,\\frac{\\lambda}{B}",
      text: {
        en: "Angular diameter of an evenly bright round star whose fringes first vanish when the mirrors are a distance B apart.",
        he: "הקוטר הזוויתי של כוכב עגול ובהיר באופן אחיד, שהפסים שלו נעלמים לראשונה כשהמרחק בין המראות הוא ⁦B⁩.",
      },
    },
    {
      tex: "D^2 + V^2 \\le 1",
      text: {
        en: "The quantum limit: D says how well the path of each particle can be known.",
        he: "הגבול הקוונטי: ⁦D⁩ אומרת עד כמה אפשר לדעת את המסלול של כל חלקיק.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
  ],
  table: {
    title: { en: "Fringe visibilities that were measured", he: "ערכי נראות שנמדדו" },
    intro: {
      en: "Published values. They depend on the apparatus as much as on what was sent through it.",
      he: "ערכים שפורסמו. הם תלויים במכשיר לא פחות מאשר במה שנשלח דרכו.",
    },
    header: [
      { en: "What made the fringes", he: "מה יצר את הפסים" },
      { en: "Where and when", he: "היכן ומתי" },
      { en: "Visibility V", he: "הנראות ⁦V⁩" },
    ],
    rows: [
      [{ en: "Photons sorted by a quantum eraser", he: "פוטונים שמוינו במחק קוונטי" }, { en: "Vienna, experiment of 2007", he: "וינה, ניסוי מ־2007" }, "0.95"],
      [{ en: "Single photons, two separate paths", he: "פוטונים בודדים, שני מסלולים נפרדים" }, { en: "Cachan and Orsay, 2006", he: "קאשאן ואורסה, 2006" }, "0.94"],
      [{ en: "Atoms, paths 1.3 µm apart", he: "אטומים, מסלולים במרחק ⁦1.3 µm⁩" }, { en: "Konstanz, 1998", he: "קונסטנץ, 1998" }, "0.75"],
      [{ en: "Atoms, paths 3.1 µm apart", he: "אטומים, מסלולים במרחק ⁦3.1 µm⁩" }, { en: "Konstanz, 1998", he: "קונסטנץ, 1998" }, "0.44"],
      [{ en: "C₇₀ molecules, not heated", he: "מולקולות ⁦C₇₀⁩, ללא חימום" }, { en: "Vienna, 2004", he: "וינה, 2004" }, "0.47"],
      [{ en: "C₇₀ molecules, heated with 3 W of laser light", he: "מולקולות ⁦C₇₀⁩, חימום ב־⁦3 W⁩ של אור לייזר" }, { en: "Vienna, 2004", he: "וינה, 2004" }, "0.29"],
      [{ en: "C₇₀ molecules, heated with 6 W", he: "מולקולות ⁦C₇₀⁩, חימום ב־⁦6 W⁩" }, { en: "Vienna, 2004", he: "וינה, 2004" }, "0.07"],
      [{ en: "Light of Betelgeuse, mirrors 3.07 m apart", he: "האור של ביטלג׳וז, מראות במרחק ⁦3.07 m⁩" }, { en: "Mount Wilson, 1920", he: "הר וילסון, 1920" }, { en: "no fringes seen", he: "לא נראו פסים" }],
    ],
  },
  timeline: [
    {
      year: "1868",
      title: { en: "Fizeau's suggestion", he: "ההצעה של פיזו" },
      text: {
        en: "[[person:hippolyte-fizeau|Fizeau]] proposes that the blurring of fringes could measure the sizes of stars.",
        he: "[[person:hippolyte-fizeau|פיזו]] מציע שטשטוש של פסים יוכל למדוד את הגדלים של כוכבים.",
      },
    },
    {
      year: "1890–1891",
      title: { en: "Michelson defines visibility", he: "מייקלסון מגדיר את הנראות" },
      text: {
        en: "[[person:albert-michelson|Michelson]] works out how fringes fade for sources of different shapes. His second paper defines the visibility as the difference between a maximum and the minimum beside it, divided by their sum. In 1891 he measures the moons of Jupiter.",
        he: "[[person:albert-michelson|מייקלסון]] מחשב איך פסים דוהים במקורות בצורות שונות. המאמר השני שלו מגדיר את הנראות כהפרש בין מקסימום למינימום שלידו, חלקי הסכום שלהם. ב־1891 הוא מודד את הירחים של צדק.",
      },
    },
    {
      year: "1920",
      title: { en: "The size of a star", he: "גודלו של כוכב" },
      text: {
        en: "On 13 December Michelson and Pease find that the fringes of Betelgeuse vanish at 121 inches. The result is published in 1921.",
        he: "ב־13 בדצמבר מוצאים מייקלסון ופיז שהפסים של ביטלג׳וז נעלמים ב־121 אינץ׳. התוצאה מתפרסמת ב־1921.",
      },
    },
    {
      year: "1934–1938",
      title: { en: "Coherence", he: "קוהרנטיות" },
      text: {
        en: "Pieter van Cittert and then Frits Zernike connect the shape of a distant source with the visibility of its fringes in a general theorem.",
        he: "פיטר ון סיטרט ואחריו פריץ זרניקה קושרים במשפט כללי בין צורתו של מקור רחוק לנראות הפסים שלו.",
      },
    },
    {
      year: "1988–1996",
      title: { en: "A limit with a quantum meaning", he: "גבול עם משמעות קוונטית" },
      text: {
        en: "Greenberger and Yasin, then Jaeger, Shimony and Vaidman, and then Englert show how the visibility of single-particle fringes limits what can be known about the path.",
        he: "גרינברגר ויאסין, אחריהם ייגר, שמעוני וויידמן, ואחריהם אנגלרט מראים איך נראות הפסים של חלקיקים בודדים מגבילה את מה שאפשר לדעת על המסלול.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the formula for fringe visibility?", he: "מהי הנוסחה לנראות הפסים?" },
      answer: {
        en: "V = (I_max − I_min)/(I_max + I_min), the difference between the brightest and darkest intensity divided by their sum.",
        he: "⁦V = (I_max − I_min)/(I_max + I_min)⁩, ההפרש בין העוצמה הבהירה ביותר לכהה ביותר, חלקי הסכום שלהן.",
      },
    },
    {
      question: { en: "What does a visibility of 1 or 0 mean?", he: "מה פירוש נראות של 1 או של 0?" },
      answer: {
        en: "1 means perfect fringes: the dark places get no light at all. 0 means no fringes: the light is even.",
        he: "1 פירושו פסים מושלמים: למקומות הכהים לא מגיע אור בכלל. 0 פירושו שאין פסים: האור אחיד.",
      },
    },
    {
      question: { en: "What reduces fringe visibility?", he: "מה מוריד את נראות הפסים?" },
      answer: {
        en: "Beams of unequal strength, a source that is too wide, a mixture of wavelengths, vibration, stray light, and any record of which path each particle took.",
        he: "אלומות בעוצמות לא שוות, מקור רחב מדי, תערובת של אורכי גל, רעידות, אור תועה, וכל רישום של המסלול שבו עבר כל חלקיק.",
      },
    },
    {
      question: { en: "Is visibility the same as coherence?", he: "האם נראות היא אותו דבר כמו קוהרנטיות?" },
      answer: {
        en: "For two beams of equal intensity it is equal to the degree of coherence. With unequal beams the visibility is lower, even if the light is perfectly coherent.",
        he: "בשתי אלומות שוות עוצמה היא שווה לדרגת הקוהרנטיות. באלומות לא שוות הנראות נמוכה יותר, גם כשהאור קוהרנטי לחלוטין.",
      },
    },
    {
      question: { en: "How did fringes give the diameter of Betelgeuse?", he: "איך נתנו הפסים את הקוטר של ביטלג׳וז?" },
      answer: {
        en: "Its fringes vanished with the mirrors 3.07 m apart. For a round disc and light of 575 nm this happens when the disc is 1.22 × 575 nm / 3.07 m wide, an angle of 0.047 seconds of arc.",
        he: "הפסים שלו נעלמו כשהמראות היו במרחק ⁦3.07 m⁩ זו מזו. בדסקה עגולה ובאור של ⁦575 nm⁩ זה קורה כשהרוחב הזוויתי של הדסקה הוא ⁦1.22 × 575 nm / 3.07 m⁩, זווית של ⁦0.047⁩ שניות קשת.",
      },
    },
  ],
  related: [
    "coherence-length",
    "interferometer",
    "which-path-information",
    "double-slit-diffraction",
    "constructive-interference",
    "destructive-interference",
    "matter-wave-interferometry",
    "complementarity",
  ],
  links: [
    {
      url: "https://iopscience.iop.org/article/10.1086/120291/pdf",
      label: { en: "A. A. Michelson, Visibility of Interference-Fringes in the Focus of a Telescope (1891)", he: "א׳ א׳ מייקלסון, נראות של פסי התאבכות במוקד של טלסקופ (1891)" },
      publisher: "Publications of the Astronomical Society of the Pacific",
    },
    {
      url: "https://galileo-unbound.blog/wp-content/uploads/2023/11/michelson1921.pdf",
      label: { en: "Michelson and Pease, Measurement of the Diameter of α Orionis with the Interferometer (1921)", he: "מייקלסון ופיז, מדידת הקוטר של ⁦α Orionis⁩ באינטרפרומטר (1921)" },
      publisher: "Astrophysical Journal, via Galileo Unbound",
    },
    {
      url: "https://arxiv.org/abs/astro-ph/0307036",
      label: { en: "J. D. Monnier, Optical Interferometry in Astronomy, a review with the early history", he: "ג׳ ד׳ מונייה, אינטרפרומטריה אופטית באסטרונומיה, סקירה עם ההיסטוריה המוקדמת" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Interferometric_visibility",
      label: { en: "Interferometric visibility, with the formula for unequal beams", he: "נראות אינטרפרומטרית, עם הנוסחה לאלומות לא שוות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Van_Cittert%E2%80%93Zernike_theorem",
      label: { en: "The van Cittert–Zernike theorem", he: "משפט ון סיטרט–זרניקה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.2154",
      label: { en: "B.-G. Englert, Fringe Visibility and Which-Way Information (1996), abstract", he: "ב׳־ג׳ אנגלרט, נראות הפסים ומידע על הדרך (1996), תקציר" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/0610241",
      label: { en: "Wheeler's delayed-choice experiment with single photons (2006)", he: "ניסוי הבחירה המושהית של וילר בפוטונים בודדים (2006)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1206.6578",
      label: { en: "Quantum erasure with causally disconnected choice (2013)", he: "מחיקה קוונטית עם בחירה מנותקת סיבתית (2013)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1407.2930",
      label: { en: "Ma, Kofler and Zeilinger, a review that gives the Konstanz visibilities", he: "מא, קופלר וציילינגר, סקירה שמביאה את ערכי הנראות מקונסטנץ" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/0402146",
      label: { en: "Decoherence of matter waves by thermal emission of radiation (2004)", he: "דה־קוהרנטיות של גלי חומר בגלל פליטה תרמית של קרינה (2004)" },
      publisher: "arXiv",
    },
  ],
};
