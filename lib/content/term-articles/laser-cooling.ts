import type { TermArticle } from "./types";

const COLD = { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" } as const;
const LIGHT = { branchSlug: "quantum", topicSlug: "the-momentum-of-light" } as const;

export const laserCooling: TermArticle = {
  seo: {
    title: { en: "Laser Cooling: How Light Slows Atoms Almost to Rest", he: "קירור בלייזר: איך אור מאט אטומים כמעט עד עצירה" },
    description: { en: "Laser cooling uses the push of light to slow atoms to millionths of a kelvin. How the Doppler effect makes it work, its limits, and what it is used for.", he: "בקירור בלייזר הדחיפה של האור מאטה אטומים עד למיליוניות הקלווין. איך אפקט דופלר מאפשר את זה, מה הגבולות של השיטה, ולמה היא משמשת בשעונים ובמחשבים." },
  },
  definition: [
    { en: "Laser cooling is a way to make a gas extremely cold by slowing its atoms with light. Laser beams come from all sides, and their colour is chosen so that an atom takes up light mostly from the beam it is flying into. Each bit of light it takes up gives a small push against its motion.", he: "קירור בלייזר הוא דרך לקרר גז לטמפרטורה נמוכה מאוד בעזרת אור שמאט את האטומים שלו. אלומות לייזר מגיעות מכל הצדדים, והצבע שלהן נבחר כך שאטום בולע אור בעיקר מהאלומה שהוא טס לקראתה. כל מנה של אור שהוא בולע דוחפת אותו מעט נגד התנועה שלו." },
    { en: "The temperature of a gas is a measure of how fast its atoms move at random, so atoms that move slowly are cold. In a few thousandths of a second a cloud of rubidium goes from hundredths of a kelvin to about 150 millionths of a kelvin (150 µK). With further tricks the light alone reaches a few µK. Nothing solid touches the gas on the way, so it does not freeze to a wall.", he: "הטמפרטורה של גז מודדת כמה מהר האטומים שלו נעים באקראי, ולכן אטומים איטיים הם אטומים קרים. בתוך כמה אלפיות השנייה ענן של רובידיום יורד ממאיות הקלווין לכ־150 מיליוניות הקלווין (⁦150 µK⁩). בעזרת טריקים נוספים האור לבדו מגיע לכמה ⁦µK⁩. שום דבר מוצק לא נוגע בגז בדרך, ולכן הוא לא קופא על דופן." },
    {
      scene: "MolassesCloudScene",
      caption: { en: "A cloud of atoms slows down where laser beams cross. Each dot is a rubidium atom and the stroke behind it shows its speed. The graph follows the temperature. Change the colour of the light by a hair, or switch the beams off.", he: "ענן של אטומים מאט במקום שבו אלומות לייזר מצטלבות. כל נקודה היא אטום רובידיום, והקו שמאחוריה מראה את המהירות שלו. הגרף עוקב אחרי הטמפרטורה. שנו את צבע האור כחוט השערה, או כבו את האלומות." },
    },
  ],
  sections: [
    {
      title: { en: "Why light can push only against the motion", he: "למה האור דוחף רק נגד התנועה" },
      blocks: [
        { en: "Light carries [[term:momentum|momentum]] in small portions, the [[term:photon|photons]]. An atom that absorbs one is kicked along the beam. For rubidium the kick is 5.9 mm/s. Soon after, the atom sends a photon out again, in a random direction. After many rounds the random kicks nearly cancel and the kicks from the beam add up.", he: "אור נושא [[term:momentum|תנע]] במנות קטנות, ה[[term:photon|פוטונים]]. אטום שבולע פוטון מקבל בעיטה בכיוון האלומה. לרובידיום הבעיטה היא ⁦5.9 mm/s⁩. זמן קצר אחר כך האטום פולט פוטון בחזרה, בכיוון אקראי. אחרי סבבים רבים הבעיטות האקראיות כמעט מתקזזות, והבעיטות מהאלומה מצטברות." },
        { en: "An atom absorbs light only if the colour fits one of its [[term:spectral-line|spectral lines]], and the fit is very sharp. This is where the [[term:doppler-effect|Doppler effect]] comes in. To an atom flying into a beam the light seems to have a slightly higher frequency, and to one flying with the beam a slightly lower one. So the laser is set a little *below* the line. The beam ahead is shifted into tune and pushes hard. The beam behind is shifted out of tune and hardly pushes. Whichever way the atom goes, the stronger push is against it.", he: "אטום בולע אור רק אם הצבע מתאים לאחד [[term:spectral-line|הקווים הספקטרליים]] שלו, וההתאמה חדה מאוד. כאן נכנס [[term:doppler-effect|אפקט דופלר]]. לאטום שטס לקראת אלומה, האור נראה בתדירות מעט גבוהה יותר, ולאטום שטס יחד עם האלומה בתדירות מעט נמוכה יותר. לכן מכווננים את הלייזר מעט *מתחת* לקו. האלומה שלפני האטום מוסחת אל הקו ודוחפת חזק. האלומה שמאחוריו מוסחת הרחק מהקו וכמעט לא דוחפת. לא משנה לאן האטום נע, הדחיפה החזקה יותר היא נגדו." },
        { en: "The effect is like moving through syrup, and the place where the beams cross is called *optical molasses*. Light set *above* the line does the opposite: it speeds the atoms up.", he: "זה דומה לתנועה בתוך סירופ, והמקום שבו האלומות מצטלבות נקרא *מולסה אופטית*. אור שמכוונן *מעל* הקו עושה את ההפך: הוא מאיץ את האטומים." },
      ],
    },
    {
      title: { en: "Stopping a beam of atoms", he: "לעצור אלומה של אטומים" },
      blocks: [
        { en: "Atoms come out of an oven at hundreds of metres per second, far too fast for the molasses. They are first slowed by one beam that shines against them. At 300 m/s an atom of rubidium needs about 51,000 photons to stop. A strong beam delivers them in some 5 ms, over 80 cm. The braking is thousands of times stronger than gravity.", he: "אטומים יוצאים מתנור במהירות של מאות מטרים בשנייה, מהר מדי בשביל המולסה. קודם מאטים אותם באלומה אחת שמאירה מולם. ב־⁦300 m/s⁩ אטום רובידיום צריך בערך 51,000 פוטונים כדי לעצור. אלומה חזקה מספקת אותם בתוך ⁦5 ms⁩ בערך, לאורך ⁦80 cm⁩. הבלימה חזקה מהכבידה פי אלפים." },
        { en: "There is a catch. As the atom slows, its Doppler shift shrinks, and after a loss of some 20 m/s the light no longer fits. Two remedies were found. One is to change the colour of the laser as the atoms slow down, called *chirping*. The other is to leave the laser alone and shift the line of the atom, with a magnetic field that changes along the way. The second device is called a *Zeeman slower*.", he: "יש כאן בעיה. כשהאטום מאט, הסחת דופלר שלו הולכת וקטנה, ואחרי ירידה של כ־⁦20 m/s⁩ האור כבר לא מתאים. נמצאו לכך שני פתרונות. האחד הוא לשנות את צבע הלייזר תוך כדי ההאטה של האטומים, מה שנקרא *ציוץ* (⁦chirping⁩). האחר הוא להשאיר את הלייזר כמו שהוא ולהסיח את הקו של האטום, בעזרת שדה מגנטי שמשתנה לאורך הדרך. המתקן השני נקרא *מאט זימן*." },
        {
          scene: "BeamStopScene",
          caption: { en: "Light must follow the atom’s line, or it loses its hold. Two atoms fly against a laser beam. One meets light that is kept in tune, the other light of one fixed colour. The graph shows the speed of each along the way.", he: "האור חייב לעקוב אחרי הקו של האטום, אחרת הוא מאבד את אחיזתו. שני אטומים טסים מול אלומת לייזר. אחד פוגש אור שנשאר מכוונן אליו, והשני אור בצבע אחד קבוע. הגרף מראה את המהירות של כל אחד מהם לאורך הדרך." },
        },
      ],
    },
    {
      title: { en: "How cold it gets", he: "כמה קר אפשר להגיע" },
      blocks: [
        { en: "The photons that brake the atoms also shake them, since each one is a kick at a random moment and in a random direction. Friction and shaking balance at the *Doppler limit*: 146 µK for rubidium and 235 µK for sodium. It depends only on the width of the spectral line, not on the mass of the atom.", he: "הפוטונים שבולמים את האטומים גם מטלטלים אותם, כי כל אחד מהם הוא בעיטה ברגע אקראי ובכיוון אקראי. החיכוך והטלטול מתאזנים ב*גבול דופלר*: ⁦146 µK⁩ לרובידיום ו־⁦235 µK⁩ לנתרן. הגבול תלוי רק ברוחב של הקו הספקטרלי, ולא במסה של האטום." },
        { en: "In 1988 sodium turned out to be about six times colder than that. Real atoms have several states of lowest energy, and the crossed beams shift them by amounts that change from place to place. A moving atom keeps climbing hills of energy, and near the top the light puts it back into a valley. This is called *Sisyphus cooling*, after the man in Greek myth who pushed his stone uphill for ever. It works down to a few times the *recoil temperature*, the spread of speeds that one photon’s kick leaves behind. For caesium that is 0.2 µK.", he: "ב־1988 התברר שנתרן מגיע לטמפרטורה נמוכה מזו פי שישה בערך. לאטומים אמיתיים יש כמה מצבים של אנרגיה נמוכה ביותר, והאלומות המצטלבות מסיחות אותם במידה שמשתנה ממקום למקום. אטום שנע מטפס שוב ושוב על גבעות של אנרגיה, וקרוב לפסגה האור מחזיר אותו לעמק. זה נקרא *קירור סיזיפוס*, על שם האיש מהמיתולוגיה היוונית שדחף את האבן שלו במעלה ההר לנצח. השיטה פועלת עד לטמפרטורה שגדולה פי כמה מ*טמפרטורת הרתע*, זו שמתאימה לפיזור המהירויות שהבעיטה של פוטון אחד משאירה. לצזיום זה ⁦0.2 µK⁩." },
        { en: "Another way is to use an atom with a very narrow line. Strontium has one only 7.5 kHz wide, and it brings the gas below 0.5 µK. To reach a [[term:bose-einstein-condensate|Bose–Einstein condensate]] most experiments finish without the cooling light, by [[term:evaporative-cooling|evaporative cooling]]: they let the fastest atoms escape. The page on [[/thermodynamics/the-approach-to-absolute-zero|the approach to absolute zero]] puts all these methods in order.", he: "דרך אחרת היא לבחור אטום עם קו צר מאוד. לסטרונציום יש קו ברוחב ⁦7.5 kHz⁩ בלבד, והוא מוריד את הגז אל מתחת ל־⁦0.5 µK⁩. כדי להגיע ל[[term:bose-einstein-condensate|עיבוי בוז–איינשטיין]], רוב הניסויים מסיימים בלי האור המקרר, ב[[term:evaporative-cooling|קירור באידוי]]: הם נותנים לאטומים המהירים ביותר לברוח. העמוד על [[/thermodynamics/the-approach-to-absolute-zero|הדרך אל האפס המוחלט]] מסדר את כל השיטות האלה לפי הסדר." },
      ],
    },
    {
      title: { en: "Where the heat goes", he: "לאן הולך החום" },
      blocks: [
        { en: "The light carries it off. A slowed atom sends out photons of slightly higher frequency, on average, than those it took in, and the difference in energy is the motion it lost. The [[term:entropy|entropy]] of the gas falls too. That does not break the second law, because the light pays for it. A laser beam is very orderly, with one direction and one colour. The scattered light goes off in all directions.", he: "האור לוקח אותו. אטום שהואט פולט פוטונים שהתדירות שלהם, בממוצע, גבוהה מעט מזו של הפוטונים שבלע, והפרש האנרגיה הוא התנועה שאיבד. גם ה[[term:entropy|אנטרופיה]] של הגז יורדת. זה לא מפר את החוק השני, כי האור משלם על כך. אלומת לייזר מסודרת מאוד: כיוון אחד וצבע אחד. האור המפוזר יוצא לכל הכיוונים." },
        { en: "Cooling is not trapping. In plain molasses the atoms creep about and leak away within a second or less. Added magnetic coils and polarised light make the push point to the middle as well. This is the *magneto-optical trap*, first run in 1987. Many experiments with cold atoms begin in one.", he: "קירור הוא לא לכידה. במולסה רגילה האטומים זוחלים לאט לכאן ולכאן, ודולפים החוצה בתוך שנייה או פחות. סלילים מגנטיים ואור מקוטב גורמים לדחיפה להיות מכוונת גם אל המרכז. זו *המלכודת המגנטו־אופטית*, שהופעלה לראשונה ב־1987. ניסויים רבים באטומים קרים מתחילים בה." },
      ],
    },
    {
      title: { en: "What it is good for", he: "למה זה טוב" },
      blocks: [
        { en: "Slow atoms can be watched for longer, and that makes measurements sharper. In a caesium fountain clock, the kind that realises the second, a ball of laser-cooled atoms is tossed upwards and passes the same microwaves on the way up and on the way down. The best optical clocks hold cooled atoms or ions still and count the oscillations of light.", he: "באטומים איטיים אפשר לצפות לאורך זמן רב יותר, ולכן המדידות מדויקות יותר. בשעון מזרקה של צזיום, הסוג שמממש את השנייה, זורקים כלפי מעלה כדור של אטומים שקוררו בלייזר, והוא עובר דרך אותם גלי מיקרו בדרך למעלה ובדרך למטה. השעונים האופטיים הטובים ביותר מחזיקים במקום אטומים או יונים מקוררים וסופרים את התנודות של האור." },
        { en: "Trapped ions and single atoms cooled by light also serve as the memory of some quantum computers. The method works on more than ordinary atoms: molecules, antihydrogen, and small mirrors and beams have been cooled with lasers.", he: "יונים לכודים ואטומים בודדים שקוררו באור משמשים גם כזיכרון של חלק מהמחשבים הקוונטיים. השיטה פועלת לא רק על אטומים רגילים: גם מולקולות, אנטי־מימן, ומראות וקורות זעירות קוררו בלייזר." },
        { en: "It does not make things cold in the everyday sense. It needs dilute gases or special small objects, and an atom with a line that can be driven thousands of times without the atom ending up in a state the laser does not reach. A laser pointed at a cup of tea warms it.", he: "היא לא מקררת דברים במובן היום־יומי. היא דורשת גז דליל או עצמים קטנים מיוחדים, ואטום עם קו שאפשר לעורר אלפי פעמים בלי שהאטום יגיע למצב שהלייזר לא פועל עליו. לייזר שמכוונים אל כוס תה מחמם אותה." },
      ],
    },
  ],
  formulas: [
    {
      tex: "k_B T_D = \\frac{\\hbar\\,\\Gamma}{2}",
      text: { en: "The Doppler limit. Γ is the natural width of the spectral line in radians per second. For rubidium, 2π × 6.07 MHz, it gives 146 µK.", he: "גבול דופלר. Γ הוא הרוחב הטבעי של הקו הספקטרלי ברדיאנים לשנייה. לרובידיום, עם ⁦2π × 6.07 MHz⁩, מתקבלים ⁦146 µK⁩." },
      topic: COLD,
    },
    {
      tex: "v_{\\text{kick}} = \\frac{h}{m\\,\\lambda}",
      text: { en: "Speed that one photon of wavelength λ gives to an atom of mass m. For rubidium and light of 780 nm it is 5.9 mm/s.", he: "המהירות שפוטון אחד באורך גל λ נותן לאטום שהמסה שלו m. לרובידיום ולאור של ⁦780 nm⁩ היא ⁦5.9 mm/s⁩." },
      topic: LIGHT,
    },
    {
      tex: "a = \\frac{h}{m\\,\\lambda}\\cdot\\frac{\\Gamma}{2}\\cdot\\frac{s}{1+s}",
      text: { en: "Deceleration by a beam that is exactly in tune. s is the intensity over the saturation intensity of the line. However strong the light, the atom cannot scatter more than Γ/2 photons per second.", he: "ההאטה באלומה שמכווננת בדיוק לקו. s היא העוצמה חלקי עוצמת הרוויה של הקו. גם באור חזק מאוד האטום לא יכול לפזר יותר מ־⁦Γ/2⁩ פוטונים בשנייה." },
    },
  ],
  table: {
    title: { en: "Limits for some atoms", he: "גבולות לכמה אטומים" },
    intro: { en: "Computed from the wavelength and width of the cooling line. The recoil temperature belongs to a spread of speeds of one photon’s kick.", he: "חושב מאורך הגל ומהרוחב של קו הקירור. טמפרטורת הרתע מתאימה לפיזור מהירויות בגודל הבעיטה של פוטון אחד." },
    header: [{ en: "Atom", he: "אטום" }, { en: "Light", he: "אור" }, { en: "Width of the line", he: "רוחב הקו" }, { en: "Kick of one photon", he: "בעיטה של פוטון אחד" }, { en: "Doppler limit", he: "גבול דופלר" }, { en: "Recoil temperature", he: "טמפרטורת הרתע" }],
    rows: [
      [{ en: "Sodium-23", he: "נתרן־23" }, "589 nm", "9.79 MHz", "29.5 mm/s", "235 µK", "2.4 µK"],
      [{ en: "Rubidium-87", he: "רובידיום־87" }, "780 nm", "6.07 MHz", "5.9 mm/s", "146 µK", "0.36 µK"],
      [{ en: "Caesium-133", he: "צזיום־133" }, "852 nm", "5.23 MHz", "3.5 mm/s", "126 µK", "0.20 µK"],
      [{ en: "Strontium-88, narrow line", he: "סטרונציום־88, הקו הצר" }, "689 nm", "7.5 kHz", "6.6 mm/s", "0.18 µK", "0.46 µK"],
    ],
  },
  timeline: [
    {
      year: "1933",
      title: { en: "Light moves atoms", he: "אור מזיז אטומים" },
      text: { en: "Otto Frisch deflects a beam of sodium atoms with light.", he: "אוטו פריש מסיט אלומה של אטומי נתרן בעזרת אור." },
    },
    {
      year: "1975",
      title: { en: "Two proposals", he: "שתי הצעות" },
      text: { en: "Theodor Hänsch and Arthur Schawlow, and separately David Wineland and Hans Dehmelt, propose cooling with light tuned below a line.", he: "תאודור הנש וארתור שאולו, ובנפרד דייוויד ויינלנד והנס דמלט, מציעים לקרר באור שמכוונן מתחת לקו." },
    },
    {
      year: "1978",
      title: { en: "The first ions", he: "היונים הראשונים" },
      text: { en: "Wineland, Robert Drullinger and Fred Walls cool magnesium ions in a trap to below 40 K. A second group, with Dehmelt and Peter Toschek, cools barium ions.", he: "ויינלנד, רוברט דרולינגר ופרד וולס מקררים יוני מגנזיום במלכודת אל מתחת ל־⁦40 K⁩. קבוצה שנייה, עם דמלט ופטר טושק, מקררת יוני בריום." },
    },
    {
      year: "1982",
      title: { en: "A beam of atoms slowed", he: "אלומת אטומים מואטת" },
      text: { en: "[[person:william-phillips|William Phillips]] and Harold Metcalf slow a beam of sodium with a laser and a magnetic field that varies along the way.", he: "[[person:william-phillips|ויליאם פיליפס]] והרולד מטקאף מאטים אלומה של נתרן בעזרת לייזר ושדה מגנטי שמשתנה לאורך הדרך." },
    },
    {
      year: "1985",
      title: { en: "Optical molasses", he: "מולסה אופטית" },
      text: { en: "[[person:steven-chu|Steven Chu]] and his colleagues at Bell Laboratories hold sodium atoms in six beams and measure 240 µK.", he: "[[person:steven-chu|סטיבן צ׳ו]] ועמיתיו במעבדות בל מחזיקים אטומי נתרן בשש אלומות ומודדים ⁦240 µK⁩." },
    },
    {
      year: "1988",
      title: { en: "Colder than the limit", he: "קר יותר מהגבול" },
      text: { en: "Phillips and his group report about 40 µK. [[person:claude-cohen-tannoudji|Claude Cohen-Tannoudji]] and Jean Dalibard explain it by Sisyphus cooling. Chu finds a similar explanation.", he: "פיליפס וקבוצתו מדווחים על כ־⁦40 µK⁩. [[person:claude-cohen-tannoudji|קלוד כהן־טנוג׳י]] וז׳אן דליבאר מסבירים זאת בקירור סיזיפוס. צ׳ו מוצא הסבר דומה." },
    },
    {
      year: "1995",
      title: { en: "A new state of matter", he: "מצב חדש של חומר" },
      text: { en: "[[person:eric-cornell|Eric Cornell]] and [[person:carl-wieman|Carl Wieman]] start from laser-cooled rubidium and reach a Bose–Einstein condensate by evaporation.", he: "[[person:eric-cornell|אריק קורנל]] ו[[person:carl-wieman|קרל וימן]] מתחילים ברובידיום שקורר בלייזר, ומגיעים בעזרת אידוי לעיבוי בוז–איינשטיין." },
    },
    {
      year: "1997",
      title: { en: "The Nobel Prize", he: "פרס נובל" },
      text: { en: "Chu, Cohen-Tannoudji and Phillips share the prize in physics for cooling and trapping atoms with laser light.", he: "צ׳ו, כהן־טנוג׳י ופיליפס חולקים את הפרס בפיזיקה על קירור ולכידה של אטומים באור לייזר." },
    },
    {
      year: "2021",
      title: { en: "Antimatter", he: "אנטי־חומר" },
      text: { en: "The ALPHA collaboration at CERN reports laser cooling of antihydrogen.", he: "שיתוף הפעולה ⁦ALPHA⁩ ב־⁦CERN⁩ מדווח על קירור אנטי־מימן בלייזר." },
    },
  ],
  questions: [
    {
      question: { en: "How can a laser cool something? Do lasers not heat?", he: "איך לייזר יכול לקרר משהו? הרי לייזרים מחממים, לא?" },
      answer: { en: "They heat things that simply swallow the light. An atom gives the light back almost at once. If the light is tuned slightly below the atom’s line, the atom takes it mostly from the beam it is flying into, and every photon slows it a little.", he: "הם מחממים דברים שפשוט בולעים את האור. אטום מחזיר את האור כמעט מיד. אם האור מכוונן מעט מתחת לקו של האטום, האטום בולע אותו בעיקר מהאלומה שהוא טס לקראתה, וכל פוטון מאט אותו קצת." },
    },
    {
      question: { en: "How cold can laser cooling get?", he: "כמה קר אפשר להגיע בקירור בלייזר?" },
      answer: { en: "The simplest method stops near 100 to 250 µK, depending on the atom. With several ground states at work, atoms reach a few µK, and special methods go below 1 µK. The record temperatures, in billionths and trillionths of a kelvin, need evaporation and other steps after the laser.", he: "השיטה הפשוטה ביותר נעצרת בסביבות 100 עד ⁦250 µK⁩, לפי האטום. כשכמה מצבי יסוד משתתפים, האטומים מגיעים לכמה ⁦µK⁩, ושיטות מיוחדות יורדות אל מתחת ל־⁦1 µK⁩. לטמפרטורות השיא, מיליארדיות וטריליוניות של קלווין, צריך אידוי ושלבים נוספים אחרי הלייזר." },
    },
    {
      question: { en: "Why must the light be tuned below the line?", he: "למה האור חייב להיות מכוונן מתחת לקו?" },
      answer: { en: "Because of the Doppler effect. An atom that flies into a beam sees its frequency raised. Light a little too low for an atom at rest is then just right for one that comes towards it. Tuned above the line, the light would favour the beam from behind and heat the gas.", he: "בגלל אפקט דופלר. אטום שטס לקראת אלומה רואה את התדירות שלה גבוהה יותר. אור שהתדירות שלו נמוכה מעט מדי לאטום במנוחה מתאים אז בדיוק לאטום שמתקרב אליו. אילו היה מכוונן מעל הקו, האור היה מעדיף את האלומה שמאחור ומחמם את הגז." },
    },
    {
      question: { en: "What is optical molasses?", he: "מהי מולסה אופטית?" },
      answer: { en: "The region where pairs of opposite laser beams cross. The light there acts on atoms like a thick liquid and slows them. It does not hold them in place, so in the end they wander out.", he: "האזור שבו מצטלבים זוגות של אלומות לייזר מנוגדות. האור שם פועל על האטומים כמו נוזל סמיך ומאט אותם. הוא לא מחזיק אותם במקום, ולכן בסוף הם נודדים החוצה." },
    },
    {
      question: { en: "Could a laser cool a room or a drink?", he: "האם לייזר יכול לקרר חדר או משקה?" },
      answer: { en: "No. The method works on dilute gases of atoms with a suitable line, one photon at a time. Some special crystals can be cooled by light in another way, but no drink can.", he: "לא. השיטה פועלת על גזים דלילים של אטומים עם קו מתאים, פוטון אחרי פוטון. יש גבישים מיוחדים שאפשר לקרר באור בדרך אחרת, אבל שום משקה לא." },
    },
  ],
  related: ["doppler-effect", "photon", "momentum", "spectral-line", "temperature", "absolute-zero", "evaporative-cooling", "bose-einstein-condensate", "cryogenics"],
  links: [
    { url: "https://en.wikipedia.org/wiki/Laser_cooling", label: { en: "Laser cooling: history, methods, ions, molecules, antimatter", he: "קירור בלייזר, באנגלית: היסטוריה, שיטות, יונים, מולקולות, אנטי־חומר" }, publisher: "Wikipedia" },
    { url: "https://www.nist.gov/nist-and-nobel/bill-phillips/nobel-moment-bill-phillips", label: { en: "Bill Phillips, his magnetic trap and the temperature below the limit", he: "ביל פיליפס, המלכודת המגנטית שלו והטמפרטורה שמתחת לגבול, באנגלית" }, publisher: "NIST" },
    { url: "https://www.nist.gov/nist-and-nobel/bill-phillips/context-discovery-bill-phillips", label: { en: "How atoms were slowed: chirping and the Zeeman slower", he: "איך האטו אטומים, באנגלית: ציוץ ומאט זימן" }, publisher: "NIST" },
    { url: "https://physicsworld.com/a/colder-how-physicists-beat-the-theoretical-limit-for-laser-cooling-and-laid-the-foundations-for-a-quantum-revolution/", label: { en: "Chad Orzel, Colder: how the Doppler limit was beaten", he: "צ׳אד אורזל, ״קר יותר״, באנגלית: איך עברו את גבול דופלר" }, publisher: "Physics World" },
    { url: "https://aip.brightspotcdn.com/PTO.v43.i10.33_1.online.pdf", label: { en: "Cohen-Tannoudji and Phillips, New mechanisms for laser cooling (1990)", he: "כהן־טנוג׳י ופיליפס, מנגנונים חדשים לקירור בלייזר (1990), באנגלית" }, publisher: "Physics Today" },
    { url: "https://arxiv.org/abs/2209.01026", label: { en: "Schreck and van Druten, Laser cooling for quantum gases: narrow lines and strontium", he: "שרק וואן דרוטן, קירור בלייזר לגזים קוונטיים, באנגלית: קווים צרים וסטרונציום" }, publisher: "arXiv" },
    { url: "https://steck.us/alkalidata/", label: { en: "Daniel Steck, Alkali D line data: wavelengths, widths and limits for sodium, rubidium and caesium", he: "דניאל סטק, נתונים על קווי D של מתכות אלקליות, באנגלית: אורכי גל, רוחבים וגבולות לנתרן, לרובידיום ולצזיום" }, publisher: "steck.us" },
    { url: "https://en.wikipedia.org/wiki/Zeeman_slower", label: { en: "Zeeman slower: the deceleration formula", he: "מאט זימן, באנגלית: הנוסחה של ההאטה" }, publisher: "Wikipedia" },
    { url: "https://en.wikipedia.org/wiki/Atomic_fountain", label: { en: "Atomic fountains: cooled atoms thrown upwards", he: "מזרקות אטומים, באנגלית: אטומים מקוררים שנזרקים כלפי מעלה" }, publisher: "Wikipedia" },
    { url: "https://www.nist.gov/pml/time-and-frequency-division/time-realization/cesium-fountain-atomic-clocks", label: { en: "Caesium fountain clocks", he: "שעוני מזרקה של צזיום, באנגלית" }, publisher: "NIST" },
  ],
};
