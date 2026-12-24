import type { TermArticle } from "./types";

export const twoPostulates: TermArticle = {
  seo: {
    title: { en: "What Are the Two Postulates of Special Relativity?", he: "מהן שתי הנחות היסוד של תורת היחסות הפרטית?" },
    description: {
      en: "The two postulates of special relativity in plain words, Einstein's own wording of 1905, how each has been tested, and why they seem to contradict.",
      he: "שתי הנחות היסוד של תורת היחסות הפרטית במילים פשוטות: הניסוח של איינשטיין מ־1905, איך בדקו כל אחת מהן, ולמה נדמה שהן סותרות זו את זו.",
    },
  },
  definition: [
    {
      en: "The two postulates are the assumptions on which [[person:albert-einstein|Einstein]] built special relativity in 1905. The first says that the laws of physics are the same in every [[term:inertial-frame|inertial frame]]. The second says that light in empty space always travels at the same speed $c$, whatever the motion of the lamp that sent it.",
      he: "שתי הנחות היסוד הן ההנחות שעליהן בנה [[person:albert-einstein|איינשטיין]] את תורת היחסות הפרטית ב־1905. הראשונה אומרת שחוקי הפיזיקה זהים בכל [[term:inertial-frame|מערכת ייחוס אינרציאלית]]. השנייה אומרת שאור בחלל ריק נע תמיד באותה מהירות $c$, ולא משנה איך נעה המנורה ששלחה אותו.",
    },
    {
      en: "The first is called the *principle of relativity*. It means that no experiment done inside a smoothly moving room can tell you that the room is moving. [[person:galileo-galilei|Galileo]] had described this for falling drops and flying insects in a ship's cabin. Einstein extended it to light and electricity as well.",
      he: "הראשונה נקראת *עקרון היחסות*. המשמעות שלה היא ששום ניסוי שעושים בתוך חדר שנע בתנועה חלקה לא יכול לגלות שהחדר נע. [[person:galileo-galilei|גלילאו]] תיאר את זה עם טיפות נופלות וחרקים מעופפים בתא של ספינה. איינשטיין הרחיב את העיקרון גם לאור ולחשמל.",
    },
    {
      en: "The second is often quoted as “the speed of light is the same for all observers”. That is a true result, but it takes both postulates to reach it. The second alone speaks of the source: a flash from a fast rocket is no faster than one from a street lamp. Add the first, and the same law must hold in the rocket's frame too. So every inertial observer measures $c$.",
      he: "את השנייה מצטטים לעיתים קרובות כך: ״מהירות האור זהה לכל הצופים״. זו תוצאה נכונה, אבל כדי להגיע אליה צריך את שתי ההנחות. השנייה לבדה מדברת על המקור: הבזק מרקטה מהירה אינו מהיר יותר מהבזק של פנס רחוב. הוסיפו את הראשונה, ואותו חוק חייב להתקיים גם במערכת של הרקטה. לכן כל צופה אינרציאלי מודד $c$.",
    },
    {
      scene: "MovingLampScene",
      caption: {
        en: "Light does not gain the speed of its lamp, and a thrown puck does. Two signals leave together, one from a source at rest and one from a source that moves towards the detector. Change what is sent and see which signals arrive together.",
        he: "האור לא מקבל את המהירות של המנורה, ודיסקית שנזרקת כן. שני אותות יוצאים יחד, אחד ממקור שנמצא במנוחה ואחד ממקור שנע לעבר הגלאי. החליפו את מה ששולחים, וראו אילו אותות מגיעים יחד.",
      },
    },
    {
      en: "A puck obeys the rule of everyday life: its speed is that of the throw plus that of the thrower. Sound is different, since it moves at a fixed speed through the air, whatever the source does. Light is like sound in this, but with no air: nothing has ever been found that would play the part of the [[term:aether-luminiferous|aether]].",
      he: "דיסקית מצייתת לכלל של חיי היום־יום: המהירות שלה היא מהירות הזריקה ועוד מהירות הזורק. קול הוא עניין אחר, כי הוא נע במהירות קבועה ביחס לאוויר, ולא משנה מה עושה המקור. האור דומה בזה לקול, אבל בלי אוויר: מעולם לא נמצא דבר שממלא את התפקיד של [[term:aether-luminiferous|האתר]].",
    },
  ],
  sections: [
    {
      title: { en: "Einstein's own words", he: "במילים של איינשטיין" },
      blocks: [
        {
          en: "The postulates stand in the introduction to the paper *On the Electrodynamics of Moving Bodies*, which the journal received on 30 June 1905. They return, numbered, at the start of its second section. In the English translation by Perrett and Jeffery, Einstein raises the principle of relativity “to the status of a postulate” and adds another, “that light is always propagated in empty space with a definite velocity $c$ which is independent of the state of motion of the emitting body”. His own letter for the speed was $V$; the translators wrote $c$.",
          he: "הנחות היסוד מופיעות במבוא למאמר *על האלקטרודינמיקה של גופים נעים*, שהגיע למערכת כתב העת ב־30 ביוני 1905. הן חוזרות, ממוספרות, בתחילת הסעיף השני שלו. בתרגום לאנגלית של ⁦Perrett⁩ ו־⁦Jeffery⁩, שממנו מתורגמים הציטוטים כאן, איינשטיין מעלה את עקרון היחסות ״לדרגת הנחת יסוד״ ומוסיף הנחה נוספת, ״שהאור מתפשט תמיד בחלל ריק במהירות מוגדרת $c$, שאינה תלויה במצב התנועה של הגוף הפולט״. הוא עצמו סימן את המהירות באות $V$; המתרגמים כתבו $c$.",
        },
        {
          en: "He calls the two “only apparently irreconcilable”. The clash is easy to see. If all observers measure the same speed for one flash of light, speeds cannot simply add up. Something in the usual picture of space and time must give way, and Einstein found what it was: the belief that “at the same time” means the same for everybody.",
          he: "לדבריו, השתיים ״רק לכאורה אינן מתיישבות״ זו עם זו. קל לראות איפה ההתנגשות. אם כל הצופים מודדים אותה מהירות לאותו הבזק של אור, מהירויות לא יכולות פשוט להתחבר. משהו בתמונה הרגילה של המרחב והזמן חייב לפנות מקום, ואיינשטיין מצא מהו: האמונה ש״באותו זמן״ פירושו אותו דבר לכולם.",
        },
        {
          en: "What led him there is debated. The paper mentions “unsuccessful attempts” to detect the motion of the Earth through the “light medium”, and does not name [[person:albert-michelson|Michelson]] and [[person:edward-morley|Morley]]. Its opening argument is about a magnet and a coil: the current depends only on their relative motion, but the theory of the time told two different stories about it.",
          he: "מה הביא אותו לשם שנוי במחלוקת. המאמר מזכיר ״ניסיונות כושלים״ לגלות את התנועה של כדור הארץ ביחס ל״תווך של האור״, ולא מזכיר בשמם את [[person:albert-michelson|מייקלסון]] ואת [[person:edward-morley|מורלי]]. הטיעון שפותח אותו עוסק במגנט ובסליל: הזרם תלוי רק בתנועה היחסית שלהם, אבל התאוריה של אותם ימים סיפרה עליו שני סיפורים שונים.",
        },
      ],
    },
    {
      title: { en: "What follows from them", he: "מה נובע מהן" },
      blocks: [
        {
          en: "Two assumptions are enough for all the kinematics of special relativity. The [[term:simultaneity-relative|relativity of simultaneity]], [[term:time-dilation|time dilation]], [[term:length-contraction|length contraction]], the [[term:lorentz-transformation|Lorentz transformation]] and the [[term:velocity-addition-relativistic|addition of velocities]] all come from them by school algebra. The [[term:light-clock|light clock]] shows the shortest route to one of these results, and the [[/play/relativity-lab|relativity lab]] lets you try several.",
          he: "שתי הנחות מספיקות לכל הקינמטיקה של תורת היחסות הפרטית. [[term:simultaneity-relative|יחסיות הבו־זמניות]], [[term:time-dilation|התארכות הזמן]], [[term:length-contraction|התכווצות האורך]], [[term:lorentz-transformation|טרנספורמציית לורנץ]] ו[[term:velocity-addition-relativistic|חיבור המהירויות]] נובעים מהן כולם באלגברה של בית ספר. [[term:light-clock|שעון האור]] מראה את הדרך הקצרה ביותר לאחת התוצאות האלה, וב[[/play/relativity-lab|מעבדת היחסות]] אפשר לנסות כמה מהן.",
        },
        {
          en: "A few further assumptions are made without fuss: that space is the same everywhere and in all directions, and that a clock's rate does not depend on its past. A postulate is not proved. It is judged by its consequences, and they have been tested for more than a century.",
          he: "יש עוד כמה הנחות שמניחים כמעט בלי לומר: שהמרחב זהה בכל מקום ובכל כיוון, ושהקצב של שעון לא תלוי בעבר שלו. הנחת יסוד לא מוכיחים. שופטים אותה לפי התוצאות שלה, ואת אלה בודקים כבר יותר ממאה שנה.",
        },
      ],
    },
    {
      title: { en: "How the second postulate was tested", he: "איך בדקו את ההנחה השנייה" },
      blocks: [
        {
          en: "In 1908 Walther Ritz proposed that light does take on the speed of its source, as a puck does. That would have explained why no aether wind was found, without touching space and time. In 1913 Willem de Sitter pointed out that the stars rule it out.",
          he: "ב־1908 הציע ולטר ריץ שהאור דווקא כן מקבל את מהירות המקור שלו, כמו דיסקית. כך היה אפשר להסביר למה לא נמצאה רוח האתר, בלי לגעת במרחב ובזמן. ב־1913 הראה וילם דה סיטר שהכוכבים שוללים את זה.",
        },
        {
          en: "Take a star that circles a companion. For half of each orbit it comes towards us, and for the other half it moves away. If its light were faster on the approach, the difference would build up over a journey of many years. The quick light would overtake the slow, and the star would seem to move in an absurd way. Such stars are common, and their recorded speeds follow plain orbits.",
          he: "קחו כוכב שמקיף בן לוויה. במשך חצי מכל הקפה הוא מתקרב אלינו, ובחצי השני הוא מתרחק. אילו האור שלו היה מהיר יותר בזמן ההתקרבות, ההפרש היה מצטבר במסע שנמשך שנים רבות. האור המהיר היה עוקף את האיטי, והכוכב היה נראה נע בצורה אבסורדית. כוכבים כאלה נפוצים, והמהירויות שנרשמו אצלם מתאימות למסלולים פשוטים.",
        },
        {
          scene: "DoubleStarLightScene",
          caption: {
            en: "What a circling star would look like if its light took on its speed. Point at the graph to count the images that arrive on one day. Move the star further away, then set the speed of light to a steady c and watch the curve become a plain wave again.",
            he: "כך היה נראה כוכב שמקיף בן לוויה, אילו האור קיבל את מהירותו. הצביעו על הגרף כדי לספור כמה דמויות מגיעות ביום אחד. הרחיקו את הכוכב, ואחר כך קבעו למהירות האור ערך קבוע c וראו איך העקומה חוזרת להיות גל פשוט.",
          },
        },
        {
          en: "There was a gap in the argument. Gas between the stars absorbs and re-emits visible light, and that could wipe out the memory of the source. In 1977 Kenneth Brecher closed it with X-rays, which pass through the gas. If light had the speed $c + kv$, the factor $k$ would have to be less than two parts in a billion.",
          he: "בטיעון הייתה פרצה. הגז שבין הכוכבים בולע אור נראה ופולט אותו מחדש, וכך עלול להימחק הזיכרון של המקור. ב־1977 סגר אותה קנת ברכר בעזרת קרני רנטגן, שעוברות דרך הגז. אילו מהירות האור הייתה $c + kv$, הגורם $k$ היה חייב להיות קטן משני חלקים במיליארד.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "c' = c",
      text: {
        en: "The speed of light in vacuum is the same in every inertial frame. This follows from the two postulates together.",
        he: "מהירות האור בריק זהה בכל מערכת ייחוס אינרציאלית. זה נובע משתי הנחות היסוד יחד.",
      },
      topic: { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    },
    {
      tex: "c' = c + k\\,v, \\qquad |k| < 2 \\times 10^{-9}",
      text: {
        en: "How the second postulate is tested. A source moving at v would pass on a share k of its speed. Relativity says k = 0, and the limit comes from pulsing X-ray stars in 1977.",
        he: "כך בודקים את ההנחה השנייה. מקור שנע במהירות v היה מעביר לאור חלק k ממהירותו. לפי תורת היחסות ⁦k = 0⁩, והחסם נקבע ב־1977 בעזרת כוכבים שפולטים פולסים של קרני רנטגן.",
      },
    },
    {
      tex: "\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}",
      text: {
        en: "The factor that the two postulates bring into time and length. It is 1 at rest and grows without limit as v approaches c.",
        he: "הגורם ששתי הנחות היסוד מכניסות לזמן ולאורך. הוא 1 במנוחה, וגדל בלי גבול כש־v מתקרבת ל־c.",
      },
      topic: { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    },
    {
      tex: "w = \\frac{u + v}{1 + uv/c^2}",
      text: {
        en: "How speeds add when both postulates hold. Put u = c, and the result is c for every v.",
        he: "כך מתחברות מהירויות כששתי ההנחות תקפות. הציבו ⁦u = c⁩, והתוצאה היא c לכל v.",
      },
      topic: { branchSlug: "relativity", topicSlug: "velocity-addition" },
    },
  ],
  table: {
    title: { en: "Tests of the second postulate", he: "מבחנים של הנחת היסוד השנייה" },
    intro: {
      en: "Each experiment asks how much of the speed of a source its light takes on. If light behaved like a thrown puck, k would be 1.",
      he: "כל ניסוי שואל איזה חלק ממהירות המקור עובר לאור שלו. אילו האור התנהג כמו דיסקית שנזרקת, k היה 1.",
    },
    header: [
      { en: "Experiment", he: "ניסוי" },
      { en: "Source", he: "מקור" },
      { en: "Speed of the source", he: "מהירות המקור" },
      { en: "Result for k", he: "התוצאה עבור k" },
    ],
    rows: [
      [
        { en: "De Sitter, 1913", he: "דה סיטר, 1913" },
        { en: "The double star β Aurigae", he: "הכוכב הכפול ⁦β Aurigae⁩" },
        { en: "Orbital speed", he: "מהירות המסלול" },
        { en: "Less than 0.002, but gas between the stars weakens the test", he: "פחות מ־0.002, אבל הגז שבין הכוכבים מחליש את המבחן" },
      ],
      [
        { en: "Filippas and Fox, 1964", he: "פיליפאס ופוקס, 1964" },
        { en: "Gamma rays from neutral pions", he: "קרני גמא מפיונים ניטרליים" },
        { en: "About 0.2 c", he: "בערך ⁦0.2 c⁩" },
        { en: "Less than 0.5, with 99.9% confidence", he: "פחות מ־0.5, ברמת סמך של 99.9%" },
      ],
      [
        { en: "Alväger and others, 1964", he: "אלווגר ואחרים, 1964" },
        { en: "Gamma rays from fast neutral pions", he: "קרני גמא מפיונים ניטרליים מהירים" },
        "0.99975 c",
        "(−3 ± 13) × 10⁻⁵",
      ],
      [
        { en: "Brecher, 1977", he: "ברכר, 1977" },
        { en: "Pulsing X-ray stars in close pairs", he: "זוגות צמודים של כוכבים שפולטים פולסים של קרני רנטגן" },
        { en: "Orbital speeds", he: "מהירויות המסלול" },
        { en: "Less than 2 × 10⁻⁹", he: "פחות מ־⁦2 × 10⁻⁹⁩" },
      ],
      [
        { en: "Observations of supernovae", he: "תצפיות על סופרנובות" },
        { en: "Debris thrown out in all directions", he: "שברים שנזרקים לכל הכיוונים" },
        { en: "10,000 km/s and more", he: "⁦10,000 km/s⁩ ויותר" },
        { en: "Less than 5 × 10⁻⁹", he: "פחות מ־⁦5 × 10⁻⁹⁩" },
      ],
    ],
  },
  timeline: [
    {
      year: "1632",
      title: { en: "Galileo's ship", he: "הספינה של גלילאו" },
      text: {
        en: "In his *Dialogue* [[person:galileo-galilei|Galileo]] argues that nothing done in a closed cabin shows whether the ship is at rest or moving smoothly. This is the principle of relativity for mechanics.",
        he: "בספרו *דיאלוג* טוען [[person:galileo-galilei|גלילאו]] ששום דבר שעושים בתא סגור לא מראה אם הספינה נחה או נעה בתנועה חלקה. זה עקרון היחסות של המכניקה.",
      },
    },
    {
      year: "1904",
      title: { en: "Poincaré names the principle", he: "פואנקרה נותן לעיקרון שם" },
      text: {
        en: "In a lecture on the state of physics [[person:henri-poincare|Henri Poincaré]] lists a “principle of relativity” for all physical phenomena among the general principles of the science.",
        he: "בהרצאה על מצב הפיזיקה מונה [[person:henri-poincare|אנרי פואנקרה]] ״עקרון יחסות״ לכל התופעות הפיזיקליות בין העקרונות הכלליים של המדע.",
      },
    },
    {
      year: "1905",
      title: { en: "Two postulates", he: "שתי הנחות יסוד" },
      text: {
        en: "[[person:albert-einstein|Einstein]] makes the principle a postulate, adds the one about light, and derives the new rules of space and time from the pair.",
        he: "[[person:albert-einstein|איינשטיין]] הופך את העיקרון להנחת יסוד, מוסיף את ההנחה על האור, וגוזר משתיהן את הכללים החדשים של המרחב והזמן.",
      },
    },
    {
      year: "1908",
      title: { en: "A rival", he: "תאוריה מתחרה" },
      text: {
        en: "Walther Ritz publishes a theory in which light leaves its source at $c$ relative to the source.",
        he: "ולטר ריץ מפרסם תאוריה שבה האור יוצא במהירות $c$ ביחס למקור שלו.",
      },
    },
    {
      year: "1913",
      title: { en: "The witness of the stars", he: "העדות של הכוכבים" },
      text: {
        en: "Willem de Sitter shows that double stars would seem to break the laws of motion if their light took on their speed.",
        he: "וילם דה סיטר מראה שאילו האור של כוכבים כפולים קיבל את מהירותם, הם היו נראים כאילו הם מפירים את חוקי התנועה.",
      },
    },
    {
      year: "1964",
      title: { en: "Light from particles that nearly keep up with it", he: "אור מחלקיקים שכמעט משיגים אותו" },
      text: {
        en: "Torsten Alväger and colleagues time gamma rays from pions flying at 0.99975 of the speed of light. The rays move at $c$, not at nearly $2c$.",
        he: "טורסטן אלווגר ועמיתיו מודדים את זמן המעוף של קרני גמא מפיונים שנעים ב־0.99975 ממהירות האור. הקרניים נעות במהירות $c$, ולא בכמעט $2c$.",
      },
    },
    {
      year: "1977",
      title: { en: "X-rays settle it", he: "קרני רנטגן מכריעות" },
      text: {
        en: "Kenneth Brecher uses pulsing X-ray sources in double stars and lowers the limit on $k$ to two parts in a billion.",
        he: "קנת ברכר נעזר במקורות של פולסי קרני רנטגן בכוכבים כפולים, ומוריד את החסם על $k$ לשני חלקים במיליארד.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Is the speed of light a postulate or a measured fact?", he: "מהירות האור היא הנחת יסוד או עובדה שנמדדה?" },
      answer: {
        en: "Both. In the theory it is an assumption from which the rest is derived. In the laboratory its consequences are tested, and no departure has been found. Since 1983 the number itself, 299,792,458 m/s, is exact because the metre is defined by it.",
        he: "גם וגם. בתאוריה זו הנחה שכל השאר נגזר ממנה. במעבדה בודקים את התוצאות שלה, ולא נמצאה שום סטייה. המספר עצמו, ⁦299,792,458 m/s⁩, מדויק מאז 1983, כי המטר מוגדר בעזרתו.",
      },
    },
    {
      question: { en: "Do the two postulates contradict each other?", he: "האם שתי הנחות היסוד סותרות זו את זו?" },
      answer: {
        en: "Only if you also assume that time is the same for everybody. Then speeds must add, and light cannot have one speed in all frames. Drop that assumption, and the two fit together.",
        he: "רק אם מניחים גם שהזמן זהה לכולם. אז מהירויות חייבות להתחבר, ולאור לא יכולה להיות אותה מהירות בכל המערכות. ותרו על ההנחה הזאת, והשתיים מתיישבות.",
      },
    },
    {
      question: {
        en: "Did Einstein base the second postulate on the Michelson–Morley experiment?",
        he: "האם איינשטיין ביסס את ההנחה השנייה על ניסוי מייקלסון–מורלי?",
      },
      answer: {
        en: "Probably not directly. His paper does not mention it by name, and historians disagree about how much it mattered to him. The theory of electricity and magnetism was the main road.",
        he: "כנראה לא באופן ישיר. המאמר שלו לא מזכיר את הניסוי בשמו, וההיסטוריונים חלוקים בשאלה כמה הוא היה חשוב לו. הדרך הראשית הייתה התאוריה של החשמל והמגנטיות.",
      },
    },
    {
      question: { en: "Can relativity be derived from the first postulate alone?", he: "האם אפשר לגזור את תורת היחסות מההנחה הראשונה לבדה?" },
      answer: {
        en: "Nearly. With the first postulate and the sameness of space in all places and directions, the rule for changing frames can have only one unknown, a top speed that is the same for all. It may be finite or infinite. The second postulate, or an experiment, says that it is finite and that light moves at it.",
        he: "כמעט. אם מצרפים להנחה הראשונה את ההנחה שהמרחב זהה בכל מקום ובכל כיוון, בכלל למעבר בין מערכות נשאר נעלם אחד בלבד: מהירות עליונה שזהה לכולם. היא יכולה להיות סופית או אינסופית. ההנחה השנייה, או ניסוי, אומרת שהיא סופית ושהאור נע בה.",
      },
    },
  ],
  related: [
    "speed-of-light",
    "inertial-frame",
    "galilean-invariance",
    "lorentz-transformation",
    "simultaneity-relative",
    "time-dilation",
    "light-clock",
    "aether-luminiferous",
  ],
  links: [
    {
      url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
      label: { en: "Einstein's paper of 1905 in the translation by Perrett and Jeffery", he: "המאמר של איינשטיין מ־1905 בתרגום של ⁦Perrett⁩ ו־⁦Jeffery⁩" },
      publisher: "Fourmilab",
    },
    {
      url: "https://en.wikisource.org/wiki/The_Principles_of_Mathematical_Physics",
      label: { en: "Poincaré's lecture of 1904 with the principle of relativity", he: "ההרצאה של פואנקרה מ־1904 ובה עקרון היחסות" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/A_proof_of_the_constancy_of_the_velocity_of_light",
      label: { en: "De Sitter's argument from double stars, 1913", he: "הטיעון של דה סיטר מכוכבים כפולים, 1913" },
      publisher: "Wikisource",
    },
    {
      url: "https://en.wikisource.org/wiki/On_the_constancy_of_the_velocity_of_light",
      label: { en: "De Sitter's second paper of 1913, with the limit from β Aurigae", he: "המאמר השני של דה סיטר מ־1913, עם החסם מהכוכב הכפול ⁦β Aurigae⁩" },
      publisher: "Wikisource",
    },
    {
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.39.1051",
      label: {
        en: "Brecher: is the speed of light independent of the velocity of the source?",
        he: "ברכר: האם מהירות האור אינה תלויה במהירות המקור?",
      },
      publisher: "Physical Review Letters",
    },
    {
      url: "https://math.ucr.edu/home/baez/physics/Relativity/SR/experiments.html",
      label: { en: "What is the experimental basis of special relativity?", he: "מהו הבסיס הניסויי של תורת היחסות הפרטית?" },
      publisher: "Physics FAQ, UC Riverside",
    },
    {
      url: "https://en.wikipedia.org/wiki/Emission_theory_(relativity)",
      label: { en: "Emission theories and their tests, with the pion result of 1964", he: "תאוריות פליטה והמבחנים שלהן, עם תוצאת הפיונים מ־1964" },
      publisher: "Wikipedia",
    },
    {
      url: "https://sites.pitt.edu/~jdnorton/teaching/HPS_0410/chapters/Special_relativity_rel_sim/index.html",
      label: {
        en: "How the relativity of simultaneity reconciles the postulates (John Norton)",
        he: "איך יחסיות הבו־זמניות מיישבת בין הנחות היסוד (ג׳ון נורטון)",
      },
      publisher: "University of Pittsburgh",
    },
  ],
};
