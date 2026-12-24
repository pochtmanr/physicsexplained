import type { TermArticle } from "./types";

export const permittivity: TermArticle = {
  seo: {
    title: { en: "What Is Permittivity? The Meaning and Value of Epsilon Zero", he: "מהי פרמיטיביות? המשמעות והערך של אפסילון אפס" },
    description: {
      en: "Permittivity is how much charge it takes to set up an electric field. The value and units of ε₀, its tie to the speed of light, and what changed in 2019.",
      he: "פרמיטיביות אומרת כמה מטען דרוש כדי ליצור שדה חשמלי. הערך והיחידות של ε₀, הקשר שלו למהירות האור, ומה השתנה ב־2019.",
    },
  },
  definition: [
    {
      en: "Permittivity tells how much electric charge it takes to set up a given electric field in a material or in empty space. Its symbol is $\\varepsilon$, the Greek letter epsilon. The higher the permittivity, the more charge the same field needs.",
      he: "פרמיטיביות אומרת כמה מטען חשמלי דרוש כדי ליצור שדה חשמלי נתון בחומר או בריק. הסימן שלה הוא $\\varepsilon$, האות היוונית אפסילון. ככל שהפרמיטיביות גבוהה יותר, אותו שדה דורש יותר מטען.",
    },
    {
      en: "Empty space has a permittivity of its own, written $\\varepsilon_0$ and called the vacuum permittivity or the electric constant. Its value is $8.854\\times10^{-12}\\ \\text{F/m}$, or 8.854 picofarads per metre. In the space between two wide plates, a field of 1 V/m needs 8.854 picocoulombs on each square metre. That is about 55 million electrons.",
      he: "גם לריק יש פרמיטיביות משלו. מסמנים אותה $\\varepsilon_0$, והיא נקראת הפרמיטיביות של הריק או הקבוע החשמלי. הערך שלה הוא $8.854\\times10^{-12}\\ \\text{F/m}$, כלומר 8.854 פיקופאראד למטר. בחלל שבין שני לוחות רחבים, שדה של ⁦1 V/m⁩ דורש 8.854 פיקוקולון על כל מטר רבוע. אלה כ־55 מיליון אלקטרונים.",
    },
    {
      scene: "PermittivitySlopeScene",
      caption: {
        en: "Permittivity is the slope: charge per area for each unit of field. Set the field between the plates and change what fills the gap. Mica needs six times the charge that empty space needs for the same field, and its line is six times as steep.",
        he: "הפרמיטיביות היא השיפוע: מטען ליחידת שטח על כל יחידה של שדה. קבעו את השדה בין הלוחות והחליפו את מה שממלא את המרווח. מיקה דורשת לאותו שדה פי שישה מטען מהריק, והקו שלה תלול פי שישה.",
      },
    },
    {
      en: "The name can mislead. A material of high permittivity does not make a field stronger. For the same charge on the plates, the field inside it is *weaker* than it would be in empty space.",
      he: "השם עלול להטעות. חומר שהפרמיטיביות שלו גבוהה לא מחזק את השדה. כשהמטען על הלוחות זהה, השדה בתוכו *חלש* יותר ממה שהיה בריק.",
    },
  ],
  sections: [
    {
      title: { en: "What does ε₀ do in the laws of electricity?", he: "מה התפקיד של ε₀ בחוקי החשמל?" },
      blocks: [
        {
          en: "It links charge to field. Charge is measured in coulombs, and fields are measured by the force on a coulomb, in newtons. Nothing in those units says how strongly two charges push each other. That number has to be measured, and $\\varepsilon_0$ carries it.",
          he: "הוא מקשר בין מטען לשדה. מטען מודדים בקולונים, ושדה מודדים לפי הכוח על קולון, בניוטונים. שום דבר ביחידות האלה לא אומר כמה חזק שני מטענים דוחים זה את זה. את המספר הזה צריך למדוד, ו־$\\varepsilon_0$ נושא אותו.",
        },
        {
          en: "It stands in [[/electromagnetism/coulombs-law|Coulomb's law]] as $1/(4\\pi\\varepsilon_0)$, about $8.99\\times10^{9}\\ \\text{N}\\cdot\\text{m}^2/\\text{C}^2$. The value of $\\varepsilon_0$ is small and stands below the line, so the force between two coulombs is enormous.",
          he: "ב[[/electromagnetism/coulombs-law|חוק קולון]] הוא מופיע בצורה $1/(4\\pi\\varepsilon_0)$, בערך $8.99\\times10^{9}\\ \\text{N}\\cdot\\text{m}^2/\\text{C}^2$. הערך של $\\varepsilon_0$ קטן והוא נמצא במכנה, ולכן הכוח בין שני קולונים עצום.",
        },
        {
          en: "It also sets how much charge a pair of plates can hold. Two plates of one square metre, one millimetre apart, have a [[term:capacitance-term|capacitance]] of only 8.85 nanofarads. The unit farad per metre comes from this use.",
          he: "הוא קובע גם כמה מטען יכול זוג לוחות להחזיק. לשני לוחות של מטר רבוע אחד, במרחק מילימטר זה מזה, יש [[term:capacitance-term|קיבול]] של 8.85 ננופאראד בלבד. מהשימוש הזה באה היחידה פאראד למטר.",
        },
      ],
    },
    {
      title: { en: "How is ε₀ connected with the speed of light?", he: "איך קשור ε₀ למהירות האור?" },
      blocks: [
        {
          en: "Magnetism has a constant of its own, the [[term:magnetic-permeability|magnetic constant]] $\\mu_0$. Put the two together as $1/\\sqrt{\\mu_0\\varepsilon_0}$ and the result is a speed: 299,792,458 metres per second, the [[term:speed-of-light|speed of light]].",
          he: "גם למגנטיות יש קבוע משלה, [[term:magnetic-permeability|הקבוע המגנטי]] $\\mu_0$. צרפו את השניים בצורה $1/\\sqrt{\\mu_0\\varepsilon_0}$, והתוצאה היא מהירות: 299,792,458 מטר לשנייה, [[term:speed-of-light|מהירות האור]].",
        },
        {
          en: "This was found before anyone knew why. In 1855 Wilhelm Weber and Rudolf Kohlrausch measured the same charge in two ways, once by the force it exerts at rest and once by the magnetic force it exerts as a current. The ratio of the two was a speed of about 311,000 km/s. No light was used anywhere.",
          he: "את זה גילו לפני שמישהו ידע למה. ב־1855 מדדו וילהלם ובר ורודולף קולראוש אותו מטען בשתי דרכים, פעם לפי הכוח שהוא מפעיל במנוחה ופעם לפי הכוח המגנטי שהוא מפעיל כזרם. היחס בין שתי התוצאות היה מהירות של כ־⁦311,000 km/s⁩. בשום שלב לא השתמשו באור.",
        },
        {
          en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] saw what it meant. His equations allow electric and magnetic fields to travel as a wave, at just this speed. He concluded that light is such a wave.",
          he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] הבין מה זה אומר. לפי המשוואות שלו שדות חשמליים ומגנטיים יכולים להתקדם כגל, בדיוק במהירות הזאת. הוא הסיק שהאור הוא גל כזה.",
        },
        {
          scene: "ElectricLightSpeedScene",
          caption: {
            en: "Charges and currents alone give the speed of light. Each dot is a speed worked out from electrical measurements in the year shown. The hollow dots were measured with light itself. Step through the experiments and see how the gap closes and what each one says about ε₀.",
            he: "מטענים וזרמים לבדם נותנים את מהירות האור. כל נקודה היא מהירות שחושבה ממדידות חשמליות בשנה המצוינת. הנקודות החלולות נמדדו באור עצמו. עברו בין הניסויים וראו איך הפער נסגר ומה אומר כל אחד מהם על ε₀.",
          },
        },
      ],
    },
    {
      title: { en: "Is ε₀ an exact number?", he: "האם ε₀ הוא מספר מדויק?" },
      blocks: [
        {
          en: "It used to be. Until 2019 the ampere was defined in a way that made $\\mu_0$ exactly $4\\pi\\times10^{-7}\\ \\text{N/A}^2$. The metre has been defined by the speed of light since 1983, so $c$ was exact as well, and $\\varepsilon_0 = 1/(\\mu_0c^2)$ followed with no uncertainty at all.",
          he: "פעם הוא היה. עד 2019 הגדרת האמפר קבעה ש־$\\mu_0$ הוא בדיוק $4\\pi\\times10^{-7}\\ \\text{N/A}^2$. המטר מוגדר לפי מהירות האור מאז 1983, ולכן גם $c$ היה מדויק, ומכאן יצא $\\varepsilon_0 = 1/(\\mu_0c^2)$ בלי שום אי־ודאות.",
        },
        {
          en: "On 20 May 2019 the ampere got a new definition, based on a fixed value of the [[term:elementary-charge|elementary charge]]. Now $\\mu_0$ and $\\varepsilon_0$ have to be measured. The best value, published for 2022, is $8.8541878188\\times10^{-12}\\ \\text{F/m}$, with an uncertainty of 14 in the last two digits. That is about 2 parts in 10 billion.",
          he: "ב־20 במאי 2019 קיבל האמפר הגדרה חדשה, שמבוססת על ערך קבוע של [[term:elementary-charge|המטען היסודי]]. עכשיו צריך למדוד את $\\mu_0$ ואת $\\varepsilon_0$. הערך הטוב ביותר, שפורסם ל־2022, הוא $8.8541878188\\times10^{-12}\\ \\text{F/m}$, עם אי־ודאות של 14 בשתי הספרות האחרונות. אלה בערך 2 חלקים ב־10 מיליארד.",
        },
        {
          en: "The measurement goes through the fine-structure constant $\\alpha$, a pure number that says how strongly electrons and light act on each other. Since $e$, $h$ and $c$ are fixed, measuring $\\alpha$ gives $\\varepsilon_0$.",
          he: "המדידה עוברת דרך קבוע המבנה הדק $\\alpha$, מספר בלי יחידות שאומר כמה חזק אלקטרונים ואור פועלים זה על זה. מכיוון ש־$e$, ‏$h$ ו־$c$ קבועים, מדידה של $\\alpha$ נותנת את $\\varepsilon_0$.",
        },
      ],
    },
    {
      title: { en: "What changes the permittivity inside a material?", he: "מה משנה את הפרמיטיביות בתוך חומר?" },
      blocks: [
        {
          en: "A field shifts the charges inside atoms and molecules a little, and turns molecules that have a plus end and a minus end. The shifted charges make a field of their own that opposes the first. To reach the same total field you must put more charge on the plates, so $\\varepsilon$ is larger than $\\varepsilon_0$. The page on [[/electromagnetism/dielectrics-and-the-d-field|dielectrics and the D field]] follows those charges.",
          he: "שדה מסיט מעט את המטענים שבתוך אטומים ומולקולות, ומסובב מולקולות שיש להן קצה חיובי וקצה שלילי. המטענים שהוסטו יוצרים שדה משלהם, שמתנגד לשדה הראשון. כדי להגיע לאותו שדה כולל צריך לשים על הלוחות יותר מטען, ולכן $\\varepsilon$ גדול מ־$\\varepsilon_0$. הנושא על [[/electromagnetism/dielectrics-and-the-d-field|חומרים דיאלקטריים ושדה ⁦D⁩]] עוקב אחרי המטענים האלה.",
        },
        {
          en: "It is common to give the ratio $\\varepsilon/\\varepsilon_0$ instead of $\\varepsilon$ itself. That ratio is the [[term:dielectric-constant|dielectric constant]], and its article has a table of materials.",
          he: "נהוג לתת את היחס $\\varepsilon/\\varepsilon_0$ במקום את $\\varepsilon$ עצמו. היחס הזה הוא [[term:dielectric-constant|המקדם הדיאלקטרי]], ובערך שלו יש טבלה של חומרים.",
        },
        {
          en: "The permittivity of a material is not one fixed number. It depends on temperature and on how fast the field changes. In some crystals it is also different along different directions, which splits a beam of light in two.",
          he: "הפרמיטיביות של חומר אינה מספר אחד קבוע. היא תלויה בטמפרטורה ובקצב שבו השדה משתנה. בגבישים מסוימים היא גם שונה בכיוונים שונים, וכך קרן אור מתפצלת לשתיים.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\sigma = \\varepsilon E",
      text: {
        en: "The charge $\\sigma$ on each square metre of two wide parallel plates that keep up a field $E$ in a material of permittivity $\\varepsilon$.",
        he: "המטען $\\sigma$ על כל מטר רבוע של שני לוחות רחבים ומקבילים ששומרים על שדה $E$ בחומר שהפרמיטיביות שלו $\\varepsilon$.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    },
    {
      tex: "\\mathbf D = \\varepsilon\\,\\mathbf E",
      text: {
        en: "The general form. $\\mathbf D$ is the displacement field, which counts only the charge you put there yourself. This simple proportion holds for ordinary materials in fields that are not too strong.",
        he: "הצורה הכללית. $\\mathbf D$ הוא שדה ההעתקה, שסופר רק את המטען ששמתם שם בעצמכם. היחס הפשוט הזה נכון לחומרים רגילים בשדות לא חזקים מדי.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
    },
    {
      tex: "\\varepsilon_0 = \\frac{1}{\\mu_0 c^2} \\approx 8.854\\times10^{-12}\\ \\text{F/m}",
      text: {
        en: "The permittivity of empty space from the magnetic constant $\\mu_0$ and the speed of light $c$.",
        he: "הפרמיטיביות של הריק מתוך הקבוע המגנטי $\\mu_0$ ומהירות האור $c$.",
      },
    },
    {
      tex: "\\varepsilon_0 = \\frac{e^2}{2\\alpha h c}",
      text: {
        en: "How it is found today. The elementary charge $e$, the Planck constant $h$ and $c$ are fixed by definition, and the fine-structure constant $\\alpha$ is measured.",
        he: "כך מוצאים אותו היום. המטען היסודי $e$, קבוע פלאנק $h$ ו־$c$ קבועים לפי הגדרה, ואת קבוע המבנה הדק $\\alpha$ מודדים.",
      },
    },
    {
      tex: "\\varepsilon = \\kappa\\,\\varepsilon_0",
      text: {
        en: "The permittivity of a material as a multiple of that of empty space. The number $\\kappa$, also written $\\varepsilon_r$, is the dielectric constant.",
        he: "הפרמיטיביות של חומר ככפולה של הפרמיטיביות של הריק. המספר $\\kappa$, שנכתב גם $\\varepsilon_r$, הוא המקדם הדיאלקטרי.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
    },
  ],
  table: {
    title: { en: "The value of ε₀ from 1856 to today", he: "הערך של ε₀ מ־1856 ועד היום" },
    intro: {
      en: "The first four experiments gave a speed, turned here into $\\varepsilon_0$ with the relation $\\varepsilon_0 = 1/(\\mu_0c^2)$.",
      he: "ארבעת הניסויים הראשונים נתנו מהירות, וכאן היא מומרת ל־$\\varepsilon_0$ לפי הקשר $\\varepsilon_0 = 1/(\\mu_0c^2)$.",
    },
    header: [
      { en: "Year", he: "שנה" },
      { en: "Source", he: "מקור" },
      { en: "ε₀ in pF/m", he: "ε₀ ביחידות ⁦pF/m⁩" },
      { en: "Difference from today", he: "הפרש מהערך של היום" },
    ],
    rows: [
      ["1856", { en: "Weber and Kohlrausch", he: "ובר וקולראוש" }, "8.24", "−6.9%"],
      ["1868", { en: "Maxwell", he: "מקסוול" }, "9.59", "+8.4%"],
      ["1869", { en: "Thomson and King", he: "תומסון וקינג" }, "10.0", "+13%"],
      ["1907", { en: "Rosa and Dorsey", he: "רוזה ודורסי" }, "8.859", "+0.06%"],
      [
        "1983–2019",
        { en: "exact, from the definitions of the ampere and the metre", he: "מדויק, מתוך ההגדרות של האמפר והמטר" },
        "8.854187817…",
        { en: "less than 1 part in a billion", he: "פחות מחלק אחד במיליארד" },
      ],
      ["2022", { en: "CODATA, measured", he: "⁦CODATA⁩, נמדד" }, "8.8541878188(14)", "0"],
    ],
  },
  timeline: [
    {
      year: "1855",
      title: { en: "Two ways to measure a charge", he: "שתי דרכים למדוד מטען" },
      text: {
        en: "Wilhelm Weber and Rudolf Kohlrausch compare the electric and the magnetic measure of charge, and publish the result in 1856. It is a speed close to that of light.",
        he: "וילהלם ובר ורודולף קולראוש משווים בין המידה החשמלית למידה המגנטית של מטען, ומפרסמים את התוצאה ב־1856. זו מהירות קרובה למהירות האור.",
      },
    },
    {
      year: "1873",
      title: { en: "Two columns side by side", he: "שתי עמודות זו לצד זו" },
      text: {
        en: "In his Treatise [[person:james-clerk-maxwell|Maxwell]] lists three speeds of light next to three speeds from electrical measurements, his own among them. He writes that the theory of light as an electromagnetic wave \"is certainly not contradicted\" by the comparison.",
        he: "בחיבורו הגדול [[person:james-clerk-maxwell|מקסוול]] רושם שלוש מדידות של מהירות האור לצד שלוש מהירויות ממדידות חשמליות, ובהן שלו עצמו. הוא כותב שההשוואה ״בוודאי אינה סותרת״ את התאוריה שהאור הוא גל אלקטרומגנטי.",
      },
    },
    {
      year: { en: "1880s", he: "שנות ה־80 של המאה ה־19" },
      title: { en: "The word permittivity", he: "המילה פרמיטיביות" },
      text: {
        en: "[[person:oliver-heaviside|Oliver Heaviside]] introduces the name, for the capacity to permit electric displacement.",
        he: "[[person:oliver-heaviside|אוליבר הביסייד]] מציע את השם, מהמילה permit, להרשות: היכולת להרשות העתקה חשמלית.",
      },
    },
    {
      year: "1901",
      title: { en: "Giorgi's units", he: "היחידות של ג׳ורג׳י" },
      text: {
        en: "Giovanni Giorgi proposes to add an electrical unit to the metre, kilogram and second. In such a system empty space has a permittivity with a value and units of its own. The SI grew from this idea.",
        he: "ג׳ובאני ג׳ורג׳י מציע להוסיף יחידה חשמלית אחת למטר, לקילוגרם ולשנייה. במערכת כזאת יש לריק פרמיטיביות עם ערך ויחידות משלה. מהרעיון הזה צמחה מערכת ⁦SI⁩.",
      },
    },
    {
      year: "1907",
      title: { en: "Rosa and Dorsey", he: "רוזה ודורסי" },
      text: {
        en: "At the Bureau of Standards in Washington, Edward Rosa and Noah Dorsey repeat the comparison with great care. Their speed is within 0.03% of today's speed of light.",
        he: "בלשכת התקנים בוושינגטון חוזרים אדוארד רוזה ונוח דורסי על ההשוואה בקפידה רבה. המהירות שלהם רחוקה פחות מ־0.03% ממהירות האור המקובלת היום.",
      },
    },
    {
      year: "1983",
      title: { en: "The metre and light", he: "המטר והאור" },
      text: {
        en: "The metre is defined by the speed of light. With $\\mu_0$ already fixed, $\\varepsilon_0$ becomes an exact number.",
        he: "המטר מוגדר לפי מהירות האור. מכיוון ש־$\\mu_0$ כבר קבוע, $\\varepsilon_0$ נעשה מספר מדויק.",
      },
    },
    {
      year: "2019",
      title: { en: "A measured number again", he: "שוב מספר שמודדים" },
      text: {
        en: "The new SI fixes the elementary charge instead of $\\mu_0$. From now on $\\varepsilon_0$ has an uncertainty.",
        he: "מערכת ⁦SI⁩ החדשה קובעת את המטען היסודי במקום את $\\mu_0$. מעכשיו יש ל־$\\varepsilon_0$ אי־ודאות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the unit of permittivity?", he: "מהי היחידה של פרמיטיביות?" },
      answer: {
        en: "The [[term:farad|farad]] per metre, F/m. The same unit can be written C²/(N·m²) or C/(V·m).",
        he: "[[term:farad|פאראד]] למטר, ⁦F/m⁩. את אותה יחידה אפשר לכתוב גם ⁦C²/(N·m²)⁩ או ⁦C/(V·m)⁩.",
      },
    },
    {
      question: { en: "Is permittivity the same as the dielectric constant?", he: "האם פרמיטיביות והמקדם הדיאלקטרי הם אותו דבר?" },
      answer: {
        en: "No. Permittivity has units, and empty space has one too. The dielectric constant is a plain number: the permittivity of a material divided by that of empty space.",
        he: "לא. לפרמיטיביות יש יחידות, וגם לריק יש פרמיטיביות. המקדם הדיאלקטרי הוא מספר בלי יחידות: הפרמיטיביות של החומר חלקי זו של הריק.",
      },
    },
    {
      question: { en: "What is the difference between permittivity and permeability?", he: "מה ההבדל בין פרמיטיביות לפרמאביליות?" },
      answer: {
        en: "Permittivity belongs to electric fields and permeability to magnetic ones. In empty space the two together set the speed of light.",
        he: "פרמיטיביות שייכת לשדות חשמליים, ופרמאביליות, שנקראת גם חדירות מגנטית, שייכת לשדות מגנטיים. בריק שתיהן יחד קובעות את מהירות האור.",
      },
    },
    {
      question: { en: "Does ε₀ mean that empty space is made of something?", he: "האם ε₀ אומר שהריק עשוי ממשהו?" },
      answer: {
        en: "No. Its value depends on the units we chose. In units made so that $4\\pi\\varepsilon_0 = 1$, the older Gaussian system, it does not appear at all. The strength of electricity itself is described by $\\alpha$, about 1/137, which is the same in all units.",
        he: "לא. הערך שלו תלוי ביחידות שבחרנו. ביחידות שנבנו כך ש־$4\\pi\\varepsilon_0 = 1$, המערכת הגאוסית הישנה יותר, הוא לא מופיע בכלל. את העוצמה של החשמל עצמו מתאר $\\alpha$, בערך ⁦1/137⁩, והוא זהה בכל מערכת יחידות.",
      },
    },
  ],
  related: [
    "dielectric-constant",
    "electric-field",
    "capacitance-term",
    "farad",
    "magnetic-permeability",
    "speed-of-light",
    "displacement-field",
    "dielectric-term",
    "elementary-charge",
  ],
  links: [
    {
      url: "https://physics.nist.gov/cuu/Constants/Table/allascii.txt",
      label: { en: "CODATA 2022 values, with the vacuum electric permittivity", he: "ערכי ⁦CODATA⁩ 2022, עם הפרמיטיביות של הריק" },
      publisher: "US National Institute of Standards and Technology",
    },
    {
      url: "https://www.bipm.org/documents/20126/41483022/SI-Brochure-9-EN.pdf",
      label: { en: "The SI Brochure, 9th edition, on ε₀ before and after 2019", he: "חוברת ⁦SI⁩, מהדורה 9, על ε₀ לפני 2019 ואחריה" },
      publisher: "International Bureau of Weights and Measures",
    },
    {
      url: "https://www.ifi.unicamp.br/~assis/Weber-Kohlrausch(2003).pdf",
      label: { en: "Assis, on the experiment of Weber and Kohlrausch", he: "אסיס, על הניסוי של ובר וקולראוש" },
      publisher: "University of Campinas",
    },
    {
      url: "https://archive.org/details/electricandmagne02maxwrich",
      label: { en: "Maxwell, A Treatise on Electricity and Magnetism, volume 2 (article 787)", he: "מקסוול, חיבור על חשמל ומגנטיות, כרך 2 (סעיף 787)" },
      publisher: "Internet Archive",
    },
    {
      url: "https://nvlpubs.nist.gov/nistpubs/bulletin/03/nbsbulletinv3n3p433_A2b.pdf",
      label: { en: "Rosa and Dorsey, A New Determination of the Ratio of the Units, 1907", he: "רוזה ודורסי, קביעה חדשה של היחס בין היחידות, 1907" },
      publisher: "US National Institute of Standards and Technology",
    },
    {
      url: "https://arxiv.org/pdf/1506.01951",
      label: { en: "The history of electrical units, with Heaviside and Giorgi", he: "ההיסטוריה של יחידות החשמל, עם הביסייד וג׳ורג׳י" },
      publisher: "arXiv",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance",
      label: { en: "Parallel plates and the permittivity of free space", he: "לוחות מקבילים והפרמיטיביות של הריק" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikipedia.org/wiki/Permittivity",
      label: { en: "Permittivity of materials, with frequency and direction", he: "הפרמיטיביות של חומרים, לפי תדירות וכיוון" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/2019_revision_of_the_SI",
      label: { en: "The revision of the SI in 2019", he: "השינוי של מערכת ⁦SI⁩ ב־2019" },
      publisher: "Wikipedia",
    },
  ],
};
