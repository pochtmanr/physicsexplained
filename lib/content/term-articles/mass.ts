import type { TermArticle } from "./types";

export const mass: TermArticle = {
  seo: {
    title: { en: "What Is Mass? Definition, Kilogram, Mass vs Weight", he: "מהי מסה? הגדרה, קילוגרם, ומה ההבדל בין מסה למשקל" },
    description: {
      en: "Mass measures how strongly a body resists being accelerated, in kilograms. See how it differs from weight and how it is measured without gravity.",
      he: "מסה מודדת כמה חזק גוף מתנגד לתאוצה, בקילוגרמים. במה היא שונה ממשקל, ואיך מודדים אותה בלי כבידה.",
    },
  },
  definition: [
    {
      en: "Mass is the measure of how strongly a body resists a change of its velocity. The same [[term:force|force]] gives a body of twice the mass half the [[term:acceleration|acceleration]]. The unit of mass is the kilogram (kg).",
      he: "מסה היא המידה של ההתנגדות של גוף לשינוי במהירות שלו. אותו [[term:force|כוח]] נותן לגוף שמסתו כפולה חצי מ[[term:acceleration|התאוצה]]. היחידה של המסה היא הקילוגרם (⁦kg⁩).",
    },
    {
      en: "Mass also decides how strongly gravity pulls on a body, and how strongly the body pulls on others. A body has the same mass everywhere. Its [[term:weight|weight]] is the pull of gravity on it, a force in newtons, and that changes from place to place.",
      he: "המסה גם קובעת כמה חזק הכבידה מושכת את הגוף, וכמה חזק הגוף מושך אחרים. לגוף יש אותה מסה בכל מקום. [[term:weight|המשקל]] שלו הוא משיכת הכבידה שפועלת עליו, כוח שנמדד בניוטונים, והוא משתנה ממקום למקום.",
    },
    {
      en: "Push a loaded shopping trolley and an empty one along a level floor. The loaded one is harder to get going and harder to stop, although you do not lift either of them. That difference is mass at work, not weight.",
      he: "דחפו עגלת קניות עמוסה ועגלה ריקה על רצפה ישרה. את העמוסה קשה יותר להניע וקשה יותר לעצור, אף שאתם לא מרימים אף אחת מהן. ההבדל הזה הוא המסה בפעולה, לא המשקל.",
    },
    {
      scene: "FMaScene",
      caption: {
        en: "The same force gives a larger mass a smaller acceleration. A constant net force pulls a ball from rest. Double the mass and the acceleration halves; double both and nothing changes.",
        he: "אותו כוח נותן למסה גדולה יותר תאוצה קטנה יותר. כוח שקול קבוע מושך כדור ממנוחה. הכפילו את המסה, והתאוצה קטנה לחצי; הכפילו את שניהם, ושום דבר לא משתנה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How to measure mass without gravity", he: "איך מודדים מסה בלי כבידה" },
      blocks: [
        {
          en: "A balance with two pans compares two bodies by the pull of gravity on them. In orbit it is useless, because everything in the spacecraft falls together and nothing presses on the pans. The resistance to acceleration is still there, so it can be used instead.",
          he: "מאזני כפות משווים בין שני גופים לפי משיכת הכבידה שפועלת עליהם. במסלול סביב כדור הארץ אין בהם תועלת, כי הכול בחללית נופל יחד, ושום דבר לא לוחץ על הכפות. ההתנגדות לתאוצה עדיין קיימת, ולכן אפשר להשתמש בה במקום.",
        },
        {
          en: "On the space station Skylab, launched in 1973, astronauts strapped themselves into a chair that swung between springs. A heavier person swings more slowly, and the period of the swing gives the mass. Objects weighed before the flight confirmed that the period grows with the square root of the mass, and a careful measurement was good to about 0.1 percent.",
          he: "בתחנת החלל סקיילאב, ששוגרה ב־1973, נקשרו האסטרונאוטים לכיסא שהתנדנד בין קפיצים. אדם כבד יותר מתנדנד לאט יותר, וזמן המחזור של התנודה נותן את המסה. גופים שנשקלו לפני הטיסה אישרו שזמן המחזור גדל כמו השורש הריבועי של המסה, ומדידה קפדנית הייתה מדויקת עד כ־0.1%.",
        },
        {
          scene: "InertialBalanceScene",
          caption: {
            en: "A swing that measures mass without gravity. A seat moves between two springs, and its period gives the mass of the person in it. Switch from the ground to orbit: the bathroom scale drops to zero, and the period does not change.",
            he: "נדנדה שמודדת מסה בלי כבידה. מושב נע בין שני קפיצים, וזמן המחזור שלו נותן את המסה של מי שיושב בו. עברו מהקרקע למסלול: מאזני האמבטיה יורדים לאפס, וזמן המחזור לא משתנה.",
          },
        },
        {
          en: "The figure measures *inertial mass*, the resistance to acceleration, $m = F/a$. A balance measures *gravitational mass*, the strength with which gravity acts on a body. These are two different properties, and the next section asks why one number serves for both.",
          he: "האיור מודד את *המסה האינרציאלית*, ההתנגדות לתאוצה, $m = F/a$. מאזני כפות מודדים את *המסה הכבידתית*, העוצמה שבה הכבידה פועלת על גוף. אלה שתי תכונות שונות, והחלק הבא שואל למה מספר אחד מתאים לשתיהן.",
        },
      ],
    },
    {
      title: { en: "Why one mass and not two", he: "למה מסה אחת ולא שתיים" },
      blocks: [
        {
          en: "If gravity pulled on a body in proportion to one property while another property resisted, different materials would fall at different rates. They do not. [[person:isaac-newton|Newton]] compared pendulums filled with gold, silver, lead, glass, sand, salt, wood, water and wheat, and found no difference as large as one part in a thousand.",
          he: "אילו הכבידה משכה גופים ביחס לתכונה אחת, ותכונה אחרת הייתה מתנגדת, חומרים שונים היו נופלים בקצב שונה. זה לא קורה. [[person:isaac-newton|ניוטון]] השווה בין מטוטלות שמולאו בזהב, בכסף, בעופרת, בזכוכית, בחול, במלח, בעץ, במים ובחיטה, ולא מצא הבדל שמגיע אפילו לחלק אחד מאלף.",
        },
        {
          en: "Later tests went much further. The torsion balance of Loránd Eötvös reached about one part in a hundred million by 1909. The satellite MICROSCOPE compared the fall of titanium and platinum in orbit. Its final result, published in 2022, gives a relative difference of $(-1.5 \\pm 2.3 \\pm 1.5)\\times 10^{-15}$, where the first uncertainty is statistical and the second systematic. That agrees with zero.",
          he: "ניסויים מאוחרים יותר הלכו הרבה יותר רחוק. מאזני הפיתול של לוראנד אטווש הגיעו עד 1909 לדיוק של כחלק אחד ממאה מיליון. הלוויין ⁦MICROSCOPE⁩ השווה את הנפילה של טיטניום ושל פלטינה במסלול. התוצאה הסופית שלו, שפורסמה ב־2022, נותנת הבדל יחסי של $(-1.5 \\pm 2.3 \\pm 1.5)\\times 10^{-15}$, כשאי־הוודאות הראשונה היא סטטיסטית והשנייה שיטתית. זה מתאים לאפס.",
        },
        {
          en: "Newton's mechanics accepts this equality as a fact without a reason. [[person:albert-einstein|Einstein]] took it as a starting point, the [[term:equivalence-principle|equivalence principle]], and built the general theory of relativity on it.",
          he: "המכניקה של ניוטון מקבלת את השוויון הזה כעובדה בלי סיבה. [[person:albert-einstein|איינשטיין]] לקח אותו כנקודת מוצא, [[term:equivalence-principle|עקרון השקילות]], ובנה עליו את תורת היחסות הכללית.",
        },
      ],
    },
    {
      title: { en: "What the kilogram is", he: "מהו הקילוגרם" },
      blocks: [
        {
          en: "From 1889 to 2019 the kilogram was the mass of one particular cylinder of platinum and iridium kept near Paris. By definition its mass could not change. But the official copies slowly drifted from it, by something like 50 micrograms in a century, and nobody could say which of them had changed.",
          he: "מ־1889 עד 2019 היה הקילוגרם המסה של גליל אחד מסוים, מפלטינה ומאירידיום, שנשמר ליד פריז. לפי ההגדרה, המסה שלו לא יכלה להשתנות. אבל העותקים הרשמיים התרחקו ממנו לאט, בכ־50 מיקרוגרם במאה שנה, ואיש לא יכול היה לומר מי מהם השתנה.",
        },
        {
          en: "Since 20 May 2019 the kilogram is fixed by a constant of nature. The [[term:planck-constant|Planck constant]] is set at exactly $6.626\\,070\\,15\\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$. The joule second contains the kilogram, and the metre and the second are defined by other constants, so this number settles how much a kilogram is. The old cylinder now has to be weighed like anything else.",
          he: "מאז 20 במאי 2019 הקילוגרם נקבע לפי קבוע של הטבע. [[term:planck-constant|קבוע פלאנק]] מוגדר כ־$6.626\\,070\\,15\\times 10^{-34}\\ \\text{J}\\cdot\\text{s}$ בדיוק. היחידה ג׳אול־שנייה מכילה את הקילוגרם, והמטר והשנייה מוגדרים לפי קבועים אחרים, ולכן המספר הזה קובע כמה הוא קילוגרם. את הגליל הישן צריך היום לשקול כמו כל דבר אחר.",
        },
      ],
    },
    {
      title: { en: "Where mass comes from, and what it is not", he: "מאין באה המסה, ומה היא לא" },
      blocks: [
        {
          en: "Mass is not the number of atoms: for that there is the mole. Nor is it size, as a brick and a sponge of equal volume show. For everyday bodies masses simply add up, but not exactly. A nucleus has a little less mass than its separate parts, and the missing part left as energy when they joined, by $E = mc^2$.",
          he: "מסה איננה מספר האטומים: בשביל זה יש המול. היא גם לא הגודל, כפי שמראים לבנה וספוג באותו נפח. בגופים של חיי היומיום המסות פשוט מתחברות, אבל לא בדיוק. לגרעין יש מסה קטנה מעט מזו של חלקיו כשהם נפרדים, והחלק החסר יצא כאנרגיה כשהם התחברו, לפי $E = mc^2$.",
        },
        {
          en: "Elementary particles such as the electron get their mass from the Higgs field. Most of the mass of ordinary matter has another source. According to a calculation of 2018 the masses of the quarks supply only about 9 percent of the mass of a proton. The rest is mainly the energy of the quarks and of the field that binds them.",
          he: "חלקיקים יסודיים כמו האלקטרון מקבלים את המסה שלהם משדה היגס. לרוב המסה של החומר הרגיל יש מקור אחר. לפי חישוב מ־2018, המסות של הקווארקים מספקות רק כ־9% מהמסה של הפרוטון. השאר הוא בעיקר האנרגיה של הקווארקים ושל השדה שקושר ביניהם.",
        },
        {
          en: "Older books say that mass grows with speed. Today *mass* means the rest mass, which is the same for every observer. What grows faster than in Newton's mechanics is the [[term:momentum|momentum]].",
          he: "בספרים ישנים כתוב שהמסה גדלה עם המהירות. היום *מסה* פירושה מסת המנוחה, שזהה לכל צופה. מה שגדל מהר יותר מאשר במכניקה של ניוטון הוא [[term:momentum|התנע]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "m = \\frac{\\left|\\sum \\mathbf F\\right|}{|\\mathbf a|}",
      text: {
        en: "Inertial mass: the net force on a body divided by the acceleration it causes.",
        he: "מסה אינרציאלית: הכוח השקול על גוף חלקי התאוצה שהוא גורם.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "W = m g",
      text: {
        en: "The weight of a mass m where free fall has the acceleration g: 9.81 m/s² on the Earth, 1.62 m/s² on the Moon.",
        he: "המשקל של מסה m במקום שבו תאוצת הנפילה החופשית היא g: ‏⁦9.81 m/s²⁩ על כדור הארץ, ‏⁦1.62 m/s²⁩ על הירח.",
      },
      topic: { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    },
    {
      tex: "T = 2\\pi\\sqrt{\\frac{m + m_0}{k}}",
      text: {
        en: "The period of an inertial balance with springs of stiffness k and an empty seat of mass m₀. The acceleration g does not occur in it.",
        he: "זמן המחזור של מאזניים אינרציאליים, עם קפיצים בעלי קבוע קפיץ k ומושב ריק שמסתו m₀. התאוצה g לא מופיעה בו.",
      },
    },
    {
      tex: "m = \\rho V",
      text: {
        en: "Mass from the density ρ and the volume V of a uniform body. One litre of water has a mass of about one kilogram.",
        he: "מסה לפי הצפיפות ρ והנפח V של גוף אחיד. לליטר אחד של מים יש מסה של כקילוגרם אחד.",
      },
    },
  ],
  table: {
    title: { en: "Masses from the electron to the Sun", he: "מסות, מהאלקטרון ועד השמש" },
    intro: {
      en: "The range covers about 60 powers of ten.",
      he: "הטווח מכסה כ־60 סדרי גודל.",
    },
    header: [
      { en: "Body", he: "גוף" },
      { en: "Mass (kg)", he: "מסה (⁦kg⁩)" },
      { en: "For comparison", he: "לשם השוואה" },
    ],
    rows: [
      [{ en: "Electron", he: "אלקטרון" }, "9.109 × 10⁻³¹", { en: "1/1836 of a proton", he: "⁦1/1836⁩ מפרוטון" }],
      [{ en: "Proton", he: "פרוטון" }, "1.673 × 10⁻²⁷", { en: "The nucleus of hydrogen", he: "הגרעין של המימן" }],
      [{ en: "Litre of water", he: "ליטר מים" }, "0.998", { en: "At 20 °C", he: "ב־⁦20 °C⁩" }],
      [{ en: "Person", he: "אדם" }, "70", { en: "The value used in the figure", he: "הערך שמשמש באיור" }],
      [{ en: "Saturn V with fuel", he: "⁦Saturn V⁩ עם הדלק" }, "2.8 × 10⁶", { en: "About 40,000 people", he: "בערך 40,000 בני אדם" }],
      [{ en: "Moon", he: "הירח" }, "7.346 × 10²²", { en: "1/81 of the Earth", he: "⁦1/81⁩ מכדור הארץ" }],
      [{ en: "Earth", he: "כדור הארץ" }, "5.972 × 10²⁴", { en: "1", he: "1" }],
      [{ en: "Jupiter", he: "צדק" }, "1.898 × 10²⁷", { en: "318 Earths", he: "318 פעמים כדור הארץ" }],
      [{ en: "Sun", he: "השמש" }, "1.988 × 10³⁰", { en: "333,000 Earths", he: "333,000 פעמים כדור הארץ" }],
    ],
  },
  timeline: [
    {
      year: "1687",
      title: { en: "Quantity of matter", he: "כמות החומר" },
      text: {
        en: "[[person:isaac-newton|Isaac Newton]] opens the *Principia* with a definition of mass as the quantity of matter. He adds that it can be known from the weight, because his pendulum experiments showed the two to be proportional.",
        he: "[[person:isaac-newton|אייזק ניוטון]] פותח את *הפרינקיפיה* בהגדרה של המסה ככמות החומר. הוא מוסיף שאפשר לדעת אותה מהמשקל, כי ניסויי המטוטלת שלו הראו שהשניים פרופורציוניים.",
      },
    },
    {
      year: "1889",
      title: { en: "One cylinder for the world", he: "גליל אחד לכל העולם" },
      text: {
        en: "The first General Conference on Weights and Measures approves the international prototype of the kilogram, a cylinder of platinum and iridium.",
        he: "הוועידה הכללית הראשונה למידות ולמשקלות מאשרת את אב הטיפוס הבינלאומי של הקילוגרם, גליל מפלטינה ומאירידיום.",
      },
    },
    {
      year: "1901",
      title: { en: "Mass is not weight", he: "מסה איננה משקל" },
      text: {
        en: "To end a confusion “which in current practice still exists”, the General Conference declares that the kilogram is a unit of mass and that weight is a quantity of the same nature as a force.",
        he: "כדי לשים קץ לבלבול ״שעדיין קיים בשימוש השוטף״, הוועידה הכללית מצהירה שהקילוגרם הוא יחידה של מסה, ושהמשקל הוא גודל מאותו סוג כמו כוח.",
      },
    },
    {
      year: "1909",
      title: { en: "Eötvös and the torsion balance", he: "אטווש ומאזני הפיתול" },
      text: {
        en: "Loránd Eötvös reports that gravity and inertia are proportional for different materials to about one part in a hundred million.",
        he: "לוראנד אטווש מדווח שכבידה ואינרציה פרופורציוניות בחומרים שונים, עד כדי כחלק אחד ממאה מיליון.",
      },
    },
    {
      year: "1973",
      title: { en: "Weighed in orbit", he: "שקילה במסלול" },
      text: {
        en: "Astronauts on Skylab follow their own mass from day to day with a chair on springs. The first crew loses between 3 and 6 pounds each in a month.",
        he: "האסטרונאוטים בסקיילאב עוקבים מיום ליום אחרי המסה של עצמם בעזרת כיסא על קפיצים. כל אחד מאנשי הצוות הראשון מאבד בחודש בין 3 ל־6 ליברות.",
      },
    },
    {
      year: "2019",
      title: { en: "The kilogram without an object", he: "קילוגרם בלי חפץ" },
      text: {
        en: "On 20 May the new definition takes effect. It rests on a fixed value of the constant that [[person:max-planck|Max Planck]] introduced.",
        he: "ב־20 במאי נכנסת לתוקף ההגדרה החדשה. היא נשענת על ערך קבוע של הקבוע שהציג [[person:max-planck|מקס פלאנק]].",
      },
    },
    {
      year: "2022",
      title: { en: "Equal to a few parts in 10¹⁵", he: "שוות עד כדי כמה חלקים ב־10¹⁵" },
      text: {
        en: "The MICROSCOPE team publishes its final result: titanium and platinum fall alike within the precision of the satellite.",
        he: "צוות ⁦MICROSCOPE⁩ מפרסם את התוצאה הסופית: טיטניום ופלטינה נופלים אותו דבר, בגבולות הדיוק של הלוויין.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between mass and weight?", he: "מה ההבדל בין מסה למשקל?" },
      answer: {
        en: "Mass is a property of the body, in kilograms. Weight is the force of gravity on it, in newtons. A person of 70 kg has the same mass on the Moon, but weighs 113 N there instead of 687 N.",
        he: "מסה היא תכונה של הגוף, בקילוגרמים. משקל הוא כוח הכבידה שפועל עליו, בניוטונים. לאדם שמסתו ⁦70 kg⁩ יש אותה מסה על הירח, אבל שם הוא שוקל ⁦113 N⁩ במקום ⁦687 N⁩.",
      },
    },
    {
      question: { en: "Why does a scale show kilograms if it measures force?", he: "למה מאזניים מראים קילוגרמים אם הם מודדים כוח?" },
      answer: {
        en: "A bathroom scale measures the force on it and divides by a fixed value of $g$. The result is right where the scale was adjusted. On the Moon the same scale would show about 12 kg for a person of 70 kg.",
        he: "מאזני אמבטיה מודדים את הכוח שפועל עליהם ומחלקים בערך קבוע של $g$. התוצאה נכונה במקום שבו כוונו המאזניים. על הירח אותם מאזניים היו מראים כ־⁦12 kg⁩ לאדם שמסתו ⁦70 kg⁩.",
      },
    },
    {
      question: { en: "Do astronauts in orbit have mass?", he: "האם לאסטרונאוטים במסלול יש מסה?" },
      answer: {
        en: "Yes, the same as on the ground. They float because they and the station fall together, in [[term:free-fall|free fall]]. A floating crate still takes a real push to start and to stop.",
        he: "כן, אותה מסה כמו על הקרקע. הם מרחפים כי הם והתחנה נופלים יחד, ב[[term:free-fall|נפילה חופשית]]. גם ארגז מרחף דורש דחיפה של ממש כדי לזוז וכדי להיעצר.",
      },
    },
    {
      question: { en: "Do heavier objects fall faster?", he: "האם גופים כבדים נופלים מהר יותר?" },
      answer: {
        en: "Not without air. Gravity pulls harder on the larger mass, but the larger mass also resists more, and the two effects cancel exactly. In air a light body with a large surface falls more slowly because of [[term:drag|drag]].",
        he: "לא בלי אוויר. הכבידה מושכת חזק יותר את המסה הגדולה יותר, אבל המסה הגדולה גם מתנגדת יותר, ושתי ההשפעות מבטלות זו את זו בדיוק. באוויר גוף קל עם שטח פנים גדול נופל לאט יותר בגלל [[term:drag|הגרר]].",
      },
    },
  ],
  related: ["weight", "inertia", "force", "equivalence-principle", "gravitational-acceleration", "momentum", "rest-energy", "center-of-mass"],
  links: [
    {
      url: "https://www.bipm.org/en/si-base-units/kilogram",
      label: { en: "The kilogram, SI unit of mass", he: "הקילוגרם, יחידת המסה ב־⁦SI⁩" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/3-1901/resolution-2",
      label: { en: "Declaration on the unit of mass and the definition of weight, 1901", he: "ההצהרה על יחידת המסה והגדרת המשקל, 1901" },
      publisher: "BIPM",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/26-2018/resolution-1",
      label: { en: "The revision of the SI, in force since 20 May 2019", he: "העדכון של מערכת ה־⁦SI⁩, בתוקף מ־20 במאי 2019" },
      publisher: "BIPM",
    },
    {
      url: "https://en.wikipedia.org/wiki/International_Prototype_of_the_Kilogram",
      label: { en: "The international prototype and the drift of its copies", he: "אב הטיפוס הבינלאומי והסטייה של העותקים שלו" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/2209.15487",
      label: { en: "MICROSCOPE mission: final results", he: "משימת ⁦MICROSCOPE⁩: התוצאות הסופיות" },
      publisher: "arXiv",
    },
    {
      url: "https://pwg.gsfc.nasa.gov/stargaze/Sskylab.htm",
      label: { en: "Mass measurements aboard Skylab", he: "מדידות מסה בסקיילאב" },
      publisher: "NASA",
    },
    {
      url: "https://www.kfki.hu/eotvos/onehund.html",
      label: { en: "A hundred years of the Eötvös experiment", he: "מאה שנה לניסוי של אטווש" },
      publisher: "KFKI, Budapest",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Definitions",
      label: { en: "Newton's Principia, the definitions, in Motte's translation", he: "״פרינקיפיה״ של ניוטון, ההגדרות, בתרגומו של מוט" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/BookIII-Prop1",
      label: { en: "Newton's Principia, Book III: the pendulums with nine materials", he: "״פרינקיפיה״ של ניוטון, ספר שלישי: המטוטלות עם תשעת החומרים" },
      publisher: "Wikisource",
    },
    {
      url: "https://arxiv.org/abs/1808.08677",
      label: { en: "What the mass of the proton is made of (2018)", he: "ממה מורכבת המסה של הפרוטון (2018)" },
      publisher: "arXiv",
    },
    {
      url: "https://home.cern/science/physics/higgs-boson",
      label: { en: "The Higgs boson and the mass of particles", he: "בוזון היגס והמסה של חלקיקים" },
      publisher: "CERN",
    },
    {
      url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
      label: { en: "Earth fact sheet", he: "דף הנתונים של כדור הארץ" },
      publisher: "NASA",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?me",
      label: { en: "Electron mass, CODATA value", he: "מסת האלקטרון, ערך ⁦CODATA⁩" },
      publisher: "NIST",
    },
  ],
};
