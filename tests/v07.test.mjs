import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { seed, add } from "../app/engine.mjs";
import { backup, merge, readBackup } from "../app/store.mjs";
import { schedule, dueCards, parseCards, writeCards, struggling } from "../app/cards.mjs";
import * as cc from "../app/assessment.mjs";
import * as st from "../app/stats.mjs";
import * as f from "../app/focus.mjs";

const course = JSON.parse(readFileSync(new URL("../app/syllabus.json", import.meta.url)));
const exams = JSON.parse(readFileSync(new URL("../app/exams.json", import.meta.url)));
const day = "2026-12-25";
const copy = (x) => structuredClone(x);

test("two devices editing different things keep both edits", () => {
  const base = seed(course);
  base.logs = [{ id: "a", date: day, sub: "pc", duration: 20 }, { id: "b", date: day, sub: "pc", duration: 20 }];
  base.skips = ["x", "y"];
  const mine = copy(base), theirs = copy(base);
  mine.subjects[0].lessons[0].stage = 2;
  mine.logs.push({ id: "c", date: day, sub: "math", duration: 30 });
  mine.logs = mine.logs.filter((l) => l.id !== "a");
  mine.skips = ["y"];
  theirs.subjects[0].lessons[0].ex = true;
  theirs.subjects[1].lessons[3].stage = 1;
  theirs.logs.push({ id: "d", date: day, sub: "svt", duration: 40 });
  theirs.skips = ["x", "y", "z"];
  theirs.theme = "sea";
  const out = merge(base, mine, theirs);
  assert.deepEqual([out.subjects[0].lessons[0].stage, out.subjects[0].lessons[0].ex], [2, true]);
  assert.equal(out.subjects[1].lessons[3].stage, 1);
  assert.deepEqual(out.logs.map((l) => l.id).sort(), ["b", "c", "d"]);
  assert.deepEqual(out.skips.sort(), ["y", "z"]);
  assert.equal(out.theme, "sea");
});
test("merge: an edit beats a deletion, and a clash keeps this device's value", () => {
  const base = { logs: [{ id: "a", n: 1 }], limit: 90 };
  assert.deepEqual(merge(base, { logs: [], limit: 60 }, { logs: [{ id: "a", n: 2 }], limit: 120 }),
    { logs: [{ id: "a", n: 2 }], limit: 60 });
  assert.deepEqual(merge(base, base, { logs: [], limit: 90 }), { logs: [], limit: 90 });
});
test("backups round-trip and damaged files are refused", () => {
  const plan = seed(course);
  assert.deepEqual(readBackup(JSON.stringify({ app: "study-alto", plan })), { plan }); // made before versions existed
  assert.deepEqual(readBackup(backup(plan)), { plan });
  for (const bad of ["", "[]", "{}", '{"app":"study-alto"}', JSON.stringify(plan),
    JSON.stringify({ app: "study-alto", plan: { ...plan, logs: [{ id: "a", date: "soon", duration: 5 }] } }),
    JSON.stringify({ app: "study-alto", plan: { ...plan, subjects: [{ id: "math", name: "M", lessons: [{ id: "1", name: "x", stage: 9 }] }] } })])
    assert.ok(readBackup(bad).problem && !readBackup(bad).plan);
});
test("SM-2 spacing grows on success, resets on a miss and never drops below 1.3", () => {
  let c = { id: "1", sub: "pc", q: "q", a: "a" };
  const gaps = [];
  for (let i = 0, d = day; i < 5; i++) { c = schedule(c, 2, d); gaps.push(c.gap); d = c.due; }
  assert.deepEqual(gaps, [1, 6, 15, 38, 95]);
  const lost = schedule(c, 0, day);
  assert.deepEqual([lost.gap, lost.reps, lost.lapses, lost.due], [1, 0, 1, add(day, 1)]);
  for (let i = 0; i < 20; i++) c = schedule(c, 0, day);
  assert.equal(c.ease, 1.3);
  let h = c; for (let i = 0; i < 6; i++) { const n = schedule(h, 1, day); assert.ok(n.gap >= h.gap); h = n; }
  let w = { id: "2" }; for (let i = 0; i < 3; i++) w = schedule(schedule(w, 2, day), 0, day);
  assert.ok(struggling(w));
  assert.deepEqual(dueCards([{ id: 1, due: add(day, 1) }, { id: 2 }, { id: 3, due: day }], day).map((x) => x.id), [3, 2]);
});
test("cards import from pasted lines and report the lines they skipped", () => {
  const { cards, bad } = parseCards("Constante de temps :: τ = RC\n\nsans réponse\nUnité;seconde\nتعريف\tجواب", "pc");
  assert.deepEqual(cards.map((c) => [c.q, c.a]), [["Constante de temps", "τ = RC"], ["Unité", "seconde"], ["تعريف", "جواب"]]);
  assert.deepEqual(bad, [3]);
  assert.equal(parseCards(writeCards(cards), "pc").cards.length, 3);
});
test("continuous assessment weighs tests, activities, coefficients and semesters", () => {
  const c = { s1: { math: { t: ["12", "14", ""], a: "16" }, svt: { t: ["10"] } } };
  assert.equal(cc.subjectAverage(c.s1.math, c), 13 * 0.75 + 16 * 0.25);
  assert.equal(cc.subjectAverage(c.s1.svt, c), 10);
  assert.equal(cc.semesterAverage(c, "s1"), (13.75 * 7 + 10 * 5) / 12);
  assert.equal(cc.semesterAverage(c, "s2"), null);
  assert.equal(cc.ccAverage(c), cc.semesterAverage(c, "s1"));
  c.s2 = { math: { t: ["18,5"] } };
  assert.equal(cc.ccAverage(c), (cc.semesterAverage(c, "s1") + 18.5) / 2);
  c.coef = { math: "0", svt: "abc" };
  assert.equal(cc.semesterAverage(c, "s1"), 10);
  assert.equal(cc.ccAverage(undefined), null);
  assert.equal(cc.subjectAverage({ t: ["25"] }, {}), null);
});
test("statistics come only from logs, and readiness needs two marks", () => {
  const p = seed(course), log = (n, o = {}) => ({ id: "l" + n + Math.random(), date: add(day, -n), sub: "math", duration: 30, ...o });
  assert.equal(st.streak(p, day), 0);
  assert.equal(st.neglected(p, day).length, 3);
  p.logs = [0, 1, 3, 4].map((n) => log(n));
  assert.equal(st.streak(p, day), 4); // one rest day
  p.logs = [0, 1, 4].map((n) => log(n));
  assert.equal(st.streak(p, day), 2); // two rest days end it
  assert.equal(st.readiness(p, p.subjects[0], day).value, null);
  p.logs.push(log(2, { score: "10" }), log(3, { score: "14" }), log(90, { score: "1" }));
  p.subjects[0].lessons.forEach((l) => Object.assign(l, { stage: 2, ex: true }));
  assert.equal(st.readiness(p, p.subjects[0], day).value, 80);
  const h = st.heatmap(p, day).flat();
  assert.equal(h.length, 126);
  assert.ok(h.filter((x) => x.day > day).every((x) => x.future));
  p.events = [{ id: "m", kind: "Study", date: add(day, -2), start: "10:00", end: "11:00" }, { id: "n", kind: "Study", date: add(day, -3), start: "10:00", end: "11:00", done: true }];
  assert.deepEqual(st.missed(p, day).map((e) => e.id), ["m"]);
  const w = st.weeks(p, day).at(-1);
  assert.deepEqual([w.planned, w.kept, w.sessions], [120, 1, 2]);
  assert.equal(st.daysBetween(day, st.national.start), 158);
});
test("exam frequency reports its own coverage", () => {
  const r = st.frequency(exams, "pc");
  assert.equal(r.total, exams.filter((e) => e.subject === "pc").length);
  assert.ok(r.rows[0].n >= r.rows.at(-1).n && r.rows.every((x) => x.n <= r.total));
});
test("exports neutralise spreadsheet formulas and fold calendar lines", () => {
  const p = seed(course);
  p.logs = [{ id: "a", date: day, sub: "pc", duration: 20, note: '=HYPERLINK("x")' }];
  assert.match(st.csv(p), /"'=HYPERLINK\(""x""\)"/);
  p.events = [{ id: "e", kind: "Exam", date: day, start: "10:00", end: "12:00", title: "Contrôle, chimie; " + "é".repeat(80) }, { id: "r", kind: "Commitment", title: "Sport", day: 0, start: "18:00", end: "19:00", except: ["2026-12-28"] }];
  const out = st.ics(p, day);
  assert.ok(out.split("\r\n").every((l) => new TextEncoder().encode(l).length <= 75));
  assert.match(out, /DTSTART:20261225T100000/);
  assert.match(out, /DTSTART:20261228T180000[\s\S]*EXDATE:20261228T180000/);
  assert.match(out.replace(/\r\n /g, ""), /Contrôle\\, chimie\\; é{80}/);
});
test("the focus timer survives pauses, sleep and refresh", () => {
  let t = f.start({ focus: 25, rest: 5 }, 0);
  assert.equal(f.clock(f.left(t, 0)), "25:00");
  t = f.pause(JSON.parse(JSON.stringify(t)), 10 * 60000);
  assert.equal(f.clock(f.left(t, 9e9)), "15:00");
  t = f.resume(t, 100 * 60000);
  assert.equal(f.over(t, 114 * 60000), false);
  assert.ok(f.over(t, 9e9) && f.studied(t, 9e9) === 25);
  assert.equal(f.clock(f.left(f.rest(t, 5), 5)), "05:00");
});
test("every phrase in the interface has a French and an Arabic translation", async () => {
  const { read, used } = await import("../scripts/check-translations.mjs");
  const holes = (s) => (s.match(/\{\d\}/g) || []).sort().join();
  for (const id of ["fr", "ar"]) {
    const words = read(id);
    assert.deepEqual([...used()].filter((k) => !words[k]), [], id);
    for (const [k, v] of Object.entries(words)) assert.equal(holes(v), holes(k), id + ": " + k);
  }
});
