# § 05 Quantum Mechanics — scientific charter

The rules every quantum topic, figure, problem and dictionary article follows.
It sits on top of the site-wide standard (`docs/article-upgrade.md`,
`docs/figure-full-view.md`, `components/physics/_shared/README.md`,
`docs/dictionary-articles.md`); where the two overlap, the site-wide documents
win on *how*, this charter wins on *what is physically said*.

Curriculum: [`docs/roadmap/05-quantum.md`](../roadmap/05-quantum.md).
Progress: [`status.md`](status.md).

## 1. What the branch is for

A reader who finishes the branch should be able to follow an undergraduate
quantum course (Griffiths level) and understand why the theory is believed:
every postulate arrives with the experiment that forced it. Hooks are real
moments (place, date, person) from the historical record; the physics is the
modern understanding, and where the history and the modern view differ the
text says so (e.g. Planck did not "quantise light"; Bohr's orbits are not what
hydrogen does).

Anti-goals: popular-science mysticism ("consciousness collapses the
wavefunction"), formulas without the experiment that justifies them, numbers
that cannot be traced to a source, animations that look right and are wrong.

## 2. Notation

| Quantity | Write | Notes |
|---|---|---|
| Reduced Planck constant | ℏ = h/2π | Use ℏ from Module 3 on; Module 1 uses h, as the historical papers did, and introduces ℏ with Bohr's L = nℏ. Module 2 keeps h and λ = h/p in FIG.06–08 (ℏ only for L = nℏ) and moves to k = 2π/λ, ω and p = ℏk in FIG.09, where the change is explained. |
| Frequency | ν (Greek nu) in Modules 1–2 up to FIG.08, ω = 2πν from FIG.09 | Never mix ν and f in one topic. |
| Photon energy | E = hν = hc/λ | hc = 1239.84 eV·nm is the working value in problems. |
| Energy unit | eV for atomic energies, J in derivations | Always state which. 1 eV = 1.602176634 × 10⁻¹⁹ J (exact). |
| Wavelength | nm for light, pm for X-rays/Compton | Å only in historical quotes, with conversion. |
| Wavefunction | ψ(x, t); Ψ only for many-body | Bra-ket (|ψ⟩) only from Module 5; before that, functions. |
| Complex phase colouring | hue = arg ψ (0 → magenta/red wheel start), lightness ∝ |ψ| | The same mapping in every figure, documented in the figure guide. |
| Spectroscopic notation | n, ℓ, m_ℓ, m_s | ℓ written as script ell. |

Formulas stay left-to-right in Hebrew. Vectors bold upright (**p**), operators
with hats (p̂) from Module 3 on.

## 3. Constants and data

- **Constants**: CODATA 2022 (SI exact since 20 May 2019): h = 6.62607015 × 10⁻³⁴ J·s,
  e = 1.602176634 × 10⁻¹⁹ C, k_B = 1.380649 × 10⁻²³ J/K, c = 299 792 458 m/s (all exact);
  m_e = 9.1093837139 × 10⁻³¹ kg, R∞ = 10 973 731.568157 m⁻¹, a₀ = 5.29177210544 × 10⁻¹¹ m,
  λ_C = h/(m_e c) = 2.42631023538 × 10⁻¹² m, b (Wien) = 2.897771955 × 10⁻³ m·K.
  Code reads them from `lib/physics/constants.ts` only; never inline a constant.
- **Spectral lines**: NIST Atomic Spectra Database (air wavelengths for visible lines, stated as such).
- **Work functions**: CRC Handbook of Chemistry and Physics (polycrystalline values); say in the guide that measured φ depends on the surface.
- **Franck–Hertz**: the dips are spaced by ≈ 4.9 V. The textbook reading ties them to the Hg resonance level 6³P₁ (4.886 eV), whose emission at 253.65 nm (air) is what the tube radiates; Rapior, Sengstock & Baev, Am. J. Phys. 74, 423 (2006) argue that excitation of 6³P₀ (4.667 eV) sets the threshold and that the spacing grows with order as ΔE(n) = [1 + (λ/L)(2n − 1)]E_a. Present both, as the FIG.05 page does. The first dip sits higher than 4.9 V because of the contact potential between cathode and grid; the spacing grows slightly with order because electrons gain energy over a mean free path; the metastable 6³P₀ (4.667 eV) and 6³P₂ (5.461 eV) levels also take part. The text explains these, it does not hide them. Franck and Hertz in 1914 read the 4.9 eV as the ionisation energy; Bohr corrected that, and the text says so.
- **Historical data overlays** (Compton 1923, Millikan 1916, Lummer–Pringsheim 1899) appear only with a citation in the guide; otherwise the curve is labelled "computed".

## 4. Sources

Primary papers each Module-1 topic cites in its guide or term article:

- M. Planck, *Verh. Dtsch. Phys. Ges.* 2, 237 (1900); *Ann. Phys.* 4, 553 (1901).
- A. Einstein, *Ann. Phys.* 17, 132 (1905) — "Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt".
- R. A. Millikan, *Phys. Rev.* 7, 355 (1916).
- A. H. Compton, *Phys. Rev.* 21, 483 (1923).
- E. Rutherford, *Phil. Mag.* 21, 669 (1911).
- N. Bohr, *Phil. Mag.* 26, 1, 476, 857 (1913).
- J. Franck & G. Hertz, *Verh. Dtsch. Phys. Ges.* 16, 457 (1914).

Primary papers for Module 2:

- L. de Broglie, *Recherches sur la théorie des quanta* (thesis, Paris 1924); *Ann. Phys. (Paris)* 3, 22 (1925).
- C. Davisson & L. H. Germer, *Phys. Rev.* 30, 705 (1927); *Nature* 119, 558 (1927).
- G. P. Thomson & A. Reid, *Nature* 119, 890 (1927); G. P. Thomson, *Proc. R. Soc. A* 117, 600 (1928).
- W. L. Bragg, *Proc. Camb. Phil. Soc.* 17, 43 (1913).
- G. Möllenstedt & H. Düker, *Naturwissenschaften* 42, 41 (1955), the biprism; C. Jönsson, *Z. Phys.* 161, 454 (1961), real slits cut in copper foil.
- P. G. Merli, G. F. Missiroli & G. Pozzi, *Am. J. Phys.* 44, 306 (1976); A. Tonomura et al., *Am. J. Phys.* 57, 117 (1989), single electrons.
- M. Arndt et al., *Nature* 401, 680 (1999), C₆₀; Y. Y. Fein et al., *Nat. Phys.* 15, 1242 (2019), molecules above 25 000 u.
- B.-G. Englert, *Phys. Rev. Lett.* 77, 2154 (1996), D² + V² ≤ 1.

Module 2 wording: a path record removes the fringes because the two paths leave different records, not because "the detector kicks the electron" and never because of an observer's mind. Give a phase velocity with its convention: v/2 (kinetic energy only) or c²/v (rest energy counted). Δx·Δk ≥ ½ is stated as a fact about waves; the uncertainty principle is Module 5.

Textbooks for the modern treatment: Griffiths & Schroeter, *Introduction to
Quantum Mechanics* (3rd ed.); Sakurai & Napolitano, *Modern Quantum
Mechanics*; Feynman, *Lectures on Physics* Vol. III; Eisberg & Resnick,
*Quantum Physics of Atoms, Molecules, Solids, Nuclei and Particles*. History:
Pais, *Subtle is the Lord* and *Niels Bohr's Times*; Kragh, *Quantum
Generations*.

**Quotes**: only quotes that can be traced to a published source, with the
source in the guide or article. "Act of desperation" (Planck to R. W. Wood,
1931) is sourced; apocryphal lines are either cut or flagged as legend.

## 5. Figure rules (quantum-specific)

On top of the scene kit:

1. **Physics first.** Every curve is computed from `lib/physics/quantum/*`, which is unit-tested against a hand calculation or a published value (Wien peak at 5778 K ≈ 501.5 nm; Na threshold; Balmer Hα 656.3 nm in air; λ_C).
2. **Scales are honest.** Axes are labelled with units; log axes say so; anything drawn not to scale (orbit radii, photon wiggles) is stated in the guide's prose.
3. **Colour of light**: spectral lines take their colour from `wavelengthToRGB` in `lib/physics/electromagnetism/visible-color.ts`, never hand-picked. The colour of a glowing body (a spectrum, not a line) is integrated against the CIE 1931 colour-matching functions (the analytic Wyman–Sloan–Shirley 2013 fit is acceptable) in `lib/physics/quantum/blackbody-color.ts`. Ultraviolet and infrared are drawn as labelled bands, not as invented colours.
4. **Magenta** is the branch accent for quantum-specific marks (quantised levels, photons) per `docs/brand-kit.md`; data colours follow the scene tokens.
5. **No left/right, no colour names** in captions or guide text (Hebrew mirrors; colour-blind readers).

## 6. Review checklist

A topic is reviewed before Hebrew is written. The reviewer checks and signs off in `status.md`:

**Per figure**
- [ ] Every displayed number matches `lib/physics/quantum/*` and a source within stated precision.
- [ ] Limiting cases behave: T → 0, ν below threshold, θ = 0 in Compton, n → ∞ in Bohr.
- [ ] Direction conventions match the text (scattering angle measured from incident direction; retarding voltage sign).
- [ ] Guide items, formulas and "try this" steps are true and doable with the controls.
- [ ] Full-view checklist (`docs/figure-full-view.md` §6) passes.

**Per problem**
- [ ] Solver reproduces the stated answer; tolerance sensible; units consistent.
- [ ] Each wrong choice has a "why" that names a real misconception.
- [ ] Input domain stays physical (no frequencies below threshold where emission is assumed).

**Per essay**
- [ ] Every date, name and number checked against §4.
- [ ] Where history and modern physics differ, the text says which is which.
- [ ] Seven sections plus "what's next"; terms and physicists linked.
