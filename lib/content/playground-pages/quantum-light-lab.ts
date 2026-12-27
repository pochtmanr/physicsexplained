import type { PlaygroundPage } from "./types";

export const quantumLightLab: PlaygroundPage = {
  seoTitle: {
    en: "Photoelectric Effect Simulator, Black Body and Spectra",
    he: "סימולטור האפקט הפוטואלקטרי, גוף שחור וספקטרומים",
  },
  seoDescription: {
    en: "Run three experiments behind quantum physics online: the photoelectric effect, black-body radiation and atomic spectra. Change light, metal and temperature.",
    he: "הריצו אונליין שלושה ניסויים שהולידו את הפיזיקה הקוונטית: האפקט הפוטואלקטרי, קרינת גוף שחור וספקטרומים של אטומים. שנו אור, מתכת וטמפרטורה. חינם.",
  },
  tagline: { en: "Photoelectric effect, black-body and spectra simulator", he: "סימולטור לאפקט הפוטואלקטרי, לגוף שחור ולספקטרומים" },
  line: { en: "Three experiments behind the quantum.", he: "שלושה ניסויים שמאחורי הקוונטים." },
  summary: {
    en: "One bench, three experiments that forced the quantum. Heat a black body and watch its spectrum shift, shine light on a metal and stop the electrons it frees, then read the bright lines of hydrogen, helium, mercury and sodium lamps.",
    he: "ספסל אחד, שלושה ניסויים שכפו את הקוונט. חממו גוף שחור וראו את הספקטרום שלו זז, האירו מתכת ועצרו את האלקטרונים שהאור משחרר, ואז קראו את הקווים הבהירים של מנורות מימן, הליום, כספית ונתרן.",
  },
  tries: [
    {
      id: "red-sodium",
      title: { en: "Try to free electrons with red light", he: "נסו לשחרר אלקטרונים באור אדום" },
      text: {
        en: "Turn the brightness up as far as you like: nothing comes out. Now slide the colour towards violet and watch the current start.",
        he: "הגבירו את הבהירות כמה שתרצו: שום דבר לא יוצא. עכשיו הזיזו את הצבע לכיוון הסגול וראו את הזרם מתחיל.",
      },
      state: { mode: "photocell", wavelength: 650, metal: "na", intensity: 100, voltage: 0 },
    },
    {
      id: "millikan",
      title: { en: "Stop the fastest electron", he: "עצרו את האלקטרון המהיר ביותר" },
      text: {
        en: "Millikan's test of 1916. Lower the voltage until the current is zero, then change the colour and do it again.",
        he: "הניסוי של מיליקן מ־1916. הורידו את המתח עד שהזרם מתאפס, ואז שנו את הצבע וחזרו על כך.",
      },
      state: { mode: "photocell", wavelength: 365, metal: "na", intensity: 80, voltage: -0.6 },
    },
    {
      id: "catastrophe",
      title: { en: "See where classical physics failed", he: "ראו היכן הפיזיקה הקלאסית נכשלה" },
      text: {
        en: "The Sun's spectrum with the classical law drawn over it. They agree at long wavelengths and part company in the visible.",
        he: "הספקטרום של השמש, והחוק הקלאסי מצויר מעליו. הם מסכימים באורכי גל ארוכים ונפרדים באור הנראה.",
      },
      state: { mode: "blackbody", temperature: 5772, rayleighJeans: true },
    },
    {
      id: "hydrogen",
      title: { en: "Read hydrogen's four lines", he: "קראו את ארבעת הקווים של מימן" },
      text: {
        en: "Balmer found a formula for them in 1885. Pick each line and see which jump inside the atom makes it.",
        he: "באלמר מצא להם נוסחה ב־1885. בחרו כל קו וראו איזו קפיצה בתוך האטום יוצרת אותו.",
      },
      state: { mode: "spectrometer", lamp: "h", wide: false },
    },
  ],
  how: [
    {
      title: { en: "Black body: energy in steps", he: "גוף שחור: אנרגיה במנות" },
      text: {
        en: "A black body absorbs all light that falls on it, so the light it gives off depends only on its temperature. Hotter means brighter, and the peak moves to shorter wavelengths: a person at 310 K glows far in the infrared, the Sun at 5772 K peaks near 502 nm. Classical physics predicted endless power at short wavelengths. In 1900 Max Planck found a law that fits, by letting energy come only in steps of hν, Planck's constant times the frequency.",
        he: "גוף שחור בולע את כל האור שנופל עליו, ולכן האור שהוא פולט תלוי רק בטמפרטורה שלו. חם יותר פירושו בהיר יותר, והשיא זז לאורכי גל קצרים יותר: אדם ב־⁦310 K⁩ זוהר הרחק בתת־אדום, והשמש ב־⁦5772 K⁩ מגיעה לשיא ליד ⁦502 nm⁩. הפיזיקה הקלאסית חזתה הספק אינסופי באורכי גל קצרים. ב־1900 מצא מקס פלאנק חוק מתאים, כשהניח שאנרגיה מגיעה רק במנות של ⁦hν⁩, קבוע פלאנק כפול התדירות.",
      },
    },
    {
      title: { en: "Photocell: colour, not brightness", he: "תא פוטואלקטרי: צבע, לא בהירות" },
      text: {
        en: "Light can knock electrons out of a metal, but only if its colour is right. Einstein's explanation of 1905 is that light arrives in packets, photons, each with energy hν. One photon frees at most one electron, and must first pay the work function, the energy that holds the electron in the metal. For sodium that is 2.75 eV. A red photon carries 1.91 eV and is never enough. Brighter light means more photons, not stronger ones.",
        he: "אור יכול להעיף אלקטרונים ממתכת, אבל רק אם הצבע שלו מתאים. ההסבר של איינשטיין מ־1905 הוא שהאור מגיע במנות, פוטונים, שלכל אחד מהם אנרגיה ⁦hν⁩. פוטון אחד משחרר לכל היותר אלקטרון אחד, וקודם עליו לשלם את פונקציית העבודה, האנרגיה שמחזיקה את האלקטרון במתכת. בנתרן זה ⁦2.75 eV⁩. פוטון אדום נושא ⁦1.91 eV⁩, וזה לעולם לא מספיק. אור בהיר יותר פירושו יותר פוטונים, לא פוטונים חזקים יותר.",
      },
    },
    {
      title: { en: "Stopping voltage", he: "מתח העצירה" },
      text: {
        en: "Whatever energy is left over becomes the electron's motion. A voltage that holds electrons back measures it: at the stopping voltage even the fastest one turns round. Robert Millikan expected Einstein to be wrong, measured stopping voltages for years, and in 1916 confirmed the straight line Einstein had predicted.",
        he: "האנרגיה שנשארת הופכת לתנועה של האלקטרון. מתח שמעכב את האלקטרונים מודד אותה: במתח העצירה אפילו המהיר ביותר חוזר לאחור. רוברט מיליקן ציפה שאיינשטיין טועה, מדד מתחי עצירה במשך שנים, וב־1916 אישר את הקו הישר שאיינשטיין חזה.",
      },
    },
    {
      title: { en: "Spectra: the fingerprint of an atom", he: "ספקטרום: טביעת האצבע של אטום" },
      text: {
        en: "A hot gas glows in a few exact colours, always the same for the same element. An electron in an atom can only have certain energies, and each line is the light given off in a jump between two of them. Bohr's model of 1913 gets hydrogen's lines right. It cannot explain why sodium's yellow is two lines 0.6 nm apart; that needs the electron's spin.",
        he: "גז חם זוהר בכמה צבעים מדויקים, תמיד אותם צבעים לאותו יסוד. לאלקטרון באטום מותרות רק אנרגיות מסוימות, וכל קו הוא האור שנפלט בקפיצה בין שתיים מהן. המודל של בור מ־1913 מנבא נכון את הקווים של מימן. הוא לא מסביר למה הצהוב של נתרן הוא שני קווים במרחק ⁦0.6 nm⁩; לשם כך צריך את הספין של האלקטרון.",
      },
    },
  ],
  controls: [
    { en: "Switch between Black body, Photocell and Spectra.", he: "עברו בין גוף שחור, תא פוטואלקטרי וספקטרומים." },
    { en: "Drag the temperature, wavelength, intensity and voltage sliders.", he: "הזיזו את המחוונים של הטמפרטורה, אורך הגל, העוצמה והמתח." },
    { en: "Pick a metal for the photocell or a lamp for the spectrometer.", he: "בחרו מתכת לתא הפוטואלקטרי או מנורה לספקטרומטר." },
    { en: "Choose a spectral line to see its wavelength and the jump behind it.", he: "בחרו קו ספקטרלי כדי לראות את אורך הגל שלו ואת הקפיצה שמאחוריו." },
  ],
  faq: [
    {
      q: { en: "Why does brighter red light not free electrons?", he: "למה אור אדום בהיר יותר לא משחרר אלקטרונים?" },
      a: {
        en: "Each electron takes energy from a single photon. Brighter light has more photons, but each red photon still carries too little energy to pull an electron out of sodium.",
        he: "כל אלקטרון מקבל אנרגיה מפוטון יחיד. באור בהיר יותר יש יותר פוטונים, אבל כל פוטון אדום עדיין נושא פחות מדי אנרגיה כדי לשלוף אלקטרון מנתרן.",
      },
    },
    {
      q: { en: "What is a black body?", he: "מהו גוף שחור?" },
      a: {
        en: "An ideal object that absorbs all light falling on it. It does not have to look black: the Sun is close to one. Its glow depends on temperature alone.",
        he: "גוף אידיאלי שבולע את כל האור שנופל עליו. הוא לא חייב להיראות שחור: השמש קרובה לגוף כזה. הזוהר שלו תלוי בטמפרטורה בלבד.",
      },
    },
    {
      q: { en: "Can I use this for a school lab?", he: "אפשר להשתמש בזה למעבדה בבית ספר?" },
      a: {
        en: "Yes. Measure the stopping voltage for several wavelengths on one metal, plot it against frequency, and the slope of the line gives h/e. The lab uses published work functions and wavelengths.",
        he: "כן. מדדו את מתח העצירה בכמה אורכי גל על מתכת אחת, שרטטו אותו מול התדירות, ושיפוע הקו נותן את ⁦h/e⁩. המעבדה משתמשת בערכים שפורסמו לפונקציות העבודה ולאורכי הגל.",
      },
    },
  ],
};
