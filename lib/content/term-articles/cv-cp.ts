import type { TermArticle } from "./types";

export const cvCp: TermArticle = {
  seo: {
    title: { en: "C_P vs C_V: Why They Differ, Mayer's Relation, Values", he: "⁦C_P⁩ ו־⁦C_V⁩: למה הם שונים, יחס מאייר וערכים" },
    description: {
      en: "A gas has two heat capacities: C_V at constant volume and the larger C_P at constant pressure. Why C_P − C_V = R, what their ratio does, and a table.",
      he: "לגז יש שני קיבולי חום: ⁦C_V⁩ בנפח קבוע ו־⁦C_P⁩, הגדול יותר, בלחץ קבוע. למה ⁦C_P − C_V = R⁩, מה עושה המנה שלהם, וטבלת ערכים.",
    },
  },
  definition: [
    {
      en: "$C_V$ and $C_P$ are the two heat capacities of a gas. $C_V$ is the heat that warms it by one degree while its volume is held fixed. $C_P$ is the heat that does so while its pressure is held fixed and it is free to expand. $C_P$ is always the larger.",
      he: "$C_V$ ו־$C_P$ הם שני קיבולי החום של גז. $C_V$ הוא החום שמחמם אותו במעלה אחת כשהנפח שלו מוחזק קבוע. $C_P$ הוא החום שעושה זאת כשהלחץ שלו מוחזק קבוע והוא חופשי להתפשט. $C_P$ הוא תמיד הגדול מביניהם.",
    },
    {
      en: "The reason is work. A gas that expands pushes its surroundings back, and the energy for that comes out of the heat you supply. In a closed, rigid vessel nothing is pushed, and all the heat goes into making the gas hotter.",
      he: "הסיבה היא עבודה. גז שמתפשט דוחף את הסביבה שלו, והאנרגיה לכך באה מהחום שאתם נותנים. בכלי סגור וקשיח שום דבר אינו נדחף, וכל החום הולך לחימום הגז.",
    },
    {
      scene: "CvCpPistonScene",
      caption: {
        en: "Two cylinders, one mole of gas in each, the same heat into both. The pinned piston shows heating at constant volume, C_V. The free piston shows heating at constant pressure, C_P: part of the heat lifts the piston, and the gas ends less hot.",
        he: "שני גלילים, מול אחד של גז בכל אחד, אותו חום לשניהם. הבוכנה המקובעת מראה חימום בנפח קבוע, ⁦C_V⁩. הבוכנה החופשית מראה חימום בלחץ קבוע, ⁦C_P⁩: חלק מהחום מרים את הבוכנה, והגז מסיים חם פחות.",
      },
    },
    {
      en: "Put 1000 J into a mole of helium. With the piston pinned it warms by 80 K, with the piston free by only 48 K, because 400 J have gone into lifting. Divide the heat by the rise and you have the two capacities per mole: 12.5 and 20.8 J/(mol·K).",
      he: "תנו ⁦1000 J⁩ למול של הליום. כשהבוכנה מקובעת הוא מתחמם ב־⁦80 K⁩, וכשהיא חופשית רק ב־⁦48 K⁩, כי ⁦400 J⁩ הושקעו בהרמה. חלקו את החום בעליית הטמפרטורה, ותקבלו את שני קיבולי החום למול: 12.5 ו־⁦20.8 J/(mol·K)⁩.",
    },
    {
      en: "The letters V and P name what is held constant, the volume or the pressure. Capital letters are used here for one [[term:mole|mole]]. The small $c_V$ and $c_P$ count per kilogram; for air they are about 718 and 1005 J/(kg·K). What a molar value means in general, for solids and liquids too, is told in the article on [[term:molar-heat-capacity|molar heat capacity]].",
      he: "האותיות V ו־P מציינות מה מוחזק קבוע, הנפח או הלחץ. אותיות גדולות משמשות כאן ל[[term:mole|מול]] אחד. האותיות הקטנות $c_V$ ו־$c_P$ הן לקילוגרם; באוויר הן בערך 718 ו־⁦1005 J/(kg·K)⁩. מה פירושו של ערך מולרי באופן כללי, גם למוצקים ולנוזלים, מסופר במאמר על [[term:molar-heat-capacity|קיבול חום מולרי]].",
    },
  ],
  sections: [
    {
      title: { en: "Mayer's relation: the difference is R", he: "יחס מאייר: ההפרש הוא R" },
      blocks: [
        {
          en: "For an ideal gas the difference can be worked out in a few lines. Take one mole at 300 K under a pressure of 100 kPa. It fills 24.9 litres. Warm it by one kelvin at constant pressure, and its volume grows by one part in 300, which is 0.083 litres. The work of pushing the surroundings back is the pressure times this change, $100 \\times 0.083 = 8.3\\ \\text{J}$.",
          he: "בגז אידאלי אפשר לחשב את ההפרש בכמה שורות. קחו מול אחד ב־⁦300 K⁩ בלחץ של ⁦100 kPa⁩. הוא ממלא 24.9 ליטר. חממו אותו בקלווין אחד בלחץ קבוע, והנפח שלו גדל בחלק אחד מ־300, שהוא 0.083 ליטר. העבודה של דחיפת הסביבה היא הלחץ כפול השינוי הזה, $100 \\times 0.083 = 8.3\\ \\text{J}$.",
        },
        {
          en: "Now take a pressure ten times higher. The gas fills a tenth of the volume and swells by a tenth as much, against ten times the pressure. The work is 8.3 J again. In symbols, $PV = RT$ for one mole, so at constant pressure $P\\,\\Delta V = R\\,\\Delta T$, and for one kelvin that is $R$, the [[term:gas-constant|gas constant]].",
          he: "עכשיו קחו לחץ גבוה פי עשרה. הגז ממלא עשירית מהנפח ותופח בעשירית מהשיעור הקודם, כנגד לחץ גדול פי עשרה. העבודה היא שוב ⁦8.3 J⁩. בסימנים, $PV = RT$ למול אחד, ולכן בלחץ קבוע $P\\,\\Delta V = R\\,\\Delta T$, ולקלווין אחד זה $R$, [[term:gas-constant|קבוע הגזים]].",
        },
        {
          en: "The rest of the heat is the same in both cases. The [[term:internal-energy|internal energy]] of an ideal gas depends on its temperature alone, so one kelvin costs $C_V$ whether the gas expands or not. Heat at constant pressure is therefore $C_V$ plus $R$:",
          he: "שאר החום זהה בשני המקרים. [[term:internal-energy|האנרגיה הפנימית]] של גז אידאלי תלויה בטמפרטורה שלו בלבד, ולכן קלווין אחד עולה $C_V$, בין שהגז מתפשט ובין שלא. החום בלחץ קבוע הוא אפוא $C_V$ ועוד $R$:",
        },
        {
          en: "$C_P - C_V = R = 8.314$ J/(mol·K). This is Mayer's relation, after [[person:julius-von-mayer|Julius von Mayer]], a physician in Heilbronn. In 1842 he read it from the other side. The difference between the two heat capacities was known in units of heat, and the work of expansion could be calculated in units of work. Setting them equal gave him the amount of work that corresponds to a unit of heat, years before the best measurements of [[person:james-prescott-joule|James Joule]]. The story is told in [[/thermodynamics/heat-and-the-caloric-theory|heat and the caloric theory]].",
          he: "$C_P - C_V = R = 8.314$ ⁦J/(mol·K)⁩. זה יחס מאייר, על שם [[person:julius-von-mayer|יוליוס פון מאייר]], רופא בהיילברון. ב־1842 הוא קרא אותו מהצד השני. ההפרש בין שני קיבולי החום היה ידוע ביחידות של חום, ואת עבודת ההתפשטות אפשר היה לחשב ביחידות של עבודה. השוויון ביניהם נתן לו את כמות העבודה שמתאימה ליחידה של חום, שנים לפני המדידות הטובות ביותר של [[person:james-prescott-joule|ג׳יימס ג׳ול]]. הסיפור מופיע בעמוד [[/thermodynamics/heat-and-the-caloric-theory|חום ותאוריית הקלוריק]].",
        },
      ],
    },
    {
      title: { en: "The size of C_V, and how it changes", he: "הגודל של ⁦C_V⁩, ואיך הוא משתנה" },
      blocks: [
        {
          en: "The difference is the same for all ideal gases, but the values are not. $C_V$ depends on what the molecules can do with energy. Single atoms can only fly about, in three directions. Molecules of two atoms can also turn, and at high temperature vibrate. Each way that is active adds to $C_V$; the [[term:equipartition-theorem|equipartition theorem]] gives $\\tfrac12 R$ for each direction of flight and each axis of rotation.",
          he: "ההפרש זהה בכל הגזים האידאליים, אבל הערכים לא. $C_V$ תלוי במה שהמולקולות יכולות לעשות עם אנרגיה. אטומים בודדים יכולים רק לעוף, בשלושה כיוונים. מולקולות של שני אטומים יכולות גם להסתובב, ובטמפרטורה גבוהה גם להתנודד. כל דרך פעילה מוסיפה ל־$C_V$; [[term:equipartition-theorem|משפט החלוקה השווה]] נותן $\\tfrac12 R$ לכל כיוון של תעופה ולכל ציר של סיבוב.",
        },
        {
          scene: "HeatCapacityPairScene",
          caption: {
            en: "Both heat capacities of a gas from 50 to 2500 kelvin. The two curves climb together as the molecules begin to turn and then to vibrate. The band between them never changes its width, R. The curves are computed for ideal gases.",
            he: "שני קיבולי החום של גז, מ־50 ועד 2500 קלווין. שתי העקומות מטפסות יחד כשהמולקולות מתחילות להסתובב ואחר כך להתנודד. הרצועה שביניהן אינה משנה לעולם את רוחבה, R. העקומות מחושבות לגזים אידאליים.",
          },
        },
        {
          en: "Hydrogen shows the whole ladder. At 50 K it has the values of a gas of single atoms, 12.5 and 20.8. Near room temperature its molecules turn freely, and it has 20.4 and 28.8. Above 1000 K vibration sets in. The steps exist because rotation and vibration take energy only in quanta, and a cold gas cannot pay for the first one. Classical physics had no explanation for this.",
          he: "מימן מראה את הסולם כולו. ב־⁦50 K⁩ יש לו הערכים של גז של אטומים בודדים, 12.5 ו־20.8. ליד טמפרטורת החדר המולקולות שלו מסתובבות בחופשיות, ויש לו 20.4 ו־28.8. מעל ⁦1000 K⁩ מתחילה התנודה. המדרגות קיימות מפני שסיבוב ותנודה קולטים אנרגיה רק בקוונטים, וגז קר אינו יכול לשלם על הראשון שבהם. לפיזיקה הקלאסית לא היה לכך הסבר.",
        },
      ],
    },
    {
      title: { en: "The ratio C_P/C_V", he: "המנה ⁦C_P/C_V⁩" },
      blocks: [
        {
          en: "The ratio of the two is called $\\gamma$, the [[term:adiabatic-exponent|adiabatic exponent]]. Since $C_P = C_V + R$, it equals $1 + R/C_V$. It is 5/3 for single atoms, about 1.40 for air and lower still for larger molecules, and always greater than 1.",
          he: "המנה של השניים נקראת $\\gamma$, [[term:adiabatic-exponent|המעריך האדיאבטי]]. מכיוון ש־$C_P = C_V + R$, היא שווה ל־$1 + R/C_V$. היא ⁦5/3⁩ באטומים בודדים, בערך 1.40 באוויר ונמוכה עוד יותר במולקולות גדולות יותר, ותמיד גדולה מ־1.",
        },
        {
          en: "This number decides how a gas behaves when no heat can flow, in an [[term:adiabatic-process|adiabatic process]]. The larger it is, the hotter the gas gets when it is squeezed. It also enters the speed of sound, since a sound wave squeezes air too quickly for heat to escape. The connection works in both directions, and the speed of sound in a gas is a good way to measure $\\gamma$. Our page on [[/thermodynamics/isothermal-and-adiabatic-processes|isothermal and adiabatic processes]] shows where the ratio comes from.",
          he: "המספר הזה קובע איך גז מתנהג כשחום אינו יכול לזרום, ב[[term:adiabatic-process|תהליך אדיאבטי]]. ככל שהוא גדול יותר, הגז מתחמם יותר כשדוחסים אותו. הוא נכנס גם למהירות הקול, כי גל קול דוחס את האוויר מהר מכדי שחום יספיק לברוח. הקשר פועל בשני הכיוונים, ומהירות הקול בגז היא דרך טובה למדוד את $\\gamma$. העמוד שלנו על [[/thermodynamics/isothermal-and-adiabatic-processes|תהליכים איזותרמיים ואדיאבטיים]] מראה מאיפה המנה באה.",
        },
      ],
    },
    {
      title: { en: "Which one do you measure, and which one do you use?", he: "את מי מהם מודדים, ובמי מהם משתמשים?" },
      blocks: [
        {
          en: "$C_P$ is the easy one. Let warm gas flow at constant pressure through a tube in cold water, and compare how much the gas cools with how much the water warms. $C_V$ is hard to measure directly because the vessel gets in the way. A litre of air takes less than one joule per kelvin, and a glass jar around it takes several hundred. So $C_V$ is usually found from $C_P$ by Mayer's relation, or from the speed of sound.",
          he: "$C_P$ הוא הקל. הזרימו גז חם בלחץ קבוע דרך צינור שטבול במים קרים, והשוו בכמה הגז מתקרר לכמה המים מתחממים. את $C_V$ קשה למדוד ישירות, כי הכלי מפריע. ליטר של אוויר צריך פחות מג׳אול אחד לקלווין, וצנצנת הזכוכית שסביבו כמה מאות. לכן בדרך כלל מוצאים את $C_V$ מתוך $C_P$ לפי יחס מאייר, או ממהירות הקול.",
        },
        {
          en: "In use the rule is simple. Take $C_V$ for a gas in a closed vessel, an [[term:isochoric-process|isochoric process]]. Take $C_P$ for a gas that can expand against a steady pressure, an [[term:isobaric-process|isobaric process]]. Air in a heated room belongs to the second kind: the room is not sealed, and the pressure stays that of the atmosphere. There is one more use of $C_V$, and it surprises many students. The change of internal energy of an ideal gas is $n\\,C_V\\,\\Delta T$ in *every* process, also when the volume is not constant.",
          he: "בשימוש הכלל פשוט. קחו $C_V$ לגז בכלי סגור, [[term:isochoric-process|תהליך איזוכורי]]. קחו $C_P$ לגז שיכול להתפשט כנגד לחץ קבוע, [[term:isobaric-process|תהליך איזובארי]]. האוויר בחדר מחומם שייך לסוג השני: החדר אינו אטום, והלחץ נשאר הלחץ של האטמוספרה. ל־$C_V$ יש עוד שימוש אחד, שמפתיע סטודנטים רבים. שינוי האנרגיה הפנימית של גז אידאלי הוא $n\\,C_V\\,\\Delta T$ ב*כל* תהליך, גם כשהנפח אינו קבוע.",
        },
      ],
    },
    {
      title: { en: "Liquids and solids", he: "נוזלים ומוצקים" },
      blocks: [
        {
          en: "Liquids and solids have two heat capacities as well, but they expand so little that the two lie close together. Tables give $C_P$, since keeping a warming solid at fixed volume would take enormous pressure. For copper at 25 °C the difference is about 0.7 J/(mol·K), 3 % of the whole. For water it is about 1 %, and near 4 °C it vanishes: there water neither expands nor contracts when it is warmed.",
          he: "גם לנוזלים ולמוצקים יש שני קיבולי חום, אבל הם מתפשטים כל כך מעט שהשניים קרובים זה לזה. טבלאות נותנות את $C_P$, כי כדי להחזיק מוצק שמתחמם בנפח קבוע היה צריך לחץ עצום. בנחושת ב־⁦25 °C⁩ ההפרש הוא בערך ⁦0.7 J/(mol·K)⁩, ‏⁦3 %⁩ מהסך הכול. במים הוא בערך ⁦1 %⁩, וליד ⁦4 °C⁩ הוא נעלם: שם המים אינם מתפשטים ואינם מתכווצים כשמחממים אותם.",
        },
        {
          en: "The general rule is $C_P - C_V = T\\,V\\beta^2 K$, where $V$ is the volume of one mole, $\\beta$ the coefficient of [[term:thermal-expansion|thermal expansion]] and $K$ the bulk modulus at constant temperature, which measures the resistance to being squeezed. For an ideal gas $\\beta = 1/T$ and $K = P$, and the rule gives $PV/T = R$, as it should. Because $\\beta$ is squared, $C_P$ is larger even for something that shrinks when it is warmed, such as water below 4 °C.",
          he: "הכלל הכללי הוא $C_P - C_V = T\\,V\\beta^2 K$, כאשר $V$ הוא הנפח של מול אחד, $\\beta$ הוא המקדם של [[term:thermal-expansion|ההתפשטות התרמית]] ו־$K$ הוא מודול הנפח בטמפרטורה קבועה, שמודד את ההתנגדות לדחיסה. בגז אידאלי $\\beta = 1/T$ ו־$K = P$, והכלל נותן $PV/T = R$, כמו שצריך. מפני ש־$\\beta$ מופיע בריבוע, $C_P$ גדול יותר גם במשהו שמתכווץ כשמחממים אותו, כמו מים מתחת ל־⁦4 °C⁩.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "Q = n\\,C_V\\,\\Delta T \\quad (V = \\text{const}), \\qquad Q = n\\,C_P\\,\\Delta T \\quad (P = \\text{const})",
      text: {
        en: "What the two capacities mean: the heat that warms n moles by ΔT, in a rigid vessel and under a constant pressure.",
        he: "מה אומרים שני קיבולי החום: החום שמחמם n מולים ב־ΔT, בכלי קשיח ובלחץ קבוע.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "C_P - C_V = R",
      text: {
        en: "Mayer's relation for one mole of an ideal gas. The difference is the work of expansion per kelvin. Per kilogram it is R divided by the molar mass, 287 J/(kg·K) for air.",
        he: "יחס מאייר למול אחד של גז אידאלי. ההפרש הוא עבודת ההתפשטות לקלווין. לקילוגרם הוא R חלקי המסה המולרית, ⁦287 J/(kg·K)⁩ לאוויר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    },
    {
      tex: "\\gamma = \\frac{C_P}{C_V}, \\qquad C_V = \\frac{R}{\\gamma - 1}, \\qquad C_P = \\frac{\\gamma R}{\\gamma - 1}",
      text: {
        en: "The ratio, and how to get both capacities back from it. With γ = 1.4 they are 20.8 and 29.1 J/(mol·K).",
        he: "המנה, ואיך מקבלים ממנה בחזרה את שני קיבולי החום. עם ⁦γ = 1.4⁩ הם 20.8 ו־⁦29.1 J/(mol·K)⁩.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    },
    {
      tex: "C_V = \\frac{f}{2}\\,R, \\qquad C_P = \\frac{f + 2}{2}\\,R",
      text: {
        en: "Classical values for molecules that hold energy in f ways: f = 3 for single atoms, f = 5 for molecules of two atoms near room temperature.",
        he: "הערכים הקלאסיים למולקולות שמחזיקות אנרגיה ב־f דרכים: ⁦f = 3⁩ לאטומים בודדים, ⁦f = 5⁩ למולקולות של שני אטומים ליד טמפרטורת החדר.",
      },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "C_P - C_V = T\\,V\\,\\beta^2 K",
      text: {
        en: "The general rule for one mole of any substance. β is the volume expansion coefficient, K the bulk modulus at constant temperature and V the molar volume.",
        he: "הכלל הכללי למול אחד של כל חומר. β הוא מקדם ההתפשטות הנפחית, K הוא מודול הנפח בטמפרטורה קבועה ו־V הוא הנפח המולרי.",
      },
    },
  ],
  table: {
    title: { en: "C_P and C_V at 25 °C, in J/(mol·K)", he: "⁦C_P⁩ ו־⁦C_V⁩ ב־⁦25 °C⁩, ב־⁦J/(mol·K)⁩" },
    intro: {
      en: "Steam is given at 100 °C. The differences and ratios are taken before rounding. Gases of light molecules come very close to R = 8.31; carbon dioxide and steam, which are less ideal, lie a little above. For copper the value of C_V is calculated from its expansion and its stiffness.",
      he: "הקיטור ניתן ב־⁦100 °C⁩. ההפרשים והמנות חושבו לפני העיגול. גזים של מולקולות קלות קרובים מאוד ל־⁦R = 8.31⁩; פחמן דו־חמצני וקיטור, שהם אידאליים פחות, נמצאים מעט מעליו. בנחושת הערך של ⁦C_V⁩ מחושב מההתפשטות ומהקשיחות שלה.",
    },
    header: [
      { en: "Substance", he: "חומר" },
      { en: "C_P", he: "⁦C_P⁩" },
      { en: "C_V", he: "⁦C_V⁩" },
      { en: "C_P − C_V", he: "⁦C_P − C_V⁩" },
      { en: "C_P/C_V", he: "⁦C_P/C_V⁩" },
    ],
    rows: [
      [{ en: "Helium, neon, argon", he: "הליום, נאון, ארגון" }, "20.8", "12.5", "8.3", "1.67"],
      [{ en: "Hydrogen", he: "מימן" }, "28.8", "20.5", "8.3", "1.41"],
      [{ en: "Nitrogen", he: "חנקן" }, "29.1", "20.8", "8.3", "1.40"],
      [{ en: "Oxygen", he: "חמצן" }, "29.4", "21.0", "8.4", "1.40"],
      [{ en: "Carbon dioxide", he: "פחמן דו־חמצני" }, "36.9", "28.5", "8.5", "1.30"],
      [{ en: "Steam, 100 °C", he: "קיטור, ⁦100 °C⁩" }, "36.5", "27.5", "9.0", "1.33"],
      [{ en: "Water, liquid", he: "מים, נוזל" }, "75.4", "74.6", "0.8", "1.01"],
      [{ en: "Copper", he: "נחושת" }, "24.5", "23.7", "0.7", "1.03"],
    ],
  },
  timeline: [
    {
      year: "1813",
      title: { en: "Gases at constant pressure", he: "גזים בלחץ קבוע" },
      text: {
        en: "François Delaroche and Jacques Étienne Bérard publish heat capacities of common gases at constant pressure, accepted as the best available. They also believe that they see the heat capacity of air fall as the pressure rises, an error that long supported the idea of heat as a substance.",
        he: "פרנסואה דלארוש וז׳אק אטיין ברר מפרסמים קיבולי חום של גזים נפוצים בלחץ קבוע, שהתקבלו כטובים ביותר שהיו בנמצא. הם גם סבורים שראו את קיבול החום של האוויר יורד כשהלחץ עולה, טעות שתמכה זמן רב ברעיון שחום הוא חומר.",
      },
    },
    {
      year: "1816",
      title: { en: "The ratio in the speed of sound", he: "המנה שבמהירות הקול" },
      text: {
        en: "[[person:pierre-simon-laplace|Pierre-Simon Laplace]] shows that Newton's formula for the speed of sound must be corrected by the ratio of the two heat capacities of air.",
        he: "[[person:pierre-simon-laplace|פייר־סימון לפלס]] מראה שצריך לתקן את הנוסחה של ניוטון למהירות הקול בעזרת המנה של שני קיבולי החום של האוויר.",
      },
    },
    {
      year: "1819",
      title: { en: "The ratio in a flask", he: "המנה בתוך כלי" },
      text: {
        en: "Nicolas Clément and Charles Desormes publish an experiment that yields the ratio from two pressures, with a large vessel, a valve and a gauge.",
        he: "ניקולא קלמן ושארל דזורם מפרסמים ניסוי שנותן את המנה משני לחצים, עם כלי גדול, שסתום ומד לחץ.",
      },
    },
    {
      year: "1842",
      title: { en: "The difference is work", he: "ההפרש הוא עבודה" },
      text: {
        en: "[[person:julius-von-mayer|Julius von Mayer]] takes the difference of the two capacities to be the work of expansion and calculates from it how much work a unit of heat is worth.",
        he: "[[person:julius-von-mayer|יוליוס פון מאייר]] מזהה את ההפרש בין שני קיבולי החום עם עבודת ההתפשטות, ומחשב ממנו כמה עבודה שווה יחידה של חום.",
      },
    },
    {
      year: "1876",
      title: { en: "Single atoms at last", he: "סוף סוף אטומים בודדים" },
      text: {
        en: "August Kundt and Emil Warburg measure the speed of sound in mercury vapour and find a ratio of 1.67, the value that kinetic theory had predicted for single atoms and that no common gas had shown.",
        he: "אוגוסט קונדט ואמיל ורבורג מודדים את מהירות הקול באדי כספית ומוצאים מנה של 1.67, הערך שהתאוריה הקינטית חזתה לאטומים בודדים ושום גז נפוץ לא הראה.",
      },
    },
    {
      year: "1888",
      title: { en: "Constant volume, directly", he: "נפח קבוע, ישירות" },
      text: {
        en: "John Joly measures the heat capacity of gases at constant volume. He holds a sphere of compressed gas and an empty one in steam and weighs how much more water condenses on the full one.",
        he: "ג׳ון ג׳ולי מודד את קיבול החום של גזים בנפח קבוע. הוא מחזיק בקיטור כדור של גז דחוס וכדור ריק, ושוקל כמה יותר מים מתעבים על המלא.",
      },
    },
    {
      year: "1912",
      title: { en: "Hydrogen in the cold", he: "מימן בקור" },
      text: {
        en: "Arnold Eucken in Berlin finds that near 40 K hydrogen has the heat capacity of a gas of single atoms. The rotation of its molecules has stopped, as quantum theory requires.",
        he: "ארנולד אויקן בברלין מוצא שליד ⁦40 K⁩ יש למימן קיבול חום של גז של אטומים בודדים. הסיבוב של המולקולות שלו נפסק, כפי שתורת הקוונטים דורשת.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Why is C_P greater than C_V?", he: "למה ⁦C_P⁩ גדול מ־⁦C_V⁩?" },
      answer: {
        en: "At constant pressure a gas expands as it warms and does work on its surroundings. The heat has to cover that work as well as the rise in temperature. At constant volume there is no work, so less heat is enough.",
        he: "בלחץ קבוע גז מתפשט כשהוא מתחמם ועושה עבודה על סביבתו. החום צריך לכסות את העבודה הזאת וגם את עליית הטמפרטורה. בנפח קבוע אין עבודה, ולכן מספיק פחות חום.",
      },
    },
    {
      question: { en: "What is Mayer's relation?", he: "מהו יחס מאייר?" },
      answer: {
        en: "$C_P - C_V = R$ for one mole of an ideal gas, with $R = 8.314$ J/(mol·K). It holds at every temperature, even where $C_P$ and $C_V$ themselves change. Real gases at ordinary pressure follow it to about 1 %, and less well close to the point where they condense.",
        he: "$C_P - C_V = R$ למול אחד של גז אידאלי, עם $R = 8.314$ ⁦J/(mol·K)⁩. הוא מתקיים בכל טמפרטורה, גם כש־$C_P$ ו־$C_V$ עצמם משתנים. גזים אמיתיים בלחץ רגיל מקיימים אותו בדיוק של ⁦1 %⁩ בערך, ופחות טוב קרוב לנקודה שבה הם מתעבים.",
      },
    },
    {
      question: { en: "What are C_P and C_V of air?", he: "מהם ⁦C_P⁩ ו־⁦C_V⁩ של אוויר?" },
      answer: {
        en: "Near room temperature $C_P$ is about 29.1 and $C_V$ about 20.8 J/(mol·K). Per kilogram that is 1005 and 718 J/(kg·K). The ratio is 1.40.",
        he: "ליד טמפרטורת החדר $C_P$ הוא בערך 29.1 ו־$C_V$ בערך ⁦20.8 J/(mol·K)⁩. לקילוגרם אלה 1005 ו־⁦718 J/(kg·K)⁩. המנה היא 1.40.",
      },
    },
    {
      question: { en: "Why is C_V used for ΔU even when the volume changes?", he: "למה משתמשים ב־⁦C_V⁩ ל־ΔU גם כשהנפח משתנה?" },
      answer: {
        en: "Because the internal energy of an ideal gas depends on temperature alone. Its change between two temperatures is the same on every path, so it can be taken from the simplest one, heating at constant volume, where all the heat becomes internal energy: $\\Delta U = n\\,C_V\\,\\Delta T$.",
        he: "כי האנרגיה הפנימית של גז אידאלי תלויה בטמפרטורה בלבד. השינוי שלה בין שתי טמפרטורות זהה בכל מסלול, ולכן אפשר לקחת אותו מהמסלול הפשוט ביותר, חימום בנפח קבוע, שבו כל החום נעשה אנרגיה פנימית: $\\Delta U = n\\,C_V\\,\\Delta T$.",
      },
    },
    {
      question: { en: "Can C_P equal C_V?", he: "האם ⁦C_P⁩ יכול להיות שווה ל־⁦C_V⁩?" },
      answer: {
        en: "Yes, where a substance does not expand when it is warmed. Water near 4 °C is the best known case. Near absolute zero the two also come together, since both go to zero.",
        he: "כן, כשחומר אינו מתפשט בזמן שמחממים אותו. מים ליד ⁦4 °C⁩ הם המקרה המוכר ביותר. גם ליד האפס המוחלט השניים נפגשים, כי שניהם שואפים לאפס.",
      },
    },
  ],
  related: [
    "molar-heat-capacity",
    "adiabatic-exponent",
    "gas-constant",
    "isobaric-process",
    "isochoric-process",
    "specific-heat-capacity",
    "equipartition-theorem",
    "internal-energy",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/3-5-heat-capacities-of-an-ideal-gas",
      label: { en: "Heat capacities of an ideal gas", he: "קיבולי החום של גז אידאלי" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Mayer%27s_relation",
      label: { en: "Mayer's relation and its general form", he: "יחס מאייר והצורה הכללית שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Heat_capacity_ratio",
      label: { en: "The ratio of the heat capacities", he: "המנה של קיבולי החום" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Table_of_specific_heat_capacities",
      label: { en: "Molar heat capacities at constant pressure and at constant volume", he: "קיבולי חום מולריים בלחץ קבוע ובנפח קבוע" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Copper",
      label: { en: "Expansion and bulk modulus of copper", he: "ההתפשטות ומודול הנפח של נחושת" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.cambridge.org/core/journals/british-journal-for-the-history-of-science/article/delaroche-and-berard-and-experimental-error/F6471EFEDC49C64E902E4876928E1824",
      label: { en: "Delaroche and Bérard and experimental error (Mendoza)", he: "דלארוש וברר ושגיאות בניסוי (מנדוזה)" },
      publisher: "British Journal for the History of Science",
    },
    {
      url: "https://personal.lse.ac.uk/ROBERT49/ebooks/philsciadventures/img/Laplace_VitesseEN.pdf",
      label: { en: "Laplace on the speed of sound, 1816, in English", he: "לפלס על מהירות הקול, 1816, באנגלית" },
      publisher: "London School of Economics",
    },
    {
      url: "https://acousticstoday.org/issues/2016AT/2016Winter/files/basic-html/page28.html",
      label: { en: "Kundt and Warburg's measurement on mercury vapour", he: "המדידה של קונדט וורבורג באדי כספית" },
      publisher: "Acoustics Today",
    },
    {
      url: "https://makingscience.royalsociety.org/items/pp_13_2/paper-on-the-specific-heats-of-gases-at-constant-volume-preliminary-note-by-john-joly",
      label: { en: "Joly's note of 1888 on the specific heats of gases", he: "ההודעה של ג׳ולי מ־1888 על החום הסגולי של גזים" },
      publisher: "The Royal Society",
    },
    {
      url: "https://en.wikipedia.org/wiki/Arnold_Eucken",
      label: { en: "Arnold Eucken and the heat capacity of hydrogen", he: "ארנולד אויקן וקיבול החום של מימן" },
      publisher: "Wikipedia",
    },
  ],
};
