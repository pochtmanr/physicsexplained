import type { TermArticle } from "./types";

export const electricField: TermArticle = {
  seo: {
    title: { en: "What Is an Electric Field? Meaning, Units and Strengths", he: "מהו שדה חשמלי? משמעות, יחידות ועוצמות" },
    description: {
      en: "An electric field tells what force a charge would feel at each point of space. What the unit V/m means, how fields fall off, and how strong real ones are.",
      he: "שדה חשמלי אומר איזה כוח ירגיש מטען בכל נקודה במרחב. מה אומרת היחידה V/m, איך השדה נחלש עם המרחק, וכמה חזקים שדות אמיתיים.",
    },
  },
  definition: [
    {
      en: "An electric field is what a charge creates in the space around it: at every point it says how hard, and in which direction, another charge would be pushed there. Its size is the force on each coulomb of charge. Its direction is that of the push on a positive charge.",
      he: "שדה חשמלי הוא מה שמטען יוצר במרחב שסביבו: בכל נקודה הוא אומר באיזה כוח ולאיזה כיוון יידחף שם מטען אחר. הגודל שלו הוא הכוח על כל קולון של מטען. הכיוון שלו הוא כיוון הדחיפה של מטען חיובי.",
    },
    {
      en: "To find the field at a place, put a small test charge $q$ there, measure the force $\\mathbf F$ on it, and divide: $\\mathbf E = \\mathbf F/q$. A test charge twice as large feels twice the force, so the quotient does not depend on it. It belongs to the place and to the charges that make the field.",
      he: "כדי למצוא את השדה במקום מסוים, שימו שם מטען בוחן קטן $q$, מדדו את הכוח $\\mathbf F$ שפועל עליו וחלקו: $\\mathbf E = \\mathbf F/q$. על מטען בוחן גדול פי שניים פועל כוח גדול פי שניים, ולכן המנה לא תלויה בו. היא שייכת למקום ולמטענים שיוצרים את השדה.",
    },
    {
      scene: "TestChargeFieldScene",
      caption: {
        en: "The force depends on the test charge, the field does not. Drag the small charge about and change its size and sign. The arrow F follows every change. The arrow E answers only to the place.",
        he: "הכוח תלוי במטען הבוחן, השדה לא. גררו את המטען הקטן ממקום למקום ושנו את גודלו ואת סימנו. החץ F מגיב לכל שינוי. החץ E תלוי רק במקום.",
      },
    },
    {
      en: "With $q$ set to zero nothing is pushed, but the field at that place has not gone away. This is what makes the idea useful. A charge does not have to reach across space to another one. It meets the field that is already where it stands.",
      he: "כש־$q$ הוא אפס שום דבר לא נדחף, אבל השדה במקום הזה לא נעלם. זה מה שהופך את הרעיון לשימושי. מטען לא צריך לפעול על מטען אחר ממרחק. הוא פוגש את השדה שכבר נמצא במקום שבו הוא עומד.",
    },
    {
      en: "The unit is the newton per coulomb, N/C. It is the same as the volt per metre, V/m, which is what engineers and instruments use.",
      he: "היחידה היא ניוטון לקולון, ⁦N/C⁩. היא שווה לוולט למטר, ⁦V/m⁩, היחידה שמהנדסים ומכשירי מדידה משתמשים בה.",
    },
  ],
  sections: [
    {
      title: { en: "What makes an electric field?", he: "מה יוצר שדה חשמלי?" },
      blocks: [
        {
          en: "There are two sources. The first is [[term:electric-charge|electric charge]]. The field points away from positive charge and towards negative charge. Several charges each add their own field, and the total is the sum of the arrows. This is the [[term:superposition-principle|superposition principle]].",
          he: "יש שני מקורות. הראשון הוא [[term:electric-charge|מטען חשמלי]]. השדה פונה הרחק ממטען חיובי ואל מטען שלילי. כשיש כמה מטענים, כל אחד מוסיף שדה משלו, והשדה הכולל הוא סכום החצים. זה [[term:superposition-principle|עקרון הסופרפוזיציה]].",
        },
        {
          en: "The second is a [[term:magnetic-field|magnetic field]] that changes with time. It produces an electric field even where there is no charge at all, and that field drives the current in every generator and transformer. See [[term:faradays-law-term|Faraday's law]].",
          he: "השני הוא [[term:magnetic-field|שדה מגנטי]] שמשתנה עם הזמן. הוא יוצר שדה חשמלי גם במקום שאין בו שום מטען, והשדה הזה מניע את הזרם בכל גנרטור ובכל שנאי. ראו [[term:faradays-law-term|חוק פאראדיי]].",
        },
        {
          en: "The rest of this article is about charges that keep still. The [[/electromagnetism/the-electric-field|topic on the electric field]] builds that subject up step by step, and in the [[/play/electric-field-lab|electric field lab]] you can place charges yourself and see the field they make.",
          he: "המשך הערך עוסק במטענים במנוחה. [[/electromagnetism/the-electric-field|הנושא על השדה החשמלי]] בונה את התחום צעד אחר צעד, וב[[/play/electric-field-lab|מעבדת השדה החשמלי]] אפשר להניח מטענים ולראות איזה שדה הם יוצרים.",
        },
      ],
    },
    {
      title: { en: "How fast does the field weaken with distance?", he: "כמה מהר השדה נחלש עם המרחק?" },
      blocks: [
        {
          en: "That depends on the shape of the charged body. Close to a single small charge the field spreads out in every direction, and at twice the distance only a quarter is left. This is the [[term:inverse-square-law|inverse-square law]].",
          he: "זה תלוי בצורה של הגוף הטעון. סביב מטען קטן אחד השדה מתפזר לכל הכיוונים, ובמרחק כפול נשאר ממנו רק רבע. זה [[term:inverse-square-law|חוק הריבוע ההפוך]].",
        },
        {
          en: "A long charged line, such as a wire, can spread its field only sideways, so at twice the distance half is left. A wide charged sheet cannot spread it at all. Its field stays the same as you move away, until the distance is no longer small beside the width of the sheet.",
          he: "קו טעון ארוך, כמו תיל, יכול לפזר את השדה שלו רק לצדדים, ולכן במרחק כפול נשאר חצי. יריעה טעונה רחבה לא יכולה לפזר אותו כלל. השדה שלה לא משתנה כשמתרחקים, כל עוד המרחק קטן לעומת רוחב היריעה.",
        },
        {
          scene: "FieldFalloffScene",
          caption: {
            en: "The field of a point, a long line and a wide sheet. All three start at 1000 N/C at a distance of 10 cm. Move outwards and compare what is left. On axes in powers of ten each curve turns into a straight line.",
            he: "השדה של נקודה, של קו ארוך ושל יריעה רחבה. שלושתם מתחילים ב־⁦1000 N/C⁩ במרחק ⁦10 cm⁩. התרחקו והשוו כמה נשאר. כשהצירים מסומנים בחזקות של 10, כל עקומה נעשית קו ישר.",
          },
        },
        {
          en: "The even field between two charged plates comes from the last case. Join two plates 1 cm apart to a 9 volt battery and the field between them is 9 V divided by 0.01 m, or 900 V/m, almost everywhere in the gap. Every charge in it feels the same steady push.",
          he: "מהמקרה האחרון נובע השדה האחיד שבין שני לוחות טעונים. חברו שני לוחות במרחק ⁦1 cm⁩ זה מזה לסוללה של 9 וולט, והשדה ביניהם הוא ⁦9 V⁩ חלקי ⁦0.01 m⁩, כלומר ⁦900 V/m⁩, כמעט בכל מקום במרווח. כל מטען שנמצא שם מרגיש אותה דחיפה קבועה.",
        },
      ],
    },
    {
      title: { en: "Field, force and voltage", he: "שדה, כוח ומתח" },
      blocks: [
        {
          en: "Three words are easily mixed up. The *force* is what one particular charge feels, in newtons. The *field* is the force for each coulomb, and it is there with or without that charge. The *voltage* between two points is the work the field does on each coulomb that moves from one to the other.",
          he: "קל לבלבל בין שלוש המילים. ה*כוח* הוא מה שמרגיש מטען מסוים אחד, בניוטונים. ה*שדה* הוא הכוח על כל קולון, והוא קיים עם המטען הזה או בלעדיו. ה*מתח* בין שתי נקודות הוא העבודה שהשדה עושה על כל קולון שעובר מהאחת לאחרת.",
        },
        {
          en: "The field is therefore the slope of the [[term:electric-potential-term|potential]]. Where the voltage changes by many volts over a short distance the field is strong. This is why a volt per metre is a sensible unit, and why a small voltage can give a huge field. The wall of a living cell carries only about 0.07 V, but it is some 7 nanometres thick, so the field in it is about 10 million V/m.",
          he: "השדה הוא אפוא השיפוע של [[term:electric-potential-term|הפוטנציאל]]. במקום שבו המתח משתנה בהרבה וולטים לאורך מרחק קצר, השדה חזק. לכן וולט למטר היא יחידה הגיונית, ולכן גם מתח קטן יכול לתת שדה עצום. על הקרום של תא חי יש מתח של ⁦0.07 V⁩ בערך בלבד, אבל עוביו כ־7 ננומטר, ולכן השדה בתוכו הוא כ־10 מיליון ⁦V/m⁩.",
        },
        {
          en: "A field can be zero where the potential is not, and the other way round. Inside a charged hollow metal ball the potential is high and the same everywhere, so there is no field.",
          he: "השדה יכול להיות אפס במקום שהפוטנציאל אינו אפס, וגם להפך. בתוך כדור מתכת חלול וטעון הפוטנציאל גבוה ושווה בכל מקום, ולכן אין שם שדה.",
        },
      ],
    },
    {
      title: { en: "How strong are electric fields around us?", he: "כמה חזקים השדות החשמליים שסביבנו?" },
      blocks: [
        {
          en: "In fine weather the air near the ground has a field of about 120 V/m that points down. We do not notice it, because the body conducts well enough to be at one potential all over.",
          he: "במזג אוויר נאה יש באוויר שליד הקרקע שדה של ⁦120 V/m⁩ בערך, שפונה למטה. אנחנו לא מרגישים אותו, כי הגוף מוליך מספיק טוב כדי שכולו יהיה באותו פוטנציאל.",
        },
        {
          en: "Dry air stops insulating at about 3 million V/m. Its molecules are then torn apart into charged pieces, and a spark jumps. The field that holds the electron in a hydrogen atom is stronger still, by more than a hundred thousand times.",
          he: "אוויר יבש מפסיק לבודד בשדה של 3 מיליון ⁦V/m⁩ בערך. המולקולות שלו נקרעות אז לחלקים טעונים, וניצוץ קופץ. השדה שמחזיק את האלקטרון באטום מימן גדול מזה יותר מפי מאה אלף.",
        },
        {
          en: "Some animals sense fields. In 2013 researchers at the University of Bristol reported that bumblebees can tell flowers apart by their weak electric fields. A bee usually carries a positive charge, a flower a negative one.",
          he: "יש בעלי חיים שחשים שדות. ב־2013 דיווחו חוקרים מאוניברסיטת בריסטול שדבורי בומבוס יכולות להבדיל בין פרחים לפי השדות החשמליים החלשים שלהם. הדבורה טעונה בדרך כלל במטען חיובי, והפרח בשלילי.",
        },
      ],
    },
    {
      title: { en: "Is the field real, or only a way of counting?", he: "האם השדה ממשי, או רק שיטת חישוב?" },
      blocks: [
        {
          en: "For charges at rest you could do without it. [[person:charles-augustin-de-coulomb|Coulomb's]] law gives the same forces without a word about the space between the charges.",
          he: "כשהמטענים במנוחה אפשר להסתדר בלעדיו. חוק [[person:charles-augustin-de-coulomb|קולון]] נותן אותם כוחות בלי לומר מילה על המרחב שבין המטענים.",
        },
        {
          en: "The difference shows when a charge moves. The news reaches a distant charge only after a delay, because changes in the field travel at the speed of light. In the meantime energy and momentum have left the first charge and have not yet arrived at the second. They are in the field. Light, radio waves and the warmth of the Sun are electric and magnetic fields that have come away from the charges that made them.",
          he: "ההבדל מתגלה כשמטען זז. החדשות מגיעות למטען רחוק רק באיחור, כי שינויים בשדה מתקדמים במהירות האור. בינתיים כבר יצאו מהמטען הראשון אנרגיה ותנע, ועוד לא הגיעו לשני. הם נמצאים בשדה. האור, גלי הרדיו והחום שמגיע מהשמש הם שדות חשמליים ומגנטיים שנפרדו מהמטענים שיצרו אותם.",
        },
        {
          en: "The energy can be counted: each cubic metre of field holds $\\tfrac12\\varepsilon_0E^2$. For the strongest field that air can stand this is about 40 joules in a cubic metre. More on this under [[term:field-energy-density|field energy density]].",
          he: "את האנרגיה אפשר לחשב: בכל מטר מעוקב של שדה יש $\\tfrac12\\varepsilon_0E^2$. בשדה החזק ביותר שהאוויר יכול לשאת אלה כ־40 ג׳אול במטר מעוקב. עוד על כך בערך [[term:field-energy-density|צפיפות אנרגיה של שדה]].",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\mathbf E = \\frac{\\mathbf F}{q}",
      text: {
        en: "The definition. F is the force on a small test charge q at the place in question. Turned round, F = qE gives the force on any charge once the field is known. For a negative charge the force points against the field.",
        he: "ההגדרה. F הוא הכוח על מטען בוחן קטן q במקום שבו מודדים. ולהפך, ⁦F = qE⁩ נותן את הכוח על כל מטען כשהשדה כבר ידוע. על מטען שלילי הכוח פועל נגד כיוון השדה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
    {
      tex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{Q}{r^2}",
      text: {
        en: "The field at the distance r from a point charge Q. The number in front is 8.99 × 10⁹ N·m²/C². It also holds outside a ball that is charged evenly, with r counted from its centre.",
        he: "השדה במרחק r ממטען נקודתי Q. המקדם שלפני השבר הוא ⁦8.99 × 10⁹ N·m²/C²⁩. הנוסחה נכונה גם מחוץ לכדור שטעון באופן אחיד, כשמודדים את r מהמרכז שלו.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
    {
      tex: "\\mathbf E = \\mathbf E_1 + \\mathbf E_2 + \\dots",
      text: {
        en: "Several charges: add the field of each as arrows, with their directions, not only their sizes.",
        he: "כשיש כמה מטענים, מחברים את השדות שלהם כחצים, עם הכיוונים, ולא רק את הגדלים.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    },
    {
      tex: "E = \\frac{\\Delta V}{d}",
      text: {
        en: "An even field, such as the one between two wide plates at the distance d with the voltage ΔV between them.",
        he: "שדה אחיד, כמו זה שבין שני לוחות רחבים במרחק d זה מזה, כשהמתח ביניהם הוא ΔV.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
  ],
  table: {
    title: { en: "How strong electric fields are", he: "כמה חזקים שדות חשמליים" },
    intro: {
      en: "Sizes in volts per metre. The values for power lines and appliances are for the alternating fields of the mains.",
      he: "הגדלים בוולט למטר. הערכים של קווי מתח ושל מכשירי חשמל הם לשדות החילופין של רשת החשמל.",
    },
    header: [
      { en: "Where", he: "היכן" },
      { en: "Field (V/m)", he: "שדה (⁦V/m⁩)" },
    ],
    rows: [
      [{ en: "Air near the ground in fine weather", he: "האוויר ליד הקרקע במזג אוויר נאה" }, "120"],
      [{ en: "30 cm from a refrigerator", he: "במרחק ⁦30 cm⁩ ממקרר" }, "120"],
      [{ en: "Limit for the public at a mains frequency of 50 Hz", he: "הגבול לציבור בתדר הרשת, ⁦50 Hz⁩" }, "5,000"],
      [{ en: "Under a high-voltage power line, at most", he: "מתחת לקו מתח גבוה, לכל היותר" }, "10,000"],
      [{ en: "Dry air breaks down", he: "פריצה חשמלית באוויר יבש" }, "3,000,000"],
      [{ en: "In the wall of a living cell", he: "בקרום של תא חי" }, { en: "about 10,000,000", he: "בערך 10,000,000" }],
      [{ en: "At the electron in a hydrogen atom", he: "במקום של האלקטרון באטום מימן" }, "510,000,000,000"],
    ],
  },
  timeline: [
    {
      year: "1785",
      title: { en: "A law without a field", he: "חוק בלי שדה" },
      text: {
        en: "[[person:charles-augustin-de-coulomb|Charles-Augustin de Coulomb]] presents his measurement of the force between charges. It acts across a distance, and nothing is said about the space between.",
        he: "[[person:charles-augustin-de-coulomb|שארל־אוגוסטן דה קולון]] מציג את המדידה שלו של הכוח בין מטענים. הכוח פועל ממרחק, ועל המרחב שביניהם לא נאמר דבר.",
      },
    },
    {
      year: "1837",
      title: { en: "Curved lines", he: "קווים עקומים" },
      text: {
        en: "[[person:michael-faraday|Michael Faraday]] shows that electric action reaches round the edge of a metal plate. He argues that it is passed on through the insulator, in curved lines, and does not leap across.",
        he: "[[person:michael-faraday|מייקל פאראדיי]] מראה שהפעולה החשמלית מגיעה גם מעבר לשפה של לוח מתכת. הוא טוען שהיא עוברת דרך המבודד מנקודה לנקודה, בקווים עקומים, ולא מדלגת על המרחק.",
      },
    },
    {
      year: "1865",
      title: { en: "The word in a title", he: "המילה מופיעה בכותרת" },
      text: {
        en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] publishes “A Dynamical Theory of the Electromagnetic Field”. He calls it a theory of the field “because it has to do with the space in the neighbourhood of the electric or magnetic bodies”.",
        he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מפרסם את ״תאוריה דינמית של השדה האלקטרומגנטי״. הוא קורא לה תאוריה של השדה ״משום שהיא עוסקת במרחב שבסביבת הגופים החשמליים או המגנטיים״.",
      },
    },
    {
      year: "1873",
      title: { en: "A definition", he: "הגדרה" },
      text: {
        en: "In his *Treatise* Maxwell defines the electric field as “the portion of space in the neighbourhood of electrified bodies, considered with reference to electric phenomena”, and measures it with a small charge, as we do.",
        he: "ב*חיבור על חשמל ומגנטיות* מגדיר מקסוול את השדה החשמלי כ״חלק המרחב שבסביבת גופים מחושמלים, כשבוחנים אותו מצד התופעות החשמליות״, ומודד אותו במטען קטן, כמו שאנחנו עושים.",
      },
    },
    {
      year: "2013",
      title: { en: "Bees and flowers", he: "דבורים ופרחים" },
      text: {
        en: "A team in Bristol reports that bumblebees detect the electric fields of flowers and learn to use them.",
        he: "צוות מבריסטול מדווח שדבורי בומבוס חשות בשדות החשמליים של פרחים ולומדות להיעזר בהם.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is an electric field in simple words?", he: "מהו שדה חשמלי במילים פשוטות?" },
      answer: {
        en: "It is the influence a charge has on the space around it. If you put another charge anywhere in that space, the field there tells how strongly and in which direction it is pushed.",
        he: "זו ההשפעה של מטען על המרחב שסביבו. אם תשימו מטען אחר בנקודה כלשהי במרחב הזה, השדה שם אומר כמה חזק ולאיזה כיוון הוא יידחף.",
      },
    },
    {
      question: { en: "What is the unit of electric field?", he: "מהי היחידה של שדה חשמלי?" },
      answer: {
        en: "Newton per coulomb, N/C, or volt per metre, V/m. They are the same unit: a field of 1 V/m pushes a charge of one coulomb with a force of one newton.",
        he: "ניוטון לקולון, ⁦N/C⁩, או וולט למטר, ⁦V/m⁩. זו אותה יחידה: שדה של ⁦1 V/m⁩ דוחף מטען של קולון אחד בכוח של ניוטון אחד.",
      },
    },
    {
      question: { en: "In which direction does an electric field point?", he: "לאיזה כיוון פונה שדה חשמלי?" },
      answer: {
        en: "In the direction of the force on a positive charge: away from positive charges and towards negative ones. An electron, which is negative, is pushed the opposite way.",
        he: "לכיוון הכוח על מטען חיובי: הרחק ממטענים חיוביים ואל מטענים שליליים. אלקטרון, שמטענו שלילי, נדחף לכיוון ההפוך.",
      },
    },
    {
      question: { en: "Is there an electric field inside a metal?", he: "האם יש שדה חשמלי בתוך מתכת?" },
      answer: {
        en: "Not when its charges are at rest. If there were a field, the free electrons would move until they had cancelled it. In a wire that carries a current there is a small field, and it keeps the current going.",
        he: "לא כשהמטענים שלה במנוחה. אילו היה שם שדה, האלקטרונים החופשיים היו נעים עד שהיו מבטלים אותו. בתיל שעובר בו זרם יש שדה קטן, והוא זה ששומר על הזרם.",
      },
    },
    {
      question: { en: "Can an electric field exist without charges?", he: "האם יכול להיות שדה חשמלי בלי מטענים?" },
      answer: {
        en: "Yes. A changing magnetic field makes one, and a light wave carries its field through empty space far from any charge.",
        he: "כן. שדה מגנטי משתנה יוצר שדה חשמלי, וגל אור נושא את השדה שלו במרחב הריק, רחוק מכל מטען.",
      },
    },
    {
      question: {
        en: "What is the difference between an electric and a magnetic field?",
        he: "מה ההבדל בין שדה חשמלי לשדה מגנטי?",
      },
      answer: {
        en: "An electric field pushes every charge, moving or not. A magnetic field pushes only charges that move, and always at right angles to their motion.",
        he: "שדה חשמלי דוחף כל מטען, בין שהוא נע ובין שלא. שדה מגנטי דוחף רק מטענים שנעים, ותמיד בזווית ישרה לכיוון התנועה.",
      },
    },
  ],
  related: [
    "field-line",
    "electric-charge",
    "electric-potential-term",
    "superposition-principle",
    "inverse-square-law",
    "flux",
    "field-energy-density",
    "magnetic-field",
    "permittivity",
  ],
  links: [
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/5-4-electric-field",
      label: { en: "The electric field, its definition and units", he: "השדה החשמלי, ההגדרה והיחידות" },
      publisher: "OpenStax",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance",
      label: { en: "The breakdown of air, and the field in a cell membrane", he: "הפריצה החשמלית באוויר, והשדה בקרום התא" },
      publisher: "OpenStax",
    },
    {
      url: "https://en.wikisource.org/wiki/A_Treatise_on_Electricity_and_Magnetism/Part_I/Chapter_I",
      label: { en: "Maxwell, Treatise on Electricity and Magnetism, article 44", he: "מקסוול, חיבור על חשמל ומגנטיות, סעיף 44" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/A_Dynamical_Theory_of_the_Electromagnetic_Field/Part_I",
      label: {
        en: "Maxwell, A Dynamical Theory of the Electromagnetic Field, part I",
        he: "מקסוול, תאוריה דינמית של השדה האלקטרומגנטי, חלק 1",
      },
      publisher: "Wikisource",
    },
    {
      url: "https://www.gutenberg.org/cache/epub/14986/pg14986.txt",
      label: {
        en: "Faraday, Experimental Researches in Electricity, volume 1 (paragraphs 1215 to 1224)",
        he: "פאראדיי, מחקרים ניסויים בחשמל, כרך 1 (פסקאות 1215 עד 1224)",
      },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://www.who.int/news-room/questions-and-answers/item/radiation-electromagnetic-fields",
      label: { en: "Electric fields of power lines and household appliances", he: "שדות חשמליים של קווי מתח ושל מכשירי חשמל ביתיים" },
      publisher: "World Health Organization",
    },
    {
      url: "https://en.wikipedia.org/wiki/Atmospheric_electricity",
      label: { en: "The electric field of the air in fine weather", he: "השדה החשמלי של האוויר במזג אוויר נאה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?auefld",
      label: {
        en: "The atomic unit of electric field, the field in a hydrogen atom",
        he: "היחידה האטומית של שדה חשמלי, השדה באטום מימן",
      },
      publisher: "NIST",
    },
    {
      url: "https://www.bristol.ac.uk/news/2013/9163.html",
      label: { en: "Bumblebees and the electric fields of flowers", he: "דבורי בומבוס והשדות החשמליים של פרחים" },
      publisher: "University of Bristol",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electric_field",
      label: { en: "The electric field, its sources and its energy", he: "השדה החשמלי, המקורות שלו והאנרגיה שלו" },
      publisher: "Wikipedia",
    },
  ],
};
