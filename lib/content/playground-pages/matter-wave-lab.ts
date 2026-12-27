import type { PlaygroundPage } from "./types";

export const matterWaveLab: PlaygroundPage = {
  seoTitle: {
    en: "Double-Slit Experiment Simulator with Electrons and Atoms",
    he: "סימולטור ניסוי שני הסדקים עם אלקטרונים ואטומים",
  },
  seoDescription: {
    en: "Fire electrons, neutrons, atoms or molecules at two slits, one dot at a time, and watch wave fringes appear. Record the path and they fade. Free, no sign-up.",
    he: "ירו אלקטרונים, נייטרונים, אטומים או מולקולות אל שני סדקים, נקודה אחרי נקודה, וראו פסי גל מופיעים. רשמו את המסלול והם דוהים. חינם ובלי הרשמה.",
  },
  tagline: { en: "Double-slit experiment simulator", he: "סימולטור ניסוי שני הסדקים" },
  line: { en: "Fire particles and see waves appear.", he: "ירו חלקיקים וראו גלים מופיעים." },
  summary: {
    en: "Send electrons, neutrons, helium atoms or C₆₀ molecules at one slit, two slits or a metal foil. Each leaves a single dot on the screen, and thousands of dots draw the pattern of a wave. Record which slit was taken and the fringes fade.",
    he: "שלחו אלקטרונים, נייטרונים, אטומי הליום או מולקולות ⁦C₆₀⁩ אל סדק אחד, אל שני סדקים או אל רדיד מתכת. כל אחד משאיר נקודה אחת על המסך, ואלפי נקודות מציירות תבנית של גל. רשמו באיזה סדק עבר החלקיק, והפסים דוהים.",
  },
  tries: [
    {
      id: "one-by-one",
      title: { en: "Build fringes one electron at a time", he: "בנו פסים אלקטרון אחרי אלקטרון" },
      text: {
        en: "At a few hits a second the first dots look random. Speed it up and let a few thousand land.",
        he: "בקצב של פגיעות בודדות בשנייה הנקודות הראשונות נראות אקראיות. האיצו ותנו לכמה אלפים לנחות.",
      },
      state: { particle: "electron", target: "two", drive: 50_000, a: 500, d: 2000, distance: 0.35, which: 0, rate: 10, curve: false },
    },
    {
      id: "which-path",
      title: { en: "Find out which slit, lose the fringes", he: "גלו באיזה סדק, ואבדו את הפסים" },
      text: {
        en: "Here a perfect record says which slit each electron took. Lower Path record to zero, start again and the fringes return.",
        he: "כאן רישום מושלם אומר באיזה סדק עבר כל אלקטרון. הורידו את רישום המסלול לאפס, התחילו מחדש, והפסים חוזרים.",
      },
      state: { particle: "electron", target: "two", drive: 50_000, a: 500, d: 2000, distance: 0.35, which: 1, rate: 200 },
    },
    {
      id: "c60",
      title: { en: "Make a 60-atom molecule interfere", he: "גרמו למולקולה של 60 אטומים להתאבך" },
      text: {
        en: "C₆₀ is about 350 times wider than its own wavelength and still makes fringes, as a group in Vienna showed in 1999.",
        he: "⁦C₆₀⁩ רחבה פי 350 בערך מאורך הגל שלה, ועדיין יוצרת פסים, כפי שהראתה קבוצה בווינה ב־1999.",
      },
      state: { particle: "c60", target: "two", drive: 200, a: 55, d: 100, distance: 1.2, which: 0, rate: 200 },
    },
    {
      id: "foil",
      title: { en: "Turn a gold foil into rings", he: "הפכו רדיד זהב לטבעות" },
      text: {
        en: "G. P. Thomson's experiment of 1928. Raise the voltage and the rings shrink, because faster electrons have a shorter wavelength.",
        he: "הניסוי של ג׳ורג׳ תומסון מ־1928. העלו את המתח, והטבעות מתכווצות, כי לאלקטרונים מהירים יותר יש אורך גל קצר יותר.",
      },
      state: { particle: "electron", target: "foil", drive: 39_400, distance: 0.325, metal: "gold", rate: 200 },
    },
  ],
  how: [
    {
      title: { en: "Every particle has a wavelength", he: "לכל חלקיק יש אורך גל" },
      text: {
        en: "In 1924 Louis de Broglie proposed that matter has a wavelength λ = h/p, Planck's constant divided by the momentum. Heavier or faster means shorter. For 50 kV electrons it is about 5 thousandths of a nanometre, which is why the effect stays hidden until the slits are very small and the screen is far away.",
        he: "ב־1924 הציע לואי דה ברויי שלחומר יש אורך גל ⁦λ = h/p⁩, קבוע פלאנק חלקי התנע. כבד יותר או מהיר יותר פירושו קצר יותר. לאלקטרונים של ⁦50 kV⁩ הוא כחמש אלפיות של ננומטר, ולכן התופעה נסתרת עד שהסדקים קטנים מאוד והמסך רחוק.",
      },
    },
    {
      title: { en: "Dots first, fringes later", he: "קודם נקודות, אחר כך פסים" },
      text: {
        en: "Each particle lands in one place, and nobody can say where the next will land. The wave gives only the chances. After thousands of hits the dots stand in bright and dark bands spaced λL/d apart, where L is the distance to the screen and d the distance between the slits. The particles come one at a time, so they are not pushing each other into place.",
        he: "כל חלקיק נוחת במקום אחד, ואיש לא יכול לומר היכן ינחת הבא. הגל נותן רק את הסיכויים. אחרי אלפי פגיעות הנקודות מסתדרות בפסים בהירים וכהים במרחק ⁦λL/d⁩ זה מזה, כאשר ⁦L⁩ הוא המרחק למסך ו־⁦d⁩ המרחק בין הסדקים. החלקיקים מגיעים אחד בכל פעם, ולכן הם לא דוחפים זה את זה למקום.",
      },
    },
    {
      title: { en: "Why looking changes the result", he: "למה רישום משנה את התוצאה" },
      text: {
        en: "Fringes appear only when nothing in the world records which slit was taken. A partial record gives partial fringes: the better the record, the fainter they are. Nobody has to read it. What counts is that the path left a trace somewhere.",
        he: "פסים מופיעים רק כששום דבר בעולם לא רושם באיזה סדק עבר החלקיק. רישום חלקי נותן פסים חלקיים: ככל שהרישום טוב יותר, הם חלשים יותר. איש לא צריך לקרוא אותו. מה שקובע הוא שהמסלול השאיר סימן במקום כלשהו.",
      },
    },
    {
      title: { en: "From slits to crystals", he: "מסדקים לגבישים" },
      text: {
        en: "Atoms in a metal stand in regular planes, far closer together than any slit we can cut. A foil of many tiny crystals turns an electron beam into rings. Their size gives the distance between the planes, and electron microscopes still use this to study materials.",
        he: "האטומים במתכת עומדים במישורים סדורים, צפופים הרבה יותר מכל סדק שאפשר לחתוך. רדיד של גבישים זעירים רבים הופך אלומת אלקטרונים לטבעות. הגודל שלהן נותן את המרחק בין המישורים, ומיקרוסקופי אלקטרונים משתמשים בזה עד היום לחקר חומרים.",
      },
    },
  ],
  controls: [
    { en: "Pick a particle and a target: one slit, two slits or foil.", he: "בחרו חלקיק ומטרה: סדק אחד, שני סדקים או רדיד." },
    { en: "Change the voltage or speed, the slit width and spacing, and the distance to the screen.", he: "שנו את המתח או המהירות, את רוחב הסדקים והמרחק ביניהם, ואת המרחק למסך." },
    { en: "Raise Path record to mark which slit was taken.", he: "העלו את רישום המסלול כדי לסמן באיזה סדק עבר החלקיק." },
    { en: "Switch Prediction on to draw the wave's curve over the dots.", he: "הפעילו את החיזוי כדי לצייר את עקומת הגל מעל הנקודות." },
  ],
  faq: [
    {
      q: { en: "Does the electron go through both slits?", he: "האלקטרון עובר בשני הסדקים?" },
      a: {
        en: "The wave that sets the chances passes both. The electron is always found whole, in one place. When there is no record of the path, quantum mechanics gives no answer to which slit it took.",
        he: "הגל שקובע את הסיכויים עובר בשניהם. את האלקטרון מוצאים תמיד שלם, במקום אחד. כשאין רישום של המסלול, מכניקת הקוונטים לא נותנת תשובה לשאלה באיזה סדק עבר.",
      },
    },
    {
      q: { en: "Does the observer have to be a person?", he: "הצופה חייב להיות אדם?" },
      a: {
        en: "No. Anything that carries away the information counts, such as a stray atom or photon. Consciousness plays no part in the experiment.",
        he: "לא. כל דבר שנושא איתו את המידע נחשב, למשל אטום או פוטון תועה. לתודעה אין תפקיד בניסוי.",
      },
    },
    {
      q: { en: "Why do we not see fringes with footballs?", he: "למה לא רואים פסים עם כדורי רגל?" },
      a: {
        en: "Their wavelength is absurdly small, around 10⁻³⁴ m for a kicked ball, so the fringes would be far too close together to see. A ball also hits air molecules all the time, which record its path.",
        he: "אורך הגל שלהם זעיר להחריד, כ־⁦10⁻³⁴ m⁩ לכדור שנבעט, ולכן הפסים צפופים מכדי לראות. הכדור גם פוגע כל הזמן במולקולות אוויר, והן רושמות את מסלולו.",
      },
    },
  ],
};
