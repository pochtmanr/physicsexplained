import type { PlaygroundPage } from "./types";

export const orbitalMechanics: PlaygroundPage = {
  seoTitle: {
    en: "Gravity Simulator: Three-Body Problem and Orbits Online",
    he: "סימולטור כבידה: בעיית שלושת הגופים ומסלולים אונליין",
  },
  seoDescription: {
    en: "A free gravity simulator in your browser. Launch planets and stars, watch the three-body problem turn chaotic, and see bodies orbit, merge or shatter.",
    he: "סימולטור כבידה חינמי בדפדפן. שגרו כוכבי לכת וכוכבים, ראו איך בעיית שלושת הגופים נעשית כאוטית, ועקבו אחרי גופים שמקיפים, מתמזגים או מתנפצים.",
  },
  tagline: { en: "Gravity and three-body simulator", he: "סימולטור כבידה ושלושה גופים" },
  line: { en: "Launch bodies and watch gravity work.", he: "שגרו גופים וראו את הכבידה פועלת." },
  summary: {
    en: "Drop a body into empty space, drag it to give it a push and let gravity do the rest. Start from eight ready systems, from a tidy inner solar system to three bodies whose dance no formula predicts.",
    he: "הניחו גוף בחלל ריק, גררו אותו כדי לתת לו דחיפה, ותנו לכבידה לעשות את השאר. אפשר להתחיל משמונה מערכות מוכנות, ממערכת השמש הפנימית המסודרת ועד שלושה גופים ששום נוסחה כללית לא חוזה את תנועתם.",
  },
  tries: [
    {
      id: "figure-8",
      title: { en: "Break the figure-8", he: "שברו את הספרה 8" },
      text: {
        en: "Three equal masses chase each other along one ∞-shaped track. Drop a small fourth body nearby and see how long the pattern lasts.",
        he: "שלוש מסות שוות רודפות זו אחרי זו על מסלול אחד בצורת ∞. הניחו גוף רביעי קטן בסביבה וראו כמה זמן הדפוס מחזיק.",
      },
      state: { preset: "figure-8" },
    },
    {
      id: "pythagorean",
      title: { en: "Start three bodies from rest", he: "התחילו שלושה גופים ממנוחה" },
      text: {
        en: "Masses 3, 4 and 5 on the corners of a 3-4-5 triangle: Burrau's problem of 1913. A tidy start and a wild ending.",
        he: "מסות 3, 4 ו־5 בפינות של משולש ⁦3-4-5⁩: הבעיה של בוראו מ־1913. התחלה מסודרת, סוף פרוע.",
      },
      state: { preset: "pythagorean" },
    },
    {
      id: "two-suns",
      title: { en: "Give a planet two suns", he: "תנו לכוכב לכת שתי שמשות" },
      text: {
        en: "From far out, two close stars pull like one. Add a second planet closer in and find where its orbit stops being safe.",
        he: "ממרחק גדול שני כוכבים קרובים מושכים כמו אחד. הוסיפו כוכב לכת שני קרוב יותר וגלו היכן המסלול שלו מפסיק להיות בטוח.",
      },
      state: { preset: "binary-star" },
    },
    {
      id: "kepler",
      title: { en: "Race the inner planets", he: "מרוץ כוכבי הלכת הפנימיים" },
      text: {
        en: "Mercury laps the others because it is nearest. Count its turns while Mars makes one.",
        he: "כוכב חמה עוקף את כולם כי הוא הקרוב ביותר. ספרו את הסיבובים שלו בזמן שמאדים משלים אחד.",
      },
      state: { preset: "inner-solar-system" },
    },
  ],
  how: [
    {
      title: { en: "One rule for every body", he: "כלל אחד לכל גוף" },
      text: {
        en: "Each body pulls on every other with Newton's gravity: twice as far, a quarter of the pull. At each small step the simulation adds up all the pulls, changes the speeds and moves the bodies. Nothing else is told what to do. Orbits, slingshots and collisions all come out of that one rule.",
        he: "כל גוף מושך כל גוף אחר בכבידה של ניוטון: מרחק כפול, רבע מהמשיכה. בכל צעד קטן הסימולציה מסכמת את כל המשיכות, משנה את המהירויות ומזיזה את הגופים. אין הוראות נוספות. מסלולים, קלעי כבידה והתנגשויות נובעים כולם מהכלל הזה.",
      },
    },
    {
      title: { en: "Two bodies are easy", he: "שני גופים זה קל" },
      text: {
        en: "Two bodies alone always follow simple curves: a circle or an ellipse if they are bound, an open curve if one is fast enough to escape. Both move round their shared centre of mass, so the heavy one wobbles too. Astronomers find planets of other stars by that wobble.",
        he: "שני גופים לבדם נעים תמיד בעקומות פשוטות: מעגל או אליפסה אם הם קשורים זה לזה, עקומה פתוחה אם אחד מהם מהיר מספיק כדי להימלט. שניהם נעים סביב מרכז המסה המשותף, ולכן גם הכבד מתנדנד מעט. כך אסטרונומים מגלים כוכבי לכת סביב כוכבים אחרים.",
      },
    },
    {
      title: { en: "Three bodies are not", he: "שלושה גופים זה כבר לא" },
      text: {
        en: "Add a third body and there is no general formula. A few special solutions repeat for ever, such as the figure-8 of Chenciner and Montgomery (2000). Most starts are chaotic: a change too small to see soon leads to a different ending. The outcome is fixed by the start, but in practice it cannot be predicted far ahead.",
        he: "הוסיפו גוף שלישי, ואין יותר נוסחה כללית. כמה פתרונות מיוחדים חוזרים על עצמם לנצח, כמו הספרה 8 של שנסינה ומונטגומרי (2000). רוב ההתחלות כאוטיות: שינוי קטן מכדי לראות מוביל מהר לסוף אחר. ההתחלה קובעת את התוצאה, אבל בפועל אי אפשר לחזות אותה הרבה קדימה.",
      },
    },
    {
      title: { en: "When bodies meet", he: "כשגופים נפגשים" },
      text: {
        en: "Speed decides what a collision does. Bodies that simply fall together merge and glow, faster glancing hits scrape past, and violent ones shatter. A light body that comes too close to a heavy one is torn apart by tides, because its near side is pulled harder than its far side.",
        he: "המהירות קובעת מה קורה בהתנגשות. גופים שפשוט נופלים זה אל זה מתמזגים וזוהרים, פגיעות מהירות בזווית משתפשפות וממשיכות, ופגיעות אלימות מנפצות. גוף קל שמתקרב מדי לגוף כבד נקרע בכוחות גאות, כי הצד הקרוב שלו נמשך חזק יותר מהצד הרחוק.",
      },
    },
    {
      title: { en: "About the scale", he: "על קנה המידה" },
      text: {
        en: "Real distances would make every planet too small to see, so sizes, masses and distances are squeezed. The starting speeds are worked out for the squeezed values, so the ready orbits really are stable.",
        he: "במרחקים אמיתיים כל כוכב לכת היה קטן מכדי לראות, ולכן הגדלים, המסות והמרחקים דחוסים. המהירויות ההתחלתיות חושבו לפי הערכים הדחוסים, ולכן המסלולים המוכנים באמת יציבים.",
      },
    },
  ],
  controls: [
    { en: "Click empty space to drop a body.", he: "לחצו על מקום ריק כדי להניח גוף." },
    { en: "Drag a body to fling it: the longer the drag, the faster it goes.", he: "גררו גוף כדי להעיף אותו: גרירה ארוכה יותר, מהירות גבוהה יותר." },
    { en: "Long-press or right-click a body to remove it.", he: "לחיצה ארוכה או קליק ימני על גוף מסירים אותו." },
    { en: "Scroll or pinch to zoom, drag with two fingers to move the view.", he: "גללו או צבטו כדי להתקרב, גררו בשתי אצבעות כדי להזיז את המבט." },
  ],
  faq: [
    {
      q: { en: "What is the three-body problem?", he: "מהי בעיית שלושת הגופים?" },
      a: {
        en: "It is the question of how three bodies move under each other's gravity. For two there is an exact formula; for three there is none that works in general, so the motion has to be computed step by step.",
        he: "זו השאלה איך שלושה גופים נעים בהשפעת הכבידה ההדדית שלהם. לשני גופים יש נוסחה מדויקת; לשלושה אין נוסחה כללית, ולכן צריך לחשב את התנועה צעד אחר צעד.",
      },
    },
    {
      q: { en: "If gravity is chaotic, why is the Solar System stable?", he: "אם הכבידה כאוטית, למה מערכת השמש יציבה?" },
      a: {
        en: "The Sun holds more than 99.8% of the mass and the planets stay well apart, so each one mostly feels the Sun alone. The small pulls between planets still make the far future uncertain, over millions of years and more.",
        he: "השמש מחזיקה יותר מ־99.8% מהמסה, וכוכבי הלכת רחוקים זה מזה, ולכן כל אחד מרגיש בעיקר את השמש. המשיכות הקטנות בין כוכבי הלכת עדיין הופכות את העתיד הרחוק ללא ודאי, בטווח של מיליוני שנים ויותר.",
      },
    },
    {
      q: { en: "Can I share a system I built?", he: "אפשר לשתף מערכת שבניתי?" },
      a: {
        en: "Yes. The link to the simulation holds every body with its mass, place and speed. Copy it from the side panel and it opens the same system for anyone.",
        he: "כן. הקישור לסימולציה שומר כל גוף עם המסה, המיקום והמהירות שלו. העתיקו אותו מהלוח הצדדי, והוא יפתח את אותה מערכת אצל כל אחד.",
      },
    },
  ],
};
