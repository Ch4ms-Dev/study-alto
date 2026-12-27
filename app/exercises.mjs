import { weaknesses } from "./engine.mjs";
import { standing } from "./pacing.mjs";
import { correction } from "./catalog.mjs";
import { tr } from "./i18n.mjs";

// Exercises for one lesson: sets written for it, then national papers with a correction.
// A finished set is a study log that keeps the address of the set.
export function exercisesFor(p, s, l, series, exams) {
  const tag = l.original || l.name;
  const log = (url) => p.logs.findLast((x) => x.set === url && x.lesson === l.id);
  const sets = (series[l.id] || []).map((x) => ({ ...x, corrected: !!(x.solution || x.inside), done: log(x.url) }));
  // Sets with a correction come first: practice needs feedback.
  sets.sort((a, b) => b.corrected - a.corrected);
  const papers = exams
    .filter((e) => e.subject === s.id && e.lessons.includes(tag) && correction(e))
    .map((e) => ({ kind: "paper", paper: e, url: e.url, corrected: true, done: p.papers?.[e.url]?.exercises?.find((x) => x.lesson === l.id) }));
  return [...sets, ...papers];
}
// What to practise now, and why: weak lessons first, then the class's lesson in each
// subject. One lesson per subject before a second one from the same subject.
export function suggested(p, today, series, exams, size = 3) {
  const found = [], add = (s, l, reason) => {
    if (!l || found.some((x) => x.l.id === l.id)) return;
    const next = exercisesFor(p, s, l, series, exams).find((x) => !x.done);
    if (next) found.push({ s, l, reason, next });
  };
  for (const w of weaknesses(p, today)) if (w.l.id) add(w.s, w.l, w.reason);
  for (const s of p.subjects) add(s, standing(p, s, today)?.current, tr("Your class is on this lesson."));
  const seen = new Set(), first = found.filter((x) => !seen.has(x.s.id) && seen.add(x.s.id));
  return [...first, ...found.filter((x) => !first.includes(x))].slice(0, size);
}
