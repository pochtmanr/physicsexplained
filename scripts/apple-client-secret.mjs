#!/usr/bin/env node
// Makes the client secret Supabase needs for Sign in with Apple on the website:
// a token signed with the Sign in with Apple key. Apple accepts a life of at
// most six months. Steps and where to paste it: docs/security.md.
//
//   node scripts/apple-client-secret.mjs --team ABCDE12345 --key-id XYZ9876543 \
//     --services-id com.physicsexplained.web --p8 ~/keys/AuthKey_XYZ9876543.p8
import { createPrivateKey, sign } from "node:crypto";
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const MAX_DAYS = 180;

const { values } = parseArgs({
  options: {
    team: { type: "string" },
    "key-id": { type: "string" },
    "services-id": { type: "string" },
    p8: { type: "string" },
    days: { type: "string", default: String(MAX_DAYS) },
  },
});

const missing = ["team", "key-id", "services-id", "p8"].filter((k) => !values[k]);
const days = Number(values.days);
if (missing.length || !Number.isInteger(days) || days < 1 || days > MAX_DAYS) {
  if (missing.length) console.error(`Missing: ${missing.map((k) => `--${k}`).join(", ")}`);
  else console.error(`--days must be a whole number from 1 to ${MAX_DAYS}`);
  console.error(
    "Usage: node scripts/apple-client-secret.mjs --team <Team ID> --key-id <Key ID> --services-id <Services ID> --p8 <AuthKey.p8> [--days 180]",
  );
  process.exit(1);
}

const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const now = Math.floor(Date.now() / 1000);
const exp = now + days * 86_400;
const head = b64({ alg: "ES256", kid: values["key-id"] });
const body = b64({
  iss: values.team,
  iat: now,
  exp,
  aud: "https://appleid.apple.com",
  sub: values["services-id"],
});
const key = createPrivateKey(readFileSync(values.p8, "utf8"));
// JWT wants the raw r||s signature, not the DER form Node makes by default.
const signature = sign("sha256", Buffer.from(`${head}.${body}`), { key, dsaEncoding: "ieee-p1363" });

console.log(`${head}.${body}.${signature.toString("base64url")}`);
console.error(`\nExpires ${new Date(exp * 1000).toISOString().slice(0, 10)}. Paste the line above into Supabase → Authentication → Providers → Apple → Secret Key.`);
