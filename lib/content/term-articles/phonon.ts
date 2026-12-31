import type { TermArticle } from "./types";

export const phonon: TermArticle = {
  seo: {
    title: { en: "Phonon: What It Is, and How It Carries Sound and Heat", he: "פונון: מהו, ואיך הוא נושא קול וחום" },
    description: { en: "A phonon is the smallest portion of vibration in a solid, as a photon is of light. How large it is, how many a crystal holds and what phonons do.", he: "פונון הוא מנת התנודה הקטנה ביותר במוצק, כמו שפוטון הוא מנת האור הקטנה ביותר. כמה הוא גדול, כמה מהם יש בגביש ומה פונונים עושים." },
  },
  definition: [
    { en: "A phonon is the smallest portion of vibration that a solid can take up or give off. The atoms of a solid are bound to their neighbours, so when one moves the others follow, and vibrations run through the crystal as waves. The energy of such a wave cannot have just any value. It climbs in equal steps, and one step is one phonon.", he: "פונון הוא מנת התנודה הקטנה ביותר שמוצק יכול לקלוט או לפלוט. האטומים של מוצק קשורים לשכניהם, ולכן כשאחד זז האחרים הולכים אחריו, ותנודות רצות בגביש כגלים. האנרגיה של גל כזה לא יכולה לקבל כל ערך. היא עולה במדרגות שוות, ומדרגה אחת היא פונון אחד." },
    { en: "The name follows the [[term:photon|photon]], the portion of light, and comes from the Greek word for sound. The energy of a phonon is $h\\nu$, the [[term:planck-constant|Planck constant]] times the frequency of the wave, exactly as for light. Long waves of low frequency have small phonons, and an ordinary sound is made of an enormous number of them. The shortest waves in a crystal, in which neighbouring atoms move against each other, have large ones.", he: "השם נוצר בעקבות [[term:photon|הפוטון]], מנת האור, ובא מהמילה היוונית לקול. האנרגיה של פונון היא $h\\nu$, [[term:planck-constant|קבוע פלאנק]] כפול התדירות של הגל, בדיוק כמו באור. לגלים ארוכים בתדירות נמוכה יש פונונים קטנים, וקול רגיל עשוי ממספר עצום שלהם. לגלים הקצרים ביותר בגביש, שבהם אטומים שכנים נעים זה מול זה, יש פונונים גדולים." },
    {
      scene: "PhononChainScene",
      caption: { en: "One wave in a row of atoms, and the energies it may have. Add phonons and the wave climbs the ladder one rung at a time, swinging wider. Put more waves on the chain and the frequency rises along the curve, and the rungs move apart.", he: "גל אחד בשורה של אטומים, והאנרגיות שמותרות לו. הוסיפו פונונים והגל מטפס בסולם שלב אחר שלב ומתנודד רחב יותר. הכניסו עוד גלים לשרשרת והתדירות עולה לאורך העקומה, והשלבים מתרחקים זה מזה." },
    },
  ],
  sections: [
    {
      title: { en: "Why solids need phonons", he: "למה מוצקים צריכים פונונים" },
      blocks: [
        { en: "A phonon is not a thing hidden among the atoms. It is a way of describing how all of them move together. The description pays, because the waves hardly disturb one another. The motion of some 10²³ atoms that all pull on each other becomes a gas of phonons that mostly ignore each other, and a gas is something physics can calculate.", he: "פונון אינו דבר שמסתתר בין האטומים. הוא דרך לתאר איך כולם נעים יחד. התיאור משתלם, כי הגלים כמעט לא מפריעים זה לזה. התנועה של בערך ⁦10²³⁩ אטומים שכולם מושכים זה את זה נעשית גז של פונונים שבדרך כלל מתעלמים זה מזה, וגז הוא דבר שהפיזיקה יודעת לחשב." },
        { en: "The first success was heat. Classical physics gives every vibration of a solid the same share of energy, $k_BT$, and a heat capacity of $3R$ per mole at any temperature. That is the [[term:equipartition-theorem|equipartition theorem]], and in the cold it is wrong. With phonons the reason is plain. A wave whose phonon is much larger than $k_BT$ usually holds none at all. The colder the crystal, the fewer waves can take part, and its [[term:molar-heat-capacity|heat capacity]] falls to nothing.", he: "ההצלחה הראשונה הייתה החום. הפיזיקה הקלאסית נותנת לכל תנודה של מוצק אותו חלק של אנרגיה, $k_BT$, וקיבול חום של $3R$ למול בכל טמפרטורה. זהו [[term:equipartition-theorem|משפט החלוקה השווה]], ובקור הוא שגוי. עם פונונים הסיבה פשוטה. גל שהפונון שלו גדול בהרבה מ־$k_BT$ לרוב לא מחזיק אף אחד. ככל שהגביש קר יותר, פחות גלים יכולים להשתתף, ו[[term:molar-heat-capacity|קיבול החום]] שלו יורד לאפס." },
      ],
    },
    {
      title: { en: "How many there are", he: "כמה מהם יש" },
      blocks: [
        { en: "At [[term:absolute-zero|absolute zero]] a crystal has no phonons. The atoms still have the small motion of rest that quantum mechanics demands, but no portion of it can be taken away. Warm the crystal and phonons appear. Their number is not fixed, as the number of atoms is: heating makes phonons and cooling removes them.", he: "ב[[term:absolute-zero|אפס המוחלט]] אין בגביש פונונים. לאטומים עדיין יש תנועת המנוחה הקטנה שמכניקת הקוונטים דורשת, אבל אי אפשר לקחת ממנה שום מנה. חממו את הגביש ופונונים מופיעים. המספר שלהם אינו קבוע, כמו מספר האטומים: חימום יוצר פונונים וקירור מסלק אותם." },
        {
          scene: "DebyeModesScene",
          caption: { en: "The vibrations of a solid by frequency, and the phonons in them. Choose “Phonons” to count them. Copper at 300 K holds about 2.6 for each of its atoms. At 10 K only one is left for every 1900 atoms, and nearly all of those have low frequency.", he: "התנודות של מוצק לפי תדירות, והפונונים שבהן. בחרו ב״פונונים״ כדי לספור אותם. בנחושת ב־⁦300 K⁩ יש בערך 2.6 לכל אטום. ב־⁦10 K⁩ נשאר רק אחד לכל 1900 אטומים, וכמעט כולם בתדירות נמוכה." },
        },
        { en: "On average a wave of frequency $\\nu$ holds $1/(e^{h\\nu/k_BT}-1)$ phonons. The same formula counts the photons in a hot oven. Phonons and photons are both [[/thermodynamics/bose-and-fermi-statistics|bosons]]: any number of them can share one wave, as the [[term:bose-einstein-distribution|Bose–Einstein distribution]] describes. There is one great difference. Light can have any frequency, however high. In a crystal no wave can be shorter than two spacings between atoms, so there is a highest frequency. For copper it is about 7 THz. The [[term:debye-temperature|Debye temperature]] expresses that limit as a temperature.", he: "בממוצע, גל בתדירות $\\nu$ מחזיק $1/(e^{h\\nu/k_BT}-1)$ פונונים. אותה נוסחה סופרת את הפוטונים בתנור חם. גם פונונים וגם פוטונים הם [[/thermodynamics/bose-and-fermi-statistics|בוזונים]]: כל מספר שלהם יכול לחלוק גל אחד, כפי שמתארת [[term:bose-einstein-distribution|התפלגות בוז–איינשטיין]]. יש הבדל גדול אחד. לאור יכולה להיות כל תדירות, גבוהה ככל שתהיה. בגביש שום גל לא יכול להיות קצר משני מרווחים בין אטומים, ולכן יש תדירות גבוהה ביותר. בנחושת היא בערך ⁦7 THz⁩. [[term:debye-temperature|טמפרטורת דביי]] מבטאת את הגבול הזה כטמפרטורה." },
      ],
    },
    {
      title: { en: "What phonons do", he: "מה פונונים עושים" },
      blocks: [
        { en: "**They carry heat.** In glass, brick, diamond and other materials without free electrons, [[term:thermal-conduction|heat is conducted]] by phonons wandering from the hot side to the cold. Diamond conducts heat better than copper although it has no free electrons at all, because its phonons are fast and travel far before something scatters them.", he: "**הם נושאים חום.** בזכוכית, בלבנה, ביהלום ובחומרים אחרים בלי אלקטרונים חופשיים, [[term:thermal-conduction|את החום מוליכים]] פונונים שנודדים מהצד החם אל הקר. יהלום מוליך חום טוב מנחושת אף שאין בו אלקטרונים חופשיים כלל, כי הפונונים שלו מהירים ועוברים מרחק גדול לפני שמשהו מפזר אותם." },
        { en: "**They resist electric current.** Electrons in a metal are knocked aside by the vibrations of the atoms. In the language of phonons, an electron absorbs one or gives one off and changes direction. A warm wire has more phonons and therefore more resistance than a cold one.", he: "**הם מתנגדים לזרם חשמלי.** התנודות של האטומים מסיטות אלקטרונים במתכת ממסלולם. בשפה של פונונים, אלקטרון בולע פונון או פולט אחד ומשנה כיוון. בחוט חם יש יותר פונונים, ולכן ההתנגדות שלו גדולה מזו של חוט קר." },
        { en: "**They bind electrons.** In many metals close to absolute zero, two electrons attract each other weakly by exchanging phonons. The pairs flow without any resistance, which is superconductivity. An early clue was that the temperature at which it sets in depends on the mass of the atoms.", he: "**הם קושרים אלקטרונים.** במתכות רבות, קרוב לאפס המוחלט, שני אלקטרונים מושכים זה את זה בחולשה כשהם מחליפים ביניהם פונונים. הזוגות זורמים בלי שום התנגדות, וזו מוליכות־על. רמז מוקדם היה שהטמפרטורה שבה היא מתחילה תלויה במסה של האטומים." },
      ],
    },
    {
      title: { en: "Two kinds, and how they are seen", he: "שני סוגים, ואיך רואים אותם" },
      blocks: [
        { en: "In a crystal with one atom in its repeating unit, all the waves become ordinary sound when they are long. Their phonons are called *acoustic*. If the unit holds two or more atoms, these can also swing against each other inside the unit, and then even the longest waves have a high frequency. Such phonons are called *optical*, because in a crystal such as table salt light can set them going.", he: "בגביש שיש בו אטום אחד ביחידה שחוזרת על עצמה, כל הגלים נעשים קול רגיל כשהם ארוכים. הפונונים שלהם נקראים *אקוסטיים*. אם ביחידה יש שני אטומים או יותר, הם יכולים גם להתנודד זה מול זה בתוך היחידה, ואז אפילו לגלים הארוכים ביותר יש תדירות גבוהה. פונונים כאלה נקראים *אופטיים*, כי בגביש כמו מלח שולחן אור יכול להתניע אותם." },
        { en: "Phonons are measured by throwing something at a crystal and watching what it loses. A slow neutron that makes one phonon loses exactly the energy of that phonon, and its change of direction gives the wavelength. From many such events the whole curve of frequency against wavelength can be drawn, the [[term:dispersion-relation|dispersion relation]]. Laser light does the same for optical phonons, and the line it shows in diamond is a test of the quality of the crystal.", he: "פונונים מודדים כשזורקים משהו על גביש ובודקים כמה הוא מאבד. נייטרון איטי שיוצר פונון אחד מאבד בדיוק את האנרגיה של הפונון הזה, ושינוי הכיוון שלו נותן את אורך הגל. ממאורעות רבים כאלה אפשר לשרטט את כל העקומה של התדירות לעומת אורך הגל, [[term:dispersion-relation|יחס הנפיצה]]. אור לייזר עושה אותו דבר לפונונים אופטיים, והקו שהוא מראה ביהלום הוא מבחן לאיכות הגביש." },
      ],
    },
    {
      title: { en: "Is a phonon a particle?", he: "האם פונון הוא חלקיק?" },
      blocks: [
        { en: "It behaves like one in collisions: it has an energy and a direction, and it can be made, absorbed and scattered. But it cannot leave the crystal, because without the atoms there is nothing to vibrate. Physicists call it a *quasiparticle*. The quantity $h/\\lambda$ plays the part of a momentum in its collisions, yet a phonon carries no momentum in the ordinary sense, since in a vibration as many atoms move one way as the other.", he: "בהתנגשויות הוא מתנהג כמו חלקיק: יש לו אנרגיה וכיוון, ואפשר ליצור אותו, לבלוע אותו ולפזר אותו. אבל הוא לא יכול לצאת מהגביש, כי בלי האטומים אין מה שיתנודד. פיזיקאים קוראים לו *קוואזי־חלקיק*. הגודל $h/\\lambda$ ממלא בהתנגשויות שלו תפקיד של תנע, ובכל זאת פונון לא נושא תנע במובן הרגיל, כי בתנודה נעים לכיוון אחד אטומים רבים בדיוק כמו לכיוון השני." },
      ],
    },
  ],
  formulas: [
    {
      tex: "E = h\\nu",
      text: { en: "Energy of one phonon in a wave of frequency ν. For ν = 1 THz it is 4.14 meV.", he: "האנרגיה של פונון אחד בגל בתדירות ν. כאשר ⁦ν = 1 THz⁩ היא ⁦4.14 meV⁩." },
    },
    {
      tex: "E_n = \\left(n + \\tfrac12\\right) h\\nu",
      text: { en: "Energy of a wave that holds n phonons. The half is the energy that stays at absolute zero.", he: "האנרגיה של גל שמחזיק n פונונים. החצי הוא האנרגיה שנשארת באפס המוחלט." },
    },
    {
      tex: "\\langle n \\rangle = \\frac{1}{e^{h\\nu/k_BT} - 1}",
      text: { en: "Average number of phonons in a wave of frequency ν at temperature T. If k_BT is much larger than hν it is about k_BT/hν.", he: "המספר הממוצע של פונונים בגל בתדירות ν בטמפרטורה T. אם ⁦k_BT⁩ גדול בהרבה מ־⁦hν⁩, הוא בערך ⁦k_BT/hν⁩." },
      topic: { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    },
    {
      tex: "\\nu = \\nu_{\\max}\\,\\sin\\frac{\\pi a}{\\lambda}",
      text: { en: "Frequency of a wave of length λ in a row of equal atoms a distance a apart, held by equal springs. The shortest wave, λ = 2a, has the highest frequency.", he: "התדירות של גל באורך λ בשורה של אטומים שווים במרחק a זה מזה, שקפיצים שווים מחזיקים אותם. לגל הקצר ביותר, ⁦λ = 2a⁩, יש התדירות הגבוהה ביותר." },
    },
  ],
  table: {
    title: { en: "How large a phonon is", he: "כמה גדול פונון" },
    intro: { en: "One phonon at each frequency: its energy, the temperature at which k_BT equals it, and the average number in one such wave at 300 K. The values follow from the formulas above. The frequency in the last row but one is copper's Debye frequency; the last is the line that laser light shows in diamond, at 1332 cm⁻¹.", he: "פונון אחד בכל תדירות: האנרגיה שלו, הטמפרטורה שבה ⁦k_BT⁩ שווה לה, והמספר הממוצע בגל אחד כזה ב־⁦300 K⁩. הערכים נובעים מהנוסחאות שלמעלה. התדירות בשורה שלפני האחרונה היא תדירות דביי של נחושת; האחרונה היא הקו שאור לייזר מראה ביהלום, ב־⁦1332 cm⁻¹⁩." },
    header: [
      { en: "Vibration", he: "תנודה" },
      { en: "Frequency", he: "תדירות" },
      { en: "Energy of one phonon", he: "אנרגיה של פונון אחד" },
      { en: "As a temperature", he: "כטמפרטורה" },
      { en: "Number at 300 K", he: "מספר ב־⁦300 K⁩" },
    ],
    rows: [
      [{ en: "Audible sound", he: "קול נשמע" }, "1 kHz", "4.1 × 10⁻¹² eV", "4.8 × 10⁻⁸ K", "6.3 × 10⁹"],
      [{ en: "Medical ultrasound", he: "אולטרסאונד רפואי" }, "5 MHz", "2.1 × 10⁻⁸ eV", "0.24 mK", "1.25 million"],
      [{ en: "Microwave ultrasound", he: "אולטרסאונד בתדר מיקרוגל" }, "1 GHz", "4.1 × 10⁻⁶ eV", "48 mK", "6250"],
      [{ en: "Heat in a cold solid", he: "חום במוצק קר" }, "1 THz", "4.1 meV", "48 K", "5.8"],
      [{ en: "Fastest waves in copper", he: "הגלים המהירים ביותר בנחושת" }, "7.1 THz", "30 meV", "343 K", "0.47"],
      [{ en: "Optical phonon of diamond", he: "פונון אופטי של יהלום" }, "39.9 THz", "165 meV", "1920 K", "0.0017"],
    ],
  },
  timeline: [
    {
      year: "1907",
      title: { en: "Quanta of vibration", he: "קוונטים של תנודה" },
      text: { en: "[[person:albert-einstein|Albert Einstein]] gives the vibrating atoms of a solid energy in portions $h\\nu$, as Planck had done for light, and explains why heat capacities fall in the cold. All his atoms have one frequency and vibrate alone.", he: "[[person:albert-einstein|אלברט איינשטיין]] נותן לאטומים המתנודדים של מוצק אנרגיה במנות של $h\\nu$, כמו שעשה פלאנק באור, ומסביר למה קיבולי החום יורדים בקור. לכל האטומים שלו יש תדירות אחת, וכל אחד מתנודד לבדו." },
    },
    {
      year: "1912",
      title: { en: "Waves instead of atoms", he: "גלים במקום אטומים" },
      text: { en: "[[person:peter-debye|Peter Debye]] applies the quanta to waves running through the whole solid. In the same year Max Born and Theodore von Kármán work out the waves of a lattice of atoms.", he: "[[person:peter-debye|פטר דביי]] מחיל את הקוונטים על גלים שרצים בכל המוצק. באותה שנה מפתחים מקס בורן ותיאודור פון קרמן את הגלים של סריג אטומים." },
    },
    {
      year: "1929",
      title: { en: "Quanta of sound", he: "קוונטים של קול" },
      text: { en: "Igor Tamm in Moscow, studying how light is scattered in crystals, uses the idea of “acoustical quanta”. His paper is printed in 1930.", he: "איגור טאם במוסקבה, שחוקר איך אור מתפזר בגבישים, משתמש ברעיון של ״קוונטים אקוסטיים״. המאמר שלו נדפס ב־1930." },
    },
    {
      year: "1932",
      title: { en: "The name", he: "השם" },
      text: { en: "Yakov Frenkel's book *Wave Mechanics: Elementary Theory* has a section called “The Theory of a ‘Phonon’ Gas”.", he: "בספר *Wave Mechanics: Elementary Theory* של יאקוב פרנקל יש סעיף בשם ״התאוריה של גז ׳פונונים׳״." },
    },
    {
      year: "1955",
      title: { en: "Phonons measured one by one", he: "פונונים נמדדים אחד אחד" },
      text: { en: "At Chalk River in Canada Bertram Brockhouse and Alec Stewart scatter slow neutrons from a crystal of aluminium and find the frequency and wavelength of single phonons.", he: "בצ׳וק ריבר שבקנדה מפזרים ברטרם ברוקהאוס ואלק סטיוארט נייטרונים איטיים מגביש אלומיניום, ומוצאים את התדירות ואת אורך הגל של פונונים בודדים." },
    },
    {
      year: "1957",
      title: { en: "Pairs of electrons", he: "זוגות של אלקטרונים" },
      text: { en: "John Bardeen, Leon Cooper and John Robert Schrieffer explain superconductivity by pairs of electrons that attract each other through phonons.", he: "ג׳ון ברדין, ליאון קופר וג׳ון רוברט שריפר מסבירים את מוליכות־העל בזוגות של אלקטרונים שמושכים זה את זה באמצעות פונונים." },
    },
    {
      year: "1994",
      title: { en: "A Nobel Prize", he: "פרס נובל" },
      text: { en: "Brockhouse shares the Nobel Prize in Physics for the development of neutron spectroscopy.", he: "ברוקהאוס חולק את פרס נובל לפיזיקה על פיתוח הספקטרוסקופיה של נייטרונים." },
    },
  ],
  questions: [
    {
      question: { en: "What is a phonon in simple terms?", he: "מהו פונון במילים פשוטות?" },
      answer: { en: "The smallest amount by which a vibration of a solid can grow or shrink. If a crystal is a bell, a phonon is the quietest ring it can add.", he: "הכמות הקטנה ביותר שבה תנודה של מוצק יכולה לגדול או לקטון. אם הגביש הוא פעמון, פונון הוא הצליל השקט ביותר שהוא יכול להוסיף." },
    },
    {
      question: { en: "What is the difference between a phonon and a photon?", he: "מה ההבדל בין פונון לפוטון?" },
      answer: { en: "A [[term:photon|photon]] is a quantum of light and can cross empty space. A phonon is a quantum of vibration and exists only inside matter. Both have energy $h\\nu$, and any number of either can share one wave. Phonons move at the speed of sound or slower, and their frequency has an upper limit.", he: "[[term:photon|פוטון]] הוא קוונטום של אור ויכול לחצות חלל ריק. פונון הוא קוונטום של תנודה וקיים רק בתוך חומר. לשניהם אנרגיה $h\\nu$, וכל מספר מכל אחד מהם יכול לחלוק גל אחד. פונונים נעים במהירות הקול או לאט ממנה, ולתדירות שלהם יש גבול עליון." },
    },
    {
      question: { en: "Are phonons real?", he: "האם פונונים אמיתיים?" },
      answer: { en: "They are as real as sound waves. Neutrons lose energy in a crystal in exactly the portions that phonons should have, and heat capacities and electrical resistance follow from them. What they are not is separate particles of matter: they are motions of the atoms.", he: "הם אמיתיים כמו גלי קול. נייטרונים מאבדים בגביש אנרגיה בדיוק במנות שאמורות להיות לפונונים, וקיבולי החום וההתנגדות החשמלית נובעים מהם. מה שהם לא: חלקיקי חומר נפרדים. הם תנועות של האטומים." },
    },
    {
      question: { en: "Do phonons have mass?", he: "האם לפונונים יש מסה?" },
      answer: { en: "No. A phonon is a motion of atoms, not an object with a mass of its own. The longest acoustic waves need no minimum energy, just as light of long wavelength needs none.", he: "לא. פונון הוא תנועה של אטומים, ולא עצם שיש לו מסה משלו. לגלים האקוסטיים הארוכים ביותר לא דרושה שום אנרגיה מזערית, בדיוק כמו לאור באורך גל ארוך." },
    },
    {
      question: { en: "Does a sound wave consist of phonons?", he: "האם גל קול עשוי מפונונים?" },
      answer: { en: "Yes, of immense numbers of them. A phonon of a sound of 1 kHz has only 4 × 10⁻¹² eV, so the steps are far too fine to notice, and the sound seems smooth.", he: "כן, ממספר עצום שלהם. לפונון של קול ב־⁦1 kHz⁩ יש רק ⁦4 × 10⁻¹² eV⁩, ולכן המדרגות עדינות מכדי להבחין בהן, והקול נראה חלק." },
    },
  ],
  related: [
    "debye-temperature",
    "photon",
    "dispersion-relation",
    "crystal-lattice",
    "thermal-conduction",
    "molar-heat-capacity",
    "equipartition-theorem",
    "bose-einstein-distribution",
  ],
  links: [
    {
      url: "https://en.wikipedia.org/wiki/Phonon",
      label: { en: "Phonons: lattice waves, acoustic and optical phonons, crystal momentum", he: "פונונים: גלי סריג, פונונים אקוסטיים ואופטיים, תנע גבישי" },
      publisher: "Wikipedia",
    },
    {
      url: "https://aip.brightspotcdn.com/PTO.v23.i2.17_1.online.pdf",
      label: { en: "H. Maris and R. Beyer, Older than she looks: a letter on Tamm, Frenkel and the age of the word", he: "ה׳ מאריס ור׳ באייר, Older than she looks: מכתב על טאם, על פרנקל ועל גיל המילה" },
      publisher: "Physics Today, February 1970",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/brockhouse-lecture.pdf",
      label: { en: "Bertram Brockhouse, Nobel lecture: neutrons and the phonons of aluminium", he: "ברטרם ברוקהאוס, הרצאת נובל: נייטרונים והפונונים של אלומיניום" },
      publisher: "The Nobel Foundation",
    },
    {
      url: "https://www.doitpoms.ac.uk/tlplib/thermal_electrical/nonmetal_thermal.php",
      label: { en: "Thermal phonons and heat conduction in non-metals", he: "פונונים תרמיים והולכת חום בחומרים שאינם מתכות" },
      publisher: "University of Cambridge, DoITPoMS",
    },
    {
      url: "https://condensedconcepts.blogspot.com/2019/05/fun-facts-about-phonons.html",
      label: { en: "R. McKenzie, notes on the history of phonons, with Born and von Kármán's paper of 1912", he: "ר׳ מקנזי, רשימות על ההיסטוריה של הפונונים, עם המאמר של בורן ופון קרמן מ־1912" },
      publisher: "Condensed Concepts",
    },
    {
      url: "https://www.nist.gov/node/661196",
      label: { en: "The diamond Raman line at 1332 cm⁻¹ and heat conduction", he: "קו ראמאן של יהלום ב־⁦1332 cm⁻¹⁩ והולכת חום" },
      publisher: "NIST",
    },
    {
      url: "https://en.wikipedia.org/wiki/Superconductivity",
      label: { en: "Superconductivity, the isotope effect and electron pairs", he: "מוליכות־על, אפקט האיזוטופ וזוגות אלקטרונים" },
      publisher: "Wikipedia",
    },
  ],
};
