import test from "node:test";
import assert from "node:assert/strict";
import {add, dow, list, conflict, mark, calculate, total, seed} from "../app/engine.mjs";

test("Monday indexing and calendar arithmetic across leap and year boundaries", () => {
  assert.equal(add("2024-02-28", 1), "2024-02-29");
  assert.equal(add("2024-12-31", 1), "2025-01-01");
  assert.equal(dow("2024-01-01"), 0);
  assert.equal(dow("2023-12-31"), 6);
});

test("skipping one weekly occurrence frees only that date", () => {
  const rule = {id:1, day:0, start:"09:00", end:"10:00", except:["2024-01-01"]};
  const plan = {events:[rule]};
  const exam = {id:2, date:"2024-01-01", start:"09:30", end:"10:30"};
  assert.deepEqual(list(plan, exam.date), []);
  assert.equal(conflict(plan, exam), undefined);
  assert.equal(conflict(plan, {...exam, date:"2024-01-08"}), rule);
  assert.equal(conflict(plan, {...exam, date:"2024-01-08", start:"10:00"}), undefined);
});

test("school can contain an exam but not a study block", () => {
  const school = {id:1, kind:"School", day:0, start:"08:00", end:"12:00"};
  const event = {id:2, date:"2024-01-08", start:"09:00", end:"11:00"};
  const p = {events:[school]};
  assert.equal(conflict(p, {...event, kind:"Exam"}), undefined);
  assert.equal(conflict(p, {...event, kind:"Study"}), school);
});

test("marks distinguish zero, blank, invalid and decimal comma", () => {
  assert.equal(mark("12,5"), 12.5);
  assert.equal(mark("0"), 0);
  for (const x of [" ", "twenty", -1, 21]) assert.equal(mark(x), null);
});

test("weighted national mark waits for all five subjects", () => {
  const g = {math:20, pc:10, svt:10, english:10, regional:12, school:16, target:15};
  assert.equal(calculate(g).national, null);
  const result = calculate({...g, philosophy:10});
  assert.equal(result.national, 300/23);
  assert.equal(result.overall, 7+150/23);
  assert.equal(result.needed, 16);
});

test("new lessons start empty and exercises complete the final 30 percent", () => {
  const lessons = seed({math:["A","B"]}).subjects[0].lessons;
  assert.equal(total(lessons), 0);
  lessons[0].stage = 2;
  assert.equal(total(lessons), 35);
  lessons[0].ex = true;
  assert.equal(total(lessons), 50);
});
