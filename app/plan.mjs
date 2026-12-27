// The rules for a saved plan, shared by the server and the backup reader.
export const PLAN_BYTES = 1_800_000; // the largest plan the server stores
export const planSize = (plan) => new TextEncoder().encode(JSON.stringify(plan)).length;

const isObject = (x) => !!x && typeof x === "object" && !Array.isArray(x);
const none = (x) => x === undefined || x === null;
const text = (x) => typeof x === "string";
const plain = (x) => none(x) || typeof x !== "object"; // safe to show on a screen
const clock = (x) => text(x) && /^([01]\d|2[0-3]):[0-5]\d$/.test(x);
const day = (x) => {
  if (!text(x) || !/^\d{4}-\d\d-\d\d$/.test(x)) return false;
  const d = new Date(x + "T00:00:00Z");
  return !Number.isNaN(+d) && d.toISOString().slice(0, 10) === x;
};
const items = (x, ok) => Array.isArray(x) && x.every((v) => isObject(v) && ok(v));
const ids = (x) => x.every((v) => !none(v.id));
const shown = (v, names) => names.every((k) => plain(v[k]));
const maps = ["decks", "grades", "cc", "papers", "energy", "classAt", "lostMinutes", "reminders"];

// The first part of the plan that a screen could not read, or "".
// strict adds what a backup must also respect: real dates and times, ids and limits.
// The server skips those, so one odd old value never blocks a student's saves.
export function planProblem(p, strict = false) {
  if (!isObject(p)) return "plan";
  if (!items(p.subjects, (s) => plain(s.name) && items(s.lessons, (l) => plain(l.name) && [0, 1, 2].includes(l.stage))) || !p.subjects.length)
    return "subjects";
  if (!items(p.events, (e) => shown(e, ["title", "start", "end", "date", "sub", "kind"]) && [e.parts, e.lessons].every((x) => none(x) || Array.isArray(x))))
    return "events";
  if (!items(p.logs, (l) => shown(l, ["date", "duration", "sub", "lesson", "note", "score", "confidence"]))) return "logs";
  if (!items(p.files, (f) => shown(f, ["id", "name"]))) return "files";
  if (!none(p.cards) && !items(p.cards, (c) => shown(c, ["q", "a", "sub", "lesson"]) && [c.due, c.seen].every((x) => none(x) || text(x)))) return "cards";
  if (!none(p.mistakes) && !items(p.mistakes, (m) => shown(m, ["what", "fix", "sub", "lesson", "cause", "from", "date"]))) return "mistakes";
  if (!none(p.clashes) && !items(p.clashes, (c) => Array.isArray(c.at) && c.at.length)) return "clashes";
  for (const k of ["skips", "hidden"]) if (!none(p[k]) && !(Array.isArray(p[k]) && p[k].every(plain))) return k;
  for (const k of maps) if (!none(p[k]) && !isObject(p[k])) return k;
  if (!shown(p, ["name", "early", "late", "limit", "rest"])) return "settings";
  if (!strict) return "";

  if (![p.subjects, ...p.subjects.map((s) => s.lessons)].every(ids) || !p.subjects.every((s) => text(s.name) && s.lessons.every((l) => text(l.name)))) return "subjects";
  if (!ids(p.events) || !p.events.every((e) => clock(e.start) && clock(e.end) && (none(e.date) || e.date === "" ? Number.isInteger(+e.day) && e.day >= 0 && e.day <= 6 : day(e.date)))) return "events";
  if (!ids(p.logs) || !p.logs.every((l) => day(l.date) && l.duration > 0)) return "logs";
  if (!none(p.cards) && !(ids(p.cards) && p.cards.every((c) => text(c.q) && text(c.a) && [c.due, c.seen].every((x) => !x || day(x))))) return "cards";
  if (!none(p.mistakes) && !ids(p.mistakes)) return "mistakes";
  if (!Array.isArray(p.skips)) return "skips";
  if (p.reminders && ![p.reminders.from, p.reminders.to].every((x) => none(x) || clock(x))) return "reminders";
  if (!clock(p.early) || !clock(p.late) || !(p.limit >= 15) || !(p.rest >= 0)) return "settings";
  return "";
}
