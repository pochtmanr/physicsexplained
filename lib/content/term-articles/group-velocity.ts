import type { TermArticle } from "./types";

export const groupVelocity: TermArticle = {
  seo: {
    title: { en: "Group Velocity: Meaning, Formula and Real Speeds", he: "מהירות חבורה: משמעות, נוסחה ומהירויות אמיתיות" },
    description: { en: "Group velocity is the speed of a group of waves, dω/dk, not of its crests. Follow a crest through ocean swell and compare light, water and electrons.", he: "מהירות חבורה היא המהירות של קבוצת גלים, ⁦dω/dk⁩, ולא של הפסגות שלה. עקבו אחרי פסגה בגלי ים, והשוו בין אור, מים ואלקטרונים." },
  },
  definition: [
    { en: "Group velocity is the speed at which a group of waves travels as a whole: the speed of the envelope, not of the crests inside it. It equals $v_g = d\\omega/dk$, the slope of the wave's [[term:dispersion-relation|dispersion relation]].", he: "מהירות חבורה היא המהירות שבה קבוצת גלים נעה כגוף אחד: המהירות של המעטפת, לא של הפסגות שבתוכה. היא שווה ל־$v_g = d\\omega/dk$, השיפוע של [[term:dispersion-relation|יחס הנפיצה]] של הגל." },
    { en: "The crests move at another speed, the [[term:phase-velocity|phase velocity]] $\\omega/k$. The two agree only when every wavelength travels equally fast, as light does in vacuum and sound nearly does in air. On deep water a group moves at half the speed of its crests. The group of matter waves that belongs to a slow electron moves twice as fast as its crests, and that is the speed of the electron.", he: "הפסגות נעות במהירות אחרת, [[term:phase-velocity|מהירות המופע]] $\\omega/k$. השתיים שוות רק כשכל אורכי הגל נעים באותה מהירות, כמו אור בריק, וכמעט כמו קול באוויר. במים עמוקים קבוצה נעה בחצי מהמהירות של הפסגות שלה. הקבוצה של גלי החומר ששייכת לאלקטרון איטי נעה מהר פי שניים מהפסגות שלה, וזו המהירות של האלקטרון." },
    { en: "Group velocity is the one that matters for arrival. In a material that absorbs little, the energy of a wave and the messages it carries travel with the group.", he: "מהירות החבורה היא זו שקובעת מתי משהו מגיע. בחומר שבולע מעט, האנרגיה של הגל וההודעות שהוא נושא נעות עם הקבוצה." },
    {
      scene: "WaterWaveGroupScene",
      caption: { en: "In deep water each crest runs through the group and dies at its front. The dot rides on one crest and the triangle marks the middle of the group. Make the water shallow, and crests and group move together.", he: "במים עמוקים כל פסגה עוברת דרך הקבוצה וגוועת בחזית. הנקודה רוכבת על פסגה אחת והמשולש מסמן את אמצע הקבוצה. הפכו את המים לרדודים, והפסגות והקבוצה נעות יחד." },
    },
  ],
  sections: [
    {
      title: { en: "Why the group has a speed of its own", he: "מדוע לקבוצה יש מהירות משלה" },
      blocks: [
        { en: "A group is made of waves with slightly different wavelengths. It sits where their crests agree. Take just two waves with wavenumbers $k_1$ and $k_2$. Their sum is a ripple inside a slower pattern of [[term:beats|beats]], and the beats move at $(\\omega_1-\\omega_2)/(k_1-k_2)$. Bring the two waves closer together and this ratio becomes the slope $d\\omega/dk$.", he: "קבוצה עשויה מגלים באורכי גל מעט שונים. היא נמצאת במקום שבו הפסגות שלהם מסכימות. קחו רק שני גלים, בעלי מספרי גל $k_1$ ו־$k_2$. הסכום שלהם הוא אדווה בתוך תבנית איטית יותר של [[term:beats|פעימות]], והפעימות נעות ב־$(\\omega_1-\\omega_2)/(k_1-k_2)$. קרבו את שני הגלים זה לזה, והיחס הזה הופך לשיפוע $d\\omega/dk$." },
        { en: "So the place of agreement need not move with any crest. If the longer wave is the faster one, as on deep water, the meeting point slips backwards through the crests and the group is slower than they are. If the shorter wave is faster, as for an electron, the meeting point slips forwards.", he: "לכן מקום ההסכמה אינו חייב לנוע עם אף פסגה. אם הגל הארוך הוא המהיר יותר, כמו במים עמוקים, נקודת המפגש מחליקה לאחור דרך הפסגות והקבוצה איטית מהן. אם הגל הקצר מהיר יותר, כמו באלקטרון, נקודת המפגש מחליקה קדימה." },
        {
          scene: "DispersionRelationScene",
          caption: { en: "The group velocity is the slope of the curve ω(k). The solid line touches the curve at the point and its slope is the group velocity. The dashed line from the origin gives the speed of the crests. Compare light, deep water and an electron.", he: "מהירות החבורה היא השיפוע של העקומה ⁦ω(k)⁩. הקו הרציף משיק לעקומה בנקודה, והשיפוע שלו הוא מהירות החבורה. הקו המקווקו מהראשית נותן את מהירות הפסגות. השוו בין אור, מים עמוקים ואלקטרון." },
        },
      ],
    },
    {
      title: { en: "Swell, starlight and slow light", he: "גלי ים, אור כוכבים ואור איטי" },
      blocks: [
        { en: "Ocean swell shows the difference on a grand scale. A wave with a period of 15 seconds has crests that move at 23 m/s, but its group covers only 12 m/s, about 1000 km a day. Long waves have the faster groups, so the longest swell from a distant storm arrives first. In 1963 Walter Munk and Frank Snodgrass led a team that tracked swell from storms in the far south across the Pacific to Alaska, and at one station the swell from a storm could go on arriving for up to a week.", he: "גלי גיבוע, הגלים הארוכים ששולחת סערה רחוקה, מראים את ההבדל בקנה מידה גדול. בגל עם זמן מחזור של 15 שניות הפסגות נעות ב־⁦23 m/s⁩, אבל הקבוצה שלו עוברת רק ⁦12 m/s⁩, כ־⁦1000 km⁩ ביום. לגלים ארוכים יש קבוצות מהירות יותר, ולכן הגלים הארוכים ביותר מסערה רחוקה מגיעים ראשונים. ב־1963 הובילו וולטר מונק ופרנק סנודגרס צוות שעקב אחרי גלי גיבוע מסערות בדרום הרחוק, לרוחב האוקיינוס השקט ועד אלסקה. בתחנה אחת יכלו הגלים של סערה להמשיך להגיע עד שבוע." },
        { en: "Experiments that time light use pulses or chopped beams, so they measure the group velocity. [[person:john-william-strutt-rayleigh|Lord Rayleigh]] pointed this out in 1881. [[person:albert-michelson|Albert Michelson]] later sent light through carbon disulphide and found it 1.76 times slower than in vacuum, although the [[term:refractive-index|refractive index]] gives 1.64. The first number is the group's, the second is the crests'.", he: "ניסויים שמודדים את זמן המעבר של אור משתמשים בפולסים או באלומות קטועות, ולכן הם מודדים את מהירות החבורה. [[person:john-william-strutt-rayleigh|לורד ריילי]] הצביע על כך ב־1881. מאוחר יותר שלח [[person:albert-michelson|אלברט מייקלסון]] אור דרך פחמן דו־גופרתי ומצא שהוא איטי פי ⁦1.76⁩ מאשר בריק, אף ש[[term:refractive-index|מקדם השבירה]] נותן ⁦1.64⁩. המספר הראשון הוא של הקבוצה, השני של הפסגות." },
        { en: "The slope of ω(k) can be made extremely small. In 1999 Lene Hau's group cooled a cloud of sodium atoms to below a millionth of a degree and used a second laser beam to tune it. Light pulses crossed the cloud at 17 metres per second. [[term:group-velocity-em|Group velocity in optics]] has more on light.", he: "אפשר להקטין מאוד את השיפוע של ⁦ω(k)⁩. ב־1999 קיררה הקבוצה של לנה האו ענן של אטומי נתרן אל מתחת למיליונית המעלה, וכיוונה אותו בעזרת אלומת לייזר שנייה. פולסי אור חצו את הענן ב־17 מטרים בשנייה. עוד על אור ב[[term:group-velocity-em|מהירות חבורה באופטיקה]]." },
      ],
    },
    {
      title: { en: "When group velocity stops being a signal speed", he: "מתי מהירות החבורה מפסיקה להיות מהירות של אות" },
      blocks: [
        { en: "The formula describes a group with a narrow range of wavelengths that keeps its shape. Near a strong absorption line this fails. There $d\\omega/dk$ can be larger than the speed of light, or even negative, and the peak of a smooth pulse really can leave the material early. Nothing has outrun light: the material passes the front of the pulse and swallows the rest. See [[term:anomalous-dispersion|anomalous dispersion]].", he: "הנוסחה מתארת קבוצה עם טווח צר של אורכי גל, ששומרת על צורתה. קרוב לקו בליעה חזק זה נכשל. שם $d\\omega/dk$ יכול להיות גדול ממהירות האור, ואפילו שלילי, והשיא של פולס חלק באמת יכול לצאת מהחומר מוקדם. דבר לא הקדים את האור: החומר מעביר את החזית של הפולס ובולע את השאר. ראו [[term:anomalous-dispersion|נפיצה אנומלית]]." },
        { en: "What relativity limits is the *front*, the first moment at which anything arrives. Arnold Sommerfeld and Léon Brillouin showed in 1914 that the front of a switched-on wave never moves faster than light in vacuum, whatever the group velocity says.", he: "מה שתורת היחסות מגבילה הוא ה*חזית*, הרגע הראשון שבו מגיע משהו. ארנולד זומרפלד ולאון ברילואן הראו ב־1914 שהחזית של גל שהודלק לעולם אינה נעה מהר יותר מאור בריק, ולא משנה מה אומרת מהירות החבורה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "v_g = \\frac{d\\omega}{dk}",
      text: { en: "The definition: ω is the angular frequency, 2π divided by the period, and k is the wavenumber, 2π divided by the wavelength.", he: "ההגדרה: ⁦ω⁩ היא התדירות הזוויתית, ⁦2π⁩ חלקי זמן המחזור, ו־⁦k⁩ הוא מספר הגל, ⁦2π⁩ חלקי אורך הגל." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    },
    {
      tex: "v_g = v_p + k\\,\\frac{dv_p}{dk} = v_p - \\lambda\\,\\frac{dv_p}{d\\lambda}",
      text: { en: "From the crest speed. If longer waves are faster, the group is slower than its crests.", he: "מתוך מהירות הפסגות. אם גלים ארוכים יותר מהירים יותר, הקבוצה איטית מהפסגות שלה." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    },
    {
      tex: "v_g = \\frac{c}{n + \\omega\\,\\dfrac{dn}{d\\omega}}",
      text: { en: "For light in a material of refractive index n. The number under c is called the group index. In glass it is larger than n for visible light.", he: "לאור בחומר בעל מקדם שבירה ⁦n⁩. המספר שמתחת ל־⁦c⁩ נקרא מקדם החבורה. בזכוכית הוא גדול מ־⁦n⁩ באור נראה." },
      topic: { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" },
    },
    {
      tex: "v_g = \\frac{\\hbar k}{m} = \\frac{p}{m} = v",
      text: { en: "For the matter wave of a slow particle of mass m. The group moves at the speed of the particle.", he: "לגל החומר של חלקיק איטי במסה ⁦m⁩. הקבוצה נעה במהירות של החלקיק." },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
  ],
  table: {
    title: { en: "Group velocity and crest speed for different waves", he: "מהירות החבורה ומהירות הפסגות בגלים שונים" },
    intro: { en: "Computed from the dispersion relation of each wave, except the ultracold gas, which was measured. For glass the relation is Malitson's formula for fused silica. The electron's crest speed counts kinetic energy only.", he: "מחושב מיחס הנפיצה של כל גל, מלבד הגז הקר במיוחד, שנמדד. לזכוכית משמשת הנוסחה של מליטסון לסיליקה מותכת. מהירות הפסגות של האלקטרון סופרת אנרגיה קינטית בלבד." },
    header: [{ en: "Wave", he: "גל" }, { en: "Crests", he: "פסגות" }, { en: "Group", he: "קבוצה" }, { en: "Group ÷ crests", he: "קבוצה ÷ פסגות" }],
    rows: [
      [{ en: "Light in vacuum", he: "אור בריק" }, "299 792 km/s", "299 792 km/s", "1"],
      [{ en: "Yellow light in fused silica (589 nm)", he: "אור צהוב בסיליקה מותכת (⁦589 nm⁩)" }, "205 600 km/s", "202 700 km/s", "0.986"],
      [{ en: "Light in an ultracold sodium gas (1999)", he: "אור בגז נתרן קר במיוחד (1999)" }, "–", "17 m/s", "–"],
      [{ en: "Swell, period 15 s, deep water", he: "גלי גיבוע, זמן מחזור ⁦15 s⁩, מים עמוקים" }, "23.4 m/s", "11.7 m/s", "0.50"],
      [{ en: "Swell, period 8 s, deep water", he: "גלי גיבוע, זמן מחזור ⁦8 s⁩, מים עמוקים" }, "12.5 m/s", "6.2 m/s", "0.50"],
      [{ en: "Tsunami 200 km long, ocean 4 km deep", he: "צונאמי באורך ⁦200 km⁩, אוקיינוס בעומק ⁦4 km⁩" }, "198 m/s", "197 m/s", "0.99"],
      [{ en: "Ripple 5 mm long, clean water", he: "אדווה באורך ⁦5 mm⁩, מים נקיים" }, "0.32 m/s", "0.45 m/s", "1.42"],
      [{ en: "Electron of 100 eV", he: "אלקטרון של ⁦100 eV⁩" }, "2970 km/s", "5930 km/s", "2"],
    ],
  },
  timeline: [
    {
      year: "1839",
      title: { en: "Hamilton's two velocities", he: "שתי המהירויות של המילטון" },
      text: { en: "[[person:william-rowan-hamilton|William Rowan Hamilton]] tells the Royal Irish Academy that vibration spreads at ds/dk while its phase moves at s/k (his s is our ω), a result he believes to be new. The full memoir never appears, and the work is forgotten until the twentieth century.", he: "[[person:william-rowan-hamilton|ויליאם רואן המילטון]] מספר לאקדמיה המלכותית האירית שהתנודה מתפשטת ב־⁦ds/dk⁩ ואילו המופע שלה נע ב־⁦s/k⁩ (ה־⁦s⁩ שלו הוא ⁦ω⁩ שלנו), תוצאה שלדעתו היא חדשה. החיבור המלא אינו מופיע לעולם, והעבודה נשכחת עד המאה העשרים." },
    },
    {
      year: "1844",
      title: { en: "Seen on water", he: "רואים את זה במים" },
      text: { en: "At about this time John Scott Russell reports that a group of waves on water moves at a different speed from the waves in it. The observation attracts little interest.", he: "בערך בזמן הזה מדווח ג׳ון סקוט ראסל שקבוצת גלים במים נעה במהירות שונה מזו של הגלים שבתוכה. התצפית מעוררת מעט עניין." },
    },
    {
      year: "1876",
      title: { en: "An examination question", he: "שאלה בבחינה" },
      text: { en: "[[person:george-gabriel-stokes|George Gabriel Stokes]] finds that a group on deep water moves at half the speed of its waves, and sets the problem to students in the Smith's Prize examination at Cambridge.", he: "[[person:george-gabriel-stokes|ג׳ורג׳ גבריאל סטוקס]] מוצא שקבוצה במים עמוקים נעה בחצי מהמהירות של הגלים שלה, ונותן את הבעיה לסטודנטים בבחינה על פרס סמית בקיימברידג׳." },
    },
    {
      year: "1877",
      title: { en: "Energy goes with the group", he: "האנרגיה הולכת עם הקבוצה" },
      text: { en: "[[person:osborne-reynolds|Osborne Reynolds]] and [[person:john-william-strutt-rayleigh|Lord Rayleigh]] show that the energy of water waves travels at the group velocity. Rayleigh gives the general relation between the two speeds.", he: "[[person:osborne-reynolds|אוסבורן ריינולדס]] ו[[person:john-william-strutt-rayleigh|לורד ריילי]] מראים שהאנרגיה של גלי מים נעה במהירות החבורה. ריילי נותן את הקשר הכללי בין שתי המהירויות." },
    },
    {
      year: "1914",
      title: { en: "Faster than light, but no faster signal", he: "מהר מהאור, אבל בלי אות מהיר יותר" },
      text: { en: "Arnold Sommerfeld and Léon Brillouin study light in an absorbing medium, where the group velocity can exceed c, and prove that the front of a signal still moves at c.", he: "ארנולד זומרפלד ולאון ברילואן חוקרים אור בתווך בולע, שבו מהירות החבורה יכולה לעבור את ⁦c⁩, ומוכיחים שהחזית של אות עדיין נעה ב־⁦c⁩." },
    },
    {
      year: "1924",
      title: { en: "The speed of a particle", he: "המהירות של חלקיק" },
      text: { en: "[[person:louis-de-broglie|Louis de Broglie]] proves that the group velocity of the waves he assigns to a body equals the speed of the body.", he: "[[person:louis-de-broglie|לואי דה ברויי]] מוכיח שמהירות החבורה של הגלים שהוא מייחס לגוף שווה למהירות הגוף." },
    },
    {
      year: "1999",
      title: { en: "Light at 17 metres per second", he: "אור ב־17 מטרים בשנייה" },
      text: { en: "Lene Vestergaard Hau and colleagues slow light pulses in an ultracold gas to one part in twenty million of their speed in vacuum.", he: "לנה וסטרגור האו ועמיתיה מאטים פולסי אור בגז קר במיוחד לחלק אחד מעשרים מיליון של מהירותם בריק." },
    },
  ],
  questions: [
    {
      question: { en: "What is the difference between group velocity and phase velocity?", he: "מה ההבדל בין מהירות חבורה למהירות מופע?" },
      answer: { en: "Phase velocity is the speed of one crest, $\\omega/k$. Group velocity is the speed of the whole group, $d\\omega/dk$. Watch a group of ripples on a pond: single crests appear at its rear, move through it and vanish at its front, while the group follows more slowly.", he: "מהירות המופע היא המהירות של פסגה אחת, $\\omega/k$. מהירות החבורה היא המהירות של הקבוצה כולה, $d\\omega/dk$. הסתכלו על קבוצת אדוות בבריכה: פסגות בודדות מופיעות מאחור, עוברות דרכה ונעלמות בחזית, והקבוצה עוקבת לאט יותר." },
    },
    {
      question: { en: "Can group velocity be faster than light?", he: "האם מהירות חבורה יכולה להיות גדולה ממהירות האור?" },
      answer: { en: "Yes, near an absorption line in a material, where the pulse is also weakened and reshaped. It carries no message faster than light, because the front of any signal still moves at c at most.", he: "כן, קרוב לקו בליעה בחומר, ושם הפולס גם נחלש ומשנה צורה. הוא אינו נושא הודעה מהר מהאור, כי החזית של כל אות עדיין נעה לכל היותר ב־⁦c⁩." },
    },
    {
      question: { en: "Why is the group velocity of deep-water waves half the phase velocity?", he: "מדוע מהירות החבורה של גלים במים עמוקים היא חצי ממהירות המופע?" },
      answer: { en: "Because ω grows as the square root of k, $\\omega = \\sqrt{gk}$. The slope of a square-root curve at any point is half the slope of the line from the origin to that point.", he: "כי ⁦ω⁩ גדלה כמו השורש הריבועי של ⁦k⁩, ‏$\\omega = \\sqrt{gk}$. השיפוע של עקומת שורש בכל נקודה הוא חצי מהשיפוע של הקו מהראשית לאותה נקודה." },
    },
    {
      question: { en: "Is group velocity the speed of energy?", he: "האם מהירות החבורה היא מהירות האנרגיה?" },
      answer: { en: "In media that absorb little, yes: light in clear glass, water waves and matter waves all carry their energy at the group velocity. Where absorption is strong the two are different things.", he: "בתווכים שבולעים מעט, כן: אור בזכוכית שקופה, גלי מים וגלי חומר נושאים כולם את האנרגיה שלהם במהירות החבורה. במקום שהבליעה חזקה, אלה שני דברים שונים." },
    },
  ],
  related: ["phase-velocity", "dispersion-relation", "wave-packet", "group-velocity-em", "dispersion", "beats", "matter-wave"],
  links: [
    {
      url: "https://ftp6.gwdg.de/pub/EMIS/classics/Hamilton/VibLight.tex",
      label: { en: "Hamilton, Researches respecting vibration (1839)", he: "המילטון, מחקרים על תנודה (1839)" },
      publisher: "EMIS Electronic Library",
    },
    {
      url: "https://archive.org/details/propagationofdis029099mbp",
      label: { en: "Havelock, The Propagation of Disturbances in Dispersive Media (1914)", he: "הבלוק, התקדמות של הפרעות בתווכים נפיצים (1914)" },
      publisher: "Internet Archive",
    },
    {
      url: "https://maths.ucd.ie/~plynch/Publications/Preprint-Chapter6.pdf",
      label: { en: "Stokes's fundamental contributions to fluid dynamics (P. Lynch)", he: "התרומות היסודיות של סטוקס לדינמיקת הזורמים (פ׳ לינץ׳)" },
      publisher: "University College Dublin",
    },
    {
      url: "https://www.nature.com/articles/024382a0",
      label: { en: "Rayleigh, The velocity of light (1881)", he: "ריילי, מהירות האור (1881)" },
      publisher: "Nature",
    },
    {
      url: "https://groups.seas.harvard.edu/haulab/publications/pdf/Slow_Light_1999.pdf",
      label: { en: "Hau and others, Light speed reduction to 17 metres per second (1999)", he: "האו ואחרים, האטת האור ל־17 מטרים בשנייה (1999)" },
      publisher: "Harvard University",
    },
    {
      url: "https://arxiv.org/abs/2005.06635",
      label: { en: "Models of swell propagation across the Pacific, with the 1963 data", he: "מודלים להתקדמות גלי גיבוע באוקיינוס השקט, עם הנתונים מ־1963" },
      publisher: "arXiv",
    },
    {
      url: "https://arxiv.org/abs/1302.2586",
      label: { en: "From Sommerfeld and Brillouin forerunners to optical precursors", he: "מהמבשרים של זומרפלד וברילואן אל המבשרים האופטיים" },
      publisher: "arXiv",
    },
  ],
};
