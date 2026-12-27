import type { PlaygroundPage } from "./types";

export const electricFieldLab: PlaygroundPage = {
  seoTitle: {
    en: "Electric Field Simulator: Field Lines and Equipotentials",
    he: "סימולטור שדה חשמלי: קווי שדה ופוטנציאל",
  },
  seoDescription: {
    en: "Place charges and see electric field lines, equipotentials and voltage at once. Add a grounded plane, measure flux, or fire an electron through. Free, online.",
    he: "הציבו מטענים וראו מיד קווי שדה חשמלי, קווים שווי־פוטנציאל ומתח. הוסיפו מישור מוארק, מדדו שטף או שלחו אלקטרון דרך השדה. חינם, אונליין, בלי הרשמה.",
  },
  tagline: { en: "Electric field and potential simulator", he: "סימולטור שדה ופוטנציאל חשמלי" },
  line: { en: "Place charges and watch the field.", he: "הציבו מטענים וראו את השדה." },
  summary: {
    en: "Place up to eight charges and drag them about: field lines, equipotentials, a potential map, two probes and a Gaussian sphere follow. Then release an electron, a proton or an alpha particle in the same field and watch its energy.",
    he: "הציבו עד שמונה מטענים וגררו אותם: קווי שדה, קווים שווי־פוטנציאל, מפת פוטנציאל, שני גששים וכדור גאוס מתעדכנים מיד. אחר כך שחררו אלקטרון, פרוטון או חלקיק אלפא באותו שדה ועקבו אחרי האנרגיה שלו.",
  },
  tries: [
    {
      id: "zero-volts",
      title: { en: "Find a field where the voltage is zero", he: "מצאו שדה במקום שהמתח בו אפס" },
      text: {
        en: "Midway between opposite charges the potential is 0 V, yet the field is strong. Move probe A along the middle and check.",
        he: "באמצע בין מטענים הפוכים הפוטנציאל הוא ⁦0 V⁩, ובכל זאת השדה חזק. הזיזו את גשש A לאורך האמצע ובדקו.",
      },
      state: { mode: "charges", charges: [{ x: -3, y: 0, q: 3 }, { x: 3, y: 0, q: -3 }], a: { x: 0, y: 4 }, b: { x: 6, y: 3 } },
    },
    {
      id: "gauss",
      title: { en: "Test Gauss's law", he: "בחנו את חוק גאוס" },
      text: {
        en: "Drag the sphere so that it holds one charge, both or none. The flux depends only on what is inside.",
        he: "גררו את הכדור כך שיכיל מטען אחד, את שניהם או אף אחד. השטף תלוי רק במה שבפנים.",
      },
      state: { mode: "charges", charges: [{ x: -3, y: 0, q: 3 }, { x: 3, y: 0, q: -3 }], loop: true, ring: { x: -3, y: 0, r: 2 } },
    },
    {
      id: "thomson",
      title: { en: "Bend a cathode ray like Thomson", he: "כופפו קרן קתודית כמו תומסון" },
      text: {
        en: "An electron at 2.8 × 10⁷ m/s crosses between two charged rows. Slow it down and it bends more.",
        he: "אלקטרון במהירות ⁦2.8 × 10⁷ m/s⁩ חוצה בין שתי שורות טעונות. האטו אותו, והוא יסטה יותר.",
      },
      state: {
        mode: "path",
        charges: [
          { x: -2.5, y: 3.5, q: 0.5 }, { x: 0, y: 3.5, q: 0.5 }, { x: 2.5, y: 3.5, q: 0.5 },
          { x: -2.5, y: -3.5, q: -0.5 }, { x: 0, y: -3.5, q: -0.5 }, { x: 2.5, y: -3.5, q: -0.5 },
        ],
        particle: "electron",
        start: { x: -9, y: 0 },
        launch: 2229,
        heading: 0,
      },
    },
    {
      id: "nucleus",
      title: { en: "Fire an alpha particle at gold", he: "ירו חלקיק אלפא על זהב" },
      text: {
        en: "Head on, it stops about 3 × 10⁻¹⁴ m from the nucleus and comes straight back. Start it a little off centre and see it scatter.",
        he: "בפגיעה חזיתית הוא נעצר כ־⁦3 × 10⁻¹⁴ m⁩ מהגרעין וחוזר ישר לאחור. התחילו אותו מעט הצידה וראו אותו מתפזר.",
      },
      state: { mode: "path", scale: "nucleus", charges: [{ x: 0, y: 0, q: 79 }], particle: "alpha", start: { x: -10, y: 0 }, launch: 2.71e6, heading: 0 },
    },
  ],
  how: [
    {
      title: { en: "What a field is", he: "מהו שדה" },
      text: {
        en: "The electric field at a point is the force that one unit of positive charge would feel there. Each charge gives a field that weakens with the square of the distance, and the fields of several charges simply add as arrows. The lab does this sum at every point, again each time you move a charge.",
        he: "השדה החשמלי בנקודה הוא הכוח שיחידת מטען חיובי הייתה מרגישה שם. כל מטען יוצר שדה שנחלש עם ריבוע המרחק, והשדות של כמה מטענים פשוט מצטברים כמו חצים. המעבדה מחשבת את הסכום הזה בכל נקודה, מחדש בכל פעם שאתם מזיזים מטען.",
      },
    },
    {
      title: { en: "Reading field lines", he: "איך קוראים קווי שדה" },
      text: {
        en: "Lines leave positive charges and end on negative ones. Their direction is the direction of the push, and where they crowd together the field is strong. Two lines never cross, because at one point the field has one direction only. A field line is not the path of a particle: a moving charge carries its speed along and swings wide of it.",
        he: "הקווים יוצאים ממטענים חיוביים ונגמרים בשליליים. הכיוון שלהם הוא כיוון הדחיפה, והיכן שהם צפופים השדה חזק. שני קווים לעולם לא נחתכים, כי בנקודה אחת יש לשדה כיוון אחד בלבד. קו שדה הוא לא המסלול של חלקיק: מטען נע נושא איתו את מהירותו וסוטה ממנו.",
      },
    },
    {
      title: { en: "Potential, the height map of charge", he: "פוטנציאל, מפת הגבהים של המטען" },
      text: {
        en: "Potential is energy per charge, measured in volts. Equipotentials join points at the same voltage, like contour lines on a map, and always cross field lines at right angles. Moving a charge along one takes no work. Where they are close together the voltage changes fast, and that is where the field is strong.",
        he: "פוטנציאל הוא אנרגיה ליחידת מטען, והוא נמדד בוולט. קווים שווי־פוטנציאל מחברים נקודות באותו מתח, כמו קווי גובה במפה, וחוצים את קווי השדה תמיד בזווית ישרה. הזזת מטען לאורכם לא דורשת עבודה. היכן שהם צפופים המתח משתנה מהר, ושם השדה חזק.",
      },
    },
    {
      title: { en: "Metal and mirror charges", he: "מתכת ומטעני דמות" },
      text: {
        en: "A grounded metal plane stays at 0 V, so its surface charge rearranges itself when you bring a charge near. The field above it is exactly that of the charge and an opposite one mirrored below the surface. The charge is pulled towards the plane even though the plane as a whole started out neutral.",
        he: "מישור מתכת מוארק נשאר ב־⁦0 V⁩, ולכן המטען על פניו מסתדר מחדש כשמקרבים אליו מטען. השדה מעליו זהה בדיוק לשדה של המטען יחד עם מטען הפוך שמשתקף מתחת לפני השטח. המטען נמשך אל המישור, אף שהמישור היה בהתחלה ניטרלי.",
      },
    },
  ],
  controls: [
    { en: "Drag charges, probes and the sphere; add up to eight charges.", he: "גררו מטענים, גששים ואת הכדור; הוסיפו עד שמונה מטענים." },
    { en: "Turn layers on or off: lines, equipotentials, arrows, map.", he: "הדליקו וכבו שכבות: קווים, שווי־פוטנציאל, חצים, מפה." },
    { en: "Read field and voltage at probes A and B.", he: "קראו את השדה ואת המתח בגששים A ו־B." },
    { en: "Switch to Path to launch an electron, a proton or an alpha particle.", he: "עברו למצב מסלול כדי לשגר אלקטרון, פרוטון או חלקיק אלפא." },
  ],
  faq: [
    {
      q: { en: "Can the field be zero where the potential is not?", he: "האם השדה יכול להיות אפס כשהפוטנציאל לא?" },
      a: {
        en: "Yes. Midway between two equal charges the two pushes cancel, so the field is zero, while their potentials add up. The reverse happens in the middle of a dipole.",
        he: "כן. באמצע בין שני מטענים שווים שתי הדחיפות מתקזזות ולכן השדה אפס, אבל הפוטנציאלים מצטברים. באמצע של דיפול קורה ההפך.",
      },
    },
    {
      q: { en: "Why do field lines meet metal at right angles?", he: "למה קווי שדה פוגשים מתכת בזווית ישרה?" },
      a: {
        en: "Charges in a metal move until nothing pushes them along the surface. What is left of the field can only point straight out of it or into it.",
        he: "מטענים במתכת נעים עד ששום דבר לא דוחף אותם לאורך פני השטח. מה שנשאר מהשדה יכול לפנות רק ישר החוצה או פנימה.",
      },
    },
    {
      q: { en: "Is the picture two- or three-dimensional?", he: "התמונה דו־ממדית או תלת־ממדית?" },
      a: {
        en: "The charges are points in ordinary space, so the field falls with the square of the distance. The picture is a flat cut through that space.",
        he: "המטענים הם נקודות במרחב רגיל, ולכן השדה נחלש עם ריבוע המרחק. התמונה היא חתך שטוח של המרחב הזה.",
      },
    },
  ],
};
