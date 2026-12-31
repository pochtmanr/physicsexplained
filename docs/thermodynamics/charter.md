# § 03 Thermodynamics — scientific charter

The rules every upgraded thermodynamics topic, figure, problem, formula and dictionary article follows.
It sits on top of the site-wide standard (`docs/article-upgrade.md`, `docs/figure-full-view.md`,
`components/physics/_shared/README.md`, `docs/dictionary-articles.md`, `docs/physicist-articles.md`): those say *how*,
this one says *what is physically said*. Progress: [`status.md`](status.md).

## 1. What the branch is for

A reader who finishes it can follow a first university course in thermodynamics and statistical physics, and knows why
its laws are believed. Each law arrives with the experiment behind it, then is derived or stated plainly as a law. The
thermodynamic view (heat, work, entropy) comes first; the molecular view explains it from Module 4 on.

Anti-goals: entropy as "disorder" and nothing more; legends told as history; formulas for ideal gases used without
saying so; invented data shown as measurements.

## 2. Notation

| Quantity | Write | Notes |
|---|---|---|
| Heat into the system, work by the system | $Q$, $W$; $\Delta U = Q - W$ | Everywhere, chemistry's opposite sign mentioned once on the first-law page. |
| Small amounts | $dU$, $dS$ exact; $\delta Q$, $\delta W$ path-dependent | Live formula entries that write $dQ$ may keep it; one page uses one form. |
| Temperature | $T$ in kelvin; $T_h$, $T_c$ for reservoirs | °C only in words and on axes that say so. |
| Heat capacity | $c$ per mass, $C_V$, $C_P$ per mole, $\gamma = C_P/C_V$ | |
| Latent heat | $L_f$, $L_v$ per mass; $L$ per mole where stated | |
| Heat engine | $Q_h$, $Q_c$, $W$ positive amounts; $\eta = W/Q_h$ | |
| Refrigerator, heat pump | $\mathrm{COP}_{\text{fridge}} = Q_c/W$, $\mathrm{COP}_{\text{pump}} = Q_h/W$ | They differ by exactly 1. |
| Entropy | $S$; $S = k_B \ln \Omega$ in the text, "S = k log W" only when quoting the grave | $\Omega$ is the number of microstates; $W$ is kept for work. A page that shows both says that Boltzmann's W is our Ω. |
| Molecules, moles | $N$, $n$; $PV = nRT = Nk_BT$ | $n$ as number density only where defined. |
| Partition function | $Z$; $\beta = 1/k_BT$ | |
| Free energies | $F = U - TS$, $H = U + PV$, $G = H - TS$ | |

Vectors are bold (`\mathbf`). Formulas stay left-to-right in Hebrew.

## 3. Numbers shared by every page

The same case has the same numbers on every page. Code reads them from `lib/physics/`, never inline.

| Subject | Values |
|---|---|
| Constants | $k_B$ = 1.380649 × 10⁻²³ J/K, $N_A$ = 6.02214076 × 10²³ /mol (both exact), $R$ = 8.314462618 J/(mol·K), 8.314 in text |
| Room temperature | 300 K in worked numbers: $k_BT$ = 4.14 × 10⁻²¹ J = 0.0259 eV; $\tfrac32 k_BT$ = 6.21 × 10⁻²¹ J; $k_BT\ln 2$ = 2.87 × 10⁻²¹ J |
| Water, heat | $c$: 4186 (liquid), 2090 (ice), 2010 (steam) J/(kg·K); $L_f$ 334 kJ/kg = 6.01 kJ/mol; $L_v$ 2260 kJ/kg = 40.65 kJ/mol at 100 °C, about 2400 kJ/kg at skin temperature |
| Water, phases | triple point 273.16 K, 611.657 Pa; critical point 647.096 K, 22.064 MPa; melting line −13.5 MPa/K near 0 °C |
| CO₂ | triple point 216.58 K, 5.185 bar; critical point 304.13 K, 7.375 MPa |
| Specific heats, J/(g·K) | Al 0.897, Fe 0.449, Cu 0.385, Hg 0.140, Pb 0.130; Dulong–Petit $3R$ = 24.9 J/(mol·K) |
| Calorie | 4.186 J is the 15 °C calorie, 4.184 J the thermochemical one: say which |
| Gases | $\gamma$: 5/3 monatomic, 7/5 diatomic, air 1.4; dry lapse rate 9.8 K/km; dew point falls 1.8 K/km |
| Expansion example | 1 mol at 300 K, 10 → 25 L: reversible work 2286 J, against constant final pressure 1497 J |
| Engine example | 600 K and 300 K, η = 50 %, $Q_h$ = 1000 J, $W$ = 500 J; the same heat conducted directly makes ΔS = 1.67 J/K, and $T_c\Delta S$ = 500 J |
| Real plants | Ocean 25/5 °C: limit 6.7 %. Coal 810/300 K: limit 63 %, real about 40 %. Combined cycle about 62 %. Petrol engine about 25 % |
| Entropy examples | 1 mol doubling its volume 5.76 J/K; 1 + 1 mol of different gases mixing 11.5 J/K |
| N₂ at 300 K | most probable 422, mean 476, rms 517 m/s; H₂ rms about 1927 m/s. At 1 atm: mean free path 67 nm, 1.4 × 10⁻¹⁰ s between collisions |
| Argon, 298.15 K, 1 bar | thermal wavelength 16.0 pm, $S$ = 154.8 J/(mol·K) |
| H₂ | θ_rot 85.3 K, one θ_vib for the whole site (`gas-gamma.ts`); $C_V$ 1.71 R at 100 K, 2.46 R at 300 K |
| Brownian grain | radius 0.5 µm, water 20 °C: $D$ = 4.3 × 10⁻¹³ m²/s, 5.1 µm rms per axis in 30 s |
| Johnson noise | 10 kΩ, 10 kHz, 300 K: 1.29 µV rms |
| Two levels | Schottky peak at $k_BT$ = 0.42 ε, $C$ = 0.44 $k_B$ |
| Critical exponents β | 0.326 (3D Ising), 1/8 (2D Ising), 1/2 (mean field), about 0.37 (Heisenberg: iron, nickel). $k_BT_c/J$: 2.269 (2D), 4.512 (3D) |
| Cold | helium boils 4.22 K, lambda point 2.17 K, cosmic background 2.725 K, first condensate about 170 nK, record 9.7 pK (as in the `absolute-zero` article) |
| Ice at 0 K | 3.37 J/(mol·K) calculated, 3.4 ± 0.2 measured |
| Fridge example | 255 K and 298 K, ideal COP 5.9 |
| Black hole of one solar mass | 6.2 × 10⁻⁸ K, 2 × 10⁶⁷ years |

## 4. Physics that is easily said wrong

- **Heat is not contained in a body.** Bodies hold internal energy; heat is energy crossing a boundary because of a temperature difference.
- **Temperature is mean kinetic energy** only for classical translation. In general $1/T = \partial S/\partial U$.
- **"Two ways to change U"** holds for a closed system. Over a cycle net work *equals* net heat.
- **Free expansion**: no work, no heat, U unchanged; the temperature stays only in an ideal gas. Joule's bath was too large to show a change.
- **Clausius inequality**: $T$ is the temperature of the *reservoir* at the boundary.
- **Lost work** is $T_c\,\Delta S_{\text{total}}$, an energy. Entropy itself is not lost work.
- **Mixing** raises entropy only for different gases (Gibbs paradox).
- **The second law is statistical**: small systems fluctuate, and that is not a violation. A system's own entropy may fall.
- **Landauer** gives a lower bound; the demon's net work is at most zero, not "exactly" zero.
- **Boltzmann factor** gives a ratio of occupations, not "the fraction above E".
- **Equipartition** counts quadratic terms: a vibration or a cavity mode gets $k_BT$, not half.
- **Ice skating** is not pressure melting: a premelted layer and frictional heating do it, and the balance is still studied.
- **A continuous transition has no latent heat**, so Clausius–Clapeyron does not apply to it.
- **Third law**: does not follow from a diverging refrigerator bill; heat capacities vanish too, and the total work can be finite.
- **Heat death, proton decay, recurrence** are extrapolations: say what each assumes.
- **Condensation** is into one state of momentum (or of the trap), not a collapse in space.
- Discs in a two-dimensional box do not have the three-dimensional speed curve, nor the γ of air.

## 5. Who owns a subject

One page teaches it in full; the others give a sentence and a link.

| Subject | Owner |
|---|---|
| Heat against temperature; thermal expansion | what-is-temperature |
| Rumford, Davy and Joule's experiments | heat-and-the-caloric-theory |
| Who found energy conservation first; closed, open and isolated systems; enthalpy | internal-energy-and-the-first-law |
| Conduction, convection, radiation, Newton's cooling | how-heat-travels |
| Latent heat, supercooling | phase-changes-and-latent-heat |
| Path dependence, cycle area | work-and-pv-diagrams |
| Isotherm and adiabat formulas, free expansion | isothermal-and-adiabatic-processes |
| Carnot's theorem | heat-engines-and-carnot |
| Otto, Diesel, Rankine, combined cycle | engine-cycles |
| $dS = \delta Q_{rev}/T$, Clausius inequality, T–S diagram, entropy of mixing (formula) | entropy-and-the-clausius-inequality |
| $1/\sqrt N$ for counts; $1/T = \partial S/\partial U$ | microstates-and-macrostates |
| Gibbs paradox, $N!$ | boltzmanns-entropy-formula |
| Reversal, recurrence, past hypothesis | the-arrow-of-time |
| Heat death | thermodynamics-of-the-universe (arrow-of-time until it is live) |
| Mean free path and transport | pressure-from-molecular-collisions |
| Speed distribution; Boltzmann factor (introduced) | the-maxwell-boltzmann-distribution |
| Boltzmann factor and Sackur–Tetrode (derived) | the-partition-function |
| Stokes–Einstein | brownian-motion |
| Demon, Szilárd, Landauer; chemical potential | free-energies-and-maxwells-demon |
| Energy fluctuations, $D = \mu k_BT$, noise | fluctuations-and-dissipation |
| Bose–Einstein and Fermi–Dirac distributions | bose-and-fermi-statistics |
| Slope of coexistence lines, skating | the-clausius-clapeyron-relation |
| Critical opalescence | critical-phenomena-and-universality |
| COP | refrigerators-and-heat-pumps |
| Ultraviolet catastrophe, $T^4$ from Planck's law | quantum/black-body-radiation |
| Black-hole entropy and Hawking temperature | relativity/black-hole-thermodynamics, relativity/hawking-radiation |

## 6. Sources

Primary: Black, *Lectures on the Elements of Chemistry* (1803); Rumford, *Phil. Trans.* (1798); Carnot, *Réflexions* (1824);
Clapeyron, *J. École Polytechnique* 14 (1834); Joule, *Phil. Trans.* (1850); Clausius, *Ann. Phys.* (1850, 1865); Thomson, *Trans. R. Soc. Edin.* (1851);
Maxwell, *Phil. Mag.* (1860), *Theory of Heat* (1871); Boltzmann, *Wien. Ber.* (1872, 1877); Gibbs, *Elementary Principles* (1902);
Einstein, *Ann. Phys.* 17 (1905); Perrin, *Ann. Chim. Phys.* (1909); Nernst (1906); Bose, *Z. Phys.* 26 (1924); Onsager, *Phys. Rev.* 65 (1944).
Modern: Schroeder, *An Introduction to Thermal Physics*; Callen, *Thermodynamics*; Reif, *Statistical and Thermal Physics*; Feynman, *Lectures* Vol. I; NIST WebBook for data.
History: Cardwell, *From Watt to Clausius*; Brush, *The Kind of Motion We Call Heat*; Chang, *Inventing Temperature*.
A quotation needs a published source, given in the guide or article.

## 7. Formulas

Every formula an upgraded topic teaches is an entry in `lib/content/thermodynamics/<topic>.ts` with all optional fields of
`Equation` filled (`kind`, `symbols`, `forms`, `relatedEquations`, `terms`) and strings in `messages/<locale>/equations/<slug>.json`,
`validity` and `symbols` included. The 110 existing entries have this in English; Hebrew is missing. When a topic is finished the lead adds it to
`COMPLETE` in `tests/content/equation-details.test.ts`. An entry must make sense without its article. Those strings are plain text, without TeX.

## 8. Figures

1. Every curve and number is computed from `lib/physics/`, tested against a hand calculation or a published value.
2. Measured data are real, with the source in the guide. Simulated data are called simulated.
3. What is not to scale, slowed, two-dimensional or idealised is said in the guide.
4. Hot and cold, two gases, before and after: told apart by label or shape as well as by colour.
5. No left/right and no colour names in captions or guide text.
6. Random figures use a seeded generator (`random.ts`) and do not depend on the frame rate.

## 9. Review checklist

- [ ] Every number matches §3, `lib/physics/` and a source; limits behave (T → 0, T → ∞, equal temperatures, N = 1, no heat, no work).
- [ ] Signs of Q and W match the text in every figure. Every control does something; every "try this" step gives the stated result.
- [ ] Solvers reproduce the answers; each wrong choice has a "why" that names a real misconception.
- [ ] Every date, name, number and "first" is checked against an opened source.
- [ ] Seven sections and "What's next"; formulas are TeX; terms, scientists and formulas are linked.
- [ ] The subject belongs to this page by §5, or is one sentence and a link.
