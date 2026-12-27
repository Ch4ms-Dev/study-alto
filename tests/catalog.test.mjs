import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import papers from "../app/exams.json" with { type: "json" };
import syllabus from "../app/syllabus.json" with { type: "json" };
import series from "../app/series.json" with { type: "json" };
import { matchingPapers, paperOptions, searchKey, totalMark, correction } from "../app/catalog.mjs";

function validate(rows) {
  const seen = new Set();
  for (const [index, paper] of rows.entries()) {
    const label = "app/exams.json row " + (index + 1);
    assert.ok(["math", "pc", "svt"].includes(paper.subject), label + " subject");
    assert.ok(Number.isInteger(paper.year), label + " year");
    assert.ok(typeof paper.session === "string" && paper.session.trim(), label + " session");
    assert.ok(Array.isArray(paper.lessons) && paper.lessons.length &&
      paper.lessons.every(t => typeof t === "string" && t.trim()), label + " lessons");
    assert.ok(URL.canParse(paper.url), label + " url");
    const url = new URL(paper.url);
    assert.ok(url.protocol === "https:" && !url.username && !url.password, label + " url");
    assert.ok(!seen.has(url.href), label + " duplicate url");
    seen.add(url.href);
    for (const field of ["solution", "key"]) if (paper[field] !== undefined) {
      assert.ok(URL.canParse(paper[field]) && new URL(paper[field]).protocol === "https:" && !seen.has(paper[field]), label + " " + field);
      seen.add(paper[field]);
    }
    assert.equal(paper.marks.reduce((n, [, points]) => n + points, 0), 20, label + " marks");
    assert.equal(new Set(paper.marks.map(([n]) => n)).size, paper.marks.length, label + " marks twice");
  }
}

test("exam catalog has valid unique HTTPS links and lesson tags", () => validate(papers));

test("catalog errors identify the row and field", () => {
  const p = papers[0];
  assert.throws(() => validate([p, p]), /row 2 duplicate url/);
  for (const [field, value] of Object.entries({subject:"", year:null, session:" ", lessons:[], url:"http://example.org"}))
    assert.throws(() => validate([{...p, [field]:value}]), new RegExp("row 1 " + field));
});

test("French spelling and query whitespace do not hide matching lessons", () => {
  const name = "Limites et dérivées usuelles";
  assert.ok(searchKey(name).includes(searchKey("  DERIVEES ")));
  assert.equal(searchKey("   "), "");
  assert.equal(searchKey("لغة"), "لغة");
});

test("paper filters combine and adapt to new years and sessions", () => {
  const normal = {year:2027, subject:"pc", lessons:["A"], session:"Normal"};
  const resit = {...normal, session:"Resit"};
  const rows = [{...normal, year:2025}, normal, resit];
  assert.deepEqual(paperOptions(rows), {years:[2027,2025], sessions:["Normal","Resit"]});
  const filters = {year:"2027", subject:"pc", topic:"A"};
  assert.deepEqual(matchingPapers(rows, {...filters, session:"Resit"}), [resit]);
  assert.deepEqual(matchingPapers(rows, filters), [normal, resit]);
  assert.deepEqual(matchingPapers(rows, {...filters, topic:"B"}), []);
  assert.deepEqual(matchingPapers(rows, {}), rows);
});

test("every syllabus lesson tag in the catalog is spelled like the syllabus", () => {
  for (const p of papers)
    for (const lesson of p.lessons) assert.ok(Object.values(syllabus[p.subject]).includes(lesson), p.subject + " " + p.year + " " + lesson);
});

test("a mark out of 20 adds the marks of each exercise and refuses impossible ones", () => {
  const marks = [["1", 3], ["2", 3.5], ["3", 2.5], ["P", 11]];
  assert.equal(totalMark(marks, {}), null);
  assert.equal(totalMark(marks, { 1: "", P: "" }), null);
  assert.equal(totalMark(marks, { 1: "2,25", 2: "3.5", P: "7" }), 12.75);
  assert.equal(totalMark(marks, { 1: "3", 2: "3.5", 3: "2.5", P: "11" }), 20);
  for (const bad of ["3.5", "-1", "x"]) assert.ok(Number.isNaN(totalMark(marks, { 1: bad })), bad);
});

test("exercise sets belong to a real lesson and open over HTTPS", () => {
  const seen = new Set();
  for (const [id, list] of Object.entries(series)) {
    const [, subject] = id.match(/^(math|pc|svt)(\d+)$/);
    assert.ok(syllabus[subject][id], id);
    for (const x of list) {
      assert.ok(["set", "qcm", "national"].includes(x.kind) && x.by.trim(), id);
      for (const url of [x.url, x.solution].filter(Boolean)) {
        assert.equal(new URL(url).protocol, "https:");
        assert.ok(!seen.has(id + url), url);
        seen.add(id + url);
      }
    }
  }
});

test("every Study Alto correction has its paper, its source and its PDF", () => {
  const named = papers.filter((p) => p.alto).map((p) => {
    assert.equal(p.alto, `${p.subject}-${p.year}-${p.session === "Normal" ? "n" : "r"}`);
    assert.equal(correction(p), `/corrections/${p.alto}.pdf`);
    assert.equal(readFileSync(new URL(`../public/corrections/${p.alto}.pdf`, import.meta.url)).subarray(0, 5).toString(), "%PDF-");
    return p.alto;
  }).sort();
  const names = (dir, end) => readdirSync(new URL(dir, import.meta.url)).filter((f) => f.endsWith(end)).map((f) => f.slice(0, -end.length)).sort();
  assert.deepEqual(names("../public/corrections/", ".pdf"), named);
  assert.deepEqual(names("../corrections/", ".md"), named);
});
test("the ministry's marking guide is never offered as the correction", () => {
  for (const p of papers) if (p.key) assert.notEqual(correction(p), p.key);
  assert.equal(correction({ key: "https://example.org/k.pdf" }), undefined);
});
