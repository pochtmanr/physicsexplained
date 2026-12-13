import { mutualEscapeSpeed, type ImpactEvent } from "@/lib/physics/collisions";
import { bodyRadius, type Body } from "@/lib/physics/n-body";

/**
 * What a collision looks like: a flash, a glow on the body that survives and
 * a spray of dust. Purely visual. Dust feels gravity but exerts none, and none
 * of this reaches the physics engine, React state or the URL.
 */

export const FLASH_LIFE_S = 0.25;
export const GLOW_LIFE_S = 2.5;
export const DUST_LIFE_S = 1.5;
const MAX_DUST = 160;
/** Softer than the engine's, so specks near a body stay well-behaved. */
const DUST_SOFTENING2 = 0.15 * 0.15;
const DUST_MAX_STEP = 0.02;

export interface Flash {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** World units at full size. */
  radius: number;
  age: number;
}

export interface Dust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  /** Id of the body it came from, for its colour. */
  from: string;
}

export interface Effects {
  flashes: Flash[];
  /** Body id → seconds since it was heated. */
  glows: Map<string, number>;
  dust: Dust[];
}

export function createEffects(): Effects {
  return { flashes: [], glows: new Map(), dust: [] };
}

export function clearEffects(fx: Effects): void {
  fx.flashes.length = 0;
  fx.glows.clear();
  fx.dust.length = 0;
}

/** Repeatable noise seeded by where the event happened. */
function noise(event: ImpactEvent): () => number {
  let s = (Math.round((event.x * 7919 + event.y * 104729 + event.mass * 131) * 1000) >>> 0) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function addImpact(fx: Effects, event: ImpactEvent): void {
  const rand = noise(event);
  const size = bodyRadius(event.mass);
  const punch = Math.log1p(event.energy);

  if (event.kind !== "tidal") {
    fx.flashes.push({
      x: event.x,
      y: event.y,
      vx: event.vx,
      vy: event.vy,
      radius: size * (1.5 + Math.min(4, punch)),
      age: 0,
    });
    fx.glows.set(event.survivorId, 0);
    if (event.kind === "graze") fx.glows.set(event.otherId, 0);
  }
  for (const id of event.createdIds) fx.glows.set(id, 0);

  const count = Math.round(Math.min(40, 12 + punch * 5) * (event.kind === "graze" ? 0.5 : 1));
  const escape = mutualEscapeSpeed(event.mass, 0, size);
  for (let i = 0; i < count; i++) {
    const angle = rand() * 2 * Math.PI;
    // Mostly slower than escape speed, so much of the spray arcs back down.
    const speed = escape * (event.kind === "tidal" ? 0.1 + 0.3 * rand() : 0.4 + 0.75 * rand());
    fx.dust.push({
      x: event.x + Math.cos(angle) * size * 1.1,
      y: event.y + Math.sin(angle) * size * 1.1,
      vx: event.vx + Math.cos(angle) * speed,
      vy: event.vy + Math.sin(angle) * speed,
      age: 0,
      life: DUST_LIFE_S * (0.5 + 0.5 * rand()),
      from: rand() < 0.5 ? event.survivorId : event.otherId,
    });
  }
  if (fx.dust.length > MAX_DUST) fx.dust.splice(0, fx.dust.length - MAX_DUST);
}

/**
 * Ages everything by `dt` real seconds and moves it by `simDt` simulated ones,
 * so effects last equally long at every playback speed.
 */
export function updateEffects(fx: Effects, bodies: Body[], dt: number, simDt: number): void {
  for (const flash of fx.flashes) {
    flash.age += dt;
    flash.x += flash.vx * simDt;
    flash.y += flash.vy * simDt;
  }
  fx.flashes = fx.flashes.filter((flash) => flash.age < FLASH_LIFE_S);

  const alive = new Set(bodies.map((body) => body.id));
  for (const [id, age] of [...fx.glows]) {
    if (age + dt >= GLOW_LIFE_S || !alive.has(id)) fx.glows.delete(id);
    else fx.glows.set(id, age + dt);
  }

  if (fx.dust.length === 0) return;
  const steps = Math.min(10, Math.max(1, Math.ceil(simDt / DUST_MAX_STEP)));
  const h = simDt / steps;
  fx.dust = fx.dust.filter((speck) => {
    speck.age += dt;
    if (speck.age >= speck.life) return false;
    for (let s = 0; s < steps; s++) {
      for (const body of bodies) {
        const dx = body.x - speck.x;
        const dy = body.y - speck.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < (bodyRadius(body.mass) * 0.9) ** 2) return false; // fell back in
        const soft = d2 + DUST_SOFTENING2;
        const pull = body.mass / (soft * Math.sqrt(soft));
        speck.vx += dx * pull * h;
        speck.vy += dy * pull * h;
      }
      speck.x += speck.vx * h;
      speck.y += speck.vy * h;
    }
    return true;
  });
}
