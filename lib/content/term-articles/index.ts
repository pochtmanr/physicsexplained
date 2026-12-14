import { absoluteZero } from "./absolute-zero";
import { astrolabe } from "./astrolabe";
import { buoyancy } from "./buoyancy";
import { centripetalForce } from "./centripetal-force";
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
import type { TermArticle } from "./types";

const ARTICLES: Readonly<Record<string, TermArticle>> = {
  "absolute-zero": absoluteZero,
  astrolabe,
  buoyancy,
  "centripetal-force": centripetalForce,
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
};

/** The full article about a term; undefined if it has only its stored text. */
export function getTermArticle(slug: string): TermArticle | undefined {
  return Object.hasOwn(ARTICLES, slug) ? ARTICLES[slug] : undefined;
}

export function termArticleSlugs(): string[] {
  return Object.keys(ARTICLES);
}
