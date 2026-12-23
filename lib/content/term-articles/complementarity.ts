import type { TermArticle } from "./types";

export const complementarity: TermArticle = {
  seo: {
    title: { en: "Complementarity Principle: What Bohr Meant, with Examples", he: "קומפלמנטריות (עקרון ההשלמה): למה התכוון בור, עם דוגמאות" },
    description: {
      en: "Complementarity is Niels Bohr's idea that some descriptions of a quantum object exclude each other, yet all are needed. What he said, and how it is tested.",
      he: "קומפלמנטריות היא הרעיון של נילס בור שיש תיאורים של עצם קוונטי שמוציאים זה את זה, ובכל זאת כולם נחוצים. מה הוא אמר, ואיך בודקים זאת.",
    },
  },
  definition: [
    {
      en: "Complementarity is the principle that a quantum object can have properties, or allow descriptions, that cannot be displayed together in one experiment, although both are needed for a full account of it. The wave and particle descriptions of light and matter are the best-known pair.",
      he: "קומפלמנטריות (עקרון ההשלמה) היא העיקרון שלעצם קוונטי יכולות להיות תכונות, או תיאורים, שאי אפשר להציג יחד בניסוי אחד, אף ששניהם נחוצים כדי לתאר אותו במלואו. תיאור הגל ותיאור החלקיק של האור והחומר הם הזוג הידוע ביותר.",
    },
    {
      en: "[[person:niels-bohr|Niels Bohr]] introduced the idea in a lecture at Como, in Italy, on 16 September 1927. An arrangement that shows interference fringes leaves no way to tell which path each particle took, and an arrangement that tells the path shows no fringes. The two results do not contradict each other, because they never come from the same arrangement.",
      he: "[[person:niels-bohr|נילס בור]] הציג את הרעיון בהרצאה בקומו שבאיטליה, ב־16 בספטמבר 1927. מערך שמראה פסי התאבכות אינו משאיר דרך לומר באיזה מסלול עבר כל חלקיק, ומערך שמגלה את המסלול אינו מראה פסים. שתי התוצאות אינן סותרות זו את זו, כי הן לעולם אינן באות מאותו מערך.",
    },
    {
      en: "Today the trade between path and fringes can be written as a formula, and it is gentler than a plain either–or. A [[term:which-path-information|partial record of the path]] leaves weaker fringes. The figure follows the whole range between the two extremes.",
      he: "היום אפשר לכתוב את העסקה בין המסלול לפסים כנוסחה, והיא מתונה יותר מ״או זה או זה״ פשוט. [[term:which-path-information|רישום חלקי של המסלול]] משאיר פסים חלשים יותר. האיור עובר על כל הטווח שבין שני הקצוות.",
    },
    {
      scene: "WhichPathScene",
      caption: {
        en: "Path knowledge and fringes trade off along a quarter circle. At one end the path is unknown and the fringes are complete, at the other the path is certain and the fringes are gone. The two extremes are Bohr's complementary cases. Everything between them is allowed too.",
        he: "ידיעת המסלול והפסים באים זה על חשבון זה, לאורך רבע מעגל. בקצה אחד המסלול אינו ידוע והפסים מלאים, ובקצה האחר המסלול ודאי והפסים נעלמו. שני הקצוות הם המקרים המשלימים של בור. גם כל מה שביניהם מותר.",
      },
    },
  ],
  sections: [
    {
      title: { en: "What Bohr said", he: "מה אמר בור" },
      blocks: [
        {
          en: "The best-known version is the paper in *Nature* of 14 April 1928, “The Quantum Postulate and the Recent Development of Atomic Theory”. Its pair is not simply wave and particle. Quantum theory, Bohr wrote, forces us to regard “the space-time co-ordination and the claim of causality” as “complementary but exclusive features of the description”.",
          he: "הגרסה הידועה ביותר היא המאמר ב־*Nature* מ־14 באפריל 1928, ״הנחת הקוונטים וההתפתחות האחרונה של התורה האטומית״. הזוג שבו אינו פשוט גל וחלקיק. תורת הקוונטים, כתב בור, מאלצת אותנו לראות ב״תיאום במרחב ובזמן ובדרישת הסיבתיות״ ״תכונות משלימות אך מוציאות זו את זו של התיאור״.",
        },
        {
          en: "In plainer words, one description says where a thing is and when. The other follows it by the strict conservation of energy and momentum, which is what Bohr meant by causality here. In classical physics the two go together: a planet has a place at each moment and a momentum that obeys exact laws. For an electron, Bohr argued, an arrangement that fixes one of them gives up the other.",
          he: "במילים פשוטות יותר, תיאור אחד אומר היכן הדבר נמצא ומתי. האחר עוקב אחריו בעזרת השימור המדויק של אנרגיה ותנע, ולזה התכוון בור כאן במילה סיבתיות. בפיזיקה הקלאסית השניים הולכים יחד: לכוכב לכת יש מקום בכל רגע, ותנע שמציית לחוקים מדויקים. באלקטרון, טען בור, מערך שקובע אחד מהם מוותר על האחר.",
        },
        {
          en: "He then applied this to light and to matter. Interference needs waves, while the photoelectric and Compton effects need particles with sharp energy and momentum. Electrons reflected from crystals, a discovery of that same year, had just shown that matter is no different. We are “not dealing with contradictory but with complementary pictures of the phenomena”, he wrote, and only together do they replace the classical description.",
          he: "אחר כך החיל זאת על האור ועל החומר. התאבכות דורשת גלים, ואילו האפקט הפוטואלקטרי ואפקט קומפטון דורשים חלקיקים בעלי אנרגיה ותנע מוגדרים. אלקטרונים שהוחזרו מגבישים, תגלית של אותה שנה עצמה, זה עתה הראו שהחומר אינו שונה. איננו ״עוסקים בתמונות סותרות של התופעות אלא בתמונות משלימות״, כתב, ורק יחד הן מחליפות את התיאור הקלאסי.",
        },
        {
          en: "The paper says that its content is essentially that of the lecture. A study of the shorthand report made at Como finds that the talk itself was very short, and that Bohr worked the idea out over the following months, during and after the Solvay conference in Brussels that October. He never gave a sharp definition of the word.",
          he: "המאמר אומר שתוכנו הוא בעיקרו תוכן ההרצאה. מחקר של הרישום בקצרנות שנעשה בקומו מוצא שההרצאה עצמה הייתה קצרה מאוד, ושבור פיתח את הרעיון בחודשים שאחריה, בזמן ועידת סולביי בבריסל באוקטובר של אותה שנה ולאחריה. הוא מעולם לא נתן למילה הגדרה חדה.",
        },
      ],
    },
    {
      title: { en: "Bohr's own example: a packet of waves", he: "הדוגמה של בור עצמו: חבילת גלים" },
      blocks: [
        {
          en: "Bohr showed the conflict with a simple fact about waves. A wave with one exact wavelength has, by $p = h/\\lambda$, an exact momentum. But such a wave runs on for ever and is nowhere in particular. To get a wave that is limited to one region, waves of many wavelengths have to be added together, and then the momentum is no longer exact.",
          he: "בור הראה את ההתנגשות בעזרת עובדה פשוטה על גלים. לגל בעל אורך גל אחד מדויק יש, לפי $p = h/\\lambda$, תנע מדויק. אבל גל כזה נמשך לנצח ואינו נמצא בשום מקום מסוים. כדי לקבל גל שמוגבל לאזור אחד צריך לחבר גלים באורכי גל רבים, ואז התנע כבר אינו מדויק.",
        },
        {
          scene: "PacketBuilderScene",
          caption: {
            en: "To have a place, a wave must give up its single wavelength. Start with one wave: a sharp wavelength and no position. Add waves and a packet forms. Widen the spread in wavenumber and the packet narrows; the product of the two widths never falls below one half.",
            he: "כדי שיהיה לו מקום, גל חייב לוותר על אורך הגל היחיד שלו. התחילו מגל אחד: אורך גל מוגדר ואין מקום. הוסיפו גלים ותיווצר חבילה. הרחיבו את הפיזור של מספרי הגל והחבילה תיעשה צרה; מכפלת שני הרוחבים לעולם אינה יורדת מתחת לחצי.",
          },
        },
        {
          en: "A sharp place and a sharp momentum are thus built from opposite ingredients. The relation between the two widths holds for waves of every kind. Joined to $p = h/\\lambda$ it becomes the uncertainty relation that Heisenberg had published earlier in 1927, which Bohr regarded as a simple expression of complementarity.",
          he: "מקום מוגדר ותנע מוגדר בנויים אפוא ממרכיבים מנוגדים. הקשר בין שני הרוחבים נכון לגלים מכל סוג. כשמצרפים אותו ל־$p = h/\\lambda$ הוא הופך ליחס אי־הוודאות שהייזנברג פרסם מוקדם יותר ב־1927, ובור ראה בו ביטוי פשוט של הקומפלמנטריות.",
        },
      ],
    },
    {
      title: { en: "The modern meaning", he: "המשמעות המודרנית" },
      blocks: [
        {
          en: "In today's theory complementarity is a statement about pairs of measurable quantities. Two quantities are complementary if exact knowledge of one makes every result for the other equally likely. Position and momentum are such a pair. So are two directions of polarization at 45° to each other: a photon that is certain to pass one filter has an even chance at the other.",
          he: "בתאוריה של היום קומפלמנטריות היא טענה על זוגות של גדלים מדידים. שני גדלים הם משלימים אם ידיעה מדויקת של האחד הופכת כל תוצאה של האחר לסבירה באותה מידה. מקום ותנע הם זוג כזה. גם שני כיווני קיטוב בזווית של ⁦45°⁩ זה לזה: פוטון שיעבור בוודאות במסנן אחד יעבור באחר בסיכוי של חצי.",
        },
        {
          en: "For two paths, the statement has been made exact. The certainty $D$ with which the path can be known and the [[term:fringe-visibility|visibility]] $V$ of the fringes obey $D^2 + V^2 \\le 1$. Wootters and Zurek gave a first quantitative version in 1979, and the present form was completed in 1996. Its proof does not use the uncertainty relation.",
          he: "לשני מסלולים הטענה נעשתה מדויקת. מידת הוודאות $D$ שבה אפשר לדעת את המסלול וה[[term:fringe-visibility|נראות]] $V$ של הפסים מקיימות $D^2 + V^2 \\le 1$. ווטרס וז׳ורק נתנו גרסה כמותית ראשונה ב־1979, והצורה הנוכחית הושלמה ב־1996. ההוכחה שלה אינה משתמשת ביחס אי־הוודאות.",
        },
        {
          en: "This bears on an old debate. Einstein's proposals for catching both the path and the fringes were answered with the uncertainty relation: whatever finds the path must give the particle a push. Experiments with atoms in 1998 removed the fringes with a push far too small to matter. What excludes the fringes is the record of the path itself.",
          he: "זה נוגע לוויכוח ישן. על ההצעות של איינשטיין לתפוס גם את המסלול וגם את הפסים השיבו ביחס אי־הוודאות: מה שמגלה את המסלול חייב לדחוף את החלקיק. ניסויים באטומים ב־1998 סילקו את הפסים בדחיפה קטנה בהרבה מכדי להשפיע. מה ששולל את הפסים הוא רישום המסלול עצמו.",
        },
      ],
    },
    {
      title: { en: "What complementarity does not say", he: "מה הקומפלמנטריות אינה אומרת" },
      blocks: [
        {
          en: "**It does not say that a mind changes the result.** What matters is the arrangement: which instruments are there and what they record. Bohr spoke of the interaction between the object and the measuring apparatus, not of anyone's awareness.",
          he: "**היא אינה אומרת שתודעה משנה את התוצאה.** מה שקובע הוא המערך: אילו מכשירים נמצאים שם ומה הם רושמים. בור דיבר על האינטראקציה בין העצם למכשיר המדידה, לא על המודעות של מישהו.",
        },
        {
          en: "**It does not say that something is a wave on some days and a particle on others.** One theory covers all the arrangements, with one rule for the chances. The pictures are ways of putting results into everyday words.",
          he: "**היא אינה אומרת שדבר הוא גל בימים מסוימים וחלקיק באחרים.** תאוריה אחת מכסה את כל המערכים, עם כלל אחד להסתברויות. התמונות הן דרכים לתאר תוצאות במילים של יום־יום.",
        },
        {
          en: "**It does not say that the choice must be made early.** [[person:john-archibald-wheeler|John Wheeler]] asked in 1978 what would happen if the arrangement were chosen after a photon had already entered it. In an experiment of 2006 in France a random-number generator made the choice for one photon at a time. With the paths brought together there were fringes, with a visibility of 94 %. With the paths kept apart the way could be told with less than 1 % error. Each result is just what the final arrangement calls for.",
          he: "**היא אינה אומרת שצריך לבחור מוקדם.** [[person:john-archibald-wheeler|ג׳ון וילר]] שאל ב־1978 מה יקרה אם יבחרו את המערך אחרי שפוטון כבר נכנס אליו. בניסוי מ־2006 בצרפת בחר מחולל מספרים אקראיים לכל פוטון בנפרד. כשהמסלולים אוחדו היו פסים, בנראות של ⁦94 %⁩. כשהמסלולים נשארו נפרדים אפשר היה לומר מהי הדרך בשגיאה של פחות מ־⁦1 %⁩. כל תוצאה היא בדיוק מה שהמערך הסופי דורש.",
        },
        {
          en: "**It is not the whole of the Copenhagen interpretation.** That label was attached much later to a mixture of ideas from Bohr, Heisenberg and Born. How to read Bohr is still debated, and physicists who disagree with him use the same formulas.",
          he: "**היא אינה כל פרשנות קופנהגן.** התווית הזאת הודבקה הרבה יותר מאוחר לתערובת של רעיונות של בור, הייזנברג ובורן. על הדרך לקרוא את בור מתווכחים עד היום, ופיזיקאים שאינם מסכימים איתו משתמשים באותן נוסחאות.",
        },
        {
          en: "The [[/quantum/the-double-slit-one-at-a-time|topic on the double slit]] goes through the experiments, and a [[term:quantum-eraser|quantum eraser]] shows how the two kinds of information can be read from the same set of particles, though never from the same one.",
          he: "[[/quantum/the-double-slit-one-at-a-time|פרק הסדק הכפול]] עובר על הניסויים, ו[[term:quantum-eraser|מחק קוונטי]] מראה איך אפשר לקרוא את שני סוגי המידע מאותה קבוצה של חלקיקים, אבל לעולם לא מאותו חלקיק.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "D^2 + V^2 \\le 1",
      text: {
        en: "Complementarity of path and fringes. D says how well the path can be known, V how strong the fringes are; both run from 0 to 1.",
        he: "הקומפלמנטריות של המסלול והפסים. ⁦D⁩ אומרת עד כמה אפשר לדעת את המסלול, ⁦V⁩ כמה הפסים חזקים; שתיהן נעות מ־0 עד 1.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "\\Delta x\\,\\Delta k \\ge \\tfrac{1}{2}",
      text: {
        en: "A fact about all waves: the narrower a packet is in space, the wider its range of wavenumbers k = 2π/λ.",
        he: "עובדה על כל הגלים: ככל שחבילה צרה יותר במרחב, הטווח של מספרי הגל שלה ⁦k = 2π/λ⁩ רחב יותר.",
      },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
    {
      tex: "E = h\\nu, \\qquad p = \\frac{h}{\\lambda}",
      text: {
        en: "The relations on which Bohr built his argument. The energy and momentum of a particle stand on one side, the frequency and wavelength of an endless wave on the other.",
        he: "הקשרים שעליהם בנה בור את הטיעון שלו. האנרגיה והתנע של חלקיק עומדים בצד אחד, התדירות ואורך הגל של גל אינסופי בצד האחר.",
      },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
  ],
  table: {
    title: { en: "Complementary pairs", he: "זוגות משלימים" },
    intro: {
      en: "In each row, a sharp answer to one question leaves the other without one.",
      he: "בכל שורה, תשובה חדה לשאלה אחת משאירה את האחרת בלי תשובה.",
    },
    header: [
      { en: "One side", he: "צד אחד" },
      { en: "The other side", he: "הצד האחר" },
      { en: "Where the conflict shows", he: "היכן מתגלה ההתנגשות" },
    ],
    rows: [
      [
        { en: "Which path was taken", he: "באיזה מסלול עבר החלקיק" },
        { en: "Interference fringes", he: "פסי התאבכות" },
        { en: "Double slit and other two-path experiments: D² + V² ≤ 1", he: "סדק כפול וניסויים אחרים בשני מסלולים: ⁦D² + V² ≤ 1⁩" },
      ],
      [
        { en: "Position", he: "מקום" },
        { en: "Momentum, or wavelength", he: "תנע, או אורך גל" },
        { en: "A narrow packet needs a wide range of wavelengths", he: "חבילה צרה דורשת טווח רחב של אורכי גל" },
      ],
      [
        { en: "The moment something happens", he: "הרגע שבו משהו קורה" },
        { en: "Its exact energy, or frequency", he: "האנרגיה המדויקת שלו, או התדירות" },
        { en: "A short pulse of light covers a band of frequencies", he: "פולס אור קצר מכסה תחום של תדירויות" },
      ],
      [
        { en: "Polarization along 0° or 90°", he: "קיטוב לאורך ⁦0°⁩ או ⁦90°⁩" },
        { en: "Polarization along 45° or 135°", he: "קיטוב לאורך ⁦45°⁩ או ⁦135°⁩" },
        { en: "A photon sure to pass a filter at 0° has a chance of 50 % at 45°", he: "לפוטון שיעבור בוודאות במסנן ב־⁦0°⁩ יש הסתברות של ⁦50 %⁩ ב־⁦45°⁩" },
      ],
      [
        { en: "Bohr, 1928: place and time", he: "בור, 1928: מקום וזמן" },
        { en: "Bohr, 1928: exact conservation of energy and momentum", he: "בור, 1928: שימור מדויק של אנרגיה ותנע" },
        { en: "Following an electron inside an atom", he: "מעקב אחרי אלקטרון בתוך אטום" },
      ],
    ],
  },
  timeline: [
    {
      year: "1927",
      title: { en: "Como", he: "קומו" },
      text: {
        en: "[[person:niels-bohr|Bohr]] speaks at the Volta celebration on 16 September. In October he develops the idea at the Solvay conference in Brussels, where [[person:albert-einstein|Einstein]] objects.",
        he: "[[person:niels-bohr|בור]] מרצה בחגיגות וולטה ב־16 בספטמבר. באוקטובר הוא מפתח את הרעיון בוועידת סולביי בבריסל, ו[[person:albert-einstein|איינשטיין]] מתנגד.",
      },
    },
    {
      year: "1928",
      title: { en: "In print", he: "בדפוס" },
      text: {
        en: "The paper appears in *Nature* on 14 April, with the phrase “complementary but exclusive features”.",
        he: "המאמר מופיע ב־*Nature* ב־14 באפריל, עם הצירוף ״תכונות משלימות אך מוציאות זו את זו״.",
      },
    },
    {
      year: "1949",
      title: { en: "Bohr looks back", he: "בור מביט לאחור" },
      text: {
        en: "In an account of his discussions with Einstein, Bohr writes that evidence from different arrangements “cannot be comprehended within a single picture, but must be regarded as complementary”.",
        he: "בסקירה של הדיונים שלו עם איינשטיין כותב בור שראיות ממערכים שונים ״אינן ניתנות להבנה בתוך תמונה אחת, אלא יש לראות בהן משלימות״.",
      },
    },
    {
      year: "1978",
      title: { en: "The delayed choice", he: "הבחירה המושהית" },
      text: {
        en: "[[person:john-archibald-wheeler|Wheeler]] proposes to choose between path and fringes at the last moment.",
        he: "[[person:john-archibald-wheeler|וילר]] מציע לבחור בין המסלול לפסים ברגע האחרון.",
      },
    },
    {
      year: "1979–1996",
      title: { en: "From principle to formula", he: "מעיקרון לנוסחה" },
      text: {
        en: "Work by Wootters and Zurek, Greenberger and Yasin, Jaeger, Shimony and Vaidman, and Englert turns the case of path and fringes into D² + V² ≤ 1.",
        he: "העבודה של ווטרס וז׳ורק, של גרינברגר ויאסין, של ייגר, שמעוני וויידמן ושל אנגלרט הופכת את המקרה של מסלול ופסים ל־⁦D² + V² ≤ 1⁩.",
      },
    },
    {
      year: "2006",
      title: { en: "Wheeler's experiment with single photons", he: "הניסוי של וילר בפוטונים בודדים" },
      text: {
        en: "A French team lets a random-number generator choose the arrangement for each photon after it has entered the interferometer.",
        he: "צוות צרפתי נותן למחולל מספרים אקראיים לבחור את המערך לכל פוטון אחרי שנכנס לאינטרפרומטר.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is complementarity in simple terms?", he: "מהי קומפלמנטריות במילים פשוטות?" },
      answer: {
        en: "Some facts about a quantum object cannot be brought out by the same experiment. You can arrange things to see where a particle went or to see interference, but the better you do one, the less you get of the other. You need both kinds of experiment to know all there is to know.",
        he: "יש עובדות על עצם קוונטי שאותו ניסוי אינו יכול לגלות יחד. אפשר לסדר את הדברים כך שיראו לאן הלך חלקיק, או כך שיראו התאבכות, אבל ככל שתצליחו יותר באחד, תקבלו פחות מהאחר. כדי לדעת את כל מה שאפשר לדעת צריך את שני סוגי הניסויים.",
      },
    },
    {
      question: { en: "Is complementarity the same as wave–particle duality?", he: "האם קומפלמנטריות היא אותו דבר כמו דואליות גל–חלקיק?" },
      answer: {
        en: "No, it is wider. Duality is the observation that light and matter show both wave and particle behaviour. Complementarity says how the two fit together, and it also covers other pairs, such as position and momentum.",
        he: "לא, היא רחבה יותר. הדואליות היא התצפית שהאור והחומר מראים גם התנהגות של גל וגם של חלקיק. הקומפלמנטריות אומרת איך השתיים משתלבות, והיא חלה גם על זוגות אחרים, כמו מקום ותנע.",
      },
    },
    {
      question: { en: "Is complementarity the same as the uncertainty principle?", he: "האם קומפלמנטריות היא אותו דבר כמו עקרון אי־הוודאות?" },
      answer: {
        en: "They are related but not the same. The uncertainty relation is an exact inequality for pairs such as position and momentum. Bohr saw it as one expression of complementarity. The limit on path and fringes can be proved without it.",
        he: "הן קשורות, אבל אינן זהות. יחס אי־הוודאות הוא אי־שוויון מדויק לזוגות כמו מקום ותנע. בור ראה בו ביטוי אחד של הקומפלמנטריות. את הגבול על מסלול ופסים אפשר להוכיח בלעדיו.",
      },
    },
    {
      question: { en: "Can an experiment show wave and particle behaviour at once?", he: "האם ניסוי יכול להראות התנהגות של גל ושל חלקיק בבת אחת?" },
      answer: {
        en: "In part. With a poor record of the path, fringes remain, only weaker. What cannot be had is a certain path and full fringes for the same particles.",
        he: "בחלקה. כשרישום המסלול גרוע נשארים פסים, רק חלשים יותר. מה שאי אפשר לקבל הוא מסלול ודאי ופסים מלאים לאותם חלקיקים.",
      },
    },
    {
      question: { en: "Has complementarity ever been violated?", he: "האם הקומפלמנטריות הופרה אי פעם?" },
      answer: {
        en: "Not in any experiment cited here. Where path knowledge and fringes were measured together, as in the Vienna eraser published in 2013, the results kept to the limit D² + V² ≤ 1.",
        he: "לא באף ניסוי שמוזכר כאן. במקומות שבהם נמדדו ידיעת המסלול והפסים יחד, כמו במחק מווינה שפורסם ב־2013, התוצאות נשארו בגבול ⁦D² + V² ≤ 1⁩.",
      },
    },
  ],
  related: [
    "wave-particle-duality",
    "which-path-information",
    "fringe-visibility",
    "quantum-eraser",
    "wave-packet",
    "correspondence-principle",
    "probability-amplitude",
    "photon",
  ],
  links: [
    {
      url: "https://gutenberg.org/cache/epub/72800/pg72800-images.html",
      label: { en: "Niels Bohr, The Quantum Postulate and the Recent Development of Atomic Theory (1928), full text", he: "נילס בור, הנחת הקוונטים וההתפתחות האחרונה של התורה האטומית (1928), הטקסט המלא" },
      publisher: "Nature, via Project Gutenberg",
    },
    {
      url: "https://arxiv.org/abs/1212.6481",
      label: { en: "A. De Gregorio, Bohr's way to defining complementarity, on what was said at Como", he: "א׳ דה גרגוריו, דרכו של בור אל הגדרת הקומפלמנטריות, על מה שנאמר בקומו" },
      publisher: "arXiv",
    },
    {
      url: "https://plato.stanford.edu/entries/qm-copenhagen/",
      label: { en: "Copenhagen Interpretation of Quantum Mechanics", he: "פרשנות קופנהגן של מכניקת הקוונטים" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.2154",
      label: { en: "B.-G. Englert, Fringe Visibility and Which-Way Information (1996), abstract", he: "ב׳־ג׳ אנגלרט, נראות הפסים ומידע על הדרך (1996), תקציר" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://journals.aps.org/prd/abstract/10.1103/PhysRevD.19.473",
      label: { en: "Wootters and Zurek, a quantitative statement of Bohr's principle (1979), abstract", he: "ווטרס וז׳ורק, ניסוח כמותי של העיקרון של בור (1979), תקציר" },
      publisher: "Physical Review D",
    },
    {
      url: "https://ideas.repec.org/a/nat/nature/v395y1998i6697d10.1038_25653.html",
      label: { en: "Dürr, Nonn and Rempe, the which-way experiment with atoms (1998), abstract", he: "דיר, נון ורמפה, ניסוי ״איזו דרך״ באטומים (1998), תקציר" },
      publisher: "Nature, via IDEAS",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/0610241",
      label: { en: "Wheeler's delayed-choice experiment with single photons (2006)", he: "ניסוי הבחירה המושהית של וילר בפוטונים בודדים (2006)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1206.6578",
      label: { en: "Ma and colleagues, a test of the limit with separated photons (2013)", he: "מא ועמיתיו, בדיקה של הגבול בפוטונים מרוחקים (2013)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1407.2930",
      label: { en: "Ma, Kofler and Zeilinger, Delayed-choice gedanken experiments and their realizations", he: "מא, קופלר וציילינגר, ניסויי מחשבה בבחירה מושהית ומימושיהם" },
      publisher: "arXiv",
    },
  ],
};
