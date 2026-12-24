import type { TermArticle } from "./types";

export const chargeDensity: TermArticle = {
  seo: {
    title: { en: "Charge Density: Linear, Surface and Volume (λ, σ and ρ)", he: "צפיפות מטען: קווית, משטחית ונפחית (λ, σ ו־ρ)" },
    description: {
      en: "Charge density is charge per metre, per square metre or per cubic metre. When to use λ, σ or ρ, how to get the charge back, and what values nature reaches.",
      he: "צפיפות מטען היא המטען לכל מטר, מטר רבוע או מטר מעוקב. מתי משתמשים ב־λ, ב־σ או ב־ρ, איך מוצאים ממנה את המטען, ולאילו ערכים מגיעים בטבע.",
    },
  },
  definition: [
    {
      en: "Charge density says how closely electric charge is packed: how much of it there is on each metre of a wire, each square metre of a surface or each cubic metre of a body. It does for charge what ordinary density does for mass.",
      he: "צפיפות מטען אומרת כמה צפוף המטען החשמלי: כמה ממנו יש בכל מטר של תיל, בכל מטר רבוע של משטח או בכל מטר מעוקב של גוף. היא עושה למטען מה שהצפיפות הרגילה עושה למסה.",
    },
    {
      en: "There are three kinds, each with its own letter. The *linear* density $\\lambda$ is charge per length, in C/m. The *surface* density $\\sigma$ is charge per area, in C/m². The *volume* density $\\rho$ is charge per volume, in C/m³. Unlike the density of mass, all three can be negative.",
      he: "יש שלושה סוגים, ולכל אחד אות משלו. הצפיפות ה*קווית* $\\lambda$ היא מטען ליחידת אורך, ב־⁦C/m⁩. הצפיפות ה*משטחית* $\\sigma$ היא מטען ליחידת שטח, ב־⁦C/m²⁩. הצפיפות ה*נפחית* $\\rho$ היא מטען ליחידת נפח, ב־⁦C/m³⁩. בניגוד לצפיפות של מסה, כל השלוש יכולות להיות שליליות.",
    },
    {
      scene: "ChargedRodScene",
      caption: {
        en: "The same 20 nC, spread evenly or crowded towards the ends of a rod. Move the piece along the rod and change its length. The charge on it is the area under the graph.",
        he: "אותם ⁦20 nC⁩, מפוזרים באופן אחיד או מצטופפים בקצות המוט. הזיזו את הקטע לאורך המוט ושנו את אורכו. המטען שעליו הוא השטח שמתחת לגרף.",
      },
    },
    {
      en: "If the charge is spread evenly, the density is the total divided by the length, area or volume. If it is not, the density changes from place to place. Then you take a small piece around the point you care about and divide its charge by its size.",
      he: "אם המטען מפוזר באופן אחיד, הצפיפות היא המטען הכולל חלקי האורך, השטח או הנפח. אם לא, הצפיפות משתנה ממקום למקום. אז לוקחים חתיכה קטנה סביב הנקודה שמעניינת אותנו, ומחלקים את המטען שלה בגודל שלה.",
    },
  ],
  sections: [
    {
      title: { en: "Which of the three should you use?", he: "באיזו משלוש הצפיפויות להשתמש?" },
      blocks: [
        {
          en: "Ask along how many directions the charge is spread out, as seen from where you stand. A wire that is thin beside your distance from it needs only $\\lambda$. The charge on a metal plate sits in a skin about an atom thick, so $\\sigma$ describes it completely. The charge of a cloud or of an atomic nucleus fills its whole volume, and calls for $\\rho$.",
          he: "שאלו בכמה כיוונים המטען פרוש, כשמסתכלים מהמקום שבו אתם נמצאים. לתיל שדק לעומת המרחק שלכם ממנו מספיקה $\\lambda$. המטען על לוח מתכת נמצא בשכבה שעובייה כעובי אטום, ולכן $\\sigma$ מתארת אותו במלואו. המטען של ענן או של גרעין האטום ממלא את כל הנפח, וכאן צריך את $\\rho$.",
        },
        {
          en: "The kinds can be turned into one another. A sheet of thickness $t$ with the volume density $\\rho$ has $\\sigma = \\rho\\,t$. A rod with the cross-section $A$ has $\\lambda = \\rho\\,A$.",
          he: "אפשר לעבור מסוג לסוג. ללוח בעובי $t$ עם צפיפות נפחית $\\rho$ יש $\\sigma = \\rho\\,t$. למוט ששטח החתך שלו $A$ יש $\\lambda = \\rho\\,A$.",
        },
      ],
    },
    {
      title: { en: "From density to charge and back", he: "מצפיפות למטען ובחזרה" },
      blocks: [
        {
          en: "To get the charge on a piece, multiply density by size: a wire with 5 nC/m carries 10 nC on every 2 metres. Where the density varies, cut the body into pieces so small that it hardly changes within one, and add them up. That sum is an integral.",
          he: "כדי למצוא את המטען על קטע, כופלים את הצפיפות בגודל: תיל עם ⁦5 nC/m⁩ נושא ⁦10 nC⁩ על כל 2 מטרים. כשהצפיפות משתנה, חותכים את הגוף לחתיכות קטנות כל כך, שבתוך כל אחת היא כמעט קבועה, ומחברים אותן. הסכום הזה הוא אינטגרל.",
        },
        {
          en: "Going back is a [[term:derivative|derivative]]: the density is the charge of a tiny piece divided by its length. For a ball remember that the outer layers are the larger ones. A shell twice as far from the centre has four times the area, so it counts four times as much at the same density.",
          he: "הדרך חזרה היא [[term:derivative|נגזרת]]: הצפיפות היא המטען של חתיכה זעירה חלקי האורך שלה. בכדור זכרו שהשכבות החיצוניות גדולות יותר. לקליפה שרחוקה פי שניים מהמרכז יש שטח גדול פי ארבעה, ולכן באותה צפיפות היא תורמת פי ארבעה.",
        },
      ],
    },
    {
      title: { en: "How can grains of charge have a smooth density?", he: "איך לגרגירי מטען יש צפיפות חלקה?" },
      blocks: [
        {
          en: "Charge comes in lumps of 1.6 × 10⁻¹⁹ coulomb. Looked at closely enough, a charged surface is empty almost everywhere, with an electron here and there. The density is an *average* over an area that is small to us and large to the electrons.",
          he: "המטען בא במנות של ⁦1.6 × 10⁻¹⁹⁩ קולון. אם מסתכלים מספיק מקרוב, משטח טעון ריק כמעט בכל מקום, עם אלקטרון פה ושם. הצפיפות היא *ממוצע* על שטח שקטן בעינינו וגדול מאוד לעומת המרחק בין האלקטרונים.",
        },
        {
          scene: "ChargeGrainsScene",
          caption: {
            en: "Average over a few electrons and the density jumps about. Look at several spots with a small square, then make it larger. Over some hundreds of electrons the value settles.",
            he: "בממוצע על אלקטרונים מעטים הצפיפות קופצת. הסתכלו על כמה מקומות בריבוע קטן, ואחר כך הגדילו אותו. בממוצע על כמה מאות אלקטרונים הערך מתייצב.",
          },
        },
        {
          en: "This works well in daily life because the numbers are so large. A surface with one microcoulomb on each square metre has about six extra electrons on each square micrometre, and so about six million on each square millimetre. Inside a molecule there is no such luck. There $\\rho$ stands for the chance of finding the electrons at each place, a matter for quantum mechanics.",
          he: "בחיי היומיום זה עובד היטב, כי המספרים גדולים מאוד. במשטח שיש עליו מיקרוקולון אחד לכל מטר רבוע יש כשישה אלקטרונים עודפים בכל מיקרומטר רבוע, כלומר כשישה מיליון בכל מילימטר רבוע. בתוך מולקולה המזל הזה לא עומד לנו. שם $\\rho$ מבטאת את הסיכוי למצוא את האלקטרונים בכל מקום, וזה כבר עניין לתורת הקוונטים.",
        },
      ],
    },
    {
      title: { en: "Where does the charge sit on a conductor?", he: "איפה נמצא המטען על מוליך?" },
      blocks: [
        {
          en: "On its surface. The free charges in a metal push each other as far apart as they can. When they have come to rest, the volume density inside is zero and all the extra charge is in $\\sigma$.",
          he: "על פני השטח שלו. המטענים החופשיים במתכת דוחים זה את זה ומתרחקים ככל שהם יכולים. כשהם מגיעים למנוחה, הצפיפות הנפחית בפנים היא אפס, וכל המטען העודף נמצא ב־$\\sigma$.",
        },
        {
          en: "That charge is rarely spread evenly. On a metal body it is densest on sharp corners and tips. A charge nearby pulls it to one side as well.",
          he: "המטען הזה כמעט אף פעם לא מפוזר באופן אחיד. על גוף מתכת הוא צפוף ביותר בפינות חדות ובחודים. גם מטען שנמצא בקרבת מקום מושך אותו לצד אחד.",
        },
        {
          scene: "ConductorChargeDistributionScene",
          caption: {
            en: "The metal is neutral, but its charge density is not zero. Bring the outside charge closer. Negative charge crowds on the near side, and the same amount of positive charge is left on the far side.",
            he: "המתכת ניטרלית, אבל צפיפות המטען שלה אינה אפס. קרבו את המטען החיצוני. מטען שלילי מצטופף בצד הקרוב, ובצד הרחוק נשארת אותה כמות של מטען חיובי.",
          },
        },
        {
          en: "The density at a point of the surface gives the field right outside it: $E = \\sigma/\\varepsilon_0$, at right angles to the metal. Air stands no more than about 3 million V/m, and so a metal surface in air can hold at most about 27 microcoulombs on each square metre. This is why sparks jump from points.",
          he: "הצפיפות בנקודה על פני השטח נותנת את השדה ממש מחוצה לה: $E = \\sigma/\\varepsilon_0$, בזווית ישרה למתכת. האוויר לא עומד ביותר מ־3 מיליון ⁦V/m⁩ בערך, ולכן משטח מתכת באוויר יכול לשאת לכל היותר כ־27 מיקרוקולון על כל מטר רבוע. לכן ניצוצות קופצים מחודים.",
        },
      ],
    },
    {
      title: { en: "Neutral does not mean empty", he: "ניטרלי לא פירושו ריק" },
      blocks: [
        {
          en: "A copper wire is full of charge. Its free electrons alone amount to about 14 billion coulombs in each cubic metre. The atoms they left behind carry just as much positive charge, so the total density is zero, and a field meter shows nothing.",
          he: "תיל נחושת מלא במטען. האלקטרונים החופשיים לבדם מסתכמים ב־14 מיליארד קולון בערך בכל מטר מעוקב. האטומים שהם עזבו נושאים בדיוק אותה כמות של מטען חיובי, ולכן הצפיפות הכוללת היא אפס, ומד שדה לא מראה דבר.",
        },
        {
          en: "When a current flows, the electrons move and the atoms stay. The wire remains neutral, and yet charge is transported. That is described by another quantity, the [[term:current-density|current density]].",
          he: "כשעובר זרם, האלקטרונים נעים והאטומים נשארים במקומם. התיל נשאר ניטרלי, ובכל זאת מטען עובר בו. את זה מתאר גודל אחר, [[term:current-density|צפיפות הזרם]].",
        },
        {
          en: "Inside an insulator in a field the charges shift a little without coming free. Where the shift is uneven, or stops at a surface, a density of [[term:bound-charge|bound charge]] appears.",
          he: "בתוך מבודד שנמצא בשדה המטענים זזים מעט בלי להשתחרר. במקום שבו התזוזה לא אחידה, או נפסקת בפני השטח, מופיעה צפיפות של [[term:bound-charge|מטען קשור]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{dq}{dl}, \\quad \\sigma = \\frac{dq}{dA}, \\quad \\rho = \\frac{dq}{dV}",
      text: {
        en: "The three densities: the charge dq on a tiny length, area or volume, divided by its size.",
        he: "שלוש הצפיפויות: המטען dq שעל אורך, שטח או נפח זעיר, חלקי הגודל שלו.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "q = \\int \\rho\\,dV",
      text: {
        en: "The way back: add up density times volume over the whole body. If the density is the same everywhere, this is simply ρ times V.",
        he: "הדרך חזרה: מחברים צפיפות כפול נפח על פני כל הגוף. אם הצפיפות זהה בכל מקום, זה פשוט ρ כפול V.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "\\nabla\\cdot\\mathbf E = \\frac{\\rho}{\\varepsilon_0}",
      text: {
        en: "Gauss's law at a point. The density of charge is what makes field lines start or end. Where ρ is zero they only pass through.",
        he: "חוק גאוס בנקודה. צפיפות המטען היא מה שגורם לקווי שדה להתחיל או להסתיים. במקום ש־ρ היא אפס הם רק עוברים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
    {
      tex: "E = \\frac{\\sigma}{\\varepsilon_0}",
      text: {
        en: "The field just outside a conductor whose surface carries the density σ there.",
        he: "השדה ממש מחוץ למוליך, במקום שבו צפיפות המטען על פניו היא σ.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    },
    {
      tex: "E = \\frac{\\sigma}{2\\varepsilon_0}",
      text: {
        en: "The field of a wide sheet that carries σ in all, on each side of it. It is half of the value above, because the sheet sends its field both ways.",
        he: "השדה של יריעה רחבה שצפיפות המטען הכוללת שלה היא σ, בכל אחד מצדיה. הוא חצי מהערך שלמעלה, כי היריעה שולחת את השדה שלה לשני הכיוונים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    },
  ],
  table: {
    title: { en: "Charge densities, from the ground to a proton", he: "צפיפויות מטען, מהקרקע ועד פרוטון" },
    intro: {
      en: "Rounded. Worked out from measured fields, densities and sizes.",
      he: "ערכים מעוגלים. חושבו משדות, מצפיפויות ומגדלים שנמדדו.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Kind", he: "סוג" },
      { en: "Density", he: "צפיפות" },
    ],
    rows: [
      [{ en: "The ground in fine weather", he: "הקרקע במזג אוויר נאה" }, { en: "surface, σ", he: "משטחית, σ" }, "−1.1 nC/m²"],
      [{ en: "Metal surface in dry air, at most", he: "משטח מתכת באוויר יבש, לכל היותר" }, { en: "surface, σ", he: "משטחית, σ" }, "27 µC/m²"],
      [{ en: "Free electrons in copper", he: "האלקטרונים החופשיים בנחושת" }, { en: "volume, ρ", he: "נפחית, ρ" }, "−1.4 × 10¹⁰ C/m³"],
      [{ en: "Copper, everything counted", he: "נחושת, כולל הכול" }, { en: "volume, ρ", he: "נפחית, ρ" }, "0"],
      [{ en: "A proton, taken as an even ball", he: "פרוטון, כאילו היה כדור אחיד" }, { en: "volume, ρ", he: "נפחית, ρ" }, "3 × 10²⁵ C/m³"],
    ],
  },
  timeline: [
    {
      year: "1787",
      title: { en: "Charge stays on the surface", he: "המטען נשאר על פני השטח" },
      text: {
        en: "From this year to 1790 [[person:charles-augustin-de-coulomb|Charles-Augustin de Coulomb]] presents papers on how charge spreads over conductors. He touches a body with a small disc on an insulating handle and measures how much charge the disc has picked up.",
        he: "משנה זו ועד 1790 [[person:charles-augustin-de-coulomb|שארל־אוגוסטן דה קולון]] מציג מאמרים על האופן שבו מטען מתחלק על מוליכים. הוא נוגע בגוף בדסקית קטנה עם ידית מבודדת, ומודד כמה מטען עבר אליה.",
      },
    },
    {
      year: "1812",
      title: { en: "The calculation", he: "החישוב" },
      text: {
        en: "[[person:simeon-denis-poisson|Siméon Denis Poisson]] submits a paper on the distribution of electricity on the surface of conducting bodies, and works out what Coulomb had measured.",
        he: "[[person:simeon-denis-poisson|סימאון דני פואסון]] מגיש מאמר על התפלגות החשמל על פני גופים מוליכים, ומחשב את מה שקולון מדד.",
      },
    },
    {
      year: "1828",
      title: { en: "Green's essay", he: "החיבור של גרין" },
      text: {
        en: "George Green, a self-taught miller in Nottingham, publishes an essay that connects the density on a surface with the potential around it.",
        he: "ג׳ורג׳ גרין, טוחן מנוטינגהאם שלמד בכוחות עצמו, מפרסם חיבור שקושר בין הצפיפות על משטח לפוטנציאל שסביבו.",
      },
    },
    {
      year: "1913",
      title: { en: "The grains", he: "הגרגירים" },
      text: {
        en: "[[person:robert-millikan|Robert Millikan]] publishes his measurement of the charge of the electron. A smooth density is from now on an average over grains of known size.",
        he: "[[person:robert-millikan|רוברט מיליקן]] מפרסם את המדידה שלו של מטען האלקטרון. מעתה צפיפות חלקה היא ממוצע על גרגירים שגודלם ידוע.",
      },
    },
    {
      year: "1961",
      title: { en: "Inside the nucleus", he: "בתוך הגרעין" },
      text: {
        en: "Robert Hofstadter receives a share of the Nobel Prize in Physics. By firing electrons at nuclei he had measured how charge is distributed inside them.",
        he: "רוברט הופשטטר מקבל חלק מפרס נובל לפיזיקה. הוא ירה אלקטרונים על גרעינים, וכך מדד איך המטען מתחלק בתוכם.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is charge density in simple terms?", he: "מהי צפיפות מטען במילים פשוטות?" },
      answer: {
        en: "It tells how much charge there is in a given amount of space: on one metre of wire, one square metre of surface or in one cubic metre of material.",
        he: "היא אומרת כמה מטען יש ביחידת מרחב: במטר אחד של תיל, במטר רבוע אחד של משטח או במטר מעוקב אחד של חומר.",
      },
    },
    {
      question: { en: "What is the unit of charge density?", he: "מהי היחידה של צפיפות מטען?" },
      answer: {
        en: "C/m for linear density, C/m² for surface density and C/m³ for volume density.",
        he: "⁦C/m⁩ לצפיפות קווית, ⁦C/m²⁩ לצפיפות משטחית ו־⁦C/m³⁩ לצפיפות נפחית.",
      },
    },
    {
      question: { en: "What is the difference between λ, σ and ρ?", he: "מה ההבדל בין λ, σ ו־ρ?" },
      answer: {
        en: "They count charge along a line, over a surface and through a volume. Which one fits depends on whether the thickness of the body matters at your distance.",
        he: "הן סופרות מטען לאורך קו, על פני משטח ובתוך נפח. איזו מהן מתאימה תלוי בשאלה אם העובי של הגוף חשוב במרחק שלכם ממנו.",
      },
    },
    {
      question: { en: "Can charge density be negative?", he: "האם צפיפות מטען יכולה להיות שלילית?" },
      answer: {
        en: "Yes. It is negative where there are more electrons than protons.",
        he: "כן. היא שלילית במקום שבו יש יותר אלקטרונים מפרוטונים.",
      },
    },
    {
      question: { en: "How do you find the total charge from the density?", he: "איך מוצאים את המטען הכולל מתוך הצפיפות?" },
      answer: {
        en: "Multiply the density by the length, area or volume if it is even. If it varies, integrate it over the body.",
        he: "אם הצפיפות אחידה, כופלים אותה באורך, בשטח או בנפח. אם היא משתנה, עושים אינטגרל על פני כל הגוף.",
      },
    },
    {
      question: { en: "Why is charge density highest at sharp points?", he: "למה צפיפות המטען גבוהה ביותר בחודים?" },
      answer: {
        en: "The charges on a conductor push each other apart. On a tip there are fewer neighbours beside a charge to push it away along the surface, so more charge gathers there before the balance is reached.",
        he: "המטענים על מוליך דוחים זה את זה. בחוד יש למטען פחות שכנים מצדדיו שידחפו אותו הלאה לאורך פני השטח, ולכן יותר מטען נאסף שם עד שמגיעים לשיווי משקל.",
      },
    },
  ],
  related: [
    "electric-charge",
    "elementary-charge",
    "coulomb-unit",
    "electrical-conductor",
    "induced-charge",
    "bound-charge",
    "current-density",
    "gaussian-surface",
    "electric-field",
    "flux",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/5-5-calculating-electric-fields-of-charge-distributions",
      label: { en: "Linear, surface and volume charge density", he: "צפיפות מטען קווית, משטחית ונפחית" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Charge_density",
      label: { en: "Charge density, continuous and in grains", he: "צפיפות מטען, רציפה ובגרגירים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/DSB/Coulomb.pdf",
      label: { en: "Coulomb's papers on how charge spreads over conductors (PDF)", he: "המאמרים של קולון על התחלקות המטען על מוליכים (⁦PDF⁩)" },
      publisher: "Dictionary of Scientific Biography, via MacTutor",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Poisson/",
      label: { en: "Siméon Denis Poisson and his paper of 1812", he: "סימאון דני פואסון והמאמר שלו מ־1812" },
      publisher: "MacTutor",
    },
    {
      url: "https://en.wikipedia.org/wiki/George_Green_(mathematician)",
      label: { en: "George Green and his essay of 1828", he: "ג׳ורג׳ גרין והחיבור שלו מ־1828" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1961/hofstadter/facts/",
      label: { en: "Robert Hofstadter, Nobel Prize in Physics 1961", he: "רוברט הופשטטר, פרס נובל לפיזיקה 1961" },
      publisher: "Nobel Foundation",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?rp",
      label: { en: "The measured charge radius of the proton", he: "רדיוס המטען של הפרוטון, הערך המדוד" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Atmospheric_electricity",
      label: { en: "The field and charge of the ground in fine weather", he: "השדה והמטען של הקרקע במזג אוויר נאה" },
      publisher: "Wikipedia",
    },
  ],
};
