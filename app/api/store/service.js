import {
  scryptSync,
  randomBytes,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { Buffer } from "node:buffer";
import { PLAN_BYTES, planProblem } from "../../plan.mjs";
import { ask, EACH, EVERYONE, question } from "./coach.js";
const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Cross-Origin-Resource-Policy": "same-origin",
};
const fail = (status) => new Response(null, { status, headers });
const json = (value, cookie) =>
  Response.json(value, {
    headers: cookie ? { ...headers, "Set-Cookie": cookie } : headers,
  });
const hash = (value) => createHash("sha256").update(value).digest("hex");
const rand = (n = 32) => randomBytes(n).toString("hex");
const derive = (password, salt) =>
  scryptSync(password, Buffer.from(salt, "hex"), 32, {
    N: 32768,
    r: 8,
    p: 3,
    maxmem: 48 * 1024 * 1024,
  });
const MIN_PASSWORD_LENGTH = 15;
const lifetime = 14 * 86400;
const predictable = (password, username) =>
  new Set(password).size < 4 ||
  (password.toLowerCase().includes(username) &&
    password.length <= username.length + 5) ||
  /^(password|motdepasse|studynest|qwerty|1234567890)[0-9!@#$%.]*$/i.test(
    password,
  );
function query(db, sql, ...params) {
  return db.prepare(sql).bind(...params);
}
async function allowed(db, key, max, now, expires = now + 600000) {
  const entry = await query(
    db,
    "INSERT INTO limits(key,count,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 RETURNING count",
    hash(key),
    expires,
  ).first();
  return entry.count <= max;
}
class PayloadTooLarge extends Error {}

// Count bytes as they arrive. A streaming request may have no Content-Length.
async function readJSON(req, limit) {
  if (Number(req.headers.get("content-length")) > limit) throw new PayloadTooLarge();
  if (!req.body) throw new SyntaxError();
  const reader = req.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0, text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel().catch(() => {});
        throw new PayloadTooLarge();
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

export async function handle(req, env) {
  try {
    return await route(req, env);
  } catch (err) {
    if (err instanceof PayloadTooLarge) return fail(413);
    return fail(err instanceof SyntaxError ? 400 : 500);
  }
}
async function route(req, env) {
  const u = new URL(req.url),
    db = env.DB,
    now = Date.now(),
    post = req.method === "POST",
    get = req.method === "GET",
    action = u.searchParams.get("action");
  const local =
    u.protocol === "http:" && ["localhost", "127.0.0.1"].includes(u.hostname);
  if (!local && u.protocol !== "https:") return fail(403);
  if (
    (!get || req.headers.has("origin")) &&
    req.headers.get("origin") !== u.origin
  )
    return fail(403);
  if (["cross-site", "same-site"].includes(req.headers.get("sec-fetch-site")))
    return fail(403);
  const cookieName = local ? "study_local" : "__Host-study";
  const cookie = (token) =>
    cookieName +
    "=" +
    token +
    "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" +
    (token ? lifetime : 0) +
    (local ? "" : "; Secure");
  const rawToken = (req.headers.get("cookie") || "")
    .split(";")
    .map((v) => v.trim())
    .find((v) => v.startsWith(cookieName + "="))
    ?.slice(cookieName.length + 1);
  const digest = rawToken && /^[a-f0-9]{64}$/.test(rawToken) ? hash(rawToken) : null;
  const session = digest
    ? await query(
        db,
        "SELECT username,binding,account FROM sessions JOIN accounts ON accounts.id=account WHERE digest=? AND expires>?",
        digest,
        now,
      ).first()
    : null;
  if (action === "session" && get)
    return json(
      session
        ? { username: session.username, binding: session.binding, copy: hash("offline copy/" + session.account).slice(0, 24), ...(env.AI && { ai: true }) }
        : {},
    );
  if (post && ["login", "register", "recover"].includes(action)) {
    if (session) return fail(409);
    if (
      req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json" ||
      Number(req.headers.get("content-length")) > 2048
    )
      return fail(400);
    const { name, password, link, code } = (await readJSON(req, 2048)) || {};
    if (
      typeof name !== "string" ||
      typeof password !== "string" ||
      !/^[a-zA-Z0-9_.-]{3,32}$/.test(name) ||
      [...password].length < MIN_PASSWORD_LENGTH ||
      [...password].length > 128
    )
      return fail(400);
    const username = name.toLowerCase();
    const signup = action === "register";
    await db.batch([
      query(db, "DELETE FROM limits WHERE expires<=?", now),
      query(db, "DELETE FROM sessions WHERE expires<=?", now),
    ]);
    const ip = req.headers.get("cf-connecting-ip") || "local";
    if (
      !(await allowed(db, action + "/ip/" + ip, signup ? 6 : 40, now)) ||
      !(await allowed(db, action + "/user/" + username, 10, now))
    )
      return fail(429);
    let id, checkedVerifier;
    if (signup || action === "recover") {
      if (predictable(password, username)) return fail(422);
      if (action === "recover") {
        const normalized =
          typeof code === "string"
            ? code.replace(/[\s-]/g, "").toLowerCase()
            : "";
        if (!/^[0-9a-f]{40}$/.test(normalized)) return fail(401);
        const key = hash(normalized),
          salt = rand(16),
          verifier = derive(password, salt).toString("hex");
        // Consume the secret and revoke sessions in one transactional D1 batch.
        // Both deletes depend on the unique replacement salt from this attempt.
        const changed = "SELECT id FROM accounts WHERE username=? AND salt=?";
        const [result] = await db.batch([
          query(
            db,
            "UPDATE accounts SET salt=?, verifier=? WHERE username=? AND id IN (SELECT account FROM recovery WHERE digest=?)",
            salt,
            verifier,
            username,
            key,
          ),
          query(
            db,
            "DELETE FROM sessions WHERE account IN (" + changed + ")",
            username,
            salt,
          ),
          query(
            db,
            "DELETE FROM recovery WHERE account IN (" + changed + ")",
            username,
            salt,
          ),
        ]);
        return result.meta.changes === 1 ? fail(204) : fail(401);
      }
      if (link) return fail(403);
      id = crypto.randomUUID();
      if (!id) return fail(403);
      const salt = rand(16),
        verifier = derive(password, salt).toString("hex");
      const inserted = await query(
        db,
        "INSERT OR IGNORE INTO accounts(id,username,salt,verifier) VALUES (?,?,?,?)",
        id,
        username,
        salt,
        verifier,
      ).run();
      checkedVerifier = verifier;
      if (!inserted.meta.changes) return fail(409);
    } else {
      const row = await query(
        db,
        "SELECT * FROM accounts WHERE username=?",
        username,
      ).first();
      const actual = derive(password, row?.salt || rand(16));
      if (
        !timingSafeEqual(actual, Buffer.from(row?.verifier || rand(), "hex")) ||
        !row
      )
        return fail(401);
      id = row.id;
      checkedVerifier = row.verifier;
    }
    const token = rand(),
      binding = rand();
    const login = await query(
      db,
      "INSERT INTO sessions(digest,account,binding,expires) SELECT ?,id,?,? FROM accounts WHERE id=? AND verifier=?",
      hash(token),
      binding,
      now + lifetime * 1000,
      id,
      checkedVerifier,
    ).run();
    if (!login.meta.changes) return fail(401);
    return json({ username, binding }, cookie(token));
  }
  if (!session || req.headers.get("X-Study-Session") !== session.binding)
    return fail(401);
  const id = session.account;
  if (action && !["recovery-code", "password", "delete-account", "logout", "logoutAll", "friends", "coach"].includes(action))
    return fail(400);
  if (action && action !== "friends" && !post) return fail(405);
  if (post && ["recovery-code", "password", "delete-account"].includes(action)) {
    if (
      Number(req.headers.get("content-length")) > 2048 ||
      req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json"
    )
      return fail(400);
    const { password, next } = (await readJSON(req, 2048)) || {};
    if (typeof password !== "string" || password.length > 256) return fail(400);
    if (
      action === "password" &&
      (typeof next !== "string" ||
        [...next].length < MIN_PASSWORD_LENGTH ||
        [...next].length > 128)
    )
      return fail(400);
    await query(db, "DELETE FROM limits WHERE expires<=?", now).run();
    if (!(await allowed(db, "issue/" + id, 6, now))) return fail(429);
    const row = await query(
      db,
      "SELECT salt,verifier FROM accounts WHERE id=?",
      id,
    ).first();
    if (
      !row ||
      !timingSafeEqual(
        derive(password, row.salt),
        Buffer.from(row.verifier, "hex"),
      )
    )
      return fail(403);
    if (action === "password") {
      if (next === password || predictable(next, session.username)) return fail(422);
      // Every other session and the old recovery code stop working together.
      const salt = rand(16),
        done = "EXISTS(SELECT 1 FROM accounts WHERE id=? AND salt=?)";
      const [changed] = await db.batch([
        query(
          db,
          "UPDATE accounts SET salt=?,verifier=? WHERE id=? AND verifier=?",
          salt,
          derive(next, salt).toString("hex"),
          id,
          row.verifier,
        ),
        query(db, "DELETE FROM sessions WHERE account=? AND digest<>? AND " + done, id, digest, id, salt),
        query(db, "DELETE FROM recovery WHERE account=? AND " + done, id, id, salt),
      ]);
      return fail(changed.meta.changes === 1 ? 204 : 409);
    }
    if (action === "delete-account") {
      const gone = "NOT EXISTS(SELECT 1 FROM accounts WHERE id=?)";
      const [removed] = await db.batch([
        query(db, "DELETE FROM accounts WHERE id=? AND verifier=?", id, row.verifier),
        query(
          db,
          "DELETE FROM members WHERE room IN (SELECT room FROM members WHERE account=? AND host=1) AND " + gone,
          id,
          id,
        ),
        ...["members", "sessions", "recovery"].map((t) =>
          query(db, "DELETE FROM " + t + " WHERE account=? AND " + gone, id, id),
        ),
        query(db, "DELETE FROM attachment_chunks WHERE owner=? AND " + gone, id, id),
        query(db, "DELETE FROM plans WHERE id=? AND " + gone, id, id),
      ]);
      return removed.meta.changes === 1 ? json({}, cookie("")) : fail(409);
    }
    const secret = rand(20);
    const issued = await query(
      db,
      "INSERT OR REPLACE INTO recovery(account,digest) SELECT id,? FROM accounts JOIN sessions ON accounts.id=sessions.account WHERE id=? AND verifier=? AND sessions.digest=? AND expires>?",
      hash(secret),
      id,
      row.verifier,
      digest,
      Date.now(),
    ).run();
    if (!issued.meta.changes) return fail(401);
    return json({ code: secret.match(/.{5}/g).join("-") });
  }
  if (action === "coach") {
    if (!env.AI) return fail(503);
    if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return fail(400);
    const q = question(await readJSON(req, 48_000));
    if (!q) return fail(400);
    // Counted for each student, then for the whole site, until midnight UTC.
    const day = new Date(now).toISOString().slice(0, 10), midnight = Date.parse(day + "T00:00:00Z") + 86400000;
    await query(db, "DELETE FROM limits WHERE expires<=?", now).run();
    if (!(await allowed(db, "coach/" + id + "/" + day, EACH, now, midnight)) || !(await allowed(db, "coach/" + day, EVERYONE, now, midnight))) return fail(429);
    const said = await ask(env.AI, q).catch(() => "");
    return said ? json({ text: said }) : fail(502);
  }
  if (post && (action === "logout" || action === "logoutAll")) {
    await (
      action === "logout"
        ? query(db, "DELETE FROM sessions WHERE digest=?", digest)
        : query(db, "DELETE FROM sessions WHERE account=?", id)
    ).run();
    return json({}, cookie(""));
  }
  if (action === "friends") {
    if (!get && !post) return fail(405);
    if (post) {
      if (Number(req.headers.get("content-length")) > 1024) return fail(413);
      const { mode, alias, invite, enabled, minutes } = (await readJSON(req, 1024)) || {};
      if (mode === "shareTime") {
        if(typeof enabled!=="boolean")return fail(400);
        await query(db,"UPDATE members SET share_time=? WHERE account=?",Number(enabled),id).run();
      } else if (mode === "focus") {
        // Presence only: when it ends. No subject, lesson or note is accepted.
        if (!Number.isInteger(minutes) || minutes < 0 || minutes > 180) return fail(400);
        await query(db, "UPDATE members SET focus_until=? WHERE account=?", minutes ? now + minutes * 60000 : 0, id).run();
      } else if (mode === "leave") {
        await db.batch([
          query(
            db,
            "DELETE FROM members WHERE room IN (SELECT room FROM members WHERE account=? AND host=1)",
            id,
          ),
          query(db, "DELETE FROM members WHERE account=?", id),
        ]);
      } else {
        if (
          !["create", "join"].includes(mode) ||
          typeof alias !== "string" ||
          !/^[\p{L}0-9 _.-]{2,24}$/u.test(alias) ||
          !alias.trim()
        )
          return fail(400);
        const host = mode === "create",
          room = host ? rand(16) : invite;
        if (typeof room !== "string" || !/^[a-f0-9]{32}$/.test(room))
          return fail(400);
        const insert = await query(
          db,
          `INSERT OR IGNORE INTO members(account,room,alias,host) SELECT ?,?,?,? WHERE (?=1 OR EXISTS(SELECT 1 FROM members WHERE room=? AND host=1)) AND (SELECT count(*) FROM members WHERE room=?)<30`,
          id,
          room,
          alias.trim(),
          Number(host),
          Number(host),
          room,
          room,
        ).run();
        if (!insert.meta.changes) return fail(409);
      }
    }
    const member = await query(
      db,
      "SELECT alias,host,room FROM members WHERE account=?",
      id,
    ).first();
    if (!member) return json({});
    const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    const monday=new Date(today+"T12:00:00Z");
    monday.setUTCDate(monday.getUTCDate()-(monday.getUTCDay()+6)%7);
    const board = await query(
      db,
      `SELECT m.alias,m.focus_until AS until,CASE WHEN m.share_time=1 THEN coalesce((
        SELECT sum(CAST(json_extract(j.value,'$.duration') AS INTEGER))
        FROM json_each(p.data,'$.logs') j WHERE j.type='object'
        AND json_extract(j.value,'$.date') BETWEEN ? AND ?
        AND json_extract(j.value,'$.duration') BETWEEN 1 AND 1440
      ),0) END AS minutes,coalesce(round((SELECT avg(
     CASE json_extract(l.value,'$.stage') WHEN 1 THEN 35 WHEN 2 THEN 70 ELSE 0 END+
     CASE json_extract(l.value,'$.ex') WHEN 1 THEN 30 ELSE 0 END)
     FROM json_each(p.data,'$.subjects') s,json_each(s.value,'$.lessons') l)),0) AS score
     FROM members m LEFT JOIN plans p ON p.id=m.account WHERE m.room=? ORDER BY score DESC,m.alias`,
      monday.toISOString().slice(0,10),today,member.room,
    ).all();
    return json({
      alias: member.alias,
      invite: member.host ? member.room : undefined,
      rows: board.results.map(({minutes,until,...row})=>({...row,...(minutes===null?{}:{minutes}),...(until>now?{focus:Math.ceil((until-now)/60000)}:{})})),
    });
  }
  if (action) return fail(404);
  const file = u.searchParams.get("file");
  if (file !== null) {
    if (!/^[a-z0-9-]{8,60}(\.txt)?$/i.test(file)) return fail(400);
    if (req.method === "DELETE") {
      await query(db,"DELETE FROM attachment_chunks WHERE owner=? AND filename IN (?,?)",id,file,file+".txt").run();
      return fail(204);
    }
    if (get) {
      const head=await query(db,"SELECT version, count(*) AS parts, sum(bytes) AS size FROM attachment_chunks WHERE owner=? AND filename=? AND live=1 GROUP BY version",id,file).first();
      if (!head) return fail(404);
      let part=0;
      const body=new ReadableStream({
        async pull(controller){
          const row=await query(db,"SELECT content FROM attachment_chunks WHERE owner=? AND filename=? AND version=? AND part=? AND live=1",id,file,head.version,part).first();
          if(!row)throw Error("File changed during download");
          controller.enqueue(Buffer.from(row.content,"base64"));
          if(++part===head.parts)controller.close();
        }
      });
      return new Response(body,{headers:{...headers,"Content-Type":"application/octet-stream","Content-Disposition":"attachment","Content-Length":String(head.size)}});
    }
    if (!post) return fail(405);
    if (!req.body||Number(req.headers.get("content-length"))>25000000) return fail(413);
    // Stage chunks under a random version. Switch the reader to the new version atomically.
    const version=rand(16), reader=req.body.getReader(), chunk=Buffer.alloc(1000000);
    let used=0,part=0,total=0,committed=false;
    async function flush(){
      const result=await query(db,`INSERT INTO attachment_chunks(owner,filename,version,part,content,bytes,created)
        SELECT ?,?,?,?,?,?,? WHERE
        (SELECT coalesce(sum(bytes),0) FROM attachment_chunks WHERE owner=?) + ? <= 30000000 AND
        (SELECT coalesce(sum(bytes),0) FROM attachment_chunks) + ? <= 225000000 AND
        (SELECT count(*) FROM attachment_chunks WHERE owner=?) < 500`,
        id,file,version,part++,chunk.subarray(0,used).toString("base64"),used,now,id,used,used,id).run();
      used=0;
      return result.meta.changes===1;
    }
    try{
      await query(db,"DELETE FROM attachment_chunks WHERE live=0 AND created<?",now-3600000).run();
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        total+=value.byteLength;
        if(total>25000000)return fail(413);
        let i=0;
        while(i<value.byteLength){
          const length=Math.min(chunk.length-used,value.byteLength-i);
          chunk.set(value.subarray(i,i+length),used);used+=length;i+=length;
          if(used===chunk.length && !await flush())return fail(507);
        }
      }
      if((used||!part)&&!await flush())return fail(507);
      const [updated]=await db.batch([
        query(db,"UPDATE attachment_chunks SET live=1 WHERE owner=? AND filename=? AND version=? AND (SELECT count(*) FROM attachment_chunks WHERE owner=? AND filename=? AND version=?)=?",id,file,version,id,file,version,part),
        query(db,"DELETE FROM attachment_chunks WHERE owner=? AND filename=? AND live=1 AND version<>? AND EXISTS (SELECT 1 FROM attachment_chunks WHERE owner=? AND filename=? AND version=? AND live=1)",id,file,version,id,file,version)
      ]);
      committed=updated.meta.changes===part;
      return fail(committed?204:409);
    }finally{
      reader.releaseLock();
      if(!committed)await query(db,"DELETE FROM attachment_chunks WHERE owner=? AND filename=? AND version=? AND live=0",id,file,version).run();
    }
  }

  if (req.method === "GET") {
    const row = await db
      .prepare("SELECT data,revision FROM plans WHERE id=?")
      .bind(id)
      .first();
    if (row && u.searchParams.get("since") === String(row.revision))
      return fail(204);
    return Response.json(row || { revision: 0, data: null }, { headers });
  }
  if (req.method !== "POST") return fail(405);
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    return fail(415);
  const { revision, data } = (await readJSON(req, 1_801_024)) || {};
  if (
    !Number.isSafeInteger(revision) || revision < 0 ||
    planProblem(data)
  )
    return fail(400);
  const raw = JSON.stringify(data);
  if (new TextEncoder().encode(raw).length > PLAN_BYTES) return fail(413);
  const writePlan =
    revision === 0
      ? db
          .prepare(
            "INSERT OR IGNORE INTO plans(id,data,revision) VALUES(?,?,1)",
          )
          .bind(id, raw)
      : db
          .prepare(
            "UPDATE plans SET data=?,revision=revision+1 WHERE id=? AND revision=?",
          )
          .bind(raw, id, revision);
  const result = await writePlan.run();
  return fail(result.meta.changes === 1 ? 204 : 409);
}
