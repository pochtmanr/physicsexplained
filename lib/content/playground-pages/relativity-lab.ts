import type { PlaygroundPage } from "./types";

export const relativityLab: PlaygroundPage = {
  seoTitle: {
    en: "Special Relativity Simulator: Time Dilation, Light Clock",
    he: "סימולטור יחסות פרטית: התארכות הזמן ושעון אור",
  },
  seoDescription: {
    en: "See special relativity happen: Einstein's train, lightning strikes, a live spacetime diagram and light clocks that show time dilation. Free, in your browser.",
    he: "ראו את היחסות הפרטית בפעולה: הרכבת של איינשטיין, פגיעות ברק, דיאגרמת מרחב־זמן חיה ושעוני אור שמראים את התארכות הזמן. חינם, בדפדפן ובלי הרשמה.",
  },
  tagline: { en: "Special relativity simulator", he: "סימולטור יחסות פרטית" },
  line: { en: "Lightning, trains and moving clocks.", he: "ברקים, רכבות ושעונים בתנועה." },
  summary: {
    en: "Let lightning strike twice and watch the same light from the platform and from the train, with a spacetime diagram running beside them. Then send one light clock past another, and see why moving clocks tick slowly and moving lengths shrink.",
    he: "תנו לברק לפגוע פעמיים וראו את אותו אור מהרציף ומהרכבת, עם דיאגרמת מרחב־זמן לצידם. אחר כך שלחו שעון אור אחד על פני אחר, וראו מדוע שעונים נעים מתקתקים לאט וגופים נעים מתכווצים.",
  },
  tries: [
    {
      id: "train",
      title: { en: "Strike Einstein's train", he: "הכו ברק ברכבת של איינשטיין" },
      text: {
        en: "Two strikes at the same moment on the platform. On the train, at 0.6 of light speed, the front one comes 1.20 µs earlier.",
        he: "שתי פגיעות באותו רגע על הרציף. ברכבת, במהירות של 0.6 ממהירות האור, הפגיעה הקדמית קורית ⁦1.20 µs⁩ קודם.",
      },
      state: { mode: "frames", beta: 0.6, separation: 480, delay: 0, theory: "einstein" },
    },
    {
      id: "galileo",
      title: { en: "Switch to Galileo's rules", he: "עברו לכללים של גלילאו" },
      text: {
        en: "Now everyone agrees on what is simultaneous, but light no longer has one speed. Compare the two pictures.",
        he: "עכשיו כולם מסכימים מה בו־זמני, אבל לאור כבר אין מהירות אחת. השוו בין שתי התמונות.",
      },
      state: { mode: "frames", beta: 0.6, separation: 480, delay: 0, theory: "galileo" },
    },
    {
      id: "muons",
      title: { en: "Ride with a muon", he: "רכבו עם מיואון" },
      text: {
        en: "At 0.9952 of light speed its clock runs about ten times slower than ours. That is how muons from high in the air reach the ground.",
        he: "ב־0.9952 ממהירות האור השעון שלו הולך לאט פי עשרה בערך מהשעון שלנו. כך מיואונים מגובה רב מגיעים עד הקרקע.",
      },
      state: { mode: "clock", clockBeta: 0.9952 },
    },
    {
      id: "contraction",
      title: { en: "Break the second arm", he: "שברו את הזרוע השנייה" },
      text: {
        en: "Here the arm along the motion is not contracted, and its flash comes back late. Turn contraction on and both arms tick together.",
        he: "כאן הזרוע שלאורך התנועה לא מתכווצת, וההבזק שלה חוזר באיחור. הפעילו את ההתכווצות, ושתי הזרועות מתקתקות יחד.",
      },
      state: { mode: "clock", clockBeta: 0.6, lying: true, contracted: false },
    },
  ],
  how: [
    {
      title: { en: "Two assumptions", he: "שתי הנחות" },
      text: {
        en: "Einstein's theory of 1905 rests on two statements. The laws of physics are the same for everyone who moves steadily, and light in a vacuum has the same speed c for all of them. Everything in this lab follows from holding on to both.",
        he: "התורה של איינשטיין מ־1905 נשענת על שתי קביעות. חוקי הפיזיקה זהים לכל מי שנע בקצב קבוע, ולאור בריק יש אותה מהירות ⁦c⁩ בעיני כולם. כל מה שקורה במעבדה הזאת נובע מכך שלא מוותרים על אף אחת מהן.",
      },
    },
    {
      title: { en: "At the same time, for whom?", he: "באותו זמן, בעיני מי?" },
      text: {
        en: "Lightning strikes both ends of a stretch of track. The person midway between the marks sees both flashes together and calls the strikes simultaneous. The passenger midway between the same strikes on the train meets the light from the front first. For the passenger, too, light moves at c in both directions, so the front strike must have happened first. Neither is wrong: whether two distant events are simultaneous depends on the frame.",
        he: "ברק פוגע בשני קצות של קטע מסילה. מי שעומד באמצע בין הסימנים רואה את שני ההבזקים יחד ואומר שהפגיעות היו בו־זמניות. הנוסע שנמצא ברכבת באמצע בין אותן פגיעות פוגש קודם את האור מהחזית. גם בעיני הנוסע האור נע במהירות ⁦c⁩ לשני הכיוונים, ולכן הפגיעה בחזית בהכרח קרתה קודם. אף אחד לא טועה: השאלה אם שני אירועים רחוקים הם בו־זמניים תלויה במערכת הייחוס.",
      },
    },
    {
      title: { en: "Why a moving clock runs slowly", he: "למה שעון נע הולך לאט" },
      text: {
        en: "In a light clock a flash bounces between two mirrors, and each return is one tick. When the clock moves past you, the flash follows a slanted, longer path. Its speed is still c, so the tick takes longer. At 0.6c the factor is 1.25, at 0.9952c about 10. The effect goes both ways: each clock sees the other run slowly.",
        he: "בשעון אור הבזק קופץ בין שתי מראות, וכל חזרה היא תקתוק אחד. כשהשעון חולף על פניכם, ההבזק עובר במסלול אלכסוני וארוך יותר. המהירות שלו היא עדיין ⁦c⁩, ולכן התקתוק נמשך יותר זמן. ב־⁦0.6c⁩ היחס הוא 1.25, וב־⁦0.9952c⁩ הוא כ־10. זה פועל לשני הכיוונים: כל שעון רואה את האחר הולך לאט.",
      },
    },
    {
      title: { en: "Why moving lengths shrink", he: "למה אורכים נעים מתכווצים" },
      text: {
        en: "Lay a second arm along the direction of motion. For both arms to tick together, as they do for someone riding with the clock, the moving arm must be shorter by the same factor. Michelson and Morley compared light along two such arms in 1887 and found no difference.",
        he: "הניחו זרוע שנייה לאורך כיוון התנועה. כדי ששתי הזרועות יתקתקו יחד, כפי שהן עושות בעיני מי שנוסע עם השעון, הזרוע הנעה חייבת להיות קצרה יותר באותו יחס. מייקלסון ומורלי השוו אור בשתי זרועות כאלה ב־1887 ולא מצאו הבדל.",
      },
    },
  ],
  controls: [
    { en: "Set the train's speed and the distance and time between the strikes.", he: "קבעו את מהירות הרכבת ואת המרחק והזמן בין הפגיעות." },
    { en: "Choose Einstein's or Galileo's rules.", he: "בחרו בכללים של איינשטיין או של גלילאו." },
    { en: "Switch to Clock and pick which clock you watch from.", he: "עברו למצב שעון ובחרו מאיזה שעון לצפות." },
    { en: "Play, pause and scrub through the run.", he: "הפעילו, השהו וגררו לאורך הזמן." },
  ],
  faq: [
    {
      q: { en: "Is time dilation real or just an appearance?", he: "האם התארכות הזמן אמיתית או רק נראית כך?" },
      a: {
        en: "It is real and measured. In 1963 Frisch and Smith counted 412 muons an hour near sea level where about 27 were expected without it. Clocks flown on airliners in 1971 also came back changed.",
        he: "היא אמיתית ונמדדת. ב־1963 ספרו פריש וסמית׳ 412 מיואונים בשעה קרוב לגובה פני הים, במקום שבו היו צפויים בלעדיה כ־27. גם שעונים שהוטסו במטוסי נוסעים ב־1971 חזרו שונים.",
      },
    },
    {
      q: { en: "How can each clock be slower than the other?", he: "איך כל שעון יכול להיות איטי מהאחר?" },
      a: {
        en: "Comparing clocks at a distance needs a shared idea of now, and the two do not share one. To compare them side by side twice, one must turn round, and then the situation is no longer the same for both.",
        he: "כדי להשוות שעונים ממרחק צריך הסכמה על מה קורה עכשיו, ולשניים אין הסכמה כזאת. כדי להשוות אותם זה לצד זה פעמיים, אחד מהם חייב להסתובב ולחזור, ואז המצב כבר לא זהה לשניהם.",
      },
    },
    {
      q: { en: "Does this include gravity?", he: "האם זה כולל כבידה?" },
      a: {
        en: "No. This is special relativity, for steady motion without gravity. For gravity's effect on light and clocks, open the Black Hole playground.",
        he: "לא. זו יחסות פרטית, לתנועה קבועה בלי כבידה. כדי לראות איך הכבידה משפיעה על אור ועל שעונים, פתחו את סימולציית החור השחור.",
      },
    },
  ],
};
