import type { TermArticle } from "./types";

const BROWNIAN = { branchSlug: "thermodynamics", topicSlug: "brownian-motion" } as const;
const FLUCTUATIONS = { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" } as const;

export const einsteinRelation: TermArticle = {
  seo: {
    title: { en: "Einstein Relation D = μkT: Meaning, Forms and Uses", he: "יחס איינשטיין D = μkT: משמעות, צורות ושימושים" },
    description: { en: "The Einstein relation ties how fast particles spread to how easily they are pushed: D = μkT. Its forms for grains, ions and electrons, with examples.", he: "יחס איינשטיין קושר בין המהירות שבה חלקיקים מתפשטים לקלות שבה דוחפים אותם: ⁦D = μkT⁩. הצורות שלו לגרגירים, ליונים ולאלקטרונים, עם דוגמאות." },
  },
  definition: [
    { en: "The Einstein relation connects two things a small particle does in a liquid or a gas. Left alone, it wanders. Pushed, it drifts. The relation says that a particle which is easy to push also wanders easily, and that the ratio of the two is fixed by the temperature alone: $D = \\mu\\,k_BT$.", he: "יחס איינשטיין קושר בין שני דברים שחלקיק קטן עושה בנוזל או בגז. כשמניחים לו, הוא נודד. כשדוחפים אותו, הוא נסחף. היחס אומר שחלקיק שקל לדחוף גם נודד בקלות, ושהמנה של השניים נקבעת לפי הטמפרטורה בלבד: $D = \\mu\\,k_BT$." },
    { en: "Here $D$ is the diffusion coefficient, a measure of how fast particles spread by [[term:diffusion|diffusion]]. The mobility $\\mu$ is the steady speed a particle reaches per unit of force. And $k_BT$, the [[term:boltzmann-constant|Boltzmann constant]] times the temperature, is the energy scale of heat, $4.05 \\times 10^{-21}$ J at 20 °C. The famous $E = mc^2$, from the same year, is a different matter.", he: "כאן $D$ הוא מקדם הדיפוזיה, מידה לקצב שבו חלקיקים מתפשטים ב[[term:diffusion|דיפוזיה]]. הניידות $\\mu$ היא המהירות הקבועה שחלקיק מגיע אליה לכל יחידה של כוח. ו־$k_BT$, [[term:boltzmann-constant|קבוע בולצמן]] כפול הטמפרטורה, הוא סולם האנרגיה של החום, $4.05 \\times 10^{-21}$ ג׳אול ב־⁦20 °C⁩. הנוסחה המפורסמת $E = mc^2$, מאותה שנה, היא עניין אחר." },
    {
      scene: "PushedCloudScene",
      caption: { en: "Push a cloud of grains, and it drifts and widens at once. The drift of its middle gives the mobility, and its growing width gives the diffusion coefficient. Divide one by the other. Whatever the push and however thick the liquid, the answer is kT, up to the scatter of 800 grains.", he: "דחפו ענן של גרגירים, והוא נסחף ומתרחב בבת אחת. הסחיפה של האמצע שלו נותנת את הניידות, והרוחב הגדל שלו נותן את מקדם הדיפוזיה. חלקו אחד באחר. תהיה הדחיפה אשר תהיה, ויהיה הנוזל סמיך ככל שיהיה, התשובה היא kT, עד כדי הפיזור של 800 גרגירים." },
    },
    { en: "For a ball of radius $r$ in a liquid of [[term:viscosity|viscosity]] $\\eta$ the mobility is known from [[term:stokes-law|Stokes' law]], and the relation becomes $D = k_BT/6\\pi\\eta r$. This form is called the Stokes–Einstein relation.", he: "לכדור ברדיוס $r$ בנוזל עם [[term:viscosity|צמיגות]] $\\eta$ הניידות ידועה מ[[term:stokes-law|חוק סטוקס]], והיחס נעשה $D = k_BT/6\\pi\\eta r$. הצורה הזאת נקראת יחס סטוקס–איינשטיין." },
  ],
  sections: [
    {
      title: { en: "One cause, two effects", he: "סיבה אחת, שתי תוצאות" },
      blocks: [
        { en: "Why should wandering have anything to do with being pushed? Because the same molecules are behind both. They strike the particle from all sides and make it jitter. When it is dragged through them, it meets them head on, and their blows hold it back. Thick syrup brakes a grain strongly, and for the same reason lets it wander only a little.", he: "למה שיהיה קשר בין הנדידה לדחיפה? כי אותן מולקולות עומדות מאחורי שתיהן. הן מכות בחלקיק מכל צד וגורמות לו לרצד. כשגוררים אותו דרכן, הוא פוגש אותן חזיתית, והמכות שלהן מעכבות אותו. סירופ סמיך בולם גרגיר חזק, ומאותה סיבה מאפשר לו לנדוד רק מעט." },
        { en: "The exact link comes from rest. Let grains in a tall glass sink under their weight until nothing changes any more. Downwards there is a steady drift, set by $\\mu$. Upwards there is diffusion, from the crowded bottom to the emptier top, set by $D$. The two streams cancel. How the crowding falls with height is known from the theory of heat, and it contains only $k_BT$ and the weight. The weight drops out in the end, and $D = \\mu\\,k_BT$ is left. The [[/thermodynamics/brownian-motion|topic on Brownian motion]] goes through the steps for a ball.", he: "את הקשר המדויק נותן מצב של מנוחה. תנו לגרגירים בכוס גבוהה לשקוע תחת משקלם עד ששום דבר כבר לא משתנה. כלפי מטה יש סחיפה קבועה, ש־$\\mu$ קובע. כלפי מעלה יש דיפוזיה, מהתחתית הצפופה אל החלק העליון הריק יותר, ש־$D$ קובע. שני הזרמים מתקזזים. איך הצפיפות יורדת עם הגובה ידוע מהתאוריה של החום, ויש בזה רק $k_BT$ והמשקל. המשקל נעלם בסוף, ונשאר $D = \\mu\\,k_BT$. [[/thermodynamics/brownian-motion|הנושא על תנועה בראונית]] עובר על השלבים בשביל כדור." },
        { en: "Try a number. A grain $1\\ \\mu\\text{m}$ across in water moves at $0.11\\ \\mu\\text{m/s}$ when it is pushed with one femtonewton, a millionth of a billionth of a newton. That is $\\mu = 1.06 \\times 10^{8}$ metres per second and newton. Times $4.05 \\times 10^{-21}$ J this gives $D = 4.3 \\times 10^{-13}\\ \\text{m}^2/\\text{s}$, and it is what a microscope finds.", he: "נסו מספר. גרגיר בקוטר $1\\ \\mu\\text{m}$ במים נע ב־$0.11\\ \\mu\\text{m/s}$ כשדוחפים אותו בפמטו־ניוטון אחד, מיליונית של מיליארדית הניוטון. כלומר $\\mu = 1.06 \\times 10^{8}$ מטרים לשנייה לניוטון. כפול $4.05 \\times 10^{-21}$ ג׳אול, זה נותן $D = 4.3 \\times 10^{-13}\\ \\text{m}^2/\\text{s}$, וזה מה שמוצאים במיקרוסקופ." },
      ],
    },
    {
      title: { en: "A balance for molecules", he: "מאזניים למולקולות" },
      blocks: [
        { en: "In 1905 the relation had a practical side. The spreading of visible grains can be measured with a ruler and a clock, and so can the size of the grains and the thickness of the liquid. Only $k_B$ was poorly known. It could now be read off.", he: "ב־1905 היה ליחס צד מעשי. את ההתפשטות של גרגירים נראים אפשר למדוד בסרגל ובשעון, וכך גם את גודל הגרגירים ואת הצמיגות של הנוזל. רק $k_B$ היה ידוע במידה גרועה. עכשיו אפשר היה לקרוא אותו." },
        { en: "With $k_B$ comes the number of molecules in a mole, $N_A = R/k_B$. This is how [[person:jean-baptiste-perrin|Jean Perrin]] and his students used the wandering of grains from 1908 on.", he: "עם $k_B$ בא מספר המולקולות במול, $N_A = R/k_B$. כך השתמשו [[person:jean-baptiste-perrin|ז׳אן בטיסט פרן]] ותלמידיו בנדידה של גרגירים מ־1908 והלאה." },
        {
          scene: "BrownianEnsembleScene",
          caption: { en: "Many wandering grains give back the Boltzmann constant. The mean square distance of simulated grains grows along the straight line 4Dt. Every 30 seconds each grain is marked. The value of D that follows gives k and Avogadro's number, with an error that shrinks as more grains are followed.", he: "גרגירים נודדים רבים מחזירים את קבוע בולצמן. ממוצע ריבועי המרחק של גרגירים מדומים גדל לאורך הקו הישר ⁦4Dt⁩. כל 30 שניות מסמנים כל גרגיר. הערך של D שמתקבל נותן את k ואת מספר אבוגדרו, עם שגיאה שקטנה ככל שעוקבים אחרי יותר גרגירים." },
        },
        { en: "Today $k_B$ is known exactly, and the relation is read the other way round. A measured $D$ gives the *size* of particles too small to be seen. The green fluorescent protein spreads in water with $D = 8.7 \\times 10^{-11}\\ \\text{m}^2/\\text{s}$. At 25 °C that belongs to a ball of radius 2.8 nm. Laboratories size proteins, viruses and drug particles in this way every day.", he: "היום $k_B$ ידוע במדויק, וקוראים את היחס בכיוון ההפוך. $D$ שנמדד נותן את ה*גודל* של חלקיקים קטנים מכדי לראותם. החלבון הפלואורסצנטי הירוק מתפשט במים עם $D = 8.7 \\times 10^{-11}\\ \\text{m}^2/\\text{s}$. ב־⁦25 °C⁩ זה מתאים לכדור ברדיוס ⁦2.8 nm⁩. מעבדות מודדות כך מדי יום את הגודל של חלבונים, נגיפים וחלקיקי תרופות." },
      ],
    },
    {
      title: { en: "The form for charges", he: "הצורה למטענים" },
      blocks: [
        { en: "Ions and electrons are pushed by an electric field, and electricians define mobility as speed per *field*, $\\mu_e$. The force is the charge $q$ times the field, so the relation reads $D = \\mu_e\\,k_BT/q$. The quantity $k_BT/q$ is a voltage, 25.9 millivolts at 300 K for one elementary charge.", he: "יונים ואלקטרונים נדחפים בשדה חשמלי, ובתורת החשמל מגדירים ניידות כמהירות ל*שדה*, $\\mu_e$. הכוח הוא המטען $q$ כפול השדה, ולכן היחס נעשה $D = \\mu_e\\,k_BT/q$. הגודל $k_BT/q$ הוא מתח, 25.9 מיליוולט ב־⁦300 K⁩ למטען יסודי אחד." },
        { en: "In silicon an electron has a mobility of at most $1400\\ \\text{cm}^2/\\text{(V·s)}$. Multiply by 0.0259 V, and you get $36\\ \\text{cm}^2/\\text{s}$, the value in the data tables. Everyone who designs transistors or solar cells uses this step. In 1952 a class of college teachers at Bell Laboratories measured both sides of it on germanium. A short pulse of charges was sent down a rod, and they timed its arrival and its widening. They found $D/\\mu_e = 0.0268 \\pm 0.0013$ V. The temperature called for 0.0262.", he: "בצורן הניידות של אלקטרון היא לכל היותר $1400\\ \\text{cm}^2/\\text{(V·s)}$. הכפילו ב־⁦0.0259 V⁩, ותקבלו $36\\ \\text{cm}^2/\\text{s}$, הערך שבטבלאות הנתונים. כל מי שמתכנן טרנזיסטורים או תאים סולריים משתמש בצעד הזה. ב־1952 מדדה כיתה של מורים ממכללות, במעבדות בל, את שני הצדדים שלו בגרמניום. פולס קצר של מטענים נשלח לאורך מוט, והם מדדו מתי הגיע ובכמה התרחב. הם מצאו $D/\\mu_e = 0.0268 \\pm 0.0013$ וולט. הטמפרטורה דרשה 0.0262." },
        { en: "For ions in water the same formula is called the Nernst–Einstein relation. From the conductivity of a very thin potassium solution it gives $D = 1.96 \\times 10^{-9}\\ \\text{m}^2/\\text{s}$ for the potassium ion.", he: "ליונים במים אותה נוסחה נקראת יחס נרנסט–איינשטיין. מהמוליכות של תמיסת אשלגן דלילה מאוד היא נותנת $D = 1.96 \\times 10^{-9}\\ \\text{m}^2/\\text{s}$ ליון האשלגן." },
      ],
    },
    {
      title: { en: "What it needs, and what came of it", he: "מה הוא דורש, ומה יצא ממנו" },
      blocks: [
        { en: "The relation holds at thermal equilibrium, for a drift that is proportional to the push. It fails where one of the two is missing. A swimming bacterium wanders far more than $k_BT$ allows, since it burns fuel. In a metal the electrons are so crowded that quantum rules forbid most of them to take part, and the Fermi energy enters in place of $k_BT$. The form with Stokes' law has a further limit: for a particle hardly larger than the molecules around it, $6\\pi\\eta r$ is only a rough guide.", he: "היחס נכון בשיווי משקל תרמי, ולסחיפה שפרופורציונלית לדחיפה. הוא נכשל כשאחד מהשניים חסר. חיידק ששוחה נודד הרבה יותר ממה ש־$k_BT$ מרשה, כי הוא שורף דלק. במתכת האלקטרונים צפופים כל כך שכללי הקוונטים אוסרים על רובם להשתתף, ובמקום $k_BT$ נכנסת אנרגיית פרמי. לצורה עם חוק סטוקס יש גבול נוסף: לחלקיק שגדול רק במעט מהמולקולות שסביבו, $6\\pi\\eta r$ הוא רק הערכה גסה." },
        { en: "It was the first clear case of something general. Whatever resists a push also makes noise when left alone. An electrical resistor has a faint random voltage across it, the [[term:johnson-noise|Johnson noise]], fixed by its resistance and its temperature. The law behind all such cases is the [[term:fluctuation-dissipation-theorem|fluctuation–dissipation theorem]], and the page on [[/thermodynamics/fluctuations-and-dissipation|fluctuations and dissipation]] is about it.", he: "זה היה המקרה הברור הראשון של משהו כללי. כל מה שמתנגד לדחיפה גם עושה רעש כשמניחים לו. על נגד חשמלי יש מתח אקראי חלש, [[term:johnson-noise|רעש ג׳ונסון]], שנקבע לפי ההתנגדות והטמפרטורה שלו. החוק שמאחורי כל המקרים האלה הוא [[term:fluctuation-dissipation-theorem|משפט התנודות והדיסיפציה]], והעמוד על [[/thermodynamics/fluctuations-and-dissipation|תנודות ודיסיפציה]] עוסק בו." },
      ],
    },
  ],
  formulas: [
    {
      tex: "D = \\mu\\,k_BT",
      text: { en: "The general form. μ is the steady speed per unit of force.", he: "הצורה הכללית. μ היא המהירות הקבועה ליחידה של כוח." },
      topic: FLUCTUATIONS,
    },
    {
      tex: "D = \\frac{k_BT}{6\\pi\\eta r}",
      text: { en: "The Stokes–Einstein relation, for a ball of radius r in a liquid of viscosity η.", he: "יחס סטוקס–איינשטיין, לכדור ברדיוס r בנוזל בצמיגות η." },
      topic: BROWNIAN,
    },
    {
      tex: "D = \\frac{\\mu_e\\,k_BT}{q}",
      text: { en: "The form for charges. Here μ_e is the electrical mobility, speed per unit of field, and q the charge.", he: "הצורה למטענים. כאן ⁦μ_e⁩ היא הניידות החשמלית, מהירות ליחידה של שדה, ו־q המטען." },
      topic: FLUCTUATIONS,
    },
  ],
  table: {
    title: { en: "The same ratio for very different things", he: "אותה מנה לדברים שונים מאוד" },
    intro: { en: "The mobility here is always speed per force. D divided by it is the energy kT of the temperature in the last column. Each row uses one measured number or Stokes' law, and the relation supplies the other.", he: "הניידות כאן היא תמיד מהירות לכוח. ‏D חלקי הניידות הוא האנרגיה kT בטמפרטורה שבטור האחרון. כל שורה משתמשת במספר אחד שנמדד או בחוק סטוקס, והיחס מספק את האחר." },
    header: [{ en: "What moves", he: "מה נע" }, { en: "Mobility μ, m/(N·s)", he: "הניידות μ, ⁦m/(N·s)⁩" }, { en: "D, m²/s", he: "⁦D, m²/s⁩" }, { en: "kT", he: "kT" }],
    rows: [
      [{ en: "Grain 1 µm across in water", he: "גרגיר בקוטר ⁦1 µm⁩ במים" }, "1.06 × 10⁸", "4.3 × 10⁻¹³", { en: "4.05 × 10⁻²¹ J at 293 K", he: "⁦4.05 × 10⁻²¹ J⁩ ב־⁦293 K⁩" }],
      [{ en: "Green fluorescent protein in water", he: "החלבון הפלואורסצנטי הירוק במים" }, "2.1 × 10¹⁰", "8.7 × 10⁻¹¹", { en: "4.12 × 10⁻²¹ J at 298 K", he: "⁦4.12 × 10⁻²¹ J⁩ ב־⁦298 K⁩" }],
      [{ en: "Potassium ion in water", he: "יון אשלגן במים" }, "4.8 × 10¹¹", "1.96 × 10⁻⁹", { en: "4.12 × 10⁻²¹ J at 298 K", he: "⁦4.12 × 10⁻²¹ J⁩ ב־⁦298 K⁩" }],
      [{ en: "Electron in pure silicon", he: "אלקטרון בצורן טהור" }, "8.7 × 10¹⁷", "3.6 × 10⁻³", { en: "4.14 × 10⁻²¹ J at 300 K", he: "⁦4.14 × 10⁻²¹ J⁩ ב־⁦300 K⁩" }],
    ],
  },
  timeline: [
    {
      year: "1888",
      title: { en: "Nernst and salts", he: "נרנסט ומלחים" },
      text: { en: "[[person:walther-nernst|Walther Nernst]] derives how fast a salt diffuses in water from how easily an electric force moves its ions.", he: "[[person:walther-nernst|ולטר נרנסט]] גוזר באיזה קצב מלח מתפשט במים מתוך הקלות שבה כוח חשמלי מזיז את היונים שלו." },
    },
    {
      year: "1900",
      title: { en: "Townsend and gases", he: "טאונסנד וגזים" },
      text: { en: "John Townsend publishes his work on ions that diffuse through gases. The Bell Laboratories paper of 1952 counts him and Nernst among those who had the essence of the relation before Einstein.", he: "ג׳ון טאונסנד מפרסם את עבודתו על יונים שעוברים דיפוזיה בגזים. המאמר של מעבדות בל מ־1952 מונה אותו ואת נרנסט עם אלה שהחזיקו בעיקר של היחס לפני איינשטיין." },
    },
    {
      year: "1904–1905",
      title: { en: "Sutherland in Melbourne", he: "סאתרלנד במלבורן" },
      text: { en: "William Sutherland presents the relation for a ball at a congress in New Zealand in January 1904. In the printed report a misprint drops Avogadro's number from the formula. The correct version appears in the Philosophical Magazine in June 1905.", he: "ויליאם סאתרלנד מציג את היחס לכדור בכינוס בניו זילנד בינואר 1904. בדוח המודפס טעות דפוס משמיטה מהנוסחה את מספר אבוגדרו. הגרסה הנכונה מופיעה ב־⁦Philosophical Magazine⁩ ביוני 1905." },
    },
    {
      year: "1905",
      title: { en: "Einstein's grains", he: "הגרגירים של איינשטיין" },
      text: { en: "[[person:albert-einstein|Albert Einstein]] has the relation in his doctoral thesis and in his paper on small particles in a liquid at rest. He sees that it can be tested with grains that are large enough to watch.", he: "היחס נמצא אצל [[person:albert-einstein|אלברט איינשטיין]] בעבודת הדוקטור שלו ובמאמרו על חלקיקים קטנים בנוזל במנוחה. הוא רואה שאפשר לבחון אותו בגרגירים שגדולים מספיק כדי לצפות בהם." },
    },
    {
      year: "1908",
      title: { en: "Perrin's experiments", he: "הניסויים של פרן" },
      text: { en: "[[person:jean-baptiste-perrin|Jean Perrin]] begins to publish on grains in water. Their wandering agrees with the formula and gives Avogadro's number.", he: "[[person:jean-baptiste-perrin|ז׳אן בטיסט פרן]] מתחיל לפרסם על גרגירים במים. הנדידה שלהם מתאימה לנוסחה ונותנת את מספר אבוגדרו." },
    },
    {
      year: "1952",
      title: { en: "Electrons obey too", he: "גם אלקטרונים מצייתים" },
      text: { en: "The Transistor Teachers Summer School at Bell Laboratories checks the relation directly for electrons and holes in germanium.", he: "בית הספר הקיצי למורים לטרנזיסטורים במעבדות בל בודק את היחס ישירות, באלקטרונים ובחורים בגרמניום." },
    },
  ],
  questions: [
    {
      question: { en: "What is the Einstein relation?", he: "מהו יחס איינשטיין?" },
      answer: { en: "The statement that the diffusion coefficient of a particle is its mobility times $k_BT$. It links how a particle spreads by itself to how it moves when it is pushed.", he: "הקביעה שמקדם הדיפוזיה של חלקיק הוא הניידות שלו כפול $k_BT$. היא קושרת בין הדרך שבה חלקיק מתפשט מעצמו לדרך שבה הוא נע כשדוחפים אותו." },
    },
    {
      question: { en: "What is the difference between the Einstein and the Stokes–Einstein relation?", he: "מה ההבדל בין יחס איינשטיין ליחס סטוקס–איינשטיין?" },
      answer: { en: "The Einstein relation is general and does not say where the mobility comes from. The Stokes–Einstein relation puts in the drag of a ball in a liquid, $6\\pi\\eta r$. It is the special case $D = k_BT/6\\pi\\eta r$.", he: "יחס איינשטיין כללי, ולא אומר מאין באה הניידות. יחס סטוקס–איינשטיין מציב את הגרר של כדור בנוזל, $6\\pi\\eta r$. הוא המקרה הפרטי $D = k_BT/6\\pi\\eta r$." },
    },
    {
      question: { en: "How is particle size found from the diffusion coefficient?", he: "איך מוצאים גודל של חלקיק ממקדם הדיפוזיה?" },
      answer: { en: "Solve the Stokes–Einstein relation for the radius: $r = k_BT/6\\pi\\eta D$. The result is the radius of a ball that would diffuse equally fast. For a particle of another shape, or one that drags a layer of water along, it is an effective size.", he: "פותרים את יחס סטוקס–איינשטיין עבור הרדיוס: $r = k_BT/6\\pi\\eta D$. התוצאה היא הרדיוס של כדור שהיה מתפשט באותו קצב. לחלקיק בצורה אחרת, או לחלקיק שגורר איתו שכבה של מים, זהו גודל אפקטיבי." },
    },
    {
      question: { en: "Why does the Einstein relation contain the temperature?", he: "למה הטמפרטורה מופיעה ביחס איינשטיין?" },
      answer: { en: "Because the wandering is driven by heat and the drift is not. At a higher temperature the same drag goes with stronger kicks.", he: "כי החום מניע את הנדידה ולא את הסחיפה. בטמפרטורה גבוהה יותר, לאותו גרר מתלוות בעיטות חזקות יותר." },
    },
    {
      question: { en: "Who discovered it first?", he: "מי גילה אותו ראשון?" },
      answer: { en: "Several people came close or got there independently: Nernst for salts, Townsend for ions in gases, and Sutherland for balls in a liquid, in print shortly before Einstein. Some authors therefore speak of the Sutherland–Einstein relation.", he: "כמה אנשים התקרבו אליו או הגיעו אליו באופן בלתי תלוי: נרנסט במלחים, טאונסנד ביונים בגזים, וסאתרלנד בכדורים בנוזל, בדפוס זמן קצר לפני איינשטיין. לכן יש מחברים שמדברים על יחס סאתרלנד–איינשטיין." },
    },
  ],
  related: ["diffusion", "brownian-motion", "stokes-law", "boltzmann-constant", "fluctuation-dissipation-theorem", "johnson-noise", "viscosity", "random-walk"],
  links: [
    { url: "https://arxiv.org/pdf/0705.1951", label: { en: "Duplantier, Brownian Motion, \"Diverse and Undulating\" (2005): Sutherland, Einstein, Perrin", he: "דופלנטייה, תנועה בראונית, ״מגוונת וגלית״ (2005): סאתרלנד, איינשטיין, פרן" }, publisher: "arXiv" },
    { url: "https://ibm1401.computerhistory.org/VerificationDiffusionMobilityRatio_Phys.Rev_Dec1952.pdf", label: { en: "Transistor Teachers Summer School, Experimental Verification of the Relationship between Diffusion Constant and Mobility of Electrons and Holes (1952)", he: "בית הספר הקיצי למורים לטרנזיסטורים, אימות ניסויי של הקשר בין מקדם הדיפוזיה לניידות של אלקטרונים וחורים (1952)" }, publisher: "Physical Review 88" },
    { url: "https://en.wikipedia.org/wiki/Einstein_relation_(kinetic_theory)", label: { en: "The relation and its special cases", he: "היחס והמקרים הפרטיים שלו" }, publisher: "Wikipedia" },
    { url: "https://www.physik.uni-augsburg.de/theo1/hanggi/History/Nernst.pdf", label: { en: "Nernst, On the kinetics of dissolved bodies (1888), in German", he: "נרנסט, על הקינטיקה של גופים בתמיסה (1888), בגרמנית" }, publisher: "University of Augsburg" },
    { url: "https://www.ioffe.ru/SVA/NSM/Semicond/Si/electric.html", label: { en: "Mobility and diffusion coefficients in silicon", he: "ניידות ומקדמי דיפוזיה בצורן" }, publisher: "Ioffe Institute" },
    { url: "https://en.wikipedia.org/wiki/Molar_conductivity", label: { en: "Conductivity of single ions in water", he: "המוליכות של יונים בודדים במים" }, publisher: "Wikipedia" },
  ],
};
