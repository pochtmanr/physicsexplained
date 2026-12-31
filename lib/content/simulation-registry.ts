"use client";
import dynamic from "next/dynamic";
import { createElement, type AnimationEvent, type ComponentType } from "react";
import { SceneSkeleton } from "@/components/layout/scene-skeleton";
import { SceneText, preloadSceneText } from "@/components/i18n/scene-text";

// `next/dynamic` with `ssr: false` makes each scene ship as its own async chunk
// instead of being bundled into every topic page. Each entry below must use a
// LITERAL import specifier (not a variable) so the webpack/Turbopack code
// splitter can emit a dedicated chunk per scene.
//
// `loading` renders the SceneSkeleton while the chunk is in flight; with
// `ssr: false` the skeleton also appears in the initial SSR HTML, which is
// fine for a simulation — it's interactive-only content that needs a client
// runtime anyway.

const loading = () => createElement(SceneSkeleton);

/**
 * Fades a scene in as it replaces the skeleton (`.scene-enter`, globals.css).
 * The class is dropped once the fade has played: `SceneCard` moves the scene
 * in the DOM for full view, and a node that is re-inserted restarts its CSS
 * animations, which would fade the scene again on every open and close.
 */
function forgetEnter(event: AnimationEvent<HTMLDivElement>) {
  if (event.target === event.currentTarget) event.currentTarget.classList.remove("scene-enter");
}

function withEnter<T extends ComponentType<any>>(Scene: T): ComponentType<any> {
  const Entering = (props: any) =>
    createElement(
      "div",
      { className: "scene-enter", onAnimationEnd: forgetEnter },
      // A figure's text is fetched in the browser, not sent with the page.
      createElement(SceneText, {
        fallback: createElement(SceneSkeleton),
        children: createElement(Scene, props),
      }),
    );
  Entering.displayName = `Entering(${Scene.displayName ?? Scene.name ?? "Scene"})`;
  return Entering;
}

function lazyScene<T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>,
): ComponentType<any> {
  return dynamic(
    () => {
      preloadSceneText();
      return loader().then((m) => ({ default: withEnter(m.default) }));
    },
    { ssr: false, loading },
  );
}

export const SIMULATION_REGISTRY: Record<string, ComponentType<any>> = {
  ActionReactionScene: lazyScene(() =>
    import("@/components/physics/action-reaction-scene").then((m) => ({ default: m.ActionReactionScene })),
  ),
  AngularAccelerationScene: lazyScene(() =>
    import("@/components/physics/angular-acceleration-scene").then((m) => ({ default: m.AngularAccelerationScene })),
  ),
  BeatsScene: lazyScene(() =>
    import("@/components/physics/beats-scene").then((m) => ({ default: m.BeatsScene })),
  ),
  CavendishScene: lazyScene(() =>
    import("@/components/physics/cavendish-scene").then((m) => ({ default: m.CavendishScene })),
  ),
  CenterOfMassScene: lazyScene(() =>
    import("@/components/physics/center-of-mass-scene").then((m) => ({ default: m.CenterOfMassScene })),
  ),
  ChandlerWobbleScene: lazyScene(() =>
    import("@/components/physics/chandler-wobble-scene").then((m) => ({ default: m.ChandlerWobbleScene })),
  ),
  CollisionScene: lazyScene(() =>
    import("@/components/physics/collision-scene").then((m) => ({ default: m.CollisionScene })),
  ),
  CoupledPendulumScene: lazyScene(() =>
    import("@/components/physics/coupled-pendulum-scene").then((m) => ({ default: m.CoupledPendulumScene })),
  ),
  CycloidPendulumScene: lazyScene(() =>
    import("@/components/physics/cycloid-pendulum-scene").then((m) => ({ default: m.CycloidPendulumScene })),
  ),
  CycloidScene: lazyScene(() =>
    import("@/components/physics/cycloid-scene").then((m) => ({ default: m.CycloidScene })),
  ),
  DampedPendulumScene: lazyScene(() =>
    import("@/components/physics/damped-pendulum-scene").then((m) => ({ default: m.DampedPendulumScene })),
  ),
  DragRegimesScene: lazyScene(() =>
    import("@/components/physics/drag-regimes-scene").then((m) => ({ default: m.DragRegimesScene })),
  ),
  EccentricitySlider: lazyScene(() =>
    import("@/components/physics/eccentricity-slider").then((m) => ({ default: m.EccentricitySlider })),
  ),
  EllipseConstruction: lazyScene(() =>
    import("@/components/physics/ellipse-construction").then((m) => ({ default: m.EllipseConstruction })),
  ),
  EllipticIntegralScene: lazyScene(() =>
    import("@/components/physics/elliptic-integral-scene").then((m) => ({ default: m.EllipticIntegralScene })),
  ),
  EnergyBowlScene: lazyScene(() =>
    import("@/components/physics/energy-bowl-scene").then((m) => ({ default: m.EnergyBowlScene })),
  ),
  EnergyDiagramScene: lazyScene(() =>
    import("@/components/physics/energy-diagram-scene").then((m) => ({ default: m.EnergyDiagramScene })),
  ),
  EpicycleScene: lazyScene(() =>
    import("@/components/physics/epicycle-scene").then((m) => ({ default: m.EpicycleScene })),
  ),
  EquatorialBulgeScene: lazyScene(() =>
    import("@/components/physics/equatorial-bulge-scene").then((m) => ({ default: m.EquatorialBulgeScene })),
  ),
  EulerAnglesScene: lazyScene(() =>
    import("@/components/physics/euler-angles-scene").then((m) => ({ default: m.EulerAnglesScene })),
  ),
  FMaScene: lazyScene(() =>
    import("@/components/physics/f-ma-scene").then((m) => ({ default: m.FMaScene })),
  ),
  FirstLawScene: lazyScene(() =>
    import("@/components/physics/first-law-scene").then((m) => ({ default: m.FirstLawScene })),
  ),
  ForceLawsScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/force-laws-scene").then((m) => ({ default: m.ForceLawsScene })),
  ),
  NormalForceScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/normal-force-scene").then((m) => ({ default: m.NormalForceScene })),
  ),
  InertialBalanceScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/inertial-balance-scene").then((m) => ({ default: m.InertialBalanceScene })),
  ),
  TwoSlopesScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/two-slopes-scene").then((m) => ({ default: m.TwoSlopesScene })),
  ),
  CollisionLawsScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/collision-laws-scene").then((m) => ({ default: m.CollisionLawsScene })),
  ),
  FreeBodyDiagramScene: lazyScene(() =>
    import("@/components/physics/free-body-diagram-scene").then((m) => ({ default: m.FreeBodyDiagramScene })),
  ),
  FreeFallScene: lazyScene(() =>
    import("@/components/physics/free-fall-scene").then((m) => ({ default: m.FreeFallScene })),
  ),
  FrictionRampScene: lazyScene(() =>
    import("@/components/physics/friction-ramp-scene").then((m) => ({ default: m.FrictionRampScene })),
  ),
  GravPotentialScene: lazyScene(() =>
    import("@/components/physics/grav-potential-scene").then((m) => ({ default: m.GravPotentialScene })),
  ),
  GravityAssistScene: lazyScene(() =>
    import("@/components/physics/gravity-assist-scene").then((m) => ({ default: m.GravityAssistScene })),
  ),
  GravityFieldScene: lazyScene(() =>
    import("@/components/physics/gravity-field-scene").then((m) => ({ default: m.GravityFieldScene })),
  ),
  GyroscopeScene: lazyScene(() =>
    import("@/components/physics/gyroscope-scene").then((m) => ({ default: m.GyroscopeScene })),
  ),
  HarmonyTable: lazyScene(() =>
    import("@/components/physics/harmony-table").then((m) => ({ default: m.HarmonyTable })),
  ),
  HohmannScene: lazyScene(() =>
    import("@/components/physics/hohmann-scene").then((m) => ({ default: m.HohmannScene })),
  ),
  InclinedPlaneScene: lazyScene(() =>
    import("@/components/physics/inclined-plane-scene").then((m) => ({ default: m.InclinedPlaneScene })),
  ),
  InverseSquareScene: lazyScene(() =>
    import("@/components/physics/inverse-square-scene").then((m) => ({ default: m.InverseSquareScene })),
  ),
  InverseSquareViz: lazyScene(() =>
    import("@/components/physics/inverse-square-viz").then((m) => ({ default: m.InverseSquareViz })),
  ),
  IsochronismScene: lazyScene(() =>
    import("@/components/physics/isochronism-scene").then((m) => ({ default: m.IsochronismScene })),
  ),
  KinematicsGraphScene: lazyScene(() =>
    import("@/components/physics/kinematics-graph-scene").then((m) => ({ default: m.KinematicsGraphScene })),
  ),
  LagrangePointsScene: lazyScene(() =>
    import("@/components/physics/lagrange-points-scene").then((m) => ({ default: m.LagrangePointsScene })),
  ),
  LagrangianScene: lazyScene(() =>
    import("@/components/physics/lagrangian-scene").then((m) => ({ default: m.LagrangianScene })),
  ),
  OresmeAreaScene: lazyScene(() =>
    import("@/components/physics/oresme-area-scene").then((m) => ({ default: m.OresmeAreaScene })),
  ),
  MonkeyHunterScene: lazyScene(() =>
    import("@/components/physics/monkey-hunter-scene").then((m) => ({ default: m.MonkeyHunterScene })),
  ),
  NonlinearDynamicsScene: lazyScene(() =>
    import("@/components/physics/nonlinear-dynamics-scene").then((m) => ({ default: m.NonlinearDynamicsScene })),
  ),
  OrbitEnergyScene: lazyScene(() =>
    import("@/components/physics/orbit-energy-scene").then((m) => ({ default: m.OrbitEnergyScene })),
  ),
  OrbitScene: lazyScene(() =>
    import("@/components/physics/orbit-scene").then((m) => ({ default: m.OrbitScene })),
  ),
  OrbitalMechanicsPlayground: lazyScene(() =>
    import("@/components/playgrounds/orbital-mechanics/as-figure").then((m) => ({ default: m.OrbitalMechanicsFigure })),
  ),
  ParallelAxisTheoremScene: lazyScene(() =>
    import("@/components/physics/parallel-axis-theorem-scene").then((m) => ({ default: m.ParallelAxisTheoremScene })),
  ),
  PendulumEnergyScene: lazyScene(() =>
    import("@/components/physics/pendulum-energy-scene").then((m) => ({ default: m.PendulumEnergyScene })),
  ),
  PendulumForcesScene: lazyScene(() =>
    import("@/components/physics/pendulum-forces-scene").then((m) => ({ default: m.PendulumForcesScene })),
  ),
  PendulumPeriodScene: lazyScene(() =>
    import("@/components/physics/pendulum-period-scene").then((m) => ({ default: m.PendulumPeriodScene })),
  ),
  PendulumRaceScene: lazyScene(() =>
    import("@/components/physics/pendulum-race-scene").then((m) => ({ default: m.PendulumRaceScene })),
  ),
  PendulumScene: lazyScene(() =>
    import("@/components/physics/pendulum-scene").then((m) => ({ default: m.PendulumScene })),
  ),
  PeriodVsAmplitudeScene: lazyScene(() =>
    import("@/components/physics/period-vs-amplitude-scene").then((m) => ({ default: m.PeriodVsAmplitudeScene })),
  ),
  PhasePortrait: lazyScene(() =>
    import("@/components/physics/phase-portrait").then((m) => ({ default: m.PhasePortrait })),
  ),
  PowerScene: lazyScene(() =>
    import("@/components/physics/power-scene").then((m) => ({ default: m.PowerScene })),
  ),
  PrincipalAxesScene: lazyScene(() =>
    import("@/components/physics/principal-axes-scene").then((m) => ({ default: m.PrincipalAxesScene })),
  ),
  ProjectileScene: lazyScene(() =>
    import("@/components/physics/projectile-scene").then((m) => ({ default: m.ProjectileScene })),
  ),
  RadiusOfGyrationScene: lazyScene(() =>
    import("@/components/physics/radius-of-gyration-scene").then((m) => ({ default: m.RadiusOfGyrationScene })),
  ),
  RampRaceScene: lazyScene(() =>
    import("@/components/physics/ramp-race-scene").then((m) => ({ default: m.RampRaceScene })),
  ),
  SeismometerResponseScene: lazyScene(() =>
    import("@/components/physics/seismometer-response-scene").then((m) => ({ default: m.SeismometerResponseScene })),
  ),
  ResonanceCurveScene: lazyScene(() =>
    import("@/components/physics/resonance-curve-scene").then((m) => ({ default: m.ResonanceCurveScene })),
  ),
  RestoringForceScene: lazyScene(() =>
    import("@/components/physics/restoring-force-scene").then((m) => ({ default: m.RestoringForceScene })),
  ),
  RocheLimitScene: lazyScene(() =>
    import("@/components/physics/roche-limit-scene").then((m) => ({ default: m.RocheLimitScene })),
  ),
  SeparatrixScene: lazyScene(() =>
    import("@/components/physics/separatrix-scene").then((m) => ({ default: m.SeparatrixScene })),
  ),
  ShellTheoremScene: lazyScene(() =>
    import("@/components/physics/shell-theorem-scene").then((m) => ({ default: m.ShellTheoremScene })),
  ),
  ShmOscillatorScene: lazyScene(() =>
    import("@/components/physics/shm-oscillator-scene").then((m) => ({ default: m.ShmOscillatorScene })),
  ),
  PassingPuckScene: lazyScene(() =>
    import("@/components/physics/passing-puck-scene").then((m) => ({ default: m.PassingPuckScene })),
  ),
  SkaterSpinScene: lazyScene(() =>
    import("@/components/physics/skater-spin-scene").then((m) => ({ default: m.SkaterSpinScene })),
  ),
  SmallAngleScene: lazyScene(() =>
    import("@/components/physics/small-angle-scene").then((m) => ({ default: m.SmallAngleScene })),
  ),
  SweepAreas: lazyScene(() =>
    import("@/components/physics/sweep-areas").then((m) => ({ default: m.SweepAreas })),
  ),
  SymmetryTriptychScene: lazyScene(() =>
    import("@/components/physics/symmetry-triptych-scene").then((m) => ({ default: m.SymmetryTriptychScene })),
  ),
  TangentZoomScene: lazyScene(() =>
    import("@/components/physics/tangent-zoom-scene").then((m) => ({ default: m.TangentZoomScene })),
  ),
  TaylorExpansionScene: lazyScene(() =>
    import("@/components/physics/taylor-expansion-scene").then((m) => ({ default: m.TaylorExpansionScene })),
  ),
  StaticKineticScene: lazyScene(() =>
    import("@/components/physics/static-kinetic-scene").then((m) => ({ default: m.StaticKineticScene })),
  ),
  TerminalVelocityScene: lazyScene(() =>
    import("@/components/physics/terminal-velocity-scene").then((m) => ({ default: m.TerminalVelocityScene })),
  ),
  TidalForceScene: lazyScene(() =>
    import("@/components/physics/tidal-force-scene").then((m) => ({ default: m.TidalForceScene })),
  ),
  TorqueLeverScene: lazyScene(() =>
    import("@/components/physics/torque-lever-scene").then((m) => ({ default: m.TorqueLeverScene })),
  ),
  UniversalOscillatorScene: lazyScene(() =>
    import("@/components/physics/universal-oscillator-scene").then((m) => ({ default: m.UniversalOscillatorScene })),
  ),
  VectorAdditionScene: lazyScene(() =>
    import("@/components/physics/vector-addition-scene").then((m) => ({ default: m.VectorAdditionScene })),
  ),
  VisVivaScene: lazyScene(() =>
    import("@/components/physics/vis-viva-scene").then((m) => ({ default: m.VisVivaScene })),
  ),
  WaveChainScene: lazyScene(() =>
    import("@/components/physics/wave-chain-scene").then((m) => ({ default: m.WaveChainScene })),
  ),
  WorkScene: lazyScene(() =>
    import("@/components/physics/work-scene").then((m) => ({ default: m.WorkScene })),
  ),
  TravellingWaveScene: lazyScene(() =>
    import("@/components/physics/travelling-wave-scene").then((m) => ({ default: m.TravellingWaveScene })),
  ),
  SuperpositionScene: lazyScene(() =>
    import("@/components/physics/superposition-scene").then((m) => ({ default: m.SuperpositionScene })),
  ),
  StringModesScene: lazyScene(() =>
    import("@/components/physics/string-modes-scene").then((m) => ({ default: m.StringModesScene })),
  ),
  PipeAntinodesScene: lazyScene(() =>
    import("@/components/physics/pipe-antinodes-scene").then((m) => ({ default: m.PipeAntinodesScene })),
  ),
  ChladniScene: lazyScene(() =>
    import("@/components/physics/chladni-scene").then((m) => ({ default: m.ChladniScene })),
  ),
  DopplerScene: lazyScene(() =>
    import("@/components/physics/doppler-scene").then((m) => ({ default: m.DopplerScene })),
  ),
  RedshiftScene: lazyScene(() =>
    import("@/components/physics/redshift-scene").then((m) => ({ default: m.RedshiftScene })),
  ),
  WavePacketScene: lazyScene(() =>
    import("@/components/physics/wave-packet-scene").then((m) => ({ default: m.WavePacketScene })),
  ),
  DispersionScene: lazyScene(() =>
    import("@/components/physics/dispersion-scene").then((m) => ({ default: m.DispersionScene })),
  ),
  BuoyancyScene: lazyScene(() =>
    import("@/components/physics/buoyancy-scene").then((m) => ({ default: m.BuoyancyScene })),
  ),
  VenturiScene: lazyScene(() =>
    import("@/components/physics/venturi-scene").then((m) => ({ default: m.VenturiScene })),
  ),
  PoiseuilleProfileScene: lazyScene(() =>
    import("@/components/physics/poiseuille-profile-scene").then((m) => ({ default: m.PoiseuilleProfileScene })),
  ),
  ReynoldsRegimesScene: lazyScene(() =>
    import("@/components/physics/reynolds-regimes-scene").then((m) => ({ default: m.ReynoldsRegimesScene })),
  ),
  KolmogorovSpectrumScene: lazyScene(() =>
    import("@/components/physics/kolmogorov-spectrum-scene").then((m) => ({ default: m.KolmogorovSpectrumScene })),
  ),
  SnellFermatScene: lazyScene(() =>
    import("@/components/physics/snell-fermat-scene").then((m) => ({ default: m.SnellFermatScene })),
  ),
  SymplecticKeplerScene: lazyScene(() =>
    import("@/components/physics/symplectic-kepler-scene").then((m) => ({ default: m.SymplecticKeplerScene })),
  ),
  LiouvilleFlowScene: lazyScene(() =>
    import("@/components/physics/liouville-flow-scene").then((m) => ({ default: m.LiouvilleFlowScene })),
  ),
  VelocityTriangleScene: lazyScene(() =>
    import("@/components/physics/velocity-triangle-scene").then((m) => ({ default: m.VelocityTriangleScene })),
  ),
  BankedCurveScene: lazyScene(() =>
    import("@/components/physics/banked-curve-scene").then((m) => ({ default: m.BankedCurveScene })),
  ),
  CentripetalForceScene: lazyScene(() =>
    import("@/components/physics/centripetal-force-scene").then((m) => ({ default: m.CentripetalForceScene })),
  ),
  AngularVelocityScene: lazyScene(() =>
    import("@/components/physics/angular-velocity-scene").then((m) => ({ default: m.AngularVelocityScene })),
  ),
  MainsFrequencyScene: lazyScene(() =>
    import("@/components/physics/mains-frequency-scene").then((m) => ({ default: m.MainsFrequencyScene })),
  ),
  GridBalanceScene: lazyScene(() =>
    import("@/components/physics/grid-balance-scene").then((m) => ({ default: m.GridBalanceScene })),
  ),
  BeamGainScene: lazyScene(() =>
    import("@/components/physics/beam-gain-scene").then((m) => ({ default: m.BeamGainScene })),
  ),
  DishGainScene: lazyScene(() =>
    import("@/components/physics/dish-gain-scene").then((m) => ({ default: m.DishGainScene })),
  ),
  RecoilRingDownScene: lazyScene(() =>
    import("@/components/physics/recoil-ring-down-scene").then((m) => ({ default: m.RecoilRingDownScene })),
  ),
  RecoilPushScene: lazyScene(() =>
    import("@/components/physics/recoil-push-scene").then((m) => ({ default: m.RecoilPushScene })),
  ),
  RimAccelerationScene: lazyScene(() =>
    import("@/components/physics/rim-acceleration-scene").then((m) => ({ default: m.RimAccelerationScene })),
  ),
  ActionThrowScene: lazyScene(() =>
    import("@/components/physics/action-throw-scene").then((m) => ({ default: m.ActionThrowScene })),
  ),
  ActionSaddleScene: lazyScene(() =>
    import("@/components/physics/action-saddle-scene").then((m) => ({ default: m.ActionSaddleScene })),
  ),
  PoleStarCircleScene: lazyScene(() =>
    import("@/components/physics/pole-star-circle-scene").then((m) => ({ default: m.PoleStarCircleScene })),
  ),
  PoleStarDistanceScene: lazyScene(() =>
    import("@/components/physics/pole-star-distance-scene").then((m) => ({ default: m.PoleStarDistanceScene })),
  ),
  DiscSpeedScene: lazyScene(() =>
    import("@/components/physics/disc-speed-scene").then((m) => ({ default: m.DiscSpeedScene })),
  ),
  NewtonsCannonScene: lazyScene(() =>
    import("@/components/physics/newtons-cannon-scene").then((m) => ({ default: m.NewtonsCannonScene })),
  ),
  CarouselScene: lazyScene(() =>
    import("@/components/physics/carousel-scene").then((m) => ({ default: m.CarouselScene })),
  ),
  CoriolisTurntableScene: lazyScene(() =>
    import("@/components/physics/coriolis-turntable-scene").then((m) => ({ default: m.CoriolisTurntableScene })),
  ),
  CoriolisGlobeScene: lazyScene(() =>
    import("@/components/physics/coriolis-globe-scene").then((m) => ({ default: m.CoriolisGlobeScene })),
  ),
  RotatingProjectileScene: lazyScene(() =>
    import("@/components/physics/rotating-projectile-scene").then((m) => ({ default: m.RotatingProjectileScene })),
  ),
  WheelDecompositionScene: lazyScene(() =>
    import("@/components/physics/wheel-decomposition-scene").then((m) => ({ default: m.WheelDecompositionScene })),
  ),
  RollingRaceScene: lazyScene(() =>
    import("@/components/physics/rolling-race-scene").then((m) => ({ default: m.RollingRaceScene })),
  ),
  RollingSlippingScene: lazyScene(() =>
    import("@/components/physics/rolling-slipping-scene").then((m) => ({ default: m.RollingSlippingScene })),
  ),
  CoinRollingScene: lazyScene(() =>
    import("@/components/physics/coin-rolling-scene").then((m) => ({ default: m.CoinRollingScene })),
  ),
  DampedRegimesScene: lazyScene(() =>
    import("@/components/physics/damped-regimes-scene").then((m) => ({ default: m.DampedRegimesScene })),
  ),
  QualityFactorScene: lazyScene(() =>
    import("@/components/physics/quality-factor-scene").then((m) => ({ default: m.QualityFactorScene })),
  ),

  // EM §01 — coulombs-law
  TorsionBalanceScene: lazyScene(() =>
    import("@/components/physics/torsion-balance-scene").then((m) => ({ default: m.TorsionBalanceScene })),
  ),
  TwoChargeForceScene: lazyScene(() =>
    import("@/components/physics/two-charge-force-scene").then((m) => ({ default: m.TwoChargeForceScene })),
  ),
  DipoleFieldScene: lazyScene(() =>
    import("@/components/physics/dipole-field-scene").then((m) => ({ default: m.DipoleFieldScene })),
  ),
  ChargeSuperpositionScene: lazyScene(() =>
    import("@/components/physics/charge-superposition-scene").then((m) => ({ default: m.ChargeSuperpositionScene })),
  ),

  // EM §01 — the-electric-field
  FieldLinesPointScene: lazyScene(() =>
    import("@/components/physics/field-lines-point-scene").then((m) => ({ default: m.FieldLinesPointScene })),
  ),
  FieldLinesDipoleScene: lazyScene(() =>
    import("@/components/physics/field-lines-dipole-scene").then((m) => ({ default: m.FieldLinesDipoleScene })),
  ),
  FieldLinesParallelPlatesScene: lazyScene(() =>
    import("@/components/physics/field-lines-parallel-plates-scene").then((m) => ({ default: m.FieldLinesParallelPlatesScene })),
  ),
  ElectronDeflectionScene: lazyScene(() =>
    import("@/components/physics/electron-deflection-scene").then((m) => ({ default: m.ElectronDeflectionScene })),
  ),

  // Dictionary — electric field, field line, dipole, charge density, flux
  TestChargeFieldScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/test-charge-field-scene").then((m) => ({ default: m.TestChargeFieldScene })),
  ),
  FieldFalloffScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/field-falloff-scene").then((m) => ({ default: m.FieldFalloffScene })),
  ),
  FieldLinePairScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/field-line-pair-scene").then((m) => ({ default: m.FieldLinePairScene })),
  ),
  LineDensityScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/line-density-scene").then((m) => ({ default: m.LineDensityScene })),
  ),
  ReleasedChargeScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/released-charge-scene").then((m) => ({ default: m.ReleasedChargeScene })),
  ),
  BondDipoleScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/bond-dipole-scene").then((m) => ({ default: m.BondDipoleScene })),
  ),
  DipoleInFieldScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/dipole-in-field-scene").then((m) => ({ default: m.DipoleInFieldScene })),
  ),
  ChargedRodScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/charged-rod-scene").then((m) => ({ default: m.ChargedRodScene })),
  ),
  ChargeGrainsScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/charge-grains-scene").then((m) => ({ default: m.ChargeGrainsScene })),
  ),
  FluxThroughHoopScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/flux-through-hoop-scene").then((m) => ({ default: m.FluxThroughHoopScene })),
  ),

  // EM §01 — gauss-law (money shot)
  GaussianSurfacesScene: lazyScene(() =>
    import("@/components/physics/gaussian-surfaces-scene").then((m) => ({ default: m.GaussianSurfacesScene })),
  ),
  GaussSymmetryScene: lazyScene(() =>
    import("@/components/physics/gauss-symmetry-scene").then((m) => ({ default: m.GaussSymmetryScene })),
  ),
  ChargedBallFieldScene: lazyScene(() =>
    import("@/components/physics/charged-ball-field-scene").then((m) => ({ default: m.ChargedBallFieldScene })),
  ),
  FluxThroughSurfaceScene: lazyScene(() =>
    import("@/components/physics/flux-through-surface-scene").then((m) => ({ default: m.FluxThroughSurfaceScene })),
  ),

  // EM §01 — electric-potential
  PotentialSurfaceScene: lazyScene(() =>
    import("@/components/physics/potential-surface-scene").then((m) => ({ default: m.PotentialSurfaceScene })),
  ),
  PotentialProfileScene: lazyScene(() =>
    import("@/components/physics/potential-profile-scene").then((m) => ({ default: m.PotentialProfileScene })),
  ),
  EquipotentialLinesScene: lazyScene(() =>
    import("@/components/physics/equipotential-lines-scene").then((m) => ({ default: m.EquipotentialLinesScene })),
  ),
  VoltageRampScene: lazyScene(() =>
    import("@/components/physics/voltage-ramp-scene").then((m) => ({ default: m.VoltageRampScene })),
  ),

  // EM §01 — capacitance-and-field-energy
  ParallelPlateCapacitorScene: lazyScene(() =>
    import("@/components/physics/parallel-plate-capacitor-scene").then((m) => ({ default: m.ParallelPlateCapacitorScene })),
  ),
  CapacitorChargingScene: lazyScene(() =>
    import("@/components/physics/capacitor-charging-scene").then((m) => ({ default: m.CapacitorChargingScene })),
  ),
  EnergyDensityScene: lazyScene(() =>
    import("@/components/physics/energy-density-scene").then((m) => ({ default: m.EnergyDensityScene })),
  ),
  PlateSeparationScene: lazyScene(() =>
    import("@/components/physics/plate-separation-scene").then((m) => ({ default: m.PlateSeparationScene })),
  ),

  // EM §01 — conductors-and-shielding
  FaradayCageScene: lazyScene(() =>
    import("@/components/physics/faraday-cage-scene").then((m) => ({ default: m.FaradayCageScene })),
  ),
  ConductorChargeDistributionScene: lazyScene(() =>
    import("@/components/physics/conductor-charge-distribution-scene").then((m) => ({ default: m.ConductorChargeDistributionScene })),
  ),
  LightningShelterScene: lazyScene(() =>
    import("@/components/physics/lightning-shelter-scene").then((m) => ({ default: m.LightningShelterScene })),
  ),
  SharpPointScene: lazyScene(() =>
    import("@/components/physics/sharp-point-scene").then((m) => ({ default: m.SharpPointScene })),
  ),

  // EM §01 — method-of-images
  ImageChargePlaneScene: lazyScene(() =>
    import("@/components/physics/image-charge-plane-scene").then((m) => ({ default: m.ImageChargePlaneScene })),
  ),
  ImageChargeSphereScene: lazyScene(() =>
    import("@/components/physics/image-charge-sphere-scene").then((m) => ({ default: m.ImageChargeSphereScene })),
  ),
  InducedChargeScene: lazyScene(() =>
    import("@/components/physics/induced-charge-scene").then((m) => ({ default: m.InducedChargeScene })),
  ),
  ImageEnergyScene: lazyScene(() =>
    import("@/components/physics/image-energy-scene").then((m) => ({ default: m.ImageEnergyScene })),
  ),

  // EM §02 — polarization-and-bound-charges
  DipoleAlignmentScene: lazyScene(() =>
    import("@/components/physics/dipole-alignment-scene").then((m) => ({ default: m.DipoleAlignmentScene })),
  ),
  BoundChargeDensityScene: lazyScene(() =>
    import("@/components/physics/bound-charge-density-scene").then((m) => ({ default: m.BoundChargeDensityScene })),
  ),
  PolarizationVsFieldScene: lazyScene(() =>
    import("@/components/physics/polarization-vs-field-scene").then((m) => ({ default: m.PolarizationVsFieldScene })),
  ),

  // EM §01 — dictionary: capacitance, capacitor, Leyden jar, farad, field energy, charging
  CapacitorShapesScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/capacitor-shapes-scene").then((m) => ({ default: m.CapacitorShapesScene })),
  ),
  CapacitorNetworkScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/capacitor-network-scene").then((m) => ({ default: m.CapacitorNetworkScene })),
  ),
  CapacitorSmoothingScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/capacitor-smoothing-scene").then((m) => ({ default: m.CapacitorSmoothingScene })),
  ),
  LeydenJarChargingScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/leyden-jar-charging-scene").then((m) => ({ default: m.LeydenJarChargingScene })),
  ),
  LeydenBatteryScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/leyden-battery-scene").then((m) => ({ default: m.LeydenBatteryScene })),
  ),
  FaradPlatesScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/farad-plates-scene").then((m) => ({ default: m.FaradPlatesScene })),
  ),
  FaradTankScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/farad-tank-scene").then((m) => ({ default: m.FaradTankScene })),
  ),
  BallFieldEnergyScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/ball-field-energy-scene").then((m) => ({ default: m.BallFieldEnergyScene })),
  ),
  CapacitorTimerScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/capacitor-timer-scene").then((m) => ({ default: m.CapacitorTimerScene })),
  ),

  // EM §02 — dielectrics-and-the-d-field
  DFieldFreeChargeScene: lazyScene(() =>
    import("@/components/physics/d-field-free-charge-scene").then((m) => ({ default: m.DFieldFreeChargeScene })),
  ),
  DielectricCapacitorScene: lazyScene(() =>
    import("@/components/physics/dielectric-capacitor-scene").then((m) => ({ default: m.DielectricCapacitorScene })),
  ),
  DVsEDifferenceScene: lazyScene(() =>
    import("@/components/physics/d-vs-e-difference-scene").then((m) => ({ default: m.DVsEDifferenceScene })),
  ),

  // EM §02 — boundary-conditions-at-interfaces
  BoundaryEFieldScene: lazyScene(() =>
    import("@/components/physics/boundary-e-field-scene").then((m) => ({ default: m.BoundaryEFieldScene })),
  ),
  BoundaryDFieldScene: lazyScene(() =>
    import("@/components/physics/boundary-d-field-scene").then((m) => ({ default: m.BoundaryDFieldScene })),
  ),
  DielectricRefractionScene: lazyScene(() =>
    import("@/components/physics/dielectric-refraction-scene").then((m) => ({ default: m.DielectricRefractionScene })),
  ),

  // EM §02 — piezo-and-ferroelectricity
  PiezoCrystalScene: lazyScene(() =>
    import("@/components/physics/piezo-crystal-scene").then((m) => ({ default: m.PiezoCrystalScene })),
  ),
  FerroelectricHysteresisScene: lazyScene(() =>
    import("@/components/physics/ferroelectric-hysteresis-scene").then((m) => ({ default: m.FerroelectricHysteresisScene })),
  ),
  DomainSwitchingScene: lazyScene(() =>
    import("@/components/physics/domain-switching-scene").then((m) => ({ default: m.DomainSwitchingScene })),
  ),

  // EM §03 — the-lorentz-force (money shot)
  LorentzTrajectoryScene: lazyScene(() =>
    import("@/components/physics/lorentz-trajectory-scene").then((m) => ({ default: m.LorentzTrajectoryScene })),
  ),
  VelocitySelectorScene: lazyScene(() =>
    import("@/components/physics/velocity-selector-scene").then((m) => ({ default: m.VelocitySelectorScene })),
  ),
  CyclotronScene: lazyScene(() =>
    import("@/components/physics/cyclotron-scene").then((m) => ({ default: m.CyclotronScene })),
  ),

  // EM §03 — biot-savart-law
  WireSegmentFieldScene: lazyScene(() =>
    import("@/components/physics/wire-segment-field-scene").then((m) => ({ default: m.WireSegmentFieldScene })),
  ),
  LoopFieldScene: lazyScene(() =>
    import("@/components/physics/loop-field-scene").then((m) => ({ default: m.LoopFieldScene })),
  ),
  StraightWireFieldScene: lazyScene(() =>
    import("@/components/physics/straight-wire-field-scene").then((m) => ({ default: m.StraightWireFieldScene })),
  ),

  // EM §03 — amperes-law
  AmpereLoopWireScene: lazyScene(() =>
    import("@/components/physics/ampere-loop-wire-scene").then((m) => ({ default: m.AmpereLoopWireScene })),
  ),
  ElectronPumpScene: lazyScene(() =>
    import("@/components/physics/electron-pump-scene").then((m) => ({ default: m.ElectronPumpScene })),
  ),
  ParallelWiresScene: lazyScene(() =>
    import("@/components/physics/parallel-wires-scene").then((m) => ({ default: m.ParallelWiresScene })),
  ),
  RoundConductorFieldScene: lazyScene(() =>
    import("@/components/physics/round-conductor-field-scene").then((m) => ({ default: m.RoundConductorFieldScene })),
  ),
  SolenoidFieldScene: lazyScene(() =>
    import("@/components/physics/solenoid-field-scene").then((m) => ({ default: m.SolenoidFieldScene })),
  ),
  ToroidFieldScene: lazyScene(() =>
    import("@/components/physics/toroid-field-scene").then((m) => ({ default: m.ToroidFieldScene })),
  ),

  // EM §03 — the-vector-potential
  VectorPotentialScene: lazyScene(() =>
    import("@/components/physics/vector-potential-scene").then((m) => ({ default: m.VectorPotentialScene })),
  ),
  GaugeFreedomScene: lazyScene(() =>
    import("@/components/physics/gauge-freedom-scene").then((m) => ({ default: m.GaugeFreedomScene })),
  ),
  ASourceCurrentScene: lazyScene(() =>
    import("@/components/physics/a-source-current-scene").then((m) => ({ default: m.ASourceCurrentScene })),
  ),

  // EM §03 — magnetic-dipoles
  DipoleTorqueScene: lazyScene(() =>
    import("@/components/physics/dipole-torque-scene").then((m) => ({ default: m.DipoleTorqueScene })),
  ),
  CompassScene: lazyScene(() =>
    import("@/components/physics/compass-scene").then((m) => ({ default: m.CompassScene })),
  ),
  MagneticDipoleFieldScene: lazyScene(() =>
    import("@/components/physics/magnetic-dipole-field-scene").then((m) => ({ default: m.MagneticDipoleFieldScene })),
  ),

  // EM §04 — magnetization-and-the-h-field
  MagnetizationVectorsScene: lazyScene(() =>
    import("@/components/physics/magnetization-vectors-scene").then((m) => ({ default: m.MagnetizationVectorsScene })),
  ),
  HVsBFieldScene: lazyScene(() =>
    import("@/components/physics/h-vs-b-field-scene").then((m) => ({ default: m.HVsBFieldScene })),
  ),
  ChiVsTemperatureScene: lazyScene(() =>
    import("@/components/physics/chi-vs-temperature-scene").then((m) => ({ default: m.ChiVsTemperatureScene })),
  ),

  // EM §04 — dia-and-paramagnetism
  OrbitalResponseScene: lazyScene(() =>
    import("@/components/physics/orbital-response-scene").then((m) => ({ default: m.OrbitalResponseScene })),
  ),
  ParamagnetAlignmentScene: lazyScene(() =>
    import("@/components/physics/paramagnet-alignment-scene").then((m) => ({ default: m.ParamagnetAlignmentScene })),
  ),
  SusceptibilitySpectrumScene: lazyScene(() =>
    import("@/components/physics/susceptibility-spectrum-scene").then((m) => ({ default: m.SusceptibilitySpectrumScene })),
  ),

  // EM §04 — ferromagnetism-and-hysteresis (money shot)
  HysteresisDomainScene: lazyScene(() =>
    import("@/components/physics/hysteresis-domain-scene").then((m) => ({ default: m.HysteresisDomainScene })),
  ),
  CurieTransitionScene: lazyScene(() =>
    import("@/components/physics/curie-transition-scene").then((m) => ({ default: m.CurieTransitionScene })),
  ),
  DomainWallMotionScene: lazyScene(() =>
    import("@/components/physics/domain-wall-motion-scene").then((m) => ({ default: m.DomainWallMotionScene })),
  ),

  // EM §04 — superconductivity-and-meissner
  MeissnerExpulsionScene: lazyScene(() =>
    import("@/components/physics/meissner-expulsion-scene").then((m) => ({ default: m.MeissnerExpulsionScene })),
  ),
  LevitationScene: lazyScene(() =>
    import("@/components/physics/levitation-scene").then((m) => ({ default: m.LevitationScene })),
  ),
  CriticalTemperatureScene: lazyScene(() =>
    import("@/components/physics/critical-temperature-scene").then((m) => ({ default: m.CriticalTemperatureScene })),
  ),

  // EM §05 — faradays-law
  MagnetThroughCoilScene: lazyScene(() =>
    import("@/components/physics/magnet-through-coil-scene").then((m) => ({ default: m.MagnetThroughCoilScene })),
  ),
  FluxChangeAreaScene: lazyScene(() =>
    import("@/components/physics/flux-change-area-scene").then((m) => ({ default: m.FluxChangeAreaScene })),
  ),
  FaradayDiskScene: lazyScene(() =>
    import("@/components/physics/faraday-disk-scene").then((m) => ({ default: m.FaradayDiskScene })),
  ),

  // EM §05 — lenz-law-and-motional-emf
  LenzOppositionScene: lazyScene(() =>
    import("@/components/physics/lenz-opposition-scene").then((m) => ({ default: m.LenzOppositionScene })),
  ),
  SlidingRodEmfScene: lazyScene(() =>
    import("@/components/physics/sliding-rod-emf-scene").then((m) => ({ default: m.SlidingRodEmfScene })),
  ),
  JumpingRingScene: lazyScene(() =>
    import("@/components/physics/jumping-ring-scene").then((m) => ({ default: m.JumpingRingScene })),
  ),

  // EM §05 — self-and-mutual-inductance
  InductorCurrentBuildupScene: lazyScene(() =>
    import("@/components/physics/inductor-current-buildup-scene").then((m) => ({ default: m.InductorCurrentBuildupScene })),
  ),
  MutualInductionScene: lazyScene(() =>
    import("@/components/physics/mutual-induction-scene").then((m) => ({ default: m.MutualInductionScene })),
  ),
  RLTimeConstantScene: lazyScene(() =>
    import("@/components/physics/rl-time-constant-scene").then((m) => ({ default: m.RLTimeConstantScene })),
  ),

  // EM §05 — energy-in-magnetic-fields
  MagneticEnergyDensityScene: lazyScene(() =>
    import("@/components/physics/magnetic-energy-density-scene").then((m) => ({ default: m.MagneticEnergyDensityScene })),
  ),
  InductorEnergyRampScene: lazyScene(() =>
    import("@/components/physics/inductor-energy-ramp-scene").then((m) => ({ default: m.InductorEnergyRampScene })),
  ),
  CapacitorVsInductorScene: lazyScene(() =>
    import("@/components/physics/capacitor-vs-inductor-scene").then((m) => ({ default: m.CapacitorVsInductorScene })),
  ),

  // EM §05 — eddy-currents (money shot)
  MagnetThroughTubeScene: lazyScene(() =>
    import("@/components/physics/magnet-through-tube-scene").then((m) => ({ default: m.MagnetThroughTubeScene })),
  ),
  InductionHeatingScene: lazyScene(() =>
    import("@/components/physics/induction-heating-scene").then((m) => ({ default: m.InductionHeatingScene })),
  ),
  MagneticBrakeScene: lazyScene(() =>
    import("@/components/physics/magnetic-brake-scene").then((m) => ({ default: m.MagneticBrakeScene })),
  ),

  // EM §06 — dc-circuits-and-kirchhoff
  ResistorLadderScene: lazyScene(() =>
    import("@/components/physics/resistor-ladder-scene").then((m) => ({ default: m.ResistorLadderScene })),
  ),
  NodeLoopLawScene: lazyScene(() =>
    import("@/components/physics/node-loop-law-scene").then((m) => ({ default: m.NodeLoopLawScene })),
  ),
  VoltageDividerScene: lazyScene(() =>
    import("@/components/physics/voltage-divider-scene").then((m) => ({ default: m.VoltageDividerScene })),
  ),

  // EM §06 — rc-circuits
  RcChargingScene: lazyScene(() =>
    import("@/components/physics/rc-charging-scene").then((m) => ({ default: m.RcChargingScene })),
  ),
  RcDischargingScene: lazyScene(() =>
    import("@/components/physics/rc-discharging-scene").then((m) => ({ default: m.RcDischargingScene })),
  ),
  RcTimeConstantScene: lazyScene(() =>
    import("@/components/physics/rc-time-constant-scene").then((m) => ({ default: m.RcTimeConstantScene })),
  ),

  // EM §06 — rl-circuits
  RlRampScene: lazyScene(() =>
    import("@/components/physics/rl-ramp-scene").then((m) => ({ default: m.RlRampScene })),
  ),
  RlDecayScene: lazyScene(() =>
    import("@/components/physics/rl-decay-scene").then((m) => ({ default: m.RlDecayScene })),
  ),
  RlFlybackScene: lazyScene(() =>
    import("@/components/physics/rl-flyback-scene").then((m) => ({ default: m.RlFlybackScene })),
  ),

  // EM §06 — rlc-circuits-and-resonance
  RlcResonanceScene: lazyScene(() =>
    import("@/components/physics/rlc-resonance-scene").then((m) => ({ default: m.RlcResonanceScene })),
  ),
  QFactorScene: lazyScene(() =>
    import("@/components/physics/q-factor-scene").then((m) => ({ default: m.QFactorScene })),
  ),
  RlcBandpassScene: lazyScene(() =>
    import("@/components/physics/rlc-bandpass-scene").then((m) => ({ default: m.RlcBandpassScene })),
  ),

  // EM §06 — ac-circuits-and-phasors
  PhasorDiagramScene: lazyScene(() =>
    import("@/components/physics/phasor-diagram-scene").then((m) => ({ default: m.PhasorDiagramScene })),
  ),
  ImpedanceTriangleScene: lazyScene(() =>
    import("@/components/physics/impedance-triangle-scene").then((m) => ({ default: m.ImpedanceTriangleScene })),
  ),
  PowerFactorScene: lazyScene(() =>
    import("@/components/physics/power-factor-scene").then((m) => ({ default: m.PowerFactorScene })),
  ),

  // EM §06 — transformers
  TransformerCouplingScene: lazyScene(() =>
    import("@/components/physics/transformer-coupling-scene").then((m) => ({ default: m.TransformerCouplingScene })),
  ),
  TurnsRatioScene: lazyScene(() =>
    import("@/components/physics/turns-ratio-scene").then((m) => ({ default: m.TurnsRatioScene })),
  ),
  PowerTransmissionScene: lazyScene(() =>
    import("@/components/physics/power-transmission-scene").then((m) => ({ default: m.PowerTransmissionScene })),
  ),

  // EM §06 — transmission-lines
  TlDistributedScene: lazyScene(() =>
    import("@/components/physics/tl-distributed-scene").then((m) => ({ default: m.TlDistributedScene })),
  ),
  ReflectionCoefficientScene: lazyScene(() =>
    import("@/components/physics/reflection-coefficient-scene").then((m) => ({ default: m.ReflectionCoefficientScene })),
  ),
  StandingWaveRatioScene: lazyScene(() =>
    import("@/components/physics/standing-wave-ratio-scene").then((m) => ({ default: m.StandingWaveRatioScene })),
  ),

  // EM §07 — displacement-current
  AmpereSurfaceMorphScene: lazyScene(() =>
    import("@/components/physics/ampere-surface-morph-scene").then((m) => ({ default: m.AmpereSurfaceMorphScene })),
  ),
  DisplacementFieldBuildupScene: lazyScene(() =>
    import("@/components/physics/displacement-field-buildup-scene").then((m) => ({ default: m.DisplacementFieldBuildupScene })),
  ),
  CapacitorCurrentContinuityScene: lazyScene(() =>
    import("@/components/physics/capacitor-current-continuity-scene").then((m) => ({ default: m.CapacitorCurrentContinuityScene })),
  ),

  // EM §07 — the-four-equations
  MaxwellTableScene: lazyScene(() =>
    import("@/components/physics/maxwell-table-scene").then((m) => ({ default: m.MaxwellTableScene })),
  ),
  IntegralVsDifferentialScene: lazyScene(() =>
    import("@/components/physics/integral-vs-differential-scene").then((m) => ({ default: m.IntegralVsDifferentialScene })),
  ),
  SourceSinkFieldScene: lazyScene(() =>
    import("@/components/physics/source-sink-field-scene").then((m) => ({ default: m.SourceSinkFieldScene })),
  ),

  // EM §07 — gauge-freedom-and-potentials
  GaugeTransformScene: lazyScene(() =>
    import("@/components/physics/gauge-transform-scene").then((m) => ({ default: m.GaugeTransformScene })),
  ),
  LorenzVsCoulombGaugeScene: lazyScene(() =>
    import("@/components/physics/lorenz-vs-coulomb-gauge-scene").then((m) => ({ default: m.LorenzVsCoulombGaugeScene })),
  ),
  PotentialFreedomScene: lazyScene(() =>
    import("@/components/physics/potential-freedom-scene").then((m) => ({ default: m.PotentialFreedomScene })),
  ),

  // EM §07 — the-poynting-vector
  PoyntingFlowScene: lazyScene(() =>
    import("@/components/physics/poynting-flow-scene").then((m) => ({ default: m.PoyntingFlowScene })),
  ),
  CoaxEnergyFlowScene: lazyScene(() =>
    import("@/components/physics/coax-energy-flow-scene").then((m) => ({ default: m.CoaxEnergyFlowScene })),
  ),
  AntennaRadiationPatternScene: lazyScene(() =>
    import("@/components/physics/antenna-radiation-pattern-scene").then((m) => ({ default: m.AntennaRadiationPatternScene })),
  ),

  // EM §07 — maxwell-stress-tensor
  StressTensorFacesScene: lazyScene(() =>
    import("@/components/physics/stress-tensor-faces-scene").then((m) => ({ default: m.StressTensorFacesScene })),
  ),
  FieldPressureScene: lazyScene(() =>
    import("@/components/physics/field-pressure-scene").then((m) => ({ default: m.FieldPressureScene })),
  ),
  FieldMomentumScene: lazyScene(() =>
    import("@/components/physics/field-momentum-scene").then((m) => ({ default: m.FieldMomentumScene })),
  ),

  // EM §09 — fresnel-equations
  FresnelCurvesScene: lazyScene(() =>
    import("@/components/physics/fresnel-curves-scene").then((m) => ({ default: m.FresnelCurvesScene })),
  ),
  BrewsterAngleScene: lazyScene(() =>
    import("@/components/physics/brewster-angle-scene").then((m) => ({ default: m.BrewsterAngleScene })),
  ),
  WaterGlassScene: lazyScene(() =>
    import("@/components/physics/water-glass-scene").then((m) => ({ default: m.WaterGlassScene })),
  ),

  // EM §09 — diffraction-and-the-double-slit
  DoubleSlitBuildupScene: lazyScene(() =>
    import("@/components/physics/double-slit-buildup-scene").then((m) => ({ default: m.DoubleSlitBuildupScene })),
  ),
  SingleSlitScene: lazyScene(() =>
    import("@/components/physics/single-slit-scene").then((m) => ({ default: m.SingleSlitScene })),
  ),
  DiffractionGratingScene: lazyScene(() =>
    import("@/components/physics/diffraction-grating-scene").then((m) => ({ default: m.DiffractionGratingScene })),
  ),

  // EM §09 — polarization-phenomena
  MalusLawScene: lazyScene(() =>
    import("@/components/physics/malus-law-scene").then((m) => ({ default: m.MalusLawScene })),
  ),
  BrewsterAngleDemoScene: lazyScene(() =>
    import("@/components/physics/brewster-angle-demo-scene").then((m) => ({ default: m.BrewsterAngleDemoScene })),
  ),
  CalciteBirefringenceScene: lazyScene(() =>
    import("@/components/physics/calcite-birefringence-scene").then((m) => ({ default: m.CalciteBirefringenceScene })),
  ),

  // EM §08 — deriving-the-em-wave-equation
  MaxwellFourLinesScene: lazyScene(() =>
    import("@/components/physics/maxwell-four-lines-scene").then((m) => ({ default: m.MaxwellFourLinesScene })),
  ),
  VacuumWaveScene: lazyScene(() =>
    import("@/components/physics/vacuum-wave-scene").then((m) => ({ default: m.VacuumWaveScene })),
  ),
  SpeedMeasurementScene: lazyScene(() =>
    import("@/components/physics/speed-measurement-scene").then((m) => ({ default: m.SpeedMeasurementScene })),
  ),

  // EM §08 — plane-waves-and-polarization
  PolarizationMorphScene: lazyScene(() =>
    import("@/components/physics/polarization-morph-scene").then((m) => ({ default: m.PolarizationMorphScene })),
  ),
  PolarizationAxisScene: lazyScene(() =>
    import("@/components/physics/polarization-axis-scene").then((m) => ({ default: m.PolarizationAxisScene })),
  ),
  JonesVectorsScene: lazyScene(() =>
    import("@/components/physics/jones-vectors-scene").then((m) => ({ default: m.JonesVectorsScene })),
  ),

  // EM §08 — radiation-pressure
  PhotonMomentumScene: lazyScene(() =>
    import("@/components/physics/photon-momentum-scene").then((m) => ({ default: m.PhotonMomentumScene })),
  ),
  SolarSailScene: lazyScene(() =>
    import("@/components/physics/solar-sail-scene").then((m) => ({ default: m.SolarSailScene })),
  ),
  NicholsRadiometerScene: lazyScene(() =>
    import("@/components/physics/nichols-radiometer-scene").then((m) => ({ default: m.NicholsRadiometerScene })),
  ),

  // EM §08 — the-electromagnetic-spectrum
  SpectrumBandsScene: lazyScene(() =>
    import("@/components/physics/spectrum-bands-scene").then((m) => ({ default: m.SpectrumBandsScene })),
  ),
  FraunhoferLinesScene: lazyScene(() =>
    import("@/components/physics/fraunhofer-lines-scene").then((m) => ({ default: m.FraunhoferLinesScene })),
  ),
  VisibleBandZoomScene: lazyScene(() =>
    import("@/components/physics/visible-band-zoom-scene").then((m) => ({ default: m.VisibleBandZoomScene })),
  ),

  // EM §09 — index-of-refraction
  MediumDelayScene: lazyScene(() =>
    import("@/components/physics/medium-delay-scene").then((m) => ({ default: m.MediumDelayScene })),
  ),
  DispersionTableScene: lazyScene(() =>
    import("@/components/physics/dispersion-table-scene").then((m) => ({ default: m.DispersionTableScene })),
  ),
  GroupVsPhaseScene: lazyScene(() =>
    import("@/components/physics/group-vs-phase-scene").then((m) => ({ default: m.GroupVsPhaseScene })),
  ),

  // EM §09 — skin-depth-in-conductors
  SkinDepthDecayScene: lazyScene(() =>
    import("@/components/physics/skin-depth-decay-scene").then((m) => ({ default: m.SkinDepthDecayScene })),
  ),
  CrossSectionScene: lazyScene(() =>
    import("@/components/physics/cross-section-scene").then((m) => ({ default: m.CrossSectionScene })),
  ),
  CoaxSkinEffectScene: lazyScene(() =>
    import("@/components/physics/coax-skin-effect-scene").then((m) => ({ default: m.CoaxSkinEffectScene })),
  ),

  // EM §09 — total-internal-reflection
  CriticalAngleScene: lazyScene(() =>
    import("@/components/physics/critical-angle-scene").then((m) => ({ default: m.CriticalAngleScene })),
  ),
  FiberOpticTIRScene: lazyScene(() =>
    import("@/components/physics/fiber-optic-tir-scene").then((m) => ({ default: m.FiberOpticTIRScene })),
  ),
  EvanescentWaveScene: lazyScene(() =>
    import("@/components/physics/evanescent-wave-scene").then((m) => ({ default: m.EvanescentWaveScene })),
  ),

  // EM §09 — optical-dispersion
  PrismSpectrumScene: lazyScene(() =>
    import("@/components/physics/prism-spectrum-scene").then((m) => ({ default: m.PrismSpectrumScene })),
  ),
  RainbowFormationScene: lazyScene(() =>
    import("@/components/physics/rainbow-formation-scene").then((m) => ({ default: m.RainbowFormationScene })),
  ),
  AnomalousDispersionScene: lazyScene(() =>
    import("@/components/physics/anomalous-dispersion-scene").then((m) => ({ default: m.AnomalousDispersionScene })),
  ),
  FastLightPulseScene: lazyScene(() =>
    import("@/components/physics/fast-light-pulse-scene").then((m) => ({ default: m.FastLightPulseScene })),
  ),
  AchromatScene: lazyScene(() =>
    import("@/components/physics/achromat-scene").then((m) => ({ default: m.AchromatScene })),
  ),
  AbbeDiagramScene: lazyScene(() =>
    import("@/components/physics/abbe-diagram-scene").then((m) => ({ default: m.AbbeDiagramScene })),
  ),

  // EM §09 — geometric-optics
  FermatPathTimeScene: lazyScene(() =>
    import("@/components/physics/fermat-path-time-scene").then((m) => ({ default: m.FermatPathTimeScene })),
  ),
  ThinLensRayDiagramScene: lazyScene(() =>
    import("@/components/physics/thin-lens-ray-diagram-scene").then((m) => ({ default: m.ThinLensRayDiagramScene })),
  ),
  ConcaveMirrorScene: lazyScene(() =>
    import("@/components/physics/concave-mirror-scene").then((m) => ({ default: m.ConcaveMirrorScene })),
  ),

  // EM §09 — interference
  TwoSourceInterferenceScene: lazyScene(() =>
    import("@/components/physics/two-source-interference-scene").then((m) => ({ default: m.TwoSourceInterferenceScene })),
  ),
  NewtonsRingsScene: lazyScene(() =>
    import("@/components/physics/newtons-rings-scene").then((m) => ({ default: m.NewtonsRingsScene })),
  ),
  ThinFilmScene: lazyScene(() =>
    import("@/components/physics/thin-film-scene").then((m) => ({ default: m.ThinFilmScene })),
  ),

  // EM §09 — waveguides-and-fibers
  StepIndexFiberScene: lazyScene(() =>
    import("@/components/physics/step-index-fiber-scene").then((m) => ({ default: m.StepIndexFiberScene })),
  ),
  NumericalApertureScene: lazyScene(() =>
    import("@/components/physics/numerical-aperture-scene").then((m) => ({ default: m.NumericalApertureScene })),
  ),
  TelecomBandScene: lazyScene(() =>
    import("@/components/physics/telecom-band-scene").then((m) => ({ default: m.TelecomBandScene })),
  ),

  // EM §10 — larmor-formula
  LarmorRadiationLobeScene: lazyScene(() =>
    import("@/components/physics/larmor-radiation-lobe-scene").then((m) => ({ default: m.LarmorRadiationLobeScene })),
  ),
  LarmorPowerVsAccelerationScene: lazyScene(() =>
    import("@/components/physics/larmor-power-vs-acceleration-scene").then((m) => ({ default: m.LarmorPowerVsAccelerationScene })),
  ),
  LarmorRelativisticComparisonScene: lazyScene(() =>
    import("@/components/physics/larmor-relativistic-comparison-scene").then((m) => ({ default: m.LarmorRelativisticComparisonScene })),
  ),

  // EM §10 — electric-dipole-radiation
  DipoleFieldLinesScene: lazyScene(() =>
    import("@/components/physics/dipole-field-lines-scene").then((m) => ({ default: m.DipoleFieldLinesScene })),
  ),
  NearFarFieldTransitionScene: lazyScene(() =>
    import("@/components/physics/near-far-field-transition-scene").then((m) => ({ default: m.NearFarFieldTransitionScene })),
  ),
  DipolePolarPatternScene: lazyScene(() =>
    import("@/components/physics/dipole-polar-pattern-scene").then((m) => ({ default: m.DipolePolarPatternScene })),
  ),

  // EM §10 — antennas-and-radio
  Hertz1888ApparatusScene: lazyScene(() =>
    import("@/components/physics/hertz-1888-apparatus-scene").then((m) => ({ default: m.Hertz1888ApparatusScene })),
  ),
  HalfWaveDipolePatternScene: lazyScene(() =>
    import("@/components/physics/half-wave-dipole-pattern-scene").then((m) => ({ default: m.HalfWaveDipolePatternScene })),
  ),
  RadioPathLossScene: lazyScene(() =>
    import("@/components/physics/radio-path-loss-scene").then((m) => ({ default: m.RadioPathLossScene })),
  ),

  // EM §10 — synchrotron-radiation
  SynchrotronTangentConeScene: lazyScene(() =>
    import("@/components/physics/synchrotron-tangent-cone-scene").then((m) => ({ default: m.SynchrotronTangentConeScene })),
  ),
  SynchrotronSpectrumScene: lazyScene(() =>
    import("@/components/physics/synchrotron-spectrum-scene").then((m) => ({ default: m.SynchrotronSpectrumScene })),
  ),
  RelativisticBeamingScene: lazyScene(() =>
    import("@/components/physics/relativistic-beaming-scene").then((m) => ({ default: m.RelativisticBeamingScene })),
  ),

  // EM §10 — bremsstrahlung
  CoulombDeflectionScene: lazyScene(() =>
    import("@/components/physics/coulomb-deflection-scene").then((m) => ({ default: m.CoulombDeflectionScene })),
  ),
  ContinuousXraySpectrumScene: lazyScene(() =>
    import("@/components/physics/continuous-xray-spectrum-scene").then((m) => ({ default: m.ContinuousXraySpectrumScene })),
  ),
  ThickTargetShapeScene: lazyScene(() =>
    import("@/components/physics/thick-target-shape-scene").then((m) => ({ default: m.ThickTargetShapeScene })),
  ),

  // EM §10 — radiation-reaction
  AbrahamLorentzPhaseScene: lazyScene(() =>
    import("@/components/physics/abraham-lorentz-phase-scene").then((m) => ({ default: m.AbrahamLorentzPhaseScene })),
  ),
  RunawayVsReducedOrderScene: lazyScene(() =>
    import("@/components/physics/runaway-vs-reduced-order-scene").then((m) => ({ default: m.RunawayVsReducedOrderScene })),
  ),
  RadiationReactionTimescaleScene: lazyScene(() =>
    import("@/components/physics/radiation-reaction-timescale-scene").then((m) => ({ default: m.RadiationReactionTimescaleScene })),
  ),
  // EM §11 — charge-invariance
  BoostedChargeCountingScene: lazyScene(() =>
    import("@/components/physics/boosted-charge-counting-scene").then((m) => ({ default: m.BoostedChargeCountingScene })),
  ),
  WeberKohlrauschCScene: lazyScene(() =>
    import("@/components/physics/weber-kohlrausch-c-scene").then((m) => ({ default: m.WeberKohlrauschCScene })),
  ),
  FourCurrentFluxScene: lazyScene(() =>
    import("@/components/physics/four-current-flux-scene").then((m) => ({ default: m.FourCurrentFluxScene })),
  ),
  // EM §11 — e-and-b-under-lorentz
  BoostMixingEBScene: lazyScene(() =>
    import("@/components/physics/boost-mixing-e-b-scene").then((m) => ({ default: m.BoostMixingEBScene })),
  ),
  LorentzInvariantsScene: lazyScene(() =>
    import("@/components/physics/lorentz-invariants-scene").then((m) => ({ default: m.LorentzInvariantsScene })),
  ),
  PureEBecomesEBScene: lazyScene(() =>
    import("@/components/physics/pure-e-becomes-eb-scene").then((m) => ({ default: m.PureEBecomesEBScene })),
  ),
  // EM §11 — the-electromagnetic-field-tensor
  FieldTensorGridScene: lazyScene(() =>
    import("@/components/physics/field-tensor-grid-scene").then((m) => ({ default: m.FieldTensorGridScene })),
  ),
  DualTensorSwapScene: lazyScene(() =>
    import("@/components/physics/dual-tensor-swap-scene").then((m) => ({ default: m.DualTensorSwapScene })),
  ),
  TensorRecoversMaxwellScene: lazyScene(() =>
    import("@/components/physics/tensor-recovers-maxwell-scene").then((m) => ({ default: m.TensorRecoversMaxwellScene })),
  ),
  // EM §11 — magnetism-as-relativistic-electrostatics
  TwoWireLabFrameScene: lazyScene(() =>
    import("@/components/physics/two-wire-lab-frame-scene").then((m) => ({ default: m.TwoWireLabFrameScene })),
  ),
  TwoWireElectronFrameScene: lazyScene(() =>
    import("@/components/physics/two-wire-electron-frame-scene").then((m) => ({ default: m.TwoWireElectronFrameScene })),
  ),
  ForceEquivalenceReadoutScene: lazyScene(() =>
    import("@/components/physics/force-equivalence-readout-scene").then((m) => ({ default: m.ForceEquivalenceReadoutScene })),
  ),
  // EM §11 — four-potential-and-em-lagrangian
  FourPotentialComponentsScene: lazyScene(() =>
    import("@/components/physics/four-potential-components-scene").then((m) => ({ default: m.FourPotentialComponentsScene })),
  ),
  LagrangianActionScene: lazyScene(() =>
    import("@/components/physics/lagrangian-action-scene").then((m) => ({ default: m.LagrangianActionScene })),
  ),
  NoetherChargeConservationScene: lazyScene(() =>
    import("@/components/physics/noether-charge-conservation-scene").then((m) => ({ default: m.NoetherChargeConservationScene })),
  ),
  // EM §12 — gauge-theory-origins
  U1PhaseRotationScene: lazyScene(() =>
    import("@/components/physics/u1-phase-rotation-scene").then((m) => ({ default: m.U1PhaseRotationScene })),
  ),
  GaugeSymmetryToConservationScene: lazyScene(() =>
    import("@/components/physics/gauge-symmetry-to-conservation-scene").then((m) => ({ default: m.GaugeSymmetryToConservationScene })),
  ),
  NonAbelianGestureScene: lazyScene(() =>
    import("@/components/physics/non-abelian-gesture-scene").then((m) => ({ default: m.NonAbelianGestureScene })),
  ),
  // EM §12 — aharonov-bohm-effect
  TwoSlitWithSolenoidScene: lazyScene(() =>
    import("@/components/physics/two-slit-with-solenoid-scene").then((m) => ({ default: m.TwoSlitWithSolenoidScene })),
  ),
  FluxPhaseShiftFringesScene: lazyScene(() =>
    import("@/components/physics/flux-phase-shift-fringes-scene").then((m) => ({ default: m.FluxPhaseShiftFringesScene })),
  ),
  FieldFreeElectronPathsScene: lazyScene(() =>
    import("@/components/physics/field-free-electron-paths-scene").then((m) => ({ default: m.FieldFreeElectronPathsScene })),
  ),
  TonomuraRingScene: lazyScene(() =>
    import("@/components/physics/tonomura-ring-scene").then((m) => ({ default: m.TonomuraRingScene })),
  ),
  // EM §12 — magnetic-monopoles-and-duality
  DualTensorAndMonopoleSourceScene: lazyScene(() =>
    import("@/components/physics/dual-tensor-and-monopole-source-scene").then((m) => ({ default: m.DualTensorAndMonopoleSourceScene })),
  ),
  DiracQuantizationConditionScene: lazyScene(() =>
    import("@/components/physics/dirac-quantization-condition-scene").then((m) => ({ default: m.DiracQuantizationConditionScene })),
  ),
  DualMaxwellSymmetryScene: lazyScene(() =>
    import("@/components/physics/dual-maxwell-symmetry-scene").then((m) => ({ default: m.DualMaxwellSymmetryScene })),
  ),
  // EM §12 — classical-limit-of-qed
  CoherentStatePoissonScene: lazyScene(() =>
    import("@/components/physics/coherent-state-poisson-scene").then((m) => ({ default: m.CoherentStatePoissonScene })),
  ),
  PhotonNumberToClassicalFieldScene: lazyScene(() =>
    import("@/components/physics/photon-number-to-classical-field-scene").then((m) => ({ default: m.PhotonNumberToClassicalFieldScene })),
  ),
  RunningCouplingAndCorrectionsScene: lazyScene(() =>
    import("@/components/physics/running-coupling-and-corrections-scene").then((m) => ({ default: m.RunningCouplingAndCorrectionsScene })),
  ),
  // RT §01 — galilean-relativity
  ShipCabinDropScene: lazyScene(() =>
    import("@/components/physics/galilean-relativity/ship-cabin-drop-scene").then((m) => ({ default: m.ShipCabinDropScene })),
  ),
  GalileanBoatScene: lazyScene(() =>
    import("@/components/physics/galilean-relativity/galilean-boat-scene").then((m) => ({ default: m.GalileanBoatScene })),
  ),
  MaxwellNotGalileanScene: lazyScene(() =>
    import("@/components/physics/galilean-relativity/maxwell-not-galilean-scene").then((m) => ({ default: m.MaxwellNotGalileanScene })),
  ),
  InertialFramesScene: lazyScene(() =>
    import("@/components/physics/galilean-relativity/inertial-frames-scene").then((m) => ({ default: m.InertialFramesScene })),
  ),
  // RT §01 — maxwell-and-the-speed-of-light
  FizeauWheelScene: lazyScene(() =>
    import("@/components/physics/maxwell-and-the-speed-of-light/fizeau-wheel-scene").then((m) => ({ default: m.FizeauWheelScene })),
  ),
  CFromMuEpsilonScene: lazyScene(() =>
    import("@/components/physics/maxwell-and-the-speed-of-light/c-from-mu-epsilon-scene").then((m) => ({ default: m.CFromMuEpsilonScene })),
  ),
  FoucaultRotatingMirrorScene: lazyScene(() =>
    import("@/components/physics/maxwell-and-the-speed-of-light/foucault-rotating-mirror-scene").then((m) => ({ default: m.FoucaultRotatingMirrorScene })),
  ),
  HertzSparkGapScene: lazyScene(() =>
    import("@/components/physics/maxwell-and-the-speed-of-light/hertz-spark-gap-scene").then((m) => ({ default: m.HertzSparkGapScene })),
  ),
  // RT §01 — michelson-morley
  InterferometerApparatusScene: lazyScene(() =>
    import("@/components/physics/michelson-morley/interferometer-apparatus-scene").then((m) => ({ default: m.InterferometerApparatusScene })),
  ),
  InterferometerArmsScene: lazyScene(() =>
    import("@/components/physics/michelson-morley/interferometer-arms-scene").then((m) => ({ default: m.InterferometerArmsScene })),
  ),
  FringePredictionVsDataScene: lazyScene(() =>
    import("@/components/physics/michelson-morley/fringe-prediction-vs-data-scene").then((m) => ({ default: m.FringePredictionVsDataScene })),
  ),
  AetherWindAttemptScene: lazyScene(() =>
    import("@/components/physics/michelson-morley/aether-wind-attempt-scene").then((m) => ({ default: m.AetherWindAttemptScene })),
  ),
  // RT §01 — einsteins-two-postulates
  PostulateComparisonScene: lazyScene(() =>
    import("@/components/physics/einsteins-two-postulates/postulate-comparison-scene").then((m) => ({ default: m.PostulateComparisonScene })),
  ),
  LightClockScene: lazyScene(() =>
    import("@/components/physics/einsteins-two-postulates/light-clock-scene").then((m) => ({ default: m.LightClockScene })),
  ),
  Einstein1905PaperScene: lazyScene(() =>
    import("@/components/physics/einsteins-two-postulates/einstein-1905-paper-scene").then((m) => ({ default: m.Einstein1905PaperScene })),
  ),
  PostulatesToGammaScene: lazyScene(() =>
    import("@/components/physics/einsteins-two-postulates/postulates-to-gamma-scene").then((m) => ({ default: m.PostulatesToGammaScene })),
  ),
  // RT §01 — relative-simultaneity
  TrainAndPlatformScene: lazyScene(() =>
    import("@/components/physics/relative-simultaneity/train-and-platform-scene").then((m) => ({ default: m.TrainAndPlatformScene })),
  ),
  TwoFrameLightningScene: lazyScene(() =>
    import("@/components/physics/relative-simultaneity/two-frame-lightning-scene").then((m) => ({ default: m.TwoFrameLightningScene })),
  ),
  SpacetimeDiagramScene: lazyScene(() =>
    import("@/components/physics/relative-simultaneity/spacetime-diagram-scene").then((m) => ({ default: m.SpacetimeDiagramScene })),
  ),
  SimultaneitySliderScene: lazyScene(() =>
    import("@/components/physics/relative-simultaneity/simultaneity-slider-scene").then((m) => ({ default: m.SimultaneitySliderScene })),
  ),
  // RT §02 — time-dilation
  TimeDilationLightClockScene: lazyScene(() =>
    import("@/components/physics/time-dilation/light-clock-scene").then((m) => ({ default: m.TimeDilationLightClockScene })),
  ),
  MuonShowerScene: lazyScene(() =>
    import("@/components/physics/time-dilation/muon-shower-scene").then((m) => ({ default: m.MuonShowerScene })),
  ),
  SpacetimeClockScene: lazyScene(() =>
    import("@/components/physics/time-dilation/spacetime-clock-scene").then((m) => ({ default: m.SpacetimeClockScene })),
  ),
  // RT §02 — length-contraction
  RodContractionScene: lazyScene(() =>
    import("@/components/physics/length-contraction/rod-contraction-scene").then((m) => ({ default: m.RodContractionScene })),
  ),
  MuonFromItsFrameScene: lazyScene(() =>
    import("@/components/physics/length-contraction/muon-from-its-frame-scene").then((m) => ({ default: m.MuonFromItsFrameScene })),
  ),
  GarageParadoxPreviewScene: lazyScene(() =>
    import("@/components/physics/length-contraction/garage-paradox-preview-scene").then((m) => ({ default: m.GarageParadoxPreviewScene })),
  ),
  // RT §02 — the-lorentz-transformation
  GalileanVsLorentzScene: lazyScene(() =>
    import("@/components/physics/the-lorentz-transformation/galilean-vs-lorentz-scene").then((m) => ({ default: m.GalileanVsLorentzScene })),
  ),
  InvariantIntervalScene: lazyScene(() =>
    import("@/components/physics/the-lorentz-transformation/invariant-interval-scene").then((m) => ({ default: m.InvariantIntervalScene })),
  ),
  LorentzMatrixScene: lazyScene(() =>
    import("@/components/physics/the-lorentz-transformation/4x4-matrix-scene").then((m) => ({ default: m.LorentzMatrixScene })),
  ),
  // RT §02 — velocity-addition
  TwoRocketsScene: lazyScene(() =>
    import("@/components/physics/velocity-addition/two-rockets-scene").then((m) => ({ default: m.TwoRocketsScene })),
  ),
  LightFromMovingSourceScene: lazyScene(() =>
    import("@/components/physics/velocity-addition/light-from-moving-source-scene").then((m) => ({ default: m.LightFromMovingSourceScene })),
  ),
  FizeauWaterTubeScene: lazyScene(() =>
    import("@/components/physics/velocity-addition/fizeau-water-tube-scene").then((m) => ({ default: m.FizeauWaterTubeScene })),
  ),
  // RT §02 — relativistic-doppler
  RedshiftBlueshiftScene: lazyScene(() =>
    import("@/components/physics/relativistic-doppler/redshift-blueshift-scene").then((m) => ({ default: m.RedshiftBlueshiftScene })),
  ),
  TransverseDopplerScene: lazyScene(() =>
    import("@/components/physics/relativistic-doppler/transverse-doppler-scene").then((m) => ({ default: m.TransverseDopplerScene })),
  ),
  CosmologicalPreviewScene: lazyScene(() =>
    import("@/components/physics/relativistic-doppler/cosmological-preview-scene").then((m) => ({ default: m.CosmologicalPreviewScene })),
  ),
  // RT §03 — spacetime-diagrams
  MinkowskiAxesScene: lazyScene(() =>
    import("@/components/physics/spacetime-diagrams/minkowski-axes-scene").then((m) => ({ default: m.MinkowskiAxesScene })),
  ),
  WorldlineConstructionScene: lazyScene(() =>
    import("@/components/physics/spacetime-diagrams/worldline-construction-scene").then((m) => ({ default: m.WorldlineConstructionScene })),
  ),
  BoostedFrameScene: lazyScene(() =>
    import("@/components/physics/spacetime-diagrams/boosted-frame-scene").then((m) => ({ default: m.BoostedFrameScene })),
  ),
  // RT §03 — the-invariant-interval
  IntervalScene: lazyScene(() =>
    import("@/components/physics/the-invariant-interval/interval-scene").then((m) => ({ default: m.IntervalScene })),
  ),
  ThreeCasesScene: lazyScene(() =>
    import("@/components/physics/the-invariant-interval/three-cases-scene").then((m) => ({ default: m.ThreeCasesScene })),
  ),
  ProperTimeBarScene: lazyScene(() =>
    import("@/components/physics/the-invariant-interval/proper-time-bar-scene").then((m) => ({ default: m.ProperTimeBarScene })),
  ),
  // RT §03 — light-cones-and-causality
  LightConeScene: lazyScene(() =>
    import("@/components/physics/light-cones-and-causality/light-cone-scene").then((m) => ({ default: m.LightConeScene })),
  ),
  CausalityTiltScene: lazyScene(() =>
    import("@/components/physics/light-cones-and-causality/causality-tilt-scene").then((m) => ({ default: m.CausalityTiltScene })),
  ),
  NoSuperluminalSignalScene: lazyScene(() =>
    import("@/components/physics/light-cones-and-causality/no-superluminal-signal-scene").then((m) => ({ default: m.NoSuperluminalSignalScene })),
  ),
  // RT §03 — four-vectors-and-proper-time
  FourVelocityScene: lazyScene(() =>
    import("@/components/physics/four-vectors-and-proper-time/four-velocity-scene").then((m) => ({ default: m.FourVelocityScene })),
  ),
  ProperTimeIntegralScene: lazyScene(() =>
    import("@/components/physics/four-vectors-and-proper-time/proper-time-integral-scene").then((m) => ({ default: m.ProperTimeIntegralScene })),
  ),
  AlgebraBecomesGeometryScene: lazyScene(() =>
    import("@/components/physics/four-vectors-and-proper-time/algebra-becomes-geometry-scene").then((m) => ({ default: m.AlgebraBecomesGeometryScene })),
  ),
  // RT §03 — the-twin-paradox
  KinkedWorldlineScene: lazyScene(() =>
    import("@/components/physics/the-twin-paradox/kinked-worldline-scene").then((m) => ({ default: m.KinkedWorldlineScene })),
  ),
  WhoAgedLessScene: lazyScene(() =>
    import("@/components/physics/the-twin-paradox/who-aged-less-scene").then((m) => ({ default: m.WhoAgedLessScene })),
  ),
  TheBendIsTheAccelerationScene: lazyScene(() =>
    import("@/components/physics/the-twin-paradox/the-bend-is-the-acceleration-scene").then((m) => ({ default: m.TheBendIsTheAccelerationScene })),
  ),
  // RT §04 — four-momentum
  EnergyMomentumTriangleScene: lazyScene(() =>
    import("@/components/physics/four-momentum/energy-momentum-triangle-scene").then((m) => ({ default: m.EnergyMomentumTriangleScene })),
  ),
  FourMomentumBoostScene: lazyScene(() =>
    import("@/components/physics/four-momentum/four-momentum-boost-scene").then((m) => ({ default: m.FourMomentumBoostScene })),
  ),
  PhotonIsNullScene: lazyScene(() =>
    import("@/components/physics/four-momentum/photon-is-null-scene").then((m) => ({ default: m.PhotonIsNullScene })),
  ),
  // RT §04 — mass-energy-equivalence
  BindingEnergyCurveScene: lazyScene(() =>
    import("@/components/physics/mass-energy-equivalence/binding-energy-curve-scene").then((m) => ({ default: m.BindingEnergyCurveScene })),
  ),
  CoffeeCupScene: lazyScene(() =>
    import("@/components/physics/mass-energy-equivalence/coffee-cup-scene").then((m) => ({ default: m.CoffeeCupScene })),
  ),
  NuclearBalanceScene: lazyScene(() =>
    import("@/components/physics/mass-energy-equivalence/nuclear-balance-scene").then((m) => ({ default: m.NuclearBalanceScene })),
  ),
  // RT §04 — relativistic-collisions
  ElasticCollisionScene: lazyScene(() =>
    import("@/components/physics/relativistic-collisions/elastic-collision-scene").then((m) => ({ default: m.ElasticCollisionScene })),
  ),
  InelasticMergerScene: lazyScene(() =>
    import("@/components/physics/relativistic-collisions/inelastic-merger-scene").then((m) => ({ default: m.InelasticMergerScene })),
  ),
  TwoDScatteringScene: lazyScene(() =>
    import("@/components/physics/relativistic-collisions/2d-scattering-scene").then((m) => ({ default: m.TwoDScatteringScene })),
  ),
  // RT §04 — compton-scattering
  WavelengthShiftScene: lazyScene(() =>
    import("@/components/physics/compton-scattering/wavelength-shift-scene").then((m) => ({ default: m.WavelengthShiftScene })),
  ),
  FourMomentumBalanceScene: lazyScene(() =>
    import("@/components/physics/compton-scattering/four-momentum-balance-scene").then((m) => ({ default: m.FourMomentumBalanceScene })),
  ),
  Compton1923DataScene: lazyScene(() =>
    import("@/components/physics/compton-scattering/compton-1923-data-scene").then((m) => ({ default: m.Compton1923DataScene })),
  ),
  // RT §04 — threshold-energy-and-pair-production
  WhySinglePhotonIsForbiddenScene: lazyScene(() =>
    import("@/components/physics/threshold-energy-and-pair-production/why-single-photon-is-forbidden-scene").then((m) => ({ default: m.WhySinglePhotonIsForbiddenScene })),
  ),
  WithNucleusScene: lazyScene(() =>
    import("@/components/physics/threshold-energy-and-pair-production/with-nucleus-scene").then((m) => ({ default: m.WithNucleusScene })),
  ),
  Anderson1932Scene: lazyScene(() =>
    import("@/components/physics/threshold-energy-and-pair-production/anderson-1932-scene").then((m) => ({ default: m.Anderson1932Scene })),
  ),
  // RT §05 — the-barn-pole-paradox
  BarnFrameScene: lazyScene(() =>
    import("@/components/physics/the-barn-pole-paradox/barn-frame-scene").then((m) => ({ default: m.BarnFrameScene })),
  ),
  PoleFrameScene: lazyScene(() =>
    import("@/components/physics/the-barn-pole-paradox/pole-frame-scene").then((m) => ({ default: m.PoleFrameScene })),
  ),
  NoParadoxScene: lazyScene(() =>
    import("@/components/physics/the-barn-pole-paradox/no-paradox-scene").then((m) => ({ default: m.NoParadoxScene })),
  ),
  // RT §05 — bells-spaceship-paradox
  BellTwoRocketsScene: lazyScene(() =>
    import("@/components/physics/bells-spaceship-paradox/two-rockets-scene").then((m) => ({ default: m.BellTwoRocketsScene })),
  ),
  StringStretchesScene: lazyScene(() =>
    import("@/components/physics/bells-spaceship-paradox/string-stretches-scene").then((m) => ({ default: m.StringStretchesScene })),
  ),
  BornRigidComparisonScene: lazyScene(() =>
    import("@/components/physics/bells-spaceship-paradox/born-rigid-comparison-scene").then((m) => ({ default: m.BornRigidComparisonScene })),
  ),
  // RT §05 — gps-as-relativity
  GpsOrbitScene: lazyScene(() =>
    import("@/components/physics/gps-as-relativity/gps-orbit-scene").then((m) => ({ default: m.GpsOrbitScene })),
  ),
  TwoClocksComparisonScene: lazyScene(() =>
    import("@/components/physics/gps-as-relativity/two-clocks-comparison-scene").then((m) => ({ default: m.TwoClocksComparisonScene })),
  ),
  UncorrectedDriftScene: lazyScene(() =>
    import("@/components/physics/gps-as-relativity/uncorrected-drift-scene").then((m) => ({ default: m.UncorrectedDriftScene })),
  ),
  // RT §05 — precision-tests-of-sr
  TimelineScene: lazyScene(() =>
    import("@/components/physics/precision-tests-of-sr/timeline-scene").then((m) => ({ default: m.TimelineScene })),
  ),
  SmeBoundsScene: lazyScene(() =>
    import("@/components/physics/precision-tests-of-sr/sme-bounds-scene").then((m) => ({ default: m.SmeBoundsScene })),
  ),
  WhyNotBrokenScene: lazyScene(() =>
    import("@/components/physics/precision-tests-of-sr/why-not-broken-scene").then((m) => ({ default: m.WhyNotBrokenScene })),
  ),
  // RT §06 — inertial-vs-gravitational-mass
  PisaTowerScene: lazyScene(() =>
    import("@/components/physics/inertial-vs-gravitational-mass/pisa-tower-scene").then((m) => ({ default: m.PisaTowerScene })),
  ),
  EotvosBalanceScene: lazyScene(() =>
    import("@/components/physics/inertial-vs-gravitational-mass/eotvos-balance-scene").then((m) => ({ default: m.EotvosBalanceScene })),
  ),
  PrecisionProgressionScene: lazyScene(() =>
    import("@/components/physics/inertial-vs-gravitational-mass/precision-progression-scene").then((m) => ({ default: m.PrecisionProgressionScene })),
  ),
  // RT §06 — einsteins-elevator
  FreeFallingElevatorScene: lazyScene(() =>
    import("@/components/physics/einsteins-elevator/free-falling-elevator-scene").then((m) => ({ default: m.FreeFallingElevatorScene })),
  ),
  AcceleratingRocketScene: lazyScene(() =>
    import("@/components/physics/einsteins-elevator/accelerating-rocket-scene").then((m) => ({ default: m.AcceleratingRocketScene })),
  ),
  TidalLimitScene: lazyScene(() =>
    import("@/components/physics/einsteins-elevator/tidal-limit-scene").then((m) => ({ default: m.TidalLimitScene })),
  ),
  // RT §06 — gravitational-redshift
  PoundRebkaTowerScene: lazyScene(() =>
    import("@/components/physics/gravitational-redshift/pound-rebka-tower-scene").then((m) => ({ default: m.PoundRebkaTowerScene })),
  ),
  MossbauerResonanceScene: lazyScene(() =>
    import("@/components/physics/gravitational-redshift/mossbauer-resonance-scene").then((m) => ({ default: m.MossbauerResonanceScene })),
  ),
  PredictedVsObservedScene: lazyScene(() =>
    import("@/components/physics/gravitational-redshift/predicted-vs-observed-scene").then((m) => ({ default: m.PredictedVsObservedScene })),
  ),
  // RT §06 — gravity-as-geometry
  CurvedTrajectoryScene: lazyScene(() =>
    import("@/components/physics/gravity-as-geometry/curved-trajectory-scene").then((m) => ({ default: m.CurvedTrajectoryScene })),
  ),
  EmbeddedCurvatureScene: lazyScene(() =>
    import("@/components/physics/gravity-as-geometry/embedded-curvature-scene").then((m) => ({ default: m.EmbeddedCurvatureScene })),
  ),
  HonestMomentScene: lazyScene(() =>
    import("@/components/physics/gravity-as-geometry/honest-moment-scene").then((m) => ({ default: m.HonestMomentScene })),
  ),
  // RT §07 — manifolds-and-tangent-spaces
  SphereManifoldScene: lazyScene(() =>
    import("@/components/physics/manifolds-and-tangent-spaces/sphere-manifold-scene").then((m) => ({ default: m.SphereManifoldScene })),
  ),
  ChartOverlapScene: lazyScene(() =>
    import("@/components/physics/manifolds-and-tangent-spaces/chart-overlap-scene").then((m) => ({ default: m.ChartOverlapScene })),
  ),
  TangentSpaceScene: lazyScene(() =>
    import("@/components/physics/manifolds-and-tangent-spaces/tangent-space-scene").then((m) => ({ default: m.TangentSpaceScene })),
  ),
  // RT §07 — tensors-on-curved-space
  TensorRankScene: lazyScene(() =>
    import("@/components/physics/tensors-on-curved-space/tensor-rank-scene").then((m) => ({ default: m.TensorRankScene })),
  ),
  IndexTransformationScene: lazyScene(() =>
    import("@/components/physics/tensors-on-curved-space/index-transformation-scene").then((m) => ({ default: m.IndexTransformationScene })),
  ),
  RaisingLoweringScene: lazyScene(() =>
    import("@/components/physics/tensors-on-curved-space/raising-lowering-scene").then((m) => ({ default: m.RaisingLoweringScene })),
  ),
  // RT §07 — the-metric-tensor
  MetricEllipsesScene: lazyScene(() =>
    import("@/components/physics/the-metric-tensor/metric-ellipses-scene").then((m) => ({ default: m.MetricEllipsesScene })),
  ),
  LineElementScene: lazyScene(() =>
    import("@/components/physics/the-metric-tensor/line-element-scene").then((m) => ({ default: m.LineElementScene })),
  ),
  MetricComparisonScene: lazyScene(() =>
    import("@/components/physics/the-metric-tensor/metric-comparison-scene").then((m) => ({ default: m.MetricComparisonScene })),
  ),
  // RT §07 — christoffels-and-parallel-transport
  SphericalTriangleHolonomyScene: lazyScene(() =>
    import("@/components/physics/christoffels-and-parallel-transport/spherical-triangle-holonomy-scene").then((m) => ({ default: m.SphericalTriangleHolonomyScene })),
  ),
  CovariantDerivativeScene: lazyScene(() =>
    import("@/components/physics/christoffels-and-parallel-transport/covariant-derivative-scene").then((m) => ({ default: m.CovariantDerivativeScene })),
  ),
  ChristoffelFormulaScene: lazyScene(() =>
    import("@/components/physics/christoffels-and-parallel-transport/christoffel-formula-scene").then((m) => ({ default: m.ChristoffelFormulaScene })),
  ),
  // RT §07 — geodesics
  GreatCircleGeodesicScene: lazyScene(() =>
    import("@/components/physics/geodesics/great-circle-geodesic-scene").then((m) => ({ default: m.GreatCircleGeodesicScene })),
  ),
  GeodesicEquationSolverScene: lazyScene(() =>
    import("@/components/physics/geodesics/geodesic-equation-solver-scene").then((m) => ({ default: m.GeodesicEquationSolverScene })),
  ),
  FallingAppleAsGeodesicScene: lazyScene(() =>
    import("@/components/physics/geodesics/falling-apple-as-geodesic-scene").then((m) => ({ default: m.FallingAppleAsGeodesicScene })),
  ),
  // RT §08 — the-riemann-tensor
  CommutatorScene: lazyScene(() =>
    import("@/components/physics/the-riemann-tensor/commutator-scene").then((m) => ({ default: m.CommutatorScene })),
  ),
  RiemannSymmetryCounterScene: lazyScene(() =>
    import("@/components/physics/the-riemann-tensor/riemann-symmetry-counter-scene").then((m) => ({ default: m.RiemannSymmetryCounterScene })),
  ),
  RiemannVsFlatScene: lazyScene(() =>
    import("@/components/physics/the-riemann-tensor/riemann-vs-flat-scene").then((m) => ({ default: m.RiemannVsFlatScene })),
  ),
  // RT §08 — ricci-and-the-einstein-tensor
  RicciTraceScene: lazyScene(() =>
    import("@/components/physics/ricci-and-the-einstein-tensor/ricci-trace-scene").then((m) => ({ default: m.RicciTraceScene })),
  ),
  RicciScalarHeatmapScene: lazyScene(() =>
    import("@/components/physics/ricci-and-the-einstein-tensor/ricci-scalar-heatmap-scene").then((m) => ({ default: m.RicciScalarHeatmapScene })),
  ),
  EinsteinTensorDivergenceScene: lazyScene(() =>
    import("@/components/physics/ricci-and-the-einstein-tensor/einstein-tensor-divergence-scene").then((m) => ({ default: m.EinsteinTensorDivergenceScene })),
  ),
  // RT §08 — the-stress-energy-tensor
  StressEnergyComponentsScene: lazyScene(() =>
    import("@/components/physics/the-stress-energy-tensor/stress-energy-components-scene").then((m) => ({ default: m.StressEnergyComponentsScene })),
  ),
  PerfectFluidScene: lazyScene(() =>
    import("@/components/physics/the-stress-energy-tensor/perfect-fluid-scene").then((m) => ({ default: m.PerfectFluidScene })),
  ),
  ConservationScene: lazyScene(() =>
    import("@/components/physics/the-stress-energy-tensor/conservation-scene").then((m) => ({ default: m.ConservationScene })),
  ),
  // RT §08 — einsteins-field-equations
  EFESplitScreenScene: lazyScene(() =>
    import("@/components/physics/einsteins-field-equations/efe-split-screen-scene").then((m) => ({ default: m.EFESplitScreenScene })),
  ),
  November1915TimelineScene: lazyScene(() =>
    import("@/components/physics/einsteins-field-equations/november-1915-timeline-scene").then((m) => ({ default: m.November1915TimelineScene })),
  ),
  EinsteinHilbertActionScene: lazyScene(() =>
    import("@/components/physics/einsteins-field-equations/einstein-hilbert-action-scene").then((m) => ({ default: m.EinsteinHilbertActionScene })),
  ),
  // RT §08 — the-newtonian-limit
  WeakFieldExpansionScene: lazyScene(() =>
    import("@/components/physics/the-newtonian-limit/weak-field-expansion-scene").then((m) => ({ default: m.WeakFieldExpansionScene })),
  ),
  PoissonVsEfeScene: lazyScene(() =>
    import("@/components/physics/the-newtonian-limit/poisson-vs-efe-scene").then((m) => ({ default: m.PoissonVsEfeScene })),
  ),
  WhereNewtonFailsScene: lazyScene(() =>
    import("@/components/physics/the-newtonian-limit/where-newton-fails-scene").then((m) => ({ default: m.WhereNewtonFailsScene })),
  ),
  // ─── §09–§13 relativity sprint (2026-06-06)
  MetricComponentsScene: lazyScene(() =>
    import("@/components/physics/the-schwarzschild-metric/metric-components-scene").then((m) => ({ default: m.MetricComponentsScene })),
  ),
  OrbitExplorerScene: lazyScene(() =>
    import("@/components/physics/the-schwarzschild-metric/orbit-explorer-scene").then((m) => ({ default: m.OrbitExplorerScene })),
  ),
  FlammParaboloidScene: lazyScene(() =>
    import("@/components/physics/the-schwarzschild-metric/flamm-paraboloid-scene").then((m) => ({ default: m.FlammParaboloidScene })),
  ),
  PrecessingEllipseScene: lazyScene(() =>
    import("@/components/physics/mercurys-perihelion/precessing-ellipse-scene").then((m) => ({ default: m.PrecessingEllipseScene })),
  ),
  PrecessionBudgetScene: lazyScene(() =>
    import("@/components/physics/mercurys-perihelion/precession-budget-scene").then((m) => ({ default: m.PrecessionBudgetScene })),
  ),
  PrecessionVsOrbitScene: lazyScene(() =>
    import("@/components/physics/mercurys-perihelion/precession-vs-orbit-scene").then((m) => ({ default: m.PrecessionVsOrbitScene })),
  ),
  PhotonDeflectionScene: lazyScene(() =>
    import("@/components/physics/light-deflection-and-lensing/photon-deflection-scene").then((m) => ({ default: m.PhotonDeflectionScene })),
  ),
  EclipseStarfieldScene: lazyScene(() =>
    import("@/components/physics/light-deflection-and-lensing/eclipse-starfield-scene").then((m) => ({ default: m.EclipseStarfieldScene })),
  ),
  EinsteinRingScene: lazyScene(() =>
    import("@/components/physics/light-deflection-and-lensing/einstein-ring-scene").then((m) => ({ default: m.EinsteinRingScene })),
  ),
  RadarEchoDelayScene: lazyScene(() =>
    import("@/components/physics/shapiro-delay/radar-echo-delay-scene").then((m) => ({ default: m.RadarEchoDelayScene })),
  ),
  CoordinateLightSpeedScene: lazyScene(() =>
    import("@/components/physics/shapiro-delay/coordinate-light-speed-scene").then((m) => ({ default: m.CoordinateLightSpeedScene })),
  ),
  AccumulatedDelayScene: lazyScene(() =>
    import("@/components/physics/shapiro-delay/accumulated-delay-scene").then((m) => ({ default: m.AccumulatedDelayScene })),
  ),
  FourTestDashboardScene: lazyScene(() =>
    import("@/components/physics/the-classical-tests-summary/four-test-dashboard-scene").then((m) => ({ default: m.FourTestDashboardScene })),
  ),
  PrecisionTimelineScene: lazyScene(() =>
    import("@/components/physics/the-classical-tests-summary/precision-timeline-scene").then((m) => ({ default: m.PrecisionTimelineScene })),
  ),
  TheoryLayersScene: lazyScene(() =>
    import("@/components/physics/the-classical-tests-summary/theory-layers-scene").then((m) => ({ default: m.TheoryLayersScene })),
  ),
  EventHorizonClocksScene: lazyScene(() =>
    import("@/components/physics/the-event-horizon/event-horizon-clocks-scene").then((m) => ({ default: m.EventHorizonClocksScene })),
  ),
  LightConeTiltScene: lazyScene(() =>
    import("@/components/physics/the-event-horizon/light-cone-tilt-scene").then((m) => ({ default: m.LightConeTiltScene })),
  ),
  RiverModelScene: lazyScene(() =>
    import("@/components/physics/the-event-horizon/river-model-scene").then((m) => ({ default: m.RiverModelScene })),
  ),
  HorizonScaleScene: lazyScene(() =>
    import("@/components/physics/the-event-horizon/horizon-scale-scene").then((m) => ({ default: m.HorizonScaleScene })),
  ),
  HorizonErgosphereCrossSectionScene: lazyScene(() =>
    import("@/components/physics/kerr-and-the-ergosphere/horizon-ergosphere-cross-section-scene").then((m) => ({ default: m.HorizonErgosphereCrossSectionScene })),
  ),
  FrameDraggingScene: lazyScene(() =>
    import("@/components/physics/kerr-and-the-ergosphere/frame-dragging-scene").then((m) => ({ default: m.FrameDraggingScene })),
  ),
  PenroseProcessScene: lazyScene(() =>
    import("@/components/physics/kerr-and-the-ergosphere/penrose-process-scene").then((m) => ({ default: m.PenroseProcessScene })),
  ),
  CompactificationFoldScene: lazyScene(() =>
    import("@/components/physics/penrose-diagrams/compactification-fold-scene").then((m) => ({ default: m.CompactificationFoldScene })),
  ),
  MinkowskiCausalityScene: lazyScene(() =>
    import("@/components/physics/penrose-diagrams/minkowski-causality-scene").then((m) => ({ default: m.MinkowskiCausalityScene })),
  ),
  SchwarzschildRegionsScene: lazyScene(() =>
    import("@/components/physics/penrose-diagrams/schwarzschild-regions-scene").then((m) => ({ default: m.SchwarzschildRegionsScene })),
  ),
  CollapseRingdownScene: lazyScene(() =>
    import("@/components/physics/no-hair-theorem/collapse-ringdown-scene").then((m) => ({ default: m.CollapseRingdownScene })),
  ),
  ThreeKnobBlackHoleScene: lazyScene(() =>
    import("@/components/physics/no-hair-theorem/three-knob-black-hole-scene").then((m) => ({ default: m.ThreeKnobBlackHoleScene })),
  ),
  SameHoleComparisonScene: lazyScene(() =>
    import("@/components/physics/no-hair-theorem/same-hole-comparison-scene").then((m) => ({ default: m.SameHoleComparisonScene })),
  ),
  MergerAreaTheoremScene: lazyScene(() =>
    import("@/components/physics/black-hole-thermodynamics/merger-area-theorem-scene").then((m) => ({ default: m.MergerAreaTheoremScene })),
  ),
  EntropyScaleScene: lazyScene(() =>
    import("@/components/physics/black-hole-thermodynamics/entropy-scale-scene").then((m) => ({ default: m.EntropyScaleScene })),
  ),
  FourLawsCorrespondenceScene: lazyScene(() =>
    import("@/components/physics/black-hole-thermodynamics/four-laws-correspondence-scene").then((m) => ({ default: m.FourLawsCorrespondenceScene })),
  ),
  TemperatureLifetimeScene: lazyScene(() =>
    import("@/components/physics/hawking-radiation/temperature-lifetime-scene").then((m) => ({ default: m.TemperatureLifetimeScene })),
  ),
  EvaporationMovieScene: lazyScene(() =>
    import("@/components/physics/hawking-radiation/evaporation-movie-scene").then((m) => ({ default: m.EvaporationMovieScene })),
  ),
  BlackbodySpectrumScene: lazyScene(() =>
    import("@/components/physics/hawking-radiation/blackbody-spectrum-scene").then((m) => ({ default: m.BlackbodySpectrumScene })),
  ),
  PerturbationGridScene: lazyScene(() =>
    import("@/components/physics/linearized-gravity/perturbation-grid-scene").then((m) => ({ default: m.PerturbationGridScene })),
  ),
  GaugeChoiceScene: lazyScene(() =>
    import("@/components/physics/linearized-gravity/gauge-choice-scene").then((m) => ({ default: m.GaugeChoiceScene })),
  ),
  EmGrAnalogyScene: lazyScene(() =>
    import("@/components/physics/linearized-gravity/em-gr-analogy-scene").then((m) => ({ default: m.EmGrAnalogyScene })),
  ),
  RingOfTestMassesScene: lazyScene(() =>
    import("@/components/physics/polarization-modes/ring-of-test-masses-scene").then((m) => ({ default: m.RingOfTestMassesScene })),
  ),
  SpinSymmetryScene: lazyScene(() =>
    import("@/components/physics/polarization-modes/spin-symmetry-scene").then((m) => ({ default: m.SpinSymmetryScene })),
  ),
  NoDipoleScene: lazyScene(() =>
    import("@/components/physics/polarization-modes/no-dipole-scene").then((m) => ({ default: m.NoDipoleScene })),
  ),
  InspiralChirpScene: lazyScene(() =>
    import("@/components/physics/binary-inspiral-and-the-chirp/inspiral-chirp-scene").then((m) => ({ default: m.InspiralChirpScene })),
  ),
  ChirpMassExplorerScene: lazyScene(() =>
    import("@/components/physics/binary-inspiral-and-the-chirp/chirp-mass-explorer-scene").then((m) => ({ default: m.ChirpMassExplorerScene })),
  ),
  HulseTaylorParabolaScene: lazyScene(() =>
    import("@/components/physics/binary-inspiral-and-the-chirp/hulse-taylor-parabola-scene").then((m) => ({ default: m.HulseTaylorParabolaScene })),
  ),
  InterferometerResponseScene: lazyScene(() =>
    import("@/components/physics/ligo-and-multi-messenger/interferometer-response-scene").then((m) => ({ default: m.InterferometerResponseScene })),
  ),
  GW150914ReplayScene: lazyScene(() =>
    import("@/components/physics/ligo-and-multi-messenger/gw150914-replay-scene").then((m) => ({ default: m.GW150914ReplayScene })),
  ),
  SkyTriangulationScene: lazyScene(() =>
    import("@/components/physics/ligo-and-multi-messenger/sky-triangulation-scene").then((m) => ({ default: m.SkyTriangulationScene })),
  ),
  ExpandingGridScene: lazyScene(() =>
    import("@/components/physics/the-flrw-metric/expanding-grid-scene").then((m) => ({ default: m.ExpandingGridScene })),
  ),
  CurvatureGalleryScene: lazyScene(() =>
    import("@/components/physics/the-flrw-metric/curvature-gallery-scene").then((m) => ({ default: m.CurvatureGalleryScene })),
  ),
  CenterEverywhereScene: lazyScene(() =>
    import("@/components/physics/the-flrw-metric/center-everywhere-scene").then((m) => ({ default: m.CenterEverywhereScene })),
  ),
  UniverseMachineScene: lazyScene(() =>
    import("@/components/physics/friedmann-equations/universe-machine-scene").then((m) => ({ default: m.UniverseMachineScene })),
  ),
  ComponentScalingRaceScene: lazyScene(() =>
    import("@/components/physics/friedmann-equations/component-scaling-race-scene").then((m) => ({ default: m.ComponentScalingRaceScene })),
  ),
  AccelerationHandoffScene: lazyScene(() =>
    import("@/components/physics/friedmann-equations/acceleration-handoff-scene").then((m) => ({ default: m.AccelerationHandoffScene })),
  ),
  Hubble1929DiagramScene: lazyScene(() =>
    import("@/components/physics/hubble-and-cosmological-redshift/hubble-1929-diagram-scene").then((m) => ({ default: m.Hubble1929DiagramScene })),
  ),
  StretchingPhotonScene: lazyScene(() =>
    import("@/components/physics/hubble-and-cosmological-redshift/stretching-photon-scene").then((m) => ({ default: m.StretchingPhotonScene })),
  ),
  LookbackMachineScene: lazyScene(() =>
    import("@/components/physics/hubble-and-cosmological-redshift/lookback-machine-scene").then((m) => ({ default: m.LookbackMachineScene })),
  ),
  FirasBlackbodyScene: lazyScene(() =>
    import("@/components/physics/the-cmb-and-nucleosynthesis/firas-blackbody-scene").then((m) => ({ default: m.FirasBlackbodyScene })),
  ),
  CosmicTimelineScene: lazyScene(() =>
    import("@/components/physics/the-cmb-and-nucleosynthesis/cosmic-timeline-scene").then((m) => ({ default: m.CosmicTimelineScene })),
  ),
  BbnBaryonDensityScene: lazyScene(() =>
    import("@/components/physics/the-cmb-and-nucleosynthesis/bbn-baryon-density-scene").then((m) => ({ default: m.BbnBaryonDensityScene })),
  ),
  RotationCurveBuilderScene: lazyScene(() =>
    import("@/components/physics/dark-matter-and-dark-energy/rotation-curve-builder-scene").then((m) => ({ default: m.RotationCurveBuilderScene })),
  ),
  CosmicBudgetScene: lazyScene(() =>
    import("@/components/physics/dark-matter-and-dark-energy/cosmic-budget-scene").then((m) => ({ default: m.CosmicBudgetScene })),
  ),
  SupernovaDiscoveryScene: lazyScene(() =>
    import("@/components/physics/dark-matter-and-dark-energy/supernova-discovery-scene").then((m) => ({ default: m.SupernovaDiscoveryScene })),
  ),
  GeodesicFocusingScene: lazyScene(() =>
    import("@/components/physics/singularity-theorems/geodesic-focusing-scene").then((m) => ({ default: m.GeodesicFocusingScene })),
  ),
  TrappedSurfaceScene: lazyScene(() =>
    import("@/components/physics/singularity-theorems/trapped-surface-scene").then((m) => ({ default: m.TrappedSurfaceScene })),
  ),
  TheoremFlowchartScene: lazyScene(() =>
    import("@/components/physics/singularity-theorems/theorem-flowchart-scene").then((m) => ({ default: m.TheoremFlowchartScene })),
  ),
  PageCurveScene: lazyScene(() =>
    import("@/components/physics/the-information-paradox/page-curve-scene").then((m) => ({ default: m.PageCurveScene })),
  ),
  EvaporationBookkeepingScene: lazyScene(() =>
    import("@/components/physics/the-information-paradox/evaporation-bookkeeping-scene").then((m) => ({ default: m.EvaporationBookkeepingScene })),
  ),
  PositionsMapScene: lazyScene(() =>
    import("@/components/physics/the-information-paradox/positions-map-scene").then((m) => ({ default: m.PositionsMapScene })),
  ),
  DomainMapScene: lazyScene(() =>
    import("@/components/physics/what-relativity-doesnt-say/domain-map-scene").then((m) => ({ default: m.DomainMapScene })),
  ),
  InvarianceSorterScene: lazyScene(() =>
    import("@/components/physics/what-relativity-doesnt-say/invariance-sorter-scene").then((m) => ({ default: m.InvarianceSorterScene })),
  ),
  OpenQuestionsBoardScene: lazyScene(() =>
    import("@/components/physics/what-relativity-doesnt-say/open-questions-board-scene").then((m) => ({ default: m.OpenQuestionsBoardScene })),
  ),

  // ─── Module 1 temperature-and-heat (thermo sprint 2026-06-20) ───
  ThermoscopeScene: lazyScene(() =>
    import("@/components/physics/what-is-temperature/thermoscope-scene").then((m) => ({ default: m.ThermoscopeScene })),
  ),
  ThermalEquilibriumScene: lazyScene(() =>
    import("@/components/physics/what-is-temperature/thermal-equilibrium-scene").then((m) => ({ default: m.ThermalEquilibriumScene })),
  ),
  LiquidThermometerScene: lazyScene(() =>
    import("@/components/physics/what-is-temperature/liquid-thermometer-scene").then((m) => ({ default: m.LiquidThermometerScene })),
  ),
  TemperatureScalesScene: lazyScene(() =>
    import("@/components/physics/what-is-temperature/temperature-scales-scene").then((m) => ({ default: m.TemperatureScalesScene })),
  ),
  RumfordCannonScene: lazyScene(() =>
    import("@/components/physics/heat-and-the-caloric-theory/rumford-cannon-scene").then((m) => ({ default: m.RumfordCannonScene })),
  ),
  JoulePaddleScene: lazyScene(() =>
    import("@/components/physics/heat-and-the-caloric-theory/joule-paddle-scene").then((m) => ({ default: m.JoulePaddleScene })),
  ),
  SpecificHeatBarScene: lazyScene(() =>
    import("@/components/physics/heat-capacity-and-calorimetry/specific-heat-bar-scene").then((m) => ({ default: m.SpecificHeatBarScene })),
  ),
  CalorimeterMixtureScene: lazyScene(() =>
    import("@/components/physics/heat-capacity-and-calorimetry/calorimeter-mixture-scene").then((m) => ({ default: m.CalorimeterMixtureScene })),
  ),
  CvCpPistonScene: lazyScene(() =>
    import("@/components/physics/heat-capacity-and-calorimetry/cv-cp-piston-scene").then((m) => ({ default: m.CvCpPistonScene })),
  ),
  BlackTwoGlobesScene: lazyScene(() =>
    import("@/components/physics/phase-changes-and-latent-heat/black-two-globes-scene").then((m) => ({ default: m.BlackTwoGlobesScene })),
  ),
  HeatConductionBarScene: lazyScene(() =>
    import("@/components/physics/how-heat-travels/heat-conduction-bar-scene").then((m) => ({ default: m.HeatConductionBarScene })),
  ),
  HeatTransferRateScene: lazyScene(() =>
    import("@/components/physics/how-heat-travels/heat-transfer-rate-scene").then((m) => ({ default: m.HeatTransferRateScene })),
  ),
  ConvectionCellScene: lazyScene(() =>
    import("@/components/physics/how-heat-travels/convection-cell-scene").then((m) => ({ default: m.ConvectionCellScene })),
  ),
  CoolingCupScene: lazyScene(() =>
    import("@/components/physics/how-heat-travels/cooling-cup-scene").then((m) => ({ default: m.CoolingCupScene })),
  ),
  HeatingCurveScene: lazyScene(() =>
    import("@/components/physics/phase-changes-and-latent-heat/heating-curve-scene").then((m) => ({ default: m.HeatingCurveScene })),
  ),
  PhaseDiagramScene: lazyScene(() =>
    import("@/components/physics/phase-changes-and-latent-heat/phase-diagram-scene").then((m) => ({ default: m.PhaseDiagramScene })),
  ),
  SupercoolingScene: lazyScene(() =>
    import("@/components/physics/phase-changes-and-latent-heat/supercooling-scene").then((m) => ({ default: m.SupercoolingScene })),
  ),
  PhaseDensityScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/phase-density-scene").then((m) => ({ default: m.PhaseDensityScene })),
  ),
  SupercoolingCurveScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/supercooling-curve-scene").then((m) => ({ default: m.SupercoolingCurveScene })),
  ),
  RadiantExchangeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/radiant-exchange-scene").then((m) => ({ default: m.RadiantExchangeScene })),
  ),
  MeltingIceDrinkScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/melting-ice-drink-scene").then((m) => ({ default: m.MeltingIceDrinkScene })),
  ),
  VaporisationHeatScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/vaporisation-heat-scene").then((m) => ({ default: m.VaporisationHeatScene })),
  ),
  CoexistenceDomeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/coexistence-dome-scene").then((m) => ({ default: m.CoexistenceDomeScene })),
  ),
  TriplePointCellScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/triple-point-cell-scene").then((m) => ({ default: m.TriplePointCellScene })),
  ),
  GasEnergySharesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/gas-energy-shares-scene").then((m) => ({ default: m.GasEnergySharesScene })),
  ),
  LapTotalsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/lap-totals-scene").then((m) => ({ default: m.LapTotalsScene })),
  ),
  ThreeVesselsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/three-vessels-scene").then((m) => ({ default: m.ThreeVesselsScene })),
  ),
  ChooseBoundaryScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/choose-boundary-scene").then((m) => ({ default: m.ChooseBoundaryScene })),
  ),
  LoadLiftingEngineScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/load-lifting-engine-scene").then((m) => ({ default: m.LoadLiftingEngineScene })),
  ),
  ThreeFillingsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/three-fillings-scene").then((m) => ({ default: m.ThreeFillingsScene })),
  ),
  EfficiencyChainScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/efficiency-chain-scene").then((m) => ({ default: m.EfficiencyChainScene })),
  ),
  CarnotLimitCurveScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/carnot-limit-curve-scene").then((m) => ({ default: m.CarnotLimitCurveScene })),
  ),
  EnthalpyLevelsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/enthalpy-levels-scene").then((m) => ({ default: m.EnthalpyLevelsScene })),
  ),
  IsobaricHeatingScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/isobaric-heating-scene").then((m) => ({ default: m.IsobaricHeatingScene })),
  ),
  ClosedJarScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/closed-jar-scene").then((m) => ({ default: m.ClosedJarScene })),
  ),
  IsothermDoublingsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/isotherm-doublings-scene").then((m) => ({ default: m.IsothermDoublingsScene })),
  ),
  HeatCapacityPairScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/heat-capacity-pair-scene").then((m) => ({ default: m.HeatCapacityPairScene })),
  ),

  // ─── Module 5 kinetic-theory (thermo sprint 2026-06-20) ───
  BoyleTubeScene: lazyScene(() =>
    import("@/components/physics/the-ideal-gas-law/boyle-tube-scene").then((m) => ({ default: m.BoyleTubeScene })),
  ),
  GasLawLinesScene: lazyScene(() =>
    import("@/components/physics/the-ideal-gas-law/gas-law-lines-scene").then((m) => ({ default: m.GasLawLinesScene })),
  ),
  IdealVsRealGasScene: lazyScene(() =>
    import("@/components/physics/the-ideal-gas-law/ideal-vs-real-gas-scene").then((m) => ({ default: m.IdealVsRealGasScene })),
  ),
  MolecularPressureScene: lazyScene(() =>
    import("@/components/physics/pressure-from-molecular-collisions/molecular-pressure-scene").then((m) => ({ default: m.MolecularPressureScene })),
  ),
  MeanFreePathScene: lazyScene(() =>
    import("@/components/physics/pressure-from-molecular-collisions/mean-free-path-scene").then((m) => ({ default: m.MeanFreePathScene })),
  ),
  MaxwellBoltzmannScene: lazyScene(() =>
    import("@/components/physics/the-maxwell-boltzmann-distribution/maxwell-boltzmann-scene").then((m) => ({ default: m.MaxwellBoltzmannScene })),
  ),
  BoseCountingScene: lazyScene(() =>
    import("@/components/physics/bose-and-fermi-statistics/bose-counting-scene").then((m) => ({ default: m.BoseCountingScene })),
  ),
  QuantumDistributionsScene: lazyScene(() =>
    import("@/components/physics/bose-and-fermi-statistics/quantum-distributions-scene").then((m) => ({ default: m.QuantumDistributionsScene })),
  ),
  FermiSeaScene: lazyScene(() =>
    import("@/components/physics/bose-and-fermi-statistics/fermi-sea-scene").then((m) => ({ default: m.FermiSeaScene })),
  ),
  DegeneracyMapScene: lazyScene(() =>
    import("@/components/physics/bose-and-fermi-statistics/degeneracy-map-scene").then((m) => ({ default: m.DegeneracyMapScene })),
  ),
  BoltzmannFactorScene: lazyScene(() =>
    import("@/components/physics/the-maxwell-boltzmann-distribution/boltzmann-factor-scene").then((m) => ({ default: m.BoltzmannFactorScene })),
  ),
  SternExperimentScene: lazyScene(() =>
    import("@/components/physics/the-maxwell-boltzmann-distribution/stern-experiment-scene").then((m) => ({ default: m.SternExperimentScene })),
  ),
  DegreesOfFreedomScene: lazyScene(() =>
    import("@/components/physics/equipartition-and-degrees-of-freedom/degrees-of-freedom-scene").then((m) => ({ default: m.DegreesOfFreedomScene })),
  ),
  EquipartitionFailureScene: lazyScene(() =>
    import("@/components/physics/equipartition-and-degrees-of-freedom/equipartition-failure-scene").then((m) => ({ default: m.EquipartitionFailureScene })),
  ),
  BrownianWalkScene: lazyScene(() =>
    import("@/components/physics/brownian-motion/brownian-walk-scene").then((m) => ({ default: m.BrownianWalkScene })),
  ),
  BrownianEnsembleScene: lazyScene(() =>
    import("@/components/physics/brownian-motion/brownian-ensemble-scene").then((m) => ({ default: m.BrownianEnsembleScene })),
  ),

  // ─── Module 2 first-law (thermo sprint 2026-06-20) ───
  PvDiagramScene: lazyScene(() =>
    import("@/components/physics/work-and-pv-diagrams/pv-diagram-scene").then((m) => ({ default: m.PvDiagramScene })),
  ),
  TwoPathsPvScene: lazyScene(() =>
    import("@/components/physics/work-and-pv-diagrams/two-paths-pv-scene").then((m) => ({ default: m.TwoPathsPvScene })),
  ),
  CycleWorkScene: lazyScene(() =>
    import("@/components/physics/work-and-pv-diagrams/cycle-work-scene").then((m) => ({ default: m.CycleWorkScene })),
  ),
  ReversibleVsIrreversibleScene: lazyScene(() =>
    import("@/components/physics/work-and-pv-diagrams/reversible-vs-irreversible-scene").then((m) => ({ default: m.ReversibleVsIrreversibleScene })),
  ),
  FirstLawAccountingScene: lazyScene(() =>
    import("@/components/physics/internal-energy-and-the-first-law/first-law-accounting-scene").then((m) => ({ default: m.FirstLawAccountingScene })),
  ),
  ThreeDiscoveriesTimelineScene: lazyScene(() =>
    import("@/components/physics/internal-energy-and-the-first-law/three-discoveries-timeline-scene").then((m) => ({ default: m.ThreeDiscoveriesTimelineScene })),
  ),
  TwoRoutesSameEnergyScene: lazyScene(() =>
    import("@/components/physics/internal-energy-and-the-first-law/two-routes-same-energy-scene").then((m) => ({ default: m.TwoRoutesSameEnergyScene })),
  ),
  FourStrokeScene: lazyScene(() =>
    import("@/components/physics/engine-cycles/four-stroke-scene").then((m) => ({ default: m.FourStrokeScene })),
  ),
  EngineCyclesScene: lazyScene(() =>
    import("@/components/physics/engine-cycles/engine-cycles-scene").then((m) => ({ default: m.EngineCyclesScene })),
  ),
  RankineCycleScene: lazyScene(() =>
    import("@/components/physics/engine-cycles/rankine-cycle-scene").then((m) => ({ default: m.RankineCycleScene })),
  ),
  CombinedCycleScene: lazyScene(() =>
    import("@/components/physics/engine-cycles/combined-cycle-scene").then((m) => ({ default: m.CombinedCycleScene })),
  ),
  IsothermalVsAdiabaticScene: lazyScene(() =>
    import("@/components/physics/isothermal-and-adiabatic-processes/isothermal-vs-adiabatic-scene").then((m) => ({ default: m.IsothermalVsAdiabaticScene })),
  ),
  BicyclePumpScene: lazyScene(() =>
    import("@/components/physics/isothermal-and-adiabatic-processes/bicycle-pump-scene").then((m) => ({ default: m.BicyclePumpScene })),
  ),
  ClementDesormesScene: lazyScene(() =>
    import("@/components/physics/clement-desormes-scene").then((m) => ({ default: m.ClementDesormesScene })),
  ),
  GammaTemperatureScene: lazyScene(() =>
    import("@/components/physics/gamma-temperature-scene").then((m) => ({ default: m.GammaTemperatureScene })),
  ),
  CloudFormationScene: lazyScene(() =>
    import("@/components/physics/isothermal-and-adiabatic-processes/cloud-formation-scene").then((m) => ({ default: m.CloudFormationScene })),
  ),
  JouleFreeExpansionScene: lazyScene(() =>
    import("@/components/physics/isothermal-and-adiabatic-processes/joule-free-expansion-scene").then((m) => ({ default: m.JouleFreeExpansionScene })),
  ),

  // ─── Module 3 second-law (thermo sprint 2026-06-20) ───
  CarnotCycleScene: lazyScene(() =>
    import("@/components/physics/heat-engines-and-carnot/carnot-cycle-scene").then((m) => ({ default: m.CarnotCycleScene })),
  ),
  CarnotTheoremScene: lazyScene(() =>
    import("@/components/physics/heat-engines-and-carnot/carnot-theorem-scene").then((m) => ({ default: m.CarnotTheoremScene })),
  ),
  EngineEfficiencyBarsScene: lazyScene(() =>
    import("@/components/physics/heat-engines-and-carnot/engine-efficiency-bars-scene").then((m) => ({ default: m.EngineEfficiencyBarsScene })),
  ),
  ClausiusVsKelvinScene: lazyScene(() =>
    import("@/components/physics/the-second-law/clausius-vs-kelvin-scene").then((m) => ({ default: m.ClausiusVsKelvinScene })),
  ),
  EnergyAllowsEntropyForbidsScene: lazyScene(() =>
    import("@/components/physics/the-second-law/energy-allows-entropy-forbids-scene").then((m) => ({ default: m.EnergyAllowsEntropyForbidsScene })),
  ),
  PerpetualMotionScene: lazyScene(() =>
    import("@/components/physics/the-second-law/perpetual-motion-scene").then((m) => ({ default: m.PerpetualMotionScene })),
  ),
  EntropyTwoPathsScene: lazyScene(() =>
    import("@/components/physics/entropy-and-the-clausius-inequality/entropy-two-paths-scene").then((m) => ({ default: m.EntropyTwoPathsScene })),
  ),
  EntropyMixingScene: lazyScene(() =>
    import("@/components/physics/entropy-and-the-clausius-inequality/entropy-mixing-scene").then((m) => ({ default: m.EntropyMixingScene })),
  ),
  ReversibleVsIrreversibleDsScene: lazyScene(() =>
    import("@/components/physics/entropy-and-the-clausius-inequality/reversible-vs-irreversible-ds-scene").then((m) => ({ default: m.ReversibleVsIrreversibleDsScene })),
  ),
  TsDiagramReduxScene: lazyScene(() =>
    import("@/components/physics/entropy-and-the-clausius-inequality/ts-diagram-redux-scene").then((m) => ({ default: m.TsDiagramReduxScene })),
  ),

  // ─── Module 4 Entropy & the Arrow of Time (thermo sprint 2026-06-20)
  CoinMultiplicityScene: lazyScene(() =>
    import("@/components/physics/microstates-and-macrostates/coin-multiplicity-scene").then((m) => ({ default: m.CoinMultiplicityScene })),
  ),
  TwoBoxGasScene: lazyScene(() =>
    import("@/components/physics/microstates-and-macrostates/two-box-gas-scene").then((m) => ({ default: m.TwoBoxGasScene })),
  ),
  EnergySharingScene: lazyScene(() =>
    import("@/components/physics/microstates-and-macrostates/energy-sharing-scene").then((m) => ({ default: m.EnergySharingScene })),
  ),
  GasListScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/gas-list-scene").then((m) => ({ default: m.GasListScene })),
  ),
  DiceGridScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/dice-grid-scene").then((m) => ({ default: m.DiceGridScene })),
  ),
  GaugeReadingScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/gauge-reading-scene").then((m) => ({ default: m.GaugeReadingScene })),
  ),
  RmsRecipeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/rms-recipe-scene").then((m) => ({ default: m.RmsRecipeScene })),
  ),
  RmsGasesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/rms-gases-scene").then((m) => ({ default: m.RmsGasesScene })),
  ),
  PeakBalanceScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/peak-balance-scene").then((m) => ({ default: m.PeakBalanceScene })),
  ),
  SealedTubeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/sealed-tube-scene").then((m) => ({ default: m.SealedTubeScene })),
  ),
  DensityIsobarsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/density-isobars-scene").then((m) => ({ default: m.DensityIsobarsScene })),
  ),
  ExponentDialScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/exponent-dial-scene").then((m) => ({ default: m.ExponentDialScene })),
  ),
  LightThroughFluidScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/light-through-fluid-scene").then((m) => ({ default: m.LightThroughFluidScene })),
  ),
  ThreeLatticesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/three-lattices-scene").then((m) => ({ default: m.ThreeLatticesScene })),
  ),
  WorkFromBathScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/work-from-bath-scene").then((m) => ({ default: m.WorkFromBathScene })),
  ),
  SlidingWallScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/sliding-wall-scene").then((m) => ({ default: m.SlidingWallScene })),
  ),
  ReactionValleyScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/reaction-valley-scene").then((m) => ({ default: m.ReactionValleyScene })),
  ),
  TangentFootScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/tangent-foot-scene").then((m) => ({ default: m.TangentFootScene })),
  ),
  RectangleSplitScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/rectangle-split-scene").then((m) => ({ default: m.RectangleSplitScene })),
  ),
  ResetOrFlipScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/reset-or-flip-scene").then((m) => ({ default: m.ResetOrFlipScene })),
  ),
  ErasureHasteScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/erasure-haste-scene").then((m) => ({ default: m.ErasureHasteScene })),
  ),
  WrongNoteScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/wrong-note-scene").then((m) => ({ default: m.WrongNoteScene })),
  ),
  SpeedCensusScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/speed-census-scene").then((m) => ({ default: m.SpeedCensusScene })),
  ),
  AirLayersScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/air-layers-scene").then((m) => ({ default: m.AirLayersScene })),
  ),
  LevelSharesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/level-shares-scene").then((m) => ({ default: m.LevelSharesScene })),
  ),
  RotorLevelsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/rotor-levels-scene").then((m) => ({ default: m.RotorLevelsScene })),
  ),
  MultiplicityPeakScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/multiplicity-peak-scene").then((m) => ({ default: m.MultiplicityPeakScene })),
  ),
  EqualVisitsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/equal-visits-scene").then((m) => ({ default: m.EqualVisitsScene })),
  ),
  MultiplyAddScene: lazyScene(() =>
    import("@/components/physics/boltzmanns-entropy-formula/multiply-add-scene").then((m) => ({ default: m.MultiplyAddScene })),
  ),
  MultiplicityToEntropyScene: lazyScene(() =>
    import("@/components/physics/boltzmanns-entropy-formula/multiplicity-to-entropy-scene").then((m) => ({ default: m.MultiplicityToEntropyScene })),
  ),
  ReversibleMoviesScene: lazyScene(() =>
    import("@/components/physics/the-arrow-of-time/reversible-movies-scene").then((m) => ({ default: m.ReversibleMoviesScene })),
  ),
  LoschmidtReversalScene: lazyScene(() =>
    import("@/components/physics/the-arrow-of-time/loschmidt-reversal-scene").then((m) => ({ default: m.LoschmidtReversalScene })),
  ),

  // ─── Module 6 statistical-mechanics (thermo sprint 2026-06-20) ───
  // Dictionary, wave 6, set 1
  StateProductScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/state-product-scene").then((m) => ({ default: m.StateProductScene })),
  ),
  BathContactScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/bath-contact-scene").then((m) => ({ default: m.BathContactScene })),
  ),
  EnergyPeakScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/energy-peak-scene").then((m) => ({ default: m.EnergyPeakScene })),
  ),
  OpenWindowScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/open-window-scene").then((m) => ({ default: m.OpenWindowScene })),
  ),
  OxygenSiteScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/oxygen-site-scene").then((m) => ({ default: m.OxygenSiteScene })),
  ),
  WaveOverlapScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/wave-overlap-scene").then((m) => ({ default: m.WaveOverlapScene })),
  ),
  WavelengthRangeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/wavelength-range-scene").then((m) => ({ default: m.WavelengthRangeScene })),
  ),
  MatterFlowScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/matter-flow-scene").then((m) => ({ default: m.MatterFlowScene })),
  ),
  GasPotentialScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/gas-potential-scene").then((m) => ({ default: m.GasPotentialScene })),
  ),
  SumOverStatesScene: lazyScene(() =>
    import("@/components/physics/the-partition-function/sum-over-states-scene").then((m) => ({ default: m.SumOverStatesScene })),
  ),
  TwoLevelSystemScene: lazyScene(() =>
    import("@/components/physics/the-partition-function/two-level-system-scene").then((m) => ({ default: m.TwoLevelSystemScene })),
  ),
  PartitionToThermoScene: lazyScene(() =>
    import("@/components/physics/the-partition-function/partition-to-thermo-scene").then((m) => ({ default: m.PartitionToThermoScene })),
  ),
  GibbsCrossingScene: lazyScene(() =>
    import("@/components/physics/free-energies-and-maxwells-demon/gibbs-crossing-scene").then((m) => ({ default: m.GibbsCrossingScene })),
  ),
  DemonLedgerScene: lazyScene(() =>
    import("@/components/physics/free-energies-and-maxwells-demon/demon-ledger-scene").then((m) => ({ default: m.DemonLedgerScene })),
  ),
  SzilardEngineScene: lazyScene(() =>
    import("@/components/physics/free-energies-and-maxwells-demon/szilard-engine-scene").then((m) => ({ default: m.SzilardEngineScene })),
  ),
  FluctuationScalingScene: lazyScene(() =>
    import("@/components/physics/fluctuations-and-dissipation/fluctuation-scaling-scene").then((m) => ({ default: m.FluctuationScalingScene })),
  ),
  JohnsonNyquistScene: lazyScene(() =>
    import("@/components/physics/fluctuations-and-dissipation/johnson-nyquist-scene").then((m) => ({ default: m.JohnsonNyquistScene })),
  ),
  EnergyLedgerScene: lazyScene(() =>
    import("@/components/physics/energy-ledger-scene").then((m) => ({ default: m.EnergyLedgerScene })),
  ),
  CollisionOutcomeScene: lazyScene(() =>
    import("@/components/physics/collision-outcome-scene").then((m) => ({ default: m.CollisionOutcomeScene })),
  ),
  GlancingCollisionScene: lazyScene(() =>
    import("@/components/physics/glancing-collision-scene").then((m) => ({ default: m.GlancingCollisionScene })),
  ),
  EpicycleEquivalenceScene: lazyScene(() =>
    import("@/components/physics/epicycle-equivalence-scene").then((m) => ({ default: m.EpicycleEquivalenceScene })),
  ),
  QuadrantScene: lazyScene(() =>
    import("@/components/physics/quadrant-scene").then((m) => ({ default: m.QuadrantScene })),
  ),
  QuadrantPrecisionScene: lazyScene(() =>
    import("@/components/physics/quadrant-precision-scene").then((m) => ({ default: m.QuadrantPrecisionScene })),
  ),
  AstrolabeScene: lazyScene(() =>
    import("@/components/physics/astrolabe-scene").then((m) => ({ default: m.AstrolabeScene })),
  ),
  StereographicScene: lazyScene(() =>
    import("@/components/physics/stereographic-scene").then((m) => ({ default: m.StereographicScene })),
  ),
  EscapementScene: lazyScene(() =>
    import("@/components/physics/escapement-scene").then((m) => ({ default: m.EscapementScene })),
  ),
  ClockRateScene: lazyScene(() =>
    import("@/components/physics/clock-rate-scene").then((m) => ({ default: m.ClockRateScene })),
  ),
  TelescopeRaysScene: lazyScene(() =>
    import("@/components/physics/telescope-rays-scene").then((m) => ({ default: m.TelescopeRaysScene })),
  ),
  TelescopeResolutionScene: lazyScene(() =>
    import("@/components/physics/telescope-resolution-scene").then((m) => ({ default: m.TelescopeResolutionScene })),
  ),
  ShmPhaseShiftScene: lazyScene(() =>
    import("@/components/physics/shm-phase-shift-scene").then((m) => ({ default: m.ShmPhaseShiftScene })),
  ),
  RestoringForceGraphScene: lazyScene(() =>
    import("@/components/physics/restoring-force-graph-scene").then((m) => ({ default: m.RestoringForceGraphScene })),
  ),
  PhasePortraitPendulumScene: lazyScene(() =>
    import("@/components/physics/phase-portrait-pendulum-scene").then((m) => ({ default: m.PhasePortraitPendulumScene })),
  ),
  PhasePortraitDampingScene: lazyScene(() =>
    import("@/components/physics/phase-portrait-damping-scene").then((m) => ({ default: m.PhasePortraitDampingScene })),
  ),
  InverseSquareSpreadScene: lazyScene(() =>
    import("@/components/physics/inverse-square-spread-scene").then((m) => ({ default: m.InverseSquareSpreadScene })),
  ),
  InverseSquareDoublingScene: lazyScene(() =>
    import("@/components/physics/inverse-square-doubling-scene").then((m) => ({ default: m.InverseSquareDoublingScene })),
  ),
  InverseSquareLimitsScene: lazyScene(() =>
    import("@/components/physics/inverse-square-limits-scene").then((m) => ({ default: m.InverseSquareLimitsScene })),
  ),
  EccentricityConicsScene: lazyScene(() =>
    import("@/components/physics/eccentricity-conics-scene").then((m) => ({ default: m.EccentricityConicsScene })),
  ),
  EccentricitySunlightScene: lazyScene(() =>
    import("@/components/physics/eccentricity-sunlight-scene").then((m) => ({ default: m.EccentricitySunlightScene })),
  ),
  EllipseSquashScene: lazyScene(() =>
    import("@/components/physics/ellipse-squash-scene").then((m) => ({ default: m.EllipseSquashScene })),
  ),
  EllipseConeCutScene: lazyScene(() =>
    import("@/components/physics/ellipse-cone-cut-scene").then((m) => ({ default: m.EllipseConeCutScene })),
  ),
  FocusReflectionScene: lazyScene(() =>
    import("@/components/physics/focus-reflection-scene").then((m) => ({ default: m.FocusReflectionScene })),
  ),
  FocusOrbitScene: lazyScene(() =>
    import("@/components/physics/focus-orbit-scene").then((m) => ({ default: m.FocusOrbitScene })),
  ),
  SemiMajorAxisPeriodScene: lazyScene(() =>
    import("@/components/physics/semi-major-axis-period-scene").then((m) => ({ default: m.SemiMajorAxisPeriodScene })),
  ),
  SemiMajorAxisAverageScene: lazyScene(() =>
    import("@/components/physics/semi-major-axis-average-scene").then((m) => ({ default: m.SemiMajorAxisAverageScene })),
  ),
  SemiMajorAxisLawScene: lazyScene(() =>
    import("@/components/physics/semi-major-axis-law-scene").then((m) => ({ default: m.SemiMajorAxisLawScene })),
  ),
  PotentialEnergyLandscapeScene: lazyScene(() =>
    import("@/components/physics/potential-energy-landscape-scene").then((m) => ({ default: m.PotentialEnergyLandscapeScene })),
  ),
  PotentialEnergyZeroScene: lazyScene(() =>
    import("@/components/physics/potential-energy-zero-scene").then((m) => ({ default: m.PotentialEnergyZeroScene })),
  ),
  TorqueWrenchScene: lazyScene(() =>
    import("@/components/physics/torque-wrench-scene").then((m) => ({ default: m.TorqueWrenchScene })),
  ),
  TorquePowerCurvesScene: lazyScene(() =>
    import("@/components/physics/torque-power-curves-scene").then((m) => ({ default: m.TorquePowerCurvesScene })),
  ),
  KineticEnergyStoppingScene: lazyScene(() =>
    import("@/components/physics/kinetic-energy-stopping-scene").then((m) => ({ default: m.KineticEnergyStoppingScene })),
  ),
  KineticEnergyPushScene: lazyScene(() =>
    import("@/components/physics/kinetic-energy-push-scene").then((m) => ({ default: m.KineticEnergyPushScene })),
  ),
  KineticEnergyObserverScene: lazyScene(() =>
    import("@/components/physics/kinetic-energy-observer-scene").then((m) => ({ default: m.KineticEnergyObserverScene })),
  ),
  MomentumStoppingScene: lazyScene(() =>
    import("@/components/physics/momentum-stopping-scene").then((m) => ({ default: m.MomentumStoppingScene })),
  ),
  MomentumImpulseScene: lazyScene(() =>
    import("@/components/physics/momentum-impulse-scene").then((m) => ({ default: m.MomentumImpulseScene })),
  ),
  MomentumRecoilScene: lazyScene(() =>
    import("@/components/physics/momentum-recoil-scene").then((m) => ({ default: m.MomentumRecoilScene })),
  ),
  CoriolisTwoViewsScene: lazyScene(() =>
    import("@/components/physics/coriolis-two-views-scene").then((m) => ({ default: m.CoriolisTwoViewsScene })),
  ),
  CoriolisLatitudeScene: lazyScene(() =>
    import("@/components/physics/coriolis-latitude-scene").then((m) => ({ default: m.CoriolisLatitudeScene })),
  ),
  FoucaultPendulumScene: lazyScene(() =>
    import("@/components/physics/foucault-pendulum-scene").then((m) => ({ default: m.FoucaultPendulumScene })),
  ),
  ProjectileDropScene: lazyScene(() =>
    import("@/components/physics/projectile-drop-scene").then((m) => ({ default: m.ProjectileDropScene })),
  ),
  ProjectileDragScene: lazyScene(() =>
    import("@/components/physics/projectile-drag-scene").then((m) => ({ default: m.ProjectileDragScene })),
  ),
  ProjectileRangeScene: lazyScene(() =>
    import("@/components/physics/projectile-range-scene").then((m) => ({ default: m.ProjectileRangeScene })),
  ),
  SkydiverSpeedScene: lazyScene(() =>
    import("@/components/physics/skydiver-speed-scene").then((m) => ({ default: m.SkydiverSpeedScene })),
  ),
  TerminalSpeedSizeScene: lazyScene(() =>
    import("@/components/physics/terminal-speed-size-scene").then((m) => ({ default: m.TerminalSpeedSizeScene })),
  ),
  BendGripScene: lazyScene(() =>
    import("@/components/physics/bend-grip-scene").then((m) => ({ default: m.BendGripScene })),
  ),
  PushedSwingScene: lazyScene(() =>
    import("@/components/physics/pushed-swing-scene").then((m) => ({ default: m.PushedSwingScene })),
  ),
  PassingSirenScene: lazyScene(() =>
    import("@/components/physics/passing-siren-scene").then((m) => ({ default: m.PassingSirenScene })),
  ),
  DopplerWhoMovesScene: lazyScene(() =>
    import("@/components/physics/doppler-who-moves-scene").then((m) => ({ default: m.DopplerWhoMovesScene })),
  ),
  DoubleSlitEnvelopeScene: lazyScene(() =>
    import("@/components/physics/double-slit-envelope-scene").then((m) => ({ default: m.DoubleSlitEnvelopeScene })),
  ),
  RedshiftSpectrumScene: lazyScene(() =>
    import("@/components/physics/redshift-spectrum-scene").then((m) => ({ default: m.RedshiftSpectrumScene })),
  ),
  RedshiftTravelTimeScene: lazyScene(() =>
    import("@/components/physics/redshift-travel-time-scene").then((m) => ({ default: m.RedshiftTravelTimeScene })),
  ),
  HeatFlowBlocksScene: lazyScene(() =>
    import("@/components/physics/heat-flow-blocks-scene").then((m) => ({ default: m.HeatFlowBlocksScene })),
  ),
  HeatEngineLimitScene: lazyScene(() =>
    import("@/components/physics/heat-engine-limit-scene").then((m) => ({ default: m.HeatEngineLimitScene })),
  ),
  GasSpreadingScene: lazyScene(() =>
    import("@/components/physics/gas-spreading-scene").then((m) => ({ default: m.GasSpreadingScene })),
  ),
  IceToSteamEntropyScene: lazyScene(() =>
    import("@/components/physics/ice-to-steam-entropy-scene").then((m) => ({ default: m.IceToSteamEntropyScene })),
  ),
  GasToZeroScene: lazyScene(() =>
    import("@/components/physics/gas-to-zero-scene").then((m) => ({ default: m.GasToZeroScene })),
  ),
  TemperatureLadderScene: lazyScene(() =>
    import("@/components/physics/temperature-ladder-scene").then((m) => ({ default: m.TemperatureLadderScene })),
  ),
  HeatOrWorkScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/heat-or-work-scene").then((m) => ({ default: m.HeatOrWorkScene })),
  ),
  WaterCalorieCurveScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/water-calorie-curve-scene").then((m) => ({ default: m.WaterCalorieCurveScene })),
  ),
  EnergyLadderScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/energy-ladder-scene").then((m) => ({ default: m.EnergyLadderScene })),
  ),
  OneJouleLiftScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/one-joule-lift-scene").then((m) => ({ default: m.OneJouleLiftScene })),
  ),
  EquivalentMeasurementsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/equivalent-measurements-scene").then((m) => ({ default: m.EquivalentMeasurementsScene })),
  ),
  BarometerScene: lazyScene(() =>
    import("@/components/physics/barometer-scene").then((m) => ({ default: m.BarometerScene })),
  ),
  MuonSpinRingScene: lazyScene(() =>
    import("@/components/physics/muon-spin-ring-scene").then((m) => ({ default: m.MuonSpinRingScene })),
  ),
  MagneticMomentTestScene: lazyScene(() =>
    import("@/components/physics/magnetic-moment-test-scene").then((m) => ({ default: m.MagneticMomentTestScene })),
  ),
  MagneticCoolingEntropyScene: lazyScene(() =>
    import("@/components/physics/magnetic-cooling-entropy-scene").then((m) => ({ default: m.MagneticCoolingEntropyScene })),
  ),
  MagneticCoolingStepsScene: lazyScene(() =>
    import("@/components/physics/magnetic-cooling-steps-scene").then((m) => ({ default: m.MagneticCoolingStepsScene })),
  ),
  PressureAltitudeScene: lazyScene(() =>
    import("@/components/physics/pressure-altitude-scene").then((m) => ({ default: m.PressureAltitudeScene })),
  ),
  DraggedBeadScene: lazyScene(() =>
    import("@/components/physics/dragged-bead-scene").then((m) => ({ default: m.DraggedBeadScene })),
  ),
  PerrinHeightScene: lazyScene(() =>
    import("@/components/physics/perrin-height-scene").then((m) => ({ default: m.PerrinHeightScene })),
  ),
  CrystalCountScene: lazyScene(() =>
    import("@/components/physics/crystal-count-scene").then((m) => ({ default: m.CrystalCountScene })),
  ),
  ArrheniusPlotScene: lazyScene(() =>
    import("@/components/physics/arrhenius-plot-scene").then((m) => ({ default: m.ArrheniusPlotScene })),
  ),
  WeighedInWaterScene: lazyScene(() =>
    import("@/components/physics/weighed-in-water-scene").then((m) => ({ default: m.WeighedInWaterScene })),
  ),
  OhmsLawCurvesScene: lazyScene(() =>
    import("@/components/physics/ohms-law-curves-scene").then((m) => ({ default: m.OhmsLawCurvesScene })),
  ),
  WireResistanceScene: lazyScene(() =>
    import("@/components/physics/wire-resistance-scene").then((m) => ({ default: m.WireResistanceScene })),
  ),
  ChargeInsideCageScene: lazyScene(() =>
    import("@/components/physics/charge-inside-cage-scene").then((m) => ({ default: m.ChargeInsideCageScene })),
  ),
  MeshLeakageScene: lazyScene(() =>
    import("@/components/physics/mesh-leakage-scene").then((m) => ({ default: m.MeshLeakageScene })),
  ),
  ClusterCollisionScene: lazyScene(() =>
    import("@/components/physics/dark-matter-and-dark-energy/cluster-collision-scene").then((m) => ({ default: m.ClusterCollisionScene })),
  ),
  EscapeLaunchScene: lazyScene(() =>
    import("@/components/physics/escape-launch-scene").then((m) => ({ default: m.EscapeLaunchScene })),
  ),
  EscapeHeightScene: lazyScene(() =>
    import("@/components/physics/escape-height-scene").then((m) => ({ default: m.EscapeHeightScene })),
  ),
  // Quantum § 05 · black-body-radiation
  GlowColorScene: lazyScene(() =>
    import("@/components/physics/black-body-radiation/glow-color-scene").then((m) => ({ default: m.GlowColorScene })),
  ),
  PlanckSpectrumScene: lazyScene(() =>
    import("@/components/physics/black-body-radiation/planck-spectrum-scene").then((m) => ({ default: m.PlanckSpectrumScene })),
  ),
  ModeEnergyScene: lazyScene(() =>
    import("@/components/physics/black-body-radiation/mode-energy-scene").then((m) => ({ default: m.ModeEnergyScene })),
  ),
  // Quantum § 05 · the-photoelectric-effect
  PhotoelectricBenchScene: lazyScene(() =>
    import("@/components/physics/the-photoelectric-effect/photoelectric-bench-scene").then((m) => ({ default: m.PhotoelectricBenchScene })),
  ),
  StoppingVoltageScene: lazyScene(() =>
    import("@/components/physics/the-photoelectric-effect/stopping-voltage-scene").then((m) => ({ default: m.StoppingVoltageScene })),
  ),
  PhotocurrentCurvesScene: lazyScene(() =>
    import("@/components/physics/the-photoelectric-effect/photocurrent-curves-scene").then((m) => ({ default: m.PhotocurrentCurvesScene })),
  ),
  // Quantum § 05 · the-momentum-of-light
  ComptonCollisionScene: lazyScene(() =>
    import("@/components/physics/the-momentum-of-light/compton-collision-scene").then((m) => ({ default: m.ComptonCollisionScene })),
  ),
  ComptonShiftGraphScene: lazyScene(() =>
    import("@/components/physics/the-momentum-of-light/compton-shift-graph-scene").then((m) => ({ default: m.ComptonShiftGraphScene })),
  ),
  ComptonSpectrumScene: lazyScene(() =>
    import("@/components/physics/the-momentum-of-light/compton-spectrum-scene").then((m) => ({ default: m.ComptonSpectrumScene })),
  ),
  // Quantum § 05 · the-bohr-atom
  RutherfordScatteringScene: lazyScene(() =>
    import("@/components/physics/the-bohr-atom/rutherford-scattering-scene").then((m) => ({ default: m.RutherfordScatteringScene })),
  ),
  BohrTransitionsScene: lazyScene(() =>
    import("@/components/physics/the-bohr-atom/bohr-transitions-scene").then((m) => ({ default: m.BohrTransitionsScene })),
  ),
  HydrogenSeriesScene: lazyScene(() =>
    import("@/components/physics/the-bohr-atom/hydrogen-series-scene").then((m) => ({ default: m.HydrogenSeriesScene })),
  ),
  // Quantum § 05 · the-franck-hertz-experiment
  FranckHertzTubeScene: lazyScene(() =>
    import("@/components/physics/the-franck-hertz-experiment/franck-hertz-tube-scene").then((m) => ({ default: m.FranckHertzTubeScene })),
  ),
  FranckHertzCurveScene: lazyScene(() =>
    import("@/components/physics/the-franck-hertz-experiment/franck-hertz-curve-scene").then((m) => ({ default: m.FranckHertzCurveScene })),
  ),
  MercuryLevelsScene: lazyScene(() =>
    import("@/components/physics/the-franck-hertz-experiment/mercury-levels-scene").then((m) => ({ default: m.MercuryLevelsScene })),
  ),
  // Quantum § 05 · de-broglie-matter-waves
  MatterWavelengthScene: lazyScene(() =>
    import("@/components/physics/de-broglie-matter-waves/matter-wavelength-scene").then((m) => ({ default: m.MatterWavelengthScene })),
  ),
  WavelengthEnergyScene: lazyScene(() =>
    import("@/components/physics/de-broglie-matter-waves/wavelength-energy-scene").then((m) => ({ default: m.WavelengthEnergyScene })),
  ),
  OrbitStandingWaveScene: lazyScene(() =>
    import("@/components/physics/de-broglie-matter-waves/orbit-standing-wave-scene").then((m) => ({ default: m.OrbitStandingWaveScene })),
  ),
  // Quantum § 05 · electron-diffraction
  DavissonGermerScene: lazyScene(() =>
    import("@/components/physics/electron-diffraction/davisson-germer-scene").then((m) => ({ default: m.DavissonGermerScene })),
  ),
  BraggPlanesScene: lazyScene(() =>
    import("@/components/physics/electron-diffraction/bragg-planes-scene").then((m) => ({ default: m.BraggPlanesScene })),
  ),
  ThomsonRingsScene: lazyScene(() =>
    import("@/components/physics/electron-diffraction/thomson-rings-scene").then((m) => ({ default: m.ThomsonRingsScene })),
  ),
  // Quantum § 05 · wave-packets-and-group-velocity
  PacketBuilderScene: lazyScene(() =>
    import("@/components/physics/wave-packets-and-group-velocity/packet-builder-scene").then((m) => ({ default: m.PacketBuilderScene })),
  ),
  PhaseGroupScene: lazyScene(() =>
    import("@/components/physics/wave-packets-and-group-velocity/phase-group-scene").then((m) => ({ default: m.PhaseGroupScene })),
  ),
  PacketSpreadingScene: lazyScene(() =>
    import("@/components/physics/wave-packets-and-group-velocity/packet-spreading-scene").then((m) => ({ default: m.PacketSpreadingScene })),
  ),
  // Quantum § 05 · the-double-slit-one-at-a-time
  ElectronBuildupScene: lazyScene(() =>
    import("@/components/physics/the-double-slit-one-at-a-time/electron-buildup-scene").then((m) => ({ default: m.ElectronBuildupScene })),
  ),
  TwoPathPhasorScene: lazyScene(() =>
    import("@/components/physics/the-double-slit-one-at-a-time/two-path-phasor-scene").then((m) => ({ default: m.TwoPathPhasorScene })),
  ),
  WhichPathScene: lazyScene(() =>
    import("@/components/physics/the-double-slit-one-at-a-time/which-path-scene").then((m) => ({ default: m.WhichPathScene })),
  ),
  // Quantum § 05 · dictionary-duality
  CrystalLatticeScene: lazyScene(() =>
    import("@/components/physics/dictionary-duality/crystal-lattice-scene").then((m) => ({ default: m.CrystalLatticeScene })),
  ),
  ElectronBiprismScene: lazyScene(() =>
    import("@/components/physics/dictionary-duality/electron-biprism-scene").then((m) => ({ default: m.ElectronBiprismScene })),
  ),
  MatterRecordsScene: lazyScene(() =>
    import("@/components/physics/dictionary-duality/matter-records-scene").then((m) => ({ default: m.MatterRecordsScene })),
  ),
  MicroscopeResolutionScene: lazyScene(() =>
    import("@/components/physics/dictionary-duality/microscope-resolution-scene").then((m) => ({ default: m.MicroscopeResolutionScene })),
  ),
  // Quantum § 05 · dictionary: wave speeds
  DispersionRelationScene: lazyScene(() =>
    import("@/components/physics/dictionary-duality/dispersion-relation-scene").then((m) => ({ default: m.DispersionRelationScene })),
  ),
  WaterWaveGroupScene: lazyScene(() =>
    import("@/components/physics/dictionary-duality/water-wave-group-scene").then((m) => ({ default: m.WaterWaveGroupScene })),
  ),
  // Quantum § 05 · dictionary: quantum-eraser, fringe-visibility
  QuantumEraserScene: lazyScene(() =>
    import("@/components/physics/dictionary-duality/quantum-eraser-scene").then((m) => ({ default: m.QuantumEraserScene })),
  ),
  StarVisibilityScene: lazyScene(() =>
    import("@/components/physics/dictionary-duality/star-visibility-scene").then((m) => ({ default: m.StarVisibilityScene })),
  ),
  // Quantum § 05 · dictionary: correspondence-principle
  BohrCorrespondenceScene: lazyScene(() =>
    import("@/components/physics/the-bohr-atom/bohr-correspondence-scene").then((m) => ({ default: m.BohrCorrespondenceScene })),
  ),
  // Classical mechanics § 01 · dictionary: friction and drag
  FrictionContactScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/friction-contact-scene").then((m) => ({ default: m.FrictionContactScene })),
  ),
  StaticRestScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/static-rest-scene").then((m) => ({ default: m.StaticRestScene })),
  ),
  SlidingStopScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/sliding-stop-scene").then((m) => ({ default: m.SlidingStopScene })),
  ),
  BrakeFrictionScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/brake-friction-scene").then((m) => ({ default: m.BrakeFrictionScene })),
  ),
  CyclistDragScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/cyclist-drag-scene").then((m) => ({ default: m.CyclistDragScene })),
  ),
  SphereDragScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/sphere-drag-scene").then((m) => ({ default: m.SphereDragScene })),
  ),
  DragShapesScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/drag-shapes-scene").then((m) => ({ default: m.DragShapesScene })),
  ),
  FallingBallScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/falling-ball-scene").then((m) => ({ default: m.FallingBallScene })),
  ),
  OilDropScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/oil-drop-scene").then((m) => ({ default: m.OilDropScene })),
  ),
  // Relativity § 04 · dictionary-foundations-1
  CollisionTwoFramesScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/collision-two-frames-scene").then((m) => ({ default: m.CollisionTwoFramesScene })),
  ),
  GalileanRulersScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/galilean-rulers-scene").then((m) => ({ default: m.GalileanRulersScene })),
  ),
  SharedNowScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/shared-now-scene").then((m) => ({ default: m.SharedNowScene })),
  ),
  ClockLagScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/clock-lag-scene").then((m) => ({ default: m.ClockLagScene })),
  ),
  LightTravelScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/light-travel-scene").then((m) => ({ default: m.LightTravelScene })),
  ),
  LightSpeedHistoryScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/light-speed-history-scene").then((m) => ({ default: m.LightSpeedHistoryScene })),
  ),
  AirOrWaterScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/air-or-water-scene").then((m) => ({ default: m.AirOrWaterScene })),
  ),
  // Classical mechanics § 01 · dictionary: frames of reference
  FreeBallFramesScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/free-ball-frames-scene").then((m) => ({ default: m.FreeBallFramesScene })),
  ),
  HangingLampScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/hanging-lamp-scene").then((m) => ({ default: m.HangingLampScene })),
  ),
  SpinningWaterScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/spinning-water-scene").then((m) => ({ default: m.SpinningWaterScene })),
  ),
  LatitudeConeScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/latitude-cone-scene").then((m) => ({ default: m.LatitudeConeScene })),
  ),
  // Classical mechanics § 01 · dictionary-motion-1
  LapVelocityScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/lap-velocity-scene").then((m) => ({ default: m.LapVelocityScene })),
  ),
  RelativeVelocityScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/relative-velocity-scene").then((m) => ({ default: m.RelativeVelocityScene })),
  ),
  DerivativeCurveScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/derivative-curve-scene").then((m) => ({ default: m.DerivativeCurveScene })),
  ),
  FallWorldsScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/fall-worlds-scene").then((m) => ({ default: m.FallWorldsScene })),
  ),
  GravityLatitudeScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/gravity-latitude-scene").then((m) => ({ default: m.GravityLatitudeScene })),
  ),
  GravityDepthScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/gravity-depth-scene").then((m) => ({ default: m.GravityDepthScene })),
  ),
  BrakingGraphsScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/braking-graphs-scene").then((m) => ({ default: m.BrakingGraphsScene })),
  ),
  // Classical mechanics § 01 · dictionary: vector, parabola, range, monkey-and-hunter, weight
  VectorAngleScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/vector-angle-scene").then((m) => ({ default: m.VectorAngleScene })),
  ),
  ParabolaFocusScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/parabola-focus-scene").then((m) => ({ default: m.ParabolaFocusScene })),
  ),
  ThrowEllipseScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/throw-ellipse-scene").then((m) => ({ default: m.ThrowEllipseScene })),
  ),
  RangeSpeedScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/range-speed-scene").then((m) => ({ default: m.RangeSpeedScene })),
  ),
  MonkeyHeightsScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/monkey-heights-scene").then((m) => ({ default: m.MonkeyHeightsScene })),
  ),
  LiftScaleScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/lift-scale-scene").then((m) => ({ default: m.LiftScaleScene })),
  ),
  WeightHeightScene: lazyScene(() =>
    import("@/components/physics/dictionary-motion/weight-height-scene").then((m) => ({ default: m.WeightHeightScene })),
  ),
  ResistivityLadderScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/resistivity-ladder-scene").then((m) => ({ default: m.ResistivityLadderScene })),
  ),
  HeatAndConductionScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/heat-and-conduction-scene").then((m) => ({ default: m.HeatAndConductionScene })),
  ),
  ChargeTransferScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/charge-transfer-scene").then((m) => ({ default: m.ChargeTransferScene })),
  ),
  ChargeUnitScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/charge-unit-scene").then((m) => ({ default: m.ChargeUnitScene })),
  ),
  ChargeScaleScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/charge-scale-scene").then((m) => ({ default: m.ChargeScaleScene })),
  ),
  BatteryChargeScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/battery-charge-scene").then((m) => ({ default: m.BatteryChargeScene })),
  ),
  CavendishBalanceScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/cavendish-balance-scene").then((m) => ({ default: m.CavendishBalanceScene })),
  ),
  CrossingPulsesScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/crossing-pulses-scene").then((m) => ({ default: m.CrossingPulsesScene })),
  ),
  InductionStepsScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/induction-steps-scene").then((m) => ({ default: m.InductionStepsScene })),
  ),
  NeutralPullScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/neutral-pull-scene").then((m) => ({ default: m.NeutralPullScene })),
  ),
  SphereFluxScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/sphere-flux-scene").then((m) => ({ default: m.SphereFluxScene })),
  ),
  SlopeMapScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/slope-map-scene").then((m) => ({ default: m.SlopeMapScene })),
  ),
  PathWorkScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/path-work-scene").then((m) => ({ default: m.PathWorkScene })),
  ),
  BoxFlowScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/box-flow-scene").then((m) => ({ default: m.BoxFlowScene })),
  ),
  ChargedLayersScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/charged-layers-scene").then((m) => ({ default: m.ChargedLayersScene })),
  ),
  RelaxationGridScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/relaxation-grid-scene").then((m) => ({ default: m.RelaxationGridScene })),
  ),
  CircleMeanScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/circle-mean-scene").then((m) => ({ default: m.CircleMeanScene })),
  ),
  // Electromagnetism § 02 · dictionary-electrostatics-4
  TestChargePotentialScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/test-charge-potential-scene").then((m) => ({ default: m.TestChargePotentialScene })),
  ),
  VoltEnergyScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/volt-energy-scene").then((m) => ({ default: m.VoltEnergyScene })),
  ),
  JosephsonStepsScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/josephson-steps-scene").then((m) => ({ default: m.JosephsonStepsScene })),
  ),
  StepVoltageScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/step-voltage-scene").then((m) => ({ default: m.StepVoltageScene })),
  ),
  PermittivitySlopeScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/permittivity-slope-scene").then((m) => ({ default: m.PermittivitySlopeScene })),
  ),
  ElectricLightSpeedScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/electric-light-speed-scene").then((m) => ({ default: m.ElectricLightSpeedScene })),
  ),
  WaterDielectricScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/water-dielectric-scene").then((m) => ({ default: m.WaterDielectricScene })),
  ),
  ImagePotentialScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/image-potential-scene").then((m) => ({ default: m.ImagePotentialScene })),
  ),
  // Relativity § 04 · dictionary: aether, interferometer, stellar aberration, length contraction
  AetherModelsScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/aether-models-scene").then((m) => ({ default: m.AetherModelsScene })),
  ),
  LightInWindScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/light-in-wind-scene").then((m) => ({ default: m.LightInWindScene })),
  ),
  AetherSearchesScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/aether-searches-scene").then((m) => ({ default: m.AetherSearchesScene })),
  ),
  MovingMirrorScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/moving-mirror-scene").then((m) => ({ default: m.MovingMirrorScene })),
  ),
  EtalonPeaksScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/etalon-peaks-scene").then((m) => ({ default: m.EtalonPeaksScene })),
  ),
  TiltedTelescopeScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/tilted-telescope-scene").then((m) => ({ default: m.TiltedTelescopeScene })),
  ),
  AberrationYearScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/aberration-year-scene").then((m) => ({ default: m.AberrationYearScene })),
  ),
  TrainAndPlatformLengthScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/train-and-platform-length-scene").then((m) => ({ default: m.TrainAndPlatformLengthScene })),
  ),
  PassingCubePhotoScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/passing-cube-photo-scene").then((m) => ({ default: m.PassingCubePhotoScene })),
  ),
  PaschenCurveScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/paschen-curve-scene").then((m) => ({ default: m.PaschenCurveScene })),
  ),
  AvalancheScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/avalanche-scene").then((m) => ({ default: m.AvalancheScene })),
  ),
  MovingLampScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/moving-lamp-scene").then((m) => ({ default: m.MovingLampScene })),
  ),
  DoubleStarLightScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/double-star-light-scene").then((m) => ({ default: m.DoubleStarLightScene })),
  ),
  LyingLightClockScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/lying-light-clock-scene").then((m) => ({ default: m.LyingLightClockScene })),
  ),
  GammaCurveScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/gamma-curve-scene").then((m) => ({ default: m.GammaCurveScene })),
  ),
  MuonMountainScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/muon-mountain-scene").then((m) => ({ default: m.MuonMountainScene })),
  ),
  EventOrderScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/event-order-scene").then((m) => ({ default: m.EventOrderScene })),
  ),
  BoostGridScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/boost-grid-scene").then((m) => ({ default: m.BoostGridScene })),
  ),
  GalileanLimitScene: lazyScene(() =>
    import("@/components/physics/dictionary-foundations/galilean-limit-scene").then((m) => ({ default: m.GalileanLimitScene })),
  ),
  RollingSphereScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/rolling-sphere-scene").then((m) => ({ default: m.RollingSphereScene })),
  ),
  RodTipFieldScene: lazyScene(() =>
    import("@/components/physics/dictionary-electrostatics/rod-tip-field-scene").then((m) => ({ default: m.RodTipFieldScene })),
  ),

  // Thermodynamics, merged from feat/thermo-s7-phase
  ClausiusClapeyronScene: lazyScene(() =>
    import("@/components/physics/the-clausius-clapeyron-relation/clausius-clapeyron-scene").then((m) => ({ default: m.ClausiusClapeyronScene })),
  ),
  BoilingAltitudeScene: lazyScene(() =>
    import("@/components/physics/the-clausius-clapeyron-relation/boiling-altitude-scene").then((m) => ({ default: m.BoilingAltitudeScene })),
  ),
  SkateBladeScene: lazyScene(() =>
    import("@/components/physics/the-clausius-clapeyron-relation/skate-blade-scene").then((m) => ({ default: m.SkateBladeScene })),
  ),
  CriticalOpalescenceScene: lazyScene(() =>
    import("@/components/physics/critical-phenomena-and-universality/critical-opalescence-scene").then((m) => ({ default: m.CriticalOpalescenceScene })),
  ),
  CriticalExponentScene: lazyScene(() =>
    import("@/components/physics/critical-phenomena-and-universality/critical-exponent-scene").then((m) => ({ default: m.CriticalExponentScene })),
  ),
  LandauFreeEnergyScene: lazyScene(() =>
    import("@/components/physics/critical-phenomena-and-universality/landau-free-energy-scene").then((m) => ({ default: m.LandauFreeEnergyScene })),
  ),
  RgFlowScene: lazyScene(() =>
    import("@/components/physics/critical-phenomena-and-universality/rg-flow-scene").then((m) => ({ default: m.RgFlowScene })),
  ),
  Ising1dScene: lazyScene(() =>
    import("@/components/physics/the-ising-model/ising-1d-scene").then((m) => ({ default: m.Ising1dScene })),
  ),
  PeierlsWallScene: lazyScene(() =>
    import("@/components/physics/the-ising-model/peierls-wall-scene").then((m) => ({ default: m.PeierlsWallScene })),
  ),
  Ising2dScene: lazyScene(() =>
    import("@/components/physics/the-ising-model/ising-2d-scene").then((m) => ({ default: m.Ising2dScene })),
  ),
  IsingPhaseScene: lazyScene(() =>
    import("@/components/physics/the-ising-model/ising-phase-scene").then((m) => ({ default: m.IsingPhaseScene })),
  ),

  // Thermodynamics, merged from feat/thermo-s8-cold
  ReverseCarnotScene: lazyScene(() =>
    import("@/components/physics/refrigerators-and-heat-pumps/reverse-carnot-scene").then((m) => ({ default: m.ReverseCarnotScene })),
  ),
  VapourCompressionScene: lazyScene(() =>
    import("@/components/physics/refrigerators-and-heat-pumps/vapour-compression-scene").then((m) => ({ default: m.VapourCompressionScene })),
  ),
  HeatPumpSeasonScene: lazyScene(() =>
    import("@/components/physics/refrigerators-and-heat-pumps/heat-pump-season-scene").then((m) => ({ default: m.HeatPumpSeasonScene })),
  ),
  CoolingTimelineScene: lazyScene(() =>
    import("@/components/physics/the-approach-to-absolute-zero/cooling-timeline-scene").then((m) => ({ default: m.CoolingTimelineScene })),
  ),
  JouleThomsonInversionScene: lazyScene(() =>
    import("@/components/physics/the-approach-to-absolute-zero/joule-thomson-inversion-scene").then((m) => ({ default: m.JouleThomsonInversionScene })),
  ),
  DopplerCoolingScene: lazyScene(() =>
    import("@/components/physics/the-approach-to-absolute-zero/doppler-cooling-scene").then((m) => ({ default: m.DopplerCoolingScene })),
  ),
  AdiabaticDemagnetisationScene: lazyScene(() =>
    import("@/components/physics/the-approach-to-absolute-zero/adiabatic-demagnetisation-scene").then((m) => ({ default: m.AdiabaticDemagnetisationScene })),
  ),
  ThirdLawEntropyScene: lazyScene(() =>
    import("@/components/physics/the-third-law/third-law-entropy-scene").then((m) => ({ default: m.ThirdLawEntropyScene })),
  ),
  UnattainabilityScene: lazyScene(() =>
    import("@/components/physics/the-third-law/unattainability-scene").then((m) => ({ default: m.UnattainabilityScene })),
  ),
  IceRulesScene: lazyScene(() =>
    import("@/components/physics/the-third-law/ice-rules-scene").then((m) => ({ default: m.IceRulesScene })),
  ),
  // Thermodynamics FIG.31
  DeBroglieOverlapScene: lazyScene(() =>
    import("@/components/physics/bose-einstein-condensation/de-broglie-overlap-scene").then((m) => ({ default: m.DeBroglieOverlapScene })),
  ),
  CondensateFractionScene: lazyScene(() =>
    import("@/components/physics/bose-einstein-condensation/condensate-fraction-scene").then((m) => ({ default: m.CondensateFractionScene })),
  ),
  BecTimeOfFlightScene: lazyScene(() =>
    import("@/components/physics/bose-einstein-condensation/bec-time-of-flight-scene").then((m) => ({ default: m.BecTimeOfFlightScene })),
  ),
  CosmicEntropyBudgetScene: lazyScene(() =>
    import("@/components/physics/thermodynamics-of-the-universe/cosmic-entropy-budget-scene").then((m) => ({ default: m.CosmicEntropyBudgetScene })),
  ),
  GravityClumpingScene: lazyScene(() =>
    import("@/components/physics/thermodynamics-of-the-universe/gravity-clumping-scene").then((m) => ({ default: m.GravityClumpingScene })),
  ),
  HawkingVersusCmbScene: lazyScene(() =>
    import("@/components/physics/thermodynamics-of-the-universe/hawking-versus-cmb-scene").then((m) => ({ default: m.HawkingVersusCmbScene })),
  ),
  FarFutureTimelineScene: lazyScene(() =>
    import("@/components/physics/thermodynamics-of-the-universe/far-future-timeline-scene").then((m) => ({ default: m.FarFutureTimelineScene })),
  ),
  // Thermodynamics FIG.33
  SunEarthEntropyScene: lazyScene(() =>
    import("@/components/physics/thermodynamics-meets-life/sun-earth-entropy-scene").then((m) => ({ default: m.SunEarthEntropyScene })),
  ),
  MetabolicScalingScene: lazyScene(() =>
    import("@/components/physics/thermodynamics-meets-life/metabolic-scaling-scene").then((m) => ({ default: m.MetabolicScalingScene })),
  ),
  AtpCouplingScene: lazyScene(() =>
    import("@/components/physics/thermodynamics-meets-life/atp-coupling-scene").then((m) => ({ default: m.AtpCouplingScene })),
  ),
  BenardCellsScene: lazyScene(() =>
    import("@/components/physics/thermodynamics-meets-life/benard-cells-scene").then((m) => ({ default: m.BenardCellsScene })),
  ),
  // Thermodynamics dictionary, wave 1 set 3
  EinsteinSolidScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/einstein-solid-scene").then((m) => ({ default: m.EinsteinSolidScene })),
  ),
  CoolingCorrectionScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/cooling-correction-scene").then((m) => ({ default: m.CoolingCorrectionScene })),
  ),
  WaterDensityScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/water-density-scene").then((m) => ({ default: m.WaterDensityScene })),
  ),
  // Thermodynamics dictionary, wave 1 set 1
  GasThermometerLimitScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/gas-thermometer-limit-scene").then((m) => ({ default: m.GasThermometerLimitScene })),
  ),
  SensorScalesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/sensor-scales-scene").then((m) => ({ default: m.SensorScalesScene })),
  ),
  ZerothLawScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/zeroth-law-scene").then((m) => ({ default: m.ZerothLawScene })),
  ),
  // Thermodynamics dictionary, wave 2 set 3
  ReservoirSizeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/reservoir-size-scene").then((m) => ({ default: m.ReservoirSizeScene })),
  ),
  HeatingInStepsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/heating-in-steps-scene").then((m) => ({ default: m.HeatingInStepsScene })),
  ),
  ThreeExpansionsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/three-expansions-scene").then((m) => ({ default: m.ThreeExpansionsScene })),
  ),
  StateEquationScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/state-equation-scene").then((m) => ({ default: m.StateEquationScene })),
  ),
  // Thermodynamics dictionary, wave 2 set 2
  LoadedPistonScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/loaded-piston-scene").then((m) => ({ default: m.LoadedPistonScene })),
  ),
  PistonWavesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/piston-waves-scene").then((m) => ({ default: m.PistonWavesScene })),
  ),
  RoundTripCostScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/round-trip-cost-scene").then((m) => ({ default: m.RoundTripCostScene })),
  ),
  // Thermodynamics dictionary, wave 3 set 3
  UphillHeatScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/uphill-heat-scene").then((m) => ({ default: m.UphillHeatScene })),
  ),
  ReturnStrokeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/return-stroke-scene").then((m) => ({ default: m.ReturnStrokeScene })),
  ),
  OverbalancedWheelScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/overbalanced-wheel-scene").then((m) => ({ default: m.OverbalancedWheelScene })),
  ),
  ClausiusSumScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/clausius-sum-scene").then((m) => ({ default: m.ClausiusSumScene })),
  ),
  EnsembleCopiesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/ensemble-copies-scene").then((m) => ({ default: m.EnsembleCopiesScene })),
  ),
  FixedEnergyStatesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/fixed-energy-states-scene").then((m) => ({ default: m.FixedEnergyStatesScene })),
  ),
  AddingUpScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/adding-up-scene").then((m) => ({ default: m.AddingUpScene })),
  ),
  ExtensiveRangeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/extensive-range-scene").then((m) => ({ default: m.ExtensiveRangeScene })),
  ),
  WeightedMeanScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/weighted-mean-scene").then((m) => ({ default: m.WeightedMeanScene })),
  ),
  UnmixingCostScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/unmixing-cost-scene").then((m) => ({ default: m.UnmixingCostScene })),
  ),
  // Thermodynamics dictionary, wave 5 set 1
  BagAtDepthScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/bag-at-depth-scene").then((m) => ({ default: m.BagAtDepthScene })),
  ),
  HotAirLiftScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/hot-air-lift-scene").then((m) => ({ default: m.HotAirLiftScene })),
  ),
  GasConstantLimitScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/gas-constant-limit-scene").then((m) => ({ default: m.GasConstantLimitScene })),
  ),
  GasLawRectangleScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/gas-law-rectangle-scene").then((m) => ({ default: m.GasLawRectangleScene })),
  ),
  MoleCubesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/mole-cubes-scene").then((m) => ({ default: m.MoleCubesScene })),
  ),
  HydrogenRecipeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/hydrogen-recipe-scene").then((m) => ({ default: m.HydrogenRecipeScene })),
  ),
  // Thermodynamics dictionary, wave 3 set 2
  RubbingPistonScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/rubbing-piston-scene").then((m) => ({ default: m.RubbingPistonScene })),
  ),
  IsentropicEfficiencyScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/isentropic-efficiency-scene").then((m) => ({ default: m.IsentropicEfficiencyScene })),
  ),
  DieselCycleScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/diesel-cycle-scene").then((m) => ({ default: m.DieselCycleScene })),
  ),
  CompressionIgnitionScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/compression-ignition-scene").then((m) => ({ default: m.CompressionIgnitionScene })),
  ),
  SteamPlantScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/steam-plant-scene").then((m) => ({ default: m.SteamPlantScene })),
  ),
  // Thermodynamics dictionary, wave 4 set 3
  ArrangementScaleScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/arrangement-scale-scene").then((m) => ({ default: m.ArrangementScaleScene })),
  ),
  EqualSquaresScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/equal-squares-scene").then((m) => ({ default: m.EqualSquaresScene })),
  ),
  PhononChainScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/phonon-chain-scene").then((m) => ({ default: m.PhononChainScene })),
  ),
  DebyeFitScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/debye-fit-scene").then((m) => ({ default: m.DebyeFitScene })),
  ),
  DebyeModesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/debye-modes-scene").then((m) => ({ default: m.DebyeModesScene })),
  ),
  ThermalEnergyLineScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/thermal-energy-line-scene").then((m) => ({ default: m.ThermalEnergyLineScene })),
  ),
  BoltzmannMeasuredScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/boltzmann-measured-scene").then((m) => ({ default: m.BoltzmannMeasuredScene })),
  ),
  IceRuleScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/ice-rule-scene").then((m) => ({ default: m.IceRuleScene })),
  ),
  LeftoverEntropyScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/leftover-entropy-scene").then((m) => ({ default: m.LeftoverEntropyScene })),
  ),
  MixingJumpScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/mixing-jump-scene").then((m) => ({ default: m.MixingJumpScene })),
  ),
  // Thermodynamics dictionary, wave 5 set 2
  VolumeRatioCylindersScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/volume-ratio-cylinders-scene").then((m) => ({ default: m.VolumeRatioCylindersScene })),
  ),
  ExcludedVolumeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/excluded-volume-scene").then((m) => ({ default: m.ExcludedVolumeScene })),
  ),
  VdwCorrectionsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/vdw-corrections-scene").then((m) => ({ default: m.VdwCorrectionsScene })),
  ),
  GasDragPressureScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/gas-drag-pressure-scene").then((m) => ({ default: m.GasDragPressureScene })),
  ),
  FreePathScaleScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/free-path-scale-scene").then((m) => ({ default: m.FreePathScaleScene })),
  ),
  // Thermodynamics dictionary, wave 4 set 4
  SettlingGasScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/settling-gas-scene").then((m) => ({ default: m.SettlingGasScene })),
  ),
  ReturningHandsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/returning-hands-scene").then((m) => ({ default: m.ReturningHandsScene })),
  ),
  EhrenfestUrnScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/ehrenfest-urn-scene").then((m) => ({ default: m.EhrenfestUrnScene })),
  ),
  TwoPastsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/two-pasts-scene").then((m) => ({ default: m.TwoPastsScene })),
  ),
  SortingDoorScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/sorting-door-scene").then((m) => ({ default: m.SortingDoorScene })),
  ),
  WanderOrSinkScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/wander-or-sink-scene").then((m) => ({ default: m.WanderOrSinkScene })),
  ),
  CoinWalkScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/coin-walk-scene").then((m) => ({ default: m.CoinWalkScene })),
  ),
  WayHomeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/way-home-scene").then((m) => ({ default: m.WayHomeScene })),
  ),
  SpreadingDyeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/spreading-dye-scene").then((m) => ({ default: m.SpreadingDyeScene })),
  ),
  DiffusionClockScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/diffusion-clock-scene").then((m) => ({ default: m.DiffusionClockScene })),
  ),
  PushedCloudScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/pushed-cloud-scene").then((m) => ({ default: m.PushedCloudScene })),
  ),
  WestgrenCountsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/westgren-counts-scene").then((m) => ({ default: m.WestgrenCountsScene })),
  ),
  KicksAndDragScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/kicks-and-drag-scene").then((m) => ({ default: m.KicksAndDragScene })),
  ),
  RestAndReleaseScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/rest-and-release-scene").then((m) => ({ default: m.RestAndReleaseScene })),
  ),
  JohnsonReadingsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/johnson-readings-scene").then((m) => ({ default: m.JohnsonReadingsScene })),
  ),
  PhotonsInAWaveScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/photons-in-a-wave-scene").then((m) => ({ default: m.PhotonsInAWaveScene })),
  ),
  FermiStepScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/fermi-step-scene").then((m) => ({ default: m.FermiStepScene })),
  ),
  // Thermodynamics · wave 7, term set 4
  TinyLatticeScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/tiny-lattice-scene").then((m) => ({ default: m.TinyLatticeScene })),
  ),
  MagnetCurvesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/magnet-curves-scene").then((m) => ({ default: m.MagnetCurvesScene })),
  ),
  FieldSwingScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/field-swing-scene").then((m) => ({ default: m.FieldSwingScene })),
  ),
  SilverBeamScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/silver-beam-scene").then((m) => ({ default: m.SilverBeamScene })),
  ),
  TurnedMagnetScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/turned-magnet-scene").then((m) => ({ default: m.TurnedMagnetScene })),
  ),
  PiPointsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/pi-points-scene").then((m) => ({ default: m.PiPointsScene })),
  ),
  VapourBalanceScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/vapour-balance-scene").then((m) => ({ default: m.VapourBalanceScene })),
  ),
  VapourCurvesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/vapour-curves-scene").then((m) => ({ default: m.VapourCurvesScene })),
  ),
  LatentHeatLineScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/latent-heat-line-scene").then((m) => ({ default: m.LatentHeatLineScene })),
  ),
  SealedVesselScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/sealed-vessel-scene").then((m) => ({ default: m.SealedVesselScene })),
  ),
  MoltenLayersScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/molten-layers-scene").then((m) => ({ default: m.MoltenLayersScene })),
  ),
  FilmThicknessScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/film-thickness-scene").then((m) => ({ default: m.FilmThicknessScene })),
  ),
  BlockSpinScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/block-spin-scene").then((m) => ({ default: m.BlockSpinScene })),
  ),
  CouplingStaircaseScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/coupling-staircase-scene").then((m) => ({ default: m.CouplingStaircaseScene })),
  ),
  AlloyOrderScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/alloy-order-scene").then((m) => ({ default: m.AlloyOrderScene })),
  ),
  SmoothOrJumpScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/smooth-or-jump-scene").then((m) => ({ default: m.SmoothOrJumpScene })),
  ),
  SelfConsistentFieldScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/self-consistent-field-scene").then((m) => ({ default: m.SelfConsistentFieldScene })),
  ),
  AverageAgainstExactScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/average-against-exact-scene").then((m) => ({ default: m.AverageAgainstExactScene })),
  ),
  CorrelationDecayScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/correlation-decay-scene").then((m) => ({ default: m.CorrelationDecayScene })),
  ),
  CorrelationReachScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/correlation-reach-scene").then((m) => ({ default: m.CorrelationReachScene })),
  ),
  FreezerThermostatScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/freezer-thermostat-scene").then((m) => ({ default: m.FreezerThermostatScene })),
  ),
  HeatingEmissionsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/heating-emissions-scene").then((m) => ({ default: m.HeatingEmissionsScene })),
  ),
  RatingAgainstLiftScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/rating-against-lift-scene").then((m) => ({ default: m.RatingAgainstLiftScene })),
  ),
  CarnotBothWaysScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/carnot-both-ways-scene").then((m) => ({ default: m.CarnotBothWaysScene })),
  ),
  CryogenBoilOffScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/cryogen-boil-off-scene").then((m) => ({ default: m.CryogenBoilOffScene })),
  ),
  DilutionLoopScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/dilution-loop-scene").then((m) => ({ default: m.DilutionLoopScene })),
  ),
  HeliumMixtureScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/helium-mixture-scene").then((m) => ({ default: m.HeliumMixtureScene })),
  ),
  EntropyAreaScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/entropy-area-scene").then((m) => ({ default: m.EntropyAreaScene })),
  ),
  NernstTangentScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/nernst-tangent-scene").then((m) => ({ default: m.NernstTangentScene })),
  ),
  MolassesCloudScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/molasses-cloud-scene").then((m) => ({ default: m.MolassesCloudScene })),
  ),
  BeamStopScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/beam-stop-scene").then((m) => ({ default: m.BeamStopScene })),
  ),
  LastDifferencesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/last-differences-scene").then((m) => ({ default: m.LastDifferencesScene })),
  ),
  CoolingSkyScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/cooling-sky-scene").then((m) => ({ default: m.CoolingSkyScene })),
  ),
  DishPatternScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/dish-pattern-scene").then((m) => ({ default: m.DishPatternScene })),
  ),
  FlaskClockScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/flask-clock-scene").then((m) => ({ default: m.FlaskClockScene })),
  ),
  PressureEnthalpyScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/pressure-enthalpy-scene").then((m) => ({ default: m.PressureEnthalpyScene })),
  ),
  BoilingPressuresScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/boiling-pressures-scene").then((m) => ({ default: m.BoilingPressuresScene })),
  ),
  LeakedKilogramScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/leaked-kilogram-scene").then((m) => ({ default: m.LeakedKilogramScene })),
  ),
  PorousPlugScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/porous-plug-scene").then((m) => ({ default: m.PorousPlugScene })),
  ),
  FlaskLeakScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/flask-leak-scene").then((m) => ({ default: m.FlaskLeakScene })),
  ),
  EmptyingGapScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/emptying-gap-scene").then((m) => ({ default: m.EmptyingGapScene })),
  ),
  TrapLevelsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/trap-levels-scene").then((m) => ({ default: m.TrapLevelsScene })),
  ),
  CondensateFringesScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/condensate-fringes-scene").then((m) => ({ default: m.CondensateFringesScene })),
  ),
  FilmFlowScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/film-flow-scene").then((m) => ({ default: m.FilmFlowScene })),
  ),
  CriticalSpeedScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/critical-speed-scene").then((m) => ({ default: m.CriticalSpeedScene })),
  ),
  EvaporationCutsScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/evaporation-cuts-scene").then((m) => ({ default: m.EvaporationCutsScene })),
  ),
  EvaporationRaceScene: lazyScene(() =>
    import("@/components/physics/dictionary-thermodynamics/evaporation-race-scene").then((m) => ({ default: m.EvaporationRaceScene })),
  ),
};

export type SimulationName = keyof typeof SIMULATION_REGISTRY;

export function getSimulation(name: string): ComponentType<any> {
  const component = SIMULATION_REGISTRY[name];
  if (!component) {
    throw new Error(`unknown simulation component: ${name}`);
  }
  return component;
}
