import type { PlaygroundPage } from "./types";

export const motionLab: PlaygroundPage = {
  seoTitle: {
    en: "Projectile Motion Simulator with Air Resistance",
    he: "סימולטור תנועת קליע עם התנגדות אוויר",
  },
  seoDescription: {
    en: "Launch a baseball, a shot or a skydiver on Earth, the Moon or Mars, with or without air. See the path, the forces and live graphs. Free and in your browser.",
    he: "שגרו כדור בייסבול, כדור ברזל או צנחן על כדור הארץ, הירח או מאדים, עם אוויר או בלעדיו. ראו את המסלול, הכוחות וגרפים בזמן אמת. חינם, בדפדפן.",
  },
  tagline: { en: "Projectile motion simulator with drag", he: "סימולטור תנועת קליע עם גרר" },
  line: { en: "Launch, fall and slide on three worlds.", he: "שגרו, הפילו והחליקו בשלושה עולמות." },
  summary: {
    en: "Launch a baseball, a shot or a skydiver on Earth, the Moon or Mars, with air or without, and watch the forces, the path and three graphs run together. Then slide a puck over a turning disc and see one motion from outside and from the disc.",
    he: "שגרו כדור בייסבול, כדור ברזל או צנחן על כדור הארץ, על הירח או על מאדים, עם אוויר או בלעדיו, ועקבו יחד אחרי הכוחות, המסלול ושלושה גרפים. אחר כך החליקו דסקית על דיסק מסתובב, וראו תנועה אחת מבחוץ ומתוך הדיסק.",
  },
  tries: [
    {
      id: "home-run",
      title: { en: "See what air costs a home run", he: "ראו כמה האוויר גובה מהום ראן" },
      text: {
        en: "Struck at 46 m/s and 27°, the ball lands after 106 m. Without air it would fly 177 m. Look for the angle that goes farthest in each case.",
        he: "כדור שנחבט ב־⁦46 m/s⁩ ובזווית 27° נוחת אחרי ⁦106 m⁩. בלי אוויר הוא היה מגיע ל־⁦177 m⁩. חפשו בכל מקרה את הזווית שמגיעה הכי רחוק.",
      },
      state: { mode: "launch", speed: 46, angle: 27, height: 1, mass: 0.145, diameter: 0.074, dragCoefficient: 0.35, gravity: "earth", air: "sea", vacuum: true },
    },
    {
      id: "moon-hammer",
      title: { en: "Drop a hammer on the Moon", he: "הפילו פטיש על הירח" },
      text: {
        en: "Apollo 15, 1971. Bring the mass down to 3 g, a large feather: the fall still takes 1.41 s. Then try both on Earth, in air.",
        he: "אפולו 15, 1971. הורידו את המסה ל־⁦3 g⁩, נוצה גדולה: הנפילה עדיין נמשכת ⁦1.41 s⁩. אחר כך נסו את שתיהן על כדור הארץ, באוויר.",
      },
      state: { mode: "launch", speed: 0, angle: 0, height: 1.6, mass: 1.32, diameter: 0.1, dragCoefficient: 1, gravity: "moon", air: "none" },
    },
    {
      id: "skydiver",
      title: { en: "Reach terminal velocity", he: "הגיעו למהירות הסופית" },
      text: {
        en: "A spread-out skydiver stops speeding up at about 44 m/s. Watch the drag arrow grow until it matches the weight.",
        he: "צנחן פרוש מפסיק להאיץ בכ־⁦44 m/s⁩. ראו את חץ הגרר גדל עד שהוא משתווה למשקל.",
      },
      state: { mode: "launch", speed: 0, angle: 0, height: 1000, mass: 85, diameter: 0.944, dragCoefficient: 1, gravity: "earth", air: "sea", pace: "4" },
    },
    {
      id: "carousel",
      title: { en: "Throw across a merry-go-round", he: "זרקו על פני קרוסלה" },
      text: {
        en: "The puck is pushed straight at the centre and misses it by 56 cm. From outside its path is a straight line; from the disc it curves.",
        he: "הדסקית נדחפת ישר אל המרכז ומחמיצה אותו ב־⁦56 cm⁩. מבחוץ המסלול הוא קו ישר; מתוך הדיסק הוא מתעקל.",
      },
      state: { mode: "turntable", disc: 1.5, start: 0.9, push: 3, heading: 180, spin: 2.64, sense: "ccw" },
    },
  ],
  how: [
    {
      title: { en: "Two forces, one path", he: "שני כוחות, מסלול אחד" },
      text: {
        en: "Once a ball has left the hand, only its weight and the drag of the air act on it. Their sum divided by the mass is the acceleration. The simulation does this over and over in small steps, and the arrows show the forces at each moment.",
        he: "אחרי שהכדור עזב את היד פועלים עליו רק המשקל שלו והגרר של האוויר. הסכום שלהם חלקי המסה הוא התאוצה. הסימולציה מחשבת זאת שוב ושוב בצעדים קטנים, והחצים מראים את הכוחות בכל רגע.",
      },
    },
    {
      title: { en: "Without air", he: "בלי אוויר" },
      text: {
        en: "In a vacuum the sideways speed never changes and the downward speed grows by the same amount each second, so the path is a parabola. On flat ground 45° goes farthest. Mass drops out completely: a hammer and a feather let go together land together, as David Scott showed on the Moon.",
        he: "בריק המהירות האופקית לא משתנה, והמהירות כלפי מטה גדלה באותה מידה בכל שנייה, ולכן המסלול הוא פרבולה. על קרקע ישרה 45° מגיעים הכי רחוק. המסה מצטמצמת לגמרי: פטיש ונוצה שמשתחררים יחד נוחתים יחד, כפי שהראה דייוויד סקוט על הירח.",
      },
    },
    {
      title: { en: "With air", he: "עם אוויר" },
      text: {
        en: "Drag points against the motion and grows with the square of the speed. It shortens the flight, makes the way down steeper than the way up and lowers the best angle below 45°. Light, wide things suffer most. A heavy shot loses only 15 cm of a 21 m throw, while a baseball loses about 40% of its distance.",
        he: "הגרר פועל נגד כיוון התנועה וגדל עם ריבוע המהירות. הוא מקצר את המעוף, הופך את הירידה לתלולה יותר מהעלייה ומוריד את הזווית הטובה ביותר אל מתחת ל־45°. גופים קלים ורחבים נפגעים יותר. כדור ברזל כבד מאבד רק ⁦15 cm⁩ מהדיפה של ⁦21 m⁩, וכדור בייסבול מאבד כ־40% מהמרחק.",
      },
    },
    {
      title: { en: "Terminal velocity", he: "מהירות סופית" },
      text: {
        en: "A falling body speeds up until drag equals weight. From then on the forces cancel and the speed stays the same. On the graphs the velocity curve flattens and the acceleration falls to zero.",
        he: "גוף נופל מאיץ עד שהגרר שווה למשקל. מאותו רגע הכוחות מתקזזים והמהירות נשארת קבועה. בגרפים עקומת המהירות מתיישרת והתאוצה יורדת לאפס.",
      },
    },
    {
      title: { en: "One motion seen from a turning disc", he: "תנועה אחת מתוך דיסק מסתובב" },
      text: {
        en: "Seen from outside, a puck sliding without friction goes straight. Someone riding the disc sees it curve and needs two extra forces to explain that: the centrifugal force, pointing outwards, and the Coriolis force, at right angles to the motion. The same Coriolis force makes storms turn on the turning Earth.",
        he: "במבט מבחוץ דסקית שמחליקה בלי חיכוך נעה ישר. מי שיושב על הדיסק רואה אותה מתעקלת וצריך עוד שני כוחות כדי להסביר זאת: הכוח הצנטריפוגלי, שפונה החוצה, וכוח קוריוליס, שניצב לתנועה. אותו כוח קוריוליס גורם לסערות להסתובב על כדור הארץ המסתובב.",
      },
    },
  ],
  controls: [
    { en: "Set speed, angle, height, mass and size, then press play.", he: "קבעו מהירות, זווית, גובה, מסה וגודל, ולחצו על הפעלה." },
    { en: "Choose Earth, the Moon or Mars, and air or none.", he: "בחרו כדור הארץ, ירח או מאדים, עם אוויר או בלי." },
    { en: "Turn on the path without air to compare the two.", he: "הפעילו את המסלול בלי אוויר כדי להשוות." },
    { en: "Switch to Disc for the turning platform.", he: "עברו למצב דיסק כדי להגיע למשטח המסתובב." },
  ],
  faq: [
    {
      q: { en: "Is 45° always the best launch angle?", he: "האם 45° היא תמיד הזווית הטובה ביותר?" },
      a: {
        en: "Only without air and when the landing is at the height of the launch. Drag lowers the best angle, and so does releasing the body above the ground, as a shot-putter does.",
        he: "רק בלי אוויר, וכשהנחיתה בגובה השיגור. גרר מוריד את הזווית הטובה ביותר, וכך גם שחרור מעל הקרקע, כמו בהדיפת כדור ברזל.",
      },
    },
    {
      q: { en: "Do heavier objects fall faster?", he: "האם גופים כבדים נופלים מהר יותר?" },
      a: {
        en: "Not in a vacuum. In air a heavier body of the same size and shape does fall faster, because the same drag slows it less.",
        he: "לא בריק. באוויר גוף כבד יותר באותו גודל ובאותה צורה אכן נופל מהר יותר, כי אותו גרר מאט אותו פחות.",
      },
    },
    {
      q: { en: "Does the simulation include spin?", he: "האם הסימולציה כוללת סחרור?" },
      a: {
        en: "No. A real ball with backspin gets lift and flies farther. For the baseball here, a published calculation gives 102 m without spin and 122 m with it.",
        he: "לא. כדור אמיתי עם סחרור לאחור מקבל עילוי ועף רחוק יותר. עבור כדור הבייסבול שכאן, חישוב שפורסם נותן ⁦102 m⁩ בלי סחרור ו־⁦122 m⁩ איתו.",
      },
    },
  ],
};
