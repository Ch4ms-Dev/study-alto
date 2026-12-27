import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { seed } from "../app/engine.mjs";
import { PLAN_BYTES, planProblem, planSize } from "../app/plan.mjs";
import { backup, choose, merge, readBackup } from "../app/store.mjs";
import * as l from "../app/lab.mjs";

const course = JSON.parse(readFileSync(new URL("../app/syllabus.json", import.meta.url)));
const fresh = () => ({
  ...seed(course),
  events: [{ id: "e", kind: "Study", sub: "pc", title: "RC", date: "2027-01-08", start: "18:00", end: "19:00" }, { id: "w", kind: "School", day: 0, start: "08:00", end: "12:00", parts: [{ sub: "pc", h: 2 }] }],
  logs: [{ id: "l", date: "2027-01-07", sub: "pc", duration: 30 }],
  cards: [{ id: "c", sub: "pc", q: "τ ?", a: "RC", due: "2027-01-08" }],
});
const file = (plan, version) => JSON.stringify({ app: "study-alto", version, plan });

test("a valid plan passes, with or without a version", () => {
  assert.equal(planProblem(fresh()), "");
  assert.equal(planProblem(fresh(), true), "");
  assert.deepEqual(readBackup(file(fresh())), { plan: fresh() });
  assert.deepEqual(readBackup(file(fresh(), 1)), { plan: fresh() });
});
test("each malformed backup is refused and names the damaged part", () => {
  const bad = (change) => { const p = fresh(); change(p); return readBackup(file(p, 1)).problem; };
  assert.equal(readBackup(file(fresh(), 99)).problem, "version");
  assert.equal(readBackup("{").problem, "file");
  assert.equal(bad((p) => { p.cards = {}; }), "cards");
  assert.equal(bad((p) => { p.cards[0].q = {}; }), "cards");
  assert.equal(bad((p) => { p.cards[0].due = "2027-13-40"; }), "cards");
  assert.equal(bad((p) => { p.events[0].start = "29:78"; }), "events");
  assert.equal(bad((p) => { p.events[0].date = "2027-02-30"; }), "events");
  assert.equal(bad((p) => { p.events[1].parts = "pc"; }), "events");
  assert.equal(bad((p) => { p.logs[0].duration = -5; }), "logs");
  assert.equal(bad((p) => { p.subjects[0].lessons[0].stage = 9; }), "subjects");
  assert.equal(bad((p) => { p.mistakes = "x"; }), "mistakes");
  assert.equal(bad((p) => { p.reminders = { from: "99:00" }; }), "reminders");
  assert.equal(bad((p) => { p.late = "29:78"; }), "settings");
  assert.equal(bad((p) => { p.decks = []; }), "decks");
});
test("the server refuses what a screen cannot read, but not an odd old value", () => {
  const p = fresh();
  assert.equal(planProblem({ ...p, cards: {} }), "cards");
  assert.equal(planProblem({ ...p, logs: [{ date: "2027-01-07", duration: 0 }] }), "");
  assert.equal(planProblem({ ...p, late: undefined, cards: null }), "");
});
test("a plan at the size limit can always be restored", () => {
  const p = fresh();
  p.logs[0].note = "é";
  p.logs[0].note += "é".repeat((PLAN_BYTES - planSize(p)) >> 1);
  assert.ok(PLAN_BYTES - planSize(p) < 2);
  const text = backup(p), back = readBackup(text);
  assert.ok(new TextEncoder().encode(text).length > PLAN_BYTES);
  assert.equal(planSize(back.plan), planSize(p));
  assert.ok(planSize({ ...p, files: [{ id: "f", name: "cours.pdf" }] }) > PLAN_BYTES);
});
test("double edits are reported with both versions; separate edits are not", () => {
  const base = fresh(), mine = fresh(), theirs = fresh();
  mine.events[0].start = "17:00"; theirs.events[0].start = "20:00";
  mine.events[0].title = "RC, exercices";
  theirs.logs[0].note = "fait"; mine.logs = [];
  mine.limit = 60;
  mine.cards[0].due = "2027-02-01"; theirs.cards[0].due = "2027-03-01"; // automatic: not asked
  const found = [], out = merge(base, mine, theirs, found);
  assert.deepEqual([out.events[0].start, out.events[0].title, out.limit, out.logs[0].note], ["17:00", "RC, exercices", 60, "fait"]);
  assert.deepEqual(found, [
    { at: ["events", "e", "start"], other: "20:00" },
    { at: ["logs", "l"], other: undefined },
  ]);
});
test("choosing the other version changes only that place", () => {
  const p = fresh(), other = choose(p, ["events", "e", "start"], "20:00");
  assert.equal(other.events[0].start, "20:00");
  assert.equal(p.events[0].start, "18:00");
  assert.deepEqual(choose(p, ["logs", "l"], undefined).logs, []);
  assert.deepEqual(choose({ logs: [] }, ["logs", "l"], p.logs[0]).logs, p.logs);
  assert.equal(choose(p, ["events", "gone", "start"], "20:00").events.length, 2);
  assert.equal(choose(p, ["subjects", "math", "lessons", "math0", "stage"], 2).subjects[0].lessons[0].stage, 2);
});
test("the grapher does not deny a steep slope or invent a zero", () => {
  const f = l.compile, r = [-5, 5];
  assert.ok(Math.abs(l.slope(f("20000x"), 0) - 20000) < 1);
  assert.deepEqual(l.zeros(f("x^2+0.00000000001"), r), []);
  assert.deepEqual(l.zeros(f("x^2"), r), [0]);
  assert.deepEqual(l.touches(f("x^2+1"), r), []);
  assert.deepEqual(l.touches(f("(x-1)^2"), [-5, 5.3]).map((x) => +x.toFixed(4)), [1]);
  assert.deepEqual(l.zeros(f("(x-1)^2"), [-5, 5.3]), []);
  assert.equal(l.zeros(f("x^3-2"), r).length, 1);
  assert.deepEqual(l.zeros(f("1/(x-0.3)"), r), []);
  assert.equal(l.slope(f("x/|x|"), 0), null);
});
