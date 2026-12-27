import type { TermArticle } from "./types";

const ARROW = { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" } as const;

export const hTheorem: TermArticle = {
  seo: {
    title: { en: "H-Theorem: What Boltzmann Proved, and What He Assumed", he: "משפט H: מה בולצמן הוכיח, ומה הוא הניח" },
    description: { en: "The H-theorem says that collisions drive a gas to Maxwell's spread of speeds while a quantity H falls. Its meaning, its hidden assumption, its limits.", he: "משפט H אומר שהתנגשויות מביאות גז להתפלגות המהירויות של מקסוול בזמן שגודל בשם H יורד. מה המשמעות, מה ההנחה החבויה ומה הגבולות." },
  },
  definition: [
    { en: "The H-theorem is a result of [[person:ludwig-boltzmann|Ludwig Boltzmann]] about how a gas settles. Whatever speeds its molecules start with, collisions spread them out until they follow [[term:maxwell-boltzmann-distribution|Maxwell's distribution]]. On the way a certain quantity, called H, can only fall.", he: "משפט H הוא תוצאה של [[person:ludwig-boltzmann|לודוויג בולצמן]] שמתארת איך גז מתייצב. לא משנה באילו מהירויות המולקולות מתחילות, ההתנגשויות מפזרות אותן עד שהן מתאימות ל[[term:maxwell-boltzmann-distribution|התפלגות של מקסוול]]. בדרך, גודל מסוים שנקרא H יכול רק לקטון." },
    { en: "H measures how far a gas is from that final state. It is large when the molecules are all alike, for example all at one speed, and lowest when the speeds are spread in Maxwell's way. For a dilute gas H with a minus sign is the [[term:entropy|entropy]], up to a constant factor. So the theorem says that the entropy rises, and it seems to say so from the collisions alone.", he: "H מודד כמה רחוק הגז מהמצב הסופי הזה. הוא גדול כשכל המולקולות דומות, למשל כשלכולן אותה מהירות, והוא הקטן ביותר כשהמהירויות מפוזרות לפי מקסוול. בגז דליל, H בסימן מינוס הוא [[term:entropy|האנטרופיה]], עד כדי גורם קבוע. לכן המשפט אומר שהאנטרופיה עולה, ונראה שהוא אומר זאת מתוך ההתנגשויות לבדן." },
    {
      scene: "SettlingGasScene",
      caption: { en: "A gas that starts with one speed settles, and H falls. After three collisions for each molecule little is left to do. The graph shows how far H is above its lowest value, in powers of ten. With 1000 molecules it ends in a tremble, and with fewer it trembles more.", he: "גז שמתחיל במהירות אחת מתייצב, ו־H יורד. אחרי שלוש התנגשויות לכל מולקולה כמעט לא נשאר מה לעשות. הגרף מראה בכמה H גדול מהערך הנמוך ביותר שלו, בחזקות של עשר. עם 1000 מולקולות הוא מסתיים ברעד, ועם פחות מולקולות הרעד גדול יותר." },
    },
    { en: "The theorem rests on an assumption that is easy to miss: two molecules about to collide know nothing of each other. That is nearly always true, but it does not follow from the laws of motion. Finding this out took more than twenty years of argument.", he: "המשפט נשען על הנחה שקל לא לשים לב אליה: שתי מולקולות שעומדות להתנגש לא יודעות דבר זו על זו. זה נכון כמעט תמיד, אבל זה לא נובע מחוקי התנועה. נדרשו יותר מעשרים שנה של ויכוחים כדי לגלות זאת." },
  ],
  sections: [
    {
      title: { en: "What H measures", he: "מה H מודד" },
      blocks: [
        { en: "Sort the molecules by velocity. Write $f(v)$ for the density of molecules at velocity $v$, so that a crowded velocity has a large $f$. Then average the logarithm of $f$ over all the molecules. A crowded distribution gives a high average, a spread-out one a low average. That is H.", he: "מיינו את המולקולות לפי המהירות. סמנו ב־$f(v)$ את צפיפות המולקולות במהירות $v$, כך שלמהירות צפופה יש $f$ גדול. אחר כך חשבו את הממוצע של הלוגריתם של $f$ על כל המולקולות. התפלגות צפופה נותנת ממוצע גבוה, והתפלגות מפוזרת ממוצע נמוך. זה H." },
        { en: "Collisions cannot change the total energy, so the speeds cannot spread without limit. Among all the distributions with the same energy, Maxwell's has the lowest H. Once the gas has it, collisions go on, but as many molecules leave each velocity as arrive there.", he: "התנגשויות לא יכולות לשנות את האנרגיה הכוללת, ולכן המהירויות לא יכולות להתפזר בלי גבול. מכל ההתפלגויות עם אותה אנרגיה, לזו של מקסוול יש ה־H הנמוך ביותר. כשהגז כבר הגיע אליה ההתנגשויות נמשכות, אבל כל מהירות עוזבות מולקולות כמספר אלה שמגיעות אליה." },
        { en: "The fall is quick. In air every molecule collides about seven billion times a second, so the three collisions of the figure take less than half a billionth of a second. What takes time in a room is different: for heat or a smell to get from one place to another, molecules have to travel.", he: "הירידה מהירה. באוויר כל מולקולה מתנגשת בערך שבעה מיליארד פעמים בשנייה, ולכן שלוש ההתנגשויות של האיור נמשכות פחות מחצי מיליארדית השנייה. מה שלוקח זמן בחדר הוא דבר אחר: כדי שחום או ריח יעברו ממקום למקום, מולקולות צריכות לנוע לשם." },
      ],
    },
    {
      title: { en: "The hidden assumption", he: "ההנחה החבויה" },
      blocks: [
        { en: "Boltzmann had to say how often molecules of two given velocities meet. He took the number to be proportional to how many there are of each, multiplied together. This is right if the velocities of two partners are independent before they collide. The rule is known by its German name, *Stosszahlansatz*, the assumption about the number of collisions, or as *molecular chaos*.", he: "בולצמן היה צריך לומר כמה פעמים נפגשות מולקולות בשתי מהירויות נתונות. הוא קבע שהמספר פרופורציוני לכמות המולקולות בכל אחת מהן, זו כפול זו. זה נכון אם המהירויות של שתי השותפות בלתי תלויות לפני ההתנגשות. הכלל ידוע בשמו הגרמני, *Stosszahlansatz*, ההנחה על מספר ההתנגשויות, או בשם *כאוס מולקולרי*." },
        { en: "After a collision the two are no longer independent: they have shared energy and momentum. Usually this does not matter, because they fly off and meet others. But turn every velocity round, as [[person:josef-loschmidt|Josef Loschmidt]] suggested in 1876, and each molecule is on its way to a partner it has already met. Now the assumption is false, and the theorem says nothing.", he: "אחרי ההתנגשות השתיים כבר אינן בלתי תלויות: הן חלקו ביניהן אנרגיה ותנע. בדרך כלל זה לא משנה, כי הן מתרחקות ופוגשות אחרות. אבל הפכו כל מהירות, כמו שהציע [[person:josef-loschmidt|יוזף לושמידט]] ב־1876, וכל מולקולה נמצאת בדרך אל שותפה שכבר פגשה. עכשיו ההנחה שגויה, והמשפט לא אומר דבר." },
        {
          scene: "LoschmidtReversalScene",
          caption: { en: "Where the assumption of strangers fails. The discs spread from a corner, and their entropy rises as the theorem leads one to expect. At the marked moment all velocities are turned round. Every disc now meets its old partners in reverse order, and the entropy falls. A small error in the turn makes them strangers again.", he: "איפה נכשלת ההנחה שהמולקולות זרות זו לזו. הדיסקיות מתפשטות מפינה, והאנטרופיה שלהן עולה כפי שהמשפט מוביל לצפות. ברגע המסומן כל המהירויות מתהפכות. עכשיו כל דיסקית פוגשת את שותפותיה הישנות בסדר הפוך, והאנטרופיה יורדת. שגיאה קטנה בהיפוך הופכת אותן שוב לזרות." },
        },
        { en: "This is [[term:loschmidt-paradox|Loschmidt's paradox]]. In 1894 the English mathematician Samuel Burbury pointed to the extra condition in the proof. It holds before collisions and not after them, so a direction of time had been put in by hand. In 1895 Boltzmann himself wrote: \"It can never be proved from the equations of motion alone, that the minimum function H must always decrease.\" What can be said is that a fall is far more likely than a rise.", he: "זהו [[term:loschmidt-paradox|פרדוקס לושמידט]]. ב־1894 הצביע המתמטיקאי האנגלי סמואל ברברי על התנאי הנוסף שבהוכחה. הוא מתקיים לפני התנגשויות ולא אחריהן, כלומר כיוון של זמן הוכנס פנימה ביד. ב־1895 כתב בולצמן עצמו: ״לעולם אי אפשר להוכיח ממשוואות התנועה לבדן שפונקציית המינימום H חייבת תמיד לקטון״. מה שאפשר לומר הוא שירידה סבירה הרבה יותר מעלייה." },
      ],
    },
    {
      title: { en: "What is left of the theorem", he: "מה נשאר מהמשפט" },
      blocks: [
        { en: "A great deal. As a statement about what nearly always happens in a dilute gas it is right, and the equation behind it, the Boltzmann equation, is used to calculate the flow of heat, the friction of gases and the air around a spacecraft high in the atmosphere.", he: "הרבה מאוד. כטענה על מה שקורה כמעט תמיד בגז דליל הוא נכון, ובמשוואה שמאחוריו, משוואת בולצמן, משתמשים כדי לחשב את זרימת החום, את החיכוך בגזים ואת האוויר סביב חללית גבוה באטמוספרה." },
        { en: "Mathematicians have also shown how it follows from mechanics. In 1975 Oscar Lanford proved that for a very dilute gas of hard balls, starting from a disordered state, the Boltzmann equation holds for almost every arrangement of the balls, at least for a short time. In 2024 Yu Deng, Zaher Hani and Xiao Ma announced a proof for long times. The assumption of strangers is then needed only at the start.", he: "מתמטיקאים גם הראו איך הוא נובע מהמכניקה. ב־1975 הוכיח אוסקר לנפורד שבגז דליל מאוד של כדורים קשיחים, שמתחיל במצב לא מסודר, משוואת בולצמן נכונה כמעט לכל סידור של הכדורים, לפחות לזמן קצר. ב־2024 הודיעו יו דנג, זאהר האני ושיאו מא על הוכחה לזמנים ארוכים. ההנחה שהמולקולות זרות זו לזו דרושה אז רק בהתחלה." },
        { en: "Three limits remain. H is an average for very many molecules; in a small gas it also takes small steps upwards. It counts one molecule at a time, so in a dense gas or a liquid, where neighbours hold energy together, minus H is no longer the entropy. And if one waits absurdly long, a closed gas comes back near its start, as [[term:poincare-recurrence|Poincaré's theorem]] says.", he: "נשארים שלושה גבולות. H הוא ממוצע על המון מולקולות; בגז קטן הוא עושה גם צעדים קטנים כלפי מעלה. הוא סופר כל מולקולה לבדה, ולכן בגז צפוף או בנוזל, שבהם שכנות אוצרות אנרגיה יחד, מינוס H כבר אינו האנטרופיה. ואם מחכים זמן ארוך עד אבסורד, גז סגור חוזר אל קרבת ההתחלה שלו, כמו שאומר [[term:poincare-recurrence|משפט ההישנות של פואנקרה]]." },
        { en: "The [[/thermodynamics/the-arrow-of-time|topic on the arrow of time]] tells how this quarrel led Boltzmann to count states instead. In the [[/play/gas-lab|Gas Lab]] you can release a gas and turn it round yourself.", he: "[[/thermodynamics/the-arrow-of-time|העמוד על חץ הזמן]] מספר איך הוויכוח הזה הוביל את בולצמן לספור מצבים במקום זאת. ב[[/play/gas-lab|מעבדת הגז]] אפשר לשחרר גז ולהפוך אותו בעצמכם." },
      ],
    },
  ],
  formulas: [
    {
      tex: "H = \\int f(\\mathbf{v})\\,\\ln f(\\mathbf{v})\\;d^3v",
      text: { en: "The definition of H. f(v) says how many molecules there are at each velocity. The integral adds up f times its own logarithm over all velocities.", he: "ההגדרה של H. ⁦f(v)⁩ אומרת כמה מולקולות יש בכל מהירות. האינטגרל מחבר את f כפול הלוגריתם של עצמה על פני כל המהירויות." },
      topic: ARROW,
    },
    {
      tex: "\\frac{dH}{dt} \\le 0",
      text: { en: "The theorem. H falls or stays the same, and it stays the same only for Maxwell's distribution. It holds for a dilute gas whose molecules are strangers before each collision.", he: "המשפט. H יורד או נשאר כפי שהוא, ונשאר כפי שהוא רק בהתפלגות של מקסוול. הוא נכון בגז דליל שהמולקולות שלו זרות זו לזו לפני כל התנגשות." },
      topic: ARROW,
    },
    {
      tex: "S = -k_B H + \\text{const}",
      text: { en: "The link with entropy, for a dilute gas with H taken over all its molecules. When H falls by one, the entropy rises by one Boltzmann constant, 1.38 × 10⁻²³ J/K.", he: "הקשר לאנטרופיה, בגז דליל, כש־H נלקח על כל המולקולות. כש־H יורד באחד, האנטרופיה עולה בקבוע בולצמן אחד, ⁦1.38 × 10⁻²³ J/K⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    },
  ],
  table: {
    title: { en: "How fast a gas settles", he: "כמה מהר גז מתייצב" },
    intro: { en: "Our own calculation, for 20,000 hard balls that all start at one speed. The times are for nitrogen at 300 K and 1 atm, with 0.14 ns between collisions. The first value depends on how finely the speeds are sorted.", he: "חישוב שלנו, ל־20,000 כדורים קשיחים שכולם מתחילים באותה מהירות. הזמנים הם לחנקן ב־⁦300 K⁩ וב־⁦1 atm⁩, עם ⁦0.14 ns⁩ בין התנגשויות. הערך הראשון תלוי בעדינות של מיון המהירויות." },
    header: [
      { en: "Collisions per molecule", he: "התנגשויות למולקולה" },
      { en: "Time in nitrogen (ns)", he: "הזמן בחנקן (ns)" },
      { en: "H above its lowest (k per molecule)", he: "H מעל הערך הנמוך ביותר (k למולקולה)" },
      { en: "Entropy still to gain (J/K per mole)", he: "האנטרופיה שעוד תיווסף (⁦J/K⁩ למול)" },
    ],
    rows: [
      ["0", "0", "1.97", "16"],
      ["1", "0.14", "0.38", "3.2"],
      ["2", "0.28", "0.10", "0.8"],
      ["3", "0.42", "0.03", "0.2"],
      ["4", "0.56", "0.01", "0.08"],
      ["6", "0.84", "0.001", "0.01"],
    ],
  },
  timeline: [
    { year: "1860", title: { en: "Maxwell's curve", he: "העקומה של מקסוול" }, text: { en: "[[person:james-clerk-maxwell|James Clerk Maxwell]] publishes the distribution of speeds in a gas at rest. He does not show how a gas gets there.", he: "[[person:james-clerk-maxwell|ג׳יימס קלרק מקסוול]] מפרסם את התפלגות המהירויות בגז במנוחה. הוא לא מראה איך גז מגיע אליה." } },
    { year: "1872", title: { en: "The theorem", he: "המשפט" }, text: { en: "Boltzmann publishes the equation for a gas out of balance and proves that a quantity, then written E, can only fall. He calls the result rigorously proved.", he: "בולצמן מפרסם את המשוואה לגז שאינו בשיווי משקל, ומוכיח שגודל אחד, שנכתב אז E, יכול רק לקטון. לדבריו התוצאה מוכחת בקפדנות." } },
    { year: "1876", title: { en: "The reversal objection", he: "טענת ההיפוך" }, text: { en: "Loschmidt remarks that a gas with all its velocities turned round would run back, so mechanics alone cannot make anything only fall.", he: "לושמידט מעיר שגז שכל המהירויות שלו מתהפכות היה רץ לאחור, ולכן המכניקה לבדה לא יכולה לגרום לשום דבר רק לקטון." } },
    { year: "1877", title: { en: "Counting instead", he: "לספור במקום זאת" }, text: { en: "Boltzmann replies that such states exist but are far outnumbered, and goes on to count the ways to arrange a gas.", he: "בולצמן עונה שמצבים כאלה קיימים אבל נמצאים במיעוט עצום, וממשיך לספירת הדרכים לסדר גז." } },
    { year: "1890", title: { en: "The letter H", he: "האות H" }, text: { en: "Burbury writes H for the quantity. Boltzmann takes the letter over a few years later.", he: "ברברי כותב H לגודל הזה. בולצמן מאמץ את האות כמה שנים אחר כך." } },
    { year: "1894–1895", title: { en: "What does it prove?", he: "מה זה מוכיח?" }, text: { en: "Edward Culverwell asks in *Nature*: \"Will anyone say exactly what the H-theorem proves?\" The answers disagree. Burbury names the hidden condition.", he: "אדוארד קולברוול שואל ב־*Nature*: ״האם מישהו יאמר בדיוק מה מוכיח משפט H?״ התשובות לא מסכימות זו עם זו. ברברי מצביע על התנאי החבוי." } },
    { year: "1975", title: { en: "Lanford's theorem", he: "המשפט של לנפורד" }, text: { en: "Oscar Lanford derives the Boltzmann equation from the motion of hard balls, for a short time.", he: "אוסקר לנפורד גוזר את משוואת בולצמן מהתנועה של כדורים קשיחים, לזמן קצר." } },
    { year: "2024", title: { en: "Long times", he: "זמנים ארוכים" }, text: { en: "Deng, Hani and Ma announce a derivation that lasts as long as the equation has a solution.", he: "דנג, האני ומא מודיעים על גזירה שתקפה כל עוד יש למשוואה פתרון." } },
  ],
  questions: [
    { question: { en: "What is the H-theorem in simple words?", he: "מהו משפט H במילים פשוטות?" }, answer: { en: "Collisions make a gas forget how it started. Its speeds spread until they follow Maxwell's curve, and the quantity H, which measures how far they still have to go, falls all the way down.", he: "התנגשויות גורמות לגז לשכוח איך התחיל. המהירויות שלו מתפזרות עד שהן מתאימות לעקומה של מקסוול, והגודל H, שמודד כמה דרך עוד נשארה, יורד עד הסוף." } },
    { question: { en: "Does the H-theorem prove the second law?", he: "האם משפט H מוכיח את החוק השני?" }, answer: { en: "Not from mechanics alone. It shows that entropy rises in a dilute gas if colliding molecules are independent of each other beforehand. That assumption already contains a direction of time.", he: "לא מתוך המכניקה לבדה. הוא מראה שהאנטרופיה עולה בגז דליל אם מולקולות מתנגשות אינן תלויות זו בזו לפני ההתנגשות. ההנחה הזאת כבר מכילה כיוון של זמן." } },
    { question: { en: "What does the H stand for?", he: "מה פירוש האות H?" }, answer: { en: "It is only a label. Boltzmann first wrote E. Burbury used H in 1890, and Boltzmann adopted it. Some have suggested that a capital Greek eta was meant, which looks the same.", he: "זו רק תווית. בולצמן כתב בתחילה E. ברברי השתמש ב־H ב־1890, ובולצמן אימץ אותה. יש ששיערו שהכוונה הייתה לאות היוונית אטא גדולה, שנראית אותו דבר." } },
    { question: { en: "Can H ever go up?", he: "האם H יכול לעלות?" }, answer: { en: "Yes. In a small gas it takes little steps upwards all the time, and a gas with all its velocities reversed would raise H for a while. For the number of molecules in a room a noticeable rise is too unlikely to be seen.", he: "כן. בגז קטן הוא עושה כל הזמן צעדים קטנים כלפי מעלה, ובגז שכל המהירויות שלו התהפכו H היה עולה למשך זמן מה. במספר המולקולות שיש בחדר, עלייה מורגשת היא בלתי סבירה מכדי שנראה אותה." } },
    { question: { en: "Is H the same as entropy?", he: "האם H הוא אותו דבר כמו אנטרופיה?" }, answer: { en: "For a dilute gas, minus H times the Boltzmann constant is the entropy, apart from a constant. For a dense gas or a liquid it is not, because H ignores how molecules depend on their neighbours.", he: "בגז דליל, מינוס H כפול קבוע בולצמן הוא האנטרופיה, עד כדי קבוע. בגז צפוף או בנוזל לא, כי H מתעלם מהתלות של מולקולות בשכנותיהן." } },
  ],
  related: ["loschmidt-paradox", "entropy", "maxwell-boltzmann-distribution", "poincare-recurrence", "arrow-of-time", "boltzmann-entropy-formula", "kinetic-theory", "mean-free-path"],
  links: [
    { url: "https://plato.stanford.edu/entries/statphys-Boltzmann/", label: { en: "Uffink, Boltzmann's work in statistical physics: the theorem of 1872, the debate in Nature, the quotation of 1895", he: "אופינק, עבודתו של בולצמן בפיזיקה סטטיסטית, באנגלית: המשפט מ־1872, הוויכוח ב־Nature, הציטוט מ־1895" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://plato.stanford.edu/entries/statphys-statmech/", label: { en: "Frigg and Werndl, Philosophy of statistical mechanics: the Boltzmann equation and its assumption", he: "פריג וורנדל, הפילוסופיה של המכניקה הסטטיסטית, באנגלית: משוואת בולצמן וההנחה שלה" }, publisher: "Stanford Encyclopedia of Philosophy" },
    { url: "https://en.wikipedia.org/wiki/H-theorem", label: { en: "H-theorem, with the history of the letter", he: "משפט H, עם ההיסטוריה של האות" }, publisher: "Wikipedia" },
    { url: "https://arxiv.org/abs/2408.07818", label: { en: "Deng, Hani and Ma, Long time derivation of the Boltzmann equation from hard sphere dynamics (2024), with Lanford's result", he: "דנג, האני ומא, גזירה לזמנים ארוכים של משוואת בולצמן מהדינמיקה של כדורים קשיחים (2024), באנגלית, עם התוצאה של לנפורד" }, publisher: "arXiv" },
  ],
};
