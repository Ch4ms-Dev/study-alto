import { Miniflare, convertV4MiniflareOptions } from "miniflare";
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { seed } from "./app/engine.mjs";
import topics from "./app/syllabus.json" with { type: "json" };
const worker = process.argv.includes("--built")
  ? {
      modulesRoot: "dist/server",
      modules: readdirSync("dist/server", { recursive: true })
        .filter((file) => file.endsWith(".js"))
        .sort((a, b) => Number(b === "index.js") - Number(a === "index.js"))
        .map((file) => ({ type: "ESModule", path: "dist/server/" + file })),
    }
  : {
      modulesRoot: ".",
      modules: [
        { type: "ESModule", path: "app/api/store/entry.mjs", contents: 'import { handle } from "./service.js"; export default { fetch: handle }' },
        { type: "ESModule", path: "app/api/store/service.js" },
        { type: "ESModule", path: "app/api/store/coach.js" },
        { type: "ESModule", path: "app/plan.mjs" },
      ],
    };
const mf = new Miniflare(convertV4MiniflareOptions({
  compatibilityDate: "2026-05-15",
  compatibilityFlags: ["nodejs_compat"],
  d1Databases: ["DB"],

  ...worker,
}));
const origin = "https://study-alto.test";
const password = randomUUID();
async function call(
  user = {},
  q = "",
  body,
  status = 200,
  extra = {},
  method = body === undefined ? "GET" : "POST",
) {
  const res = await mf.dispatchFetch(
    origin + "/api/store" + (q.startsWith("?") ? q : q ? "?action=" + q : ""),
    {
      headers: {
        origin,
        cookie: user.cookie || "",
        "X-Study-Session": user.binding || "",
        "Content-Type": "application/json",
        ...extra,
      },
      method,
      body: typeof body === "string" ? body : JSON.stringify(body),
    },
  );
  assert.equal(
    res.status,
    status,
    method + " " + q + " got " + res.status + " expected " + status,
  );
  return res;
}
async function auth(
  name,
  mode = "register",
  link = false,
  extra = {},
  pass = password,
) {
  const res = await call({}, mode, { name, password: pass, link }, 200, extra);
  const cookie = res.headers.get("set-cookie");
  for (const part of ["HttpOnly", "SameSite=Strict", "Secure", "__Host-study"])
    assert(cookie.includes(part));
  const a = await res.json();
  assert.equal(a.username, name.toLowerCase());
  return { ...a, cookie: cookie.split(";")[0] };
}
try {
  if (process.argv.includes("--built")) {
    const page = await mf.dispatchFetch(origin + "/");
    const html = await page.text();
    assert.equal(page.status, 200);
    assert.equal(page.headers.get("x-frame-options"), "DENY");
    assert.match(page.headers.get("content-security-policy"), /frame-ancestors 'none'/);
    assert.match(page.headers.get("cache-control"), /no-store/);
    assert.equal(page.headers.get("referrer-policy"), "no-referrer");
    assert.equal(page.headers.get("strict-transport-security"), "max-age=31536000");
    assert(html.includes("Study Alto") && !html.includes("PRIVATE MARKER"));
    console.log("PASS • served compiled guest page");
  }
  const db = await mf.getD1Database("DB");
  const state = seed(topics);
  state.name = "PRIVATE MARKER";
  state.grades = { math: 13 };
  state.subjects[0].lessons[0].stage = 1;
  state.events = [
    {
      id: "test-event",
      kind: "Study",
      date: "2028-11-01",
      start: "11:00",
      end: "12:00",
      sub: "math",
    },
  ];
  const legacy = "synthetic-legacy";
  for (const file of readdirSync("drizzle")
    .filter((x) => x.endsWith(".sql"))
    .sort()) {
    if (file.startsWith("0002")) continue; // simulate the previous local release first
    for (const sql of readFileSync("drizzle/" + file, "utf8").split(
      "--> statement-breakpoint",
    ))
      if (sql.trim()) await db.prepare(sql.trim()).run();
    if (file.startsWith("0000"))
      await db
        .prepare("INSERT INTO plans(id,data,revision) VALUES(?,?,64)")
        .bind(legacy, JSON.stringify(state))
        .run();
  }
  const prior = { "oai-authenticated-user-id": legacy };
  await call({}, "", undefined, 401, prior);
  await call(
    {},
    "register",
    { name: "Tester", password, link: true },
    403,
    prior,
  );
  await call({}, "register", { name: "Tester", password: "short" }, 400);
  await call({}, "register", { name: "Tester", password }, 403, {
    origin: "https://example.org",
  });
  for (const n of [8, 14])
    for (const action of ["login", "register", "recover"])
      await call(
        {},
        action,
        { name: "Policy", password: randomUUID().slice(0, n) },
        400,
      );
  const a = await auth("Tester"),
    b = await auth("Someone"),
    phone = await auth("TESTER", "login");
  await call({}, "login", { name: "Tester", password: randomUUID() }, 401);
  assert.equal((await (await call(a)).json()).revision, 0);
  assert.equal((await (await call(a, "session")).json()).binding, a.binding);
  await call(a, "unknown", {data: state, revision: 0}, 400);
  await call(a, "logout", undefined, 405);
  await call(a, "", {data: state, revision: 0}, 415, {"Content-Type": "text/plain"});
  await call(a, "", {data: {...state, logs: null}, revision: 0}, 400);
  await call(a, "", {data: {...state, cards: {}}, revision: 0}, 400);
  // The name of a device copy belongs to the account, not to its username.
  const copyOf = async (user) => (await (await call(user, "session")).json()).copy;
  assert.match(await copyOf(a), /^[a-f0-9]{24}$/);
  assert.equal(await copyOf(a), await copyOf(a));
  assert.notEqual(await copyOf(a), await copyOf(b));
  assert.equal(await copyOf({}), undefined);
  await call(a, "", {data: state, revision: -1}, 400);
  // Exercise the byte cap without relying on a network client completing a rejected upload.
  const {handle} = await import("./app/api/store/service.js");
  const oversized = new Request(origin + "/api/store", {
    method: "POST", duplex: "half",
    headers: {origin, cookie: a.cookie, "X-Study-Session": a.binding, "Content-Type": "application/json"},
    body: new ReadableStream({start(c) { c.enqueue(new Uint8Array(1_800_000)); c.enqueue(new Uint8Array(1025)); c.close(); }}),
  });
  assert.equal((await handle(oversized, {DB: db})).status, 413);
  await call(a, "friends", " ".repeat(1025), 413);
  assert.equal((await (await call(a)).json()).revision, 0);
  console.log("PASS request limits, plan validation and rejected writes");
  await call(a, "", { data: state, revision: 0 }, 204);
  assert.deepEqual(JSON.parse((await (await call(phone)).json()).data), state);
  await call(phone, "?since=1", undefined, 204);
  await call(phone, "", { data: state, revision: 0 }, 409);
  await call({ ...a, cookie: b.cookie }, "", { data: state, revision: 0 }, 401);
  assert.equal((await (await call(b, "?id=" + a.username)).json()).data, null);
  const file = "?file=" + randomUUID();
  await call(a, file, "image bytes", 204);
  const accountBefore = await db
    .prepare("SELECT * FROM accounts ORDER BY username")
    .all();
  await db
    .prepare(
      readFileSync("drizzle/0002_wandering_titanium_man.sql", "utf8").trim(),
    )
    .run();
  const accountAfter = await db
    .prepare("SELECT * FROM accounts ORDER BY username")
    .all();
  assert.deepEqual(accountBefore.results, accountAfter.results);
  assert.deepEqual(JSON.parse((await (await call(phone)).json()).data), state);
  assert.equal(await (await call(a, file)).text(), "image bytes");
  console.log(
    "PASS • additive recovery migration preserves existing accounts, sessions, saved plan and file.",
  );
  await call(b, file, undefined, 404);
  await call(b, file, "different bytes", 204);
  await call(b, file, undefined, 204, {}, "DELETE");
  assert.equal(await (await call(phone, file)).text(), "image bytes");
  await call(a, "?file=../other", undefined, 400);
  await call({}, "friends", undefined, 401);
  await call(
    b,
    "friends",
    { mode: "join", alias: "Blue", invite: "a".repeat(32) },
    409,
  );
  const board = await (
    await call(a, "friends", { mode: "create", alias: "Red" })
  ).json();
  assert.deepEqual(await (await call(b, "friends")).json(), {});
  const joined = await (
    await call(b, "friends", {
      mode: "join",
      alias: "Blue",
      invite: board.invite,
    })
  ).json();
  assert.deepEqual(joined, {
    alias: "Blue",
    rows: [
      { alias: "Blue", score: 0 },
      { alias: "Red", score: 0 },
    ],
  });
  const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Africa/Casablanca",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  state.logs=[{date:today,sub:"math",duration:48,note:"private"},{date:"2000-04-02",duration:22},{date:"2099-01-01",duration:57}];
  state.lostMinutes={[today]:17};
  for (const s of state.subjects)
    for (const l of s.lessons) {
      l.stage = 2;
      l.ex = true;
    }
  await call(phone, "", { data: state, revision: 1 }, 204);
  assert.deepEqual((await (await call(b, "friends")).json()).rows[0], {
    alias: "Red",
    score: 100,
  });
  await call(a,"friends",{mode:"shareTime",enabled:true});
  const visible=await(await call(b,"friends")).json();
  assert.deepEqual(visible.rows.find(r=>r.alias==="Red"),{alias:"Red",minutes:48,score:100});
  await call(a,"friends",{mode:"shareTime",enabled:false});
  assert.equal((await(await call(b,"friends")).json()).rows.find(r=>r.alias==="Red").minutes,undefined);
  const room = async (who) => (await (await call(who, "friends")).json()).rows.find((r) => r.alias === "Red").focus;
  assert.equal(await room(b), undefined);
  for (const minutes of [-1, 181, 1.5, "9", null]) await call(a, "friends", { mode: "focus", minutes }, 400);
  await call(a, "friends", { mode: "focus", minutes: 25 });
  assert.equal(await room(b), 25);
  assert.equal((await (await call(b, "friends")).json()).rows.find((r) => r.alias !== "Red").focus, undefined);
  await db.prepare("UPDATE members SET focus_until=1").run();
  assert.equal(await room(b), undefined);
  await call(a, "friends", { mode: "focus", minutes: 5 });
  await call(a, "friends", { mode: "focus", minutes: 0 });
  assert.equal(await room(b), undefined);
  console.log("PASS study room shows only minutes left, expires and can be switched off");
  console.log("PASS only current weekly minutes shared, revocation and private estimates");
  await call(a, "friends", { mode: "leave" });
  assert.deepEqual(await (await call(b, "friends")).json(), {});
  await call(a, "logout", {});
  await call(a, file, undefined, 401);
  await call(phone, "logoutAll", {});
  await call(phone, "", undefined, 401);
  const fresh = await auth("Tester", "login"),
    second = await auth("Tester", "login");
  await call({}, "recovery-code", { password }, 401);
  await call(fresh, "recovery-code", { password: randomUUID() }, 403);
  const issue = async (user) =>
    (await (await call(user, "recovery-code", { password })).json()).code;
  const old = await issue(fresh),
    code = await issue(fresh);
  assert.notEqual(old, code);
  const stored = await db
    .prepare("SELECT digest FROM recovery")
    .first("digest");
  assert(stored !== code && stored !== code.replaceAll("-", ""));
  const next = randomUUID().slice(0, 15);
  const reset = { name: "Tester", password: next, code };
  await call({}, "recover", { ...reset, code: old }, 401);
  await call({}, "recover", { ...reset, name: "Someone" }, 401);
  await call({}, "recover", { ...reset, password: next.slice(0, 14) }, 400);
  await call({}, "recover", reset, 403, { origin: "https://invalid.invalid" });
  await call({}, "recover", reset, 204);
  await call({}, "recover", reset, 401);
  await call(fresh, "", undefined, 401);
  await call(second, file, undefined, 401);
  await call({}, "login", { name: "Tester", password }, 401);
  const restored = await auth("Tester", "login", false, {}, next);
  const preserved = await (await call(restored)).json();
  assert.equal(preserved.revision, 2);
  assert.deepEqual(JSON.parse(preserved.data), state);
  assert.equal(await (await call(restored, file)).text(), "image bytes");
  await call(b);
  for (let i = 0; i < 10; i++)
    await call(
      {},
      "recover",
      { ...reset, name: "MissingUser", code: "invalid" },
      401,
    );
  await call(
    {},
    "recover",
    { ...reset, name: "MissingUser", code: "invalid" },
    429,
  );
  console.log(
    "PASS • 15-character policy, code reauthentication, one-time reset, rate limits, rotation, session revocation, preserved data and files.",
  );
  // Password change and account deletion, with a neighbour who must be unaffected.
  const owner = await auth("Leaver"),
    tablet = await auth("Leaver", "login"),
    guest = await auth("Neighbour");
  const upload = "?file=" + randomUUID(), theirs = "?file=" + randomUUID();
  await call(owner, "", { data: state, revision: 0 }, 204);
  await call(guest, "", { data: state, revision: 0 }, 204);
  await call(owner, upload, "leaver bytes", 204);
  await call(guest, theirs, "neighbour bytes", 204);
  const code2 = (await (await call(owner, "recovery-code", { password })).json()).code;
  const fresher = randomUUID();
  await call({}, "password", { password, next: fresher }, 401);
  await call({ ...owner, cookie: guest.cookie }, "password", { password, next: fresher }, 401);
  await call(owner, "password", undefined, 405);
  await call(owner, "password", { password: randomUUID(), next: fresher }, 403);
  await call(owner, "password", { password, next: "short" }, 400);
  await call(owner, "password", { password, next: "aaaaaaaaaaaaaaaa" }, 422);
  await call(owner, "password", { password, next: fresher }, 403, { origin: "https://invalid.invalid" });
  await call(owner, "password", { password, next: fresher }, 204);
  await call(owner);
  await call(tablet, "", undefined, 401);
  await call({}, "login", { name: "Leaver", password }, 401);
  await call({}, "recover", { name: "Leaver", password: randomUUID(), code: code2 }, 401);
  assert.equal(await (await call(owner, upload)).text(), "leaver bytes");
  const hosted = await (await call(owner, "friends", { mode: "create", alias: "Host" })).json();
  await call(guest, "friends", { mode: "join", alias: "Guest", invite: hosted.invite });
  await db.prepare("DELETE FROM limits").run();
  await call(owner, "delete-account", { password: randomUUID() }, 403);
  await call(owner);
  const bye = await call(owner, "delete-account", { password: fresher });
  assert.match(bye.headers.get("set-cookie"), /Max-Age=0/);
  await call(owner, "", undefined, 401);
  await call({}, "login", { name: "Leaver", password: fresher }, 401);
  const left = await db.prepare("SELECT (SELECT count(*) FROM accounts WHERE username='leaver') + (SELECT count(*) FROM members) + (SELECT count(*) FROM recovery WHERE account NOT IN (SELECT id FROM accounts)) + (SELECT count(*) FROM sessions WHERE account NOT IN (SELECT id FROM accounts)) + (SELECT count(*) FROM attachment_chunks WHERE owner NOT IN (SELECT id FROM accounts)) + (SELECT count(*) FROM plans WHERE id NOT IN (SELECT id FROM accounts) AND id<>?) AS n").bind(legacy).first("n");
  assert.equal(left, 0);
  assert.equal(await (await call(guest, theirs)).text(), "neighbour bytes");
  assert.deepEqual(JSON.parse((await (await call(guest)).json()).data), state);
  const asked = { messages: [{ role: "user", content: "Pourquoi ?" }], lesson: "", notes: "", lang: "French", mode: "ask" };
  await call({}, "coach", asked, 401);
  await call(guest, "coach", asked, 503); // no AI binding here: the site says so and invents nothing
  assert.equal((await (await call(guest, "session")).json()).ai, undefined);
  console.log("PASS • password change revokes other sessions and the old code; deletion removes one account only.");
  await db.prepare("UPDATE sessions SET expires=0").run();
  await call(b, "", undefined, 401);
  assert.equal(
    (
      await db
        .prepare("SELECT revision FROM plans WHERE id=?")
        .bind(legacy)
        .first()
    ).revision,
    64,
  );
  console.log(
    "PASS • HTTPS cookie, origin, authentication, isolated plans & files, sync, conflict, room privacy, leave, logout, expiry, preserved legacy row.",
  );
} finally {
  await mf.dispose();
}
