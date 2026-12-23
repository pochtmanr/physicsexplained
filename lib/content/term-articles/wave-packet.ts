import type { TermArticle } from "./types";

export const wavePacket: TermArticle = {
  seo: {
    title: { en: "Wave Packet: Definition, Width and Examples", he: "חבילת גלים: הגדרה, רוחב ודוגמאות" },
    description: { en: "A wave packet is a short burst of waves inside a moving envelope. See how many waves add up to one, why short packets need wide spectra, and real sizes.", he: "חבילת גלים היא פרץ קצר של גלים בתוך מעטפת נעה. ראו כמה גלים מצטרפים לחבילה אחת, מדוע חבילות קצרות דורשות ספקטרום רחב, ומה הגדלים האמיתיים." },
  },
  definition: [
    { en: "A wave packet is a wave that fills only a limited stretch of space: a short train of ripples inside an envelope that rises from nothing and falls back to nothing. A click of sound, a flash of laser light, a group of ocean swell and a moving electron are all described as wave packets.", he: "חבילת גלים היא גל שממלא רק קטע מוגבל של המרחב: רכבת קצרה של אדוות בתוך מעטפת שעולה מאפס ויורדת חזרה לאפס. נקישת קול, הבזק של אור לייזר, קבוצת גלים בים ואלקטרון בתנועה מתוארים כולם כחבילות גלים." },
    { en: "It is made by adding many endless waves with slightly different [[term:wavenumber|wavenumbers]]. Near one place their crests agree and the sum is large. Everywhere else they fall out of step and cancel. This works because waves obey the [[term:superposition-principle|superposition principle]]: where they meet, their heights simply add.", he: "בונים אותה מחיבור של גלים אינסופיים רבים בעלי [[term:wavenumber|מספרי גל]] מעט שונים. קרוב למקום אחד הפסגות שלהם מסכימות והסכום גדול. בכל מקום אחר הם יוצאים מהקצב ומתבטלים. זה עובד כי גלים מצייתים ל[[term:superposition-principle|עקרון הסופרפוזיציה]]: במקום שבו הם נפגשים, הגבהים שלהם פשוט מתחברים." },
    { en: "A packet has two speeds. Its ripples move at the [[term:phase-velocity|phase velocity]] and its envelope moves at the [[term:group-velocity|group velocity]]. A packet also has two widths, one in space and one in wavenumber, and they are tied together: a shorter packet needs a wider range of waves.", he: "לחבילה יש שתי מהירויות. האדוות שלה נעות ב[[term:phase-velocity|מהירות המופע]] והמעטפת שלה נעה ב[[term:group-velocity|מהירות החבורה]]. יש לה גם שני רוחבים, אחד במרחב ואחד במספר הגל, והם קשורים זה בזה: חבילה קצרה יותר דורשת טווח רחב יותר של גלים." },
    {
      scene: "PacketBuilderScene",
      caption: { en: "Add waves of nearly equal length and a packet appears. The upper waves add up to the packet below them, and the bars show which wavenumbers were used. Add more waves, then widen their range and watch the packet get shorter.", he: "חברו גלים באורכים כמעט שווים, ותופיע חבילה. הגלים שלמעלה מסתכמים לחבילה שמתחתם, והעמודות מראות באילו מספרי גל השתמשו. הוסיפו עוד גלים, ואז הרחיבו את הטווח שלהם וראו את החבילה מתקצרת." },
    },
  ],
  sections: [
    {
      title: { en: "Why a short packet needs many wavelengths", he: "מדוע חבילה קצרה דורשת אורכי גל רבים" },
      blocks: [
        { en: "Two waves of slightly different wavelength make [[term:beats|beats]]: lumps that repeat for ever at equal distances. More waves, placed closer together in wavenumber, push the repeats further away. A continuous range of wavenumbers leaves one packet and nothing else. Splitting a shape into waves like this is the subject of [[term:fourier-series|Fourier's]] mathematics.", he: "שני גלים באורך גל מעט שונה יוצרים [[term:beats|פעימות]]: גבשושיות שחוזרות לנצח במרחקים שווים. גלים נוספים, צפופים יותר במספר הגל, דוחפים את החזרות רחוק יותר. טווח רציף של מספרי גל משאיר חבילה אחת ותו לא. הפירוק של צורה לגלים בדרך הזאת הוא הנושא של המתמטיקה של [[term:fourier-series|פורייה]]." },
        { en: "How long the packet is depends on how quickly its waves fall out of step. If their wavenumbers are nearly equal, they agree over a long distance and the packet is long. If the wavenumbers differ widely, they part at once and the packet is short. With both widths measured as standard deviations, $\\sigma_x\\,\\sigma_k$ is never smaller than ½, whatever the wave is made of.", he: "אורך החבילה תלוי במהירות שבה הגלים שלה יוצאים מהקצב. אם מספרי הגל שלהם כמעט שווים, הם מסכימים לאורך מרחק רב והחבילה ארוכה. אם מספרי הגל שונים מאוד, הם נפרדים מיד והחבילה קצרה. כשמודדים את שני הרוחבים כסטיות תקן, $\\sigma_x\\,\\sigma_k$ לעולם אינה קטנה מ־½, ולא משנה ממה עשוי הגל." },
        { en: "For a flash or a click the same rule reads in time and frequency: a shorter signal covers more frequencies. That is why a click has no clear pitch, and why a laser that gives flashes of 10 femtoseconds cannot give light of one pure colour.", he: "להבזק או לנקישה אותו כלל נקרא בזמן ובתדירות: אות קצר יותר מכסה יותר תדירויות. לכן לנקישה אין גובה צליל ברור, ולכן לייזר שנותן הבזקים של 10 פמטושניות אינו יכול לתת אור בצבע טהור אחד." },
      ],
    },
    {
      title: { en: "How a wave packet moves", he: "איך חבילת גלים נעה" },
      blocks: [
        { en: "Each wave in the packet travels at its own speed, given by the [[term:dispersion-relation|dispersion relation]] ω(k). The place where they all agree moves at $d\\omega/dk$, and a single crest moves at $\\omega/k$. For light in vacuum the two are equal, so the whole picture slides along unchanged. In deep water the crests run through the packet from back to front. For an electron the packet overtakes its own crests.", he: "כל גל בחבילה נע במהירות משלו, שנתונה ב[[term:dispersion-relation|יחס הנפיצה]] ⁦ω(k)⁩. המקום שבו כולם מסכימים נע ב־$d\\omega/dk$, ופסגה יחידה נעה ב־$\\omega/k$. באור בריק השתיים שוות, ולכן כל התמונה מחליקה הלאה בלי להשתנות. במים עמוקים הפסגות רצות דרך החבילה מאחור לחזית. באלקטרון החבילה עוקפת את הפסגות של עצמה." },
        {
          scene: "PhaseGroupScene",
          caption: { en: "The packet and its crests keep their own time. An electron's packet with one crest marked, and the position of both against time. Switch to light in vacuum, where the two lines run parallel.", he: "לחבילה ולפסגות שלה יש קצב שונה. חבילה של אלקטרון עם פסגה אחת מסומנת, והמקום של שתיהן מול הזמן. עברו לאור בריק, ששם שני הקווים מקבילים." },
        },
        { en: "If ω(k) is a straight line the packet keeps its shape. If the line bends, some of the waves run ahead, others lag, and the packet grows longer as it travels: see [[term:wave-packet-spreading|wave-packet spreading]]. A long packet of nearly one wavelength can travel far before the change shows.", he: "אם ⁦ω(k)⁩ הוא קו ישר, החבילה שומרת על צורתה. אם הקו מתעקל, חלק מהגלים רצים קדימה, אחרים מפגרים, והחבילה מתארכת תוך כדי תנועה: ראו [[term:wave-packet-spreading|התפשטות של חבילת גלים]]. חבילה ארוכה, כמעט באורך גל אחד, יכולה לעבור מרחק רב לפני שרואים את השינוי." },
      ],
    },
    {
      title: { en: "The wave packet of a particle", he: "חבילת הגלים של חלקיק" },
      blocks: [
        { en: "In quantum mechanics a particle with an exactly known momentum has a [[term:matter-wave|matter wave]] of one exact wavelength, and such a wave extends for ever. It says nothing about where the particle is. A particle that is roughly here, moving at roughly this speed, is described by a packet, and the envelope of the packet travels at the speed the particle would have in Newton's mechanics.", he: "במכניקת הקוונטים, לחלקיק שהתנע שלו ידוע במדויק יש [[term:matter-wave|גל חומר]] באורך גל אחד מדויק, וגל כזה נמשך לנצח. הוא אינו אומר דבר על המקום שבו החלקיק נמצא. חלקיק שנמצא בערך כאן ונע בערך במהירות הזאת מתואר בחבילה, והמעטפת של החבילה נעה במהירות שהייתה לחלקיק במכניקה של ניוטון." },
        { en: "The packet is not the particle stretched out in space. A detector always finds a whole electron at one spot. The square of the envelope gives the chance of finding it at each place. [[/quantum/wave-packets-and-group-velocity|The topic page]] works this out step by step and shows what it means for real experiments.", he: "החבילה אינה החלקיק עצמו, מתוח במרחב. גלאי מוצא תמיד אלקטרון שלם בנקודה אחת. ריבוע המעטפת נותן את ההסתברות למצוא אותו בכל מקום. [[/quantum/wave-packets-and-group-velocity|דף הפרק]] מפתח את זה צעד אחר צעד ומראה מה המשמעות לניסויים אמיתיים." },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\psi(x,t) = \\int A(k)\\, e^{i(kx - \\omega(k)\\,t)}\\, dk",
      text: { en: "Any packet, written as a sum of waves. A(k) says how much of each wavenumber k is used, and ω(k) sets how fast each wave runs.", he: "כל חבילה, כתובה כסכום של גלים. ⁦A(k)⁩ אומרת כמה משתמשים מכל מספר גל ⁦k⁩, ו־⁦ω(k)⁩ קובעת באיזו מהירות כל גל רץ." },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
    {
      tex: "\\sigma_x\\,\\sigma_k \\ge \\frac{1}{2}",
      text: { en: "The width in space times the width in wavenumber, both as standard deviations of the squared wave. Only a bell-shaped (Gaussian) packet with all its waves in step reaches ½.", he: "הרוחב במרחב כפול הרוחב במספר הגל, שניהם כסטיות תקן של ריבוע הגל. רק חבילה בצורת פעמון (גאוסית) שכל הגלים שלה באותו מופע מגיעה ל־½." },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
    {
      tex: "\\Delta\\nu\\,\\Delta t \\ge \\frac{2\\ln 2}{\\pi} \\approx 0.44",
      text: { en: "The same limit for a Gaussian pulse in time, in the units laboratories use: the full width of its spectrum times its full duration, both taken at half of the greatest intensity.", he: "אותו גבול לפולס גאוסי בזמן, ביחידות שמשתמשים בהן במעבדות: הרוחב המלא של הספקטרום כפול המשך המלא, שניהם במחצית העוצמה המרבית." },
    },
    {
      tex: "v_g = \\left.\\frac{d\\omega}{dk}\\right|_{k_0}",
      text: { en: "The speed of a packet whose wavenumbers lie close to k₀.", he: "המהירות של חבילה שמספרי הגל שלה קרובים ל־⁦k₀⁩." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    },
  ],
  table: {
    title: { en: "How long is a wave packet, and how wide is its spectrum?", he: "כמה ארוכה חבילת גלים, וכמה רחב הספקטרום שלה?" },
    intro: { en: "Computed for Gaussian pulses from Δν·Δt = 0.44. Durations and spectra are full widths at half of the greatest intensity. The length is speed times duration: 343 m/s for sound in air, the speed of light for the rest. The spectrum is the narrowest one possible; real pulses often have more.", he: "מחושב לפולסים גאוסיים מ־⁦Δν·Δt = 0.44⁩. המשכים והספקטרומים הם רוחב מלא במחצית העוצמה המרבית. האורך הוא מהירות כפול משך: ⁦343 m/s⁩ לקול באוויר, מהירות האור לכל השאר. הספקטרום הוא הצר ביותר האפשרי; בפולסים אמיתיים הוא לעיתים קרובות רחב יותר." },
    header: [{ en: "Pulse", he: "פולס" }, { en: "Duration", he: "משך" }, { en: "Length", he: "אורך" }, { en: "Narrowest spectrum", he: "הספקטרום הצר ביותר" }],
    rows: [
      [{ en: "Click of sound", he: "נקישת קול" }, "1 ms", "34 cm", "440 Hz"],
      [{ en: "Radar pulse", he: "פולס מכ״ם" }, "1 µs", "300 m", "0.44 MHz"],
      [{ en: "Laser pulse", he: "פולס לייזר" }, "10 ns", "3 m", "44 MHz"],
      [{ en: "Short laser flash", he: "הבזק לייזר קצר" }, "100 fs", "30 µm", { en: "4.4 THz (9 nm wide at 800 nm)", he: "⁦4.4 THz⁩ (רוחב של ⁦9 nm⁩ ב־⁦800 nm⁩)" }],
      [{ en: "Very short laser flash", he: "הבזק לייזר קצר מאוד" }, "10 fs", "3 µm", { en: "44 THz (94 nm wide at 800 nm)", he: "⁦44 THz⁩ (רוחב של ⁦94 nm⁩ ב־⁦800 nm⁩)" }],
      [{ en: "Attosecond flash", he: "הבזק של אטושניות" }, "100 as", "30 nm", { en: "4400 THz (18 eV of photon energy)", he: "⁦4400 THz⁩ (⁦18 eV⁩ של אנרגיית פוטון)" }],
    ],
  },
  timeline: [
    {
      year: "1822",
      title: { en: "Any shape from waves", he: "כל צורה מתוך גלים" },
      text: { en: "[[person:joseph-fourier|Joseph Fourier]] publishes his theory of heat. In it he builds functions out of sines and cosines, the step on which every description of a wave packet rests.", he: "[[person:joseph-fourier|ז׳וזף פורייה]] מפרסם את תורת החום שלו. הוא בונה בה פונקציות מסינוסים ומקוסינוסים, הצעד שעליו נשען כל תיאור של חבילת גלים." },
    },
    {
      year: "1839",
      title: { en: "The end of a wave train", he: "הקצה של רכבת גלים" },
      text: { en: "[[person:william-rowan-hamilton|William Rowan Hamilton]] calculates how a train of waves advances into a medium at rest. The disturbance moves at ds/dk, and he points out that this is not the speed of the crests. (He wrote s for ω.)", he: "[[person:william-rowan-hamilton|ויליאם רואן המילטון]] מחשב איך רכבת גלים מתקדמת אל תוך תווך במנוחה. ההפרעה נעה ב־⁦ds/dk⁩, והוא מציין שזו אינה מהירות הפסגות. (הוא כתב ⁦s⁩ במקום ⁦ω⁩.)" },
    },
    {
      year: "1924",
      title: { en: "Packets for particles", he: "חבילות לחלקיקים" },
      text: { en: "[[person:louis-de-broglie|Louis de Broglie]] shows in his thesis that a group of his waves moves at exactly the speed of the particle it belongs to.", he: "[[person:louis-de-broglie|לואי דה ברויי]] מראה בעבודת הדוקטורט שלו שקבוצה של הגלים שלו נעה בדיוק במהירות של החלקיק שאליו היא שייכת." },
    },
    {
      year: "1926",
      title: { en: "Schrödinger's hope, Lorentz's objection", he: "התקווה של שרדינגר, ההתנגדות של לורנץ" },
      text: { en: "Erwin Schrödinger would like the electron to be a small packet of waves. [[person:hendrik-antoon-lorentz|Hendrik Lorentz]] writes to him on 27 May that a packet can never stay together in the long run. Schrödinger answers with one case in which it does, a particle on a spring.", he: "ארווין שרדינגר היה רוצה שהאלקטרון יהיה חבילה קטנה של גלים. [[person:hendrik-antoon-lorentz|הנדריק לורנץ]] כותב לו ב־27 במאי שחבילה לעולם אינה יכולה להישאר יחד לאורך זמן. שרדינגר עונה במקרה אחד שבו היא כן נשארת, חלקיק על קפיץ." },
    },
    {
      year: "2001",
      title: { en: "Attosecond light", he: "אור של אטושניות" },
      text: { en: "Pierre Agostini's group makes a train of light pulses of 250 attoseconds each. The work on such pulses won the Nobel Prize in Physics in 2023.", he: "הקבוצה של פייר אגוסטיני יוצרת רכבת של פולסי אור בני 250 אטושניות כל אחד. העבודה על פולסים כאלה זכתה בפרס נובל לפיזיקה ב־2023." },
    },
  ],
  questions: [
    {
      question: { en: "What is a wave packet in simple terms?", he: "מהי חבילת גלים במילים פשוטות?" },
      answer: { en: "A short burst of waves that travels as a unit. Think of a group of ripples crossing a pond, with calm water ahead of it and behind it.", he: "פרץ קצר של גלים שנע כיחידה אחת. חשבו על קבוצת אדוות שחוצה בריכה, עם מים שקטים לפניה ומאחוריה." },
    },
    {
      question: { en: "Is an electron a wave packet?", he: "האם אלקטרון הוא חבילת גלים?" },
      answer: { en: "Its state can be described by one. The packet tells where the electron is likely to be found and with what momentum. The electron itself is never found spread out: every detection finds all of its charge in one place.", he: "אפשר לתאר את המצב שלו בעזרת חבילה. היא אומרת היכן סביר למצוא את האלקטרון ובאיזה תנע. האלקטרון עצמו לעולם אינו נמצא פרוש: כל גילוי מוצא את כל המטען שלו במקום אחד." },
    },
    {
      question: { en: "What is the difference between a wave packet and a pulse?", he: "מה ההבדל בין חבילת גלים לפולס?" },
      answer: { en: "Very little. *Pulse* usually means a short signal measured in time, such as a flash of light, and may contain hardly one ripple. *Wave packet* stresses the inside: many ripples under one envelope, built from a band of wavenumbers.", he: "קטן מאוד. *פולס* הוא בדרך כלל אות קצר שמודדים בזמן, כמו הבזק אור, ויכול להכיל בקושי אדווה אחת. *חבילת גלים* מדגישה את מה שבפנים: אדוות רבות מתחת למעטפת אחת, שבנויות מתחום של מספרי גל." },
    },
    {
      question: { en: "Is the width rule the uncertainty principle?", he: "האם כלל הרוחבים הוא עקרון אי־הוודאות?" },
      answer: { en: "The rule $\\sigma_x\\,\\sigma_k \\ge \\tfrac{1}{2}$ holds for every wave, sound and water included, and has no quantum physics in it. It becomes a statement about particles once k is read as momentum, through $p = \\hbar k$.", he: "הכלל $\\sigma_x\\,\\sigma_k \\ge \\tfrac{1}{2}$ נכון לכל גל, גם לקול ולמים, ואין בו פיזיקה קוונטית. הוא הופך לטענה על חלקיקים רק כשקוראים את ⁦k⁩ כתנע, דרך $p = \\hbar k$." },
    },
  ],
  related: ["group-velocity", "phase-velocity", "wave-packet-spreading", "dispersion-relation", "superposition-principle", "beats", "matter-wave"],
  links: [
    {
      url: "https://www.rp-photonics.com/time_bandwidth_product.html",
      label: { en: "Time–bandwidth product of light pulses", he: "מכפלת המשך והתדירות של פולסי אור" },
      publisher: "RP Photonics Encyclopedia",
    },
    {
      url: "https://ftp6.gwdg.de/pub/EMIS/classics/Hamilton/VibLight.tex",
      label: { en: "Hamilton, Researches respecting vibration (1839)", he: "המילטון, מחקרים על תנודה (1839)" },
      publisher: "EMIS Electronic Library",
    },
    {
      url: "https://fondationlouisdebroglie.org/LDB-oeuvres/De_Broglie_Kracklauer.pdf",
      label: { en: "De Broglie's thesis in English (translated by A. F. Kracklauer)", he: "עבודת הדוקטורט של דה ברויי באנגלית (בתרגום א׳ פ׳ קרקלאואר)" },
      publisher: "Fondation Louis de Broglie",
    },
    {
      url: "https://erenow.org/common/letters-on-wave-mechanics/20.php",
      label: { en: "Lorentz to Schrödinger, 27 May 1926, in Letters on Wave Mechanics", he: "לורנץ אל שרדינגר, 27 במאי 1926, מתוך ⁦Letters on Wave Mechanics⁩" },
      publisher: "Erenow",
    },
    {
      url: "https://mathshistory.st-andrews.ac.uk/Biographies/Fourier/",
      label: { en: "Joseph Fourier, biography", he: "ז׳וזף פורייה, ביוגרפיה" },
      publisher: "MacTutor, University of St Andrews",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/2023/press-release/",
      label: { en: "The Nobel Prize in Physics 2023: attosecond pulses", he: "פרס נובל לפיזיקה 2023: פולסים של אטושניות" },
      publisher: "NobelPrize.org",
    },
  ],
};
