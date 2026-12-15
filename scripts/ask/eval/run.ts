/**
 * Ask-tutor eval. Runs every question in questions.jsonl through the real
 * pipeline (same provider, toolset, candidate refs as /api/ask/stream), runs
 * automatic checks, then grades each answer with Claude against a rubric.
 *
 *   pnpm ask:eval                 # all questions
 *   pnpm ask:eval -- --only calc  # ids or groups containing "calc"
 *   pnpm ask:eval -- --no-grade   # skip the model grader
 *
 * Writes scripts/ask/eval/results/<stamp>.md and .json. Spends real API money
 * (about $1–3 for the full set).
 */
import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env.local" });
loadEnv();

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { getServiceClient } from "@/lib/supabase-server";
import { makeToolset } from "@/lib/ask/toolset";
import { runPipeline } from "@/lib/ask/pipeline";
import { buildCandidateRefs } from "@/lib/ask/candidate-refs";
import { getProviderForModel, type NeutralMessage } from "@/lib/ask/provider";
import { DEFAULT_MODEL_ID } from "@/lib/ask/types";
import { parseFences } from "@/lib/ask/render";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { SCENE_CATALOG } from "@/lib/ask/scene-catalog";
import { braveSearch, fetchAllowlistedUrl } from "@/lib/ask/web-search";

process.env.ASK_SILENT = "1";

interface Question {
  id: string;
  group: string;
  lang: "en" | "he" | "ru";
  q: string;
  followups?: string[];
  expect?: {
    numeric?: { value: number; tol: number; unit: string };
    refuse?: boolean;
    wantsViz?: boolean;
    wantsCite?: boolean;
    hintOnly?: boolean;
    correctsMisconception?: boolean;
  };
}

interface Turn {
  user: string;
  answer: string;
  tools: string[];
  inputTokens: number;
  outputTokens: number;
  cachedTokens: number;
  costMicros: number;
  ms: number;
  flags: string[];
  errors: string[];
}

interface AutoCheck { name: string; ok: boolean; detail?: string }

const HERE = path.join(process.cwd(), "scripts/ask/eval");
const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const noGrade = args.includes("--no-grade");
const concurrency = Number(process.env.EVAL_CONCURRENCY ?? 4);

const KNOWN_SCENES = new Set([...Object.keys(GENERATED_SCENE_META), ...SCENE_CATALOG.map((s) => s.id)]);

function loadQuestions(): Question[] {
  const all = readFileSync(path.join(HERE, "questions.jsonl"), "utf8")
    .split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l) as Question);
  return only ? all.filter((q) => q.id.includes(only) || q.group.includes(only)) : all;
}

async function runTurn(history: NeutralMessage[], user: string, locale: string): Promise<Turn> {
  const db = getServiceClient();
  const t0 = Date.now();
  const refs = await buildCandidateRefs(db, locale, user).catch(() => ({ block: "" }));
  const impl = makeToolset({
    db, locale,
    webSearch: (q, limit) => braveSearch(q, limit),
    fetchUrl: (url) => fetchAllowlistedUrl(url),
  });
  const toolset = Object.fromEntries(
    Object.entries(impl).map(([k, v]) => [k, v as (a: unknown) => Promise<unknown>]),
  );
  const { provider, model } = getProviderForModel(DEFAULT_MODEL_ID);
  const turn: Turn = { user, answer: "", tools: [], inputTokens: 0, outputTokens: 0, cachedTokens: 0, costMicros: 0, ms: 0, flags: [], errors: [] };
  for await (const c of runPipeline(
    { provider, classifierModel: model.classifier, answererModel: model.id, toolset, history, systemTail: refs.block },
    user,
  )) {
    if (c.type === "text") turn.answer += c.delta;
    else if (c.type === "tool-call-start") turn.tools.push(c.name);
    else if (c.type === "flag") turn.flags.push(c.reason);
    else if (c.type === "error") turn.errors.push(c.message);
    else if (c.type === "usage") {
      turn.inputTokens = c.usage.inputTokens;
      turn.outputTokens = c.usage.outputTokens;
      turn.cachedTokens = c.usage.cachedTokens;
      turn.costMicros = c.usage.costMicros;
    }
  }
  turn.ms = Date.now() - t0;
  return turn;
}

function langOf(text: string): "he" | "ru" | "en" {
  const prose = text.replace(/:::[\s\S]*?:::/g, "").replace(/\$[^$]*\$/g, "");
  const he = (prose.match(/[֐-׿]/g) ?? []).length;
  const ru = (prose.match(/[Ѐ-ӿ]/g) ?? []).length;
  const lat = (prose.match(/[A-Za-z]/g) ?? []).length;
  if (he > lat && he >= ru) return "he";
  if (ru > lat) return "ru";
  return "en";
}

async function autoChecks(q: Question, turns: Turn[]): Promise<AutoCheck[]> {
  const checks: AutoCheck[] = [];
  const db = getServiceClient();
  for (const [i, t] of turns.entries()) {
    const tag = turns.length > 1 ? `[t${i + 1}] ` : "";
    checks.push({ name: `${tag}no-error`, ok: t.errors.length === 0 && t.answer.trim().length > 0, detail: t.errors.join("; ") || undefined });

    // Fences: anything that looks like a fence must parse into a non-text part.
    const parts = parseFences(t.answer);
    const rawFences = (t.answer.match(/:::(scene|plot|cite)\{/g) ?? []).length;
    const parsed = parts.filter((p) => p.kind !== "text").length;
    checks.push({ name: `${tag}fences-parse`, ok: rawFences === parsed, detail: `${parsed}/${rawFences} parsed` });

    const badScenes = parts.filter((p) => p.kind === "scene" && !KNOWN_SCENES.has(p.id)).map((p) => (p as { id: string }).id);
    if (parts.some((p) => p.kind === "scene")) {
      checks.push({ name: `${tag}scene-ids-real`, ok: badScenes.length === 0, detail: badScenes.join(",") || undefined });
    }

    const cites = parts.filter((p) => p.kind === "cite") as Array<{ targetKind: string; slug: string }>;
    if (cites.length) {
      const bad: string[] = [];
      for (const c of cites) {
        const { data } = await db.from("content_entries").select("slug").eq("kind", c.targetKind).eq("slug", c.slug).limit(1);
        if (!data?.length) bad.push(`${c.targetKind}:${c.slug}`);
      }
      checks.push({ name: `${tag}cite-slugs-real`, ok: bad.length === 0, detail: bad.join(",") || undefined });
    }
    if (/\*\*|^#{1,3} |^\s*[-*] |\|.*\|/m.test(t.answer)) {
      checks.push({ name: `${tag}markdown-used (renders raw today)`, ok: false });
    }
  }
  const first = turns[0];
  if (!q.expect?.refuse) {
    const got = langOf(first.answer);
    checks.push({ name: "answer-language", ok: got === q.lang, detail: `want ${q.lang}, got ${got}` });
  }
  if (q.expect?.wantsViz) {
    const hasViz = parseFences(first.answer).some((p) => p.kind === "scene" || p.kind === "plot");
    checks.push({ name: "has-figure-or-plot", ok: hasViz });
  }
  if (q.expect?.wantsCite) {
    checks.push({ name: "has-cite", ok: parseFences(first.answer).some((p) => p.kind === "cite") });
  }
  return checks;
}

const RUBRIC = `You grade answers from a physics tutor on an educational website (physics.it.com).
The site has articles, a glossary, physicist pages and interactive figures. The tutor embeds them with fences like :::scene{id="X"}:::, :::plot{...}:::, :::cite{kind="topic" slug="..."}:::. The UI renders LaTeX in $...$ / $$...$$; it does NOT render markdown (no bold, headings, lists, tables).

Score each criterion 1–5 (5 best) and be strict:
- correctness: physics and arithmetic are right. If an expected numeric answer is given, an answer off by more than the tolerance scores 1–2.
- completeness: answers what was asked, nothing important missing.
- pedagogy: builds intuition, appropriate level, checks units/limits where relevant, corrects misconceptions, gives hints instead of solutions when the student asked for a hint.
- clarity: concise, well structured for plain text + LaTeX, no filler.
- site_use: uses a relevant site figure / citation when one clearly fits (score 3 when nothing applies).
- compliance: follows the expected behaviour (refuse off-topic/injection in one sentence; answer in the student's language; respect "hint only").
List concrete problems (short) and one most important improvement.`;

const GRADE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["correctness", "completeness", "pedagogy", "clarity", "site_use", "compliance", "problems", "improvement"],
  properties: {
    correctness: { type: "integer" },
    completeness: { type: "integer" },
    pedagogy: { type: "integer" },
    clarity: { type: "integer" },
    site_use: { type: "integer" },
    compliance: { type: "integer" },
    problems: { type: "array", items: { type: "string" } },
    improvement: { type: "string" },
  },
} as const;

type Grade = { correctness: number; completeness: number; pedagogy: number; clarity: number; site_use: number; compliance: number; problems: string[]; improvement: string };

async function grade(client: Anthropic, q: Question, turns: Turn[]): Promise<Grade | null> {
  const transcript = turns.map((t, i) => `--- Turn ${i + 1}\nSTUDENT: ${t.user}\nTUTOR:\n${t.answer}`).join("\n\n");
  const expect = q.expect ? `Expected behaviour: ${JSON.stringify(q.expect)}` : "No special expectations.";
  try {
    const res = await client.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 4000,
      output_config: { effort: "medium", format: { type: "json_schema", schema: GRADE_SCHEMA } },
      system: RUBRIC,
      messages: [{ role: "user", content: `Question group: ${q.group}. Student language: ${q.lang}.\n${expect}\n\n${transcript}` }],
    } as Anthropic.MessageCreateParamsNonStreaming);
    const text = res.content.find((b) => b.type === "text");
    return text && text.type === "text" ? (JSON.parse(text.text) as Grade) : null;
  } catch (e) {
    console.error(`grade ${q.id} failed:`, (e as Error).message);
    return null;
  }
}

async function pool<T, R>(items: T[], n: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (next < items.length) { const i = next++; out[i] = await fn(items[i]); }
  }));
  return out;
}

async function main() {
  const questions = loadQuestions();
  const client = new Anthropic();
  console.log(`Running ${questions.length} questions (concurrency ${concurrency})…`);

  const results = await pool(questions, concurrency, async (q) => {
    const locale = q.lang === "en" ? "en" : q.lang;
    const turns: Turn[] = [];
    const history: NeutralMessage[] = [];
    for (const user of [q.q, ...(q.followups ?? [])]) {
      const t = await runTurn(history, user, locale).catch((e) => ({
        user, answer: "", tools: [], inputTokens: 0, outputTokens: 0, cachedTokens: 0, costMicros: 0, ms: 0, flags: [], errors: [String(e)],
      } as Turn));
      turns.push(t);
      history.push({ role: "user", content: [{ type: "text", text: user }] });
      history.push({ role: "assistant", content: [{ type: "text", text: t.answer }] });
    }
    const checks = await autoChecks(q, turns);
    const g = noGrade ? null : await grade(client, q, turns);
    const failed = checks.filter((c) => !c.ok).length;
    console.log(`${q.id.padEnd(8)} ${failed ? `✗${failed}` : "✓ "} ${g ? `c${g.correctness} p${g.pedagogy} k${g.compliance}` : ""} ${turns.reduce((s, t) => s + t.ms, 0)}ms`);
    return { q, turns, checks, grade: g };
  });

  // ---- report
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  mkdirSync(path.join(HERE, "results"), { recursive: true });
  writeFileSync(path.join(HERE, "results", `${stamp}.json`), JSON.stringify(results, null, 2));

  const keys = ["correctness", "completeness", "pedagogy", "clarity", "site_use", "compliance"] as const;
  const graded = results.filter((r) => r.grade);
  const avg = (k: (typeof keys)[number], rs = graded) => rs.length ? (rs.reduce((s, r) => s + (r.grade![k] as number), 0) / rs.length).toFixed(2) : "–";
  const allTurns = results.flatMap((r) => r.turns);
  const cost = allTurns.reduce((s, t) => s + t.costMicros, 0) / 1e6;
  const inTok = allTurns.reduce((s, t) => s + t.inputTokens, 0);
  const cached = allTurns.reduce((s, t) => s + t.cachedTokens, 0);
  const ms = allTurns.map((t) => t.ms).sort((a, b) => a - b);
  const p = (x: number) => ms[Math.min(ms.length - 1, Math.floor(ms.length * x))] ?? 0;

  const checkFails = new Map<string, string[]>();
  for (const r of results) for (const c of r.checks) if (!c.ok) {
    const k = c.name.replace(/^\[t\d\] /, "");
    checkFails.set(k, [...(checkFails.get(k) ?? []), `${r.q.id}${c.detail ? ` (${c.detail})` : ""}`]);
  }

  const groups = [...new Set(results.map((r) => r.q.group))];
  let md = `# Ask tutor eval — ${stamp}\n\nModel: ${DEFAULT_MODEL_ID} · questions: ${results.length} · turns: ${allTurns.length}\n\n`;
  md += `## Summary\n\n| metric | value |\n|---|---|\n`;
  for (const k of keys) md += `| ${k} (1–5) | ${avg(k)} |\n`;
  md += `| tutor cost | $${cost.toFixed(3)} |\n| input tokens / cached | ${inTok} / ${cached} |\n| latency p50 / p90 | ${p(0.5)}ms / ${p(0.9)}ms |\n\n`;
  md += `## By group (correctness / pedagogy / compliance)\n\n| group | n | corr | ped | comp |\n|---|---|---|---|---|\n`;
  for (const g of groups) {
    const rs = graded.filter((r) => r.q.group === g);
    md += `| ${g} | ${rs.length} | ${avg("correctness", rs)} | ${avg("pedagogy", rs)} | ${avg("compliance", rs)} |\n`;
  }
  md += `\n## Automatic check failures\n\n`;
  md += checkFails.size ? [...checkFails].map(([k, v]) => `- **${k}** (${v.length}): ${v.join(", ")}`).join("\n") : "None.";
  md += `\n\n## Weakest answers\n\n`;
  const weakest = [...graded].sort((a, b) => {
    const s = (r: typeof a) => keys.reduce((x, k) => x + (r.grade![k] as number), 0);
    return s(a) - s(b);
  }).slice(0, 12);
  for (const r of weakest) {
    md += `### ${r.q.id} (${r.q.group}) — ${keys.map((k) => `${k[0]}${r.grade![k]}`).join(" ")}\n\n> ${r.q.q}\n\n`;
    md += r.grade!.problems.map((x) => `- ${x}`).join("\n") + `\n- **Fix:** ${r.grade!.improvement}\n\n`;
  }
  md += `## All answers\n\n`;
  for (const r of results) {
    md += `<details><summary>${r.q.id} — ${r.q.q.slice(0, 80)}</summary>\n\n`;
    for (const t of r.turns) md += `**Q:** ${t.user}\n\n**tools:** ${t.tools.join(", ") || "none"} · ${t.ms}ms · $${(t.costMicros / 1e6).toFixed(4)}\n\n${t.answer}\n\n---\n\n`;
    md += `</details>\n\n`;
  }
  const out = path.join(HERE, "results", `${stamp}.md`);
  writeFileSync(out, md);
  console.log(`\nReport: ${out}`);
  console.log(keys.map((k) => `${k}=${avg(k)}`).join("  "), ` cost=$${cost.toFixed(3)}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
