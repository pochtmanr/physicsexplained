import { abbeNumber } from "./abbe-number";
import { anomalousMagneticMoment } from "./anomalous-magnetic-moment";
import { anomalousDispersion } from "./anomalous-dispersion";
import { abrahamLorentzEquation } from "./abraham-lorentz-equation";
import { acFrequency } from "./ac-frequency";
import { antennaGain } from "./antenna-gain";
import { absoluteZero } from "./absolute-zero";
import { acceleration } from "./acceleration";
import { action } from "./action";
import { adiabaticDemagnetisation } from "./adiabatic-demagnetisation";
import { adiabaticExponent } from "./adiabatic-exponent";
import { adiabaticProcess } from "./adiabatic-process";
import { angularAcceleration } from "./angular-acceleration";
import { angularMomentum } from "./angular-momentum";
import { angularVelocity } from "./angular-velocity";
import { ampereUnit } from "./ampere-unit";
import { amperesLaw } from "./amperes-law-term";
import { amplitudeResponse } from "./amplitude-response";
import { antinode } from "./antinode";
import { aharonovBohmEffect } from "./aharonov-bohm-effect";
import { aharonovBohmPhase } from "./aharonov-bohm-phase";
import { arrheniusEquation } from "./arrhenius-equation";
import { arrowOfTime } from "./arrow-of-time";
import { avogadroNumber } from "./avogadro-number";
import { astrolabe } from "./astrolabe";
import { atmosphericPressure } from "./atmospheric-pressure";
import { axialPrecession } from "./axial-precession";
import { buoyancy } from "./buoyancy";
import { centripetalForce } from "./centripetal-force";
import { comptonShift } from "./compton-shift";
import { comptonWavelength } from "./compton-wavelength";
import { conservationOfEnergy } from "./conservation-of-energy";
import { coriolisForce } from "./coriolis-force";
import { darkMatter } from "./dark-matter";
import { dopplerEffect } from "./doppler-effect";
import { doubleSlitDiffraction } from "./double-slit-diffraction";
import { eccentricity } from "./eccentricity";
import { elasticCollision } from "./elastic-collision";
import { ellipse } from "./ellipse";
import { entropy } from "./entropy";
import { epicycle } from "./epicycle";
import { escapeVelocity } from "./escape-velocity";
import { faradayCage } from "./faraday-cage";
import { focus } from "./focus";
import { inverseSquareLaw } from "./inverse-square-law";
import { isochronism } from "./isochronism";
import { kineticEnergy } from "./kinetic-energy";
import { momentum } from "./momentum";
import { ohmsLaw } from "./ohms-law-term";
import { pendulumClock } from "./pendulum-clock";
import { phasePortrait } from "./phase-portrait";
import { photonMomentum } from "./photon-momentum";
import { potentialEnergy } from "./potential-energy";
import { projectileMotion } from "./projectile-motion";
import { quadrant } from "./quadrant";
import { redshift } from "./redshift";
import { resonance } from "./resonance";
import { restoringForce } from "./restoring-force";
import { secondLawOfThermodynamics } from "./second-law-of-thermodynamics";
import { semiMajorAxis } from "./semi-major-axis";
import { simpleHarmonicOscillator } from "./simple-harmonic-oscillator";
import { telescope } from "./telescope";
import { terminalVelocity } from "./terminal-velocity";
import { torque } from "./torque";
import { energyLevel } from "./energy-level";
import { excitedState } from "./excited-state";
import { groundState } from "./ground-state";
import { ionizationEnergy } from "./ionization-energy";
import { blackBody } from "./black-body";
import { planckConstant } from "./planck-constant";
import { planckRadiationLaw } from "./planck-radiation-law";
import { rayleighJeansLaw } from "./rayleigh-jeans-law";
import { ultravioletCatastrophe } from "./ultraviolet-catastrophe";
import { wienDisplacementLaw } from "./wien-displacement-law";
import { photon } from "./photon";
import { photoelectricEffect } from "./photoelectric-effect";
import { workFunction } from "./work-function";
import { stoppingVoltage } from "./stopping-voltage";
import { thresholdFrequency } from "./threshold-frequency";
import { electronVolt } from "./electron-volt";
import { nuclearAtom } from "./nuclear-atom";
import { stationaryState } from "./stationary-state";
import { bohrModel } from "./bohr-model";
import { quantumNumber } from "./quantum-number";
import { rydbergFormula } from "./rydberg-formula";
import { spectralLine } from "./spectral-line";
import { balmerSeries } from "./balmer-series";
import { correspondencePrinciple } from "./correspondence-principle";
import type { TermArticle } from "./types";

const ARTICLES: Readonly<Record<string, TermArticle>> = {
  "atmospheric-pressure": atmosphericPressure,
  "correspondence-principle": correspondencePrinciple,
  "balmer-series": balmerSeries,
  "spectral-line": spectralLine,
  "rydberg-formula": rydbergFormula,
  "quantum-number": quantumNumber,
  "bohr-model": bohrModel,
  "stationary-state": stationaryState,
  "nuclear-atom": nuclearAtom,
  photon,
  "photoelectric-effect": photoelectricEffect,
  "work-function": workFunction,
  "stopping-voltage": stoppingVoltage,
  "threshold-frequency": thresholdFrequency,
  "electron-volt": electronVolt,
  "ionization-energy": ionizationEnergy,
  "ground-state": groundState,
  "excited-state": excitedState,
  "energy-level": energyLevel,
  "abbe-number": abbeNumber,
  "anomalous-dispersion": anomalousDispersion,
  "anomalous-magnetic-moment": anomalousMagneticMoment,
  "abraham-lorentz-equation": abrahamLorentzEquation,
  "ac-frequency": acFrequency,
  "antenna-gain": antennaGain,
  "absolute-zero": absoluteZero,
  acceleration,
  action,
  "adiabatic-demagnetisation": adiabaticDemagnetisation,
  "adiabatic-exponent": adiabaticExponent,
  "adiabatic-process": adiabaticProcess,
  "angular-acceleration": angularAcceleration,
  "angular-momentum": angularMomentum,
  "angular-velocity": angularVelocity,
  "ampere-unit": ampereUnit,
  "amperes-law-term": amperesLaw,
  "amplitude-response": amplitudeResponse,
  antinode,
  "aharonov-bohm-effect": aharonovBohmEffect,
  "aharonov-bohm-phase": aharonovBohmPhase,
  "arrhenius-equation": arrheniusEquation,
  "arrow-of-time": arrowOfTime,
  "avogadro-number": avogadroNumber,
  astrolabe,
  "axial-precession": axialPrecession,
  buoyancy,
  "centripetal-force": centripetalForce,
  "compton-shift": comptonShift,
  "compton-wavelength": comptonWavelength,
  "conservation-of-energy": conservationOfEnergy,
  "coriolis-force": coriolisForce,
  "dark-matter": darkMatter,
  "doppler-effect": dopplerEffect,
  "double-slit-diffraction": doubleSlitDiffraction,
  eccentricity,
  "elastic-collision": elasticCollision,
  ellipse,
  entropy,
  epicycle,
  "escape-velocity": escapeVelocity,
  "faraday-cage": faradayCage,
  focus,
  "inverse-square-law": inverseSquareLaw,
  isochronism,
  "kinetic-energy": kineticEnergy,
  momentum,
  "ohms-law-term": ohmsLaw,
  "pendulum-clock": pendulumClock,
  "phase-portrait": phasePortrait,
  "photon-momentum": photonMomentum,
  "potential-energy": potentialEnergy,
  "projectile-motion": projectileMotion,
  quadrant,
  redshift,
  resonance,
  "restoring-force": restoringForce,
  "second-law-of-thermodynamics": secondLawOfThermodynamics,
  "semi-major-axis": semiMajorAxis,
  "simple-harmonic-oscillator": simpleHarmonicOscillator,
  telescope,
  "terminal-velocity": terminalVelocity,
  torque,
  "black-body": blackBody,
  "planck-constant": planckConstant,
  "planck-radiation-law": planckRadiationLaw,
  "rayleigh-jeans-law": rayleighJeansLaw,
  "ultraviolet-catastrophe": ultravioletCatastrophe,
  "wien-displacement-law": wienDisplacementLaw,
};

/** The full article about a term; undefined if it has only its stored text. */
export function getTermArticle(slug: string): TermArticle | undefined {
  return Object.hasOwn(ARTICLES, slug) ? withEnglishFallback(ARTICLES[slug]) : undefined;
}

/** The article exactly as written, with no fallback; for tests. */
export function termArticleSource(slug: string): TermArticle | undefined {
  return Object.hasOwn(ARTICLES, slug) ? ARTICLES[slug] : undefined;
}

/**
 * Fills a Hebrew string that is still empty with its English, so an article
 * whose Hebrew is being written reads in English on /he rather than blank.
 * The tests read termArticleSource, so missing Hebrew still fails them.
 */
function withEnglishFallback<T>(value: T): T {
  if (Array.isArray(value)) return value.map(withEnglishFallback) as T;
  if (value === null || typeof value !== "object") return value;
  const record = value as Record<string, unknown>;
  if (typeof record.en === "string" && record.he === "") {
    return { ...record, he: record.en } as T;
  }
  const out: Record<string, unknown> = {};
  for (const [key, child] of Object.entries(record)) out[key] = withEnglishFallback(child);
  return out as T;
}

export function termArticleSlugs(): string[] {
  return Object.keys(ARTICLES);
}
