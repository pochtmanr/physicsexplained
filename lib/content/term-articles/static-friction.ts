import type { TermArticle } from "./types";

export const staticFriction: TermArticle = {
  seo: {
    title: { en: "Static Friction: Definition, Formula and Angle of Repose", he: "חיכוך סטטי: הגדרה, נוסחה וזווית המנוחה" },
    description: {
      en: "Static friction is the force that keeps a resting body from sliding. Its limit, the coefficient, the angle of repose, and why it grows with time at rest.",
      he: "חיכוך סטטי הוא הכוח שמונע מגוף במנוחה להחליק. הגבול שלו, המקדם, זווית המנוחה, ולמה הוא גדל עם זמן המנוחה.",
    },
  },
  definition: [
    {
      en: "Static friction is the force that keeps two touching surfaces from starting to slide. It is as large as it needs to be and no larger: push a heavy cupboard gently and it answers gently, push harder and it answers harder, until it can give no more and the cupboard moves.",
      he: "חיכוך סטטי הוא הכוח שמונע משני משטחים שנוגעים זה בזה להתחיל להחליק. הוא גדול בדיוק כמה שצריך ולא יותר: דחפו ארון כבד בעדינות והוא עונה בעדינות, דחפו חזק יותר והוא עונה חזק יותר, עד שאין לו עוד מה לתת והארון זז.",
    },
    {
      en: "That largest value is proportional to the [[term:normal-force|normal force]] $N$ pressing the surfaces together. The constant is the coefficient of static friction $\\mu_s$, and the rule is an inequality, $f_s \\le \\mu_s N$. A 10 kg wooden box on a wooden floor, with $\\mu_s = 0.5$, can be held by any friction from zero to 49 N.",
      he: "הערך הגדול ביותר הזה פרופורציוני ל[[term:normal-force|כוח הנורמלי]] $N$ שמצמיד את המשטחים. הקבוע הוא מקדם החיכוך הסטטי $\\mu_s$, והכלל הוא אי־שוויון, $f_s \\le \\mu_s N$. ארגז עץ של ⁦10 kg⁩ על רצפת עץ, עם $\\mu_s = 0.5$, יכול להיות מוחזק בכל חיכוך שבין אפס ל־⁦49 N⁩.",
    },
    {
      en: "A slope shows the threshold best. Tilt a board with a block on it. The pull along the board grows, static friction grows with it, and at one definite angle it reaches its limit.",
      he: "שיפוע מראה את הסף הכי טוב. הטו לוח שמונח עליו גוף. המשיכה לאורך הלוח גדלה, החיכוך הסטטי גדל איתה, ובזווית אחת מוגדרת הוא מגיע לגבול שלו.",
    },
    {
      scene: "FrictionRampScene",
      caption: {
        en: "Below one angle the block holds; above it, it slides. The arrow up the slope is friction, the arrow down it the pull of gravity. They grow together until the ramp reaches the dashed line, and the mass of the block plays no part.",
        he: "מתחת לזווית אחת הגוף מוחזק; מעליה הוא מחליק. החץ במעלה השיפוע הוא החיכוך, והחץ במורד השיפוע הוא המשיכה של הכבידה. הם גדלים יחד עד שהמישור מגיע לקו המקווקו, ולמסת הגוף אין שום תפקיד.",
      },
    },
    {
      en: "The angle is called the angle of repose, and it obeys $\\tan\\theta_c = \\mu_s$. A protractor and a plank are all you need to measure a coefficient. For wood on wood it is about 27 degrees.",
      he: "הזווית הזאת נקראת זווית המנוחה, והיא מקיימת $\\tan\\theta_c = \\mu_s$. מד זווית וקרש הם כל מה שצריך כדי למדוד מקדם. לעץ על עץ היא בערך 27 מעלות.",
    },
  ],
  sections: [
    {
      title: { en: "The mistake of writing f = μN", he: "הטעות שבכתיבת ⁦f = μN⁩" },
      blocks: [
        {
          en: "The commonest error with static friction is to use the limit as if it were the force. A book on a level table has a limit of perhaps 5 N, but the friction on it is zero, because nothing pulls it sideways. To find static friction, first ask what force is needed to keep the body still. Then check that it is below $\\mu_s N$.",
          he: "הטעות הנפוצה ביותר בחיכוך סטטי היא להשתמש בגבול כאילו הוא הכוח עצמו. לספר על שולחן אופקי יש גבול של ⁦5 N⁩, נניח, אבל החיכוך עליו הוא אפס, כי שום דבר לא מושך אותו הצידה. כדי למצוא את החיכוך הסטטי, שאלו קודם איזה כוח דרוש כדי שהגוף יישאר במקומו. אחר כך בדקו שהוא קטן מ־$\\mu_s N$.",
        },
        {
          en: "The same goes for a parked car. On a slope of 10 degrees a car of 1,200 kg needs 2,040 N along the road to stay where it is, and the tyres supply just that, although on dry concrete they could give more than five times as much.",
          he: "כך גם במכונית חונה. בשיפוע של 10 מעלות מכונית של ⁦1,200 kg⁩ צריכה ⁦2,040 N⁩ לאורך הכביש כדי להישאר במקומה, והצמיגים מספקים בדיוק את זה, אף שעל בטון יבש הם היו יכולים לתת יותר מפי חמישה.",
        },
      ],
    },
    {
      title: { en: "Sand piles and scree", he: "ערימות חול ומדרונות של אבנים" },
      blocks: [
        {
          en: "Pour dry sand on the floor and the heap stops getting steeper at about 34 degrees. Grains on a steeper side roll and slide down until the slope is back at that angle. Crushed stone, with its sharp corners, stands at 45 degrees, and wheat at 27.",
          he: "שפכו חול יבש על הרצפה, והערימה מפסיקה להיעשות תלולה יותר בערך ב־34 מעלות. בצד תלול יותר הגרגרים מתגלגלים ומחליקים למטה עד שהשיפוע חוזר לזווית הזאת. חצץ גרוס, עם הפינות החדות שלו, עומד ב־45 מעלות, וחיטה ב־27.",
        },
        {
          en: "For a heap the angle depends on more than the friction between two grains: their shape makes them interlock. Damp helps too, as every builder of sandcastles knows. Wet sand can stand at 45 degrees.",
          he: "בערימה הזווית תלויה לא רק בחיכוך בין שני גרגרים: הצורה שלהם גורמת להם להשתלב זה בזה. גם לחות עוזרת, כמו שיודע כל מי שבנה ארמון בחול. חול רטוב יכול לעמוד ב־45 מעלות.",
        },
      ],
    },
    {
      title: { en: "Friction that grows while you wait", he: "חיכוך שגדל בזמן שמחכים" },
      blocks: [
        {
          en: "In 1779 [[person:charles-augustin-de-coulomb|Coulomb]] loaded a wooden sledge with some 800 kilograms, let it rest, and measured the pull that started it. Then he did it again after a longer rest. With elm on elm the pull more than doubled in the first ten seconds and then stayed the same. With iron on oak it was still rising after four days.",
          he: "ב־1779 העמיס [[person:charles-augustin-de-coulomb|קולון]] על מזחלת עץ כ־800 קילוגרם, נתן לה לנוח, ומדד את המשיכה שהזיזה אותה. אחר כך חזר על כך אחרי מנוחה ארוכה יותר. בעץ בוקיצה על עץ בוקיצה המשיכה גדלה יותר מפי שניים בעשר השניות הראשונות, ואז לא השתנתה עוד. בברזל על עץ אלון היא המשיכה לעלות גם אחרי ארבעה ימים.",
        },
        {
          scene: "StaticRestScene",
          caption: {
            en: "The longer the sledge rests, the harder it is to start. Open circles are Coulomb's own readings. Set the pull to 30% of the load and give the elm sledge half a second, then ten seconds. Iron on oak goes on gaining for days, and iron on iron gains nothing.",
            he: "ככל שהמזחלת נחה יותר, קשה יותר להזיז אותה. העיגולים הריקים הם המדידות של קולון עצמו. קבעו את המשיכה ל־30% מהעומס ותנו למזחלת הבוקיצה חצי שנייה, ואחר כך עשר שניות. ברזל על אלון ממשיך להתחזק במשך ימים, וברזל על ברזל לא מרוויח דבר.",
          },
        },
        {
          en: "The cause lies in the few spots where the surfaces truly touch. Under load they creep, slowly spreading, and the contact strengthens. In 1994 two geophysicists watched it under a microscope, through transparent blocks: the contact area grew in step with the logarithm of time. They worked for an earthquake laboratory. A fault that has been locked for centuries is a very long rest.",
          he: "הסיבה נמצאת בנקודות המעטות שבהן המשטחים באמת נוגעים. תחת עומס הן זוחלות ומתפשטות לאט, והמגע מתחזק. ב־1994 שני גאופיזיקאים צפו בזה במיקרוסקופ, דרך גופים שקופים: שטח המגע גדל ביחס ישר ללוגריתם של הזמן. הם עבדו במעבדה לחקר רעידות אדמה. שבר גאולוגי שנעול כבר מאות שנים הוא מנוחה ארוכה מאוד.",
        },
        {
          en: "So $\\mu_s$ is not quite a constant. A table gives the value for clean, dry surfaces after an ordinary wait.",
          he: "לכן $\\mu_s$ הוא לא ממש קבוע. בטבלאות נותנים את הערך למשטחים נקיים ויבשים, אחרי המתנה רגילה.",
        },
      ],
    },
    {
      title: { en: "Grip without sliding", he: "אחיזה בלי החלקה" },
      blocks: [
        {
          en: "Walking, driving and climbing all run on static friction. The rubber of a rolling tyre is at rest where it meets the road, so it holds with the static coefficient, about 1.0 on dry concrete. Lock the wheels and it slides, with about 0.7. From 100 km/h that means 56 metres to stop, not 39. An anti-lock brake exists to keep the tyre on the static side of the threshold.",
          he: "הליכה, נהיגה וטיפוס, כולם נשענים על חיכוך סטטי. הגומי של צמיג מתגלגל נמצא במנוחה במקום שבו הוא פוגש את הכביש, ולכן הוא נאחז לפי המקדם הסטטי, בערך 1.0 על בטון יבש. נעלו את הגלגלים והוא מחליק, עם 0.7 בערך. ממהירות של ⁦100 km/h⁩ פירוש הדבר 56 מטרים עד לעצירה, ולא 39. מערכת למניעת נעילת הגלגלים (⁦ABS⁩) קיימת כדי להשאיר את הצמיג בצד הסטטי של הסף.",
        },
        {
          en: "Static friction does no harm to an engine either. Where nothing slides, no heat is made and almost nothing wears.",
          he: "גם למנוע חיכוך סטטי לא מזיק. במקום שבו שום דבר לא מחליק לא נוצר חום, וכמעט שום דבר לא נשחק.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f_s \\le \\mu_s N",
      text: { en: "Static friction has any value from zero up to this limit.", he: "לחיכוך הסטטי יש כל ערך בין אפס לגבול הזה." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "\\tan\\theta_c = \\mu_s",
      text: { en: "The angle of repose: the steepest slope on which a body stays at rest.", he: "זווית המנוחה: השיפוע התלול ביותר שבו גוף נשאר במנוחה." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "f_s = m g\\sin\\theta",
      text: { en: "On a slope gentler than that, friction equals the pull of gravity along it.", he: "בשיפוע מתון מזה, החיכוך שווה למשיכה של הכבידה לאורך השיפוע." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "a_{\\max} = \\mu_s g",
      text: {
        en: "The hardest a car can brake or speed up on a level road, if every wheel is on the edge of slipping.",
        he: "התאוצה או הבלימה החזקה ביותר של מכונית בכביש אופקי, אם כל הגלגלים נמצאים על סף החלקה.",
      },
    },
  ],
  table: {
    title: { en: "Static coefficient and angle of repose", he: "המקדם הסטטי וזווית המנוחה" },
    intro: {
      en: "The angle is worked out from the coefficient, tan θ = μ. Coefficients from OpenStax, University Physics.",
      he: "הזווית מחושבת מהמקדם, ⁦tan θ = μ⁩. המקדמים מתוך OpenStax, University Physics.",
    },
    header: [
      { en: "Surfaces", he: "המשטחים" },
      { en: "Static coefficient", he: "מקדם סטטי" },
      { en: "Steepest slope that holds", he: "השיפוע התלול ביותר שמחזיק" },
    ],
    rows: [
      [
        { en: "Rubber on dry concrete", he: "גומי על בטון יבש" },
        "1.0",
        "45°",
      ],
      [
        { en: "Steel on steel, dry", he: "פלדה על פלדה, יבש" },
        "0.6",
        "31°",
      ],
      [
        { en: "Wood on wood", he: "עץ על עץ" },
        "0.5",
        "27°",
      ],
      [
        { en: "Steel on steel, oiled", he: "פלדה על פלדה, משומן" },
        "0.05",
        "2.9°",
      ],
      [
        { en: "Steel on ice", he: "פלדה על קרח" },
        "0.04",
        "2.3°",
      ],
      [
        { en: "Teflon on steel", he: "טפלון על פלדה" },
        "0.04",
        "2.3°",
      ],
    ],
  },
  timeline: [
    {
      year: "1699",
      title: { en: "A rule for the limit", he: "כלל לגבול" },
      text: {
        en: "[[person:guillaume-amontons|Guillaume Amontons]] reports to the Paris Academy that it takes about a third of the load to move a loaded surface, whatever its size.",
        he: "[[person:guillaume-amontons|גיום אמונטון]] מדווח לאקדמיה בפריז שכדי להזיז משטח עמוס דרוש כשליש מהעומס, יהיה גודלו אשר יהיה.",
      },
    },
    {
      year: "1779",
      title: { en: "Coulomb times the rest", he: "קולון מודד את המנוחה" },
      text: {
        en: "At the port of Rochefort Coulomb finds that a sledge is harder to start the longer it has stood. His work wins the Academy's prize in 1781 and is printed in 1785.",
        he: "בנמל רושפור מגלה קולון שככל שמזחלת עמדה זמן רב יותר, קשה יותר להזיז אותה. העבודה שלו זוכה בפרס האקדמיה ב־1781 ונדפסת ב־1785.",
      },
    },
    {
      year: "1939",
      title: { en: "The spots that hold", he: "הנקודות שמחזיקות" },
      text: {
        en: "Philip Bowden and David Tabor measure how little of two metal surfaces really touches, at rest and in motion.",
        he: "פיליפ באודן ודייוויד טייבור מודדים כמה מעט משני משטחי מתכת באמת נוגע, במנוחה ובתנועה.",
      },
    },
    {
      year: "1994",
      title: { en: "Contacts caught growing", he: "תופסים את המגע גדל" },
      text: {
        en: "James Dieterich and Brian Kilgore see the touching spots spread with the logarithm of the time under load.",
        he: "ג׳יימס דיטריך ובריאן קילגור רואים את נקודות המגע מתפשטות עם הלוגריתם של הזמן תחת עומס.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is static friction in simple words?", he: "מה זה חיכוך סטטי במילים פשוטות?" },
      answer: {
        en: "The grip between two things that are not sliding. It matches your push exactly, until you push harder than it can hold.",
        he: "האחיזה בין שני דברים שלא מחליקים זה על זה. היא שווה בדיוק לדחיפה שלכם, עד שאתם דוחפים חזק יותר ממה שהיא מסוגלת להחזיק.",
      },
    },
    {
      question: { en: "Is static friction always greater than kinetic friction?", he: "האם החיכוך הסטטי תמיד גדול מהקינטי?" },
      answer: {
        en: "Its limit usually is, or equal. Teflon on steel has the same coefficient for both, and Coulomb found no difference for dry iron on iron. The static force itself can be anything from zero up to the limit.",
        he: "הגבול שלו בדרך כלל גדול יותר, או שווה. לטפלון על פלדה יש אותו מקדם בשני המקרים, וקולון לא מצא הבדל בברזל יבש על ברזל. הכוח הסטטי עצמו יכול להיות כל ערך מאפס ועד הגבול.",
      },
    },
    {
      question: { en: "Does static friction do work?", he: "האם חיכוך סטטי עושה עבודה?" },
      answer: {
        en: "It can, on one of the bodies. The friction on a box in a truck that speeds up acts on a moving box and gives it kinetic energy. The truck loses as much, so no heat is made.",
        he: "הוא יכול, על אחד הגופים. החיכוך על ארגז במשאית שמאיצה פועל על גוף שנע, ונותן לו אנרגיה קינטית. המשאית מאבדת אותה כמות, ולכן לא נוצר חום.",
      },
    },
    {
      question: { en: "Does a heavier block slide at a smaller angle?", he: "האם גוף כבד יותר מחליק בזווית קטנה יותר?" },
      answer: {
        en: "No. A heavier block is pulled harder down the slope and pressed harder against it, in the same proportion. The mass cancels, and the angle depends only on the coefficient.",
        he: "לא. גוף כבד יותר נמשך חזק יותר במורד השיפוע וגם נלחץ אליו חזק יותר, באותו יחס. המסה מצטמצמת, והזווית תלויה רק במקדם.",
      },
    },
  ],
  related: ["friction", "kinetic-friction", "normal-force", "force", "centripetal-force"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
      label: { en: "Friction, with a table of typical coefficients", he: "חיכוך, עם טבלה של מקדמים אופייניים" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://dbc.wroc.pl//Content/1564/PDF/001333.pdf",
      label: { en: "Coulomb, Théorie des machines simples, 1821 edition, in French", he: "קולון, Théorie des machines simples, מהדורת 1821, בצרפתית" },
      publisher: "Dolnośląska Biblioteka Cyfrowa",
    },
    {
      url: "https://en.wikipedia.org/wiki/Angle_of_repose",
      label: { en: "Angle of repose, with values for sand, grain and gravel", he: "זווית המנוחה, עם ערכים לחול, לגרעינים ולחצץ" },
      publisher: "Wikipedia",
    },
    {
      url: "https://earthquake.usgs.gov/static/lfs/research/rockphysics/Observation_contacts.pdf",
      label: { en: "Dieterich and Kilgore: watching frictional contacts grow (1994)", he: "דיטריך וקילגור: צופים בנקודות המגע גדלות (1994)" },
      publisher: "USGS",
    },
    {
      url: "https://makingscience.royalsociety.org/items/rr_65_33",
      label: { en: "The referee's report on Bowden and Tabor's paper on the area of contact", he: "חוות הדעת של השופט על המאמר של באודן וטייבור על שטח המגע" },
      publisher: "Royal Society",
    },
  ],
};
