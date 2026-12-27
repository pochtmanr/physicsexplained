import type { PlaygroundPage } from "./types";

export const wormhole: PlaygroundPage = {
  seoTitle: {
    en: "Wormhole Simulator: Fly Through One in 3D, Free Online",
    he: "סימולטור חור תולעת בתלת־ממד: טוסו דרכו, חינם",
  },
  seoDescription: {
    en: "Fly through a wormhole in this free 3D simulator. Adjust the tunnel length, trace bending light over a city and explore the shape of space.",
    he: "טוסו דרך חור תולעת בסימולטור תלת־ממדי חינמי. שנו את אורך המנהרה, עקבו אחרי קרני אור שמתעקמות מעל עיר וחקרו את צורת המרחב.",
  },
  tagline: { en: "3D wormhole simulator", he: "סימולטור חור תולעת בתלת־ממד" },
  line: { en: "Fly through to another sky.", he: "טוסו אל שמיים אחרים." },
  summary: {
    en: "An eight-chapter story takes you through a wormhole and out under another sky. Change the tunnel length and lensing width, then compare the view from inside with the shape of space and the paths of light over a city.",
    he: "סיפור בשמונה פרקים לוקח אתכם דרך חור תולעת אל שמיים אחרים. שנו את אורך המנהרה ואת רוחב העידוש, ואז השוו בין המבט מבפנים, צורת המרחב ומסלולי האור מעל עיר.",
  },
  tries: [
    {
      id: "through",
      title: { en: "Fly through", he: "טוסו דרכו" },
      text: {
        en: "The sixth chapter of the story is one unbroken flight. In the middle of the throat the view turns sideways, and at the end it looks back at home.",
        he: "הפרק השישי בסיפור הוא טיסה אחת רצופה. באמצע הגרון המבט פונה הצידה, ובסוף הוא חוזר ומביט הביתה.",
      },
      state: { mode: "story", chapter: 6 },
    },
    {
      id: "one-planet",
      title: { en: "See one planet many times", he: "ראו כוכב לכת אחד כמה פעמים" },
      text: {
        en: "A single blue planet stands on our side. Go round the mouth until the planet is behind it, and its images close into a ring.",
        he: "כוכב לכת כחול אחד עומד בצד שלנו. הקיפו את הפתח עד שכוכב הלכת יהיה מאחוריו, והתמונות שלו ייסגרו לטבעת.",
      },
      state: { mode: "explore", width: 0.43, l: 6, markers: true },
    },
    {
      id: "long-tunnel",
      title: { en: "Stretch the tunnel", he: "מתחו את המנהרה" },
      text: {
        en: "This tunnel is six throat radii long. The far mouth is small, and copies of the other sky are stacked round it.",
        he: "אורך המנהרה הזאת שישה רדיוסי גרון. הפתח הרחוק קטן, ועותקים של השמיים האחרים נערמים סביבו.",
      },
      state: { mode: "explore", length: 6, width: 0.12, l: 6, rings: true },
    },
    {
      id: "city",
      title: { en: "Trace light over the city", he: "עקבו אחר האור מעל העיר" },
      text: {
        en: "Orbit the mouth and follow the paths to the glowing rooftop. Switch to Overhead and compare how sharply the blue and gold rays bend.",
        he: "הקיפו את הפתח ועקבו אחר המסלולים עד לגג המואר. עברו למבט מלמעלה והשוו את העיקול של הקרניים הכחולות והזהובות.",
      },
      state: { mode: "explore", view: "outside", width: 0.9, inset: false },
    },
  ],
  how: [
    {
      title: { en: "Why the mouth is a ball", he: "למה הפתח הוא כדור" },
      text: {
        en: "A hole in a sheet of paper is a circle, because paper has two dimensions. Space has three, so the way into a wormhole is a sphere. You can walk right round it and enter from any side. What you see in it is the light that comes through from the other side.",
        he: "חור בדף נייר הוא מעגל, כי לנייר יש שני ממדים. למרחב יש שלושה, ולכן הכניסה לחור תולעת היא כדור. אפשר להקיף אותו ולהיכנס מכל צד. מה שרואים בתוכו הוא האור שמגיע מהצד השני.",
      },
    },
    {
      title: { en: "How the picture is made", he: "איך התמונה נוצרת" },
      text: {
        en: "For each direction you can look in, the simulation follows light backwards from your eye along its path in curved space, until it reaches one of the two skies. Light aimed close enough to the centre goes through; the rest is bent and stays on your side. At the border between them light winds round the throat, and that is where the repeated images are.",
        he: "לכל כיוון שאליו אפשר להסתכל, הסימולציה עוקבת אחרי האור לאחור, מהעין שלכם ולאורך מסלולו במרחב העקום, עד שהוא מגיע לאחד משני השמיים. אור שמכוון קרוב מספיק למרכז עובר; השאר מתעקם ונשאר בצד שלכם. בגבול ביניהם האור מתפתל סביב הגרון, ושם נמצאות התמונות החוזרות.",
      },
    },
    {
      title: { en: "The funnel drawing", he: "ציור המשפך" },
      text: {
        en: "The funnel shows a slice through the middle of the wormhole, bent so that distances along it are right. The surface is the space. The dimension it is bent into is only there to draw it. Light rays drawn on the funnel show why one thing can be seen in several places.",
        he: "המשפך מראה חתך דרך אמצע חור התולעת, מכופף כך שהמרחקים לאורכו נכונים. המשטח הוא המרחב. הממד שאליו הוא מתכופף קיים רק לצורך הציור. קרני אור שמצוירות על המשפך מראות למה אפשר לראות דבר אחד בכמה מקומות.",
      },
    },
    {
      title: { en: "What keeps it open", he: "מה מחזיק אותו פתוח" },
      text: {
        en: "Light rays that go in come closer together, and rays that come out spread apart. Gravity of ordinary matter can only draw rays together. So the throat needs matter whose energy density and pressure add up to less than zero, called exotic matter. Quantum physics allows tiny amounts of negative energy, but nobody knows whether enough could ever be gathered.",
        he: "קרני אור שנכנסות מתקרבות זו לזו, וקרניים שיוצאות מתפזרות. הכבידה של חומר רגיל יכולה רק לקרב קרניים. לכן הגרון דורש חומר שסכום צפיפות האנרגיה והלחץ שלו קטן מאפס, והוא נקרא חומר אקזוטי. הפיזיקה הקוונטית מאפשרת כמויות זעירות של אנרגיה שלילית, אבל איש לא יודע אם אפשר לאסוף מספיק ממנה.",
      },
    },
    {
      title: { en: "The view above the city", he: "המבט מעל העיר" },
      text: {
        en: "The fictional city gives a sense of scale for a throat one kilometre in radius. Light that passes closer to the mouth bends more strongly. The coloured lines show those paths, with distances near the mouth compressed to fit curved space into the drawing.",
        he: "העיר הבדויה ממחישה את גודלו של גרון ברדיוס קילומטר אחד. אור שחולף קרוב יותר לפתח מתעקם יותר. הקווים הצבעוניים מראים את המסלולים האלה. כדי להציג את המרחב העקום בציור, המרחקים ליד הפתח מכווצים.",
      },
    },
    {
      title: { en: "What the model leaves out", he: "מה המודל לא כולל" },
      text: {
        en: "The shapes are chosen first, and the matter they need is worked out from them. Whether such a wormhole would be stable is another question, and the simulation does not answer it. It shows you at rest at each point of the way, without the changes of colour that come with speed. The skies and planets are real pictures and maps, chosen for the view.",
        he: "קודם בוחרים את הצורה, וממנה מחשבים את החומר הדרוש. האם חור תולעת כזה היה יציב זו שאלה אחרת, והסימולציה לא עונה עליה. היא מראה אתכם במנוחה בכל נקודה בדרך, בלי שינויי הצבע שמגיעים עם המהירות. השמיים וכוכבי הלכת הם תמונות ומפות אמיתיות, שנבחרו בשביל המראה.",
      },
    },
  ],
  controls: [
    { en: "The story plays by itself. Pause it, move the slider or pick a chapter; Explore freely gives you all the controls.", he: "הסיפור מתנגן לבד. השהו אותו, הזיזו את המחוון או בחרו פרק; חקירה חופשית נותנת לכם את כל הבקרות." },
    { en: "Drag to go round the wormhole or to look around. Scroll or pinch to move the way you look, right through to the other side.", he: "גררו כדי להקיף את חור התולעת או להסתכל סביב. גללו או צבטו כדי לנוע לכיוון המבט, ועד לצד השני." },
    { en: "Tap the small picture to swap it with the large one: your eyes, the shape, or light seen from outside.", he: "הקישו על התמונה הקטנה כדי להחליף אותה עם הגדולה: מבט מהעיניים, הצורה, או האור מבחוץ." },
    { en: "Our side, Throat and Other side fly you there. On the other side, Fly home brings you back. Press H to hide every control.", he: "הצד שלנו, הגרון והצד השני מטיסים אתכם לשם. בצד השני, ״לטוס הביתה״ מחזיר אתכם. הקישו H כדי להסתיר את כל הבקרות." },
  ],
  faq: [
    {
      q: { en: "Do wormholes exist?", he: "האם חורי תולעת קיימים?" },
      a: {
        en: "Nobody has ever seen one. Einstein's equations allow their shape, but one that stays open would need exotic matter, and no way of making it in the amounts needed is known.",
        he: "איש לא ראה אחד מעולם. משוואות איינשטיין מתירות את הצורה שלהם, אבל חור תולעת שנשאר פתוח היה דורש חומר אקזוטי, ולא ידועה דרך ליצור אותו בכמות הדרושה.",
      },
    },
    {
      q: { en: "Is this the wormhole from Interstellar?", he: "זה חור התולעת מ״בין כוכבים״?" },
      a: {
        en: "It has the same shape. The film's team published their formula and the numbers they used, and the simulation starts with them. The skies here are different: a map of the Milky Way and a Hubble picture of the Carina Nebula.",
        he: "הצורה זהה. צוות הסרט פרסם את הנוסחה ואת המספרים שבהם השתמש, והסימולציה מתחילה מהם. השמיים כאן אחרים: מפה של שביל החלב ותמונה של ערפילית קארינה מטלסקופ האבל.",
      },
    },
    {
      q: { en: "What is the difference between a wormhole and a black hole?", he: "מה ההבדל בין חור תולעת לחור שחור?" },
      a: {
        en: "A black hole has a horizon: whatever crosses it cannot come back. A wormhole that can be crossed has none, so light and travellers pass both ways, and you see through it.",
        he: "לחור שחור יש אופק: מה שחוצה אותו לא יכול לחזור. לחור תולעת שאפשר לעבור בו אין אופק, ולכן אור ונוסעים עוברים בשני הכיוונים, ואפשר לראות דרכו.",
      },
    },
    {
      q: { en: "Can I use it in a video?", he: "אפשר להשתמש בזה בסרטון?" },
      a: {
        en: "Yes. Press H for a view without controls, and record it with a screen recorder. The credits for the pictures are at the end of the side panel. Each chapter plays the same way every time, so you can film it again.",
        he: "כן. הקישו H לתצוגה בלי בקרות, והקליטו עם תוכנה להקלטת מסך. הקרדיטים לתמונות נמצאים בסוף לוח הצד. כל פרק מתנגן בדיוק אותו דבר בכל פעם, כך שאפשר לצלם אותו שוב.",
      },
    },
  ],
};
