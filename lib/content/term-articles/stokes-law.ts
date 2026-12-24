import type { TermArticle } from "./types";

export const stokesLaw: TermArticle = {
  seo: {
    title: { en: "Stokes' Law: Formula, Falling Spheres and Viscosity", he: "חוק סטוקס: נוסחה, כדורים שוקעים וצמיגות" },
    description: {
      en: "Stokes' law gives the drag on a small sphere moving slowly in a viscous fluid: F = 6πηrv. When it holds, how it measures viscosity, and Millikan's use.",
      he: "חוק סטוקס נותן את הגרר על כדור קטן שנע לאט בזורם צמיג: ⁦F = 6πηrv⁩. מתי הוא תקף, איך מודדים בו צמיגות, והשימוש של מיליקן.",
    },
  },
  definition: [
    {
      en: "Stokes' law gives the [[term:drag|drag]] on a small sphere that moves slowly through a viscous fluid: $F_d = 6\\pi\\eta r v$. The force is proportional to the [[term:viscosity|viscosity]] $\\eta$ of the fluid, to the radius $r$ of the sphere and to its speed $v$.",
      he: "חוק סטוקס נותן את [[term:drag|הגרר]] על כדור קטן שנע לאט בזורם צמיג, כלומר בנוזל או בגז: $F_d = 6\\pi\\eta r v$. הכוח פרופורציוני ל[[term:viscosity|צמיגות]] $\\eta$ של הזורם, לרדיוס $r$ של הכדור ולמהירות שלו $v$.",
    },
    {
      en: "Two things in it are surprising. The force grows with the radius and not with the area, because a sphere drags along fluid from a region as wide as itself. And the density of the fluid does not appear at all: at such speeds pushing the fluid aside costs next to nothing, and all the resistance is the rubbing of one layer over the next.",
      he: "שני דברים בו מפתיעים. הכוח גדל עם הרדיוס ולא עם השטח, כי הכדור סוחב איתו זורם מאזור שרחב כמוהו. והצפיפות של הזורם לא מופיעה בכלל: במהירויות כאלה לדחוק את הזורם הצידה לא עולה כמעט כלום, וכל ההתנגדות היא שפשוף של שכבה אחת בשכבה שלידה.",
    },
    {
      en: "Let the sphere sink. Its weight, less the buoyancy, grows with $r^3$ and the drag only with $r$, so the steady speed grows with $r^2$. A ball twice as wide sinks four times as fast. Time one, and you have measured the viscosity.",
      he: "תנו לכדור לשקוע. המשקל שלו, פחות כוח הציפה, גדל כמו $r^3$, והגרר רק כמו $r$, ולכן המהירות הקבועה גדלה כמו $r^2$. כדור רחב פי שניים שוקע מהר פי ארבעה. מדדו את הזמן של כדור אחד, ומדדתם את הצמיגות.",
    },
    {
      scene: "FallingBallScene",
      caption: {
        en: "Time a steel ball between two marks and you know the viscosity. The dashed curve is Stokes' law, the solid one the drag measured on real spheres. In honey they agree. In olive oil a large ball falls much more slowly than the law says, and the computed viscosity comes out wrong.",
        he: "מדדו את זמן הנפילה של כדור פלדה בין שני סימנים, והצמיגות בידכם. העקומה המקווקוות היא חוק סטוקס, והרציפה היא הגרר שנמדד על כדורים אמיתיים. בדבש הן מתאימות. בשמן זית כדור גדול שוקע הרבה יותר לאט ממה שהחוק אומר, והצמיגות המחושבת יוצאת שגויה.",
      },
    },
    {
      en: "The instrument is called a falling-ball viscometer, and industry uses it to check the liquids it works with. In schools the liquid is often glycerol or syrup.",
      he: "המכשיר נקרא מד צמיגות של כדור נופל, ובתעשייה בודקים בו את הנוזלים שעובדים איתם. בבתי ספר הנוזל הוא לא פעם גליצרול או סירופ.",
    },
  ],
  sections: [
    {
      title: { en: "When Stokes' law holds", he: "מתי חוק סטוקס תקף" },
      blocks: [
        {
          en: "The law is for very slow flow, and slow is judged by the [[term:reynolds-number|Reynolds number]] $\\mathrm{Re} = 2\\rho r v/\\eta$. Well below 1 it is excellent. At 0.1 the real drag is 2% higher. At 1 it is already higher by some 15%, and the law begins to fail.",
          he: "החוק מיועד לזרימה איטית מאוד, ואיטיות נמדדת לפי [[term:reynolds-number|מספר ריינולדס]], $\\mathrm{Re} = 2\\rho r v/\\eta$. הרבה מתחת ל־1 החוק מצוין. ב־0.1 הגרר האמיתי גבוה ב־2%. ב־1 הוא כבר גבוה בכ־15%, והחוק מתחיל להיכשל.",
        },
        {
          en: "From there things get worse steadily. At a Reynolds number of 100 a sphere feels more than four times the drag that Stokes' law gives, and at 1,000 about twenty times. The part of the drag that comes from inertia, proportional to the square of the speed, has taken over.",
          he: "משם המצב רק הולך ומחמיר. במספר ריינולדס של 100 פועל על כדור גרר גדול יותר מפי ארבעה ממה שנותן חוק סטוקס, וב־1,000 בערך פי עשרים. החלק של הגרר שמקורו באינרציה, שפרופורציוני לריבוע המהירות, תפס את המקום.",
        },
        {
          en: "The law also assumes a smooth, rigid sphere, a fluid that sticks to its surface, and no walls nearby. A ball in a narrow tube sinks more slowly. A tiny gas bubble in very clean water rises faster than the law says, since its surface gives way.",
          he: "החוק גם מניח כדור חלק וקשיח, זורם שנצמד למשטח שלו, ושאין דפנות בסביבה. כדור בצינור צר שוקע לאט יותר. בועת גז זעירה במים נקיים מאוד עולה מהר יותר ממה שהחוק אומר, כי פני השטח שלה נענים לזרימה.",
        },
      ],
    },
    {
      title: { en: "Why clouds stay up, and mud settles", he: "למה עננים נשארים למעלה, ובוץ שוקע" },
      blocks: [
        {
          en: "[[person:george-gabriel-stokes|Stokes]] used the result at once. In the paper he read in Cambridge in December 1850 he worked out how fast a cloud droplet falls. For a droplet a thousandth of an inch across he found 1.6 inches per second, where the usual square law would have given 32. The suspension of the clouds, he concluded, is mainly due to the internal friction of air. His value for that friction was too low, and the modern answer is about half of his.",
          he: "[[person:george-gabriel-stokes|סטוקס]] השתמש בתוצאה מיד. במאמר שהציג בקיימברידג׳ בדצמבר 1850 הוא חישב באיזו מהירות נופלת טיפת ענן. לטיפה שרוחבה אלפית האינץ׳ הוא מצא 1.6 אינץ׳ בשנייה, במקום שהחוק הריבועי המקובל היה נותן 32. הריחוף של העננים, כך הסיק, נובע בעיקר מהחיכוך הפנימי של האוויר. הערך שלו לחיכוך הזה היה נמוך מדי, והתשובה של היום היא בערך חצי משלו.",
        },
        {
          en: "The square of the radius sorts particles by size. A grain of silt 0.01 mm across settles through a metre of still water in about three hours. One ten times smaller needs thirteen days. A lake clears slowly after a storm for this reason, and laboratories measure the grain size of soils by timing how they settle.",
          he: "ריבוע הרדיוס ממיין חלקיקים לפי גודל. גרגר טין ברוחב ⁦0.01 mm⁩ שוקע דרך מטר של מים עומדים בתוך כשלוש שעות. גרגר קטן ממנו פי עשרה צריך שלושה־עשר ימים. לכן אגם מצטלל לאט אחרי סערה, ובמעבדות מודדים את גודל הגרגרים בקרקע לפי הזמן שלוקח להם לשקוע.",
        },
      ],
    },
    {
      title: { en: "How Millikan weighed an oil drop", he: "איך מיליקן שקל טיפת שמן" },
      blocks: [
        {
          en: "Between 1909 and 1913 [[person:robert-millikan|Robert Millikan]] used Stokes' law as a balance for things too small to weigh. He sprayed oil between two metal plates and watched a single drop through a telescope. With no field it sank about a centimetre in 12 seconds. That speed gave its radius, 2.8 thousandths of a millimetre, and so its weight.",
          he: "בין 1909 ל־1913 השתמש [[person:robert-millikan|רוברט מיליקן]] בחוק סטוקס כמאזניים לדברים קטנים מכדי לשקול. הוא ריסס שמן בין שני לוחות מתכת, ועקב בטלסקופ אחרי טיפה אחת. בלי שדה היא שקעה כסנטימטר ב־12 שניות. מהמהירות הזאת מצא את הרדיוס שלה, 2.8 אלפיות המילימטר, ומכאן את המשקל.",
        },
        {
          scene: "OilDropScene",
          caption: {
            en: "Weigh the drop by its fall, then count its charges by its climb. The numbers are from drop No. 6 of the 1913 paper. Change the charge one unit at a time: the rising speed goes up in equal steps, and Millikan's own timings, the open circles, sit on whole numbers.",
            he: "שקלו את הטיפה לפי הנפילה, ואז ספרו את המטענים לפי העלייה. המספרים הם של טיפה מס׳ 6 מהמאמר של 1913. שנו את המטען ביחידה אחת בכל פעם: מהירות העלייה גדלה בצעדים שווים, והזמנים שמדד מיליקן עצמו, העיגולים הריקים, יושבים על מספרים שלמים.",
          },
        },
        {
          en: "Then he switched on the field and the drop climbed. Weight, field and the two speeds gave the electric charge on it. As it caught and lost charges from the air the speed jumped, always by multiples of one step. That step is the [[term:electric-charge|elementary charge]].",
          he: "אחר כך הפעיל את השדה, והטיפה עלתה. המשקל, השדה ושתי המהירויות נתנו את המטען החשמלי שעליה. כשהיא קלטה או איבדה מטענים מהאוויר המהירות קפצה, תמיד בכפולות של צעד אחד. הצעד הזה הוא [[term:electric-charge|המטען היסודי]].",
        },
        {
          en: "The drops were so small that they noticed the air was made of molecules, with gaps between them, and they fell a few percent faster than Stokes' law says. Millikan measured the correction and put it into the law. His result was 1.592 × 10⁻¹⁹ C; the value today is 1.602 × 10⁻¹⁹ C. Most of the difference came from the figure he used for the viscosity of air. His student Harvey Fletcher did much of the early work.",
          he: "הטיפות היו קטנות כל כך, שהן הרגישו שהאוויר עשוי ממולקולות עם רווחים ביניהן, ונפלו מהר יותר, בכמה אחוזים, ממה שאומר חוק סטוקס. מיליקן מדד את התיקון והכניס אותו לחוק. התוצאה שלו הייתה ⁦1.592 × 10⁻¹⁹ C⁩; הערך של היום הוא ⁦1.602 × 10⁻¹⁹ C⁩. רוב ההפרש בא מהערך שבו השתמש לצמיגות האוויר. חלק גדול מהעבודה המוקדמת עשה הסטודנט שלו הארווי פלטשר.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "F_d = 6\\pi\\eta r v",
      text: { en: "Stokes' law: the drag on a sphere of radius $r$ at small Reynolds number.", he: "חוק סטוקס: הגרר על כדור ברדיוס $r$ במספר ריינולדס קטן." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    },
    {
      tex: "v_t = \\dfrac{2 r^2 (\\rho_s - \\rho)\\,g}{9\\eta}",
      text: {
        en: "The steady speed of a sphere of density $\\rho_s$ sinking in a fluid of density $\\rho$.",
        he: "המהירות הקבועה של כדור בצפיפות $\\rho_s$ ששוקע בזורם בצפיפות $\\rho$.",
      },
    },
    {
      tex: "\\eta = \\dfrac{2 r^2 (\\rho_s - \\rho)\\,g}{9 v_t}",
      text: { en: "The same relation solved for the viscosity: the falling-ball viscometer.", he: "אותו קשר, פתור עבור הצמיגות: מד הצמיגות של כדור נופל." },
    },
    {
      tex: "C_d = \\dfrac{24}{\\mathrm{Re}}",
      text: { en: "Stokes' law written as a drag coefficient.", he: "חוק סטוקס כתוב כמקדם גרר." },
    },
    {
      tex: "v = \\dfrac{2 r^2 (\\rho_s - \\rho)\\,g}{9\\eta}\\left(1 + A\\dfrac{\\ell}{r}\\right)",
      text: {
        en: "Millikan's correction for a drop in air, where $\\ell$ is the free path of the molecules and $A$ is about 0.87.",
        he: "התיקון של מיליקן לטיפה באוויר, כאשר $\\ell$ היא הדרך החופשית של המולקולות ו־$A$ הוא בערך 0.87.",
      },
    },
  ],
  table: {
    title: { en: "Small things sinking", he: "דברים קטנים ששוקעים" },
    intro: {
      en: "Speeds from Stokes' law, near 20 °C. The last row shows where it stops working.",
      he: "המהירויות לפי חוק סטוקס, בסביבות ⁦20 °C⁩. השורה האחרונה מראה היכן הוא מפסיק לעבוד.",
    },
    header: [
      { en: "Body", he: "הגוף" },
      { en: "Speed", he: "מהירות" },
      { en: "Reynolds number", he: "מספר ריינולדס" },
    ],
    rows: [
      [
        { en: "Steel ball, 1 mm, in honey", he: "כדור פלדה, ⁦1 mm⁩, בדבש" },
        "0.35 mm/s",
        "0.00005",
      ],
      [
        { en: "Millikan's drop, 0.0055 mm, in air", he: "הטיפה של מיליקן, ⁦0.0055 mm⁩, באוויר" },
        "0.86 mm/s",
        "0.0003",
      ],
      [
        { en: "Silt grain, 0.01 mm, in water", he: "גרגר טין, ⁦0.01 mm⁩, במים" },
        "0.09 mm/s",
        "0.0009",
      ],
      [
        { en: "Cloud droplet, 0.02 mm, in air", he: "טיפת ענן, ⁦0.02 mm⁩, באוויר" },
        "12 mm/s",
        "0.02",
      ],
      [
        { en: "Steel ball, 2 mm, in glycerol", he: "כדור פלדה, ⁦2 mm⁩, בגליצרול" },
        "10 mm/s",
        "0.02",
      ],
      [
        { en: "Drizzle drop, 0.5 mm, in air", he: "טיפת טפטוף, ⁦0.5 mm⁩, באוויר" },
        { en: "The law says 7.5 m/s; the drop falls at about 2 m/s", he: "לפי החוק ⁦7.5 m/s⁩; הטיפה נופלת בכ־⁦2 m/s⁩" },
        "70",
      ],
    ],
  },
  timeline: [
    {
      year: "1850",
      title: { en: "The paper", he: "המאמר" },
      text: {
        en: "Stokes reads \"On the effect of the internal friction of fluids on the motion of pendulums\" in Cambridge. It is printed the year after. The sphere is a special case in a study of how air slows a pendulum.",
        he: "סטוקס מציג בקיימברידג׳ את המאמר ״על השפעת החיכוך הפנימי של זורמים על תנועתן של מטוטלות״. הוא נדפס בשנה שאחריה. הכדור הוא מקרה פרטי במחקר על האופן שבו האוויר מאט מטוטלת.",
      },
    },
    {
      year: { en: "1909 to 1913", he: "1909 עד 1913" },
      title: { en: "The oil drops", he: "טיפות השמן" },
      text: {
        en: "Millikan and Fletcher find the elementary charge from drops whose weight Stokes' law gives.",
        he: "מיליקן ופלטשר מוצאים את המטען היסודי מטיפות שאת משקלן נותן חוק סטוקס.",
      },
    },
    {
      year: "1913",
      title: { en: "A corrected law", he: "חוק מתוקן" },
      text: {
        en: "Millikan publishes 58 drops, followed over 60 days, with a correction to Stokes' law for very small spheres.",
        he: "מיליקן מפרסם 58 טיפות, שעקב אחריהן במשך 60 יום, עם תיקון לחוק סטוקס לכדורים קטנים מאוד.",
      },
    },
    {
      year: "1978",
      title: { en: "The whole curve", he: "העקומה כולה" },
      text: {
        en: "Clift, Grace and Weber gather the measurements into formulas that start from Stokes' law and go on to a Reynolds number of a million.",
        he: "קליפט, גרייס וובר מרכזים את המדידות לנוסחאות שמתחילות בחוק סטוקס וממשיכות עד מספר ריינולדס של מיליון.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is Stokes' law used for?", he: "למה משמש חוק סטוקס?" },
      answer: {
        en: "To measure viscosity with a falling ball, to find the size of fine particles from how fast they settle, and to calculate how droplets, dust and pollen drift in air.",
        he: "למדוד צמיגות בעזרת כדור נופל, למצוא את הגודל של חלקיקים דקים לפי המהירות שבה הם שוקעים, ולחשב איך טיפות, אבק ואבקת פרחים נסחפים באוויר.",
      },
    },
    {
      question: { en: "When does Stokes' law not apply?", he: "מתי חוק סטוקס לא תקף?" },
      answer: {
        en: "When the Reynolds number is not well below 1, when the body is far from round, or when walls or other particles are near. Raindrops, sports balls and swimmers are all far outside its range.",
        he: "כשמספר ריינולדס לא קטן בהרבה מ־1, כשהגוף רחוק מלהיות עגול, או כשיש בקרבתו דפנות או חלקיקים אחרים. טיפות גשם, כדורי ספורט ושחיינים נמצאים הרחק מחוץ לתחום שלו.",
      },
    },
    {
      question: { en: "Why does the drag not depend on the density of the fluid?", he: "למה הגרר לא תלוי בצפיפות של הזורם?" },
      answer: {
        en: "Density measures how hard it is to speed the fluid up. In very slow flow that effort is negligible beside the viscous rubbing, so only viscosity appears. Density still enters through buoyancy when the sphere sinks.",
        he: "הצפיפות אומרת כמה קשה להאיץ את הזורם. בזרימה איטית מאוד המאמץ הזה זניח לעומת השפשוף הצמיגי, ולכן רק הצמיגות מופיעה. כשהכדור שוקע, הצפיפות בכל זאת נכנסת דרך כוח הציפה.",
      },
    },
    {
      question: { en: "Is this the same as Stokes' theorem?", he: "האם זה אותו דבר כמו משפט סטוקס?" },
      answer: {
        en: "No. The theorem is about integrals of vector fields along curves and over surfaces. It carries the name of the same man.",
        he: "לא. המשפט עוסק באינטגרלים של שדות וקטוריים לאורך עקומות ועל פני משטחים. הוא נקרא על שם אותו אדם.",
      },
    },
  ],
  related: ["drag", "viscosity", "terminal-velocity", "reynolds-number", "drag-coefficient", "electric-charge"],
  links: [
    {
      url: "https://www3.nd.edu/~powers/ame.60635/stokes1851.pdf",
      label: { en: "Stokes' paper on the internal friction of fluids (read 1850)", he: "המאמר של סטוקס על החיכוך הפנימי של זורמים (הוצג ב־1850)" },
      publisher: "University of Notre Dame",
    },
    {
      url: "https://ifsc.usp.br/lavfis/wp-content/uploads/2024/04/On-the-Elementary-Electrical-Charge-and-the-Avogadro-Constant.pdf",
      label: { en: "Millikan's paper of 1913, with the table for drop No. 6", he: "המאמר של מיליקן מ־1913, עם הטבלה של טיפה מס׳ 6" },
      publisher: "University of São Paulo",
    },
    {
      url: "https://en.wikipedia.org/wiki/Stokes%27_law",
      label: { en: "Stokes' law, with the falling-sphere viscometer", he: "חוק סטוקס, עם מד הצמיגות של כדור נופל" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Oil_drop_experiment",
      label: { en: "The oil drop experiment and Fletcher's part in it", he: "ניסוי טיפת השמן והחלק של פלטשר בו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/List_of_viscosities",
      label: { en: "Viscosities of glycerol, honey and oils", he: "הצמיגות של גליצרול, של דבש ושל שמנים" },
      publisher: "Wikipedia",
    },
    {
      url: "https://fluids.readthedocs.io/_modules/fluids/drag.html",
      label: { en: "Formulas for the drag of a sphere, with those of Clift, Grace and Weber", he: "נוסחאות לגרר על כדור, ובהן אלה של קליפט, גרייס וובר" },
      publisher: "fluids documentation",
    },
  ],
};
