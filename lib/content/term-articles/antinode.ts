import type { TermArticle } from "./types";

export const antinode: TermArticle = {
  seo: {
    title: {
      en: "Antinode: Where a Standing Wave Moves Most",
      he: "נקודת טבור: המקום שבו גל עומד זז הכי הרבה",
    },
    description: {
      en: "An antinode is the point of largest swing in a standing wave. See antinodes on a string, in a pipe, on a sanded plate and inside a microwave oven.",
      he: "נקודת טבור היא הנקודה שבה גל עומד מתנדנד הכי חזק. ראו נקודות טבור במיתר, בצינור, בלוח עם חול ובתנור מיקרוגל.",
    },
  },
  definition: [
    {
      en: "An antinode is a place in a [[term:standing-wave|standing wave]] where the swing is largest. On a vibrating string it is the middle of each loop, halfway between two [[term:node|nodes]], the points that never move.",
      he: "נקודת טבור היא מקום ב[[term:standing-wave|גל עומד]] שבו התנודה הגדולה ביותר. במיתר רוטט זה האמצע של כל לולאה, בדיוק בין שתי [[term:node|נקודות צומת]], הנקודות שלא זזות אף פעם.",
    },
    {
      en: "An antinode is not the same as a crest. A crest is high at one moment and travels along with its wave. An antinode stays in one place, and there the string passes through a crest, through zero and through a trough, again and again.",
      he: "נקודת טבור היא לא פסגה של גל. פסגה גבוהה ברגע אחד ונוסעת יחד עם הגל שלה. נקודת טבור נשארת במקום אחד, ושם המיתר עובר דרך פסגה, דרך אפס ודרך שקע, שוב ושוב.",
    },
    {
      scene: "StringModesScene",
      caption: {
        en: "Nodes and antinodes on a string fixed at both ends. Each loop has one antinode in its middle, marked A, and ends in two nodes, marked N. Raise the mode number: the loops get shorter, the antinodes move closer together, and neighbours always swing in opposite directions.",
        he: "צמתים ונקודות טבור במיתר שקבוע בשני קצותיו. לכל לולאה יש נקודת טבור אחת באמצע, מסומנת באות ט, והיא נגמרת בשני צמתים, מסומנים באות צ. העלו את מספר האופן: הלולאות מתקצרות, נקודות הטבור מתקרבות, ושכנות תמיד מתנדנדות בכיוונים מנוגדים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Two waves that always agree there", he: "שני גלים שתמיד מסכימים שם" },
      blocks: [
        {
          en: "A standing wave is made of two equal waves that run in opposite directions, usually a wave and its own reflection. At most places they help each other at one moment and hinder each other at the next. At an antinode they always arrive in step, crest with crest and trough with trough. The swing there is twice that of either wave alone.",
          he: "גל עומד מורכב משני גלים שווים שרצים בכיוונים מנוגדים, בדרך כלל גל וההחזרה שלו עצמו. ברוב המקומות הם עוזרים זה לזה ברגע אחד ומפריעים זה לזה ברגע הבא. בנקודת טבור הם תמיד מגיעים יחד, פסגה עם פסגה ושקע עם שקע. התנודה שם כפולה מזו של כל אחד מהגלים לבדו.",
        },
        {
          en: "Move a quarter of a [[term:wavelength|wavelength]] along. One wave is now a quarter late and the other a quarter early, so they are half a wave apart and cancel. That is the node. Another quarter brings the next antinode. Antinodes are therefore half a wavelength apart, and measuring that gap is one of the simplest ways to find a wavelength.",
          he: "זוזו רבע [[term:wavelength|אורך גל]] הלאה. עכשיו גל אחד מאחר ברבע והשני מקדים ברבע, כך שיש ביניהם חצי גל והם מבטלים זה את זה. זה הצומת. עוד רבע, ומגיעה נקודת הטבור הבאה. לכן נקודות טבור נמצאות במרחק חצי אורך גל זו מזו, ומדידת המרווח הזה היא אחת הדרכים הפשוטות ביותר למצוא אורך גל.",
        },
        {
          en: "The energy of the string does not sit at the antinodes, although it looks that way. As the string rushes through its flat position, all the energy is motion, and most of it is at the antinodes. A quarter of a cycle later the string stands still at full swing, and the energy is stretch. The string is steepest, and so stretched most, at the nodes. The energy sloshes from one to the other and back, twice in every cycle.",
          he: "האנרגיה של המיתר לא יושבת בנקודות הטבור, אף שכך זה נראה. כשהמיתר חולף דרך המצב הישר, כל האנרגיה היא תנועה, ורובה בנקודות הטבור. רבע מחזור אחר כך המיתר עומד לרגע בשיא התנודה, והאנרגיה היא מתיחה. המיתר תלול ביותר, ולכן מתוח ביותר, דווקא בצמתים. האנרגיה נשפכת מאלה לאלה ובחזרה, פעמיים בכל מחזור.",
        },
      ],
    },
    {
      title: { en: "Antinode of what?", he: "טבור של מה?" },
      blocks: [
        {
          en: "On a string there is only one thing to look at. In air there are two. Sound moves the air to and fro, and it also squeezes and thins it, and these two have their antinodes in different places.",
          he: "במיתר יש רק דבר אחד להסתכל עליו. באוויר יש שניים. קול מזיז את האוויר הלוך ושוב, וגם דוחס ומדלל אותו, ולשני הדברים האלה יש נקודות טבור במקומות שונים.",
        },
        {
          scene: "PipeAntinodesScene",
          caption: {
            en: "Air in a sounding pipe, with its displacement and its pressure. Wherever the air slides the most, the pressure hardly changes. Wherever the pressure swings the most, the air stays put. The antinodes of one are the nodes of the other, a quarter of a wavelength apart.",
            he: "האוויר בצינור שמשמיע צליל, עם ההעתק והלחץ שלו. היכן שהאוויר מחליק הכי הרבה, הלחץ כמעט לא משתנה. היכן שהלחץ משתנה הכי הרבה, האוויר נשאר במקומו. נקודות הטבור של האחד הן הצמתים של השני, במרחק רבע אורך גל.",
          },
        },
        {
          en: "To see why, picture a slice of air with a neighbour on each side. If all three slide the same way by the same distance, nothing is squeezed. That is the case at a displacement antinode. If the two neighbours move towards the slice from both sides, it cannot go anywhere and the pressure jumps. That is a displacement node, and a pressure antinode.",
          he: "כדי להבין למה, דמיינו פרוסת אוויר עם שכנה מכל צד. אם שלושתן מחליקות לאותו כיוון ולאותו מרחק, שום דבר לא נדחס. זה המצב בנקודת טבור של העתק. אם שתי השכנות נעות אל הפרוסה משני הצדדים, אין לה לאן ללכת והלחץ קופץ. זה צומת של העתק, ונקודת טבור של לחץ.",
        },
        {
          en: "So a sentence like “there is an antinode at the open end” is unfinished until it says of what. A microphone responds to pressure, and at the open end of a pipe it finds very little. Pushed in to the closed end it finds the most. The displacement antinode of a real open end lies slightly outside the pipe, by about 0.6 of the pipe's radius, so the pipe sounds as if it were a little longer than it is. The notes that follow from all this are worked out in the [[/classical-mechanics/standing-waves-and-modes|topic on standing waves]].",
          he: "לכן משפט כמו ״בקצה הפתוח יש נקודת טבור״ לא גמור עד שאומרים של מה. מיקרופון מגיב ללחץ, ובקצה הפתוח של צינור הוא מוצא מעט מאוד. אם דוחפים אותו עד הקצה הסגור, הוא מוצא את המרב. נקודת הטבור של ההעתק בקצה פתוח אמיתי נמצאת מעט מחוץ לצינור, במרחק של כ־0.6 מהרדיוס שלו, ולכן הצינור נשמע כאילו הוא קצת ארוך יותר מכפי שהוא. את הצלילים שנובעים מכל זה מחשבים ב[[/classical-mechanics/standing-waves-and-modes|נושא על גלים עומדים]].",
        },
      ],
    },
    {
      title: { en: "Antinodes on a plate", he: "נקודות טבור על לוח" },
      blocks: [
        {
          en: "On a plate the still points join into lines, and the antinodes are the middles of the fields between them. [[person:ernst-chladni|Ernst Chladni]] made this visible in the 1780s. He strewed sand on a plate and drew a violin bow along its edge. The sand is thrown off the moving parts and comes to rest on the still lines, so it draws the nodes and leaves the antinodes bare.",
          he: "בלוח הנקודות השקטות מתחברות לקווים, ונקודות הטבור הן האמצע של השדות שביניהם. [[person:ernst-chladni|ארנסט כלאדני]] הראה את זה לעין בשנות ה־80 של המאה ה־18. הוא פיזר חול על לוח והעביר קשת של כינור לאורך שפתו. החול נזרק מהחלקים הזזים ונח על הקווים השקטים, וכך הוא מצייר את הצמתים ומשאיר את נקודות הטבור חשופות.",
        },
        {
          picture: 0,
          size: [1600, 1195],
          works: "ChladniScene",
          caption: {
            en: "A brass plate after a stroke of the bow. The sand lies along the lines that stayed still, and the bare fields between them hold the antinodes. The plate is held at its centre, and the bow touches its edge. Photo: Rodrigo Tetsuo Argenton, Matemateca IME-USP, CC BY-SA 4.0.",
            he: "לוח פליז אחרי משיכה של הקשת. החול מונח לאורך הקווים שנשארו במקומם, ונקודות הטבור נמצאות בשדות החשופים שביניהם. הלוח מוחזק במרכזו, והקשת נוגעת בשפתו. צילום: רודריגו טטסואו ארג׳נטון, ⁦Matemateca IME-USP⁩, ⁦CC BY-SA 4.0⁩.",
          },
        },
        {
          scene: "ChladniScene",
          caption: {
            en: "Sand on a square plate that vibrates at one of its own frequencies. Every grain hops about at random, farthest where the plate moves most. The rings mark the antinodes. Look where they sit: many are on the edge and at the corners, because nothing holds the edge of the plate.",
            he: "חול על לוח מרובע שרוטט באחת התדירויות העצמיות שלו. כל גרגר מקפץ באקראי, והכי רחוק היכן שהלוח זז הכי הרבה. הטבעות מסמנות את נקודות הטבור. שימו לב היכן הן יושבות: רבות מהן על השפה ובפינות, כי שום דבר לא מחזיק את שפת הלוח.",
          },
        },
        {
          en: "Bow the plate at the middle of one side and the sand often forms a large X from corner to corner. You can find that pattern in the figure, at 83 Hz: the bow is then working at an antinode, and the diagonals are still.",
          he: "כשמעבירים את הקשת באמצע אחת הצלעות, החול יוצר לעיתים קרובות X גדול מפינה לפינה. אפשר למצוא את הדגם הזה באיור, ב־⁦83 Hz⁩: הקשת פועלת אז בנקודת טבור, והאלכסונים שקטים.",
        },
        {
          en: "Chladni also noticed that the finest dust from his bow did the opposite and gathered at the antinodes. The plate drives a gentle flow of air along its surface, and dust light enough to ride with it is carried to where the shaking is strongest. [[person:michael-faraday|Michael Faraday]] studied these currents in 1831.",
          he: "כלאדני שם לב גם שהאבק הדק ביותר מהקשת שלו עשה את ההפך והתאסף בנקודות הטבור. הלוח יוצר זרם אוויר עדין לאורך פני השטח שלו, ואבק קל מספיק נסחף איתו אל המקום שבו הרטט חזק ביותר. [[person:michael-faraday|מייקל פאראדיי]] חקר את הזרמים האלה ב־1831.",
        },
      ],
    },
    {
      title: { en: "Where light and microwaves are strongest", he: "היכן שאור ומיקרוגל חזקים ביותר" },
      blocks: [
        {
          en: "Electromagnetic waves stand too, between metal walls or in front of a mirror. They again have two partners, the electric and the magnetic field, and again the antinodes of one are the nodes of the other. In 1890 Otto Wiener laid a very thin photographic film at a slant across light standing in front of a mirror. The film was darkened in stripes, and they matched the antinodes of the *electric* field. It is the electric part of light that acts on the film.",
          he: "גם גלים אלקטרומגנטיים יכולים לעמוד, בין קירות מתכת או מול מראה. גם כאן יש שני שותפים, השדה החשמלי והשדה המגנטי, ושוב נקודות הטבור של האחד הן הצמתים של השני. ב־1890 הניח אוטו וינר סרט צילום דק מאוד באלכסון, בתוך אור שעמד מול מראה. הסרט השחיר בפסים, והם התאימו לנקודות הטבור של השדה *החשמלי*. החלק החשמלי של האור הוא זה שפועל על הסרט.",
        },
        {
          en: "In a microwave oven the same thing happens on the scale of a dinner. The waves have a length of 12.2 cm, and food heats most at the antinodes and least at the nodes, which is why the plate turns. Take the turntable out, heat a tray of something that melts, and hot spots appear. In the ideal case they are 6.1 cm apart. In a real oven waves bounce off all six walls and off the food, and the gaps vary a good deal.",
          he: "בתנור מיקרוגל אותו דבר קורה בקנה מידה של ארוחת ערב. אורך הגל הוא ⁦12.2 cm⁩, והאוכל מתחמם הכי הרבה בנקודות הטבור והכי מעט בצמתים, ולכן הצלחת מסתובבת. הוציאו את הצלחת המסתובבת, חממו מגש של משהו שנמס, ויופיעו נקודות חמות. במקרה האידיאלי המרחק ביניהן הוא ⁦6.1 cm⁩. בתנור אמיתי הגלים מוחזרים מכל ששת הקירות וגם מהאוכל, והמרווחים משתנים לא מעט.",
        },
      ],
    },
    {
      title: { en: "Push at an antinode, hold at a node", he: "דוחפים בטבור, מחזיקים בצומת" },
      blocks: [
        {
          en: "Antinodes tell you where a [[term:mode|mode]] can be reached. A small push at an antinode does the most work on it, because the string moves there. The same push at a node does nothing, because the string does not. Pluck a string in the middle and you feed the modes that have an antinode there, the odd ones, while the even ones, with a node in the middle, stay silent.",
          he: "נקודות הטבור אומרות היכן אפשר להגיע אל [[term:mode|אופן תנודה]]. דחיפה קטנה בנקודת טבור מעבירה לו הכי הרבה אנרגיה, כי המיתר זז שם. אותה דחיפה בצומת לא עושה דבר, כי המיתר לא זז. פרטו על מיתר באמצע, ותזינו את האופנים שיש להם שם נקודת טבור, האי־זוגיים. הזוגיים, שיש להם צומת באמצע, נשארים שקטים.",
        },
        {
          en: "Holding works the other way round. A finger laid lightly on a string kills every mode that wants to move there and spares those with a node under it. That is how players get the clear high notes called *harmonics*. A bar of a xylophone is supported near the nodes of its main note for the same reason: support it at an antinode and it goes dead.",
          he: "בהחזקה זה הפוך. אצבע שמונחת בעדינות על מיתר משתיקה כל אופן שרוצה לזוז שם, וחסה על אלה שיש להם צומת מתחתיה. כך נגנים מפיקים את הצלילים הגבוהים והצלולים שנקראים *פלז׳ולטים*. מאותה סיבה תומכים בלוחית של קסילופון ליד הצמתים של הצליל הראשי שלה: תמכו בה בנקודת טבור, והיא נאלמת.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "y(x,t) = 2A\\,\\sin(kx)\\,\\cos(\\omega t)",
      text: {
        en: "Two equal waves of amplitude A running in opposite directions add up to a standing wave. An antinode is wherever sin(kx) is 1 or −1, and the swing there is 2A.",
        he: "שני גלים שווים במשרעת A שרצים בכיוונים מנוגדים מסתכמים לגל עומד. נקודת טבור נמצאת בכל מקום שבו ⁦sin(kx)⁩ הוא 1 או ⁦−1⁩, והתנודה שם היא ⁦2A⁩.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    },
    {
      tex: "d_{\\text{A--A}} = \\frac{\\lambda}{2}, \\qquad d_{\\text{A--N}} = \\frac{\\lambda}{4}",
      text: {
        en: "Distance from one antinode to the next, and from an antinode to the nearest node, for wavelength λ.",
        he: "המרחק מנקודת טבור אחת לבאה, ומנקודת טבור לצומת הקרוב ביותר, באורך גל λ.",
      },
    },
    {
      tex: "x_m = \\left(m-\\tfrac12\\right)\\frac{L}{n}, \\qquad m = 1, 2, \\dots, n",
      text: {
        en: "Places of the n antinodes of mode n, on a string of length L fixed at both ends.",
        he: "המקומות של n נקודות הטבור באופן n, במיתר באורך L שקבוע בשני קצותיו.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    },
    {
      tex: "\\Delta p = -K\\,\\frac{\\partial s}{\\partial x}",
      text: {
        en: "In air the change of pressure Δp follows the slope of the displacement s, not its size. K is the stiffness of the air. At a peak of s the slope is zero, so a displacement antinode is a pressure node.",
        he: "באוויר שינוי הלחץ Δp הולך לפי השיפוע של ההעתק s, ולא לפי הגודל שלו. ‏K היא הקשיחות של האוויר. בשיא של s השיפוע הוא אפס, ולכן נקודת טבור של העתק היא צומת של לחץ.",
      },
    },
  ],
  table: {
    title: { en: "Node or antinode at the end?", he: "צומת או טבור בקצה?" },
    intro: {
      en: "What happens at the boundary decides where all the other antinodes go.",
      he: "מה שקורה בגבול קובע היכן יהיו כל שאר נקודות הטבור.",
    },
    header: [
      { en: "Where the wave ends", he: "היכן הגל נגמר" },
      { en: "Node there", he: "צומת שם" },
      { en: "Antinode there", he: "נקודת טבור שם" },
    ],
    rows: [
      [
        { en: "String tied to a wall", he: "מיתר קשור לקיר" },
        { en: "Displacement", he: "העתק" },
        { en: "Sideways pull on the wall", he: "המשיכה הצידית בקיר" },
      ],
      [
        { en: "Rope hanging free", he: "חבל שתלוי בחופשיות" },
        { en: "Sideways pull", he: "המשיכה הצידית" },
        { en: "Displacement", he: "העתק" },
      ],
      [
        { en: "Closed end of a pipe", he: "קצה סגור של צינור" },
        { en: "Air displacement", he: "העתק האוויר" },
        { en: "Pressure", he: "לחץ" },
      ],
      [
        { en: "Open end of a pipe", he: "קצה פתוח של צינור" },
        { en: "Pressure (nearly)", he: "לחץ (כמעט)" },
        { en: "Air displacement (nearly)", he: "העתק האוויר (כמעט)" },
      ],
      [
        { en: "Metal wall or mirror", he: "קיר מתכת או מראה" },
        { en: "Electric field along the wall", he: "שדה חשמלי לאורך הקיר" },
        { en: "Magnetic field along the wall", he: "שדה מגנטי לאורך הקיר" },
      ],
    ],
  },
  timeline: [
    {
      year: "1680",
      title: { en: "Flour on a glass plate", he: "קמח על לוח זכוכית" },
      text: {
        en: "[[person:robert-hooke|Robert Hooke]] runs a bow along the edge of a glass plate covered with flour, and sees it gather in patterns.",
        he: "[[person:robert-hooke|רוברט הוק]] מעביר קשת לאורך שפת לוח זכוכית מכוסה קמח, ורואה אותו מתאסף בדגמים.",
      },
    },
    {
      year: "1701",
      title: { en: "The science of sound", he: "מדע הצליל" },
      text: {
        en: "Joseph Sauveur presents his research on sound to the Academy in Paris. Among his subjects are the nodes of vibrating strings.",
        he: "ז׳וזף סובר מציג לאקדמיה בפריז את מחקריו על הצליל. בין הנושאים שלו: הצמתים של מיתרים רוטטים.",
      },
    },
    {
      year: "1787",
      title: { en: "Chladni's figures", he: "הדגמים של כלאדני" },
      text: {
        en: "[[person:ernst-chladni|Ernst Chladni]] publishes his discoveries on the theory of sound, with page after page of sand patterns.",
        he: "[[person:ernst-chladni|ארנסט כלאדני]] מפרסם את תגליותיו על תורת הצליל, עם עמודים על גבי עמודים של דגמי חול.",
      },
    },
    {
      year: { en: "about 1860", he: "בערך 1860" },
      title: { en: "The name “standing wave”", he: "השם ״גל עומד״" },
      text: {
        en: "Franz Melde, who makes strings vibrate with a tuning fork, coins the German term *stehende Welle*.",
        he: "פרנץ מלדה, שמרעיד מיתרים בעזרת מזלג קול, טובע את המונח הגרמני ⁦*stehende Welle*⁩, גל עומד.",
      },
    },
    {
      year: "1866",
      title: { en: "Powder in a tube", he: "אבקה בצינור" },
      text: {
        en: "August Kundt lets sound push light powder into small heaps inside a glass tube. The heaps are half a wavelength apart, and with the frequency they give the speed of sound in the gas.",
        he: "אוגוסט קונדט נותן לקול לדחוף אבקה קלה לערימות קטנות בתוך צינור זכוכית. המרחק בין הערימות הוא חצי אורך גל, ויחד עם התדירות הוא נותן את מהירות הקול בגז.",
      },
    },
    {
      year: "1890",
      title: { en: "Standing light", he: "אור עומד" },
      text: {
        en: "Otto Wiener photographs standing waves of visible light and shows that the electric part of the wave acts on the film.",
        he: "אוטו וינר מצלם גלים עומדים של אור נראה, ומראה שהחלק החשמלי של הגל הוא שפועל על הסרט.",
      },
    },
    {
      year: "1909",
      title: { en: "The plate is calculated", he: "הלוח מחושב" },
      text: {
        en: "Walther Ritz makes the first accurate calculation of Chladni's figures on a square plate, 122 years after they were published. The figure in this article uses his method.",
        he: "ולטר ריץ מחשב לראשונה במדויק את הדגמים של כלאדני על לוח מרובע, 122 שנים אחרי שפורסמו. האיור בערך הזה משתמש בשיטה שלו.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between a node and an antinode?", he: "מה ההבדל בין צומת לנקודת טבור?" },
      answer: {
        en: "A [[term:node|node]] never moves, and an antinode moves most. They take turns along the wave, a quarter of a wavelength apart.",
        he: "[[term:node|צומת]] לא זז אף פעם, ונקודת טבור זזה הכי הרבה. הם מתחלפים לאורך הגל, במרחק רבע אורך גל זה מזה.",
      },
    },
    {
      question: { en: "How many antinodes does a string have?", he: "כמה נקודות טבור יש למיתר?" },
      answer: {
        en: "As many as the number of its mode. A string fixed at both ends has one in its lowest note, two in the next and three in the one after that.",
        he: "כמספר האופן שלו. למיתר שקבוע בשני קצותיו יש אחת בצליל הנמוך ביותר, שתיים בבא ושלוש בזה שאחריו.",
      },
    },
    {
      question: { en: "Is the closed end of a pipe a node or an antinode?", he: "האם הקצה הסגור של צינור הוא צומת או נקודת טבור?" },
      answer: {
        en: "Both. It is a node of the air's displacement, since the wall stops the air, and an antinode of its pressure.",
        he: "גם וגם. הוא צומת של העתק האוויר, כי הקיר עוצר את האוויר, ונקודת טבור של הלחץ שלו.",
      },
    },
    {
      question: { en: "Is the string always moving at an antinode?", he: "האם המיתר תמיד זז בנקודת הטבור?" },
      answer: {
        en: "No. Twice in every cycle it stops for an instant, at the top and at the bottom of its swing. What stays the same is the size of the swing.",
        he: "לא. פעמיים בכל מחזור הוא נעצר לרגע, בקצה העליון ובקצה התחתון של התנודה. מה שלא משתנה הוא גודל התנודה.",
      },
    },
    {
      question: { en: "Do travelling waves have antinodes?", he: "האם לגלים נעים יש נקודות טבור?" },
      answer: {
        en: "No. In a steady travelling wave every point swings equally far, only at different moments. Antinodes appear when a wave meets another one coming the opposite way.",
        he: "לא. בגל נע אחיד כל נקודה מתנדנדת לאותו מרחק, רק ברגעים שונים. נקודות טבור מופיעות כשגל פוגש גל אחר שבא מולו.",
      },
    },
  ],
  related: ["node", "standing-wave", "mode", "harmonic-series", "wavelength", "resonance", "fourier-series"],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Node_(physics)",
      label: { en: "Nodes and antinodes", he: "צמתים ונקודות טבור" },
      publisher: "Wikipedia",
    },
    {
      url: "https://newt.phys.unsw.edu.au/jw/fluteacoustics.html",
      label: { en: "Pressure and motion of the air in a flute", he: "הלחץ ותנועת האוויר בחליל" },
      publisher: "UNSW Sydney",
    },
    {
      url: "https://en.wikipedia.org/wiki/End_correction",
      label: { en: "The antinode just outside an open end", he: "נקודת הטבור שמעט מחוץ לקצה פתוח" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.aps.org/apsnews/2017/07/first-experiments-chladni-figures",
      label: { en: "Chladni's experiments, sand and fine dust", he: "הניסויים של כלאדני, חול ואבק דק" },
      publisher: "American Physical Society",
    },
    {
      url: "https://amhistory.si.edu/science/chladni.htm",
      label: { en: "How to play a Chladni plate", he: "איך מנגנים על לוח כלאדני" },
      publisher: "Smithsonian",
    },
    {
      url: "https://en.wikipedia.org/wiki/Ernst_Chladni",
      label: { en: "Ernst Chladni, and Hooke before him", he: "ארנסט כלאדני, והוק לפניו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://giref.ulaval.ca/~fkwok/docs/chladni-print.pdf",
      label: { en: "Ritz's method and Chladni figures", he: "השיטה של ריץ והדגמים של כלאדני" },
      publisher: "M. Gander and F. Kwok",
    },
    {
      url: "https://en.wikipedia.org/wiki/Joseph_Sauveur",
      label: { en: "Joseph Sauveur and the science of sound", he: "ז׳וזף סובר ומדע הצליל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Franz_Melde",
      label: { en: "Franz Melde and the standing wave", he: "פרנץ מלדה והגל העומד" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Kundt%27s_tube",
      label: { en: "Kundt's tube", he: "הצינור של קונדט" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Otto_Wiener_(physicist)",
      label: { en: "Otto Wiener's standing light waves", he: "גלי האור העומדים של אוטו וינר" },
      publisher: "Wikipedia",
    },
    {
      url: "https://interactivetextbooks.tudelft.nl/showthephysics/demos/demo49/demo49.html",
      label: { en: "Hot spots in the microwave oven", he: "נקודות חמות בתנור המיקרוגל" },
      publisher: "TU Delft",
    },
    {
      url: "https://uwaterloo.ca/centre-advanced-science-education/news/letter-editor-evaluate-and-validate-procedures-described",
      label: { en: "Why the hot spots are not evenly spaced", he: "למה המרווחים בין הנקודות החמות לא שווים" },
      publisher: "University of Waterloo",
    },
  ],
};
