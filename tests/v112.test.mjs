import test from "node:test";
import assert from "node:assert/strict";
import exams from "../app/exams.json" with { type: "json" };
import series from "../app/series.json" with { type: "json" };
import syllabus from "../app/syllabus.json" with { type: "json" };
import { exact, powers, read, switched, toTex } from "../app/lab.mjs";
import { smallTalk } from "../app/talk.mjs";
import { seed } from "../app/engine.mjs";
import { exercisesFor, suggested } from "../app/exercises.mjs";
import { ask, instructions, question } from "../app/api/store/coach.js";

const calc = (t, o) => read(t, { calc: true, ...o })?.f(0);
const near = (a, b) => assert.ok(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), `${a} is not ${b}`);

test("the calculator reads what a student types", () => {
  near(calc("6.63E-34*3E8/500E-9"), (6.63e-34 * 3e8) / 500e-9);
  near(calc("0,5+1,25"), 1.75);
  near(calc("2sin(30)", { degrees: true }), 1);
  assert.equal(calc("sin(π)"), 0);
  near(calc("asin(1)", { degrees: true }), 90);
  assert.equal(calc("5!"), 120);
  assert.equal(calc("5C2"), 10);
  assert.equal(calc("5A2"), 20);
  assert.equal(calc("20%"), 0.2);
  assert.equal(calc("Ans+1", { ans: 4 }), 5);
  assert.equal(calc("-2^2"), -4);
  assert.ok(Number.isNaN(calc("2.5!")));
  for (const bad of ["", "2+", "(3", "x+1", "alert(1)", "1".repeat(81)]) assert.equal(read(bad, { calc: true }), null, bad);
});
test("typed formulas get their textbook writing", () => {
  assert.equal(toTex("(x+1)/x"), "\\frac{x+1}{x}");
  assert.equal(toTex("√(x^2)"), "\\sqrt{{x}^{2}}");
  assert.equal(toTex("1,5E-3", { calc: true, comma: true }), "1{,}5\\times10^{-3}");
  assert.equal(toTex("2+"), null);
});
test("exact writings are only given when they are right", () => {
  assert.equal(exact(0.5), "\\frac{1}{2}");
  assert.equal(exact(-Math.PI / 3), "-\\frac{\\pi}{3}");
  assert.equal(exact(Math.SQRT1_2), "\\frac{\\sqrt{2}}{2}");
  assert.equal(exact(Math.sqrt(12)), "2\\sqrt{3}");
  for (const v of [3, Math.E, NaN, Infinity, 1.23456789012]) assert.equal(exact(v), null, String(v));
});
test("powers of ten, plain and by three", () => {
  assert.deepEqual(powers(0.000123456, 4), [1.235, -4]);
  assert.deepEqual(powers(0.000123456, 4, true), [123.5, -6]);
  assert.deepEqual(powers(0), [0, 0]);
});
test("a double switch never makes the capacitor's voltage jump", () => {
  const s = switched({ start: 0, on: true, yes: { end: 10, tau: 2 }, no: { end: 0, tau: 1 }, flips: [4, 5] });
  near(s.at(4), 10 * (1 - Math.exp(-2)));
  near(s.at(4 - 1e-12), s.at(4));
  near(s.at(5), s.at(4) * Math.exp(-1));
  assert.ok(s.at(6) > s.at(5));
  assert.ok(s.rate(4.5) < 0 && s.rate(5.5) > 0);
});
test("small talk is not taken for an exercise, and a question is not taken for small talk", () => {
  for (const [t, kind] of [["Hey", "hello"], ["heyyy !", "hello"], ["salut ça va", "hello"], ["السلام عليكم", "hello"], ["merci beaucoup", "thanks"], ["ok", "ok"], ["bye", "bye"], ["qui es-tu ?", "who"], ["???", "empty"], ["aaaa", "empty"]])
    assert.equal(smallTalk(t), kind, t);
  for (const t of ["Calcule la limite de ln(x)/x", "salut, comment calculer τ ?", "u(n+1)=2u(n)+1", "test de l'ion chlorure"]) assert.equal(smallTalk(t), "", t);
});
test("exercises: corrected sets first, then papers of the lesson with a correction", () => {
  const p = seed(syllabus), s = p.subjects.find((x) => x.id === "math"), l = s.lessons.find((x) => series[x.id]?.length);
  const list = exercisesFor(p, s, l, series, exams), sets = list.filter((x) => x.kind !== "paper"), papers = list.filter((x) => x.kind === "paper");
  assert.equal(sets.length, series[l.id].length);
  assert.deepEqual(sets.map((x) => x.corrected), sets.map((x) => x.corrected).sort((a, b) => b - a));
  assert.ok(papers.length && papers.every((x) => x.paper.subject === "math" && x.paper.lessons.includes(l.name)));
  p.logs.push({ id: "a", sub: "math", lesson: l.id, set: sets[0].url, date: "2026-12-01", duration: 30 });
  assert.equal(exercisesFor(p, s, l, series, exams).find((x) => x.url === sets[0].url).done.id, "a");
  const now = suggested(p, "2026-12-25", series, exams);
  assert.ok(now.length <= 3 && now.every((x) => x.next && x.reason));
});
test("a coach question is checked before it reaches the model", async () => {
  const ok = { messages: [{ role: "user", content: "Pourquoi τ = RC ?" }], lesson: "Dipôle RC", notes: "", lang: "French", mode: "ask" };
  assert.deepEqual(question(ok), ok);
  for (const bad of [null, {}, { ...ok, messages: [] }, { ...ok, messages: [{ role: "system", content: "x" }] }, { ...ok, messages: [{ role: "user", content: "x".repeat(2501) }] }, { ...ok, lang: "Klingon" }, { ...ok, mode: "x" }, { ...ok, notes: 3 }])
    assert.equal(question(bad), null);
  assert.match(instructions({ ...ok, mode: "exercise" }), /Do not give the full solution at once/);
  let sent;
  assert.equal(await ask({ run: async (m, o) => { sent = o; return { response: "  Parce que… " }; } }, ok), "Parce que…");
  assert.equal(sent.messages[0].role, "system");
  assert.equal(await ask({ run: async () => ({}) }, ok), "");
});
