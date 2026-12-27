import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { cours } from "../app/cours.mjs";
const katex = (await import("../public/math/katex.mjs")).default;
const course = JSON.parse(readFileSync(new URL("../app/syllabus.json", import.meta.url)));
test("full lessons belong to the programme and every formula is valid", () => {
  const known = Object.values(course).flatMap((x) => Object.keys(x));
  for (const [id, lines] of Object.entries(cours)) {
    assert.ok(known.includes(id), id);
    assert.equal(lines[0].kind, "title", id);
    for (const kind of ["rule", "example", "tip", "trap"]) assert.ok(lines.some((l) => l.kind === kind), id + " " + kind);
    assert.equal(new Set(lines.map((l) => l.text)).size, lines.length, id);
    for (const { text } of lines) {
      const parts = text.split("$");
      assert.equal(parts.length % 2, 1, text);
      parts.forEach((x, i) => i % 2 && katex.renderToString(x, { throwOnError: true, strict: "ignore" }));
    }
  }
});
