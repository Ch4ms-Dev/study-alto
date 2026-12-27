import test from "node:test";
import assert from "node:assert/strict";
import * as l from "../app/lab.mjs";
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e * (1 + Math.abs(b)), a + " is not " + b);

test("typed functions follow school notation", () => {
  const cases = [
    ["2x+1", 3, 7], ["-x^2", 3, -9], ["(-x)^2", 3, 9], ["2^-x", 2, 0.25], ["2^3^2", 0, 512], ["x²-3x+2", 5, 12],
    ["0,5x", 4, 2], ["ln(x)", Math.E, 1], ["ln x", Math.E, 1], ["log(x)", 100, 2], ["xe^x", 1, Math.E], ["e^(2x)", 1, Math.E ** 2],
    ["exp(-x)", 0, 1], ["√(x+1)", 3, 2], ["|x-3|", 1, 2], ["2|x|", -4, 8], ["cos²(x)+sin^2(x)", 1.3, 1], ["1/(x-1)", 3, 0.5],
    ["x(x+1)", 2, 6], ["3xln(x)", Math.E, 3 * Math.E], ["2π", 0, 2 * Math.PI], ["1 − x", 4, -3], ["6/2x", 1, 3], ["(x+1)(x-1)", 3, 8], ["|(|x|-1)|", 0, 1],
  ];
  for (const [text, x, y] of cases) near(l.compile(text)?.(x) ?? NaN, y);
  for (const bad of ["", " ", "2+", "(x", "x)", "y", "x x2", "alert(1)", "constructor", "x..2", "sin", "|x", "^2", "x".repeat(81), "tostring", "x;1"])
    assert.equal(l.compile(bad), null, bad);
});
test("zeros, slope and area match known results and refuse impossible ones", () => {
  const f = (t) => l.compile(t);
  const z = (t, r) => l.zeros(f(t), r).map((x) => +x.toFixed(6));
  assert.deepEqual(z("x^2-3x+2", [-5, 5]), [1, 2]);
  assert.deepEqual(z("1/x", [-5, 5.1]), []);
  assert.deepEqual(z("tan(x)", [-2, 2.1]), [0]);
  assert.deepEqual(z("ln(x)", [-5, 5]), [1]);
  assert.deepEqual(z("x^3-3x", [-3, 3.1]), [-1.732051, 0, 1.732051]);
  assert.equal(l.zeros(f("sin(20x)"), [-10, 10]), null);
  near(l.slope(f("x^3"), 2), 12, 1e-4);
  near(l.slope(f("ln(x)"), 4), 0.25, 1e-4);
  for (const [t, x] of [["|x|", 0], ["√x", 0], ["ln(x)", -1], ["1/x", 0]]) assert.equal(l.slope(f(t), x), null, t);
  near(l.area(f("x^2"), 0, 3), 9);
  near(l.area(f("1/x"), 1, Math.E), 1);
  near(l.area(f("x"), 2, 0), -2);
  for (const [t, a, b] of [["1/x", -1, 1], ["1/x^2", -1, 1.1], ["1/(x-0.337)", 0, 1], ["ln(x)", -1, 1]]) assert.equal(l.area(f(t), a, b), null, t);
});
test("sequences: limit, divergence, no clear limit, leaving the domain", () => {
  const s = (t, u, n) => l.iterate(l.compile(t), u, n);
  near(s("√(x+2)", 0).limit, 2);
  near(s("0.5x+1", 0).limit, 2);
  assert.equal(s("2x", 1).end, "infinite");
  assert.equal(s("-x", 1).end, "unclear");
  assert.equal(s("ln(x)", 2).end, "undefined");
  assert.deepEqual(s("x+1", 0, 3).terms, [0, 1, 2, 3]);
});
test("circuits agree with the course", () => {
  const c = l.rc({ E: 10, R: 1, C: 100, charge: true });
  near(c.tau, 100); near(c.u(100), 6.3212, 1e-4); near(c.i(0), 10); near(c.start, 10);
  const d = l.rc({ E: 10, R: 2, C: 50, charge: false });
  near(d.u(0), 10); near(d.i(0), -5); near(d.u(d.tau), 3.6788, 1e-4);
  const b = l.rl({ E: 12, R: 100, r: 20, L: 600 });
  near(b.tau, 5); near(b.max, 100); near(b.i(5), 63.212, 1e-4);
  const free = l.rlc({ E: 6, R: 0, L: 100, C: 10 });
  assert.equal(free.regime, "periodic"); near(free.T0, 6.28319, 1e-5); near(free.u(free.T0), 6); near(free.critical, 200);
  for (const R of [40, 200, 900]) { // each solution must satisfy u" + (R/L)u' + u/(LC) = 0
    const x = l.rlc({ E: 6, R, L: 100, C: 10 }), h = 1e-3, t = 1.7;
    const u1 = (x.u(t + h) - x.u(t - h)) / (2 * h), u2 = (x.u(t + h) - 2 * x.u(t) + x.u(t - h)) / (h * h);
    assert.ok(Math.abs(u2 + (R / 100) * u1 + x.u(t)) < 1e-4, "R=" + R); // in ms: 1/(LC) = 1
    near(x.u(0), 6); assert.ok(Math.abs(x.u(h) - x.u(0)) < 1e-4);
  }
  assert.deepEqual([40, 200, 900].map((R) => l.rlc({ E: 6, R, L: 100, C: 10 }).regime), ["pseudo", "critical", "aperiodic"]);
});
test("projectile and radioactive decay agree with the formulas", () => {
  const p = l.projectile({ v: 20, angle: 45, h: 0, g: 10 });
  near(p.range, 40); near(p.top, 10); near(p.topX, 20); near(p.y(20), 10);
  const q = l.projectile({ v: 15, angle: 0, h: 20, g: 10 });
  near(q.time, 2); near(q.range, 30); assert.ok(Math.abs(q.y(30)) < 1e-9);
  const c = l.decay({ half: 5730 });
  near(c.left(5730), 0.5); near(c.age(0.25), 11460); near(c.lambda * c.tau, 1);
});
test("titration: strong and weak acids", () => {
  const strong = l.titration({ Ca: 0.1, Va: 20, Cb: 0.1, pKa: null });
  near(strong.Ve, 20); near(strong.pH(0), 1, 1e-3); near(strong.pHe, 7, 1e-6);
  assert.deepEqual(strong.indicators, ["Bleu de bromothymol"]);
  const weak = l.titration({ Ca: 0.1, Va: 20, Cb: 0.1, pKa: 4.8 });
  near(weak.pH(0), 2.9, 0.01); near(weak.pH(10), 4.8, 1e-3); near(weak.pHe, 8.75, 0.005);
  assert.deepEqual(weak.indicators, ["Phénolphtaléine"]);
  for (let v = 1; v <= 40; v++) assert.ok(weak.pH(v) > weak.pH(v - 1));
});
test("crosses give the classic proportions", () => {
  const pct = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +(v * 100).toFixed(4)]));
  assert.deepEqual(pct(l.cross(["A", "a"], ["A", "a"], 0)), { A: 75, a: 25 });
  assert.deepEqual(pct(l.cross(["AB", "ab"], ["AB", "ab"], 0.5)), { AB: 56.25, Ab: 18.75, aB: 18.75, ab: 6.25 });
  assert.deepEqual(pct(l.cross(["AB", "ab"], ["ab", "ab"], 0.17)), { AB: 41.5, ab: 41.5, Ab: 8.5, aB: 8.5 });
  assert.deepEqual(pct(l.cross(["AB", "ab"], ["ab", "ab"], 0)), { AB: 50, ab: 50 });
});
test("plot helpers: round ticks, broken curves, usable window", () => {
  assert.deepEqual(l.ticks(-5, 5), [-4, -2, 0, 2, 4]);
  assert.deepEqual(l.ticks(0, 0.5), [0, 0.1, 0.2, 0.3, 0.4, 0.5]);
  const p = l.sample((x) => 1 / x, [-5, 5.05]), y = l.frame([p]);
  assert.ok(y[1] < 30 && y[0] > -30);
  assert.equal(l.pieces(p, y).length, 2);
  assert.equal(l.pieces(l.sample(Math.log, [-5, 5]), [-3, 3]).length, 1);
  assert.deepEqual(l.frame([[[0, NaN]]]), [-1, 1]);
});
test("every lab tool belongs to real lessons", async () => {
  const { readFileSync } = await import("node:fs");
  const { seed } = await import("../app/engine.mjs");
  const p = seed(JSON.parse(readFileSync(new URL("../app/syllabus.json", import.meta.url))));
  const ids = p.subjects.flatMap((s) => s.lessons.map((x) => x.id));
  for (const [tool, list] of Object.entries(l.labLessons)) for (const id of list) {
    assert.ok(ids.includes(id), id);
    assert.equal(l.labFor(id), tool);
  }
  assert.equal(l.labFor("pc0"), undefined);
});
test("the mountain follows finished lessons only", async () => {
  const { readFileSync } = await import("node:fs");
  const { seed } = await import("../app/engine.mjs");
  const { climb } = await import("../app/stats.mjs");
  const p = seed(JSON.parse(readFileSync(new URL("../app/syllabus.json", import.meta.url))));
  assert.deepEqual([climb(p).stage, climb(p).done, climb(p).total, climb(p).toNext], [0, 0, 53, 6]);
  const main = p.subjects.filter((s) => ["math", "pc", "svt"].includes(s.id)).flatMap((s) => s.lessons);
  main.forEach((x) => (x.stage = 2)); // read, exercises not done
  assert.equal(climb(p).done, 0);
  main.slice(0, 16).forEach((x) => (x.ex = true));
  assert.deepEqual([climb(p).stage, climb(p).toNext], [2, 11]);
  main.forEach((x) => (x.ex = true));
  assert.deepEqual([climb(p).stage, climb(p).toNext], [5, 0]);
});
test("a changed day moves only what is left, never past the test, without overlaps", async () => {
  const { readFileSync } = await import("node:fs");
  const { add, conflict, minutes, seed } = await import("../app/engine.mjs");
  const { postpone } = await import("../app/guide.mjs");
  const today = "2027-01-11", now = new Date(today + "T16:00:00");
  const p = seed(JSON.parse(readFileSync(new URL("../app/syllabus.json", import.meta.url))));
  const study = (id, sub, start, end, more) => ({ id, kind: "Study", sub, date: today, start, end, ...more });
  p.events = [study("past", "svt", "14:00", "14:30"), study("done", "english", "18:00", "18:20", { done: true }), study("a", "math", "17:00", "17:45"), study("b", "pc", "18:30", "19:00", { prep: "x" }),
    { id: "x", kind: "Exam", sub: "pc", date: add(today, 1), start: "08:00", end: "10:00" }];
  const r = postpone(p, today, now);
  assert.deepEqual([r.moved.map((e) => e.id), r.left.map((e) => e.id)], [["a"], ["b"]]);
  assert.equal(r.events.length, p.events.length);
  assert.ok(r.moved[0].date > today && minutes(r.moved[0].end) - minutes(r.moved[0].start) <= 45);
  assert.ok(!conflict({ ...p, events: r.events }, r.moved[0]));
  for (const id of ["past", "done", "x", "b"]) assert.deepEqual(r.events.find((e) => e.id === id), p.events.find((e) => e.id === id));
});

test("altitude is the finished share of Toubkal", async () => {
  const { altitude, climb, TOUBKAL } = await import("../app/stats.mjs");
  const lessons = (n, done) => Array.from({ length: n }, (_, i) => ({ id: "math" + i, name: "L" + i, stage: i < done ? 2 : 0, ex: i < done }));
  const plan = (done) => ({ subjects: [{ id: "math", lessons: lessons(4, done) }] });
  assert.equal(altitude(plan(0)), 0);
  assert.equal(altitude(plan(4)), TOUBKAL);
  assert.equal(altitude(plan(2)), Math.round((TOUBKAL * climb(plan(2)).share) / 100));
});
