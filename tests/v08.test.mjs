import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { add, minutes, seed, conflict } from "../app/engine.mjs";
import * as g from "../app/guide.mjs";
import * as f from "../app/focus.mjs";
import { ics } from "../app/stats.mjs";
import { chapterSheets } from "../app/chapters.mjs";
const json = (n) => JSON.parse(readFileSync(new URL("../app/" + n, import.meta.url)));
const papers = json("exams.json"), sheets = chapterSheets(json("sheets.json")), today = "2027-01-11";
const early = new Date(today + "T07:00:00");
const plan = () => seed(json("syllabus.json"));

test("catch-up fits free time, ranks by value and never moves an event", () => {
  const p = plan();
  p.events.push({ id: "c", kind: "Commitment", date: today, start: "17:00", end: "19:00" });
  const list = g.backlog(p, today, papers);
  assert.ok(list.length > 5);
  assert.ok(list.every((x, i) => !i || list[i - 1].value >= x.value));
  const { sessions } = g.catchUp(p, today, papers, "sprint", early);
  assert.ok(sessions.length > 3);
  const all = { ...p, events: [...p.events] };
  for (const e of sessions) {
    assert.ok(minutes(e.end) - minutes(e.start) >= 15);
    assert.ok(e.date >= today && e.date <= add(today, 13));
    assert.ok(!conflict(all, { ...e, id: "new" }), e.date + e.start);
    all.events.push({ ...e, id: e.date + e.start });
  }
  for (let i = 0; i < 14; i++) assert.ok(sessions.filter((e) => e.date === add(today, i)).length <= 2);
  p.subjects.forEach((s) => s.lessons.forEach((l) => { l.stage = 2; l.ex = true; }));
  assert.deepEqual(g.catchUp(p, today, papers, "steady", early), { sessions: [], waiting: 0 });
});
test("restart removes only missed study sessions and spreads overdue cards", () => {
  const p = plan();
  p.logs = [{ id: "l", date: add(today, -9), sub: "pc", duration: 30 }];
  p.events = [
    { id: "old", kind: "Study", sub: "pc", date: add(today, -3), start: "18:00", end: "18:30" },
    { id: "exam", kind: "Exam", sub: "pc", date: add(today, 3), start: "08:00", end: "10:00" },
  ];
  p.cards = Array.from({ length: 35 }, (_, i) => ({ id: "c" + i, sub: "pc", q: "q", a: "a", due: add(today, -5) }));
  assert.equal(g.away(p, today), 9);
  const r = g.restart(p, today);
  assert.deepEqual(r.events.map((e) => e.id), ["exam"]);
  assert.equal(r.cards.length, 35);
  assert.equal(r.cards.filter((c) => c.due === today).length, 10);
  assert.equal(g.away(plan(), today), 0);
});
test("today's steps follow real activity", () => {
  const p = plan();
  assert.deepEqual(g.path(p, today).map((x) => x.id), ["study", "close"]);
  p.cards = [{ id: "a", sub: "pc", q: "q", a: "a" }];
  assert.equal(g.path(p, today)[0].done, false);
  p.logs = [{ id: "l", date: today, sub: "pc", duration: 20, confidence: "good" }];
  assert.deepEqual(g.path(p, today).map((x) => x.done), [false, true, true]);
});
test("a pomodoro cycle runs alone, counts only focus and stops", () => {
  const m = 60000;
  let t = f.start({ focus: 25, rest: 5, rounds: 4 }, 0);
  assert.equal(f.advance(t, 26 * m).phase, "rest");
  assert.equal(f.advance(t, 31 * m).round, 2);
  t = f.advance(t, 500 * m);
  assert.equal(t.round, 4);
  assert.equal(t.phase, "focus");
  assert.equal(f.studied(t, 500 * m), 100);
  const one = f.start({ focus: 25, rest: 5 }, 0);
  assert.equal(f.advance(one, 90 * m), one);
  const paused = f.pause(f.start({ focus: 25, rest: 5, rounds: 2 }, 0), 10 * m);
  assert.equal(f.advance(paused, 900 * m), paused);
  const long = f.advance(f.start({ focus: 25, rest: 5, rounds: 5 }, 0), (4 * 25 + 3 * 5 + 1) * m);
  assert.equal(f.length(long), 15 * m);
});
test("lesson decks are added once, two a day, and can be switched off", () => {
  const p = plan();
  p.logs = ["pc0", "pc1", "pc2"].map((lesson, i) => ({ id: "l" + i, date: add(today, -i), sub: "pc", lesson, duration: 20 }));
  assert.deepEqual(g.newDecks(p, today, sheets), ["pc0", "pc1"]);
  p.decks = { pc0: today, pc1: today };
  assert.deepEqual(g.newDecks(p, today, sheets), []);
  assert.deepEqual(g.newDecks(p, add(today, 1), sheets), ["pc2"]);
  assert.deepEqual(g.newDecks({ ...p, manualCards: true }, add(today, 1), sheets), []);
});
test("reminders respect the switch and quiet hours", () => {
  const p = plan();
  p.events = [
    { id: "s", kind: "Study", sub: "pc", date: today, start: "18:00", end: "18:30" },
    { id: "e", kind: "Exam", sub: "pc", date: add(today, 3), start: "08:00", end: "10:00" },
  ];
  assert.deepEqual(g.reminders(p, today, "17:55"), []);
  p.reminders = { on: true, from: "22:00", to: "07:00" };
  assert.deepEqual(g.reminders(p, today, "17:55").map((r) => r.type), ["study", "exam"]);
  assert.deepEqual(g.reminders(p, today, "23:00"), []);
  assert.deepEqual(g.reminders(p, today, "06:00"), []);
});
test("every maths, physics and SVT lesson has a complete sheet with valid formulas", async () => {
  const katex = (await import("../public/math/katex.mjs")).default;
  for (const s of plan().subjects.filter((s) => ["math", "pc", "svt"].includes(s.id)))
    for (const l of s.lessons) {
      const x = sheets[l.id];
      assert.ok(x?.points.length >= 2 && x.trick && x.trap && x.cards.length >= 2, l.id);
      for (const text of [...x.points, x.trick, x.trap, ...x.cards.flat()]) {
        const parts = text.split("$");
        assert.equal(parts.length % 2, 1, text);
        parts.forEach((m, i) => i % 2 && katex.renderToString(m, { throwOnError: true, strict: "ignore" }));
      }
    }
});
test("calendar export rings before study and the day before an exam", () => {
  const p = plan();
  p.events = [{ id: "e", kind: "Exam", sub: "pc", date: add(today, 3), start: "08:00", end: "10:00" }];
  assert.match(ics(p, today), /BEGIN:VALARM\r\nACTION:DISPLAY[\s\S]*TRIGGER:-P1D\r\nEND:VALARM\r\nEND:VEVENT/);
});
test("the front page word list is up to date", async () => {
  const { frontWords } = await import("../scripts/front-words.mjs");
  assert.deepEqual(json("lang/front.json"), frontWords());
});
test("every phrase has a French and an Arabic translation", async () => {
  const { readdirSync } = await import("node:fs");
  const dir = new URL("../app/", import.meta.url), fr = json("lang/fr.json"), ar = json("lang/ar.json");
  for (const f of readdirSync(dir).filter((f) => /\.(jsx|mjs)$/.test(f)))
    for (const [, raw] of readFileSync(new URL(f, dir), "utf8").matchAll(/\btr\(\s*"((?:[^"\\]|\\.)*)"/g)) {
      const k = JSON.parse('"' + raw + '"').trim();
      const holes = (s) => [...new Set(s.match(/\{\d\}/g))].sort().join();
      for (const d of [fr, ar]) {
        assert.ok(Object.hasOwn(d, k), f + ": " + k);
        assert.equal(holes(d[k]), holes(k), k);
      }
    }
});
test("the study room migration keeps existing members", async () => {
  const { DatabaseSync } = await import("node:sqlite");
  const { readdirSync } = await import("node:fs");
  const dir = new URL("../drizzle/", import.meta.url);
  const files = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
  const run = (db, f) => db.exec(readFileSync(new URL(f, dir), "utf8"));
  const db = new DatabaseSync(":memory:"), last = files.pop();
  assert.equal(last, "0005_study_room.sql");
  files.forEach((f) => run(db, f));
  db.exec("INSERT INTO members(account,room,alias,host,share_time) VALUES('a','r','Red',1,1)");
  run(db, last);
  assert.deepEqual({ ...db.prepare("SELECT * FROM members").get() }, { account: "a", room: "r", alias: "Red", host: 1, share_time: 1, focus_until: 0 });
});
test("Anki and Quizlet text exports import cleanly", async () => {
  const { parseCards } = await import("../app/cards.mjs");
  const { cards, bad } = parseCards("#separator:tab\n#html:true\nDipôle RC<br>constante ?\tτ = RC\n1 &lt; 2 ?\tOui\n#1 question\tréponse", "pc");
  assert.deepEqual(cards.map((c) => [c.q, c.a]), [["Dipôle RC constante ?", "τ = RC"], ["1 < 2 ?", "Oui"], ["#1 question", "réponse"]]);
  assert.deepEqual(bad, []);
});
test("each lesson has a drawing that exists", async () => {
  const { artFor } = await import("../app/art.mjs");
  const { existsSync } = await import("node:fs");
  for (const s of plan().subjects) for (const l of [{ id: "" }, { id: "own-lesson" }, ...s.lessons])
    assert.ok(existsSync(new URL("../public/art/" + artFor(s.id, l.id) + ".svg", import.meta.url)), l.id);
  assert.equal(artFor("svt", "svt2"), "dna");
});
test("every lesson line can be read aloud without LaTeX signs", async () => {
  const { spoken } = await import("../app/speak.mjs");
  for (const x of Object.values(sheets))
    for (const t of [...x.points, ...x.method, x.trick, x.trap, ...x.cards.flat()]) assert.doesNotMatch(spoken(t), /[\\${}^_=<>|]/, t);
  assert.equal(spoken("$T_0=2\\pi\\sqrt{\\frac mk}$"), "T 0 égale 2 pi racine de m sur k");
  assert.equal(spoken("$\\tau=\\frac1\\lambda$"), "tau égale 1 sur lambda");
  assert.match(spoken("$\\int_a^b u'v=[uv]_a^b$"), /intégrale de a à b de u prime v égale uv pris entre a et b/);
});
test("quiz has one right answer among four and the lesson comes first", async () => {
  const { quiz, pool } = await import("../app/learn.mjs");
  for (const s of plan().subjects.filter((s) => ["math", "pc", "svt"].includes(s.id)))
    for (const l of s.lessons) {
      const list = quiz(sheets, s, l.id);
      assert.equal(list.length, 6);
      assert.equal(list[0].lesson, l.id);
      for (const q of list) {
        assert.equal(new Set(q.options).size, 4, q.q);
        assert.equal(q.options.filter((o) => o === q.a).length, 1);
      }
      assert.equal(new Set(pool(sheets, s, l.id, 5).map((c) => c.a)).size, 5);
    }
});
test("diagrams belong to real lessons and every part has a name and a shape", async () => {
  const { diagrams, diagramFor } = await import("../app/diagrams.mjs");
  const ids = plan().subjects.flatMap((s) => s.lessons.map((l) => l.id));
  for (const [id, d] of Object.entries(diagrams)) {
    assert.ok(ids.includes(id) && diagramFor(id) === id);
    assert.equal(new Set(d.parts.map((x) => x[0])).size, d.parts.length);
    assert.ok(d.parts.length <= 8 && d.parts.every((x) => /^M[\d\s.,a-zA-Z-]+Z$/.test(x[1])), id);
  }
  assert.equal(diagramFor("math0"), undefined);
});
test("the coach picks the lesson the question is about, not the one left selected", async () => {
  const { topic } = await import("../app/learn.mjs");
  const all = plan().subjects.filter((s) => ["math", "pc", "svt"].includes(s.id));
  const ask = (q, chosen) => topic(all, sheets, q, chosen)?.l.id;
  const cases = [
    ["Exercice 1 Un condensateur de capacité C est chargé sous une tension E. Calculer la constante de temps du circuit.", ["pc9"]],
    ["Calculer l'énergie de liaison par nucléon du noyau", ["pc6"]],
    ["Résoudre l'équation différentielle y' = 2y + 3", ["math12"]],
    ["Montrer que la suite est décroissante et minorée puis convergente", ["math5"]],
    ["Forme trigonométrique et argument d'un nombre complexe", ["math8", "math10"]],
    ["Calculer l'intégrale par une intégration par parties", ["math11"]],
    ["Tirage simultané de trois boules, nombre de tirages possibles", ["math15"]],
    ["Où se déroule le cycle de Krebs dans la mitochondrie ?", ["svt0"]],
    ["Rôle des ions calcium et de la myosine dans la contraction", ["svt1"]],
    ["Le codon stop et la traduction de l'ARNm", ["svt3"]],
    ["Équation cartésienne d'une sphère et plan tangent", ["math13"]],
    ["pendule de torsion période propre", ["pc24", "pc27"]],
    ["titrage acido-basique équivalence indicateur coloré", ["pc14"]],
    ["pile zinc cuivre sens du courant anode", ["pc21"]],
    ["estérification rendement ester alcool", ["pc30", "pc31"]],
    ["métamorphisme schiste bleu éclogite", ["svt13"]],
    ["diffraction par une fente écart angulaire", ["pc2"]],
  ];
  const wrong = cases.filter(([q, ok]) => !ok.includes(ask(q, "math7")));
  assert.deepEqual(wrong.map(([q]) => q + " => " + ask(q, "math7")), []);
  // Taught in both physics and SVT: the open subject decides.
  assert.equal(ask("Quelle est la demi-vie du carbone 14 et son activité ?", "pc9"), "pc5");
  assert.equal(ask("La demi-vie d’un isotope radioactif", "svt0"), "svt9");
  assert.equal(ask("La demi-vie d’un isotope radioactif", "pc0"), "pc5");
  assert.equal(ask("Explique cette leçon", "math7"), "math7");
  assert.equal(ask("Qui a gagné la coupe du monde ?", "math7"), undefined);
});
test("photo light: ink stays dark and paper turns white, even in shadow", async () => {
  const { evenLight } = await import("../app/light.mjs");
  const w = 200, h = 40, d = new Uint8ClampedArray(w * h * 4).fill(255);
  const ink = (x, y) => y === 20 && x % 20 === 10;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const paper = 240 - x * 0.7; // shadow from left to right
    d.fill(ink(x, y) ? paper * 0.4 : paper, 4 * (y * w + x), 4 * (y * w + x) + 3);
  }
  evenLight(d, w, h);
  for (const x of [10, 90, 190]) assert.ok(d[4 * (20 * w + x)] < 40, "ink " + x);
  for (const x of [5, 100, 195]) assert.ok(d[4 * (5 * w + x)] > 235, "paper " + x);
});
test("test prep: every lesson once, day before mixed, nothing after the test, replans cleanly", () => {
  const p = plan(), exam = { id: "x", kind: "Exam", sub: "pc", date: add(today, 8), start: "10:00", end: "12:00" };
  p.events.push(exam, { id: "c", kind: "Commitment", date: today, start: "09:00", end: "12:00" });
  p.subjects.find((s) => s.id === "pc").lessons[1].stage = 2;
  p.subjects.find((s) => s.id === "pc").lessons[1].ex = true;
  const ids = ["pc0", "pc1", "pc2"];
  const { sessions, left } = g.prepare(p, exam, ids, today, early);
  assert.deepEqual(left, []);
  for (const id of ids) assert.equal(sessions.filter((e) => e.lesson === id && e.step === "learn").length, 1);
  assert.ok(!sessions.some((e) => e.lesson === "pc1" && e.step === "again"));
  assert.equal(sessions.at(-1).step, "mix");
  assert.ok(sessions.at(-1).date === add(exam.date, -1));
  for (const e of sessions) {
    assert.ok(e.date >= today && e.date < exam.date && minutes(e.end) - minutes(e.start) >= 15);
    assert.ok(!conflict(p, { ...e, id: "n" }), e.date + e.start);
  }
  // A second plan replaces undone sessions only, and gives the same days back.
  p.events.push(...sessions.map((e, i) => ({ ...e, id: "s" + i })));
  assert.deepEqual(g.prepare(p, exam, ids, today, early).sessions, sessions);
  p.events.find((e) => e.id === "s0").done = true;
  assert.ok(p.events.filter(g.keepsPrep(exam, today)).some((e) => e.id === "s0"));
  // A long list and one evening: say what does not fit. Test tomorrow or no lesson: no crash.
  const many = p.subjects.find((s) => s.id === "pc").lessons.slice(0, 9).map((l) => l.id);
  const tight = g.prepare(plan(), { ...exam, date: add(today, 1) }, many, today, early);
  assert.equal(tight.sessions.length + tight.left.length, 9);
  assert.ok(tight.left.length > 0);
  assert.deepEqual(g.prepare(p, exam, [], today, early).sessions, []);
  assert.deepEqual(g.prepare(p, { ...exam, date: today }, ids, today, early).sessions, []);
  assert.equal(g.unprepared(p, today).id, "x");
  exam.lessons = ids;
  assert.equal(g.unprepared(p, today), undefined);
});
test("mixed quiz: different lessons, right subject, four options", async () => {
  const { mixed } = await import("../app/learn.mjs");
  const all = plan().subjects.flatMap((s) => s.lessons.map((l) => ({ s, l })));
  const list = mixed(sheets, all, 10);
  assert.equal(new Set(list.map((c) => c.lesson)).size, 10);
  for (const c of list) {
    assert.equal(new Set(c.options).size, 4);
    assert.ok(c.options.includes(c.a) && c.lesson.startsWith(c.sub));
    assert.deepEqual(sheets[c.lesson].cards[c.n], [c.q, c.a]);
  }
  assert.equal(mixed(sheets, all.filter((x) => x.l.id === "pc9"), 10).length, new Set(sheets.pc9.cards.map((c) => c[1])).size);
  assert.deepEqual(mixed(sheets, [], 10), []);
});
test("the weekly recap counts only the last seven days", async () => {
  const { recap } = await import("../app/stats.mjs");
  const p = plan();
  p.logs = [
    { id: "1", sub: "pc", lesson: "pc0", date: add(today, -7), duration: 30, confidence: "hard" },
    { id: "2", sub: "pc", lesson: "pc1", date: add(today, -3), duration: 40, confidence: "hard" },
    { id: "3", sub: "math", lesson: "math0", date: add(today, -2), duration: 20, confidence: "hard" },
    { id: "4", sub: "math", lesson: "math0", date: today, duration: 25, confidence: "good" },
  ];
  p.events = [{ id: "e", kind: "Study", date: add(today, -1), done: true }, { id: "f", kind: "Study", date: today }, { id: "h", kind: "Study", date: add(today, 1) }];
  const r = recap(p, today);
  assert.deepEqual([r.minutes, r.before, r.days, r.planned, r.kept], [85, 30, 3, 2, 1]);
  assert.deepEqual(r.lessons.map((l) => l.id), ["pc1", "math0"]);
  assert.equal(r.hard.id, "pc1"); // math0 got better since
  assert.equal(recap({ ...p, logs: [] }, today).minutes, 0);
});
test("language: the student's choice, then the browser, then English", async () => {
  const { pickLanguage } = await import("../app/i18n.mjs");
  for (const [saved, accept, want] of [["en", "fr-FR", "en"], [undefined, "fr-FR,fr;q=0.9,en;q=0.8", "fr"], [undefined, "ar-MA,ar;q=0.9,fr;q=0.8", "fr"], [undefined, "ar-MA", "fr"], ["ar", "en-GB", "en"], ["ar", "ar-MA", "fr"], [undefined, "de-DE,de;q=0.9,fr;q=0.7,en;q=0.8", "en"], [undefined, "en;q=0.5, fr", "fr"], [undefined, "fr;q=0,en", "en"], ["xx", "", "en"], [undefined, null, "en"], [undefined, "*", "en"]])
    assert.equal(pickLanguage(saved, accept), want, accept);
});
