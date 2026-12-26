// The settings an assistant may choose for a figure (`show_figure` with
// `params`), and how they travel to the chrome-free page: `?p=` followed by
// the JSON of the settings in base64url.
//
// One schema decides everything: the scene's `paramsSchema` in
// lib/ask/scene-catalog.ts, the same one the tutor uses. It is applied twice,
// by the connector before the address is built and by the embed page after the
// address is read. The page never trusts the query: anything that does not
// decode to settings the schema accepts is dropped, and the figure runs with
// its article's props.
//
// Pure, with no React and no server-only import: the connector and the page's
// client code both load it. Not for the middleware (it brings zod).

import { z } from "zod";
import { getSceneEntry } from "@/lib/ask/scene-catalog";

/** The query key of the settings on an embed address. */
export const FIGURE_PARAMS_QUERY = "p";

/** The longest `p` value read. A handful of numbers needs far less. */
export const FIGURE_PARAMS_MAX_LENGTH = 1024;

export type FigureParamValue = number | boolean | string;
export type FigureParams = Record<string, FigureParamValue>;

export interface FigureParamSpec {
  name: string;
  type: "number" | "boolean" | "choice";
  /** The schema's own words: "Initial angle (rad)". Empty when it has none. */
  description: string;
  /** Both set for a number. */
  min: number | null;
  max: number | null;
  /** The values allowed, for a choice. */
  options: string[] | null;
}

interface JsonProperty {
  type?: unknown;
  description?: unknown;
  minimum?: unknown;
  maximum?: unknown;
  enum?: unknown;
}

function specOf(name: string, property: JsonProperty): FigureParamSpec | null {
  const description = typeof property.description === "string" ? property.description : "";
  const base = { name, description, min: null, max: null, options: null };
  if (property.type === "number" || property.type === "integer") {
    // A number must be bounded on both sides to be offered.
    if (typeof property.minimum !== "number" || typeof property.maximum !== "number") return null;
    return { ...base, type: "number", min: property.minimum, max: property.maximum };
  }
  if (property.type === "boolean") return { ...base, type: "boolean" };
  if (
    property.type === "string" &&
    Array.isArray(property.enum) &&
    property.enum.every((option) => typeof option === "string")
  ) {
    return { ...base, type: "choice", options: property.enum as string[] };
  }
  return null;
}

const specs = new Map<string, FigureParamSpec[]>();

/**
 * The settings a scene accepts; empty for a scene that takes none. A scene
 * takes settings only when it has a schema in SCENE_CATALOG and every field
 * of that schema is a bounded number, a boolean or a choice from a list: a
 * schema with anything else (free text, lists, objects) is not offered at all.
 */
export function figureParamSpecs(sceneId: string): FigureParamSpec[] {
  const known = specs.get(sceneId);
  if (known) return known;
  let out: FigureParamSpec[] = [];
  const entry = getSceneEntry(sceneId);
  if (entry) {
    try {
      const json = z.toJSONSchema(entry.paramsSchema) as { properties?: Record<string, JsonProperty> };
      const all = Object.entries(json.properties ?? {}).map(([name, property]) => specOf(name, property));
      if (all.every((spec) => spec !== null)) out = all;
    } catch {
      // A schema that cannot be described is not offered.
    }
  }
  specs.set(sceneId, out);
  return out;
}

/** "theta0: number from -1.5 to 1.5, Initial angle (rad)". */
export function describeFigureParam(spec: FigureParamSpec): string {
  const range =
    spec.type === "number"
      ? `number from ${spec.min} to ${spec.max}`
      : spec.type === "boolean"
        ? "true or false"
        : `one of ${(spec.options ?? []).map((option) => `"${option}"`).join(", ")}`;
  return `${spec.name}: ${range}${spec.description ? `, ${spec.description}` : ""}`;
}

export type FigureParamsCheck = { ok: true; params: FigureParams } | { ok: false; error: string };

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;

/**
 * Settings checked against the scene's schema. Unknown names are an error,
 * not dropped, and so is any value outside its range. The result holds only
 * names of the schema with a number, a boolean or a listed word each.
 */
export function checkFigureParams(sceneId: string, raw: unknown): FigureParamsCheck {
  const allowed = figureParamSpecs(sceneId);
  const entry = getSceneEntry(sceneId);
  if (!entry || allowed.length === 0) return { ok: false, error: "This figure takes no settings." };
  const list = `Allowed: ${allowed.map(describeFigureParam).join("; ")}.`;
  if (!isPlainObject(raw)) return { ok: false, error: `The settings must be an object. ${list}` };
  const parsed = entry.paramsSchema.strict().safeParse(raw);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => (issue.path.length ? `${issue.path.join(".")}: ${issue.message}` : issue.message))
      .join("; ");
    return { ok: false, error: `${issues}. ${list}` };
  }
  // Only what was asked for and is in the list: a default the schema adds is the scene's business.
  const params: FigureParams = {};
  for (const { name } of allowed) {
    if (!Object.hasOwn(raw, name)) continue;
    const value = (parsed.data as Record<string, unknown>)[name];
    if (typeof value === "number" || typeof value === "boolean" || typeof value === "string") params[name] = value;
  }
  return { ok: true, params };
}

/** Checked settings as the value of `?p=`: JSON in base64url. Names are few and ASCII, values short. */
export function encodeFigureParams(params: FigureParams): string {
  const json = JSON.stringify(Object.fromEntries(Object.entries(params).sort(([a], [b]) => (a < b ? -1 : 1))));
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * The settings a `?p=` value carries for this scene, or null: for a value
 * that is missing, too long, not base64url, not JSON, not an object, or not
 * accepted by the scene's schema, and for a scene that takes no settings.
 * Null means "run the figure as its article does".
 */
export function decodeFigureParams(sceneId: string, value: unknown): FigureParams | null {
  if (typeof value !== "string" || value.length === 0 || value.length > FIGURE_PARAMS_MAX_LENGTH) return null;
  if (!/^[A-Za-z0-9_-]+$/.test(value)) return null;
  if (figureParamSpecs(sceneId).length === 0) return null;
  try {
    const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/"));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const raw: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    const checked = checkFigureParams(sceneId, raw);
    return checked.ok && Object.keys(checked.params).length > 0 ? checked.params : null;
  } catch {
    return null;
  }
}

/** An embed address with the settings on it. */
export function withFigureParams(embedUrl: string, params: FigureParams): string {
  if (Object.keys(params).length === 0) return embedUrl;
  return `${embedUrl}${embedUrl.includes("?") ? "&" : "?"}${FIGURE_PARAMS_QUERY}=${encodeFigureParams(params)}`;
}
