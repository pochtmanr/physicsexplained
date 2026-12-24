import type { TermArticle } from "./types";

export const gradient: TermArticle = {
  seo: {
    title: { en: "What Is a Gradient? The Steepest Slope as an Arrow", he: "מהו גרדיאנט? חץ בכיוון השיפוע התלול ביותר" },
    description: {
      en: "The gradient of a quantity is an arrow that points where it grows fastest. A slope map, the cosine rule, E = −∇V and real gradients in numbers.",
      he: "הגרדיאנט של גודל הוא חץ שמצביע לכיוון שבו הוא עולה הכי מהר. מפת שיפועים, כלל הקוסינוס, ⁦E = −∇V⁩ וגרדיאנטים אמיתיים במספרים.",
    },
  },
  definition: [
    {
      en: "The gradient is an arrow that says which way a quantity grows fastest, and how fast. On a hillside it points straight up the steepest way, and its length is the slope in that direction.",
      he: "הגרדיאנט הוא חץ שאומר באיזה כיוון גודל כלשהו עולה הכי מהר, וכמה מהר. על צלע גבעה הוא מצביע היישר במעלה הדרך התלולה ביותר, והאורך שלו הוא השיפוע בכיוון הזה.",
    },
    {
      en: "It can be drawn for any quantity that has a value at every place: the height of the ground, the temperature in a room, the pressure of the air, the [[term:electric-potential-term|electric potential]]. Such a quantity is a plain number at each point. Its gradient is a [[term:vector|vector]] at each point.",
      he: "אפשר לצייר אותו לכל גודל שיש לו ערך בכל מקום: גובה הקרקע, הטמפרטורה בחדר, לחץ האוויר, [[term:electric-potential-term|הפוטנציאל החשמלי]]. גודל כזה הוא מספר רגיל בכל נקודה. הגרדיאנט שלו הוא [[term:vector|וקטור]] בכל נקודה.",
    },
    {
      en: "Take the hills in the figure. At the starting place the ground rises 18.6 m for every 100 m walked towards the north-west, and no other direction is steeper. That direction and that slope, taken together, are the gradient there. Walk at a right angle to it and you stay level. Turn round and you go down as steeply as you would have gone up.",
      he: "קחו את הגבעות שבאיור. בנקודת ההתחלה הקרקע עולה ⁦18.6 m⁩ על כל ⁦100 m⁩ של הליכה לצפון־מערב, ואין כיוון תלול יותר. הכיוון הזה והשיפוע הזה, יחד, הם הגרדיאנט שם. לכו בזווית ישרה אליו, ותישארו באותו גובה. הסתובבו לאחור, ותרדו באותה תלילות שבה הייתם עולים.",
    },
    {
      scene: "SlopeMapScene",
      caption: {
        en: "The gradient points the steepest way up. Move the walker over the map and turn the direction of the walk. The graph gives the slope in every direction from that place; its highest point is the gradient.",
        he: "הגרדיאנט מצביע לכיוון העלייה התלולה ביותר. הזיזו את ההולך על המפה וסובבו את כיוון ההליכה. הגרף נותן את השיפוע בכל כיוון מהמקום הזה, והנקודה הגבוהה ביותר בו היא הגרדיאנט.",
      },
    },
    {
      en: "Every place has its own arrow. Where the contour lines crowd together the arrow is long, and it always crosses them at a right angle. On a hilltop, in a hollow and on the crest of a pass it shrinks to nothing.",
      he: "לכל מקום יש חץ משלו. היכן שקווי הגובה צפופים החץ ארוך, והוא תמיד חוצה אותם בזווית ישרה. על פסגה, בתחתית של שקע ובמרכזו של אוכף הוא מתכווץ לאפס.",
    },
  ],
  sections: [
    {
      title: { en: "One arrow for every direction", he: "חץ אחד לכל הכיוונים" },
      blocks: [
        {
          en: "It is not obvious that a single arrow should be enough. A walker can choose from hundreds of directions, and each has a slope of its own. But if the ground is smooth, a small patch of it is as good as flat, like a tilted board. The tilt of a board is fixed by two numbers, and an arrow on a map holds exactly two.",
          he: "לא מובן מאליו שחץ יחיד מספיק. ההולך יכול לבחור מבין מאות כיוונים, ולכל אחד מהם שיפוע משלו. אבל אם הקרקע חלקה, אזור קטן בה הוא כמעט שטוח, כמו לוח נטוי. את הנטייה של לוח קובעים שני מספרים, וחץ על מפה מכיל בדיוק שניים.",
        },
        {
          en: "The slope in any other direction is then the part of the arrow that lies along it: the length of the gradient times the cosine of the angle between. At 60° to the steepest way you meet half the slope, because $\\cos 60^\\circ = \\tfrac12$. At 90° you meet none. This is how a road climbs a steep hill gently, by going up at a slant.",
          he: "השיפוע בכל כיוון אחר הוא אז החלק של החץ שנמצא לאורך הכיוון הזה: אורך הגרדיאנט כפול הקוסינוס של הזווית ביניהם. ב־60° מהכיוון התלול ביותר פוגשים חצי מהשיפוע, כי $\\cos 60^\\circ = \\tfrac12$. ב־90° לא פוגשים שיפוע בכלל. כך כביש מטפס בנחת על גבעה תלולה: הוא עולה באלכסון.",
        },
        {
          en: "To find the arrow, measure the slope along two directions at right angles. If the ground gains 3 m for each 100 m eastwards and 4 m for each 100 m northwards, the gradient has the parts 3 and 4 and the length $\\sqrt{3^2 + 4^2} = 5$. The steepest slope is 5 m in 100 m. In space there is a third part, for up and down.",
          he: "כדי למצוא את החץ מודדים את השיפוע בשני כיוונים שניצבים זה לזה. אם הקרקע עולה ⁦3 m⁩ על כל ⁦100 m⁩ מזרחה ו־⁦4 m⁩ על כל ⁦100 m⁩ צפונה, הרכיבים של הגרדיאנט הם 3 ו־4 והאורך שלו הוא $\\sqrt{3^2 + 4^2} = 5$. השיפוע התלול ביותר הוא ⁦5 m⁩ על כל ⁦100 m⁩. במרחב יש רכיב שלישי, לכיוון מעלה ומטה.",
        },
      ],
    },
    {
      title: { en: "How it is written", he: "איך כותבים אותו" },
      blocks: [
        {
          en: "The slope along one direction, with the others held fixed, is a [[term:derivative|derivative]] of a special kind, a *partial* derivative. It has a rounded d: $\\partial f/\\partial x$. The gradient puts the partial derivatives together into one vector, written $\\nabla f$ or grad $f$. The sign $\\nabla$ is called *nabla* or *del*.",
          he: "השיפוע בכיוון אחד, כשהשאר מוחזקים קבועים, הוא [[term:derivative|נגזרת]] מסוג מיוחד, נגזרת *חלקית*. כותבים אותה עם d מעוגלת: $\\partial f/\\partial x$. הגרדיאנט מאחד את הנגזרות החלקיות לווקטור אחד, שנכתב $\\nabla f$ או grad $f$. לסימן $\\nabla$ קוראים *נאבלה* או *דל*.",
        },
        {
          en: "The unit is that of the quantity divided by metres. A temperature gradient is in kelvin per metre and a potential gradient in volts per metre. A slope of height is metres per metre, a plain number: 18.6 m in 100 m is 0.186.",
          he: "היחידה היא היחידה של הגודל חלקי מטר. גרדיאנט של טמפרטורה נמדד בקלווין למטר, וגרדיאנט של פוטנציאל בוולט למטר. שיפוע של גובה הוא מטר למטר, כלומר מספר רגיל: ⁦18.6 m⁩ על ⁦100 m⁩ הם 0.186.",
        },
        {
          en: "A gradient needs a quantity that is a number at each point. For a quantity that is itself an arrow, such as wind, the changes from place to place are described in other ways, by the [[term:divergence|divergence]] and the [[term:curl|curl]].",
          he: "גרדיאנט צריך גודל שהוא מספר בכל נקודה. כשהגודל עצמו הוא חץ, כמו רוח, את השינויים ממקום למקום מתארים בדרכים אחרות, בעזרת [[term:divergence|הדיברגנץ]] ו[[term:curl|הרוטור]].",
        },
      ],
    },
    {
      title: { en: "From potential to field", he: "מפוטנציאל לשדה" },
      blocks: [
        {
          en: "In electricity the gradient has one job above all. The [[term:electric-field|electric field]] is the gradient of the potential with a minus sign, $\\mathbf E = -\\nabla V$. The minus is there because a positive charge is pushed towards lower potential, as a ball is pushed downhill.",
          he: "בחשמל יש לגרדיאנט תפקיד אחד מעל כולם. [[term:electric-field|השדה החשמלי]] הוא הגרדיאנט של הפוטנציאל עם סימן מינוס, $\\mathbf E = -\\nabla V$. המינוס נמצא שם כי מטען חיובי נדחף אל פוטנציאל נמוך יותר, כמו שכדור נדחף במורד הגבעה.",
        },
        {
          en: "That makes the potential the more economical of the two. It is one number at each point instead of three, and the potentials of several charges simply add. Work it out first, take its slopes, and the field follows. Between two plates 1 cm apart with 9 V across them the potential drops evenly, and the field is 9 V divided by 0.01 m, or 900 V/m.",
          he: "לכן הפוטנציאל הוא החסכוני מבין השניים. הוא מספר אחד בכל נקודה במקום שלושה, והפוטנציאלים של כמה מטענים פשוט מתחברים. מחשבים אותו קודם, לוקחים את השיפועים שלו, ומקבלים את השדה. בין שני לוחות במרחק ⁦1 cm⁩ עם מתח של ⁦9 V⁩ הפוטנציאל יורד באופן אחיד, והשדה הוא ⁦9 V⁩ חלקי ⁦0.01 m⁩, כלומר ⁦900 V/m⁩.",
        },
        {
          scene: "EquipotentialLinesScene",
          caption: {
            en: "The field is the slope of the potential, pointing downhill. The lines join places of equal potential, 25 V apart. Move the probe: where the lines are close the slope is steep and the field strong, and the two always cross at a right angle.",
            he: "השדה הוא השיפוע של הפוטנציאל, בכיוון הירידה. הקווים מחברים נקודות שוות פוטנציאל, במרווחים של ⁦25 V⁩. הזיזו את הגשש: היכן שהקווים צפופים השיפוע תלול והשדה חזק, והשניים תמיד נחתכים בזווית ישרה.",
          },
        },
        {
          en: "The lines of equal potential, the [[term:equipotential|equipotentials]], are the contour lines of this landscape. Only the slope matters, never the height. Halfway between a charge and its opposite the potential is zero, yet there is a field, because the potential is changing there. Inside a hollow charged metal ball the potential is high and the field is zero, because it is high everywhere alike.",
          he: "הקווים של פוטנציאל שווה, [[term:equipotential|הקווים שווי הפוטנציאל]], הם קווי הגובה של הנוף הזה. רק השיפוע חשוב, אף פעם לא הגובה. באמצע הדרך בין מטען למטען ההפוך לו הפוטנציאל הוא אפס, ובכל זאת יש שם שדה, כי הפוטנציאל משתנה שם. בתוך כדור מתכת חלול וטעון הפוטנציאל גבוה והשדה אפס, כי הוא גבוה במידה שווה בכל מקום.",
        },
      ],
    },
    {
      title: { en: "Gradients that drive things", he: "גרדיאנטים שמניעים דברים" },
      blocks: [
        {
          en: "Many flows in nature run down a gradient. Heat flows from hot to cold, at a rate proportional to the temperature gradient. Air is pushed from high pressure to low, and the wind is strongest where the isobars of the weather map are close together. A dissolved substance spreads from where there is much of it to where there is little.",
          he: "זרימות רבות בטבע יורדות במורד גרדיאנט. חום זורם מהחם אל הקר, בקצב פרופורציוני לגרדיאנט הטמפרטורה. אוויר נדחף מלחץ גבוה ללחץ נמוך, והרוח חזקה במיוחד היכן שהאיזוברים, קווי הלחץ השווה במפת מזג האוויר, צפופים. חומר מומס מתפשט מהמקום שבו יש ממנו הרבה אל המקום שבו יש מעט.",
        },
        {
          en: "Every [[term:potential-energy|potential energy]] gives its [[term:force|force]] in the same way, as the downhill gradient. The [[/electromagnetism/electric-potential|topic on electric potential]] shows how the two are measured and used.",
          he: "כל [[term:potential-energy|אנרגיה פוטנציאלית]] נותנת את [[term:force|הכוח]] שלה באותה דרך, כגרדיאנט בכיוון הירידה. [[/electromagnetism/electric-potential|הנושא על פוטנציאל חשמלי]] מראה איך מודדים את השניים ואיך משתמשים בהם.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\nabla f = \\left(\\frac{\\partial f}{\\partial x},\\ \\frac{\\partial f}{\\partial y},\\ \\frac{\\partial f}{\\partial z}\\right)",
      text: {
        en: "The gradient in three directions: the slope of f along each axis, with the other two coordinates held fixed.",
        he: "הגרדיאנט בשלושה ממדים: השיפוע של f לאורך כל ציר, כששתי הקואורדינטות האחרות קבועות.",
      },
    },
    {
      tex: "\\frac{df}{ds} = \\lvert\\nabla f\\rvert\\cos\\theta",
      text: {
        en: "The rate of change along a direction at the angle θ to the gradient. It is greatest at θ = 0 and zero at a right angle.",
        he: "קצב השינוי בכיוון שיוצר זווית θ עם הגרדיאנט. הוא הגדול ביותר ב־⁦θ = 0⁩, ואפס בזווית ישרה.",
      },
    },
    {
      tex: "\\mathbf E = -\\nabla V",
      text: {
        en: "The electric field is the downhill slope of the potential.",
        he: "השדה החשמלי הוא השיפוע של הפוטנציאל בכיוון הירידה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "E = \\frac{\\Delta V}{d}",
      text: {
        en: "The size of the field where the potential changes evenly, as between two parallel plates a distance d apart.",
        he: "גודל השדה כשהפוטנציאל משתנה באופן אחיד, כמו בין שני לוחות מקבילים במרחק d.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "\\mathbf F = -\\nabla U",
      text: {
        en: "The force that belongs to a potential energy U points where that energy falls fastest.",
        he: "הכוח ששייך לאנרגיה פוטנציאלית U מצביע לכיוון שבו האנרגיה הזאת יורדת הכי מהר.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    },
  ],
  table: {
    title: { en: "Gradients in numbers", he: "גרדיאנטים במספרים" },
    intro: {
      en: "How fast some quantities change from place to place. The values are typical; the place and the day matter.",
      he: "כמה מהר גדלים שונים משתנים ממקום למקום. הערכים אופייניים, והם תלויים במקום וביום.",
    },
    header: [{ en: "Quantity", he: "גודל" }, { en: "Where", he: "היכן" }, { en: "Gradient", he: "גרדיאנט" }],
    rows: [
      [{ en: "Height", he: "גובה" }, { en: "A steep road", he: "כביש תלול" }, { en: "10 m in 100 m, or 0.1", he: "⁦10 m⁩ על ⁦100 m⁩, כלומר 0.1" }],
      [{ en: "Temperature", he: "טמפרטורה" }, { en: "Up through the lower atmosphere (standard)", he: "בעלייה באטמוספרה התחתונה (ערך תקני)" }, { en: "−6.5 K per km", he: "⁦−6.5 K⁩ לכל ק״מ" }],
      [{ en: "Temperature", he: "טמפרטורה" }, { en: "Down into the Earth's crust, away from plate boundaries", he: "בירידה לתוך קרום כדור הארץ, הרחק מגבולות הלוחות" }, { en: "25 to 30 K per km", he: "25 עד ⁦30 K⁩ לכל ק״מ" }],
      [{ en: "Potential", he: "פוטנציאל" }, { en: "Open air near the ground in fair weather", he: "אוויר פתוח ליד הקרקע במזג אוויר נאה" }, { en: "about 120 V/m", he: "כ־⁦120 V/m⁩" }],
      [{ en: "Potential", he: "פוטנציאל" }, { en: "Two plates 1 cm apart, 9 V battery", he: "שני לוחות במרחק ⁦1 cm⁩, סוללה של ⁦9 V⁩" }, "900 V/m"],
      [{ en: "Potential", he: "פוטנציאל" }, { en: "Dry air when a spark starts, gap of about 1 cm", he: "אוויר יבש ברגע שמתחיל ניצוץ, במרווח של ⁦1 cm⁩ בערך" }, { en: "about 3 MV/m", he: "כ־⁦3 MV/m⁩" }],
      [{ en: "Potential", he: "פוטנציאל" }, { en: "Across the membrane of a living cell", he: "לרוחב הקרום של תא חי" }, { en: "about 10 MV/m or more", he: "כ־⁦10 MV/m⁩ או יותר" }],
    ],
  },
  timeline: [
    {
      year: "1584",
      title: { en: "Lines of equal depth", he: "קווים של עומק שווה" },
      text: {
        en: "The Dutchman Pieter Bruinsz draws a line of constant depth on a map of the river Spaarne, the oldest one known. The spacing of such lines shows the slope.",
        he: "ההולנדי פיטר ברוינס מצייר קו של עומק קבוע במפה של נהר הספארנה, הקו העתיק ביותר מסוגו שמוכר לנו. המרווח בין קווים כאלה מראה את השיפוע.",
      },
    },
    {
      year: "1846",
      title: { en: "Hamilton's operator", he: "האופרטור של המילטון" },
      text: {
        en: "[[person:william-rowan-hamilton|William Rowan Hamilton]] introduces the operator that takes the three slopes at once. He prints its sign turned on its side.",
        he: "[[person:william-rowan-hamilton|ויליאם רואן המילטון]] מציג את האופרטור שלוקח את שלושת השיפועים בבת אחת. את הסימן שלו הוא מדפיס שכוב על הצד.",
      },
    },
    {
      year: "1870",
      title: { en: "Nabla", he: "נאבלה" },
      text: {
        en: "The scholar William Robertson Smith suggests a name for the sign ∇ to Peter Guthrie Tait: *nabla*, after an ancient harp of that shape.",
        he: "המלומד ויליאם רוברטסון סמית׳ מציע לפיטר גאת׳רי טייט שם לסימן ∇: *נאבלה*, על שם נבל עתיק בצורה הזאת.",
      },
    },
    {
      year: "1873",
      title: { en: "Maxwell's *slope*", he: "ה־*slope* של מקסוול" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] calls the vector the *slope* in his *Treatise*. He lets it point the other way, towards the fastest decrease.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] קורא לווקטור *slope*, ״שיפוע״, ב*חיבור על חשמל ומגנטיות*. אצלו הוא מצביע לכיוון ההפוך, זה של הירידה המהירה ביותר.",
      },
    },
    {
      year: "1900",
      title: { en: "Gradient", he: "גרדיאנט" },
      text: {
        en: "The word *gradient* appears in this sense in Heinrich Weber's book on the differential equations of physics. It became usual in the early twentieth century.",
        he: "המילה *gradient* מופיעה במובן הזה בספר של היינריך ובר על המשוואות הדיפרנציאליות של הפיזיקה. בתחילת המאה העשרים היא נעשתה מקובלת.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a gradient in simple words?", he: "מהו גרדיאנט במילים פשוטות?" },
      answer: {
        en: "It is the steepest slope at a place, together with its direction. Pour water on a smooth hillside: it runs exactly against the gradient of the height.",
        he: "זהו השיפוע התלול ביותר במקום מסוים, יחד עם הכיוון שלו. שפכו מים על צלע גבעה חלקה: הם יזרמו בדיוק נגד הגרדיאנט של הגובה.",
      },
    },
    {
      question: { en: "What is the difference between a gradient and a derivative?", he: "מה ההבדל בין גרדיאנט לנגזרת?" },
      answer: {
        en: "A derivative is the slope of a quantity that depends on one variable, and it is a single number. The gradient belongs to a quantity that depends on several directions. It collects the slope along each of them into one vector.",
        he: "נגזרת היא השיפוע של גודל שתלוי במשתנה אחד, והיא מספר יחיד. גרדיאנט שייך לגודל שתלוי בכמה כיוונים. הוא אוסף את השיפוע לאורך כל אחד מהם לווקטור אחד.",
      },
    },
    {
      question: { en: "Is the gradient a vector or a scalar?", he: "האם הגרדיאנט הוא וקטור או סקלר?" },
      answer: {
        en: "A vector. The quantity you start from is a scalar, a plain number at each point. Its gradient has a size and a direction at each point.",
        he: "וקטור. הגודל שמתחילים ממנו הוא סקלר, מספר רגיל בכל נקודה. לגרדיאנט שלו יש אורך וכיוון בכל נקודה.",
      },
    },
    {
      question: { en: "Why is the gradient at right angles to the contour lines?", he: "למה הגרדיאנט ניצב לקווי הגובה?" },
      answer: {
        en: "Along a contour line the quantity does not change, so the slope in that direction is zero. The slope is zero only at a right angle to the gradient, or where the gradient itself is zero.",
        he: "לאורך קו גובה הגודל לא משתנה, ולכן השיפוע בכיוון הזה הוא אפס. השיפוע מתאפס רק בזווית ישרה לגרדיאנט, או היכן שהגרדיאנט עצמו הוא אפס.",
      },
    },
    {
      question: { en: "What does a gradient of zero mean?", he: "מה המשמעות של גרדיאנט אפס?" },
      answer: {
        en: "The quantity is level at that place. It may be a top, a bottom, a pass between two tops or a flat stretch. The value of the quantity can be anything.",
        he: "הגודל לא עולה ולא יורד שם. זו יכולה להיות פסגה, תחתית, אוכף בין שתי פסגות או קטע שטוח. הערך של הגודל עצמו יכול להיות כל מספר.",
      },
    },
  ],
  related: ["derivative", "electric-potential-term", "equipotential", "electric-field", "vector", "divergence", "curl", "potential-energy"],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/7-4-determining-field-from-potential",
      label: { en: "The field as the gradient of the potential", he: "השדה כגרדיאנט של הפוטנציאל" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/7-5-equipotential-surfaces-and-conductors",
      label: { en: "Equipotentials and why the field crosses them at right angles", he: "משטחים שווי פוטנציאל, ולמה השדה חוצה אותם בזווית ישרה" },
      publisher: "OpenStax, University Physics",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/g/",
      label: { en: "Where the word “gradient” comes from", he: "מאיפה באה המילה gradient" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathword/n/",
      label: { en: "The naming of nabla", he: "מאיפה בא השם נאבלה" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikipedia.org/wiki/Nabla_symbol",
      label: { en: "Smith's letter to Tait of 10 November 1870", he: "המכתב של סמית׳ לטייט מ־10 בנובמבר 1870" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Miller/mathsym/calculus/",
      label: { en: "Hamilton's and Tait's use of the sign", he: "השימוש של המילטון ושל טייט בסימן" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://en.wikisource.org/wiki/A_Treatise_on_Electricity_and_Magnetism/Preliminary",
      label: { en: "Maxwell's slope, article 17", he: "ה־slope של מקסוול, סעיף 17" },
      publisher: "A Treatise on Electricity and Magnetism, 1873, via Wikisource",
    },
    {
      url: "https://en.wikipedia.org/wiki/Contour_line",
      label: { en: "History of contour lines", he: "ההיסטוריה של קווי הגובה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Lapse_rate",
      label: { en: "Temperature change with height", he: "שינוי הטמפרטורה עם הגובה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Geothermal_gradient",
      label: { en: "Temperature change with depth", he: "שינוי הטמפרטורה עם העומק" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Membrane_potential",
      label: { en: "The voltage and field across a cell membrane", he: "המתח והשדה לרוחב קרום התא" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Global_atmospheric_electrical_circuit",
      label: { en: "The electric field of the air in fair weather", he: "השדה החשמלי של האוויר במזג אוויר נאה" },
      publisher: "Wikipedia",
    },
  ],
};
