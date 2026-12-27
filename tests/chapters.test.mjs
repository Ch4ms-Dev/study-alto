import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chapterSheets, kept, partsOf, upgrade } from "../app/chapters.mjs";
import { seed } from "../app/engine.mjs";
import { deck } from "../app/guide.mjs";
import { merge } from "../app/store.mjs";
import { planProblem } from "../app/plan.mjs";

const json = (n) => JSON.parse(readFileSync(new URL("../app/" + n, import.meta.url)));
const course = json("syllabus.json"), before = json("syllabus10.json"), raw = json("sheets.json");
// A plan exactly as version 10 created it.
const old = () => {
  const p = seed(Object.fromEntries(Object.entries(before).map(([k, v]) => [k, Object.fromEntries(v.map((n, i) => [k + i, n]))])));
  return p;
};
const lesson = (p, id) => p.subjects.flatMap((s) => s.lessons).find((l) => l.id === id);

test("an untouched old plan becomes exactly a new one", () => {
  const p = upgrade(old(), course), fresh = seed(course);
  assert.deepEqual(p.subjects.map((s) => s.lessons.map(({ was, ...l }) => l)), fresh.subjects.map((s) => s.lessons));
  assert.deepEqual(p.subjects.map((s) => s.lessons.length), [12, 28, 13, 10, 9, 23, 11, 26, 0]);
  assert.equal(planProblem(p, true), "");
  assert.equal(upgrade(p, course), p); // nothing left to do
  assert.equal(upgrade(fresh, course), fresh);
  assert.equal(upgrade(null, course), null);
});

test("every old lesson has a place in the new programme", () => {
  for (const [k, names] of Object.entries(before))
    names.forEach((_, i) => assert.ok(Object.hasOwn(course[k], kept(k + i)), k + i));
  for (const id of Object.values(course).flatMap((x) => Object.keys(x)))
    if (partsOf(id).length) assert.equal(partsOf(id)[0][0], id);
});

test("progress, notes and links move with the lesson and nothing is lost", () => {
  const p = old();
  Object.assign(lesson(p, "math0"), { stage: 2, ex: true, note: "Conjugué !" });
  Object.assign(lesson(p, "math1"), { stage: 1, note: "TVI : trois mots" });
  Object.assign(lesson(p, "math3"), { stage: 2, ex: true });
  Object.assign(lesson(p, "math4"), { stage: 2, ex: true });
  p.logs = [{ id: "a", date: "2026-12-01", sub: "math", lesson: "math1", duration: 30 }, { id: "b", date: "2026-12-01", sub: "pc", lesson: "pc9", duration: 30 }];
  p.events = [{ id: "e", kind: "Study", sub: "pc", lesson: "pc17", date: "2026-12-27", start: "10:00", end: "11:00" }, { id: "x", kind: "Exam", sub: "math", date: "2027-01-10", start: "10:00", end: "12:00", lessons: ["math0", "math2", "math5"] }];
  p.mistakes = [{ id: "m", sub: "svt", lesson: "svt6", what: "?" }];
  p.classAt = { math: "math14" };
  p.decks = { math0: "2026-12-01", math1: "2026-12-02", pc9: "2026-12-02", math3: "2026-12-02", math4: "2026-12-02" };
  const cards = (id, sub) => deck(raw[id], sub, id);
  p.cards = [...cards("math0", "math"), ...cards("math1", "math").map((c) => ({ ...c, reps: 3, due: "2027-01-05" })), { id: "own", sub: "math", lesson: "math2", q: "q", a: "a" }];
  const copy = structuredClone(p), q = upgrade(p, course);
  assert.deepEqual(p, copy); // the saved plan itself is not modified
  const limits = lesson(q, "math0");
  assert.deepEqual([limits.name, limits.stage, limits.ex, limits.note], ["Limites et continuité", 1, false, "Conjugué !\n\nTVI : trois mots"]);
  assert.deepEqual(limits.was.map((l) => [l.id, l.stage]), [["math0", 2], ["math1", 1], ["math2", 0]]);
  assert.deepEqual([lesson(q, "math3").stage, lesson(q, "math3").ex], [2, true]);
  assert.deepEqual(q.logs.map((l) => l.lesson), ["math0", "pc9"]);
  assert.equal(q.events[0].lesson, "pc16");
  assert.deepEqual(q.events[1].lessons, ["math0", "math5"]);
  assert.equal(q.mistakes[0].lesson, "svt5");
  assert.equal(q.classAt.math, "math13");
  assert.deepEqual(q.decks, { pc9: "2026-12-02", math3: "2026-12-02" });
  // Each ready-made card is still recognised as the same card of the new chapter.
  const now = new Map(deck(chapterSheets(raw).math0, "math", "math0").map((c) => [c.id, c.q]));
  assert.equal(q.cards.length, p.cards.length);
  for (const c of q.cards.slice(0, 8)) assert.equal(now.get(c.id), c.q);
  assert.equal(q.cards[4].reps, 3);
  assert.equal(q.cards.at(-1).lesson, "math0");
  assert.equal(upgrade(q, course), q);
});

test("cards of every joined lesson keep pointing at the same question", () => {
  const all = chapterSheets(raw);
  for (const id of Object.keys(raw)) {
    const p = { subjects: [], cards: deck(raw[id], "x", id) };
    const q = upgrade(p, course), k = kept(id);
    const there = new Map(deck(all[k], "x", k).map((c) => [c.id, c.q]));
    for (const c of q.cards) assert.equal(there.get(c.id), c.q, id);
  }
});

test("names, orders, deletions and lessons of the student's own are respected", () => {
  const p = old(), math = p.subjects[0], pc = p.subjects[1];
  lesson(p, "math5").name = "Suites (M. Alami)";
  lesson(p, "math1").name = "Mon TVI";
  math.lessons = math.lessons.filter((l) => l.id !== "math13"); // deleted, but its second part stays
  math.lessons.push({ id: "mine", name: "Arithmétique", stage: 1, ex: false });
  [pc.lessons[0], pc.lessons[5]] = [pc.lessons[5], pc.lessons[0]];
  const q = upgrade(p, course);
  assert.equal(lesson(q, "math5").name, "Suites (M. Alami)");
  assert.equal(lesson(q, "math5").original, "Suites numériques");
  assert.equal(lesson(q, "math0").name, "Mon TVI");
  assert.equal(lesson(q, "math13").name, "Géométrie dans l’espace");
  assert.deepEqual(q.subjects[0].lessons.at(-1), math.lessons.at(-1));
  assert.equal(q.subjects[1].lessons[0].id, "pc5");
  // The oldest plans have no "original": only our own old names change.
  const r = old();
  for (const l of r.subjects[0].lessons) delete l.original;
  lesson(r, "math6").name = "Primitives (rappel)";
  const u = upgrade(r, course);
  assert.deepEqual([lesson(u, "math5").name, lesson(u, "math6").name], ["Suites numériques", "Primitives (rappel)"]);
});

test("a device still on the old version does not bring duplicates back", () => {
  const base = upgrade(old(), course), theirs = old();
  Object.assign(lesson(theirs, "math1"), { stage: 1 });
  const found = [], q = merge(base, { ...base, name: "Sara" }, upgrade(theirs, course), found);
  assert.equal(q.name, "Sara");
  assert.equal(q.subjects[0].lessons.length, 12);
  assert.equal(lesson(q, "math0").stage, 1);
  assert.deepEqual(found, []);
});
