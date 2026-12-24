import type { TermArticle } from "./types";

export const fieldLine: TermArticle = {
  seo: {
    title: { en: "Field Lines Explained: What They Show and What They Do Not", he: "קווי שדה: מה הם מראים, ומה הם לא מראים" },
    description: {
      en: "A field line follows the direction of a field at every point. The rules for drawing lines, why they never cross, and three things a drawing gets wrong.",
      he: "קו שדה הולך בכיוון השדה בכל נקודה. הכללים לציור הקווים, למה הם אף פעם לא נחתכים, ושלושה דברים שציור על דף מציג לא נכון.",
    },
  },
  definition: [
    {
      en: "A field line is a curve that points along the field at every place it passes through. Follow an electric field line and at each step you are going the way a positive charge would be pushed there. An arrowhead shows which way along the line the field points.",
      he: "קו שדה הוא עקומה שפונה לאורך השדה בכל מקום שהיא עוברת בו. כשמתקדמים לאורך קו של שדה חשמלי, כל צעד הוא בכיוון שאליו היה נדחף שם מטען חיובי. ראש חץ מראה לאיזה משני הכיוונים שלאורך הקו השדה פונה.",
    },
    {
      en: "Lines of the electric field of charges at rest start on positive charges and end on negative ones, or run away to great distances. In empty space they never begin, stop or cross.",
      he: "קווי השדה החשמלי של מטענים במנוחה מתחילים במטענים חיוביים ומסתיימים בשליליים, או נמשכים למרחקים גדולים. במרחב ריק הם לעולם לא מתחילים, לא נגמרים ולא נחתכים.",
    },
    {
      scene: "FieldLinePairScene",
      caption: {
        en: "Lines of two charges, eight for each unit of charge. The first charge stays at +2. Change the second and see how many lines join the two, and how many are left over and run far away. A cross marks the point where the field is zero.",
        he: "הקווים של שני מטענים, שמונה לכל יחידת מטען. המטען הראשון נשאר ⁦+2⁩. שנו את השני וראו כמה קווים מחברים בין השניים, וכמה עודפים ונמשכים הרחק. צלב מסמן את הנקודה שבה השדה הוא אפס.",
      },
    },
    {
      en: "How many lines are drawn is a choice. But once you have settled on eight for one unit of charge, a charge of two units must have sixteen. Then the drawing keeps accounts: what leaves the pair for good shows the sum of the two charges.",
      he: "כמה קווים לצייר, זו בחירה. אבל אם קבעתם שמונה קווים ליחידת מטען אחת, למטען של שתי יחידות חייבים להיות שישה־עשר. כך הציור מנהל חשבון: מספר הקווים שעוזבים את הזוג ולא חוזרים מראה את סכום שני המטענים.",
    },
  ],
  sections: [
    {
      title: { en: "Why do field lines never cross?", he: "למה קווי שדה אף פעם לא נחתכים?" },
      blocks: [
        {
          en: "Because the field at one point has one direction. At a crossing it would have two, and a charge placed there would not know which way to go.",
          he: "כי לשדה בנקודה אחת יש כיוון אחד. בנקודת חיתוך היו לו שניים, ומטען שהיה מונח שם לא היה יודע לאן ללכת.",
        },
        {
          en: "There is one exception to look out for. Where the field is zero it has no direction at all, and lines from several sides can run towards that point and turn away from it. The cross in the figure above marks such a place. No line passes through it with a meaning of its own.",
          he: "יש יוצא מן הכלל אחד שכדאי להכיר. במקום שבו השדה הוא אפס אין לו כיוון כלל, וקווים מכמה צדדים יכולים להתקרב לנקודה הזאת ולפנות ממנה. הצלב באיור שלמעלה מסמן מקום כזה. קו שעובר דרכו לא אומר דבר.",
        },
        {
          en: "Two more rules follow in the same way. Lines meet the surface of a metal at right angles when its charges are at rest, for a slanted field would still be pushing them along the surface. And lines of a field made by charges at rest never close into a loop, because a charge carried round it would gain energy out of nothing.",
          he: "באותה דרך מתקבלים עוד שני כללים. קווים פוגשים את פני המתכת בזווית ישרה כשהמטענים שלה במנוחה, כי שדה נטוי היה ממשיך לדחוף אותם לאורך פני השטח. וקווי שדה של מטענים במנוחה אף פעם לא נסגרים ללולאה, כי מטען שהיה עובר סביבה היה מרוויח אנרגיה יש מאין.",
        },
      ],
    },
    {
      title: { en: "Do closer lines mean a stronger field?", he: "האם קווים צפופים פירושם שדה חזק?" },
      blocks: [
        {
          en: "In space, yes. A fixed number of lines leaves a charge and crosses every ball around it. The surface of the ball grows with the square of the distance, so the lines through each square centimetre thin out as $1/r^2$, just as the field does.",
          he: "במרחב, כן. מספר קבוע של קווים יוצא ממטען וחוצה כל כדור שסביבו. שטח הפנים של הכדור גדל לפי ריבוע המרחק, ולכן מספר הקווים בכל סנטימטר רבוע קטן לפי $1/r^2$, בדיוק כמו השדה.",
        },
        {
          en: "On a flat page, no. There the lines cross a circle, and a circle grows only in step with the distance. The gaps between the lines suggest a field that falls as $1/r$, which is too slow.",
          he: "על דף שטוח, לא. שם הקווים חוצים מעגל, והיקף המעגל גדל רק ביחס ישר למרחק. המרווחים בין הקווים רומזים על שדה שנחלש לפי $1/r$, וזה איטי מדי.",
        },
        {
          scene: "LineDensityScene",
          caption: {
            en: "On a page lines thin out as 1/r, in space as 1/r². Move outwards and compare the crossings on the circle with the points on the ball. The field agrees with the ball.",
            he: "על הדף הקווים מידלדלים לפי ⁦1/r⁩, במרחב לפי ⁦1/r²⁩. התרחקו והשוו את מספר החיתוכים על המעגל לנקודות שעל הכדור. השדה מתאים לכדור.",
          },
        },
        {
          en: "In 1996 the physicists Alan Wolf, Stephen Van Hook and Eric Weeks looked closely at such textbook drawings and called their article “Electric field line diagrams don't work”. They found that flat pictures of point charges can even suggest a net charge where there is none. A flat drawing is exact only for fields that are themselves flat, such as that of long parallel wires. Read a drawing for directions, and take the strength from a formula or a scale.",
          he: "ב־1996 בחנו הפיזיקאים אלן וולף, סטיבן ואן הוק ואריק ויקס מקרוב ציורים כאלה מספרי לימוד, וקראו למאמר שלהם ״תרשימים של קווי שדה חשמלי לא עובדים״. הם מצאו שתמונות שטוחות של מטענים נקודתיים יכולות אפילו לרמוז על מטען כולל במקום שאין בו כזה. ציור שטוח מדויק רק לשדות שהם עצמם שטוחים, כמו השדה של תילים ארוכים ומקבילים. למדו מהציור על הכיוונים, ואת העוצמה קחו מנוסחה או מסולם עוצמות.",
        },
      ],
    },
    {
      title: { en: "Does a charge move along a field line?", he: "האם מטען נע לאורך קו שדה?" },
      blocks: [
        {
          en: "In general it does not. The line shows the direction of the *force*, and so of the [[term:acceleration|acceleration]]. A charge let go at rest starts along the line. Once it has gathered speed it cannot follow a bend, and its [[term:inertia|inertia]] carries it off.",
          he: "בדרך כלל לא. הקו מראה את כיוון ה*כוח*, ולכן גם את כיוון [[term:acceleration|התאוצה]]. מטען ששוחרר ממנוחה מתחיל לנוע לאורך הקו. אחרי שצבר מהירות הוא כבר לא מצליח להתעקל איתו, [[term:inertia|וההתמדה]] שלו מוציאה אותו מהקו.",
        },
        {
          scene: "ReleasedChargeScene",
          caption: {
            en: "A bead let go near a positive charge leaves its field line. Run it in a vacuum, where it flies off. Then choose thick oil, which takes its speed away at once, and it keeps to the line.",
            he: "חרוז ששוחרר ליד מטען חיובי עוזב את קו השדה שלו. הריצו אותו בריק, והוא יעוף הצידה. אחר כך בחרו שמן סמיך, שבולם אותו מייד, והוא יישאר על הקו.",
          },
        },
        {
          en: "There are two cases in which the charge does follow the line. One is a straight line, such as the one that joins two charges. The other is motion against a strong [[term:drag|drag]], where the speed itself points along the force. Electrons drifting through a wire are of this kind.",
          he: "יש שני מקרים שבהם המטען כן הולך לאורך הקו. האחד הוא קו ישר, כמו הקו שמחבר בין שני מטענים. השני הוא תנועה נגד [[term:drag|גרר]] חזק, שבה המהירות עצמה פונה לכיוון הכוח. כך נסחפים האלקטרונים בתוך תיל.",
        },
      ],
    },
    {
      title: { en: "Magnetic and other field lines", he: "קווי שדה מגנטיים ואחרים" },
      blocks: [
        {
          en: "A line can be drawn for anything that has a direction at each point. The streamlines of a steady river are the field lines of its velocity, and water does follow them. The lines of the [[term:gravitational-field|gravitational field]] all end on masses.",
          he: "אפשר לצייר קווים לכל גודל שיש לו כיוון בכל נקודה. קווי הזרימה של נהר שזורם בקצב קבוע הם קווי השדה של המהירות שלו, והמים באמת הולכים לאורכם. הקווים של [[term:gravitational-field|שדה הכבידה]] מסתיימים כולם במסות.",
        },
        {
          en: "Lines of the [[term:magnetic-field|magnetic field]] have no ends, because nobody has found a magnetic charge for them to start on. Iron filings on a sheet of paper over a magnet line up along them. The filings gather in chains, but the gaps between the chains mean nothing: the field is there as well.",
          he: "לקווים של [[term:magnetic-field|השדה המגנטי]] אין קצוות, כי איש לא מצא מטען מגנטי שהם יכולים להתחיל בו. שבבי ברזל על דף נייר שמונח מעל מגנט מסתדרים לאורכם. השבבים נאספים לשרשרות, אבל לרווחים שביניהן אין משמעות: השדה נמצא גם שם.",
        },
      ],
    },
    {
      title: { en: "Are field lines real?", he: "האם קווי שדה הם ממשיים?" },
      blocks: [
        {
          en: "They are a way of drawing. The field fills the whole space, and nothing special happens on a line that does not happen beside it.",
          he: "הם דרך לצייר. השדה ממלא את כל המרחב, ועל הקו לא קורה שום דבר מיוחד שלא קורה גם לידו.",
        },
        {
          en: "[[person:michael-faraday|Michael Faraday]], who made the lines famous, was careful at first. In 1837 he wrote of the electric ones: “The lines are imaginary”. Over the years he came to believe that magnetic lines were something physical, and in 1852 he wrote an article to defend the idea. [[person:james-clerk-maxwell|James Clerk Maxwell]] kept the picture and turned it into mathematics. What has remained is the [[term:electric-field|field]], a quantity at every point, and the lines are a sketch of it.",
          he: "[[person:michael-faraday|מייקל פאראדיי]], שבזכותו התפרסמו הקווים, היה זהיר בתחילה. ב־1837 כתב על הקווים החשמליים: ״הקווים דמיוניים״. עם השנים השתכנע שהקווים המגנטיים הם דבר פיזי, וב־1852 כתב מאמר להגנת הרעיון. [[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] שמר על התמונה והפך אותה למתמטיקה. מה שנשאר הוא [[term:electric-field|השדה]], גודל שיש לו ערך בכל נקודה, והקווים הם שרטוט שלו.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{dy}{dx} = \\frac{E_y}{E_x}",
      text: {
        en: "The rule for drawing. At each point the slope of the line is the slope of the field. A computer starts at a point, takes a short step along the field, works out the field again and goes on.",
        he: "הכלל לציור. בכל נקודה שיפוע הקו הוא שיפוע השדה. מחשב מתחיל בנקודה, עושה צעד קצר לאורך השדה, מחשב את השדה מחדש וממשיך הלאה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
    {
      tex: "N \\propto \\lvert q\\rvert",
      text: {
        en: "The number of lines that start or end on a charge is in step with the size of the charge, with the same scale for all charges in a drawing.",
        he: "מספר הקווים שמתחילים או מסתיימים במטען יחסי לגודל המטען, באותו קנה מידה לכל המטענים בציור.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
    {
      tex: "\\frac{N}{4\\pi r^2} \\propto E",
      text: {
        en: "In space, N lines from a point charge are spread over a ball of radius r. Lines through each unit of area then go as 1/r², like the field.",
        he: "במרחב, N קווים ממטען נקודתי מתחלקים על פני כדור ברדיוס r. מספר הקווים ליחידת שטח קטן אז לפי ⁦1/r²⁩, כמו השדה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
  ],
  table: {
    title: { en: "How lines thin out with distance", he: "כך הקווים מידלדלים עם המרחק" },
    intro: {
      en: "A point charge. All numbers are compared with their value at the first distance.",
      he: "מטען נקודתי. כל המספרים הם ביחס לערך במרחק הראשון.",
    },
    header: [
      { en: "Distance", he: "מרחק" },
      { en: "Lines along a circle on a page", he: "קווים לאורך מעגל על דף" },
      { en: "Lines through a ball in space", he: "קווים דרך כדור במרחב" },
      { en: "Field", he: "שדה" },
    ],
    rows: [
      ["× 1", "1", "1", "1"],
      ["× 2", "1/2", "1/4", "1/4"],
      ["× 3", "1/3", "1/9", "1/9"],
      ["× 4", "1/4", "1/16", "1/16"],
      ["× 10", "1/10", "1/100", "1/100"],
    ],
  },
  timeline: [
    {
      year: "1831",
      title: { en: "Magnetic curves", he: "עקומות מגנטיות" },
      text: {
        en: "In his first paper on induction [[person:michael-faraday|Faraday]] uses the curves around a magnet, and explains them in a note as the lines “which would be depicted by iron filings”.",
        he: "במאמר הראשון שלו על השראה [[person:michael-faraday|פאראדיי]] משתמש בעקומות שסביב מגנט, ומסביר בהערה שאלה הקווים ״ששבבי ברזל היו מציירים״.",
      },
    },
    {
      year: "1837",
      title: { en: "Electric lines", he: "קווים חשמליים" },
      text: {
        en: "He speaks of lines of inductive force between charged bodies and shows by experiment that they can be curved. “The lines are imaginary,” he adds.",
        he: "הוא מדבר על קווים של כוח השראה בין גופים טעונים, ומראה בניסוי שהם יכולים להיות עקומים. ״הקווים דמיוניים״, הוא מוסיף.",
      },
    },
    {
      year: "1852",
      title: { en: "Physical lines?", he: "קווים פיזיים?" },
      text: {
        en: "Faraday publishes “On the Physical Character of the Lines of Magnetic Force” and argues that magnetic lines exist in space in their own right.",
        he: "פאראדיי מפרסם את ״על האופי הפיזי של קווי הכוח המגנטי״, וטוען שהקווים המגנטיים קיימים במרחב בזכות עצמם.",
      },
    },
    {
      year: "1855",
      title: { en: "A lecture at Cambridge", he: "הרצאה בקיימברידג׳" },
      text: {
        en: "[[person:james-clerk-maxwell|Maxwell]], aged 24, reads the first part of “On Faraday's Lines of Force”. The next day he writes to his father: “I have been drawing a lot of lines of force by an easy dodge.”",
        he: "[[person:james-clerk-maxwell|מקסוול]], בן 24, קורא את החלק הראשון של ״על קווי הכוח של פאראדיי״. למחרת הוא כותב לאביו: ״ציירתי הרבה קווי כוח בתחבולה קלה״.",
      },
    },
    {
      year: "1996",
      title: { en: "A warning", he: "אזהרה" },
      text: {
        en: "Wolf, Van Hook and Weeks show in the *American Journal of Physics* how flat drawings of field lines mislead.",
        he: "וולף, ואן הוק וויקס מראים ב־*American Journal of Physics* איך ציורים שטוחים של קווי שדה מטעים.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What are field lines in simple terms?", he: "מהם קווי שדה במילים פשוטות?" },
      answer: {
        en: "They are curves drawn to show which way a field points. An arrow on an electric field line gives the direction in which a positive charge would be pushed there.",
        he: "אלה עקומות שמציירים כדי להראות לאן שדה פונה. חץ על קו של שדה חשמלי נותן את הכיוון שאליו היה נדחף שם מטען חיובי.",
      },
    },
    {
      question: { en: "Where do electric field lines start and end?", he: "היכן מתחילים ומסתיימים קווי שדה חשמלי?" },
      answer: {
        en: "They start on positive charges and end on negative ones. If the charges do not balance, the lines left over run away to great distances or come in from there.",
        he: "הם מתחילים במטענים חיוביים ומסתיימים בשליליים. אם המטענים לא מאזנים זה את זה, הקווים העודפים נמשכים למרחקים גדולים או מגיעים משם.",
      },
    },
    {
      question: { en: "Can two electric field lines cross?", he: "האם שני קווי שדה חשמלי יכולים להיחתך?" },
      answer: {
        en: "No. At a crossing the field would have two directions at once. Where the field is zero it has none, and there the lines bend away from each other.",
        he: "לא. בנקודת חיתוך היו לשדה שני כיוונים בבת אחת. במקום שבו השדה הוא אפס אין לו כיוון, והקווים שם מתעקלים ומתרחקים זה מזה.",
      },
    },
    {
      question: { en: "Is there a field between the lines?", he: "האם יש שדה בין הקווים?" },
      answer: {
        en: "Yes, just as strong as on the lines beside it. Only some of the lines are drawn, for otherwise the page would be full.",
        he: "כן, והוא חזק בדיוק כמו על הקווים הסמוכים. מציירים רק חלק מהקווים, כי אחרת הדף היה מתמלא.",
      },
    },
    {
      question: { en: "Do all lines of a dipole return to the negative charge?", he: "האם כל הקווים של דיפול חוזרים למטען השלילי?" },
      answer: {
        en: "All but one. The line that leaves the positive charge straight out along the axis, away from the pair, does not come back. On the other side one line reaches the negative charge from far away.",
        he: "כולם חוץ מאחד. הקו שיוצא מהמטען החיובי ישר לאורך הציר, הרחק מהזוג, לא חוזר. בצד השני קו אחד מגיע מרחוק אל המטען השלילי.",
      },
    },
    {
      question: { en: "Why are field lines at right angles to a metal surface?", he: "למה קווי השדה ניצבים לפני המתכת?" },
      answer: {
        en: "A field with a part along the surface would push the free charges sideways. They move until that part is gone, and what is left points straight out.",
        he: "אילו היה לשדה רכיב לאורך פני המתכת, הוא היה דוחף את המטענים החופשיים הצידה. הם נעים עד שהרכיב הזה נעלם, ומה שנשאר פונה ישר החוצה.",
      },
    },
  ],
  related: [
    "electric-field",
    "magnetic-field",
    "flux",
    "electric-dipole",
    "electric-charge",
    "equipotential",
    "inverse-square-law",
    "gaussian-surface",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/5-6-electric-field-lines",
      label: { en: "Electric field lines and the rules for drawing them", he: "קווי שדה חשמלי והכללים לציור שלהם" },
      publisher: "OpenStax",
    },
    {
      url: "https://faculty.college.emory.edu/sites/weeks/abs/ajp96.html",
      label: {
        en: "Wolf, Van Hook and Weeks, Electric field line diagrams don't work (summary)",
        he: "וולף, ואן הוק וויקס, תרשימים של קווי שדה חשמלי לא עובדים (תקציר)",
      },
      publisher: "American Journal of Physics, via Emory University",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/14986/pg14986.txt",
      label: {
        en: "Faraday, Experimental Researches in Electricity, volume 1 (note to paragraph 114, paragraphs 1215 to 1231 and 1304)",
        he: "פאראדיי, מחקרים ניסויים בחשמל, כרך 1 (הערה לפסקה 114, פסקאות 1215 עד 1231 ופסקה 1304)",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://commons.princeton.edu/josephhenry/wp-content/uploads/sites/71/2023/06/On_the_Physical_Character_of_the_Lines_o.pdf",
      label: {
        en: "Faraday, On the Physical Character of the Lines of Magnetic Force",
        he: "פאראדיי, על האופי הפיזי של קווי הכוח המגנטי",
      },
      publisher: "Philosophical Magazine, via Princeton University",
    },
    {
      url: "https://gutenberg.org/files/79044/79044-src/maxwell.html",
      label: {
        en: "Campbell and Garnett, The Life of James Clerk Maxwell, with the letter of 11 December 1855",
        he: "קמפבל וגרנט, חייו של ג׳יימס קלרק מקסוול, עם המכתב מ־11 בדצמבר 1855",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://en.wikipedia.org/wiki/Field_line",
      label: { en: "Field lines, how they are computed and what they leave out", he: "קווי שדה, איך מחשבים אותם ומה הם משמיטים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Line_of_force",
      label: { en: "What Faraday thought about lines of force", he: "מה חשב פאראדיי על קווי כוח" },
      publisher: "Wikipedia",
    },
  ],
};
