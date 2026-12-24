import type { TermArticle } from "./types";

export const lightClock: TermArticle = {
  seo: {
    title: { en: "Light Clock: How It Shows That Moving Clocks Run Slow", he: "שעון אור: איך הוא מראה ששעונים נעים הולכים לאט" },
    description: {
      en: "A light clock counts the trips of a flash between two mirrors. See why it ticks more slowly when it moves, and why every other clock must do the same.",
      he: "שעון אור סופר את המסעות של הבזק בין שתי מראות. ראו למה הוא מתקתק לאט יותר כשהוא נע, ולמה גם כל שעון אחר חייב להאט יחד איתו.",
    },
  },
  definition: [
    {
      en: "A light clock is an imagined clock that ticks with light. A flash bounces between two parallel mirrors, and each return to the first mirror counts as one tick. If the mirrors are a distance $L$ apart, a clock at rest ticks once every $2L/c$.",
      he: "שעון אור הוא שעון דמיוני שמתקתק בעזרת אור. הבזק רץ הלוך ושוב בין שתי מראות מקבילות, וכל חזרה אל המראה הראשונה היא תקתוק אחד. אם המרחק בין המראות הוא $L$, שעון במנוחה מתקתק פעם אחת בכל $2L/c$.",
    },
    {
      en: "With mirrors 30 centimetres apart, a tick lasts two billionths of a second. Nobody needs to build one to use the idea. Its value is that we know everything about how it works: only a distance and the [[term:speed-of-light|speed of light]] matter.",
      he: "כשהמרחק בין המראות הוא 30 סנטימטר, תקתוק נמשך שתי מיליארדיות השנייה. לא צריך לבנות שעון כזה כדי להשתמש ברעיון. הערך שלו הוא שאנחנו יודעים בדיוק איך הוא פועל: רק מרחק ו[[term:speed-of-light|מהירות האור]] קובעים.",
    },
    {
      en: "Now let the clock fly past you, sideways to the bouncing light. For someone who rides with it nothing has changed. For you, the mirrors move on while the light is on its way, so it follows a slanted line, up and down like a saw's teeth. That way is longer. Light is no faster on it, because its speed is $c$ in your frame too. So the tick takes longer.",
      he: "עכשיו תנו לשעון לחלוף על פניכם, בניצב לכיוון שבו האור רץ בין המראות. למי שנוסע איתו לא השתנה דבר. אצלכם המראות מתקדמות בזמן שהאור בדרך, ולכן הוא נע באלכסון, למעלה ולמטה כמו שיני מסור. הדרך הזאת ארוכה יותר. האור לא מהיר בה יותר, כי גם במערכת שלכם מהירותו היא $c$. לכן התקתוק נמשך יותר זמן.",
    },
    {
      scene: "LightClockScene",
      caption: {
        en: "Two equal light clocks, one at rest and one moving. The light in the moving clock has further to go at the same speed, so its tick comes later. Switch to the other frame, and the two clocks change parts.",
        he: "שני שעוני אור שווים, אחד במנוחה ואחד נע. לאור שבשעון הנע יש דרך ארוכה יותר באותה מהירות, ולכן התקתוק שלו מגיע מאוחר יותר. עברו למערכת האחרת, ושני השעונים יחליפו תפקידים.",
      },
    },
    {
      en: "This is [[term:time-dilation|time dilation]], and Pythagoras gives its size. In half a tick the light covers $c\\,\\Delta t/2$ along the slant, while the clock moves on by $v\\,\\Delta t/2$ and the mirrors stay $L$ apart. The result is that the tick is longer by the factor $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. The [[/relativity/time-dilation|topic on time dilation]] works through the steps.",
      he: "זוהי [[term:time-dilation|התארכות הזמן]], ומשפט פיתגורס נותן את גודלה. בחצי תקתוק האור עובר $c\\,\\Delta t/2$ לאורך האלכסון, השעון מתקדם $v\\,\\Delta t/2$, והמרחק בין המראות נשאר $L$. מתקבל שהתקתוק ארוך יותר לפי הגורם $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. את הצעדים מפרט [[/relativity/time-dilation|הנושא על התארכות הזמן]].",
    },
  ],
  sections: [
    {
      title: { en: "Is it only this clock that runs slow?", he: "האם רק השעון הזה הולך לאט?" },
      blocks: [
        {
          en: "No, and the reason is the first of the [[term:two-postulates|two postulates]]. Put a good wristwatch next to the light clock, adjust it to tick in step, and let both ride in a train. Suppose the light clock slowed and the watch did not. The passenger would see the two drift apart and would know from this alone that the train is moving. The principle of relativity says that nothing in a closed carriage can tell them that.",
          he: "לא, והסיבה היא הראשונה מבין [[term:two-postulates|שתי הנחות היסוד]]. הניחו שעון יד טוב ליד שעון האור, כוונו אותו כך שיתקתק יחד איתו, ותנו לשניהם לנסוע ברכבת. נניח ששעון האור היה מאט ושעון היד לא. הנוסע היה רואה את השניים יוצאים מתיאום, ומזה לבדו היה יודע שהרכבת נעה. עקרון היחסות אומר ששום דבר בקרון סגור לא יכול לגלות לו את זה.",
        },
        {
          en: "So the watch, the passenger's pulse and the decay of an unstable atom all slow by the same factor, as measured from the platform. The passenger notices none of it. The light clock does not cause the slowing. It is simply the clock whose slowing is easiest to work out.",
          he: "לכן שעון היד, הדופק של הנוסע וההתפרקות של אטום לא יציב מאטים כולם באותו גורם, כפי שמודדים אותם מהרציף. הנוסע לא מבחין בכלום. שעון האור לא גורם להאטה. הוא פשוט השעון שאצלו הכי קל לחשב אותה.",
        },
      ],
    },
    {
      title: { en: "A light clock lying on its side", he: "שעון אור שוכב על הצד" },
      blocks: [
        {
          en: "Turn the clock so that its light runs along the direction of motion. In your frame the light now chases the front mirror, which flees from it, and then meets the rear one, which comes towards it. The way out takes $L/(c - v)$ and the way back only $L/(c + v)$.",
          he: "סובבו את השעון כך שהאור שלו ירוץ לאורך כיוון התנועה. במערכת שלכם האור רודף עכשיו אחרי המראה הקדמית, שבורחת ממנו, ואחר כך פוגש את המראה האחורית, שבאה לקראתו. ההלוך נמשך $L/(c - v)$, והחזור רק $L/(c + v)$.",
        },
        {
          en: "Together they make a longer tick than that of the upright clock, if the mirrors have kept their distance. But the two clocks tick together for the passenger, and two flashes that return to one place at one moment do so for everybody. The way out is that the lying clock is shorter in your frame, by the same factor $\\gamma$. The light clock gives [[term:length-contraction|length contraction]] as well.",
          he: "אם המרחק בין המראות לא השתנה, שני המסעות יחד יוצרים תקתוק ארוך מזה של השעון הזקוף. אבל אצל הנוסע שני השעונים מתקתקים יחד, ושני הבזקים שחוזרים למקום אחד ברגע אחד עושים זאת אצל כולם. המוצא הוא שבמערכת שלכם השעון השוכב קצר יותר, לפי אותו גורם $\\gamma$. שעון האור נותן גם את [[term:length-contraction|התכווצות האורך]].",
        },
        {
          scene: "LyingLightClockScene",
          caption: {
            en: "The same clock on its side ticks in step only if it is shortened. Light goes out to the front mirror and back to the rear one, and the dashed level marks the tick of a standing clock. Keep the mirrors at full distance, and the two clocks fall out of step.",
            he: "אותו שעון, שוכב על הצד, מתקתק בתיאום רק אם הוא מתקצר. האור הולך אל המראה הקדמית וחוזר אל האחורית, והקו האופקי המקווקו מסמן את התקתוק של שעון זקוף. השאירו את המראות במרחק המלא, ושני השעונים יצאו מתיאום.",
          },
        },
        {
          en: "A pair of light clocks at right angles was in fact built, though nobody called it that. The arms of the [[term:interferometer|interferometer]] of [[person:albert-michelson|Michelson]] and [[person:edward-morley|Morley]] sent light to and fro along the motion of the Earth and across it. No difference was found that would show the Earth's motion through the aether.",
          he: "זוג שעוני אור בזווית ישרה דווקא נבנה, אף שאיש לא קרא לו כך. הזרועות של [[term:interferometer|האינטרפרומטר]] של [[person:albert-michelson|מייקלסון]] ו[[person:edward-morley|מורלי]] שלחו אור הלוך ושוב לאורך התנועה של כדור הארץ ובניצב לה. לא נמצא הבדל שיעיד על תנועת כדור הארץ דרך האתר.",
        },
      ],
    },
    {
      title: { en: "Why the distance across the motion does not change", he: "למה המרחק שניצב לתנועה לא משתנה" },
      blocks: [
        {
          en: "The argument for the upright clock assumes that both of you agree on $L$, the distance across the motion. This can be shown. Suppose that moving things shrank sideways. Let two equal hoops fly towards each other, face to face. In the frame of the first hoop the second would be smaller and would slip through it. In the frame of the second it would be the other way round. Which hoop goes through which is a plain fact, on which all must agree. So neither shrinks.",
          he: "הטיעון על השעון הזקוף מניח ששניכם, אתם והנוסע, מסכימים על $L$, המרחק שניצב לתנועה. אפשר להראות את זה. נניח שגופים נעים היו מתכווצים גם לרוחב. תנו לשני חישוקים שווים לטוס זה לקראת זה, פנים אל פנים. במערכת של החישוק הראשון השני היה קטן יותר, והיה עובר בתוכו. במערכת של השני היה קורה ההפך. איזה חישוק עובר בתוך איזה זו עובדה פשוטה, וכולם חייבים להסכים עליה. לכן אף אחד מהם לא מתכווץ לרוחב.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\Delta\\tau = \\frac{2L}{c}",
      text: {
        en: "One tick in the frame where the clock is at rest. L is the distance between the mirrors.",
        he: "תקתוק אחד במערכת שבה השעון במנוחה. L הוא המרחק בין המראות.",
      },
      topic: { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    },
    {
      tex: "\\left(\\frac{c\\,\\Delta t}{2}\\right)^2 = L^2 + \\left(\\frac{v\\,\\Delta t}{2}\\right)^2",
      text: {
        en: "Pythagoras for half a tick of a clock that moves at v, sideways to its light. The slanted way is c times the time, because the speed of light is the same.",
        he: "משפט פיתגורס לחצי תקתוק של שעון שנע במהירות v, בניצב לאור שלו. הדרך האלכסונית היא c כפול הזמן, כי מהירות האור לא משתנה.",
      },
      topic: { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    },
    {
      tex: "\\Delta t = \\gamma\\,\\Delta\\tau = \\frac{2L}{c}\\,\\frac{1}{\\sqrt{1 - v^2/c^2}}",
      text: {
        en: "The tick of the moving clock. It is longer than at rest by the factor γ.",
        he: "התקתוק של השעון הנע. הוא ארוך מהתקתוק במנוחה לפי הגורם γ.",
      },
      topic: { branchSlug: "relativity", topicSlug: "time-dilation" },
    },
    {
      tex: "\\frac{L}{c - v} + \\frac{L}{c + v} = \\frac{2L}{c}\\,\\gamma^2",
      text: {
        en: "The tick of a clock that lies along its motion, with L the distance of the mirrors as they move. It equals the tick of the upright clock only if L is the rest distance divided by γ.",
        he: "התקתוק של שעון ששוכב לאורך התנועה, כש־L הוא המרחק בין המראות בזמן שהן נעות. הוא שווה לתקתוק של השעון הזקוף רק אם L הוא המרחק במנוחה חלקי γ.",
      },
      topic: { branchSlug: "relativity", topicSlug: "length-contraction" },
    },
  ],
  table: {
    title: { en: "One tick of a light clock at different speeds", he: "תקתוק אחד של שעון אור במהירויות שונות" },
    intro: {
      en: "Worked out for mirrors 1.499 m apart, across the motion. At rest such a clock ticks every 10 nanoseconds. The last column is how far the clock moves during one tick.",
      he: "מחושב למראות במרחק ⁦1.499 m⁩ זו מזו, בניצב לתנועה. במנוחה שעון כזה מתקתק כל 10 ננו־שניות. הטור האחרון הוא המרחק שהשעון עובר בזמן תקתוק אחד.",
    },
    header: [
      { en: "Speed", he: "מהירות" },
      { en: "Tick", he: "תקתוק" },
      { en: "Way of the light", he: "הדרך של האור" },
      { en: "The clock moves on", he: "השעון מתקדם" },
    ],
    rows: [
      [
        "0",
        "10.0 ns",
        "3.00 m",
        "0 m",
      ],
      [
        "0.1 c",
        "10.05 ns",
        "3.01 m",
        "0.30 m",
      ],
      [
        "0.3 c",
        "10.5 ns",
        "3.14 m",
        "0.94 m",
      ],
      [
        "0.6 c",
        "12.5 ns",
        "3.75 m",
        "2.25 m",
      ],
      [
        "0.8 c",
        "16.7 ns",
        "5.00 m",
        "4.00 m",
      ],
      [
        "0.9 c",
        "22.9 ns",
        "6.88 m",
        "6.19 m",
      ],
      [
        "0.99 c",
        "70.9 ns",
        "21.3 m",
        "21.0 m",
      ],
    ],
  },
  timeline: [
    {
      year: "1887",
      title: { en: "Two arms at right angles", he: "שתי זרועות בזווית ישרה" },
      text: {
        en: "[[person:albert-michelson|Michelson]] and [[person:edward-morley|Morley]] compare the times of light sent to and fro along two crossed paths, and look for an effect of the motion of the Earth. They find none of the expected size.",
        he: "[[person:albert-michelson|מייקלסון]] ו[[person:edward-morley|מורלי]] משווים את הזמנים של אור שנשלח הלוך ושוב בשני מסלולים מצטלבים, ומחפשים השפעה של התנועה של כדור הארץ. הם לא מוצאים השפעה בגודל הצפוי.",
      },
    },
    {
      year: "1889",
      title: { en: "A shorter arm", he: "זרוע קצרה יותר" },
      text: {
        en: "[[person:george-francis-fitzgerald|George Francis FitzGerald]] suggests that bodies shorten along their motion through the aether. That would hide the effect.",
        he: "[[person:george-francis-fitzgerald|ג׳ורג׳ פרנסיס פיצג׳רלד]] מציע שגופים מתקצרים לאורך תנועתם דרך האתר. כך האפקט היה מוסתר.",
      },
    },
    {
      year: "1905",
      title: { en: "Slow clocks without mirrors", he: "שעונים איטיים בלי מראות" },
      text: {
        en: "[[person:albert-einstein|Einstein]] derives the slowing of moving clocks from his transformation of coordinates. His paper has light signals between clocks but no light clock.",
        he: "[[person:albert-einstein|איינשטיין]] גוזר את ההאטה של שעונים נעים מטרנספורמציית הקואורדינטות שלו. במאמר יש אותות אור בין שעונים, אבל אין שעון אור.",
      },
    },
    {
      year: "1909",
      title: { en: "The clock with two mirrors", he: "השעון עם שתי המראות" },
      text: {
        en: "Gilbert Lewis and Richard Tolman publish the argument that is taught today. Light crosses between two parallel mirrors in a moving system, and Pythagoras gives the factor. They use a second clock, with a mirror along the motion, to find the shortening.",
        he: "גילברט לואיס וריצ׳רד טולמן מפרסמים את הטיעון שמלמדים היום. אור עובר בין שתי מראות מקבילות במערכת נעה, ומשפט פיתגורס נותן את הגורם. בעזרת שעון שני, שהמראה שלו נמצאת לאורך התנועה, הם מוצאים את ההתקצרות.",
      },
    },
    {
      year: "1983",
      title: { en: "The metre becomes a time", he: "המטר הופך לזמן" },
      text: {
        en: "The metre is defined as the path that light travels in 1/299,792,458 of a second. A distance between mirrors and a tick of light are now two ways of stating one quantity.",
        he: "המטר מוגדר כדרך שהאור עובר ב־⁦1/299,792,458⁩ של שנייה. מרחק בין מראות ותקתוק של אור הם עכשיו שתי דרכים לומר את אותו גודל.",
      },
    },
  ],
  questions: [
    {
      question: { en: "Has anyone built a light clock?", he: "האם מישהו בנה שעון אור?" },
      answer: {
        en: "Something close to one. Astronomers send laser pulses to reflectors left on the Moon by Apollo crews and Soviet rovers, and the light is back after about 2.5 seconds. That is one long tick. Relativity itself is tested with better clocks, such as atomic clocks and unstable particles.",
        he: "משהו קרוב לזה. אסטרונומים שולחים פולסים של לייזר אל מחזירי אור שהשאירו על הירח צוותי אפולו וגם רכבים סובייטיים, והאור חוזר אחרי 2.5 שניות בערך. זה תקתוק ארוך אחד. את תורת היחסות עצמה בודקים בשעונים טובים יותר, כמו שעונים אטומיים וחלקיקים לא יציבים.",
      },
    },
    {
      question: { en: "Why does the light not get left behind by the moving mirror?", he: "למה המראה הנעה לא משאירה את האור מאחור?" },
      answer: {
        en: "Because it left the lamp at a slant. A lamp that shines straight across for the passenger shines at an angle for someone on the platform. In the same way a ball dropped in a train falls straight for the passenger and along a curve for the platform.",
        he: "כי הוא יצא מהמנורה באלכסון. מנורה שאצל הנוסע מאירה ישר מולה, אצל מי שעומד על הרציף מאירה בזווית. באותו אופן, כדור שמפילים ברכבת נופל ישר למטה אצל הנוסע, ובמסלול עקום אצל הרציף.",
      },
    },
    {
      question: { en: "Does the moving clock really run slow, or does it only look slow?", he: "האם השעון הנע באמת הולך לאט, או שהוא רק נראה איטי?" },
      answer: {
        en: "It really runs slow in your frame. The time that light needs to reach your eyes has already been allowed for. A clock that flies away and returns shows less time than one that stayed, and both can then be read side by side.",
        he: "הוא באמת הולך לאט במערכת שלכם. את הזמן שלוקח לאור להגיע לעיניים כבר הביאו בחשבון. שעון שטס וחוזר מראה פחות זמן משעון שנשאר, ואז אפשר לקרוא את שניהם זה ליד זה.",
      },
    },
    {
      question: { en: "Whose clock is slow if each moves past the other?", he: "השעון של מי איטי, אם כל אחד חולף על פני האחר?" },
      answer: {
        en: "Each is slow in the other's frame. There is no contradiction, because comparing them takes two clocks along the way, and the two frames [[term:simultaneity-relative|disagree about simultaneity]] and so about whether those two were set together.",
        he: "כל אחד איטי במערכת של האחר. אין כאן סתירה, כי כדי להשוות צריך שני שעונים לאורך הדרך, ושתי המערכות [[term:simultaneity-relative|חלוקות בעניין הבו־זמניות]], ולכן גם בשאלה אם השניים האלה כוונו לאותה שעה.",
      },
    },
  ],
  related: [
    "time-dilation",
    "length-contraction",
    "two-postulates",
    "speed-of-light",
    "proper-time",
    "interferometer",
    "simultaneity-relative",
    "lorentz-transformation",
  ],
  links: [
    {
      url: "https://en.wikisource.org/wiki/The_Principle_of_Relativity,_and_Non-Newtonian_Mechanics",
      label: { en: "Lewis and Tolman, 1909: the argument with two mirrors", he: "לואיס וטולמן, 1909: הטיעון עם שתי המראות" },
      publisher: "Wikisource",
    },
    {
      url: "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
      label: { en: "Einstein's paper of 1905 in English", he: "המאמר של איינשטיין מ־1905 באנגלית" },
      publisher: "Fourmilab",
    },
    {
      url: "https://sites.pitt.edu/~jdnorton/teaching/HPS_0410/chapters/Special_relativity_clocks_rods/index.html",
      label: { en: "Light clocks, slow clocks and shortened rods (John Norton)", he: "שעוני אור, שעונים איטיים ומוטות מקוצרים (ג׳ון נורטון)" },
      publisher: "University of Pittsburgh",
    },
    {
      url: "https://en.wikipedia.org/wiki/Time_dilation",
      label: { en: "Time dilation, with the light clock", he: "התארכות הזמן, עם שעון האור" },
      publisher: "Wikipedia",
    },
    {
      url: "https://en.wikipedia.org/wiki/Michelson%E2%80%93Morley_experiment",
      label: { en: "The Michelson–Morley experiment and the shortened arm", he: "ניסוי מייקלסון–מורלי והזרוע שהתקצרה" },
      publisher: "Wikipedia",
    },
    {
      url: "https://www.bipm.org/en/committees/cg/cgpm/17-1983/resolution-1",
      label: { en: "The definition of the metre of 1983", he: "ההגדרה של המטר מ־1983" },
      publisher: "BIPM",
    },
  ],
};
