import type { TermArticle } from "./types";

export const electronVolt: TermArticle = {
  seo: {
    title: {
      en: "Electron Volt (eV): Definition and Conversion to Joules",
      he: "אלקטרון־וולט (eV): הגדרה והמרה לג׳אול",
    },
    description: {
      en: "What an electron volt is, why 1 eV = 1.602176634 × 10⁻¹⁹ J exactly, how to convert eV to joules, wavelength and temperature, and typical energies in eV.",
      he: "מהו אלקטרון־וולט, מדוע ⁦1 eV = 1.602176634 × 10⁻¹⁹ J⁩ בדיוק, איך ממירים ⁦eV⁩ לג׳אול, לאורך גל ולטמפרטורה, ואנרגיות אופייניות ב־⁦eV⁩.",
    },
  },
  definition: [
    {
      en: "The electron volt (eV) is the energy an electron gains when it is accelerated through a potential difference of one [[term:volt|volt]]. It is a unit of energy, and 1 eV = 1.602176634 × 10⁻¹⁹ [[term:joule|joules]] exactly.",
      he: "האלקטרון־וולט ⁦(eV)⁩ הוא האנרגיה שאלקטרון צובר כשהוא מואץ דרך הפרש פוטנציאלים של [[term:volt|וולט]] אחד. זו יחידת אנרגיה, ו־⁦1 eV = 1.602176634 × 10⁻¹⁹⁩ [[term:joule|ג׳אול]] בדיוק.",
    },
    {
      en: "The number is the elementary charge $e$ in coulombs, because a charge $q$ crossing a voltage $V$ gains the energy $qV$. Since the SI was redefined in 2019, $e$ is fixed by definition, so the electron volt is an exact number of joules. It is not an SI unit, but it is accepted for use with the SI, together with its multiples meV, keV, MeV, GeV and TeV.",
      he: "המספר הוא המטען היסודי $e$ בקולון, כי מטען $q$ שחוצה מתח $V$ צובר את האנרגיה $qV$. מאז שמערכת היחידות הבינלאומית הוגדרה מחדש ב־2019, $e$ קבוע בהגדרה, ולכן האלקטרון־וולט הוא מספר מדויק של ג׳אולים. זו אינה יחידת SI, אבל היא מקובלת לשימוש לצד ה־SI, יחד עם הכפולות שלה ⁦meV, keV, MeV, GeV⁩ ו־⁦TeV⁩.",
    },
    {
      scene: "FranckHertzTubeScene",
      caption: {
        en: "Electrons gain one electron volt for every volt they cross. The graph under the tube shows an electron's energy along its path: it climbs to 4.89 eV, gives that energy to a mercury atom, and climbs again. Set the accelerating voltage to 10 V and the energy reaches 4.89 eV twice before the grid.",
        he: "אלקטרונים צוברים אלקטרון־וולט אחד על כל וולט שהם חוצים. הגרף מתחת לשפופרת מראה את האנרגיה של אלקטרון לאורך מסלולו: היא מטפסת ל־⁦4.89 eV⁩, מוסרת את האנרגיה הזאת לאטום כספית, ומטפסת שוב. כוונו את מתח ההאצה ל־⁦10 V⁩ והאנרגיה מגיעה ל־⁦4.89 eV⁩ פעמיים לפני הסבכה.",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why physicists use it", he: "מדוע פיזיקאים משתמשים בה" },
      blocks: [
        {
          en: "The joule is the right size for lifting apples and boiling water. One atom is another matter: the energy to excite or ionise it is around $10^{-18}$ J, an awkward number. In electron volts the same energies are between 1 and 25. A violet [[term:photon|photon]] carries 3.06 eV, a hydrogen atom is ionised by 13.6 eV, and a chemical bond holds a few eV.",
          he: "הג׳אול בגודל הנכון להרמת תפוחים ולהרתחת מים. אטום אחד הוא עניין אחר: האנרגיה לעורר או ליינן אותו היא בסביבות $10^{-18}$ J, מספר מסורבל. באלקטרון־וולט אותן אנרגיות הן בין 1 ל־25. [[term:photon|פוטון]] סגול נושא ⁦3.06 eV⁩, אטום מימן מיונן ב־⁦13.6 eV⁩, וקשר כימי מחזיק כמה ⁦eV⁩.",
        },
        {
          en: "The unit also matches the way such energies are measured. An experimenter sets a voltage and watches what electrons do. The energy of the electrons is then that voltage times $e$, so a reading of 4.9 V is an energy of 4.9 eV with no arithmetic at all. Early papers simply quoted energies as voltages: [[person:james-franck|James Franck]] and [[person:gustav-hertz|Gustav Hertz]] wrote of electrons losing energy at 4.9 volts.",
          he: "היחידה גם מתאימה לדרך שבה מודדים אנרגיות כאלה. הנסיין קובע מתח ומסתכל מה אלקטרונים עושים. האנרגיה של האלקטרונים היא אז המתח כפול $e$, כך שקריאה של ⁦4.9 V⁩ היא אנרגיה של ⁦4.9 eV⁩ בלי שום חשבון. מאמרים מוקדמים פשוט ציטטו אנרגיות כמתחים: [[person:james-franck|ג׳יימס פרנק]] ו[[person:gustav-hertz|גוסטב הרץ]] כתבו על אלקטרונים שמאבדים אנרגיה ב־4.9 וולט.",
        },
        {
          scene: "FranckHertzCurveScene",
          caption: {
            en: "A mercury Franck–Hertz curve: the current dips about every 4.9 V. Each dip marks electrons with just enough energy, 4.9 eV, to excite a mercury atom. The volt reading on the axis is the electrons' energy in electron volts. The first dip sits higher than 4.9 V because of the contact potential, which the slider sets.",
            he: "עקומת פרנק–הרץ בכספית: הזרם צונח בערך כל ⁦4.9 V⁩. כל צניחה מסמנת אלקטרונים עם בדיוק מספיק אנרגיה, ⁦4.9 eV⁩, לעורר אטום כספית. קריאת הוולט בציר היא האנרגיה של האלקטרונים באלקטרון־וולט. הצניחה הראשונה נמצאת מעל ⁦4.9 V⁩ בגלל פוטנציאל המגע, שהמחוון קובע.",
          },
        },
        {
          en: "The [[/quantum/the-franck-hertz-experiment|Franck–Hertz topic]] tells that experiment, and the [[/quantum/the-photoelectric-effect|photoelectric effect topic]] the other one where volts become electron volts: the [[term:stopping-voltage|stopping voltage]] of photoelectrons.",
          he: "[[/quantum/the-franck-hertz-experiment|פרק פרנק–הרץ]] מספר את הניסוי הזה, ו[[/quantum/the-photoelectric-effect|פרק האפקט הפוטואלקטרי]] את האחר שבו וולטים הופכים לאלקטרון־וולט: [[term:stopping-voltage|מתח העצירה]] של פוטואלקטרונים.",
        },
      ],
    },
    {
      title: { en: "Converting electron volts", he: "המרת אלקטרון־וולט" },
      blocks: [
        {
          en: "**To joules**: multiply by $1.602176634 \\times 10^{-19}$. **To wavelength**: a photon of energy $E$ in eV has the wavelength $\\lambda = 1239.84/E$ in nanometres, because $hc = 1239.84$ eV·nm. A 2 eV photon is at 620 nm, a 1 eV photon at 1240 nm in the infrared. **To frequency**: 1 eV corresponds to $2.418 \\times 10^{14}$ Hz.",
          he: "**לג׳אול**: מכפילים ב־$1.602176634 \\times 10^{-19}$. **לאורך גל**: לפוטון באנרגיה $E$ ב־⁦eV⁩ יש אורך הגל $\\lambda = 1239.84/E$ בננומטר, כי $hc = 1239.84$ eV·nm. פוטון של ⁦2 eV⁩ נמצא ב־⁦620 nm⁩, פוטון של ⁦1 eV⁩ ב־⁦1240 nm⁩ בתת־אדום. **לתדירות**: ⁦1 eV⁩ מתאים ל־$2.418 \\times 10^{14}$ Hz.",
        },
        {
          en: "**To temperature**: dividing by the Boltzmann constant $k_B$ gives 1 eV ≈ 11 600 K. Room temperature, 300 K, is $k_BT \\approx 0.0259$ eV, about 1/40 of an electron volt. That is why most molecules in air are not excited or ionised by collisions: the typical thermal energy is a hundred times too small.",
          he: "**לטמפרטורה**: חלוקה בקבוע בולצמן $k_B$ נותנת ⁦1 eV ≈ 11 600 K⁩. טמפרטורת החדר, ⁦300 K⁩, היא $k_BT \\approx 0.0259$ eV, כ־1/40 של אלקטרון־וולט. לכן רוב המולקולות באוויר אינן מעוררות או מיוננות בהתנגשויות: האנרגיה התרמית האופיינית קטנה פי מאה מדי.",
        },
        {
          en: "**To mass**: through $E = mc^2$ masses are quoted as [[term:rest-energy|rest energies]]. The electron's is 0.51099895 MeV, the proton's 938.272 MeV. Particle physicists write masses in MeV/c² or GeV/c², and often drop the $c^2$.",
          he: "**למסה**: דרך $E = mc^2$ מצטטים מסות כ[[term:rest-energy|אנרגיות מנוחה]]. של האלקטרון ⁦0.51099895 MeV⁩, של הפרוטון ⁦938.272 MeV⁩. פיזיקאי חלקיקים כותבים מסות ב־⁦MeV/c²⁩ או ⁦GeV/c²⁩, ולעתים קרובות משמיטים את $c^2$.",
        },
      ],
    },
    {
      title: { en: "An energy ladder", he: "סולם אנרגיה" },
      blocks: [
        {
          en: "Atoms show their structure on this scale. Each atom has a ladder of allowed [[term:energy-level|energy levels]] a few electron volts apart, and it absorbs or emits only the differences. The figure puts mercury and hydrogen on the same scale.",
          he: "אטומים מראים את המבנה שלהם בסקלה הזאת. לכל אטום יש סולם של [[term:energy-level|רמות אנרגיה]] מותרות במרחק של כמה אלקטרון־וולט זו מזו, והוא בולע או פולט רק את ההפרשים. האיור שם כספית ומימן על אותה סקלה.",
        },
        {
          scene: "MercuryLevelsScene",
          caption: {
            en: "Energy levels of mercury on an electron-volt scale, with hydrogen beside them. The arrow is the kinetic energy of an incoming electron; it can excite any level below its tip. Below 4.67 eV every collision is elastic. The 4.886 eV level emits the ultraviolet line at 253.65 nm, which is 1239.84 divided by 4.886.",
            he: "רמות האנרגיה של כספית על סקלת אלקטרון־וולט, ומימן לצדן. החץ הוא האנרגיה הקינטית של אלקטרון נכנס; הוא יכול לעורר כל רמה מתחת לקצה שלו. מתחת ל־⁦4.67 eV⁩ כל התנגשות אלסטית. הרמה של ⁦4.886 eV⁩ פולטת את הקו העל־סגול ב־⁦253.65 nm⁩, שהוא 1239.84 חלקי 4.886.",
          },
        },
        {
          en: "Higher up the ladder the multiples take over. X-ray photons carry keV, nuclear reactions release MeV, and the protons in the Large Hadron Collider carry 6.8 TeV each. Even that is little in everyday terms: 6.8 TeV is about a microjoule, and CERN compares 1 TeV to the energy of a flying mosquito. What is extreme is that it sits on a single proton.",
          he: "גבוה יותר בסולם הכפולות משתלטות. פוטוני רנטגן נושאים ⁦keV⁩, תגובות גרעיניות משחררות ⁦MeV⁩, והפרוטונים במאיץ ההדרונים הגדול נושאים ⁦6.8 TeV⁩ כל אחד. אפילו זה מעט במונחים יומיומיים: ⁦6.8 TeV⁩ הם כמיקרו־ג׳אול, ו־CERN משווה ⁦1 TeV⁩ לאנרגיה של יתוש מעופף. מה שקיצוני הוא שהאנרגיה הזאת יושבת על פרוטון יחיד.",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "1\\ \\text{eV} = e \\times 1\\ \\text{V} = 1.602176634 \\times 10^{-19}\\ \\text{J}",
      text: {
        en: "Definition of the electron volt. Exact since 20 May 2019, when the elementary charge e was fixed in the SI.",
        he: "הגדרת האלקטרון־וולט. מדויקת מאז 20 במאי 2019, כשהמטען היסודי ⁦e⁩ נקבע ב־SI.",
      },
    },
    {
      tex: "\\Delta K = q\\,\\Delta V",
      text: {
        en: "Energy gained by a charge q crossing a potential difference ΔV. For one elementary charge, ΔV in volts gives ΔK in electron volts.",
        he: "האנרגיה שמטען ⁦q⁩ צובר בחציית הפרש פוטנציאלים ⁦ΔV⁩. למטען יסודי אחד, ⁦ΔV⁩ בוולט נותן את ⁦ΔK⁩ באלקטרון־וולט.",
      },
      topic: { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    },
    {
      tex: "E\\,[\\text{eV}] = \\frac{1239.84}{\\lambda\\,[\\text{nm}]}",
      text: {
        en: "Photon energy from wavelength, from E = hc/λ with hc = 1239.84 eV·nm.",
        he: "אנרגיית פוטון מאורך גל, מתוך ⁦E = hc/λ⁩ עם ⁦hc = 1239.84 eV·nm⁩.",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    },
    {
      tex: "T = \\frac{E}{k_B}: \\quad 1\\ \\text{eV} \\leftrightarrow 11\\,604.5\\ \\text{K}",
      text: {
        en: "Temperature whose thermal energy scale k_BT equals a given energy. k_B is the Boltzmann constant.",
        he: "הטמפרטורה שסקלת האנרגיה התרמית שלה ⁦k_BT⁩ שווה לאנרגיה נתונה. ⁦k_B⁩ הוא קבוע בולצמן.",
      },
    },
    {
      tex: "m_e c^2 = 0.51099895\\ \\text{MeV}",
      text: {
        en: "Rest energy of the electron. Masses of particles are usually quoted this way, in MeV/c² or GeV/c².",
        he: "אנרגיית המנוחה של האלקטרון. מסות של חלקיקים מצוטטות בדרך כלל כך, ב־⁦MeV/c²⁩ או ⁦GeV/c²⁩.",
      },
    },
  ],
  table: {
    title: { en: "Energies in electron volts", he: "אנרגיות באלקטרון־וולט" },
    intro: {
      en: "From a thousandth of an electron volt to tens of trillions. Constants are CODATA 2018; photon energies are computed from E = hc/λ.",
      he: "מאלפית אלקטרון־וולט ועד עשרות טריליונים. הקבועים לפי CODATA 2018; אנרגיות הפוטונים מחושבות מ־⁦E = hc/λ⁩.",
    },
    header: [
      { en: "What", he: "מה" },
      { en: "Energy", he: "אנרגיה" },
      { en: "In joules", he: "בג׳אול" },
    ],
    rows: [
      [{ en: "Thermal energy k_BT at room temperature (300 K)", he: "אנרגיה תרמית ⁦k_BT⁩ בטמפרטורת החדר ⁦(300 K)⁩" }, "0.0259 eV", "4.14 × 10⁻²¹"],
      [{ en: "Photon of red light, 650 nm", he: "פוטון של אור אדום, ⁦650 nm⁩" }, "1.91 eV", "3.06 × 10⁻¹⁹"],
      [{ en: "Work function of caesium (CRC)", he: "פונקציית העבודה של צזיום (CRC)" }, "2.14 eV", "3.43 × 10⁻¹⁹"],
      [{ en: "Photon of violet light, 405 nm", he: "פוטון של אור סגול, ⁦405 nm⁩" }, "3.06 eV", "4.90 × 10⁻¹⁹"],
      [{ en: "First excitation of mercury (Franck–Hertz)", he: "העירור הראשון של כספית (פרנק–הרץ)" }, "4.89 eV", "7.83 × 10⁻¹⁹"],
      [{ en: "Ionisation of a hydrogen atom", he: "יינון של אטום מימן" }, "13.6 eV", "2.18 × 10⁻¹⁸"],
      [{ en: "Molybdenum Kα X-ray photon", he: "פוטון רנטגן ⁦Kα⁩ של מוליבדן" }, "17.4 keV", "2.79 × 10⁻¹⁵"],
      [{ en: "Rest energy of the electron", he: "אנרגיית המנוחה של האלקטרון" }, "0.511 MeV", "8.19 × 10⁻¹⁴"],
      [{ en: "Rest energy of the proton", he: "אנרגיית המנוחה של הפרוטון" }, "938 MeV", "1.50 × 10⁻¹⁰"],
      [{ en: "One proton beam in the Large Hadron Collider (from 2022)", he: "אלומת פרוטונים אחת במאיץ ההדרונים הגדול (מ־2022)" }, "6.8 TeV", "1.09 × 10⁻⁶"],
    ],
  },
  timeline: [
    {
      year: "1902",
      title: { en: "Energies read as voltages", he: "אנרגיות שנקראות כמתחים" },
      text: {
        en: "[[person:philipp-lenard|Philipp Lenard]] measures the energy of photoelectrons by the voltage that stops them, and reports it in volts.",
        he: "[[person:philipp-lenard|פיליפ לנארד]] מודד את האנרגיה של פוטואלקטרונים לפי המתח שעוצר אותם, ומדווח עליה בוולט.",
      },
    },
    {
      year: "1914",
      title: { en: "4.9 volts", he: "4.9 וולט" },
      text: {
        en: "[[person:james-franck|Franck]] and [[person:gustav-hertz|Hertz]] find that electrons in mercury vapour lose energy in lumps they quote as 4.9 volts: in today's words, 4.9 electron volts.",
        he: "[[person:james-franck|פרנק]] ו[[person:gustav-hertz|הרץ]] מוצאים שאלקטרונים באדי כספית מאבדים אנרגיה במנות שהם מצטטים כ־4.9 וולט: במילים של היום, ⁦4.9⁩ אלקטרון־וולט.",
      },
    },
    {
      year: "1954",
      title: { en: "Billions of electron volts", he: "מיליארדי אלקטרון־וולט" },
      text: {
        en: "The Bevatron at Berkeley, named after BeV, an old symbol for a billion electron volts, starts up, built to give protons 6.2 GeV, enough to make antiprotons. They are found there in 1955.",
        he: "הבווטרון בברקלי, שנקרא על שם ⁦BeV⁩, סמל ישן למיליארד אלקטרון־וולט, מתחיל לפעול. הוא נבנה כדי לתת לפרוטונים ⁦6.2 GeV⁩, מספיק לייצר אנטי־פרוטונים. הם התגלו שם ב־1955.",
      },
    },
    {
      year: "2019",
      title: { en: "An exact number of joules", he: "מספר מדויק של ג׳אולים" },
      text: {
        en: "On 20 May the revised SI fixes the elementary charge at exactly 1.602176634 × 10⁻¹⁹ C, and with it the electron volt in joules.",
        he: "ב־20 במאי ה־SI המתוקן קובע את המטען היסודי בדיוק על ⁦1.602176634 × 10⁻¹⁹ C⁩, ואיתו את האלקטרון־וולט בג׳אולים.",
      },
    },
    {
      year: "2022",
      title: { en: "13.6 TeV collisions", he: "התנגשויות של ⁦13.6 TeV⁩" },
      text: {
        en: "On 5 July the Large Hadron Collider starts its third run with two proton beams of 6.8 TeV each, colliding at 13.6 TeV.",
        he: "ב־5 ביולי מתחיל מאיץ ההדרונים הגדול את ההרצה השלישית שלו עם שתי אלומות פרוטונים של ⁦6.8 TeV⁩ כל אחת, שמתנגשות ב־⁦13.6 TeV⁩.",
      },
    },
  ],
  questions: [
    {
      question: { en: "How many joules are in an electron volt?", he: "כמה ג׳אולים יש באלקטרון־וולט?" },
      answer: {
        en: "Exactly 1.602176634 × 10⁻¹⁹ J. To go from eV to J multiply by this number; from J to eV divide by it. One joule is about 6.24 × 10¹⁸ eV.",
        he: "בדיוק ⁦1.602176634 × 10⁻¹⁹ J⁩. כדי לעבור מ־⁦eV⁩ ל־⁦J⁩ מכפילים במספר הזה; מ־⁦J⁩ ל־⁦eV⁩ מחלקים בו. ג׳אול אחד הוא כ־⁦6.24 × 10¹⁸ eV⁩.",
      },
    },
    {
      question: { en: "Is the electron volt an SI unit?", he: "האם האלקטרון־וולט הוא יחידת SI?" },
      answer: {
        en: "No. The SI unit of energy is the joule. The electron volt is a non-SI unit accepted for use with the SI, and since 2019 its value in joules is exact.",
        he: "לא. יחידת ה־SI לאנרגיה היא הג׳אול. האלקטרון־וולט הוא יחידה שאינה SI ומקובלת לשימוש לצד ה־SI, ומאז 2019 הערך שלה בג׳אולים מדויק.",
      },
    },
    {
      question: { en: "Is an electron volt a unit of voltage?", he: "האם אלקטרון־וולט הוא יחידת מתח?" },
      answer: {
        en: "No, it is a unit of energy. A volt is energy per charge; an electron volt is the energy one elementary charge gains across one volt. The name records how it is defined, not what it measures.",
        he: "לא, זו יחידת אנרגיה. וולט הוא אנרגיה למטען; אלקטרון־וולט הוא האנרגיה שמטען יסודי אחד צובר על פני וולט אחד. השם מתעד איך היא מוגדרת, לא מה היא מודדת.",
      },
    },
    {
      question: { en: "How do you convert electron volts to wavelength?", he: "איך ממירים אלקטרון־וולט לאורך גל?" },
      answer: {
        en: "For a photon, divide 1239.84 by the energy in eV to get the wavelength in nanometres. 3.1 eV gives 400 nm; 1.24 keV gives 1 nm.",
        he: "לפוטון, מחלקים 1239.84 באנרגיה ב־⁦eV⁩ ומקבלים את אורך הגל בננומטר. ⁦3.1 eV⁩ נותנים ⁦400 nm⁩; ⁦1.24 keV⁩ נותנים ⁦1 nm⁩.",
      },
    },
    {
      question: { en: "Why is particle mass measured in electron volts?", he: "מדוע מודדים מסת חלקיקים באלקטרון־וולט?" },
      answer: {
        en: "Because mass and energy are linked by E = mc². Quoting the rest energy, 0.511 MeV for the electron, avoids tiny numbers in kilograms and fits directly into the energy budgets of collisions.",
        he: "כי מסה ואנרגיה קשורות ב־⁦E = mc²⁩. ציטוט אנרגיית המנוחה, ⁦0.511 MeV⁩ לאלקטרון, חוסך מספרים זעירים בקילוגרמים ומשתלב ישירות במאזני האנרגיה של התנגשויות.",
      },
    },
  ],
  related: [
    "joule",
    "volt",
    "electric-potential-term",
    "photon",
    "rest-energy",
    "photoelectric-effect",
    "ionization-energy",
    "energy-level",
  ],
  links: [
    {
      url: "https://www.bipm.org/en/publications/si-brochure",
      label: { en: "The SI Brochure, with the units accepted for use with the SI", he: "חוברת ה־SI, עם היחידות המקובלות לשימוש לצד ה־SI" },
      publisher: "BIPM",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?evj",
      label: { en: "Electron volt–joule relationship", he: "היחס בין אלקטרון־וולט לג׳אול" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?mec2mev",
      label: { en: "Electron mass energy equivalent in MeV", he: "שקילות אנרגיית מסת האלקטרון ב־⁦MeV⁩" },
      publisher: "NIST",
    },
    {
      url: "https://home.cern/lhc-run-3-physics-record-energy-starts-tomorrow/",
      label: { en: "LHC Run 3: physics at a record 13.6 TeV", he: "ההרצה השלישית של LHC: פיזיקה בשיא של ⁦13.6 TeV⁩" },
      publisher: "CERN",
    },
    {
      url: "https://timeline.web.cern.ch/node/421",
      label: { en: "The Bevatron starts up at Berkeley", he: "הבווטרון מתחיל לפעול בברקלי" },
      publisher: "CERN",
    },
  ],
};
