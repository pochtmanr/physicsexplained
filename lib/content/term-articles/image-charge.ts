import type { TermArticle } from "./types";

export const imageCharge: TermArticle = {
  seo: {
    title: { en: "What Is an Image Charge? Meaning, Formula and Examples", he: "מהו מטען דמות? משמעות, נוסחה ודוגמאות" },
    description: {
      en: "An image charge is an imaginary charge that replaces a metal surface in a calculation. Why it gives the right field, how large it is, and where it fails.",
      he: "מטען דמות הוא מטען דמיוני שמחליף משטח מתכת בחישוב. למה הוא נותן את השדה הנכון, מה הגודל שלו, ואיפה הוא כבר לא מתאים.",
    },
  },
  definition: [
    {
      en: "An image charge is an imaginary [[term:electric-charge|charge]], placed inside a [[term:electrical-conductor|conductor]] in a calculation, that has the same effect outside the conductor as the real charge on its surface. It is a tool for finding a field, not a thing you could find in the metal.",
      he: "מטען דמות הוא [[term:electric-charge|מטען]] דמיוני, שבחישוב שמים אותו בתוך [[term:electrical-conductor|מוליך]], ומחוץ למוליך יש לו אותה השפעה כמו למטען האמיתי שעל פני המוליך. הוא כלי למציאת שדה, לא משהו שאפשר למצוא במתכת.",
    },
    {
      en: "Hold a charge $q$ in front of a large, flat, grounded sheet of metal. It draws [[term:induced-charge|induced charge]] onto the sheet, spread out in a complicated way. In front of the sheet, all of that charge acts exactly like one charge $-q$ as far behind the surface as $q$ is in front of it. It sits where the mirror image of $q$ would be, hence the name.",
      he: "החזיקו מטען $q$ מול לוח מתכת גדול, שטוח ומוארק. הוא מושך אל הלוח [[term:induced-charge|מטען מושרה]], שמתפזר עליו בצורה מסובכת. לפני הלוח כל המטען הזה פועל בדיוק כמו מטען אחד $-q$, שנמצא מאחורי פני הלוח באותו מרחק שבו $q$ נמצא לפניהם. זה המקום שבו הייתה נמצאת הדמות של $q$ בראי, ומכאן השם.",
    },
    {
      scene: "ImageChargePlaneScene",
      caption: {
        en: "The field above a grounded sheet of metal is that of two charges. Switch between the metal and the image charge. Above the surface the field lines do not change at all. Below it, the real field is zero.",
        he: "השדה מעל לוח מתכת מוארק הוא השדה של שני מטענים. עברו בין המתכת למטען הדמות. מעל פני הלוח קווי השדה לא משתנים כלל. מתחתיהם השדה האמיתי הוא אפס.",
      },
    },
    {
      en: "This turns a hard problem into an easy one. To find the force on $q$, there is no need to add up the pull of every patch of the sheet. [[/electromagnetism/coulombs-law|Coulomb's law]] for two charges a distance $2d$ apart gives it in one step.",
      he: "כך בעיה קשה נעשית קלה. כדי למצוא את הכוח על $q$ לא צריך לחבר את המשיכה של כל חלקיק שטח בלוח. [[/electromagnetism/coulombs-law|חוק קולון]] לשני מטענים במרחק $2d$ זה מזה נותן אותו בצעד אחד.",
    },
  ],
  sections: [
    {
      title: { en: "Why does a made-up charge give the right answer?", he: "למה מטען מומצא נותן תשובה נכונה?" },
      blocks: [
        {
          en: "Because the space outside the metal can tell only one thing about the metal: the [[term:electric-potential-term|potential]] on its surface. A grounded conductor is at zero volts all over. If the real charges outside are given, and so is the potential on every boundary, only one electric field fits. This is the *uniqueness theorem*.",
          he: "כי המרחב שמחוץ למתכת ״יודע״ עליה רק דבר אחד: את [[term:electric-potential-term|הפוטנציאל]] על פניה. מוליך מוארק נמצא כולו באפס וולט. אם נתונים המטענים האמיתיים שבחוץ, ונתון הפוטנציאל על כל שפה, רק שדה חשמלי אחד מתאים. זהו *משפט היחידות*.",
        },
        {
          en: "So a guess is as good as a derivation if it passes the test. The charge $q$ and its mirror image $-q$ are equally far from every point of the surface, so their potentials cancel there. The surface is at zero volts, as it should be. No charge has been added in the region outside. The guess must be right there.",
          he: "לכן ניחוש שעומד במבחן טוב בדיוק כמו הוכחה. המטען $q$ והדמות שלו $-q$ נמצאים במרחק שווה מכל נקודה על פני הלוח, ולכן הפוטנציאלים שלהם מבטלים שם זה את זה. פני הלוח באפס וולט, כמו שצריך. לאזור שבחוץ לא נוסף שום מטען. לכן באזור הזה הניחוש חייב להיות נכון.",
        },
        {
          scene: "ImagePotentialScene",
          caption: {
            en: "The potential along the line through a charge and its images. Outside the metal the sum of the charge and its images is the real potential. Inside, the real potential is level, and the images' own is the dashed curve. Try the plane, a grounded ball and an insulated one.",
            he: "הפוטנציאל לאורך הקו שעובר במטען ובדמויות שלו. מחוץ למתכת, הסכום של המטען והדמויות הוא הפוטנציאל האמיתי. בפנים הפוטנציאל האמיתי אחיד, והעקומה המקווקוות היא מה שהדמויות נותנות שם. נסו את המישור, כדור מוארק וכדור מבודד.",
          },
        },
        {
          en: "The same reasoning shows where the image stops being useful. It may only be placed outside the region you are asking about. Inside the metal the calculation gives a field, and the true field there is zero.",
          he: "אותו שיקול מראה איפה הדמות מפסיקה להועיל. מותר לשים אותה רק מחוץ לאזור שעליו שואלים. בתוך המתכת החישוב נותן שדה כלשהו, והשדה האמיתי שם הוא אפס.",
        },
      ],
    },
    {
      title: { en: "How large is the image charge?", he: "מה גודלו של מטען הדמות?" },
      blocks: [
        {
          en: "In a flat, grounded sheet it equals the charge in size and has the opposite sign. In a grounded ball it is smaller: $-qR/a$, where $R$ is the radius and $a$ the distance of the charge from the centre. It lies at $R^2/a$ from the centre, on the line to the charge. In both cases it equals the total induced charge on the surface.",
          he: "בלוח שטוח ומוארק הוא שווה בגודלו למטען והפוך בסימנו. בכדור מוארק הוא קטן יותר: $-qR/a$, כאשר $R$ הוא הרדיוס ו־$a$ המרחק של המטען מהמרכז. הוא נמצא במרחק $R^2/a$ מהמרכז, על הקו אל המטען. בשני המקרים הוא שווה לכל המטען המושרה שעל פני המוליך.",
        },
        {
          en: "If the ball is insulated and neutral, its total must stay zero. Then a second image, $+qR/a$, is needed at the centre. Seen from outside it spreads its effect evenly over the ball, so the surface is still at one potential, though no longer at zero. The pull on the charge is weaker.",
          he: "אם הכדור מבודד וניטרלי, המטען הכולל שלו חייב להישאר אפס. אז דרושה במרכז דמות שנייה, $+qR/a$. מבחוץ ההשפעה שלה שווה בכל נקודה על פני הכדור, ולכן לפניו יש עדיין פוטנציאל אחד, אבל הוא כבר לא אפס. המשיכה של המטען חלשה יותר.",
        },
        {
          en: "Two metal sheets that meet at a right angle need three images, like the reflections in two mirrors that meet in a corner. Two parallel sheets with a charge between them need an endless row. For most other shapes no small set of images exists, and the field has to be computed numerically.",
          he: "לשני לוחות מתכת שנפגשים בזווית ישרה דרושות שלוש דמויות, כמו ההשתקפויות בשני ראיים שנפגשים בפינה. לשני לוחות מקבילים עם מטען ביניהם דרושה שורה אין־סופית. לרוב הצורות האחרות אין קבוצה קטנה של דמויות שמתאימה, וצריך לחשב את השדה בשיטה נומרית.",
        },
        {
          en: "A flat block of insulator can be treated in the same way, with a smaller image: $-q(\\kappa-1)/(\\kappa+1)$ for a charge outside it, where $\\kappa$ is the [[term:dielectric-constant|dielectric constant]].",
          he: "גם בגוש שטוח של מבודד אפשר לטפל באותה דרך, עם דמות קטנה יותר: $-q(\\kappa-1)/(\\kappa+1)$ למטען שמחוץ לגוש, כאשר $\\kappa$ הוא [[term:dielectric-constant|המקדם הדיאלקטרי]].",
        },
      ],
    },
    {
      title: { en: "Is the force real? And the energy?", he: "האם הכוח אמיתי? ומה עם האנרגיה?" },
      blocks: [
        {
          en: "The force is real. A charge near a grounded sheet is pulled towards it by $kq^2/(2d)^2$. It acts between the charge and the real charge on the metal. A charge of 1 µC held 10 cm from a large sheet feels 0.22 newtons, about the weight of 23 grams.",
          he: "הכוח אמיתי. מטען ליד לוח מוארק נמשך אליו בכוח $kq^2/(2d)^2$. הכוח פועל בין המטען לבין המטען האמיתי שעל המתכת. על מטען של ⁦1 µC⁩ במרחק ⁦10 cm⁩ מלוח גדול פועלים 0.22 ניוטון, בערך המשקל של 23 גרם.",
        },
        {
          en: "The energy needs care. Pulling $q$ away to a great distance takes $kq^2/(4d)$. That is *half* of what it would take for two real charges $2d$ apart. When you move the real charge, its image moves as well, and the force falls off faster than it would from a charge that stays put. The [[/electromagnetism/method-of-images|topic on the method of images]] works this out.",
          he: "עם האנרגיה צריך להיזהר. כדי להרחיק את $q$ למרחק גדול דרושה עבודה של $kq^2/(4d)$. זה *חצי* ממה שהיה דרוש לשני מטענים אמיתיים במרחק $2d$ זה מזה. כשמזיזים את המטען האמיתי זזה גם הדמות שלו, והכוח נחלש מהר יותר מאשר מול מטען שנשאר במקומו. [[/electromagnetism/method-of-images|הנושא על שיטת הדמויות]] מחשב זאת.",
        },
      ],
    },
    {
      title: { en: "Where do physicists use it?", he: "איפה פיזיקאים משתמשים בו?" },
      blocks: [
        {
          en: "An electron that leaves a metal is pulled back by its own image. A strong field outside the metal, together with this pull, lowers the barrier the electron has to climb, so hot metals in a strong field give off more electrons. This is the *Schottky effect*, and it matters in electron guns.",
          he: "אלקטרון שיוצא ממתכת נמשך חזרה אל הדמות של עצמו. שדה חזק מחוץ למתכת, יחד עם המשיכה הזאת, מנמיך את המחסום שהאלקטרון צריך לעבור, ולכן מתכות חמות בשדה חזק פולטות יותר אלקטרונים. זהו *אפקט שוטקי*, והוא חשוב בתותחי אלקטרונים.",
        },
        {
          en: "An electron above liquid helium is held by its image in the liquid. Helium is an insulator with a dielectric constant close to 1, so the image is weak: less than 3% of the electron's charge. A barrier at the surface keeps the electron from entering, and it hovers just above.",
          he: "אלקטרון שמעל הליום נוזלי מוחזק בידי הדמות שלו בנוזל. הליום הוא מבודד עם מקדם דיאלקטרי קרוב ל־1, ולכן הדמות חלשה: פחות מ־3% ממטען האלקטרון. מחסום על פני הנוזל לא נותן לאלקטרון להיכנס, והוא מרחף ממש מעליהם.",
        },
        {
          en: "Engineers use images for wires and aerials above the ground. A wire at height $h$ over conducting ground has a field like that of the wire and an opposite one at depth $h$.",
          he: "מהנדסים משתמשים בדמויות לתילים ולאנטנות מעל הקרקע. לתיל בגובה $h$ מעל קרקע מוליכה יש שדה כמו של התיל עצמו יחד עם תיל הפוך בעומק $h$.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "q' = -\\,q",
      text: {
        en: "Image of a charge q in a flat, grounded conductor. It lies as far behind the surface as q is in front. The sheet must be much larger than that distance.",
        he: "הדמות של מטען q במוליך שטוח ומוארק. היא נמצאת מאחורי פני המוליך, באותו מרחק שבו q נמצא לפניהם. הלוח צריך להיות גדול בהרבה מהמרחק הזה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    },
    {
      tex: "F = \\frac{k\\,q^2}{(2d)^2}",
      text: {
        en: "Pull of the sheet on a charge at distance d. The distance in Coulomb's law is 2d, from the charge to its image. k = 8.99 × 10⁹ N·m²/C².",
        he: "המשיכה של הלוח על מטען במרחק d. המרחק בחוק קולון הוא ⁦2d⁩, מהמטען אל הדמות שלו. ⁦k = 8.99 × 10⁹ N·m²/C²⁩.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    },
    {
      tex: "q' = -\\,q\\,\\frac{R}{a}, \\qquad b = \\frac{R^2}{a}",
      text: {
        en: "Image in a grounded ball of radius R. The charge is at distance a from the centre, the image at distance b. An insulated, neutral ball has a second image −q′ at its centre.",
        he: "הדמות בכדור מוארק ברדיוס R. המטען במרחק a מהמרכז, והדמות במרחק b. בכדור מבודד וניטרלי יש במרכז דמות שנייה, ⁦−q′⁩.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    },
    {
      tex: "W = \\frac{k\\,q^2}{4d}",
      text: {
        en: "Work to take the charge from distance d to far away from a grounded sheet. It is half the value for two real charges q and −q that start 2d apart.",
        he: "העבודה להרחיק את המטען ממרחק d מלוח מוארק עד למרחק גדול מאוד. היא חצי מהערך לשני מטענים אמיתיים, q ו־⁦−q⁩, שמתחילים במרחק ⁦2d⁩ זה מזה.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    },
  ],
  table: {
    title: { en: "Images for simple shapes", he: "דמויות לצורות פשוטות" },
    intro: { en: "The real charge q is outside the conductor each time.", he: "בכל המקרים המטען האמיתי q נמצא מחוץ למוליך." },
    header: [
      { en: "Conductor", he: "מוליך" },
      { en: "Image charges", he: "מטעני הדמות" },
      { en: "Where they are", he: "איפה הם נמצאים" },
      { en: "Charge on the conductor", he: "המטען על המוליך" },
    ],
    rows: [
      [{ en: "Large flat sheet, grounded", he: "לוח גדול ושטוח, מוארק" }, "−q", { en: "At the mirror point", he: "בנקודת הראי" }, "−q"],
      [{ en: "Two sheets at a right angle, grounded", he: "שני לוחות בזווית ישרה, מוארקים" }, "−q, −q, +q", { en: "At the three mirror points", he: "בשלוש נקודות הראי" }, "−q"],
      [{ en: "Two parallel sheets, grounded, q between them", he: "שני לוחות מקבילים, מוארקים, q ביניהם" }, { en: "−q and +q in turn, without end", he: "⁦−q⁩ ו־⁦+q⁩ לסירוגין, בלי סוף" }, { en: "In a row on both sides", he: "בשורה, משני הצדדים" }, { en: "−q, shared by the two", he: "⁦−q⁩, מתחלק בין שניהם" }],
      [{ en: "Ball, grounded", he: "כדור, מוארק" }, "−qR/a", { en: "R²/a from the centre", he: "במרחק ⁦R²/a⁩ מהמרכז" }, "−qR/a"],
      [{ en: "Ball, insulated and neutral", he: "כדור, מבודד וניטרלי" }, "−qR/a, +qR/a", { en: "R²/a from the centre; at the centre", he: "במרחק ⁦R²/a⁩ מהמרכז; ובמרכז" }, "0"],
    ],
  },
  timeline: [
    {
      year: "1845",
      title: { en: "A letter to Liouville", he: "מכתב לליוביל" },
      text: {
        en: "William Thomson, 21 years old and later [[person:lord-kelvin|Lord Kelvin]], describes his “principle of images” in a letter from Cambridge to [[person:joseph-liouville|Joseph Liouville]] in Paris, dated 8 October. He compares two metal planes at an angle with the mirrors of a kaleidoscope.",
        he: "ויליאם תומסון, בן 21, לימים [[person:lord-kelvin|לורד קלווין]], מתאר את ״עקרון הדמויות״ שלו במכתב מקיימברידג׳ אל [[person:joseph-liouville|ז׳וזף ליוביל]] בפריז, מ־8 באוקטובר. הוא משווה שני מישורי מתכת בזווית לראיים של קליידוסקופ.",
      },
    },
    {
      year: "1847",
      title: { en: "Two more letters in print", he: "עוד שני מכתבים בדפוס" },
      text: {
        en: "Liouville's journal publishes further letters in which Thomson uses the same geometry, inversion in a sphere, to solve new problems.",
        he: "כתב העת של ליוביל מפרסם מכתבים נוספים, שבהם תומסון פותר בעיות חדשות בעזרת אותה גאומטריה, היפוך ביחס לכדור.",
      },
    },
    {
      year: "1849",
      title: { en: "The name", he: "השם" },
      text: {
        en: "In a series of papers for the *Cambridge and Dublin Mathematical Journal* Thomson explains the term *electrical images*. It is taken from optics, where a mirror makes light seem to come from a point behind it.",
        he: "בסדרת מאמרים ב־*Cambridge and Dublin Mathematical Journal* תומסון מסביר את המונח *דמויות חשמליות*. הוא לקוח מהאופטיקה: בגלל ראי נדמה שהאור בא מנקודה שמאחוריו.",
      },
    },
    {
      year: "1872",
      title: { en: "The collected papers", he: "אוסף המאמרים" },
      text: {
        en: "Thomson's *Reprint of Papers on Electrostatics and Magnetism* brings the letters and the series together in one volume.",
        he: "הספר *Reprint of Papers on Electrostatics and Magnetism* של תומסון מאגד את המכתבים ואת הסדרה בכרך אחד.",
      },
    },
    {
      year: { en: "1966–1976", he: "1966–1976" },
      title: { en: "Electrons held by their images", he: "אלקטרונים שהדמות שלהם מחזיקה אותם" },
      text: {
        en: "Experiments and theory show that electrons can be bound to the surface of liquid helium by their own image charge.",
        he: "ניסויים ותאוריה מראים שמטען הדמות של אלקטרון יכול לקשור אותו אל פני השטח של הליום נוזלי.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Does the image charge really exist?", he: "האם מטען הדמות באמת קיים?" },
      answer: {
        en: "No. What exists is the induced charge, spread over the surface of the metal. The image is a single point that has the same effect outside.",
        he: "לא. מה שקיים הוא המטען המושרה, שמפוזר על פני המתכת. הדמות היא נקודה אחת שיש לה אותה השפעה מבחוץ.",
      },
    },
    {
      question: { en: "Is an image charge the same as an induced charge?", he: "האם מטען דמות הוא אותו דבר כמו מטען מושרה?" },
      answer: {
        en: "They have the same total on a grounded sheet or ball, and the same effect outside it. The induced charge is real and lies on the surface. The image is imaginary and lies behind it.",
        he: "בלוח או בכדור מוארקים הסכום שלהם שווה, וגם ההשפעה שלהם מבחוץ. המטען המושרה אמיתי ונמצא על פני השטח. הדמות דמיונית ונמצאת מאחוריהם.",
      },
    },
    {
      question: { en: "Why is the image in a ball smaller than the charge?", he: "למה הדמות בכדור קטנה מהמטען?" },
      answer: {
        en: "It lies closer to the near surface than the charge does, so a smaller amount is enough to cancel the potential there. Only when the charge is very near the ball does the surface look flat, and the image is then almost −q.",
        he: "היא קרובה יותר מהמטען אל הצד הקרוב של הכדור, ולכן די בכמות קטנה יותר כדי לבטל שם את הפוטנציאל. רק כשהמטען קרוב מאוד לכדור פני הכדור נראים שטוחים, ואז הדמות היא כמעט ⁦−q⁩.",
      },
    },
    {
      question: { en: "Does the method work for a moving charge?", he: "האם השיטה פועלת גם למטען שנע?" },
      answer: {
        en: "For slow motion, yes, because the charge in a metal rearranges itself very quickly. If the charge moves or oscillates fast enough to send out waves, the simple image is no longer exact.",
        he: "בתנועה איטית כן, כי המטען במתכת מסתדר מחדש מהר מאוד. אם המטען נע או מתנודד מהר כל כך שהוא פולט גלים, הדמות הפשוטה כבר אינה מדויקת.",
      },
    },
  ],
  related: ["induced-charge", "electrical-conductor", "electric-potential-term", "equipotential", "laplace-equation", "dielectric-constant", "work-function"],
  links: [
    {
      url: "https://archive.org/details/reprintofpaperso00kelvrich",
      label: { en: "William Thomson, Reprint of Papers on Electrostatics and Magnetism (sections 127 and 208)", he: "ויליאם תומסון, אוסף המאמרים על אלקטרוסטטיקה ומגנטיות (סעיפים 127 ו־208)" },
      publisher: "Internet Archive",
    },
    {
      url: "https://en.wikipedia.org/wiki/Method_of_image_charges",
      label: { en: "Method of image charges", he: "שיטת הדמויות" },
      publisher: "Wikipedia",
    },
    {
      url: "https://arxiv.org/abs/0808.2730",
      label: { en: "H. A. Kastrup, on the history of inversion and Thomson's letters", he: "ה׳ א׳ קסטרופ, על תולדות ההיפוך ועל המכתבים של תומסון" },
      publisher: "arXiv",
    },
    {
      url: "https://en.wikipedia.org/wiki/Schottky_effect",
      label: { en: "The Schottky effect", he: "אפקט שוטקי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Electron-on-helium_qubit",
      label: { en: "Electrons on liquid helium", he: "אלקטרונים על הליום נוזלי" },
      publisher: "Wikipedia",
    },
  ],
};
