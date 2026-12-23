import type { TermArticle } from "./types";

export const deBroglieWavelength: TermArticle = {
  seo: {
    title: { en: "De Broglie Wavelength: Formula λ = h/p, Values, Examples", he: "אורך גל דה ברויי: הנוסחה ⁦λ = h/p⁩, ערכים ודוגמאות" },
    description: {
      en: "The de Broglie wavelength is h divided by momentum. How to calculate it from speed, energy or voltage, with values for electrons, neutrons and atoms.",
      he: "אורך גל דה ברויי הוא קבוע פלאנק חלקי התנע. איך מחשבים אותו ממהירות, מאנרגיה או ממתח, עם ערכים לאלקטרונים, לנייטרונים ולאטומים.",
    },
  },
  definition: [
    {
      en: "The de Broglie wavelength is the wavelength that belongs to anything with momentum: $\\lambda = h/p$, the [[term:planck-constant|Planck constant]] divided by the momentum. It is the distance between neighbouring crests of the particle's [[term:matter-wave|matter wave]], and it decides how that particle spreads and interferes.",
      he: "אורך גל דה ברויי הוא אורך הגל ששייך לכל דבר שיש לו תנע: $\\lambda = h/p$, כלומר [[term:planck-constant|קבוע פלאנק]] חלקי התנע. זהו המרחק בין פסגות סמוכות של [[term:matter-wave|גל החומר]] של החלקיק, והוא קובע איך החלקיק מתפשט ומתאבך.",
    },
    {
      en: "An electron accelerated through 100 volts has a wavelength of 0.123 nm, about the width of an atom. A thrown baseball has one of about $10^{-34}$ m, far too small ever to notice. The rule is the same for both. [[person:louis-de-broglie|Louis de Broglie]] proposed it in 1923, and since then it has been tested on electrons, neutrons, atoms and molecules of thousands of atoms.",
      he: "לאלקטרון שהואץ במתח של 100 וולט יש אורך גל של ⁦0.123 nm⁩, בערך רוחב של אטום. לכדור בייסבול שנזרק יש אורך גל של כ־$10^{-34}$ m, קטן מכדי שמישהו יבחין בו אי פעם. הכלל זהה לשניהם. [[person:louis-de-broglie|לואי דה ברויי]] הציע אותו ב־1923, ומאז הוא נבדק על אלקטרונים, על נייטרונים, על אטומים ועל מולקולות של אלפי אטומים.",
    },
    {
      scene: "MatterWavelengthScene",
      caption: {
        en: "The wavelength h/p of six moving things, on a ruler of real sizes. Choose a particle or a thrown ball and set its speed. The wave is drawn in a window whose true width is written under it, and its length is marked on the ruler between a nucleus and a hair.",
        he: "אורך הגל ⁦h/p⁩ של שישה גופים נעים, על סרגל של גדלים אמיתיים. בחרו חלקיק או כדור שנזרק וקבעו את מהירותו. הגל מצויר בחלון שרוחבו האמיתי כתוב מתחתיו, ואורכו מסומן על הסרגל בין גרעין לשערה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "How to calculate it", he: "איך מחשבים אותו" },
      blocks: [
        {
          en: "**From mass and speed.** For anything much slower than light the momentum is $p = mv$, so $\\lambda = h/(mv)$. Take a neutron at 2200 m/s: $6.626 \\times 10^{-34} / (1.675 \\times 10^{-27} \\times 2200) = 1.80 \\times 10^{-10}$ m, or 0.180 nm.",
          he: "**ממסה וממהירות.** לכל דבר שאיטי בהרבה מהאור התנע הוא $p = mv$, ולכן $\\lambda = h/(mv)$. קחו נייטרון במהירות ⁦2200 m/s⁩: $6.626 \\times 10^{-34} / (1.675 \\times 10^{-27} \\times 2200) = 1.80 \\times 10^{-10}$ m, כלומר ⁦0.180 nm⁩.",
        },
        {
          en: "**From kinetic energy.** In the laboratory you usually know the energy. A slow particle with [[term:kinetic-energy|kinetic energy]] $K$ has $p = \\sqrt{2mK}$, so $\\lambda = h/\\sqrt{2mK}$. Four times the energy halves the wavelength. At equal energy the heavier particle has the shorter wave: a proton of 100 eV has 2.86 pm, an electron of 100 eV has 123 pm.",
          he: "**מאנרגיה קינטית.** במעבדה יודעים בדרך כלל את האנרגיה. לחלקיק איטי עם [[term:kinetic-energy|אנרגיה קינטית]] $K$ יש תנע $p = \\sqrt{2mK}$, ולכן $\\lambda = h/\\sqrt{2mK}$. אנרגיה גדולה פי ארבעה מקצרת את אורך הגל לחצי. באנרגיה שווה, לחלקיק הכבד יותר יש גל קצר יותר: לפרוטון של ⁦100 eV⁩ יש ⁦2.86 pm⁩, ולאלקטרון של ⁦100 eV⁩ יש ⁦123 pm⁩.",
        },
        {
          en: "**From voltage, for electrons.** An electron accelerated from rest through $V$ volts has $K = eV$. Putting in the constants leaves a rule worth remembering: $\\lambda \\approx 1.226\\ \\text{nm}/\\sqrt{V}$, with $V$ in volts. At 54 volts it gives 0.167 nm.",
          he: "**ממתח, לאלקטרונים.** לאלקטרון שהואץ ממנוחה במתח של $V$ וולט יש $K = eV$. כשמציבים את הקבועים נשאר כלל שכדאי לזכור: $\\lambda \\approx 1.226\\ \\text{nm}/\\sqrt{V}$, כאשר $V$ בוולטים. ב־54 וולט הוא נותן ⁦0.167 nm⁩.",
        },
        {
          en: "**For fast particles** use the relativistic momentum. The slow formula makes an electron's wavelength 0.5 percent too long at 10 kV, 5 percent at 100 kV and 9 percent at 200 kV, so electron microscopes always need the full one. Far above the rest energy the answer approaches $hc/K$, the same as for a [[term:photon|photon]] of that energy.",
          he: "**לחלקיקים מהירים** השתמשו בתנע היחסותי. הנוסחה לחלקיקים איטיים נותנת לאלקטרון אורך גל ארוך מדי: ב־0.5 אחוז ב־⁦10 kV⁩, ב־5 אחוזים ב־⁦100 kV⁩ וב־9 אחוזים ב־⁦200 kV⁩. לכן במיקרוסקופי אלקטרונים תמיד צריך את הנוסחה המלאה. הרבה מעל אנרגיית המנוחה התוצאה מתקרבת ל־$hc/K$, בדיוק כמו ל[[term:photon|פוטון]] באותה אנרגיה.",
        },
        {
          scene: "WavelengthEnergyScene",
          caption: {
            en: "Wavelength against kinetic energy for matter and light. Both axes are logarithmic. Slide the energy and read off the wavelengths of light, an electron, a neutron and a C₆₀ molecule. The dashed line is the slow formula for the electron; the shaded band is the distance between atoms in solids.",
            he: "אורך הגל כתלות באנרגיה הקינטית, לחומר ולאור. שני הצירים לוגריתמיים. הזיזו את האנרגיה וקראו את אורכי הגל של אור, של אלקטרון, של נייטרון ושל מולקולת ⁦C₆₀⁩. הקו המקווקו הוא הנוסחה לאלקטרון איטי; הרצועה המוצללת היא המרחק בין אטומים במוצקים.",
          },
        },
      ],
    },
    {
      title: { en: "When the wavelength matters", he: "מתי אורך הגל חשוב" },
      blocks: [
        {
          en: "A wave gives itself away when it meets a gap or a grating not much larger than its wavelength. The angle through which it spreads is roughly the wavelength divided by the width of the gap. Electrons of about 100 eV meet such a grating in every [[term:crystal-lattice|crystal]], where atoms stand a few tenths of a nanometre apart. That is how their wave was found, in the [[term:davisson-germer-experiment|Davisson–Germer experiment]].",
          he: "גל מסגיר את עצמו כשהוא פוגש פתח או סריג שאינם גדולים בהרבה מאורך הגל שלו. הזווית שבה הוא מתפשט היא בערך אורך הגל חלקי רוחב הפתח. אלקטרונים של כ־⁦100 eV⁩ פוגשים סריג כזה בכל [[term:crystal-lattice|גביש]], שבו האטומים עומדים במרחק של כמה עשיריות הננומטר זה מזה. כך נמצא הגל שלהם, ב[[term:davisson-germer-experiment|ניסוי דייוויסון–גרמר]].",
        },
        {
          en: "With good apparatus the gap may be much wider than the wave. In Vienna in 2019 molecules with a wavelength of only 53 femtometres still made interference fringes. Their wave was a hundred thousand times shorter than the molecules were wide.",
          he: "עם מכשור טוב הפתח יכול להיות רחב בהרבה מהגל. בווינה ב־2019 מולקולות עם אורך גל של 53 פמטומטר בלבד עדיין יצרו פסי התאבכות. הגל שלהן היה קצר פי מאה אלף מרוחב המולקולות עצמן.",
        },
        {
          en: "Now take a person of 70 kg walking through a door at 1.4 m/s. The wavelength is $6.8 \\times 10^{-36}$ m. Divide by the width of the door and the spread is about $10^{-35}$ of a radian. After walking for the age of the universe the person would still be off course by far less than the width of an atomic nucleus. The wavelength is not zero. It just has no consequences.",
          he: "קחו עכשיו אדם במסה של ⁦70 kg⁩ שעובר בדלת במהירות ⁦1.4 m/s⁩. אורך הגל הוא $6.8 \\times 10^{-36}$ m. חלקו ברוחב הדלת, וההתפשטות היא כ־$10^{-35}$ של רדיאן. גם אחרי הליכה שנמשכת כגיל היקום, האדם יסטה מדרכו בהרבה פחות מרוחב של גרעין אטום. אורך הגל אינו אפס. פשוט אין לו השלכות.",
        },
      ],
    },
    {
      title: { en: "What it depends on, and what it does not", he: "במה הוא תלוי, ובמה לא" },
      blocks: [
        {
          en: "**It is not the size of the particle.** An electron has no measured size at all, and a C₆₀ molecule in the 1999 Vienna beam was some hundreds of times wider than its wave. The wavelength belongs to the motion, not to the body.",
          he: "**הוא אינו הגודל של החלקיק.** לאלקטרון אין שום גודל שנמדד, ומולקולת ⁦C₆₀⁩ באלומה של וינה מ־1999 הייתה רחבה פי כמה מאות מהגל שלה. אורך הגל שייך לתנועה, לא לגוף.",
        },
        {
          en: "**It depends on who is looking.** Momentum is measured relative to an observer, so the wavelength is too. Run beside an electron at its own speed and its momentum, for you, is zero: the wave has no crests, and the formula gives an infinite wavelength. All observers still agree about where the bright and dark places of an interference pattern fall on the screen, because the gratings and the screen move for them as well.",
          he: "**הוא תלוי במי שמסתכל.** תנע נמדד ביחס לצופה, ולכן גם אורך הגל. רוצו לצד אלקטרון במהירות שלו, והתנע שלו, מבחינתכם, הוא אפס: לגל אין פסגות, והנוסחה נותנת אורך גל אינסופי. ובכל זאת כל הצופים מסכימים היכן על המסך נופלים המקומות הבהירים והכהים של תבנית ההתאבכות, כי גם הסריגים והמסך נעים מבחינתם.",
        },
        {
          en: "**A composite body has one wavelength for its total momentum.** The nucleus and the electrons of an atom do not each make fringes of their own. The atom moves as one thing, with $\\lambda = h/(Mv)$, where $M$ is the whole mass.",
          he: "**לגוף מורכב יש אורך גל אחד, לפי התנע הכולל שלו.** הגרעין והאלקטרונים של אטום אינם יוצרים פסים כל אחד לעצמו. האטום נע כדבר אחד, עם $\\lambda = h/(Mv)$, כאשר $M$ היא המסה כולה.",
        },
        {
          en: "**It is not the Compton wavelength.** That one, $h/(mc)$, contains no speed and is fixed for each kind of particle: 2.43 pm for the electron. The two are equal when $p = mc$, which happens at 71 percent of the speed of light. See [[term:compton-wavelength|Compton wavelength]].",
          he: "**הוא אינו אורך גל קומפטון.** באורך גל קומפטון, $h/(mc)$, אין מהירות, והוא קבוע לכל סוג של חלקיק: ⁦2.43 pm⁩ לאלקטרון. השניים שווים כאשר $p = mc$, וזה קורה ב־71 אחוז ממהירות האור. ראו [[term:compton-wavelength|אורך גל קומפטון]].",
        },
      ],
    },
    {
      title: { en: "In a gas: the thermal wavelength", he: "בגז: אורך הגל התרמי" },
      blocks: [
        {
          en: "The atoms of a gas have many speeds, so one uses a typical value, the thermal wavelength $h/\\sqrt{2\\pi m k_B T}$. The colder the gas, the longer it is. In air at room temperature it is far smaller than the distance between molecules, and the gas behaves like a crowd of small balls.",
          he: "לאטומים של גז יש מהירויות רבות, ולכן משתמשים בערך אופייני, אורך הגל התרמי $h/\\sqrt{2\\pi m k_B T}$. ככל שהגז קר יותר, הוא ארוך יותר. באוויר בטמפרטורת החדר הוא קטן בהרבה מהמרחק בין המולקולות, והגז מתנהג כמו המון של כדורים קטנים.",
        },
        {
          en: "Cool a gas far enough and the waves of neighbouring atoms overlap. In 1995 Eric Cornell and Carl Wieman made a condensate of about 2000 rubidium atoms at 20 billionths of a [[term:kelvin-scale|kelvin]]. At that temperature the formula gives rubidium a wavelength of 1.3 micrometres, longer than the wavelength of visible light. The atoms then share one wave.",
          he: "קררו גז מספיק, והגלים של אטומים שכנים חופפים. ב־1995 יצרו אריק קורנל וקרל וימן עיבוי של כ־2000 אטומי רובידיום ב־20 מיליארדיות של [[term:kelvin-scale|קלווין]]. בטמפרטורה הזאת הנוסחה נותנת לרובידיום אורך גל של 1.3 מיקרומטר, ארוך מאורך הגל של אור נראה. האטומים חולקים אז גל אחד.",
        },
        {
          en: "The [[/quantum/de-broglie-matter-waves|topic page on matter waves]] derives the relation the way de Broglie did, from [[person:albert-einstein|Einstein]]'s two rules for light. In the [[/play/matter-wave-lab|Matter Wave Lab]] you can change the speed of electrons, neutrons, atoms and molecules and watch the pattern follow $h/p$.",
          he: "[[/quantum/de-broglie-matter-waves|הפרק על גלי החומר]] גוזר את הקשר בדרך של דה ברויי, משני הכללים של [[person:albert-einstein|איינשטיין]] לאור. ב[[/play/matter-wave-lab|מעבדת גלי החומר]] אפשר לשנות את המהירות של אלקטרונים, נייטרונים, אטומים ומולקולות ולראות איך התבנית הולכת אחרי $h/p$.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{h}{p}",
      text: {
        en: "The de Broglie relation: h is the Planck constant, 6.626 × 10⁻³⁴ J·s, and p is the momentum. It holds for matter and for light, at every speed.",
        he: "הקשר של דה ברויי: ⁦h⁩ הוא קבוע פלאנק, ⁦6.626 × 10⁻³⁴ J·s⁩, ו־⁦p⁩ הוא התנע. הוא נכון לחומר ולאור, בכל מהירות.",
      },
      topic: { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    },
    {
      tex: "\\lambda = \\frac{h}{\\sqrt{2mK}}",
      text: {
        en: "For a slow particle of mass m and kinetic energy K, both in SI units. Use it when K is much smaller than the rest energy mc².",
        he: "לחלקיק איטי במסה ⁦m⁩ ובאנרגיה קינטית ⁦K⁩, שניהם ביחידות SI. השתמשו בה כאשר ⁦K⁩ קטנה בהרבה מאנרגיית המנוחה ⁦mc²⁩.",
      },
    },
    {
      tex: "\\lambda = \\frac{h}{\\sqrt{2 m_e e V}} \\approx \\frac{1.226\\ \\text{nm}}{\\sqrt{V/\\text{volt}}}",
      text: {
        en: "For an electron accelerated from rest through a voltage V. It is good to half a percent up to 10 kV.",
        he: "לאלקטרון שהואץ ממנוחה במתח ⁦V⁩. הנוסחה טובה עד כדי חצי אחוז, עד ⁦10 kV⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    },
    {
      tex: "\\lambda = \\frac{hc}{\\sqrt{K^2 + 2K m c^2}}",
      text: {
        en: "Correct at any speed. With m = 0 it becomes hc/K, the wavelength of light whose photons have energy K.",
        he: "נכונה בכל מהירות. עם ⁦m = 0⁩ היא הופכת ל־⁦hc/K⁩, אורך הגל של אור שלפוטונים שלו יש אנרגיה ⁦K⁩.",
      },
    },
    {
      tex: "\\lambda_{\\text{th}} = \\frac{h}{\\sqrt{2\\pi m k_B T}}",
      text: {
        en: "The thermal wavelength of a gas at temperature T. When it reaches the distance between the atoms, the gas can no longer be treated as separate balls.",
        he: "אורך הגל התרמי של גז בטמפרטורה ⁦T⁩. כשהוא מגיע למרחק שבין האטומים, אי אפשר עוד להתייחס לגז כאל כדורים נפרדים.",
      },
    },
  ],
  table: {
    title: { en: "De Broglie wavelengths, from an electron to a person", he: "אורכי גל דה ברויי, מאלקטרון ועד אדם" },
    intro: {
      en: "Computed from λ = h/p with relativistic momentum and CODATA 2018 constants. For scale: an atom is about 100 pm across and a gold nucleus about 0.014 pm.",
      he: "חושבו מתוך ⁦λ = h/p⁩ עם תנע יחסותי וקבועי CODATA 2018. לשם השוואה: רוחבו של אטום כ־⁦100 pm⁩, ורוחבו של גרעין זהב כ־⁦0.014 pm⁩.",
    },
    header: [
      { en: "What is moving", he: "מה נע" },
      { en: "Energy or speed", he: "אנרגיה או מהירות" },
      { en: "Wavelength", he: "אורך גל" },
    ],
    rows: [
      [{ en: "Electron", he: "אלקטרון" }, "1 eV", "1.23 nm"],
      [{ en: "Electron", he: "אלקטרון" }, "54 eV", "167 pm"],
      [{ en: "Electron", he: "אלקטרון" }, "100 eV", "123 pm"],
      [{ en: "Electron", he: "אלקטרון" }, "10 keV", "12.2 pm"],
      [{ en: "Electron", he: "אלקטרון" }, "200 keV", "2.51 pm"],
      [{ en: "Proton", he: "פרוטון" }, "100 eV", "2.86 pm"],
      [{ en: "Neutron at room temperature", he: "נייטרון בטמפרטורת החדר" }, "0.0253 eV", "180 pm"],
      [{ en: "Helium atom", he: "אטום הליום" }, "1000 m/s", "99.7 pm"],
      [{ en: "C₆₀ molecule", he: "מולקולת ⁦C₆₀⁩" }, "220 m/s", "2.52 pm"],
      [{ en: "Baseball, 145 g", he: "כדור בייסבול, ⁦145 g⁩" }, "40 m/s", "1.1 × 10⁻³⁴ m"],
      [{ en: "Person walking, 70 kg", he: "אדם הולך, ⁦70 kg⁩" }, "1.4 m/s", "6.8 × 10⁻³⁶ m"],
    ],
  },
  timeline: [
    {
      year: "1923",
      title: { en: "Waves for matter", he: "גלים לחומר" },
      text: {
        en: "In notes to the Paris Academy of Sciences, [[person:louis-de-broglie|de Broglie]] gives every moving body a wave. The second, of 24 September, says that electrons passing a small enough opening should show diffraction.",
        he: "ברשימות לאקדמיה למדעים בפריז [[person:louis-de-broglie|דה ברויי]] נותן גל לכל גוף נע. השנייה, מ־24 בספטמבר, אומרת שאלקטרונים שעוברים בפתח קטן מספיק אמורים להראות עקיפה.",
      },
    },
    {
      year: "1924",
      title: { en: "The thesis", he: "התזה" },
      text: {
        en: "De Broglie's doctoral thesis collects the idea. The formula itself hardly stands out there; what he stresses is the wave that keeps in step with the particle.",
        he: "עבודת הדוקטורט של דה ברויי מרכזת את הרעיון. הנוסחה עצמה כמעט אינה בולטת בה; הוא מדגיש את הגל ששומר על קצב אחד עם החלקיק.",
      },
    },
    {
      year: "1925",
      title: { en: "Elsasser reads old data", he: "אלזסר קורא נתונים ישנים" },
      text: {
        en: "Walter Elsasser, a student in Göttingen, suggests in *Naturwissenschaften* that puzzling results of electron scattering may already show the waves.",
        he: "ולטר אלזסר, סטודנט בגטינגן, מציע ב־*Naturwissenschaften* שתוצאות מוזרות של פיזור אלקטרונים אולי כבר מראות את הגלים.",
      },
    },
    {
      year: "1927",
      title: { en: "Electrons obey h/p", he: "אלקטרונים מצייתים ל־⁦h/p⁩" },
      text: {
        en: "[[person:clinton-davisson|Davisson]] and [[person:lester-germer|Germer]] in New York and [[person:george-paget-thomson|G. P. Thomson]] in Aberdeen measure the wavelength of electrons with crystals. It agrees with the formula.",
        he: "[[person:clinton-davisson|דייוויסון]] ו[[person:lester-germer|גרמר]] בניו יורק ו[[person:george-paget-thomson|ג׳ פ׳ תומסון]] באברדין מודדים את אורך הגל של אלקטרונים בעזרת גבישים. הוא מתאים לנוסחה.",
      },
    },
    {
      year: "1930",
      title: { en: "Whole atoms", he: "אטומים שלמים" },
      text: {
        en: "Immanuel Estermann and Otto Stern diffract helium from a lithium fluoride crystal. With the speed measured by toothed wheels, the wavelength later agreed with h/(mv) to about 2 percent.",
        he: "עמנואל אסטרמן ואוטו שטרן מקבלים עקיפה של הליום מגביש ליתיום פלואוריד. כשהמהירות נמדדה בגלגלים משוננים, אורך הגל התאים מאוחר יותר ל־⁦h/(mv)⁩ עד כדי כ־2 אחוזים.",
      },
    },
    {
      year: "1999",
      title: { en: "C₆₀ in Vienna", he: "⁦C₆₀⁩ בווינה" },
      text: {
        en: "Markus Arndt, Anton Zeilinger and colleagues see interference of molecules made of 60 carbon atoms.",
        he: "מרקוס ארנדט, אנטון ציילינגר ועמיתיהם רואים התאבכות של מולקולות שעשויות מ־60 אטומי פחמן.",
      },
    },
    {
      year: "2019",
      title: { en: "A wave of 53 femtometres", he: "גל של 53 פמטומטר" },
      text: {
        en: "The Vienna group reports fringes from molecules of up to 2000 atoms and more than 25,000 atomic mass units, with wavelengths down to 53 fm.",
        he: "הקבוצה מווינה מדווחת על פסים ממולקולות של עד 2000 אטומים ויותר מ־25,000 יחידות מסה אטומית, עם אורכי גל עד ⁦53 fm⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the de Broglie wavelength formula?", he: "מהי הנוסחה של אורך גל דה ברויי?" },
      answer: {
        en: "λ = h/p, where h = 6.626 × 10⁻³⁴ J·s and p is the momentum. For slow bodies p = mv, so λ = h/(mv).",
        he: "⁦λ = h/p⁩, כאשר ⁦h = 6.626 × 10⁻³⁴ J·s⁩ ו־⁦p⁩ הוא התנע. לגופים איטיים ⁦p = mv⁩, ולכן ⁦λ = h/(mv)⁩.",
      },
    },
    {
      question: { en: "What is the wavelength of an electron at 100 volts?", he: "מהו אורך הגל של אלקטרון ב־100 וולט?" },
      answer: {
        en: "0.123 nm. Divide 1.226 nm by the square root of the voltage: 1.226/10.",
        he: "⁦0.123 nm⁩. חלקו ⁦1.226 nm⁩ בשורש הריבועי של המתח: ⁦1.226/10⁩.",
      },
    },
    {
      question: { en: "Do people have a de Broglie wavelength?", he: "האם לבני אדם יש אורך גל דה ברויי?" },
      answer: {
        en: "By the formula, yes: about 7 × 10⁻³⁶ m for a person walking. It is some 21 powers of ten smaller than an atomic nucleus, and no experiment could show it.",
        he: "לפי הנוסחה, כן: כ־⁦7 × 10⁻³⁶ m⁩ לאדם שהולך. הוא קטן מגרעין אטום בכ־21 סדרי גודל, ושום ניסוי לא יוכל להראות אותו.",
      },
    },
    {
      question: { en: "Why do heavier particles have shorter wavelengths?", he: "מדוע לחלקיקים כבדים יש אורכי גל קצרים יותר?" },
      answer: {
        en: "At the same speed a heavier particle has more momentum, and the wavelength is h divided by momentum. Mass matters only through the momentum: a slow heavy atom can have the same wavelength as a fast electron.",
        he: "באותה מהירות לחלקיק כבד יש יותר תנע, ואורך הגל הוא ⁦h⁩ חלקי התנע. המסה חשובה רק דרך התנע: לאטום כבד ואיטי יכול להיות אותו אורך גל כמו לאלקטרון מהיר.",
      },
    },
    {
      question: { en: "What is the de Broglie wavelength of a particle at rest?", he: "מהו אורך גל דה ברויי של חלקיק במנוחה?" },
      answer: {
        en: "The formula gives infinity, because the momentum is zero. It means a wave with the same phase everywhere, without crests. A real particle is never exactly at rest: if it is confined to a small space, its wave contains a spread of momenta.",
        he: "הנוסחה נותנת אינסוף, כי התנע הוא אפס. פירוש הדבר גל שהמופע שלו זהה בכל מקום, בלי פסגות. חלקיק אמיתי לעולם אינו במנוחה מדויקת: אם הוא כלוא במרחב קטן, הגל שלו מכיל טווח של תנעים.",
      },
    },
    {
      question: { en: "Does the formula work for light?", he: "האם הנוסחה פועלת גם לאור?" },
      answer: {
        en: "Yes. A photon has momentum p = E/c, and h/p is then the ordinary wavelength of the light. De Broglie's step was to use the same relation for matter.",
        he: "כן. לפוטון יש תנע ⁦p = E/c⁩, ואז ⁦h/p⁩ הוא אורך הגל הרגיל של האור. הצעד של דה ברויי היה להשתמש באותו קשר לחומר.",
      },
    },
  ],
  related: [
    "matter-wave",
    "wave-particle-duality",
    "electron-diffraction",
    "davisson-germer-experiment",
    "planck-constant",
    "momentum",
    "compton-wavelength",
    "dispersion-relation",
  ],
  links: [
    {
      url: "https://fondationlouisdebroglie.org/LDB-oeuvres/LDB-oeuvres-a/TAP1923_24Sept.pdf",
      label: { en: "L. de Broglie, Quanta de lumière, diffraction et interférences, 24 September 1923", he: "ל׳ דה ברויי, קוונטים של אור, עקיפה והתאבכות, 24 בספטמבר 1923 (בצרפתית)" },
      publisher: "Fondation Louis de Broglie",
    },
    {
      url: "https://fondationlouisdebroglie.org/LDB-oeuvres/De_Broglie_Kracklauer.pdf",
      label: { en: "L. de Broglie, On the Theory of Quanta, the thesis of 1924 in English", he: "ל׳ דה ברויי, על תורת הקוונטים, התזה מ־1924 בתרגום לאנגלית" },
      publisher: "Fondation Louis de Broglie",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/davisson-lecture.pdf",
      label: { en: "C. J. Davisson, The discovery of electron waves, Nobel lecture (1937)", he: "ק׳ ג׳ דייוויסון, גילוי גלי האלקטרון, הרצאת הנובל (1937)" },
      publisher: "Nobel Foundation",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/stern-lecture.pdf",
      label: { en: "O. Stern, The method of molecular rays, Nobel lecture (1946)", he: "א׳ שטרן, שיטת הקרניים המולקולריות, הרצאת הנובל (1946)" },
      publisher: "Nobel Foundation",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/2001/press-release/",
      label: { en: "The Nobel Prize in Physics 2001: atoms that share one wave", he: "פרס נובל לפיזיקה 2001: אטומים שחולקים גל אחד" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://www.nature.com/articles/44348",
      label: { en: "M. Arndt et al., Wave–particle duality of C₆₀ molecules (1999)", he: "מ׳ ארנדט ועמיתיו, דואליות גל–חלקיק של מולקולות ⁦C₆₀⁩ (1999)" },
      publisher: "Nature",
    },
    {
      url: "https://www.nature.com/articles/s41567-019-0663-9",
      label: { en: "Y. Y. Fein et al., Quantum superposition of molecules beyond 25 kDa (2019)", he: "י׳ י׳ פיין ועמיתיו, סופרפוזיציה קוונטית של מולקולות מעל ⁦25 kDa⁩ (2019)" },
      publisher: "Nature Physics",
    },
  ],
};
