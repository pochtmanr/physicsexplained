import type { TermArticle } from "./types";

export const whichPathInformation: TermArticle = {
  seo: {
    title: { en: "Which-Path Information: Why Knowing the Slit Ends Fringes", he: "מידע על המסלול: מדוע הידיעה באיזה סדק עבר החלקיק מוחקת פסים" },
    description: {
      en: "Which-path information is any trace that could tell which way a particle went. See why a full trace ends interference and how a partial one weakens it.",
      he: "מידע על המסלול הוא כל עקבה שיכולה לגלות באיזו דרך עבר חלקיק. ראו מדוע עקבה מלאה מסיימת את ההתאבכות, ואיך עקבה חלקית מחלישה אותה.",
    },
  },
  definition: [
    {
      en: "Which-path information is any trace, anywhere, that could tell which of two or more ways a particle took. If such a trace exists, the interference between those ways is weakened. If the trace is good enough to name the way with certainty, the interference is gone.",
      he: "מידע על המסלול הוא כל עקבה, בכל מקום שהוא, שיכולה לגלות באיזו משתי דרכים או יותר עבר חלקיק. אם קיימת עקבה כזאת, ההתאבכות בין הדרכים נחלשת. אם העקבה טובה מספיק כדי לנקוב בדרך בוודאות, ההתאבכות נעלמת.",
    },
    {
      en: "The trace can be a flash of light at a slit, a photon that flew off, a changed state inside an atom, or a partner particle far away. Nobody has to read it. What counts is that the two ways have left the rest of the world in different states. German-speaking physicists call it *welcher-Weg* information, and the term is used in English papers too.",
      he: "העקבה יכולה להיות הבזק אור ליד סדק, פוטון שעף משם, מצב שהשתנה בתוך אטום, או חלקיק בן זוג הרחק משם. איש אינו חייב לקרוא אותה. מה שקובע הוא ששתי הדרכים השאירו את שאר העולם במצבים שונים. פיזיקאים דוברי גרמנית קוראים לזה מידע *welcher-Weg* (״איזו דרך״), והמונח מופיע גם במאמרים באנגלית.",
    },
    {
      en: "The [[term:double-slit-diffraction|double-slit experiment]] is the usual example. With nothing to tell the slits apart, the particles build fringes, one dot at a time. With a record of the slit, the same number of particles makes a smooth spread. The figure lets you run it both ways.",
      he: "הדוגמה הרגילה היא [[term:double-slit-diffraction|ניסוי הסדק הכפול]]. כשאין שום דבר שמבדיל בין הסדקים, החלקיקים בונים פסים, נקודה אחר נקודה. כשיש רישום של הסדק, אותו מספר של חלקיקים יוצר כתם חלק. באיור אפשר להריץ את הניסוי בשתי הדרכים.",
    },
    {
      scene: "DoubleSlitBuildupScene",
      caption: {
        en: "The same photons, with and without a record of the slit. Let the fringes form, then press “Record the path”. As many photons land as before, but the dark gaps fill up. The record in this figure is either complete or absent.",
        he: "אותם פוטונים, עם רישום של הסדק ובלעדיו. תנו לפסים להיווצר, ואז לחצו על ״רשמו את הדרך״. נוחתים פוטונים רבים כמו קודם, אבל הרווחים הכהים מתמלאים. הרישום באיור הזה הוא או מלא או לא קיים.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why a record removes the fringes", he: "מדוע רישום מסלק את הפסים" },
      blocks: [
        {
          en: "Quantum theory gives each way a [[term:probability-amplitude|probability amplitude]]. When two ways end in exactly the same final state, their amplitudes are added before squaring, and the cross term makes fringes. A record changes the final state. *Particle here, record says slit 1* and *particle here, record says slit 2* are two different outcomes, and the amplitudes of different outcomes are never added. Each is squared alone and the chances are summed. The cross term has gone.",
          he: "תורת הקוונטים נותנת לכל דרך [[term:probability-amplitude|משרעת הסתברות]]. כששתי דרכים מסתיימות בדיוק באותו מצב סופי, מחברים את המשרעות לפני שמעלים בריבוע, והאיבר המעורב יוצר פסים. רישום משנה את המצב הסופי. *החלקיק כאן, הרישום אומר סדק 1* ו*החלקיק כאן, הרישום אומר סדק 2* הן שתי תוצאות שונות, ומשרעות של תוצאות שונות לעולם אינן מתחברות. מעלים כל אחת בריבוע לבדה ומסכמים את ההסתברויות. האיבר המעורב נעלם.",
        },
        {
          en: "In other words, the particle and the record have become linked: neither has a state of its own any more. This link is called *entanglement*, and it is all that is needed.",
          he: "במילים אחרות, החלקיק והרישום נקשרו זה לזה: לאף אחד מהם אין עוד מצב משלו. הקשר הזה נקרא *שזירה*, ולא דרוש שום דבר מלבדו.",
        },
        { heading: { en: "It is not a kick", he: "זו אינה דחיפה" } },
        {
          en: "An older explanation says that finding the path must knock the particle about. [[person:albert-einstein|Einstein]] imagined measuring the recoil of a slit, and [[person:niels-bohr|Bohr]] answered that a slit free enough to show the recoil is too uncertain in position to give sharp fringes. [[person:richard-feynman|Richard Feynman]]'s lectures presented it as a general rule that no apparatus can find the path without disturbing the electrons enough to spoil the pattern. For those arrangements the argument works.",
          he: "הסבר ישן יותר אומר שמי שמגלה את המסלול חייב לטלטל את החלקיק. [[person:albert-einstein|איינשטיין]] דמיין מדידה של הרתיעה של סדק, ו[[person:niels-bohr|בור]] השיב שסדק חופשי מספיק כדי להראות את הרתיעה הוא סדק שמקומו לא ודאי מכדי לתת פסים חדים. ההרצאות של [[person:richard-feynman|ריצ׳רד פיינמן]] הציגו זאת ככלל: שום מכשיר אינו יכול לגלות את המסלול בלי להפריע לאלקטרונים במידה שמקלקלת את התבנית. במערכים האלה הטיעון עובד.",
        },
        {
          en: "It is not the general reason. In 1998 S. Dürr, T. Nonn and G. Rempe in Konstanz sent atoms along two paths and stored the path in the internal state of each atom, using microwaves. The push this gave was much too small to blur the fringes, and the fringes vanished all the same. The authors put it down to the correlation between record and motion.",
          he: "זו אינה הסיבה הכללית. ב־1998 שלחו ש׳ דיר, ת׳ נון וג׳ רמפה בקונסטנץ אטומים בשני מסלולים, ורשמו את המסלול במצב הפנימי של כל אטום בעזרת גלי מיקרו. הדחיפה שנגרמה מכך הייתה קטנה בהרבה מכדי לטשטש את הפסים, והפסים נעלמו בכל זאת. החוקרים ייחסו זאת למתאם בין הרישום לתנועה.",
        },
        { heading: { en: "It is not the observer", he: "זה אינו הצופה" } },
        {
          en: "Neither a mind nor a reading is involved. If the record sits unread in a drawer, or flies off into space, the fringes are just as absent. A detector that is switched on but could not tell the slits apart does no harm. The question to ask is always the same: could the state of the world, in principle, say which way it was?",
          he: "אין כאן תפקיד לתודעה, וגם לא לקריאה. אם הרישום מונח במגירה בלי שנקרא, או עף אל החלל, הפסים חסרים באותה מידה. גלאי דלוק שאינו מסוגל להבחין בין הסדקים אינו מזיק. השאלה הנכונה היא תמיד אותה שאלה: האם מצב העולם יכול, עקרונית, לומר באיזו דרך זה קרה?",
        },
      ],
    },
    {
      title: { en: "Knowing a little", he: "לדעת קצת" },
      blocks: [
        {
          en: "Path information comes in degrees. Suppose that the record lets you guess the way correctly 80 times in 100, where tossing a coin would give 50. Its quality is described by the *distinguishability* $D$, which runs from 0 for a coin toss to 1 for certainty; here it is 0.6. The strength of the fringes is their [[term:fringe-visibility|visibility]] $V$, also from 0 to 1. The two are tied by $D^2 + V^2 \\le 1$, a limit that Berthold-Georg Englert proved in this form in 1996.",
          he: "למידע על המסלול יש דרגות. נניח שהרישום מאפשר לכם לנחש נכון את הדרך 80 פעמים מתוך 100, בעוד שהטלת מטבע הייתה נותנת 50. את איכותו מתארת *יכולת ההבחנה* $D$, שנעה מ־0 להטלת מטבע עד 1 לוודאות; כאן היא ⁦0.6⁩. את עוצמת הפסים מתארת ה[[term:fringe-visibility|נראות]] שלהם $V$, גם היא מ־0 עד 1. השתיים קשורות ב־$D^2 + V^2 \\le 1$, גבול שברתולד־גאורג אנגלרט הוכיח בצורה הזאת ב־1996.",
        },
        {
          scene: "WhichPathScene",
          caption: {
            en: "A better record of the path leaves weaker fringes. Move the slider and follow the point along the quarter circle, the best that can be had. At D = 0.60 the path is guessed right 80 % of the time, and V can still be 0.80.",
            he: "רישום טוב יותר של המסלול משאיר פסים חלשים יותר. הזיזו את המחוון ועקבו אחרי הנקודה לאורך רבע המעגל, הטוב ביותר שאפשר להשיג. ב־⁦D = 0.60⁩ מנחשים נכון את המסלול ב־⁦80 %⁩ מהמקרים, ו־⁦V⁩ עדיין יכולה להיות ⁦0.80⁩.",
          },
        },
        {
          en: "The trade is generous at first. William Wootters and Wojciech Zurek found as early as 1979 that the pattern stays surprisingly sharp even when the paths are known fairly well. The table below puts numbers to it: guess right 95 times in 100, and the dark fringes still have less than half the brightness of the bright ones.",
          he: "בהתחלה העסקה נדיבה. ויליאם ווטרס ווויצ׳ך ז׳ורק מצאו כבר ב־1979 שהתבנית נשארת חדה באופן מפתיע גם כשהמסלולים ידועים די טוב. הטבלה שלמטה נותנת לזה מספרים: גם אם תנחשו נכון 95 פעמים מתוך 100, לפסים הכהים עדיין יש פחות מחצי הבהירות של הבהירים.",
        },
      ],
    },
    {
      title: { en: "Records that nature makes", he: "רישומים שהטבע יוצר" },
      blocks: [
        {
          en: "Laboratory markers are built on purpose. Most records are not. In 2003 and 2004 the Vienna group of Anton Zeilinger and Markus Arndt watched ordinary processes do the job with [[term:matter-wave-interferometry|interfering molecules]] of 70 carbon atoms.",
          he: "סמנים במעבדה בונים בכוונה. רוב הרישומים אינם כאלה. ב־2003 וב־2004 ראתה הקבוצה של אנטון ציילינגר ומרקוס ארנדט בווינה איך תהליכים רגילים עושים את העבודה, ב[[term:matter-wave-interferometry|מולקולות מתאבכות]] של 70 אטומי פחמן.",
        },
        {
          en: "**Heat.** A hot molecule glows, and each photon that it gives off carries some news of where it was. With no heating the fringes had a visibility of 47 %. Heating the molecules with 3 watts of laser light cut that to 29 %, 6 watts to 7 %, and at 10.5 watts nothing was left. Near 3000 K a molecule is likely to send out several visible photons on its way, and between them they give the path away.",
          he: "**חום.** מולקולה חמה זוהרת, וכל פוטון שהיא פולטת נושא איתו ידיעה כלשהי על המקום שבו הייתה. בלי חימום הייתה נראות הפסים ⁦47 %⁩. חימום המולקולות ב־3 ואט של אור לייזר הוריד אותה ל־⁦29 %⁩, ‏6 ואט ל־⁦7 %⁩, וב־⁦10.5⁩ ואט לא נשאר דבר. קרוב ל־⁦3000 K⁩ מולקולה צפויה לפלוט בדרך כמה פוטונים נראים, ויחד הם מסגירים את המסלול.",
        },
        {
          en: "**Air.** Gas let into the vacuum chamber weakened the fringes too, more and more as the pressure rose, although it never passed a few billionths of the pressure of the air. Every collision leaves a record in the gas molecule that bounces off.",
          he: "**אוויר.** גם גז שהוכנס לתא הריק החליש את הפסים, יותר ויותר ככל שהלחץ עלה, אף שהלחץ לא עבר כמה מיליארדיות מלחץ האוויר. כל התנגשות משאירה רישום במולקולת הגז שניתזת.",
        },
        {
          en: "This leaking of path information into the surroundings is called *decoherence*. It is the main reason why large objects, which are hit by air and light all the time, show no fringes in daily life.",
          he: "הזליגה הזאת של מידע על המסלול אל הסביבה נקראת *דה־קוהרנטיות*. היא הסיבה העיקרית לכך שגופים גדולים, שאוויר ואור פוגעים בהם כל הזמן, אינם מראים פסים בחיי היום־יום.",
        },
      ],
    },
    {
      title: { en: "Can the information be erased?", he: "האם אפשר למחוק את המידע?" },
      blocks: [
        {
          en: "Only if the record is still a single quantum object that can be measured in more than one way. Then it can be asked a question that hides the path, and the particles sorted by its answers show fringes again, group by group. This is a [[term:quantum-eraser|quantum eraser]]. A record that has spread through air, light and the walls of the room cannot be gathered in, and nothing brings those fringes back.",
          he: "רק אם הרישום הוא עדיין עצם קוונטי יחיד, שאפשר למדוד ביותר מדרך אחת. אז אפשר לשאול אותו שאלה שמסתירה את המסלול, והחלקיקים, כשממיינים אותם לפי התשובות, שוב מראים פסים, קבוצה אחר קבוצה. זה [[term:quantum-eraser|מחק קוונטי]]. רישום שהתפזר באוויר, באור ובקירות החדר אי אפשר לאסוף בחזרה, ושום דבר לא ישיב את הפסים ההם.",
        },
        {
          en: "[[person:niels-bohr|Bohr]]'s name for the wider pattern, in which one kind of knowledge shuts out another, was [[term:complementarity|complementarity]]. The [[/quantum/the-double-slit-one-at-a-time|topic on the double slit with single electrons]] derives the rules used here, and the [[/play/matter-wave-lab|Matter Wave Lab]] lets you try them with electrons, atoms and molecules.",
          he: "[[person:niels-bohr|בור]] נתן שם לעיקרון הרחב יותר, שבו ידיעה מסוג אחד מוציאה מכלל אפשרות ידיעה מסוג אחר: [[term:complementarity|קומפלמנטריות]]. [[/quantum/the-double-slit-one-at-a-time|הפרק על הסדק הכפול באלקטרונים בודדים]] גוזר את הכללים שהשתמשנו בהם כאן, וב[[/play/matter-wave-lab|מעבדת גלי החומר]] אפשר לנסות אותם באלקטרונים, באטומים ובמולקולות.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "P = |\\psi_1 + \\psi_2|^2",
      text: {
        en: "No record: the amplitudes of the two ways are added and then squared. The cross term makes fringes.",
        he: "בלי רישום: מחברים את המשרעות של שתי הדרכים ואז מעלים בריבוע. האיבר המעורב יוצר פסים.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "P = |\\psi_1|^2 + |\\psi_2|^2",
      text: {
        en: "A full record: each amplitude is squared alone and the chances are added. There are no fringes.",
        he: "רישום מלא: מעלים כל משרעת בריבוע לבדה ומחברים את ההסתברויות. אין פסים.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    },
    {
      tex: "p_{\\text{right}} = \\tfrac{1}{2}(1 + D)",
      text: {
        en: "The best chance of naming the way from the record, when both ways are equally likely. D is the distinguishability.",
        he: "ההסתברות הטובה ביותר לנקוב בדרך הנכונה לפי הרישום, כששתי הדרכים סבירות באותה מידה. ⁦D⁩ היא יכולת ההבחנה.",
      },
    },
    {
      tex: "D^2 + V^2 \\le 1",
      text: {
        en: "The limit on having path knowledge and fringes together. V is the fringe visibility. Equality holds when nothing is lost to noise.",
        he: "הגבול על ידיעת המסלול ופסים יחד. ⁦V⁩ היא נראות הפסים. השוויון מתקיים כשדבר אינו אובד לרעש.",
      },
    },
  ],
  table: {
    title: { en: "How much path knowledge the fringes can stand", he: "כמה ידיעה על המסלול הפסים יכולים לשאת" },
    intro: {
      en: "Computed from D² + V² = 1, the best case. The last column compares the middle of a dark fringe with the bright fringe beside it.",
      he: "מחושב מ־⁦D² + V² = 1⁩, המקרה הטוב ביותר. העמודה האחרונה משווה את אמצע הפס הכהה לפס הבהיר שלידו.",
    },
    header: [
      { en: "Path guessed right", he: "ניחוש נכון של המסלול" },
      { en: "Distinguishability D", he: "יכולת ההבחנה ⁦D⁩" },
      { en: "Visibility V, at best", he: "הנראות ⁦V⁩, לכל היותר" },
      { en: "Dark fringe, share of bright", he: "הפס הכהה, כחלק מהבהיר" },
    ],
    rows: [
      ["50 %", "0", "1.00", "0 %"],
      ["65 %", "0.30", "0.95", "2 %"],
      ["75 %", "0.50", "0.87", "7 %"],
      ["80 %", "0.60", "0.80", "11 %"],
      ["90 %", "0.80", "0.60", "25 %"],
      ["95 %", "0.90", "0.44", "39 %"],
      ["99.5 %", "0.99", "0.14", "75 %"],
      ["100 %", "1.00", "0", "100 %"],
    ],
  },
  timeline: [
    {
      year: "1927",
      title: { en: "Einstein's movable slit", he: "הסדק הנע של איינשטיין" },
      text: {
        en: "At the Solvay conference in Brussels [[person:albert-einstein|Einstein]] proposes to find the path from the recoil of a slit, and debates it with [[person:niels-bohr|Bohr]].",
        he: "בוועידת סולביי בבריסל מציע [[person:albert-einstein|איינשטיין]] לגלות את המסלול לפי הרתיעה של סדק, ומתווכח על כך עם [[person:niels-bohr|בור]].",
      },
    },
    {
      year: "1979",
      title: { en: "Partial knowledge", he: "ידיעה חלקית" },
      text: {
        en: "Wootters and Zurek analyse Einstein's version of the double slit and show that a good deal can be learned about the path before the fringes suffer much.",
        he: "ווטרס וז׳ורק מנתחים את הגרסה של איינשטיין לסדק הכפול, ומראים שאפשר ללמוד לא מעט על המסלול לפני שהפסים נפגעים ממש.",
      },
    },
    {
      year: "1991",
      title: { en: "Information nobody collects", he: "מידע שאיש אינו אוסף" },
      text: {
        en: "In Rochester X. Y. Zou, L. J. Wang and Leonard Mandel see photons interfere only while their partner photons cannot be told apart. Blocking a partner's path ends the fringes, although nothing touches the photons that are counted.",
        he: "ברוצ׳סטר רואים ש׳ י׳ זואו, ל׳ ג׳ ואנג ולאונרד מנדל פוטונים שמתאבכים רק כל עוד אי אפשר להבחין בין הפוטונים בני הזוג שלהם. חסימת הדרך של בן הזוג מסיימת את הפסים, אף שדבר אינו נוגע בפוטונים שסופרים.",
      },
    },
    {
      year: "1996",
      title: { en: "The limit", he: "הגבול" },
      text: {
        en: "Englert proves that fringe visibility limits the path information stored in a detector, without using Heisenberg's uncertainty relation.",
        he: "אנגלרט מוכיח שנראות הפסים מגבילה את המידע על המסלול שאגור בגלאי, בלי להשתמש ביחס אי־הוודאות של הייזנברג.",
      },
    },
    {
      year: "1998",
      title: { en: "A record without a push", he: "רישום בלי דחיפה" },
      text: {
        en: "Dürr, Nonn and Rempe store the path in the atoms themselves. The fringes vanish although the disturbance is far too small to blur them.",
        he: "דיר, נון ורמפה רושמים את המסלול באטומים עצמם. הפסים נעלמים, אף שההפרעה קטנה בהרבה מכדי לטשטש אותם.",
      },
    },
    {
      year: "2003–2004",
      title: { en: "Air and heat keep records", he: "האוויר והחום רושמים" },
      text: {
        en: "In Vienna the fringes of C₇₀ molecules fade as gas is let in, and again as the molecules are heated until they glow.",
        he: "בווינה דוהים הפסים של מולקולות ⁦C₇₀⁩ כשמכניסים גז, ושוב כשמחממים את המולקולות עד שהן זוהרות.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is which-path information?", he: "מהו מידע על המסלול?" },
      answer: {
        en: "Any trace that could tell which of several ways a particle took: a detector click, a scattered photon, a changed internal state. If it exists, interference between those ways is weakened or gone.",
        he: "כל עקבה שיכולה לגלות באיזו מכמה דרכים עבר חלקיק: נקישה של גלאי, פוטון שפוזר, מצב פנימי שהשתנה. אם היא קיימת, ההתאבכות בין הדרכים האלה נחלשת או נעלמת.",
      },
    },
    {
      question: { en: "Why does knowing the path destroy interference?", he: "מדוע הידיעה על המסלול הורסת את ההתאבכות?" },
      answer: {
        en: "Because the two ways then end in different states of the world: the records differ. Quantum theory adds amplitudes only for ways that end in the same state. For different end states it adds chances, and chances have no fringes.",
        he: "כי אז שתי הדרכים מסתיימות במצבים שונים של העולם: הרישומים שונים. תורת הקוונטים מחברת משרעות רק לדרכים שמסתיימות באותו מצב. למצבים סופיים שונים היא מחברת הסתברויות, ולהסתברויות אין פסים.",
      },
    },
    {
      question: { en: "Does somebody have to look at the detector?", he: "האם מישהו צריך להסתכל בגלאי?" },
      answer: {
        en: "No. The fringes are gone as soon as the record exists, read or unread. Consciousness plays no part in the theory or in the experiments.",
        he: "לא. הפסים נעלמים ברגע שהרישום קיים, בין שנקרא ובין שלא. לתודעה אין תפקיד בתאוריה וגם לא בניסויים.",
      },
    },
    {
      question: { en: "Can you know the path and still see fringes?", he: "האם אפשר לדעת את המסלול ובכל זאת לראות פסים?" },
      answer: {
        en: "Partly. If you can guess the way correctly 80 % of the time, fringes with a visibility of up to 0.8 can remain. With certainty about the way there are none.",
        he: "חלקית. אם אפשר לנחש נכון את הדרך ב־⁦80 %⁩ מהמקרים, יכולים להישאר פסים בנראות של עד ⁦0.8⁩. כשיש ודאות לגבי הדרך, אין פסים כלל.",
      },
    },
    {
      question: { en: "Is it the uncertainty principle that destroys the fringes?", he: "האם עקרון אי־הוודאות הוא שהורס את הפסים?" },
      answer: {
        en: "In some arrangements, such as Einstein's recoiling slit, it gives the right answer. It is not needed in general: the limit D² + V² ≤ 1 is derived without it, and fringes have been removed with a disturbance far too small to matter.",
        he: "בחלק מהמערכים, כמו הסדק הנרתע של איינשטיין, הוא נותן את התשובה הנכונה. באופן כללי אין בו צורך: את הגבול ⁦D² + V² ≤ 1⁩ גוזרים בלעדיו, ופסים סולקו בהפרעה קטנה בהרבה מכדי להשפיע.",
      },
    },
  ],
  related: [
    "fringe-visibility",
    "quantum-eraser",
    "complementarity",
    "probability-amplitude",
    "double-slit-diffraction",
    "wave-particle-duality",
    "matter-wave-interferometry",
    "photon",
  ],
  links: [
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.2154",
      label: { en: "B.-G. Englert, Fringe Visibility and Which-Way Information: An Inequality (1996), abstract", he: "ב׳־ג׳ אנגלרט, נראות הפסים ומידע על הדרך: אי־שוויון (1996), תקציר" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://ideas.repec.org/a/nat/nature/v395y1998i6697d10.1038_25653.html",
      label: { en: "Dürr, Nonn and Rempe, the which-way experiment with atoms (1998), abstract", he: "דיר, נון ורמפה, ניסוי ״איזו דרך״ באטומים (1998), תקציר" },
      publisher: "Nature, via IDEAS",
    },
    {
      url: "https://journals.aps.org/prd/abstract/10.1103/PhysRevD.19.473",
      label: { en: "Wootters and Zurek, Complementarity in the double-slit experiment (1979), abstract", he: "ווטרס וז׳ורק, קומפלמנטריות בניסוי הסדק הכפול (1979), תקציר" },
      publisher: "Physical Review D",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.67.318",
      label: { en: "Zou, Wang and Mandel, Induced coherence and indistinguishability (1991), abstract", he: "זואו, ואנג ומנדל, קוהרנטיות מושרית ואי־אפשרות להבחין (1991), תקציר" },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/0402146",
      label: { en: "Decoherence of matter waves by thermal emission of radiation (2004)", he: "דה־קוהרנטיות של גלי חומר בגלל פליטה תרמית של קרינה (2004)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/0303093",
      label: { en: "Collisional decoherence observed in matter wave interferometry (2003)", he: "דה־קוהרנטיות מהתנגשויות באינטרפרומטריה של גלי חומר (2003)" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1407.2930",
      label: { en: "Ma, Kofler and Zeilinger, a review of delayed-choice and which-path experiments", he: "מא, קופלר וציילינגר, סקירה של ניסויי בחירה מושהית ומידע על המסלול" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/quant-ph/0106078",
      label: { en: "Walborn and colleagues, with the history of Einstein's recoiling slit (2001)", he: "וולבורן ועמיתיו, עם ההיסטוריה של הסדק הנרתע של איינשטיין (2001)" },
      publisher: "arXiv",
    },
    {
      url: "https://www2.phys.uniroma1.it/doc/grilli/MGrilli/Feynman-III-ch1.pdf",
      label: { en: "The Feynman Lectures on Physics, volume III, chapter 1: Quantum Behavior", he: "הרצאות פיינמן בפיזיקה, כרך ⁦III⁩, פרק 1: התנהגות קוונטית" },
      publisher: "Sapienza University of Rome",
    },
    {
      url: "https://en.wikipedia.org/wiki/Wave%E2%80%93particle_duality_relation",
      label: { en: "The relation between path knowledge and fringes", he: "הקשר בין ידיעת המסלול לפסים" },
      publisher: "Wikipedia",
    },
  ],
};
