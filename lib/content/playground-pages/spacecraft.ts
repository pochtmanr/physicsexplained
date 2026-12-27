import type { PlaygroundPage } from "./types";

export const spacecraft: PlaygroundPage = {
  seoTitle: {
    en: "Satellite Orbit Simulator in 3D: ISS, Hubble, Sputnik",
    he: "סימולטור מסלולי לוויינים בתלת־ממד: תחנת החלל והאבל",
  },
  seoDescription: {
    en: "Follow eight real spacecraft around a 3D Earth: the ISS, Hubble, Sputnik 1, Vostok 1 and more. Compare height, speed, tilt and period. Free, in your browser.",
    he: "עקבו אחרי שמונה חלליות אמיתיות סביב כדור הארץ בתלת־ממד: תחנת החלל, האבל, ספוטניק 1, ווסטוק 1 ועוד. השוו גובה, מהירות, נטייה וזמן הקפה. חינם, בדפדפן.",
  },
  tagline: { en: "3D satellite orbit simulator", he: "סימולטור מסלולי לוויינים בתלת־ממד" },
  line: { en: "Eight real craft on their true orbits.", he: "שמונה חלליות אמיתיות במסלוליהן." },
  summary: {
    en: "Sputnik, Explorer, TIROS, Vostok, Telstar, Hubble, the ISS and Envisat circle a 3D Earth on the heights and tilts they really flew. Pick one, turn the globe and read its speed and altitude as it goes.",
    he: "ספוטניק, אקספלורר, ⁦TIROS⁩, ווסטוק, טלסטאר, האבל, תחנת החלל ו־⁦Envisat⁩ מקיפים כדור ארץ תלת־ממדי בגבהים ובנטיות שבהם טסו באמת. בחרו חללית, סובבו את הגלובוס וקראו את המהירות והגובה שלה תוך כדי תנועה.",
  },
  tries: [
    {
      id: "true-scale",
      title: { en: "See how low the ISS really is", he: "ראו כמה תחנת החלל נמוכה באמת" },
      text: {
        en: "Heights are normally drawn four times too high. At true scale the station almost skims the ground.",
        he: "בדרך כלל הגבהים מצוירים פי ארבעה מהאמת. בקנה מידה אמיתי התחנה כמעט מלטפת את הקרקע.",
      },
      state: { craft: "iss", trueScale: true },
    },
    {
      id: "telstar",
      title: { en: "Watch Telstar slow down", he: "ראו את טלסטאר מאט" },
      text: {
        en: "Its orbit climbs from about 950 to 5,900 km. Compare the speed at the top with the speed at the bottom.",
        he: "המסלול שלו עולה מכ־950 עד ⁦5,900⁩ ק״מ. השוו את המהירות בנקודה הגבוהה למהירות בנקודה הנמוכה.",
      },
      state: { craft: "telstar-1", visible: ["telstar-1", "iss"] },
    },
    {
      id: "gagarin",
      title: { en: "Fly with Gagarin", he: "טוסו עם גגרין" },
      text: {
        en: "On 12 April 1961 Vostok 1 made one trip round Earth, 108 minutes from launch to landing.",
        he: "ב־12 באפריל 1961 ווסטוק 1 הקיפה את כדור הארץ פעם אחת, 108 דקות מהשיגור ועד הנחיתה.",
      },
      state: { craft: "vostok-1", visible: ["vostok-1"] },
    },
    {
      id: "polar",
      title: { en: "Cross the poles", he: "חצו את הקטבים" },
      text: {
        en: "Envisat is tilted 98.5°, so Earth turns under it and it sees nearly the whole globe. Compare it with Hubble at 28.5°.",
        he: "המסלול של ⁦Envisat⁩ נטוי ב־98.5°, ולכן כדור הארץ מסתובב תחתיו והוא רואה כמעט את כולו. השוו להאבל, שנטוי ב־28.5°.",
      },
      state: { craft: "envisat", visible: ["envisat", "hubble"] },
    },
  ],
  how: [
    {
      title: { en: "An orbit is a fall that keeps missing", he: "מסלול הוא נפילה שמפספסת" },
      text: {
        en: "At the height of the ISS gravity is still almost 90% of what you feel on the ground. The station does not hang there: it falls all the time. It also moves sideways at about 7.7 km/s, so the round Earth curves away beneath it as fast as it falls.",
        he: "בגובה של תחנת החלל הכבידה היא עדיין כמעט 90% ממה שמרגישים על הקרקע. התחנה לא תלויה שם: היא נופלת כל הזמן. היא גם נעה הצידה במהירות של כ־⁦7.7 km/s⁩, ולכן כדור הארץ העגול מתעקל מתחתיה באותו קצב שבו היא נופלת.",
      },
    },
    {
      title: { en: "Higher means slower", he: "גבוה יותר פירושו איטי יותר" },
      text: {
        en: "Low orbits take about ninety minutes. Going higher makes the path longer and the speed lower, so the period grows quickly. Kepler's third law gives the rule: the square of the period grows as the cube of the semi-major axis, half the length of the ellipse.",
        he: "מסלול נמוך נמשך כתשעים דקות. ככל שעולים, הדרך מתארכת והמהירות יורדת, ולכן זמן ההקפה גדל מהר. החוק השלישי של קפלר קובע איך: ריבוע זמן ההקפה גדל כמו החזקה השלישית של הציר הראשי למחצה, שהוא מחצית האורך של האליפסה.",
      },
    },
    {
      title: { en: "Stretched orbits", he: "מסלולים מוארכים" },
      text: {
        en: "Most orbits are ellipses with Earth's centre at one focus. The lowest point is the perigee, the highest the apogee. A craft is fastest at perigee and slowest at apogee, because it trades height for speed. Sputnik 1 and Explorer 1 show this well; Hubble and the ISS are nearly circular.",
        he: "רוב המסלולים הם אליפסות, ומרכז כדור הארץ נמצא באחד המוקדים. הנקודה הנמוכה היא הפריגיאה, והגבוהה היא האפוגיאה. החללית מהירה ביותר בפריגיאה ואיטית ביותר באפוגיאה, כי היא ממירה גובה במהירות. ספוטניק 1 ואקספלורר 1 מראים זאת היטב; האבל ותחנת החלל נעים כמעט במעגל.",
      },
    },
    {
      title: { en: "Why orbits are tilted", he: "למה המסלולים נטויים" },
      text: {
        en: "The tilt, or inclination, decides which latitudes a craft passes over. Hubble was launched due east from Florida and stays within 28.5° of the equator. Weather and mapping satellites fly close to the poles so that the turning Earth brings every place beneath them.",
        he: "הנטייה קובעת מעל אילו קווי רוחב החללית עוברת. האבל שוגר מזרחה מפלורידה ונשאר בטווח של 28.5° מקו המשווה. לווייני מזג אוויר ומיפוי טסים קרוב לקטבים, כך שכדור הארץ המסתובב מביא תחתם כל מקום.",
      },
    },
    {
      title: { en: "What is real here", he: "מה כאן אמיתי" },
      text: {
        en: "Heights, stretch and tilt come from the record of each mission, and the motion follows from them. The direction each orbit faces in space is chosen for a clear picture, and these are not live positions. Air drag, which brought Sputnik 1 down after three months, is left out.",
        he: "הגבהים, המתיחה והנטייה לקוחים מהנתונים של כל משימה, והתנועה נובעת מהם. הכיוון שאליו כל מסלול פונה בחלל נבחר כדי שהתמונה תהיה ברורה, ואלה אינם מיקומים בזמן אמת. גרר האוויר, שהפיל את ספוטניק 1 אחרי שלושה חודשים, לא נכלל.",
      },
    },
  ],
  controls: [
    { en: "Drag to turn the globe, scroll or pinch to zoom.", he: "גררו כדי לסובב את הגלובוס, גללו או צבטו כדי להתקרב." },
    { en: "Pick a craft to follow it and read its live height and speed.", he: "בחרו חללית כדי לעקוב אחריה ולקרוא את הגובה והמהירות שלה." },
    { en: "Hide the other orbits to compare just two.", he: "הסתירו את שאר המסלולים כדי להשוות רק שניים." },
    { en: "Speed time up, or switch on true scale.", he: "האיצו את הזמן, או הפעילו קנה מידה אמיתי." },
  ],
  faq: [
    {
      q: { en: "Does this show where the ISS is right now?", he: "האם זה מראה איפה תחנת החלל עכשיו?" },
      a: {
        en: "No. It shows the shape, height and tilt of the orbit and moves the station along it at the right speed, but it does not track its position today.",
        he: "לא. מוצגים הצורה, הגובה והנטייה של המסלול, והתחנה נעה לאורכו במהירות הנכונה, אבל המיקום שלה היום לא נמדד כאן.",
      },
    },
    {
      q: { en: "Why does a low orbit take about 90 minutes?", he: "למה מסלול נמוך נמשך כ־90 דקות?" },
      a: {
        en: "At a few hundred kilometres the path round Earth is about 42,500 km long and gravity requires a speed near 7.7 km/s. Dividing one by the other gives about 92 minutes.",
        he: "בגובה של כמה מאות קילומטרים אורך הדרך סביב כדור הארץ הוא כ־⁦42,500⁩ ק״מ, והכבידה מחייבת מהירות של כ־⁦7.7 km/s⁩. מחלקים אחד בשני ומקבלים כ־92 דקות.",
      },
    },
    {
      q: { en: "Do heavier satellites orbit more slowly?", he: "האם לוויינים כבדים מקיפים לאט יותר?" },
      a: {
        en: "No. The satellite's own mass cancels out. A bolt and a space station at the same height share the same speed and the same period.",
        he: "לא. המסה של הלוויין עצמו מצטמצמת. בורג ותחנת חלל באותו גובה נעים באותה מהירות ובאותו זמן הקפה.",
      },
    },
  ],
};
