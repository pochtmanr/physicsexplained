/**
 * Dictionary visualization keys whose scene has a guide, and the scene's name
 * in `figure-guides.ts`. The registry itself runs in the browser; this is for
 * the page, which builds the guide on the server.
 */
const GUIDED: Readonly<Record<string, string>> = {
  "small-angle": "SmallAngleScene",
  "inclined-plane": "InclinedPlaneScene",
  "tangent-zoom": "TangentZoomScene",
  "free-fall": "FreeFallScene",
  "kinematics-graph": "KinematicsGraphScene",
  "first-law": "FirstLawScene",
  "f-ma": "FMaScene",
  "action-reaction": "ActionReactionScene",
  projectile: "ProjectileScene",
  "vector-addition": "VectorAdditionScene",
  "monkey-hunter": "MonkeyHunterScene",
  "friction-ramp": "FrictionRampScene",
  "terminal-velocity": "TerminalVelocityScene",
  "drag-regimes": "DragRegimesScene",
  collision: "CollisionScene",
  "skater-spin": "SkaterSpinScene",
  "symmetry-triptych": "SymmetryTriptychScene",
  "energy-bowl": "EnergyBowlScene",
  work: "WorkScene",
  power: "PowerScene",
  "center-of-mass": "CenterOfMassScene",
  "velocity-triangle": "VelocityTriangleScene",
  "centripetal-force": "CentripetalForceScene",
  "angular-velocity": "AngularVelocityScene",
  "angular-acceleration": "AngularAccelerationScene",
  "newtons-cannon": "NewtonsCannonScene",
  carousel: "CarouselScene",
  "coriolis-turntable": "CoriolisTurntableScene",
  "coriolis-globe": "CoriolisGlobeScene",
  "rotating-projectile": "RotatingProjectileScene",
  "ellipse-construction": "EllipseConstruction",
  "eccentricity-slider": "EccentricitySlider",
  "restoring-force": "RestoringForceScene",
  "shm-oscillator": "ShmOscillatorScene",
  "resonance-curve": "ResonanceCurveScene",
  "pole-star-circle": "PoleStarCircleScene",
  BoltzmannFactorScene: "BoltzmannFactorScene",
  MaxwellBoltzmannScene: "MaxwellBoltzmannScene",
};

export function guidedScene(vizKey: string): string | undefined {
  return Object.hasOwn(GUIDED, vizKey) ? GUIDED[vizKey] : undefined;
}
