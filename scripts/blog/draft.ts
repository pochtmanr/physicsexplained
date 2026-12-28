// Sends a post file to the blog as a draft, so it can be finished and
// published in the editor in Business OS. It never publishes.
//
//   pnpm blog:draft path/to/post.json
//
// The file holds { "id"?: uuid, "locale"?: "en" | "he", "post": { … } } with
// the post in the shape lib/blog/validate.ts accepts. Without an id a new one
// is made and printed; keep it in the file to send the same post again.
//
// Goes to BLOG_ENDPOINT (default http://localhost:3000), signed with the first
// active key of BOS_BLOG_KEYS or BOS_ACTION_KEYS from .env.local.
import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });

import { randomBytes, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { runPublishChecks } from "@/lib/blog/publish-checks";
import { parsePostInput } from "@/lib/blog/validate";
import { bodySha256, canonicalString, parseExportKeys, signHmac } from "@/lib/business-os/export/hmac";

const PATH = "/api/business-os/blog";

async function main() {
  const file = process.argv[2];
  if (!file) throw new Error("Usage: pnpm blog:draft <post.json>");
  const input = JSON.parse(readFileSync(file, "utf8")) as { id?: string; locale?: string; post?: unknown };

  const parsed = parsePostInput(input.post);
  if (!parsed.ok) throw new Error(`The post is not well formed at: ${parsed.issues.join(", ")}`);

  const key = parseExportKeys(process.env.BOS_BLOG_KEYS?.trim() ? process.env.BOS_BLOG_KEYS : process.env.BOS_ACTION_KEYS)
    .find((k) => k.status === "active");
  if (!key) throw new Error("No active key in BOS_BLOG_KEYS or BOS_ACTION_KEYS.");

  const id = input.id ?? randomUUID();
  const raw = JSON.stringify({ op: "save", id, locale: input.locale ?? "en", post: parsed.post });
  const timestamp = String(Math.floor(Date.now() / 1000));
  const nonce = randomBytes(16).toString("hex");
  const signature = signHmac(key.secret, canonicalString({
    method: "POST", requestTarget: PATH, timestamp, nonce, bodySha256: bodySha256(raw),
  }));

  const endpoint = (process.env.BLOG_ENDPOINT ?? "http://localhost:3000").replace(/\/$/, "");
  const res = await fetch(`${endpoint}${PATH}`, {
    method: "POST",
    body: raw,
    headers: {
      "content-type": "application/json",
      "x-bos-key-id": key.keyId,
      "x-bos-timestamp": timestamp,
      "x-bos-nonce": nonce,
      "x-bos-signature": signature,
    },
  });
  const body = (await res.json().catch(() => ({}))) as { error?: string; issues?: string[] };
  if (!res.ok) throw new Error(`${endpoint} answered ${res.status} ${body.error ?? ""} ${(body.issues ?? []).join(", ")}`);

  console.log(`Draft saved at ${endpoint}. id: ${id}`);
  const failed = runPublishChecks(parsed.post).filter((check) => !check.ok).map((check) => check.id);
  console.log(failed.length ? `Not ready to publish yet: ${failed.join(", ")}` : "Passes every publish check.");
}

main().catch((e) => {
  console.error((e as Error).message);
  process.exit(1);
});
