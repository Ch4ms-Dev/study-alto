import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { kept } from "../app/chapters.mjs";
import { calendar, targets, standing, checklist, markCovered } from "../app/pacing.mjs";
import { seed, suggest, date } from "../app/engine.mjs";

const course = JSON.parse(readFileSync(new URL("../app/syllabus.json", import.meta.url)));
const day = "2026-12-24";

test("every core lesson has a checklist, a calendar slot and no duplicates", () => {
  for (const id of ["math", "pc", "svt"]) {
    // Every lesson has goals, and no goal is left without a lesson.
    const lessons = Object.keys(course[id]);
    assert.deepEqual([...new Set(targets[id].map((_, i) => kept(id + i)))].sort(), lessons.slice().sort());
    assert.ok(lessons.every((x) => checklist({ id: x }).length >= 3));
    assert.ok(targets[id].every((x) => x.length === 3));
  }
  for (const id of ["math", "pc"])
    assert.deepEqual(
      [...new Set(calendar[id].map((x) => kept(id + x[0])))].sort(),
      Object.keys(course[id]).sort(),
    );
  for (const n of ["curve", "area", "sequence", "complex", "sphere", "chance", "wave", "prism", "flask", "nucleus", "circuit", "radio", "throw", "orbit", "battery", "pendulum", "cell", "muscle", "dna", "chromosome", "earth", "mountain", "rest", "limit", "roots", "inverse", "tangent", "log", "exp", "family", "tree", "kinetics", "titration", "fall", "spring"])
    assert.ok(existsSync(new URL(`../public/art/${n}.svg`, import.meta.url)));
});

test("mid-year standing follows the calendar, the student's choice and finished work", () => {
  const p = seed(course);
  const [math, pc, svt] = p.subjects;
  let x = standing(p, pc, day);
  assert.equal(x.current.id, "pc9");
  assert.equal(x.done, 0);
  assert.equal(x.gaps[0].id, "pc0");
  assert.equal(standing(p, math, day).current.id, "math7");
  assert.equal(standing(p, svt, day).current, null);
  Object.assign(pc.lessons[0], { stage: 2, ex: true });
  assert.equal(standing(p, pc, day).gaps[0].id, "pc1");
  p.classAt = { pc: "pc2", svt: "svt3" };
  assert.equal(standing(p, pc, day).current.id, "pc2");
  assert.equal(standing(p, svt, day).due, 4);
  assert.equal(standing(p, p.subjects[3], day), null);
  assert.equal(checklist(pc.lessons.find((l) => l.id === "pc9")).length, 3);
});

test("a new account gets a named lesson, then moves to the gap after studying it", () => {
  const p = seed(course);
  const now = date(day);
  const first = suggest(p, day, now, { sub: "pc" })[0];
  assert.equal(first.lesson, "pc9");
  assert.match(first.title, /^Start Dipôle RC/);
  p.logs.push({ sub: "pc", lesson: "pc9", date: "2026-12-23", duration: 30 });
  p.subjects[1].lessons.find((l) => l.id === "pc9").stage = 2;
  p.subjects[1].lessons.find((l) => l.id === "pc9").ex = true;
  assert.equal(suggest(p, day, now, { sub: "pc" })[0].lesson, "pc0");
});

test("marking covered lessons closes the gaps and touches nothing else", () => {
  const p = seed(course);
  const x = standing(p, p.subjects[1], day);
  p.subjects = markCovered(p.subjects, "pc", x.gaps);
  const after = standing(p, p.subjects[1], day);
  assert.equal(after.gaps.length, 0);
  assert.equal(after.done, x.gaps.length);
  assert.equal(p.subjects[1].lessons.find((l) => l.id === "pc9").stage, 0);
  assert.ok(p.subjects[0].lessons.every((l) => l.stage === 0));
});

test("custom lessons are available manually without changing automatic pacing", () => {
  const p = seed(course);
  const math = p.subjects[0];
  const custom = { id: "extra", name: "Extra", stage: 0, ex: false };
  math.lessons.push(custom);
  const auto = standing(p, math, day);
  assert.equal(auto.current.id, "math7");
  assert.ok(auto.order.includes(custom));
  assert.ok(!auto.gaps.includes(custom));
  p.classAt = {math: custom.id};
  assert.equal(standing(p, math, day).current, custom);
  assert.deepEqual(standing(p, math, day).gaps, []);
  math.lessons.pop();
  assert.equal(standing(p, math, day).chosen, false);
  assert.equal(standing(p, math, day).current.id, "math7");
});

test("outside the schedule, manual picks still work and dates are never inferred", () => {
  const p = seed(course);
  const pc = p.subjects[1];
  for (const d of ["2026-09-01", "2027-09-01"]) {
    const x = standing(p, pc, d);
    assert.equal(x.calendarActive, false);
    assert.equal(x.current, null);
    assert.equal(standing({...p, classAt: {pc:"pc1"}}, pc, d).current.id, "pc1");
  }
  assert.equal(standing(p, pc, "2026-09-07").calendarActive, true);
});
