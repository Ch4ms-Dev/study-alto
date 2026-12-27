import { readFileSync } from "node:fs";

const papers = JSON.parse(readFileSync(new URL("../app/exams.json", import.meta.url)));
const missing = papers.filter(paper => !paper.alto);
console.log(`${papers.length - missing.length}/${papers.length} papers have Study Alto solutions. ${missing.length} remaining.`);
for (const { subject, year, session, url } of missing) {
  console.log(`${subject} · ${year} · ${session}  ${url}`);
}
