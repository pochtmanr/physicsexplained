import type { PlaygroundPage } from "./types";

export const blackHole: PlaygroundPage = {
  seoTitle: {
    en: "Black Hole Simulator: Fly Around One in 3D, Free Online",
    he: "סימולטור חור שחור בתלת־ממד: טוסו סביבו, חינם",
  },
  seoDescription: {
    en: "A free 3D black hole simulator in your browser. See the shadow, the photon ring and the bent disk, switch effects on and off, and throw particles into orbit.",
    he: "סימולטור חור שחור תלת־ממדי וחינמי בדפדפן. ראו את הצל, את טבעת הפוטונים ואת הדיסקה המעוקמת, כבו והדליקו אפקטים, וזרקו חלקיקים למסלול סביבו.",
  },
  tagline: { en: "3D black hole simulator", he: "סימולטור חור שחור בתלת־ממד" },
  line: { en: "Bend light and drop particles in.", he: "כופפו אור והפילו חלקיקים פנימה." },
  summary: {
    en: "Fly around a black hole whose light is traced through curved spacetime. See its shadow, the thin photon ring and the disk of hot gas bent above and below it, then throw particles into orbit or over the edge.",
    he: "טוסו סביב חור שחור שהאור שלו מחושב דרך מרחב־זמן עקום. ראו את הצל, את טבעת הפוטונים הדקה ואת דיסקת הגז החם שמתעקמת מעליו ומתחתיו, ואז זרקו חלקיקים למסלול או אל מעבר לשפה.",
  },
  tries: [
    {
      id: "straight-light",
      title: { en: "Turn gravity's lens off", he: "כבו את העידוש" },
      text: {
        en: "Light now runs straight and the disk is a flat ring. Switch Lensing back on and the far side of the disk climbs over the hole.",
        he: "עכשיו האור נע בקו ישר, והדיסקה היא טבעת שטוחה. הדליקו שוב את העידוש, והצד הרחוק של הדיסקה מטפס מעל החור.",
      },
      state: { lensing: false },
    },
    {
      id: "landmarks",
      title: { en: "Find the three landmarks", he: "מצאו את שלושת הגבולות" },
      text: {
        en: "Guides mark the event horizon, the photon sphere and the innermost stable orbit. Drop a particle inside the last one and see what happens.",
        he: "קווי העזר מסמנים את אופק האירועים, את ספירת הפוטונים ואת המסלול היציב הפנימי ביותר. הפילו חלקיק בתוך האחרון וראו מה קורה.",
      },
      state: { guides: true },
    },
    {
      id: "m87",
      title: { en: "See M87* as Earth sees it", he: "ראו את ⁦M87*⁩ כמו מכדור הארץ" },
      text: {
        en: "The first black hole ever photographed, in 2019. Look for the brighter side of the ring, where the gas comes towards you.",
        he: "החור השחור הראשון שצולם אי־פעם, ב־2019. חפשו את הצד הבהיר של הטבעת, שבו הגז נע לעברכם.",
      },
      state: { preset: "m87" },
    },
    {
      id: "no-doppler",
      title: { en: "Even out the ring", he: "אזנו את הטבעת" },
      text: {
        en: "With Doppler off both sides of the disk shine alike. The lopsided glow of real images comes from the speed of the gas.",
        he: "בלי דופלר שני צידי הדיסקה זוהרים באותה מידה. הזוהר הלא סימטרי בתמונות האמיתיות נובע ממהירות הגז.",
      },
      state: { doppler: false },
    },
  ],
  how: [
    {
      title: { en: "Why there is a dark shadow", he: "למה יש צל כהה" },
      text: {
        en: "Nothing that crosses the event horizon comes back, light included. The dark disc you see is wider than the horizon, though. Light passing within about 2.6 horizon radii of the centre is bent so strongly that it falls in, so no light reaches you from that part of the sky. This wider dark region is the shadow, and it is what the Event Horizon Telescope photographed.",
        he: "שום דבר שחוצה את אופק האירועים לא חוזר, גם לא אור. אבל העיגול הכהה שאתם רואים רחב יותר מהאופק. אור שמכוון לעבור במרחק של עד כ־2.6 רדיוסי אופק מהמרכז מתעקם כל כך עד שהוא נופל פנימה, ולכן שום אור לא מגיע אליכם מהחלק הזה של השמיים. האזור הכהה והרחב הזה הוא הצל, ואותו צילם טלסקופ אופק האירועים.",
      },
    },
    {
      title: { en: "The photon ring", he: "טבעת הפוטונים" },
      text: {
        en: "At 1.5 horizon radii light can circle the hole. The orbit is unstable: the smallest nudge sends a photon in or out. Light that went part of the way round before escaping piles up in a thin bright ring at the edge of the shadow.",
        he: "במרחק של 1.5 רדיוסי אופק אור יכול להקיף את החור. המסלול הזה לא יציב: הסטה זעירה שולחת את הפוטון פנימה או החוצה. אור שעבר חלק מהסיבוב לפני שנמלט מצטבר בטבעת דקה ובהירה בשפת הצל.",
      },
    },
    {
      title: { en: "Why the disk looks folded", he: "למה הדיסקה נראית מקופלת" },
      text: {
        en: "The disk is flat, like the rings of Saturn. Light from its far side leaves upwards or downwards, is bent over the hole and reaches your eye from above and below. You see the back of the disk and its front at the same time.",
        he: "הדיסקה שטוחה, כמו הטבעות של שבתאי. אור מהצד הרחוק שלה יוצא למעלה או למטה, מתעקם מעל החור ומגיע אליכם מלמעלה ומלמטה. כך רואים את גב הדיסקה ואת חזיתה בו־זמנית.",
      },
    },
    {
      title: { en: "Orbits near the hole", he: "מסלולים קרוב לחור" },
      text: {
        en: "Far away, orbits look like the ellipses of Kepler, slowly turning. Closer in they change. Inside three horizon radii no circular orbit is stable, and a particle there spirals in. A clock on that innermost orbit runs at about 71% of the rate of a clock far away: part of the difference comes from gravity and part from the speed of the orbit.",
        he: "רחוק מהחור המסלולים דומים לאליפסות של קפלר, שמסתובבות לאט. קרוב יותר הם משתנים. בתוך שלושה רדיוסי אופק אין מסלול מעגלי יציב, וחלקיק שנמצא שם נופל פנימה בספירלה. שעון על המסלול הפנימי הזה מתקתק בקצב של כ־71% מהקצב של שעון רחוק: חלק מההפרש בא מהכבידה, וחלק ממהירות ההקפה.",
      },
    },
    {
      title: { en: "What the model leaves out", he: "מה המודל לא כולל" },
      text: {
        en: "This black hole does not spin and its disk is thin. Real ones spin, which drags space round with them and shifts the shadow to one side. The gas here is a drawing of a glowing disk, not a simulation of plasma.",
        he: "החור השחור הזה לא מסתובב, והדיסקה שלו דקה. חורים שחורים אמיתיים מסתובבים, גוררים איתם את המרחב ומסיטים את הצל הצידה. הגז כאן הוא ציור של דיסקה זוהרת, לא סימולציה של פלזמה.",
      },
    },
  ],
  controls: [
    { en: "Drag to turn the view, scroll or pinch to zoom.", he: "גררו כדי לסובב את המבט, גללו או צבטו כדי להתקרב." },
    { en: "Tap the disk to drop a particle on a circular orbit.", he: "הקישו על הדיסקה כדי להניח חלקיק במסלול מעגלי." },
    { en: "Switch Drag to Throw and fling a particle; the dotted line shows its path.", he: "העבירו את הגרירה למצב זריקה והעיפו חלקיק; הקו המקווקו מראה את מסלולו." },
    { en: "Turn lensing, Doppler and redshift on or off to see what each one adds.", he: "כבו והדליקו עידוש, דופלר והסחה לאדום כדי לראות מה כל אחד מוסיף." },
  ],
  faq: [
    {
      q: { en: "Is this what a black hole really looks like?", he: "ככה באמת נראה חור שחור?" },
      a: {
        en: "The bending of light, the shadow and the ring follow the equations of general relativity for a black hole that does not spin. The colours and the texture of the gas are chosen for clarity: telescopes have only seen a blurred ring in radio waves.",
        he: "עיקום האור, הצל והטבעת נובעים ממשוואות היחסות הכללית לחור שחור שאינו מסתובב. הצבעים והמרקם של הגז נבחרו כדי שיהיה ברור: טלסקופים ראו עד היום רק טבעת מטושטשת בגלי רדיו.",
      },
    },
    {
      q: { en: "Would a black hole suck in everything around it?", he: "האם חור שחור שואב כל מה שסביבו?" },
      a: {
        en: "No. From far away it pulls like any other body of the same mass. If the Sun became a black hole, Earth would keep its orbit. Only close in, within a few horizon radii, do stable orbits end.",
        he: "לא. ממרחק גדול הוא מושך כמו כל גוף אחר באותה מסה. אילו השמש הפכה לחור שחור, כדור הארץ היה נשאר במסלולו. רק קרוב מאוד, במרחק של כמה רדיוסי אופק, נגמרים המסלולים היציבים.",
      },
    },
    {
      q: { en: "How big is a black hole?", he: "כמה גדול חור שחור?" },
      a: {
        en: "The size of the horizon grows in step with the mass: about 3 km of radius for each solar mass. Cygnus X-1, with 21 Suns, is about 125 km across. M87*, with 6.5 billion, is wider than the orbit of Neptune.",
        he: "גודל האופק גדל ביחס ישר למסה: כ־3 ק״מ רדיוס לכל מסת שמש. ברבור ⁦X-1⁩, עם מסה של 21 שמשות, הוא ברוחב של כ־125 ק״מ. ⁦M87*⁩, עם 6.5 מיליארד, רחב יותר ממסלולו של נפטון.",
      },
    },
    {
      q: { en: "Do I need to install anything?", he: "צריך להתקין משהו?" },
      a: {
        en: "No. It runs in the browser on a computer or a phone, is free and needs no account. The iPhone and iPad app has it too.",
        he: "לא. הוא רץ בדפדפן במחשב או בטלפון, בחינם ובלי חשבון. הוא נמצא גם באפליקציה לאייפון ולאייפד.",
      },
    },
  ],
};
