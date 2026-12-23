import type { TermArticle } from "./types";

export const dispersionRelation: TermArticle = {
  seo: {
    title: { en: "Dispersion Relation ω(k): Meaning and Examples", he: "יחס נפיצה ⁦ω(k)⁩: משמעות ודוגמאות" },
    description: { en: "A dispersion relation gives a wave's frequency for each wavenumber. Read both wave speeds off its graph for light, water, crystals and matter waves.", he: "יחס נפיצה נותן את התדירות של גל לכל מספר גל. קראו מהגרף שלו את שתי מהירויות הגל, באור, במים, בגבישים ובגלי חומר." },
  },
  definition: [
    { en: "A dispersion relation is the rule that links the frequency of a wave to its wavelength. It is usually written as a function $\\omega(k)$: the angular frequency ω for each [[term:wavenumber|wavenumber]] k, where $k = 2\\pi/\\lambda$.", he: "יחס נפיצה הוא הכלל שקושר בין התדירות של גל לאורך הגל שלו. בדרך כלל כותבים אותו כפונקציה $\\omega(k)$: התדירות הזוויתית ⁦ω⁩ לכל [[term:wavenumber|מספר גל]] ⁦k⁩, כאשר $k = 2\\pi/\\lambda$." },
    { en: "The rule belongs to the thing that is waving. Light in vacuum has $\\omega = ck$, waves on deep water have $\\omega = \\sqrt{gk}$, and the [[term:matter-wave|matter wave]] of a slow free particle has $\\omega = \\hbar k^2/2m$. Once the rule is known, so is the way every wave and every [[term:wave-packet|wave packet]] travels there.", he: "הכלל שייך לדבר שמתנודד. לאור בריק $\\omega = ck$, לגלים במים עמוקים $\\omega = \\sqrt{gk}$, ול[[term:matter-wave|גל החומר]] של חלקיק חופשי איטי $\\omega = \\hbar k^2/2m$. ברגע שהכלל ידוע, ידוע גם איך כל גל וכל [[term:wave-packet|חבילת גלים]] נעים שם." },
    { en: "On a graph of ω against k two slopes give the two speeds. The line from the origin to a point has the slope $\\omega/k$, the [[term:phase-velocity|phase velocity]] of the crests. The tangent at that point has the slope $d\\omega/dk$, the [[term:group-velocity|group velocity]] of a packet.", he: "בגרף של ⁦ω⁩ מול ⁦k⁩ שני שיפועים נותנים את שתי המהירויות. לקו מהראשית אל נקודה יש שיפוע $\\omega/k$, [[term:phase-velocity|מהירות המופע]] של הפסגות. למשיק באותה נקודה יש שיפוע $d\\omega/dk$, [[term:group-velocity|מהירות החבורה]] של חבילה." },
    {
      scene: "DispersionRelationScene",
      caption: { en: "Two slopes on one curve give the two speeds of a wave. The dashed line gives the speed of the crests and the solid tangent gives the speed of a group. Move the point, and switch between light, deep water and an electron.", he: "שני שיפועים על עקומה אחת נותנים את שתי המהירויות של גל. הקו המקווקו נותן את מהירות הפסגות, והמשיק הרציף את מהירות הקבוצה. הזיזו את הנקודה, ועברו בין אור, מים עמוקים ואלקטרון." },
    },
  ],
  sections: [
    {
      title: { en: "How to read the curve", he: "איך קוראים את העקומה" },
      blocks: [
        { en: "**A straight line through the origin** means that every wavelength moves at the same speed. A pulse keeps its shape. Light in vacuum is like this, and sound in air very nearly.", he: "**קו ישר דרך הראשית** פירושו שכל אורכי הגל נעים באותה מהירות. פולס שומר על צורתו. כך הוא אור בריק, וכמעט כך קול באוויר." },
        { en: "**A curve that bends** means [[term:dispersion|dispersion]]: different wavelengths move at different speeds, and a pulse spreads out. The bend itself, $d^2\\omega/dk^2$, sets how fast.", he: "**עקומה שמתעקלת** פירושה [[term:dispersion|נפיצה]]: אורכי גל שונים נעים במהירויות שונות, ופולס מתפשט. העיקול עצמו, $d^2\\omega/dk^2$, קובע באיזה קצב." },
        { en: "**A curve that starts above zero** means that there is a lowest frequency. Below it waves cannot travel at all. A plasma, a waveguide and a relativistic particle all have the same form, $\\omega^2 = \\omega_0^2 + c^2k^2$. For the particle, $\\hbar\\omega_0$ is its rest energy.", he: "**עקומה שמתחילה מעל לאפס** פירושה שיש תדירות נמוכה ביותר. מתחתיה גלים אינם יכולים לנוע כלל. לפלזמה, למוליך גלים ולחלקיק יחסותי יש אותה צורה, $\\omega^2 = \\omega_0^2 + c^2k^2$. בחלקיק, $\\hbar\\omega_0$ היא אנרגיית המנוחה שלו." },
        { en: "**A flat stretch** means a group velocity of zero: the wave oscillates and its energy stays where it is. This happens to vibrations in a row of atoms when neighbours move in opposite directions.", he: "**קטע שטוח** פירושו מהירות חבורה אפס: הגל מתנודד והאנרגיה שלו נשארת במקומה. זה קורה לתנודות בשורה של אטומים כשהשכנים נעים בכיוונים מנוגדים." },
      ],
    },
    {
      title: { en: "Energy and momentum in disguise", he: "אנרגיה ותנע בתחפושת" },
      blocks: [
        { en: "In quantum physics every wave carries energy $E = \\hbar\\omega$ and momentum $p = \\hbar k$. Multiply both axes by ħ and the dispersion relation becomes the relation between the energy and the momentum of a particle. The straight line of light is $E = pc$, the relation for a [[term:photon|photon]]. The parabola of the electron is $E = p^2/2m$, Newton's kinetic energy.", he: "בפיזיקה הקוונטית כל גל נושא אנרגיה $E = \\hbar\\omega$ ותנע $p = \\hbar k$. הכפילו את שני הצירים ב־⁦ħ⁩, ויחס הנפיצה הופך לקשר בין האנרגיה לתנע של חלקיק. הקו הישר של האור הוא $E = pc$, הקשר של [[term:photon|פוטון]]. הפרבולה של האלקטרון היא $E = p^2/2m$, האנרגיה הקינטית של ניוטון." },
        { en: "The same content can be drawn as wavelength against energy, and this is the form that is useful in a laboratory. It tells which energy to give a beam so that its wavelength matches the distance between atoms.", he: "את אותו תוכן אפשר לצייר כאורך גל מול אנרגיה, וזו הצורה השימושית במעבדה. היא אומרת איזו אנרגיה לתת לאלומה כדי שאורך הגל שלה יתאים למרחק בין אטומים." },
        {
          scene: "WavelengthEnergyScene",
          caption: { en: "The same relations, drawn as wavelength against energy. Both axes are logarithmic, so each rule becomes a straight line. The electron's line bends to join that of light where its energy passes its rest energy, 511 keV.", he: "אותם קשרים, מצוירים כאורך גל מול אנרגיה. שני הצירים לוגריתמיים, ולכן כל כלל הופך לקו ישר. הקו של האלקטרון מתעקל ומצטרף לזה של האור במקום שבו האנרגיה שלו עוברת את אנרגיית המנוחה, ⁦511 keV⁩." },
        },
        { en: "Physicists therefore call a measured curve E(k) of electrons in a solid a dispersion relation too. In graphene, a sheet of carbon one atom thick, the curve near its lowest point is not a parabola but a straight line. The electrons there behave as if they had no mass and move at about 1000 km/s, whatever their energy.", he: "לכן פיזיקאים קוראים יחס נפיצה גם לעקומה מדודה ⁦E(k)⁩ של אלקטרונים במוצק. בגרפן, יריעת פחמן בעובי אטום אחד, העקומה ליד הנקודה הנמוכה ביותר שלה אינה פרבולה אלא קו ישר. האלקטרונים שם מתנהגים כאילו אין להם מסה, ונעים בכ־⁦1000 km/s⁩ בכל אנרגיה." },
      ],
    },
    {
      title: { en: "Atoms in a row", he: "אטומים בשורה" },
      blocks: [
        { en: "Take equal masses joined by springs, a simple picture of a crystal. Long waves do not notice the separate masses, and the curve starts as a straight line: ordinary sound. As the wavelength approaches twice the spacing the curve flattens, reaches a highest frequency and stops, because a shorter wave between the masses means nothing. In 1839 [[person:william-rowan-hamilton|William Rowan Hamilton]] had this very formula, $2a\\sin(k/2)$, for a row of attracting particles.", he: "קחו מסות שוות שמחוברות בקפיצים, תמונה פשוטה של גביש. גלים ארוכים אינם מבחינים במסות הנפרדות, והעקומה מתחילה כקו ישר: קול רגיל. כשאורך הגל מתקרב לפעמיים המרווח, העקומה משתטחת, מגיעה לתדירות הגבוהה ביותר ונעצרת, כי לגל קצר יותר בין המסות אין משמעות. ב־1839 כבר הייתה הנוסחה הזאת ממש, $2a\\sin(k/2)$, בידי [[person:william-rowan-hamilton|ויליאם רואן המילטון]], לשורה של חלקיקים שמושכים זה את זה." },
        { en: "In real crystals the curves are measured with neutrons, which lose or gain exactly the energy and momentum of one [[term:phonon|phonon]]. Bertram Brockhouse and Alec Stewart did this for aluminium at Chalk River in Canada and published the first results in 1955. Such curves reveal the forces between the atoms.", he: "בגבישים אמיתיים מודדים את העקומות בנייטרונים, שמאבדים או מקבלים בדיוק את האנרגיה והתנע של [[term:phonon|פונון]] אחד. ברטרם ברוקהאוס ואלק סטיוארט עשו זאת באלומיניום בצ׳וק ריבר שבקנדה, ופרסמו את התוצאות הראשונות ב־1955. עקומות כאלה מגלות את הכוחות בין האטומים." },
      ],
    },
  ],
  formulas: [
    {
      tex: "v_p = \\frac{\\omega}{k}, \\qquad v_g = \\frac{d\\omega}{dk}",
      text: { en: "The two speeds that every dispersion relation contains: the crests and the group.", he: "שתי המהירויות שכל יחס נפיצה מכיל: הפסגות והקבוצה." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    },
    {
      tex: "\\omega = \\frac{\\hbar k^2}{2m}",
      text: { en: "A free particle of mass m, slow compared with light, counting its kinetic energy only. It follows from E = p²/2m.", he: "חלקיק חופשי במסה ⁦m⁩, איטי ביחס לאור, כשסופרים רק את האנרגיה הקינטית שלו. זה נובע מ־⁦E = p²/2m⁩." },
      topic: { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    },
    {
      tex: "\\omega^2 = c^2k^2 + \\left(\\frac{mc^2}{\\hbar}\\right)^2",
      text: { en: "A free particle at any speed, rest energy included. With m = 0 it becomes the straight line of light.", he: "חלקיק חופשי בכל מהירות, כולל אנרגיית המנוחה. עם ⁦m = 0⁩ זה הופך לקו הישר של האור." },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
    {
      tex: "\\omega^2 = gk\\,\\tanh(kh)",
      text: { en: "Low waves on water of depth h, without surface tension. In deep water it becomes ω² = gk; in shallow water ω = k√(gh).", he: "גלים נמוכים במים בעומק ⁦h⁩, בלי מתח פנים. במים עמוקים זה הופך ל־⁦ω² = gk⁩; במים רדודים ל־⁦ω = k√(gh)⁩." },
      topic: { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    },
    {
      tex: "\\omega = \\omega_{\\max}\\left|\\sin\\frac{ka}{2}\\right|",
      text: { en: "Vibrations of a row of equal masses a distance a apart, each joined to its neighbours by springs.", he: "תנודות של שורת מסות שוות במרחק ⁦a⁩ זו מזו, כל אחת מחוברת לשכנותיה בקפיצים." },
    },
  ],
  table: {
    title: { en: "Dispersion relations of common waves", he: "יחסי נפיצה של גלים נפוצים" },
    intro: { en: "The last column is the group velocity divided by the phase velocity. It is 1 only where the relation is a straight line through the origin.", he: "העמודה האחרונה היא מהירות החבורה חלקי מהירות המופע. היא 1 רק במקום שבו היחס הוא קו ישר דרך הראשית." },
    header: [{ en: "Wave", he: "גל" }, { en: "Relation", he: "היחס" }, { en: "Group ÷ crests", he: "קבוצה ÷ פסגות" }],
    rows: [
      [{ en: "Light in vacuum", he: "אור בריק" }, "ω = ck", "1"],
      [{ en: "Sound in air", he: "קול באוויר" }, "ω = vk", "1"],
      [{ en: "Shallow water", he: "מים רדודים" }, "ω = k√(gh)", "1"],
      [{ en: "Deep water", he: "מים עמוקים" }, "ω = √(gk)", "1/2"],
      [{ en: "Small ripples, pulled flat by surface tension", he: "אדוות קטנות, שמתח הפנים מיישר" }, "ω = √(σk³/ρ)", "3/2"],
      [{ en: "Slow free particle", he: "חלקיק חופשי איטי" }, "ω = ħk²/2m", "2"],
      [{ en: "Light in a plasma or a waveguide", he: "אור בפלזמה או במוליך גלים" }, "ω² = ω₀² + c²k²", { en: "below 1; the two speeds multiply to c²", he: "פחות מ־1; מכפלת שתי המהירויות היא ⁦c²⁩" }],
      [{ en: "Row of atoms, spacing a", he: "שורה של אטומים, מרווח ⁦a⁩" }, "ω = ωₘₐₓ |sin(ka/2)|", { en: "from 1 for long waves to 0 at λ = 2a", he: "מ־1 לגלים ארוכים עד 0 ב־⁦λ = 2a⁩" }],
    ],
  },
  timeline: [
    {
      year: "1839",
      title: { en: "A row of particles", he: "שורה של חלקיקים" },
      text: { en: "[[person:william-rowan-hamilton|Hamilton]] writes down how the frequency depends on the wavenumber for vibrations along a row of equal particles, and takes both velocities from it.", he: "[[person:william-rowan-hamilton|המילטון]] כותב איך התדירות תלויה במספר הגל בתנודות לאורך שורה של חלקיקים שווים, ומוציא מכך את שתי המהירויות." },
    },
    {
      year: "1912",
      title: { en: "Vibrating crystals", he: "גבישים מתנודדים" },
      text: { en: "Max Born and Theodore von Kármán publish the first paper on how the atoms of a crystal lattice vibrate, with a whole range of frequencies instead of a single one.", he: "מקס בורן ותיאודור פון קרמן מפרסמים את המאמר הראשון על האופן שבו מתנודדים האטומים של סריג גבישי, עם טווח שלם של תדירויות במקום אחת." },
    },
    {
      year: "1924",
      title: { en: "Matter joins in", he: "גם החומר מצטרף" },
      text: { en: "[[person:louis-de-broglie|De Broglie's]] thesis gives a moving body a frequency from its energy and a wavelength from its momentum. Together they are a dispersion relation for matter.", he: "עבודת הדוקטורט של [[person:louis-de-broglie|דה ברויי]] נותנת לגוף בתנועה תדירות מתוך האנרגיה שלו ואורך גל מתוך התנע שלו. יחד הם יחס נפיצה של חומר." },
    },
    {
      year: "1955",
      title: { en: "Measured with neutrons", he: "נמדד בנייטרונים" },
      text: { en: "Brockhouse and Stewart scatter slow neutrons from a single crystal of aluminium and find frequency and wavenumber of its phonons together. Brockhouse shares the Nobel Prize in Physics in 1994.", he: "ברוקהאוס וסטיוארט מפזרים נייטרונים איטיים מגביש יחיד של אלומיניום, ומוצאים יחד את התדירות ואת מספר הגל של הפונונים שלו. ברוקהאוס חולק את פרס נובל לפיזיקה ב־1994." },
    },
    {
      year: "2005",
      title: { en: "A straight line in carbon", he: "קו ישר בפחמן" },
      text: { en: "Kostya Novoselov, Andre Geim and colleagues report that electrons in graphene follow a linear relation, like light but about 300 times slower.", he: "קוסטיה נובוסלוב, אנדרה גיים ועמיתיהם מדווחים שאלקטרונים בגרפן מצייתים ליחס לינארי, כמו אור אבל איטי פי 300 בערך." },
    },
  ],
  questions: [
    {
      question: { en: "What does a dispersion relation tell you?", he: "מה אומר לכם יחס נפיצה?" },
      answer: { en: "Which frequency goes with which wavelength, and through that how fast crests and pulses move, whether a pulse spreads, and which frequencies cannot travel at all.", he: "איזו תדירות הולכת עם איזה אורך גל, ודרך זה באיזו מהירות נעים פסגות ופולסים, אם פולס מתפשט, ואילו תדירויות אינן יכולות לנוע כלל." },
    },
    {
      question: { en: "Why is it called dispersion?", he: "מדוע זה נקרא נפיצה?" },
      answer: { en: "The word means spreading apart. A prism disperses white light into colours because each colour travels through glass at its own speed. The dispersion relation is the exact statement of how speed depends on wavelength.", he: "משמעות המילה היא התפזרות. מנסרה מפזרת אור לבן לצבעים כי כל צבע נע בזכוכית במהירות משלו. יחס הנפיצה הוא הניסוח המדויק של התלות של המהירות באורך הגל." },
    },
    {
      question: { en: "Is ω = ck a dispersion relation?", he: "האם ⁦ω = ck⁩ הוא יחס נפיצה?" },
      answer: { en: "Yes, the simplest one, although a wave that obeys it shows no dispersion. All wavelengths have the same speed.", he: "כן, הפשוט ביותר, אף שבגל שמציית לו אין נפיצה. לכל אורכי הגל יש אותה מהירות." },
    },
    {
      question: { en: "What is the dispersion relation of a free electron?", he: "מהו יחס הנפיצה של אלקטרון חופשי?" },
      answer: { en: "For a slow electron $\\omega = \\hbar k^2/2m$, a parabola. Its tangent is twice as steep as the line from the origin, so a packet moves twice as fast as its crests.", he: "לאלקטרון איטי $\\omega = \\hbar k^2/2m$, פרבולה. המשיק שלה תלול פי שניים מהקו שמהראשית, ולכן חבילה נעה מהר פי שניים מהפסגות שלה." },
    },
  ],
  related: ["phase-velocity", "group-velocity", "dispersion", "wavenumber", "phonon", "matter-wave", "wave-packet-spreading"],
  links: [
    {
      url: "https://farside.ph.utexas.edu/teaching/315/Waves/node84.html",
      label: { en: "Gravity waves on water (R. Fitzpatrick)", he: "גלי כובד במים (ר׳ פיצפטריק)" },
      publisher: "University of Texas at Austin",
    },
    {
      url: "https://farside.ph.utexas.edu/teaching/315/Waves/node75.html",
      label: { en: "Electromagnetic waves in plasmas (R. Fitzpatrick)", he: "גלים אלקטרומגנטיים בפלזמה (ר׳ פיצפטריק)" },
      publisher: "University of Texas at Austin",
    },
    {
      url: "https://ftp6.gwdg.de/pub/EMIS/classics/Hamilton/VibLight.tex",
      label: { en: "Hamilton, Researches respecting vibration (1839)", he: "המילטון, מחקרים על תנודה (1839)" },
      publisher: "EMIS Electronic Library",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/brockhouse-lecture.pdf",
      label: { en: "Brockhouse, Nobel lecture: slow neutron spectroscopy (1994)", he: "ברוקהאוס, הרצאת הנובל: ספקטרוסקופיה בנייטרונים איטיים (1994)" },
      publisher: "NobelPrize.org",
    },
    {
      url: "https://www.nature.com/articles/nature04233",
      label: { en: "Two-dimensional gas of massless Dirac fermions in graphene (2005)", he: "גז דו־ממדי של פרמיוני דיראק חסרי מסה בגרפן (2005)" },
      publisher: "Nature",
    },
    {
      url: "https://condensedconcepts.blogspot.com/2019/05/fun-facts-about-phonons.html",
      label: { en: "Notes on the history of phonons (R. McKenzie)", he: "רשימות על ההיסטוריה של הפונונים (ר׳ מקנזי)" },
      publisher: "Condensed Concepts",
    },
  ],
};
