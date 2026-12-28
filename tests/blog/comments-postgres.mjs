// Run only in a disposable local PGlite database. See docs/blog-review/comments.md.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";

const db = new PGlite();
const article = "29b6eb58-2a44-48c1-8c31-5ebc3cc850bc";
const alice = "ee8c88d5-2bcf-43dd-bcad-9103d8b52601";
const bob = "ee8c88d5-2bcf-43dd-bcad-9103d8b52602";
const scalar = async (sql, args = []) => (await db.query(sql, args)).rows[0].value;
const submit = (body, locale = "en") => scalar("select public.submit_blog_comment($1,$2,$3) as value", [article, locale, body]);
const read = (locale = "en") => scalar("select public.blog_discussion($1,$2) as value", [article, locale]);
const login = id => db.exec(`reset role; set role authenticated; set request.jwt.claim.sub = '${id}'`);
try {
  await db.exec(`create role authenticated; create role anon; create role service_role bypassrls;
    create schema auth; create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql as $$select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid$$;
    insert into auth.users values ('${alice}'),('${bob}');`);
  for (const file of ["0036_blog", "0038_blog_comments"]) {
    await db.exec(readFileSync(`supabase/migrations/${file}.sql`, "utf8"));
  }
  await db.exec("set role authenticated");
  await assert.rejects(submit("closed"), /permission denied/);
  await assert.rejects(read(), /permission denied/);
  await db.exec(`reset role;
    grant execute on function public.blog_discussion(uuid,text,int) to anon, authenticated;
    grant execute on function public.submit_blog_comment(uuid,text,text) to authenticated;`);
  await db.exec(`insert into public.blog_posts(id,locale,slug,title,category,author,status,published_at)
    values ('${article}','en','a','A','news','editor','published',now()),
           ('${article}','he','a','B','news','editor','draft',null);
    set role anon;`);
  await assert.rejects(submit("guest"), /permission denied/);
  await assert.rejects(db.query("select * from public.blog_comments"), /permission denied/);
  await login(alice);
  assert.equal(await submit("missing", "he"), "NOT_FOUND");
  assert.equal(await read("he"), null);
  assert.equal(await submit("  "), "BAD_REQUEST");
  assert.equal(await submit("a".repeat(1501)), "BAD_REQUEST");
  assert.equal(await submit(" <b>text</b> "), "PENDING");
  assert.equal(await submit("<b>text</b>"), "DUPLICATE");
  assert.deepEqual(await read(), { pending: true, comments: [] });
  await login(bob);
  assert.deepEqual(await read(), { pending: false, comments: [] });
  await assert.rejects(db.query("update public.blog_comments set status='approved'"), /permission denied/);
  await assert.rejects(db.query("select user_id from public.blog_comments"), /permission denied/);
  assert.equal(await submit("do not publish"), "PENDING");
  await db.exec(`reset role; update public.blog_comments set status=case when user_id='${alice}' then 'approved' else 'rejected' end;
    update public.blog_posts set status='published', published_at=now() where locale='he'; set role anon;`);
  const page = await read();
  assert.equal(page.comments.length, 1);
  assert.equal(page.comments[0].body, "<b>text</b>");
  assert.deepEqual(Object.keys(page.comments[0]).sort(), ["alias","body","createdAt"]);
  assert.equal(JSON.stringify(page).includes(alice), false);
  assert.deepEqual(await read("he"), { pending: false, comments: [] });
  await login(alice);
  for (let i=0;i<4;i++) assert.equal(await submit("response " + i), "PENDING");
  assert.equal(await submit("one more", "he"), "RATE_LIMITED");
  await db.exec("reset role; update public.blog_posts set status='draft'; set role anon;");
  assert.equal(await read(), null);
  await db.exec(`reset role; delete from auth.users where id='${alice}'`);
  assert.equal(await scalar("select count(*)::int as value from public.blog_comments"), 1);
  await db.exec("delete from public.blog_posts");
  assert.equal(await scalar("select count(*)::int as value from public.blog_comments"), 0);
  console.log("PostgreSQL discussion checks passed");
} finally {
  await db.close();
}
