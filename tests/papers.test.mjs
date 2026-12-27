import test from "node:test";
import assert from "node:assert/strict";
import { exerciseDone, exerciseUndone } from "../app/stats.mjs";
import { merge } from "../app/store.mjs";
const paper = { url: "https://example.org/a.pdf", subject: "pc" };
const base = { papers: { [paper.url]: { star: true, tries: [{ id: "t" }] } }, logs: [{ id: "t" }] };
const add = (p, id, n) => ({ ...p, ...exerciseDone(p, paper, { id, n, date: "2026-12-25", minutes: 25, lesson: "pc9" }, "note") });

test("a finished exercise is a study log, and removing it takes both away", () => {
  const p = add(base, "x", 2);
  assert.deepEqual(p.papers[paper.url].tries, [{ id: "t" }]);
  assert.equal(p.papers[paper.url].star, true);
  assert.deepEqual([p.logs[1].duration, p.logs[1].lesson, p.logs[1].sub], [25, "pc9", "pc"]);
  const q = { ...p, ...exerciseUndone(p, paper, "x") };
  assert.deepEqual(q.papers[paper.url], { ...base.papers[paper.url], exercises: [] });
  assert.deepEqual(q.logs, base.logs);
});
test("exercises finished on two devices are both kept", () => {
  const clashes = [], both = merge(base, add(base, "x", 1), add(base, "y", 2), clashes);
  assert.deepEqual(both.papers[paper.url].exercises.map((x) => x.n).sort(), [1, 2]);
  assert.equal(both.logs.length, 3);
  assert.deepEqual(clashes, []);
});
